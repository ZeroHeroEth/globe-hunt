// Spinning planets drawn on a canvas (no 3D library). Each planet gets a painted surface map,
// wrapped onto a lit sphere and turned a little every frame. Used by Word Scope.
(function(){
const TAU=Math.PI*2;
// ---- small 3D value noise, so surfaces have no seam where the map wraps ----
const P=new Uint8Array(512);{const p=[...Array(256).keys()];let s=7;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)P[i]=p[i&255]}
const fade=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t;
function vn(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),fx=fade(x-X),fy=fade(y-Y),fz=fade(z-Z);
  const h=(i,j,k)=>P[(P[(P[(X+i)&255]+Y+j)&255]+Z+k)&255]/255;
  return lerp(lerp(lerp(h(0,0,0),h(1,0,0),fx),lerp(h(0,1,0),h(1,1,0),fx),fy),lerp(lerp(h(0,0,1),h(1,0,1),fx),lerp(h(0,1,1),h(1,1,1),fx),fy),fz)*2-1}
function fbm(x,y,z,o=4){let a=0,f=1,w=.5;for(let i=0;i<o;i++){a+=w*vn(x*f,y*f,z*f);f*=2;w*=.5}return a}
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const ramp=(cols,t)=>{t=Math.max(0,Math.min(.9999,t))*(cols.length-1);const i=Math.floor(t);return mix(cols[i],cols[i+1],t-i)};
// angular distance between two points on the sphere
const adist=(la1,lo1,la2,lo2)=>Math.acos(Math.max(-1,Math.min(1,Math.sin(la1)*Math.sin(la2)+Math.cos(la1)*Math.cos(la2)*Math.cos(lo1-lo2))));

