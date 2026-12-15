'use strict';
const $=id=>document.getElementById(id);
const set=(id,v)=>{$(id).textContent=v};
const {parse,compute}=ShareMath;
const key='teamleeni.sharefit.v1';
const fmt=n=>n.toLocaleString('en-US');
const yen=n=>'¥'+fmt(n);
function decimal(n,places=4,min=2){
 const factor=10n**BigInt(places);
 const part=String(n%factor).padStart(places,'0').replace(/0+$/,'').padEnd(min,'0');
 return fmt(n/factor)+(part?'.'+part:'');
}
const rateText=n=>'¥'+decimal(n);
const defaults={cash:'100,000',qty:'5',ticker:'NVDA',price:'',rate:'150.00',fee:'0',reserve:'0',ticker1:'',ticker2:'',price1:'',price2:''};
const amounts=[10000,50000,100000,500000],counts=[1,5,10,50];
const query=new URL(location.href);
let locale=query.searchParams.get('lang')||'ja';
if(!Object.hasOwn(words,locale))locale='ja';
let t=words[locale],reverse=false,range=[120,180],saveError=false;

// Each row owns its request version. Typing a price invalidates any in-flight
// lookup, including a request started from the other view of the first row.
const quoteRows=Array.from({length:3},()=>({revision:0,auto:false,state:'idle',quote:null,symbol:'',timer:0}));
const tickerField=i=>$('ticker'+(i||''));
const priceField=i=>$('price'+(i||''));
const symbolOf=i=>ShareQuotes.normalize(tickerField(i).value);
function mountQuotes(){
 for(const suffix of ['','Main','1','2']){
  const i=Number(suffix)||0;
  const block=document.createElement('div');
  block.className='quote';
  block.innerHTML='<span role="status" id="feed'+suffix+'"></span><button type="button" id="get'+suffix+'"><svg aria-hidden="true"><use href="#reset"/></svg><span></span></button>';
  $('ticker'+suffix).closest('.pair').after(block);
  $('ticker'+suffix).placeholder='—';
  $('ticker'+suffix).addEventListener('focus',e=>e.target.select());
  $('ticker'+suffix).autocapitalize='characters';
  $('ticker'+suffix).spellcheck=false;
  $('price'+suffix).setAttribute('aria-describedby','feed'+suffix);
  $('get'+suffix).onclick=()=>beginQuote(i,0,true);
  for(const name of ['ticker','price']){
   const field=$(name+suffix);
   field.addEventListener('input',()=>{
    if(suffix==='Main')$(name).value=field.value;
    if(name==='ticker'){
     if(symbolOf(i)!==quoteRows[i].symbol)beginQuote(i,430);
    }else{
     const row=quoteRows[i];
     cancelQuote(row);row.auto=false;row.state=priceField(i).value?'manual':'idle';
    }
    render();
   });
  }
  $('ticker'+suffix).addEventListener('blur',()=>{
   const sym=symbolOf(i);
   if(ShareQuotes.valid(sym))$('ticker'+suffix).value=tickerField(i).value=sym;
  });
  $('ticker'+suffix).addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
 }
}
function cancelQuote(row){
 clearTimeout(row.timer);row.revision++;
}
function beginQuote(i,delay=0,force=false){
 const row=quoteRows[i],sym=symbolOf(i);
 cancelQuote(row);
 const rev=row.revision;
 const keepManual=force&&!row.auto&&sym===row.symbol&&!!parse('price',priceField(i).value);
 row.symbol=sym;row.auto=!!sym&&!keepManual;row.quote=null;
 row.state=!sym?'idle':ShareQuotes.valid(sym)?'loading':'missing';
 if(!keepManual){priceField(i).value='';if(i===0)$('priceMain').value=''}
 if(force)render();
 if(row.state!=='loading')return;
 row.timer=setTimeout(async()=>{
  try{
   const q=await ShareQuotes.lookup(sym,force);
   if(row.revision!==rev||symbolOf(i)!==sym)return;
   row.auto=true;row.state='ready';row.quote=q;
   priceField(i).value=q.price;
   if(i===0)$('priceMain').value=q.price;
  }catch(e){
   if(row.revision!==rev)return;
   row.state=keepManual?'kept':['missing','stale'].includes(e.message)?e.message:'failed';
  }
  render();
 },delay);
}
function restoreQuotes(saved){
 quoteRows.forEach((row,i)=>{
  cancelQuote(row);row.symbol=symbolOf(i);row.quote=null;
  const manual=saved.autoClose?.[i]===false||(!saved.autoClose&&!!saved['price'+(i||'')]);
  if(row.symbol&&!manual)beginQuote(i);
  else{row.auto=false;row.state=priceField(i).value?'manual':'idle'}
 });
}
function showQuotes(){
 for(const suffix of ['','Main','1','2']){
  const i=Number(suffix)||0,row=quoteRows[i],sym=row.symbol;
  const box=$('feed'+suffix),button=$('get'+suffix),state=row.state,q=row.quote;
  const msg=t.quote;
  box.parentElement.hidden=suffix!==''&&!sym&&!priceField(i).value;
  box.parentElement.dataset.state=state==='ready'&&q?.delayed?'delayed':state;
  const automatic=state==='ready';
  const active=automatic||state==='loading';
  button.hidden=!sym||!ShareQuotes.valid(sym);
  button.disabled=state==='loading';
  button.lastElementChild.textContent=active?msg.update:state==='manual'?msg.apply:msg.retry;
  button.setAttribute('aria-label',sym+' · '+button.lastElementChild.textContent);
  if(automatic){
   box.textContent=q.date+' '+msg.close+(q.delayed?' · '+msg.older:'');
  }else box.textContent=msg[state];
  const field=$('price'+suffix);
  field.placeholder=state==='loading'?'…':t.newPrice;
  field.setAttribute('aria-busy',String(state==='loading'));
 }
}
function refreshDue(){
 if(document.hidden)return;
 const latest=ShareQuotes.sessions(Date.now())[0];
 let changed=false;
 quoteRows.forEach((row,i)=>{
  if(!row.auto||row.state==='loading'||row.quote?.date===latest)return;
  if(row.state==='missing')return;
  beginQuote(i);changed=true;
 });
 if(changed)render();
}

