window.KReader=(()=>{
 const X=KExtract;
 const small=()=>matchMedia('(max-width:800px)').matches;
 let graph,current,saveScroll=new Map(),rev=0,layout='split',focusLive=false,override=null;
 function sizing(el,parent,key,reading){
   const width=()=>parent.clientWidth;
   function limits(){
     const w=width();return reading?[Math.min(365,w*.46),w-Math.min(380,w*.46)]:[322,Math.min(w*.62,w-345)]
   }
   function apply(size,remember=false){
     let [lo,hi]=limits();const w=width();
     if(!w||small()){parent.style.removeProperty('--panel-width');return}
     const px=clamp(Math.round(size??(Number(user[key])|| (reading ? .51 : clamp(408/w,.31,.42)))*w),lo,hi);
     parent.style.setProperty('--panel-width',px+'px');
     el.setAttribute('aria-valuemin',Math.round(lo));el.setAttribute('aria-valuemax',Math.round(hi));el.setAttribute('aria-valuenow',Math.round(px));
     if(remember)user[key]=px/w
   }
   el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);parent.classList.add('adjusting')};
   el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))apply(parent.getBoundingClientRect().right-e.clientX,true)};
   el.onlostpointercapture=()=>{parent.classList.remove('adjusting');save()};
   el.ondblclick=()=>{delete user[key];apply();save()};
   el.onkeydown=e=>{
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();apply(e.key==='Home'?0:e.key==='End'?width():+el.getAttribute('aria-valuenow')+(e.key==='ArrowLeft'?20:-20),true);save()
   };
   const observer=new ResizeObserver(()=>apply());observer.observe(parent);apply();return ()=>observer.disconnect()
 }
 const sep=label=>'<div class="km-rail" tabindex="0" role="separator" aria-orientation="vertical" aria-label="'+label+'" title="ドラッグで幅を変更・ダブルクリックでリセット"></div>';
 function init(){
   const d=$('#drawer');d.insertAdjacentHTML('afterend',sep('一覧の幅'));
   sizing(d.nextElementSibling,$('#universe'),'indexWidth',false)
 }
 const mode=(name,label,ic)=>'<button data-layout="'+name+'">'+svg(ic,17)+label+'</button>';
 function wrap(v,studio,foot){
   const m=KLinks.info(v);
   const trail=modalStack.slice(-3).map((key,i,a)=>ids[key]?'<button data-trail="'+(modalStack.length-a.length+i)+'" title="'+safe(ids[key].title)+'">'+safe(ids[key].title)+'</button>'+svg('next',13):'').join('');
   const image=X.picture(m.image);
   const live=focusLive||!!$('#km-live[open]');focusLive=false;
   return '<div class="km-top"><div class="km-left">'+(modalStack.length?btn('prev','previous','ひとつ前のコンテンツ'):'')+
    '<button class="km-logo" data-action="dismiss" title="探索に戻る"><img src="star.svg" alt=""><span>SECTORON<small>UNIVERSE</small></span></button>'+
    '<div class="km-trail">'+trail+'<span>'+safe(v.title)+'</span></div></div>'+
    '<div class="km-views">'+mode('map','関連マップ','nodes')+mode('split','分割','split')+mode('read','本文','article')+'</div>'+
    '<div class="km-actions">'+saveBtn(v)+btn('copy','share','リンクをコピー')+btn('close','dismiss','閉じる')+'</div></div>'+
    '<div id="km-stage">'+KGraph.html()+sep('本文の幅')+
    '<section id="km-reader" aria-label="コンテンツ本文" tabindex="0"><div class="km-inner">'+
    atlasOrigin+'<div id="saveText" role="status"></div><div class="km-byline">'+badge(v)+'<time>'+displayDate(v.date)+'</time><span id="km-min"></span></div>'+
    '<h2 class="km-title">'+safe(v.title)+'</h2><div id="km-tags">'+tags(m)+'</div>'+
    (studio?'<details id="km-live" '+(live?'open':'')+'><summary><span class="km-avatar"><img alt="" src="live/rini-anchor.webp"></span><b>Leenieの音声解説</b><span class="km-mini">'+svg('signal',18)+'<span>要約・全文</span></span>'+svg('down',18)+'</summary>'+studio+'</details>':'')+
    (Studio.isPost(v)?'<div class="km-feature" '+(!image?'hidden':'')+'><img alt="" '+(image?'src="'+safe(image)+'"':'')+'></div><div id="km-prose"><p>'+safe(v.desc)+'</p><small>本文を確認しています…</small></div>':'')+
    foot+'</div></section></div>'
 }
 function tags(m){
   return m.tags.slice(0,6).map(s=>'<span>#'+safe(s.toUpperCase())+'</span>').join('')
 }
 function player(src,title,poster){
   const key=X.yt(src);
   if(!key&&!X.video(src))return '';
   const thumb=key||items.find(x=>x.type==='video'&&x.url===src)?.links?.map(l=>X.yt(l.url)).find(Boolean);
   const pic=X.picture(poster)||(thumb?'https://i.ytimg.com/vi/'+thumb+'/hqdefault.jpg':'');
   return '<div class="km-movie" data-src="'+safe(src)+'">'+
   (key?'<button class="km-watch" aria-label="YouTube を再生"><img loading="lazy" alt="" src="'+pic+'"><span>'+svg('play',22)+' YouTube</span></button>':
   '<video controls playsinline preload="none" aria-label="'+safe(title||'記事内の動画')+'" '+(pic?'poster="'+safe(pic)+'"':'')+' src="'+safe(src)+'"></video>')+
   ext(src,key?'YouTube で開く':'動画を直接開く','km-original')+'</div>'
 }
 function block(b,m){
   if(b.k==='clip')return player(b.src,m.names?.[b.src],m.pics?.[b.src]);
   if(b.k==='image'){const src=X.picture(b.src);return src?'<a class="km-img" target="_blank" rel="noopener noreferrer" href="'+safe(src)+'"><img loading="lazy" src="'+safe(src)+'" alt="'+safe(b.alt)+'"></a>':''}
   if(b.k==='table')return '<div class="km-table" tabindex="0"><table>'+(b.title?'<caption>'+safe(b.title)+'</caption>':'')+b.rows.map(row=>'<tr>'+row.map(c=>{
     const t=c.head?'th':'td';return '<'+t+' colspan="'+Number(c.w)+'" rowspan="'+Number(c.h)+'">'+safe(c.s)+'</'+t+'>'
   }).join('')+'</tr>').join('')+'</table></div>';
   const t=b.k==='heading'?'h3':'p';
   const value=b.nodes?b.nodes.map(n=>{
     const link=X.url(n.href),label=n.bold?'<strong>'+safe(n.s)+'</strong>':safe(n.s);
     return link?'<a href="'+safe(link)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>':label
   }).join(''):safe(b.s);
   return '<'+t+' class="km-'+b.k+'">'+value+'</'+t+'>'
 }
 function showBody(v,m,offline,alternate,anchor){
   const prose=$('#km-prose');if(!prose)return;
   if(m){
     $('#km-tags').innerHTML=tags(KLinks.info(v));
     const hero=$('.km-feature'),src=X.picture(KLinks.info(v).image);
     if(src&&!m.blocks.some(b=>b.src===src)){if(hero.firstElementChild.getAttribute('src')!==src)hero.firstElementChild.src=src;hero.hidden=!hero.firstElementChild.naturalWidth&&hero.firstElementChild.complete}
     else hero.hidden=true;
   }
   const body=m?.blocks?.length?m.blocks.map(b=>block(b,m)).join(''):(alternate||[]).map(s=>'<p>'+safe(s)+'</p>').join('');
   const caption=offline&&(m||alternate?.length)?'保存版を表示中。最新の内容は原文でご確認ください。':'';
   const scroll=$('#km-reader'),top=anchor||scroll.scrollTop;
   prose.innerHTML=(caption?'<small>'+caption+'</small>':'')+(body||'<p>'+safe(v.desc)+'</p><small>本文を取得できませんでした。'+ext(v.url,'原文を開く','inline')+'</small>');
   const min=Math.ceil(prose.textContent.length/520);
   if(min&&body)$('#km-min').textContent='約'+min+'分';
   for(const img of prose.querySelectorAll('img'))img.onerror=()=>{if(img.closest('.km-watch'))img.remove();else img.parentElement.textContent=img.alt||'画像を開く'};
   scroll.scrollTop=top
 }
 function modeSet(k){
   layout=k;
   const eff=small()&&k==='split'?'read':k;
   if(eff==='map'&&$('#km-reader')?.clientWidth)$('#km-reader').dataset.memory=$('#km-reader').scrollTop;
   dialog.dataset.mode=eff;
   for(const b of $$('.km-views button'))b.ariaPressed=String(b.dataset.layout===eff);
   if(eff==='read')graph?.dismiss();
   if(eff==='map')stopMedia();
   if(eff!=='map'&&$('#km-reader')?.dataset.memory) {
     $('#km-reader').scrollTop=+$('#km-reader').dataset.memory;delete $('#km-reader').dataset.memory
   }
 }
 function stopMedia(ignore){
   for(const p of $$('#km-reader video,#km-reader audio,#km-pop video'))if(p!==ignore&&!p.paused)p.pause();
   for(const f of $$('.km-movie iframe'))if(f!==ignore){f.previousElementSibling.hidden=false;f.remove()}
 }
 function open(x){
   if(x.id===current?.id){modeSet('read');return}
   if(x.embedded){
     modeSet(small()?'read':layout==='map'?'split':layout);
     const block=$$('.km-movie').find(b=>X.vkey(b.dataset.src)===X.vkey(x.url));
     if(block){block.scrollIntoView({block:'center'});(block.querySelector('video,button'))?.focus({preventScroll:true})}
     else window.open(x.url,'_blank','noopener,noreferrer');
     return
   }
   if(/^wp-/.test(x.id)&&!KCore.adopt(x.id)){notify("記事の公開状態を確認しています。");KCore.retry();return}
   if(ids[x.id])detail(x.id)
 }
 function leave(clear=false){
   KCore.stop();rev++;
   if(current&&$('#km-reader')){
     stopMedia();
     const pane=$('#km-reader'),body=$('#km-prose');
     if(pane.clientWidth||pane.dataset.memory){
       const top=pane.getBoundingClientRect().top;
       const n=body?[...body.children].find(el=>el.getBoundingClientRect().bottom>top+2):null;
       const offset=n?.getBoundingClientRect().top-top;
       saveScroll.set(current.id,{y:+pane.dataset.memory||pane.scrollTop,index:pane.clientWidth&&n&&offset<=35?[...body.children].indexOf(n):-1,offset});
     }
   }
   graph?.dispose();graph=null;override?.();override=null;
   current=null;dialog.classList.remove('knowledge');delete dialog.dataset.mode;
   if(clear){saveScroll.clear();layout='split'}
 }
 async function mount(v,back){
   const own=++rev;
   current=v;
   const stage=$('#km-stage'),article=$('#km-reader');
   const record=back?saveScroll.get(v.id):null,anchor=record?.y||0;
   function restore(){
     if(!anchor||own!==rev)return;
     const n=$('#km-prose')?.children[record.index];
     article.scrollTop=n?article.scrollTop+n.getBoundingClientRect().top-article.getBoundingClientRect().top-record.offset:anchor;
   }
   const d=$('#km-live');
   if(d)d.ontoggle=()=>{if(own===rev&&!d.open&&Studio.busy)Studio.pauseMedia()};
   const hero=$('.km-feature img');
   if(hero)hero.onerror=e=>{e.target.closest('.km-feature').hidden=true};
   const destroy=sizing($('.knowledge .km-rail'),stage,'readWidth',true);
   function resize(){modeSet(layout)}
   window.addEventListener('resize',resize);
   override=()=>{destroy();window.removeEventListener('resize',resize)};
   modeSet(small()?'read':layout==='map'?'split':layout);
   graph=KGraph.attach(v,open);
   KCore.watch(v,hard=>{if(own===rev)refresh(hard)});
   article.scrollTop=anchor;
   if(!$('#km-prose'))return;
   // Render the first usable copy. A slow snapshot must never block or overwrite a live article.
   const pending=RiniFeed.read(v);
   let before=null,settled=false;
   const saved=KLinks.backup(v).then(data=>{
     if(!data||own!==rev||settled||RiniFeed.isGone(v.id))return;
     before=data;showBody(v,data,false,null,anchor);restore()
   }).catch(()=>{});
   function refresh(hard=false){
     if(own!==rev)return;
     const rows=graph?.refresh(hard)||[];
     recommendations(v,rows);
     Studio.related(v)
   }
   try{
     const value=await pending;
     if(own!==rev)return;
     if(!value.post)await saved;
     if(own!==rev)return;
     settled=true;
     if(RiniFeed.isGone(v.id)){invalidate();return}
     const data=value.post?X.extract(value.post):before;
     if(data&&value.post)KLinks.remember(v.id,data);
     if(!before||data?.modified!==before.modified||value.offline||data?.blocks?.length!==before?.blocks.length)
       {showBody(v,data,value.offline,value.paragraphs,anchor);restore()}
     refresh();
   }catch(err){
     if(own!==rev)return;
     if(err.code==='gone'||RiniFeed.isGone(v.id)){settled=true;invalidate();return}
     await saved;
     if(own!==rev)return;
     if(RiniFeed.isGone(v.id)){invalidate();return}
     showBody(v,before,true,null,anchor);restore()
   }
 }
 function invalidate(){
   if(!current||!$('#km-prose'))return;
   rev++;KCore.stop();stopMedia();graph?.dismiss();
   $('#km-recommendations')?.replaceChildren();
   $('#km-prose').textContent='公開状態または内容が変わりました。一覧から開き直してください。';
   $('.km-feature').hidden=true;$('#km-map').hidden=true;modeSet('read')
 }
 function recommendations(v,rows){
   const box=$('#km-recommendations');if(!box)return;
   const status=KCore.status(v);
   const links=rows.filter(r=>!r.v.external&&!r.v.embedded).slice(0,5);
   const notice=status==='loading'?'関連記事を確認中…':status==='waiting'?'本記事の更新を確認中です。':status==='paused'?'関連記事の表示を一時停止しています。':'';
   const markup=(links.length||notice?'<h3>関連コンテンツ</h3>':'')+
    (notice?'<div class="km-state" role="status">'+notice+(status==='loading'?'':'<button class="tag" data-recheck>再確認</button>')+'</div>':'')+
    links.map(r=>'<button class="km-suggestion" data-suggestion="'+safe(r.v.id)+'"><span>'+svg(ico(r.v),16)+
     safe(r.reasons[0])+'</span><b>'+safe(r.v.title)+'</b></button>').join('');
   if(box._markup===markup)return;
   box._markup=markup;box.innerHTML=markup;
   box.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-recheck')){KCore.retry();return}
    const item=links.find(r=>r.v.id===b.dataset.suggestion);
    if(item)open(item.v)
   }
 }
 function setup(){
   init();
   dialog.addEventListener('cancel',e=>{if(graph?.escape())e.preventDefault()});
   dialog.addEventListener('play',e=>{if(!current)return;stopMedia(e.target);Studio.pauseMedia();music.pause();reflectAudio()},true);
   dialog.addEventListener('click',e=>{
     const b=e.target.closest('button'),a=e.target.closest('#km-prose a:not(.km-img):not(.km-original)');
     if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
       const path=X.path(a.href),to=path&&items.find(x=>X.path(x.url)===path);
       if(to){e.preventDefault();detail(to.id);return}
     }
     if(!b)return;
     if(b.dataset.layout)modeSet(b.dataset.layout);
     if(b.dataset.trail!==undefined){const ix=+b.dataset.trail,dest=modalStack[ix];if(ids[dest]){modalStack.length=ix;detail(dest,true)}}
     if(b.matches('.km-watch')){
       stopMedia();Studio.pauseMedia();music.pause();reflectAudio();
       const id=X.yt(b.parentNode.dataset.src);if(!id)return;
       b.hidden=true;const f=document.createElement('iframe');f.title='YouTube';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
       f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1';b.after(f)
     }
   });
 }
 return {wrap,mount,setup,leave,player,stopMedia,live(){focusLive=true},sync(){if(current){if(!ids[current.id]||current.modified&&ids[current.id].modified&&current.modified!==ids[current.id].modified)invalidate();else {const rows=graph?.refresh()||[];recommendations(current,rows);Studio.related(current)}}}}
})();
