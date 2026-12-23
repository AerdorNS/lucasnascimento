{
const V={
  dv:[
    ['EgQvOpEHGrw','Why your life SUCKS as a US Marine','DarVinci · 2D comedy explainer','560K views'],
    ['UASFqo1JmGs','Why your life SUCKS as a US Navy Sailor','DarVinci · 2D comedy explainer','195K views'],
    ['3ZfQjZmsHSE','Why your life SUCKS as a TOPGUN Fighter Pilot','DarVinci · 2D comedy explainer','101K views']
  ],
  maps:[
    ['UySLnM7ugQE','The Deadliest Military Battle in Every US State','Across The Globe · documentary','Maps, visuals & sound design'],
    ['dpbeHw25HBs','The Longest Hidden Tunnel in Every South Central State','Every State · map documentary','8.1K views'],
    ['IuTQOplfHUg','The Texas Panhandle Is Hiding Something Nobody Talks About','Every State · map documentary','Animated maps'],
    ['tuYnqamLMqI','Why California Has So Much Land Nobody Lives On','Every State · map documentary','Animated maps']
  ],
  talk:[
    ['XuN58bKl5xk','This Is Boring, But It Made My Faceless Channel $10,000 FAST','Tony Lysandrides · personal brand','Editing, motion & SFX'],
    ['5gANwjlQJmI','$0 → $10,241/mo With YouTube + Claude Code','Tony Lysandrides · personal brand','Talking-head edit']
  ],
  anim:[
    ['dYrZwKznvyQ','2D animation hand-made','Personal project','Frame-by-frame'],
    ['5JMVYCiv6Aw','Motion graphics showcase 2023','Demo reel','Motion design']
  ]
};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const card=window.CARD||(([id,t,who,tag])=>`<a class="card" data-id="${id}" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><div class="thumb"><img loading="lazy" src="../img/${id}.jpg" alt="${esc(t)}"></div><h4>${esc(t)}</h4><p>${esc(who)}${tag?` · <em>${esc(tag)}</em>`:''}</p></a>`);
for(const k in V)document.getElementById(k).innerHTML=V[k].map((v,i)=>card(v,i,esc)).join('');

// Hero: still cover behind the text; Play hides both and starts the video with sound.
const $=id=>document.getElementById(id),hero=$('intro'),iv=$('introv'),nav=document.querySelector('nav');
const on=()=>hero.classList.contains('playing');
let hide;
const wake=()=>{hero.classList.add('ui');clearTimeout(hide);hide=setTimeout(()=>{if(!iv.paused)hero.classList.remove('ui')},2200)};
const lead=window.LEAD||750;let vol=.8,timer=0,ramp=0,take=0;
const paint=el=>el.style.setProperty('--p',(el.value-el.min)/(el.max-el.min)*100+'%');
const showVol=()=>{const off=iv.muted||!vol;$('vol').classList.toggle('muted',off);$('vol').classList.toggle('low',vol<.5);$('mute').setAttribute('aria-pressed',off);$('volr').value=iv.muted?0:vol*100;paint($('volr'))};
const fade=(to,ms,then)=>{cancelAnimationFrame(ramp);const from=iv.volume,t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/ms));iv.volume=from+(to-from)*k;if(k<1)ramp=requestAnimationFrame(f);else if(then)then()})(t0)};
// The video is unlocked and buffered inside the click, then really starts once the cover has gone soft.
const start=async()=>{
  if(on())return;const me=++take;cancelAnimationFrame(ramp);
  hero.classList.add('playing');nav.classList.add('off');scrollTo({top:0});
  iv.muted=true;const wait=new Promise(r=>timer=setTimeout(r,lead));
  try{iv.currentTime=0;await iv.play();if(me!==take)return;iv.pause();iv.currentTime=0;await wait;if(me!==take)return;
    iv.volume=0;iv.muted=false;await iv.play();if(me!==take)return}
  catch(e){if(me===take)stop();return}
  hero.classList.add('rolling');fade(vol,350);showVol();wake();$('pp').focus({preventScroll:true});
};
function stop(){if(!on())return;const me=++take;clearTimeout(timer);if(document.fullscreenElement)document.exitFullscreen();hero.classList.remove('playing','rolling','ui');nav.classList.remove('off');fade(0,300,()=>{if(me===take)iv.pause()})}
const toggle=()=>{iv.paused?iv.play():iv.pause();wake()};
$('play').addEventListener('click',start);
$('stop').addEventListener('click',()=>{stop();$('play').focus({preventScroll:true})});
$('pp').addEventListener('click',toggle);
$('mute').addEventListener('click',()=>{if(iv.muted||!vol){vol=vol||.8;iv.muted=false}else iv.muted=true;cancelAnimationFrame(ramp);iv.volume=vol;showVol();wake()});
$('volr').addEventListener('input',e=>{cancelAnimationFrame(ramp);vol=e.target.value/100;iv.volume=vol;iv.muted=false;showVol();wake()});
$('seek').addEventListener('input',e=>{if(iv.duration)iv.currentTime=e.target.value/1000*iv.duration;paint(e.target);wake()});
iv.addEventListener('timeupdate',()=>{if(on()&&iv.duration){$('seek').value=iv.currentTime/iv.duration*1000;paint($('seek'))}});
for(const ev of ['play','pause'])iv.addEventListener(ev,()=>$('pp').textContent=iv.paused?'Play':'Pause');
iv.addEventListener('click',()=>{if(hero.classList.contains('rolling'))toggle()});
iv.addEventListener('ended',stop);
hero.addEventListener('pointermove',()=>{if(on())wake()});
new IntersectionObserver(([e])=>{if(on()&&!document.fullscreenElement&&e.intersectionRatio<.3)stop()},{threshold:[0,.3,.6]}).observe(hero);
// Full screen keeps our own controls; iPhone only allows the native video player.
$('fs').addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen();else if(hero.requestFullscreen)hero.requestFullscreen().catch(()=>{});else if(iv.webkitEnterFullscreen)iv.webkitEnterFullscreen()});
document.addEventListener('fullscreenchange',()=>{$('fs').textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
const bar=()=>nav.classList.toggle('solid',document.querySelector('.copy').getBoundingClientRect().top<64);
addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);bar();

// Discord username copy
const cb=document.getElementById('copydc'),sub=document.getElementById('dcsub');
cb.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('lilkinhas');sub.textContent='Copied!'}catch(e){sub.textContent='Username: lilkinhas'}setTimeout(()=>sub.textContent='lilkinhas · click to copy',3000)});

// Work videos open large in a lightbox when hosted; inside sandboxed previews they open YouTube.
const inline=location.protocol.startsWith('http');
const lb=document.getElementById('lb'),lbf=document.getElementById('lbf');
const close=()=>{lb.classList.remove('open');lbf.innerHTML='';};
document.getElementById('lbx').addEventListener('click',close);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();stop()}});
if(inline)document.addEventListener('click',e=>{
  const a=e.target.closest('.card');if(!a)return;
  e.preventDefault();stop();
  const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${a.dataset.id}?autoplay=1&rel=0&iv_load_policy=3&playsinline=1`;
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=a.querySelector('h4').textContent;
  lbf.innerHTML='';lbf.appendChild(f);lb.classList.add('open');lb.querySelector('.x').focus();
});
}
