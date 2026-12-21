'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const paths={
video:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM10 9l5 3-5 3Z',play:'M8 4v16l12-8Z',
route:'M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 6a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0ZM15 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM7 8l4 7m3 0 3-6M9 5l6.5 1',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.3 2.7Q12 12.3 12 14M12 17h.01',
menu:'M3 6h18M3 12h18M3 18h18',back:'M20 12H4m7-7-7 7 7 7',chev:'m9 6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M13.6 12a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0',
full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',mouse:'M5.5 9a6.5 6.5 0 1 1 13 0v6a6.5 6.5 0 1 1-13 0ZM12 7v3',
link:'M14 4h6v6m0-6-9 9m8 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5',
chip:'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
dc:'M4 3h16v7H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 14h16v7H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1ZM7 6.5h.1M7 17.5h.1M13 6.5h4m-4 11h4',
software:'m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
auto:'m3 11 2.8-6h12.4l2.8 6m-18 0h18l1 2v5H2v-5Zm2 7v2m14-2v2M5 14h2m10 0h2M2 9h2m16 0h2',
security:'M12 2q5 3 9 3v5q0 8-9 12-9-4-9-12V5q4 0 9-3ZM8 12l2.6 2.5L16 9',
quantum:'M22 12c0 5.8-20 5.8-20 0s20-5.8 20 0ZM17 21c-5 2.9-15-15-10-18s15 15 10 18ZM7 21c-5-3 5-21 10-18S12 24 7 21ZM12 12h.01',
net:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM10 8l-4 7m8-7 4 7M8 18h8',
cloud:'M6 19a5 5 0 0 1-.7-10A7 7 0 0 1 19 10a4.5 4.5 0 0 1-.5 9Z',
power:'M14 2 4 14h7l-1 8 10-12h-7Z',cooling:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3',
voice:'M2 10v4m4-7v10m4-14v18m4-14v10m4-12v14m4-9v4',
upload:'M12 16V3M7 8l5-5 5 5M4 15v6h16v-6',download:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',home:'M3 10l9-8 9 8v11h-6v-7H9v7H3Z',
copy:'M8 8h13v13H8ZM3 16V3h13',grow:'M5 15l7-7 7 7',shrink:'M5 9l7 7 7-7',book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15'
};
const icon=(i,s=19)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[i]||paths.route)+'"/></svg>';
const nv='<svg class="nv" aria-hidden="true" viewBox="0 0 64 45"><path fill-rule="evenodd" d="M24 1H63V44H24V38C14 36 6 30 0 22Q10 9 24 8ZM24 8V12Q41 11 51 22L45 27L52 32Q57 29 61 23Q47 7 24 8ZM24 12Q12 13 5.8 22Q12 32 24 34V30Q17 29 12 22Q17 16 24 16ZM24 16V20Q30 20 34 26L40 21Q34 16 24 16ZM24 20Q20 20 18 23Q20 26 24 27ZM24 30V34Q36 35 45 27L41 24Q32 31 24 30ZM24 38Q42 40 52 32L48 29Q38 36 24 36Z"/></svg>';
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i,20));
const scene=$('#scene'),layer=$('#nodes'),canvas=$('#links'),ctx=canvas.getContext('2d'),sky=$('#sky'),bg=sky.getContext('2d'),panel=$('#detail'),modal=$('#modal');
const tau=2*Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),lerp=(a,b,r)=>a+(b-a)*r;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const groups={chip:'半導体',infra:'インフラ',software:'ソフトウェア',energy:'電力・冷却',future:'先端技術'},kinds={company:'企業',sector:'セクター',tech:'技術'};
const palette={chip:'50,208,255',dc:'96,144,255',software:'177,124,255',energy:'253,196,76',power:'252,199,87',security:'255,114,165',auto:'255,159,81',net:'44,229,193',infra:'92,157,255',quantum:'220,139,255',future:'247,153,100',NVDA:'161,234,67',SOUN:'255,196,91',cooling:'90,215,248',cloud:'128,169,255',fab:'69,211,226'};
let captions=[],graph,base,tags,by=new Map(),adj=new Map(),state,stack=[],items=[],edges=[],hover='',W=0,H=0,dpr=1,zoom=1,rx=0,ry=0,ox=0,oy=0,flat=false,trans=0,last=0,raf=0,tipTimer,loaded=false,active='',sceneDirty=true;
const storageKey='sectoron.atlas.edits.v1';
const params=new URLSearchParams(location.search);
const mobile=()=>W<570, name=id=>by.get(id).kind==='company'?id:by.get(id).name;
const color=id=>palette[id]||palette[by.get(id).group];
const symbol=id=>paths[id]?id:({server:'dc',storage:'dc',fab:'chip',drive:'auto',hbm:'chip',optics:'net',cxl:'chip',pci:'net'})[id]||'route';
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.opacity=1;clearTimeout(tipTimer);tipTimer=setTimeout(()=>t.style.opacity=0,2700)}
function validurl(s,article=false){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&(!article||u.host==='sectoron.net')}catch{return false}}
function check(g){
 if(!g||!Array.isArray(g.nodes)||!Array.isArray(g.edges)||!g.nodes.length||g.nodes.length>500||g.edges.length>2500)throw Error('最大500項目・2500接続のATLAS形式を選んでください。');
 const seen=new Set(),pairs=new Set(),txt=s=>typeof s==='string'&&s.trim().length&&s.length<=1000;
 for(const n of g.nodes){
 if(!txt(n.id)||n.id.length>42||!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(n.id)||n.id in Object.prototype||seen.has(n.id)||!Object.hasOwn(groups,n.group)||!Object.hasOwn(kinds,n.kind)||!txt(n.name)||!txt(n.desc)||typeof n.listed!=='boolean'||(n.articleUrl&&!validurl(n.articleUrl,true)))throw Error('項目の形式または重複を確認してください。');
 seen.add(n.id)}
 for(const e of g.edges){const p=[e.from,e.to].sort().join('|');
 if(!seen.has(e.from)||!seen.has(e.to)||e.from===e.to||pairs.has(p)||!txt(e.label)||!txt(e.note)||(e.url&&!validurl(e.url)))throw Error('接続先・重複・出典URLを確認してください。');pairs.add(p)}
 return g
}
function index(g){
 graph=check(g);by=new Map(graph.nodes.map(n=>[n.id,n]));adj=new Map(graph.nodes.map(n=>[n.id,new Map()]));
 graph.edges.forEach(e=>{adj.get(e.from).set(e.to,e);adj.get(e.to).set(e.from,e)})
}
function initial(id){return {path:[id],open:[id],world:false,filters:Object.keys(groups)}}
function remember(){stack.push(structuredClone(state));if(stack.length>100)stack.shift()}
function center(){return state.path.at(-1)}
function resetCam(){zoom=1;rx=ry=ox=oy=0;sceneDirty=true;requestDraw()}
function visit(id,restart=false,via=''){
 if(!by.has(id))return;
 if(!restart&&!state.world&&center()===id){if(active===id)hidePanel();else showPanel(id);return}
 remember();
 if(restart||state.world)state=initial(id);
 else {
 if(via&&via!==center()&&adj.get(center()).has(via)){state.path.push(via);if(!state.open.includes(via))state.open.push(via)}
 if(!adj.get(center()).has(id)&&state.path.includes(id))state.path=state.path.slice(0,state.path.lastIndexOf(id)+1);
 else if(!adj.get(center()).has(id)){
 let trail=route(center(),id,new Set(items.map(o=>o.id)));
 if(trail){state.path.push(...trail.slice(1));state.open=[...new Set([...state.open,...trail])]}else state.path=[id]
 }
 else state.path.push(id);
 if(!state.open.includes(id))state.open.push(id)
 }
 showPanel(id);resetCam();render()
}
function back(){if(!stack.length)return;state=stack.pop();hidePanel();resetCam();render()}
function hidePanel(){Coverage.stop();active='';panel.hidden=true;panel.classList.remove('big');reflectPanel()}
function toggleWorld(on){if(!loaded||on===state.world)return;remember();state.world=on;hidePanel();resetCam();render()}
function reflectPanel(){
 try{
  const u=new URL(location.href);
  if(active&&!state.world)u.searchParams.set('detail','1');else u.searchParams.delete('detail');
  history.replaceState(null,'',u)
 }catch{}
}
function render(){
 const world=state.world,cur=center();
 $('#explore').ariaPressed=String(!world);$('#universe').ariaPressed=String(world);$('#back').disabled=!stack.length;
 $('#crumb').innerHTML=world?'<button id="filter">'+icon('globe')+'表示範囲 '+icon('shrink',15)+'</button><small>'+graph.nodes.filter(n=>state.filters.includes(n.group)).length+' 項目</small>':state.path.map((id,i)=>(i?icon('chev',14):'')+'<button data-step="'+i+'">'+esc(by.get(id).kind==='company'&&state.path.length===1?by.get(id).name:name(id))+'</button>').join('');
 if(world)$('#filter').onclick=filters;
 all('[data-step]').forEach(b=>b.onclick=()=>{let k=+b.dataset.step;if(k===state.path.length-1)return visit(cur);remember();state.path=state.path.slice(0,k+1);state.open=[...new Set(state.path)];hidePanel();resetCam();render()});
 $('#crumb').scrollLeft=$('#crumb').scrollWidth;
 $('#tips').textContent=(flat?'ドラッグで移動':'ドラッグで回転')+'　·　スクロールでズーム　·　項目を選んで記事や動画を見る';
 try{const u=new URL(location.href);u.searchParams.delete('ticker');u.searchParams.delete('theme');u.searchParams.set(by.get(cur).kind==='company'?'ticker':'theme',cur);if(world)u.searchParams.set('view','universe');else u.searchParams.delete('view');history.replaceState(null,'',u)}catch{}
 resize(true)
}
function resize(force=false){
 const w=scene.clientWidth,h=scene.clientHeight;
 if(!loaded||!w||!h||(!force&&w===W&&h===H))return;
 W=w;H=h;dpr=Math.min(2,devicePixelRatio||1.0);
 for(const c of [sky,canvas]){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)}
 background();layout()
}
function rand(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
function background(){
 let rnd=rand(33);
 for(let i=0;i<Math.min(2400,W*H/630);i++){
 let x=rnd()*W,y=rnd()*H,r=rnd()**4*1+.35;
 bg.fillStyle='rgba(175,195,255,'+(.09+rnd()**3*.44)+')';bg.beginPath();bg.arc(x,y,r,0,tau);bg.fill()}
 for(let i=0;i<5;i++){
 const x=W*(.15+.7*rnd()),y=H*(.14+.67*rnd()),r=W*.28;
 let g=bg.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,i%2?'#2e329512':'#343c8014');g.addColorStop(1,'#090d1d00');bg.fillStyle=g;bg.fillRect(0,0,W,H)}
}
const nvOrder=['chip','dc','security','SOUN','software','auto','quantum','net'];
const nvPos=[[-.43,-.84,.17],[.38,-.9,-.26],[.96,-.45,.28],[.99,.37,-.15],[.39,.87,.28],[-.37,.89,-.21],[-.98,.37,.13],[-1,-.4,-.27]];
const vertical=[[-.56,-.77,.14],[.54,-.77,-.22],[.90,-.26,.22],[.91,.28,-.17],[.53,.79,.23],[-.54,.80,-.19],[-.92,.26,.15],[-.91,-.26,-.18]];
function layout(){
 captions=[];
 const prev=new Map(items.map(o=>[o.id,o])),cur=center(),world=state.world,mob=mobile(),portrait=H>W*1.12;
 const built=new Map(),peekPairs=new Set(),unit=Math.min(W,H),R=Math.min(W*.305,H*.57),V=Math.min(H*.337,W*.33),short=H<490;
 const add=(id,x,y,z,size,type='',via='')=>{
 if(built.has(id))return;
 let n=by.get(id),old=prev.get(id)||prev.get(via)||prev.get(cur);
 built.set(id,{id,n,x,y,z,size,type,via,c:color(id),sx:old?.px??W*.5,sy:old?.py??H*.47,old:prev.has(id)})};
 if(!world){
 let near=state.open.includes(cur)?[...adj.get(cur).keys()]:[];
 if(cur==='NVDA')near.sort((a,b)=>(nvOrder.includes(a)?nvOrder.indexOf(a):100)-(nvOrder.includes(b)?nvOrder.indexOf(b):100));
 let count=near.length,hero=cur==='NVDA'&&count===8&&near.join()===nvOrder.join(),overview=state.open.length===1&&count<10;
 let X=portrait?W*.362:Math.min(W*(overview?.302:.35),H*.635),Y=portrait?H*.36:Math.min(H*(overview?.331:.348),W*.365);
 if(short)Y=Math.min(Y,H*.298);
 let s=clamp(Math.min(H/10.9,W/15),42,80);
 if(portrait)s=clamp(Math.min(W/7.3,H/11),34,70);
 const core=clamp(s*1.63,short?58:72,128);
 add(cur,0,0,0,core,'focus');
 const extra=new Set(state.open.flatMap(id=>[...adj.get(id).keys(),id]).filter(id=>id!==cur&&!near.includes(id)));
 if(!state.open.includes(cur)){extra.delete(cur)}
 let satellites=[];
 near.forEach((id,i)=>{
 const a=-Math.PI/2+tau*(i-(count%2?0:.5))/count;
 const [x,y,z]=hero?(portrait?vertical:nvPos)[i]:[Math.cos(a),Math.sin(a),.25*Math.sin(3*a+.4)];
 let size=count>10?Math.max(29,Math.min(s*.84,Math.PI*2*Math.min(X,Y)/count*.69)):s;
 if(count>14)size=Math.min(39,size);
 add(id,X*x,Y*y,unit*z,size,count>10?'small':'',cur);
 if(overview&&!mob&&W>866&&H>560){
 let opts=[...adj.get(id).keys()].filter(k=>!near.includes(k)&&k!==cur&&by.get(k).kind==='company'&&!satellites.some(t=>t.id===k));
 const num=Math.min(opts.length,Math.abs(x)>.8?2:1);
 for(let j=0;j<num;j++){
 let ang=Math.atan2(y,x)+((num===2?j-.5:Math.sign(x*y)*-.5)*.37);
 let px=Math.cos(ang)*X*1.376,py=Math.sin(ang)*Y*1.257;
 px=clamp(px,-W*.438,W*.438);py=clamp(py,-H*.382,H*.383);
 if(Math.hypot(px-X*x,py-Y*y)<65)px+=Math.sign(x)*55;
 if(!satellites.some(p=>Math.hypot(p.x-px,p.y-py)<75)&&!(px>W/2-107&&py>H/2-285))satellites.push({id:opts[j],x:px,y:py,z:unit*(z-.18),via:id})
 }
 }
 });
 satellites.forEach(p=>{add(p.id,p.x,p.y,p.z,15,'peek',p.via);peekPairs.add(p.via+'|'+p.id)});
 const prevId=state.path.at(-2),outer=[...extra];
 outer.forEach((id,i)=>{
 let a=tau*i/outer.length+.23;
 let xx=Math.cos(a),yy=Math.sin(a),r=1/Math.max(Math.abs(xx),Math.abs(yy),.01)**.7;
 let x=xx*r*W*.44,y=yy*r*H*.39;
 add(id,x,y,unit*(-.27+.18*Math.cos(3*a)),16,'peek',state.open.find(v=>adj.get(v).has(id))||prevId)
 })
 }else{
 // Cluster by editorial group; separate the hubs and arrange each set in 3D.
 const filters=state.filters,centers=portrait?[[0,-.32],[-.236,-.03],[.235,-.04],[-.19,.27],[.21,.27]]:[[-.30,-.16],[.015,-.24],[.30,-.07],[-.163,.20],[.17,.235]];
 filters.forEach((g,j)=>{
 let ns=graph.nodes.filter(n=>n.group===g).sort((a,b)=>adj.get(b.id).size-adj.get(a.id).size);
 let [cx,cy]=centers[j];if(filters.length===1)cx=cy=0;
 const mag=filters.length===1?2.03:1;
 if(filters.length===2){cx=portrait?0:(j-.5)*.43;cy=portrait?(j-.5)*.4:0}
 if(ns.length)captions.push({g,ids:ns.map(n=>n.id)});
 ns.forEach((n,k)=>{
 let a=k*2.39996+j*1.2,r=Math.sqrt(k/ns.length),xx=Math.cos(a)*r,yy=Math.sin(a)*r;
 let x=(cx+xx*(portrait?.212:.153)*mag)*W*.938,y=(cy+yy*(portrait?.149:.183)*mag)*H*.90,z=(Math.sin(a*2.8)*.15+.19*Math.cos(j*3))*unit;
 add(n.id,x,y,z,n.kind==='sector'?(mob?25:36):n.kind==='tech'?20:mob?11:17,'small')
 })
 })
 }
 items=[...built.values()];edges=graph.edges.filter(e=>built.has(e.from)&&built.has(e.to)&&(!peekPairs.size||(!satell(e.from)&&!satell(e.to))||peekPairs.has(e.from+'|'+e.to)||peekPairs.has(e.to+'|'+e.from))).map(e=>[built.get(e.from),built.get(e.to)]);
 function satell(id){return built.get(id).type==='peek'}
 const newlayer=document.createDocumentFragment();
 items.forEach(o=>{
 let b=document.createElement('button'),n=o.n,small=o.type==='small'||o.type==='peek',focus=o.type==='focus',company=n.kind==='company';
 b.className='node '+n.kind+' '+o.type+(company&&!n.listed?' outside':'');
 b.dataset.id=o.id;b.setAttribute('aria-label',n.name+(company?' '+n.id:'')+'を開く');
 const customLogo=n.id==='NVDA'&&!small?nv:'';
 const tickIn=company&&!world&&o.type==='small'&&o.size>32;
 let inside=tickIn?'<b>'+esc(n.id)+'</b>':small?(o.type==='small'&&n.kind==='sector'?icon(symbol(o.id)):''):company?customLogo+'<b>'+esc(n.id)+'</b>':icon(symbol(n.id));
 let label=company?(small?o.id:n.id==='SOUN'?'SoundHound':n.name):n.name;
 if(mob&&!focus)label=({quantum:'量子計算',security:'サイバーセキュリティ',dc:'AIデータセンター',drive:'DRIVE'})[o.id]||label;
 if(mob&&o.id==='security'&&!focus)label='サイバー防御';
 b.style.cssText='--c:'+o.c+';--s:'+o.size+'px;--fs:'+(mob||short?13:W<980?14:16)+'px';
 b.innerHTML='<div class="ball">'+inside+'</div><span class="label">'+esc(label)+'</span>';
 o.el=b;o.lab=b.lastElementChild;if(tickIn)o.lab.hidden=true;
 b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!pointers.size){hover=o.id;b.classList.add('active');requestDraw()}};
 b.onpointerleave=()=>{if(hover===o.id)hover='';b.classList.remove('active');requestDraw()};
 b.onclick=e=>{if(performance.now()<blockClick&&e.detail)return;visit(o.id,false,o.via)};
 newlayer.appendChild(b)
 });
 hover='';layer.replaceChildren(newlayer);trans=prev.size&&!reduce?performance.now():0;sceneDirty=true;requestDraw()
}
function requestDraw(){if(!raf)raf=requestAnimationFrame(draw)}
let moving=false,segments=[];
function draw(t){
 raf=0;if(!loaded||!W)return;
 const world=state.world,unit=Math.min(W,H),m=mobile(),u=trans?clamp((t-trans)/450,0,1):1,r=1-(1-u)**3;
 const cx=W/2+ox,cy=H*(H<460?.50:.48)+oy;
 const cos=Math.cos(ry),sin=Math.sin(ry),cc=Math.cos(rx),ss=Math.sin(rx),camera=unit*2.4;
 const redraw=sceneDirty||trans||moving;
 if(redraw){
 for(const o of items){
 const z=flat?0:o.z,xx=o.x*cos+z*sin,zz=z*cos-o.x*sin,yy=o.y*cc-zz*ss,depth=zz*cc+o.y*ss;
 let k=camera/(camera-depth);if(world)k=1+(k-1)*.45;
 o.scale=k*clamp(zoom**.53,.64,world?2.2:1.55)*(o.old?1:.42+.58*r);
 o.px=lerp(o.sx,cx+xx*k*zoom,r);o.py=lerp(o.sy,cy+yy*k*zoom,r);o.depth=depth;
 }
 // Keep projected cores apart, while keeping every node at its real depth.
 if(u===1&&zoom>.75&&!moving){
 if(zoom===1&&rx===0&&ry===0&&!ox&&!oy)for(let o of items){
 const d=o.size*o.scale/2;
 o.px=clamp(o.px,d+12,W-d-12);
 o.py=clamp(o.py,(H>340?53:24)+d,H-(H>340?74:47)-d)
 }
 for(let s=0;s<6;s++)for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
 const a=items[i],b=items[j],dx=a.px-b.px,dy=a.py-b.py,d=Math.hypot(dx,dy)||.01;
 const gap=(a.size*a.scale+b.size*b.scale)*.5+(world?6:m?8:17);
 if(d>=gap||a.type==='focus'&&b.type==='focus')continue;
 const f=(gap-d)/d,weight=a.type==='focus'?0:b.type==='focus'?1:.5;
 a.px+=dx*f*weight;a.py+=dy*f*weight;b.px-=dx*f*(1-weight);b.py-=dy*f*(1-weight)
 }}
 let rects=items.map(o=>{let d=o.size*o.scale*.47;return [o.px-d,o.py-d,o.px+d,o.py+d,o.id]});
 const order=items.slice().sort((a,b)=>priority(b)-priority(a));
 function priority(o){return (o.id===hover?5000:0)+(o.type==='focus'?4000:0)+(o.type==='peek'?-1000:0)+(o.n.kind==='sector'?500:0)+adj.get(o.id).size*5+o.depth/unit}
 for(let o of order){
 let s=o.scale,size=o.size*s;
 let el=o.el;
 el.style.transform='translate3d('+o.px+'px,'+o.py+'px,0) translate(-50%,-50%) scale('+s+')';
 el.style.zIndex=String(Math.floor(1000+o.depth+(hover===o.id?4000:0)));
 let inv=clamp(s,.84,1.24)/s,fs=(o.type==='peek'?12:o.type==='small'?13:m?13:16),w=Math.min(190,[...o.lab.textContent].reduce((sum,l)=>sum+(l.charCodeAt(0)>255?1.02:.68)*fs,0)+6)*inv*s;
 let top=o.py+size/2+(o.type==='small'||o.type==='peek'?4:9)*s;
 let box=[o.px-w/2,top,o.px+w/2,top+fs*1.3*inv*s+3,o.id];
 let collision=rects.some(b=>b[4]!==o.id&&box[0]<b[2]+2&&box[2]>b[0]-2&&box[1]<b[3]+1&&box[3]>b[1]-1);
 let show=(!collision||o.id===hover||o.type==='focus'||(!world&&o.type!=='peek'&&!m))&&(!world||!m||o.n.kind==='sector'||zoom>1.2||o.id===hover);
 if(!show&&(!world||!m||zoom>1.2)){
 let diff=-(size+fs*1.4+14);
 let alt=[box[0],box[1]+diff,box[2],box[3]+diff,o.id];
 if(alt[1]>50&&!rects.some(b=>b[4]!==o.id&&alt[0]<b[2]+2&&alt[2]>b[0]-2&&alt[1]<b[3]+1&&alt[3]>b[1]-1)){show=true;top+=diff;box=alt}
 }
 if(m&&o.type==='peek'&&o.id!==hover&&zoom<1.15)show=false;
 if(world&&m&&zoom<1.22&&!hover)show=false;
 let shift=clamp(o.px,w/2+5,W-w/2-5)-o.px;
 o.lab.style.transform='translate('+clamp(shift/s,-60,60)+'px,'+((top<o.py?-(size+fs*1.4+14):0)/s)+'px) scale('+inv+')';
 o.lab.style.display=show?'block':'none';
 if(show&&!o.lab.hidden)rects.push(box)
 }
 sceneDirty=false;if(u===1)trans=0
 }
 ctx.clearRect(0,0,W,H);
 if(!flat&&!world){
 ctx.save();ctx.translate(cx,cy);
 for(let n=0;n<3;n++){
 let dr=zoom*(n===1?1.32:n===2?.76:1.12);ctx.beginPath();
 ctx.ellipse(0,0,Math.min(W*.32,H*.61)*dr,H*(.228+.05*n)*dr,n===0?-.28:n===1?.27:-.59,0,tau);
 ctx.setLineDash(n===2?[2,7]:[]);ctx.strokeStyle=n===1?'#889ce815':'#93a4f119';ctx.lineWidth=.8;ctx.stroke()}
 ctx.restore()}
 const pathPairs=new Set(state.path.slice(1).flatMap((b,i)=>[state.path[i]+'|'+b,b+'|'+state.path[i]]));
 segments=[];edges.forEach(([a,b],i)=>{
 let focus=a.type==='focus'||b.type==='focus',fringe=a.type==='peek'||b.type==='peek',highlight=hover&&(a.id===hover||b.id===hover),trail=!world&&pathPairs.has(a.id+'|'+b.id);
 const end=a.type==='focus'||b.type==='peek'?b:a,c=end.type==='peek'?(end===a?b.c:a.c):end.c;
 const x=a.px,y=a.py,dx=b.px-x,dy=b.py-y,len=Math.hypot(dx,dy);
 const bend=flat?0:(world?.047:.062)*(i%2?1:-1);
 let mx=x+dx*.5-dy*bend,my=y+dy*.5+dx*bend;
 segments.push([a.id,b.id,x,y,mx,my,b.px,b.py]);
 let alpha=highlight?.99:hover?.16:trail?.98:focus?.68:fringe?.32:world?.30:.32;
 const g=ctx.createLinearGradient(x,y,b.px,b.py);
 g.addColorStop(0,'rgba('+(focus?c:a.c)+','+alpha+')');g.addColorStop(.52,'rgba('+c+','+(alpha*.73)+')');g.addColorStop(1,'rgba('+(focus?c:b.c)+','+alpha+')');
 ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(mx,my,b.px,b.py);
 ctx.strokeStyle=g;ctx.lineWidth=highlight||trail?2.4:focus?1.6:world?.94:.95;
 if(highlight||focus){ctx.shadowColor='rgba('+c+',.45)';ctx.shadowBlur=highlight?11:5}
 ctx.stroke();ctx.shadowBlur=0;
 if((highlight||focus)&&len>65&&!moving){
 const k=reduce?.41:((t/9700+i*.217)%1)*.75+.125,l=1-k;
 let X=x*l*l+2*mx*k*l+b.px*k*k,Y=y*l*l+2*my*l*k+b.py*k*k;
 ctx.beginPath();ctx.arc(X,Y,highlight?3:2.1,0,tau);ctx.fillStyle='rgb('+c+')';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=7;ctx.fill();ctx.shadowBlur=0}
 });
 if(world&&m&&zoom<1.22&&!hover){
 const used=[];for(const group of captions){
 const list=items.filter(o=>group.ids.includes(o.id));
 const text=groups[group.g],x=clamp(list.reduce((sum,o)=>sum+o.px,0)/list.length,62,W-62),mid=list.reduce((sum,o)=>sum+o.py,0)/list.length;
 const half=7*text.length+4;let y=clamp(mid,76,H-70),best=Infinity;
 for(let cand=68;cand<=H-66;cand+=5){
 let cost=Math.abs(cand-mid);
 for(let o of items){let d=o.size*o.scale*.5+3;if(Math.abs(o.px-x)<half+d&&Math.abs(o.py-cand)<d+9)cost+=180}
 if(used.some(pair=>Math.abs(x-pair[0])<110&&Math.abs(cand-pair[1])<26))cost+=500;
 if(cost<best){best=cost;y=cand}
 }
 used.push([x,y]);
 ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.strokeStyle='#060914';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeText(text,x,y);ctx.fillStyle='#ffffff';ctx.fillText(text,x,y)
 }}
 $('#zoom').textContent=Math.round(zoom*100)+'%';
 if(trans||moving)requestDraw();else if(!reduce&&!world&&!document.hidden){clearTimeout(last);last=setTimeout(requestDraw,45)}
}
scene.addEventListener('click',e=>{
 if(e.target!==scene||performance.now()<blockClick||moving)return;
 let rect=scene.getBoundingClientRect(),px=e.clientX-rect.left,py=e.clientY-rect.top,min=mobile()?12:7,match;
 for(const [a,b,x,y,mx,my,bx,by] of segments){
 let t=clamp(((px-x)*(bx-x)+(py-y)*(by-y))/((bx-x)**2+(by-y)**2),0,1),l=1-t;
 let distance=Math.hypot(px-x*l*l-2*mx*t*l-bx*t*t,py-y*l*l-2*my*l*t-by*t*t);
 if(distance<min){match=[a,b];min=distance}
 }
 if(!match)return;
 const [a,b]=match,r=adj.get(a).get(b);
 dialog(name(a)+' × '+name(b),'<div class="pill">'+esc(r.label)+'</div><p style="margin:14px 0">'+esc(r.note)+'</p>'+(r.url?external(r.url,'出典を確認'):'<small>産業上のつながりを示します。</small>')+'<div class="chips" style="margin-top:20px"><button id="startA">'+esc(name(a))+'</button><button id="startB">'+esc(name(b))+'</button></div>');
 $('#startA').onclick=()=>{modal.close();visit(a,true)};
 $('#startB').onclick=()=>{modal.close();visit(b,true)}
});
const pointers=new Map();let start,blockClick=0;
function scaleAt(f,x=W/2,y=H/2){let z=clamp(zoom*f,.4,5);ox=(ox+W/2-x)*z/zoom+x-W/2;oy=(oy+H*.48-y)*z/zoom+y-H*.48;zoom=z;sceneDirty=true;requestDraw()}
function pinch(){const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
scene.onpointerdown=e=>{
 if(!e.target.closest('.node')&&e.target.closest('button,.trail,.tools,.slab'))return;
 if(e.button!==0&&e.button!==1)return;
 let x=e.clientX,y=e.clientY;pointers.set(e.pointerId,{x,y});
 start={x,y,pan:flat||e.shiftKey||e.button===1,dist:pointers.size===2?pinch():0};
 if(pointers.size>1){moving=true;blockClick=performance.now()+400}
};
window.addEventListener('pointermove',e=>{
 const old=pointers.get(e.pointerId);if(!old)return;
 const x=e.clientX,y=e.clientY;pointers.set(e.pointerId,{x,y});
 if(!moving&&Math.hypot(x-start.x,y-start.y)<5)return;
 moving=true;blockClick=performance.now()+300;scene.classList.add('drag');
 if(pointers.size===2){
 const d=pinch(),ps=[...pointers.values()],rect=scene.getBoundingClientRect();
 if(start.dist)scaleAt(d/start.dist,(ps[0].x+ps[1].x)/2-rect.left,(ps[0].y+ps[1].y)/2-rect.top);start.dist=d;
 ox+=(x-old.x)/2;oy+=(y-old.y)/2
 }else if(start.pan){ox+=x-old.x;oy+=y-old.y}
 else {ry+=(x-old.x)*.006;rx-=(y-old.y)*.006}
 sceneDirty=true;requestDraw()
});
function release(e){if(!pointers.delete(e.pointerId))return;
 if(moving)blockClick=performance.now()+260;
 if(!pointers.size){moving=false;scene.classList.remove('drag');sceneDirty=true;requestDraw()}
}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
scene.addEventListener('wheel',e=>{e.preventDefault();let rect=scene.getBoundingClientRect();scaleAt(Math.exp(-clamp(e.deltaY,-160,160)*.00185),e.clientX-rect.left,e.clientY-rect.top)},{passive:false});
function dimension(isFlat){if(!loaded)return;flat=isFlat;$('#d2').ariaPressed=String(flat);$('#d3').ariaPressed=String(!flat);resetCam();render()}
$('#d3').onclick=()=>dimension(false);$('#d2').onclick=()=>dimension(true);
$('#plus').onclick=()=>scaleAt(1.25);$('#minus').onclick=()=>scaleAt(.8);$('#fit').onclick=resetCam;
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('このブラウザでは全画面を利用できません。')}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#back').onclick=back;$('#explore').onclick=()=>toggleWorld(false);$('#universe').onclick=()=>toggleWorld(true);
function goHome(){remember();state=initial(by.has('NVDA')?'NVDA':graph.nodes[0].id);hidePanel();resetCam();render()}
function external(url,label,cls='entry'){return validurl(url)?'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+icon('link',17)+'</a>':''}
function infoLinks(n){
 const tag=Object.hasOwn(tags,n.id)&&validurl(tags[n.id],true)?tags[n.id]:'';
 const query='https://sectoron.net/?s='+encodeURIComponent(name(n.id));
 return '<section id="coverage" aria-label="関連記事と動画"></section>'+
  (n.articleUrl?external(n.articleUrl,'保存したリンクを開く','entry'):'')+
  external(tag||query,tag?'この銘柄の記事一覧':'SECTORONで検索','entry cov-search')
}
// Later a licensed market data provider can implement this interface server-side.
let marketProvider=null;
async function quotes(n){
 if(!marketProvider||n.kind!=='company')return;
 const target=$('#quote'),row=await marketProvider.getQuote(n.id).catch(()=>null);
 if(row&&target?.isConnected)target.textContent=[row.price,row.currency,row.asOf,row.delayLabel].join(' ')
}
function showPanel(id){
 const n=by.get(id),before=state.path.at(-2),rel=adj.get(id).get(before),company=n.kind==='company';
 active=id;panel.hidden=false;panel.classList.remove('big');reflectPanel();
 panel.innerHTML='<div class="panelhead"><span>'+esc(kinds[n.kind])+(company?'　'+esc(id):'')+'</span><div class="line"><button class="ic" id="grow" aria-label="詳細の高さを切り替え">'+icon('grow')+'</button><button class="ic" id="close" aria-label="詳細を閉じる">'+icon('close')+'</button></div></div>'+
 '<h2>'+esc(n.name)+'</h2><p>'+esc(n.desc)+'</p><div id="quote"></div>'+
 (company&&!n.listed?'<div class="note"><span class="pill">関連銘柄</span>銘柄リスト外の企業です。</div>':'')+
 (rel?'<div class="rel"><b>'+esc(name(before))+' × '+esc(name(id))+'　'+esc(rel.label)+'</b><p>'+esc(rel.note)+'</p>'+(rel.url?external(rel.url,'出典を確認','line'):'<small>産業上の関連を示します。</small>')+'</div>':'')+
 infoLinks(n)+'<h3>つながり <small>'+adj.get(id).size+'</small></h3><div class="chips">'+[...adj.get(id)].map(([d,e])=>'<button data-jump="'+d+'" title="'+esc(e.label)+'">'+esc(name(d))+'</button>').join('')+'</div>'+
 '<button id="branch" class="wide secondary">'+(state.open.includes(id)?'この枝を閉じる':'この枝を開く')+'</button><button id="addEdge" class="wide secondary">'+icon('plus')+'つながりを追加</button>'+
 '<p class="note">線は技術や事業のつながりを示します。個別の売買契約や株価への影響を示すものではありません。</p>';
 panel.scrollTop=0;$('#close').onclick=hidePanel;$('#grow').onclick=()=>{panel.classList.toggle('big');$('#grow').innerHTML=icon(panel.classList.contains('big')?'shrink':'grow')};
 all('[data-jump]').forEach(b=>b.onclick=()=>visit(b.dataset.jump));
 $('#branch').onclick=()=>{remember();if(state.open.includes(id)){state.open=state.open.filter(k=>k!==id);if(before&&state.open.includes(before)){state.path.pop();hidePanel()}else showPanel(id)}else{state.open.push(id);showPanel(id)}resetCam();render()};
 $('#addEdge').onclick=editor;quotes(n);Coverage.bind(n,before)
}
function dialog(title,html){
 Coverage.hideTip();
 $('#inner').innerHTML='<div class="panelhead"><h2>'+esc(title)+'</h2><button id="dismiss" class="ic" aria-label="閉じる">'+icon('close')+'</button></div>'+html;
 $('#dismiss').onclick=()=>modal.close();if(!modal.open)modal.showModal();modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
function route(start,end,limit=null){
 const q=[[start]],seen=new Set([start]);
 for(let path of q){
 const last=path.at(-1);if(last===end)return path;
 for(const next of adj.get(last).keys()){
 if(seen.has(next)||limit&&!limit.has(next))continue;
 seen.add(next);q.push([...path,next])
 }
 }
 return null
}
function findRoute(){
 const opts=[...by.keys()].sort((a,b)=>name(a).localeCompare(name(b),'ja')).map(id=>'<option value="'+id+'">'+esc(name(id)+(by.get(id).kind==='company'?' · '+by.get(id).name:''))+'</option>').join('');
 dialog('2つの項目をつなぐ','<label>出発点<select id="from">'+opts+'</select></label><label>目的地<select id="to">'+opts+'</select></label><div id="routeResult"></div>');
 $('#from').value=center();$('#to').value=by.has('MU')&&center()!=='MU'?'MU':by.has('BE')&&center()!=='BE'?'BE':graph.nodes.find(n=>n.id!==center())?.id||center();
 function calculate(){
 const path=route($('#from').value,$('#to').value);
 const result=$('#routeResult');
 if(!path||path.length===1){result.textContent=path?'異なる項目を選んでください。':'現在のデータに接続経路がありません。';return}
 result.innerHTML='<p class="note">接続数が最も少ない経路の一例です。取引の有無や関連の強さを示すものではありません。</p>'+path.slice(1).map((to,i)=>{
 const from=path[i],r=adj.get(from).get(to);
 return '<div class="rel"><b>'+esc(name(from))+' × '+esc(name(to))+'　'+esc(r.label)+'</b><p>'+esc(r.note)+'</p>'+(r.url?external(r.url,'出典を確認','line'):'')+'</div>'}).join('')+'<button class="primary wide" id="trace">マップでたどる</button>';
 $('#trace').onclick=()=>{modal.close();remember();state=initial(path[0]);state.path=path;state.open=[...path];showPanel(center());resetCam();render()}
 }
 $('#from').onchange=$('#to').onchange=calculate;calculate()
}
function search(){
 dialog('マップを検索','<input id="q" type="search" autocomplete="off" placeholder="ティッカー、企業名、技術名" aria-label="検索語"><div class="chips" id="filters"></div><div id="results"></div><button id="find" class="wide secondary">'+icon('route')+'2つの項目をつなぐ</button>');
 $('#find').onclick=findRoute;
 let filter='',options={'':'すべて',...kinds};
 function update(){
 let q=$('#q').value.trim().normalize('NFKC').toLowerCase();
 $('#filters').innerHTML=Object.entries(options).map(([key,v])=>'<button data-k="'+key+'" class="'+(filter===key?'on':'')+'">'+v+'</button>').join('');
 all('[data-k]').forEach(b=>b.onclick=()=>{filter=b.dataset.k;update()});
 const matches=graph.nodes.filter(n=>(!filter||n.kind===filter)&&[n.id,n.name,n.desc].join(' ').normalize('NFKC').toLowerCase().includes(q)).sort((a,b)=>rank(a)-rank(b));
 function rank(n){return q&&n.id.toLowerCase()===q?-999:q&&n.name.toLowerCase().startsWith(q)?-500:n.id==='NVDA'?-100:-adj.get(n.id).size}
 $('#results').innerHTML=matches.map(n=>'<button class="row" data-hit="'+n.id+'"><i style="color:rgb('+color(n.id)+')">'+icon(n.kind==='company'?'route':symbol(n.id),20)+'</i><span>'+(n.kind==='company'?'<b>'+esc(n.id)+'</b>　':'')+esc(n.name)+'</span><small>'+esc(kinds[n.kind])+'</small></button>').join('')||'<p class="note">一致する項目がありません。</p>';
 all('[data-hit]').forEach(b=>b.onclick=()=>{modal.close();visit(b.dataset.hit,true)})
 }
 $('#q').oninput=update;$('#q').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('[data-hit]')?.click()};update();$('#q').focus()
}
$('#search').onclick=()=>{if(loaded)search()};
function filters(){
 dialog('全体マップの表示範囲','<p class="note">表示する分野を選択してください。</p><div class="chips">'+Object.entries(groups).map(([g,v])=>'<button data-g="'+g+'" class="'+(state.filters.includes(g)?'on':'')+'">'+v+'</button>').join('')+'</div><button id="apply" class="primary wide">選択した分野を表示</button><button class="secondary wide" id="allGroups">すべて表示</button>');
 all('[data-g]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');$('#apply').disabled=!$('[data-g].on')});
 function apply(values){remember();state.filters=values;modal.close();resetCam();render()}
 $('#allGroups').onclick=()=>apply(Object.keys(groups));$('#apply').onclick=()=>apply(all('[data-g].on').map(b=>b.dataset.g))
}
function saveLocal(g){
 check(g);try{localStorage.setItem(storageKey,JSON.stringify(g))}catch{throw Error('ブラウザに保存できません。ストレージ設定をご確認ください。')}
 index(g)
}
function editor(){
 const cur=center(),options=graph.nodes.filter(n=>n.id!==cur&&!adj.get(cur).has(n.id)).sort((a,b)=>name(a.id).localeCompare(name(b.id),'ja'));
 dialog('つながりを追加','<div class="pill">起点　'+esc(name(cur))+'</div><form id="add"><label>接続先<select id="target"><option value="">新しい項目を作成</option>'+options.map(n=>'<option value="'+esc(n.id)+'">'+esc(name(n.id))+'</option>').join('')+'</select></label><div id="newNode"><div class="line"><label>種類<select id="kind">'+Object.entries(kinds).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label><label>分野<select id="group">'+Object.entries(groups).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label></div><label>ティッカーまたはID<input required id="newId" maxlength="24" pattern="[a-zA-Z0-9][a-zA-Z0-9._\\-]*" placeholder="例　XYZ"></label><label>表示名<input required maxlength="48" id="newName"></label><label>概要<input required maxlength="180" id="newDesc"></label></div><label>関係の種類<input required id="newLabel" maxlength="40" placeholder="例　技術協力"></label><label>つながりの説明<input required id="newNote" maxlength="240"></label><label>出典URL（任意）<input type="url" id="newUrl" placeholder="https://"></label><p class="note">この端末のブラウザだけに保存します。公開サイトやNotionには反映されません。</p><p id="msg"></p><button class="primary wide">追加して表示</button></form>');
 $('#target').onchange=()=>{$('#newNode').hidden=!!$('#target').value;all('#newNode input').forEach(i=>i.required=!$('#target').value)};
 $('#add').onsubmit=e=>{e.preventDefault();try{
 const val=k=>$('#'+k).value.trim(),g=structuredClone(graph);
 let id=val('target');
 if(!id){
 id=val('kind')==='company'?val('newId').toUpperCase():val('newId').toLowerCase();
 if(by.has(id))throw Error('このIDは登録済みです。接続先のリストをご確認ください。');
 g.nodes.push({id,kind:val('kind'),group:val('group'),name:val('newName'),desc:val('newDesc'),listed:false})
 }
 let edge={from:cur,to:id,label:val('newLabel'),note:val('newNote')};if(val('newUrl'))edge.url=val('newUrl');
 g.edges.push(edge);saveLocal(g);modal.close();visit(id);toast('このブラウザに保存しました')
 }catch(e){$('#msg').textContent=e.message}}
}
function download(){
 const href=URL.createObjectURL(new Blob([JSON.stringify(graph,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=href;a.download='atlas-data.json';a.click();setTimeout(()=>URL.revokeObjectURL(href),2000)
}
function menu(){
 const row=(id,i,t)=>'<button id="'+id+'" class="row">'+icon(i)+'<span>'+t+'</span></button>';
 dialog('SECTORON ATLAS','<div class="note">'+graph.nodes.filter(n=>n.kind==='company').length+' 企業　'+graph.nodes.filter(n=>n.kind==='sector').length+' セクター　'+graph.nodes.filter(n=>n.kind==='tech').length+' 技術　'+graph.edges.length+' 接続</div>'+row('home','home','最初のマップに戻る')+row('route','route','2つの項目をつなぐ')+row('share','copy','現在の項目のリンクをコピー')+row('custom','plus',name(center()).slice(0,24).replace(/[&<>]/g,esc)+' に接続を追加')+row('download','download','マップデータを保存')+row('upload','upload','マップデータを読み込む')+'<input type="file" hidden id="file" accept=".json,application/json">'+row('restore','fit','標準データに戻す')+'<p class="note">編集内容はこのブラウザだけに保存されます。端末を移すときはJSONファイルを保存してください。</p>'+external('https://sectoron.net/ai-infrastructure-stocks-2/','AIインフラ関連銘柄')+external('https://universe.sectoron.net/','SECTORON UNIVERSE')+external('https://pocket.sectoron.net/',params.get('from')==='pocket'?'Pocketに戻る':'SECTORON Pocket')+external('https://sectoron.net/','SECTORON'));
 $('#route').onclick=findRoute;$('#home').onclick=()=>{modal.close();goHome()};
 $('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);modal.close();toast('リンクをコピーしました。端末内の変更は含みません。')}catch{dialog('現在の項目のリンク','<input readonly value="'+esc(location.href)+'"><p class="note">端末内の変更は含みません。</p>');$('#inner input').select()}};
 $('#custom').onclick=editor;$('#download').onclick=download;$('#upload').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;
 try{if(f.size>2500000)throw Error('ファイルは2.5 MB以内にしてください。');let g=check(JSON.parse(await f.text()));replaceData(g,false)}
 catch(err){dialog('読み込みエラー','<p>'+esc(err instanceof SyntaxError?'JSONの形式を確認してください。':err.message)+'</p>')}
 };
 $('#restore').onclick=()=>replaceData(base,true)
}
function replaceData(g,restore){
 dialog(restore?'標準データに戻しますか？':'データを置き換えますか？','<p>'+g.nodes.length+' 項目と '+g.edges.length+' 件の接続に切り替わります。現在の編集内容は失われます。</p><button class="wide secondary" id="backup">現在のデータを保存</button><button class="wide primary" id="yes">置き換える</button><p id="msg"></p>');
 $('#backup').onclick=download;$('#yes').onclick=()=>{try{if(restore){localStorage.removeItem(storageKey);index(base)}else saveLocal(g);modal.close();goHome();stack=[];$('#back').disabled=true;toast('データを更新しました')}catch(e){$('#msg').textContent=e.message}}
}
$('#more').onclick=()=>{if(loaded)menu()};
$('#help').onclick=()=>dialog('マップの歩き方','<h3>気になる企業から、次の接点へ</h3><p>「AIデータセンター」を選び、ALAB、CXL、MUとたどってみましょう。選んだ項目が中央に移り、周囲に次の候補が広がります。</p><h3>記事と動画</h3><p>項目を選ぶと、銘柄タグやテーマに合う記事が表示されます。タイトルにカーソルを合わせると要約を確認できます。クリックまたはタップで記事を開くか、UNIVERSEで続きを楽しめます。「関連テーマ」は業界の背景を知るための資料です。動画があるときは「動画」も選べます。</p><h3>移動と表示</h3><p>3Dではドラッグで回転、2Dでは移動。ピンチかホイールで拡大縮小します。左上の履歴で前の分岐に戻れます。</p><h3>線の意味を確かめる</h3><p>線を直接選ぶか、続けて選んだ2項目の関係を詳細欄で確認できます。点線の企業は銘柄リスト外です。同じ産業への参加だけで取引や投資効果は判断できません。</p><h3>全体マップ</h3><p>左上の「表示範囲」で分野を絞れます。小さな点も選択でき、拡大すると名前が見えます。</p><div class="note">初期データは2026年12月21日時点の抜粋です。記事と企業の公開資料へのリンクを収録しています。</div>'+external('https://sectoron.net/ai-infrastructure-stocks-2/','SECTORON 銘柄リスト'));
window.onkeydown=e=>{
 if(modal.open||!loaded||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'){e.preventDefault();search()}
 if(e.key==='Escape')hidePanel();
 if(e.key==='Backspace'){e.preventDefault();back()}
 if(e.key==='+'||e.key==='=')scaleAt(1.25);if(e.key==='-')scaleAt(.8)
};
async function init(){
 const get=async url=>{let r=await fetch(url);if(!r.ok)throw Error(url);return r.json()};
 [base,tags]=await Promise.all(['atlas-data.json','atlas-tags.json'].map(get));
 index(base);try{let txt=localStorage.getItem(storageKey);if(txt)index(JSON.parse(txt))}catch{toast('標準データで開きました')}
 const start=params.get('ticker')?.toUpperCase()||params.get('theme');
 state=initial(by.has(start)?start:by.has('NVDA')?'NVDA':graph.nodes[0].id);
 state.world=params.get('view')==='universe';
 loaded=true;
 if(!state.world&&by.has(start)&&params.get('detail')==='1')showPanel(start);
 render();new ResizeObserver(()=>resize()).observe(scene);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestDraw()})
}
init().catch(e=>{console.error(e);$('#error').hidden=false});
