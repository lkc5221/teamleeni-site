/* SECTORON CORE v1. Only public identifiers leave the page.
   A recommendation is not a permanent catalogue entry. */
window.KCore=(()=>{
 'use strict';
 const root='https://sectoron-core-api.onlyjesus5221.workers.dev/v1/';
 const wp=id=>/^wp-[1-9]\d{0,11}$/.test(id);
 const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(s);
 const labels={link:'本文で紹介',backlink:'この記事へのリンク',tag:'共通タグ',category:'同じカテゴリー'};
 const flags={link:'direct',backlink:'reverse',tag:'tag',category:'cat'};
 const scores={link:134,backlink:114,tag:83,category:66};
 const same=(a=[],b=[])=>a.filter(t=>b.includes(t));
 const now=()=>Date.now();
 let current=null;
 function parse(card){
  if(!wp(card?.id)||card.id!=='wp-'+card.wp_id||card.kind!=='post'||!date(card.version)||!date(card.published)||
     typeof card.title!=='string'||!card.title.trim()||typeof card.summary!=='string'||typeof card.url!=='string'||
     !/^https:\/\/sectoron\.net\/(?!\/|wp-|xmlrpc)[^?#\\\s]+\/$/i.test(card.url)||KExtract.url(card.url,true)!==card.url||
     RiniFeed.isGone(card.id)||ids[card.id]?.modified>card.version)return null;
  const post={id:card.wp_id,status:'publish',link:card.url,date:card.published,modified:card.version,
   title:{rendered:safe(card.title)},excerpt:{rendered:safe(card.summary)},
   class_list:Array.isArray(card.classes)?card.classes.filter(s=>typeof s==='string'&&/^(category|tag)-[\w%-]{1,150}$/.test(s)):[],
   jetpack_featured_media_url:KExtract.picture(card.image)};
  const article=RiniFeed.article(post);
  if(!article)return null;
  const prior=ids[card.id];
  const v=prior?{...prior,...article,type:prior.type,topics:prior.topics}:article;
  return {v,post,kind:KLinks.kind(v),image:post.jetpack_featured_media_url,verified:true}
 }
 function reason(r,source,target,local){
  if(r.type==='link')return local?.flag==='direct'?local.reasons[0]:labels.link;
  if(r.type==='tag'){
   const tags=same(source.tags,target.tags);
   return tags.length?'共通タグ　'+tags.slice(0,4).join('・').toUpperCase():'同じタグの記事'
  }
  if(r.type==='category'){
   const cat=same(source.categories,target.categories)[0];
   return labels.category+(cat?'　'+KLinks.category(cat):'')
  }
  return 'この記事を参照'
 }
 function parseResult(ctx,payload){
  if(!Array.isArray(payload.items)||payload.items.length>6)throw Error('shape');
  const source=ctx.article?parse(payload.source):null;
  if(ctx.article&&(!source||source.v.id!==ctx.v.id||KExtract.path(source.v.url)!==KExtract.path(ctx.v.url)||
    (ctx.v.modified&&source.v.modified!==ctx.v.modified)))throw Error('source');
  const rows=new Map(),urls=new Set([ctx.v.url]);
  for(const candidate of payload.items){
   const row=parse(candidate);
   if(!row||row.v.id===ctx.v.id||rows.has(row.v.id)||urls.has(row.v.url))continue;
   const local=ctx.hints.get(row.v.id);
   if(ctx.article){
    const proof=Array.isArray(candidate.reasons)?candidate.reasons.filter(r=>r&&Object.hasOwn(flags,r.type)):[];
    if(!proof.length)continue;
    row.flag=flags[proof[0].type];row.score=scores[proof[0].type];
    row.reasons=[...new Set(proof.map(r=>reason(r,source.v.taxonomy,row.v.taxonomy,local)))];
   }else{
    if(!local)continue;
    row.flag=local.flag;row.score=local.score;row.reasons=local.reasons
   }
   rows.set(row.v.id,row);urls.add(row.v.url)
  }
  return rows
 }
 function active(c){return !!c&&c===current&&c.status==='ready'&&now()<c.until&&performance.now()<c.limit}
 function eligible(c,r){return active(c)&&!RiniFeed.isGone(r.v.id)&&!(ids[r.v.id]?.modified>r.v.modified)}
 function confirmed(v){
  const ctx=current;
  if(!active(ctx)||ctx.v.id!==v.id)return [];
  return [...ctx.rows.values()].filter(r=>eligible(ctx,r))
 }
 // Only on an explicit click, save, or voice selection do we admit a new card to the local feed.
 function adopt(id){
  const c=current,r=c?.rows.get(id);
  if(!r||!eligible(c,r))return false;
  if(!ids[id]||ids[id].modified!==r.v.modified)RiniFeed.accept(r.post);
  return !!ids[id]&&ids[id].modified===r.v.modified
 }
 function combine(v,local){
  const others=local.filter(r=>!wp(r.v.id)&&!r.v.external);
  return [...confirmed(v),...others].sort((a,b)=>b.score-a.score)
 }
 function schedule(ctx,delay){
  clearTimeout(ctx.poll);
  if(ctx===current&&!document.hidden)ctx.poll=setTimeout(()=>check(ctx),delay)
 }
 function pause(ctx,status){
  if(ctx!==current)return;
  clearTimeout(ctx.expiry);ctx.until=ctx.limit=0;ctx.rows.clear();
  const changed=ctx.status!==status;ctx.status=status;
  if(changed)ctx.update(true)
 }
 function applyClock(ctx,p,started,timerStart){
  if(p?.articles!==true||!Number.isInteger(p.remaining_ms)||p.remaining_ms<=0||!Number.isInteger(p.minutes)||
    p.minutes<1||p.minutes>60||p.remaining_ms>p.minutes*60000||!Number.isSafeInteger(p.cursor))throw Error('expired');
  const until=started+p.remaining_ms,limit=timerStart+p.remaining_ms;
  if(until<=now()||limit<=performance.now())throw Error('expired');
  ctx.until=until;ctx.limit=limit;ctx.cursor=p.cursor;
  clearTimeout(ctx.expiry);
  ctx.expiry=setTimeout(()=>{pause(ctx,'paused');schedule(ctx,50)},Math.max(1,Math.min(until-now(),limit-performance.now())));
 }
 async function get(ctx,path){
  const controller=ctx.control=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),12000);
  try{
   const started=now(),timerStart=performance.now();
   const response=await fetch(root+path,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    cache:'no-store',mode:'cors',signal:controller.signal,headers:{Accept:'application/json'}});
   if(response.status===404)throw Error('not_found');
   if(!response.ok)throw Error('network');
   return {payload:await response.json(),started,timerStart}
  }finally{clearTimeout(timeout)}
 }
 async function check(ctx,force=false){
  if(ctx!==current||ctx.pending||document.hidden)return;
  ctx.pending=true;
  clearTimeout(ctx.poll);
  try{
   if(!force&&active(ctx)){
    const {payload,started,timerStart}=await get(ctx,'health');
    if(ctx!==current)return;
    if(payload.cursor===ctx.cursor){
     applyClock(ctx,payload,started,timerStart);
     return
    }
    // Do not display an old recommendation while a changed list is being checked.
    pause(ctx,'loading')
   }
   const {payload,started,timerStart}=await get(ctx,ctx.path);
   if(ctx!==current)return;
   const rows=parseResult(ctx,payload);
   applyClock(ctx,payload.visibility,started,timerStart);
   ctx.rows=rows;ctx.status='ready';ctx.update(true)
  }catch(e){
   if(ctx===current)pause(ctx,['not_found','source'].includes(e.message)?'waiting':'paused')
  }finally{
   ctx.pending=false;
   if(ctx===current)schedule(ctx,active(ctx)?Math.min(60000,Math.max(5000,ctx.until-now()-5000)):60000)
  }
 }
 function stop(){
  const c=current;current=null;if(!c)return;
  clearTimeout(c.poll);clearTimeout(c.expiry);c.control?.abort();c.rows.clear();
  document.removeEventListener('visibilitychange',c.resume);
  window.removeEventListener('online',c.resume);
  window.removeEventListener('pageshow',c.resume)
 }
 function watch(v,update){
  stop();
  const refs=KLinks.local(v).filter(r=>wp(r.v.id));
  const ctx=current={v,article:wp(v.id),update,hints:new Map(refs.map(r=>[r.v.id,r])),rows:new Map(),status:'loading'};
  if(!ctx.article&&!refs.length){ctx.status='empty';update();return}
  ctx.path=ctx.article?'content/'+v.id+'/related':'cards?ids='+refs.slice(0,6).map(r=>r.v.id.slice(3)).join(',');
  ctx.resume=()=>{
   if(document.hidden){clearTimeout(ctx.poll);return}
   if(!active(ctx))pause(ctx,'loading');
   void check(ctx)
  };
  document.addEventListener('visibilitychange',ctx.resume);window.addEventListener('online',ctx.resume);window.addEventListener('pageshow',ctx.resume);
  update();void check(ctx)
 }
 function retry(){
  const c=current;if(!c||c.pending||!c.path)return;
  pause(c,'loading');void check(c,true)
 }
 function status(v){return current?.v.id===v.id?current.status:'loading'}
 return {watch,stop,retry,confirmed,combine,adopt,status}
})();
