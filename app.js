/* ===== 見本データ：サンフランシスコ1日コース。位置・距離・時間・道順は例 ===== */
const CITY='San Francisco';
const DEFAULT=[
 {id:'hotel',k:'hotel',mark:'宿',ja:'ホテル（見本）',en:'The Westin St. Francis',q:'The Westin St. Francis San Francisco',addr:'335 Powell St, San Francisco, CA 94102',lat:37.7877,lng:-122.4087,look:'ユニオンスクエアに面した大きなホテルです。正面玄関の形を覚えておきましょう。'},
 {id:'usq',k:'sight',mark:'1',ja:'ユニオンスクエア',en:'Union Square',q:'Union Square, San Francisco',lat:37.7880,lng:-122.4075,look:'中央に高い柱が立つ広場です。まわりは百貨店です。',
  from:'hotel',mv:{mode:'walk',min:2,m:150,steps:[['ホテルの正面玄関を出る','目の前が広場です'],['横断歩道を渡る','信号を待って、まっすぐ'],['広場の中央へ進む','高い柱が目印です']]}},
 {id:'gate',k:'sight',mark:'2',ja:'ドラゴンゲート',en:"Dragon's Gate (Chinatown)",q:"Dragon's Gate Chinatown San Francisco",lat:37.7907,lng:-122.4056,look:'緑の屋根の門です。ここからチャイナタウンが始まります。',
  from:'usq',mv:{mode:'walk',min:7,m:500,steps:[['広場の北東の角へ','ホテルと反対側の角です'],['グラント通りを北へ300m','ゆるい上り坂です'],['緑の屋根の門が正面に','ここがチャイナタウンの入口です']]}},
 {id:'pyr',k:'sight',mark:'3',ja:'トランスアメリカ・ピラミッド',en:'Transamerica Pyramid',q:'Transamerica Pyramid San Francisco',lat:37.7952,lng:-122.4028,look:'とがった三角のビルです。ふもとに小さな公園があります。',
  from:'gate',mv:{mode:'walk',min:14,m:1000,steps:[['門をくぐって、まっすぐ500m','店の多い通りです'],['150m先を右へ','とがった高いビルが見えます'],['ビルに向かって350m','ふもとに小さな公園があります']]}},
 {id:'ferry',k:'meal',mark:'昼',ja:'昼食：フェリービルディング',en:'Ferry Building Marketplace',q:'Ferry Building Marketplace San Francisco',lat:37.7955,lng:-122.3937,look:'時計台のある建物です。中に食べ物の店が並びます。',
  from:'pyr',mv:{mode:'walk',min:13,m:950,steps:[['海の方向（東）へ700m','ゆるい下り坂です'],['大きな通りを渡る','時計台が正面に見えます'],['時計台の建物に入る','中に食べ物の店が並びます']]}},
 {id:'pier7',k:'sight',mark:'4',ja:'ピア7（海の見える桟橋）',en:'Pier 7',q:'Pier 7 San Francisco',lat:37.7990,lng:-122.3970,look:'街灯の並ぶ木の桟橋です。海と橋が見えます。',
  from:'ferry',mv:{mode:'walk',min:7,m:500,steps:[['建物を出て、海を右に見て歩く','広い歩道です'],['まっすぐ450m','ベンチが多くあります'],['右の木の桟橋へ','街灯が並ぶ桟橋です']]}},
 {id:'cafe',k:'cafe',mark:'茶',ja:'カフェ：ブルーボトルコーヒー',en:'Blue Bottle Coffee (Mint Plaza)',q:'Blue Bottle Coffee Mint Plaza San Francisco',lat:37.7826,lng:-122.4078,look:'小さな広場に面したカフェです。入口は広場側です。',
  from:'pier7',mv:{mode:'subway',min:25,a:'Embarcadero',aJa:'エンバーカデロ駅',b:'Powell St',bJa:'パウエル駅',
   steps:[['エンバーカデロ駅まで歩く','来た道を戻って、約10分'],['BARTに乗る','ホームの表示が「Daly City」「SFO」「Millbrae」の電車。どれでも行けます'],['2つ目のパウエル駅で降りる','Montgomery の次です。約4分'],['カフェまで歩く','地上に出て、約4分']]}},
 {id:'moma',k:'museum',mark:'5',ja:'サンフランシスコ近代美術館',en:'SFMOMA',q:'SFMOMA San Francisco',lat:37.7857,lng:-122.4011,look:'白い大きな建物です。入口は3番通り側です。',
  from:'cafe',mv:{mode:'walk',min:9,m:650,steps:[['広場を出て、大通りへ','路面電車の走る通りです'],['大通りを渡り、3番通りを450m','ゆるい下りです'],['左側の白い大きな建物','入口は3番通り側です']]}},
 {id:'dinner',k:'meal',mark:'夕',ja:'夕食：ユニオンスクエア周辺',en:'Restaurant near Union Square',q:'restaurants near Union Square San Francisco',lat:37.7885,lng:-122.4065,look:'広場のまわりにレストランが集まっています。',
  from:'moma',mv:{mode:'walk',min:11,m:800,steps:[['3番通りを戻って大通りへ','来た道と同じです'],['大通りを渡り、まっすぐ300m','店が並ぶ通りです'],['広場のまわりで店を選ぶ','予約した店があれば、そこへ']]}},
 {id:'back',k:'hotel',mark:'宿',ja:'ホテルへ戻る',en:'The Westin St. Francis',q:'The Westin St. Francis San Francisco',lat:37.7877,lng:-122.4087,look:'1日の終わりです。朝に見た正面玄関へ戻ります。',
  from:'dinner',mv:{mode:'walk',min:3,m:200,steps:[['広場の西側へ','パウエル通り側です'],['通りを渡る','ケーブルカーに注意'],['ホテルの正面玄関','おつかれさまでした']]}}
];
/* AIが使えない時の候補（見本） */
const PRESET=[
 {ja:'ピア39',en:'Pier 39',k:'sight',lat:37.8087,lng:-122.4098,desc:'アシカが見られる、店の多い桟橋です。'},
 {ja:'コイトタワー',en:'Coit Tower',k:'sight',lat:37.8024,lng:-122.4058,desc:'丘の上の白い塔。街と海を見渡せます。'},
 {ja:'ロンバード通り',en:'Lombard Street',k:'sight',lat:37.8021,lng:-122.4187,desc:'花に囲まれた、曲がりくねった坂道です。'}
];
/* 英文は下書き。母語話者の確認前 */
const PH={
 sight:{t:'観光',p:[['写真を撮っていただけますか','Could you take our picture?','クッジュー テイク アワ ピクチャー'],['トイレはどこですか','Where is the restroom?','ウェア イズ ザ レストルーム'],['座れる場所はありますか','Is there a place to sit down?','イズ ゼア ア プレイス トゥ シット ダウン']]},
 meal:{t:'食事',p:[['2人です','A table for two, please.','ア テイブル フォー トゥー プリーズ'],['おすすめは何ですか','What do you recommend?','ワット ドゥ ユー レコメンド'],['お会計をお願いします','Could we have the check, please?','クッド ウィー ハヴ ザ チェック プリーズ']]},
 cafe:{t:'カフェ',p:[['小さいコーヒーをください','A small coffee, please.','ア スモール コーフィー プリーズ'],['店内で飲みます','For here, please.','フォー ヒア プリーズ'],['お水をいただけますか','Could I have some water?','クッド アイ ハヴ サム ウォーター']]},
 subway:{t:'駅',p:[['パウエル駅までの切符を1枚ください','One ticket to Powell Street, please.','ワン ティケット トゥ パウエル ストリート プリーズ'],['この電車はパウエル駅に止まりますか','Does this train stop at Powell Street?','ダズ ディス トレイン ストップ アット パウエル ストリート'],['パウエル駅行きのホームはどこですか','Which platform is for Powell Street?','ウィッチ プラットフォーム イズ フォー パウエル ストリート']]},
 museum:{t:'美術館',p:[['大人2枚ください','Two adult tickets, please.','トゥー アダルト ティケッツ プリーズ'],['シニア割引はありますか','Do you have a senior discount?','ドゥ ユー ハヴ ア シーニア ディスカウント'],['荷物を預ける所はどこですか','Where is the coat check?','ウェア イズ ザ コート チェック']]},
 shop:{t:'買い物',p:[['これはいくらですか','How much is this?','ハウ マッチ イズ ディス'],['見ているだけです','I am just looking, thank you.','アイム ジャスト ルッキング、サンキュー'],['カードは使えますか','Do you take credit cards?','ドゥ ユー テイク クレディット カーズ']]},
 hotel:{t:'ホテル',p:[['予約しています','I have a reservation.','アイ ハヴ ア レザヴェイション'],['荷物を預かっていただけますか','Could you keep my luggage?','クッジュー キープ マイ ラゲッジ'],['タクシーを呼んでいただけますか','Could you call a taxi for me?','クッジュー コール ア タクシー フォー ミー']]},
 ask:{t:'道をたずねる',p:[['すみません、ここへ行きたいのですが','Excuse me, I would like to go here.','エクスキューズ ミー、アイ ウッド ライク トゥ ゴー ヒア'],['ここから遠いですか','Is it far from here?','イズ イット ファー フロム ヒア'],['指でさして教えていただけますか','Could you point the way?','クッジュー ポイント ザ ウェイ']]}
};
const SOS=[
 ['えびアレルギーがあります','I am allergic to shrimp.'],
 ['血圧の薬を飲んでいます','I take medicine for high blood pressure.'],
 ['気分が悪いです。助けてください','I feel sick. Please help me.'],
 ['救急車を呼んでください','Please call an ambulance.']
];

/* ===== 状態 ===== */
const VERSION='試作 0.23';
/* 中継サーバーの場所。入れると、AIの鍵と地図の鍵をサーバーが預かり、機器ごとの鍵の入力が要らなくなる */
const RELAY='https://tabi-relay.golfpocketcoach.workers.dev';
let RELAYMODEL='';
/* アプリの種類：同じ中身を、開く場所で切り替える。jp/ が国内旅行版（言葉の機能なし）、それ以外が海外旅行版。
   版ごとに場所を分けるのは、ホーム画面のアイコンが、それぞれの版を正しく開くようにするため */
const INJP=/\/jp\/(index\.html)?$/.test(location.pathname);
if(!INJP&&new URLSearchParams(location.search).get('app')==='jp')location.replace('jp/'); /* 以前の開き方（?app=jp）から、新しい場所へ移す */
const APP=INJP?'jp':'abroad',DOM=APP==='jp',ROOT=INJP?'../':'';
const APPNAME=DOM?'国内旅行版':'海外旅行版';
/* 暫定のアプリ名（公開前に、同じ名前や商標がないかを確かめること） */
const APPTITLE=DOM?'らくたび・国内':'らくたび・海外';
const KEY=DOM?'tabi-jp':'tabi-v2'; /* 日程は、版ごとに別々に保存する */
const clone=o=>JSON.parse(JSON.stringify(o));
let S={tab:'today',idx:1,phase:'next',step:0,sim:false,cat:'ask',big:null,home:false,msg:'',
       stops:DOM?[]:clone(DEFAULT),local:DOM,view:'list',pv:0,q:'',cands:null,busy:false};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s){
  if(!Array.isArray(s.stops)||(s.stops.length<2&&!Array.isArray(s.plans)))delete s.stops;
  Object.assign(S,s,{big:null,msg:'',busy:false,delAsk:null});
  if(S.view==='check')S.view='list';
  if(!(S.idx>=1&&S.idx<=Math.max(1,S.stops.length)))S.idx=1;if(!(S.pv>=0&&S.pv<S.stops.length))S.pv=0}}catch(e){}planInit()}
function save(){planSync();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=id=>document.getElementById(id);
const enc=encodeURIComponent;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const online=()=>navigator.onLine!==false&&!S.sim;
const gWalk=q=>'https://www.google.com/maps/dir/?api=1&destination='+enc(q)+'&travelmode=walking&dir_action=navigate';
/* 現在地が行き先の近くにあれば現在地から案内。遠ければ、前の場所を起点にした道順を開く */
const gNav=(st,pr)=>nearTo(st)||!pr||pr.q===st.q?gWalk(st.q):gRoute(pr.q,st.q,'walking');
const navNote=(st,pr)=>nearTo(st)||!pr||pr.q===st.q?'現在地から案内します':`「${esc(pr.ja)}」からの道順を表示します`;
const gRoute=(a,b,mode)=>'https://www.google.com/maps/dir/?api=1&origin='+enc(a)+'&destination='+enc(b)+'&travelmode='+mode;
const gPano=s=>'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+s.lat+','+s.lng;
const gFind=q=>'https://www.google.com/maps/search/?api=1&query='+enc(q);
let SAY=[],SVSTOP=null;

/* ===== 区間（移動）の計算 ===== */
const rad=x=>x*Math.PI/180;
function dist(a,b){const R=6371000,dp=rad(b.lat-a.lat),dl=rad(b.lng-a.lng);const h=Math.sin(dp/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dl/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function bearing(a,b){const y=Math.sin(rad(b.lng-a.lng))*Math.cos(rad(b.lat)),x=Math.cos(rad(a.lat))*Math.sin(rad(b.lat))-Math.sin(rad(a.lat))*Math.cos(rad(b.lat))*Math.cos(rad(b.lng-a.lng));return (Math.atan2(y,x)*180/Math.PI+360)%360}
const DIRS=['北','北東','東','南東','南','南西','西','北西'];
const dirName=b=>DIRS[Math.round(b/45)%8];
const round50=d=>Math.max(50,Math.round(d/50)*50);
function leg(i){const st=S.stops[i],pr=S.stops[i-1];if(!pr)return null;
 const d=dist(pr,st)*1.3,b=bearing(pr,st);
 if(st.mv&&st.from===pr.id)return Object.assign({},st.mv,{b});
 if(st.ai&&st.ai.from===pr.id)return {mode:st.ai.mode==='walk'?'walk':st.ai.mode==='taxi'?'taxi':'far',min:st.ai.min,m:round50(d),b,ai:true};
 const m=round50(d);
 return d>1600?{mode:'far',m,b}:{mode:'walk',m,min:Math.max(1,Math.ceil(d/60)),b}}
const fmtM=m=>m>=1000?(m/1000).toFixed(1)+'km':m+'m';
function how(mv){return mv.mode==='subway'?`地下鉄で行きます・約${mv.min}分`:mv.mode==='taxi'?`タクシーで行きます・約${mv.min}分`:mv.mode==='far'?(mv.min?`電車やバスで行きます・約${mv.min}分`:`電車やバスで行きます・約${fmtM(mv.m)}`):mv.ai?`歩いて約${mv.min}分`:`歩いて${mv.min}分・${fmtM(mv.m)}`}
function legShort(mv){return mv.mode==='subway'?`地下鉄 ${mv.aJa} → ${mv.bJa}`:mv.mode==='taxi'?`タクシー 約${mv.min}分`:mv.mode==='far'?(mv.min?`電車やバス 約${mv.min}分`:`電車やバス（約${fmtM(mv.m)}）`):`歩いて${mv.min}分`}
function remark(){let n=0;S.stops.forEach(s=>{if(s.k==='hotel')s.mark=S.local?'出':'宿';else if(s.id==='ferry')s.mark='昼';else if(s.id==='dinner')s.mark='夕';else if(s.k==='cafe')s.mark='茶';else s.mark=String(++n)})}

/* ===== 端末機能：現在地と方位 ===== */
const GEO={on:false,pos:null,head:null,err:'',first:true};
const NEAR=50000; /* 行き先から50km以内なら、現在地からの案内に切り替える */
const nearTo=st=>GEO.pos&&st&&dist(GEO.pos,st)<NEAR;
function geoStart(){
 if(!navigator.geolocation){GEO.err='この端末では現在地を使えません。';return}
 GEO.on=true;GEO.err='';
 navigator.geolocation.watchPosition(p=>{GEO.pos={lat:p.coords.latitude,lng:p.coords.longitude};GEO.err='';
   if(WANT_LOCAL){WANT_LOCAL=false;GEO.first=false;makeLocal(WANT_MINE);render(true)}else if(GEO.first){GEO.first=false;render(false)}else updateLive()},
  e=>{GEO.err=e.code===1?'現在地の利用が許可されていません。iPhoneの「設定」で、このサイトの位置情報を許可してください。':'現在地を取得できませんでした。屋外でもう一度お試しください。';GEO.on=false;WANT_LOCAL=false;render(false)},
  {enableHighAccuracy:true,maximumAge:5000,timeout:20000});
 const h=e=>{let a=null;if(typeof e.webkitCompassHeading==='number')a=e.webkitCompassHeading;else if(e.absolute&&typeof e.alpha==='number')a=360-e.alpha;
  if(a!=null&&!isNaN(a)){GEO.head=a;updateLive()}};
 const add=()=>{window.addEventListener('deviceorientationabsolute',h);window.addEventListener('deviceorientation',h)};
 try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function')DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')add()}).catch(()=>{});else add()}catch(e){}
}
/* 今の案内（方向と距離）。現在地が行き先の近くにあれば現在地から、なければ前の場所から */
let CUR=null;
function live(mv,st){
 const gps=nearTo(st),b=gps?bearing(GEO.pos,st):mv.b,m=gps?round50(dist(GEO.pos,st)*1.3):mv.m;
 const turn=gps&&GEO.head!=null;
 const cap=gps?(turn?'現在地からの方向と距離です。矢印は、スマホを向けた方向に合わせて回ります。':'現在地からの方向と距離です。矢印は、北を上にした方向です。')
  :(GEO.on&&GEO.pos?'今は旅先から離れているので、前の場所からの方向を表示しています。':'前の場所からの方向と距離です。矢印は、北を上にした方向です。');
 return {close:gps&&dist(GEO.pos,st)<35,b,m,rot:Math.round(turn?b-GEO.head:b),big:`${dirName(b)}へ 約${fmtM(m)}`,cap,turn}}
