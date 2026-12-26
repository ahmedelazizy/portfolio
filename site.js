(() => {
'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const header=$('header'), menu=$('#menu'), dialog=$('#detail'), content=$('article');
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>';
const certs=[
 ['Data Fundamentals','IBM SkillsBuild','Oct 2026',6,'https://www.credly.com/badges/c7b57be6-33b7-4635-8a1e-e48731f6b9e7'],
 ['Data Analysis Diploma · 130 hours','Instant','Sep 2026',0],
 ['Machine Learning Nanodegree','Udemy','Jul 2026',9,'https://ude.my/UC-29cb3f3a-e379-405b-a747-2cca483776b1'],
 ['Data Visualization with Python and New Methods in Matplotlib','Udemy','Apr 2026',8,'https://ude.my/UC-0a0dd048-4940-4eaa-acd6-2ffa1a5167f0']
];
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function localTime(){ $('#cairo').textContent=clock.format(new Date())+' Cairo' }
localTime();setInterval(localTime,15000);
const tech=['Python','SQL','Power BI','Excel','pandas','NumPy','DAX','Matplotlib'];
$('.track').innerHTML=[0,1].map(i=>`<div aria-hidden="${!!i}">${tech.map(t=>'<span>'+t+'</span>').join('')}</div>`).join('');
const projects=window.cases;
// One dot per shopper, normalized to a cohort of 1,000.
const dots=Array.from({length:1000},(_,i)=>`<circle cx="${40+11.4*(i%50)}" cy="${98+11*Math.floor(i/50)}" r="3.95" fill="${i<31?'#dcff62':'#f8f8ff'}" opacity="${i<31?1:.38}"/>`).join('');
projects[0].graphic=`<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#233eff"/><g fill="white" font-family="Manrope"><text x="36" y="53" font-size="25" font-weight="700">Repeat buyers</text><text x="606" y="53" font-size="23" text-anchor="end">31 in 1,000</text></g>${dots}</svg>`;
const curve=$('.ink path'),len=curve.getTotalLength();
const markers=[0,1,2].map((i)=>{
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
 dot.setAttribute('r',i===1?13:10);curve.parentNode.append(dot);return dot;
});
let cycle=0,frame=0,last=0,visible=true;
function follow(now){
 frame=0;
 if(document.hidden||!visible)return;
 if(playing&&last)cycle+=Math.min(64,now-last)/20500;
 last=now;
 markers.forEach((dot,i)=>{
 const t=(cycle+i/3+.055)%1;
 const point=curve.getPointAtLength(len*t);
 dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y);
 dot.setAttribute('opacity',Math.min(1,t*35,(1-t)*35));
 });
 if(playing)frame=requestAnimationFrame(follow);
}
function wake(){if(!frame){last=0;frame=requestAnimationFrame(follow)}}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe($('#home'));
document.addEventListener('visibilitychange',wake);
window.addEventListener('motionchange',wake);


// The covers use project facts and editorial illustrations, not simulated results.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const scenes=[
 `<g transform="translate(514 149) scale(.82) rotate(-33)">
  ${repeat(17,i=>`<circle r="${100+i*5}" fill="none" stroke="#fff" opacity=".17"/>`)}
  ${repeat(2,i=>`<g transform="rotate(${180*i})"><path d="M-118 0A118 118 0 0 1 98-66" fill="none" stroke="#dfff65" stroke-width="42"/><path d="M35-44L143-110 137-8Z" fill="#dfff65"/></g>`)}
  <g transform="rotate(33)" fill="white"><circle cy="-20" r="24"/><path d="M-44 40a44 36 0 0 1 88 0z"/></g>
 </g>`,
 `<g transform="translate(507 136) scale(.85)">
 ${repeat(19,i=>`<path d="M-235 ${i*25-295}l490 245M-235 ${i*25-295+245}l490-245" stroke="#572200" opacity=".18"/>`)}
 ${[[0,-61],[-98,-12],[98,-12],[0,37],[0,-79]].map(([x,y],i)=>`<g transform="translate(${x} ${y})" stroke="#27170f" stroke-width="2.4" stroke-linejoin="round">
 <path fill="${i===4?'#fff4cb':'#ffb77b'}" d="M-94 0 0-47 94 0 0 47Z"/><path fill="${i===4?'#ffe9ad':'#ff793f'}" d="M-94 0 0 47V137L-94 90Z"/>
 <path fill="#241c19" d="M0 47 94 0V90L0 137Z"/>
 <path fill="#fffcdf" d="M-58-18-38-28 56 19 56 50 36 60 36 29Z"/>
 <path stroke-width="4" d="M-77 66l35 17m-35-7 23 11"/></g>`).join('')}</g>`,
 `<g transform="translate(507 153) scale(.88) rotate(13)">
 ${repeat(14,i=>`<rect x="${-125-i*8}" y="${-120-i*8}" width="${250+i*16}" height="${240+i*16}" rx="46" stroke="#254938" fill="none" opacity=".2"/>`)}
 <path d="M-104-61H96L134 130H-124Z" fill="#103d34"/><path d="M-77-61H96L134 130H-84Z" stroke="#103d34" stroke-width="3" fill="#f5f6d8"/>
 <path d="M-39-43V-71a46 46 0 0 1 92 0V-43" stroke="#103d34" stroke-width="12" fill="none" stroke-linecap="round"/>
 <g transform="translate(16 36)">${repeat(12,i=>`<path d="M0-52V0" transform="rotate(${30*i})" stroke="#138465" stroke-width="11"/>`)}</g></g>`,
 `<g transform="translate(506 137) scale(.88) rotate(-19)">
 ${repeat(10,i=>`<rect x="-151" y="${-55-i*5}" width="302" height="188" rx="19" fill="#221938" stroke="#d2baff" stroke-width="1.4"/>`)}
 ${repeat(15,i=>`<path d="M15-99Q${124-i*9} -20 ${58+i*6} 86" stroke="#a481ff" fill="none" opacity=".72"/>`)}
 <rect x="-122" y="-45" width="50" height="38" rx="7" fill="#e7d9ff"/><path d="M-104-45V-7M-91-45V-7M-122-26H-72" stroke="#24183a"/>
 <circle cx="85" cy="-60" r="22" fill="#eeecff"/><circle cx="108" cy="-60" r="22" fill="#9870fc" opacity=".85"/>
 ${repeat(12,i=>`<circle cx="${-117+i*12+Math.floor(i/4)*10}" cy="36" r="3" fill="#f1eaff"/>`)}</g>`
];
const covers=[
 ['#233eff','#ffffff','3.1%','Repeat purchase rate','Across 99,441 orders, just 3.1% of customers bought again.'],
 ['#ff8750','#221712','≈180.5K','Order lines','I checked roughly 180,500 order lines to compare delays and profit margins.'],
 ['#a6e4c6','#103d34','TheLook','Shopping journey','I followed shoppers from their first visit through checkout and returns.'],
 ['#c7afff','#231739','06','Banking tables','I connected six tables to track account balances, transactions and loan maturities.']
];
$('#grid').innerHTML=projects.map((p,i)=>{
 const [bg,ink,metric,label,desc]=covers[i];
 return `<a class="card" href="#case-${i+1}" aria-label="Read case study: ${p.title}">
 <div class="graphic" aria-hidden="true"><svg viewBox="0 0 680 298" xmlns="http://www.w3.org/2000/svg">
 <rect width="680" height="298" fill="${bg}"/><g fill="${ink}">
 <text x="33" y="48" font-family="monospace" font-size="16" letter-spacing="2">PROJECT / 0${i+1}</text>
 <text x="30" y="195" font-family="Anton" font-size="${[123,86,85,120][i]}">${metric}</text>
 <text x="34" y="243" font-family="Manrope" font-size="23" font-weight="700">${label}</text>
 </g><g class="object">${scenes[i]}</g></svg></div>
 <div class="work-name"><h3>${p.title}</h3><span>${arrow}</span></div>
 <p>${desc}</p><div class="stack">${p.tools.map(t=>'<span>'+t+'</span>').join('')}</div></a>`
}).join('');


