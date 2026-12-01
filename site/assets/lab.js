(()=>{
 const catalog=document.querySelector('#lab-catalog'), links=document.querySelector('#lab-links'), directory=document.querySelector('#lab-directory');
 const mobile=matchMedia('(max-width: 767.98px)');
 const sync=()=>{directory.open=!mobile.matches;};sync();mobile.addEventListener('change',sync);
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
 function anchor(item,cls){const a=el('a',cls);const url=new URL(item.url);if(!['https:','http:'].includes(url.protocol))throw Error('URL inválida');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',item.name+' (abre en otra pestaña)');return a;}
 async function load(){try{
 const response=await fetch('../assets/lab.json');if(!response.ok)throw Error(response.status);const groups=await response.json();
 const cf=document.createDocumentFragment(),lf=document.createDocumentFragment();
 for(const group of groups){const section=el('section');section.append(el('h2','',group.title));const grid=el('div','lab-grid');const badges=el('div','lab-badges');lf.append(el('h2','',group.title),badges);
 for(const item of group.items){const badge=anchor(item,'lab-badge');badge.textContent=item.name;badges.append(badge);const card=anchor(item,'lab-card');const title=el('h3','',item.name);const arrow=el('span','','↗');arrow.setAttribute('aria-hidden','true');title.append(arrow);card.append(title,el('p','',item.description));grid.append(card);}section.append(grid);cf.append(section);}
 catalog.replaceChildren(cf);links.replaceChildren(lf);
 }catch(error){catalog.textContent='No se pudo cargar el catálogo de recursos.';console.error(error);}}
 load();
})();