function arrow(mv,st){CUR={mv,st};const L=live(mv,st);return `<div class="compass"><svg viewBox="0 0 120 120" role="img" aria-label="行き先の方向"><circle cx="60" cy="60" r="54" fill="var(--sea-soft)" stroke="var(--line)" stroke-width="3"/>
<text id="northT" x="60" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="var(--muted)" font-family="sans-serif" ${L.turn?'visibility="hidden"':''}>北</text>
<g id="arrowG" transform="rotate(${L.rot} 60 60)"><path d="M60 24L82 78L60 66L38 78Z" fill="var(--sea)"/></g></svg>
<div><p class="step-big" id="liveBig">${L.big}</p><p class="step-sub" id="liveSub">${L.cap}</p></div></div><p class="toast" id="nearMsg" role="status" ${L.close?'':'hidden'}>すぐ近くまで来ました。着いたら「着きました」を押してください。</p>`}
let lastLive=0;
function updateLive(){const now=Date.now();if(now-lastLive<200)return;lastLive=now;
 if(DOT&&GEO.pos)DOT.setLatLng([GEO.pos.lat,GEO.pos.lng]);
 if(GM.dot&&GEO.pos)GM.dot.setPosition({lat:GEO.pos.lat,lng:GEO.pos.lng});
 if(!CUR||!$('arrowG'))return;const L=live(CUR.mv,CUR.st);
 $('arrowG').setAttribute('transform',`rotate(${L.rot} 60 60)`);$('liveBig').textContent=L.big;$('liveSub').textContent=L.cap;
 $('northT').setAttribute('visibility',L.turn?'hidden':'visible');if($('nearMsg'))$('nearMsg').hidden=!L.close}
function geoBar(){return GEO.on?(GEO.pos?'':`<p class="note">現在地を調べています…</p>`)
 :`${GEO.err?`<p class="toast">${esc(GEO.err)}</p>`:''}<button class="btn soft" data-act="geo" type="button">現在地を使う<small>地図に自分の位置が出て、矢印が動きます</small></button>`}



/* ===== 日程（プラン）：複数の日程を保存し、切り替える =====
   S.stops などは「今開いている日程」の作業用。保存のたびに S.plans に書き戻す。 */
const PLANF=['stops','local','idx','phase','step','pv'];
function planSync(){if(!Array.isArray(S.plans)||!S.plans[S.cur])return;const p=S.plans[S.cur];PLANF.forEach(k=>{p[k]=S[k]})}
function planInit(){
 if(!Array.isArray(S.plans)||!S.plans.length){S.plans=[{id:'p1',name:DOM?'新しい日程':S.local?'自分のコース':'サンフランシスコ 1日目（見本）',date:'',start:'09:00'}];S.cur=0}
 if(!(S.cur>=0&&S.cur<S.plans.length))S.cur=0;
 planSync()}
const plan=()=>S.plans[S.cur];
function planOpen(i){planSync();S.cur=i;const p=S.plans[i];S.stops=Array.isArray(p.stops)?p.stops:[];S.local=!!p.local;S.idx=p.idx||1;S.phase=p.phase||'next';S.step=p.step||0;S.pv=p.pv||0;CHK={};
 if(!(S.idx>=1&&S.idx<=Math.max(1,S.stops.length)))S.idx=1;if(!(S.pv>=0&&S.pv<S.stops.length))S.pv=0}
function planBlank(name){planSync();S.plans.push({id:'p'+Date.now(),name,date:'',start:'09:00',stops:[]});S.cur=S.plans.length-1;
 S.stops=[];S.local=false;S.idx=1;S.phase='next';S.step=0;S.pv=0;CHK={}}
/* 日程を変えたら、AIが作った時間割は合わなくなるので消す */
function clearTimes(){let had=false;S.stops.forEach(s=>{if(s.t||s.ai||s.stay)had=true;delete s.t;delete s.stay;delete s.ai});if(plan())delete plan().end;return had}
const TIMENOTE=' 日程が変わったので、時間割は消しました。必要なら、もう一度AIに見てもらってください。';
const fmtDate=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');return m?`${+m[1]}年${+m[2]}月${+m[3]}日`:'日付は未定'};
const okTime=t=>/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(t||''));
const MODEJA={walk:'歩いて',transit:'電車やバスで',taxi:'タクシーで'};

function vPlans(){
 let h=`<p class="note">日程は、この端末の中に保存されます。開いた日程が、「今日」の道案内で使われます。</p>`;
 S.plans.forEach((p,i)=>{const n=Math.max(0,(i===S.cur?S.stops:p.stops||[]).length-1),cur=i===S.cur;
  h+=`<div class="card${cur?' cur':''}"><p class="eyebrow">${fmtDate(p.date)}${cur?'・今開いている日程':''}</p><p class="place" style="font-size:24px">${esc(p.name)}</p>
  <p class="step-sub">${n}か所・${okTime(p.start)?p.start+' 出発':'出発時刻は未定'}${p.end?'・'+esc(p.end)+' ごろ戻る':''}</p>
  <div class="stack"><button class="btn ${cur?'soft':''}" data-act="planopen:${i}" type="button">${cur?'この日程を見る':'この日程を開く'}</button>
  ${S.plans.length>1?(S.delAsk===i?`<button class="btn" data-act="plandel:${i}" type="button" style="border-color:var(--alert);color:var(--alert)">本当に消す</button><button class="btn" data-act="plandelno" type="button">消さない</button>`:`<button class="btn" data-act="plandelask:${i}" type="button">この日程を消す</button>`):''}</div></div>`});
 return h+`<h2>新しい日程を作る</h2>
 <button class="btn main" data-act="new:empty" type="button">ホテルや駅を出発点にして作る<small>旅先の日程を、出発前に作ります</small></button>
 <button class="btn" data-act="local:mine" type="button">今いる場所を出発点にして作る<small>近所で試す時に使います</small></button>
 ${DOM?'':`<button class="btn" data-act="new:sample" type="button">サンフランシスコの見本を足す</button>`}
 <button class="btn" data-act="view:list" type="button">今の日程に戻る</button>`}
function vMeta(){const p=plan();
 return `<div class="card"><label class="eyebrow" for="pname">日程の名前</label><input id="pname" type="text" autocomplete="off" value="${esc(p.name)}" placeholder="例：サンフランシスコ 2日目"></div>
 <div class="card"><label class="eyebrow" for="pdate">日付</label><input id="pdate" type="date" value="${esc(p.date||'')}"></div>
 <div class="card"><label class="eyebrow" for="pstart">出発する時刻</label><input id="pstart" type="time" value="${esc(okTime(p.start)?p.start.padStart(5,'0'):'09:00')}"></div>
 <button class="btn main" data-act="metasave" type="button">保存する</button><button class="btn" data-act="view:list" type="button">変えずに戻る</button>`}

/* ===== AIに日程を見てもらう ===== */
let CHK={};
function checkPrompt(){const p=plan();
 const stops=S.stops.map((s,i)=>`${i}. ${s.ja} / ${s.en} (${s.k}) at ${s.lat.toFixed(4)},${s.lng.toFixed(4)}`).join('\n');
 const legs=S.stops.map((s,i)=>i?`${i-1}→${i}: about ${round50(dist(S.stops[i-1],s)*1.3)} m on foot`:null).filter(Boolean).join('\n');
 return `You are a careful travel planner checking a one-day itinerary for a Japanese traveler in their 60s or 70s.
They walk slowly (about 60 meters per minute), want a sit-down rest about every 90 minutes, and should not walk more than about 15 minutes at a time. For longer legs choose public transit, or a taxi when transit would be awkward.
Plan name: ${p.name}. Date: ${p.date||'not decided'}. They leave the first stop at ${okTime(p.start)?p.start:'09:00'}.
Stops in visiting order (index. name (kind) at latitude,longitude). The first stop is the starting point and the last stop is the return to it:
${stops}
Estimated walking distance between consecutive stops:
${legs}
Check the plan and answer with ONE JSON object only. Write every Japanese text in short, polite sentences (です・ます). Keys:
"summary_ja": two or three sentences with your overall judgement (too full? too long a day? well balanced?).
"advice_ja": an array of 3 to 6 short concrete tips about transport, order of visits, rests, meals and how long to stay.
"schedule": an array with exactly one object per stop, in the same order: {"i": the stop index, "move_mode": "walk" or "transit" or "taxi" (how to reach this stop from the previous one; leave out for index 0), "move_min": minutes for that move including waiting, "arrive": arrival time as "HH:MM" (for index 0 use the leaving time), "stay_min": suggested minutes to stay (0 for index 0 and for the last stop)}.
"end_time": the time they are back at the last stop, as "HH:MM".
"remove": an array of at most 2 objects {"i": stop index, "reason_ja": one sentence} for stops worth dropping if the day is too full or too tiring; an empty array if the day is fine. Never list index 0 or the last index.
"nearby": an array of at most 5 well-known sights, cafes or resting places close to this route that are not already in the plan: {"name_ja": name in Japanese, "search_query": the local or English name plus the city, for a map search, "reason_ja": one sentence, "stay_min": minutes, "verdict": "おすすめ" or "時間があれば" or "見送り"}. Include at least one "見送り" only if there is a famous place nearby that is honestly not worth the detour for this traveler.
Only mention places you are confident really exist. You do not know today's opening hours, closing days or prices, so do not state them as facts.`}
function runCheck(){
 CHK={busy:true};render(true);const cur=S.cur,n=S.stops.length;
 aiCall([{text:checkPrompt()}],false,6000).then(r=>{if(S.cur!==cur||S.stops.length!==n)return;
  const sch=(Array.isArray(r.schedule)?r.schedule:[]).map(x=>({i:+x.i,mode:MODEJA[x.move_mode]?x.move_mode:'walk',min:Math.max(1,Math.min(240,Math.round(+x.move_min||0)||1)),arrive:okTime(x.arrive)?String(x.arrive).padStart(5,'0'):'',stay:Math.max(0,Math.min(480,Math.round(+x.stay_min||0)))}))
   .filter(x=>Number.isInteger(x.i)&&x.i>=0&&x.i<n).sort((a,b)=>a.i-b.i);
  CHK={res:{summary:String(r.summary_ja||'').slice(0,400),advice:(Array.isArray(r.advice_ja)?r.advice_ja:[]).slice(0,6).map(x=>String(x).slice(0,200)),
   sch:sch.length===n&&sch.every(x=>x.arrive)?sch:null,end:okTime(r.end_time)?String(r.end_time).padStart(5,'0'):'',
   remove:(Array.isArray(r.remove)?r.remove:[]).map(x=>({i:+x.i,why:String(x.reason_ja||'').slice(0,200)})).filter(x=>Number.isInteger(x.i)&&x.i>0&&x.i<n-1).slice(0,2),
   nearby:(Array.isArray(r.nearby)?r.nearby:[]).map(x=>({ja:String(x.name_ja||'').slice(0,40),q:String(x.search_query||x.name_ja||'').slice(0,80),why:String(x.reason_ja||'').slice(0,200),stay:Math.max(0,Math.min(480,Math.round(+x.stay_min||0))),v:['おすすめ','時間があれば','見送り'].includes(x.verdict)?x.verdict:'時間があれば'})).filter(x=>x.ja).slice(0,5)}};
  render(true)}).catch(e=>{CHK={err:(e&&e.message)||'AIに見てもらえませんでした。もう一度試してください。'};render(true)})}
function vCheck(){
 if(!aiReady())return `<div class="card"><p class="how" style="margin:0">AIの設定がまだです</p><p class="step-sub">日程の助言には、AIの鍵が必要です。</p></div><button class="btn main" data-act="goaikey" type="button">AIの設定を開く</button><button class="btn" data-act="view:list" type="button">日程に戻る</button>`;
 if(CHK.busy)return `<div class="card"><p class="how" style="margin:0">AIが日程を見ています…</p><p class="step-sub">20秒ほどかかることがあります。</p></div>`;
 if(CHK.err||!CHK.res)return `${CHK.err?`<p class="toast">${esc(CHK.err)}</p>`:''}<button class="btn main" data-act="check" type="button">AIに日程を見てもらう</button><button class="btn" data-act="view:list" type="button">日程に戻る</button>`;
 const r=CHK.res;
 let h=`<div class="card"><p class="eyebrow">全体の見立て</p><p class="step-sub" style="margin:0">${esc(r.summary)}</p></div>`;
 if(r.advice.length)h+=`<h2>助言</h2><div class="card"><ul class="tips">${r.advice.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div>`;
 if(r.sch){h+=`<h2>時間割の案</h2><div class="card"><div class="sched">`;
  r.sch.forEach((x,i)=>{const st=S.stops[x.i];
   if(i)h+=`<p class="mv">↓ ${MODEJA[x.mode]} 約${x.min}分</p>`;
   h+=`<p class="tm"><b>${x.arrive}</b><span>${i?'着':'発'}　${esc(st.ja)}${x.stay?`<small>滞在 約${x.stay}分</small>`:''}</span></p>`});
  h+=`</div>${r.end?`<p class="note" style="margin-top:8px">戻る時刻の目安：${r.end}</p>`:''}</div>
  <button class="btn main" data-act="applytimes" type="button">この時間割を日程に入れる</button>`}
 else h+=`<p class="note">時間割の案は、うまく作れませんでした。もう一度「AIに日程を見てもらう」を押してください。</p>`;
 if(r.remove.length){h+=`<h2>減らすなら</h2>`;r.remove.forEach(x=>{const st=S.stops[x.i];if(st)h+=`<div class="card"><p class="place" style="font-size:22px">${esc(st.ja)}</p><p class="step-sub">${esc(x.why)}</p><button class="btn" data-act="chkdel:${esc(st.id)}" type="button" style="margin-top:10px">この場所を日程から外す</button></div>`})}
 if(r.nearby.length){h+=`<h2>近くの場所</h2><p class="note">AIが知っている範囲の候補です。足す時は、地図で場所を確かめます。</p>`;
  r.nearby.forEach((x,i)=>{h+=`<div class="card"><p class="lv ${x.v==='おすすめ'?'ok':x.v==='見送り'?'ng':'mid'}" style="margin-top:0">${x.v}</p><p class="place" style="font-size:22px">${esc(x.ja)}</p><p class="step-sub">${esc(x.why)}${x.stay?`（滞在の目安 約${x.stay}分）`:''}</p>
  ${x.v==='見送り'?'':`<button class="btn soft" data-act="chkadd:${i}" type="button" style="margin-top:10px">この場所を探して、日程に足す</button>`}</div>`})}
 return h+`<p class="note">AIの案です。営業時間、休みの日、乗り物の時刻は、AIが知らないことがあります。出発前に確かめてください。</p>
 <button class="btn" data-act="check" type="button">もう一度、AIに見てもらう</button><button class="btn" data-act="view:list" type="button">日程に戻る</button>`}
function doFind(){
 if(!S.q.trim()){S.msg=S.stops.length?'行きたい場所の名前を入れてください。':'出発点にする場所の名前を入れてください。';return}
 if(!online()){S.msg='通信がないので、場所を探せません。通信がある所でお試しください。';return}
 S.busy=true;S.cands=null;
 findPlaces(S.q.trim()).then(r=>{S.cands=r;S.msg=FINDNOTE}).catch(()=>{S.cands=null;S.msg='場所を探せませんでした。少し待ってから、もう一度押してください。'}).finally(()=>{S.busy=false;render(false)})}
