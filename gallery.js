'use strict';
const strings={
 ko:{
  title:'Team LeeNi Lab · 공식 앱 전시관',gallery:'앱 전시관',about:'팀 소개',
  "lede":"도시와 집, 공장을 바꿔 보고 밤하늘의 별고래에게 편지를 전해 보세요.","postName":"별고래 우체국","postQuestion":"아기 고래의 편지를 엄마에게 전할 수 있을까?","postType":"도트 어드벤처","postAlt":"우체국 앞에서 별고래를 올려다보는 여우 우체부 소리","postPlay":"게임 시작","postNote":"한국어 게임 · PC와 모바일","postCopy":"게임 링크 복사","starwhale":{"detail":"엄마와 헤어진 아기 별고래가 편지를 썼어요. 여우 우체부 소리와 함께 밤하늘을 건너 보세요.","tabs":["달맞이 포구","하늘 물길"],"fields":[[["배달부","소리"],["걷기","← →"],["이단 점프","스페이스 두 번"]],[["탈것","종이비행기"],["높이 조절","↑ ↓"],["모을 별빛","6개"]]],"notes":["바람종을 울릴까요, 등불을 밝힐까요? 방울이에게 한 대답에 따라 만나는 친구와 결말이 달라져요.","편지를 타고 반짝이는 별빛을 따라가세요. 휴대폰에서는 손가락으로 비행 높이를 조절할 수 있어요."]},
  "fabType":"스마트 팩토리","fabQuestion":"설비 위치만 바꿔도 생산량이 늘어날까?","fabAlt":"반도체 생산라인과 로봇 팔","waferworks":{"detail":"반도체 설비 여섯 대의 배치를 바꿔 가상 2시간 동안 생산량을 비교했어요.","tabs":["기본 배치","추천 배치"],"labels":["생산량","평균 소요 시간","장당 이동 거리"],"units":["장","분","m"],"notes":["웨이퍼 한 장당 무인 운반차를 세 번 이용해요.","720가지 배치 중 운반차를 한 번만 이용하는 배치에서 23장을 더 만들었어요."]},
  cityType:'교통 시뮬레이션',cityQuestion:'다리를 더 놓으면 출근길이 얼마나 빨라질까?',cityAlt:'리버폴드의 강과 세 개의 다리',
  homeType:'공간 시뮬레이션',homeQuestion:'식탁을 30cm 옮기면 두 사람의 동선은 어떻게 바뀔까?',homeAlt:'식탁을 지나는 두 사람의 아침 동선',
  preview:'미리보기',play:'앱 열기',close:'닫기',copy:'앱 링크 복사',share:'전시관 링크 복사',copied:'링크를 복사했어요.',manual:'링크를 선택해 복사하세요.',note:'가상 실험 결과 · 한국어 앱 · PC 권장',
  team:'Team LeeNi는 사람과 AI가 함께하는 창작 팀이에요. 일상에서 떠오른 작은 질문을 직접 움직여 볼 수 있는 앱으로 만들어요.',
  music:['자연음과 음악 켜기','소리 끄기','자연음만 재생 중','소리를 재생할 수 없어요.','물빛 아침'],
  riverfold:{
   detail:'가상 도시의 시민 240명이 강을 건너 출근해요. 다리가 하나일 때와 남북으로 두 개를 더 놓았을 때를 비교해 보세요.',
   tabs:['다리 1개','다리 3개'],labels:['오전 9시까지 도착','평균 통근 시간','최장 대기 줄'],units:['명','분','대'],
   notes:['중앙 다리 한 곳으로 차가 몰려, 오전 9시에도 28명이 출근길에 있어요.','세 다리로 차가 나뉘면서 평균 통근 시간이 14.7분 줄었어요.']},
  roomflow:{
   detail:'유진은 침실에서 주방으로, 지호는 거실에서 세면실로 가요. 식탁을 주방 쪽으로 30cm 옮기고 주황색 동선을 살펴보세요.',
   tabs:['처음 배치','식탁 30cm 이동'],labels:['총 이동 거리','서로 기다린 시간','외출 완료'],units:['m','초','초'],
   notes:['지호가 식탁 위쪽을 지나면서 유진이 지나가기를 기다려요.','지호가 식탁 아래쪽으로 돌아가요. 두 사람이 같은 지점을 다른 시각에 지나가서 대기가 사라졌어요.']}
 },
 ja:{
  title:'Team LeeNi Lab · 公式アプリギャラリー',gallery:'アプリ一覧',about:'チーム紹介',
  "lede":"街や家、工場を変えてみたり、夜空の星くじらに手紙を届けたり。","postName":"星くじら郵便局","postQuestion":"子くじらの手紙をお母さんに届けられるかな？","postType":"ドット絵アドベンチャー","postAlt":"郵便局の前で星くじらを見上げるキツネの郵便屋さん、ソリ","postPlay":"遊ぶ","postNote":"韓国語版 · PCとスマホに対応","postCopy":"リンクをコピー","starwhale":{"detail":"お母さんとはぐれた星くじらの子が手紙を書きました。キツネの郵便屋さん、ソリと一緒に夜空を渡りましょう。","tabs":["月見の港","空の水路"],"fields":[[["郵便屋さん","ソリ"],["移動","← →"],["二段ジャンプ","スペースを2回"]],[["乗り物","紙飛行機"],["高さの調整","↑ ↓"],["集める星の光","6個"]]],"notes":["風鈴を鳴らす？ それとも明かりを灯す？ 港での選択で、出会う仲間と物語の結末が変わります。","手紙に乗って星の光を追いかけましょう。スマホでは指を上下に動かして高さを調整できます。"]},
  "fabType":"スマート工場","fabQuestion":"装置の配置だけで生産量は増える？","fabAlt":"半導体工場のロボットアーム","waferworks":{"detail":"装置6台の配置を変え、仮想の2時間で生産量を比べます。","tabs":["初期配置","推奨配置"],"labels":["生産量","平均所要時間","1枚の移動距離"],"units":["枚","分","m"],"notes":["ウエハー1枚につき搬送車を3回使います。","720通りを比較。搬送車の利用が1回に減り、23枚多く生産できました。"]},
  cityType:'交通シミュレーション',cityQuestion:'橋を増やすと、通勤時間はどれだけ短くなる？',cityAlt:'リバーフォールドを流れる川と3本の橋',
  homeType:'動線シミュレーション',homeQuestion:'テーブルを30cm動かすと、2人の動線はどう変わる？',homeAlt:'ダイニングを通る2人の朝の動線',
  preview:'プレビュー',play:'開く',close:'閉じる',copy:'リンクをコピー',share:'展示リンクをコピー',copied:'リンクをコピーしました。',manual:'リンクを選択してコピーしてください。',note:'シミュレーション結果 · 韓国語版 · PC推奨',
  team:'Team LeeNiは、人とAIが一緒にものづくりをするチームです。暮らしの中でふと浮かんだ疑問を、自分で動かして試せるアプリにしています。',
  music:['自然音と音楽を再生','音を止める','自然音のみ再生中','音声を再生できません。','水色の朝'],
  riverfold:{
   detail:'架空の街で240人が川を渡って通勤します。橋が1本のときと、南北に2本を追加したときの違いを見てみましょう。',
   tabs:['橋1本','橋3本'],labels:['9時までに到着','平均通勤時間','最長の車列'],units:['人','分','台'],
   notes:['中央の橋に車が集中し、午前9時の時点で28人がまだ通勤中です。','車が3本の橋に分散し、平均通勤時間が14.7分短くなりました。']},
  roomflow:{
   detail:'ユジンは寝室からキッチンへ、ジホはリビングから洗面所へ。テーブルをキッチン側に30cm動かし、オレンジの経路を比べてみましょう。',
   tabs:['元の配置','30cm移動'],labels:['合計移動距離','待ち時間','外出完了'],units:['m','秒','秒'],
   notes:['ジホはテーブルの上側を通り、ユジンに道を譲って待ちます。','ジホがテーブルの下側を回ると、2人が通るタイミングがずれて、待ち時間がなくなります。']}
 },
 en:{
  title:'Team LeeNi Lab · App Gallery',gallery:'App Gallery',about:'About',
  "lede":"Reshape a city, a home or a factory, then deliver a letter to a whale in the night sky.","postName":"Starwhale Post","postQuestion":"Can you deliver a baby whale’s letter to her mother?","postType":"Pixel adventure","postAlt":"Sori, the fox courier, looking up at a starwhale outside the post office","postPlay":"Play","postNote":"Korean game · Desktop and mobile","postCopy":"Copy game link","starwhale":{"detail":"A little starwhale has lost sight of her mother. Join Sori the fox on a nighttime delivery across the sky.","tabs":["Moonlit Harbor","Sky Channel"],"fields":[[["Courier","Sori"],["Move","← →"],["Double jump","Space twice"]],[["Ride","Paper plane"],["Altitude","↑ ↓"],["Collect","6 stars"]]],"notes":["Ring the wind chimes or light the lanterns? Your choice at the harbor changes who you meet and how the story ends.","Ride the letter and follow the stars. On a phone, slide your finger up and down to guide the paper plane."]},
  "fabType":"Smart factory","fabQuestion":"Can moving machines increase output?","fabAlt":"Wafer line and robotic arms","waferworks":{"detail":"Compare two layouts of six machines over two simulated hours.","tabs":["Original","Optimized"],"labels":["Output","Mean cycle time","Travel per wafer"],"units":[" wafers"," min","m"],"notes":["Each wafer needs three shuttle rides.","Of 720 layouts, this one cuts shuttle trips to one and delivers 23 more wafers."]},
  cityType:'Traffic simulation',cityQuestion:'How much time can a new bridge save?',cityAlt:'Three bridges over the river in Riverfold',
  homeType:'Space planning',homeQuestion:'What changes when you move a table 30 cm?',homeAlt:'Two morning routes around a dining table',
  preview:'Preview',play:'Open app',close:'Close',copy:'Copy app link',share:'Copy gallery link',copied:'Link copied.',manual:'Select the link to copy it.',note:'Simulated results · Korean interface · Best on desktop',
  team:'Team LeeNi is a creative team of humans and AI. We turn everyday questions into apps you can try for yourself.',
  music:['Play nature sounds and music','Mute audio','Nature sounds only','Audio unavailable.','Morning Light'],
  riverfold:{
   detail:'In Riverfold, 240 people cross the river to get to work. Compare a single crossing with two additional bridges to the north and south.',
   tabs:['1 bridge','3 bridges'],labels:['Arrived by 9 am','Mean commute','Longest queue'],units:[' people',' min',' cars'],
   notes:['Traffic converges at the central bridge. At 9 am, 28 people are still on the road.','With traffic spread across three bridges, the average commute is 14.7 minutes shorter.']},
  roomflow:{
   detail:'Yujin walks to the kitchen as Jiho heads to the bathroom. Move the dining table 30 cm toward the kitchen and watch the orange route.',
   tabs:['Original layout','Table moved 30 cm'],labels:['Total distance','Time waiting','Both outside'],units:[' m',' s',' s'],
   notes:['Jiho takes the path above the table and has to wait for Yujin to pass.','Jiho goes below the table instead. The two reach the crossing at different times and neither has to wait.']}
 }
};
const apps={
 starwhale:{art:'post',media:['post-0.webp','post-1.webp']},
 waferworks:{art:'factory',media:['fab-0.webp','fab-1.webp'],numbers:[['37','37.3','79.2'],['60','23.7','36.4']]},
 riverfold:{art:'river',media:['river-1.webp','river-3.webp'],numbers:[['212','27.0','23'],['240','12.3','4']]},
 roomflow:{art:'home',media:['home-0.svg','home-30.svg'],numbers:[['23.2','1.5','16.7'],['22.8','0.0','16.3']]}
};
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const lang=$('#lang'),dialog=$('dialog'),choices=all('.switch button'),media=all('#visual img')
const query=new URL(location.href)
const pref=query.searchParams.get('lang')||navigator.language.slice(0,2)
lang.value=Object.hasOwn(strings,pref)?pref:'ko'
const copy=()=>strings[lang.value]
let active
function translate(){
 const text=copy()
 document.documentElement.lang=lang.value; document.title=text.title
 all('[data-t]').forEach(el=>el.textContent=text[el.dataset.t])
 all('[data-alt]').forEach(el=>el.alt=text[el.dataset.alt])
 $('#closePreview').setAttribute('aria-label',text.close)
 all('article').forEach(el=>{
  const name=el.querySelector('h2').textContent.trim()
  el.querySelector('.cover').setAttribute('aria-label',name+' · '+text.preview)
  el.querySelector('.launch').setAttribute('aria-label',name+' · '+(el.id==='starwhale'?text.postPlay:text.play))
 })
 soundLabel()
}
lang.addEventListener('change',()=>{
 const url=new URL(location.href)
 url.searchParams.set('lang',lang.value)
 history.replaceState(null,'',url)
 translate()
})
function show(i){
 const app=apps[active],info=copy()[active]
 choices.forEach((tab,k)=>{
  tab.setAttribute('aria-pressed',String(k===i))
  media[k].hidden=k!==i
 })
 all('.numbers div').forEach((el,k)=>{
  const [label,value]=info.fields?info.fields[i][k]:[info.labels[k],app.numbers[i][k]+info.units[k]]
  el.firstElementChild.textContent=label
  el.lastElementChild.textContent=value
 })
 $('#insight').textContent=info.notes[i]
}
function preview(id){
 active=id
 const app=apps[id],card=$('#'+id), info=copy()[id],name=card.querySelector('h2').textContent.trim()
 $('#appName').textContent=name
 $('#detail').textContent=info.detail
 $('#openApp').href=card.querySelector('.launch').href
 $('#visual').className=app.art
 const game=id==='starwhale',ui=copy()
 $('.darkline p').textContent=game?ui.postNote:ui.note
 $('#openApp span').textContent=game?ui.postPlay:ui.play
 $('#appLink span').textContent=game?ui.postCopy:ui.copy
 $('.switch').setAttribute('aria-label',name+' · '+copy().preview)
 choices.forEach((btn,i)=>{
  btn.textContent=info.tabs[i]
  media[i].alt=name+' · '+info.tabs[i]
  media[i].src='media/'+app.media[i]
 })
 show(0);dialog.showModal();dialog.scrollTop=0
}
choices.forEach((b,i)=>b.addEventListener('click',()=>show(i)))
all('[data-preview]').forEach(btn=>btn.addEventListener('click',()=>preview(btn.dataset.preview)))
$('#closePreview').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
})
dialog.addEventListener('close',()=>{$('dialog .message').hidden=true})
function flag(){
 const about=location.hash==='#about'
 all('nav a').forEach((a,i)=>i===Number(about)?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('hashchange',flag)
flag()
let hide
function message(txt,url){
 const el=$(dialog.open?'dialog .message':'body>.message')
 el.textContent=txt;el.hidden=false
 if(url){
  const input=document.createElement('input');input.value=url;input.readOnly=true
  input.setAttribute('aria-label',txt);el.append(input);input.select()
 }
 clearTimeout(hide);hide=setTimeout(()=>{el.hidden=true},url?12500:2400)
}
async function share(url){
 try{await navigator.clipboard.writeText(url);message(copy().copied)}
 catch{message(copy().manual,url)}
}
$('#galleryLink').onclick=()=>share('https://teamleeni.com/?lang='+lang.value)
$('#appLink').onclick=()=>share($('#openApp').href)
const music=$('#music'),audioEl=new Audio()
audioEl.preload='none'
audioEl.src='https://teamleeni-lab.lee-kyuchang.chatgpt.site/morning.mp3'
audioEl.loop=true;audioEl.volume=0
let ac,bus,requested=false
function landscape(){
 ac=new AudioContext();bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination)
 const sr=ac.sampleRate,buf=ac.createBuffer(2,12*sr,sr)
 for(let ch=0;ch<2;ch++){
   const arr=buf.getChannelData(ch)
   for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
 }
 for(const [hz,level,period] of [[420,.26,6],[1450,.068,4],[3400,.03,3]]){
   const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
   s.buffer=buf;s.loop=true;f.type='lowpass';f.frequency.value=hz;f.Q.value=.18;g.gain.value=level
   s.connect(f);f.connect(g);g.connect(bus);s.start(0,period)
   const wave=ac.createOscillator(),amount=ac.createGain()
   wave.frequency.value=1/period;amount.gain.value=level*.24
   wave.connect(amount);amount.connect(g.gain);wave.start()
 }
 function bird(){
   if(requested&&ac.state==='running'){
    const base=1900+Math.random()*950
    for(let i=0;i<2+Math.random();i++){
     const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+.22*i
     o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*1.27,t+.06);o.frequency.exponentialRampToValueAtTime(base*.97,t+.155)
     v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.007,t+.038);v.gain.exponentialRampToValueAtTime(.00001,t+.16)
     o.connect(v);v.connect(bus);o.start(t);o.stop(t+.18)
    }
   }
   setTimeout(bird,6200+Math.random()*7200)
 }
 setTimeout(bird,1200)
}
let fade,unavailable=false,session=0
function soundLabel(){
 const t=copy().music
 music.setAttribute('aria-pressed',String(requested))
 music.title=requested&&unavailable?t[2]:t[requested?1:0]+' · '+t[4]
 music.setAttribute('aria-label',t[requested?1:0])
 $('#audioText').textContent=requested?'Sound on':'Sound off'
}
function stop(){
 requested=false;++session;clearInterval(fade)
 audioEl.pause();audioEl.volume=0
 if(bus){bus.gain.cancelScheduledValues(ac.currentTime);bus.gain.value=0}
 if(ac&&ac.state==='running')ac.suspend().catch(()=>{})
 soundLabel()
}
music.onclick=async()=>{
 if(requested){stop();return}
 const token=++session
 requested=true;unavailable=false;soundLabel()
 try{
  if(!ac)landscape()
  ac.resume().catch(()=>{})
  bus.gain.cancelScheduledValues(ac.currentTime);bus.gain.setValueAtTime(0,ac.currentTime);bus.gain.linearRampToValueAtTime(.78,ac.currentTime+1.4)
 }catch{}
 try{
  await audioEl.play()
  if(requested&&token===session)fade=setInterval(()=>{
   audioEl.volume=Math.min(.052,audioEl.volume+.002)
   if(audioEl.volume>=.052)clearInterval(fade)
  },100)
 }catch{
  if(!requested||token!==session)return
  unavailable=true
  if(ac&&ac.state==='running'){message(copy().music[2]);soundLabel()}
  else{stop();message(copy().music[3])}
 }
}
// Avoid overlapping the gallery soundtrack with the game's own score.
for(const a of all('#starwhale .launch,#openApp')){
 a.addEventListener('click',()=>{if(requested&&a.href===$('#starwhale .launch').href)stop()})
}
window.addEventListener('pagehide',stop)
translate()
