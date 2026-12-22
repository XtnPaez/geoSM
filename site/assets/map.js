/* geoSMart · explorador estático, basado en catálogo, vistas y relaciones. */
(async () => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = (tag, value, cls) => {
    const node = document.createElement(tag);
    if (value !== undefined && value !== null) node.textContent = value;
    if (cls) node.className = cls;
    return node;
  };
  const button = (value, action, cls) => {
    const b = el("button", value, cls);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  };
  const link = (value, href) => {
    const a = el("a", value);
    a.href = href;
    return a;
  };
  const norm = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const number = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 });
  const fields = { nombre:"Nombre", cod_partido:"Código de partido", cod_localidad:"Código BAHRA",
    cod_prov:"Código de provincia", provincia:"Provincia", sup_km2:"Superficie informada (km²)", id:"ID interno" };
  function format(key, value) {
    if (value === null || value === undefined || value === "") return "Sin dato";
    if (key === "sup_km2" && typeof value === "number") return number.format(value);
    return typeof value === "object" ? JSON.stringify(value) : String(value);
  }
  function setStatus(message, error = false) {
    $("status").textContent = message;
    $("status").classList.toggle("error", error);
  }
  async function json(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`No se pudo cargar ${url} (${response.status}).`);
    return response.json();
  }
  function safeRun(action) {
    return async (...args) => {
      try { await action(...args); }
      catch (error) { console.error(error); setStatus(error.message, true); }
    };
  }
  try {
    if (!window.L) throw new Error("Falta Leaflet local. Consultá el README.");
    const map = L.map("map").setView([-34.57, -58.55], 12);
    const base = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom:19, attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    });
    let tileError = false;
    base.on("tileerror", () => {
      if (!tileError) {
        tileError = true;
        $("map").dataset.baseUnavailable = "true";
        refreshStatus();
      }
    });
    base.on("tileload", () => {
      if (tileError) {
        tileError = false;
        delete $("map").dataset.baseUnavailable;
        refreshStatus();
      }
    });
    const [catalog, configuration, relationResult] = await Promise.all([
      json("../assets/layers.json"),
      json("../assets/views.json"),
      json("../geografias/relaciones.json").catch(error => { console.warn(error); return null; })
    ]);
    if (!Array.isArray(catalog) || !Array.isArray(configuration.views) || !Array.isArray(configuration.themes))
      throw new Error("Catálogo de capas o vistas inválido.");
    const relationIndex = relationResult?.version === 1 && Array.isArray(relationResult.links) && relationResult.types ? relationResult : null;
    const objects = new Map(), layers = new Map(), order = [];
    const errors = new Map();
    const initialView = configuration.views.find(v => v.id === configuration.defaultView);
    if (!initialView) throw new Error("Vista inicial no definida.");
    let mode = "territorial", viewId = configuration.defaultView, selected = null, tab = "informacion";
    let selectionRequest = 0;
    let partyBounds = null;
    let ready = false;
    let recordLayer = null;
    const panelFlags = { nav:true, ficha:true, table:false };
    const relatedPane = map.createPane("explorer-related");
    relatedPane.style.zIndex = 620; relatedPane.style.pointerEvents = "none";
    const selectedPane = map.createPane("explorer-selected");
    selectedPane.style.zIndex = 625; selectedPane.style.pointerEvents = "none";
    const relatedGroup = L.layerGroup().addTo(map), selectedGroup = L.layerGroup().addTo(map);
    base.addTo(map);

    function refreshStatus() {
      const warnings = [];
      if (errors.size) warnings.push([...errors.values()].join(" "));
      if (!relationIndex) warnings.push("Relaciones no disponibles; las capas pueden consultarse igualmente.");
      if (tileError) warnings.push("Mapa base con teselas no disponibles.");
      if (warnings.length) return setStatus(warnings.join(" "), errors.size > 0);
      if (ready) {
        const visible = order.filter(e => e.visible && e.geoLayer).length;
        setStatus(visible === 1 ? "1 capa visible" : `${visible} capas visibles`);
      }
    }
    function entryForKey(key) {
      const index = String(key).indexOf(":");
      return index > 0 ? layers.get(key.slice(0, index)) : null;
    }
    function relatedTo(key) {
      if (!relationIndex || !key) return [];
      return relationIndex.links.flatMap(r => {
        const type = relationIndex.types[r.kind];
        if (!type) return [];
        if (r.from === key && entryForKey(r.to)) return [{ key:r.to, label:type.forward, type }];
        if (r.to === key && entryForKey(r.from)) return [{ key:r.from, label:type.reverse, type }];
        return [];
      });
    }
    const labelFor = record => record?.name || "Objeto sin nombre";
    const sortedRecords = items => [...items].sort((a,b) => labelFor(a).localeCompare(labelFor(b),"es"));
    function searchObjects(query) {
      const q = norm(query.trim());
      return sortedRecords([...objects.values()].filter(o =>
        !q || norm([o.name, o.config.objectType, ...o.config.fields.map(k => o.feature.properties?.[k] ?? "")].join(" ")).includes(q)));
    }
    function makeObjectButton(record, options = {}) {
      const b = button(labelFor(record), safeRun(() => openObject(record.key, { focus:true, openPanel:true })), options.cls || "object-button");
      b.append(el("small", options.subtitle || record.config.objectType || record.config.title));
      b.setAttribute("aria-pressed", String(record.key === selected?.key));
      return b;
    }
    function renderSearch() {
      const result = $("object-results");
      const items = searchObjects($("object-search").value);
      result.replaceChildren();
      $("search-count").textContent = `${items.length} ${items.length === 1 ? "objeto disponible" : "objetos disponibles"}${objects.size === items.length ? "" : " en la búsqueda"}`;
      for (const record of items) {
        const item = el("li");
        item.append(makeObjectButton(record));
        result.append(item);
      }
      if (!items.length) result.append(el("li", "No se encontraron objetos en las capas cargadas.", "subtle"));
    }
    function renderMode() {
      $("explore-title").textContent = {territorial:"Explorar territorio",tematico:"Explorar temáticas",relacional:"Explorar relaciones"}[mode];
      document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      const target = $("mode-content");
      target.replaceChildren();
      if (mode === "territorial") {
        target.append(el("h3","Unidades territoriales"),el("p","Seleccioná el partido o una localidad en el mapa o en la búsqueda. La ficha reúne sus datos y vínculos documentados.","subtle"));
      } else if (mode === "tematico") {
        target.append(el("h3","Vistas disponibles"));
        for (const theme of configuration.themes) {
          const views = configuration.views.filter(v => v.theme === theme.id);
          if (!views.length) continue;
          target.append(el("p",theme.title,"subtle"));
          const list = el("ul",null,"view-list");
          views.forEach(v => {
            const item = el("li");
            const b = button(v.title,safeRun(() => applyView(v)),"view-button");
            b.append(el("small",v.description));
            b.setAttribute("aria-pressed",String(viewId === v.id));
            item.append(b); list.append(item);
          });
          target.append(list);
        }
        const pending = configuration.themes.filter(t => !configuration.views.some(v => v.theme === t.id));
        if (pending.length) {
          const details = el("details");
          details.append(el("summary","Temáticas sin vistas publicadas"));
          const list = el("ul",null,"pending-list");
          pending.forEach(t => list.append(el("li",t.title)));
          details.append(list); target.append(details);
        }
      } else {
        target.append(el("h3","Objeto de origen"));
        if (selected) {
          target.append(el("p",labelFor(selected),"feature-name"));
          target.append(el("p",relationIndex ? `${relatedTo(selected.key).length} vínculos documentados por el modelo actual.` : "No está disponible el archivo de relaciones.","subtle"));
          target.append(el("p","Los contornos discontinuos destacan objetos vinculados. Los criterios se detallan en la ficha.","subtle"));
        } else target.append(el("p","Elegí un objeto para mostrar sus vínculos disponibles.","subtle"));
      }
    }
    function drawLegend() {
      const legend = $("legend");
      legend.replaceChildren();
      for (const e of order.filter(e => e.visible && e.geoLayer)) {
        const item = el("span",null,"legend-item"), swatch = el("span",null,"swatch");
        swatch.style.color = e.config.color;
        swatch.style.backgroundColor = e.config.fillOpacity ? e.config.color + "22" : "transparent";
        swatch.style.opacity = e.opacity;
        item.append(swatch,el("span",e.config.title)); legend.append(item);
      }
      const add = (title, dashed) => {
        const item = el("span",null,"legend-item"), swatch = el("span",null,"swatch" + (dashed ? " dashed" : ""));
        swatch.style.color = "#8039B5";
        if (!dashed) swatch.style.background = "#8039B522";
        item.append(swatch,el("span",title)); legend.append(item);
      };
      if (selected) add("Selección",false);
      if (mode === "relacional" && selected && relatedTo(selected.key).some(r => objects.has(r.key) && entryForKey(r.key)?.visible)) add("Vínculos",true);
      if (!legend.children.length) legend.append(el("span","No hay capas visibles."));
    }
    function refreshHighlights() {
      selectedGroup.clearLayers(); relatedGroup.clearLayers();
      if (selected) {
        if (mode === "relacional") {
          for (const rel of relatedTo(selected.key)) {
            const obj = objects.get(rel.key);
            if (obj && layers.get(obj.config.id)?.visible) L.geoJSON(obj.feature,{
              pane:"explorer-related", interactive:false, style:{color:"#8039B5",weight:2.5,dashArray:"6 5",fill:false},
              pointToLayer:(_,latlng)=>L.circleMarker(latlng,{pane:"explorer-related",interactive:false,color:"#8039B5",radius:8,weight:2,dashArray:"4 3",fill:false})
            }).addTo(relatedGroup);
          }
        }
        L.geoJSON(selected.feature,{
          pane:"explorer-selected", interactive:false, style:{color:"#8039B5",weight:4,fillOpacity:selected.config.id==="partido"?0:.18,fillColor:"#8039B5"},
          pointToLayer:(_,latlng)=>L.circleMarker(latlng,{pane:"explorer-selected",interactive:false,color:"#8039B5",radius:9,weight:3,fillOpacity:.35})
        }).addTo(selectedGroup);
      }
      $("map-context-label").textContent = selected ? labelFor(selected) : "General San Martín";
      $("clear-selection").hidden = !selected;
      drawLegend();
    }
    function showPanel(name, show, scroll = false) {
      panelFlags[name] = show;
      const id = {nav:"explore-panel",ficha:"detail-panel",table:"records-panel"}[name];
      $(id).hidden = !show;
      $("toggle-"+name).setAttribute("aria-expanded",String(show));
      $("workspace").classList.toggle("nav-closed",!panelFlags.nav);
      $("workspace").classList.toggle("detail-closed",!panelFlags.ficha);
      $("workspace").closest("main").classList.toggle("records-open",panelFlags.table);
      requestAnimationFrame(() => {
        map.invalidateSize({pan:false});
        if (show && scroll && (name === "table" || matchMedia("(max-width:800px)").matches))
          $(id).scrollIntoView({block:"nearest"});
      });
    }
    ["nav","ficha","table"].forEach(name => $("toggle-"+name).addEventListener("click",() => showPanel(name,!panelFlags[name],true)));
    document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click",() => {
      showPanel(b.dataset.close,false);
      $("toggle-"+b.dataset.close).focus();
    }));
    function renderLayerOrder() {
      order.forEach((e,i) => {
        e.pane.style.zIndex = 400 + order.length - i;
        e.up.disabled = i === 0; e.down.disabled = i === order.length-1;
        $("layers").append(e.row);
      });
      drawLegend();
    }
    function moveLayer(entry, delta) {
      const i = order.indexOf(entry), j = i + delta;
      if (j < 0 || j >= order.length) return;
      [order[i],order[j]] = [order[j],order[i]];
      renderLayerOrder();
    }
    function applyOpacity(entry) {
      if (entry.geoLayer) entry.geoLayer.setStyle({opacity:entry.opacity,fillOpacity:(entry.config.fillOpacity ?? .13)*entry.opacity});
      entry.opacityLabel.textContent = `${Math.round(entry.opacity*100)}%`;
      drawLegend();
    }
    async function loadLayer(entry) {
      if (entry.geoLayer) return entry.geoLayer;
      if (entry.loading) return entry.loading;
      entry.loading = (async () => {
        const c = entry.config;
        const data = await json("../geografias/"+encodeURIComponent(c.file));
        if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) throw new Error(`Formato inválido: ${c.title}.`);
        const staged = new Map();
        for (const f of data.features) {
          const id = f.properties?.[c.idField || "id"] ?? f.id;
          if (id === undefined || id === null || String(id) === "") throw new Error(`Identificador faltante: ${c.title}.`);
          const key = c.id+":"+id;
          if (staged.has(key)) throw new Error(`ID duplicado: ${key}.`);
          staged.set(key,{key,config:c,feature:f,name:String(f.properties?.[c.nameField || "nombre"] ?? key),geometry:null});
        }
        const style = {color:c.color,weight:c.weight ?? 2,fillOpacity:(c.fillOpacity ?? .13)*entry.opacity,opacity:entry.opacity};
        const geo = L.geoJSON(data,{
          pane:c.id,style,interactive:true,bubblingMouseEvents:false,
          pointToLayer:(_,latlng) => L.circleMarker(latlng,{...style,pane:c.id,radius:5,bubblingMouseEvents:false}),
          onEachFeature(f,l){
            const key = c.id+":"+(f.properties?.[c.idField || "id"] ?? f.id);
            const record = staged.get(key);
            record.geometry = l;
            l.on("click",safeRun(() => openObject(key,{openPanel:true})));
          }
        });
        for (const [key,record] of staged) objects.set(key,record);
        entry.geoLayer = geo;
        if (c.id === "partido") partyBounds = geo.getBounds();
        return geo;
      })();
      try { return await entry.loading; }
      finally { entry.loading = null; }
    }
    async function setLayer(entry, visible) {
      entry.visible = visible;
      entry.check.checked = visible;
      if (!visible) {
        entry.geoLayer?.remove();
        if (selected?.config.id === entry.config.id) { selected = null; selectionRequest++; tab = "informacion"; }
        return;
      }
      entry.check.disabled = true;
      try {
        const geo = await loadLayer(entry);
        if (entry.visible) geo.addTo(map);
        errors.delete(entry.config.id);
      } catch(error) {
        console.error(error); entry.visible = false; entry.check.checked = false;
        errors.set(entry.config.id,`No se pudo cargar ${entry.config.title}. Volvé a activar la capa para reintentar.`);
      } finally { entry.check.disabled = false; }
    }
    for (const c of catalog) {
      if (!c.id || layers.has(c.id)) throw new Error("ID de capa faltante o duplicado.");
      const row = el("div",null,"layer-row"), heading = el("div",null,"layer-heading");
      const check = el("input"); check.type="checkbox"; check.id="layer-"+c.id;
      const label = el("label",c.title); label.htmlFor=check.id;
      const pane=map.createPane(c.id);
      const entry={config:c,row,check,pane,visible:false,opacity:1,loading:null,geoLayer:null};
      entry.up=button("↑",()=>moveLayer(entry,-1)); entry.up.setAttribute("aria-label","Subir "+c.title);
      entry.down=button("↓",()=>moveLayer(entry,1)); entry.down.setAttribute("aria-label","Bajar "+c.title);
      heading.append(check,label,entry.up,entry.down);
      const opacity=el("input");opacity.type="range";opacity.min="0";opacity.max="1";opacity.step=".05";opacity.value="1";
      opacity.setAttribute("aria-label","Opacidad "+c.title);
      const opacityRow=el("div",null,"layer-opacity"); entry.opacityLabel=el("span","100%");
      opacityRow.append(opacity,entry.opacityLabel); row.append(heading,opacityRow);
      opacity.addEventListener("input",()=>{entry.opacity=Number(opacity.value);applyOpacity(entry);});
      check.addEventListener("change",safeRun(async()=>{viewId=null;await setLayer(entry,check.checked);refresh();}));
      layers.set(c.id,entry);order.push(entry);
      $("record-layer").append(new Option(c.title,c.id));
    }
    renderLayerOrder();
    function mapFit(bounds,maxZoom=15) {
      if (bounds?.isValid()) requestAnimationFrame(()=>{map.invalidateSize({pan:false});map.fitBounds(bounds,{maxZoom,padding:[20,20]});});
    }
    function fitObject(record) {
      if (record.geometry?.getBounds) mapFit(record.geometry.getBounds());
      else if (record.geometry?.getLatLng) map.setView(record.geometry.getLatLng(),Math.max(map.getZoom(),15));
    }
    async function openObject(key, options = {}) {
      const request = ++selectionRequest;
      const entry = entryForKey(key);
      if (!entry) return;
      if (!entry.visible || !entry.geoLayer) {
        viewId = null;
        await setLayer(entry,true);
      }
      if (request !== selectionRequest) return;
      if (!entry.visible || !objects.has(key)) { refresh(); return; }
      selected = objects.get(key);
      tab = mode === "relacional" ? "relaciones" : selected.config.id === "partido" && mode === "territorial" ? "territorio" : "informacion";
      recordLayer = selected.config.id;
      if (mode === "relacional") {
        viewId = null;
        const linked = [...new Set(relatedTo(key).map(r=>entryForKey(r.key)))].filter(Boolean);
        await Promise.all(linked.map(e=>setLayer(e,true)));
      }
      if (request !== selectionRequest) return;
      if (options.openPanel) showPanel("ficha",true,options.openPanel && matchMedia("(max-width:800px)").matches);
      refresh();
      if (options.focus) fitObject(selected);
    }
    function renderDetail() {
      const root=$("feature-detail");
      root.replaceChildren();
      if (!selected) {
        $("detail-title").textContent="Ficha territorial";
        root.append(el("p","Seleccioná un objeto en el mapa o en el listado para consultar sus datos y relaciones.","subtle"));
        return;
      }
      const obj=selected,c=obj.config,props=obj.feature.properties||{},relations=relatedTo(obj.key);
      const type=c.objectType||c.title;
      $("detail-title").textContent="Ficha geográfica";
      root.append(el("p",type,"feature-kicker"),el("h3",obj.name,"feature-name"));
      const tabs=el("div",null,"detail-tabs");tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Contenido de la ficha");
      [["informacion","Información"],["territorio","Territorio"],["relaciones","Relaciones"]].forEach(([id,label])=>{
        const b=button(label,()=>{tab=id;renderDetail();root.querySelector(`[data-tab="${id}"]`)?.focus();});
        b.dataset.tab=id;b.setAttribute("aria-pressed",String(tab===id));tabs.append(b);
      });
      root.append(tabs);
      const body=el("div");
      if (tab==="informacion") {
        const dl=el("dl",null,"feature-meta");
        for (const k of c.fields) dl.append(el("dt",fields[k]||k),el("dd",format(k,props[k])));
        body.append(dl);
        if (c.fields.includes("sup_km2")) body.append(el("p","Superficie de la fuente; metodología de cálculo pendiente. No recalculada ni validada por el visor.","field-note"));
      } else if (tab==="territorio") {
        if (obj.config.id==="partido") {
          const count=relations.filter(r=>r.key.startsWith("localidades:")).length;
          if (relationIndex) {
            const card=el("div",null,"profile-card");
            card.append(el("div",number.format(count),"profile-number"),el("strong","Localidades vinculadas por código de partido"),
              el("p","Total de objetos de la capa publicada con correspondencia de código, no un censo de localidades ni una comprobación espacial.","subtle"));
            body.append(card);
          } else body.append(el("p","No se puede determinar el total de localidades vinculadas.","subtle"));
        } else {
          body.append(el("h3","Contexto territorial"));
          appendRelations(body,relations.filter(r=>r.key.startsWith("partido:")));
        }
        body.append(el("h3","Indicadores territoriales"),el("p","Todavía no hay indicadores de población, equipamientos u otras temáticas vinculados a este objeto. No equivale a ausencia del fenómeno.","subtle"));
        if(obj.config.id==="partido" && relations.length) body.append(button("Explorar localidades vinculadas",safeRun(()=>setMode("relacional"))));
      } else {
        appendRelations(body,relations);
        if (mode!=="relacional" && relations.length) body.append(button("Mostrar vínculos en el mapa",safeRun(()=>setMode("relacional"))));
      }
      root.append(body);
      const source=el("div",null,"source-block");
      source.append(el("strong","Fuente y trazabilidad"),el("p",c.source||"Fuente no documentada","subtle"),el("p","Fecha de referencia: "+(c.dateReference||"no documentada"),"subtle"),el("p",c.license||"Licencia no documentada","subtle"),link("Metadatos y descargas ↗","../datos/?dataset="+encodeURIComponent(c.id)));
      root.append(source);
    }
    function appendRelations(body,relations) {
      if (!relationIndex) {body.append(el("p","Archivo de relaciones no disponible.","subtle"));return;}
      if (!relations.length) {body.append(el("p","No hay relaciones documentadas para este objeto.","subtle"));return;}
      const groups=new Map();
      for(const r of relations){
        if (!groups.has(r.label)) groups.set(r.label,[]);
        groups.get(r.label).push(r);
      }
      for (const [label,items] of groups) {
        body.append(el("h3",`${label} · ${items.length}`),el("p",items[0].type.method,"field-note"));
        const list=el("ul",null,"relations-list");
        items.sort((a,b)=>(objects.get(a.key)?.name||a.key).localeCompare(objects.get(b.key)?.name||b.key,"es"));
        for(const r of items){
          const record=objects.get(r.key), item=el("li");
          item.append(record?makeObjectButton(record,{cls:"relation-button"}):button("Consultar "+r.key,safeRun(()=>openObject(r.key,{focus:true,openPanel:true})),"relation-button"));
          list.append(item);
        }
        body.append(list);
      }
    }
    function renderTable() {
      if (!layers.size) return;
      const select=$("record-layer");
      if (!recordLayer || !layers.has(recordLayer)) recordLayer=order[0].config.id;
      select.value=recordLayer;
      const entry=layers.get(recordLayer);
      $("record-download").href="../datos/?dataset="+encodeURIComponent(recordLayer);
      const target=$("records-content");
      if(!entry.geoLayer){target.replaceChildren(el("p","Capa todavía no cargada. Seleccionala en el control de capas.","subtle"));$("record-count").textContent="";return;}
      const scope=$("record-scope");
      scope.options[1].disabled=!selected;
      if(!selected)scope.value="all";
      const keys=new Set(selected?[selected.key,...relatedTo(selected.key).map(r=>r.key)]:[]);
      const q=norm($("record-search").value.trim());
      const columns=[...new Set(entry.config.fields)];
      const rows=sortedRecords([...objects.values()].filter(o=>o.config.id===recordLayer &&
        (scope.value!=="context"||keys.has(o.key)) &&
        (!q||norm([o.name,...columns.map(k=>format(k,o.feature.properties?.[k]))].join(" ")).includes(q))));
      $("record-count").textContent=`${rows.length} ${rows.length===1?"registro":"registros"}`;
      const table=el("table"),thead=el("thead"),tr=el("tr");
      for (const key of columns){const th=el("th",fields[key]||key);th.scope="col";tr.append(th);}
      thead.append(tr);table.append(thead);
      const tbody=el("tbody");
      for(const record of rows) {
        const tr=el("tr");
        for(const key of columns){
          const cell=el("td");
          if(key===(entry.config.nameField||"nombre"))cell.append(button(record.name,safeRun(()=>openObject(record.key,{focus:true,openPanel:true})),"table-object"));
          else cell.textContent=format(key,record.feature.properties?.[key]);
          tr.append(cell);
        }
        tbody.append(tr);
      }
      table.append(tbody);
      target.replaceChildren(table);
      if(!rows.length)target.append(el("p","No se encontraron registros para este filtro.","subtle"));
    }
    function refresh() {renderMode();renderSearch();renderDetail();renderTable();refreshHighlights();refreshStatus();}
    async function applyView(view) {
      if(!view.layers.every(id=>layers.has(id)))throw new Error("La vista contiene capas no registradas.");
      viewId=view.id;
      await Promise.all(order.map(e=>setLayer(e,view.layers.includes(e.config.id))));
      refresh();
    }
    async function setMode(next) {
      mode=next;
      if(next==="relacional" && selected) {
        tab="relaciones";
        await Promise.all([...new Set(relatedTo(selected.key).map(r=>entryForKey(r.key)))].filter(Boolean).map(e=>setLayer(e,true)));
        viewId=null; showPanel("ficha",true);
      } else if(next==="territorial" && selected) tab="territorio";
      refresh();
    }
    document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",safeRun(()=>setMode(b.dataset.mode))));
    $("object-search").addEventListener("input",renderSearch);
    $("clear-selection").addEventListener("click",()=>{selectionRequest++;selected=null;tab="informacion";refresh();});
    $("reset-map").addEventListener("click",safeRun(async()=>{const entry=layers.get("partido");if(entry&&!partyBounds)await loadLayer(entry);if(partyBounds)mapFit(partyBounds,14);else map.setView([-34.57,-58.55],12);refresh();}));
    $("record-layer").addEventListener("change",safeRun(async()=>{recordLayer=$("record-layer").value;await loadLayer(layers.get(recordLayer));refresh();}));
    $("record-scope").addEventListener("change",renderTable);
    $("record-search").addEventListener("input",renderTable);
    new ResizeObserver(()=>map.invalidateSize({pan:false})).observe($("map"));
    if(matchMedia("(max-width:800px)").matches)showPanel("nav",false);
    await applyView(initialView);
    ready=true;
    const party=[...objects.values()].find(o=>o.config.id==="partido" && layers.get(o.config.id).visible);
    if(party){ await openObject(party.key); mapFit(partyBounds,14); }
    refresh();
  } catch(error) {
    console.error(error);
    setStatus(error.message,true);
  }
})();
