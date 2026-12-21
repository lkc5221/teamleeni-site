'use strict';
window.Studio=(()=>{
 const a=RiniAudio, Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const by=id=>document.getElementById('rn-'+id);
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
 // Remove hidden on the LIVE button to restore the narration panel and its shortcuts.
 const enabled=document.getElementById('tune')?.hidden===false;
 const isPost=v=>v&&/^wp-\d+$/.test(v.id);
 let story=null,mode='summary',script=null,src=null,phase='idle',pos=0,rate=1,next=null,clip=null,closed=0,extras=false;
 let mic=null,hands=false,hearing=false,micTimer,listenUntil=0,lang='ja-JP',offer=false,serial=0,defer=null,prevCaption=-1,oldSec=-1,stale=false;
 let syncText='更新を確認中',seen=new Set();
 const button=(act,title,ico,cls='')=>'<button type="button" class="'+cls+'" data-rn="'+act+'" title="'+title+'" aria-label="'+title+'">'+svg(ico)+'</button>';
 const nice=k=>k==='full'?'全文':'要約';
 function controls(){
   if(!enabled)return '';
   const defaultMode=['summary','full'].includes(user.readMode)?user.readMode:'';
   return '<div class="rn-pref"><span>Leenieの読み上げ</span>'+[['','毎回選ぶ'],['summary','要約'],['full','全文']].map(([k,t])=>'<button class="tag" data-rn-pref="'+k+'" aria-pressed="'+(k===defaultMode)+'">'+t+'</button>').join('')+'</div>'
 }
 function reset(){
   closed++;serial++;hands=false;defer=null;clearTimeout(micTimer);endListen();a.halt();script=src=story=null;phase='idle';extras=false;offer=false;stale=false;
   dialog.classList.remove('broadcast')
 }
 function note(t){if(by('notice'))by('notice').textContent=t}
 function recommend(v){
   const list=items.filter(it=>it.id!==v.id&&it.topics.some(t=>v.topics.includes(t)));
   const pool=KCore.confirmed(v).map(r=>r.v);
   next=pool.find(p=>!seen.has(p.id))||pool[0]||null;
   clip=(v.videos||[]).map(id=>ids[id]).find(Boolean)||list.find(it=>it.type==='video'&&it.topics.includes(v.topics[0]))||list.find(it=>it.type==='video')||null
 }
 function related(v){
   if(!story||v.id!==story.id||stale||!by('choices'))return;
   const before=next;
   recommend(story);
   if(offer&&before?.id!==next?.id){
     // Never reinterpret a spoken approval as consent for a replacement article.
     offer=false;stopSpeaking();endListen();by('caption').textContent='関連コンテンツを更新しました。';paint()
   }
   showChoices()
 }
 function html(v){
   if(!enabled||!isPost(v))return '';
   return '<section id="rn-studio" aria-label="SECTORON LIVE">'+
   '<div class="rn-scene"><div class="rn-screen">'+
   '<img class="rn-portrait" src="live/rini-anchor.webp" width="720" height="720" alt="" decoding="sync">'+
   '<div class="rn-name"><span id="rn-led"></span>Leenie<span class="rn-meter" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></span></div></div>'+
   '<div class="rn-deck"><div class="rn-station"><b>'+svg('signal',19)+' SECTORON LIVE</b><span>AI音声 · 日本語</span></div>'+
   '<h2>'+safe(v.title)+'</h2><div class="rn-modes"><div role="group" aria-label="読み上げの長さ"><button data-rn="summary">要約</button><button data-rn="full">全文</button></div>'+
   '<label><input id="rn-default" type="checkbox"><span>標準に設定</span></label></div>'+
   '<div id="rn-caption" tabindex="0" aria-label="読み上げ字幕">'+safe(v.desc)+'</div></div></div>'+
   '<div class="rn-console"><div class="rn-progress"><span id="rn-start">0:00</span><input type="range" aria-label="再生位置" id="rn-position" value="0" min="0" max="1" step="0.1"><span id="rn-duration">--:--</span></div>'+
   '<div class="rn-transport"><button data-rn="settings" id="rn-settings" aria-expanded="false" aria-controls="rn-panel">'+svg('mic',18)+'<span>音声操作</span></button>'+
   '<div class="rn-center"><button data-rn="back" aria-label="10秒戻る">'+svg('rewind',27)+'<small>10</small></button>'+
   button('toggle','読み上げを再生','play','rn-play')+'<button data-rn="forward" aria-label="10秒進む">'+svg('advance',27)+'<small>10</small></button></div>'+
   '<div class="rn-end"><button data-rn="speed" id="rn-speed" aria-label="再生速度を変更">1×</button>'+button('script','原稿を表示','lines','rn-scriptBtn')+'</div></div>'+
   '<div class="rn-status"><span id="rn-info" role="status">原文を確認しています…</span><span id="rn-format"></span></div><p id="rn-notice" role="status"></p></div>'+
   '<div id="rn-panel" hidden><div class="rn-micopts"><button class="tag" data-rn="microphone" id="rn-mic">'+svg('mic',17)+'<span>マイクをオン</span></button><select id="rn-language" aria-label="音声コマンドの言語"><option value="ja-JP">日本語</option><option value="ko-KR">한국어</option></select></div>'+
   '<p id="rn-help"></p><label class="rn-soundonly"><input type="checkbox" id="rn-audioonly">音声専用 · おすすめ動画は再生せず保存</label><p class="rn-fine">待機中と朗読後の返答時に聞き取ります。音声はブラウザの認識サービスで処理される場合があります。録音は保存しません。運転中は画面を操作しないでください。</p>'+
   '<form id="rn-ask"><input type="text" maxlength="150" aria-label="本文の質問・操作" placeholder="本文のキーワード、または「次の記事」"><button type="submit">送信</button></form>'+
   '<p id="rn-answer" role="status"></p></div>'+
   '<div id="rn-text" hidden></div><div id="rn-choices"></div>'+
   '<div class="rn-feed"><span id="rn-synced">'+safe(syncText)+'</span><button data-rn="latest">'+svg('broadcast',15)+' 新着記事を開く</button></div><details id="rn-reel"><summary>Leenieの収録ライブラリ</summary><div id="rn-records"></div></details></section>'
 }
 function showChoices(){
   if(!by('choices'))return;
   by('choices').innerHTML=(offer?'<div class="rn-prompt"><b>'+(next?'次の記事を読みますか？':'関連動画を見ますか？')+'</b><button data-rn="yes">はい</button><button data-rn="no">いいえ</button></div>':'')+
     [next,clip].map((v,i)=>v?'<button class="rn-pick" data-rn="'+(i?'video':'next')+'"><span>'+svg(i?'video':'article',16)+(i?'関連動画':'次の記事')+(v.duration?' ・ '+v.duration:'')+'</span><b>'+safe(v.title)+'</b></button>':'').join('')
 }
 function prepare(){
   if(!script)return;
   if(!script.paragraphs.length)mode='summary';
   const parts=mode==='full'?script.paragraphs:script.summary;
   src=a.track(parts,script.tracks?.[mode]);
   by('text').innerHTML=src.parts.map((p,i)=>'<button type="button" data-line="'+i+'"><time>'+clock(src.times[i])+'</time><span>'+safe(p)+'</span></button>').join('');
   oldSec=prevCaption=-1;by('position').max=src.duration;by('duration').textContent=(src.file?'':'約 ')+clock(src.duration);
   by('format').textContent=(script.offline?'保存版 · ':'')+(src.file?'Leenie · 収録音声':'端末の音声');
   by('studio').querySelector('[data-rn=full]').disabled=!script.paragraphs.length;
   tick(pos,0);paint()
 }
 function paint(){
   if(!story||!by('studio'))return;
   const on=phase==='playing'||phase==='loading'||extras, b=by('studio').querySelector('.rn-play');
   b.innerHTML=svg(on?'pause':phase==='ended'?'restart':'play',25);
   b.title=b.ariaLabel=on?'一時停止':phase==='ended'?'もう一度聞く':pos>0?'再生を再開':nice(mode)+'を再生';
   by('studio').classList.toggle('rn-on',phase==='playing'||extras);
   by('studio').classList.toggle('rn-hearing',hearing);
   if(phase!=='playing'&&!extras)meter(0);
   by('studio').querySelectorAll('.rn-modes button').forEach(btn=>btn.ariaPressed=String(btn.dataset.rn===mode));
   by('default').checked=mode===user.readMode;
   by('default').parentNode.lastElementChild.textContent=by('default').checked?'標準に設定済み':'標準に設定';
   by('speed').textContent=rate+'×';by('speed').ariaLabel='再生速度 '+rate+'倍';
   by('settings').ariaPressed=String(hands);by('settings').lastElementChild.textContent=hearing?'聞き取り中':hands?'音声オン':'音声操作';
   by('mic').lastElementChild.textContent=hands?'マイクをオフ':'マイクをオン';
   by('mic').ariaPressed=String(hands);
   by('info').textContent=stale?'更新が必要です':hearing?(lang==='ko-KR'?'듣고 있어요':'聞き取り中…'):extras?'Leenieがお話し中':phase==='loading'?'音声を準備中…':phase==='playing'?nice(mode)+'を読み上げ中':phase==='paused'?'一時停止中':phase==='ended'?'読み上げ終了':!script?'原文を確認中…':!script.paragraphs.length?'見出しと紹介文のみ':(mode==='full'?'全文':src?.file?'要約':'要約（本文抜粋）')+'を聞く';
   by('studio').querySelectorAll('.rn-center button,#rn-position,.rn-scriptBtn').forEach(el=>el.disabled=stale||!script&&el.className!=='rn-play');
   audioState()
 }
 function meter(x){
   const root=by('studio')?.querySelector('.rn-meter');if(!root)return;
   root.style.setProperty('--talk',Math.min(1,Math.max(0,x*1.12)||0).toFixed(2))
 }
 function tick(t,amp){
   if(!story||!src||!by('position'))return;
   pos=t;meter(amp);
   if(Math.floor(t*5)!==oldSec){
     oldSec=Math.floor(t*5);by('position').value=t;by('position').style.setProperty('--p',Math.min(100,100*t/src.duration)+'%');by('start').textContent=clock(t)
   }
   const i=Math.max(0,src.times.findLastIndex(x=>x<=t));
   if(i!==prevCaption){
     const box=by('text');box.children[prevCaption]?.classList.remove('spoken');box.children[i]?.classList.add('spoken');
     if(!box.hidden&&box.children[i])box.scrollTop=box.children[i].offsetTop-15;
     prevCaption=i;by('caption').textContent=src.parts[i];by('caption').scrollTop=0
   }
   const cap=by('caption'),frac=(t-src.times[i])/((src.times[i+1]??src.duration)-src.times[i]);
   if(phase==='playing'&&cap.scrollHeight>cap.clientHeight)cap.scrollTop=Math.max(0,(frac-.18)*1.52)*(cap.scrollHeight-cap.clientHeight)
 }
 function stopSpeaking(){
   serial++;if(a.active&&!extras)pos=a.time();a.halt();extras=false;defer=null;
   if(phase==='playing'||phase==='loading')phase='paused';
   meter(0)
 }
 function endListen(){
   clearTimeout(micTimer);const m=mic;mic=null;hearing=false;
   if(m)try{m.abort()}catch{}
 }
 function pause(){
   stopSpeaking();endListen();paint()
 }
 function announce(t,file=null,after=()=>{}){
   if(!story)return;
   stopSpeaking();endListen();
   const id=++serial;extras=true;paint();
   const done=()=>{if(id!==serial)return;extras=false;paint();after()};
   a.play(a.track([t],file),0,rate,{tick:(_,amp)=>meter(amp),playing:()=>{},fail:done,end:done,paused:done})
 }
 function fail(err){
   phase='paused';paint();
   note(err==='gesture'?'再生ボタンを押してください。':err==='audio'?'音声を取得できません。もう一度お試しください。':'日本語の読み上げ音声を利用できません。端末で音声を追加するか、収録済みの記事をお試しください。');
   if(err==='voice'&&mode==='full'&&script.tracks?.summary)by('notice').insertAdjacentHTML('beforeend','<button class="tag" data-rn="brief">収録した要約を再生</button>');
   else if(err==='voice'&&story.id!=='wp-6825'&&ids['wp-6825'])by('notice').insertAdjacentHTML('beforeend','<button class="tag" data-item="wp-6825">収録版を開く</button>');
   if(err==='voice'){micOff();by('text').hidden=false;by('studio').querySelector('[data-rn=script]').ariaExpanded='true'}
 }
 function finish(){
   recommend(story);
   phase='ended';oldSec=-1;tick(src.duration,0);offer=!!(next||clip);showChoices();paint();
   if(!offer)return;
   const question=next?'次は、'+next.title+'。お読みしましょうか。'+(clip?'動画なら、'+clip.title.split('｜')[0]+'もあります。':''):'関連動画、'+clip.title+'を見ますか。';
   const demo=story.id==='wp-6825'&&next?.id==='wp-5566'&&clip?.id==='media-2';
   const fallback=demo?LeenieCues.continue:next&&clip&&!a.canSpeak()?LeenieCues.next:null;
   by('caption').textContent=question;
   announce(question,fallback,()=>{if(hands)listen()})
 }
 function start(t=pos){
   if(stale)return;
   window.KReader?.stopMedia();const player=sheet.querySelector('video,audio');if(player&&!player.paused)player.pause();
   stopSpeaking();endListen();note('');
   if(!src){phase='loading';defer=()=>start(t);paint();return}
   if(t>=src.duration-.12)t=0;
   if(offer){offer=false;showChoices()}
   phase='loading';pos=t;prevCaption=-1;tick(pos,0);paint();
   const id=++serial;
   a.play(src,t,rate,{
     tick,playing:()=>{if(serial===id&&phase!=='playing'){phase='playing';paint()}},
     paused:()=>{if(serial===id)pause()},
     end:()=>{if(serial===id)finish()},
     fail:err=>{if(serial!==id)return;if(err==='audio'&&src.file&&a.canSpeak()){script.tracks[mode]=null;pos=0;prepare();start(0)}else fail(err)}
   })
 }
 function jump(t){
   if(!src)return;
   const again=phase==='playing'||phase==='loading';pause();phase='paused';offer=false;showChoices();prevCaption=-1;
   t=clamp(t,0,src.duration-.2);tick(t,0);paint();if(again)start(t)
 }
 function setMode(m,playNow=false){
   if(m==='full'&&script&&!script.paragraphs.length){note('全文を取得できません。原文を開いてご確認ください。');return}
   if(m!==mode||playNow){pause();mode=m;pos=0;phase='idle';offer=false;showChoices();prepare();paint();note('')}
   if(playNow)start(0)
 }
 function language(){
   lang=by('language').value;
   by('help').textContent=lang==='ko-KR'?'“요약”, “전문”, “다음 기사”, “영상”, “응”, “아니”. 질문은 기사 원문에서 관련 문장을 찾아요. 낭독은 일본어예요.':'「要約」「全文」「次の記事」「動画」「はい」「いいえ」。質問には本文から関連する一節を探します。'
 }
 function micOff(msg=''){
   hands=false;endListen();paint();if(msg)note(msg)
 }
 function listen(resetClock=true){
   if(!hands||!story||document.hidden||stale||extras||phase==='playing'||phase==='loading')return;
   if(!Recognition){micOff('このブラウザは音声認識に対応していません。文字で操作できます。');return}
   endListen();
   if(resetClock)listenUntil=Date.now()+21000;
   if(Date.now()>listenUntil){micOff('応答がないためマイクをオフにしました。');return}
   try{
     window.KReader?.stopMedia();const player=sheet.querySelector('video,audio');if(player&&!player.paused)player.pause();
     const rec=mic=new Recognition();rec.lang=lang;rec.continuous=false;rec.interimResults=false;rec.maxAlternatives=1;
     rec.onstart=()=>{if(rec===mic){hearing=true;paint()}};
     rec.onresult=e=>{
       if(rec!==mic)return;
       const text=e.results[e.resultIndex]?.[0]?.transcript?.trim();if(!text)return;
       endListen();paint();command(text)
     };
     rec.onerror=e=>{
       if(rec!==mic||['no-speech','aborted'].includes(e.error))return;
       micOff(['not-allowed','service-not-allowed'].includes(e.error)?'マイクの許可が必要です。文字でも操作できます。':'音声を認識できません。接続とマイクを確認するか文字で操作してください。')
     };
     rec.onend=()=>{if(rec!==mic)return;mic=null;hearing=false;paint();if(hands)micTimer=setTimeout(()=>listen(false),550)};
     rec.start();micTimer=setTimeout(()=>{if(mic===rec)micOff('マイクをオフにしました。')},Math.max(100,listenUntil-Date.now()))
   }catch{micOff('マイクを開始できません。文字でも操作できます。')}
 }
 function panel(open){
   by('panel').hidden=!open;by('settings').ariaExpanded=String(open);
   if(open){by('panel').scrollIntoView({block:'nearest'});language()}
 }
 function saveDefault(m){
   user.readMode=m;save();paint();note(m?'このブラウザで次回から「'+nice(m)+'」を選択します。':'標準設定を解除しました。')
 }
 function move(v,auto){
   if(v&&v===next&&!KCore.adopt(v.id)){note('関連記事を確認しています。');KCore.retry();return}
   if(!v||!ids[v.id]){note('対象のコンテンツがありません。');return}
   if(v.type==='video'&&user.voiceOnly){
     if(!user.saved.includes(v.id))toggleSave(v.id);
     note('音声専用のため、動画をマイスペースに保存しました。');
     if(a.canSpeak())announce('動画を保存しました。次の記事を読みますか。',null,()=>listen());
     return
   }
   const continuing=hands,previous=mode,history=new Set(seen);
   detail(v.id);
   if(auto&&isPost(v)&&story){
     hands=continuing;seen=new Set([...history,v.id]);recommend(v);showChoices();if(continuing){by('panel').hidden=false;by('settings').ariaExpanded='true'}
     mode=user.readMode||previous;start(0)
   }else if(auto&&v.type==='video'){
     const media=sheet.querySelector('video');if(media)media.play().catch(()=>{});
   }
 }
 function command(text){
   if(!story||stale)return;
   const action=RiniCommands.parse(text);
   by('answer').textContent='「'+text+'」';note('');
   if(!action){
     const quote=RiniCommands.answer(text,script?.paragraphs||[]);
     const result=quote?'本文より　'+quote:'本文で該当箇所を特定できませんでした。別のキーワードをお試しください。';
     by('answer').textContent=result;
     if(!by('panel').hidden)by('answer').scrollIntoView({block:'nearest'});
     if(a.canSpeak())announce(result,null,()=>listen());else if(quote&&src?.file&&script.tracks?.full){
       const index=script.paragraphs.findIndex(p=>p.includes(quote));
       if(index>=0){
         const tr=script.tracks.full,at=tr.times[index],until=tr.times[index+1]??tr.duration;
         stopSpeaking();endListen();const id=++serial;extras=true;paint();
         const done=()=>{if(serial!==id)return;extras=false;paint();listen()};
         a.play(a.track(script.paragraphs,tr),at,rate,{tick:(t,amp)=>{meter(amp);if(t>=until-.05){a.halt();done()}},playing:()=>{},paused:done,end:done,fail:done})
       }else listen()
     }else listen();
     return
   }
   act(action,true);
   if(hands&&!mic&&!extras&&phase!=='playing'&&phase!=='loading'&&story)listen()
 }
 function act(k,spoken=false){
   switch(k){
     case 'toggle':if(a.active||phase==='loading')pause();else start();break;
     case 'brief':setMode('summary',true);break;
     case 'play':start();break;
     case 'repeat':start(0);break;
     case 'pause':pause();break;
     case 'stop':pause();micOff();jump(0);break;
     case 'exit':dialog.close();break;
     case 'summary':case 'full':setMode(k,spoken);break;
     case 'saveFull':case 'saveSummary':{let m=k==='saveFull'?'full':'summary';setMode(m);saveDefault(m);break}
     case 'forward':case 'back':jump(pos+(k==='back'?-10:10));break;
     case 'speed':case 'faster':case 'slower':{
       const rates=[.75,1,1.25,1.5,1.75,2],i=rates.indexOf(rate);
       rate=rates[k==='speed'?(i+1)%rates.length:clamp(i+(k==='faster'?1:-1),0,rates.length-1)];
       user.listenRate=rate;save();if(phase==='playing')start(pos);paint();break
     }
     case 'settings':if(hands){micOff();panel(false)}else panel(by('panel').hidden);break;
     case 'microphone':if(hands)micOff();else{pause();note('');hands=true;paint();listen()}break;
     case 'script':{let t=by('text');t.hidden=!t.hidden;by('studio').querySelector('[data-rn=script]').ariaExpanded=String(!t.hidden);if(!t.hidden){t.scrollIntoView({block:'nearest'});t.scrollTop=(t.children[prevCaption]?.offsetTop||0)-12}break}
     case 'yes':if(offer)move(next||clip,true);else start();break;
     case 'no':pause();micOff('ここで終了します。');offer=false;showChoices();break;
     case 'next':move(next,true);break;
     case 'video':move(clip,true);break;
     case 'latest':move(items.find(isPost),spoken);break;
   }
 }
 function listRecords(){
   if(!by('records'))return;
   by('records').innerHTML=items.filter(v=>RiniLibrary[v.id]?.tracks?.summary&&(!v.modified||v.modified===RiniLibrary[v.id].modified)).map(v=>{
      const t=RiniLibrary[v.id].tracks;
      return '<button data-item="'+v.id+'" '+(story.id===v.id?'disabled':'')+'><span>'+svg('signal',16)+clock(t.summary.duration)+(t.full?' · 全文あり':'')+'</span><b>'+safe(v.title)+'</b></button>'
   }).join('')
 }
 function open(v){
   if(!isPost(v)||!by('studio'))return;
   const key=++closed;
   story=v;mode=user.readMode==='full'?'full':'summary';rate=[.75,1,1.25,1.5,1.75,2].includes(user.listenRate)?user.listenRate:1;pos=0;
   seen=new Set([v.id]);recommend(v);showChoices();listRecords();paint();
   by('language').value=user.voiceLang==='ko-KR'?'ko-KR':'ja-JP';language();
   by('language').onchange=()=>{micOff();language();user.voiceLang=lang;save()};
   by('audioonly').checked=!!user.voiceOnly;by('audioonly').onchange=e=>{user.voiceOnly=e.target.checked;save()};
   by('default').onchange=e=>saveDefault(e.target.checked?mode:'');
   let scrub=false;
   by('position').oninput=e=>{
     scrub=scrub||phase==='playing'||phase==='loading';jumpTo(+e.target.value)
   };
   function jumpTo(t){pause();phase='paused';offer=false;showChoices();prevCaption=-1;tick(t,0);paint()}
   by('position').onchange=()=>{if(scrub&&src){
       scrub=false;
       if(pos>=src.duration-.12)finish();else start(pos)
     }};
   by('ask').onsubmit=e=>{e.preventDefault();const input=e.currentTarget.querySelector('input');if(input.value.trim()){let q=input.value.trim();input.value='';endListen();command(q)}};
   by('studio').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rn)act(b.dataset.rn);if(b.dataset.line!==undefined)start(src.times[+b.dataset.line])};
   RiniFeed.read(v).then(data=>{
     if(key!==closed||stale)return;
     script=data;
     if(!data.tracks&&data.paragraphs[0]!==v.title)script={...data,paragraphs:[v.title,...data.paragraphs]}
   }).catch(e=>{
     if(key!==closed||stale)return;
     if(e.code==='gone'){invalidate();return}
     script={paragraphs:[],summary:[v.title,v.desc].filter(Boolean)};
     note('原文を読み込めません。見出しと紹介文だけを再生できます。')
   }).finally(()=>{
     if(key!==closed||!script||stale)return;
     prepare();const f=defer;defer=null;f?.()
   })
 }
 function invalidate(){
   stale=true;pause();micOff();script=src=null;by('caption').textContent='記事の公開状態または本文が変わりました。開き直してください。';by('text').replaceChildren();by('answer').textContent='';by('choices').replaceChildren();paint()
 }
 function update(label){
   if(story&&by('studio')){
     listRecords();
     if(next&&!ids[next.id]||clip&&!ids[clip.id]){recommend(story);showChoices()}
   }
   syncText=label;$$('[data-sync],#rn-synced').forEach(el=>el.textContent=label);
   if(story&&(!ids[story.id]||script?.modified&&ids[story.id].modified&&ids[story.id].modified!==script.modified))invalidate()
 }
 window.addEventListener('pagehide',()=>{if(story){pause();micOff()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&hands)micOff('画面が非表示になったためマイクをオフにしました。')});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-rn-pref]');if(!b)return;user.readMode=b.dataset.rnPref;save();$$('[data-rn-pref]').forEach(el=>el.ariaPressed=String(el===b))});
 return {enabled,isPost,html,open,reset,update,related,controls,latest:()=>items.find(isPost),get sync(){return syncText},get busy(){return !!story&&(hands||extras||phase==='playing'||phase==='loading')},pauseMedia(){if(story){pause();micOff()}}}
})();
