// Shared helpers for every Mission Control game: one ticket wallet, saving, voice, sounds, confetti.
(function(){
const WKEY='mc-wallet-v1',GKEY='globe-hunt-v1';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// First run: move any Globe Hunt tickets into the shared wallet.
let W=read(WKEY);
if(!W){const g=read(GKEY);W={t:g&&typeof g.tickets==='number'?g.tickets:5};write(WKEY,W)}
const MC={
  read,write,
  tickets(){const w=read(WKEY);return w&&typeof w.t==='number'?w.t:0},
  setTickets(n){write(WKEY,{t:Math.max(0,Math.round(n))});MC.paint()},
  add(n){MC.setTickets(MC.tickets()+n);MC.bump(n<0)},
  spend(n){if(MC.tickets()<n)return false;MC.setTickets(MC.tickets()-n);MC.bump(true);return true},
  paint(){document.querySelectorAll('[data-tix]').forEach(e=>e.textContent=MC.tickets())},
  bump(spend){document.querySelectorAll('[data-tix]').forEach(e=>{const c=e.closest('.chip');if(!c)return;c.classList.remove('bump','spend');void c.offsetWidth;c.classList.add(spend?'spend':'bump')})},
  esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
  ticketSvg:'<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2.2a2.8 2.8 0 0 0 0 5.6V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.2a2.8 2.8 0 0 0 0-5.6z" fill="#ffc233" stroke="#c77800" stroke-width="1.5"/><path d="M16 7v12" stroke="#c77800" stroke-width="1.5" stroke-dasharray="2 2"/><path d="m9.5 10.2.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="#ff6b35"/></svg>',
  // voice (built into the iPad, works offline)
  voice:null,
  speak(text,rate){try{const s=window.speechSynthesis;if(!s)return;s.cancel();setTimeout(()=>MC._say(text,rate),60)}catch(e){}},
  _say(text,rate){try{const s=window.speechSynthesis;const u=new SpeechSynthesisUtterance(text);u.rate=rate||.85;u.pitch=1.05;
    if(!MC.voice){const vs=s.getVoices().filter(v=>/^en/i.test(v.lang));MC.voice=vs.find(v=>/Samantha|Karen|Moira|Google US/i.test(v.name))||vs.find(v=>/en-US/i.test(v.lang))||vs[0]||null}
    if(MC.voice)u.voice=MC.voice;u.lang=MC.voice?MC.voice.lang:'en-US';s.speak(u)}catch(e){}},
  soundOn(){const g=read(GKEY);return !g||g.sound!=='off'},
  ac:null,
  tone(kind){if(!MC.soundOn())return;try{MC.ac=MC.ac||new(window.AudioContext||window.webkitAudioContext)();const ac=MC.ac;
    const N={win:[523,659,784,1047],good:[660,880],tick:[440],bad:[300,220],pop:[880,1320],crank:[200,240,200]}[kind]||[440];
    N.forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=kind==='bad'?'sine':'triangle';o.frequency.value=f;const t=ac.currentTime+k*.11;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.3)})}catch(e){}},
  confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let c=document.getElementById('confetti');if(!c){c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c)}
    const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#ff6b35','#ffc233','#22b573','#2a7de1','#e85d9a','#9b5cff'];
    const P=Array.from({length:150},()=>({x:innerWidth/2,y:innerHeight*.4,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,r:Math.random()*6+4,c:cols[Math.random()*6|0],a:Math.random()*6}));let f=0;
    (function step(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++f<140)requestAnimationFrame(step);else x.clearRect(0,0,c.width,c.height)})()},
  modal(id,on){document.getElementById(id).classList.toggle('on',on)},
  // Preview bar shared by the game shops: o = {name, price, owned, prize, back(), buy()}
  preview(o){let b=document.getElementById('pvbar');if(!b){b=document.createElement('div');b.id='pvbar';b.className='pvbar';b.setAttribute('role','status');document.body.appendChild(b)}
    const need=!o.owned&&!o.prize&&MC.tickets()<o.price;
    b.innerHTML=`<div class="t">Previewing ${MC.esc(o.name)}<small>${o.prize&&!o.owned?MC.esc(o.prize):need?`You need ${o.price-MC.tickets()} more ticket${o.price-MC.tickets()>1?'s':''}`:''}</small></div><button class="btn" data-a="back">Back to shop</button><button class="btn sun" data-a="buy"${need||(o.prize&&!o.owned)?' disabled':''}>${o.owned?'Use it':o.prize?'Album prize':`Buy for ${MC.ticketSvg}${o.price}`}</button>`;
    b.querySelector('[data-a=back]').onclick=()=>{MC.previewEnd();o.back()};b.querySelector('[data-a=buy]').onclick=()=>{MC.previewEnd();o.buy()};
    requestAnimationFrame(()=>b.classList.add('on'))},
  pvBtn:id=>`<button class="btn pv" data-pv="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>Preview</button>`,
  previewEnd(){const b=document.getElementById('pvbar');if(b)b.classList.remove('on')},
};
window.MC=MC;
// iPad Safari only allows speech after a tap: say nothing on the first touch to switch the voice on.
document.addEventListener('pointerdown',()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}},{once:true,capture:true});
if(window.speechSynthesis&&speechSynthesis.onvoiceschanged!==undefined)speechSynthesis.onvoiceschanged=()=>{MC.voice=null};
document.addEventListener('DOMContentLoaded',()=>{MC.paint();
  document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if((e.target===m&&!m.hasAttribute('data-sticky'))||e.target.closest('[data-close]'))m.classList.remove('on')}))});
window.addEventListener('pageshow',()=>MC.paint());
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
