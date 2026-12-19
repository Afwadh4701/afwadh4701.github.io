'use strict';
const media = {
  ros: [
    ['Terrain','terrain.svg','Overhead plan of scenario 3, drawn from the Gazebo world file. Two irrigation channels flank the lane. The short blue lines show the ten ruts.'],
    ['Planner results','trials'],
    ['Speed','supervisor_odom_speed_comparison.png','Mean speed fell in all three supervised runs. Odometry measures how fast the rover actually moved.'],
    ['Duration','supervisor_duration_comparison.png','All three supervised runs took longer. The diagonal crossing took 84.36 seconds with the supervisor and 75.08 seconds without it.'],
    ['Risk','supervisor_mean_risk_comparison.png','Mean terrain risk fell in two runs and rose slightly in the higher-speed run.'],
    ['Roughness','supervisor_mean_roughness_comparison.png','Mean motion roughness for three pairs of DWA runs, with and without velocity regulation.']
  ],
  mv: [
    ['Cup recording','Robot.mp4','In my 18-second recording, the red cup moves across a textured tablecloth.'],
    ['Trajectory','trajectory.png','Measured and filtered cup positions in the Python replay. Jitter fell from 0.590 to 0.414 pixels.']
  ],
  ir: [
    ['Controller states','line-states.png','The line-following controller switched between four states over 1,875 samples. The ground sensors detected the line again after each wall-following segment.'],
    ['Fitness function','fitness.png','These calculated examples show how the evolutionary controller scores wheel speed differences and obstacle direction.']
  ],
  fan: [
    ['Prototype','hardware-running.jpg','My prototype running with a DC fan, motor driver, sensor and LCD.'],
    ['Dashboard','gui-analytics.png','The Python dashboard plots measurements from the serial connection. The output value is the PWM command sent to the motor driver.'],
    ['Circuit','circuit-schematic.png','The circuit connects the ATmega328P to the sensor, I²C display and motor driver.']
  ],
  ip: [
    ['Fourier reconstruction','descriptor-comparison.png','The original 44-point cross and four reconstructions. The root mean square displacement measures the distance between corresponding boundary points.']
  ]
};
const get = id => document.getElementById(id);
const views = get('views'), gallery = get('gallery'), trials = get('times'), picker = get('case');
const scenes = ['Baseline farm','Uneven ground','Rutted terrain'];
for (const [i, scene] of scenes.entries()) {
  const group=document.createElement('optgroup');
  group.label=scene;
  routes.forEach(([id,name],idx) => {
    if (Number(id[1]) === i+1) group.append(new Option(id+' · '+name,idx));
  });
  picker.append(group);
}
picker.value=String(routes.findIndex(row=>row[0]==='S3E06'));
function comparison() {
  const [id, ,timeD,timeT,errorD,errorT] = routes[Number(picker.value)];
  const bars=get('bars');
  bars.replaceChildren();
  function pair(title,values,maximum,unit,digits) {
    const h=document.createElement('h4'); h.textContent=title; bars.append(h);
    values.forEach((v,j) => {
      const row=document.createElement('div'); row.className='bar';
      const track=document.createElement('span'),fill=document.createElement('i'),num=document.createElement('b');
      fill.style.width=(v*100/maximum)+'%';track.append(fill);num.textContent=v.toFixed(digits)+' '+unit;
      row.append(j?'TEB':'DWA',track,num);bars.append(row);
    });
  }
  pair('Mean travel time',[timeD,timeT],140,'s',2);
  pair('Mean final goal error',[errorD,errorT],0.4,'m',3);
  const verdict=document.createElement('p');
  verdict.textContent=scenes[Number(id[1])-1]+'. '+(timeD<timeT?'DWA':'TEB')+' finished '+Math.abs(timeD-timeT).toFixed(2)+' s sooner on average. TEB ended '+((errorD-errorT)*100).toFixed(1)+' cm closer to the goal.';
  bars.append(verdict);
}
picker.addEventListener('change',comparison);