/* 日程の操作。処理したら true を返す */
function planAct(a,v){
 if(a==='planopen'){planOpen(+v);S.view='list';S.delAsk=null;render(true);return true}
 if(a==='plandelask'){S.delAsk=+v;render(false);return true}
 if(a==='plandelno'){S.delAsk=null;render(false);return true}
 if(a==='plandel'){const i=+v;if(S.plans.length>1&&S.plans[i]){planSync();const name=S.plans[i].name;albDelPlan(S.plans[i].id);S.plans.splice(i,1);
   if(i===S.cur){S.cur=0;const p=S.plans[0];S.stops=p.stops||[];S.local=!!p.local;S.idx=p.idx||1;S.phase=p.phase||'next';S.step=p.step||0;S.pv=p.pv||0;CHK={}}else if(i<S.cur)S.cur--;
   S.msg=`「${name}」を消しました。`}S.delAsk=null;render(true);return true}
 if(a==='new'){if(v==='sample'){planBlank('サンフランシスコ 1日目（見本）');S.stops=clone(DEFAULT);S.view='list';S.msg='見本の日程を足しました。'}
  else{planBlank('新しい日程');S.view='add';S.q='';S.cands=null;S.msg='新しい日程を作りました。まず、出発点にするホテルや駅を探してください。'}render(true);return true}
 if(a==='metasave'){const p=plan();p.name=($('pname').value||'').trim().slice(0,40)||p.name;p.date=$('pdate').value||'';const t=$('pstart').value||'';
  const ch=okTime(t)&&t!==p.start;if(okTime(t))p.start=t;S.view='list';S.msg='保存しました。'+(ch&&clearTimes()?TIMENOTE:'');render(true);return true}
 if(a==='check'){S.view='check';if(S.stops.length<3){CHK={err:'行きたい場所を1つ以上足してから、AIに見てもらってください。'};render(true)}else if(!aiReady()){CHK={};render(true)}else runCheck();return true}
 if(a==='applytimes'){const r=CHK.res;if(r&&r.sch){r.sch.forEach((x,i)=>{const st=S.stops[x.i];st.t=x.arrive;st.stay=x.stay;if(i)st.ai={from:S.stops[x.i-1].id,mode:x.mode,min:x.min};else delete st.ai});
   plan().end=r.end||'';S.view='list';S.msg='時間割を日程に入れました。'}render(true);return true}
 if(a==='chkdel'){const i=S.stops.findIndex(s=>s.id===v);if(i>0&&i<S.stops.length-1){const nm=S.stops[i].ja;S.stops.splice(i,1);remark();clearTimes();S.idx=1;S.phase='next';S.step=0;CHK={};S.view='list';S.msg=`「${nm}」を外しました。もう一度AIに見てもらうと、新しい時間割を作れます。`}render(true);return true}
 if(a==='chkadd'){const x=CHK.res&&CHK.res.nearby[+v];if(x){S.q=x.q;S.view='add';S.cands=null;S.msg='';doFind();render(true)}return true}
 return false}

/* ===== 試しコース：今いる場所のまわりに、歩いて試す地点を作る ===== */
let WANT_LOCAL=false,WANT_MINE=false;
function makeLocal(mine){
 planBlank(mine?'近所の日程':'試しコース');
 const p=GEO.pos,off=(a,n,e)=>({lat:a.lat+n/111320,lng:a.lng+e/(111320*Math.cos(rad(a.lat)))});
 const p1=off(p,200,0),p2=off(p1,0,200),q=a=>a.lat.toFixed(6)+','+a.lng.toFixed(6);
 const all=[
  {id:'l0',k:'hotel',ja:'出発点（今いる場所）',en:'Start point',q:q(p),addr:'',lat:p.lat,lng:p.lng,look:'試しコースの出発点です。'},
  {id:'l1',k:'sight',ja:'試しの地点1',en:'Test point 1 (about 200 m north)',q:q(p1),lat:p1.lat,lng:p1.lng,look:'出発点から北へ約200mの地点です。'},
  {id:'l2',k:'sight',ja:'試しの地点2',en:'Test point 2 (about 200 m east)',q:q(p2),lat:p2.lat,lng:p2.lng,look:'地点1から東へ約200mの地点です。'},
  {id:'l3',k:'hotel',ja:'出発点へ戻る',en:'Start point',q:q(p),addr:'',lat:p.lat,lng:p.lng,look:'出発点に戻ります。'}];
 S.stops=mine?[all[0],all[3]]:all;
 S.local=true;remark();S.idx=1;S.phase='next';S.step=0;S.pv=0;S.home=false;
 if(mine){S.tab='trip';S.view='add';S.q='';S.cands=null;S.msg='出発点を、今いる場所にしました。行きたい場所の名前を入れてください。'}
 else{S.tab='today';S.view='list';S.msg='今いる場所のまわりに、試しコースを作りました。'}}

/* ===== 地図（OpenStreetMap） ===== */
let MAPCFG=null,LMAP=null,DOT=null,FIT=null,MAPMOVE=false;
/* 地図はふだん固定し、指でなぞっても画面が送れるようにする。動かしたい時だけ切り替える */
function setMapMove(on){MAPMOVE=on;
 try{if(LMAP){LMAP.dragging[on?'enable':'disable']();LMAP.touchZoom[on?'enable':'disable']()}else if(GM.map)GM.map.setOptions({gestureHandling:on?'greedy':'none'})}catch(e){}
 const b=$('mapMove'),h=$('mapHint');if(b){b.textContent=on?'地図を固定する':'地図を動かす';b.classList.toggle('on',on)}if(h)h.hidden=!on}
function mapBox(pts,line){MAPCFG={pts,line};return `<div class="mapwrap"><div class="lmap" id="map"></div><div class="mapbtns"><button id="mapMove" data-act="mapmove" type="button">地図を動かす</button><button data-act="refit" type="button">元の位置に戻す</button></div><p class="note" id="mapHint" hidden>地図を指で動かせます。画面を送る時は、地図の外を触ってください。</p>${getKey()?'':`<p class="note">この画面にはGoogleの設定がまだないので、別の地図を表示しています。</p><button class="btn" data-act="gokey" type="button">Googleの設定を開く</button>`}</div>`}
const P=(st,main)=>({lat:st.lat,lng:st.lng,mark:st.mark,main});
/* 鍵がある時は Google の地図、ない時は OpenStreetMap の地図を使う。
   Google で探した場所は Google の地図にだけ表示する（Googleの決まり） */
const GM={el:null,map:null,items:[],dot:null};
function drawMap(){
 if(LMAP){try{LMAP.remove()}catch(e){}LMAP=null;DOT=null}
 GM.dot=null;FIT=null;
 const el=$('map');if(!el||!MAPCFG)return;
 if(!getKey()){drawLeaflet(el);return}
 if(!online()){el.classList.add('nomap');el.textContent='通信がないので、地図は表示できません。下の矢印と距離を使ってください。';return}
 drawGoogle(el,MAPCFG)}
function drawGoogle(el,cfg){
 el.classList.add('nomap');el.textContent='地図を読み込んでいます…';
 ensureMaps(getKey()).then(()=>{
  if(!document.body.contains(el)||MAPCFG!==cfg)return;
  const g=google.maps;
  if(!GM.el){GM.el=document.createElement('div');GM.el.className='gmap';
   /* 地図の部品は1つだけ作って使い回す（読み込み回数を増やさないため） */
   GM.map=new g.Map(GM.el,{center:{lat:cfg.pts[0].lat,lng:cfg.pts[0].lng},zoom:15,disableDefaultUI:true,zoomControl:true,gestureHandling:'greedy',clickableIcons:false})}
  el.textContent='';el.classList.remove('nomap');el.appendChild(GM.el);
  GM.items.forEach(o=>o.setMap(null));GM.items=[];g.event.clearListeners(GM.map,'click');
  MAPMOVE=!!cfg.pick;GM.map.setOptions({gestureHandling:MAPMOVE?'greedy':'none'});
  const m=GM.map,bounds=new g.LatLngBounds(),dotIcon=(fill,stroke,scale)=>({path:g.SymbolPath.CIRCLE,scale,fillColor:fill,fillOpacity:1,strokeColor:stroke,strokeWeight:3});
  if(cfg.line)GM.items.push(new g.Polyline({map:m,path:cfg.line.map(p=>({lat:p[0],lng:p[1]})),strokeOpacity:0,icons:[{icon:{path:'M 0,-1 0,1',strokeOpacity:1,strokeColor:'#0b5d7a',scale:3},offset:'0',repeat:'14px'}]}));
  cfg.pts.forEach(p=>{const pos={lat:p.lat,lng:p.lng};bounds.extend(pos);
   GM.items.push(new g.Marker({map:m,position:pos,clickable:false,zIndex:p.main?500:100,icon:dotIcon(p.main?'#0b5d7a':'#ffffff',p.main?'#ffffff':'#14232b',p.main?19:17),label:{text:String(p.mark),color:p.main?'#ffffff':'#14232b',fontWeight:'900',fontSize:'16px'}}))});
  const main=cfg.pts.find(p=>p.main)||cfg.pts[0];
  if(GEO.pos&&dist(GEO.pos,main)<NEAR){GM.dot=new g.Marker({map:m,position:{lat:GEO.pos.lat,lng:GEO.pos.lng},clickable:false,zIndex:900,icon:dotIcon('#1a73e8','#ffffff',9)});GM.items.push(GM.dot);bounds.extend(GM.dot.getPosition())}
  if(cfg.pick){let pm=null;m.addListener('click',e=>{PICK={lat:e.latLng.lat(),lng:e.latLng.lng()};
    if(pm)pm.setPosition(e.latLng);else{pm=new g.Marker({map:m,position:e.latLng,clickable:false,zIndex:950,icon:dotIcon('#0b5d7a','#ffffff',19),label:{text:'＋',color:'#ffffff',fontWeight:'900',fontSize:'18px'}});GM.items.push(pm)}
    const t=$('pickMsg');if(t)t.textContent='場所に印を付けました。名前を入れて、下のボタンを押してください。'})}
  FIT=()=>{g.event.trigger(m,'resize');
   if(cfg.pick){m.setCenter({lat:cfg.center[0],lng:cfg.center[1]});m.setZoom(15)}
   else if(cfg.pts.length>1||GM.dot)m.fitBounds(bounds,44);
   else{m.setCenter(bounds.getCenter());m.setZoom(17)}};
  FIT();
 }).catch(()=>{if(document.body.contains(el)){el.classList.add('nomap');el.textContent=PV.fail||'地図を読み込めませんでした。通信と「Googleの設定」を確かめてください。'}})}
function drawLeaflet(el){
 if(!window.L)return;
 try{
  MAPMOVE=!!MAPCFG.pick;
  const m=L.map(el,{zoomControl:true,scrollWheelZoom:false,dragging:MAPMOVE,touchZoom:MAPMOVE,doubleClickZoom:false});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
  const ll=[];
  if(MAPCFG.pick){PICKM=null;m.on('click',e=>{PICK={lat:e.latlng.lat,lng:e.latlng.lng};
    if(PICKM)PICKM.setLatLng(e.latlng);else PICKM=L.marker(e.latlng,{interactive:false,zIndexOffset:900,icon:L.divIcon({className:'',html:'<span class="pin main">＋</span>',iconSize:[40,40],iconAnchor:[20,20]})}).addTo(m);
    const pm=$('pickMsg');if(pm)pm.textContent='場所に印を付けました。名前を入れて、下のボタンを押してください。'})}
  if(MAPCFG.line)L.polyline(MAPCFG.line,{color:'#0b5d7a',weight:5,dashArray:'1 11',lineCap:'round'}).addTo(m);
  MAPCFG.pts.forEach(p=>{ll.push([p.lat,p.lng]);
   L.marker([p.lat,p.lng],{interactive:false,keyboard:false,zIndexOffset:p.main?500:0,icon:L.divIcon({className:'',html:`<span class="pin ${p.main?'main':''}">${esc(p.mark)}</span>`,iconSize:[40,40],iconAnchor:[20,20]})}).addTo(m)});
  const main=MAPCFG.pts.find(p=>p.main)||MAPCFG.pts[0];
  if(GEO.pos&&dist(GEO.pos,main)<NEAR){DOT=L.circleMarker([GEO.pos.lat,GEO.pos.lng],{radius:10,color:'#fff',weight:4,fillColor:'#1a73e8',fillOpacity:1,interactive:false}).addTo(m);ll.push([GEO.pos.lat,GEO.pos.lng])}
  FIT=()=>{MAPCFG&&MAPCFG.pick?m.setView(MAPCFG.center,15):ll.length>1?m.fitBounds(ll,{padding:[36,36],maxZoom:17}):m.setView(ll[0],17)};FIT();
  LMAP=m;setTimeout(()=>{try{m.invalidateSize();FIT()}catch(e){}},60);
 }catch(e){}}


/* ===== アプリの中のストリートビュー（Google Maps JavaScript API） =====
   鍵はこの端末だけに保存する。プログラムや公開場所には入れない。 */
const GKEY='tabi-gkey';
const RMAPS='tabi-rmaps';
const getKey=()=>{try{return (RELAY&&localStorage.getItem(RMAPS))||localStorage.getItem(GKEY)||''}catch(e){return ''}};
/* 中継サーバーから地図の鍵を受け取る。次に開いた時にすぐ使えるよう、この端末にも控えておく */
function relayInit(){if(!RELAY||!navigator.onLine)return;
 fetch(RELAY+'/config').then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.maps)return;let old='';try{old=localStorage.getItem(RMAPS)||'';localStorage.setItem(RMAPS,j.maps);localStorage.removeItem(GKEY)}catch(e){}if(old!==j.maps)render(false)}).catch(()=>{})}
const PV={el:null,pano:null,svc:null,forStop:null,home:null,loading:null,fail:''};
window.gm_authFailure=()=>{PV.fail='Googleの鍵が正しくないか、設定が足りません。「Googleの設定」を見直してください。';svMsg(PV.fail)};
function svMsg(t){const m=$('panoMsg');if(m)m.textContent=t||''}
function ensureMaps(key){
 if(window.google&&google.maps&&google.maps.StreetViewPanorama)return Promise.resolve();
 if(PV.loading)return PV.loading;
 PV.loading=new Promise((ok,ng)=>{
  const t=setTimeout(()=>{PV.loading=null;ng(new Error('timeout'))},20000);
  window.__gmReady=()=>{clearTimeout(t);ok()};
  const s=document.createElement('script');s.async=true;
  s.src='https://maps.googleapis.com/maps/api/js?key='+enc(key)+'&v=weekly&language=ja&libraries=places&callback=__gmReady';
  s.onerror=()=>{clearTimeout(t);PV.loading=null;ng(new Error('load'))};
  document.head.appendChild(s)});
 return PV.loading}
function mountPano(st){
 if(!$('panoSlot'))return;
 svMsg('ストリートビューを読み込んでいます…');
 ensureMaps(getKey()).then(()=>{
  const slot=$('panoSlot');if(!slot)return;
  if(!PV.el){PV.el=document.createElement('div');PV.el.className='pano';
   /* 画面を作り直しても同じ表示部品を使い回す（表示回数を増やさないため） */
   PV.pano=new google.maps.StreetViewPanorama(PV.el,{addressControl:false,fullscreenControl:false,zoomControl:false,panControl:false,motionTracking:false,motionTrackingControl:false,linksControl:true,showRoadLabels:true,enableCloseButton:false,visible:false});
   PV.svc=new google.maps.StreetViewService()}
  slot.appendChild(PV.el);google.maps.event.trigger(PV.pano,'resize');
  if(PV.forStop!==st.id){PV.forStop=st.id;lookAt(st)}else svMsg(PV.fail)
 }).catch(()=>svMsg('ストリートビューを読み込めませんでした。通信と「Googleの設定」を確かめてください。'))}
function lookAt(st){
 PV.svc.getPanorama({location:{lat:st.lat,lng:st.lng},radius:120,preference:'nearest',source:'outdoor'}).then(({data})=>{
  const ll=data.location.latLng,h=bearing({lat:ll.lat(),lng:ll.lng()},st);
  PV.home={pano:data.location.pano,heading:h};
  PV.pano.setPano(data.location.pano);PV.pano.setPov({heading:h,pitch:0});PV.pano.setVisible(true);svMsg(PV.fail)
 }).catch(()=>{PV.pano.setVisible(false);svMsg(PV.fail||'この場所の近くには、ストリートビューの画像がありません。')})}
function svAct(v){
 if(!PV.pano)return;const pov=PV.pano.getPov();svMsg(PV.fail);
 if(v==='left'||v==='right')PV.pano.setPov({heading:(pov.heading+(v==='left'?-45:45)+360)%360,pitch:0});
 else if(v==='reset'&&PV.home){PV.pano.setPano(PV.home.pano);PV.pano.setPov({heading:PV.home.heading,pitch:0})}
 else if(v==='fwd'){const links=PV.pano.getLinks()||[];let best=null,bd=999;
  links.forEach(l=>{const d=Math.abs(((l.heading-pov.heading+540)%360)-180);if(d<bd){bd=d;best=l}});
  if(best&&bd<=100){PV.pano.setPano(best.pano);PV.pano.setPov({heading:best.heading,pitch:0})}
  else svMsg('この向きには進めません。「左を見る」「右を見る」で向きを変えてください。')}}