$('#certs').innerHTML=certs.map(([title,by,date],i)=>`<a class="cert" href="#certificate-${i+1}">${title}<small>${by} · ${date}</small>${arrow}</a>`).join('');
function external(url,label){return `<a class="pill primary" target="_blank" rel="noopener" href="${url}">${label} ${arrow}</a>`}
const modes=$('#theme');
function mode(night){
 document.documentElement.classList.toggle('night',night);
 modes.setAttribute('aria-pressed',String(night));
 $('meta[name="theme-color"]').content=night?'#11131c':'#f5f4ee';
}
mode(document.documentElement.classList.contains('night'));
modes.onclick=()=>{
 const night=modes.getAttribute('aria-pressed')!=='true';
 mode(night);
 try{localStorage.setItem('ahmed-appearance',night?'night':'light')}catch{}
};
let copied;
$('#copy').onclick=async()=>{
 const value=$('.email').textContent.trim();
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
  const field=document.createElement('textarea');field.value=value;field.style='position:fixed;opacity:0';document.body.append(field);field.select();
  try{ok=document.execCommand('copy')}catch{}field.remove();$('#copy').focus({preventScroll:true});
 }
 if(!ok){const range=document.createRange();range.selectNodeContents($('.email'));getSelection().removeAllRanges();getSelection().addRange(range)}
 $('#copy span').textContent=ok?'Copied!':'Select & copy';
 clearTimeout(copied);copied=setTimeout(()=>$('#copy span').textContent='Copy email',2400);
};
const proof=$('#proof');
function hideProof(){proof.classList.remove('show')}
all('.cert').forEach((row,i)=>{
 row.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse'||innerWidth<960||dialog.open)return;
  const id=certs[i][3];proof.innerHTML=`<img alt="" src="assets/cert${id}.png">`;
  const r=row.getBoundingClientRect();
  proof.style.top=(r.top>237?r.top-225:r.bottom+8)+'px';
  proof.classList.add('show');
 });
 row.onpointerleave=hideProof;row.onclick=hideProof;
});
window.addEventListener('scroll',hideProof,{passive:true});
let currentItem=0,kind='',returnY=null,origin=null,flight=null;
function expandCase(card,opening,update){
 const root=document.documentElement;
 const animate=!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!animate){update();return}
 if(flight)flight.skipTransition();
 if(!document.startViewTransition){
  const box=card.getBoundingClientRect();
  if(opening)update();
  const panel=dialog.getBoundingClientRect();
  const x=box.left+box.width/2-panel.left-panel.width/2;
  const y=box.top+box.height/2-panel.top-panel.height/2;
  const anim=dialog.animate([{transform:'translate('+x+'px,'+y+'px) scale('+box.width/panel.width+','+box.height/panel.height+')',opacity:.22},{transform:'none',opacity:1}],
   {duration:420,direction:opening?'normal':'reverse',easing:'ease-in-out'});
  if(!opening)anim.onfinish=()=>{if(!location.hash.startsWith('#case-'))update()};
  return;
 }
 card.classList.add('case-origin');
 root.dataset.flight=opening?'open':'close';
 // A scrolled-out cover should not fly through the dialog toolbar.
 const cover=dialog.querySelector('.graphic');
 const share=opening||cover&&cover.getBoundingClientRect().top>=dialog.getBoundingClientRect().top;
 root.classList.toggle('share-cover',!!share);
 const transition=flight=document.startViewTransition(update);
 transition.finished.finally(()=>{
  if(flight!==transition)return;
  flight=null;
  delete root.dataset.flight;
  root.classList.remove('share-cover');
  card.classList.remove('case-origin');
 });
}
function route(){

 const parts=/^#(case|certificate)-([1-4])$/.exec(location.hash);
 if(!parts){
  const top=returnY,card=origin;
  returnY=null;origin=null;
  const close=()=>{
   dialog.close();
   if(top!==null)window.scrollTo({top,behavior:'instant'});
  };
  if(!dialog.open&&flight)flight.skipTransition();
  if(dialog.open&&card)expandCase(card,false,close);
  else close();
  return;
 }
 const i=Number(parts[2])-1;
 kind=parts[1];currentItem=i;hideProof();
 dialog.classList.toggle('study',kind==='case');
 $('.counter').textContent=(kind==='case'?'Case study':'Certificate')+'   /   0'+(i+1)+' of 04';
 if(kind==='case'){
  const p=projects[i];
  content.innerHTML=`<div class="spread"><div class="cover">
  ${all('.card .graphic')[i].outerHTML}
  <h2 id="detailTitle">${p.title}</h2>
  <div class="stack">${p.tools.map(tool=>'<span>'+tool+'</span>').join('')}</div>
  ${external(p.repo,'View on GitHub')}
  </div><div class="story">
  <div class="eyebrow">The question</div><h3>${p.question}</h3>
  <div class="eyebrow">My approach</div>${p.method.map(t=>'<p>'+t+'</p>').join('')}
  <div class="outcome"><div class="eyebrow">Outcome</div><p>${p.finding}</p></div>
  ${i===0?'<a href="assets/olist.png" target="_blank" rel="noopener"><img src="assets/olist.png" alt="Olist project infographic, open full size"></a>':''}
  </div></div>`;
 }else{
  const [title,by,date,id,url]=certs[i];
  content.innerHTML=`<div class="eyebrow">${by} / ${date}</div><h2 id="detailTitle">${title}</h2><img src="assets/cert${id}.png" alt="${title} certificate awarded to Ahmed Ibrahim">${url?external(url,'View credential'):''}`;
 }
 if(!dialog.open&&origin){
  expandCase(origin,true,()=>{
   if(location.hash===parts[0]){dialog.showModal();dialog.scrollTop=0}
  });
  return;
 }
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 if(!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 content.animate([{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
}
function dismiss(){
 if(!/^#(case|certificate)-/.test(location.hash))return;
 if(history.state?.detail)history.back();
 else{const id=location.hash.startsWith('#case')?'projects':'about';history.replaceState(null,'','#'+id);dialog.close();$('#'+id).scrollIntoView()}
}
all('.card,.cert,.inline-study').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 origin=a.matches('.card')?a:null;
 if(origin)clearEntrances(origin);
 returnY=window.scrollY;history.pushState({detail:true},'',a.hash);route();
}));
function step(delta){
 if(document.documentElement.dataset.flight==='close')return;
 const index=(currentItem+delta+4)%4;
 history.replaceState(history.state,'','#'+kind+'-'+(index+1));route();
}
$('.close').onclick=dismiss;
$('.back').onclick=()=>step(-1);
$('.forward').onclick=()=>step(1);
dialog.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
});
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog)dismiss()};
window.addEventListener('popstate',route);
route();
function openNav(v){header.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v))}
menu.onclick=()=>openNav(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))openNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openNav(false)});
const links=all('nav a');
function scroll(){
 $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')';
 header.classList.toggle('scrolled',scrollY>16);
 const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.38).at(-1);
 links.forEach(a=>a===current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
window.addEventListener('resize',scroll);window.addEventListener('scroll',scroll,{passive:true});scroll();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!reduced.matches,shape=0;
function setPlay(v){
 playing=v;document.body.classList.toggle("still",!v);$('#play').classList.toggle('stopped',!v);
 $('#play').setAttribute('aria-label',v?'Pause animation':'Play animation');
 window.dispatchEvent(new CustomEvent('motionchange',{detail:v}));
}
$('#play').onclick=()=>setPlay(!playing);setPlay(playing);
reduced.addEventListener('change',()=>setPlay(!reduced.matches));
const scene=$('.scene'), hero=$('#home'), photo=$('.hero-photo');
const fine=matchMedia('(any-pointer:fine)');
const halo=document.createElement('div');
halo.className='aura';halo.ariaHidden='true';
scene.prepend(halo);
// Two complementary masks: the cursor cuts through the portrait; its alpha
// clips a fixed mathematical drawing to exactly the same silhouette.
const scan=document.createElement('div');
scan.className='scan';
scan.setAttribute('aria-hidden','true');
scan.style.maskImage='url("'+(photo.currentSrc||photo.src)+'")';
const eq=(x,y,r,t,size=20)=>`<text x="0" y="0" transform="translate(${x} ${y}) rotate(${r})" font-size="${size}">${t}</text>`;
const formulas=[
 [178,42,-4,'μ = E[X]',21],
 [161,74,-5,'σ² = E[(X − μ)²]',19],
 [199,96,-4,'N(μ, σ²)',16],
 [167,190,-4,'z = (x − μ) / σ',21],
 [165,219,-4,'ŷ = β₀ + β₁x',22],
 [184,246,-4,'ȳ = Σyᵢ / n',18],
 [168,275,-4,'SE(x̄) = σ / √n',19],
 [200,308,-5,'e = y − ŷ',18],
 [137,342,-4,'P(A | B) = P(A ∩ B) / P(B)',17],
 [98,373,-5,'X ∼ Bin(n, p)',18],[260,363,4,'E[X] = np',19],
 [56,405,-4,'s² = Σ(xᵢ − x̄)² / (n − 1)',17],[278,397,4,'Var(X) = np(1 − p)',16],
 [54,435,-5,'ρ = Cov(X,Y) / (σₓσᵧ)',18],[266,432,3,'Σpᵢ = 1',19],
 [165,469,-5,'R² = 1 − SSE / SST',18],
 [37,520,-5,'IQR = Q₃ − Q₁',18],[185,503,-4,'X ∼ Pois(λ)',19],[323,496,4,'E[X] = λ',18],
 [92,552,-4,'P(Aᶜ) = 1 − P(A)',19],[292,544,3,'Var(X) = λ',19],
 [48,586,-3,'MSE = Σeᵢ² / n',19],[225,578,3,'RMSE = √MSE',20]
];
const curvePoints=Array.from({length:101},(_,i)=>`${156+1.55*i},${150-42*Math.exp(-((i-50)**2)/360)}`).join(' ');
scan.innerHTML=`<svg viewBox="0 0 480 600" preserveAspectRatio="none">
 <defs>
 <pattern id="plane" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#7eefff" stroke-width=".65" opacity=".32"/></pattern>
 <radialGradient id="field"><stop stop-color="#163a89"/><stop offset="1" stop-color="#080f2c"/></radialGradient>
 </defs>
 <rect width="480" height="600" fill="#080e25"/>
 <circle cx="233" cy="152" r="195" fill="url(#field)"/>
 <rect width="480" height="600" fill="url(#plane)"/>
 <g stroke="#86eaff" fill="none" stroke-width="1.5">
 <path d="M149 151H318m-7-4 7 4-7 4 M158 157V93" opacity=".75"/>
 <polyline points="${curvePoints}" stroke-width="2.2"/>
 <path d="M233 108v43M212 130v21M255 130v21" stroke-dasharray="3 3"/>
 <path d="M50 449V488H149M56 483L144 451M329 420V468H411"/>
 ${Array.from({length:19},(_,i)=>`<circle cx="${58+i*4.6}" cy="${480-i*1.55+Math.sin(i*4)*6}" r="1.8" fill="#90dfff"/>`).join('')}
 ${[12,24,37,31,19,9].map((v,i)=>`<rect x="${335+i*12}" y="${468-v}" width="9" height="${v}" fill="#649aff" fill-opacity=".45"/>`).join('')}
 </g>
 <g fill="#fff" font-family="Kalam,Georgia,serif" text-anchor="start">${formulas.map(f=>eq(...f)).join('')}</g>
</svg>`;
photo.before(scan);
// Local file origins cannot apply a CSS mask from another file.
if(location.protocol==='file:' && photo.src.startsWith('file:')){
 const fallback=document.createElement('script');
 fallback.src='assets/local-mask.js';
 document.head.append(fallback);
}

// A silhouette-shaped touch target leaves the margins available for page scrolling.
const pad=document.createElement('div');
pad.className='portrait-touch';
pad.setAttribute('aria-hidden','true');
scene.append(pad);
function alignScan(){
 const {width,height}=photo.getBoundingClientRect(), w=Math.min(width,height*1122/1402);
 for(const layer of [scan,pad]){layer.style.width=w+'px';layer.style.height=(w*1402/1122)+'px';}
}
new ResizeObserver(alignScan).observe(photo);
alignScan();

let pending=0,point=null,activeFinger=null,hideTimer=0;
function clearHero(){
 clearTimeout(hideTimer);
 if(activeFinger!==null && pad.hasPointerCapture(activeFinger))pad.releasePointerCapture(activeFinger);
 activeFinger=null;
 cancelAnimationFrame(pending);pending=0;point=null;
 scene.classList.remove('lit');
 for(const property of ['--mx','--my','--px','--py','--dx','--dy'])scene.style.removeProperty(property);
}
function respond(){
 pending=0;
 if(!point||!playing)return;
 const {x,y}=point,box=photo.getBoundingClientRect();
 const nx=(x-box.left)/box.width-.5,ny=(y-box.top)/box.height-.5;
 const over=ny>=-.5 && ny<.5 && Math.abs(nx)<(ny<-.05?.27:.49) && photo.classList.contains('ready');
 const reach=Math.max(0,1-Math.hypot(nx,(ny+.26)*1.25)*2.5);
 if(over){
  scene.style.setProperty('--cx',(x-box.left)+'px');
  scene.style.setProperty('--cy',(y-box.top)+'px');
  scene.style.setProperty('--radius',(box.width*(.16+.105*reach))+'px');
 }
 scene.classList.toggle('lit',over);
 const put=(key,n)=>scene.style.setProperty(key,n.toFixed(2)+'px');
 put('--mx',(x/innerWidth-.5)*36);put('--my',(y/innerHeight-.5)*24);
 put('--px',over?nx*16:0);put('--py',over?Math.min(0,ny*8):0);
 put('--dx',nx*box.width*.65);put('--dy',ny*box.height*.7);
}
function moveFinger(e){
 if(e.pointerId!==activeFinger)return;
 point={x:e.clientX,y:e.clientY};
 if(!pending)pending=requestAnimationFrame(respond);
}
pad.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'||!e.isPrimary||!playing)return;
 clearHero();
 activeFinger=e.pointerId;
 pad.setPointerCapture(activeFinger);
 moveFinger(e);
});
pad.addEventListener('pointermove',moveFinger);
pad.addEventListener('pointerup',e=>{
 if(e.pointerId!==activeFinger)return;
 moveFinger(e);
 activeFinger=null;
 // Allow time to see the equations after lifting the finger.
 hideTimer=setTimeout(clearHero,1600);
});
for(const event of ['pointercancel','lostpointercapture']){
 pad.addEventListener(event,e=>{if(e.pointerId===activeFinger)clearHero()});
}
pad.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerdown',e=>{if(e.target!==pad && point)clearHero()},true);
hero.addEventListener('pointermove',e=>{
 if(!playing||e.pointerType!=='mouse'||!fine.matches||activeFinger!==null)return;
 clearTimeout(hideTimer);
 point={x:e.clientX,y:e.clientY};
 if(!pending)pending=requestAnimationFrame(respond);
},{passive:true});
hero.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')clearHero()});
window.addEventListener('blur',clearHero);
window.addEventListener('scroll',()=>{if(point)clearHero()},{passive:true});
window.addEventListener('motionchange',clearHero);
for(const el of all('#grid .card,.actions a,.talk,#copy')){
 const face=el.querySelector('.graphic')||el;
 function reset(){for(const k of ['--rx','--ry','--bx','--by'])face.style.removeProperty(k)}
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!playing||!fine.matches)return;
  const b=el.getBoundingClientRect();
  const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  if(face===el){
   face.style.setProperty('--bx',x*9+'px');face.style.setProperty('--by',y*8+'px');
  }else{
   face.style.setProperty('--rx',-y*5+'deg');face.style.setProperty('--ry',x*7+'deg');
  }
 });
 el.addEventListener('pointerleave',reset);window.addEventListener('motionchange',reset);
}

