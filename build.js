// Run with Node.js from this folder. Pages serves the generated HTML as-is.
const fs = require('node:fs');
const projects = require('./content.js');
const {name,role,url,gh,linkedin,email,pdf,skills,roles,degrees,questions} = require('./src/profile.js');
const icon = require('./src/icons.js');
const trials = require('./src/conditions.json');
const esc = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const list = (xs,fn)=>xs.map(fn).join('\n');
const one = slug=>projects.find(p=>p.slug===slug);
const route = p=>'projects/'+p.slug+'/index.html';
const root = p=>gh+'/'+p.repo;
const source = (p,path)=>/^https:/.test(path)?path:root(p)+'/'+(path.startsWith('releases/')?path:path.startsWith('tree:')?'tree/main/'+path.slice(5):'blob/main/'+path);
const link = (href,title,cls='',glyph='',accessible='')=>`<a${accessible?' aria-label="'+esc(accessible)+'"':''} href="${esc(href)}" class="${cls}">${glyph?icon(glyph):''}${esc(title)}</a>`;
const label = text=>`<p class="kicker">${esc(text)}</p>`;
const button = (text,attr='',glyph='')=>`<button type="button" ${attr}>${glyph?icon(glyph):''}${esc(text)}</button>`;
const repoLink = p=>p.repo?link(root(p),'View repository','source','github','View repository for '+p.title):'<span class="private">Team case study</span>';
const sections=[['work','Projects'],['about','About'],['skills','Skills'],['experience','Experience'],['education','Education'],['contact','Contact']];
const socials = ()=>link(gh,'GitHub','social','github')+link(linkedin,'LinkedIn','social','linkedin');
function page(main,p) {
  const prefix=p?'../../':'', home=p?prefix+'index.html':'', path=p?'projects/'+p.slug+'/':'';
  const title=p?p.title+' | '+name:name+' | '+role;
  const desc=p?p.contribution+' '+p.finding:'I build controllers for mobile robots, track objects with cameras and connect sensors to motors. Explore my robotics projects, code and test results in Dubai.';
  const data=p?{'@context':'https://schema.org','@type':'Article',headline:p.title,description:desc,url:url+path,author:{'@type':'Person',name,url}}:{'@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@type':'Person',name,jobTitle:role,url,sameAs:[gh,linkedin],alumniOf:['Heriot-Watt University Dubai','CHRIST University']}};
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#081315"><link rel="canonical" href="${url+path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="${p?'article':'website'}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url+path}">
<meta property="og:image" content="${url}media/share.png"><meta property="og:image:alt" content="Afwadh Vezhapilly Basheer and a technical illustration of a four-wheel rover">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${prefix}media/mark.svg">
${p?'':'<link rel="preload" as="image" href="media/survey.svg" fetchpriority="high">'}
<link rel="stylesheet" href="${prefix}style.css">
<script type="application/ld+json">${JSON.stringify(data)}</script>
<script defer src="${prefix}portfolio.js"></script>
</head><body id="top" class="${p?'case '+p.icon:'home'}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">
<a class="brand" href="${home}#top" aria-label="Afwadh Basheer, home"><img width="36" height="36" alt="" src="${prefix}media/mark.svg">Afwadh Basheer</a>
${button('Menu','id="menu" aria-expanded="false" aria-controls="nav"','menu')}
<nav aria-label="Main" id="nav">${list(sections,([id,t])=>link(id==='contact'?'#contact':home+'#'+id,t))}</nav>
${link(prefix+pdf,'Résumé','compact','pdf')}
</div></header>
<main id="main" tabindex="-1">${main}</main>
<footer id="contact" class="band"><div class="wrap">
${label('Contact')}<h2>Get in touch</h2>
<p>For robotics, automation or embedded systems work, you can reach me by email.</p>
<div class="actions"><a class="email" href="mailto:${email}">${email}</a>${button('Copy email','data-copy="'+email+'"','copy')}</div>
<div class="bottom">${socials()}<a class="social" href="${prefix+pdf}" download>${icon('pdf')}Download résumé (PDF)</a><a href="#top">Back to top</a></div></div></footer>
<div id="notice" role="status"></div>
</body></html>`;
}
function hero(){
 return `<section class="hero" aria-labelledby="name">
 <div class="wrap intro">
  <div class="lead">
    <p class="location">${icon('pin')} Dubai, UAE</p>
    <h1 id="name">Afwadh<br><span>Vezhapilly Basheer</span></h1>
    <p class="role">Robotics &amp; Mechatronics Engineer</p>
    <p class="opening">I build controllers for mobile robots and embedded systems. For my MSc, I tested how a rover handles loose sand and wheel ruts.</p>
    <div class="actions">${link('#work','Explore projects','primary','grid')}${link(pdf,'View résumé','outline','pdf')}</div>
    <div class="socials">${socials()}${button('Ask me','id="hero-ask" data-ask aria-haspopup="dialog"','chat')}</div>
  </div>
  <div class="instrument" aria-label="Rover dissertation preview" role="group">
   <div class="scenes">
    <figure id="rover" class="scene">
     <div class="plate">
      <svg aria-hidden="true" class="scan" viewBox="0 0 718 470">
       <g fill="none" stroke="currentColor" transform="translate(281 139) scale(1 .47)">
       <circle r="182" opacity=".38"/><circle r="222" stroke-dasharray="2 6"/><circle r="230" stroke-dasharray="36 8 3 8" opacity=".58"/><circle r="264" opacity=".27"/>
       <path d="M0 0L-222 -113A249 249 0 0 1 -32 -247Z" fill="currentColor" opacity=".12"/></g>
      </svg>
      <img class="rover-art" fetchpriority="high" src="media/chassis.svg" width="718" height="470" alt="Concept drawing of a four-wheel Jackal-type rover with a laser scanner above the front axle.">
      <svg aria-hidden="true" class="callouts" viewBox="0 0 718 470" fill="none" stroke="currentColor" stroke-width="1.3">
       <path d="M281 118 213 50H60M566 307 634 386H698"/><g fill="#ffb659" stroke="#142927" stroke-width="2"><circle cx="281" cy="118" r="5"/><circle cx="566" cy="307" r="5"/></g>
      </svg>
      <span class="tag scanner">LiDAR</span><span class="tag drive">4WD</span>
     </div>
     <figcaption>Simulated rover · Concept illustration</figcaption>
    </figure>
    <figure id="terrain" class="scene" hidden><div class="plate"><img src="media/terrain.svg" width="900" height="485" alt="Gazebo plan showing irrigation lines, a 15 m soft-sand patch and ten ruts."></div><figcaption>Scenario 3 · Ten shallow ruts cross the sand patch.</figcaption></figure>
    <div class="scene" id="results" hidden><div class="plate"><div class="verdict">${label('24 simulated conditions')}<strong>23 of 24</strong><p>DWA finished sooner on average. TEB finished closer to the goal in every condition.</p>${link(route(projects[0])+'#experiment','Compare the runs','source')}</div></div><p class="caption">The full sand crossing was the exception on time.</p></div>
   </div>
   <div class="switch" role="group" aria-label="Explore the simulation">${list(['Rover','Terrain','Results'],(t,i)=>button(t,'data-scene aria-controls="'+t.toLowerCase()+'" aria-pressed="'+(!i)+'"',t.toLowerCase()))}</div>
  </div>
 </div></section>`;
}
function catalog(){
 return `<section class="band" id="work" aria-labelledby="projects-title"><div class="wrap">
  <div class="heading"><div>${label('Engineering portfolio')}<h2 id="projects-title">Projects</h2></div>
  ${button('Ask me','id="ask" data-ask aria-haspopup="dialog"','chat')}</div>
  <div id="index" class="filters">
    <label>${icon('search')}<input type="search" id="search" aria-label="Search projects" placeholder="Search by tool or topic"></label>
    <select aria-label="Project discipline" id="filter"><option value="">All disciplines</option>${list([...new Set(projects.map(p=>p.category))],x=>'<option>'+x+'</option>')}</select>
    <span id="count" role="status">${projects.length} projects</span>
  </div>
  <div class="records">${list(projects,p=>`<article data-slug="${p.slug}" data-group="${p.category}" data-terms="${esc(p.search)}">
   <div class="thumb ${p.icon}">${thumb(p)}</div>
   <div class="description"><p class="meta">${p.context}</p><h3><a href="${route(p)}">${p.title}</a></h3><p>${p.contribution} ${p.finding}</p><p class="tools">${p.tools}</p></div>
   <div class="jump">${link(route(p),'Explore project','outline','','Explore project — '+p.title)}${repoLink(p)}</div></article>`)}</div>
  <div id="empty" hidden><p>No results for this combination.</p>${button('Clear filters','id="reset"')}</div>
  </div></section>`;
}
function thumb(p){
 const imgs={rover:'terrain.svg',vision:'cup-tracking.svg',fan:'fan-control.svg',epuck:'epuck.svg',shape:'boundary.svg',gantry:'transfer.svg',food:'nutrition.svg'};
 return `<img src="media/${imgs[p.icon]}" loading="lazy" alt="" width="270" height="165">`;
}
function about(){
 return `<section class="band" id="about"><div class="wrap split"><div>${label('About me')}<h2>From a sensor reading to a motor command</h2></div><div>
 <p class="large">I’m a robotics and mechatronics engineer based in Dubai. I like working on the point where software changes how a machine moves.</p>
 <p>I studied Robotics and Mechatronics at CHRIST University in Bangalore and completed my MSc in Robotics at Heriot-Watt University Dubai. My exchange in Schweinfurt introduced me to industrial robot dynamics and machine vision.</p>
 <p>On my fan prototype, I could check a temperature reading against the command sent to the motor. On the simulated rover, I had to ask a different question. How far did it actually move when the wheels turned? That distinction shapes how I test controllers.</p>
 ${link(pdf,'View résumé','source','pdf')}
 </div></div></section>`;
}
function background(){
 const timeline=(id,title,head,records)=>`<section id="${id}" class="band"><div class="wrap split"><div>${label(head)}<h2>${title}</h2></div><div class="timeline">${list(records,([period,role,place,note])=>`<article><p class="meta">${period}</p><h3>${esc(role)}</h3><strong>${place}</strong><p>${note}</p></article>`)}</div></div></section>`;
 return `<section class="band" id="skills"><div class="wrap split"><div>${label('Tools in practice')}<h2>Skills</h2></div><div>
 ${list(skills,([area,tech,example,slugs],i)=>`<details ${i?'':'open'}><summary>${area}</summary><strong>${tech}</strong><p>${example}</p>${list(slugs,id=>link(route(one(id)),one(id).title,'source'))}</details>`)}</div></div></section>
 ${timeline('experience','Experience','Internships',roles)}
 ${timeline('education','Education','Academic background',degrees)}
 <dialog id="guide" aria-labelledby="guide-title">
 <div class="heading"><h2 id="guide-title">Ask me</h2>${button('Close','id="close"','close')}</div>
 <p class="guide-intro">Choose a question or type your own. Answers come from my projects and résumé. Questions stay in this tab.</p>
 <div id="thread" tabindex="0" role="region" aria-label="Conversation" hidden><div id="history"></div><div id="answer" role="status"></div></div>
 <div class="examples">${list(questions.slice(0,3),([q])=>button(q,'data-question'))}</div>
 <form id="ask-form" autocomplete="off"><label for="question">Your question</label>
 <div class="actions"><input id="question" type="text" placeholder="Try “Webots”" enterkeyhint="send" required maxlength="180" autofocus><button class="primary">Ask</button></div></form>
 ${button('Clear conversation','id="clear-chat" hidden')}
 <script type="application/json" id="answers">${JSON.stringify(questions.map(([q,a,t,k])=>[q,a,one(t)?route(one(t)):t==='pdf'?pdf:t,k]))}</script>
 </dialog>`;
}
function explorer(){
 const files=['scenario1/dwa_vs_teb_scenario1_comparison.csv','scenario2/scenario2_dwa_vs_teb_comparison.csv','scenario3/scenario3_dwa_vs_teb_comparison.csv'];
 const labels=['Baseline farm','Uneven terrain','High-noise terrain'];
 return `<section class="experiment" id="experiment">
 ${label('Experiment explorer')}<h2>Compare the planners</h2>
 <p>Choose a condition to compare elapsed time, distance from the goal and path length. The values are means over the accepted runs for each planner.</p>
 <label for="trial">Test condition</label><select id="trial">${list(labels,(l,i)=>`<optgroup label="${l}">${list(trials.filter(t=>+t[0][1]===i+1),([id,n])=>`<option value="${id}" ${id==='S3E06'?'selected':''}>${id} · ${n}</option>`)}</optgroup>`)}</select>
 <div aria-live="polite" id="comparison">
 ${list(trials,([id,n,d,t,a,b,m,v,num])=>{
  const i=+id[1]-1;
  return `<div data-trial="${id}" ${id==='S3E06'?'':'hidden'}>
  <p class="meta">${labels[i]} · ${num} ${num===1?'run':'runs'} per planner</p>
  <table><caption>${id} · ${n}</caption><thead><tr><th scope="col">Measure</th><th scope="col">DWA</th><th scope="col">TEB</th></tr></thead><tbody>
  ${list([['Time (s)',d,t],['Goal error (m)',a,b],['Path (m)',m,v]],([h,x,y])=>`<tr><th scope="row">${h}</th><td>${x}</td><td>${y}</td></tr>`)}
  </tbody></table>
  <p>${+d<+t?'DWA':'TEB'} finished <b>${Math.abs(d-t).toFixed(3)} s</b> sooner. TEB stopped <b>${((a-b)*100).toFixed(2)} cm</b> closer to the goal.</p>
  ${link(source(projects[0],'analysis/'+files[i]),'View source table','source')}</div>`
 })}</div></section>`;
}
function special(p){
 if(p.icon==='rover')return explorer();
 if(p.icon==='fan')return `<section class="experiment">${label('Firmware calculation')}<h2>Try the temperature rule</h2><p>Move the slider to check the command with the default thresholds. This reproduces the automatic mode calculation. It does not connect to a board.</p>
 <label for="temp">Temperature in °C</label><input type="range" id="temp" min="18" max="35" value="25"><output for="temp" id="command">25 °C · PWM 116 / 255</output>
 <p>Below 24 °C the command is zero. It starts at 100 at 24 °C and jumps to full output at 30 °C.</p></section>`;
 if(p.icon==='food')return `<section class="experiment">${label('69 test items')}<h2>Regression results</h2><table><caption>Reproduced from the repository test predictions</caption><thead><tr><th scope="col">Measure</th><th scope="col">Random Forest</th><th scope="col">XGBoost</th></tr></thead><tbody><tr><th scope="row">R²</th><td>0.9806</td><td>0.9688</td></tr><tr><th scope="row">MAE (kcal)</th><td>23.41</td><td>22.48</td></tr><tr><th scope="row">RMSE (kcal)</th><td>32.11</td><td>40.66</td></tr></tbody></table></section>`;
 if(p.icon==='gantry')return `<section class="experiment">${label('Routing logic')}<h2>Choose a destination</h2><label for="initial">Surname initial</label><select id="initial">${list(['A–F','G–L','M–R','S–Z','Unreadable after retry'],(x,i)=>`<option value="${i<4?'Shelf '+(i+1):'Reject bin'}">${x}</option>`)}</select><output id="shelf" for="initial">Shelf 1</output><p>This lookup illustrates the grouping rule. It does not read an image or run the simulation.</p></section>`;
 return p.note?`<aside class="experiment">${label('Related experiment')}<h2>${p.note[0]}</h2><p>${p.note[1]}</p></aside>`:'';
}
const dimensions = require('./src/dimensions.json');
function sizeFor(file){
 const pair=dimensions[file];
 return pair?`width="${pair[0]}" height="${pair[1]}"`:'';
}
function gallery(p){
 if(!p.media.length)return `<figure class="diagram"><img src="../../media/transfer.svg" alt="A conveyor carries a letter to a pickup point below three linear axes. A shelf and a separate reject bin receive the letters."><figcaption>Concept diagram of the handoff sequence. The layout is schematic.</figcaption></figure>`;
 return `<section aria-label="Project evidence" class="gallery">
 ${p.media.length>1?`<div role="group" aria-label="Choose evidence" class="options">${list(p.media,([t],i)=>button(t,'data-media aria-pressed="'+(!i)+'" aria-controls="view-'+i+'"'))}</div>`:''}
 ${list(p.media,([t,f,c],i)=>`<figure id="view-${i}" ${i?'hidden':''}>
 ${f.endsWith('.mp4')?`<video width="1280" height="720" preload="none" poster="../../media/cup.webp" controls muted playsinline aria-label="Silent cup tracking test" aria-describedby="cap-${i}" src="../../media/${f}"></video>`:`<a href="../../media/${f}" aria-label="Full image, ${esc(t)}"><img src="../../media/${f}" ${sizeFor(f)} alt="${esc(c)}" ${i?'loading="lazy"':''}></a>`}
 <figcaption id="cap-${i}">${c}</figcaption></figure>`)}
 </section>`;
}
function detail(p,i){
 const next=projects[(i+1)%projects.length];
 return `<article class="wrap study"><div class="trail">${link('../../index.html#work','All projects','source','grid')}${button('Copy project link','data-share','copy')}</div>
 <div class="case-intro">${label(p.context)}<h1>${p.title}</h1><p class="large">${p.lead}</p><p class="tools">${p.tools}</p>
 <div class="actions">${p.repo?link(root(p),'View repository','primary','github'):link('../../'+pdf,'View résumé','outline','pdf')}${p.icon==='rover'?link('#experiment','Compare 24 conditions','outline'):p.links.length?link('#sources','Project files','outline'):''}</div></div>
 <div class="case-body">
 <div class="narrative"><h2>The problem</h2><p>${p.problem}</p><h2>My contribution</h2><p>${p.contribution}</p>${list(p.method,([h,txt])=>`<h3>${h}</h3><p>${txt}</p>`)}</div>
 <div class="visuals">${gallery(p)}${special(p)}</div>
 </div>
 <div class="takeaway">${label('What I found')}<h2>${p.finding}</h2><p>${p.result}</p>${p.icon==='rover'?'<p>On the diagonal crossing, the supervisor reduced mean speed from 0.2472 to 0.2183 m/s. That 11.7% reduction added 9.28 seconds to the trip.</p>':''}<h3>Limits and next test</h3><p>${p.limitation} ${p.next}</p></div>
 ${p.links.length?`<section id="sources"><h2>Project files</h2><div class="actions">${repoLink(p)}${list(p.links,([t,u])=>link(source(p,u),t,'source'))}</div></section>`:''}
 <div class="next">${label('Next project')}${link('../../'+route(next),next.title,'next-title')}</div></article>`;
}
function write(path,text){fs.writeFileSync(path,text+'\n')}
write('index.html',page(hero()+catalog()+about()+background()));
for (const [i,p] of projects.entries()){
 fs.mkdirSync('projects/'+p.slug,{recursive:true});
 write(route(p),page(detail(p,i),p));
}
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'sitemap.xml');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+list(['',...projects.map(p=>'projects/'+p.slug+'/')],path=>'<url><loc>'+url+path+'</loc></url>')+'\n</urlset>');

