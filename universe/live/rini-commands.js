/* Local, deterministic voice intents. No network and no generated answers. */
(() => {
  'use strict';
  const normalize = s => String(s ?? '').normalize('NFKC').toLowerCase();
  const intents = [
    ['yes', /はい|うん|ええ|いいよ|いいですよ|おねがい|お願い(?:します)?|それで(?:お願い)?|その記事(?:を)?(?:お願い(?:します)?|聞きたい|聞く)|続けてください|네|예|응|어그래|그래|좋아(?:요)?|부탁해(?:요)?|그걸로|그기사(?:로|들려줘)|ok|yes|オーケー|오케이/],
    ['no', /いや|いいえ|いえ|結構です|やめておく|今はいい|今はいらない|不要|아니|아니요|아뇨|싫어|괜찮아|됐어|안할래|no/],
    ['pause', /一時停止(?:して)?|ポーズ|待って|ちょっと待って|잠깐(?:만|멈춰)?|일시정지(?:해)?|멈춰|pause/],
    ['stop', /停止(?:して)?|止めて|ストップ|再生を止めて|おしまい|やめて|끝|그만(?:해)?|정지(?:해)?|꺼줘|stop/],
    ['exit', /閉じて|終了(?:して)?|記事を閉じて|マップに戻って|音声(?:操作)?を終了|종료(?:해)?|닫아(?:줘)?|지도로돌아가|exit/],
    ['repeat', /もう(?:一度|1度|一回|1回|いちど)(?:読んで|聞く|お願い|再生)?|リピート|最初から(?:読んで)?|다시(?:읽어|들려|재생해|한번)?|처음부터(?:다시)?|repeat/],
    ['back', /(?:10|十)秒(?:戻して|戻る|前)|戻して|巻き戻し(?:て)?|(?:10|십)초(?:만)?(?:뒤로|전으로|되감기|돌려)|되감기|뒤로|back/],
    ['forward', /(?:10|十)秒(?:進めて|進む|先|送って|飛ばして)|早送り|(?:10|십)초(?:만)?(?:앞으로|건너뛰기|넘겨)|앞으로|forward/],
    ['faster', /(?:もう少し|もっと)?(?:速く|早く)(?:して|読んで)?|スピードを上げて|(?:좀|조금|더|조금더)?(?:빠르게|빨리)(?:읽어|해)?|faster/],
    ['slower', /(?:もう少し|もっと)?(?:遅く|ゆっくり)(?:して|読んで)?|スピードを下げて|(?:좀|조금|더|조금더)?(?:느리게|천천히)(?:읽어|해)?|slower/],
    ['latest', /(?:今日|最新)(?:の)?(?:記事|ニュース|ヘッドライン)(?:を)?(?:始めて|スタート|読んで|聞く|お願い|教えて)?|(?:최신|오늘|새)(?:의)?(?:기사|뉴스)(?:를|로)?(?:시작해|들려|읽어|알려)?|latest/],
    ['next', /次(?:の)?(?:記事|ニュース|話題|おすすめ)?(?:を|に|へ)?(?:進んで|行って|お願い|読んで|聞く|聞かせて|紹介して)?|次の記事にして|つぎ|다음(?:기사|뉴스|소식|추천)?(?:로|를|로넘어가|로넘어가자)?(?:넘겨|틀어|읽어|들려|소개해|보여|부탁해)?|next/],
    ['video', /(?:関連|おすすめの?|次の?|その)?(?:動画|ビデオ|映像)(?:を|で)?(?:見る|観る|見たい|見せて|再生して|再生|お願い|紹介して)?|(?:관련|추천|다음|그)?(?:동영상|영상|비디오)(?:을|를|으로)?(?:보여|틀어|볼래|재생해|소개해|보기)?|video/],
    ['summary', /(?:この記事の)?(?:要約|要点|概要|ダイジェスト|短い方)(?:だけ|版)?(?:を|で)?(?:読んで|読む|聞く|聴く|聞きたい|読み上げて|聞かせて|お願い|再生|して)?|短くまとめて|(?:기사)?(?:요약|요점|핵심|짧게)(?:본|만|으로|을|해|해서)?(?:읽어|듣기|들려|알려|읽어줄래)?|summary/],
    ['full', /(?:この記事の)?(?:全文|本文|全部|全て|すべて|フル)(?:を|で)?(?:読んで|読む|聞く|聴く|聞きたい|読み上げて|聞かせて|お願い|再生)?|詳しく(?:教えて|読んで)?|(?:기사)?(?:전문|본문|전체|전부|다|자세히)(?:로|으로|를|을)?(?:읽어|듣기|들려|알려|읽어줄래)?|full/],
    ['play', /(?:記事を)?(?:再生|再開|スタート|続き|続けて|読んで|聞く|読み上げて)(?:して|から|を読んで)?|(?:기사)?(?:재생|계속|시작|재개|읽어|들려|이어서)(?:해|읽어|들려)?|play/]
  ].map(([action,re])=>[action,new RegExp('^(?:'+re.source+')$','u')]);

  function parse(raw){
    if(typeof raw!=='string'||raw.length>150)return '';
    const s=normalize(raw).replace(/[\s、。，,.。!?！？「」"'~〜・]/gu,'')
      .replace(/^(?:ねえ)?(?:リニー?|リーニ|リンちゃん|リン|리니야|리니|leenie|rini)/u,'')
      .replace(/(?:ください|下さい|いただけますか|주시겠어요|주세요|줘요?|줄래요?)$/u,'');
    if(!s)return '';
    if(/^(?:いいえ|今はいい|今はいらない|안할래|아니요?|아뇨|싫어|됐어|no)$/.test(s))return 'no';
    if(/(?:ない|なく|やめと|違う|やめな|結構ですから|말고|말아|지마|않|싫|아니|안돼|不要|いやだ)/u.test(s))return '';
    // Changes to stored preferences always need an explicit persistence phrase.
    const keep=s.match(/^(?:(?:今後は|これからは|次回からは?|いつも)?(要約|全文)(?:版)?(?:を|で|に)?(?:(?:デフォルト|標準|初期設定|既定)(?:に)?(?:設定|保存)?|保存)(?:して|する|で)?|(?:今後は|これからは|次回からは?|いつも)(要約|全文)(?:だけ|で|に)?(?:読んで|して|お願い)?|(?:앞으로는?|항상|다음부터는?)?(요약|전문|전체)(?:으로|로|을|만)?(?:기본값|기본|디폴트)(?:으로|로)?(?:저장|설정)?(?:해)?|(?:앞으로는?|항상|다음부터는?)(요약|전문|전체)(?:으로만|으로|로|을|만)?(?:읽어|해|들려)?)$/u);
    if(keep||/^(?:앞으로는?|다음부터는?|항상)(?:요약|전문|전체)(?:으로|로|을|만)?(?:저장|설정)(?:해)?$/.test(s))return /要約|요약/.test(s)?'saveSummary':'saveFull';
    for(const [id,re] of intents)if(re.test(s))return id;
    return '';
  }

  const concepts=[
    ['厚さ','厚み','薄く','두께'],['高さ','높이'],['容量','データの量','용량'],['利益','이익','수익'],
    ['株価','주가'],['出荷','출하'],['売上','売り上げ','매출'],['半導体','반도체'],['電力','전력'],
    ['冷却','냉각'],['メモリ','메모리'],['決算','실적'],['マイクロン','micron','마이크론'],
    ['エヌビディア','nvidia','엔비디아'],['データセンタ','데이터센터'],['チップ','칩'],['ウェハ','ウエハ','웨이퍼'],
    ['エイチビーエム','エッチビーエム','hbm','에이치비엠'],['インテル','intel','인텔'],['エスケイハイニックス','skhynix','ハイニックス','sk하이닉스','하이닉스']
  ];
  const compact=t=>normalize(t).replace(/[\s,、]/gu,'');
  function answer(query,paragraphs){
    if(typeof query!=='string'||!Array.isArray(paragraphs)||query.length>180||parse(query))return '';
    let text=compact(query).replace(/^(?:リニー?|リーニ|リンちゃん|リン|리니야|리니|leenie|rini)/,'')
      .replace(/何(?:パーセント|%|倍|枚|段|年|個|億|ドル|ミリ|ですか|が|を)|どれくらい|について|教えて|説明して|知りたい|왜|얼마|몇퍼센트|무엇|알려줘|설명해줘|뭐야|[?！!。]/gu,' ');
    const terms=[];
    for(const names of concepts){
      // Don't reduce specific products like HBM3E to the broader HBM term.
      const found=names.find(n=>text.includes(n)&&!(n==='hbm'&&/hbm[a-z0-9]/.test(text)));
      if(found){terms.push(names);text=text.split(found).join(' ')}
    }
    const weak=/^(?:記事|本文|説明|要点|意味|内容|関連|理由|数字|会社|何|教|教えて|教えてください|具体的|質問|話|最新|ニュース|お願い|いい|the|what|how|many|is|of)$/;
    for(const word of text.match(/[a-z]+[a-z\d]*|\d+(?:\.\d+)?%?|[一-龠々]{2,}|[ァ-ヶー]{2,}/gu)||[]){
      if(!weak.test(word)&&!terms.some(t=>t.includes(word)))terms.push([word])
    }
    if(!terms.length||terms.length>7)return '';
    // Unknown Korean topics should not become a hit just from an isolated acronym.
    if(/[가-힣]{2,}/u.test(text.replace(/(?:관련|대해|에는|인지|인가요|였어|인가|어떻게|됐어|에서|이야|가요|이유|어요|에요|예요|줘요|얼마나|차이|정도|기사|수치|였나|뭔가|일까)/gu,'')))return '';
    const match=(s,n)=>/^[a-z0-9]/.test(n)?new RegExp('(?:^|[^a-z0-9])'+n.replaceAll('.','\\.')+'(?![a-z0-9])').test(s):s.includes(n);
    const hits=s=>terms.map(group=>group.some(n=>match(compact(s),n)));
    let best='',score=-Infinity;
    for(const raw of paragraphs){
      if(typeof raw!=='string'||raw.length>30000)continue;
      const re=/[^。！？!?\n]+[。！？!?]?/gu;
      let m,prev;
      while((m=re.exec(raw))){
        const sentence=m[0].trim();
        if(!sentence||/[?？]$/.test(sentence)||/^(?:目次|ヒント|クイズ|Q\d)/iu.test(sentence)){prev=null;continue}
        let hit=hits(sentence),candidate=sentence;
        if(prev&&!hit.every(Boolean)&&hit.some(Boolean)){
          const a=hits(prev.sentence);
          if(hit.every((z,i)=>z||a[i]))candidate=raw.slice(prev.index,re.lastIndex).trim();
        }
        prev={sentence,index:m.index};
        if(candidate.length<9||candidate.length>230||!hits(candidate).every(Boolean))continue;
        const n=hit.filter(Boolean).length*3+Number(/[0-9０-９]/.test(candidate))*2+Number(/。$/.test(candidate))-candidate.length/350;
        if(n>score){best=candidate;score=n}
      }
    }
    return best;
  }
  window.RiniCommands=Object.freeze({parse,answer});
})();
