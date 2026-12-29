'use strict';
const $ = id => document.getElementById(id);
const all = q => [...document.querySelectorAll(q)];
const cards = all('[data-slug]');

// Preserve the seven original project links. Only navigate to an existing local case.
function legacyRoute() {
  const item=cards.find(x=>location.hash==='#project/'+x.dataset.slug);
  if(item) location.replace(item.querySelector('h3 a').href);
}
legacyRoute();
window.addEventListener('hashchange',legacyRoute);

const menu=$('menu'),nav=$('nav');
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))toggleMenu(false);
});
document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target)&&!menu.contains(e.target))toggleMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){
    toggleMenu(false);menu.focus();
  }
});
const anchors=all('#nav a');
function markSection(){
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const current=atEnd?'#contact':anchors.filter(a=>$(a.hash.slice(1))?.getBoundingClientRect().top<=120).at(-1)?.hash;
  for(const a of anchors){
    if(current===a.hash||(!current&&!cards.length&&a.hash==='#work'))a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
let busy=false;
window.addEventListener('scroll',()=>{
  if(!busy)requestAnimationFrame(()=>{markSection();busy=false});
  busy=true;
},{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>940)toggleMenu(false);markSection()});
markSection();

function panels(selector){
 const controls=all(selector);
 for(const b of controls)b.onclick=()=>{
   for(const c of controls){
    const region=$(c.getAttribute('aria-controls'));
    if(c!==b)region.querySelector('video')?.pause();
    region.hidden=c!==b;
    c.setAttribute('aria-pressed',String(c===b));
   }
 };
}
panels('[data-scene]');panels('[data-media]');
if($('trial')){
 const trial=$('trial');
 function choose(){for(const c of all('[data-trial]'))c.hidden=c.dataset.trial!==trial.value}
 trial.onchange=choose;
 window.addEventListener('pageshow',choose);choose();
}
if($('temp')){
 const t=$('temp');
 function pwm(){
   const v=Number(t.value), out=v<24?0:v>=30?255:100+Math.floor(100*(v-24)/6);
   $('command').value=v+' °C · PWM '+out+' / 255';
 }
 t.oninput=pwm;window.addEventListener('pageshow',pwm);pwm();
}
if($('initial')){
 const group=$('initial');
 function route(){ $('shelf').value=group.value; }
 group.onchange=route;window.addEventListener('pageshow',route);route();
}
let noticeTimer;
for(const b of all('[data-copy],[data-share]'))b.onclick=async()=>{
 const val=b.dataset.copy||document.querySelector('link[rel=canonical]').href;
 clearTimeout(noticeTimer);
 try {await navigator.clipboard.writeText(val);$('notice').textContent=b.dataset.copy?'Email copied':'Project link copied'}
 catch {window.prompt('Copy this value',val);return}
 noticeTimer=setTimeout(()=>{$('notice').textContent=''},2400);
};

if(cards.length){
 try{
  if(!sessionStorage.getItem('seen-rover')){
    document.querySelector('.hero').classList.add('reveal');
    sessionStorage.setItem('seen-rover','1');
  }
 }catch{/* Storage is optional. */}
 const norm=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9+]+/g,' ').trim();
 const terms=c=>norm(c.textContent+' '+c.dataset.terms+' '+c.dataset.group);
 const query=$('search'),filter=$('filter');
 function search(){
   let count=0;
   for(const c of cards){
    const match=(!filter.value||filter.value===c.dataset.group)&&norm(query.value).split(' ').every(w=>terms(c).includes(w));
    c.hidden=!match;if(match)count++;
   }
   $('count').textContent=count+' project'+(count===1?'':'s');
   $('empty').hidden=!!count;
 }
 query.oninput=filter.onchange=search;
 window.addEventListener('pageshow',search);
 $('reset').onclick=()=>{filter.value=query.value='';search();query.focus()};

 const dialog=$('guide'),box=$('question'),out=$('answer'),thread=$('thread');
 const notes=JSON.parse($('answers').textContent);
 const suggestions=all('[data-question]');
 const clear=$('clear-chat');
 let opener;
 // Use phrases first, so “machine vision” and “food classification” stay distinct.
 const matchers=notes.map(n=>new RegExp('\\b('+n[3]+')\\b','gi'));
 function findNote(q){
   const exact=notes.find(n=>norm(n[0])===q);
   if(exact)return exact;
   let best,score=0;
   matchers.forEach((re,i)=>{
     const hits=q.match(re)||[];
     const weight=hits.reduce((sum,x)=>sum+x.split(' ').length,0);
     if(weight>score){best=notes[i];score=weight}
   });
   return best;
 }
 function suggest(note){
   const relevant=notes.filter(n=>n!==note&&n[2]===note?.[2]);
   const rest=notes.filter(n=>n!==note&&!relevant.includes(n));
   const choices=[...relevant,...rest];
   suggestions.forEach((b,i)=>b.textContent=choices[i][0]);
 }
 function answer(){
   const text=box.value.trim(),q=norm(text);
   if(!q){box.focus();return}
   const note=findNote(q);
   const links={'#education':'Education','#experience':'Experience','#skills':'Skills','#contact':'Contact me','#work':'All projects','#about':'About me'};
   const hits=note?[]:cards.filter(c=>q.split(' ').some(w=>w.length>2&&!['the','what','any','and','can','with','your','for','how','you','have','about','where','used','does','which','was','are'].includes(w)&&terms(c).split(' ').includes(w)));
   // Keep only the six most recent exchanges, in memory, until the tab closes.
   const history=$('history');
   if(out.firstChild)history.append(out.firstChild);
   if(history.childElementCount>5)history.firstElementChild.remove();
   const item=document.createElement('div');
   function line(value,cls){
     const p=document.createElement('p');p.className=cls;p.textContent=value;item.append(p);
   }
   function jump(url,title){
     const a=document.createElement('a');
     a.className='source';a.href=url;a.textContent=title;a.onclick=()=>dialog.close();item.append(a);
   }
   line(text,'question-text');
   line(note?note[1]:hits.length?'Here’s where I cover that topic.':'I don’t have that answer in my project notes. You can ask me directly by email.','reply');
   if(note){
     const url=note[2];
     const project=cards.find(c=>c.querySelector('h3 a').getAttribute('href')===url);
     jump(url,links[url]||(url.endsWith('.pdf')?'View résumé':project.querySelector('h3 a').textContent));
   }else if(!hits.length)jump('#contact','Contact me');
   for(const c of hits){
     const a=c.querySelector('h3 a');jump(a.href,a.textContent);
   }
   thread.hidden=clear.hidden=false;
   out.append(item);box.value='';
   suggest(note);
   thread.scrollTop=out.offsetTop;
 }
 for(const b of all('[data-ask]'))b.onclick=()=>{
   opener=b;dialog.showModal();box.focus({preventScroll:true});
   thread.scrollTop=out.offsetTop;
 };
 dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
 $('close').onclick=()=>dialog.close();
 $('ask-form').onsubmit=e=>{e.preventDefault();answer()};
 for(const b of suggestions)b.onclick=()=>{box.value=b.textContent;answer()};
 clear.onclick=()=>{
   $('history').replaceChildren();out.replaceChildren();box.value='';
   clear.hidden=thread.hidden=true;suggest();box.focus();
 };
}
