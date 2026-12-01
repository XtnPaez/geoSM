(()=>{
 const root=new URL('../',document.currentScript.src), list=document.getElementById('news-list');
 if(!list)return;
 async function load(){
  try{
   const response=await fetch(new URL('assets/news.json',root),{cache:'no-store'});
   if(!response.ok)throw Error(response.status);
   const data=await response.json();
   if(!Array.isArray(data))throw Error('Formato inválido');
   const items=data.filter(n=>n&&typeof n.titulo==='string'&&typeof n.descripcion==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(n.fecha)).sort((a,b)=>b.fecha.localeCompare(a.fecha)).slice(0,3);
   for(const n of items){
    const article=document.createElement('article');article.className='news-item';
    const time=document.createElement('time');time.dateTime=n.fecha;time.textContent=n.fecha.split('-').reverse().join('/');
    const content=document.createElement('div'), title=document.createElement('h3'), desc=document.createElement('p');
    title.textContent=n.titulo;desc.textContent=n.descripcion;
    if(n.enlace){const url=new URL(n.enlace,root);if(url.origin===root.origin&&url.pathname.startsWith(root.pathname)){const a=document.createElement('a');a.href=url.href;a.textContent=n.titulo;title.replaceChildren(a);}}
    content.append(title,desc);article.append(time,content);list.append(article);
   }
   if(!items.length)list.textContent='No hay novedades publicadas.';
  }catch(e){list.textContent='No se pudieron cargar las novedades.';console.error(e);}
 }
 load();
})();
