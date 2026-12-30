import {readFileSync as read, writeFileSync as write, mkdirSync, cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {profile,contact} from './profile.mjs';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const out='../dist';
mkdirSync(out,{recursive:true});
cpSync('assets',out+'/assets',{recursive:true});
for(const file of ['style.css','app.js']) cpSync(file,out+'/'+file);
const icons=JSON.parse(read('icons.json','utf8'));
const custom={
  GitHub:'<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.11.79-.25.79-.56v-2.17c-3.24.71-3.93-1.38-3.93-1.38-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.72 1.27 3.39.97.11-.75.41-1.27.74-1.56-2.59-.29-5.31-1.29-5.31-5.75 0-1.27.45-2.31 1.19-3.12-.12-.3-.52-1.48.11-3.08 0 0 .97-.31 3.19 1.19a11.16 11.16 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.6.23 2.78.11 3.08.74.81 1.19 1.85 1.19 3.12 0 4.47-2.73 5.45-5.32 5.74.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
  LinkedIn:'<rect x="1" y="1" width="22" height="22" rx="2.6" stroke="none" fill="currentColor"/><path fill="var(--paper)" stroke="none" d="M4.6 9.4h3.1v10H4.6zM6.15 4.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6M9.7 9.4h3v1.37h.05c.42-.79 1.45-1.64 3-1.64 3.19 0 3.79 2.1 3.79 4.84v5.43h-3.12v-4.81c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.99 1.25-1.99 2.54v4.9H9.7Z"/>',
  Power:'<path d="M10 2h4l4 20m-12 0L10 2M5 6h14m-16 5h18M7 17h10m-9-6 8 6m0-6-8 6M5 6v2m14-2v2M3 11v2m18-2v2M6 22l10-5m2 5L8 17"/>'
};
function svg(name,size=20){
  const body=custom[name]||icons[name];
  if(!body) throw Error(name);
  return `<svg class="icon i-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mark=`<svg viewBox="0 0 53 36" aria-hidden="true" width="53" height="36" class="mark"><path d="M3 5h11a13 13 0 1 1 0 26H3z" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><path d="M27 31V5h13a9 9 0 0 1 0 18H28" fill="none" stroke="var(--blue,#255ddd)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
write(out+'/favicon.svg',mark.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" color="#152342" '));
// A single family of curves, behind the portrait. No external illustration or runtime dependency.
function contours(){
  let paths='';
  for(let i=0;i<31;i++){
    const t=i/30, n=v=>Math.round(v*10)/10;
    const d=`M-30 ${n(335+110*t)}C180 ${n(465-40*t)} 210 ${n(100+240*t)} 480 ${n(180+118*t)} S780 ${n(470-120*t)} 1050 ${n(145+210*t)} S1240 ${n(98-100*t)} 1310 ${n(25+50*t)}`;
    paths+=`<path d="${d}"/>`;
  }
  return `<svg class="waves" xmlns="http://www.w3.org/2000/svg" width="1300" height="525" viewBox="0 0 1300 525" fill="none" stroke="currentColor" stroke-width=".92" aria-hidden="true">${paths}</svg>`;
}
const langs=['en','nb'];
function build(lang){
  const p=profile(lang),no=lang==='nb', t=(en,nb)=>no?nb:en;
  const {projects,jobs,certs,courses,expertise,papers,education}=p;
  const local=t('en-GB','nb-NO');
  function date(d,long=false){
    if(!d) return t('Present','d.d.');
    const dt=new Date(d.slice(0,7)+'-01T00:00:00Z');
    return (d.length===10?new Date(d+'T00:00:00Z'):dt).toLocaleDateString(local,{day:d.length===10?'numeric':undefined,month:long?'long':'short',year:'numeric',timeZone:'UTC'});
  }
  const time=d=>`<time datetime="${d}">${date(d)}</time>`;
  const range=(from,to)=>from===to?date(from,true)+' · '+t('1 month','1 måned'):time(from)+' – '+(to?time(to):date(null));
  const nav=[['overview',t('Overview','Profil')],['experience',t('Experience','Erfaring')],['skills',t('Skills','Kompetanse')],['research',t('Research','Forskning')],['credentials',t('Credentials','Sertifiseringer')]];
  const link=(url,txt,cls='')=>`<a href="${esc(url)}" class="${cls}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
  const plus=`<span class="plus">${svg('Plus',20)}</span>`;
  const tile=(ic,c='blue')=>`<span class="tile ${c}">${svg(ic==='UtilityPole'?'Power':ic,26)}</span>`;
  function project(x,i){
    const text=esc(x.role)+'<span class="sep"> · </span>'+esc(x.project);
    const next=x.from>p.updated.slice(0,7);
    return `<details class="job project" id="${x.id}" data-tech="${esc(x.stack.join('|'))}" ${i>=5?'data-older':''}>
      <summary>${tile(x.icon,x.color)}<span class="content"><span class="company">${esc(x.client)}${next?`<span class="flag" data-upcoming="${x.from}">${t('Upcoming','Kommende')}</span>`:''}</span><span class="role">${text}</span></span>
      <span class="date">${!x.to?t('From ','Fra ')+date(x.from,true):range(x.from,x.to)}</span>${plus}</summary>
      <div class="body">${x.via?`<p class="via">${svg('BriefcaseBusiness',16)}${t('Consultant from','Konsulent fra')} ${x.via}</p>`:''}
        <p>${esc(x.brief)}</p>
        ${x.points.length?'<ul>'+x.points.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':''}
        ${x.stack.length?'<div class="tags">'+x.stack.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>':''}
      </div></details>`;
  }
  function job([name,from,to,title,body,ic],i){
    return `<details class="job"><summary>${tile(ic,['blue','green','purple','blue','yellow','red'][i])}<span class="content"><span class="company">${esc(name)}</span><span class="role">${esc(title)}</span></span><span class="date">${range(from,to)}</span>${plus}</summary><div class="body"><p>${esc(body)}</p></div></details>`;
  }
  function cert([issuer,title,code,start,end,url]){
    const id=issuer.toLowerCase();
    const brand=issuer==='Microsoft'?'<span class="ms"><i></i><i></i><i></i><i></i></span>':issuer==='Oracle'?'<span class="ora"></span>':svg('Award',24);
    const verify=t('Verify','Se bevis');
    const active=issuer==='Microsoft'
      ? `<span class="cert-status"${end?' data-active-until="'+end+'"':''}${end?' hidden':''}>${t('Active','Aktiv')}</span>` : '';
    return `<li class="cert ${id}">
      <span class="issuer-icon" aria-hidden="true">${brand}</span>
      <div><span class="cert-title">${esc(title)}</span><span class="cert-id">${issuer} · ${code}${active}</span></div>
      <span class="cert-date">${t('Earned','Oppnådd')} ${time(start)}${end?'<br>'+t('Expires','Utløper')+' '+time(end):''}</span>
${url?`      <a class="proof" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${verify} · ${esc(title)}">${svg('Link',16)}${verify}</a>`:''}
    </li>`;
  }
  const doc=(long=false)=>'assets/Dipesh-Pradhan-'+t('EN','NO')+(long?'-'+t('Detailed','Detaljert'):'')+'.pdf';
  const other=t('no.html','index.html');
  const alt=t('Norsk','English');
  const menu=t('Menu','Meny');
  const url=contact.url+(no?'no.html':'');
  const download=t('Download CV','Last ned CV'),email=t('Get in touch','Ta kontakt');
  const downloads=`<div class="cvgroup"><a class="button primary" href="${doc()}" download>${svg('Download',19)}${download}</a><details class="formats pop">
    <summary aria-label="${t('More CV formats','Flere CV-formater')}">${svg('ChevronDown',17)}</summary>
    <div class="popover"><a href="${doc()}" download>${svg('FileText',19)}${t('Short CV','Kort CV')} <small>PDF · 2 ${t('pages','sider')}</small></a><a href="${doc(true)}" download>${svg('BookOpen',19)}${t('Detailed CV','Detaljert CV')} <small>PDF · 4 ${t('pages','sider')}</small></a></div></details></div>`;
  const social=(u,n)=>`<a href="${esc(u)}" class="social" target="_blank" rel="noopener noreferrer" aria-label="${n}" title="${n}">${svg(n,23)}</a>`;
  const toggle=`<div class="tabs" role="group" aria-label="${t('Experience type','Type erfaring')}">
    <button aria-pressed="true" aria-controls="projects" type="button">${t('Projects','Prosjekter')}</button>
    <button aria-pressed="false" aria-controls="employment" type="button">${t('Employment','Arbeidsgivere')}</button></div>`;
  const cta=`<a class="button secondary" href="mailto:${contact.email}" data-open-contact aria-label="${email}">${svg('Mail',19)}${email}</a>`;
  const filterTech=['Java','Kotlin','React','TypeScript','Spring Boot','Kafka','PostgreSQL','Kubernetes','Azure','Google Cloud','Python','Go'];
  const filter=`<details class="filter pop"><summary aria-label="${t('Filter by technology','Filtrer etter teknologi')}">${svg('SlidersHorizontal',17)}<span>${t('Filter','Filtrer')}</span></summary><div class="popover">
    <div class="small-label">${t('Technology','Teknologi')}</div>
    <div class="choices">${filterTech.map(s=>`<button type="button" data-select="${s}" aria-pressed="false">${s}</button>`).join('')}</div></div></details>`;
  const tagline=esc(p.title);
  const title='Dipesh Pradhan, PhD · '+tagline+' · '+t('Oslo, Norway','Oslo, Norge');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(p.intro)}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${contact.url}"><link rel="alternate" hreflang="nb" href="${contact.url}no.html"><link rel="alternate" hreflang="x-default" href="${contact.url}">
<meta property="og:type" content="profile"><meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${esc(p.intro)}"><meta property="og:image" content="${contact.url}assets/dipesh-pradhan.jpg"><meta property="og:image:alt" content="Dipesh Pradhan">
<meta name="theme-color" content="#ffffff"><link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="preload" href="assets/fonts/DMSans_700Bold.ttf" as="font" type="font/ttf" crossorigin>
<script>try{document.documentElement.dataset.theme=localStorage.getItem('dipesh-theme')==='dark'?'dark':'light'}catch{}</script>
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:contact.name,url:contact.url,image:contact.url+'assets/dipesh-pradhan.jpg',jobTitle:p.title,worksFor:{'@type':'Organization',name:'Gren Utvikling'},alumniOf:{'@type':'CollegeOrUniversity',name:'University of Oslo'},sameAs:[contact.github,contact.linkedin,contact.orcid,contact.scholar],knowsAbout:['Software architecture','Java','Kotlin','React','Software testing']})}</script>
<script src="app.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t('Skip to content','Hopp til innhold')}</a>
<header id="bar"><div class="wrap navigation">
<a href="#overview" aria-label="Dipesh Pradhan" class="signature">${mark}</a>
<nav aria-label="${t('Main','Hovedmeny')}" id="links">${nav.map(([id,txt],i)=>`<a href="#${id}" ${!i?'aria-current="location"':''}>${txt}</a>`).join('')}</nav>
<div class="utilities">
<a class="switch-lang" hreflang="${t('nb','en')}" href="${other}" lang="${t('nb','en')}">${svg('Globe',18)}${alt}</a>
<button id="theme" type="button" aria-label="${t('Dark mode','Mørk modus')}" aria-pressed="false">${svg('Moon',20)}${svg('Sun',20)}</button>
<button type="button" id="nav-toggle" aria-controls="links" aria-expanded="false" aria-label="${menu}">${svg('Menu',23)}${svg('X',23)}</button>
</div></div></header>
<main id="main">
<section id="overview" aria-labelledby="name">
<div class="art">${contours()}</div>
<div class="wrap hero">
  <div class="headline">
    <div class="place">${svg('MapPin',17)}${p.location}</div>
    <h1 id="name">Dipesh Pradhan<span>, PhD</span></h1>
    <p class="headline-role">${tagline}</p>
  </div>
  <div class="portrait"><img src="assets/dipesh-pradhan.jpg" width="400" height="295" fetchpriority="high" alt="Dipesh Pradhan"></div>
  <div class="bio"><p>${esc(p.intro)}</p>
    <div class="actions">${downloads}${cta}<div class="socials">${social(contact.linkedin,'LinkedIn')}${social(contact.github,'GitHub')}</div></div>
  </div>
</div>
</section>
<section id="experience" class="section wrap" aria-labelledby="experience-label">
  <div class="section-top"><h2 id="experience-label">${nav[1][1]}</h2><div class="exp-controls">${toggle}${filter}</div></div>
  <div id="projects">
    <h3 class="fallback">${t('Projects','Prosjekter')}</h3>
    <div id="active-filter" hidden><span aria-live="polite"></span><button type="button" id="clear-filter">${t('Clear filter','Fjern filter')}${svg('X',16)}</button></div>
    <div class="entries">${projects.map(project).join('')}</div>
    <button type="button" id="older" aria-expanded="false"><span>${t('Show earlier projects','Vis tidligere prosjekter')}</span><span>${t('Show fewer projects','Vis færre prosjekter')}</span>${svg('ChevronDown',17)}</button>
  </div>
  <div id="employment"><h3 class="fallback">${t('Employment','Arbeidsgivere')}</h3><div class="entries">${jobs.map(job).join('')}</div></div>
</section>
<section id="skills" class="tint"><div class="section wrap">
  <h2>${t('Technical expertise','Teknisk kompetanse')}</h2>
  <div class="skill-grid">${expertise.map(([ic,name,arr])=>`<div><h3>${svg(ic,22)}${esc(name)}</h3><p>${arr.map(esc).join(' · ')}</p></div>`).join('')}</div>
  <div class="spoken">${svg('Languages',19)}<b>${t('Languages','Språk')}</b> ${p.languages}</div>
</div></section>
<section id="research" class="section wrap">
<div class="section-top"><h2>${t('Research &amp; education','Forskning og utdanning')}</h2>${link(contact.scholar,svg('BookOpen',19)+'Google Scholar','proof scholar')}</div>
<div class="split">
  <div class="research-copy"><p>${esc(p.research)}</p>
  <div class="academic-links">${link(contact.thesis,t('PhD thesis','Doktoravhandling'))} ${link(contact.defence,t('PhD defence','Disputas'))} ${link(contact.orcid,'ORCID')} ${link(contact.researchgate,'ResearchGate')}</div>
  <details class="papers"><summary>${svg('BookOpen',19)} ${t('Selected publications','Utvalgte publikasjoner')} (${papers.length})${plus}</summary>
  ${papers.map(([year,topic,journal,doi])=>link('https://doi.org/'+doi,esc(topic)+'<small>'+esc(journal)+' · '+year+'</small>','paper')).join('')}</details>
  </div>
  <div class="degrees">${education.map(([degree,college,date])=>`<div>${svg('GraduationCap',24)}<div><h3>${esc(degree)}</h3><p>${esc(college)}</p><small>${date}</small></div></div>`).join('')}</div>
</div></section>
<section id="credentials" class="tint"><div class="section wrap">
<div class="section-top"><h2>${t('Certifications','Sertifiseringer')}</h2>${link(contact.microsoft,svg('Award',18)+'Microsoft Learn','proof')}</div>
<ul class="certs">${certs.map(cert).join('')}</ul>
<details class="more"><summary>${t('Courses &amp; training','Kurs og videreutdanning')} (${courses.length})${plus}</summary><ul class="courses">${courses.map(([a,b,c])=>`<li><b>${esc(b)}</b><span>${esc(a)} · ${c}</span></li>`).join('')}</ul></details>
</div></section>
</main>
<footer><div class="wrap"><div><h2>${email}</h2><a class="mail" href="mailto:${contact.email}">${contact.email}</a></div>
<div class="foot-links">${link(contact.linkedin,'LinkedIn')}${link(contact.github,'GitHub')}<a href="${doc()}" download>${download}</a></div></div>
<div class="wrap colophon"><span>© Dipesh Pradhan · ${t('Updated','Oppdatert')} ${date(p.updated)}</span><a href="#overview">${t('Back to top','Til toppen')}</a></div></footer>
<dialog id="contact" aria-labelledby="contact-title"><div class="dialog-inner">
<button type="button" id="close" aria-label="${t('Close','Lukk')}">${svg('X',20)}</button>
<h2 id="contact-title">${email}</h2><p>Dipesh Pradhan · Gren Utvikling</p>
<a class="address" href="mailto:${contact.email}">${contact.email}</a><div class="dialog-actions">
<a class="button primary" href="mailto:${contact.email}">${svg('Mail',18)}${t('Email me','Send e-post')}</a>
<button class="button secondary" type="button" id="copy">${svg('Copy',18)}<span>${t('Copy email','Kopier e-post')}</span></button></div>
<div role="status" id="copy-result"></div>${link(contact.linkedin,'LinkedIn','proof')} · ${link(contact.github,'GitHub','proof')}</div></dialog>
</body></html>`;
}
for(const language of langs) write(out+(language==='nb'?'/no.html':'/index.html'),build(language));
write(out+'/.nojekyll','');
write(out+'/robots.txt','User-agent: *\nDisallow:\n');