function vKey(){
 const k=getKey();
 if(RELAY)return `<div class="card"><p class="eyebrow">今の状態</p><p class="how" style="margin:0">${k?'中継サーバーを使っています':'中継サーバーから、設定を受け取れていません'}</p><p class="step-sub">${k?'地図の鍵はサーバーが預かっています。この端末に鍵を入れる必要はありません。':'通信を確かめて、ページを読み込み直してください。'}</p></div>
 <button class="btn" data-act="view:list" type="button">旅程に戻る</button>
 <p class="note">この機能はGoogleマップを使います。利用には、Googleの<a href="https://cloud.google.com/maps-platform/terms" target="_blank" rel="noopener">利用規約</a>と<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">プライバシーポリシー</a>が適用されます。</p>`;
 return `<div class="card"><p class="eyebrow">今の状態</p><p class="how" style="margin:0">${k?'設定済み（末尾 …'+esc(k.slice(-4))+'）':'まだ設定していません'}</p></div>
 <div class="card"><label class="eyebrow" for="gkey">Googleの鍵（APIキー）</label>
 <input id="gkey" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="AIza で始まる文字列">
 <p class="note">鍵は、このiPhoneの中だけに保存します。公開場所やプログラムには入りません。チャットには貼らないでください。</p></div>
 <button class="btn main" data-act="keysave" type="button">保存する</button>
 ${k?`<button class="btn" data-act="keydel" type="button">鍵を消す</button>`:''}
 <button class="btn" data-act="view:list" type="button">旅程に戻る</button>
 <p class="note">この機能はGoogleマップを使います。利用には、Googleの<a href="https://cloud.google.com/maps-platform/terms" target="_blank" rel="noopener">利用規約</a>と<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">プライバシーポリシー</a>が適用されます。</p>`}


/* ===== 地図を押して場所を決める（検索で見つからない時のため） ===== */
let PICK=null,PICKM=null;
function vPick(){
 const c=nearTo(S.stops[0])?GEO.pos:S.stops[0];PICK=null;
 MAPCFG={pick:true,center:[c.lat,c.lng],pts:S.stops.slice(0,-1).map(s=>P(s,false))};
 return `<p class="note">地図を指で動かし、行きたい場所を<b>1回押して</b>ください。印が付きます。押し直すと、印が移ります。</p>
 <div class="lmap tall" id="map"></div>
 <div class="mapbtns"><button id="mapMove" class="on" data-act="mapmove" type="button">地図を固定する</button><button data-act="refit" type="button">元の位置に戻す</button></div>
 <p class="note" id="mapHint">地図を指で動かせます。画面を送る時は、地図の外を触るか、「地図を固定する」を押してください。</p>
 <p class="toast" id="pickMsg" role="status">まだ場所を押していません。</p>
 <div class="card"><label class="eyebrow" for="pname">場所の名前（自分が分かる名前で構いません）</label>
 <input id="pname" type="text" autocomplete="off" placeholder="例：待ち合わせの店"></div>
 <button class="btn main" data-act="pickadd" type="button">この場所を旅程に足す</button>
 <button class="btn" data-act="view:add" type="button">名前で探す画面に戻る</button>`}

/* ===== 部品 ===== */
function phrase(p){const i=SAY.push(p[1])-1;return `<div class="card phrase"><p class="ja">${p[0]}</p><p class="say">${p[1]}</p><p class="kana">${p[2]}</p>
<button class="btn" data-act="say:${i}" type="button">音を聞く</button>
<button class="btn" data-act="show:${i}" data-ja="${esc(p[0])}" type="button">相手に大きく見せる</button></div>`}
const catOf=st=>PH[st.k]?st.k:'sight';
const placeCard=(eyebrow,st,extra)=>`<div class="card"><p class="eyebrow">${eyebrow}</p><p class="place">${esc(st.ja)}</p><p class="place-en">${esc(st.en)}</p>${extra||''}</div>`;
const legMap=(pr,st)=>mapBox([P(pr,false),P(st,true)],[[pr.lat,pr.lng],[st.lat,st.lng]]);

/* ===== 今日 ===== */
function vToday(){
 const N=S.stops.length;
 if(N<2)return `<div class="card"><p class="eyebrow">${esc(plan().name)}</p><p class="how" style="margin:0">この日程には、まだ場所がありません</p><p class="step-sub">「旅」で、出発点と行きたい場所を決めてください。</p></div><button class="btn main" data-act="goadd" type="button">場所を決める</button>`;
 if(S.idx>=N)return `<div class="card"><p class="eyebrow">今日の予定</p><p class="place">すべて回りました</p><p class="how">おつかれさまでした</p></div>
 <button class="btn main" data-act="restart" type="button">最初からやり直す</button>`;
 const st=S.stops[S.idx],pr=S.stops[S.idx-1],mv=leg(S.idx),on=online();
 if(S.phase==='next')return `${placeCard(`次はここ（${N-1}か所中 ${S.idx}番目）`,st,`<p class="how">${how(mv)}</p>${st.t?`<p class="note">着く時刻の目安 ${st.t}${st.stay?`・滞在 約${st.stay}分`:''}</p>`:''}${legMap(pr,st)}`)}
 ${arrow(mv,st)}
 <button class="btn main" data-act="start" type="button">道案内を始める</button>
 ${geoBar()}
 <button class="btn" data-act="arrive" type="button">もう着いています</button>
 <p class="note">日程：${esc(plan().name)}。時間は目安です。地図の点線は、まっすぐ結んだ線です。</p>`;
 if(S.phase==='nav'){
  const head=placeCard('行き先',st,`<p class="how">${how(mv)}</p>`);
  const last=mv.steps&&S.step>=mv.steps.length-1;
  const stepper=()=>{const s=mv.steps[S.step];return `<div class="card"><p class="count">案内 ${S.step+1} / ${mv.steps.length}</p><p class="step-big">${s[0]}</p><p class="step-sub">${s[1]}</p></div>
   ${last?'':`<button class="btn main" data-act="step" type="button">次の案内へ</button>`}
   ${S.step>0?`<button class="btn" data-act="unstep" type="button">前の案内に戻る</button>`:''}`};
  if(mv.mode==='subway')return head+`<div class="card"><p class="eyebrow">乗る駅 → 降りる駅</p><p class="how" style="margin:0">${mv.aJa} → ${mv.bJa}</p><p class="place-en">${mv.a} → ${mv.b}（2駅）</p></div>`+stepper()+
   (on?`<a class="btn soft" href="${gRoute(mv.a+' Station San Francisco',st.q,'transit')}" target="_blank" rel="noopener">Googleマップで乗り換えを見る<small>別の画面で開きます</small></a>`:`<p class="note">通信がないので、保存した案内を表示しています。</p>`)+
   `<button class="btn" data-act="talk:subway" type="button">駅で使うひとこと</button><button class="btn ${last?'main':''}" data-act="arrive" type="button">着きました</button>`;
  if(mv.mode==='far'||mv.mode==='taxi')return head+(on?`<a class="btn main" href="${gRoute(pr.q,st.q,mv.mode==='taxi'?'driving':'transit')}" target="_blank" rel="noopener">Googleマップで行き方を開く<small>${mv.mode==='taxi'?'車での道順と時間が出ます':'電車やバスの案内が出ます'}</small></a>`:
   `<p class="note">通信がないので、電車やバスの案内は出せません。方向と距離だけを表示します。</p>${arrow(mv,st)}`)+
   `<button class="btn soft" data-act="arrive" type="button">着きました</button><button class="btn" data-act="talk:subway" type="button">駅で使うひとこと</button><button class="btn" data-act="back" type="button">やめて戻る</button>`;
  if(on)return head+`<a class="btn main" href="${gNav(st,pr)}" target="_blank" rel="noopener">Googleマップの案内を開く<small>${navNote(st,pr)}</small></a>
   <p class="note">着いたらこの画面に戻り、下の「着きました」を押してください。</p>
   <button class="btn soft" data-act="arrive" type="button">着きました</button><button class="btn" data-act="back" type="button">やめて戻る</button>`;
  return `<p class="note">通信がないので、アプリの案内を表示しています。${mv.steps?'道順は例です。':'曲がり角の案内はありません。'}</p>
   ${mv.steps?stepper():head}${arrow(mv,st)}<div class="card">${legMap(pr,st)}</div>${geoBar()}
   <button class="btn ${!mv.steps||last?'main':'soft'}" data-act="arrive" type="button">着きました</button><button class="btn" data-act="talk:ask" type="button">道をたずねるひとこと</button><button class="btn" data-act="back" type="button">やめて戻る</button>`}
 if(DOM)return `${placeCard('着きました',st,st.stay?`<p class="how">滞在の目安 約${st.stay}分</p>`:'')}
 <button class="btn main" data-act="next" type="button">${S.idx>=N-1?'今日の予定を終える':'次の場所へ'}</button>`;
 const c=PH[catOf(st)];
 return `${placeCard('着きました',st)}
 <h2>ここで使うひとこと（${c.t}）</h2><p class="note">英文は下書きです。確認が済むまで実際には使わないでください。</p>
 ${c.p.map(phrase).join('')}
 <button class="btn main" data-act="next" type="button">${S.idx>=N-1?'今日の予定を終える':'次の場所へ'}</button>`}

/* ===== 旅：旅程、足す、直す、下見 ===== */
function timeline(edit){
 let h='<div class="tl">';const N=S.stops.length;
 S.stops.forEach((st,i)=>{
  const mv=leg(i);if(mv)h+=`<div class="leg">${legShort(mv)}</div>`;
  if(edit){const mid=i>0&&i<N-1;
   h+=`<div class="row edit"><span class="mark">${esc(st.mark)}</span><span class="grow"><b>${esc(st.ja)}</b><span class="sub en">${esc(st.en)}</span>
   ${mid?`<span class="mini"><button data-act="up:${i}" type="button" ${i<=1?'disabled':''}>上へ</button><button data-act="down:${i}" type="button" ${i>=N-2?'disabled':''}>下へ</button><button class="del" data-act="del:${i}" type="button">外す</button></span>`:`<span class="sub">出発点と帰りは動かせません</span>`}</span></div>`}
  else{const cls=i<S.idx?'done':i===S.idx?'now':'';
   h+=`<button class="row ${cls}" data-act="goto:${i}" type="button" ${i===0?'disabled':''}><span class="mark">${esc(st.mark)}</span><span class="grow"><b>${esc(st.ja)}</b><span class="sub en">${esc(st.en)}</span>${st.t?`<span class="sub tmline">${st.t} ${i?'着':'発'}${st.stay?`・滞在 約${st.stay}分`:''}</span>`:''}</span><span class="state">${i<S.idx?'済み':i===S.idx?'次':'これから'}</span></button>`}});
 return h+'</div>'}
function vTrip(){
 if(S.view==='add')return vAdd();
 if(S.view==='pv')return vPreview();
 if(S.view==='key')return vKey();
 if(S.view==='pick')return vPick();
 if(S.view==='plans')return vPlans();
 if(S.view==='meta')return vMeta();
 if(S.view==='check')return vCheck();
 if(S.view==='edit')return `<p class="note">順番を変えると、歩く時間はアプリが計算し直します。</p>${timeline(true)}
  <button class="btn main" data-act="view:list" type="button">これで決める</button>`;
 const p=plan(),N=S.stops.length;
 const head=`<div class="card"><p class="eyebrow">${fmtDate(p.date)}${okTime(p.start)?'・'+p.start+' 出発':''}${p.end?'・'+esc(p.end)+' ごろ戻る':''}</p><p class="place" style="font-size:24px">${esc(p.name)}</p>
 <div class="mapbtns"><button data-act="view:meta" type="button">名前・日付・時刻</button><button data-act="view:plans" type="button">日程の一覧</button></div></div>`;
 const foot=`<h2>設定</h2>
 <button class="btn" data-act="view:key" type="button">Googleの設定<small>${getKey()?'設定済み：地図、場所探し、ストリートビューにGoogleを使います':'まだ設定していません'}</small></button>
 <button class="btn" data-act="goaikey" type="button">AIの設定<small>${RELAY?'設定は要りません（中継サーバーを使います）':aiKey()?'設定済み':'まだ設定していません'}</small></button>
 <a class="btn" href="${DOM?'../':'jp/'}">${DOM?'海外旅行版を開く':'国内旅行版を開く'}<small>日程は、版ごとに別々に保存されます</small></a>
 <p class="note">${APPTITLE}　今の版：${VERSION}</p><button class="btn" data-act="update" type="button">最新版に更新する</button>`;
 if(N<2)return head+`<div class="card"><p class="how" style="margin:0">まだ場所がありません</p><p class="step-sub">まず、出発点にするホテルや駅を決めます。</p></div>
 <button class="btn main" data-act="view:add" type="button">出発点を決める</button>`+foot;
 const pts=S.stops.slice(0,-1).map((s,i)=>P(s,i===S.idx));
 return head+`<div class="card">${mapBox(pts,S.stops.map(s=>[s.lat,s.lng]))}</div>
 <p class="note">場所を押すと、そこを「次の場所」にできます。</p>
 ${timeline(false)}
 <button class="btn main" data-act="check" type="button">AIに日程を見てもらう<small>移動手段、時間割、近くの場所について助言します</small></button>
 <button class="btn soft" data-act="view:add" type="button">行きたい場所を足す</button>
 <button class="btn" data-act="view:edit" type="button">順番を直す・場所を外す</button>
 <button class="btn" data-act="pvstart" type="button">下見の旅を始める<small>出発前に、場所と道を見ておきます</small></button>
 ${DOM?'':`<button class="btn" data-act="tab:album" type="button">思い出アルバム<small>訪問先ごとに、写真を残します</small></button>`}`+foot}
function vAdd(){
 let h=`<div class="card"><label class="eyebrow" for="q">${S.stops.length?'行きたい場所の名前を入れてください':'出発点にする場所（ホテルや駅）の名前を入れてください'}</label>
 <textarea id="q" rows="2" placeholder="${!S.stops.length?(DOM?'例：京都駅、泊まる宿の名前':'例：ヒルトン サンフランシスコ ユニオンスクエア'):S.local?'例：東京駅、上野動物園':'例：ピア39、コイトタワー'}">${esc(S.q)}</textarea>
 <p class="note">キーボードのマイクを押すと、声でも入れられます。${getKey()?'Googleマップで探す時と同じ言葉で、1つずつ入れてください。':S.local?'駅や施設の名前を、1つずつ入れてください。':'英語の名前のほうが見つかりやすいです。'}</p></div>
 <button class="btn main" data-act="find" type="button" ${S.busy?'disabled':''}>${S.busy?'探しています…':'場所を探す'}</button>`;
 if(S.cands){h+=S.cands.length?`<h2>ここですか</h2><p class="note">${getKey()&&!FINDNOTE?'Googleマップのデータから探しました。':'地図のデータ（OpenStreetMap）から探しました。'}違う場所なら「いいえ」を押してください。</p>`:`<p class="toast">場所が見つかりませんでした。下の「地図を押して場所を決める」を使うか、名前を変えて入れてください。</p>`;
  S.cands.forEach((c,i)=>{h+=`<div class="card"><p class="place" style="font-size:25px">${esc(c.ja)}</p><p class="place-en">${c.en!==c.ja?esc(c.en):''}</p><p class="step-sub">${esc(c.desc)}</p>${S.stops.length?`<p class="note">出発点から約${fmtM(round50(c.d||0))}</p>`:''}
  <div class="stack"><a class="btn" href="${gFind(c.q||(c.lat.toFixed(6)+','+c.lng.toFixed(6)))}" target="_blank" rel="noopener">Googleマップで確かめる</a>
  <button class="btn soft" data-act="add:${i}" type="button">${S.stops.length?'はい、旅程に足す':'はい、ここを出発点にする'}</button><button class="btn" data-act="drop:${i}" type="button">いいえ</button></div></div>`})}
 return h+`${S.stops.length?`<button class="btn soft" data-act="view:pick" type="button">地図を押して場所を決める<small>名前で見つからない時に使います</small></button>`:''}<button class="btn" data-act="view:list" type="button">旅程に戻る</button>`}
function vPreview(){
 const N=S.stops.length,i=S.pv,st=S.stops[i],pr=S.stops[i-1],mv=leg(i),c=PH[catOf(st)];
 const inApp=!!getKey()&&online();SVSTOP=inApp?st:null;
 const info=`<p class="step-sub">${esc(st.look||st.desc||'')}</p>${mv?`<p class="note" style="margin-top:8px">前の場所から：${legShort(mv)}</p>`:''}`;
 const moves=`${i<N-1?`<button class="btn main" data-act="pv:1" type="button">次の場所へ</button>`:`<div class="card"><p class="how" style="margin:0">下見が終わりました</p><p class="step-sub">当日は「今日」から道案内を始めます。</p></div>`}
 ${i>0?`<button class="btn" data-act="pv:-1" type="button">前の場所へ</button>`:''}`;
 if(inApp)return `${placeCard(`下見 ${i+1} / ${N}`,st,info)}
 <div class="card"><div id="panoSlot"></div><p class="note" id="panoMsg" role="status"></p>
 <div class="svbtns"><button class="btn" data-act="sv:left" type="button">左を見る</button><button class="btn" data-act="sv:right" type="button">右を見る</button>
 <button class="btn soft" data-act="sv:fwd" type="button">少し前へ進む</button><button class="btn" data-act="sv:reset" type="button">最初の向きに戻す</button></div>
 <p class="note" style="margin-top:8px">指でなぞっても、向きを変えられます。</p></div>
 ${moves}
 <button class="btn" data-act="talk:${catOf(st)}" type="button">ここで使うひとこと（${c.t}）</button>
 <button class="btn" data-act="view:list" type="button">下見を終えて旅程に戻る</button>`;
 return `${placeCard(`下見 ${i+1} / ${N}`,st,info+(pr?legMap(pr,st):mapBox([P(st,true)],null)))}
 <a class="btn main" href="${gPano(st)}" target="_blank" rel="noopener">ストリートビューで見回す<small>別の画面で開きます。見たら戻ってください</small></a>
 ${getKey()?`<p class="note">通信がないので、アプリの中のストリートビューは使えません。</p>`:`<p class="note">設定をすると、アプリの中でストリートビューを見られます。「旅程」のいちばん下にあります。</p>`}
 ${mv&&mv.mode==='walk'?`<a class="btn" href="${gRoute(pr.q,st.q,'walking')}" target="_blank" rel="noopener">ここまでの道をGoogleマップで見る</a>`:''}
 <button class="btn" data-act="talk:${catOf(st)}" type="button">ここで使うひとこと（${c.t}）</button>
 ${moves.replace('btn main','btn soft')}
 <button class="btn" data-act="view:list" type="button">下見を終えて旅程に戻る</button>`}


