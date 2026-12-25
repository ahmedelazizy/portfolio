(() => {
'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const header=$('header'), menu=$('#menu'), dialog=$('dialog'), content=$('article');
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
let currentItem=0,kind='',returnY=null; function route(){
 const parts=/^#(case|certificate)-([1-4])$/.exec(location.hash);
 if(!parts){
  dialog.close();
  if(returnY!==null){
   const top=returnY;returnY=null;
   requestAnimationFrame(()=>window.scrollTo({top,behavior:"instant"}));
  }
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
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 if(!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 content.animate([{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
}
function dismiss(){
 if(history.state?.detail)history.back();
 else{const id=location.hash.startsWith('#case')?'projects':'about';history.replaceState(null,'','#'+id);dialog.close();$('#'+id).scrollIntoView()}
}
all('.card,.cert,.inline-study').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();returnY=window.scrollY;history.pushState({detail:true},'',a.hash);route();
}));
function step(delta){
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
// Decorative mathematical field. No project records or KPI readouts.
const board=document.createElementNS('http://www.w3.org/2000/svg','svg');
board.setAttribute('class','math-wall');
board.setAttribute('viewBox','0 0 800 600');
board.setAttribute('preserveAspectRatio','none');
board.setAttribute('aria-hidden','true');
const stroke=(d,delay=0)=>`<path class="sketch" pathLength="1" style="--start:${delay}ms" d="${d}"/>`;
const formula=(x,y,angle,text,delay,size=32)=>`<text transform="translate(${x} ${y}) rotate(${angle})" font-size="${size}" style="--start:${delay}ms">${text}</text>`;
const axis=(x,y,w,h)=>stroke(`M${x} ${y+12}v-${h+12}m-5 9 5-9 5 9 M${x-14} ${y}h${w+14}m-10-5 10 5-10 5`,40);
const scatterDots=Array.from({length:31},(_,i)=>{
 const x=565+i*6.3,y=315-i*2.8+Math.sin(i*12.19)*15+Math.cos(i*4.2)*10;
 return `<circle cx="${x}" cy="${y}" r="${2+i%3*.5}" style="--start:${120+i*16}ms"/>`;
}).join('');
const surface=Array.from({length:14},(_,i)=>stroke(`M-20 ${469+i*6} C58 ${451+i*6} 110 ${305+i*9} 200 ${445+i*3} S490 451 605 ${466+i*6} S752 ${343+i*8} 835 ${439+i*6}`,i*22)).join('');
board.innerHTML=`
 <defs><pattern id="chalkgrid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="currentColor" fill="none" stroke-width=".8"/></pattern></defs>
 <rect x="0" y="95" width="800" height="505" fill="url(#chalkgrid)" opacity=".15"/>
 <g class="wire">${surface}</g>
 <g class="chalk">
 ${formula(19,183,-6,'F(x) = ∫ p(x) dx',70,28)}
 ${formula(167,235,6,'σ²',300,27)}
 ${formula(21,391,-5,'μ = Σ xᵢ / n',330,23)}
 ${formula(554,173,5,'ŷ = β₀ + β₁x',100,34)}
 ${formula(633,397,-6,'∇L(θ) = 0',260,26)}
 ${formula(676,481,6,'P(A | B)',410,26)}
 ${formula(68,504,-6,'∂L / ∂w',420,25)}
 </g>
 <g class="plots">
 ${axis(32,333,226,114)}
 ${stroke('M32 331 C82 331 90 326 110 273 S144 202 165 265 S199 330 252 331',180)}
 <path opacity=".6" stroke-dasharray="5 6" d="M138 230V332M96 302V333M180 302V333"/>
 ${axis(552,342,222,145)}
 ${stroke('M560 324L772 221',250)}
 <g class="samples">${scatterDots}</g>
 ${stroke('M26 416 Q98 397 190 401 M557 187 Q653 184 729 204',360)}
 </g>`;
photo.before(board);
let pending=0,point=null;
function clearHero(){
 cancelAnimationFrame(pending);pending=0;point=null;
 scene.classList.remove('lit');
 for(const property of ['--mx','--my','--px','--py','--dx','--dy'])scene.style.removeProperty(property);
}
function respond(){
 pending=0;
 if(!point||!playing)return;
 const {x,y}=point,box=photo.getBoundingClientRect();
 const nx=(x-box.left)/box.width-.5,ny=(y-box.top)/box.height-.5;
 const over=Math.abs(ny)<.5 && Math.abs(nx)<(ny<-.05?.24:.48);
 scene.classList.toggle('lit',over);
 const put=(key,n)=>scene.style.setProperty(key,n.toFixed(2)+'px');
 put('--mx',(x/innerWidth-.5)*36);put('--my',(y/innerHeight-.5)*24);
 put('--px',over?nx*16:0);put('--py',over?Math.min(0,ny*8):0);
 put('--dx',nx*box.width*.65);put('--dy',ny*box.height*.7);
}
hero.addEventListener('pointermove',e=>{
 if(!playing||e.pointerType!=='mouse'||!fine.matches)return;
 point={x:e.clientX,y:e.clientY};
 if(!pending)pending=requestAnimationFrame(respond);
},{passive:true});
hero.addEventListener('pointerleave',clearHero);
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

const reveal = new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){if(playing)e.target.animate([{transform:'translateY(34px)',opacity:0},{transform:'none',opacity:1}],{duration:680,easing:'cubic-bezier(.2,.65,.2,1)'});reveal.unobserve(e.target)}
}));
all('.block h2,.bio,.cert,#simulator,.card').forEach(el=>reveal.observe(el));
})();