function showMedia(key,index) {
  [...views.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
  const [name,file,caption]=media[key][index];
  const frame=gallery.querySelector('.frame');frame.querySelector('video')?.pause();frame.replaceChildren();
  gallery.hidden=file==='trials';trials.hidden=!gallery.hidden;
  if(!trials.hidden){comparison();return;}
  if(file.endsWith('.mp4')) {
    const video=document.createElement('video');
    video.controls=true;video.playsInline=true;video.preload='metadata';video.muted=true;video.src='media/'+file+'#t=0.1';video.setAttribute('aria-label',caption);frame.append(video);
  } else {
    const link=document.createElement('a'),img=new Image();
    link.href='media/'+file;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label','Open full-size image — '+name);
    img.src=link.href;img.alt=caption;link.append(img);frame.append(link);
  }
  gallery.querySelector('figcaption').textContent=caption;
}


const all = sel => [...document.querySelectorAll(sel)];
const byID = Object.fromEntries(projects.map(p=>[p[0],p]));
const skills = skillGroups.flatMap(g=>g.slice(1));
const pick = (buttons,current) => buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===current)));
function element(tag,content,cls=''){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(content!==null)el.textContent=content;
  return el;
}
const home='https://github.com/Afwadh4701/';
function menu(open) {
  get('menu').setAttribute('aria-expanded',String(open));get('nav').classList.toggle('shown',open);
}
get('menu').onclick=()=>menu(!get('nav').classList.contains('shown'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&get('nav').classList.contains('shown')){menu(false);get('menu').focus()}});
all('[data-hero]').forEach((b,i)=>b.onclick=()=>{
  pick(all('[data-hero]'),b);
  all('.hero-media img').forEach((img,j)=>img.hidden=i!==j);
  get('hero-cap').textContent=b.dataset.caption;
});
const clean = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const searchText=Object.fromEntries(projects.map(p=>[p[0],clean(p.slice(1,9).join(' ')+' '+p[11]+' '+skills.filter(s=>s.slice(2).includes(p[0])).map(s=>s[0]).join(' '))]));
function filterProjects(){
  const terms=clean(get('search').value).split(' '),category=get('category');
  let count=0;
  all('.project-list button').forEach(row=>{
    const id=row.dataset.open, cor=category.selectedIndex===0||category.value===byID[id][2];
    row.hidden=!(cor&&terms.every(t=>searchText[id].split(' ').some(word=>word.startsWith(t))));
    if(!row.hidden)count++;
  });
  get('count').textContent=count+(count===1?' project':' projects');get('empty').hidden=count>0;
}
get('search').oninput=get('category').onchange=filterProjects;
get('reset').onclick=()=>{get('search').value='';get('category').selectedIndex=0;filterProjects();get('search').focus()};
function goButton(id){
  const b=element('button',byID[id][1],'textlink');b.dataset.open=id;
  return b;
}
function skill(button){
  pick(all('[data-skill]'),button);
  const [name,desc,...ids]=skills.find(s=>s[0]===button.dataset.skill),box=get('proof');
  box.querySelector('h3').textContent=name;box.querySelector('p').textContent=desc;
  box.querySelector('div').replaceChildren(...ids.map(goButton));
}
all('[data-skill]').forEach(btn=>btn.onclick=()=>skill(btn));skill(all('[data-skill]')[0]);
all('[data-timeline]').forEach(btn=>btn.onclick=()=>{
  pick(all('[data-timeline]'),btn);
  all('[data-type]').forEach(art=>art.hidden=btn.dataset.timeline!=='All'&&btn.dataset.timeline!==art.dataset.type);
});
function teamFigure(id){
  const target=get('team'), gantry=id==='sort';
  const table=element('table',null);
  table.createCaption().textContent=gantry?'Shelf selection by surname':'Recorded model results';
  const head=table.createTHead().insertRow();
  for(const v of gantry?['Initial','Destination']:['Model','Measure','Result'])head.append(element('th',v));
  const body=table.createTBody();
  const rows=gantry?[['A–F','Shelf 1'],['G–L','Shelf 2'],['M–R','Shelf 3'],['S–Z','Shelf 4'],['Unreadable after retry','Separate bin']]:[['Random forest','R²','0.980'],['XGBoost','R²','0.949'],['EfficientNetB0','Accuracy','88.27%']];
  rows.forEach(r=>{const row=body.insertRow();r.forEach(x=>row.insertCell().textContent=x)});
  target.replaceChildren(table,element('p',gantry?'The conveyor carries the envelope from the reading area to a fixed pickup point. A Cartesian gantry then moves it along three linear axes.':'The regressors predict calories from nutrient values. The classifier recognises food in images. Each task has its own evaluation measure.'));
}
function selectMedia(id){
  const shared=!media[id];get('team').hidden=!shared;views.replaceChildren();views.hidden=shared;
  if(shared){trials.hidden=true;gallery.hidden=true;teamFigure(id);return}
  media[id].forEach(([name],idx)=>{
    const btn=element('button',name);btn.type='button';btn.onclick=()=>showMedia(id,idx);views.append(btn);
  });
  views.hidden=media[id].length===1;
  showMedia(id,0);
}
function addLink(label,url){
  const link=element('a',label,'textlink');link.href=url;
  get('case-links').append(link);
}
const caseDialog=get('project'),guide=get('guide');
function renderCase(id){
  const [,title,,kind,tools,,problem,action,result,label,url]=byID[id];
  if(guide.open)guide.close();
  get('case-title').textContent=title;get('case-tech').textContent=tools;get('case-tag').textContent=kind;
  get('case-text').replaceChildren(...[['The challenge',problem],['My contribution',action],['Results',result]].flatMap(([h,t])=>[element('h3',h),element('p',t)]));
  get('case-links').replaceChildren();get('share').querySelector('span').textContent='Copy project link';
  if(repositories[id]){
    const base=home+repositories[id];addLink('View repository',base);addLink(label,url.startsWith('https:')?url:base+'/'+url);
  }else addLink('View résumé',document.querySelector('.cv').href);
  selectMedia(id);
  if(!caseDialog.open)caseDialog.showModal();
  caseDialog.scrollTop=0;
}
const slug={ros:'rover-navigation',mv:'machine-vision',fan:'fan-controller',ir:'webots',ip:'image-processing',sort:'letter-sorting',food:'food-recognition'};
function caseKey(){return Object.keys(slug).find(k=>location.hash==='#project/'+slug[k])}
function syncHash(){
  const id=caseKey();if(id)renderCase(id);else if(caseDialog.open)caseDialog.close();
}
function openCase(id){
  if(!byID[id])return;
  history.pushState({portfolioCase:true},'','#project/'+slug[id]);
  renderCase(id);
}
caseDialog.addEventListener('close',()=>{
  caseDialog.querySelector('video')?.pause();
  if(caseKey()){
    if(history.state?.portfolioCase)history.back();else history.replaceState(null,'','#work');
  }
});
window.addEventListener('hashchange',syncHash);syncHash();
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-open]');if(b)openCase(b.dataset.open);
});
for(const dialog of [guide,caseDialog]){
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
  });
}
async function copy(text,target,normal){
  try{await navigator.clipboard.writeText(text);target.textContent='Copied';setTimeout(()=>{if(target.textContent==='Copied')target.textContent=normal},2400)}
  catch{window.prompt('Select and copy this text',text)}
}
get('copy').onclick=()=>copy('afwadh@gmail.com',get('copied'),'');
get('share').onclick=()=>copy(location.origin+location.pathname+location.hash,get('share').querySelector('span'),'Copy project link');
const answers=[
  ['What was your MSc dissertation about?',/\b(?:dissertation|thesis|research|dwa|teb|rover|ruts?|agricultur\w*|navigation|ros1?|gazebo|planners?|sand|odometry|lidar)\b/,'I compared DWA and TEB in 24 simulated conditions. DWA was faster in 23. TEB finished closer to the goal in all 24. I also wrote a supervisor that adjusted speed and acceleration limits on rough ground.',['ros']],
  ['What hardware have you built?',/\b(?:hardware|fans?|atmega\w*|arduino|microcontroller|embedded|pwm|temperature|prototypes?|circuit|motor driver|dht11|uart)\b/,'I built a temperature-controlled fan with an ATmega328P, a DHT11 sensor and a motor driver. My Python dashboard supports manual control and session export.',['fan']],
  ['Where have you worked?',/\b(?:intern\w*|work experience|employment|career|tenzotech|strokx|jobs?|where have you worked|companies)\b/,'I worked on customer and product analysis at Tenzotech and completed two internships at Strokx Technologies, one in machine learning and one in Python development.','#experience'],
  ['What did you contribute to the Webots team?',/\b(?:epuck|e puck|fitness|evolutionary|webots|behaviou?r|genetic|line following)\b/,'For the e-puck project, my main contributions were fitness functions and sensory expansion. I also worked with a team on a simulated letter sorting gantry.',['ir','sort']],
  ['How can I contact you?',/\b(?:contact|e mail|email|reach|hire|hiring|linkedin|phone|connect)\b/,'You can reach me at afwadh@gmail.com or on LinkedIn. I’m based in Dubai, UAE.','#contact'],
  ['Where did you study?',/\b(?:education|university|degree|graduat\w*|school|study|studied|msc|masters?|b tech|btech|gpa|schwein\w*|germany|exchange|taught)\b/,'I completed an MSc in Robotics at Heriot-Watt University Dubai in 2026. My B.Tech was in Robotics and Mechatronics at CHRIST University, with a six-month exchange at THWS in Germany.','#education'],
  ['Which projects use machine vision?',/\b(?:cameras?|vision|kalman|tracking|cup|stereo|opencv|triangulat\w*)\b/,'I tracked a red cup and reconstructed 3D points from stereo matches. I also used MATLAB to test image restoration and shape reconstruction.',['mv','ip']],
  ['What did your gantry do?',/\b(?:letters?|gantry|conveyor|sorting|shelf|automation|stateflow)\b/,'Our team used a conveyor and three linear axes to sort letters by surname. I worked on simulation and control sequencing. Placement was within 1.8 mm in simulation.',['sort']],
  ['How did you use machine learning?',/\b(?:machine learning|artificial intelligence|food|calories?|classification|tensorflow|random forest|data mining|dmml|xgboost|deep learning|ai)\b/,'Our team trained an image classifier for 17 food categories. In a separate regression task, we used nutrition data to predict calories.',['food']],
  ['How did you reconstruct a shape?',/\b(?:fourier|image processing|outline|reconstruct\w*|skeleton\w*|compression|boundary)\b/,'I used 44 boundary points and kept the strongest Fourier coefficients. Ten coefficients brought the root mean square displacement down to 0.017 pixels.',['ip']],
  ['Which projects used Python?',/\b(?:python)\b/,'I used Python for velocity supervision, tracking, Webots controllers, data analysis and my fan dashboard.',['ros','mv','ir','fan','food']],
  ['Which tools do you use?',/\b(?:skills?|technolog\w*|tools?|programming|stack|matlab|programming languages)\b/,'I use Python, Embedded C, ROS Noetic, Gazebo, Webots and MATLAB. The skills section links each tool to examples of my work.','#skills'],
  ['Can I see your résumé?',/\b(?:resume|cv)\b/,'My résumé covers my engineering projects, internships, education and contact details.','pdf'],
  ['Where are you based?',/\b(?:dubai|location|based|uae|who are|introduce|about you|who is|yourself|background)\b/,'I’m Afwadh Vezhapilly Basheer, a Dubai-based robotics and mechatronics engineer. I work on mobile robots, vision and embedded systems.','#about'],
  ['What languages do you speak?',/\b(?:speak|spoken languages|german|english|hindi|malayalam|languages)\b/,'Malayalam is my native language. I speak fluent English, intermediate Hindi and basic German.','#about'],
  ['What projects are on GitHub?',/\b(?:github|repos\w*|projects?|software|code|portfolio)\b/,'I have five public project repositories and two more team case studies. Each public case study includes its source link.','#index']
];
function matchAnswer(q){
  const exact=answers.find(a=>clean(a[0])===q);
  if(exact)return exact;
  const matches=answers.filter(([,f])=>f.test(q));
  if(!matches.length)return;
  const rank=([,f])=>Math.max(...Array.from(q.matchAll(new RegExp(f.source,'g')),m=>/^(?:projects?|code|software|languages|skills?|study|about you|tools?|where|programming|research)$/.test(m[0])?1:m[0].length));
  return matches.sort((a,b)=>rank(b)-rank(a))[0];
}
function respond(question){
  const q=clean(question);if(!q){get('question').focus();return}
  const result=get('answer');
  const found=matchAnswer(q);
  const hits=projects.filter(p=>q.split(' ').some(word=>word.length>=4&&!['tell','what','about','does','your','have','with','when','which','work','were','this','give','more','know','into','from','project','please'].includes(word)&&searchText[p[0]].includes(word))).map(p=>p[0]);
  const [, ,response,target]=found||[null,null,hits.length?'These projects may be relevant.':'I couldn’t find that in my project notes or résumé. You can ask me directly by email.',hits.length?hits:'#contact'];
  result.replaceChildren(element('p',response));
  if(Array.isArray(target))result.append(...target.map(goButton));
  else {
    const labels={'#experience':'View internships','#education':'View education','#skills':'Explore skills','#contact':'Contact me','#about':'About me','#index':'Browse projects','pdf':'View résumé'};
    const a=element('a',labels[target],'textlink');a.href=target==='pdf'?document.querySelector('.cv').href:target==='#education'?'#experience':target;
    a.onclick=()=>{guide.close();if(['#experience','#education'].includes(target))get('experience').querySelector('[data-timeline="'+(target==='#education'?'Education':'Experience')+'"]').click()};
    result.append(a);
  }
  result.scrollIntoView({block:'nearest'});
}
get('ask').onclick=()=>{guide.showModal();get('question').focus()};
get('qform').onsubmit=e=>{e.preventDefault();respond(get('question').value)};
answers.slice(0,5).forEach(([q])=>{const b=element('button',q);b.onclick=()=>{get('question').value=q;respond(q)};get('shortcuts').append(b)});
