(() => {
  'use strict';
  const one = s=>document.querySelector(s), all = s=>[...document.querySelectorAll(s)];
  const root=document.documentElement, t=(en,nb)=>root.lang==='nb'?nb:en;
  const menu=one('#nav-toggle'), links=one('#links'),theme=one('#theme'),dialog=one('#contact');
  function applyTheme(dark){
    root.dataset.theme=dark?'dark':'light';
    theme.setAttribute('aria-pressed',String(dark));
    one('meta[name=theme-color]').content=dark?'#0d1729':'#ffffff';
  }
  applyTheme(root.dataset.theme==='dark');
  theme.onclick=()=>{
    applyTheme(root.dataset.theme!=='dark');
    try{localStorage.setItem('dipesh-theme',root.dataset.theme)}catch{}
  };
  const toggleMenu=open=>{links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))};
  menu.onclick=()=>toggleMenu(!links.classList.contains('open'));
  const pops=all('details.pop');
  function closePops(except){
    pops.forEach(p=>{if(p!==except)p.open=false});
  }
  document.addEventListener('click',e=>{
    if (!menu.contains(e.target))toggleMenu(false);
    closePops(e.target.closest('.pop'));
    if(e.target.closest('a[download]'))closePops();
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(links.classList.contains('open')){toggleMenu(false);menu.focus()}
    const opened=pops.find(x=>x.open);
    if(opened){opened.open=false;opened.querySelector('summary').focus()}
  });
  const tabs=all('.tabs button'),filter=one('.filter'),older=one('#older'),jobs=all('.project');
  let expanded=false,tech='';
  function view(id){
    tabs.forEach(button=>{
      const name=button.getAttribute('aria-controls'),chosen=name===id;
      button.setAttribute('aria-pressed',String(chosen));
      document.getElementById(name).hidden=!chosen;
    });
    filter.hidden=id!=='projects';
  }
  tabs.forEach(button=>button.onclick=()=>view(button.getAttribute('aria-controls')));
  const label=one('#active-filter'),choices=all('[data-select]');
  function show(){
    let count=0;
    jobs.forEach(job=>{
      job.hidden=tech?!job.dataset.tech.split('|').includes(tech):!expanded&&job.hasAttribute('data-older');
      if(!job.hidden)count++;
    });
    choices.forEach(b=>b.setAttribute('aria-pressed',String(tech===b.dataset.select)));
    label.hidden=!tech;
    label.querySelector('span').textContent=tech?tech+' · '+count+' '+(count===1?t('project','prosjekt'):t('projects','prosjekter')):'';
    older.hidden=!!tech;
    older.setAttribute('aria-expanded',String(expanded));
  }
  function setTech(val){
    tech=val;show();closePops();filter.querySelector('summary').focus({preventScroll:true});
  }
  choices.forEach(b=>b.onclick=()=>setTech(b.dataset.select===tech?'':b.dataset.select));
  one('#clear-filter').onclick=()=>setTech('');
  older.onclick=()=>{
    expanded=!expanded;
    show();
    if(expanded)one('[data-older] summary').focus({preventScroll:true});
    else one('#experience').scrollIntoView({block:'start'});
  };
  // Microsoft Learn shows the expiry just before midnight UTC, on the
  // previous UTC day relative to the displayed Norwegian date.
  for(const badge of all('[data-active-until]')){
    badge.hidden=Date.now()>=Date.parse(badge.dataset.activeUntil+'T00:00:00Z');
  }
  for(const upcoming of all('[data-upcoming]')){
    const today=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',timeZone:'Europe/Oslo'}).format(new Date());
    if(today>=upcoming.dataset.upcoming)upcoming.remove();
  }
  const sections=all('#links a').map(a=>[a,one(a.hash)]);
  let current=null;
  function updateNav(){
    const point=one('#bar').offsetHeight+Math.min(140,innerHeight*.21);
    const active=sections.filter(([,s])=>s.getBoundingClientRect().top<=point).at(-1)?.[0]||sections[0][0];
    if(active!==current){
      current?.removeAttribute('aria-current');active.setAttribute('aria-current','location');current=active;
    }
  }
  let scheduled=false;
  function updateSoon(){
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;updateNav()});
  }
  window.addEventListener('scroll',updateSoon,{passive:true});
  window.addEventListener('resize',updateSoon);
  if('ResizeObserver' in window)new ResizeObserver(updateSoon).observe(document.body);
  function follow(){
    const dest=document.getElementById(location.hash.slice(1));
    if(dest?.matches('.project')){
      expanded=dest.hasAttribute('data-older');tech='';view('projects');show();dest.open=true;
    }
    if(dest?.id==='employment'||dest?.id==='projects')view(dest.id);
    if(dest)requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}));
  }
  window.addEventListener('hashchange',follow);
  const language=one('.switch-lang');
  language.addEventListener('click',()=>{
    const dest=one('#experience').getBoundingClientRect().top<160&&!one('#employment').hidden&&current?.hash==='#experience'?'#employment':current?.hash||'';
    language.hash=dest;
  });
  if(typeof dialog.showModal==='function'){
    one('[data-open-contact]').addEventListener('click',e=>{
      e.preventDefault();one('#copy-result').textContent='';dialog.showModal();
    });
    one('#close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    one('#copy').onclick=async()=>{
      const link=one('.address');
      try{
        await navigator.clipboard.writeText(link.textContent);
        one('#copy-result').textContent=t('Email address copied.','E-postadressen er kopiert.');
      }catch{
        const range=document.createRange();range.selectNodeContents(link);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
        one('#copy-result').textContent=t('Address selected. Use Copy to save it.','Adressen er markert. Velg Kopier.');
      }
    };
  }
  view('projects');show();root.classList.add('js');follow();updateNav();
})();