function translate(){
 document.documentElement.lang=locale;
 document.title=t.title+' | ShareFit · Team LeeNi Lab';
 $('language').value=locale;
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);
 document.querySelectorAll('[data-label]').forEach(n=>n.setAttribute('aria-label',t[n.dataset.label]));
 $('guide').setAttribute('aria-label',t.guide);
 $('restore').setAttribute('aria-label',t.reset);
 document.querySelector('.brand').href='../?lang='+locale;
 $('instructions').replaceChildren();
 for(const [heading,desc] of t.steps){
  const h=document.createElement('strong'),p=document.createElement('p');
  h.textContent=heading;p.textContent=desc;$('instructions').append(h,p);
 }
 for(const [id,list,field] of [['amounts',amounts,'cash'],['counts',counts,'qty']]){
  $(id).replaceChildren();
  list.forEach((v,i)=>{
   const b=document.createElement('button');
   b.textContent=id==='amounts'?t.presets[i]:shares(BigInt(v));
   b.onclick=()=>{$(field).value=fmt(v);render()};
   $(id).append(b);
  });
 }
 document.querySelectorAll('.line input[inputmode]').forEach(n=>n.placeholder=t.newPrice);
}
function shares(n){return fmt(n)+(locale==='en'?(n===1n?' share':' shares'):t.shares)}
function data(){
 const values={reverse};
 for(const id of ['cash','qty','rate','price','fee','reserve']){
  values[id]=parse(id,$(id).value);
  const active=(id!=='qty'||reverse)&&(id!=='cash'||!reverse);
  const allowedZero=['fee','reserve','cash'].includes(id);
  const waiting=id==='price'&&!$(id).value&&quoteRows[0].auto;
  const bad=active&&!waiting&&(values[id]===null||(!allowedZero&&values[id]===0n));
  $(id).setAttribute('aria-invalid',String(bad));
  if(waiting)values.pending=true;
  if(bad)values.error=t.invalid;
 }
 if(!values.error&&!reverse&&values.reserve>values.cash){
  values.error=t.over;
  $('reserve').setAttribute('aria-invalid','true');
 }
 return values;
}
function persist(){
 try{
  if($('remember').checked){
   const state={reverse,autoClose:quoteRows.map(row=>row.auto)};
   for(const id in defaults)state[id]=$(id).value;
   quoteRows.forEach((row,i)=>{if(row.auto)state['price'+(i||'')]=''});
   localStorage.setItem(key,JSON.stringify(state));
  }else if(localStorage.getItem(key)!==null)localStorage.removeItem(key);
  saveError=false;
 }catch{saveError=$('remember').checked;$('remember').checked=false}
}
function restore(state={}){
 for(const id in defaults)$(id).value=typeof state[id]==='string'?state[id]:defaults[id];
 $('fees').open=$('reserve').value!=='0'||$('fee').value!=='0';
 reverse=state.reverse===true;
 restoreQuotes(state);
}
function render(){
 const d=data(),r=d.error||d.pending?null:compute(d);
 $('byCash').setAttribute('aria-pressed',String(!reverse));
 $('byShares').setAttribute('aria-pressed',String(reverse));
 $('countBox').hidden=!reverse;$('budgetBox').hidden=reverse;
 for(const [id,list,value] of [['amounts',amounts,d.cash],['counts',counts,d.qty]]){
  Array.from($(id).children).forEach((b,i)=>b.classList.toggle('active',value===BigInt(list[i])));
 }
 set('costSummary',d.fee!==null&&d.reserve!==null?yen(d.fee+d.reserve):'—');
 set('resultLabel',reverse?t.needed:t.count);
 const main=r?(reverse?yen(r.budget):fmt(r.n)):'—';
 set('answer',main);
 const missingText=d.pending&&quoteRows[0].state==='loading'?t.quote.loading:t.input;
 set('compactLabel',!r?missingText:reverse?t.needed:t.count);
 set('compactNumber',!r?'—':reverse?main:shares(r.n));
 set('unit',!r||reverse?'':locale==='en'&&r.n===1n?'share':t.shares);
 const big=$('answer').parentElement;
 big.classList.toggle('long',main.length>4);
 big.classList.toggle('wide',main.length>10);
 set('equiv',!r?missingText:reverse?t.target+'  '+shares(r.n):t.power+'  $'+decimal(r.dollarCents,2));
 set('costLabel',d.fee?t.total:t.cost);
 set('cost',r?yen(r.cost):'—');
 set('leftLabel',reverse?t.reserve:t.left);
 set('left',r?yen(r.left):'—');
 document.querySelector('.track div').style.width=(r&&r.budget?Number(r.cost*10000n/r.budget)/100:0)+'%';
 set('nextLabel',reverse?t.add:t.next);
 set('next',r?'+'+yen(r.next):'—');
 set('chartTitle',t.chart);
 draw(d,r);
 showQuotes();persist();
 set('error',d.error||(saveError?t.saveFail:''));
 $('error').hidden=!d.error&&!saveError;
 if($('compareBox').open)compareRows(d);
}
function recenter(){
 const rate=Number(parse('rate',$('rate').value))/10000;
 const delta=rate>=60&&rate<=300?30:Math.max(.01,Math.ceil(rate*20)/100);
 const mid=rate>=60?Math.round(rate/5)*5:rate;
 range=[Math.max(.0001,mid-delta),Math.min(9999,mid+delta)];
 if(range[1]<=range[0])range=[120,180];
}
function adjust(v){
 const bounded=Math.max(1,Math.min(99990000,Math.round(v*10000)));
 $('rate').value=decimal(BigInt(bounded));
 if(bounded<range[0]*10000||bounded>range[1]*10000)recenter();
 render();
}
function draw(d,r){
 const [lo,hi]=range,slider=$('slide');
 set('rateView',d.rate?rateText(d.rate):'—');
 $('minusRate').disabled=!d.rate||d.rate<=1n;
 $('plusRate').disabled=!d.rate||d.rate>=99990000n;
 slider.min=lo;slider.max=hi;
 slider.step=(hi-lo)<1?.0001:.01;
 slider.value=Number(d.rate)/10000;
 slider.disabled=!r;
 slider.setAttribute('aria-valuetext',r?rateText(d.rate)+' · '+(reverse?yen(r.budget):shares(r.n)):'—');
 $('ys').replaceChildren();
 if(!r){$('plot').replaceChildren();$('ticks').replaceChildren();set('threshold',t.input);return}
 const from=Math.round(lo*10000),to=Math.round(hi*10000);
 const value=fx=>{
  const a=compute({...d,rate:BigInt(fx)});
  return reverse?a.budget:a.n;
 };
 const start=value(from),end=value(to),top=start>end?start:end,bottom=start>end?end:start;
 const x=fx=>500*(Number(fx)-from)/(to-from);
 const y=z=>top===bottom?40:10+58*Number(top-z)/Number(top-bottom);
 let path='M0 '+y(start);
 if(!reverse&&top-bottom<=80n){
  // Exact whole-share breakpoints, even when a threshold falls between slider ticks.
  for(let k=top;k>bottom;k--){
   const edge=(d.cash-d.reserve-d.fee)*100000000n/(d.price*k);
   path+=' H'+x(edge)+' V'+y(k-1n);
  }
 }else if(!reverse){
  for(let i=1;i<250;i++)path+=' L'+2*i+' '+y(value(Math.round(from+(to-from)*i/250)));
 }
 path+=' L500 '+y(end);
 const cursor=x(d.rate),h=y(reverse?r.budget:r.n);
 const axisLabel=v=>reverse?yen(v):locale==='en'?fmt(v):shares(v);
 const levels=top===bottom?[top]:(!reverse&&top-bottom===2n?[top,top-1n,bottom]:[top,bottom]);
 const showAxis=levels.every(v=>axisLabel(v).length<=9);
 $('axis').style.setProperty('--indent',showAxis?Math.max(...levels.map(v=>axisLabel(v).length))*8+11+'px':'0px');
 if(showAxis)for(const level of levels){
  const mark=document.createElement('span');mark.style.top=(y(level)*1.25)+'%';
  mark.textContent=axisLabel(level);$('ys').append(mark);
 }
 const ratio=500/($('plot').getBoundingClientRect().width||500);
 $('plot').innerHTML='<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#366aff" stop-opacity=".19"/><stop offset="1" stop-color="#366aff" stop-opacity=".02"/></linearGradient></defs>'+
 '<path d="M0 10H500 M0 39H500 M0 68H500" stroke="#d5deed" stroke-dasharray="4 5"/>'+
 '<path d="'+path+' V80H0Z" fill="url(#fill)"/><path d="'+path+'" stroke="#3969fa" fill="none" stroke-width="3" vector-effect="non-scaling-stroke"/>'+
 '<path d="M'+cursor+' 0V80" stroke="#2356f3" stroke-width="1.5" stroke-dasharray="3 3"/>'+
 '<g transform="translate('+cursor+' '+h+') scale('+ratio+' 1)"><circle r="14" fill="#2659ff" opacity=".16"/><circle r="8" fill="white" stroke="#2659ff" stroke-width="4"/></g>';
 $('ticks').replaceChildren();
 for(let i=0;i<=4;i++){
  const el=document.createElement('span');
  el.textContent='¥'+decimal(BigInt(Math.round(from+(to-from)*i/4)),4,0);
  $('ticks').append(el);
 }
 let msg;
 if(reverse){
  const diff=compute({...d,rate:d.rate+10000n}).budget-r.budget;
  msg=diff?t.move.replace('{d}','<b>'+yen(diff)+'</b>'):t.flat;
 }else{
  const max=r.n?r.limit:r.first;
  const threshold=max%100n===0n?decimal(max):decimal(max,4,4);
  msg=max?(r.n?t.limit:t.zero).replace('{n}',fmt(r.n)).replace('{fx}','<b>¥'+threshold+'</b>'):d.cash<=d.fee+d.reserve?t.none:t.noRate;
  if(r.n===1n&&locale==='en')msg=t.zero.replace('{fx}','<b>¥'+threshold+'</b>');
 }
 $('threshold').innerHTML=msg;
}
function makeRows(){
 for(let i=0;i<3;i++){
  const suffix=i||'Main';
  const el=document.createElement('div');el.className='line';
  el.innerHTML='<div class="pair"><div class="field"><label for="ticker'+suffix+'" data-t="ticker"></label><div class="input"><input id="ticker'+suffix+'" class="symbol" autocomplete="off" maxlength="12" placeholder="'+(i?'—':'DEMO')+'"></div></div>'+
    '<div class="field"><label for="price'+suffix+'" data-t="price"></label><div class="input"><span>$</span><input id="price'+suffix+'" inputmode="decimal" autocomplete="off" maxlength="14"><small>USD</small></div></div></div><output id="out'+i+'"></output>';
  $('lines').append(el);

 }
}
function compareRows(d){
 set('compareInfo',(reverse?t.baseQty+' '+(d.qty?fmt(d.qty):'—'):t.base+' '+(d.cash!==null?yen(d.cash):'—'))+'  ·  '+(d.rate?rateText(d.rate):'—')+' / USD');
 if(document.activeElement!==$('tickerMain'))$('tickerMain').value=$('ticker').value;
 if(document.activeElement!==$('priceMain'))$('priceMain').value=$('price').value;
 for(let i=0;i<3;i++){
  const el=$(i?'price'+i:'priceMain'),p=parse('price',el.value);
  el.setAttribute('aria-invalid',String(!!el.value&&!p));
  if(!el.value){set('out'+i,quoteRows[i].auto?'':t.blank);continue}
  if(!p||d.error&&['cash','qty','rate','fee','reserve'].some(key=>$(key).getAttribute('aria-invalid')==='true')){set('out'+i,d.error||t.invalid);continue}
  const a=compute({...d,price:p});
  set('out'+i,reverse?t.needed+' '+yen(a.budget)+'  ·  '+t.cost+' '+yen(a.cost):
   shares(a.n)+'  ·  '+t.left+' '+yen(a.left)+'  ·  '+t.next+' +'+yen(a.next));
 }
}
makeRows();mountQuotes();translate();
try{
 const saved=JSON.parse(localStorage.getItem(key));
 if(saved&&typeof saved==='object'){$('remember').checked=true;restore(saved)}else restore();
}catch{restore()}
for(const id of Object.keys(defaults)){
 const field=$(id);
 if(!id.startsWith('ticker')&&!id.startsWith('price')){
  field.addEventListener('input',()=>{if(id==='rate'&&parse('rate',field.value))recenter();render()});
 }
 if(!id.startsWith('ticker')){
  const k=id.startsWith('price')?'price':id;
  field.addEventListener('focus',()=>{field.value=field.value.normalize('NFKC');if(parse(k,field.value)!==null)field.value=field.value.replaceAll(',','');field.select()});
  field.addEventListener('blur',()=>{
   if((k==='fee'||k==='reserve')&&!field.value)field.value='0';
   const n=parse(k,field.value);
   if(n!==null)field.value=k==='price'||k==='rate'?decimal(n):fmt(n);
   render();
  });
 }
 field.addEventListener('keydown',e=>{if(e.key==='Enter')field.blur()});
}
$('language').onchange=e=>{
 locale=e.target.value;t=words[locale];query.searchParams.set('lang',locale);
 history.replaceState(null,'',query);translate();render();
};
$('guide').onclick=()=>$('helpBox').showModal();
$('compare').onclick=()=>{compareRows(data());$('compareBox').showModal();$('ticker1').focus()};
$('restore').onclick=()=>$('confirm').showModal();
$('yes').onclick=()=>{$('remember').checked=false;restore();$('confirm').close();recenter();render()};
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
$('remember').onchange=render;
$('byCash').onclick=()=>{reverse=false;render()};
$('byShares').onclick=()=>{reverse=true;render()};
$('less').onclick=()=>{$('qty').value=fmt(Math.max(1,Number(parse('qty',$('qty').value))-1));render()};
$('more').onclick=()=>{$('qty').value=fmt(Math.min(999999999,Number(parse('qty',$('qty').value))+1));render()};
$('minusRate').onclick=()=>adjust(Number(parse('rate',$('rate').value))/10000-1);
$('plusRate').onclick=()=>adjust(Number(parse('rate',$('rate').value))/10000+1);
$('slide').oninput=e=>adjust(e.target.valueAsNumber);
window.addEventListener('resize',()=>{const d=data();draw(d,d.error||d.pending?null:compute(d))});
recenter();render();
document.addEventListener('visibilitychange',refreshDue);
setInterval(refreshDue,15*60*1000);
const output=document.querySelector('.output');
function mobileSummary(){
 $('jump').hidden=output.getBoundingClientRect().top+135<=window.innerHeight;
}
$('jump').onclick=()=>output.scrollIntoView({block:'start'});
window.addEventListener('scroll',mobileSummary,{passive:true});
window.addEventListener('resize',mobileSummary);
new ResizeObserver(mobileSummary).observe(document.querySelector('.settings'));
mobileSummary();