/* ===== AI（Gemini）：英会話の練習と翻訳 =====
   鍵はこの端末だけに保存する。呼び出しは aiCall にまとめてあり、あとで中継サーバー経由に差し替えられる。 */
const AIKEY='tabi-aikey',AIMODEL='tabi-aimodel',AIBASE='https://generativelanguage.googleapis.com/v1beta/';
const aiKey=()=>{try{return localStorage.getItem(AIKEY)||''}catch(e){return ''}};
const aiReady=()=>!!RELAY||!!aiKey();
const aiModel=()=>{try{return localStorage.getItem(AIMODEL)||''}catch(e){return ''}};
function aiErr(status,body){
 const m=body&&body.error&&body.error.message?String(body.error.message).slice(0,160):'';
 if(status===429)return 'AIの無料枠の上限に達したか、短い時間に回数が多すぎます。しばらく待ってから試してください。';
 if(status===400||status===401||status===403)return 'AIの鍵が正しくないか、使えない設定です。「AIの設定」を見直してください。'+(m?'（'+m+'）':'');
 if(status===404)return '使えるAIのモデルが見つかりませんでした。「AIの設定」で「接続を確かめる」を押してください。';
 return 'AIに接続できませんでした。通信を確かめて、もう一度試してください。'+(m?'（'+m+'）':'')}
async function aiPickModel(){
 const r=await fetch(AIBASE+'models?pageSize=200',{headers:{'x-goog-api-key':aiKey()}});
 const j=await r.json().catch(()=>null);
 if(!r.ok)throw new Error(aiErr(r.status,j));
 const ver=n=>{const m=/gemini-(\d+(?:\.\d+)?)/.exec(n);return m?parseFloat(m[1]):0};
 const ok=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>String(m.name).replace(/^models\//,''))
  .filter(n=>/^gemini-/.test(n)&&!/preview|exp|tts|image|live|audio|embedding|robotics|computer/.test(n));
 const rank=n=>(/flash-lite/.test(n)?2:/flash/.test(n)?1:0)*100+ver(n);
 ok.sort((a,b)=>rank(b)-rank(a));
 if(!ok.length)throw new Error('この鍵で使えるAIのモデルが見つかりませんでした。');
 try{localStorage.setItem(AIMODEL,ok[0])}catch(e){}
 return ok[0]}
function aiParse(j){
 const text=(((j.candidates||[])[0]||{}).content||{}).parts;
 const out=(text||[]).filter(p=>p&&typeof p.text==='string'&&!p.thought).map(p=>p.text).join('');
 const a=out.indexOf('{'),b=out.lastIndexOf('}');
 if(a<0||b<=a)throw new Error('AIの返事を読み取れませんでした。もう一度試してください。');
 try{return JSON.parse(out.slice(a,b+1))}catch(e){throw new Error('AIの返事を読み取れませんでした。もう一度試してください。')}}
async function aiCall(parts,retry,maxTok){
 if(RELAY){let r;try{r=await fetch(RELAY+'/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({parts,maxTok:maxTok||1200})})}catch(e){throw new Error('中継サーバーに接続できませんでした。通信を確かめて、もう一度試してください。')}
  const j=await r.json().catch(()=>null);if(!r.ok)throw new Error(r.status===429?aiErr(429,j):r.status===403?'このアプリの場所からは、中継サーバーを使えません。':'AIに接続できませんでした。'+(j&&j.error&&j.error.message?'（'+String(j.error.message).slice(0,160)+'）':''));
  if(j&&j._model)RELAYMODEL=j._model;
  /* 中継サーバーで使えたので、この端末に残っているAIの鍵を消す（鍵をアプリの側に置かないため） */
  try{localStorage.removeItem(AIKEY);localStorage.removeItem(AIMODEL)}catch(e){}
  return aiParse(j)}
 if(!aiKey())throw new Error('AIの設定がまだです。');
 const model=aiModel()||await aiPickModel();
 const r=await fetch(AIBASE+'models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':aiKey()},
  body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:{responseMimeType:'application/json',temperature:0.4,maxOutputTokens:maxTok||1200}})});
 const j=await r.json().catch(()=>null);
 if(r.status===404&&!retry){try{localStorage.removeItem(AIMODEL)}catch(e){}return aiCall(parts,true,maxTok)}
 if(!r.ok)throw new Error(aiErr(r.status,j));
 return aiParse(j)}

/* 録音：止めたら 16kHz・モノラルの WAV に直して送る（機種による形式の違いをなくすため） */
const REC={mr:null,chunks:[],stream:null,timer:null,cb:null};
async function recStart(onDone){
 if(!navigator.mediaDevices||!window.MediaRecorder)throw new Error('この端末では録音が使えません。文字で入力してください。');
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){throw new Error('マイクの利用が許可されていません。iPhoneの「設定」でマイクを許可するか、文字で入力してください。')}
 REC.stream=stream;REC.chunks=[];REC.cb=onDone;REC.mr=new MediaRecorder(stream);
 REC.mr.ondataavailable=e=>{if(e.data&&e.data.size)REC.chunks.push(e.data)};
 REC.mr.onstop=async()=>{clearTimeout(REC.timer);stream.getTracks().forEach(t=>t.stop());
  const blob=new Blob(REC.chunks,{type:REC.mr.mimeType||'audio/mp4'});REC.mr=null;
  try{REC.cb(await toWav(blob),null)}catch(e){REC.cb(null,new Error('録音を読み取れませんでした。もう一度試すか、文字で入力してください。'))}};
 REC.mr.start();REC.timer=setTimeout(()=>recStop(),20000)}
function recStop(){if(REC.mr&&REC.mr.state!=='inactive')REC.mr.stop()}
async function toWav(blob){
 const AC=window.AudioContext||window.webkitAudioContext,ac=new AC();
 const buf=await new Promise(async(ok,ng)=>{try{const ab=await blob.arrayBuffer();const p=ac.decodeAudioData(ab,ok,ng);if(p&&p.then)p.then(ok,ng)}catch(e){ng(e)}});
 try{ac.close()}catch(e){}
 const rate=16000,len=Math.max(1,Math.ceil(buf.duration*rate));
 const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,oc=new OC(1,len,rate),src=oc.createBufferSource();
 src.buffer=buf;src.connect(oc.destination);src.start();
 const out=(await oc.startRendering()).getChannelData(0);
 const dv=new DataView(new ArrayBuffer(44+out.length*2)),w=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');dv.setUint32(4,36+out.length*2,true);w(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);
 dv.setUint32(24,rate,true);dv.setUint32(28,rate*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,out.length*2,true);
 for(let i=0;i<out.length;i++){const v=Math.max(-1,Math.min(1,out[i]));dv.setInt16(44+i*2,v<0?v*0x8000:v*0x7fff,true)}
 const u8=new Uint8Array(dv.buffer);let bin='';for(let i=0;i<u8.length;i+=0x8000)bin+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));
 return {mimeType:'audio/wav',data:btoa(bin)}}

/* 練習の場面。最初のひとことは決めておき、AIの呼び出し回数を減らす */
const SCENES={
 cafe:{t:'カフェで注文する',role:'a friendly cafe staff member',goal:'飲み物を1つ注文して、店内で飲むと伝える',en:'Hi! What can I get for you?',ja:'いらっしゃいませ。ご注文は何にしますか。',hint:'cafe'},
 meal:{t:'レストランで席に着く',role:'a restaurant host',goal:'人数を伝えて、席に案内してもらう',en:'Good evening. How many people?',ja:'こんばんは。何名様ですか。',hint:'meal'},
 subway:{t:'駅で切符を買う',role:'a station ticket agent',goal:'行き先を伝えて、切符を1枚買う',en:'Hello. Where are you going?',ja:'こんにちは。どちらまで行きますか。',hint:'subway'},
 hotel:{t:'ホテルでチェックインする',role:'a hotel front desk clerk',goal:'予約があると伝えて、名前を言う',en:'Welcome. Do you have a reservation?',ja:'ようこそ。ご予約はありますか。',hint:'hotel'},
 ask:{t:'道をたずねる',role:'a kind local person on the street',goal:'行きたい場所を伝えて、方向を教えてもらう',en:'Hi, do you need some help?',ja:'こんにちは。何かお困りですか。',hint:'ask'},
 museum:{t:'美術館で入場券を買う',role:'a museum ticket staff member',goal:'人数を伝えて、入場券を買う',en:'Hello. How many tickets?',ja:'こんにちは。何枚ですか。',hint:'museum'},
 shop:{t:'店で買い物をする',role:'a shop clerk',goal:'値段をたずねて、買うと伝える',en:'Hi there. Can I help you?',ja:'いらっしゃいませ。何かお探しですか。',hint:'shop'}
};
const LEVELS={3:['伝わりました','ok'],2:['もう少しで伝わります','mid'],1:['言い直してみましょう','ng']};
const T={view:'home',scene:null,staff:null,turns:0,last:null,done:false,busy:false,rec:false,hint:false,err:'',log:[],dir:'ja-en',tr:null};
function chatPrompt(sc,hasAudio,text){
 return `You are role-playing as ${sc.role} to help a Japanese senior traveler practice travel English. Their English is below intermediate level.
The traveler's goal in this scene (in Japanese): ${sc.goal}
Conversation so far:
${T.log.map(l=>(l.who==='staff'?'Staff: ':'Traveler: ')+l.text).join('\n')}
The traveler's newest reply is ${hasAudio?'in the attached audio recording':'this typed text: '+JSON.stringify(text)}.
Do the following and answer with ONE JSON object only:
- "heard": exactly what the traveler said (transcribe the audio as spoken; keep Japanese if they spoke Japanese; empty string if nothing can be heard).
- "level": 3 if a real staff member would clearly understand, 2 if they would probably understand with some effort or something important is missing, 1 if they would not understand, or it was not English, or nothing was heard. Judge only whether it communicates. Be generous about accent and small grammar mistakes.
- "feedback_ja": one or two short, warm sentences in polite Japanese (です・ます) saying concretely what worked or what to change.
- "better_en": one simple natural English sentence (10 words or fewer) the traveler could say at this point.
- "better_kana": how to read better_en in katakana.
- "staff_en": if level is 2 or 3, your next line as the staff member (12 words or fewer, simple words) that moves toward the goal. If level is 1, say the previous staff line again in simpler words.
- "staff_ja": Japanese translation of staff_en.
- "done": true if the goal has been reached or this was the traveler's reply number 4 or later; otherwise false. This is reply number ${T.turns+1}.`}
function transPrompt(dir,hasAudio,text){
 return dir==='ja-en'
 ?`Translate this Japanese, said by a senior traveler abroad, into simple, polite, natural English that staff will understand at once (15 words or fewer if possible). Japanese: ${JSON.stringify(text)}
Answer with ONE JSON object only: {"out": the English sentence, "kana": how to read it in katakana}`
 :`A local person spoke to a Japanese traveler in English. Their words are ${hasAudio?'in the attached audio recording':'this text: '+JSON.stringify(text)}.
Answer with ONE JSON object only: {"heard": what they said in English (empty string if nothing can be heard), "out": a short, plain Japanese translation in polite form}`}
function aiGate(){return aiReady()?'':`<div class="card"><p class="how" style="margin:0">AIの設定がまだです</p><p class="step-sub">英会話の練習と翻訳には、AIの鍵が必要です。</p></div><button class="btn main" data-act="tv:aikey" type="button">AIの設定を開く</button>`}
function vAiKey(){
 if(RELAY)return `<div class="card"><p class="eyebrow">今の状態</p><p class="how" style="margin:0">中継サーバーを使っています</p><p class="step-sub">AIの鍵はサーバーが預かっています。この端末に鍵を入れる必要はありません。</p>${RELAYMODEL?`<p class="note">使うモデル：${esc(RELAYMODEL)}</p>`:''}</div>
 <button class="btn main" data-act="aitest" type="button" ${T.busy?'disabled':''}>${T.busy?'確かめています…':'接続を確かめる'}</button>
 <button class="btn" data-act="tv:home" type="button">${DOM?'「旅」に戻る':'「話す」に戻る'}</button>
 <p class="note">無料枠では、入力した内容がGoogleのサービス改善に使われることがあります。本名、住所、病気など、個人的なことは話さないでください。</p>`;
 const k=aiKey();
 return `<div class="card"><p class="eyebrow">今の状態</p><p class="how" style="margin:0">${k?'設定済み（末尾 …'+esc(k.slice(-4))+'）':'まだ設定していません'}</p>${k&&aiModel()?`<p class="note">使うモデル：${esc(aiModel())}</p>`:''}</div>
 <div class="card"><label class="eyebrow" for="aikey">AIの鍵（Gemini API キー）</label>
 <input id="aikey" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="鍵を貼り付けます">
 <p class="note">鍵は、このiPhoneの中だけに保存します。地図用の鍵とは別のものです。チャットには貼らないでください。</p></div>
 <button class="btn main" data-act="aisave" type="button">保存する</button>
 ${k?`<button class="btn soft" data-act="aitest" type="button" ${T.busy?'disabled':''}>${T.busy?'確かめています…':'接続を確かめる'}</button><button class="btn" data-act="aidel" type="button">鍵を消す</button>`:''}
 <button class="btn" data-act="tv:home" type="button">${DOM?'「旅」に戻る':'「話す」に戻る'}</button>
 <p class="note">無料枠では、入力した内容がGoogleのサービス改善に使われることがあります。本名、住所、病気など、個人的なことは話さないでください。</p>`}
function vPractice(){
 return aiGate()||`<p class="note">場面を選ぶと、店員役のAIが英語で話しかけます。声か文字で答えると、伝わったかどうかを3段階で知らせます。</p>
 ${Object.keys(SCENES).map(k=>`<button class="btn" data-act="scene:${k}" type="button" style="text-align:left">${SCENES[k].t}<small>${SCENES[k].goal}</small></button>`).join('')}
 <button class="btn" data-act="tv:home" type="button">「話す」に戻る</button>`}
function vChat(){
 const sc=SCENES[T.scene],L=T.last;let h=`<div class="card"><p class="eyebrow">${sc.t}</p><p class="step-sub" style="margin:0">目標：${sc.goal}</p></div>`;
 if(L){const lv=LEVELS[L.level]||LEVELS[1];const bi=SAY.push(L.better_en||'')-1;
  h+=`<div class="card"><p class="eyebrow">あなたの言葉</p><p class="say" style="font-size:22px">${L.heard?esc(L.heard):'（聞き取れませんでした）'}</p>
  <p class="lv ${lv[1]}">${lv[0]}</p><p class="step-sub">${esc(L.feedback_ja||'')}</p>
  ${L.better_en?`<p class="eyebrow" style="margin-top:12px">こう言うと伝わります</p><div class="phrase"><p class="say">${esc(L.better_en)}</p><p class="kana">${esc(L.better_kana||'')}</p><button class="btn" data-act="say:${bi}" type="button">音を聞く</button></div>`:''}</div>`}
 if(T.done)return h+`<div class="card"><p class="how" style="margin:0">練習が終わりました</p><p class="step-sub">おつかれさまでした。同じ場面をもう一度試すと、言葉が出やすくなります。</p></div>
  <button class="btn main" data-act="scene:${T.scene}" type="button">同じ場面をもう一度</button><button class="btn" data-act="tv:practice" type="button">ほかの場面を選ぶ</button>`;
 const si=SAY.push(T.staff.en)-1;
 h+=`<div class="card phrase"><p class="eyebrow">相手の言葉（${T.turns+1}回目）</p><p class="say">${esc(T.staff.en)}</p><p class="ja">${esc(T.staff.ja)}</p><button class="btn" data-act="say:${si}" type="button">音を聞く</button></div>`;
 if(T.err)h+=`<p class="toast">${esc(T.err)}</p>`;
 if(T.busy)return h+`<div class="card"><p class="how" style="margin:0">AIが聞いています…</p></div>`;
 if(T.rec)return h+`<div class="card"><p class="how" style="margin:0">録音しています</p><p class="step-sub">英語で答えてください。20秒で自動的に止まります。</p></div><button class="btn main" data-act="recstop" type="button">話し終えたら、ここを押す</button>`;
 h+=`<button class="btn main" data-act="rec:chat" type="button">声で答える<small>押してから、英語で話します</small></button>
 <div class="card"><label class="eyebrow" for="ans">文字で答える</label><input id="ans" type="text" autocomplete="off" autocapitalize="off" placeholder="英語で入力します"><button class="btn soft" data-act="chatsend" type="button" style="margin-top:8px">送る</button></div>`;
 if(T.hint){const p=PH[sc.hint].p;h+=`<div class="card"><p class="eyebrow">ヒント（この場面で使えるひとこと）</p>${p.map(x=>`<p class="say" style="font-size:22px;margin:8px 0 0">${x[1]}</p><p class="ja">${x[0]}</p>`).join('')}</div>`}
 else h+=`<button class="btn" data-act="hint" type="button">ヒントを見る</button>`;
 return h+`<button class="btn" data-act="tv:practice" type="button">やめて場面を選ぶ</button>`}
