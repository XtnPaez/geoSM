'use strict';
(async()=>{
const $=id=>document.getElementById(id), status=$('status');
const load=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path+' '+r.status);return r.json()};
try{
const [roads,people,links,boundary]=await Promise.all([load('datos/calles_sm.geojson'),load('datos/referentes.json'),load('datos/vinculaciones.json'),load('../../geografias/partido.geojson')]);
const byCode=new Map(roads.features.map(f=>[String(f.properties.cvc),f])), byPerson=new Map(people.map(p=>[p.id,p])), selected=new Map(links.map(l=>[l.cvc,l.id_referente]));
if(byCode.size!==roads.features.length||links.some(l=>!byCode.has(l.cvc)||!byPerson.has(l.id_referente)))throw Error('Correspondencias inconsistentes');
$('total').textContent=byCode.size;$('selected').textContent=selected.size;$('persons').textContent=new Set(links.map(l=>l.id_referente)).size;
const make=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
const base=m=>{L.geoJSON(boundary,{interactive:false,style:{color:'#555',weight:1.5,fill:false}}).addTo(m);L.geoJSON(roads,{interactive:false,style:{color:'#c5c2c6',weight:1.1,opacity:1}}).addTo(m)};
const map=L.map('overview',{scrollWheelZoom:false});base(map);const extent=L.geoJSON(boundary).getBounds();map.fitBounds(extent,{padding:[15,15]});$('reset').onclick=()=>map.fitBounds(extent,{padding:[15,15]});
const focusBio=id=>{const el=$('bio-'+id);el.scrollIntoView({block:'start'});el.focus({preventScroll:true});};
const highlight={color:'#8039B5',weight:3.5,opacity:1};
L.geoJSON({type:'FeatureCollection',features:[...selected.keys()].map(k=>byCode.get(k))},{style:highlight,onEachFeature:(f,l)=>{const id=selected.get(String(f.properties.cvc));const p=make('div');p.append(make('strong',f.properties.fna),make('p',byPerson.get(id).nombre));const b=make('button','Ir a la ficha');b.type='button';b.onclick=()=>{map.closePopup();focusBio(id)};p.append(b);l.bindPopup(p)}}).addTo(map);
let mini=null;const dialog=$('detail');$('close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(mini){mini.remove();mini=null;}});
function openDetail(person,codes,initial){$('detail-title').textContent=person.nombre;$('choices').replaceChildren();dialog.showModal();mini=L.map('mini',{scrollWheelZoom:false});base(mini);let active;function show(keys){if(active)active.remove();active=L.geoJSON({type:'FeatureCollection',features:keys.map(k=>byCode.get(k))},{style:{...highlight,weight:5}}).addTo(mini);mini.invalidateSize();mini.fitBounds(active.getBounds(),{padding:[25,25],maxZoom:17});}for(const k of codes){const b=make('button',byCode.get(k).properties.fna);b.type='button';b.onclick=()=>show([k]);$('choices').append(b)}if(codes.length>1){const b=make('button','Todas las vías');b.type='button';b.onclick=()=>show(codes);$('choices').append(b)}requestAnimationFrame(()=>{if(mini)show(initial?[initial]:codes)});}
for(const person of people){const codes=links.filter(l=>l.id_referente===person.id).map(l=>l.cvc), el=make('article',null,'bio');el.id='bio-'+person.id;el.tabIndex=-1;el.append(make('h3',person.nombre),make('p',person.detalle),make('p',person.estado,'state'),make('p',person.biografia),make('p','Dedicatoria: candidata, no confirmada.','state'));if(person.fuente){const a=make('a','Fuente biográfica: Memoria Chilena');a.href=person.fuente;el.append(a)}const ul=make('ul');for(const k of codes){const f=byCode.get(k), li=make('li');li.append(document.createTextNode(f.properties.fna+' · '+Number(f.properties.longitud_m).toLocaleString('es-AR',{maximumFractionDigits:2})+' m '));const b=make('button','Ver en el mapa');b.type='button';b.onclick=()=>openDetail(person,codes,k);li.append(b);ul.append(li)}el.append(ul);$('bios').append(el)}
}catch(e){status.textContent='No se pudieron cargar todos los recursos del informe. Revisá los archivos y la conexión HTTP.';console.error(e)}
})();
