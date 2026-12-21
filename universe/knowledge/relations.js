/* Deterministic, evidence-based links. Index metadata only, no raw post markup or API keys. */
window.KLinks=(()=>{
 const X=KExtract,stored=new Map(),details=new Map(),base=new Map(),cacheKey='sectoron.links.1',seen=new Map();
 const clean=(ar=[])=>Array.isArray(ar)?ar.filter(a=>typeof a==='string'&&a.length<170).map(t=>t.toLowerCase()):[];
 const shared=(a,b)=>clean(a).filter(t=>clean(b).includes(t));
 const labels={'reports':'レポート','sectoron-report':'SECTORON レポート','us-market-briefing':'朝のブリーフィング','macro-economy':'経済指標','market-analysis':'市場分析','sector-analysis':'セクター分析','blog':'ブログ','podcast':'ポッドキャスト','ai-infrastructure-education':'AIインフラ入門','technology-analysis':'技術分析','stock-analysis':'企業分析','investment-basics':'投資の基礎','news-reading':'ニュースの読み方','news':'ニュース','semiconductor':'半導体','ai-infrastructure':'AIインフラ','data-center':'データセンター','earnings':'決算','market':'マーケット','software':'ソフトウェア','space':'宇宙'};
 const category=c=>labels[c]||c.replaceAll('-',' ');
 const kind=v=>v.type==='video'?'video':v.type==='podcast'?'audio':v.type==='lesson'?'lesson':'article';
 function mediaIds(v){return [v.url,...(v.links||[]).map(o=>o.url)].filter(x=>X.video(x)).map(X.vkey)}
 function remember(id,data){
   if(!data||!data.modified)return;
   const {blocks,...rest}=data;
   stored.delete(id);stored.set(id,{...rest,image:base.get(id)?.modified===data.modified?base.get(id)?.image||rest.image:rest.image});
   if(stored.size>220)stored.delete(stored.keys().next().value);
   try{localStorage.setItem(cacheKey,JSON.stringify([...stored]))}catch{}
 }
 function info(v){
   let m=base.get(v.id)||{};
   const s=stored.get(v.id);
   if(s&&(!m.modified||s.modified>=m.modified))m=s;
   if(v.modified&&m.modified&&v.modified>m.modified)m={};
   const live=v.taxonomy;
   return {...m,tags:clean(live?.tags?.length?live.tags:m.tags),categories:clean(live?.categories?.length?live.categories:m.categories),image:X.picture(live?.image||m.image)};
 }
 async function backup(v){
   if(!details.has(v.id)||RiniFeed.isGone(v.id))return null;
   try{
     let d=details.get(v.id);
     if(!d){
       const res=await fetch('knowledge/articles/'+v.id+'.json');
       if(!res.ok)return null;
       d=await res.json();details.set(v.id,d)
     }
     return v.modified&&d.modified!==v.modified||RiniFeed.isGone(v.id)?null:d
   }catch{return null}
 }
 async function load(){
   try{for(const [id,r] of JSON.parse(localStorage.getItem(cacheKey)||'[]'))if(/^wp-\d+$/.test(id)&&r&&['videos','links','refs'].every(k=>Array.isArray(r[k])&&r[k].every(v=>typeof v==='string')))stored.set(id,r)}catch{}
   try{
     const data=await (await fetch('knowledge/index.json')).json();
     for(const [id,row] of Object.entries(data.meta))base.set(id,row);
     for(const id of data.readers)details.set(id,null);
     return data.extra||[]
   }catch{return []}
 }
 function rank(v){
   const m=info(v),pool=new Map(),byPath=new Map(),byClip=new Map();
   for(const x of items){
     if(x.type!=='video'&&x.type!=='podcast'&&X.path(x.url))byPath.set(X.path(x.url),x);
     if(x.type==='video')for(const k of mediaIds(x))byClip.set(k,x)
   }
   const add=(x,score,reason,flag)=>{
     if(!x||x.id===v.id||!x.title||x.url===v.url)return;
     let r=pool.get(x.id);
     if(!r){r={v:x,score,reasons:[],flag,kind:kind(x),image:info(x).image||x.poster||''};pool.set(x.id,r)}
     if(score>r.score){r.score=score;r.flag=flag}
     if(!r.reasons.includes(reason))r.reasons.push(reason)
   };
   const fromURL=href=>byPath.get(X.path(href))||ids['wp-'+X.path(href).split('?p=')[1]];
   for(const [index,href] of [...(m.links||[]),...(m.refs||[])].entries()){
     if(!X.url(href,true)||X.path(href)===X.path(v.url))continue;
     const card=index<(m.links||[]).length;
     let r=fromURL(href);
     const title=m.names?.[href];
     if(!r&&card&&title)r={id:'link-'+X.path(href),url:href,title:String(title),type:'news',topics:[],date:'',desc:'本文で紹介されているSECTORONの記事です。',external:true,poster:X.picture(m.pics?.[href])};
     add(r,card?130:94,card?'本文の'+(m.labels?.[href]||'関連記事カード'):'本文で紹介','direct');
   }
   for(const [i,url] of (m.videos||[]).entries()){
     const src=X.video(url);if(!src)continue;
     const x=byClip.get(X.vkey(src))||{id:'clip-'+X.vkey(src),embedded:true,title:String(m.names?.[url]||((X.yt(src)?'YouTube':'記事内の動画')+' '+(i+1))),type:'video',url:src,topics:v.topics,desc:v.title,date:'',poster:X.picture(m.pics?.[url])};
     add(x,125,'本文に掲載された動画','direct')
   }
   for(const id of v.videos||[])add(ids[id],118,'同じレッスンの動画','direct');
   if(v.lesson)add(ids[v.lesson],124,'この動画のレッスン','direct');
   const vk=mediaIds(v);
   for(const x of items){
     if(v.id===x.id)continue;
     const xm=info(x);
     const cites=href=>fromURL(href)?.id===v.id;
     if(xm.links?.some(cites))add(x,115,'この記事をカードで紹介','reverse');
     else if(xm.refs?.some(cites))add(x,90,'この記事へのリンクあり','reverse');
     if(vk.length&&xm.videos?.some(u=>vk.includes(X.vkey(u))))add(x,119,'この動画を掲載した記事','reverse');
     const tags=shared(m.tags,xm.tags),cats=shared(m.categories,xm.categories),same=shared(v.topics,x.topics);
     if(tags.length)add(x,72+Math.min(tags.length,3)*4+same.length*2+(cats.length?3:0),'共通タグ　'+tags.slice(0,4).join('・').toUpperCase(),'tag');
     if(same.length)add(x,32+same.length*7+(x.topics[0]===v.topics[0]?8:0)+(cats.length?4:0),'共通テーマ　'+same.slice(0,2).map(t=>topics[t]).join('・'),'topic');
     if(cats.length)add(x,12+cats.length,'同じカテゴリー　'+category(cats[0]),'cat')
   }
   const rows=[...pool.values()].sort((a,b)=>b.score-a.score||b.v.date.localeCompare(a.v.date));
   // Reserve room for a useful alternative format, never displacing a direct reference.
   const head=rows.filter(r=>r.score>=90);
   for(const k of ['lesson','video','article','audio']){
     const r=rows.find(r=>r.kind===k&&r.score>30);
     if(r&&!head.includes(r)&&!head.some(e=>e.kind===k))head.push(r)
   }
   return [...head,...rows.filter(r=>!head.includes(r))];
 }
 async function expand(v,post,update){
   if(!post||!post.id||!v.id.startsWith('wp-'))return;
   const key=v.id+post.modified;
   if(Date.now()-(seen.get(key)||0)<300000)return;
   seen.set(key,Date.now());
   const m=info(v),slug=X.path(v.url).slice(1);
   const unknown=[...new Set([...(m.links||[]),...(m.refs||[])].filter(s=>!items.some(x=>X.path(x.url)===X.path(s))).map(s=>X.path(s).slice(1)).filter(s=>/^[a-z0-9_-]+$/i.test(s)))].slice(0,10);
   const tasks=[];
   if(unknown.length)tasks.push(RiniFeed.related({slug:unknown.join(','),per_page:unknown.length}));
   const termIds=a=>(Array.isArray(a)?a:[]).filter(Number.isSafeInteger).slice(0,5).join(',');
   const tags=termIds(post.tags),categories=termIds(post.categories);
   if(tags||categories)tasks.push(RiniFeed.related({...(tags?{tags}:{categories}),exclude:post.id,per_page:12}));
   // Verify reverse links in content: a search result alone is never a relation.
   if(/^[a-z\d-]{6,140}$/i.test(slug)&&!navigator.connection?.saveData){
     tasks.push(RiniFeed.related({search:slug,per_page:6,exclude:post.id},true).then(rows=>rows.filter(p=>{
       const r=X.extract(p);
       if(!r||![...r.links,...r.refs].some(a=>X.path(a)===X.path(v.url)))return false;
       remember('wp-'+p.id,r);return true;
     })))
   }
   const found=(await Promise.allSettled(tasks)).flatMap(r=>r.status==='fulfilled'?r.value:[]);
   if(found.length){RiniFeed.include(found);update()}
 }
 return {load,rank,info,backup,expand,remember,category,kind}
})();