function vTrans(){
 const g=aiGate();if(g)return g;
 const ja=T.dir==='ja-en';
 let h=`<div class="chips"><button class="chip ${ja?'on':''}" data-act="trdir:ja-en" type="button">日本語 → 英語</button><button class="chip ${ja?'':'on'}" data-act="trdir:en-ja" type="button">相手の英語 → 日本語</button></div>`;
 if(T.err)h+=`<p class="toast">${esc(T.err)}</p>`;
 if(T.busy)h+=`<div class="card"><p class="how" style="margin:0">訳しています…</p></div>`;
 else if(T.rec)h+=`<div class="card"><p class="how" style="margin:0">録音しています</p><p class="step-sub">相手に話してもらってください。20秒で自動的に止まります。</p></div><button class="btn main" data-act="recstop" type="button">話し終えたら、ここを押す</button>`;
 else if(ja)h+=`<div class="card"><label class="eyebrow" for="trin">伝えたいことを、日本語で入れてください</label><textarea id="trin" rows="2" placeholder="例：この電車は空港に行きますか"></textarea><p class="note">キーボードのマイクを押すと、声でも入れられます。</p></div><button class="btn main" data-act="trsend" type="button">英語にする</button>`;
 else h+=`<button class="btn main" data-act="rec:trans" type="button">相手の言葉を録音する<small>押してから、相手に話してもらいます</small></button>
 <div class="card"><label class="eyebrow" for="trin">または、相手の英語を文字で入れる</label><textarea id="trin" rows="2" autocapitalize="off"></textarea><button class="btn soft" data-act="trsend" type="button" style="margin-top:8px">日本語にする</button></div>`;
 if(T.tr&&!T.busy){
  if(T.tr.dir==='ja-en'){const i=SAY.push(T.tr.out)-1;h+=`<div class="card phrase"><p class="ja">${esc(T.tr.src)}</p><p class="say">${esc(T.tr.out)}</p><p class="kana">${esc(T.tr.kana||'')}</p>
   <button class="btn" data-act="say:${i}" type="button">音を聞く</button><button class="btn soft" data-act="show:${i}" data-ja="${esc(T.tr.src)}" type="button">相手に大きく見せる</button></div>`}
  else h+=`<div class="card"><p class="eyebrow">相手の言葉</p><p class="say en" style="font:700 22px/1.3 var(--en);margin:0">${T.tr.heard?esc(T.tr.heard):'（聞き取れませんでした）'}</p><p class="eyebrow" style="margin-top:12px">日本語では</p><p class="place" style="font-size:26px">${esc(T.tr.out||'')}</p></div>`}
 return h+`<h2>相手に答えてもらう</h2><button class="btn" data-act="yn" type="button">「はい・いいえ」を相手に押してもらう<small>画面を相手に見せます</small></button>
 <p class="note">AIの訳は、間違うことがあります。大事なことは、短い文で確かめ直してください。</p>
 <button class="btn" data-act="tv:home" type="button">「話す」に戻る</button>`}
function aiFail(e){T.busy=false;T.rec=false;T.err=(e&&e.message)||'うまくいきませんでした。もう一度試してください。';render(false)}
function chatSend(audio,text){
 const sc=SCENES[T.scene],scene=T.scene;T.busy=true;T.rec=false;T.err='';render(false);
 const parts=[{text:chatPrompt(sc,!!audio,text)}];if(audio)parts.push({inlineData:audio});
 aiCall(parts).then(r=>{if(T.scene!==scene||T.view!=='chat')return;
  const lv=[1,2,3].includes(+r.level)?+r.level:1;
  T.last={heard:String(r.heard||text||'').slice(0,200),level:lv,feedback_ja:String(r.feedback_ja||'').slice(0,200),better_en:String(r.better_en||'').slice(0,120),better_kana:String(r.better_kana||'').slice(0,160)};
  T.log.push({who:'you',text:T.last.heard||'(not heard)'});T.turns++;T.hint=false;
  if(r.staff_en){T.staff={en:String(r.staff_en).slice(0,160),ja:String(r.staff_ja||'').slice(0,160)};T.log.push({who:'staff',text:T.staff.en})}
  T.done=!!r.done||T.turns>=5;T.busy=false;render(true)}).catch(aiFail)}
function transSend(audio,text){
 const dir=T.dir;T.busy=true;T.rec=false;T.err='';render(false);
 const parts=[{text:transPrompt(dir,!!audio,text)}];if(audio)parts.push({inlineData:audio});
 aiCall(parts).then(r=>{T.tr={dir,src:text||'',out:String(r.out||'').slice(0,300),kana:String(r.kana||'').slice(0,300),heard:String(r.heard||text||'').slice(0,300)};T.busy=false;render(false)}).catch(aiFail)}
/* 「話す」の中の操作。処理したら true を返す */
function aiAct(a,v,el){
 if(a==='tv'){if(DOM&&v==='home'){S.tab='trip';S.view='list'}T.view=v;T.err='';T.rec=false;T.busy=false;recStop();render(true);return true}
 if(a==='scene'){const sc=SCENES[v];Object.assign(T,{view:'chat',scene:v,staff:{en:sc.en,ja:sc.ja},turns:0,last:null,done:false,busy:false,rec:false,hint:false,err:'',log:[{who:'staff',text:sc.en}]});render(true);return true}
 if(a==='hint'){T.hint=true;render(false);return true}
 if(a==='rec'){T.err='';recStart((wav,err)=>{if(err)return aiFail(err);v==='chat'?chatSend(wav,''):transSend(wav,'')}).then(()=>{T.rec=true;render(false)}).catch(aiFail);return true}
 if(a==='recstop'){T.rec=false;T.busy=true;render(false);recStop();return true}
 if(a==='chatsend'){const t=($('ans').value||'').trim();if(!t){T.err='英語で入力してから、送ってください。';render(false)}else chatSend(null,t);return true}
 if(a==='trdir'){T.dir=v;T.tr=null;T.err='';render(false);return true}
 if(a==='trsend'){const t=($('trin').value||'').trim();if(!t){T.err='言葉を入れてから、押してください。';render(false)}else transSend(null,t);return true}
 if(a==='yn'){S.big={yn:true};render(false);return true}
 if(a==='ynans'){S.big=null;S.msg='相手の答え：'+v;render(true);return true}
 if(a==='aisave'){const k=($('aikey').value||'').trim();if(!k){T.err='';S.msg='鍵を入れてください。';render(false);return true}
  try{localStorage.setItem(AIKEY,k);localStorage.removeItem(AIMODEL)}catch(e){}S.msg='AIの鍵を保存しました。「接続を確かめる」を押してください。';render(true);return true}
 if(a==='aidel'){try{localStorage.removeItem(AIKEY);localStorage.removeItem(AIMODEL)}catch(e){}S.msg='AIの鍵を消しました。';render(true);return true}
 if(a==='aitest'){T.busy=true;S.msg='';render(false);
  (RELAY?Promise.resolve():aiPickModel()).then(()=>aiCall([{text:'Answer with ONE JSON object only: {"ok": true, "hello": a five-word friendly greeting in English}'}]))
   .then(r=>{T.busy=false;S.msg='AIにつながりました。モデル：'+(RELAY?RELAYMODEL:aiModel())+'。返事：'+String(r.hello||'').slice(0,60);render(true)})
   .catch(e=>{T.busy=false;S.msg=(e&&e.message)||'AIに接続できませんでした。';render(true)});return true}
 return false}

/* ===== 思い出アルバム =====
   写真は小さくして、この端末の中（IndexedDB）にだけ保存する。元の写真は写真アプリに残る。
   まとめて選んだ写真は、撮った場所（写真に記録があれば）か、撮った時刻と時間割から、訪問先ごとに振り分ける。 */
const ADB={db:null};
function albOpen(){return new Promise((ok,ng)=>{if(ADB.db)return ok(ADB.db);if(!window.indexedDB)return ng(new Error('nodb'));
 const r=indexedDB.open('tabi-album',1);
 r.onupgradeneeded=()=>{const s=r.result.createObjectStore('photos',{keyPath:'id'});s.createIndex('plan','plan')};
 r.onsuccess=()=>{ADB.db=r.result;ok(ADB.db)};r.onerror=()=>ng(r.error||new Error('db'))})}
const albTx=(mode,fn)=>albOpen().then(db=>new Promise((ok,ng)=>{const tx=db.transaction('photos',mode),st=tx.objectStore('photos');let out;try{out=fn(st)}catch(e){return ng(e)}
 tx.oncomplete=()=>ok(out&&'result' in out?out.result:undefined);tx.onerror=()=>ng(tx.error);tx.onabort=()=>ng(tx.error)}));
const albKey=()=>APP+':'+plan().id;
const ALB={key:null,items:[],busy:'',err:'',view:null,full:null,moving:false,delAsk:false,loading:false};
function albLoad(){const key=albKey();ALB.loading=true;
 return albTx('readonly',st=>st.index('plan').getAll(key)).then(rows=>{
  ALB.items.forEach(x=>{try{URL.revokeObjectURL(x.url)}catch(e){}});
  ALB.items=(rows||[]).map(r=>({id:r.id,stop:r.stop,t:r.t,url:URL.createObjectURL(new Blob([r.thumb],{type:'image/jpeg'}))})).sort((a,b)=>(a.t||0)-(b.t||0));
  ALB.key=key;ALB.loading=false;ALB.err=''}).catch(()=>{ALB.items=[];ALB.key=key;ALB.loading=false;ALB.err='この端末では、写真を保存できませんでした。Safariのプライベートブラウズでは使えません。'}).then(()=>render(false))}
/* 写真に記録された、撮った時刻と場所を読む（JPEGのExif）。なければ null */
function exifRead(buf){
 const out={t:null,lat:null,lng:null};
 try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return out;let p=2;
  while(p+4<v.byteLength){const m=v.getUint16(p),len=v.getUint16(p+2);
   if(m===0xFFE1&&v.getUint32(p+4)===0x45786966){const T=p+10,le=v.getUint16(T)===0x4949,u16=o=>v.getUint16(o,le),u32=o=>v.getUint32(o,le);
    const ifd=off=>{const n=u16(T+off),r={};for(let i=0;i<n;i++){const e=T+off+2+i*12;r[u16(e)]={type:u16(e+2),count:u32(e+4),vo:e+8}}return r};
    const ptr=e=>e.count*[0,1,1,2,4,8,1,1,2,4,8][e.type]>4?T+u32(e.vo):e.vo;
    const str=e=>{let s='';const o=ptr(e);for(let i=0;i<e.count-1;i++)s+=String.fromCharCode(v.getUint8(o+i));return s};
    const rat=(e,i)=>{const o=T+u32(e.vo)+i*8,d=u32(o+4);return d?u32(o)/d:0};
    const i0=ifd(u32(T+4));
    if(i0[0x8769]){const ex=ifd(u32(i0[0x8769].vo)),d=ex[0x9003]||ex[0x9004];
     if(d){const m2=/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/.exec(str(d));if(m2)out.t=new Date(+m2[1],+m2[2]-1,+m2[3],+m2[4],+m2[5],+m2[6]).getTime()}}
    if(i0[0x8825]){const g=ifd(u32(i0[0x8825].vo));
     if(g[2]&&g[4]){const dms=e=>rat(e,0)+rat(e,1)/60+rat(e,2)/3600;let la=dms(g[2]),lo=dms(g[4]);
      if(g[1]&&str({type:2,count:2,vo:g[1].vo})==='S')la=-la;if(g[3]&&str({type:2,count:2,vo:g[3].vo})==='W')lo=-lo;
      if(isFinite(la)&&isFinite(lo)&&(la||lo)){out.lat=la;out.lng=lo}}}
    return out}
   if((m&0xFF00)!==0xFF00||m===0xFFDA)break;p+=2+len}}catch(e){}
 return out}
function albShrink(file,max,q){return new Promise((ok,ng)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{try{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k));
   const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
   c.toBlob(b=>b?b.arrayBuffer().then(ok,ng):ng(new Error('blob')),'image/jpeg',q)}catch(e){URL.revokeObjectURL(u);ng(e)}};
 im.onerror=()=>{URL.revokeObjectURL(u);ng(new Error('img'))};im.src=u})}
/* どの訪問先の写真かを決める。場所の記録があれば、いちばん近い場所（400m以内）。なければ、時間割と撮った時刻から */
function albAssign(meta){
 const N=S.stops.length,cand=S.stops.slice(0,Math.max(1,N-1));
 if(meta.lat!=null){let best=null,bd=400;cand.forEach(s=>{const d=dist(s,meta);if(d<bd){bd=d;best=s}});if(best)return best.id}
 const p=plan(),dm=/^(\d{4})-(\d{2})-(\d{2})$/.exec(p.date||'');
 if(meta.t&&dm&&S.stops.every(s=>okTime(s.t))){
  const at=s=>{const [h,m]=s.t.split(':');return new Date(+dm[1],+dm[2]-1,+dm[3],+h,+m).getTime()},early=15*60000;
  if(meta.t>=at(S.stops[0])-early&&meta.t<at(S.stops[N-1])+3*3600000){let id=S.stops[0].id;for(let i=0;i<N-1;i++)if(meta.t>=at(S.stops[i])-early)id=S.stops[i].id;return id}}
 return 'none'}
async function albAdd(files,stopId){
 const list=[...files].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|heic|webp)$/i.test(f.name)).slice(0,60);
 if(!list.length)return;const key=albKey();let done=0,fail=0,none=0;ALB.err='';
 for(const f of list){ALB.busy=`写真を読み込んでいます（${done+fail+1} / ${list.length}）`;render(false);
  try{const head=await f.slice(0,262144).arrayBuffer(),meta=exifRead(head);if(!meta.t)meta.t=f.lastModified||Date.now();
   const big=await albShrink(f,1600,.85),thumb=await albShrink(new Blob([big],{type:'image/jpeg'}),360,.72);
   const stop=stopId==='auto'?albAssign(meta):stopId;if(stop==='none')none++;
   await albTx('readwrite',st=>st.put({id:'ph'+Date.now()+'-'+Math.random().toString(36).slice(2,8),plan:key,stop,t:meta.t,big,thumb}));done++}
  catch(e){fail++}}
 ALB.busy='';
 S.msg=done?`写真を${done}枚入れました。`+(none?`場所が分からなかった${none}枚は、「まだ振り分けていない写真」に入れました。`:''):'';
 if(fail)ALB.err=`${fail}枚は読み込めませんでした。写真の形式が合わないか、端末の空きが足りない可能性があります。`;
 await albLoad();$('main').scrollTop=0}