// ---- planet surfaces: colour for a point (lat, lon, and its 3D position) ----
const C=s=>s.split(' ').map(hex);
const CRATERS=Array.from({length:26},(_,i)=>[Math.asin(((i*0.618)%1)*2-1),(i*2.4)%TAU,.05+((i*37)%10)/100]);
const SURF={
 moon:(la,lo,x,y,z)=>{let g=.7+.18*fbm(x*3,y*3,z*3);g-=.2*ss(.08,.18,fbm(x*1.2+5,y*1.2,z*1.2,3));
   for(const [cl,co,r] of CRATERS){if(Math.abs(la-cl)>r)continue;const d=adist(la,lo,cl,co);if(d<r){g-=.12*(1-ss(0,r,d));g+=.14*ss(r*.6,r*.82,d)*(1-ss(r*.86,r,d))}}return [g*240,g*236,g*226]},
 mars:(la,lo,x,y,z)=>{const n=fbm(x*2.5,y*2.5,z*2.5),m=fbm(x*1.3+9,y*1.3,z*1.3,3);let c=ramp(C('#a8381a #d8582a #f08a52'),.5+n*.8);
   c=mix(c,hex('#6e2a14'),.55*ss(.12,.26,m));c=mix(c,[248,244,240],ss(1.16,1.26,Math.abs(la)+n*.1));return c},
 jupiter:(la,lo,x,y,z)=>{const w=fbm(x*3,y*3,z*3);const b=(Math.sin(la*11+w*1.6)+1)/2;let c=ramp(C('#a8673a #d9a066 #f3dcb8 #c9905a #fbeedc'),b*.82+Math.abs(la)*.12);
   const dl=((lo-1.2+Math.PI*3)%TAU)-Math.PI,d=Math.hypot((la+.38)*1.7,dl*.55);if(d<.16){c=mix(c,hex('#c4462a'),Math.min(1,(.16-d)*14))}return c},
 saturn:(la,lo,x,y,z)=>{const w=fbm(x*2,y*2,z*2);const b=(Math.sin(la*8+w*.8)+1)/2;return ramp(C('#d9b46c #f3dcac #fff2d6 #e2c48a'),b*.9)},
 uranus:(la,lo,x,y,z)=>{const b=(Math.sin(la*7+fbm(x*2,y*2,z*2)*.5)+1)/2;return mix(hex('#8fe3ec'),hex('#c5f6fa'),b*.6+.2)},
 neptune:(la,lo,x,y,z)=>{const w=fbm(x*2.5,y*2.5,z*2.5);let c=mix(hex('#2e55c9'),hex('#5b8cf0'),(Math.sin(la*6+w)+1)/2);
   c=mix(c,hex('#132a7a'),.8*(1-ss(.14,.22,adist(la,lo,-.35,2))));c=mix(c,[255,255,255],.75*ss(.24,.42,w)*(1-ss(.12,.3,Math.abs(la-.3))));return c},
 pluto:(la,lo,x,y,z)=>{const n=fbm(x*3,y*3,z*3);let c=ramp(C('#8f6f5a #c9a88f #e8d5c4'),.55+n*.7);
   // the big heart-shaped ice plain
   let dl=((lo-3.1+Math.PI*3)%TAU)-Math.PI,hx=dl*Math.cos(la)/.42,hy=(la-.05)/.42;const h=Math.pow(hx*hx+hy*hy-1,3)-hx*hx*Math.pow(hy,3);c=mix(c,hex('#fff9f0'),.9*(1-ss(-.03,.03,h)));
   const dk=Math.max(0,1-Math.hypot((la+.12)/.16,(((lo-1.3+Math.PI*3)%TAU)-Math.PI)/.9))+fbm(x*4,y*4,z*4,3)*.3;c=mix(c,hex('#5a3a2a'),.6*ss(.15,.45,dk));return c},
 earth:(la,lo,x,y,z)=>{const n=fbm(x*1.8,y*1.8,z*1.8,5);let c=mix(ramp(C('#0b4f9c #1c7ed6 #4dabf7'),.5+n),ramp(C('#2f9e44 #69db7c #c9a66b'),Math.max(0,n-.05)*2.2),ss(.02,.08,n));
   c=mix(c,[245,248,252],ss(1.18,1.28,Math.abs(la)));const cl=fbm(x*3+20,y*3,z*3,4);if(cl>.18)c=mix(c,[255,255,255],Math.min(.85,(cl-.18)*4));return c},
};
const OPT={saturn:{r:.22,ring:{in:1.25,out:2.1,tilt:-.28,ry:.32,col:C('#c9a25b #fff0c8 #d9b46c #a3803d')}},uranus:{r:.33,tilt:1.45,ring:{in:1.5,out:1.62,tilt:1.45,ry:.22,col:C('#d0f4f7 #d0f4f7')}},
  jupiter:{r:.38},moon:{r:.36},mars:{r:.35},neptune:{r:.35},pluto:{r:.32},earth:{r:.37}};
const GLOW={moon:'#fff6d8',mars:'#ffb08a',jupiter:'#ffd8a8',saturn:'#ffe8b0',uranus:'#c5f6fa',neptune:'#74a9ff',pluto:'#e8d5c4',earth:'#9ec5ff'};
const TEX={};
function texture(name){if(TEX[name])return TEX[name];const W=512,H=256,d=new Uint8ClampedArray(W*H*3),f=SURF[name];
  for(let j=0;j<H;j++){const la=(.5-(j+.5)/H)*Math.PI,cl=Math.cos(la),sl=Math.sin(la);for(let i=0;i<W;i++){const lo=(i+.5)/W*TAU,x=cl*Math.cos(lo),y=sl,z=cl*Math.sin(lo);const c=f(la,lo,x,y,z),k=(j*W+i)*3;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2]}}
  return TEX[name]={d,W,H}}

