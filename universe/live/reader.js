'use strict';
// One audio element throughout the listening session. TTS and media never speak over each other.
window.RiniAudio=(()=>{
 const el=new Audio(), synth=window.speechSynthesis;
 const calmRate=.92;
 function rank(v){
   const s=v.name||'';
   let n=v.default?2:0;
   if(/Nanami|七海|ななみ|Mizuki|O-Ren|Kyoko|きょうこ|京子|女性|female/i.test(s))n+=25;
   if(/natural|neural|premium|enhanced|高品質|自然|拡張|プレミアム|siri/i.test(s))n+=45;
   if(/Google 日本語|Google Japanese/i.test(s))n+=34;
   if(/compact|standard|Haruka|デスクトップ|desktop|コンパクト/i.test(s))n-=20;
   if(/Keita|Ichiro|Otoya|Takumi|Naoki|Hattori|男性|\bmale\b/i.test(s))n-=32;
   return n
 }
 const ja=()=> (synth?.getVoices()||[]).filter(v=>/^ja(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a))[0];
 // Start loading the device catalogue before a reader requests narration.
 synth?.getVoices?.();
 const readAs=s=>s.replace(/Leenie/gi,'リニ').replace(/\bNVDA\b/g,'エヌブイディーエー').replace(/\bOpenAI\b/gi,'オープンエーアイ').replace(/\bCXL\b/g,'シーエックスエル').replace(/\bEPS\b/g,'イーピーエス').replace(/SK hynix/gi,'エスケーハイニックス').replace(/HBM3E/gi,'エイチビーエムスリーイー').replace(/NVIDIA/gi,'エヌビディア').replace(/SECTORON/gi,'セクターオン').replace(/DRAM/g,'ディーラム').replace(/HBM/g,'エイチビーエム').replace(/GPU/g,'ジーピーユー').replace(/TSMC/g,'ティーエスエムシー').replace(/([0-9])GB/g,'$1ギガバイト').replace(/[｜│]/g,'。').replace(/https?:\/\/[^\s]+/gi,'');
 const sum=(s)=>Math.max(.9,Array.from(s).length/(5.6*calmRate));
 function track(parts,mp3){
   const phrases=[];
   for(const txt of parts){
     const sentences=txt.match(/[^。！？]+[。！？]?/gu)||[txt];let current='';
     for(let sentence of sentences){
       if(current.length+sentence.length>82&&current){phrases.push(current);current=''}
       while(sentence.length>108){let n=sentence.lastIndexOf('、',104)+1;if(n<34)n=99;phrases.push(sentence.slice(0,n));sentence=sentence.slice(n)}
       current+=sentence
     }
     if(current.trim())phrases.push(current)
   }
   const list=mp3?parts:phrases;let duration=0;
   const times=list.map(s=>{const start=duration;duration+=sum(s);return start});
   return {parts:list,times,duration,...mp3};
 }
 let serial=0,raf=0,offset=0,began=0,speed=1,idx=0,active=false,utter=null,source,cb,bound=0,watchdog,gap;
 function time(){
   if(!active)return offset;
   if(source.file)return Math.min(source.duration,el.currentTime);
   return Math.min((source.times[idx+1]??source.duration)-.01,offset+(began?(performance.now()-began)*speed*.001:0))
 }
 function halt(){
   const pos=time();serial++;active=false;cancelAnimationFrame(raf);clearTimeout(watchdog);clearTimeout(gap);
   el.onended=el.onerror=el.onloadedmetadata=el.onplaying=el.onpause=null;
   el.pause();if(utter){utter=null;synth.cancel()}
   offset=pos;return pos
 }
 function frame(){
   if(!active)return;
   const t=time(),x=performance.now()/1000;
   let amp=source.env?parseInt(source.env[Math.floor(t*20)]||'0',16)/15:Math.min(1,.14+.64*Math.abs(Math.sin(x*13.5)+.45*Math.sin(x*25))+.2*Number(performance.now()-bound<80));
   if(source.file&&el.readyState<3||!source.file&&!began)amp=0;
   cb.tick(t,amp);
   if(active)raf=requestAnimationFrame(frame)
 }
 function finish(id,err){
   if(id!==serial)return;
   halt();err?cb.fail(err):cb.end()
 }
 function say(id,charPos=0){
   if(id!==serial)return;
   if(idx>=source.parts.length){finish(id);return}
   if(!synth||typeof SpeechSynthesisUtterance==='undefined'){finish(id,'voice');return}
   const line=readAs(source.parts[idx].slice(charPos)).trim();
   if(!line){idx++;offset=source.times[idx]||0;say(id);return}
   const u=new SpeechSynthesisUtterance(line);utter=u;
   const voice=ja();if(voice)u.voice=voice;
   if(!voice&&synth.getVoices().length){finish(id,'voice');return}
   u.lang='ja-JP';u.rate=speed*calmRate;u.pitch=.97;u.volume=.95;began=0;
   u.onstart=()=>{if(serial!==id)return;began=performance.now();clearTimeout(watchdog);cb.playing()};
   u.onboundary=()=>{if(serial===id)bound=performance.now()};
   u.onend=()=>{
     if(serial!==id||utter!==u)return;
     clearTimeout(watchdog);utter=null;began=0;idx++;offset=source.times[idx]??source.duration;
     if(idx>=source.parts.length){finish(id);return}
     gap=setTimeout(()=>say(id),(/[。！？]$/.test(line)?160:85)/speed)
   };
   u.onerror=e=>finish(id,e.error==='not-allowed'?'gesture':'voice');
   watchdog=setTimeout(()=>{if(serial===id&&!began)finish(id,'voice')},6500);
   try{synth.speak(u)}catch{finish(id,'voice')}
 }
 function play(src,pos,rate,callbacks){
   halt();const id=serial;
   source=src;cb=callbacks;speed=rate;active=true;offset=Math.max(0,Math.min(src.duration-.05,pos));began=0;
   if(src.file){
     if(el.getAttribute('src')!==src.file)el.src=src.file;
     const jump=()=>{if(serial!==id)return;try{el.currentTime=offset;el.playbackRate=speed}catch{}};
     if(el.readyState>=1)jump();else el.onloadedmetadata=jump;
     el.onplaying=()=>{if(serial===id)cb.playing()};
     el.onended=()=>finish(id);
     el.onpause=()=>{if(serial===id&&active&&!el.ended&&el.paused)cb.paused?.()};
     el.onerror=()=>finish(id,'audio');
     el.playbackRate=speed;
     el.play().catch(e=>finish(id,e.name==='NotAllowedError'?'gesture':'audio'))
   }else{
     idx=Math.max(0,src.times.findLastIndex(t=>t<=offset));
     const s=src.parts[idx],a=src.times[idx],b=src.times[idx+1]??src.duration;
     let p=Math.floor((offset-a)/(b-a)*s.length);
     if(p>0){const stop=Math.max(s.lastIndexOf('。',p-1),s.lastIndexOf('、',p-1));p=stop>=0?stop+1:0;offset=a+(b-a)*p/s.length}
     say(id,p)
   }
   if(serial===id&&active)raf=requestAnimationFrame(frame)
 }
 return {track,play,halt,time,ja,canSpeak:()=>!!ja(),get active(){return active}}
})();