function albThumbs(list){return list.length?`<div class="thumbs">${list.map(x=>`<button data-act="ph:${x.id}" type="button" aria-label="写真を大きく見る"><img src="${x.url}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
const albPick=(stopId,label,cls)=>`<label class="btn ${cls||''}">${label}<input type="file" accept="image/*" multiple hidden data-up="${esc(stopId)}"></label>`;
function vAlbum(){
 const N=S.stops.length,p=plan();
 if(ALB.key!==albKey()&&!ALB.loading)albLoad();
 let h=`<div class="card"><p class="eyebrow">${fmtDate(p.date)}</p><p class="place" style="font-size:24px">${esc(p.name)}</p><p class="step-sub">写真 ${ALB.items.length}枚</p></div>`;
 if(N<2)return h+`<div class="card"><p class="how" style="margin:0">まだ日程がありません</p><p class="step-sub">「旅」で日程を作ると、訪問先ごとに写真を残せます。</p></div>`;
 if(ALB.busy)return h+`<div class="card"><p class="how" style="margin:0">${esc(ALB.busy)}</p><p class="step-sub">終わるまで、このままお待ちください。</p></div>`;
 if(ALB.err)h+=`<p class="toast">${esc(ALB.err)}</p>`;
 h+=albPick('auto','写真をまとめて選ぶ<small>撮った場所と時刻から、訪問先ごとに振り分けます</small>','main');
 const none=ALB.items.filter(x=>x.stop==='none'||!S.stops.some(s=>s.id===x.stop));
 if(none.length)h+=`<h2>まだ振り分けていない写真</h2><p class="note">写真を押して、「別の場所に移す」で訪問先を選べます。</p>${albThumbs(none)}`;
 S.stops.slice(0,N-1).forEach(st=>{const list=ALB.items.filter(x=>x.stop===st.id);
  h+=`<div class="albsec"><p class="albhead"><span class="mark">${esc(st.mark)}</span><b>${esc(st.ja)}</b></p>${albThumbs(list)}${albPick(st.id,list.length?'ここに写真を足す':'ここに写真を入れる')}</div>`});
 return h+`<p class="note">写真は小さくして、この端末の中だけに保存します。元の写真は、写真アプリに残ります。ほかの日程のアルバムは、「旅」の「日程の一覧」で日程を開くと見られます。</p>`}
function albBig(){
 const x=ALB.items.find(i=>i.id===ALB.view);if(!x)return '';
 const st=S.stops.find(s=>s.id===x.stop),when=x.t?new Date(x.t):null,pad=n=>String(n).padStart(2,'0');
 let h=`<img class="bigph" src="${ALB.full||x.url}" alt="">
 <p class="b-ja">${st?esc(st.ja):'まだ振り分けていない写真'}${when?`　${when.getMonth()+1}月${when.getDate()}日 ${pad(when.getHours())}:${pad(when.getMinutes())}`:''}</p>`;
 if(ALB.moving)return h+`<p class="b-ja">どの場所の写真ですか</p>${S.stops.slice(0,S.stops.length-1).map(s=>`<button class="btn ${s.id===x.stop?'soft':''}" data-act="phto:${esc(s.id)}" type="button">${esc(s.mark)}　${esc(s.ja)}</button>`).join('')}<button class="btn" data-act="phcancel" type="button">やめる</button>`;
 if(ALB.delAsk)return h+`<button class="btn" data-act="phdel" type="button" style="border-color:var(--alert);color:var(--alert)">本当に消す</button><button class="btn" data-act="phcancel" type="button">消さない</button>`;
 return h+`<button class="btn soft" data-act="phmove" type="button">別の場所に移す</button><button class="btn" data-act="phdelask" type="button">この写真を消す</button><button class="btn main" data-act="phclose" type="button">閉じる</button>`}
function albAct(a,v){
 if(a==='ph'){ALB.view=v;ALB.full=null;ALB.moving=false;ALB.delAsk=false;render(false);
  albTx('readonly',st=>st.get(v)).then(r=>{if(r&&ALB.view===v){ALB.full=URL.createObjectURL(new Blob([r.big],{type:'image/jpeg'}));render(false)}}).catch(()=>{});return true}
 if(a==='phclose'){if(ALB.full)try{URL.revokeObjectURL(ALB.full)}catch(e){}ALB.view=null;ALB.full=null;render(false);return true}
 if(a==='phmove'){ALB.moving=true;render(false);return true}
 if(a==='phdelask'){ALB.delAsk=true;render(false);return true}
 if(a==='phcancel'){ALB.moving=false;ALB.delAsk=false;render(false);return true}
 if(a==='phto'){const id=ALB.view;albTx('readwrite',st=>{const g=st.get(id);g.onsuccess=()=>{if(g.result){g.result.stop=v;st.put(g.result)}}}).then(()=>{ALB.view=null;ALB.moving=false;return albLoad()}).catch(()=>{ALB.moving=false;render(false)});return true}
 if(a==='phdel'){const id=ALB.view;albTx('readwrite',st=>st.delete(id)).then(()=>{ALB.view=null;ALB.delAsk=false;return albLoad()}).catch(()=>{ALB.delAsk=false;render(false)});return true}
 return false}
function albDelPlan(planId){albTx('readwrite',st=>{const r=st.index('plan').getAllKeys(APP+':'+planId);r.onsuccess=()=>(r.result||[]).forEach(k=>st.delete(k))}).catch(()=>{})}
document.addEventListener('change',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.up&&el.files&&el.files.length)albAdd(el.files,el.dataset.up)});

/* ===== 話す、緊急、帰る ===== */
function vTalk(){
 if(T.view==='practice')return vPractice();
 if(T.view==='chat')return vChat();
 if(T.view==='trans')return vTrans();
 if(T.view==='aikey')return vAiKey();
 return `<button class="btn main" data-act="tv:practice" type="button">AIと英会話の練習<small>場面を選んで、声か文字で答えます</small></button>
 <button class="btn soft" data-act="tv:trans" type="button">翻訳<small>日本語を英語に、相手の英語を日本語に</small></button>
 <h2>ひとこと集</h2>
 <div class="chips">${Object.keys(PH).map(k=>`<button class="chip ${k===S.cat?'on':''}" data-act="cat:${k}" type="button">${PH[k].t}</button>`).join('')}</div>
 <p class="note">英文は下書きです。確認が済むまで実際には使わないでください。</p>${PH[S.cat].p.map(phrase).join('')}
 <button class="btn" data-act="tv:aikey" type="button">AIの設定<small>${RELAY?'設定は要りません（中継サーバーを使います）':aiKey()?'設定済み':'まだ設定していません'}</small></button>`}
/* ===== 自分の緊急カード =====
   持病、薬、アレルギー、緊急の連絡先を、この端末の中だけに保存する。国内版と海外版で共通。
   よくある内容は、あらかじめ用意した文から選ぶ（AIに送らずに、英語も出せるようにするため）。
   英文は下書き。専門家の確認が済むまで、その旨を画面に出す。 */
const MEKEY='tabi-me';
const SOSP={
 allergy:{t:'アレルギー',p:[
  ['a-shell','えび・かにのアレルギーがあります','I am allergic to shellfish (shrimp and crab).'],
  ['a-egg','卵のアレルギーがあります','I am allergic to eggs.'],
  ['a-milk','牛乳・乳製品のアレルギーがあります','I am allergic to milk and dairy products.'],
  ['a-wheat','小麦のアレルギーがあります','I am allergic to wheat.'],
  ['a-soba','そばのアレルギーがあります','I am allergic to buckwheat (soba).'],
  ['a-peanut','落花生のアレルギーがあります','I am allergic to peanuts.'],
  ['a-nuts','ナッツ類のアレルギーがあります','I am allergic to tree nuts.'],
  ['a-fish','魚のアレルギーがあります','I am allergic to fish.'],
  ['a-drug','薬のアレルギーがあります','I am allergic to some medicines.']]},
 health:{t:'持病・薬',p:[
  ['h-bp','高血圧で、薬を飲んでいます','I have high blood pressure and take medicine for it.'],
  ['h-dm','糖尿病があります','I have diabetes.'],
  ['h-heart','心臓の病気があります','I have a heart condition.'],
  ['h-asthma','ぜんそくがあります','I have asthma.'],
  ['h-pace','ペースメーカーを入れています','I have a pacemaker.'],
  ['h-thin','血液をさらさらにする薬を飲んでいます','I take blood thinners.']]},
 other:{t:'そのほか',p:[
  ['o-ear','耳が聞こえにくいです。ゆっくり話すか、書いてください','I am hard of hearing. Please speak slowly or write it down.'],
  ['o-walk','長い距離は歩けません','I cannot walk long distances.'],
  ['o-eye','目が見えにくいです','I have low vision.']]}
};
const SOSALL=[].concat(...Object.keys(SOSP).map(k=>SOSP[k].p));
const SOSGEN=[['気分が悪いです。助けてください','I feel sick. Please help me.'],['救急車を呼んでください','Please call an ambulance.']].concat(DOM?[]:[['日本語の通訳をお願いします','I need a Japanese interpreter, please.']]);
function meLoad(){try{const m=JSON.parse(localStorage.getItem(MEKEY)||'null');if(m&&Array.isArray(m.items)&&Array.isArray(m.contacts))return m}catch(e){}return {items:[],contacts:[]}}
function meSave(m){try{localStorage.setItem(MEKEY,JSON.stringify(m))}catch(e){}}
let SOSED=false,SOSERR='',SOSBUSY='';
const telClean=t=>String(t||'').replace(/[^\d+]/g,'').slice(0,20);
function sosCard(ja,en,extra){
 const i=SAY.push(DOM?ja:(en||ja))-1;
 return `<div class="card phrase">${DOM?`<p class="say" style="font-family:var(--ja);font-size:24px">${esc(ja)}</p>`:`<p class="ja">${esc(ja)}</p>${en?`<p class="say">${esc(en)}</p>`:`<p class="note">英語の訳がまだありません。</p>`}`}
 <button class="btn" data-act="show:${i}" data-ja="${DOM?'':esc(ja)}" type="button">大きく表示して見せる</button>${extra||''}</div>`}
function vSos(){
 const me=meLoad();
 if(SOSED)return vSosEdit(me);
 const nums=DOM?`<p class="eyebrow">救急車・消防</p><p class="tel">119</p><p class="eyebrow" style="margin-top:10px">警察</p><p class="tel">110</p><p class="note">この画面から電話はかかりません。電話のアプリからかけてください。</p>`
  :`<p class="eyebrow">アメリカの緊急電話（警察・救急・消防）</p><p class="tel">911</p><p class="note">この画面から電話はかかりません。国によって番号が違います。</p>`;
 let h=`<div class="card alert">${nums}</div><h2>自分のカード</h2>`;
 if(me.items.length)h+=me.items.map(x=>sosCard(x.ja,x.en,(!DOM&&!x.en)?`<button class="btn soft" data-act="sostr:${esc(x.id)}" type="button" ${SOSBUSY===x.id?'disabled':''}>${SOSBUSY===x.id?'訳しています…':'AIで英語にする'}</button><p class="note">押すと、この文がAI（Google）に送られて訳されます。</p>`:'')).join('');
 else h+=`<div class="card"><p class="how" style="margin:0">まだ登録がありません</p><p class="step-sub">アレルギー、持病、飲んでいる薬などを登録しておくと、いざという時に、画面を見せて伝えられます。</p></div>`;
 if(SOSERR)h+=`<p class="toast">${esc(SOSERR)}</p>`;
 h+=`<button class="btn main" data-act="sosedit" type="button">${me.items.length||me.contacts.length?'自分のカードと連絡先を直す':'自分のカードを作る'}</button>`;
 h+=`<h2>緊急の連絡先</h2>`;
 h+=me.contacts.length?me.contacts.map(c=>`<div class="card"><p class="eyebrow">${esc(c.name)}</p><p class="tel" style="font-size:32px">${esc(c.tel)}</p><a class="btn soft" href="tel:${esc(telClean(c.tel))}" style="margin-top:8px">電話をかける</a></div>`).join('')
  :`<p class="note">家族など、緊急の時に連絡する相手を登録できます。</p>`;
 h+=`<h2>だれでも使えるカード</h2>${SOSGEN.map(s=>sosCard(s[0],s[1])).join('')}`;
 if(S.stops[0])h+=`<div class="card"><p class="eyebrow">${DOM?'出発点（宿など）':'ホテルの住所'}</p><p class="addr"${DOM?' style="font-family:var(--ja)"':''}>${esc(DOM?S.stops[0].ja:S.stops[0].en)}<br>${esc(S.stops[0].addr||'')}</p></div>`;
 return h+`<p class="note">登録した内容は、この端末の中だけに保存されます。${DOM?'':'英文は下書きです。専門家の確認が済むまでは、参考としてお使いください。'}</p>`}
function vSosEdit(me){
 const has=id=>me.items.some(x=>x.id===id);
 let h=`<p class="note">当てはまるものを押すと、自分のカードに入ります。もう一度押すと外れます。</p>`;
 Object.keys(SOSP).forEach(k=>{h+=`<h2>${SOSP[k].t}</h2><div class="chips">${SOSP[k].p.map(p=>`<button class="chip ${has(p[0])?'on':''}" data-act="sosp:${p[0]}" type="button" aria-pressed="${has(p[0])}">${p[1]}</button>`).join('')}</div>`});
 const own=me.items.filter(x=>x.own);
 h+=`<h2>自分の言葉で足す</h2><div class="card"><label class="eyebrow" for="sostext">伝えたいことを、短い文で入れてください</label><textarea id="sostext" rows="2" placeholder="例：${DOM?'かかりつけは〇〇病院です':'薬は手さげの中にあります'}"></textarea>
 <button class="btn soft" data-act="sosadd" type="button">カードに足す</button></div>`;
 if(own.length)h+=own.map(x=>`<div class="card"><p class="step-sub" style="margin:0">${esc(x.ja)}</p><button class="btn" data-act="sosdel:${esc(x.id)}" type="button" style="margin-top:8px">このカードを外す</button></div>`).join('');
 h+=`<h2>緊急の連絡先</h2><div class="card"><label class="eyebrow" for="cname">名前や続柄</label><input id="cname" type="text" autocomplete="off" placeholder="例：長男">
 <label class="eyebrow" for="ctel" style="display:block;margin-top:8px">電話番号</label><input id="ctel" type="text" inputmode="tel" autocomplete="off" placeholder="例：090-1234-5678">
 <button class="btn soft" data-act="cadd" type="button" style="margin-top:8px">連絡先を足す</button></div>`;
 if(me.contacts.length)h+=me.contacts.map(c=>`<div class="card"><p class="step-sub" style="margin:0">${esc(c.name)}　${esc(c.tel)}</p><button class="btn" data-act="cdel:${esc(c.id)}" type="button" style="margin-top:8px">この連絡先を外す</button></div>`).join('');
 if(SOSERR)h+=`<p class="toast">${esc(SOSERR)}</p>`;
 return h+`<button class="btn main" data-act="sosdone" type="button">これで決める</button>
 <p class="note">登録した内容は、この端末の中だけに保存されます。アプリの作り手にも、ほかの人にも送られません。</p>`}
/* 緊急カードの操作。処理したら true を返す */
function sosAct(a,v){
 const me=meLoad();
 if(a==='sosedit'){SOSED=true;SOSERR='';render(true);return true}
 if(a==='sosdone'){SOSED=false;SOSERR='';render(true);return true}
 if(a==='sosp'){const i=me.items.findIndex(x=>x.id===v);if(i>=0)me.items.splice(i,1);else{const p=SOSALL.find(x=>x[0]===v);if(p){const at=me.items.findIndex(x=>x.own);me.items.splice(at<0?me.items.length:at,0,{id:p[0],ja:p[1],en:p[2]})}}meSave(me);render(false);return true}
 if(a==='sosadd'){const t=($('sostext').value||'').trim().slice(0,80);if(!t)SOSERR='文を入れてから、押してください。';else if(me.items.length>=20)SOSERR='カードは20枚までです。';else{SOSERR='';me.items.push({id:'own'+Date.now(),ja:t,en:'',own:true});meSave(me)}render(false);return true}
 if(a==='sosdel'){me.items=me.items.filter(x=>x.id!==v);meSave(me);render(false);return true}
 if(a==='cadd'){const n=($('cname').value||'').trim().slice(0,20),t=($('ctel').value||'').trim().slice(0,24);
  if(!n||telClean(t).length<3)SOSERR='名前と電話番号を入れてから、押してください。';else if(me.contacts.length>=5)SOSERR='連絡先は5件までです。';else{SOSERR='';me.contacts.push({id:'c'+Date.now(),name:n,tel:t});meSave(me)}render(false);return true}
 if(a==='cdel'){me.contacts=me.contacts.filter(x=>x.id!==v);meSave(me);render(false);return true}
 if(a==='sostr'){const it=me.items.find(x=>x.id===v);if(!it)return true;SOSBUSY=v;SOSERR='';render(false);
  aiCall([{text:'Translate this Japanese sentence, which a traveler will show to medical or restaurant staff abroad, into short, plain, accurate English. Do not add or remove information. Japanese: '+JSON.stringify(it.ja)+'\nAnswer with ONE JSON object only: {"out": the English sentence}'}])
   .then(r=>{const m=meLoad(),x=m.items.find(y=>y.id===v);if(x&&r.out){x.en=String(r.out).slice(0,200);meSave(m)}SOSBUSY='';render(false)})
   .catch(e=>{SOSBUSY='';SOSERR=(e&&e.message)||'訳せませんでした。もう一度試してください。';render(false)});return true}
 return false}

function vHome(){
 if(!S.stops.length)return `<div class="card"><p class="how" style="margin:0">出発点がまだ決まっていません</p><p class="step-sub">「旅」で、出発点にするホテルや駅を決めてください。</p></div><button class="btn" data-act="closehome" type="button">元の画面に戻る</button>`;
 const h=S.stops[0],i=SAY.push(DOM?'ここまでお願いします':'Please take me to this hotel.')-1,mv={b:0,m:0};
 const gps=nearTo(h),from=(()=>{const N=S.stops.length;let f=S.stops[Math.min(S.idx,N)-1];if(f.q===h.q)f=S.stops[Math.min(S.idx,N-1)];return f})();
 return `<div class="card"><p class="eyebrow">${DOM?'出発点（宿など）へ帰る':'ホテルへ帰る'}</p><p class="addr"${DOM?' style="font-family:var(--ja)"':''}>${esc(DOM?h.ja:h.en)}<br>${esc(h.addr||'')}</p>${mapBox([P(h,true)],null)}</div>
 ${gps?arrow(mv,h):''}
 ${online()?`<a class="btn main" href="${gNav(h,from)}" target="_blank" rel="noopener">Googleマップで帰り道を開く<small>${navNote(h,from)}</small></a>`:`<p class="note">通信がないので、Googleマップの案内は開けません。下のカードを人に見せてください。</p>`}
 ${gps?'':geoBar()}
 ${DOM?`<div class="card"><p class="eyebrow">タクシーで見せる</p><button class="btn soft" data-act="showhotel:${i}" type="button">名前と住所を大きく見せる</button></div>`:`<div class="card phrase"><p class="ja">このホテルまでお願いします（タクシーで見せる）</p><p class="say">Please take me to this hotel.</p>
 <button class="btn soft" data-act="showhotel:${i}" type="button">住所と一緒に大きく見せる</button></div>`}
 <button class="btn" data-act="talk:ask" type="button">道をたずねるひとこと</button>
 <button class="btn" data-act="closehome" type="button">元の画面に戻る</button>`}

