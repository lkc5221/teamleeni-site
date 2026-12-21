'use strict';
// Unitless 3-axis orbit positions. The star, labels and guide curves share the camera.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const sectors=[
 {id:'chips',name:'半導体',image:1,color:'#6fbcff',topics:['hbm','gpu','memory','fab','packaging'],p:[-.34,-.006,.08,1.0],m:[-.311,-.125,.06,1.02]},
 {id:'ai',name:'AI・クラウド',image:2,color:'#c3a3ff',topics:['software','cloud','security'],p:[-.187,-.243,-.14,.91],m:[-.305,-.319,-.05,.84]},
 {id:'dc',name:'データセンター',image:3,color:'#58ead6',topics:['datacenter','network'],p:[.325,-.029,.105,.95],m:[.302,-.09,.09,.92]},
 {id:'power',name:'電力・冷却',image:4,color:'#ffad77',topics:['energy','cooling'],p:[.247,-.263,-.1,.76],m:[.272,-.308,.02,.78]},
 {id:'q',name:'量子技術',image:5,color:'#fe91b9',topics:['quantum'],p:[.05,-.317,-.22,.64],m:[-.01,-.246,-.18,.76]},
 {id:'frontier',name:'宇宙・ロボット',image:6,color:'#ffd69c',topics:['space','robot'],p:[-.226,.225,.13,.89],m:[-.29,.139,.04,.85]},
 {id:'market',name:'マーケット',image:7,color:'#8ea1ff',topics:['markets'],p:[.216,.219,.02,.81],m:[.265,.153,-.08,.86]},
 {id:'basics',name:'投資の基礎',image:8,color:'#93e9c0',topics:['invest'],p:[.004,.296,-.03,.69],m:[-.016,.29,-.04,.72]}
];
const topics={hbm:'HBM',gpu:'GPU・AIチップ',memory:'メモリ',fab:'半導体製造',packaging:'先端パッケージ',software:'AIソフトウェア',cloud:'クラウド',security:'サイバーセキュリティ',datacenter:'データセンター',network:'光通信・ネットワーク',energy:'電力インフラ',cooling:'冷却技術',quantum:'量子コンピューター',space:'宇宙産業',robot:'ロボット',markets:'市場・経済指標',invest:'株式投資・決算'};
let ready=false;
const orbit=(()=>{
const sky=$('#sky'),can=$('#cosmos'),ctx=can.getContext('2d'),layer=$('#planets');
const motion=matchMedia('(prefers-reduced-motion:reduce)');
let reduced=motion.matches;
let W=0,H=0,dpr=1,points=[],stars=[],lines=[],zoom=1,yaw=0,pitch=0,panX=0,panY=0,flat=false,hover='',pointers=new Map(),drag=false,started=0,anim=0,timer=0,origin=null,block=0,midY=0,sX,sY,mob=false,cam=0;
let seed=312;function rnd(){return (seed=(1664525*seed+1013904223)>>>0)/4294967296}
// Axial spin in 3D only. The sunward light, atmosphere and rings stay
// in screen space. Only the longitude of the surface texture advances.
const spinSeconds=[0,76,92,83,98,71,88,79,96];
const lightAngle=[0,-.1,.78,2.95,2.37,1.48,-.77,-2.06,-1.58];
// The atmospheric tints match tones[] in the offline texture renderer.
const rimColor=[0,0x5bb5ff,0xa075f3,0x26d7c5,0xfb8c41,0xf2679e,0xffbf75,0x5980ed,0x72cfb3];
const globes=new Map(),still=[];
let inView=true,spinTime=0,lastSpin=null;
function stillImage(n){
 if(!still[n]){
  const img=still[n]=new Image();
  img.onload=paint;
  img.src='img/'+n+'.webp'
 }
 return still[n].naturalWidth?still[n]:null
}
// Cache projection and light once per sphere. The extra texel at each
// row's end makes the bilinear horizontal sample continuous across 0°.
function makeGlobe(n,img,side){
 const w=img.naturalWidth,h=img.naturalHeight;
 const canvas=document.createElement('canvas');
 canvas.width=w+1;canvas.height=h;
 const c=canvas.getContext('2d',{willReadFrequently:true});
 c.drawImage(img,0,0);c.drawImage(img,0,0,1,h,w,0,1,h);
 const tex=c.getImageData(0,0,w+1,h).data;
 canvas.width=canvas.height=side;
 const frame=c.createImageData(side,side),out=frame.data;
 const count=side*side,lon=new Float32Array(count),row=new Uint32Array(count);
 const gain=new Float32Array(count),bias=new Uint8ClampedArray(count*4);
 const tint=rimColor[n];
 const tilt=.32*Math.sin(n*3.8)+.1,ct=Math.cos(tilt),st=Math.sin(tilt);
 const lx=Math.cos(lightAngle[n]),ly=Math.sin(lightAngle[n]);
 for(let j=0;j<side;j++)for(let i=0;i<side;i++){
  const x=(2*i+1)/side-1,y=(2*j+1)/side-1,r2=x*x+y*y;
  if(r2>=1)continue;
  const z=Math.sqrt(1-r2),k=j*side+i,a=k*4;
  lon[k]=(Math.atan2(x*ct-y*st,z)/TAU+.5)*w-.5;
  row[k]=Math.floor((Math.asin(y*ct+x*st)/Math.PI+.5)*h)*(w+1)*4;
  const light=clamp((x*lx+y*ly+.22*z+.24)*.851,0,1)**.86;
  const halo=.19*(1-z)**1.5+.44*(1-z)**2.8*light;
  const rim=255*.79*(1-z)**5.1*light;
  gain[k]=.069+light*1.14;
  bias[a]=2+rim+halo*(tint>>16);
  bias[a+1]=3+rim+halo*(tint>>8&255);
  bias[a+2]=8+rim+halo*(tint&255);
  out[a+3]=255*clamp((1-Math.sqrt(r2))*side/2,0,1)
 }
 let last=-1;
 function render(time){
  if(last===time)return canvas;
  last=time;
  const turn=w*((time/(spinSeconds[n]*1000))%1);
  for(let k=0,a=0;k<count;k++,a+=4){
   const light=gain[k];if(!light)continue;
   let u=lon[k]-turn;if(u<0)u+=w;
   const left=u|0,src=row[k]+4*left;
   const b=(u-left)*light,f=light-b;
   out[a]=tex[src]*f+tex[src+4]*b+bias[a];
   out[a+1]=tex[src+1]*f+tex[src+5]*b+bias[a+1];
   out[a+2]=tex[src+2]*f+tex[src+6]*b+bias[a+2]
  }
  c.putImageData(frame,0,0);
  return canvas
 }
 return {canvas,render}
}
function globeImage(p){
 const n=p.image;
 if(!n||flat||reduced)return stillImage(n)||globes.get(n)?.canvas;
 if(!globes.has(n)){
  const img=new Image(),side=clamp(Math.ceil(p.size*dpr*1.25/32)*32,128,256);
  globes.set(n,{});
  const fallback=()=>{globes.set(n,null);stillImage(n);paint()};
  img.onerror=fallback;
  img.onload=()=>{
   try{globes.set(n,makeGlobe(n,img,side));paint()}catch{fallback()}
  };
  img.src='img/surface-'+n+'.webp'
 }
 const globe=globes.get(n);
 if(globe===null)return stillImage(n);
 return globe.render?globe.render(spinTime):still[n]
}
function resize(){
 if(!ready||$('#universe').hidden||sky.clientWidth<1||sky.clientHeight<1)return;
 const w=sky.clientWidth,h=sky.clientHeight;
 if(w===W&&h===H)return;
 W=w;H=h;dpr=Math.min(2,window.devicePixelRatio||1);can.width=W*dpr;can.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 mob=W<680||H>W*1.19;cam=Math.max(W,H)*1.4;
 seed=443;stars=Array.from({length:Math.min(2300,W*H/610)},()=>[rnd()*W,rnd()*H,.25+Math.pow(rnd(),5)*1.16,.21+rnd()*.62,rnd()*6]);
 build(false)
}
function structure(){
 let sec=sectors.find(v=>v.id===state.sector);
 midY=H*(mob?.51:.485);
 sX=mob?Math.min(W,H*.86):Math.min(W,H*1.93);sY=mob?Math.min(H*.87,W*1.85):Math.min(H,W*.85);
 if(H<460)sY*=.84;
 let diam=mob?clamp(Math.min(W*.157,H*.097),35,87):clamp(Math.min(H*.131,W*.091),45,135);
 let core={id:'sun',name:'全コンテンツ',image:0,color:'#ffae58',size:diam*1.29,x:0,y:0,z:0,center:true};
 if(sec){
 const ts=sec.topics.map((k,i)=>({id:k,name:topics[k],color:sec.color,image:[7,2,8,4,5][i],leaf:true}));
 // Single-subject systems show the content types around their shared topic.
 const children=ts.length===1?Object.keys(types).filter(t=>matching(sec.id,'',t).length).map((t,i)=>({id:t,name:types[t],color:sec.color,image:[1,2,8,4,5,7,6,3][i%8],format:true})):ts;
 let base={...sec,x:0,y:0,z:0,size:diam*1.22,center:true};
 return [base,...children.map((child,i)=>{
 let l=children.length,a=i*TAU/l-(l===2?(mob?1.57:.35):1.45);
 return {...child,x:Math.cos(a)*sX*(mob?.313:.302),y:Math.sin(a)*sY*(mob?.295:.293),z:sY*.13*Math.sin(2*a),size:diam*(l>6?.49:.68)}
 })]
 }
 return [core,...sectors.map(g=>{
 const [x,y,z,r]=mob?g.m:g.p;
 return {...g,x:x*sX,y:y*sY,z:z*sY,size:diam*r}
 })]
}
function build(animate=true){
 if(!W||!ready)return;
 const prev=new Map(points.map(p=>[p.id,p]));hover='';
 points=structure();
 const container=document.createDocumentFragment();
 for(let p of points){
 let el=document.createElement('button'),n=p.id==='sun'?items.length:p.leaf?matching('',p.id).length:p.format?matching(state.sector,'',p.id).length:matching(p.id).length;
 el.className='planet'+(p.id==='sun'?' sun':'')+(p.id===state.topic||p.format&&state.type===p.id?' selected':'');
 let seen=(p.leaf?matching('',p.id):p.format?matching(state.sector,'',p.id):matching(p.id)).some(a=>user.done.includes(a.id));
 el.setAttribute('aria-label',p.name+' '+n+'件');
 el.innerHTML='<span class="plabel"><b>'+p.name+'</b><small>'+(seen?'✓ ':'')+n+' 件</small></span>';
 el.style.setProperty('--tone',p.color);el.style.width=el.style.height=p.size+'px';
 el.onpointerenter=e=>{if(e.pointerType==='mouse'&&!drag){hover=p.id;paint()}};
 el.onpointerleave=()=>{if(hover===p.id){hover='';paint()}};
 el.onfocus=()=>{hover=p.id;paint()};el.onblur=()=>{hover='';paint()};
 el.onclick=e=>{if(e.detail&&block>performance.now())return;
 if(p.id==='sun')go({page:'library',sector:'',topic:'',type:''});
 else if(p.leaf)go({topic:p.id,type:''});
 else if(p.format)go({type:p.id,topic:''});
 else if(p.center){if($('#drawer').hidden){openDrawer();resize()}else go({sector:'',topic:'',type:''})}
 else go({sector:p.id,topic:'',type:''})};
 p.el=el;container.append(el);const from=prev.get(p.id)||prev.get(state.sector)||prev.get('sun')||[...prev.values()][0];
 p.ox=from?.px??W*.5;p.oy=from?.py??midY;p.os=prev.get(p.id)?.pr||0
 }
 layer.replaceChildren(container);started=animate&&!reduced&&prev.size?performance.now():0;
 lines=[];
 for(let index=1;index<points.length;index++){
 let p=points[index],a=Math.atan2(p.y/sY,p.x/sX),len=Math.hypot(p.x/sX,p.y/sY);
 let ellipse=[],theta=-.15+index*.027,rad=Math.sqrt((p.x*Math.cos(theta)+p.y*Math.sin(theta))**2+((-p.x*Math.sin(theta)+p.y*Math.cos(theta))*sX/sY)**2);
 for(let k=0;k<=128;k++){
 let t=TAU*k/128,ex=rad*Math.cos(t),ey=rad*sY/sX*Math.sin(t);
 ellipse.push([ex*Math.cos(theta)-ey*Math.sin(theta),ex*Math.sin(theta)+ey*Math.cos(theta),p.z*Math.cos(t-a)+.12*sY*Math.sin(t-a)])
 }
 lines.push(ellipse)
 }
 paint()
}
function project(x,y,z){
 let c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch);if(flat)z=0;
 let X=x*c+z*s,Z=z*c-x*s,Y=y*u-Z*v,D=y*v+Z*u,k=cam/(cam-D);
 return [W/2+panX+X*k*zoom,midY+panY+Y*k*zoom,k,D]
}
function glow(x,y,r,color,low,high=0){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+low);g.addColorStop(.58,color+Math.round(parseInt(low,16)*.28).toString(16).padStart(2,'0'));g.addColorStop(1,color+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function ring(p,front){
 const s=p.pr;
 ctx.save();ctx.translate(p.px,p.py);ctx.rotate(-.32);
 for(let i=0;i<40;i++){
 const rad=(1.21+i*.018)*s;
 let alpha=(.4+.3*Math.sin(i*14))*(i<6?.21:i>32?.4:1);
 if(i===25||i===26||i===27)alpha=.05;
 ctx.strokeStyle='rgba(249,211,163,'+alpha+')';ctx.lineWidth=.021*s;
 ctx.beginPath();ctx.ellipse(0,0,rad,.225*rad,0,front?0:Math.PI,front?Math.PI:TAU);ctx.stroke()
 }
 ctx.restore()
}
function drawStar(x,y,r,a){
 ctx.globalAlpha=a;ctx.fillStyle='#f7fbff';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();if(r>1.28){ctx.strokeStyle='#bbd7ff';ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(x-4*r,y);ctx.lineTo(x+4*r,y);ctx.moveTo(x,y-4*r);ctx.lineTo(x,y+4*r);ctx.stroke();glow(x,y,9*r,'#68a3ff','85')}ctx.globalAlpha=1
}
function draw(t){
 anim=0;
 if(!ready||!W||$('#universe').hidden||document.hidden||!inView){lastSpin=null;return}
 const moving=!flat&&!reduced&&!$('#modal').open;
 if(moving&&lastSpin!==null)spinTime+=clamp(t-lastSpin,0,200);
 lastSpin=moving?t:null;
 const ratio=started?clamp((t-started)/550,0,1):1,r=1-(1-ratio)**3;
 if(ratio===1)started=0;
 ctx.clearRect(0,0,W,H);
 const drift=reduced?0:spinTime*.00075;
 for(const [x,y,s,a,w] of stars)drawStar((x+Math.sin(yaw)*s*25+W)%W,(y+Math.sin(pitch)*s*20+H)%H,s,a*(.79+.21*Math.sin(w+drift)));
 for(let [index,line] of lines.entries()){
 const selected=hover===points[index+1].id;
 ctx.beginPath();let j=0;
 for(let coord of line){let [x,y]=project(...coord);if(!j++)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
 ctx.lineWidth=selected?1.45:.9;
 ctx.strokeStyle=selected?points[index+1].color+'a0':(state.sector?'#9eb7ff24':index%2?'#acbeff43':'#a9c6ff2e');
 ctx.globalAlpha=r;ctx.stroke();ctx.globalAlpha=1;
 for(let i=0;i<3;i++){
 let pos=(index*24.01+i*39+(flat?0:drift*(1.4+index*.11)))%128,q=pos%1,l=line[Math.floor(pos)],m=line[Math.floor(pos)+1];
 let [x,y]=project(...l.map((v,i)=>v+(m[i]-v)*q));glow(x,y,7,points[index+1].color,'84');drawStar(x,y,1.5+(index%3)*.48,.78)
 }
 }
 let [sx,sy]=project(0,0,0);
 for(let p of points){
 const [x,y,k,d]=project(p.x,p.y,p.z);
 p.px=p.ox+(x-p.ox)*r;p.py=p.oy+(y-p.oy)*r;p.dep=d;
 let radius=p.size*.5*k*zoom**.65;
 p.pr=p.os+(radius-p.os)*r;
 }
 const sorted=points.slice().sort((a,b)=>a.dep-b.dep);
 const labels=[];
 for(let p of sorted){
 let x=p.px,y=p.py,radius=p.pr,sun=p.image===0,on=hover===p.id||p.el.classList.contains('selected');
 if(state.sector&&!p.center){
 ctx.strokeStyle=on?p.color:'#8eb5ef68';ctx.lineWidth=on?1.6:1;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(x,y);ctx.stroke()
 }
 let scl=radius*2/p.size;
 p.el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+scl+')';
 p.el.style.zIndex=String(Math.round(3000+p.dep)+(on?1500:0));
 const label=p.el.firstElementChild;
 label.style.transform='scale('+(1/Math.max(.12,scl))+')';
 label.style.top='calc(100% + '+((mob?8:12)/Math.max(scl,.1))+'px)';
 const half=p.name.length*(mob?6.5:8.4)+5;
 const shift=clamp(x,half+4,W-half-4)-x;
 label.style.marginLeft=clamp(shift,-36,36)/Math.max(.1,scl)+'px';
 if(sun){
 ctx.globalCompositeOperation='lighter';glow(x,y,4.2*radius,'#e3450a','54');glow(x,y,2.3*radius,'#ff6819','a8');
 for(let i=0;i<520;i++){
 let a=i*TAU/520,d=1.05+.26*(.5+.5*Math.sin(i*123.8))**4+.09*Math.sin(9*a+drift);
 ctx.beginPath();ctx.moveTo(x+Math.cos(a)*radius*.87,y+Math.sin(a)*radius*.87);ctx.lineTo(x+Math.cos(a)*radius*d,y+Math.sin(a)*radius*d);ctx.strokeStyle='#ffab5038';ctx.lineWidth=1;ctx.stroke()
 }
 ctx.globalCompositeOperation='source-over'
 }else{
 glow(x,y,radius*1.84,p.color,on?'9a':'58');
 if(p.image===6)ring(p,false);
 }
 const im=globeImage(p);ctx.save();ctx.shadowColor=sun?'#ff993e':p.color+'a1';ctx.shadowBlur=radius*(sun?.47:.16);
 if(im?.width)ctx.drawImage(im,x-radius,y-radius,radius*2,radius*2);
 else{ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,radius,0,TAU);ctx.fill()}
 ctx.restore();
 if(p.image===6)ring(p,true);
 if(sun){glow(x,y,radius*1.13,'#fff3a3','75');ctx.strokeStyle='#ffdf8e';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,radius*.993,0,TAU);ctx.stroke()}
 if(on){ctx.strokeStyle=p.color+'cf';ctx.lineWidth=1.2;ctx.setLineDash([3,4]);ctx.beginPath();ctx.arc(x,y,radius+7,0,TAU);ctx.stroke();ctx.setLineDash([])}
 }
 if(started||drag)paint();else if(moving)timer=setTimeout(paint,70)
}
function paint(){clearTimeout(timer);if(!anim)anim=requestAnimationFrame(draw)}
function home(){zoom=1;panX=panY=yaw=pitch=0;paint()}
function scale(q,x=W/2,y=midY){
 const next=clamp(zoom*q,.55,3.5);
 panX=(panX+W/2-x)*next/zoom+x-W/2;panY=(panY+midY-y)*next/zoom+y-midY;zoom=next;paint()
}
function mode(f){
 lastSpin=null;flat=f;home();$('#d2').ariaPressed=String(f);$('#d3').ariaPressed=String(!f);
 $('#hint').innerHTML=svg('mouse',17)+(flat?'ドラッグで移動':'ドラッグで回転')+'<em></em>スクロールで拡大・縮小'
}
function distance(){const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
sky.addEventListener('pointerdown',e=>{
 if(e.target.closest('button:not(.planet),#mapTitle'))return;
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 origin={x:e.clientX,y:e.clientY,pan:flat||e.shiftKey||e.button===1,dist:pointers.size===2?distance():0};
 if(pointers.size===2)drag=true
});
window.addEventListener('pointermove',e=>{
 let last=pointers.get(e.pointerId);if(!last)return;
 let x=e.clientX,y=e.clientY;
 if(!drag&&Math.hypot(x-origin.x,y-origin.y)<5)return;
 drag=true;hover='';pointers.set(e.pointerId,{x,y});sky.classList.add('drag');
 if(pointers.size===2){
 let dist=distance(),[a,b]=[...pointers.values()],rect=sky.getBoundingClientRect();
 if(origin.dist)scale(dist/origin.dist,(a.x+b.x)/2-rect.left,(a.y+b.y)/2-rect.top);origin.dist=dist;
 panX+=(x-last.x)/2;panY+=(y-last.y)/2
 }else if(origin.pan){panX+=x-last.x;panY+=y-last.y}
 else{yaw+=(x-last.x)*.006;pitch-=(y-last.y)*.006}
 paint()
});
function up(e){if(!pointers.delete(e.pointerId))return;if(drag)block=performance.now()+260;
 if(!pointers.size){drag=false;sky.classList.remove('drag');paint()}}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
sky.addEventListener('wheel',e=>{e.preventDefault();let rect=sky.getBoundingClientRect();scale(Math.exp(-clamp(e.deltaY,-130,130)*.002),e.clientX-rect.left,e.clientY-rect.top)},{passive:false});
$('#plus').onclick=()=>scale(1.2);$('#minus').onclick=()=>scale(1/1.2);$('#reset').onclick=home;
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notify('全画面表示はこの環境では利用できません')}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#d2').onclick=()=>mode(true);$('#d3').onclick=()=>mode(false);
new ResizeObserver(resize).observe(sky);
document.addEventListener('visibilitychange',()=>{lastSpin=null;paint()});
motion.addEventListener?.('change',()=>{reduced=motion.matches;lastSpin=null;paint()});
if('IntersectionObserver' in window){
 new IntersectionObserver(entries=>{
  inView=entries[entries.length-1].isIntersecting;
  lastSpin=null;if(inView)paint();else clearTimeout(timer)
 }).observe(sky)
}
return {resize,paint,home,mode,build}
})();
