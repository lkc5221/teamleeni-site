// Public, read-only coverage for one ATLAS panel. Local edits never become requests.
'use strict';
const Coverage=(()=>{
 const api='https://sectoron-core-api.onlyjesus5221.workers.dev/v1/';
 const page='https://universe.sectoron.net/';
 const clock=()=>Date.now(),tick=()=>performance.now();
 const label=(v,max=180)=>typeof v==='string'?v.replace(/[\x00-\x1F\u007f]/g,' ').trim().slice(0,max):'';
 const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(s);
 const articleUrl=s=>typeof s==='string'&&/^https:\/\/sectoron\.net\/(?!\/|wp-|xmlrpc)[^?#\\\s]+\/$/i.test(s)&&canonical(s);
 const picture=s=>typeof s==='string'&&/^https:\/\/sectoron\.net\/wp-content\/uploads\/\d{4}\/\d{2}\/[\w.%-]+\.(?:png|jpe?g|webp|avif)$/i.test(s)&&canonical(s)?s:'';
 function canonical(s){try{return new URL(s).href===s}catch{return false}}
 const validItem=v=>!!v&&v.id==='wp-'+v.wp_id&&/^wp-[1-9]\d{0,9}$/.test(v.id)&&v.kind==='post'&&date(v.published)&&date(v.version)&&articleUrl(v.url)&&label(v.title)&&label(v.reason)&&['company','theme','context'].includes(v.relation);
 const shortDate=date=>String(date).slice(0,10).replaceAll('-','.');
 const mediaId=v=>typeof v==='string'&&/^media-[1-9]\d{0,8}$/.test(v);
 const dest=(c,id)=>page+'?id='+id+'&atlas='+encodeURIComponent(c.id);
 let current,tipTimer;
 function parse(c,v){
  if(!v||v.entity?.id!==c.id||v.entity.kind!==c.kind||!Array.isArray(v.items)||!Array.isArray(v.videos)||v.items.length>5||v.videos.length>4)throw Error('response');
  const ids=new Set(),urls=new Set(),articles=[],videos=[];
  for(const r of v.items){
   if(!validItem(r)||ids.has(r.id)||urls.has(r.url))continue;
   ids.add(r.id);urls.add(r.url);
   articles.push({id:r.id,url:r.url,title:label(r.title),summary:label(r.summary,260),image:picture(r.image),
    reason:label(r.reason,80),type:label(r.type,24)||'記事',date:shortDate(r.published),inline:Number.isSafeInteger(r.video_references)&&r.video_references>0,context:r.relation==='context'})
  }
  for(const m of v.videos){
   if(!mediaId(m?.id)||!label(m.title)||!label(m.reason)||ids.has(m.id)||(m.lesson&&!articles.some(a=>a.id===m.lesson)))continue;
   ids.add(m.id);
   videos.push({id:m.id,title:label(m.title),reason:label(m.reason,80),duration:/^\d{1,2}:[0-5]\d$/.test(m.duration)?m.duration:''})
  }
  return {articles,videos,videoOk:v.video_catalogue===true}
 }
 function active(c){return !!c&&current===c&&c.status==='ready'&&c.until>clock()&&c.limit>tick()}
 function hideTip(){
  clearTimeout(tipTimer);
  const t=$('#atlas-tip');
  if(t){t.replaceChildren();t.hidden=true}
 }
 function closeDetail(){
  hideTip();
  if($('#inner [data-editorial]')){
   if(modal.open)modal.close();
   $('#inner').replaceChildren()
  }
 }
 function stop(){
  const c=current;current=null;
  if(!c)return;
  clearTimeout(c.next);clearTimeout(c.end);c.controller?.abort();
  closeDetail();
  panel.removeEventListener('scroll',hideTip)
 }
 function schedule(c,delay=60000){
  clearTimeout(c.next);
  if(current===c&&!document.hidden)c.next=setTimeout(()=>check(c),delay)
 }
 function pause(c,status){
  if(current!==c)return;
  closeDetail();clearTimeout(c.end);c.until=c.limit=0;c.data=null;
  if(c.status!==status){c.status=status;paint(c)}
 }
 function applyTTL(c,policy,start,stamp){
  const {articles,minutes,remaining_ms:remaining,cursor}=policy||{};
  if(articles!==true||!Number.isSafeInteger(minutes)||minutes<1||minutes>60||!Number.isSafeInteger(remaining)||
     remaining<1||remaining>minutes*60000||!Number.isSafeInteger(cursor)||cursor<0)throw Error('policy');
  const until=start+remaining,limit=stamp+remaining;
  if(clock()>=until||tick()>=limit)throw Error('late');
  c.cursor=cursor;c.until=until;c.limit=limit;
  clearTimeout(c.end);
  c.end=setTimeout(()=>{pause(c,'paused');schedule(c,100)},Math.max(1,Math.min(until-clock(),limit-tick())))
 }
 async function request(c,path){
  const ctrl=c.controller=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),12000);
  const start=clock(),stamp=tick();
  try{
   const res=await fetch(api+path,{signal:ctrl.signal,mode:'cors',redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:'application/json'}});
   if(!res.ok)throw Error('status');
   return {v:await res.json(),start,stamp}
  }finally{clearTimeout(timeout)}
 }
 async function check(c,force=false){
  if(current!==c||c.pending||document.hidden)return;
  c.pending=true;clearTimeout(c.next);
  try{
   if(active(c)&&!force){
    const {v,start,stamp}=await request(c,'health');
    if(current!==c)return;
    if(v.cursor===c.cursor){
     applyTTL(c,v,start,stamp);
     if(clock()-c.refreshed<300000)return
    }else pause(c,'loading')
   }
   const {v,start,stamp}=await request(c,c.path);
   if(current!==c)return;
   const data=parse(c,v);
   applyTTL(c,v.visibility,start,stamp);
   c.refreshed=clock();
   if(c.status==='ready'&&JSON.stringify(c.data)===JSON.stringify(data))return;
   closeDetail();c.data=data;c.status='ready';paint(c)
  }catch{pause(c,'paused')}
  finally{c.pending=false;schedule(c,active(c)?Math.min(60000,Math.max(4000,c.until-clock()-4500)):60000)}
 }
 function resume(){
  if(!current||document.hidden)return;
  if(current.status==='ready'&&!active(current))pause(current,'loading');
  void check(current)
 }
 document.addEventListener('visibilitychange',resume);
 window.addEventListener('pageshow',resume);
 window.addEventListener('online',resume);
 window.addEventListener('resize',hideTip);
 document.addEventListener('click',e=>{
  if(!e.target.closest?.('[data-editorial] a, #coverage a'))return;
  if(!active(current)){e.preventDefault();resume()}
 },true);
 function bind(n,before){
  stop();
  const box=$('#coverage'),pub=base.nodes.find(p=>p.id===n.id&&p.kind===n.kind);
  if(!pub){box.hidden=true;return}
  const via=base.edges.some(e=>(e.to===n.id&&e.from===before)||(e.to===before&&e.from===n.id))?before:'';
  const c=current={id:n.id,kind:n.kind,box,path:'entities/'+encodeURIComponent(n.id)+'/coverage'+(via?'?via='+encodeURIComponent(via):''),tab:'article',status:'loading',more:false};
  panel.addEventListener('scroll',hideTip,{passive:true});
  paint(c);void check(c)
 }
 const imageOf=(r,cls='')=>r.image?'<img class="'+cls+'" src="'+esc(r.image)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'';
 function dropBroken(box){
  box.querySelectorAll('img').forEach(i=>{const drop=()=>{i.remove()};if(i.complete&&!i.naturalWidth)drop();else i.onerror=drop})
 }
 const info=r=>'<div class="cov-meta"><b>'+esc(r.type)+'</b><span>'+r.date+'</span>'+(r.inline?'<span class="cov-clip">'+icon('video',15)+'動画</span>':'')+'</div>';
 const reason=r=>'<span class="cov-reason">'+icon('route',15)+esc(r.reason)+'</span>';
 const tail=r=>(r.summary?'<p>'+esc(r.summary)+'</p>':'')+reason(r);
 function preview(c,r){
  if(!active(c)){resume();return}
  hideTip();
  const html='<div class="cov-preview" data-editorial>'+imageOf(r,'cov-cover')+info(r)+
   '<h3>'+esc(r.title)+'</h3>'+tail(r)+'<div class="cov-actions">'+
   external(r.url,'記事を読む','primary')+external(dest(c,r.id),r.inline?'UNIVERSEで記事と動画を見る':'UNIVERSEで開く','secondary')+'</div></div>';
  dialog('記事のプレビュー',html);dropBroken($('#inner'))
 }
 function hover(c,row,r){
  hideTip();
  if(!matchMedia('(min-width: 960px) and (hover: hover)').matches||modal.open)return;
  tipTimer=setTimeout(()=>{
   if(!active(c)||!row.isConnected||modal.open)return;
   const t=$('#atlas-tip'),rect=row.getBoundingClientRect();
   t.innerHTML=info(r)+'<h3>'+esc(r.title)+'</h3>'+tail(r);t.hidden=false;
   t.style.left=Math.round(panel.getBoundingClientRect().left-t.offsetWidth-16)+'px';
   t.style.top=clamp(Math.round(rect.top+rect.height/2-t.offsetHeight/2),10,innerHeight-t.offsetHeight-10)+'px'
  },230)
 }
 function paint(c){
  const b=c.box;
  b.setAttribute('aria-busy',String(c.status==='loading'));
  const waiting=c.status==='loading';
  if(!active(c)){
   b.innerHTML='<div class="cov-wait"><span role="status">'+(waiting?'関連記事と動画を確認中…':'公開状態を確認できないため、紹介を一時停止しています。')+'</span>'+
    (waiting?'':'<button class="secondary">再確認</button>')+'</div>';
   const retry=b.querySelector('button');
   if(retry)retry.onclick=()=>{if(c.pending)return;pause(c,'loading');void check(c,true)};
   return
  }
  const {articles,videos,videoOk}=c.data;
  if(!videos.length)c.tab='article';
  if(!articles.length&&videos.length)c.tab='video';
  const video=c.tab==='video';
  const tab=(k,name,s,n)=>'<button data-list="'+k+'" aria-pressed="'+(c.tab===k)+'">'+icon(s,17)+name+'<span>'+n+'</span></button>';
  const tabs='<div role="group" aria-label="コンテンツの種類" class="cov-tabs">'+tab('article','関連記事','book',articles.length)+(videos.length?tab('video','動画','video',videos.length):'')+'</div>';
  const videoRows='<small class="cov-caption">UNIVERSE で動画を見る</small>'+videos.map(v=>'<a class="cov-row cov-film" target="_blank" rel="noopener noreferrer" href="'+esc(dest(c,v.id))+'"><span class="cov-play">'+icon('play',19)+'</span><span class="cov-copy"><span class="cov-meta"><b>'+esc(v.reason)+'</b><span>'+esc(v.duration)+'</span></span><strong>'+esc(v.title)+'</strong></span></a>').join('');
  const showBasis=articles.some(r=>r.reason!==articles[0].reason);
  const rows=articles.slice(0,c.more?5:3).map((r,i)=>'<button class="cov-row" data-at="'+i+'" aria-haspopup="dialog"><span class="cov-copy">'+(showBasis&&r.reason.includes('×')?reason(r):'')+info(r)+'<strong>'+esc(r.title)+'</strong></span>'+imageOf(r,'cov-thumb')+'</button>').join('');
  const common=!showBasis;
  const clue=articles.length?(common?reason(articles[0]):''):'<p class="note">この項目に一致する公開記事はまだありません。</p>';
  const more=articles.length>3?'<button class="cov-more" aria-expanded="'+c.more+'">'+(c.more?'表示を減らす':'ほかの'+(articles.length-3)+'件を表示')+'</button>':'';
  b.innerHTML=tabs+(video?videoRows:clue+rows+more)+(videoOk?'':'<p class="note">動画の一覧は現在取得できません。</p>');
  dropBroken(b);
  b.querySelectorAll('[data-list]').forEach(el=>el.onclick=()=>{
   if(c.tab===el.dataset.list||!active(c))return;
   hideTip();c.tab=el.dataset.list;paint(c);b.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  });
  const moreBtn=b.querySelector('.cov-more');
  if(moreBtn)moreBtn.onclick=()=>{if(!active(c))return;c.more=!c.more;paint(c);b.querySelector(c.more?'[data-at="3"]':'.cov-more')?.focus()};
  b.querySelectorAll('[data-at]').forEach(el=>{
   const r=articles[Number(el.dataset.at)];
   el.onclick=()=>preview(c,r);
   el.onpointerenter=e=>{if(e.pointerType==='mouse')hover(c,el,r)};
   el.onfocus=()=>{if(el.matches(':focus-visible'))hover(c,el,r)};
   el.onpointerleave=el.onblur=hideTip
  })
 }
 return {bind,stop,hideTip}
})();
