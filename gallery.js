'use strict';
const strings={
 ko:{
  "universeType":"3D 지식 지도","universeQuestion":"3D 지도를 탐색하고 리니와 함께 기사 듣기 · 일본어",
  "atlasType":"3D 산업 지도","atlasQuestion":"AI 기업들은 어떻게 연결될까? · 일본어",
  "futsalName":"FUTSAL AI","futsalType":"풋살 감독","futsalQuestion":"같은 선수에게 다른 작전을 주면 결과가 달라질까요?","futsalAlt":"볼트와 노바의 선수 10명이 킥오프를 기다리는 모습","futsal":{"detail":"양 팀의 감독이 되어 AI와 역할을 배정하세요. 경기는 자동으로 진행돼요. 같은 경기 번호에서 전술만 바꿔 경기 기록을 비교해 보세요.","tabs":["킥오프","슈팅 기회"],"notes":["기본 경기에서 볼트가 먼저 공을 찹니다. 팀 전체에 같은 AI를 배정해도 각 선수에게 다른 지시를 내릴 수 있어요.","42초가 지난 순간, 노바의 레온이 7m 거리에서 슛을 시도합니다."],"fields":[[["인원","5 대 5"],["경기 시간","90초"],["코트","실내"]],[["경과 시간","42초"],["볼트 · 노바","1 대 0"],["슈팅 거리","7m"]]]},
  "deepblueName":"DEEP BLUE","deepblueType":"수중 탐험","deepblueQuestion":"몰디브의 수면 아래에는 누가 살고 있을까요?","deepblueAlt":"몰디브 산호초 위를 헤엄치는 바다거북","deepblue":{"detail":"몰디브를 담은 가상 바다에서 산호 정원을 탐험하고, 바다거북과 만타가오리의 모습을 사진으로 남겨 보세요.","tabs":["거북이 석호","만타 해협"],"notes":["입수하면 거북이를 따라 헤엄쳐요. 화면을 끌면 직접 둘러볼 수 있어요.","다이빙 포인트에서 만타 해협을 고르고 가오리와 나란히 헤엄쳐 보세요."],"fields":[[["시작 수심","3.6 m"],["시야","360°"],["유영","자동"]],[["시작 수심","11.0 m"],["시야","360°"],["유영","자유"]]]},"nightshiftName":"NIGHTSHIFT","nightshiftType":"야간 드라이브","nightshiftQuestion":"도쿄의 밤, 직접 운전해 볼까요?","nightshiftAlt":"도쿄의 야간 고속도로","nightshift":{"detail":"가상의 도쿄 고속도로에서 직접 운전하거나 자동 주행으로 야경을 감상하세요.","tabs":["야간 주행","도쿄만"],"notes":["방향키 또는 터치로 조작하세요.","세 가지 시점으로 풍경을 즐겨 보세요."],"fields":[[["코스","2.56 km"],["최고 속도","300 km/h"],["시점","3"]],[["코스","2.56 km"],["최고 속도","300 km/h"],["시점","3"]]]},"skyfallName":"SKYFALL","skyfallType":"360° 스카이다이빙","skyfallQuestion":"후지산이 보이는 4,000m 상공에서 뛰어내린다면?","skyfallAlt":"비행기 문에 걸터앉아 바라본 후지산과 야마나카코","skyfall":{"detail":"BEYOND 첫 번째 비행. 위성사진과 고도 자료로 만든 360° 시뮬레이션에서 직접 점프해 보세요. 실제 촬영 영상도 따로 볼 수 있어요.","tabs":["점프","활공"],"notes":["비행기 문에서 주변을 둘러보고 준비되면 점프하세요.","낙하산을 올려다본 뒤 후지산 쪽으로 시선을 돌려 보세요."],"fields":[[["시작 고도","4,000 m"],["시야","360°"],["최장 시간","1분 14초"]],[["직접 펼치기","10초부터"],["자동 펼치기","42초"],["활공","32초"]]]},
  "pawdashName":"Paw Dash","pawdashType":"동물 경주","pawdashQuestion":"치타는 장거리에서도 이길 수 있을까?","pawdashAlt":"출발선에 선 치타와 토끼, 허스키, 레서판다","pawdash":{"detail":"달릴 동물과 거리를 고르고 체력이 떨어지면 물을 건네 보세요. 릴레이에서는 같은 네 마리로도 순서에 따라 기록이 달라져요.","tabs":["개인전","릴레이"],"notes":["같은 선수로 100m와 400m를 달려 보세요.","팀을 누르고 추천 순서로 기록을 비교해 보세요."],"fields":[[["동물","12종"],["선수","2~6"],["최장","5 km"]],[["팀","2~4"],["주자","4"],["순서","24가지"]]]},"openNote":"전시관에서 앱 열기 버튼을 누른 횟수입니다. 같은 사람의 재방문도 포함해요.",
  "soriName":"소리 정원","soriType":"음악","soriQuestion":"꽃을 심으면 어떤 음악이 피어날까요?","soriAlt":"달빛 아래 연못에서 빛나는 오색 수련","sori":{"detail":"물 위에 꽃을 심어 한 곡을 만들어요. 왼쪽부터 차례로 연주되고, 위로 옮긴 꽃은 더 높은 소리를 내요. 편지와 음악을 담은 카드도 선물할 수 있어요.","tabs":["여름 달빛","봄밤의 연주"],"notes":["이슬을 선택하고 물 위에 세 송이를 심어 하프 소리를 들어 보세요.","봄밤으로 바꾸고 달빛 꽃으로 피아노 선율을 더해 보세요."],"fields":[[["꽃의 음색","5가지"],["풍경","8가지"],["꽃","최대 32송이"]],[["반주","선택"],["음악","WAV"],["카드","HTML"]]]},
  "oneulName":"오늘 하나","oneulType":"집중","oneulQuestion":"지금 내 기운으로 할 수 있는 일은?","oneulAlt":"새벽 호수에 뜬 나룻배와 후지산","oneul":{"detail":"시간과 기운을 고르면 지금 할 일 하나를 추천해요. 자연의 소리와 함께 집중하고, 마친 일과 한 줄 메모를 풍경 엽서로 남겨 보세요.","tabs":["새벽 호수","비 오는 창가"],"notes":["5분과 ‘조금 피곤해’를 고르고 어떤 제안이 나오는지 보세요.","빗소리를 들으며 타이머를 시작해 보세요. 기록은 이 브라우저에만 저장돼요."],"fields":[[["시간 선택","4가지"],["기운","3단계"],["풍경","3곳"]],[["타이머 연장","5분"],["기록","주간"],["엽서","PNG"]]]},
  "auraType":"3D 디자인","auraQuestion":"우산이 빗속을 환하게 비춘다면?","auraAlt":"비 내리는 거리를 밝히는 푸른 우산","auraName":"AURA","aura":{"detail":"투명한 우산을 돌려보고 조명 색과 비의 세기를 바꿔 보세요. 빗소리를 켜고 우산 아래에서 하늘도 올려다보세요.","tabs":["네온 거리","우산 아래"],"notes":["우산을 접었다 펴며 여덟 개의 우산살을 살펴보세요.","저녁 바다에서 오로라 색을 고르고 우산 아래를 눌러 보세요."],"fields":[[["지름","112 cm"],["높이","108 cm"],["우산살","8"]],[["색상","5"],["배경","3"],["사진","PNG"]]]},
  "reefType":"그림 놀이","reefQuestion":"내가 그린 물고기가 헤엄친다면?","reefAlt":"산호초 사이를 헤엄치는 알록달록한 물고기들","reefName":"Doodle Reef","doodlereef":{"detail":"네 가지 물고기에 색을 칠하거나 직접 그려 보세요. 이름을 지어 바다에 풀고 친구에게 선물할 수도 있어요.","tabs":["낮의 바다","밤의 바다"],"notes":["물속을 톡 누르면 먹이를 먹으러 모여요.","달을 눌러 밤으로 바꾸고, 물고기를 눌러 이름을 확인해 보세요."],"fields":[[["모양","4종"],["색상","12색"],["붓 굵기","3종"]],[["저장","16마리"],["그림","PNG"],["선물","링크"]]]},
  "railType":"음악 만들기","railQuestion":"기차가 내 멜로디를 연주한다면?","railAlt":"벚꽃과 바다 사이를 달리는 기차","railName":"MeloRail","melorail":{"detail":"선로 한 바퀴에 네 악기를 담아 보세요. 열기구를 누르면 한 문장이 음악이 돼요.","tabs":["섬 전체","야간 열차"],"fields":[[["Steps","32"],["BPM","98"],["Tracks","4"]],[["Audio","WAV"],["Score","MIDI"],["Video","720p"]]],"notes":["칸을 눌러 음을 바꾸고 재생해 보세요.","밤을 선택하고 기차를 따라가 보세요."]},
  phoneScan:'폰으로 열기',
  "fitType":"투자 계산기","fitQuestion":"엔화 예산으로 미국 주식을 몇 주 살 수 있을까?","fitNote":"한국어 · 일본어 · 영어","fitAlt":"ShareFit · $120 × 5 · ¥166 / USD","sharefit":{"detail":"10만 엔으로 120달러짜리 미국 주식을 산다면? 수수료 없이 환율만 1엔 바꿔 보세요.","tabs":["¥166 / USD","¥167 / USD"],"fields":[[["예상 수량","5주"],["매수 금액","¥99,600"],["잔액","¥400"]],[["예상 수량","4주"],["매수 금액","¥80,160"],["잔액","¥19,840"]]],"notes":["5주를 사고 400엔이 남아요.","5주에 100,200엔이 필요해 200엔이 모자라요."]},
  title:'Team LeeNi Lab · 공식 앱 전시관',gallery:'앱 전시관',about:'팀 소개',
  "lede": "상상이 현실이 되는 곳.", "underQuestion": "우리가 걷는 도로 아래엔 무엇이 있을까?", "underType": "3D 지하 탐험", "underAlt": "도로 아래로 배관과 지하철이 보이는 도시 단면", "underNote": "한국어 · 가상 도시", "underName": "Undergrid", "undergrid": {"detail": "거리에서 출발해 상수도관과 공동구, 지하철을 거쳐 건물을 받치는 말뚝까지 살펴보세요.", "tabs": ["도시 단면", "하수 터널"], "fields": [[["시점", "원거리"], ["회전", "드래그"], ["확대", "휠"]], [["시점", "2인칭"], ["이동", "WASD"], ["상하", "Q / E"]]], "notes": ["도시를 돌려 건물 아래 말뚝을 찾아보세요. 레이어에서 지층만 걷어 낼 수도 있어요.", "탐사선을 따라 물길을 지나 보세요. 자동 탐험을 누르면 다음 장소로 이어져요."]},"postName":"별고래 우체국","postQuestion":"아기 고래의 편지를 엄마에게 전할 수 있을까?","postType":"도트 어드벤처","postAlt":"우체국 앞에서 별고래를 올려다보는 여우 우체부 소리","postPlay":"게임 시작","postNote":"한국어 게임 · PC와 모바일","postCopy":"게임 링크 복사","starwhale":{"detail":"엄마와 헤어진 아기 별고래가 편지를 썼어요. 여우 우체부 소리와 함께 밤하늘을 건너 보세요.","tabs":["달맞이 포구","하늘 물길"],"fields":[[["배달부","소리"],["걷기","← →"],["이단 점프","스페이스 두 번"]],[["탈것","종이비행기"],["높이 조절","↑ ↓"],["모을 별빛","6개"]]],"notes":["바람종을 울릴까요, 등불을 밝힐까요? 방울이에게 한 대답에 따라 만나는 친구와 결말이 달라져요.","편지를 타고 반짝이는 별빛을 따라가세요. 휴대폰에서는 손가락으로 비행 높이를 조절할 수 있어요."]},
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
  "universeType":"3D知識マップ","universeQuestion":"3Dマップで記事を探し、リニの声で要約や全文を聞く。",
  "atlasType":"3D産業マップ","atlasQuestion":"AI企業はどこでつながっている？",
  "futsalName":"FUTSAL AI","futsalType":"フットサル監督","futsalQuestion":"同じ選手でも、指示を変えると試合はどう変わる？","futsalAlt":"キックオフを待つボルトとノヴァの選手10人","futsal":{"detail":"両チームの監督としてAIと役割を決めたら、あとは観戦。同じ試合番号で戦術だけを変えて、試合記録を比べてみましょう。","tabs":["キックオフ","シュートの瞬間"],"notes":["初戦はボルトのキックオフ。同じAIを全員に割り当てても、選手ごとに違う指示を出せます。","開始42秒、ノヴァのレオンが7メートルの距離からシュートを放ちます。"],"fields":[[["人数","5対5"],["試合時間","90秒"],["コート","屋内"]],[["経過時間","42秒"],["ボルト対ノヴァ","1対0"],["シュート距離","7m"]]]},
  "deepblueName":"DEEP BLUE","deepblueType":"水中探検","deepblueQuestion":"モルディブの海にはどんな生き物がいる？","deepblueAlt":"モルディブのサンゴ礁の上を泳ぐウミガメ","deepblue":{"detail":"モルディブをイメージした仮想の海へ。サンゴの庭を泳ぎ、ウミガメやマンタの写真を撮ってみましょう。","tabs":["ウミガメの礁湖","マンタ海峡"],"notes":["ウミガメと一緒に泳ぎながら、ドラッグで周囲を見渡せます。","ダイビングポイントをマンタ海峡に切り替えて、マンタと泳いでみましょう。"],"fields":[[["開始水深","3.6 m"],["視野","360°"],["遊泳","自動"]],[["開始水深","11.0 m"],["視野","360°"],["遊泳","自由"]]]},"nightshiftName":"NIGHTSHIFT","nightshiftType":"夜間ドライブ","nightshiftQuestion":"夜の東京でハンドルを握ってみませんか？","nightshiftAlt":"東京の夜の高速道路","nightshift":{"detail":"架空の東京の高速道路を自分で運転したり、自動走行で夜景を楽しんだりできます。","tabs":["夜間走行","東京湾"],"notes":["矢印キーまたはタッチで操作します。","3つの視点で景色を楽しめます。"],"fields":[[["コース","2.56 km"],["最高速度","300 km/h"],["視点","3"]],[["コース","2.56 km"],["最高速度","300 km/h"],["視点","3"]]]},"skyfallName":"SKYFALL","skyfallType":"360°スカイダイビング","skyfallQuestion":"富士山を眺めながら高度4,000mから飛んだら？","skyfallAlt":"機体のドアから眺める富士山と山中湖","skyfall":{"detail":"BEYONDの第1作。衛星画像と標高データで再現した360°の空を飛んでみよう。実写映像も別に楽しめます。","tabs":["ジャンプ","滑空"],"notes":["機内から周りを見渡して、好きなときにジャンプ。","開いたパラシュートを見上げてから富士山に視線を戻してみよう。"],"fields":[[["開始高度","4,000 m"],["視界","360°"],["最長時間","1分14秒"]],[["手動開傘","10秒後～"],["自動開傘","42秒後"],["滑空","32秒"]]]},
  "pawdashName":"Paw Dash","pawdashType":"動物レース","pawdashQuestion":"長距離でもチーターが勝つ？","pawdashAlt":"スタートに並ぶチーター、ウサギ、ハスキーとレッサーパンダ","pawdash":{"detail":"動物と距離を選んでスタート。疲れたら水を渡して応援しましょう。リレーは同じ4匹でも走順でタイムが変わります。","tabs":["個人戦","リレー"],"notes":["同じ選手で100mと400mを走ってみよう。","チームを選んで、おすすめの走順と比較しよう。"],"fields":[[["動物","12種類"],["選手","2〜6"],["最長","5 km"]],[["チーム","2〜4"],["走者","4"],["走順","24通り"]]]},"openNote":"展示室でアプリを開くボタンが押された回数です。再訪を含みます。",
  "soriName":"音の庭","soriType":"音楽","soriQuestion":"花を植えると、どんな曲が咲く？","soriAlt":"月夜の池に浮かぶ色とりどりの光るスイレン","sori":{"detail":"水面に花を咲かせて一曲を作りましょう。左から順に音が鳴り、上に動かすと高い音になります。手紙を添えて音楽カードを贈れます。","tabs":["夏の月明かり","春の夜の演奏"],"notes":["しずくを選び、三輪の花を咲かせてハープの音を聴いてみましょう。","春の夜に切り替え、月光の花でピアノの音を重ねてみましょう。"],"fields":[[["音色","5種類"],["風景","8種類"],["花","最大32輪"]],[["伴奏","切替可"],["音楽","WAV"],["カード","HTML"]]]},
  "oneulName":"今日ひとつ","oneulType":"集中","oneulQuestion":"今の自分にちょうどいいことは？","oneulAlt":"夜明けの湖に浮かぶ小舟と富士山","oneul":{"detail":"時間と気分に合うことをひとつ選び、自然の音とともに集中。終わったら、ひとこと添えて風景のポストカードに残せます。","tabs":["夜明けの湖","雨の窓辺"],"notes":["「5分」と「お疲れ気味」を選んで、今できそうなことを探しましょう。","雨音を聞きながらタイマーをスタート。記録はこのブラウザにのみ保存されます。"],"fields":[[["時間の選択肢","4つ"],["調子","3段階"],["風景","3種類"]],[["延長","5分"],["記録","週間"],["ポストカード","PNG"]]]},
  "auraType":"3Dデザイン","auraQuestion":"傘の光で雨を照らしたら？","auraAlt":"雨の街を照らす青い傘","auraName":"AURA","aura":{"detail":"透明な傘を回し、光の色や雨の強さを変えてみましょう。雨音をオンにして傘の下から空を見上げてみてください。","tabs":["夜の街","傘の下"],"notes":["傘を開閉して、8本の骨の動きを見てみましょう。","夕暮れの海で紫の光を選び、傘の下から雨を眺めてみましょう。"],"fields":[[["直径","112 cm"],["全長","108 cm"],["親骨","8"]],[["色","5"],["背景","3"],["写真","PNG"]]]},
  "reefType":"お絵かき","reefQuestion":"描いた魚が泳ぎだしたら？","reefAlt":"サンゴ礁の間を泳ぐ色とりどりの魚たち","reefName":"Doodle Reef","doodlereef":{"detail":"4種類の魚に色を塗ったり、白紙に自由に描いたり。名前をつけて海に放し、友達にも贈れます。","tabs":["昼の海","夜の海"],"notes":["水をタップするとエサを食べに集まります。","月をタップして夜の海へ。魚をタップすると名前が見えます。"],"fields":[[["形","4種類"],["色","12色"],["太さ","3種類"]],[["保存","16匹"],["画像","PNG"],["ギフト","リンク"]]]},
  "railType":"音楽づくり","railQuestion":"汽車があなたのメロディーを奏でたら？","railAlt":"桜と海の間を走る汽車","railName":"MeloRail","melorail":{"detail":"島を一周する線路に4つの楽器の音を並べよう。気球を押すと言葉が音楽に変わります。","tabs":["島全体","夜の汽車"],"fields":[[["Steps","32"],["BPM","98"],["Tracks","4"]],[["Audio","WAV"],["Score","MIDI"],["Video","720p"]]],"notes":["マスを押して音を変え、再生してみよう。","夜に切り替えて汽車を追いかけよう。"]},
  phoneScan:'スマホで開く',
  "fitType":"投資ツール","fitQuestion":"円の予算で米国株は何株買える？","fitNote":"日本語 · 韓国語 · 英語","fitAlt":"ShareFit · $120 × 5 · ¥166 / USD","sharefit":{"detail":"予算10万円で1株120ドルの米国株を買う例です。手数料はゼロとしてレートを1円変えてみましょう。","tabs":["¥166 / USD","¥167 / USD"],"fields":[[["株数","5株"],["買付額","¥99,600"],["残金","¥400"]],[["株数","4株"],["買付額","¥80,160"],["残金","¥19,840"]]],"notes":["5株買うと400円残ります。","5株には100,200円が必要で、200円足りません。"]},
  title:'Team LeeNi Lab · 公式アプリギャラリー',gallery:'アプリ一覧',about:'チーム紹介',
  "lede": "想像が現実になる場所。", "underQuestion": "いつも歩く道路の下には何がある？", "underType": "3D地下探検", "underAlt": "配管と地下鉄が見える街の断面", "underNote": "韓国語版 · 架空の都市", "underName": "Undergrid", "undergrid": {"detail": "地上から水道管や共同溝、地下鉄、建物を支える杭まで探検できます。", "tabs": ["街の断面", "下水道"], "fields": [[["視点", "全景"], ["回転", "ドラッグ"], ["拡大", "ホイール"]], [["視点", "追従"], ["移動", "WASD"], ["上下", "Q / E"]]], "notes": ["街を回して建物の下にある杭を探そう。地層を非表示にすることもできます。", "探査機と水路を進もう。自動探検なら次の場所へ移動します。"]},"postName":"星くじら郵便局","postQuestion":"子くじらの手紙をお母さんに届けられるかな？","postType":"ドット絵アドベンチャー","postAlt":"郵便局の前で星くじらを見上げるキツネの郵便屋さん、ソリ","postPlay":"遊ぶ","postNote":"韓国語版 · PCとスマホに対応","postCopy":"リンクをコピー","starwhale":{"detail":"お母さんとはぐれた星くじらの子が手紙を書きました。キツネの郵便屋さん、ソリと一緒に夜空を渡りましょう。","tabs":["月見の港","空の水路"],"fields":[[["郵便屋さん","ソリ"],["移動","← →"],["二段ジャンプ","スペースを2回"]],[["乗り物","紙飛行機"],["高さの調整","↑ ↓"],["集める星の光","6個"]]],"notes":["風鈴を鳴らす？ それとも明かりを灯す？ 港での選択で、出会う仲間と物語の結末が変わります。","手紙に乗って星の光を追いかけましょう。スマホでは指を上下に動かして高さを調整できます。"]},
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
  "universeType":"3D knowledge map","universeQuestion":"Listen to Rini read the headlines in Japanese or explore the 3D map.",
  "atlasType":"3D industry map","atlasQuestion":"How are AI companies connected? · Japanese",
  "futsalName":"FUTSAL AI","futsalType":"Futsal manager","futsalQuestion":"Can one tactical change turn a match around?","futsalAlt":"Ten players from Volt and Nova lined up for kickoff","futsal":{"detail":"Choose the AI and role for each player, then watch both teams play. Keep the match number the same and change one tactic to compare the results.","tabs":["Kickoff","Shot on goal"],"notes":["Volt kick off in the opening match. Give each player a different job, even if the whole team shares one AI model.","At 42 seconds, Leon takes a shot from seven metres out for Nova."],"fields":[[["Players","5v5"],["Duration","90 sec"],["Court","Indoor"]],[["Elapsed","42 sec"],["Volt vs Nova","1–0"],["Shot distance","7 m"]]]},
  "deepblueName":"DEEP BLUE","deepblueType":"Ocean dive","deepblueQuestion":"What swims just below the surface of the Maldives?","deepblueAlt":"A sea turtle over a Maldivian reef","deepblue":{"detail":"Explore a virtual Maldivian reef, swim alongside a green sea turtle and photograph the mantas.","tabs":["Turtle Lagoon","Manta Pass"],"notes":["Dive in to follow a turtle. Drag to take over and look around.","Switch dive sites to glide beside the manta rays in deeper water."],"fields":[[["Start depth","3.6 m"],["View","360°"],["Swim","Guided"]],[["Start depth","11.0 m"],["View","360°"],["Swim","Free"]]]},"nightshiftName":"NIGHTSHIFT","nightshiftType":"Night drive","nightshiftQuestion":"Ready to take the wheel in Tokyo after dark?","nightshiftAlt":"Tokyo expressway at night","nightshift":{"detail":"Drive a fictional Tokyo expressway or switch to automatic and enjoy the city lights.","tabs":["Night drive","Tokyo Bay"],"notes":["Use the arrow keys or touch controls.","Explore the skyline from three viewpoints."],"fields":[[["Course","2.56 km"],["Top speed","300 km/h"],["Views","3"]],[["Course","2.56 km"],["Top speed","300 km/h"],["Views","3"]]]},"skyfallName":"SKYFALL","skyfallType":"360° skydive","skyfallQuestion":"Would you jump from 4,000 m above Lake Yamanaka?","skyfallAlt":"Mount Fuji and Lake Yamanaka from the aircraft door","skyfall":{"detail":"In the first episode of BEYOND, take a 360° jump over terrain built from satellite imagery and elevation data. Watch real 360° films separately.","tabs":["Jump","Glide"],"notes":["Look around from the aircraft door. Jump when you’re ready.","Look up at the canopy, then turn back toward Mount Fuji."],"fields":[[["Start","4,000 m"],["View","360°"],["Up to","1 min 14 s"]],[["Manual","From 10 s"],["Auto","42 s"],["Glide","32 s"]]]},
  "pawdashName":"Paw Dash","pawdashType":"Animal racing","pawdashQuestion":"Can a cheetah win a distance race?","pawdashAlt":"Cheetah, bunny, husky and red panda on the track","pawdash":{"detail":"Choose your runners and distance. Give a tired racer water, or swap the order of your relay team to beat your best time.","tabs":["Solo","Relay"],"notes":["Try 100 m and 400 m with the same lineup.","Pick a team and compare all 24 running orders."],"fields":[[["Animals","12"],["Racers","2–6"],["Longest","5 km"]],[["Teams","2–4"],["Runners","4"],["Orders","24"]]]},"openNote":"Open button clicks in this gallery, including repeat visits.",
  "soriName":"SORI","soriType":"Music","soriQuestion":"What does a garden sound like?","soriAlt":"Luminous water lilies on a moonlit pond","sori":{"detail":"Plant flowers on a pond to compose a melody. They play from left to right. Move a bloom higher for a higher note, then send the music with a personal note.","tabs":["Summer moon","Spring night"],"notes":["Choose Dew and plant three flowers to hear a harp melody.","Switch to a spring night and add Moon flowers to bring in the piano."],"fields":[[["Voices","5"],["Scenes","8"],["Flowers","Up to 32"]],[["Backing","Optional"],["Audio","WAV"],["Card","HTML"]]]},
  "oneulName":"Just One","oneulType":"Focus","oneulQuestion":"What’s one thing you have the energy for?","oneulAlt":"A wooden boat on a quiet lake below Mount Fuji at dawn","oneul":{"detail":"Pick a task that fits your time and energy. Focus to nature sounds, then keep a line about your day on a landscape postcard.","tabs":["Lake at dawn","Rainy window"],"notes":["Try five minutes and low energy to find a small place to start.","Start the timer with rain in the background. Your journal stays in this browser."],"fields":[[["Time options","4"],["Energy levels","3"],["Views","3"]],[["Extension","5 min"],["Journal","Weekly"],["Postcard","PNG"]]]},
  "auraType":"3D design","auraQuestion":"What if your umbrella lit up the rain?","auraAlt":"A glowing blue umbrella on a rainy street","auraName":"AURA","aura":{"detail":"Turn a translucent umbrella in the rain. Change the light, adjust the downpour and listen to drops tapping the canopy.","tabs":["Neon city","Underneath"],"notes":["Fold and open the umbrella to watch all eight ribs move.","Choose Aurora at Dusk bay and look up from beneath the canopy."],"fields":[[["Diameter","112 cm"],["Height","108 cm"],["Ribs","8"]],[["Colors","5"],["Scenes","3"],["Photo","PNG"]]]},
  "reefType":"Drawing","reefQuestion":"What if your drawing could swim?","reefAlt":"Colorful little fish swimming above a coral reef","reefName":"Doodle Reef","doodlereef":{"detail":"Color one of four fish or draw your own creature. Give it a name, let it swim and send it to a friend.","tabs":["Day reef","Night reef"],"notes":["Tap the water and watch the fish dart over for a snack.","Tap the moon for a night swim. Tap any fish to see its name."],"fields":[[["Shapes","4"],["Colors","12"],["Brush sizes","3"]],[["Save up to","16 fish"],["Picture","PNG"],["Gift","Link"]]]},
  "railType":"Music studio","railQuestion":"What if a train could play your tune?","railAlt":"A miniature train by the sea beneath a snowy peak","railName":"MeloRail","melorail":{"detail":"Write a loop for four instruments on an island railway. Tap the hot air balloon to turn a phrase into music.","tabs":["Island","Night train"],"fields":[[["Steps","32"],["BPM","98"],["Tracks","4"]],[["Audio","WAV"],["Score","MIDI"],["Video","720p"]]],"notes":["Tap a square to change a note, then press Play.","Choose Night and switch to Follow to ride alongside the train."]},
  phoneScan:'Scan to open',
  "fitType":"Calculator","fitQuestion":"How many US shares can you buy with yen?","fitNote":"English · 日本語 · 한국어","fitAlt":"ShareFit · $120 × 5 · ¥166 / USD","sharefit":{"detail":"Try a ¥100,000 budget at $120 per share, with no fees. What changes when the exchange rate shifts by one yen?","tabs":["¥166 / USD","¥167 / USD"],"fields":[[["Shares","5"],["Cost","¥99,600"],["Cash left","¥400"]],[["Shares","4"],["Cost","¥80,160"],["Cash left","¥19,840"]]],"notes":["Five shares leave ¥400.","Five shares cost ¥100,200. You are ¥200 short."]},
  title:'Team LeeNi Lab · App Gallery',gallery:'App Gallery',about:'About',
  "lede": "Where Imagination Becomes Reality.", "underQuestion": "What lies underneath the streets we walk on?", "underType": "3D exploration", "underAlt": "City cutaway showing pipes and a subway", "underNote": "Korean interface · Fictional city", "underName": "Undergrid", "undergrid": {"detail": "Follow water pipes and service passages, visit a subway platform and see how deep foundation piles reach.", "tabs": ["Cutaway", "Sewer"], "fields": [[["View", "Orbit"], ["Rotate", "Drag"], ["Zoom", "Wheel"]], [["View", "Follow"], ["Move", "WASD"], ["Lift", "Q / E"]]], "notes": ["Rotate the city to find the piles beneath the buildings. Hide the soil to see more.", "Follow the probe along the channel or start a guided tour to travel onward."]},"postName":"Starwhale Post","postQuestion":"Can you deliver a baby whale’s letter to her mother?","postType":"Pixel adventure","postAlt":"Sori, the fox courier, looking up at a starwhale outside the post office","postPlay":"Play","postNote":"Korean game · Desktop and mobile","postCopy":"Copy game link","starwhale":{"detail":"A little starwhale has lost sight of her mother. Join Sori the fox on a nighttime delivery across the sky.","tabs":["Moonlit Harbor","Sky Channel"],"fields":[[["Courier","Sori"],["Move","← →"],["Double jump","Space twice"]],[["Ride","Paper plane"],["Altitude","↑ ↓"],["Collect","6 stars"]]],"notes":["Ring the wind chimes or light the lanterns? Your choice at the harbor changes who you meet and how the story ends.","Ride the letter and follow the stars. On a phone, slide your finger up and down to guide the paper plane."]},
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
 futsal:{art:'futsal',media:['futsal-0.webp','futsal-1.webp']},
 deepblue:{art:'deepblue',media:['deepblue-1.svg','deepblue-2.svg']},
 nightshift:{art:'nightshift',media:['nightshift-0.svg','nightshift-1.svg']},
 skyfall:{art:'skyfall',media:['skyfall-0.webp','skyfall-1.webp']},
 pawdash:{art:'pawdash',media:['pawdash-0.webp','pawdash-1.webp']},
 sori:{art:'sori',media:['sori-0.webp','sori-1.webp']},
 oneul:{art:'oneul',media:['oneul-0.webp','oneul-1.webp']},
 aura:{art:'aura',media:['aura-0.webp','aura-1.webp']},
 doodlereef:{art:'reef',media:['reef-0.webp','reef-1.webp']},
 melorail:{art:'rail',media:['rail-0.webp','rail-1.webp']},
 sharefit:{art:'fit',media:['fit-0.webp','fit-1.webp']},
 undergrid:{art:'under',media:['under-0.webp','under-1.webp']},
 starwhale:{art:'post',media:['post-0.webp','post-1.webp']},
 waferworks:{art:'factory',media:['fab-0.webp','fab-1.webp'],numbers:[['37','37.3','79.2'],['60','23.7','36.4']]},
 riverfold:{art:'river',media:['river-1.webp','river-3.webp'],numbers:[['212','27.0','23'],['240','12.3','4']]},
 roomflow:{art:'home',media:['home-0.svg','home-30.svg'],numbers:[['23.2','1.5','16.7'],['22.8','0.0','16.3']]}
};
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const lang=$('#lang'),dialog=$('dialog'),choices=all('.switch button'),media=all('#visual img')
const query=new URL(location.href)
const pref=query.searchParams.get('lang')||'en'
lang.value=Object.hasOwn(strings,pref)?pref:'en'
const copy=()=>strings[lang.value]
let active
function translate(){
 const text=copy()
 const futsalLink=$('#futsal .launch');if(futsalLink)futsalLink.href='https://asl-futsal.lee-kyuchang.chatgpt.site/?lang='+lang.value
 const reefLink=$('#deepblue .launch');if(reefLink)reefLink.href='https://beyond-blue.lee-kyuchang.chatgpt.site/?lang='+lang.value
 const driveLink=$('#nightshift .launch');if(driveLink)driveLink.href='https://beyond-tokyo.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#skyfall .launch').href='https://beyond-fuji.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#pawdash .launch').href='https://paw-dash.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#sori .launch').href='https://sori-garden.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#oneul .launch').href='https://oneul-hana-gyuchang.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#doodlereef .launch').href='https://doodle-reef.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#melorail .launch').href='https://melorail.lee-kyuchang.chatgpt.site/?lang='+lang.value
 $('#sharefit .launch').href='shares/?lang='+lang.value
 document.documentElement.lang=lang.value; document.title=text.title
 all('[data-t]').forEach(el=>el.textContent=text[el.dataset.t])
 all('[data-alt]').forEach(el=>el.alt=text[el.dataset.alt])
 $('#closePreview').setAttribute('aria-label',text.close)
 all('article').forEach(el=>{
  const name=el.querySelector('h2').textContent.trim()
  el.querySelector('.cover').setAttribute('aria-label',name+' · '+(el.querySelector('a.cover')?text.play:text.preview))
  el.querySelector('.launch').setAttribute('aria-label',name+' · '+(['starwhale','pawdash','futsal'].includes(el.id)?text.postPlay:text.play))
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
 const game=id==='futsal'||id==='starwhale'||id==='pawdash',ui=copy()
 $('.darkline p').textContent=(id==='melorail'||id==='doodlereef'||id==='aura'||id==='oneul'||id==='sori'||id==='pawdash'||id==='futsal'||id==='deepblue'||id==='nightshift'||id==='skyfall')?'English · 日本語 · 한국어':game?ui.postNote:id==='undergrid'?ui.underNote:id==='sharefit'?ui.fitNote:ui.note
 $('#openApp span').textContent=game?ui.postPlay:ui.play
 $('#appLink span').textContent=game?ui.postCopy:ui.copy
 $('.switch').setAttribute('aria-label',name+' · '+copy().preview)
 choices.forEach((btn,i)=>{
  btn.textContent=info.tabs[i]
  media[i].alt=name+' · '+info.tabs[i]
  media[i].src=app.media[i].startsWith('https://')?app.media[i]:'media/'+app.media[i]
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
for(const a of all('#starwhale .launch,#sori .launch,#pawdash .launch,#futsal .launch,#deepblue .launch,#nightshift .launch,#skyfall .launch,#openApp')){
 a.addEventListener('click',()=>{if(requested&&(a.href===$('#starwhale .launch').href||a.href===$('#futsal .launch')?.href||a.href===$('#deepblue .launch')?.href||a.href===$('#nightshift .launch')?.href||a.href===$('#skyfall .launch').href||a.href===$('#pawdash .launch').href||a.href===$('#sori .launch').href))stop()})
}
window.addEventListener('pagehide',stop)
translate()

const api='https://teamleeni-gallery-counts.onlyjesus5221.workers.dev/'
const totals={},recent={}
function counters(){
 for(const card of all('article')){
  const n=totals[card.id]
  if(n==null)continue
  let tag=card.querySelector('.opens')
  if(!tag){tag=document.createElement('span');tag.className='opens';card.querySelector('.info div').append(tag)}
  const x=n.toLocaleString(lang.value)
  tag.textContent=lang.value==='ko'?'앱 열기 '+x+'회':lang.value==='ja'?'起動 '+x+' 回':x+(n===1?' open':' opens')
  tag.title=copy().openNote
 }
}
async function count(id){
 try{
 const r=await fetch(api+(id||'counts'),{method:id?'POST':'GET',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true})
 if(!r.ok)return
 const values=await r.json()
 for(const el of all('article')){
  const key=el.id
  if(!id||key===id)totals[key]=Math.max(totals[key]||0,values[key]||0)
 }
 counters()
 }catch{}
}
function record(e){
 const link=e.target.closest('article .launch,#openApp')
 if(!link||e.defaultPrevented||e.type==='auxclick'&&e.button!==1)return
 const id=link.closest('article')?.id||active
 if(!id||Date.now()-recent[id]<2000)return
 recent[id]=Date.now();count(id)
}
document.addEventListener('click',record)
document.addEventListener('auxclick',record)
lang.addEventListener('change',counters)
count()
