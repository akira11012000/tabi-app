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
const VERSION='試作 0.10';
const KEY='tabi-v2';
const clone=o=>JSON.parse(JSON.stringify(o));
let S={tab:'today',idx:1,phase:'next',step:0,sim:false,cat:'ask',big:null,home:false,msg:'',
       stops:clone(DEFAULT),view:'list',pv:0,q:'',cands:null,busy:false};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(!s)return;
  if(!Array.isArray(s.stops)||s.stops.length<2)delete s.stops;
  Object.assign(S,s,{big:null,msg:'',busy:false});
  if(!(S.idx>=1&&S.idx<=S.stops.length))S.idx=1;if(!(S.pv>=0&&S.pv<S.stops.length))S.pv=0}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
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
 const m=round50(d);
 return d>1600?{mode:'far',m,b}:{mode:'walk',m,min:Math.max(1,Math.ceil(d/60)),b}}
const fmtM=m=>m>=1000?(m/1000).toFixed(1)+'km':m+'m';
function how(mv){return mv.mode==='subway'?`地下鉄で行きます・約${mv.min}分`:mv.mode==='far'?`電車やバスで行きます・約${fmtM(mv.m)}`:`歩いて${mv.min}分・${fmtM(mv.m)}`}
function legShort(mv){return mv.mode==='subway'?`地下鉄 ${mv.aJa} → ${mv.bJa}`:mv.mode==='far'?`電車やバス（約${fmtM(mv.m)}）`:`歩いて${mv.min}分`}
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


