(()=>{
  const base=document.documentElement.dataset.base||'./';
  const articleURL=new URL(base,window.location.href);
  const config=window.CODEAUDIT_LINKS||{};
  const article=config.articulo?.trim()||articleURL.href;
  const solution=config.solucion?.trim()||new URL('app/', articleURL).href;
  let repository=config.repositorio?.trim()||'';
  if(!repository && location.hostname.endsWith('.github.io')){
    const user=location.hostname.split('.')[0];
    const parts=articleURL.pathname.split('/').filter(Boolean);
    if(parts[0] && parts[0]!==`${user}.github.io`) repository=`https://github.com/${user}/${parts[0]}`;
    else repository=`https://github.com/${user}/${user}.github.io`;
  }
  const targets={articulo:article,solucion:solution,repositorio:repository};
  document.querySelectorAll('[data-dest]').forEach(el=>{
    const kind=el.dataset.dest;
    if(targets[kind]) {el.setAttribute('href',targets[kind]); if(el.dataset.textUrl!==undefined)el.textContent=targets[kind];}
    else {el.href='#enlaces';el.title='Configura el enlace del repositorio en config/enlaces.js';if(el.dataset.textUrl!==undefined)el.textContent='Pendiente de publicar';}
  });
  const clone=repository?repository.replace(/\/$/,'')+'.git':'https://github.com/USUARIO/REPOSITORIO.git';
  document.querySelectorAll('[data-clone]').forEach(el=>el.textContent='git clone '+clone);
  const projectDir=repository?repository.replace(/\/$/,'').split('/').pop():'REPOSITORIO';
  document.querySelectorAll('[data-cd]').forEach(el=>el.textContent='cd '+projectDir);
  document.querySelectorAll('[data-repo-short]').forEach(el=>el.textContent=repository||'github.com/USUARIO/REPOSITORIO');
  document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async ()=>{
    const val=btn.dataset.copy==='clone'?'git clone '+clone:targets[btn.dataset.copy]||'';
    if(!val)return;
    try {await navigator.clipboard.writeText(val);const old=btn.textContent;btn.textContent='Copiado';setTimeout(()=>btn.textContent=old,1800);}catch{}
  }));
  const mobile=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');
  mobile?.addEventListener('click',()=>{const open=nav.classList.toggle('open');mobile.setAttribute('aria-expanded',String(open));});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mobile?.setAttribute('aria-expanded','false');}));
  document.querySelectorAll('[data-tabs]').forEach(tabs=>{
    tabs.querySelectorAll('button[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
      tabs.querySelectorAll('button[data-tab]').forEach(b=>b.classList.toggle('selected',b===btn));
      const holder=tabs.parentElement;
      holder.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==btn.dataset.tab);
    }));
  });
  const sections=[...document.querySelectorAll('section[id]')];
  if(sections.length && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.side-toc a').forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id));});},{rootMargin:'-18% 0px -75% 0px'});
    sections.forEach(s=>observer.observe(s));
  }
})();
