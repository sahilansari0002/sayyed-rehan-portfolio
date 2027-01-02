const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], quiet=matchMedia('(prefers-reduced-motion:reduce)');
const hero=$('#home'), canvas=$('canvas'), ctx=canvas.getContext('2d'), photo=new Image();
let ready;
const portraitReady=new Promise(resolve=>ready=resolve);
photo.onerror=()=>ready(false);
photo.onload=()=>{
 ctx.translate(24,-42);
 ctx.clip(new Path2D('M351 117 Q373 103 401 101 Q427 75 477 86 C540 94 603 152 611 205 Q619 260 593 301 Q572 337 535 354 L531 416 L551 413 L579 451 Q681 498 699 504 Q741 517 756 587 L825 718 Q887 813 897 876 L867 990 L829 1100 H120 L91 928 Q80 870 112 817 L153 745 L174 670 L218 529 Q224 488 303 473 L379 442 L392 409 L391 405 Q363 405 354 390 L349 350 L343 300 Q310 296 313 250 L330 246 L342 199 Q334 174 358 149 L345 135 L363 142 Z'));
 ctx.drawImage(photo,0,0);ready(true)
};photo.src='assets/rehan.webp';
const texture=document.createElement('canvas');texture.width=870;texture.height=570;
const grain=texture.getContext('2d'),rand=Math.random;
for(let i=0;i<34000;i++){
 const x=rand()*870,y=rand()*570;
 grain.fillStyle='rgba(0,0,0,'+rand()*.32+')';grain.fillRect(x,y,rand()*2,rand()*2);
 if(i%150===0){grain.strokeStyle='rgba(0,0,0,'+rand()*.4+')';grain.lineWidth=rand()*1.6;grain.beginPath();grain.moveTo(x,y);grain.lineTo(x+42*rand(),y+rand()*43-23);grain.stroke()}
}
$('.dust').style.backgroundImage='url('+texture.toDataURL()+')';
all('.tri').forEach(t=>t.innerHTML='<b></b>'.repeat(5));
const tape=$('.tools div').cloneNode(true);tape.setAttribute('aria-hidden','true');$('.tools').appendChild(tape)
const root=document.documentElement;
const letters=all('h1 text').flatMap(word=>{
 const parts=Array.from(word.textContent,char=>{
  const part=document.createElementNS('http://www.w3.org/2000/svg','tspan');
  part.textContent=char;
  return part;
 });
 word.replaceChildren(...parts);
 return parts;
});
let playing=[],guard=window.introGuard,run=0;
function stop(){
 ++run;
 clearTimeout(guard);
 root.classList.remove('opening','rolling');
 if ('scrollRestoration' in history) history.scrollRestoration='auto';
 playing.forEach(a=>a.cancel());
 playing=[];
}
function cue(node,frames,delay,duration,easing='ease-out'){
 const animation=node.animate(frames,{delay,duration,easing,fill:'backwards'});
 playing.push(animation);
 return animation;
}
async function play(){
 stop();
 if(!hero.animate)return;
 const current=run;
 root.classList.add('opening');
 guard=setTimeout(stop,5200);
 try{
  const [ok]=await Promise.all([portraitReady,document.fonts.load('432px Title')]);
  if(current!==run)return;
  if(!ok)return stop();
  window.scrollTo({top:0,behavior:'instant'});
  clearTimeout(guard);
  guard=setTimeout(stop,4000);
  root.classList.add('rolling');
  cue(canvas,[
   {opacity:0,filter:'grayscale(1) brightness(3.8)'},
   {opacity:1,filter:'grayscale(1) brightness(2.45)',offset:.14},
   {opacity:1,filter:'grayscale(1) contrast(1.18) brightness(.72)',offset:.57},
   {opacity:1,filter:'grayscale(1) contrast(1.13) brightness(.87)'}
  ],0,650);
  cue($('.portrait'),[{transform:'translateX(-50%) scale(1.14)'},{transform:'translateX(-50%) scale(1)'}],0,2995,'cubic-bezier(.17,.75,.26,1)');
  letters.forEach((letter,i)=>{
   const at=575+i*125+(i>=6?115:0);
   cue(letter,[{opacity:0},{opacity:1}],at,52);
   cue(letter,[{fill:'#fff6e7'},{fill:'#ff5040',offset:.52},{fill:'#e10d0a'}],at,245);
  });
  const end=2430;
  for(const [selector,offset,move] of [['header',0,'0 -100%'],['.intro',50,'0 -22px'],['.ticket,.dots,.tri',110,'0 12px'],['.caption',145,'0 25px'],['.hud',190,'0 10px']]){
   all(selector).forEach(node=>cue(node,[{opacity:0,translate:move},{opacity:1,translate:'0 0'}],end+offset,540,'cubic-bezier(.18,.8,.22,1)'));
  }
  playing.at(-1).onfinish=()=>{if(current===run)stop()};
 }catch{if(current===run)stop()}
}
if(root.classList.contains('opening')){
 const target=location.hash;
 window.scrollTo({top:0,behavior:'instant'});
 play();
 if(target && target!=='#home'){
  const watcher=new MutationObserver(()=>{if(!root.classList.contains('opening')){watcher.disconnect();if(location.hash===target)document.getElementById(target.slice(1))?.scrollIntoView()}});
  watcher.observe(root,{attributes:true,attributeFilter:['class']});
 }
}
$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});play()};
addEventListener('keydown',e=>{if(e.key==='Tab'&&root.classList.contains('opening'))stop()});
addEventListener('hashchange',stop);
quiet.addEventListener('change',stop);
const menu=$('#menu'),links=$('nav');
function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>toggle(!links.classList.contains('open'));
links.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape'){stop();toggle(false)}})
let raf=0;
hero.addEventListener('pointermove',e=>{if(quiet.matches||e.pointerType!=='mouse'||raf)return;raf=requestAnimationFrame(()=>{hero.style.setProperty('--mx',(e.clientX/innerWidth-.5)*12+'px');hero.style.setProperty('--my',(e.clientY/innerHeight-.5)*8+'px');raf=0})})
const stories=[
['Open source contributor','Since March 2025, I’ve fixed bugs, updated documentation and added features on GitHub. I also helped first-time contributors during Hacktoberfest 2025.'],
['Freelance frontend developer','Since July 2025, I’ve built responsive React interfaces from Figma and Adobe XD designs, using Tailwind CSS for layout and GSAP for motion.']
];
const years=all('.years button');
function show(i){
 years.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('.clock strong').textContent=years[i].textContent;$('.clock').style.setProperty('--deg',(-65+i*130)+'deg');
 $('#story').innerHTML='<h3>'+stories[i][0]+'</h3><p>'+stories[i][1]+'</p>';
 if(!quiet.matches)$('#story').animate([{opacity:0,transform:'translateY(9px)'},{opacity:1}],{duration:330})
}
years.forEach((b,i)=>{b.onclick=()=>show(i);b.onmouseenter=()=>show(i)});show(1);
$('.clock').onpointermove=e=>{if(e.pointerType!=='mouse')return;let r=e.currentTarget.getBoundingClientRect(),i=Math.min(1,Math.max(0,Math.floor((e.clientX-r.left)*2/r.width)));if(years[i].getAttribute('aria-pressed')!=='true')show(i)}
all('.row').forEach(b=>b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')!=='true',before=b.getBoundingClientRect().top;
 all('.row').forEach(el=>{el.setAttribute('aria-expanded',el===b&&open);el.nextElementSibling.hidden=!(el===b&&open)});
 const after=b.getBoundingClientRect().top;
 if(after<74)window.scrollBy({top:after-Math.max(85,Math.min(150,before)),behavior:'instant'});
 if(open&&!quiet.matches)b.nextElementSibling.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1}],{duration:300})
})
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}}),{rootMargin:'-22% 0px -63% 0px'});
 all('main>section').forEach(el=>io.observe(el))
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!quiet.matches)e.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1}],{duration:670,easing:'ease-out'});reveal.unobserve(e.target)}}));
 all('h2,.milestones figure,article,.bio figure').forEach(el=>reveal.observe(el))
}


const viewer = $('#viewer');
all('.moments button').forEach(button => {
 button.addEventListener('click', () => {
  const source = button.querySelector('img');
  const image = viewer.querySelector('img');
  image.src = source.src;
  image.alt = source.alt;
  viewer.querySelector('div').textContent = button.closest('figure').querySelector('h3').textContent;
  viewer.showModal();
 });
});
viewer.querySelector('button').onclick = () => viewer.close();
viewer.addEventListener('click', event => {
 if (event.target === viewer) viewer.close();
});