function render(top){
 SAY=[];MAPCFG=null;CUR=null;SVSTOP=null;if(PV.el&&PV.el.parentNode)PV.el.parentNode.removeChild(PV.el);if(GM.el&&GM.el.parentNode)GM.el.parentNode.removeChild(GM.el);
 const on=online();
 const titles={today:'今日',trip:{list:'旅程',add:'場所を足す',edit:'順番を直す',pv:'下見の旅',key:'Googleの設定',pick:'地図で場所を決める',plans:'日程の一覧',meta:'日程の名前と時刻',check:'AIの助言'}[S.view]||'旅程',talk:{home:'話す',practice:'英会話の練習',chat:'英会話の練習',trans:'翻訳',aikey:'AIの設定'}[T.view]||'話す',sos:SOSED?'自分のカードを直す':'緊急カード',album:'思い出アルバム'};
 $('title').textContent=S.home?(DOM?'出発点へ帰る':'ホテルへ帰る'):titles[S.tab];
 $('net').className='net'+(on?'':' off');
 $('net').innerHTML=`<i></i>${on?'通信あり':'通信なし'}`;
 $('net').setAttribute('aria-label',(on?'通信あり':'通信なし')+'。押すと、通信なしの時の動きを試せます');
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',!S.home&&(t.dataset.act==='tab:'+S.tab||(!DOM&&S.tab==='album'&&t.dataset.act==='tab:trip'))));
 $('main').innerHTML=(S.msg?`<p class="toast" role="status">${esc(S.msg)}</p>`:'')+(S.home?vHome():({today:vToday,trip:vTrip,talk:vTalk,sos:vSos,album:vAlbum})[S.tab]());
 const b=$('big');
 if(ALB.view&&S.tab==='album'&&!S.home){b.className='show alb';b.innerHTML=albBig()}
 else if(S.big&&S.big.yn){b.className='show';b.innerHTML=`<p class="b-ja">この画面を、相手に見せてください</p><p class="b-en" style="font-size:34px">Please tap your answer.</p><button class="btn main" data-act="ynans:はい" type="button">Yes</button><button class="btn main" data-act="ynans:いいえ" type="button">No</button><button class="btn" data-act="ynans:分かりません" type="button">I don't know</button><button class="btn" data-act="closebig" type="button">閉じる</button>`}
 else if(S.big){b.className='show';b.innerHTML=`<p class="b-ja">${esc(S.big.ja)}</p><p class="b-en">${esc(S.big.en)}</p>${S.big.addr?`<p class="b-en" style="font-size:30px">${esc(S.big.addr)}</p>`:''}<button class="btn" data-act="closebig" type="button">閉じる</button>`}
 else{b.className='';b.innerHTML=''}
 if(top)$('main').scrollTop=0;
 if(DOM)$('main').querySelectorAll('[data-act^="talk:"]').forEach(e=>e.remove());
 drawMap();if(SVSTOP)mountPano(SVSTOP);save();
}

/* ===== 端末機能：音声、場所探し ===== */
/* 読み上げ。iPhoneでは、止める命令の直後に話させると無音になることがあるので、話している時だけ止める */
let UTT=null,SPT=null;
function speak(t){
 const ss=window.speechSynthesis;
 if(!ss||!window.SpeechSynthesisUtterance){S.msg='この端末では音が出ません。';return}
 try{
  if(ss.speaking||ss.pending)ss.cancel();
  if(ss.paused)ss.resume();
  const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;u.volume=1;
  const vs=ss.getVoices()||[],v=vs.find(x=>x.lang==='en-US'&&x.localService)||vs.find(x=>/^en[-_]US/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));
  if(v)u.voice=v;
  let started=false;clearTimeout(SPT);
  u.onstart=()=>{started=true};
  u.onerror=()=>{started=true;speakNote('音を出せませんでした。もう一度押してください。')};
  UTT=u;ss.speak(u);
  SPT=setTimeout(()=>{if(!started)speakNote('音が出ない時は、iPhoneの横の消音スイッチと、音量を確かめてください。')},2500);
 }catch(e){S.msg='この端末では音が出ません。'}}
function speakNote(t){const m=$('main');if(!m)return;let p=$('spNote');if(!p){p=document.createElement('p');p.id='spNote';p.className='toast';p.setAttribute('role','status');m.insertBefore(p,m.firstChild)}p.textContent=t;m.scrollTop=0}
try{if(window.speechSynthesis)speechSynthesis.getVoices()}catch(e){}
const box=()=>{const c=S.stops[0],w=.35,h=.3;if(!c)return '';return [c.lng-w,c.lat+h,c.lng+w,c.lat-h].map(x=>x.toFixed(4)).join(',')}; /* 出発点のまわりを優先 */
function kindOf(c,t){
 if(t==='cafe')return 'cafe';if(['restaurant','fast_food','food_court','bar','pub'].includes(t))return 'meal';
 if(['museum','gallery'].includes(t))return 'museum';if(c==='shop'||t==='marketplace'||t==='mall')return 'shop';return 'sight'}
/* 2つの検索（Nominatim と Photon）を同時に使い、近い順にまとめる。どちらも OpenStreetMap のデータ */
async function searchNominatim(text){
 const url='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&namedetails=1&addressdetails=1&accept-language=ja'+(box()?'&viewbox='+box():'')+'&q='+enc(text);
 const res=await fetch(url,{headers:{Accept:'application/json'}});if(!res.ok)throw new Error('http');
 const arr=await res.json();
 return (Array.isArray(arr)?arr:[]).map(r=>{const nd=r.namedetails||{},ad=r.address||{};
  const en=nd['name:en']||nd.name||r.name||String(r.display_name||'').split(',')[0];
  return {ja:nd['name:ja']||r.name||en,en,k:kindOf(r.category||r.class,r.type),lat:+r.lat,lng:+r.lon,desc:[ad.road,ad.neighbourhood||ad.suburb||ad.city].filter(Boolean).join('、')}})}
async function searchPhoton(text){
 const c=S.stops[0];
 const res=await fetch('https://photon.komoot.io/api/?limit=6'+(c?'&lat='+c.lat.toFixed(4)+'&lon='+c.lng.toFixed(4):'')+'&q='+enc(text),{headers:{Accept:'application/json'}});
 if(!res.ok)throw new Error('http');
 const j=await res.json();
 return ((j&&j.features)||[]).map(f=>{const p=f.properties||{},g=(f.geometry&&f.geometry.coordinates)||[];
  return {ja:p.name||'',en:p.name||'',k:kindOf(p.osm_key,p.osm_value),lat:+g[1],lng:+g[0],desc:[p.street,p.district||p.city].filter(Boolean).join('、')}})}
/* Google の場所検索（Places API (New) のテキスト検索）。鍵がある時に使う */
const GTYPE={cafe:'cafe',coffee_shop:'cafe',bakery:'cafe',museum:'museum',art_gallery:'museum',shopping_mall:'shop',store:'shop',department_store:'shop',supermarket:'shop',market:'shop'};
async function searchGoogle(text){
 await ensureMaps(getKey());
 const c0=S.stops[0];
 const {places}=await google.maps.places.Place.searchByText({textQuery:text,fields:['displayName','location','formattedAddress','primaryType'],language:'ja',maxResultCount:5,...(c0?{locationBias:{lat:c0.lat,lng:c0.lng}}:{})});
 return (places||[]).filter(p=>p&&p.location).map(p=>{const lat=p.location.lat(),lng=p.location.lng(),nm=String(p.displayName||'').slice(0,40),ad=String(p.formattedAddress||'').replace(/^日本、\s*/,'').replace(/^〒\d{3}-\d{4}\s*/,'');
  const t=String(p.primaryType||'');
  return {ja:nm,en:nm,k:GTYPE[t]||(/restaurant|food|bar|meal/.test(t)?'meal':'sight'),lat,lng,d:c0?dist(c0,{lat,lng}):0,desc:ad.slice(0,60),q:(nm+' '+ad).slice(0,120),pid:p.id||'',src:'g'}}).filter(c=>c.ja)}
async function findPlaces(text){
 if(getKey()){try{const r=await searchGoogle(text);FINDNOTE='';return r}
  catch(e){FINDNOTE='Googleの場所検索が使えなかったので、別の地図データで探しました。Google Cloudで「Places API (New)」が有効かを確かめてください。'}}
 else FINDNOTE='';
 return findOsm(text)}
let FINDNOTE='';
async function findOsm(text){
 const rs=await Promise.allSettled([searchNominatim(text),searchPhoton(text)]);
 if(rs.every(r=>r.status==='rejected'))throw new Error('search');
 const c0=S.stops[0],out=[];
 rs.forEach(r=>{if(r.status==='fulfilled')r.value.forEach(c=>{
  if(!c||!c.en||!Number.isFinite(c.lat)||!Number.isFinite(c.lng))return;
  c.d=c0?dist(c0,c):0;if(c.d>80000)return;
  if(out.some(o=>dist(o,c)<60))return; /* 同じ場所は1つにまとめる */
  out.push({ja:String(c.ja||c.en).slice(0,40),en:String(c.en).slice(0,60),k:c.k,lat:c.lat,lng:c.lng,d:c.d,desc:String(c.desc||'').slice(0,60)})})});
 return out.sort((x,y)=>x.d-y.d).slice(0,5)}
function addStop(c){
 const q0=c.q||(c.lat.toFixed(6)+','+c.lng.toFixed(6));
 if(S.stops.length<2){const base={k:'hotel',en:c.en,q:q0,pid:c.pid||'',src:c.src||'',addr:c.desc||'',lat:c.lat,lng:c.lng};
  S.stops=[Object.assign({id:'s0',ja:c.ja,look:'この日程の出発点です。'},base),Object.assign({id:'s9',ja:'出発点へ戻る',look:'出発点に戻ります。'},base)];
  S.local=true;remark();S.idx=1;S.phase='next';S.step=0;return null}
 clearTimes();
 const N=S.stops.length;let best=0,bd=Infinity;
 for(let i=0;i<N-1;i++){const d=dist(S.stops[i],c);if(d<bd){bd=d;best=i}}
 S.stops.splice(best+1,0,{id:'u'+Date.now(),k:c.k,ja:c.ja,en:c.en,q:c.q||(c.lat.toFixed(6)+','+c.lng.toFixed(6)),pid:c.pid||'',src:c.src||'',lat:c.lat,lng:c.lng,desc:c.desc});
 remark();S.idx=1;S.phase='next';S.step=0;
 return S.stops[best].ja}

document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;save()}});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 const [a,v]=el.dataset.act.split(':');let top=true;
 if(a==='update'){el.textContent='更新しています…';(async()=>{try{if('serviceWorker' in navigator){const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(err){}location.reload()})();return}
 if(a==='sv'){svAct(v);return}
 if(a==='keysave'){const k=($('gkey').value||'').trim();if(!k){S.msg='鍵を入れてください。';render(false);return}try{localStorage.setItem(GKEY,k)}catch(err){}S.view='list';S.msg='';save();location.reload();return}
 if(a==='keydel'){try{localStorage.removeItem(GKEY)}catch(err){}save();location.reload();return}
 if(a==='pickadd'){const pm=$('pickMsg');if(!PICK){if(pm)pm.textContent='先に、地図で場所を1回押してください。';$('map').scrollIntoView({block:'center'});return}
  const nm=($('pname').value||'').trim()||'地図で選んだ場所';const after=addStop({k:'sight',ja:nm,en:nm,lat:PICK.lat,lng:PICK.lng,desc:'地図で選んだ場所'});PICK=null;S.view='list';S.msg=`「${nm}」を「${after}」の次に足しました。`;render(true);return}
 if(a==='mapmove'){setMapMove(!MAPMOVE);return}
 if(a==='refit'){if(FIT)try{FIT()}catch(err){}return}
 S.msg='';
 if(aiAct(a,v,el))return;
 if(planAct(a,v))return;
 if(sosAct(a,v))return;
 if(albAct(a,v))return;
 if(a==='goaikey'){S.tab='talk';T.view='aikey';S.home=false;render(true);return}
 if(a==='goadd'){S.tab='trip';S.view='add';S.home=false;S.q='';S.cands=null;render(true);return}
 const resetWalk=()=>{S.idx=1;S.phase='next';S.step=0};
 if(a==='gokey'){S.tab='trip';S.view='key';S.home=false}
 else if(a==='tab'){if(v==='sos'&&S.tab==='sos'){SOSED=false;SOSERR=''}if(v==='talk'&&(S.tab==='talk'||T.view!=='chat'||T.done)){T.view='home';T.err='';T.rec=false;T.busy=false;recStop()}S.tab=v;S.home=false;if(v==='trip'&&S.view!=='pv')S.view='list'}
 else if(a==='net'){if(navigator.onLine===false){S.msg='今は実際に通信がありません。'}else S.sim=!S.sim;top=false}
 else if(a==='geo'){geoStart();top=false}
 else if(a==='start'){S.phase='nav';S.step=0}
 else if(a==='back'){S.phase='next'}
 else if(a==='step'){S.step++}
 else if(a==='unstep'){S.step--}
 else if(a==='arrive'){S.phase='arrived'}
 else if(a==='next'){S.idx++;S.phase='next';S.step=0}
 else if(a==='restart'){resetWalk()}
 else if(a==='goto'){S.idx=+v;S.phase='next';S.step=0;S.tab='today'}
 else if(a==='view'){S.view=v;if(v==='add')S.cands=null}
 else if(a==='pvstart'){S.view='pv';S.pv=0}
 else if(a==='pv'){S.pv=Math.min(S.stops.length-1,Math.max(0,S.pv+ +v))}
 else if(a==='up'||a==='down'){const i=+v,j=a==='up'?i-1:i+1;[S.stops[i],S.stops[j]]=[S.stops[j],S.stops[i]];remark();resetWalk();if(clearTimes())S.msg=TIMENOTE.trim();top=false}
 else if(a==='del'){S.stops.splice(+v,1);remark();resetWalk();if(clearTimes())S.msg=TIMENOTE.trim();top=false}
 else if(a==='reset'){S.stops=clone(DEFAULT);S.local=false;resetWalk();S.pv=0;S.view='list';S.msg='見本の旅程に戻しました。'}
 else if(a==='local'){WANT_MINE=v==='mine';if(GEO.pos)makeLocal(WANT_MINE);else{WANT_LOCAL=true;if(!GEO.on)geoStart();S.msg=GEO.err||'現在地を調べています。位置情報の許可を求められたら「許可」を選んでください。';top=true}}
 else if(a==='find'){doFind();top=false}
 else if(a==='add'){const c=S.cands[+v],had=S.stops.some(x=>x.t);const after=addStop(c);S.cands.splice(+v,1);
  if(after===null){S.q='';S.cands=null;S.msg=`「${c.ja}」を出発点にしました。続けて、行きたい場所の名前を入れてください。`}else{S.msg=`「${c.ja}」を「${after}」の次に足しました。`+(had?TIMENOTE:'');if(!S.cands.length)S.cands=null}}
 else if(a==='drop'){S.cands.splice(+v,1);top=false}
 else if(a==='cat'){S.cat=v;top=false}
 else if(a==='talk'){S.cat=v;S.tab='talk';S.home=false;T.view='home'}
 else if(a==='home'){S.home=true}
 else if(a==='closehome'){S.home=false}
 else if(a==='say'){speak(SAY[+v]);if(!S.msg)return;top=false}
 else if(a==='show'){S.big={ja:el.dataset.ja,en:SAY[+v]};top=false}
 else if(a==='showhotel'){S.big=DOM?{ja:'',en:SAY[+v],addr:S.stops[0].ja+'　'+(S.stops[0].addr||'')}:{ja:'このホテルまでお願いします',en:SAY[+v],addr:S.stops[0].en+', '+S.stops[0].addr};top=false}
 else if(a==='closebig'){S.big=null;top=false}
 render(top);
});
window.addEventListener('online',()=>render(false));
window.addEventListener('offline',()=>render(false));
load();
if(DOM){const tb=document.querySelector('.tab[data-act="tab:talk"]');if(tb){tb.textContent='思い出';tb.dataset.act='tab:album'}if(S.tab==='talk')S.tab='today';
 document.querySelector('.homebar .btn').textContent='出発点へ帰る'}
document.title=APPTITLE+'（試作）';
{const mt=document.querySelector('meta[name="apple-mobile-web-app-title"]');if(mt)mt.setAttribute('content',APPTITLE)}
render(true);relayInit();
if('serviceWorker' in navigator)window.addEventListener('load',()=>{navigator.serviceWorker.register(ROOT+'sw.js').catch(()=>{})});