// Only stagger project cards within the same row. A single mobile card starts immediately.
const entrances=new Map();
function enter(owner,node,from,delay,duration){
 const to={opacity:1,translate:'0 0'};
 if(from.clipPath)to.clipPath='inset(0%)';
 const animation=node.animate([from,to],{
  delay,duration,fill:'backwards',easing:'cubic-bezier(.22,.76,.22,1)'
 });
 entrances.set(animation,owner);
 animation.onfinish=animation.oncancel=()=>entrances.delete(animation);
}
function clearEntrances(target){
 for(const [animation,owner] of entrances){
  if(!target||owner.contains(target))animation.cancel();
 }
}
window.addEventListener('motionchange',()=>clearEntrances());
document.addEventListener('focusin',event=>clearEntrances(event.target));
const reveal=new IntersectionObserver(entries=>{
 const groups=new Map();
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  const el=entry.target;
  reveal.unobserve(el);
  if(!playing||el.matches(':focus-within')||entry.boundingClientRect.top<0)continue;
  const card=el.matches('.card');
  const group=card?Math.round(entry.boundingClientRect.top):el.parentElement;
  const index=groups.get(group)||0;
  groups.set(group,index+1);

  const delay=Math.min(index,3)*(card?155:95);
  if(card){
   enter(el,el.querySelector('.graphic'),{opacity:0,translate:'0 32px',clipPath:'inset(0 0 30% 0)'},delay,820);
   el.querySelectorAll('.work-name,p,.stack').forEach((line,i)=>{
    enter(el,line,{opacity:0,translate:'0 17px'},delay+155+i*75,560);
   });
  }else{
   enter(el,el,{opacity:0,translate:el.matches('h2')?'0 32px':'0 18px'},delay,660);
  }
 }
});
all('.block .eyebrow,.block h2,#grid .card,.lab-controls,.lab-chart,.bio>*,#about h3,.cert,.contact-line,.phone,footer .links').forEach(el=>reveal.observe(el));
})();