/* ===== 試しコース：今いる場所のまわりに、歩いて試す地点を作る ===== */
let WANT_LOCAL=false,WANT_MINE=false;
function makeLocal(mine){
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
let MAPCFG=null,LMAP=null,DOT=null,FIT=null;
function mapBox(pts,line){MAPCFG={pts,line};return `<div class="mapwrap"><div class="lmap" id="map"></div><button class="maplink" data-act="refit" type="button">地図を元の位置に戻す</button>${getKey()?'':`<p class="note">この画面にはGoogleの設定がまだないので、別の地図を表示しています。</p><button class="btn" data-act="gokey" type="button">Googleの設定を開く</button>`}</div>`}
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
  const m=L.map(el,{zoomControl:true,scrollWheelZoom:false});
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
const getKey=()=>{try{return localStorage.getItem(GKEY)||''}catch(e){return ''}};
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
 if(S.idx>=N)return `<div class="card"><p class="eyebrow">今日の予定</p><p class="place">すべて回りました</p><p class="how">おつかれさまでした</p></div>
 <button class="btn main" data-act="restart" type="button">最初からやり直す</button>`;
 const st=S.stops[S.idx],pr=S.stops[S.idx-1],mv=leg(S.idx),on=online();
 if(S.phase==='next')return `${placeCard(`次はここ（${N-1}か所中 ${S.idx}番目）`,st,`<p class="how">${how(mv)}</p>${legMap(pr,st)}`)}
 ${arrow(mv,st)}
 <button class="btn main" data-act="start" type="button">道案内を始める</button>
 ${geoBar()}
 <button class="btn" data-act="arrive" type="button">もう着いています</button>
 <p class="note">${S.local?'試しコースです。地点は地図上の点で、建物や私有地の中になることがあります。入れない場所には入らず、道から近づける所まで歩いてください。':'見本のコースです。時間は目安です。'}地図の点線は、まっすぐ結んだ線です。</p>`;
 if(S.phase==='nav'){
  const head=placeCard('行き先',st,`<p class="how">${how(mv)}</p>`);
  const last=mv.steps&&S.step>=mv.steps.length-1;
  const stepper=()=>{const s=mv.steps[S.step];return `<div class="card"><p class="count">案内 ${S.step+1} / ${mv.steps.length}</p><p class="step-big">${s[0]}</p><p class="step-sub">${s[1]}</p></div>
   ${last?'':`<button class="btn main" data-act="step" type="button">次の案内へ</button>`}
   ${S.step>0?`<button class="btn" data-act="unstep" type="button">前の案内に戻る</button>`:''}`};
  if(mv.mode==='subway')return head+`<div class="card"><p class="eyebrow">乗る駅 → 降りる駅</p><p class="how" style="margin:0">${mv.aJa} → ${mv.bJa}</p><p class="place-en">${mv.a} → ${mv.b}（2駅）</p></div>`+stepper()+
   (on?`<a class="btn soft" href="${gRoute(mv.a+' Station San Francisco',st.q,'transit')}" target="_blank" rel="noopener">Googleマップで乗り換えを見る<small>別の画面で開きます</small></a>`:`<p class="note">通信がないので、保存した案内を表示しています。</p>`)+
   `<button class="btn" data-act="talk:subway" type="button">駅で使うひとこと</button><button class="btn ${last?'main':''}" data-act="arrive" type="button">着きました</button>`;
  if(mv.mode==='far')return head+(on?`<a class="btn main" href="${gRoute(pr.q,st.q,'transit')}" target="_blank" rel="noopener">Googleマップで行き方を開く<small>電車やバスの案内が出ます</small></a>`:
   `<p class="note">通信がないので、電車やバスの案内は出せません。方向と距離だけを表示します。</p>${arrow(mv,st)}`)+
   `<button class="btn soft" data-act="arrive" type="button">着きました</button><button class="btn" data-act="talk:subway" type="button">駅で使うひとこと</button><button class="btn" data-act="back" type="button">やめて戻る</button>`;
  if(on)return head+`<a class="btn main" href="${gNav(st,pr)}" target="_blank" rel="noopener">Googleマップの案内を開く<small>${navNote(st,pr)}</small></a>
   <p class="note">着いたらこの画面に戻り、下の「着きました」を押してください。</p>
   <button class="btn soft" data-act="arrive" type="button">着きました</button><button class="btn" data-act="back" type="button">やめて戻る</button>`;
  return `<p class="note">通信がないので、アプリの案内を表示しています。${mv.steps?'道順は例です。':'曲がり角の案内はありません。'}</p>
   ${mv.steps?stepper():head}${arrow(mv,st)}<div class="card">${legMap(pr,st)}</div>${geoBar()}
   <button class="btn ${!mv.steps||last?'main':'soft'}" data-act="arrive" type="button">着きました</button><button class="btn" data-act="talk:ask" type="button">道をたずねるひとこと</button><button class="btn" data-act="back" type="button">やめて戻る</button>`}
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
   ${mid?`<span class="mini"><button data-act="up:${i}" type="button" ${i<=1?'disabled':''}>上へ</button><button data-act="down:${i}" type="button" ${i>=N-2?'disabled':''}>下へ</button><button class="del" data-act="del:${i}" type="button">外す</button></span>`:`<span class="sub">出発と帰りのホテルは動かせません</span>`}</span></div>`}
  else{const cls=i<S.idx?'done':i===S.idx?'now':'';
   h+=`<button class="row ${cls}" data-act="goto:${i}" type="button" ${i===0?'disabled':''}><span class="mark">${esc(st.mark)}</span><span class="grow"><b>${esc(st.ja)}</b><span class="sub en">${esc(st.en)}</span></span><span class="state">${i<S.idx?'済み':i===S.idx?'次':'これから'}</span></button>`}});
 return h+'</div>'}
function vTrip(){
 if(S.view==='add')return vAdd();
 if(S.view==='pv')return vPreview();
 if(S.view==='key')return vKey();
 if(S.view==='pick')return vPick();
 if(S.view==='edit')return `<p class="note">順番を変えると、歩く時間はアプリが計算し直します。</p>${timeline(true)}
  <button class="btn main" data-act="view:list" type="button">これで決める</button><button class="btn" data-act="reset" type="button">見本の旅程に戻す</button>`;
 const pts=S.stops.slice(0,-1).map((s,i)=>P(s,i===S.idx));
 return `<p class="note">${S.local?'自分のコース（出発点は、作った時にいた場所）':'1日目・サンフランシスコ（見本）'}</p>
 <div class="card">${mapBox(pts,S.stops.map(s=>[s.lat,s.lng]))}</div>
 <button class="btn main" data-act="pvstart" type="button">下見の旅を始める<small>出発前に、場所と道を見ておきます</small></button>
 <p class="note">場所を押すと、そこを「次の場所」にできます。</p>
 ${timeline(false)}
 <button class="btn soft" data-act="view:add" type="button">行きたい場所を足す</button>
 <button class="btn" data-act="view:edit" type="button">順番を直す・場所を外す</button>
 <h2>歩いて試す</h2>
 <button class="btn soft" data-act="local:mine" type="button">自分の行き先でコースを作る<small>今いる場所を出発点にして、行き先を名前で足します</small></button>
 <button class="btn" data-act="local:test" type="button">この近くで試しコースを作る<small>今いる場所のまわりに、歩いて試す地点を2つ置きます</small></button>
 ${S.local?`<button class="btn" data-act="reset" type="button">サンフランシスコの見本に戻す</button>`:''}
 <h2>これから作る機能</h2><div class="soon">旅の準備（保存と点検）<em>段階4</em></div><div class="soon">思い出アルバム<em>段階5</em></div>
 <button class="btn" data-act="view:key" type="button">Googleの設定<small>${getKey()?'設定済み：地図、場所探し、ストリートビューにGoogleを使います':'まだ設定していません'}</small></button>
 <p class="note">今の版：${VERSION}</p><button class="btn" data-act="update" type="button">最新版に更新する</button>`}
function vAdd(){
 let h=`<div class="card"><label class="eyebrow" for="q">行きたい場所の名前を入れてください</label>
 <textarea id="q" rows="2" placeholder="${S.local?'例：東京駅、上野動物園':'例：ピア39、コイトタワー'}">${esc(S.q)}</textarea>
 <p class="note">キーボードのマイクを押すと、声でも入れられます。${getKey()?'Googleマップで探す時と同じ言葉で、1つずつ入れてください。':S.local?'駅や施設の名前を、1つずつ入れてください。':'英語の名前のほうが見つかりやすいです。'}</p></div>
 <button class="btn main" data-act="find" type="button" ${S.busy?'disabled':''}>${S.busy?'探しています…':'場所を探す'}</button>`;
 if(S.cands){h+=S.cands.length?`<h2>ここですか</h2><p class="note">${getKey()&&!FINDNOTE?'Googleマップのデータから探しました。':'地図のデータ（OpenStreetMap）から探しました。'}違う場所なら「いいえ」を押してください。</p>`:`<p class="toast">場所が見つかりませんでした。下の「地図を押して場所を決める」を使うか、名前を変えて入れてください。</p>`;
  S.cands.forEach((c,i)=>{h+=`<div class="card"><p class="place" style="font-size:25px">${esc(c.ja)}</p><p class="place-en">${c.en!==c.ja?esc(c.en):''}</p><p class="step-sub">${esc(c.desc)}</p><p class="note">出発点から約${fmtM(round50(c.d||0))}</p>
  <div class="stack"><a class="btn" href="${gFind(c.q||(c.lat.toFixed(6)+','+c.lng.toFixed(6)))}" target="_blank" rel="noopener">Googleマップで確かめる</a>
  <button class="btn soft" data-act="add:${i}" type="button">はい、旅程に足す</button><button class="btn" data-act="drop:${i}" type="button">いいえ</button></div></div>`})}
 return h+`<button class="btn soft" data-act="view:pick" type="button">地図を押して場所を決める<small>名前で見つからない時に使います</small></button><button class="btn" data-act="view:list" type="button">旅程に戻る</button>`}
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

/* ===== 話す、緊急、帰る ===== */
function vTalk(){
 return `<div class="chips">${Object.keys(PH).map(k=>`<button class="chip ${k===S.cat?'on':''}" data-act="cat:${k}" type="button">${PH[k].t}</button>`).join('')}</div>
 <p class="note">英文は下書きです。確認が済むまで実際には使わないでください。</p>${PH[S.cat].p.map(phrase).join('')}
 <h2>これから作る機能</h2><div class="soon">AIと英会話の練習<em>段階3</em></div><div class="soon">翻訳と、相手が押すボタン<em>段階3</em></div>`}
function vSos(){
 return `<div class="card alert"><p class="eyebrow">アメリカの緊急電話（警察・救急・消防）</p><p class="tel">911</p><p class="note">この試作から電話はかかりません。</p></div>
 <p class="note">内容は見本です。訳文は専門家の確認前です。</p>
 ${SOS.map(s=>{const i=SAY.push(s[1])-1;return `<div class="card phrase"><p class="ja">${s[0]}</p><p class="say">${s[1]}</p><button class="btn" data-act="show:${i}" data-ja="${esc(s[0])}" type="button">大きく表示して見せる</button></div>`}).join('')}
 <div class="card"><p class="eyebrow">ホテルの住所</p><p class="addr">${esc(S.stops[0].en)}<br>${esc(S.stops[0].addr)}</p></div>`}
function vHome(){
 const h=S.stops[0],i=SAY.push('Please take me to this hotel.')-1,mv={b:0,m:0};
 const gps=nearTo(h),from=(()=>{const N=S.stops.length;let f=S.stops[Math.min(S.idx,N)-1];if(f.q===h.q)f=S.stops[Math.min(S.idx,N-1)];return f})();
 return `<div class="card"><p class="eyebrow">ホテルへ帰る</p><p class="addr">${esc(h.en)}<br>${esc(h.addr)}</p>${mapBox([P(h,true)],null)}</div>
 ${gps?arrow(mv,h):''}
 ${online()?`<a class="btn main" href="${gNav(h,from)}" target="_blank" rel="noopener">Googleマップで帰り道を開く<small>${navNote(h,from)}</small></a>`:`<p class="note">通信がないので、Googleマップの案内は開けません。下のカードを人に見せてください。</p>`}
 ${gps?'':geoBar()}
 <div class="card phrase"><p class="ja">このホテルまでお願いします（タクシーで見せる）</p><p class="say">Please take me to this hotel.</p>
 <button class="btn soft" data-act="showhotel:${i}" type="button">住所と一緒に大きく見せる</button></div>
 <button class="btn" data-act="talk:ask" type="button">道をたずねるひとこと</button>
 <button class="btn" data-act="closehome" type="button">元の画面に戻る</button>`}

function render(top){
 SAY=[];MAPCFG=null;CUR=null;SVSTOP=null;if(PV.el&&PV.el.parentNode)PV.el.parentNode.removeChild(PV.el);if(GM.el&&GM.el.parentNode)GM.el.parentNode.removeChild(GM.el);
 const on=online();
 const titles={today:'今日',trip:{list:'旅程',add:'場所を足す',edit:'順番を直す',pv:'下見の旅',key:'Googleの設定',pick:'地図で場所を決める'}[S.view]||'旅程',talk:'話す',sos:'緊急カード'};
 $('title').textContent=S.home?'ホテルへ帰る':titles[S.tab];
 $('net').className='net'+(on?'':' off');
 $('net').innerHTML=`<i></i>${on?'通信あり':'通信なし'}`;
 $('net').setAttribute('aria-label',(on?'通信あり':'通信なし')+'。押すと、通信なしの時の動きを試せます');
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',!S.home&&t.dataset.act==='tab:'+S.tab));
 $('main').innerHTML=(S.msg?`<p class="toast" role="status">${esc(S.msg)}</p>`:'')+(S.home?vHome():({today:vToday,trip:vTrip,talk:vTalk,sos:vSos})[S.tab]());
 const b=$('big');
 if(S.big){b.className='show';b.innerHTML=`<p class="b-ja">${esc(S.big.ja)}</p><p class="b-en">${esc(S.big.en)}</p>${S.big.addr?`<p class="b-en" style="font-size:30px">${esc(S.big.addr)}</p>`:''}<button class="btn" data-act="closebig" type="button">閉じる</button>`}
 else{b.className='';b.innerHTML=''}
 if(top)$('main').scrollTop=0;
 drawMap();if(SVSTOP)mountPano(SVSTOP);save();
}

/* ===== 端末機能：音声、場所探し ===== */
function speak(t){try{if(!('speechSynthesis' in window))throw 0;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch(e){S.msg='この端末では音が出ません。'}}
const box=()=>{const c=S.stops[0],w=.35,h=.3;return [c.lng-w,c.lat+h,c.lng+w,c.lat-h].map(x=>x.toFixed(4)).join(',')}; /* 出発点のまわりを優先 */
function kindOf(c,t){
 if(t==='cafe')return 'cafe';if(['restaurant','fast_food','food_court','bar','pub'].includes(t))return 'meal';
 if(['museum','gallery'].includes(t))return 'museum';if(c==='shop'||t==='marketplace'||t==='mall')return 'shop';return 'sight'}
/* 2つの検索（Nominatim と Photon）を同時に使い、近い順にまとめる。どちらも OpenStreetMap のデータ */
async function searchNominatim(text){
 const url='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&namedetails=1&addressdetails=1&accept-language=ja&viewbox='+box()+'&q='+enc(text);
 const res=await fetch(url,{headers:{Accept:'application/json'}});if(!res.ok)throw new Error('http');
 const arr=await res.json();
 return (Array.isArray(arr)?arr:[]).map(r=>{const nd=r.namedetails||{},ad=r.address||{};
  const en=nd['name:en']||nd.name||r.name||String(r.display_name||'').split(',')[0];
  return {ja:nd['name:ja']||r.name||en,en,k:kindOf(r.category||r.class,r.type),lat:+r.lat,lng:+r.lon,desc:[ad.road,ad.neighbourhood||ad.suburb||ad.city].filter(Boolean).join('、')}})}
async function searchPhoton(text){
 const c=S.stops[0];
 const res=await fetch('https://photon.komoot.io/api/?limit=6&lat='+c.lat.toFixed(4)+'&lon='+c.lng.toFixed(4)+'&q='+enc(text),{headers:{Accept:'application/json'}});
 if(!res.ok)throw new Error('http');
 const j=await res.json();
 return ((j&&j.features)||[]).map(f=>{const p=f.properties||{},g=(f.geometry&&f.geometry.coordinates)||[];
  return {ja:p.name||'',en:p.name||'',k:kindOf(p.osm_key,p.osm_value),lat:+g[1],lng:+g[0],desc:[p.street,p.district||p.city].filter(Boolean).join('、')}})}
/* Google の場所検索（Places API (New) のテキスト検索）。鍵がある時に使う */
const GTYPE={cafe:'cafe',coffee_shop:'cafe',bakery:'cafe',museum:'museum',art_gallery:'museum',shopping_mall:'shop',store:'shop',department_store:'shop',supermarket:'shop',market:'shop'};
async function searchGoogle(text){
 await ensureMaps(getKey());
 const c0=S.stops[0];
 const {places}=await google.maps.places.Place.searchByText({textQuery:text,fields:['displayName','location','formattedAddress','primaryType'],locationBias:{lat:c0.lat,lng:c0.lng},language:'ja',maxResultCount:5});
 return (places||[]).filter(p=>p&&p.location).map(p=>{const lat=p.location.lat(),lng=p.location.lng(),nm=String(p.displayName||'').slice(0,40),ad=String(p.formattedAddress||'').replace(/^日本、\s*/,'').replace(/^〒\d{3}-\d{4}\s*/,'');
  const t=String(p.primaryType||'');
  return {ja:nm,en:nm,k:GTYPE[t]||(/restaurant|food|bar|meal/.test(t)?'meal':'sight'),lat,lng,d:dist(c0,{lat,lng}),desc:ad.slice(0,60),q:(nm+' '+ad).slice(0,120),pid:p.id||'',src:'g'}}).filter(c=>c.ja)}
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
  c.d=dist(c0,c);if(c.d>80000)return;
  if(out.some(o=>dist(o,c)<60))return; /* 同じ場所は1つにまとめる */
  out.push({ja:String(c.ja||c.en).slice(0,40),en:String(c.en).slice(0,60),k:c.k,lat:c.lat,lng:c.lng,d:c.d,desc:String(c.desc||'').slice(0,60)})})});
 return out.sort((x,y)=>x.d-y.d).slice(0,5)}
function addStop(c){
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
 if(a==='refit'){if(FIT)try{FIT()}catch(err){}return}
 S.msg='';
 const resetWalk=()=>{S.idx=1;S.phase='next';S.step=0};
 if(a==='gokey'){S.tab='trip';S.view='key';S.home=false}
 else if(a==='tab'){S.tab=v;S.home=false;if(v==='trip'&&S.view!=='pv')S.view='list'}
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
 else if(a==='up'||a==='down'){const i=+v,j=a==='up'?i-1:i+1;[S.stops[i],S.stops[j]]=[S.stops[j],S.stops[i]];remark();resetWalk();top=false}
 else if(a==='del'){S.stops.splice(+v,1);remark();resetWalk();top=false}
 else if(a==='reset'){S.stops=clone(DEFAULT);S.local=false;resetWalk();S.pv=0;S.view='list';S.msg='見本の旅程に戻しました。'}
 else if(a==='local'){WANT_MINE=v==='mine';if(GEO.pos)makeLocal(WANT_MINE);else{WANT_LOCAL=true;if(!GEO.on)geoStart();S.msg=GEO.err||'現在地を調べています。位置情報の許可を求められたら「許可」を選んでください。';top=true}}
 else if(a==='find'){
  if(!S.q.trim()){S.msg='行きたい場所の名前を入れてください。';top=false}
  else if(!online()){S.msg='通信がないので、場所を探せません。通信がある所でお試しください。';top=false}
  else{S.busy=true;S.cands=null;top=false;
   findPlaces(S.q.trim()).then(r=>{S.cands=r;S.msg=FINDNOTE}).catch(()=>{S.cands=null;S.msg='場所を探せませんでした。少し待ってから、もう一度押してください。'})
   .finally(()=>{S.busy=false;render(false)})}}
 else if(a==='add'){const c=S.cands[+v];const after=addStop(c);S.cands.splice(+v,1);S.msg=`「${c.ja}」を「${after}」の次に足しました。`}
 else if(a==='drop'){S.cands.splice(+v,1);top=false}
 else if(a==='cat'){S.cat=v;top=false}
 else if(a==='talk'){S.cat=v;S.tab='talk';S.home=false}
 else if(a==='home'){S.home=true}
 else if(a==='closehome'){S.home=false}
 else if(a==='say'){speak(SAY[+v]);if(!S.msg)return;top=false}
 else if(a==='show'){S.big={ja:el.dataset.ja,en:SAY[+v]};top=false}
 else if(a==='showhotel'){S.big={ja:'このホテルまでお願いします',en:SAY[+v],addr:S.stops[0].en+', '+S.stops[0].addr};top=false}
 else if(a==='closebig'){S.big=null;top=false}
 render(top);
});
window.addEventListener('online',()=>render(false));
window.addEventListener('offline',()=>render(false));
load();render(true);
if('serviceWorker' in navigator)window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
