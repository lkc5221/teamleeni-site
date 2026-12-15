'use strict';
// Public daily close series. Download per market/fund family so entered symbols
// and calculator values never appear in a request. No third-party scripts.
const ShareQuotes=(()=>{
 const funds={
  "SPDR": "ALLW BIL BILS BWX BWZ CERY CNRG CWB CWI DECO DGT DIA DWX EBND EDIV EEMX EFAX EFIV EMHC EWX FEZ FISR FITE FLRN GAL GII GLD GLDM GMF GNR GWX GXC HAIL HECO HYBL HYMB IBND INKM JNK KBE KCE KIE KOMP KRE LGLV LVLN MBND MDY MDYG MDYV MMK MMTM MYCF MYCG MYCH MYCI MYCJ MYCK MYCL MYCM MYCN MYCO MYCP MYHA MYHB MYHC MYHD MYHE MYHF MYMF MYMG MYMH MYMI MYMJ MYMK MYML NANR NZAC OBND ONEO ONEV ONEY PCHX PRAB PRIV PRSD PSK QEFA QEMM QNDX QUS QWLD RLY ROKT RWO RWR RWX SDY SHE SHM SIMS SJNK SLYG SLYV SMLV SPAB SPBO SPDG SPDW SPEM SPEU SPGM SPHY SPIB SPIN SPIP SPLB SPMB SPMD SPSB SPSM SPTB SPTI SPTL SPTM SPTS SPTU SPY SPYD SPYG SPYM SPYV SPYX SRLN STOT TEKX TFI TIPX TOTL UCBG ULST VLU WDIV WIP XAR XBI XCNY XES XHB XHE XHS XITK XLB XLBI XLC XLCI XLE XLEI XLEM XLF XLFI XLI XLII XLK XLKI XLKM XLP XLPM XLRE XLRI XLSI XLSR XLU XLUI XLV XLVI XLY XLYI XLYM XME XNTK XOP XPH XRT XSD XSW XTL XTN",
  "ProShares": "ACQQ ACRT ACSP AGQ ANTU ANTY BETE BETH BIB BIS BITI BITO BITU BOIL BUYB BZQ COIA CRCA CSM DDM DIG DOG DUG DXD EET EETH EEV EFAD EFO EFU EFZ EMDV EMTY EPV EQQQ EQRR ETHD ETHT EUDV EUM EUO EWV EZJ FB FXP GLL HDG HYHG IGHG ION IQMM IQQQ ISPY ITWO KOLD KRYP LTL MRGR MVV MYY MZZ NOBL NVDB OILK ONLN PAWZ PEX PLTA PSQ PST QB QID QLD QQDN QQQA QQUP QQXL RB REGL REK REW RINF ROM RWM RXD RXL SAA SBB SBIT SCC SCO SDD SDOW SDP SDS SEF SETH SH SIJ SJB SKF SKHU SKYU SLON SMDD SMDV SMN SPCF SPXE SPXN SPXT SPXU SPXV SQQQ SRS SRTY SSG SSO SVXY SZK TBF TBT TBX TDV TINY TMDV TOLZ TQQQ TSLI TTT TWM UBR UBT UCC UCO UCOP UDOW UGE UGL UJB ULE UMDD UPAL UPLT UPRO UPV UPW URE URSP URTY USD UST UVXY UWM UXI UXRP UYG UYM VIXM VIXY XPP YCL YCS YXI ZSL",
  "VanEck": "AFK ANGL BBH BIZD BRF BUZZ CBON CLOB CLOI CMCI CNXT CRAK DAPP DESK DGIN DURA EINC EMBX EMET EMLC ESPO ETHV EVX FLTR GDX GDXJ GENZ GLIN GPZ GRNB HAP HODL HYD HYEM IBOT IDX IHY INDZ ISRA ITM JULV LFEQ MBBB MIG MLN MOAT MOO MORT MOTG MOTI MVAL NLR NODE OIH OUNZ PFXF PIT PPH RAAX RACK REMX RTH SHYD SLX SMB SMH SMHC SMHX SMOG SMOT TRUC TRUD TRUF TRUH TRUI TRUM TRUN TRUO TRUR TRUT TRUU VAVX VBNB VEEM VEFA VNM VSOL WARP XMPT",
  "iShares": "AAXJ ACWI ACWV ACWX AGG AGGM AGZ AIA AIBF AOA AOK AOM AOR AQLT ARTY BAI BALI BALQ BCLO BDVL BDYN BEMB BFLX BGRN BGRO BIDD BILT BINC BITA BKF BLCR BLCV BMED BPAY BREM BRHY BRLN BRTR BTOT BYLD CALI CEMB CLOA CMBS CMDY CMF CNYA COMT CORO CRBN CSHP DGRO DIVB DMAX DMXF DSI DVY DVYA DVYE DYNF EAGG ECH ECNS EDEN EEM EEMA EEMS EEMV EFA EFAV EFG EFNL EFRA EFV EGUS EIDO EIRL EIS EMB EMGF EMHY EMIF EMXC EMXF ENHE ENHI ENHU ENHV ENOR ENZL EPHE EPOL EPP EPU EQLT ERET ESGD ESGE ESGU ESML ESMV ETEC ETHA ETHB EUFN EUHY EUIG EUSA EUSB EVLU EVUS EWA EWC EWD EWG EWH EWI EWJ EWJV EWK EWL EWM EWN EWO EWP EWQ EWS EWT EWU EWUS EWW EWY EWZ EWZS EXI EZA EZU FALN FLOT FXI GARP GGOV GHYG GLOF GMIX GMMF GNMA GOVM GOVT GOVZ GSG GVI HAWX HDV HEEM HEFA HEWJ HEZU HIMU HSCZ HYBB HYDB HYG HYGH HYGW HYXF IAGG IAI IAK IALT IAT IAU IAUM IBAT IBB IBCA IBCB IBDR IBDS IBDT IBDU IBDV IBDW IBDX IBDY IBDZ IBGA IBGB IBGC IBGK IBGL IBGM IBHF IBHG IBHH IBHI IBHJ IBHK IBHL IBHM IBID IBIE IBIF IBIG IBIH IBII IBIJ IBIK IBIL IBIM IBIT IBLC IBMP IBMQ IBMR IBMS IBMT IBMU IBMV IBMW IBMX IBRN IBTG IBTH IBTI IBTJ IBTK IBTL IBTM IBTO IBTP IBTQ IBTR ICF ICLN ICOP ICPI ICSH ICVT IDEF IDEV IDGT IDNA IDRV IDU IDV IDYN IEF IEFA IEI IEMG IEO IETC IEUR IEUS IEV IEZ IFGL IFRA IGBH IGE IGEB IGF IGIB IGLB IGM IGOV IGRO IGSB IGV IHAK IHE IHF IHI IJH IJJ IJK IJR IJS IJT ILCG ILCV ILF ILIT ILTB IMCB IMCG IMCV IMTB IMTM INDA INDY INMU INRO INTF IOO IPAC IQLT IQQ IRTR ISCF ISCG ISCV ISHG ISMF ISTB ISTM ISVL ITA ITB ITDB ITDC ITDD ITDE ITDF ITDG ITDH ITDI ITDJ ITOT IUSB IUSG IUSV IVE IVLU IVV IVVB IVVM IVVW IVW IWB IWC IWD IWF IWL IWM IWMW IWN IWO IWP IWR IWS IWV IWX IWY IXC IXG IXJ IXN IXP IXUS IYC IYE IYF IYG IYH IYJ IYK IYLD IYM IYR IYT IYW IYY IYZ JPXN JXI KSA KWT KXI LCTD LCTU LDEM LDRC LDRH LDRI LDRT LEMB LMUB LQD LQDB LQDH LQDI LQDW LRGF MADE MAXJ MBB MBBA MCHI MEAR MLRG MLRX MMAX MSML MTUM MUB MXI NEAR NYF OEF PABD PABU PFF PICK PMMF POWR QAT QLTA QNXT QTOP QUAL RBTX REET REM REZ RING RXI SCJ SCZ SDG SECU SGOV SHV SHY SHYG SHYM SIZE SLQD SLV SLVP SMAX SMIN SMLF SMMD SMMV SOXX SQLT STEN STIP STSY SUB SUSA SUSB SUSC SUSL SVAL SYSB TCHI TECB TEK TEND TENJ TENM TEXN TFLO THD THRO TIP TLH TLT TLTW TOK TOPC TOPT TUR TWOX UAE URTH USCL USHY USIG USLN USMV USRT USXF VEGI VLUE WOOD WSML XJH XJR XOEF XT XVV",
  "Vanguard": "BIV BLV BND BNDP BNDW BNDX BSV EDV ESGV IVOG IVOO IVOV MGC MGK MGV MUNY VAW VB VBCA VBCB VBCC VBCD VBCE VBCF VBCG VBCH VBCI VBCJ VBIL VBK VBR VCEB VCHY VCIT VCLT VCR VCRB VCRM VCSH VDC VDE VDG VDIG VDV VEA VEU VEXC VFH VFMF VFMO VFMV VFQY VFVA VGHY VGIT VGK VGLT VGMS VGSH VGT VGUS VGVT VHT VIG VIGI VIOG VIOO VIOV VIS VMBS VNQ VNQI VO VOE VONE VONG VONV VOO VOOG VOOV VOT VOX VPL VPLS VPU VSDB VSDM VSGX VSS VT VTC VTEB VTEC VTEI VTEL VTES VTG VTHR VTI VTIP VTP VTV VTWG VTWO VTWV VUG VUSB VUSG VUSV VV VWO VWOB VXF VXUS VYM VYMI",
  "Invesco": "BAB BKLN BMVP BSCA BSCQ BSCR BSCS BSCT BSCU BSCV BSCW BSCX BSCY BSCZ BSGR BSGT BSJQ BSJR BSJS BSJT BSJU BSJV BSJW BSJX BSJY BSMA BSMQ BSMR BSMS BSMT BSMU BSMV BSMW BSMY BSMZ BSSX BSTS BSTU BSTV BTCO CGW CQQQ CSD CSTK CUT CVY CZA DBA DBB DBC DBE DBO DBP DIVG DJD DVVY DWAS EELV EEMO EFAA EQAL EQWL ERTH EVMT FDIQ FLXI FXA FXB FXC FXE FXF FXY GGME GOVI GRPM GRPZ GSY GTO GTOC GTOH GTOQ GTOS HBRD IBBQ ICLO IDHQ IDLV IDMO IFLN IGPT IIGD IMF IMFL IMTG IMVP INTM IPKW IQEE IQEI IQEL IQES IQSZ IROC IUS KBWB KBWD KBWP KBWY KLMN KLMT KNCT MTRA OMFL OMFS PBD PBE PBJ PBP PBTP PBUS PBW PCEF PCY PDBA PDBC PDN PDP PEJ PEY PEZ PFI PFIG PFM PGF PGHY PGJ PGX PHDG PHO PICB PID PIE PIO PIPE PIZ PJP PKB PKW PNQI POWA PPA PRF PRFZ PRN PSCC PSCD PSCE PSCF PSCH PSCI PSCM PSCT PSCU PSI PSL PSP PSR PTF PTH PUI PVI PWB PWV PWZ PXE PXF PXH PXI PXJ PYZ PZA PZT QBIG QETH QEW QOWZ QQA QQHG QQI QQLV QQMG QQQ QQQJ QQQM QQQS QSOL QVML QVMM QVMS QVMT RDIV RFG RFV RPG RPV RSP RSPA RSPC RSPD RSPE RSPF RSPG RSPH RSPM RSPN RSPR RSPS RSPT RSPU RWJ RWK RWL RZG RZV SATO SOXQ SPGP SPHB SPHD SPHQ SPLV SPMO SPVM TAN TBLL TROT UDN UPGD UUP VRIG VRP XLG XMHQ XMLV XMMO XMVM XSHD XSHQ XSLV XSMO XSVM"
};
 const family=new Map();
 for(const [name,list] of Object.entries(funds)) for(const symbol of list.split(' '))family.set(symbol,name);
 const cache=new Map();
 const normalize=s=>s.normalize('NFKC').trim().toUpperCase().replace(/^\$/,'').replace('.','-');
 const valid=s=>/^[A-Z][A-Z0-9]{0,5}(?:-[A-Z0-9]{1,2})?$/.test(s);
 const provider=s=>family.get(s)||'Stocks';
 const origin='https://daggerok.github.io/';
 const source=s=>origin+provider(s)+'/';
 // https://www.nyse.com/trade/hours-calendars (NYSE 2026–2028).
 const holiday=new Set(('2026-01-01 2026-01-19 2026-02-16 2026-04-03 2026-05-25 2026-06-19 2026-07-03 2026-09-07 2026-11-26 2026-12-25 '+
 '2027-01-01 2027-01-18 2027-02-15 2027-03-26 2027-05-31 2027-06-18 2027-07-05 2027-09-06 2027-11-25 2027-12-24 '+
 '2028-01-17 2028-02-21 2028-04-14 2028-05-29 2028-06-19 2028-07-04 2028-09-04 2028-11-23 2028-12-25').split(' '));
 const early=new Set(['2026-11-27','2026-12-24','2027-11-26','2028-07-03','2028-11-24']);
 const zone=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
 function eastern(at){
  const p=Object.fromEntries(zone.formatToParts(at).map(s=>[s.type,s.value]));
  return {date:p.year+'-'+p.month+'-'+p.day,minutes:60*Number(p.hour)+Number(p.minute)};
 }
 const closeTime=date=>early.has(date)?780:960;
 function tradingDay(date){
  const day=new Date(date+'T00:00:00Z').getUTCDay();
  return day>=1&&day<=5&&!holiday.has(date);
 }
 function sessions(now){
  const today=eastern(now),dates=[];
  let time=Date.parse(today.date+'T00:00:00Z');
  for(let i=0;i<10&&dates.length<2;i++,time-=86400000){
   const d=new Date(time).toISOString().slice(0,10);
   if(tradingDay(d)&&(i||today.minutes>=closeTime(d)))dates.push(d);
  }
  return dates;
 }
 function select(feed,symbol,now=Date.now()){
  if(!valid(symbol)||feed?.schemaVersion!==1||feed.basis!=='Close'||!feed.candles||typeof feed.generatedAt!=='string')throw Error('failed');
  const stamp=Date.parse(feed.generatedAt);
  if(!Number.isFinite(stamp)||stamp>now+300000)throw Error('failed');
  const s=feed.candles[symbol];
  if(!s||!Array.isArray(s.D))throw Error('missing');
  const cutoff=eastern(stamp),days=sessions(now);
  // A midday publication may contain an unfinished bar. Require a post-close
  // update and give the provider a 15-minute settlement window.
  for(const date of days){
   if(date>cutoff.date||date===cutoff.date&&cutoff.minutes<closeTime(date)+15)continue;
   const row=s.D.find(item=>Array.isArray(item)&&item[0]===date);
   if(!row)continue;
   const close=row[3];
   if(typeof close!=='number'||!Number.isFinite(close)||close<0.0001||close>9999999||close<row[1]||close>row[2])throw Error('failed');
   if(date===s.asOf&&close!==s.close)throw Error('failed');
   return {symbol,date,price:close.toFixed(Math.abs(close*100-Math.round(close*100))<1e-7?2:4),delayed:date!==days[0],source:source(symbol)};
  }
  throw Error('stale');
 }
 async function fetchGroup(group,force){
  const existing=cache.get(group),now=Date.now();
  if(existing&&(!existing.ready||!force&&now-existing.time<900000))return existing.promise;
  const entry={time:now,ready:false};
  const path=group+'/api/'+group.toLowerCase()+'/candles.json';
  entry.promise=(async()=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetch(origin+path,{cache:force?'no-cache':'default',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!response.ok)throw Error('failed');
    const feed=await response.json();
    if(!feed?.candles||feed.basis!=='Close')throw Error('failed');
    entry.ready=true;return feed;
   }finally{clearTimeout(timer)}
  })();
  cache.set(group,entry);
  try{return await entry.promise}catch(e){cache.delete(group);throw e}
 }
 async function lookup(sym,force=false){
  if(!valid(sym))throw Error('missing');
  return select(await fetchGroup(provider(sym),force),sym);
 }
 return {lookup,normalize,valid,select,sessions,provider};
})();
if(typeof module!=='undefined')module.exports=ShareQuotes;
