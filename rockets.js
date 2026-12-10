// Rocket designs, trails and drawing, shared by Word Rocket and Rocket Fuel.
(function(){
// ---------- shop catalog (10 / 15 / 20 tickets) ----------
window.ROCKETS=[
 {id:'classic',name:'Classic',p:0,body:'#f1f3f5',nose:'#e03131',fin:'#e03131',win:'#4dabf7'},
 {id:'blue',name:'Blue Comet',p:10,body:'#4dabf7',nose:'#ffd43b',fin:'#1864ab',win:'#e7f5ff'},
 {id:'box',name:'Cardboard Box',p:10,body:'#d9a066',nose:'#b9824a',fin:'#b9824a',win:'#fff3bf',box:1},
 {id:'candy',name:'Candy Stripe',p:15,body:'#fff0f6',nose:'#f06595',fin:'#f06595',win:'#a5d8ff',stripes:'#f06595'},
 {id:'ladybug',name:'Ladybug',p:15,body:'#e03131',nose:'#2b2540',fin:'#2b2540',win:'#fff',spots:1},
 {id:'dragon',name:'Dragon',p:20,body:'#40c057',nose:'#2b8a3e',fin:'#fab005',win:'#fff3bf',dragon:1},
 {id:'galaxy',name:'Galaxy',p:20,body:'#3b2f8f',nose:'#cc5de8',fin:'#cc5de8',win:'#ffd43b',sparkle:1},
 {id:'golden',name:'Golden Rocket',p:0,prize:'Finish the Planets page in the Space Album',body:'#ffd43b',nose:'#f08c00',fin:'#f08c00',win:'#fff9db',sparkle:1}];
window.TRAILS=[
 {id:'fire',name:'Fire',p:0,c:['#ffe066','#ff922b','#e03131']},
 {id:'sparkle',name:'Sparkles',p:10,c:['#fff','#ffe066','#ffd43b'],dots:1},
 {id:'bubbles',name:'Bubbles',p:10,c:['#e7f5ff','#a5d8ff','#74c0fc'],bubbles:1},
 {id:'rainbow',name:'Rainbow',p:15,c:['#e03131','#ff922b','#ffd43b','#51cf66','#4dabf7','#9775fa'],rainbow:1},
 {id:'stars',name:'Shooting Stars',p:20,c:['#fff9db','#ffd43b','#fab005'],starry:1},
 {id:'comet',name:'Comet Tail',p:0,prize:'Finish the Rockets and Spacecraft page in the Space Album',c:['#ffffff','#c5f6fa','#66d9e8']}];

// ---------- rocket drawing ----------
window.rocketSVG=function(r,t,len){len=len||1;const O='stroke="#2b2540" stroke-width="3" stroke-linejoin="round"';
  let flame='';const fy=118;
  if(t.rainbow)flame=t.c.map((c,i)=>`<rect x="${38+i*4}" y="${fy}" width="4.4" height="${(26+((i%2)*6))*len}" fill="${c}"/>`).join('');
  else{flame=`<path d="M36 ${fy}q14 ${52*len} 28 0z" fill="${t.c[2]}"/><path d="M40 ${fy}q10 ${38*len} 20 0z" fill="${t.c[1]}"/><path d="M44 ${fy}q6 ${24*len} 12 0z" fill="${t.c[0]}"/>`;
    if(t.dots||t.starry)flame+=[[30,fy+18],[68,fy+26],[40,fy+40],[62,fy+46],[50,fy+60]].map(([x,y],i)=>t.starry?`<path d="M${x} ${y*1}l2 5 5 .5-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3 5-.5z" fill="${t.c[i%3]}"/>`:`<circle cx="${x}" cy="${fy+(y-fy)*len}" r="2.5" fill="${t.c[i%3]}"/>`).join('');
    if(t.bubbles)flame=[[44,fy+10,7],[56,fy+22,6],[46,fy+34,5],[58,fy+46,4],[50,fy+58,4]].map(([x,y,rr])=>`<circle cx="${x}" cy="${fy+(y-fy)*len}" r="${rr}" fill="${t.c[1]}" fill-opacity=".5" stroke="${t.c[2]}" stroke-width="2"/>`).join('')}
  let body;
  if(r.box)body=`<rect x="28" y="40" width="44" height="74" rx="3" fill="${r.body}" ${O}/><path d="M28 40l22-26 22 26z" fill="${r.nose}" ${O}/><path d="M28 70h44" stroke="#8a5a2b" stroke-width="3"/><rect x="28" y="40" width="44" height="74" rx="3" fill="url(#rk-shade)"/><rect x="40" y="48" width="20" height="16" rx="3" fill="${r.win}" ${O}/><rect x="40" y="48" width="20" height="16" rx="3" fill="url(#rk-glass)"/><path d="M28 96L14 116h14zM72 96l14 20H72z" fill="${r.fin}" ${O}/>`;
  else{body=`<path d="M50 6c20 16 24 54 18 108H32C26 60 30 22 50 6z" fill="${r.body}" ${O}/>`;
    if(r.stripes)body+=`<path d="M32 60l36-12M31 80l37-12M32 100l36-12" stroke="${r.stripes}" stroke-width="7"/>`;
    if(r.spots)body+=`<circle cx="40" cy="82" r="5" fill="#2b2540"/><circle cx="60" cy="72" r="5" fill="#2b2540"/><circle cx="58" cy="98" r="5" fill="#2b2540"/><circle cx="40" cy="104" r="4" fill="#2b2540"/>`;
    if(r.dragon)body+=`<path d="M50 30l-6 8 6 4 6-4zM50 58l-6 8 6 4 6-4zM50 86l-6 8 6 4 6-4z" fill="#fab005"/><path d="M70 40l8-4-4 10M71 64l8-4-4 10" fill="#fab005" ${O}/>`;
    if(r.sparkle)body+=`<circle cx="40" cy="74" r="2" fill="#fff"/><circle cx="60" cy="92" r="2.5" fill="#fff"/><circle cx="56" cy="64" r="1.6" fill="#fff"/><circle cx="42" cy="100" r="1.6" fill="#fff"/>`;
    body+=`<path d="M50 6c9 7 14 15 16 26H34c2-11 7-19 16-26z" fill="${r.nose}" ${O}/><path d="M50 6c20 16 24 54 18 108H32C26 60 30 22 50 6z" fill="url(#rk-shade)"/><path d="M40 30c-4 14-5 40-3 76" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5" fill="none"/><circle cx="50" cy="52" r="12" fill="#8b94a6" stroke="#2b2540" stroke-width="2"/><circle cx="50" cy="52" r="9" fill="${r.win}"/><circle cx="50" cy="52" r="9" fill="url(#rk-glass)"/><path d="M45 48a6 6 0 0 1 6-3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>${r.dragon?'<circle cx="53" cy="50" r="3.5" fill="#2b2540"/>':''}<path d="M33 84L16 110l17-4zM67 84l17 26-17-4z" fill="${r.fin}" ${O}/><path d="M33 84L16 110l17-4zM67 84l17 26-17-4z" fill="url(#rk-shade)"/>`}
  return `<ellipse cx="50" cy="${fy+14*len}" rx="${16+6*len}" ry="${20*len+8}" fill="url(#rk-glow)"/><g>${flame}</g>${body}`}

// shading gradients the rockets use
const D='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>\n<linearGradient id="rk-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>\n<radialGradient id="rk-glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>\n<radialGradient id="rk-glow" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff3bf" stop-opacity=".9"/><stop offset="1" stop-color="#ff922b" stop-opacity="0"/></radialGradient>\n</defs></svg>';
const add=()=>{if(!document.getElementById('rk-shade'))document.body.insertAdjacentHTML('afterbegin',D)};
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