function create(canvas,name){if(!SURF[name])return null;
  const ctx=canvas.getContext('2d'),o=OPT[name]||{},tex=texture(name);let size=0,R=0,map=null,disk=null,dctx=null,img=null,rot=Math.random()*TAU,spin=.12,raf=0,last=0,drag=null,vel=0;
  function layout(){const css=canvas.clientWidth||200;const s=Math.min(420,Math.round(css*Math.min(devicePixelRatio||1,2)));if(s===size)return;size=s;canvas.width=canvas.height=s;R=Math.round(s*(o.r||.35));
    const D=R*2;disk=document.createElement('canvas');disk.width=disk.height=D;dctx=disk.getContext('2d');img=dctx.createImageData(D,D);
    const t=o.tilt||0,ct=Math.cos(t),st=Math.sin(t),pt=o.tilt?0:.32,cp=Math.cos(pt),sp=Math.sin(pt),pix=[];
    for(let py=0;py<D;py++)for(let px=0;px<D;px++){let x=(px+.5-R)/R,y=(R-py-.5)/R;const rr=x*x+y*y;if(rr>1)continue;
      const zz=Math.sqrt(1-rr);const xr=x*ct+y*st,y0=-x*st+y*ct;const yr=y0*cp+zz*sp,zr=zz*cp-y0*sp;const la=Math.asin(Math.max(-1,Math.min(1,yr))),lo=Math.atan2(xr,zr);
      // light from the upper left, soft edge
      let sh=.25+.85*Math.max(0,(-.45*x+.5*y+.74*zz));sh=Math.min(1.12,sh);const edge=Math.min(1,(1-Math.sqrt(rr))*R/1.2);
      pix.push(py*D+px,Math.floor((.5-la/Math.PI)*tex.H)%tex.H,lo/TAU*tex.W,sh,edge)}
    map=new Float32Array(pix)}
  function ring(front){if(!o.ring)return;const g=o.ring,cx=size/2,cy=size/2;ctx.save();ctx.translate(cx,cy);ctx.rotate(-g.tilt);
    for(let k=0;k<14;k++){const f=k/13,rx=R*(g.in+(g.out-g.in)*f),ry=rx*g.ry,c=ramp(g.col,f);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,front?0:Math.PI,front?Math.PI:TAU);
      ctx.strokeStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${name==='uranus'?.7:.9})`;ctx.lineWidth=R*(g.out-g.in)/13+1;ctx.stroke()}ctx.restore()}
  function draw(){layout();const D=R*2,data=img.data,td=tex.d,W=tex.W,off=rot/TAU*W;
    for(let i=0;i<map.length;i+=5){const p=map[i]*4;let u=(map[i+2]+off)%W;if(u<0)u+=W;const t=(map[i+1]*W+(u|0))*3,s=map[i+3];
      data[p]=td[t]*s;data[p+1]=td[t+1]*s;data[p+2]=td[t+2]*s;data[p+3]=255*map[i+4]}
    dctx.putImageData(img,0,0);ctx.clearRect(0,0,size,size);
    const g=ctx.createRadialGradient(size/2,size/2,R*.9,size/2,size/2,R*1.25);const gc=GLOW[name]||'#ffffff';g.addColorStop(0,gc+'88');g.addColorStop(1,gc+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(size/2,size/2,R*1.25,0,TAU);ctx.fill();
    ring(false);ctx.drawImage(disk,size/2-R,size/2-R);ring(true)}
  function frame(t){const dt=last?Math.min(.05,(t-last)/1000):0;last=t;if(!drag){rot+=(spin+vel)*dt;vel*=.95}draw();raf=requestAnimationFrame(frame)}
  canvas.addEventListener('pointerdown',e=>{if(!api.draggable)return;drag={x:e.clientX,r:rot};vel=0;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;const nr=drag.r-(e.clientX-drag.x)/(R/ (devicePixelRatio||1))*1.0;vel=(nr-rot)*20;rot=nr});
  const up=()=>{drag=null};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  const api={draggable:false,start(){if(!raf){last=0;raf=requestAnimationFrame(frame)}},stop(){cancelAnimationFrame(raf);raf=0},drawOnce(){draw()},resize(){size=0}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)api.stop();else if(api.live)api.start()});
  return api}
window.SPIN={create,has:n=>!!SURF[n]};
})();
