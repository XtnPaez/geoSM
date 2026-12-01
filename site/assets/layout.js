(()=>{
  const root=new URL('../',document.currentScript.src);
  const current=location.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/');
  function setupMenu(target){
    const button=target.querySelector('.menu-toggle'), nav=target.querySelector('#main-nav');
    if(!button||!nav)return;
    const header=button.closest('header');
    const small=matchMedia('(max-width: 767.98px)');
    function setOpen(open){
      header.classList.toggle('menu-open',open);
      button.setAttribute('aria-expanded',String(open));
      button.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
    }
    button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
    header.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setOpen(false);button.focus();}});
    nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
    small.addEventListener('change',()=>setOpen(false));
    document.addEventListener('click',e=>{if(!header.contains(e.target))setOpen(false);});
  }
  async function load(name){
    const target=document.getElementById('site-'+name);
    try{
      const response=await fetch(new URL('assets/partials/'+name+'.html',root),{cache:'no-store'});
      if(!response.ok)throw Error(response.status);
      target.innerHTML=await response.text();
      for(const a of target.querySelectorAll('[data-route]')){
        const url=new URL(a.dataset.route,root);a.href=url.href;
        if(url.pathname===current)a.setAttribute('aria-current','page');
      }
      if(name==='header')setupMenu(target);
    }catch(e){target.textContent='No se pudo cargar '+name;console.error(e);}
  }
  load('header');load('footer');
})();
