/* A projected ring of satellites. Nodes remain HTML controls for keyboard and touch. */
window.KGraph=(()=>{
 const modes={all:'すべて',article:'記事',lesson:'学び',video:'動画',audio:'音声'};
 const colors={article:'#7fc8ff',lesson:'#85eed2',video:'#c0a2ff',audio:'#ffc48b'};
 const icons={article:'article',lesson:'academy',video:'play',audio:'podcast'};
 const X=KExtract;
 const short=(s,n)=>{s=s.replace(/^(?:【[^】]{1,12}】|3Dで見る技術の進化\s*[#0-9]+|\d{4}年\d+月\d+日)\s*/,'').split('｜3Dで見る')[0];return s.length>n?s.slice(0,n-1)+'…':s};
 const iconbutton=(name,title,act)=>'<button type="button" class="km-ico" aria-label="'+title+'" title="'+title+'" data-cam="'+act+'">'+svg(name,17)+'</button>';
 function html(){
  return '<section id="km-map" aria-label="関連マップ"><div class="km-filters"></div><div id="km-signal" role="status" hidden></div>'+
   '<div id="km-field"><div class="km-orbits"></div><svg id="km-lines" width="100%" height="100%" aria-hidden="true"></svg><div id="km-orbs"></div></div>'+
   '<div id="km-pop" hidden></div><div class="km-foot"><div class="km-camera"><button aria-pressed="true" data-cam="flat" title="立体と平面の切り替え">3D</button>'+iconbutton('minus','マップを縮小','minus')+iconbutton('plus','マップを拡大','plus')+iconbutton('target','視点をリセット','reset')+'</div><span class="km-tip">ポイントに重ねてプレビュー</span><div class="km-pages"></div></div></section>'
 }
 function attach(v,open){
   const pane=$('#km-map'),field=$('#km-field'),orbs=$('#km-orbs'),lines=$('#km-lines'),pop=$('#km-pop'),filters=$('.km-filters'),pages=$('.km-pages');
   let page=0,filter='all',all=[],display=[],hover=null,sticky=false,offTimer,onTimer,rot=0,tilt=.13,zoom=1,flat=false,panX=0,panY=0,drag=null,until=0,limit=0,last='',queue=false;
   const color=d=>colors[d.kind],mobile=()=>innerWidth<=800;
   function dismiss(){
     clearTimeout(onTimer);clearTimeout(offTimer);
     const old=hover;hover=null;sticky=false;
     pop.hidden=true;pop.replaceChildren();
     if(old!==null)orbs.querySelector('[data-idx="'+old+'"]')?.classList.remove('picked');
     if(queue){queue=false;paint(true)}
   }
   function closeSoon(){clearTimeout(onTimer);if(!sticky)offTimer=setTimeout(dismiss,230)}
   function place(i){
     const c=pane.getBoundingClientRect(),n=orbs.querySelector('[data-idx="'+i+'"]')?.getBoundingClientRect();if(!n)return;
     const left=n.left+n.width/2-c.left,top=n.top+n.height/2-c.top;
     pop.style.left=clamp(left<c.width/2?left+30:left-pop.offsetWidth-30,10,Math.max(10,c.width-10-pop.offsetWidth))+'px';
     pop.style.top=clamp(top-pop.offsetHeight/2,9,Math.max(9,c.height-pop.offsetHeight-9))+'px'
   }
   function preview(i,hold=false,focus=false){
     if(!display[i])return;
     clearTimeout(offTimer);clearTimeout(onTimer);
     if(hover===i&&!pop.hidden){sticky=hold||sticky;return}
     if(hover!==null)orbs.querySelector('[data-idx="'+hover+'"]')?.classList.remove('picked');
     hover=i;sticky=hold;const d=display[i],x=d.v,u=x.url;
     orbs.querySelector('[data-idx="'+i+'"]')?.classList.add('picked');
     const youtube=X.yt(u),movie=X.video(u),thumb=youtube||(x.links||[]).map(a=>X.yt(a.url)).find(Boolean);
     const img=X.picture(d.image)||(thumb?'https://i.ytimg.com/vi/'+thumb+'/hqdefault.jpg':'');
     const summary=d.verified?x.desc:KLinks.info(x).lead||x.desc||'';
     const core=x.external?'元の記事へ':d.kind==='video'?'動画を開く':d.kind==='audio'?'音声を開く':'記事を開く';
     pop.style.setProperty('--c',color(d));
     pop.innerHTML='<div class="km-meta">'+svg(icons[d.kind],16)+types[x.type]+(x.date?'　'+displayDate(x.date):'')+(x.duration?' ・ '+safe(x.duration):'')+'<button aria-label="プレビューを閉じる" data-kp="close">'+svg('close',18)+'</button></div>'+
       (movie&&!youtube?'<video muted playsinline preload="none" controls aria-label="動画プレビュー" src="'+safe(movie)+'" '+(img?'poster="'+safe(img)+'"':'')+'></video>':img?'<img alt="" src="'+safe(img)+'">':'')+
       '<h3>'+safe(x.title)+'</h3>'+(summary?'<p>'+safe(short(summary,135))+'</p>':'')+
       '<div class="km-why"><b>この記事とのつながり</b>'+d.reasons.slice(0,3).map(t=>'<span>'+safe(t)+'</span>').join('')+'</div>'+
       '<div class="km-go">'+(x.external?ext(x.url,core,'primary'):'<button class="primary" data-kp="open">'+core+svg('next',16)+'</button>')+(Studio.enabled&&(d.verified||ids[x.id])&&x.id.startsWith('wp-')?'<button class="icon" data-kp="listen" aria-label="Leenieの音声解説を開く" title="Leenieの音声解説を開く">'+svg('signal')+'</button>':'')+(d.verified||ids[x.id]?saveBtn(x):'')+'</div>';
     const im=pop.querySelector('img');if(im){im.onerror=()=>im.remove();im.onload=()=>{if(i===hover)place(i)}}
     const player=pop.querySelector('video');if(player){player.muted=true;player.onplay=()=>{sticky=true;Studio.pauseMedia();music.pause();reflectAudio()}}
     pop.hidden=false;pop.scrollTop=0;place(i);if(focus)pop.querySelector('button').focus({preventScroll:true});
   }
   pop.onpointerenter=()=>{clearTimeout(onTimer);clearTimeout(offTimer)};pop.onpointerleave=closeSoon;
   pop.onfocusin=()=>{sticky=true;clearTimeout(offTimer)};
   pop.onclick=e=>{
     let k=e.target.closest('[data-kp]')?.dataset.kp;
     if(k==='open'||k==='listen'){const dest=display[hover]?.v;dismiss();if(k==='listen')KReader.live();if(dest)open(dest)}
     if(k==='close'){const b=orbs.querySelector('[data-idx="'+hover+'"]');b?.focus({preventScroll:true});dismiss()}
   };
   function previewLater(i){clearTimeout(offTimer);clearTimeout(onTimer);onTimer=setTimeout(()=>preview(i),145)}
   function project(){
     const w=field.clientWidth,h=field.clientHeight;if(w<5||h<5)return;
     const n=display.length;
     const radius=Math.min(w,h),r=clamp(radius*.082,31,58),size=clamp(radius*.171,54,115);
     const cx=w/2+panX,cy=h/2-21+panY;
     const place=(el,x,y,scale,sz,mx)=>{
       el.style.setProperty('--sz',sz+'px');el.style.setProperty('--label',mx+'px');
       el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+scale+')';el.style.zIndex=Math.round(100*scale)
     };
     if(!orbs.children.length)return;
     place(orbs.firstElementChild,cx,cy,Math.pow(zoom,.62),size,clamp(w*.295,98,197));
     // Reserve space for both lines of the lowermost label above the control bar.
     const inset=innerHeight<=620?52:66+r*.35;
     const rx=Math.min(w*.371,h*.83),ry=Math.min(Math.max(44,(h*.5-inset)/(n%4===0?.986:1.06)),w*.79),angle=n%4===0?Math.PI/n:0;
     for(let i=0;i<n;i++){
       const theta=rot+angle+TAU*i/n-Math.PI/2;
       const depth=flat?0:Math.sin(theta)*Math.sin(tilt)+.12*Math.cos(theta*3);
       const k=1/(1-.24*depth),x=cx+Math.cos(theta)*rx*k*zoom,y=cy+Math.sin(theta)*ry*(flat?1:Math.cos(tilt))*k*zoom;
       const scale=k*Math.pow(zoom,.56);
       const target=orbs.children[i+1];
       place(target,x,y,scale,r,Math.min(180,Math.max(72,w*(n>6?.248:.275)),Math.max(72,2*(Math.min(x,w-x)-6)/scale)));
       let dx=x-cx,dy=y-cy,bend=(i%2?1:-1)*.13;
       const path='M'+cx+','+cy+' Q'+(cx+.56*dx+dy*bend)+','+(cy+.56*dy-dx*bend)+' '+x+','+y;
       const g=lines.children[i];g.firstElementChild.setAttribute('d',path);g.lastElementChild.setAttribute('d',path);
     }
     if(hover!==null)placePreview();
   }
   function placePreview(){place(hover)}
   function paint(force=false){
     if(!pane.isConnected||!field.clientWidth)return;
     if(hover!==null){queue=true;project();return}
     const w=field.clientWidth,h=field.clientHeight;
     const max=h<365?4:w<500||h<490?6:8;
     limit=max;const rows=all.filter(a=>filter==='all'||a.kind===filter);
     page=Math.min(Math.max(page,0),Math.max(0,Math.ceil(rows.length/limit)-1));
     display=rows.slice(page*limit,(page+1)*limit);
     const key=JSON.stringify([page,filter,all.length,display.map(o=>[o.v.id,o.v.title,o.reasons])]);
     if(!force&&key===last){project();return}clearTimeout(onTimer);
     last=key;
     filters.innerHTML=Object.entries(modes).map(([k,label])=>{
       const n=k==='all'?all.length:all.filter(r=>r.kind===k).length;
       return !n&&k!=='all'?'':'<button data-group="'+k+'" style="--c:'+(colors[k]||'#e1e5ff')+'" aria-pressed="'+(k===filter)+'">'+(icons[k]?svg(icons[k],14):'')+label+' <small>'+n+'</small></button>'
     }).join('');
     const main=sectorFor(v.topics[0]);
     orbs.innerHTML='<button class="km-star" title="本文を表示" aria-label="本文を表示"><span class="km-globe" style="--c:'+main.color+'"><img alt="" src="img/'+main.image+'.webp"></span><span class="km-label"><small>選択中</small><b>'+safe(short(v.title,w<500?14:23))+'</b></span></button>'+
     display.map((d,i)=>{
       const label=short(d.v.title,w<460?17:w<610?20:25);
       return '<button class="km-point" data-idx="'+i+'" style="--c:'+color(d)+'" aria-label="'+safe(types[d.v.type]+'　'+d.v.title)+'" aria-haspopup="true"><span class="km-gem">'+svg(icons[d.kind],20)+'</span><span class="km-label"><small>'+safe(d.flag==='reverse'?'引用した記事':d.flag==='direct'&&d.kind!=='video'?'記事内リンク':d.flag==='tag'?'共通タグ':d.verified&&d.flag==='cat'?'同じ分野':types[d.v.type])+(d.v.duration?' · '+safe(d.v.duration):'')+'</small><b>'+safe(label)+'</b></span></button>'
     }).join('');
     lines.innerHTML=display.map(d=>'<g stroke="'+color(d)+'" fill="none"><path/><path/></g>').join('');
     const total=Math.ceil(rows.length/limit);
     pages.innerHTML=total>1?iconbutton('prev','前の関連コンテンツ','prev')+'<span>'+(page+1)+' / '+total+'</span>'+iconbutton('next','次の関連コンテンツ','next'):rows.length?'':'関連情報なし';
     for(const b of orbs.querySelectorAll('[data-idx]')){
       let i=+b.dataset.idx;
       b.onpointerenter=e=>{if(!drag&&e.pointerType==='mouse'&&!sticky)previewLater(i)};
       b.onpointerleave=closeSoon;
       b.onclick=e=>{
         if(performance.now()<until)return;
         if(hover===i&&!mobile()&&e.detail>0&&!display[i].v.external){const dest=display[i].v;dismiss();open(dest);return}
         preview(i,true,e.detail===0)
       };
       b.onfocus=()=>{if(b.matches(':focus-visible')&&!drag)preview(i)};
       b.onblur=e=>{if(!pop.contains(e.relatedTarget)&&!sticky)closeSoon()};
     }
     orbs.firstElementChild.onclick=()=>{if(performance.now()>until)open(v)};
     project()
   }
   function reset(){rot=0;tilt=.13;zoom=1;panX=panY=0;project()}
   filters.onclick=e=>{const k=e.target.closest('[data-group]')?.dataset.group;if(!k)return;dismiss();filter=k;page=0;reset();paint()};
   function changeZoom(amount){zoom=clamp(zoom*amount,.72,2.45);project()}
   pane.onclick=e=>{
     const b=e.target.closest('[data-cam]');if(!b)return;const act=b.dataset.cam;dismiss();
     if(act==='flat'){flat=!flat;b.textContent=flat?'2D':'3D';b.ariaPressed=String(!flat);reset()}
     if(act==='reset')reset();
     if(act==='plus'||act==='minus')changeZoom(act==='plus'?1.16:1/1.16);
     if(act==='prev'||act==='next'){page=(page+(act==='prev'?-1:1)+Math.ceil(all.filter(d=>filter==='all'||d.kind===filter).length/limit))%Math.ceil(all.filter(d=>filter==='all'||d.kind===filter).length/limit);reset();paint()}
   };
   field.onpointerdown=e=>{
     if(e.button>1)return;
     if(!e.target.closest('button'))dismiss();
     drag={x:e.clientX,y:e.clientY,r:rot,t:tilt,px:panX,py:panY,id:e.pointerId,pan:flat||e.shiftKey||e.button===1||zoom>1.15}
   };
   field.onpointermove=e=>{
     if(!drag||drag.id!==e.pointerId)return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!drag.moving&&Math.hypot(dx,dy)<6)return;
     if(!drag.moving){field.setPointerCapture(e.pointerId);drag.moving=true;dismiss()}
     if(drag.pan){panX=clamp(drag.px+dx,-field.clientWidth,field.clientWidth);panY=clamp(drag.py+dy,-field.clientHeight,field.clientHeight)}
     else{rot=drag.r+dx*.006;tilt=clamp(drag.t+dy*.004,-.62,.62)}
     project()
   };
   field.onpointerup=field.onpointercancel=()=>{if(drag?.moving)until=performance.now()+240;drag=null};
   field.onwheel=e=>{e.preventDefault();dismiss();changeZoom(Math.exp(-clamp(e.deltaY,-120,120)*.0015))};
   const observer=new ResizeObserver(()=>paint());observer.observe(field);
   const signal=$('#km-signal');
   signal.onclick=e=>{if(e.target.closest('[data-recheck]'))KCore.retry()};
   function refresh(hard=false){
     const state=KCore.status(v);
     if(signal.dataset.state!==state){
       signal.dataset.state=state;
       const text=state==='loading'?'関連記事を確認中…':state==='paused'?'関連記事を一時停止中':state==='waiting'?'記事の更新を確認中':'';
       signal.hidden=!text;
       signal.innerHTML=text+(text&&state!=='loading'?'<button data-recheck>再確認</button>':'')
     }
     const rows=KLinks.rank(v);
     const picked=display[hover];
     const invalidated=all.some(r=>r.verified&&!rows.some(t=>t.verified&&t.v.id===r.v.id&&t.v.modified===r.v.modified));
     let pin=null;
     if(hover!==null&&(hard||invalidated)){
       // A playing video preview must not hold withdrawn article labels on the map.
       if(picked&&!picked.verified&&field.clientWidth&&rows.some(r=>r.v.id===picked.v.id)){
         pin=picked.v.id;
         hover=null;queue=false;
         const filtered=rows.filter(t=>filter==='all'||t.kind===filter);
         const index=filtered.findIndex(t=>t.v.id===pin);
         if(index>=0)page=Math.floor(index/Math.max(1,limit));
       }else dismiss()
     }
     if(hard||invalidated){
       clearTimeout(onTimer);
       if(!field.clientWidth){orbs.replaceChildren();lines.replaceChildren();filters.replaceChildren();pages.replaceChildren();last='';display=[]}
     }
     all=rows;if(!all.some(r=>r.kind===filter))filter='all';paint(hard||invalidated);
     if(pin){
       const index=display.findIndex(r=>r.v.id===pin);
       if(index<0)dismiss();
       else{hover=index;orbs.querySelector('[data-idx="'+index+'"]')?.classList.add('picked');placePreview()}
     }
     return all
   }
   refresh();
   return {refresh,dispose(){observer.disconnect();clearTimeout(onTimer);clearTimeout(offTimer);pop.replaceChildren()},escape(){if(hover===null)return false;dismiss();return true},dismiss}
 }
 return {attach,html}
})();
