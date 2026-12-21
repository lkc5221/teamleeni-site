'use strict';
const paths={
split:'M3 4h18v16H3ZM12 4v16',nodes:'M6 6h.1M18 6h.1M12 18h.1M8 6h8M7 8l4 8M17 8l-4 8M8.5 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M20.5 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M14.5 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
signal:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Zm-4 6v1a7 7 0 0 0 14 0v-1m-7 8v3M8 22h8',
rewind:'M8 1 5 5l4 2M5 5A9.5 9.5 0 1 1 2.7 14',advance:'m16 1 3 4-4 2m4-2a9.5 9.5 0 1 0 2.3 9',
pause:'M7 5h3v14H7zM14 5h3v14h-3z',restart:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
lines:'M4 5h16M4 10h16M4 15h16M4 20h10',broadcast:'M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M12 11a1 1 0 0 1 0 2 1 1 0 0 1 0-2',

map:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-5.4-3.6-2.2 5-5 2.2 2.2-5Z',
library:'M4 4v16M8 4v16m4-16v16m4-15 4 14',
academy:'m2 9 10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v7',
timeline:'M3 12a9 9 0 1 0 2-6L3 8m0-5v5h5m4-1v5l3 2',
space:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
volume:'M3 9h4l5-4v14l-5-4H3Zm13 0q3 3 0 6m3-9q6 6 0 12',
mute:'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',target:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 2v4m0 12v4M2 12h4m12 0h4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
mouse:'M5.5 9a6.5 6.5 0 1 1 13 0v6a6.5 6.5 0 1 1-13 0ZM12 7v3',
next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',close:'m6 6 12 12M18 6 6 18',
play:'M8 4v16l12-8Z',video:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM10 9l5 3-5 3Z',
article:'M6 3h10l4 4v14H5V3Zm9 0v5h5M9 12h7m-7 4h5',
podcast:'M3 14v-2a9 9 0 0 1 18 0v2M3 14a2 2 0 0 1 2-2h2v8H5a2 2 0 0 1-2-2ZM21 14a2 2 0 0 0-2-2h-2v8h2a2 2 0 0 0 2-2Z',
check:'m4 13 5 5L20 6',copy:'M8 8h13v13H8ZM3 16V3h13',filter:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8Zm5 10h4v4h-4Z',
link:'M14 4h6v6m0-6-9 9m8 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5',
spark:'M10 4Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 4ZM18 2v6m-3-3h6',
sort:'M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4'
};
function svg(s,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+((s==='play'||s==='pause')?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[s]+'"/></svg>'}
const safe=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const nav={map:'宇宙マップ',library:'ライブラリ',academy:'アカデミー',timeline:'タイムライン',space:'マイスペース'};
const types={lesson:'教育・入門',video:'動画',news:'ニュース',brief:'朝のブリーフィング',earnings:'決算分析',company:'企業分析',tech:'技術分析',sector:'セクター分析',economy:'経済指標',column:'コラム',report:'レポート',podcast:'ポッドキャスト'};
const courses=[
 ['半導体とHBM','GPUとメモリをつなぐ配線、チップを重ねる技術を学びます。',1,'media-1 wp-5566 media-2 wp-6825 wp-2939'],
 ['データセンターの仕組み','電気が届くまでと、熱が逃げるまでを追います。',3,'wp-4516 wp-5537 media-18 wp-5541 media-4'],
 ['米国株のはじめ方','市場と企業のお金の流れから、初めての注文まで。',8,'wp-3868 wp-4300 wp-5526 wp-1975'],
 ['決算ニュースの読み方','売上と利益の違いを押さえ、数字の時点と比較対象を確かめます。',7,'wp-6649 wp-6774 wp-6791'],
 ['ウエハーからパッケージまで','製造、検査、組み立てを短い3D動画で追います。',2,'wp-3809 media-10 media-11 media-5 media-6 media-7 media-8 media-9 media-12 media-13 media-14 media-15'],
 ['量子入門','量子の基礎と、量子コンピューターに冷却が必要な理由。',5,'media-34 media-35']
].map(([title,desc,image,list])=>({title,desc,image,ids:list.split(' ')}));
const originalCourses=courses.map(c=>c.ids.slice());
const atlas={hbm:'hbm',gpu:'chip',memory:'storage',fab:'fab',packaging:'chip',network:'net',datacenter:'dc',energy:'power',cooling:'cooling',cloud:'cloud',software:'software',security:'security',quantum:'quantum',robot:'auto'};
const atlasHome='https://atlas.sectoron.net/';
const atlasURL=key=>atlasHome+(Object.hasOwn(atlas,key)?'?theme='+atlas[key]:'?view=universe');
// Never interpret the origin as a URL. Only public, case-sensitive IDs are accepted.
const atlasOrigin=(()=>{
 const nodes={"chip":"半導体","fab":"半導体製造","hbm":"HBM","cxl":"CXL","pci":"PCIe","dc":"AIデータセンター","server":"AIサーバー","net":"ネットワーク","optics":"光通信","storage":"ストレージ","cloud":"クラウド","power":"電力インフラ","cooling":"冷却設備","software":"AIソフトウェア","security":"サイバーセキュリティ","voice":"音声AI","auto":"自動運転","drive":"NVIDIA DRIVE","quantum":"量子コンピューティング","NVDA":"","AMD":"","AVGO":"","MU":"","ALAB":"","MRVL":"","ARM":"","INTC":"","TSM":"","ASML":"","AMAT":"","LRCX":"","KLAC":"","SNPS":"","CRWV":"","SMCI":"","DELL":"","HPE":"","IREN":"","EQIX":"","ANET":"","CRDO":"","COHR":"","LITE":"","GLW":"","SNDK":"","WDC":"","NTAP":"","BE":"","VRT":"","CEG":"","VST":"","GEV":"","ETN":"","PWR":"","MOD":"","CARR":"","MSFT":"","AMZN":"","GOOGL":"","META":"","ORCL":"","NET":"","CRWD":"","PANW":"","OKTA":"","PLTR":"","NOW":"","SOUN":"","QCOM":"","IONQ":""};
 const q=new URLSearchParams(location.search),id=q.get('atlas');
 if(!q.get('id')||!Object.hasOwn(nodes,id))return '';
 const address=atlasHome+(nodes[id]?'?theme=':'?ticker=')+encodeURIComponent(id)+'&detail=1';
 return '<a class="km-atlas" href="'+safe(address)+'">'+svg('nodes',18)+'<span>ATLAS</span>'+safe(nodes[id]||id)+' のマップに戻る</a>'
})();
const ext=(url,text,cls='tag')=>'<a class="'+cls+'" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(text)+svg('link',15)+'</a>';
const btn=(ic,act,label)=>'<button class="icon" title="'+label+'" aria-label="'+label+'" data-action="'+act+'">'+svg(ic)+'</button>';
const localKey='sectoron.uni.1';
let user={saved:[],done:[],recent:[],music:true,answers:{}};
try{Object.assign(user,JSON.parse(localStorage.getItem(localKey)||'{}'))}catch{}
function save(){try{localStorage.setItem(localKey,JSON.stringify(user))}catch{notify('このブラウザには記録を保存できません')}}
let items=[],social=[],ids={},state={},toastId,reverse=false,personal='saved',activeDetail='',modalStack=[],libraryPage=24;
const dialog=$('#modal'),sheet=$('#sheet'),pages=$('#pages'),drawer=$('#drawer'),music=$('#bgm');
const initial={page:'map',sector:'',topic:'',type:'',q:'',course:'',id:''};
function notify(txt){let msg=$('#msg');msg.textContent=txt;msg.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>msg.classList.remove('show'),2400)}
function linkState(obj){
 let url=new URL(location.href);url.search='';url.hash='';
 Object.keys(initial).forEach(k=>{if(obj[k]!==initial[k]&&obj[k]!=null)url.searchParams.set(k,obj[k])});return url
}
function readState(){
 let s={...initial},q=new URLSearchParams(location.search);
 for(let k in s)if(q.has(k))s[k]=q.get(k);
 if(!Object.hasOwn(nav,s.page))s.page='map';
 if(!Object.hasOwn(types,s.type))s.type='';
 if(!Object.hasOwn(topics,s.topic))s.topic='';
 if(!sectors.some(x=>x.id===s.sector))s.sector='';
 if(s.topic&&s.page==='map')s.sector=sectorFor(s.topic).id;
 if(!/^[0-5]$/.test(s.course))s.course='';
 if(!Object.hasOwn(ids,s.id)&&!/^wp-[1-9]\d{0,9}$/.test(s.id))s.id='';
 return s
}
function go(change,replace=false){
 if(!ready)return;
 let before=state;
 state={...state,id:'',...change};if(dialog.open)dialog.close();
 history[replace?'replaceState':'pushState'](null,'',linkState(state));
 render(before)
}
function page(page){go({...initial,page})}
function sectorFor(key){return sectors.find(x=>x.topics.includes(key))||sectors[0]}
function matching(sector,topic='',type='',query=''){
 const sec=sectors.find(x=>x.id===sector);
 const words=query.trim().toLowerCase().normalize('NFKC').split(/\s+/).filter(Boolean);
 return items.filter(v=>(!type||v.type===type)&&(!topic||v.topics.includes(topic))&&(!sec||sec.topics.some(t=>v.topics.includes(t)))&&(!words.length||words.every(w=>[v.title,v.desc,types[v.type],...v.topics.map(t=>topics[t]),...v.topics].join(' ').toLowerCase().normalize('NFKC').includes(w))))
}
function results(){let a=matching(state.sector,state.topic,state.type,state.q);return reverse?a.reverse():a}
const displayDate=x=>x.replaceAll('-','.');
const ico=v=>({video:'video',podcast:'podcast',lesson:'academy'})[v.type]||'article';
function badge(v){return '<span class="kind" style="--tone:'+sectorFor(v.topics[0]).color+'">'+svg(ico(v),16)+types[v.type]+(v.duration?'　'+v.duration:'')+'</span>'}
function saveBtn(v){
 const on=user.saved.includes(v.id),text=on?'保存を解除':'保存';
 return '<button class="save icon" data-save="'+v.id+'" title="'+text+'" aria-label="'+text+'" aria-pressed="'+on+'">'+svg('space',19)+'</button>'
}
function card(v,compact=false,idx=0){
 let done=user.done.includes(v.id);
 return '<article class="entry'+(compact?' compact':'')+'"><button class="item" data-item="'+v.id+'">'+(idx?'<span class="num">'+(done?svg('check'):String(idx).padStart(2,'0'))+'</span>':'')+'<span class="text"><span class="meta">'+badge(v)+'<time>'+displayDate(v.date)+'</time>'+(done&&!idx?'<i class="success">完了</i>':'')+'</span><b>'+safe(v.title)+'</b>'+(!compact?'<span class="desc">'+safe(v.desc)+'</span>':'')+'</span></button>'+saveBtn(v)+'</article>'
}
function empty(msg='一致するコンテンツがありません。'){return '<div class="empty">'+svg('search',28)+'<p>'+msg+'</p><button class="tag" data-action="resetList">一覧を見る</button></div>'}
function select(k,vals,title,selected){
 return '<label class="select">'+svg(k==='type'?'filter':'map',17)+'<select data-field="'+k+'" aria-label="'+title+'"><option value="">'+title+'</option>'+Object.entries(vals).map(([v,t])=>'<option value="'+v+'" '+(v===selected?'selected':'')+'>'+t+'</option>').join('')+'</select>'+svg('down',15)+'</label>'
}
function setSelect(box){
 box.querySelectorAll('[data-field]').forEach(x=>x.onchange=()=>{go({[x.dataset.field]:x.value,...(x.dataset.field==='topic'?{sector:''}:{})})})
}
function daily(){
 const picks=['media-2','media-4','media-1','media-18','media-19','media-12','media-20'];
 const idx=((Math.floor((Date.now()+32400000)/86400000)-Math.floor(Date.UTC(2026,11,21)/86400000))%picks.length+7)%picks.length;
 let v=ids[picks[idx]];
 $('#daily').innerHTML='<span class="miniPlay">'+svg('play',17)+'</span><span class="dailyText"><small>今日のショート動画　'+v.duration+'</small><b>'+safe(v.title.split('｜')[0])+'</b></span>'+svg('next',17);
 $('#daily').onclick=()=>detail(v.id)
}
function render(before={}){
 let map=state.page==='map';pages.hidden=map;$('#universe').hidden=!map;
 $$('nav button').forEach(b=>b.ariaPressed=String(b.dataset.nav===state.page));
 if(map){
 const sec=sectors.find(s=>s.id===state.sector);
 if(sec){
 $('#mapTitle').innerHTML='<button class="glass back" data-action="overview">'+svg('prev',17)+'宇宙マップ</button>';
 openDrawer()
 }else{
 drawer.hidden=true;drawer.classList.remove('big');
 $('#mapTitle').innerHTML='<p class="kicker">TOPIC EXPLORER</p><h1>分野から探す</h1><p class="caption">8 分野 <em></em> '+items.length+' コンテンツ</p>'
 }
 $('#daily').hidden=!!sec;$('#sky').classList.toggle('inside',!!sec);
 if(before.sector!==state.sector||before.page!=='map')orbit.home();
 orbit.resize();orbit.build(before.sector!==state.sector);
 }else{
 pages.scrollTop=0;
 if(state.page==='academy')academy();
 if(state.page==='timeline'||state.page==='library'){libraryPage=24;library()}
 if(state.page==='space')mySpace()
 }
 if(state.id){
   const route=state;
   if(ids[route.id])detail(route.id);
   else {
     notify('記事を読み込んでいます…');
     RiniFeed.resolve(route.id).then(ok=>{
       if(state!==route||dialog.open)return;
       if(!ok||!ids[route.id])throw Error();
       $('#msg').classList.remove('show');detail(route.id)
     }).catch(()=>{if(state===route&&!dialog.open){notify('記事を開けません。公開状態または接続をご確認ください。');state.id='';history.replaceState(null,'',linkState(state))}})
   }
 }
}
function setDrawerSize(big){
 drawer.classList.toggle('big',big);
 const b=$('#grow');if(b){b.ariaExpanded=String(big);b.ariaLabel=big?'詳細を縮小':'詳細を拡大'}
}
function openDrawer(big=!!(state.topic||state.type)){
 let sec=sectors.find(s=>s.id===state.sector);if(!sec)return;
 drawer.hidden=false;drawer.classList.remove('big');
 let posts=results();
 let feat=posts.find(x=>x.quiz&&x.topics[0]===state.topic)||posts.find(x=>x.type==='lesson');
 if(feat&&!state.type)posts=[feat,...posts.filter(x=>x!==feat)];
 drawer.innerHTML='<div class="bar"><button data-action="grow" id="grow" class="icon" aria-label="詳細を拡大">'+svg('down')+'</button><h2>'+sec.name+'</h2>'+btn('close','hide','閉じる')+'</div>'+
 '<div class="tags">'+['',...sec.topics].map(k=>'<button class="tag" data-topic="'+k+'" aria-pressed="'+(k===state.topic)+'">'+(topics[k]||'すべて')+'</button>').join('')+'</div>'+
 '<div class="row filters">'+select('type',types,'全形式',state.type)+'<button class="quiet" data-action="timeline">'+svg('timeline',17)+'時系列</button><span>'+posts.length+' 件</span></div>'+
 '<div class="list">'+(posts.length?posts.map(x=>card(x,true)).join(''):empty())+'</div><div class="tags">'+ext(atlasURL(state.topic||sec.topics[0]),'ATLASで企業を探す')+'</div>';
 setDrawerSize(big);drawer.scrollTop=0;setSelect(drawer);
 const tag=drawer.querySelector('.tag[aria-pressed=true]');if(tag)tag.parentNode.scrollLeft=tag.offsetLeft-30
}
function pageHeader(en,jp,sub){return '<div class="pageTop"><p class="kicker">'+en+'</p><h1>'+jp+'</h1><p class="caption">'+sub+'</p></div>'}
function library(){
 const tl=state.page==='timeline';let title=tl?'タイムライン':'ライブラリ';
 pages.innerHTML='<section class="wrap">'+pageHeader(tl?'TIMELINE':'LIBRARY',title,tl?'発表や解説を、公開日の順にたどる。':'テーマ、形式、キーワードを組み合わせて探せます。')+
 '<div class="filters"><label class="input">'+svg('search',18)+'<input id="filterQ" type="search" placeholder="記事、企業名、キーワード" aria-label="キーワード" value="'+safe(state.q)+'"></label>'+
 select('topic',topics,'全テーマ',state.topic)+select('type',types,'全形式',state.type)+'<button class="tag" data-action="sort">'+svg('sort',16)+(reverse?'古い順':'新しい順')+'</button></div>'+
 '<div class="rn-feed"><span data-sync>'+safe(Studio.sync)+'</span><button data-action="update">新着を確認</button></div><div id="listing"></div></section>';
 setSelect(pages);$('#filterQ').oninput=e=>{state.q=e.target.value;libraryPage=24;history.replaceState(null,'',linkState(state));listPosts()};listPosts()
}
function listPosts(){
 let list=results(),tl=state.page==='timeline',out='',prev='';
 out='<div class="summary"><span>'+(sectors.find(x=>x.id===state.sector)?.name||'')+'　'+list.length+' 件</span><button class="quiet" data-action="clear">条件をクリア</button><button class="quiet" data-action="'+(tl?'library':'timeline')+'">'+svg(tl?'library':'timeline',17)+(tl?'一覧で見る':'時系列で見る')+'</button></div>';
 if(!list.length)out+=empty();else if(tl){
 out+='<div class="dates">';
 list.slice(0,libraryPage).forEach(v=>{if(v.date!==prev){if(prev)out+='</div>';out+='<div class="day"><h3>'+displayDate(v.date)+'</h3>';prev=v.date}out+=card(v,true)});
 out+='</div></div>'
 }else out+='<div class="grid">'+list.slice(0,libraryPage).map(v=>card(v)).join('')+'</div>';
 if(list.length>libraryPage)out+='<button class="more tag" data-action="more">さらに表示 '+svg('down')+'</button>';
 $('#listing').innerHTML=out
}
function academy(){
 let c=courses[state.course];
 if(!c){
 pages.innerHTML='<section class="wrap">'+pageHeader('ACADEMY','アカデミー','短い動画から始めて、図解とクイズで確かめる。')+
 '<div class="courses">'+courses.map((c,i)=>{
 let n=c.ids.filter(id=>user.done.includes(id)).length;
 return '<button class="course" data-course="'+i+'" style="--tone:'+sectors[c.image-1].color+';--planet:url(img/'+c.image+'.webp)"><span class="cnum">COURSE　0'+(i+1)+'</span><strong>'+c.title+'</strong><span class="desc">'+c.desc+'</span><span class="pct">'+n+' / '+c.ids.length+' 完了</span><progress max="'+c.ids.length+'" value="'+n+'"></progress></button>'
 }).join('')+'</div><div class="tags">'+ext('https://sectoron.net/learn/','SECTORONで学ぶ')+'</div></section>';return
 }
 if(!c.ids.length){pages.innerHTML='<section class="wrap">'+empty('現在、公開中のレッスンはありません。')+'</section>';return}
 let next=c.ids.find(id=>!user.done.includes(id));
 pages.innerHTML='<section class="wrap thin"><button class="quiet" data-nav="academy">'+svg('prev',16)+'コース一覧</button>'+pageHeader('COURSE　0'+(+state.course+1),c.title,c.desc)+
 '<div class="summary"><span>'+c.ids.filter(id=>user.done.includes(id)).length+' / '+c.ids.length+' 完了</span><button class="primary" data-item="'+(next||c.ids[0])+'">'+(next?(next===c.ids[0]?'学習を始める':'続きから学ぶ'):'復習する')+'</button></div><div class="list">'+c.ids.map((id,i)=>card(ids[id],true,i+1)).join('')+'</div></section>'
}
function mySpace(){
 let a=user[personal].filter(k=>ids[k]),sectorsSeen=sectors.filter(s=>matching(s.id).some(v=>user.done.includes(v.id)));
 pages.innerHTML='<section class="wrap">'+pageHeader('MY SPACE','マイスペース','このブラウザだけに保存された記録です。') +Studio.controls()+'<div class="progressMap">'+sectors.map(s=>{
 let count=matching(s.id).filter(v=>user.done.includes(v.id)).length;
 return '<button data-planet="'+s.id+'" class="'+(count?'lit':'')+'"><img src="img/'+s.image+'.webp" alt=""><span>'+s.name+'</span><small>'+count+' 件完了</small></button>'}).join('')+'</div><h3>'+sectorsSeen.length+' / 8 分野を学習</h3>'+
 '<div class="tags">'+Object.entries({saved:'保存済み',done:'完了',recent:'最近開いた項目'}).map(([k,t])=>'<button class="tag" data-tab="'+k+'" aria-pressed="'+(personal===k)+'">'+t+'　'+user[k].filter(x=>ids[x]).length+'</button>').join('')+'</div>'+
 (a.length?'<div class="grid">'+a.map(k=>card(ids[k])).join('')+'</div>':empty(personal==='saved'?'気になる記事や動画に、しおりを付けてみましょう。':'記録はまだありません。'))+'</section>'
}
function toggleSave(k){
 if(!ids[k]&&!KCore.adopt(k))return;
 let on=user.saved.includes(k);user.saved=on?user.saved.filter(x=>x!==k):[k,...user.saved];save();
 $$('[data-save="'+k+'"]').forEach(b=>b.outerHTML=saveBtn(ids[k]));
 if(state.page==='space')mySpace();
 if(dialog.open){const x=$('#saveText');if(x)x.textContent=on?'保存を解除しました':'マイスペースに保存しました'}else notify(on?'保存を解除しました':'マイスペースに保存しました')
}
function bar(title,extra=''){return '<div class="bar">'+(modalStack.length?btn('prev','previous','詳細に戻る'):'')+'<h3>'+title+'</h3>'+extra+btn('close','dismiss','閉じる')+'</div>'}
function show(html,reading=false){
 KReader.leave();
 dialog.classList.toggle('knowledge',reading);
 Studio.reset();
 const oldPlayer=sheet.querySelector('audio,video');
 if(oldPlayer){oldPlayer.onpause=oldPlayer.onerror=null;oldPlayer.pause()}
 sheet.innerHTML=html;dialog.classList.toggle('broadcast',!!$('#rn-studio'));
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;dialog.setAttribute('aria-label',sheet.querySelector('h2')?.textContent||'SECTORON UNIVERSE');
 audioState();
}
function quiz(v){
 let q=v.quiz;if(!q)return '';
 let a=user.answers[v.id],answered=Number.isInteger(a),ok=q.correct===a;
 return '<h3>理解度チェック</h3><section class="quiz"><b>'+safe(q.q)+'</b>'+q.opts.map((o,i)=>'<button data-answer="'+i+'" class="answer '+(a===i?ok?'yes':'no':'')+'">'+String.fromCharCode(i+65)+'　'+safe(o)+'</button>').join('')+
 (answered?'<p aria-live="polite">'+(ok?'正解です。'+safe(q.why):'もう一度考えてみましょう。')+'</p>':'')+'</section>'
}
function mediaBlock(url,id){
 if(!url)return '';
 const video=url.endsWith('.mp4');
 return '<div class="player">'+(video?'<video controls playsinline preload="none" src="'+safe(url)+'"></video><button class="startVideo" data-action="start">'+svg('play',31)+'<span>動画を再生</span></button>':'<audio controls preload="none" src="'+safe(url)+'"></audio>')+
 '<p class="error" hidden>ここでは再生できません。'+ext(url,'ファイルを開く','inline')+' または下のリンクからご覧ください。</p></div>'
}
function detail(k,back=false){
 let v=ids[k];if(!v)return;
 if(state.id&&k!==state.id){state.id=k;history.replaceState(null,'',linkState(state))}
 if(!back&&activeDetail&&activeDetail!==k){modalStack.push(activeDetail);if(modalStack.length>40)modalStack.shift()}
 activeDetail=k;
 user.recent=[k,...user.recent.filter(x=>x!==k)].slice(0,60);save();
 let raw=/\.(mp4|mp3)$/.test(v.url),done=user.done.includes(k),links=v.links||[],next=null;
 let c=state.page==='academy'?courses[state.course]:null;
 if(c&&c.ids.includes(k))next=c.ids[c.ids.indexOf(k)+1];
 let key=state.topic&&v.topics.includes(state.topic)?state.topic:v.topics[0];
 const heading=v.type==='lesson'?'レッスンを読む':v.type==='video'?'YouTubeで見る':'記事を読む';
 let mainLink=raw?links.find(x=>x.name==='SECTORON')?.url:v.url;
 const studio=Studio.html(v);
 const foot='<div class="pad">'+(Studio.isPost(v)?'':'<p>'+safe(v.desc)+'</p>')+
 (KExtract.yt(v.url)?KReader.player(v.url,v.title):'')+
 mediaBlock(raw?v.url:v.clip||v.audio,k)+
 '<div class="tags mainLinks">'+(mainLink?ext(mainLink,heading,'primary'):'')+'<button class="tag '+(done?'done':'')+'" id="done" data-action="done">'+svg('check',17)+(done?'完了済み':'完了にする')+'</button></div>'+
 (next?'<button class="nextLesson" data-item="'+next+'">次のレッスン　'+safe(ids[next].title.split('｜')[0])+svg('next',16)+'</button>':'')+
 (links.some(x=>x.name!=='SECTORON'&&x.url!==mainLink)?'<h3>SNSで見る</h3><div class="tags">'+links.filter(x=>x.name!=='SECTORON'&&x.url!==mainLink).map(x=>ext(x.url,x.name)).join('')+'</div>':'')+
 '<div id="quiz">'+quiz(v)+'</div>'+
 '<h3>このテーマを探る</h3><div class="tags">'+v.topics.map(t=>'<button class="tag" data-explore="'+t+'">'+svg('map',16)+topics[t]+'</button>').join('')+
 '<button class="tag" data-time="'+key+'">'+svg('timeline',16)+'時系列</button>'+ext(atlasURL(key),'ATLASで企業を探す')+'</div>'+
 '<div id="km-recommendations"></div></div>';
 show(KReader.wrap(v,studio,foot),true);
 if(studio)Studio.open(v);
 KReader.mount(v,back);
 let media=sheet.querySelector('.player audio,.player video');
 if(media){
 media.onplay=()=>{Studio.pauseMedia();music.pause();sheet.querySelector('.startVideo')?.remove();reflectAudio()};
 media.onpause=audioState;media.onended=audioState;media.onerror=()=>{$('.error').hidden=false;$('.startVideo')?.remove();audioState()}
 }
}
function search(){
 show(bar('コンテンツを検索')+'<div class="pad"><label class="input">'+svg('search')+'<input type="search" id="q" aria-label="検索キーワード" placeholder="HBM、NVIDIA、決算…" autocomplete="off"></label>'+
 '<div class="tags">'+['HBM','GPU','マイクロン','量子','決算'].map(t=>'<button class="tag" data-word="'+t+'">'+t+'</button>').join('')+'</div><div id="found"></div></div>');
 let q=$('#q');q.oninput=()=>{
 let arr=matching('','','',q.value);
 $('#found').innerHTML='<div class="summary">'+arr.length+' 件'+(arr.length?'<button class="quiet" data-action="showResults">一覧で見る</button>':'')+'</div><div class="list">'+(arr.length?arr.slice(0,15).map(v=>card(v,true)).join(''):empty())+'</div>'
 };q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go({...initial,page:'library',q:q.value})};
 q.oninput();q.focus()
}
function help(){
 show(bar('UNIVERSE の歩き方')+'<div class="pad"><h2>気になる惑星から始めよう</h2><p>記事を開くと関連マップに切り替わります。点にカーソルを重ねるかタップして、関係と内容を確認できます。左右の境界線をドラッグして幅を変更、ダブルクリックで元に戻せます。スマートフォンは「関連マップ」と「本文」を切り替えます。</p><p>惑星を選ぶと、テーマと関連コンテンツが開きます。中央の太陽は全件のライブラリです。ドラッグで回転、ピンチまたはホイールでズーム。2Dではドラッグで移動できます。</p><h3>初めての方へ</h3><p>「半導体」から「HBM」を選び、動画や図解を開いてみましょう。しおりと完了の記録はこのブラウザに残ります。</p><div class="tags"><button class="primary" data-explore="hbm">HBMを探す</button><button class="tag" data-nav="academy">アカデミー</button></div>'+(Studio.enabled?'<h3>Leenieと聞く</h3><p>上部の LIVE から収録版へ。記事を開いたら「要約」か「全文」を選んで再生します。標準の長さはマイスペースから変更できます。音声操作を使うと、再生前と読み終えた時に声で答えられます。質問は記事中の言葉で探せます。</p>':'')+'<h3>SECTORON 公式チャンネル</h3><div class="tags">'+social.map(x=>ext(x.url,x.name)).join('')+'</div><div class="tags">'+ext('https://sectoron.net/','SECTORON')+ext(atlasHome,'ATLAS')+ext('https://pocket.sectoron.net/','Pocket')+'</div><hr><p class="foot">公開記事を起動時と表示中約5分ごとに確認します。教育コースは編集部が選定します。掲載日は記事・メディアの公開日を基準とし、SNSの投稿日と異なる場合があります。動画・音声は再生時に読み込みます。<br>音楽　Orbit in Amber · SECTORON UNIVERSE</p></div>')
}
function reflectAudio(){
 const b=$('#sound');let on=!music.paused;
 b.innerHTML=svg(on?'volume':'mute');b.title=b.ariaLabel=on?'BGMを停止':user.music?'BGMを再生':'BGMをオン';b.ariaPressed=String(on)
}
// The background track is mastered at its playback level by tools/score.py.
function audioState(){
 const playing=$$('#sheet audio,#sheet video').find(m=>!m.paused);
 if(Studio.busy||sheet.querySelector('.km-movie iframe')||!user.music||document.hidden||playing&&!playing.paused||navigator.connection?.saveData&&!unlocked)music.pause();
 else if(unlocked||music.readyState)music.play().then(reflectAudio).catch(reflectAudio);
 reflectAudio()
}
let unlocked=false;
function firstAction(e){
 if(unlocked||e.target.closest('#sound,.player,#tune,#rn-studio,#modal')||navigator.connection?.saveData)return;
 unlocked=true;audioState()
}
document.addEventListener('pointerup',firstAction);
document.addEventListener('visibilitychange',audioState);
$('#sound').onclick=()=>{
 const playing=sheet.querySelector('video,audio');
 unlocked=true;user.music=music.paused;
 if(user.music&&playing&&!playing.paused)playing.pause();
 save();audioState()
};
dialog.addEventListener('close',()=>{if(dialog.open)return;KReader.leave(true);Studio.reset();if(activeDetail&&state.page==='space'){let y=pages.scrollTop;mySpace();pages.scrollTop=y}activeDetail='';modalStack=[];sheet.replaceChildren();if(state.id){state.id='';history.replaceState(null,'',linkState(state))}audioState();orbit.paint()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function refreshProgress(){
 if(state.page==='space')mySpace();
 if(state.page==='academy'){let y=pages.scrollTop;academy();pages.scrollTop=y}
 if(state.page==='map'){if(!drawer.hidden){let y=drawer.scrollTop;openDrawer(drawer.classList.contains('big'));drawer.scrollTop=y}orbit.build(false)}
 if(['library','timeline'].includes(state.page))listPosts()
}
const actions={
 update:async()=>{const ok=await RiniFeed.refresh();notify(ok?'新着を確認しました':'保存中の一覧を表示しています')},
 overview:()=>page('map'),hide:()=>{drawer.hidden=true;drawer.classList.remove('big');orbit.resize()},
 grow:()=>setDrawerSize(!drawer.classList.contains('big')),dismiss:()=>dialog.close(),
 timeline:()=>go({page:'timeline'}),library:()=>go({page:'library'}),resetList:()=>page('library'),
 clear:()=>go({...initial,page:state.page}),sort:()=>{reverse=!reverse;library()},
 more:()=>{libraryPage+=24;listPosts()},previous:()=>detail(modalStack.pop(),true),
 showResults:()=>go({...initial,page:'library',q:$('#q').value}),
 start:()=>sheet.querySelector('.player video').play().catch(()=>{$('.error').hidden=false;$('.startVideo')?.remove()}),
 done:()=>{
 const id=activeDetail,was=user.done.includes(id);
 user.done=was?user.done.filter(x=>x!==id):[id,...user.done];save();
 $('#done').classList.toggle('done',!was);$('#done').innerHTML=svg('check',17)+(was?'完了にする':'完了済み');refreshProgress()
 },
 share:async()=>{
 const url=linkState({...initial,id:activeDetail}).href;
 const status=$('#saveText');if(!status)return;
 try{await navigator.clipboard.writeText(url);status.textContent='リンクをコピーしました'}catch{if(!status.isConnected)return;status.innerHTML='<input readonly value="'+safe(url)+'">';$('#saveText input').select()}
 }
};
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||!ready)return;let d=b.dataset;
 if(d.action)actions[d.action]();
 else if(d.nav)page(d.nav);
 else if('topic' in d)go({topic:d.topic,type:''});
 else if(d.save)toggleSave(d.save);
 else if(d.item)detail(d.item);
 else if('course' in d)go({course:d.course});
 else if(d.tab){personal=d.tab;mySpace()}
 else if(d.explore)go({...initial,sector:sectorFor(d.explore).id,topic:d.explore});
 else if(d.time)go({...initial,page:'timeline',topic:d.time});
 else if(d.planet)go({...initial,sector:d.planet});
 else if('answer' in d){user.answers[activeDetail]=+d.answer;save();$('#quiz').innerHTML=quiz(ids[activeDetail])}
 else if(d.word){$('#q').value=d.word;$('#q').oninput()}
});
window.addEventListener('popstate',()=>{if(dialog.open)dialog.close();let before=state;state=readState();render(before)});
document.addEventListener('keydown',e=>{
 if(!ready||dialog.open||['INPUT','SELECT'].includes(e.target.tagName)||e.metaKey||e.ctrlKey)return;
 if(e.key==='/'){e.preventDefault();search()}
 if(e.key==='Escape'&&state.page==='map'&&state.sector)page('map')
});
function mergeLive(feed,label){
 const changed=items.length!==feed.length||feed.some((v,i)=>items[i]?.id!==v.id||items[i]?.modified!==v.modified);
 items=feed;ids=Object.fromEntries(items.map(v=>[v.id,v]));
 courses.forEach((c,i)=>c.ids=originalCourses[i].filter(id=>ids[id]));
 modalStack=modalStack.filter(id=>ids[id]);
 Studio.update(label);KReader.sync();
 if(!ready||!changed)return;
 if(state.page==='map'){
   if(!state.sector){const caption=$('#mapTitle .caption');if(caption)caption.innerHTML='8 分野 <em></em> '+items.length+' コンテンツ'}
   if(!drawer.hidden){let y=drawer.scrollTop;openDrawer(drawer.classList.contains('big'));drawer.scrollTop=y}
   orbit.build(false)
 }else{
   const y=pages.scrollTop;
   if(state.page==='library'||state.page==='timeline')listPosts();
   else if(state.page==='academy')academy();
   else if(state.page==='space')mySpace();
   pages.scrollTop=y
 }
 if($('#q'))$('#q').oninput()
}
function prepareReading(){
 const target='button[data-item],#tune';
 let timer;
 const cancel=()=>clearTimeout(timer);
 function queue(e){
   const b=e.target.closest?.(target);
   if(!b||b.disabled||document.hidden||e.type==='pointerover'&&e.pointerType==='touch')return;
   if(b.contains(e.relatedTarget))return;
   cancel();
   const net=navigator.connection;
   if(net?.saveData||/2g/.test(net?.effectiveType||''))return;
   const prepare=()=>{
     const v=b.id==='tune'?(ids['wp-6825']||Studio.latest()):ids[b.dataset.item];
     if(!b.isConnected||!/^wp-\d+$/.test(v?.id)||RiniFeed.isGone(v.id))return;
     KLinks.backup(v);RiniFeed.warm?.(v)
   };
   if(e.type==='pointerdown'){if(e.button===0)prepare()}
   else timer=setTimeout(prepare,240)
 }
 for(const type of ['pointerover','focusin','pointerdown'])document.addEventListener(type,queue,{passive:true});
 for(const type of ['pointerout','focusout'])document.addEventListener(type,e=>{
   const b=e.target.closest?.(target);if(b&&!b.contains(e.relatedTarget))cancel()
 },{passive:true});
 document.addEventListener('visibilitychange',cancel)
}
async function init(){
 $('nav').innerHTML=Object.entries(nav).map(([k,t])=>'<button data-nav="'+k+'">'+svg(k,20)+'<span>'+t+'</span></button>').join('');
 $$('[data-ico]').forEach(b=>b.innerHTML=svg(b.dataset.ico,21));reflectAudio();
 KReader.setup();
 const [r,extra]=await Promise.all([fetch('library.json'),KLinks.load()]);if(!r.ok)throw Error('library');({items,social}=await r.json());
 items=items.concat(extra.filter(Boolean)).sort((a,b)=>b.date.localeCompare(a.date));
 ids=Object.fromEntries(items.map(v=>[v.id,v]));
 state=readState();
 $('#search').onclick=search;$('#help').onclick=help;$('#home').onclick=()=>page('map');
 $('#tune .tuneIcon').innerHTML=svg('signal',18);
 if(Studio.enabled)$('#tune').onclick=()=>{KReader.live();detail(ids['wp-6825']?'wp-6825':Studio.latest()?.id)};
 RiniFeed.seed(RiniLibrary);
 prepareReading();
 daily();orbit.mode(false);
 RiniFeed.start(items,mergeLive).catch(()=>Studio.update('更新待ち · 収録版'));
 ready=true;render()
}
init().catch(err=>{console.error(err);$('#mapTitle').innerHTML='<p>読み込みに失敗しました。</p><button class="primary" onclick="location.reload()">再読み込み</button>'});
