/* SECTORON UNIVERSE · WordPress public feed. No credentials, cookies, or remote HTML in the UI. */
(function (w) {
'use strict';
const baseURL = 'https://sectoron.net/wp-json/wp/v2/posts';
const cacheKey = 'sectoron.rini.catalogue.3';
const fields = 'id,status,link,title,excerpt,date,modified,class_list,tags,categories,yoast_head_json.og_image';
const known = new Map(), withdrawn = new Set(), supplied = new Map(), texts = new Map(), inflight = new Map();
let preview=null, lastWarm=-Infinity;
let catalogue = [], fn = null, nextTimer, syncing, synced = 0, running = false;
const clean = s=>String(s||'').replace(/[\u200b\uFEFF]/g,'').replace(/\s+/g,' ').trim();
const version = s=>String(s||'').replace(' ','T').slice(0,19);
const node = html=>{
  // Templates never attach to the live document or load images/iframes.
  const t=document.createElement('template');
  t.innerHTML=String(html||'');
  const f=t.content;
  f.querySelectorAll('script,style,iframe,template,object,embed,svg,canvas,noscript,nav,form,button,input,select,video,audio,source,summary,aside,footer,header,[hidden],[aria-hidden="true"],[inert],.screen-reader-text,.wp-block-buttons,.wp-block-button,.wp-block-post-navigation-link,.sectoron-related-card,.sectoron-stock-chart,.wp-block-query,.wp-block-embed,.ez-toc-container,#ez-toc-container,.toc,.entry-footer,.post-navigation,.sharedaddy,.related-posts,.advertisement,.ad-slot,.newsletter,.wp-block-social-links').forEach(e=>e.remove());
  f.querySelectorAll('br').forEach(e=>e.replaceWith(' '));
  return f;
};
const strip = raw=>clean(node(raw?.rendered??raw).textContent);
const error = code=>Object.assign(new Error(code==='gone'?'この記事は現在公開されていません。':'記事の取得に失敗しました。'),{code});
function tableRows(table){
  const rows=[];
  // Expand span cells so values keep their column dates, units and row labels.
  const span=[];
  for(const tr of table.querySelectorAll('tr')){
    if(tr.closest('table')!==table)continue;
    const row=span.map(s=>s?.n>0?(s.n--,s.v):undefined);
    let i=0,heading=!!tr.closest('thead')||Array.from(tr.cells).every(c=>c.tagName==='TH');
    for(const td of tr.cells){
      while(row[i]!==undefined)i++;
      const v=clean(td.textContent);
      for(let j=0;j<Math.min(64,td.colSpan||1);j++,i++){
        row[i]=v;
        if(td.rowSpan>1)span[i]={n:td.rowSpan-1,v};
      }
    }
    if(row.length)rows.push({row,heading});
  }
  const out=[],headers=[];
  let cap=clean(table.querySelector('caption')?.textContent);if(cap)out.push(cap);
  for(const {row,heading} of rows){
    if(heading){row.forEach((v,i)=>{if(v&&headers[i]!==v)headers[i]=[headers[i],v].filter(Boolean).join('、')});continue}
    const line=row.map((v,i)=>v&&i>0&&headers[i]?headers[i]+'、'+v:v).filter(Boolean).join('。');
    if(line)out.push(line+'。');
  }
  return out.length?out:headers;
}
function extract(post){
  const html=post?.content?.rendered??post?.content??post;
  if(typeof html!=='string'||post?.content?.protected)throw error('gone');
  const f=node(html), paragraphs=[], groups={lead:[],points:[],insight:[],next:[],body:[]};
  const blocks=/^(?:ARTICLE|SECTION|DIV|P|H[1-6]|UL|OL|LI|BLOCKQUOTE|FIGURE|FIGCAPTION|DL|DT|DD|DETAILS|ADDRESS|PRE|TABLE|MAIN|HR)$/;
  let group='lead',ended=false;
  function add(input,tag){
    let s=clean(input).replace(/\[(?:sectoron|audio|video|embed|caption|gallery|shortcode)[^\]]*\]/gi,'').replace(/この記事では[：:]\s*この記事では[：:]/g,'この記事では：').trim();
    if(!s||ended||/^https?:\/\/\S+$/i.test(s)||/^(?:\d+秒・日本語字幕|動画を再生|記事を読む|目次へ戻る|この記事の目次|次回予告|転載禁止|出典[：:]|画像[：:]|図[：:]|記事一覧へ|関連記事はこちら|©|[ⓘ]?\s*本内容は情報提供)/.test(s))return;
    const heading=/^H[1-6]$/.test(tag);
    if((heading||s.length<18)&&/^(?:出典|出所|参考資料|参考文献|主な出典|情報源|免責事項|著作権・引用について|Sources?)\s*[：:]?$/i.test(s)){ended=true;return}
    if(/(?:株価チャート|株価の推移)$/u.test(s)&&heading)return;
    if(heading){
      if(/この記事のポイント|要点|記事のポイント|きょうのポイント|このニュースのポイント/.test(s))group='points';
      else if(/INSIGHT|セクターオンの視点/i.test(s))group='insight';
      else if(/次に確認|次の注目|今後の注目|次の確認/.test(s))group='next';
      else group='body';
    }
    if(paragraphs.at(-1)===s)return;
    paragraphs.push(s);
    if(!heading&&tag!=='FIGCAPTION'&&tag!=='TABLE'&&s.length>=20&&/[。！？!?」』]$/.test(s)&&!(/^[※ⓘ]|^分析基準日|^(?:関連記事|シリーズ|前回の|この動画|再生すると|問題|クイズ)/.test(s))){if(!/関連記事では|関連記事は|動画をご覧/.test(s))groups[group].push(s)}
  }
  function visit(e){
    if(ended)return;
    if(e.tagName==='TABLE'){for(const row of tableRows(e))add(row,'TABLE');return}
    let buf='';
    const flex=/display:\s*(?:flex|grid)/.test(e.getAttribute?.('style')||'');
    const flush=()=>{if(buf)add(buf,e.tagName);buf=''};
    for(const child of e.childNodes){
      if(child.nodeType===3)buf+=child.textContent;
      if(child.nodeType!==1)continue;
      if(blocks.test(child.tagName)){flush();visit(child)}else {if(flex&&buf.trim())buf+='、';buf+=child.textContent}
    }
    flush();
  }
  visit(f);
  if(!paragraphs.length)throw error('empty');
  // Abstracts are verbatim paragraphs, not generated financial commentary.
  const summary=[];
  const take=(s,prefix='')=>{
    if(!s||summary.some(v=>v.endsWith(s)))return;
    if(summary.length&&summary.join('').length+s.length>490)return;
    summary.push(prefix+s);
  };
  const {lead,points,body,insight,next}=groups;
  take(lead[0]||points[0]||body[0]);
  if(summary.join('').length<175)take(lead[1]||points[1]);
  if(summary.join('').length<155)take(points.find(s=>!summary.includes(s))||body[0]);
  take(insight[0],'セクターオンの視点です。');
  if(next[0])take(next[0],'次の確認点です。');
  else {take(insight[1]);take(insight[2])}
  if(!summary.length)summary.push(...paragraphs.slice(0,2));
  return {paragraphs,summary,modified:version(post?.modified)};
}
const matchers=[
  ['hbm',/HBM|高帯域幅メモリ/],
  ['quantum',/量子|QUBIT|IONQ|QBTS|RGTI|QUBT/],
  ['cooling',/液冷|冷却|空冷|水冷|放熱|冷媒|COOLING|VRT\b/],
  ['network',/光通信|光接続|光配線|トランシーバ|ネットワーク|イーサネット|光半導体|CPO\b|PCI[E]|CXL|ALAB|ANET|COHR|LITE\b|CRDO|AVGO/],
  ['packaging',/積層|パッケージ|後工程|チップレット|COWOS|ウエハー接合|ハイブリッドボンディング|TSV\b/],
  ['fab',/ファウンドリ|製造装置|材料|エッチング|洗浄装置|露光|リソグラフィ|ウ[ェエ]ハ|製造プロセス|半導体工場|ASML|ACMR|LRCX|AMAT|KLAC|TSMC|TSM\b|INTC|EQUIPMENT/],
  ['memory',/メモリ|DRAM|NAND|ストレージ|SSD|マイクロン|MICRON|サンディスク|ハイニックス|SNDK|TAG-MU\b|HBM/],
  ['gpu',/GPU|CPU|ASIC|TPU|AIチップ|AI半導体|プロセッサ|アクセラレータ|エヌビディア|NVIDIA|NVDA|AMD\b|RUBIN/],
  ['energy',/電力|受電|送電|ガス発電|エネルギー|燃料電池|原発|原子力|変圧器|電源|蓄電|POWER-|TAG-BE\b/],
  ['datacenter',/データセンタ|データ・センタ|AIインフラ|サーバー|AI工場|DATA-?CENTER|COREWEAVE|CRWV|IREN/],
  ['security',/サイバー|セキュリティ|不正アクセス|情報流出|脆弱性|暗号化|CRWD|ZS\b|OKTA|PANW/],
  ['space',/宇宙|衛星|ロケット|SPACEX|スターリンク|RKLB|ASTS/],
  ['robot',/ロボット|ロボティクス|自動運転|自動走行|ドローン|ロボタクシー|ヒューマノイド|TSLA/],
  ['cloud',/クラウド|ハイパースケーラ|AZURE|AWS|ORCL|MSFT|GOOGL|AMZN/],
  ['software',/ソフトウェア|生成AI|LLM|GPT|OPENAI|ANTHROPIC|アンソロピック|クロード|CLAUDE|GEMINI|AIモデル|AIエージェント|アプリ|SAAS/],
  ['markets',/米国市場|米国株式市場|ダウ|ナスダック|日経平均|為替|金利|物価|インフレ|指数|経済指標|日銀|FOMC|FRB|CPI|雇用統計|S&P|NASDAQ|ブリーフィング/],
  ['invest',/投資の基礎|株式投資|投資入門|決算|EPS\b|キャッシュフロー|自社株買い|配当|株主還元/]
];
function classify(s){
  for(const [re,t] of [
    [/教育|EDUCATION|LESSON|投資の基礎|図解AI|学び直し/,'lesson'],
    [/BRIEFING|ブリーフィング|朝の米国株/,'brief'],
    [/企業分析|COMPANY-ANALYSIS|CORPORATE-ANALYSIS|STOCK-ANALYSIS/,'company'],
    [/レポート|SECTORON-REPORT|CATEGORY-REPORT/,'report'],
    [/コラム|COLUMN/,'column'],
    [/経済指標|ECONOMIC|CATEGORY-ECONOMY/,'economy'],
    [/セクター分析|SECTOR-ANALYSIS/,'sector'],
    [/技術分析|TECHNICAL-ANALYSIS|TECHNOLOGY-ANALYSIS/,'tech'],
    [/決算|EARNINGS/,'earnings']
  ])if(re.test(s))return t;
  return 'news';
}
const permitted = url=>typeof url==='string'&&/^https:\/\/(?:www\.)?sectoron\.net\/[^\s<>"]+$/i.test(url);
const publicPost=p=>p?.status==='publish'&&!p?.content?.protected&&!p?.excerpt?.protected&&Number.isSafeInteger(p.id)&&permitted(p.link);
function article(p){
  if(!publicPost(p))return;
  const title=strip(p.title),desc=strip(p.excerpt).replace(/\s*\[(?:…|\.\.\.)\].*$/u,'…').slice(0,270);
  if(!title||!/^\d{4}-\d{2}-\d{2}T/.test(p.date))return;
  const tags=(p.class_list||[]).filter(x=>/^(?:category|tag)-/.test(x)).join(' ');
  const text=(title+' '+tags+' '+desc).normalize('NFKC').toUpperCase();
  const type=classify((tags+' '+title).normalize('NFKC').toUpperCase());
  const topics=matchers.filter(([,regex])=>regex.test(text)).map(([key])=>key).slice(0,4);
  if(!topics.length)topics.push(/半導体|SEMICONDUCTOR/.test(text)?'fab':type==='earnings'||type==='company'?'invest':'markets');
  return {id:'wp-'+p.id,title,url:p.link,desc,date:p.date.slice(0,10),published:p.date,modified:version(p.modified),type,topics,...(w.KExtract?{taxonomy:KExtract.meta(p)}:{})};
}
const interval=5*60*1000, day=86400000;
let audited=0, freshest=[];
const currentTime=t=>new Date(t).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tokyo'});
function restore(){
  try{
    const c=JSON.parse(localStorage.getItem(cacheKey)||'{}');
    if(!Array.isArray(c.rows))return;
    for(const p of c.rows){
      if(/^wp-\d+$/.test(p?.id)&&permitted(p.url)&&typeof p.title==='string'&&typeof p.desc==='string'&&/^\d{4}-\d\d-\d\d$/.test(p.date)&&typeof p.published==='string'&&Array.isArray(p.topics)&&p.topics.length&&p.topics.every(t=>matchers.some(([slug])=>slug===t))&&/^(?:lesson|brief|company|report|column|economy|sector|tech|earnings|news)$/.test(p.type))known.set(p.id,p);
    }
    for(const id of c.withdrawn||[])if(/^wp-\d+$/.test(id))withdrawn.add(id);
    freshest=(c.freshest||[]).filter(id=>known.has(id));
    audited=Math.min(+c.audited||0,Date.now());synced=Math.min(+c.synced||0,Date.now());
  }catch{}
}
function persist(){
  try{localStorage.setItem(cacheKey,JSON.stringify({synced,audited,freshest,withdrawn:[...withdrawn],rows:[...known.values()]}))}catch{}
}
function merged(){
  const list=[],ids=new Set(),urls=new Set();
  for(const v of catalogue){
    if(withdrawn.has(v.id))continue;
    const recent=known.get(v.id);
    const item=recent?{...v,...recent,desc:recent.desc||v.desc,type:v.type,topics:v.topics}:v;
    list.push(item);ids.add(item.id);urls.add(item.url);
    if(item.type==='podcast')for(const link of item.links||[])if(link.name==='SECTORON')urls.add(link.url);
  }
  for(const p of known.values()){
    if(!withdrawn.has(p.id)&&!ids.has(p.id)&&!urls.has(p.url)){list.push(p);urls.add(p.url)}
  }
  return list.sort((a,b)=>(b.published||b.date).localeCompare(a.published||a.date));
}
function emit(ok=true){
  const label=ok&&synced?'最終更新 '+currentTime(synced):
    synced?'更新待ち · '+currentTime(synced)+' 時点':'更新待ち · 収録版';
  fn?.(merged(),label);
}
function forget(id){
  if(preview?.id===id)preview=null;
  texts.delete(id);known.delete(id);withdrawn.add(id);
}
function apply(p){
  const row=article(p);
  if(!row){if(Number.isSafeInteger(p?.id)&&(p.excerpt?.protected||p.content?.protected||p.status&&p.status!=='publish'))forget('wp-'+p.id);return}
  if(texts.get(row.id)?.value.modified!==row.modified)texts.delete(row.id);
  if(preview?.id===row.id&&preview.modified!==row.modified)preview=null;
  known.set(row.id,row);withdrawn.delete(row.id);
  return row.id;
}
async function request(id,params){
  const url=new URL(baseURL+(id?'/'+id:''));
  for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000);
  try{
    const r=await fetch(url.href,{credentials:'omit',cache:'no-cache',signal:controller.signal,priority:id&&params._fields?.endsWith(',content')?'high':'auto'});
    const data=await r.json();
    if(!r.ok){
      if([401,403,404,410].includes(r.status)&&/^rest_(?:post_invalid_id|forbidden|cannot_read|cannot_view|post_invalid_page_number)/.test(data?.code||''))throw error('gone');
      throw error('network');
    }
    return data;
  }finally{clearTimeout(timeout)}
}
// A lightweight ID check detects removed or edited posts without loading article bodies.
async function audit(ids){
  for(let i=0;i<ids.length;i+=90){
    const batch=ids.slice(i,i+90);
    const data=await request('',{include:batch.map(id=>id.slice(3)).join(','),per_page:batch.length,status:'publish',_fields:'id,status,modified,link'});
    if(!Array.isArray(data)||data.some(p=>!batch.includes('wp-'+p?.id)||!publicPost(p)))throw error('network');
    const live=new Set(data.map(p=>'wp-'+p.id));
    // Do not empty the entire library in response to a transient empty API response.
    if(!live.size&&batch.length>5)throw error('network');
    for(const id of batch)if(!live.has(id))forget(id);
    const edits=data.filter(p=>{
      const id='wp-'+p.id,v=known.get(id),seed=supplied.get(id);
      return withdrawn.has(id)||v&&v.modified!==version(p.modified)||seed&&seed.modified!==version(p.modified)||
        !v&&!seed&&version(p.modified)>'2026-12-21T12:55:00';
    });
    if(edits.length){
      const delta=await request('',{include:edits.map(p=>p.id).join(','),per_page:edits.length,status:'publish',_fields:fields});
      if(Array.isArray(delta))for(const p of delta)apply(p);
    }
  }
}
async function synchronize(){
  const full=Date.now()-synced>day;
  let data;
  try{
    data=await request('',{per_page:full?40:16,orderby:'date',order:'desc',status:'publish',_fields:fields});
    if(!Array.isArray(data)||!data.some(publicPost))throw error('network');
  }catch{emit(false);return false}
  const old=freshest;
  const now=data.map(apply).filter(Boolean);
  if(!now.length){emit(false);return false}
  freshest=now.slice(0,16);
  // Keep a bounded rolling index; the curated courses remain separate.
  if(known.size>470){
    const keep=new Set(catalogue.map(p=>p.id));
    const arch=[...known.values()].filter(p=>!keep.has(p.id)).sort((a,b)=>b.published.localeCompare(a.published));
    arch.slice(320).forEach(p=>known.delete(p.id));
  }
  synced=Date.now();
  persist();emit(true);
  try{
    const daily=Date.now()-audited>day;
    const ids=daily?[...new Set([...catalogue.map(v=>v.id),...known.keys(),...withdrawn])]:old.filter(id=>!now.includes(id)&&known.get(id)?.published>data.at(-1).date);
    const check=ids.filter(id=>/^wp-\d+$/.test(id)&&!now.includes(id));
    if(check.length)await audit(check);
    if(daily)audited=Date.now();
    persist();if(check.length)emit(true);
  }catch{/* Retry the auxiliary check at the next scheduled refresh. */}
  return true;
}
function schedule(){
  clearTimeout(nextTimer);
  nextTimer=setTimeout(()=>{if(!document.hidden)refresh();else schedule()},interval);
}
function refresh(){
  if(!syncing)syncing=synchronize().finally(()=>{syncing=null;schedule()});
  return syncing;
}
function start(baseItems,callback){
  catalogue=baseItems.slice();fn=callback;
  if(!running){
    restore();running=true;
    const onResume=()=>{if(!document.hidden&&Date.now()-synced>=60000)refresh()};
    w.addEventListener('focus',onResume);w.addEventListener('online',onResume);
    document.addEventListener('visibilitychange',onResume);
  }
  if(synced)emit(true);
  if(!synced||Date.now()-synced>=60000)return refresh();
  schedule();return Promise.resolve(true);
}
function seed(rows){
  for(const [id,r] of Object.entries(rows||{})){
    if(/^wp-\d+$/.test(id)&&r&&Array.isArray(r.paragraphs)&&Array.isArray(r.summary)&&r.modified)supplied.set(id,{...r,modified:version(r.modified)});
  }
}
function revision(v){return [v.modified,known.get(v.id)?.modified].filter(Boolean).map(version).sort().at(-1)}
function fresh(v){
  const c=texts.get(v.id),rev=revision(v);
  return c&&Date.now()-c.time<interval&&(!rev||rev===c.value.modified)?c.value:null
}
// A single intent-based request. Hover alone cannot publish, import or update a catalogue entry.
function warm(v){
  if(!/^wp-[1-9]\d{0,9}$/.test(v?.id)||withdrawn.has(v.id)||inflight.has(v.id)||fresh(v))return;
  if(!known.has(v.id)&&!catalogue.some(row=>row.id===v.id))return;
  const now=Date.now();
  if(now-lastWarm<6000||preview&&(preview.pending||preview.id===v.id&&preview.until>now))return;
  const rec={id:v.id,until:now+18000,modified:revision(v),pending:true};
  preview=rec;lastWarm=now;
  rec.result=request(v.id.slice(3),{_fields:fields+',content'}).then(post=>({post}),error=>{
    if(preview===rec)preview=null;
    return {error}
  }).finally(()=>{rec.pending=false})
}
async function fetchText(v){
  const id=v.id.slice(3), params={_fields:fields+',content'};
  const slug=permitted(v.url)?new URL(v.url).pathname.split('/').filter(Boolean).pop():'';
  let post;
  try{
    try{
      const pre=preview?.id===v.id?preview:null;
      if(pre)preview=null;
      if(pre&&pre.until>Date.now()&&pre.modified===revision(v)){
        const result=await pre.result;
        if(result.error?.code==='gone')throw result.error;
        post=result.post
      }
      if(!post)post=await request(id,params)
    }
    catch(e){
      if(!slug||e.code==='gone')throw e;
      const arr=await request('',{slug,...params});
      if(!Array.isArray(arr))throw error('network');
      post=arr.find(item=>String(item.id)===id);
      if(!post)throw error('network');
    }
    if(String(post?.id)!==id)throw error('network');
    if(!publicPost(post))throw error('gone');
    if(withdrawn.has(v.id))throw error('gone');
    if(revision(v)>version(post.modified))throw error('network');
    const saved=supplied.get(v.id);
    let script=saved&&saved.modified===version(post.modified)?saved:null;
    if(!script)try{script=extract(post)}catch(e){
      if(e.code!=='empty')throw e;
      script={paragraphs:[],summary:[strip(post.title),strip(post.excerpt)].filter(Boolean),modified:version(post.modified)}
    }
    const value={...script,post};
    texts.set(v.id,{time:Date.now(),value});
    if(texts.size>10)texts.delete(texts.keys().next().value);
    const previous=known.get(v.id),wasGone=withdrawn.has(v.id);
    if((previous?.modified!==value.modified||withdrawn.has(v.id))&&apply(post)){
      persist();if(wasGone||previous?.modified&&previous.modified!==value.modified)emit(true)
    }
    return {...value,offline:false};
  }catch(e){
    if(e.code==='gone'){
      forget(v.id);persist();emit(true);throw e;
    }
    const cached=texts.get(v.id)?.value||supplied.get(v.id);
    const latest=revision(v);
    if(!withdrawn.has(v.id)&&cached&&(!latest||version(latest)===cached.modified))return {...cached,offline:true};
    throw error('network');
  }
}
function read(v){
  if(!/^wp-\d+$/.test(v?.id)||withdrawn.has(v.id))return Promise.reject(error('gone'));
  const cached=fresh(v);
  if(cached)return Promise.resolve({...cached,offline:false});
  if(!inflight.has(v.id))inflight.set(v.id,fetchText(v).finally(()=>inflight.delete(v.id)));
  return inflight.get(v.id);
}
async function resolve(id){
 if(!/^wp-[1-9]\d{0,9}$/.test(id))return false;
 if(known.has(id)&&!withdrawn.has(id))return true;
 const post=await request(id.slice(3),{_fields:fields});
 if('wp-'+post?.id!==id||apply(post)!==id)return false;
 persist();emit(!!synced);return true
}
// Promote only a selected and freshly verified recommendation. No background imports.
function accept(p){
 const key='wp-'+p.id,old=known.get(key);
 if(withdrawn.has(key)||old?.modified>version(p.modified))return false;
 if(old?.modified!==version(p.modified)){
  if(apply(p)!==key)return false;
  persist();
 }
 emit(!!synced);return true
}
w.RiniFeed={start,refresh,read,warm,extract,seed,resolve,accept,article,isGone:id=>withdrawn.has(id)};
})(window);
