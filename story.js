/* ================= 📜 故事模式（單人） ================= */
(function(){
if(typeof CHARS==='undefined'||typeof modal!=='function')return;
const ST_KEY='gwStory1';
const ld=()=>{try{return JSON.parse(localStorage.getItem(ST_KEY)||'null')||{cur:null,done:{}};}catch(e){return {cur:null,done:{}};}};
const sv=d=>{try{localStorage.setItem(ST_KEY,JSON.stringify(d));}catch(e){}};
const H=s=>String(s);

/* ---------- 每位角色的劇本 ---------- */
const STORY={
 swallow:{ /* 李白 */
  song:'st_libai',
  intro:[
   {t:'詩仙・李白',x:'我是<b>李白</b>，字<b>太白</b>，號<b>青蓮居士</b>，是唐朝人。我在<b>蜀地</b>（今天的四川）長大，那裡山高水長，是我最早的詩意來源。'},
   {t:'愛讀書，也愛練劍',x:'我從小就喜歡讀各種書，也喜歡練劍。十幾歲就能寫出漂亮的文章，想像力像天馬一樣自由奔放。'},
   {t:'後人叫我「詩仙」',x:'我的詩豪邁又浪漫，後人稱我「<b>詩仙</b>」。你一定讀過我的〈<b>靜夜思</b>〉：「床前明月光，疑是地上霜。舉頭望明月，低頭思故鄉。」'},
   {t:'一起遊歷天下吧！',x:'這一趟，我要從家鄉巴蜀出發，走過揚州、長安、洛陽。每一站都要拿下<b>第一名</b>，才能繼續旅程。準備好了嗎？'}],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['bro'],title:'第一站・巴蜀',pre:[
     {t:'溪邊的老婆婆',x:'相傳小時候的李白讀書讀到一半，就想溜出去玩。有一天，他在溪邊看到一位老婆婆，拿著一根粗粗的<b>鐵棒</b>，在石頭上磨啊磨。'},
     {t:'鐵杵磨成針',x:'李白好奇地問：「婆婆，您在做什麼？」老婆婆說：「我要把它磨成一根<b>繡花針</b>。」李白聽了大吃一驚：「這要磨到什麼時候？」老婆婆笑著說：「只要每天磨，總有一天會磨成的。」'},
     {t:'下定決心',x:'李白深受感動，回家後用功讀書。這就是成語「<b>鐵杵磨成針</b>」，比喻只要有恆心，再難的事也做得到。<br>今天就在家鄉巴蜀，和同樣愛寫詩的<b>王維</b>比一比吧！'}]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['fish','lion'],title:'第二站・揚州',pre:[
     {t:'仗劍去國',x:'二十多歲時，李白帶著寶劍離開家鄉，坐船順著長江出了三峽，開始遊歷天下。他說這是「<b>仗劍去國，辭親遠遊</b>」。'},
     {t:'黃鶴樓送別',x:'旅途中，李白結交了好朋友、詩人<b>孟浩然</b>。孟浩然要坐船到繁華的揚州，李白在<b>黃鶴樓</b>為他送行，寫下：<br>「故人西辭黃鶴樓，煙花三月下揚州。孤帆遠影碧空盡，唯見長江天際流。」'},
     {t:'煙花三月下揚州',x:'李白望著遠去的帆影，心想：「揚州一定很熱鬧，我也要去看看！」<br>這一站在揚州，對手是<b>白居易</b>和<b>王羲之</b>。'}]},
   {map:'taipei',diff:'mid',rounds:10,opp:['bro','fish','lion'],title:'第三站・長安',pre:[
     {t:'來到京城長安',x:'李白來到唐朝的首都<b>長安</b>。城裡有寬闊的大街、熱鬧的市集，還有來自世界各地的商人。'},
     {t:'謫仙人',x:'老詩人<b>賀知章</b>讀了李白的〈<b>蜀道難</b>〉：「噫吁嚱，危乎高哉！蜀道之難，難於上青天！」驚訝地說：「你簡直是從天上被貶到人間的神仙——<b>謫仙人</b>啊！」'},
     {t:'名滿京城',x:'從此李白的名聲傳遍長安，連皇帝<b>唐玄宗</b>都請他到宮中寫詩。<br>這一站高手雲集：<b>王維</b>、<b>白居易</b>、<b>王羲之</b>都來了！'}]},
   {map:'taichung',diff:'hard',rounds:10,opp:['dad','kid'],title:'最終站・洛陽',pre:[
     {t:'洛陽的相遇',x:'後來李白來到<b>洛陽</b>，遇見了比他小十一歲的詩人<b>杜甫</b>。兩人一見如故，一起旅行、一起寫詩，成為一輩子的好朋友。'},
     {t:'白也詩無敵',x:'杜甫非常佩服李白，在詩裡稱讚他：「<b>白也詩無敵，飄然思不群</b>。」意思是：李白的詩天下無敵，想法超凡脫俗。'},
     {t:'最後的挑戰',x:'最後一站，好朋友<b>杜甫</b>和才子<b>蘇軾</b>都是最強的對手！拿下第一，完成這趟旅程吧！'}]}],
  ending:[
   {t:'旅程完成！',x:'李白從巴蜀出發，走過揚州、長安、洛陽，一路以詩會友，「詩仙」的名號傳遍天下。'},
   {t:'李杜',x:'他和好朋友杜甫，被後人合稱「<b>李杜</b>」，是唐詩裡最耀眼的兩顆星星。'}],
  late:{t:'李白的晚年',x:[
   '晚年的李白仍然熱愛山水，帶著詩和酒四處遊歷，寫下許多好作品。',
   '有一次他坐船順著長江而下，心情非常輕快，寫下〈<b>早發白帝城</b>〉：「朝辭白帝彩雲間，千里江陵一日還。兩岸猿聲啼不住，輕舟已過萬重山。」',
   '李白留下了近千首詩，一千多年來一直被傳誦。唐代文學家韓愈稱讚：「<b>李杜文章在，光焰萬丈長</b>。」他的詩到今天仍然照亮著每一位讀者。']}
 }
};

/* 李白主題曲：五聲音階、悠遠的古風 */
try{if(typeof SONGS==='object'&&!SONGS.st_libai)SONGS.st_libai={bpm:92,lead:['triangle','sine'],pad:'hold',dv:.4,bv:.6,ch:'Am Am F G Am Em F E',dr:'k...h.h.',
  mel:'E5 . A5 . C6 - B5 A5 | G5 . E5 . D5 - - . | E5 G5 A5 . C6 . D6 C6 | A5 - - - . . E5 . | D5 . E5 . G5 - E5 D5 | C5 . D5 . E5 - - . | A4 C5 D5 E5 G5 . A5 . | E5 - - - . . . .'};}catch(e){}

/* ---------- 場景背景（自己畫的 SVG，雲會飄、星星會閃） ---------- */
const cloud=(x,y,s,dur,op=.9)=>`<g opacity="${op}"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="11" fill="#fff"/><ellipse cx="16" cy="-6" rx="16" ry="11" fill="#fff"/><ellipse cx="-14" cy="-3" rx="13" ry="9" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" from="-460 0" to="460 0" dur="${dur}s" begin="-${(dur*((x+60)/520)).toFixed(1)}s" repeatCount="indefinite"/></g>`;
const stars=n=>{let o='';for(let i=0;i<n;i++){const x=100+(i*73+17)%200,y=(i*41+9)%150,r=(i%3)*.5+.8;o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="${2+(i%4)}s" begin="${(i%5)*.4}s" repeatCount="indefinite"/></circle>`;}return o;};
const house=(x,y,s,c='#8b5a3c',roof='#4a3226',lit=false)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-16" width="28" height="16" fill="${c}"/><path d="M-19 -15 L0 -29 L19 -15Z" fill="${roof}"/><rect x="-4" y="-9" width="8" height="9" fill="#3a2418"/><rect x="-11" y="-12" width="5" height="5" fill="${lit?'#ffd86b':'#e8d2a8'}"/><rect x="6" y="-12" width="5" height="5" fill="${lit?'#ffd86b':'#e8d2a8'}"/></g>`;
const boat=(y,dur)=>`<g><g transform="translate(0 ${y})"><path d="M-18 0 l36 0 l-6 8 l-24 0z" fill="#6b4226"/><path d="M0 0 l0 -24 l14 20z" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 0" dur="${dur}s" repeatCount="indefinite"/></g>`;
const petals=()=>{let o='';for(let i=0;i<10;i++){const x=(i*47)%400;o+=`<circle cx="${x}" cy="-10" r="3" fill="#ff9ec4"><animate attributeName="cy" from="-10" to="310" dur="${6+i%4}s" begin="-${i*.7}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+20};${x}" dur="4s" repeatCount="indefinite"/></circle>`;}return o;};
const SC={
 open:['#101c38','#34507a',()=>stars(40)+`<circle cx="250" cy="62" r="26" fill="#fdf3c4"/><circle cx="260" cy="56" r="24" fill="#1d2c4e" opacity=".25"/>`+cloud(60,90,.9,70,.35)+cloud(260,120,.7,90,.3)+`<path d="M0 225 L70 150 L130 200 L200 120 L280 210 L360 140 L400 180 L400 300 L0 300Z" fill="#26344f"/>`+house(150,262,1.1,'#5a3d2e','#2b1c14',true)+house(186,268,.9,'#5a3d2e','#2b1c14',true)+house(255,265,1,'#5a3d2e','#2b1c14',true)+`<path d="M0 268 Q100 255 200 270 T400 266 L400 300 L0 300Z" fill="#40597a"/>`],
 nantou:['#8fc3ea','#eef6fb',()=>`<circle cx="250" cy="55" r="20" fill="#fff6c8"/>`+cloud(40,60,1,60)+cloud(200,40,.8,80)+cloud(330,95,.6,70,.8)+`<path d="M0 220 L60 110 L110 170 L170 70 L230 180 L290 100 L350 190 L400 130 L400 300 L0 300Z" fill="#6f8f7a"/><path d="M0 250 L80 185 L150 232 L230 172 L320 240 L400 205 L400 300 L0 300Z" fill="#4e6e5a"/>`+house(160,262,1,'#a0724e','#5a3b26')+house(250,258,.8,'#a0724e','#5a3b26')+`<path d="M0 275 Q120 258 220 278 T400 270 L400 300 L0 300Z" fill="#7fb3d5"/>`],
 kaohsiung:['#ffc98f','#fff3e0',()=>`<circle cx="160" cy="85" r="28" fill="#ff9a4a" opacity=".85"/>`+cloud(150,60,.9,70,.8)+cloud(320,40,.7,85,.7)+`<path d="M0 218 L400 218 L400 300 L0 300Z" fill="#8fc1d9"/>`+house(140,218,1,'#b07a52','#5a3b26')+house(175,218,.9,'#b07a52','#5a3b26')+`<path d="M222 218 L234 150 L246 218Z" fill="#a0522d"/><rect x="218" y="140" width="32" height="8" fill="#8b4513"/><path d="M262 118 q-20 60 -6 100 M276 118 q-10 60 4 100 M290 120 q-6 60 8 98" stroke="#6b8e23" stroke-width="3" fill="none"/>`+boat(250,26)+boat(275,34)],
 taipei:['#f8d7a6','#fff4e0',()=>cloud(60,50,1,70)+cloud(250,35,.8,90)+cloud(360,80,.6,60,.8)+`<rect x="60" y="170" width="280" height="70" fill="#b3412e"/><path d="M40 172 L200 118 L360 172Z" fill="#5a3a22"/><rect x="170" y="190" width="60" height="50" fill="#5a3a22"/><path d="M0 240 L400 240 L400 300 L0 300Z" fill="#c9a66b"/>`+[130,165,235,270].map(x=>`<g><line x1="${x}" y1="172" x2="${x}" y2="186" stroke="#5a3a22"/><ellipse cx="${x}" cy="194" rx="8" ry="10" fill="#ff5a36"><animate attributeName="opacity" values="1;.7;1" dur="2s" repeatCount="indefinite"/></ellipse></g>`).join('')],
 taichung:['#f6cfdc','#fff5f8',()=>cloud(80,60,.9,75)+cloud(300,45,.7,95)+`<path d="M0 230 L400 230 L400 300 L0 300Z" fill="#a7c58a"/>`+house(132,230,.9,'#9a6a4a','#4a3226')+house(268,230,.9,'#9a6a4a','#4a3226')+`<rect x="150" y="150" width="100" height="80" fill="#8b5a3c"/><path d="M130 152 L200 112 L270 152Z" fill="#4a3226"/><rect x="185" y="190" width="30" height="40" fill="#3a2418"/><g fill="#e75480"><circle cx="140" cy="262" r="10"/><circle cx="165" cy="272" r="8"/><circle cx="240" cy="262" r="10"/><circle cx="262" cy="274" r="8"/></g>`+petals()],
 end:['#ffbf73','#fff6e5',()=>`<circle cx="200" cy="205" r="72" fill="#ffb347"/>`+cloud(60,70,1,60,.85)+cloud(280,50,.8,80,.8)+[0,1,2].map(i=>`<g><path d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#5a3a22" stroke-width="2" fill="none" transform="translate(0 ${60+i*18})"/><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 -30" dur="${14+i*3}s" begin="-${i*4}s" repeatCount="indefinite"/></g>`).join('')+`<path d="M0 222 L80 172 L150 212 L230 162 L310 217 L400 182 L400 300 L0 300Z" fill="#7a5c3c" opacity=".75"/>`+house(145,262,1,'#8b5a3c','#4a3226')+house(258,265,.9,'#8b5a3c','#4a3226')+`<path d="M0 262 Q100 248 200 265 T400 258 L400 300 L0 300Z" fill="#6b8fbf"/>`]};
const GR={open:'#40597a',nantou:'#7fb3d5',kaohsiung:'#8fc1d9',taipei:'#c9a66b',taichung:'#a7c58a',end:'#6b8fbf'};
const scSVG=k=>{const [a,b,body]=SC[k]||SC.open;return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="stg_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#stg_${k})"/>${body()}</svg>`;};

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.textContent=`
#stOv{position:fixed;inset:0;z-index:99990;display:none;background:#000;font-family:inherit}
#stOv.on{display:block}#stOv .bg{position:absolute;left:0;right:0;top:0;bottom:16vh;overflow:hidden}
#stOv .dlg{position:absolute;left:0;right:0;bottom:3vh;display:flex;flex-direction:column;align-items:center}
#stOv .box{position:relative;width:min(560px,94vw);background:rgba(255,250,238,.95);border:4px solid #c9a66b;border-radius:20px;padding:16px 16px 12px;box-shadow:0 8px 30px rgba(0,0,0,.35);animation:stIn .35s}
#stOv .pt{align-self:center;width:min(560px,94vw);display:flex;align-items:flex-end;gap:8px;margin-bottom:-8px;position:relative;z-index:2}
#stOv .pt .face{width:min(132px,32vw);filter:drop-shadow(0 4px 8px rgba(0,0,0,.35));animation:stBob 2.4s ease-in-out infinite}
#stOv .pt .face svg{width:100%;height:auto;display:block}
#stOv .pt .nm{background:#7a3b12;color:#fff;font-weight:900;border-radius:12px;padding:4px 14px;font-size:17px;margin-bottom:16px;box-shadow:0 2px 6px rgba(0,0,0,.25)}
#stOv .tx{font-size:18px;line-height:1.75;color:#4a2a10;min-height:5.2em}
#stOv .tx b{color:#b3261e}
#stOv .nx{text-align:right;font-size:13px;opacity:.7;margin-top:4px}
#stOv .pg{position:absolute;top:8px;right:14px;font-size:13px;opacity:.6}
#stOv .skip{position:absolute;top:12px;right:12px;z-index:3;background:rgba(255,255,255,.85);border:2px solid #c9a66b;border-radius:12px;padding:4px 12px;font-weight:800;color:#5a3d22}
#stOv .ttl{position:absolute;top:8vh;left:0;right:0;text-align:center;font-size:30px;font-weight:900;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.6);animation:stIn .5s}
@keyframes stIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes stBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
#story .stgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
#story .char{border-width:4px;background:linear-gradient(#fffdf7,#fff4dc);box-shadow:0 4px 0 #e2cfa6}
#story .char.has{border-color:#d9a441;box-shadow:0 4px 0 #c38b2c,0 0 0 3px rgba(255,215,0,.25)}
#story .char.lock{filter:grayscale(.85);opacity:.55;cursor:default}
#story .char .stbadge{display:block;margin-top:4px;font-size:12.5px;font-weight:800;border-radius:10px;padding:2px 6px;background:#fff3dc;color:#7a3b12}
#story .char.has .stbadge{background:#e7f6ea;color:#1d6b3f}
#story .char .trophy{position:absolute;top:6px;left:8px;font-size:22px}
#story .book .char:not(.clr){filter:grayscale(1);opacity:.4}
#story .stinfo{list-style:none;padding:0;margin:0;font-size:18px;line-height:1.6}
#story .stinfo li{display:flex;gap:10px;align-items:center;padding:10px 12px;border-bottom:2px dashed #e2cfa6}
#story .stinfo li b.k{min-width:86px;color:#7a3b12}
#story .stinfo .opp{display:flex;gap:8px;flex-wrap:wrap}#story .stinfo .opp span{display:flex;flex-direction:column;align-items:center;font-size:14px;font-weight:800}
#story .stinfo .opp svg{width:52px;height:52px}
#story .stbanner{position:relative;height:150px;border-radius:18px;overflow:hidden;border:4px solid #c9a66b;margin-bottom:10px}
#story .stbanner .t{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:28px;font-weight:900;color:#fff;text-shadow:0 3px 8px rgba(0,0,0,.6)}
.stmp{display:inline-flex;gap:4px;font-size:22px}
.stbag{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.stbag button{border:3px solid #e2cfa6;border-radius:14px;background:#fffaf0;padding:8px;font:inherit;font-weight:800;color:#5a3d22;cursor:pointer;line-height:1.4}
.stbag button.on{border-color:#2e8b57;background:#e7f6ea}
.stbag button small{display:block;font-weight:600;font-size:12.5px;opacity:.8}
.stlate{background:#fffaf0;border:3px solid #e2c98f;border-radius:16px;padding:12px;line-height:1.8;font-size:16px;color:#4a2a10}
.stlate b{color:#b3261e}`;document.head.appendChild(css);
const ov=document.createElement('div');ov.id='stOv';document.body.appendChild(ov);
/* 故事模式用的整頁畫面 */
const pg=document.createElement('section');pg.id='story';pg.className='screen';(document.querySelector('#title')||document.body).parentNode.appendChild(pg);

/* 播放一段劇情：pages=[{t,x}]，點一下換下一頁 */
function scene(pages,{bg='open',cid=null,title='',song=null}={}){return new Promise(res=>{
  if(song)try{musicPlay(song);}catch(e){}
  let i=0;ov.classList.add('on');ov.style.background=GR[bg]||'#40597a';ov.innerHTML=`<div class="bg">${scSVG(bg)}</div>${title?`<div class="ttl">${title}</div>`:''}<button class="skip">略過 ⏭</button><div class="dlg"></div>`;
  const dlg=ov.querySelector('.dlg');
  const draw=()=>{const p=pages[i];dlg.innerHTML=`<div class="pt">${cid?`<div class="face">${avatar(cid)}</div>`:''}<span class="nm">${p.t}</span></div><div class="box"><span class="pg">${i+1} / ${pages.length}</span><div class="tx">${p.x}</div><div class="nx">${i<pages.length-1?'點一下繼續 ▶':'點一下開始 ▶'}</div></div>`;};
  ov.querySelector('.skip').onclick=e=>{e.stopPropagation();done();};
  const done=()=>{ov.classList.remove('on');ov.onclick=null;document.removeEventListener('keydown',kd,true);res();};
  const nxt=()=>{try{sfx.click&&sfx.click();}catch(e){}if(++i>=pages.length)done();else draw();};
  const kd=e=>{if(['Enter',' ','g','G','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();nxt();}};
  ov.onclick=nxt;document.addEventListener('keydown',kd,true);draw();});}

/* ---------- 加成與錦囊 ---------- */
const RETRY=[null,{m:5000,it:1,sk:0},{m:7000,it:2,sk:0},{m:9000,it:3,sk:1}];
const retryB=n=>RETRY[Math.min(3,n)]||null;
const BAG={money:['💰 盤纏','下一關開場多 3,000 兩'],items:['🎒 行囊','下一關開場多 2 個好道具'],skill:['✨ 才氣','下一關技能次數 +1'],hp:['❤️ 養生','下一關生命值 +5'],luck:['🎲 好運','下一關前 3 回合，每次多走 1 步']};
const goodItems=()=>{const pref=['remote','guwen','milk','shrimp','mushroom'].filter(k=>ITEMS[k]);const rest=Object.keys(ITEMS).filter(k=>!ITEMS[k].target&&!pref.includes(k)&&ITEMS[k].price);return pref.concat(rest).slice(0,10);};
function bonusText(st){const b=retryB(st.retry),a=[];if(b)a.push(`🔁 重來加成：+${b.m.toLocaleString()} 兩、多 ${b.it} 個道具${b.sk?'、技能 +1':''}`);(st.picks||[]).forEach(k=>a.push(BAG[k][0]+'：'+BAG[k][1].replace('下一關','')));return a;}

/* ---------- 開始某一關 ---------- */
function startStage(){const d=ld(),st=d.cur;if(!st)return;const S=STORY[st.cid],g=S.stages[st.stage];
  MODE='mono';QZ=null;try{abortGame&&G&&abortGame();}catch(e){}
  lineup=[{id:st.cid,cpu:false},...g.opp.map(id=>({id,cpu:true}))];
  Object.assign(setup,{map:g.map,size:'s',rounds:g.rounds,diff:g.diff,teams:[0,0,0,0]});
  setup.pq=Object.assign(typeof pqDefault==='function'?pqDefault():{on:1,freq:1,gain:100,lose:0},{on:1});
  startGame();
  const me=G.players.find(p=>!p.cpu);G.story={cid:st.cid,stage:st.stage};
  if(me){const b=retryB(st.retry),gi=goodItems(),give=n=>{for(let k=0;k<n;k++){const it=pick(gi);me.items[it]=Math.min(ITEM_MAX,(me.items[it]||0)+1);}};
    if(b){me.money+=b.m;give(b.it);if(b.sk)me.skill+=1;}
    (st.picks||[]).forEach(k=>{if(k==='money')me.money+=3000;if(k==='items')give(2);if(k==='skill')me.skill+=1;if(k==='hp'){me.hp+=5;me.base.hp+=5;}if(k==='luck')me.luck=3;});
    const bt=bonusText(st);if(bt.length)log('📜 故事加成：'+bt.join('、'));renderAll();}
}
/* 好運：前 3 回合多走 1 步 */
try{const _cs=computeSteps;computeSteps=async function(p){let s=await _cs.apply(this,arguments);if(G&&G.story&&p.luck&&!p.cpu&&G.round<=3&&s>0){s+=1;toast('🎲 好運錦囊：多走 1 步！',1200);}return s;};}catch(e){}

/* ---------- 關卡前：劇情＋整頁關卡資訊 ---------- */
const stName=id=>CHARS.find(c=>c.id===id).name;
function stageIntro(){return new Promise(async res=>{const d=ld(),st=d.cur,S=STORY[st.cid],g=S.stages[st.stage];
  if(!st.seen){await scene(g.pre,{bg:g.map,cid:st.cid,title:g.title,song:S.song});st.seen=1;sv(d);}
  const bt=bonusText(st);
  pg.innerHTML=`<div class="wrap">
   <div class="stbanner">${scSVG(g.map)}<div class="t">📜 ${g.title}</div></div>
   <div style="text-align:center;margin-bottom:6px"><span class="stmp">${[0,1,2,3].map(i=>stampIc(st,i)).join('')}</span></div>
   <div class="sect"><ul class="stinfo">
    <li><b class="k">⭐ 難度</b><span>${DIFFN[g.diff]}</span></li>
    <li><b class="k">⏳ 回合</b><span>${g.rounds} 回合</span></li>
    <li><b class="k">🗺️ 地圖</b><span>${MAPS[g.map].name}</span></li>
    <li><b class="k">👥 對手</b><span class="opp">${g.opp.map(id=>`<span>${avatar(id)}${stName(id)}</span>`).join('')}</span><span style="font-size:14px;opacity:.7">（共 ${g.opp.length+1} 人）</span></li>
    <li><b class="k">🏆 過關</b><span style="color:#b3261e;font-weight:900">總資產第一名</span></li>
    ${bt.length?`<li style="align-items:flex-start"><b class="k">🎒 錦囊</b><span>${bt.join('<br>')}</span></li>`:''}
   </ul></div>
   <div class="bar-btns"><button class="btn big" id="stGo">${st.retry?`🔁 再挑戰（第 ${st.retry+1} 次）`:'▶ 出發！'}</button><button class="btn sec" id="stHome">⏮ 返回標題</button></div></div>`;
  show('story');try{musicPlay(S.song);}catch(e){}
  pg.querySelector('#stGo').onclick=()=>{try{sfx.confirm();}catch(e){}startStage();res();};
  pg.querySelector('#stHome').onclick=()=>{show('title');res();};});}
const stampIc=(st,i)=>{const s=(st.stamps||[])[i];return s==='gold'?'🌟':s==='silver'?'⭐':i===st.stage?'📍':'⚪';};
/* ---------- 一局結束後 ---------- */
async function afterGame(){const d=ld(),st=d.cur;if(!st||!G||!G.story)return;const S=STORY[st.cid];
  const r=G.players.slice().sort((a,b)=>total(b)-total(a)),me=G.players.find(p=>!p.cpu);const win=me&&total(me)>=total(r[0]);
  await new Promise(r=>setTimeout(r,1400));
  if(win){st.stamps=st.stamps||[];st.stamps[st.stage]=st.retry?'silver':'gold';st.retry=0;st.picks=[];st.seen=0;st.stage++;sv(d);
    if(st.stage>=S.stages.length){await finish();return;}
    const n=st.stage===S.stages.length-1?2:1,opts=shuffle(Object.keys(BAG)).slice(0,3);
    const chosen=await pickBag(opts,n,st.stamps[st.stage-1]);st.picks=chosen;sv(d);
    await stageIntro();}
  else{st.retry=(st.retry||0)+1;sv(d);const b=retryB(st.retry);
    const v=await modal({local:true,title:'💪 再接再厲！',html:`<div style="text-align:center;line-height:1.8">這一關要拿<b>第一名</b>才能過關。<br>${me?`你這局是第 ${r.indexOf(me)+1} 名`:''}<div style="background:#fff3dc;border-radius:12px;padding:8px;margin-top:8px">重來加成（第 ${st.retry} 次）：<br><b>+${b.m.toLocaleString()} 兩</b>、多 <b>${b.it}</b> 個道具${b.sk?'、技能 <b>+1</b>':''}${st.retry>=3?'<br><small>（已經是最高加成）</small>':''}</div></div>`,
      buttons:[{t:'🔁 再挑戰',v:'go'},{t:'🏠 先回標題',v:'home',cls:'sec'}]});
    if(v==='go'){closeModal();startStage();}else{closeModal();show('title');}}}
function pickBag(opts,n,stamp){return new Promise(async res=>{const sel=new Set();
  const html=()=>`<div style="text-align:center;margin-bottom:8px">🎉 過關！得到 ${stamp==='gold'?'🌟 金色文星印章（一次就過關）':'⭐ 文星印章'}<br>從錦囊裡選 <b>${n}</b> 個，帶進下一關：</div><div class="stbag">${opts.map(k=>`<button data-b="${k}" class="${sel.has(k)?'on':''}">${BAG[k][0]}<small>${BAG[k][1]}</small></button>`).join('')}</div>`;
  const p=modal({local:true,title:'🎁 選一個錦囊',html:html(),buttons:[{t:'✅ 決定',v:'ok'}]});
  const box=document.querySelector('#mbox');const h=e=>{const b=e.target.closest('[data-b]');if(!b)return;e.stopPropagation();const k=b.dataset.b;if(sel.has(k))sel.delete(k);else{if(sel.size>=n)sel.delete([...sel][0]);sel.add(k);}box.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('on',sel.has(x.dataset.b)));};
  box&&box.addEventListener('click',h,true);
  await p;box&&box.removeEventListener('click',h,true);if(!sel.size)opts.slice(0,n).forEach(k=>sel.add(k));res([...sel]);});}
async function finish(){const d=ld(),st=d.cur,S=STORY[st.cid];closeModal();
  await scene(S.ending,{bg:'end',cid:st.cid,title:'🏆 結局',song:'champ'});
  d.done=d.done||{};d.done[st.cid]={stamps:st.stamps,ts:Date.now()};d.cur=null;sv(d);
  await lateCard(st.cid,st.stamps);book();}
function lateCard(cid,stamps){const S=STORY[cid],c=CHARS.find(x=>x.id===cid);
  return modal({local:true,cls:'wide',title:`🌟 ${S.late.t}`,html:`<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div style="width:84px;flex:none">${avatar(cid)}</div><div><div style="font-size:20px;font-weight:900;color:#7a3b12">${c.name}・${c.ttl}</div><div class="stmp">${(stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')}</div></div></div><div class="stlate">${S.late.x.map(p=>`<p style="margin:4px 0">${p}</p>`).join('')}</div>`,buttons:[{t:'📜 收進人物圖鑑',v:1}]});}

/* ---------- 選角色（整頁）、圖鑑（整頁） ---------- */
const storyChars=()=>CHARS.filter(c=>!c.hidden||(typeof UNLOCK==='object'&&UNLOCK[c.hidden]));
const stCard=(c,extra,cls)=>`<div class="char ${cls}" data-sc="${c.id}">${extra||''}${avatar(c.id)}<div class="cname">${c.name}</div><div class="cttl">${c.ttl||''}</div><div class="cst">🎲1-${c.move}<br>❤️${c.hp} ✨${c.skill}<br>💰${fmt(c.money)}</div><span class="csk">${SKILLS[c.sk].icon} ${SKILLS[c.sk].name}</span>`;
function openStory(){const d=ld();MODE='mono';
  pg.innerHTML=`<div class="wrap"><div class="logo"><h1 style="font-size:36px">📜 單人故事模式</h1><div class="sub">選一位文學家，走完四站旅程（易 2 人 → 普 3 人 → 普 4 人 → 難 3 人），每站都要拿<b>第一名</b>才能前進</div></div>
   <div class="sect"><h2>👤 選擇人物 <small>金框＝有故事可以玩</small></h2><div class="stgrid">${storyChars().map(c=>{const has=!!STORY[c.id],dn=d.done&&d.done[c.id],cur=d.cur&&d.cur.cid===c.id;
     return stCard(c,dn?'<span class="trophy">🏆</span>':'',has?'has':'lock')+`<span class="stbadge">${has?(cur?`📍 進行到第 ${d.cur.stage+1} 站`:dn?'🏆 已全破・可重玩':'▶ 可以開始'):'🔒 故事製作中'}</span></div>`;}).join('')}</div></div>
   <div class="sect"><h2>🔐 暗號</h2><div class="code"><input id="stCode" maxlength="4" inputmode="text" placeholder="____"><button class="btn sec" id="stCodeBtn">輸入</button><span class="hint">輸入 4 位數字暗號，也許會有驚喜…</span></div></div>
   <div class="bar-btns"><button class="btn" id="stBook">📖 人物圖鑑</button><button class="btn sec" id="stBack">⏮ 返回標題</button></div></div>`;
  show('story');
  pg.querySelectorAll('.char.has').forEach(el=>el.onclick=()=>{try{sfx.click();}catch(e){}beginStory(el.dataset.sc);});
  pg.querySelectorAll('.char.lock').forEach(el=>el.onclick=()=>toast('🔒 這位人物的故事還在製作中'));
  const cd=()=>{const v=pg.querySelector('#stCode').value;const ci=document.querySelector('#codeChar');if(!ci)return;ci.value=v;try{codeChar();}catch(e){}openStory();};
  pg.querySelector('#stCodeBtn').onclick=cd;pg.querySelector('#stCode').addEventListener('keydown',e=>{if(e.key==='Enter')cd();});
  pg.querySelector('#stBook').onclick=book;pg.querySelector('#stBack').onclick=()=>show('title');}
function book(){const d=ld();
  pg.innerHTML=`<div class="wrap book"><div class="logo"><h1 style="font-size:36px">📖 人物圖鑑</h1><div class="sub">完成故事模式的人物會亮起來，點一下看他的晚年介紹</div></div>
   <div class="sect"><div class="stgrid">${storyChars().map(c=>{const dn=d.done&&d.done[c.id]&&STORY[c.id];return stCard(c,dn?'<span class="trophy">🏆</span>':'',dn?'clr has':'')+`<span class="stbadge">${dn?(d.done[c.id].stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join(''):'尚未完成'}</span></div>`;}).join('')}</div></div>
   <div class="bar-btns"><button class="btn sec" id="stBack2">⏮ 返回故事模式</button></div></div>`;
  show('story');
  pg.querySelectorAll('.char').forEach(el=>el.onclick=()=>{const k=el.dataset.sc;if(d.done&&d.done[k]&&STORY[k])lateCard(k,d.done[k].stamps);else toast('還沒完成這位人物的故事喔');});
  pg.querySelector('#stBack2').onclick=openStory;}
async function beginStory(cid){const d=ld();
  if(d.cur&&d.cur.cid===cid){const v=await modal({local:true,title:'📜 繼續故事？',html:`<div style="text-align:center">${stName(cid)}的旅程進行到第 ${d.cur.stage+1} 站。</div>`,buttons:[{t:'▶ 繼續',v:'c'},{t:'🔄 從頭開始',v:'n',cls:'sec'}]});
    if(v==='c'){closeModal();return stageIntro();}}
  else if(d.cur){const v=await modal({local:true,title:'📜 換角色？',html:`<div style="text-align:center">目前 ${stName(d.cur.cid)} 的故事還沒走完，換角色會從頭開始新的故事。</div>`,buttons:[{t:'換成新角色',v:'y'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;}
  closeModal();d.cur={cid,stage:0,retry:0,picks:[],stamps:[],seen:0};sv(d);const S=STORY[cid];
  await scene(S.intro,{bg:'open',cid,title:'📜 '+stName(cid),song:S.song});
  await stageIntro();}

/* ---------- 接上遊戲 ---------- */
try{const _sr=showResults;showResults=function(){const r=_sr.apply(this,arguments);if(G&&G.story)setTimeout(afterGame,50);return r;};}catch(e){}
/* 標題畫面：故事模式放第一個；單人模式加註「單人」 */
function addBtn(){const mo=document.querySelector('#title .tt-mode[data-mode="mono"]');if(!mo)return;const P=mo.parentNode;let b=document.querySelector('#ttStory');
  if(!b){b=document.createElement('button');b.className='tt-mode';b.id='ttStory';b.innerHTML='<span class="tt-ic">📜</span> 單人<span class="tt-j">故</span>事模式';
    b.onclick=e=>{e.stopPropagation();try{if(NET&&NET.role){toast('故事模式是單人遊玩，請先離開連線');return;}}catch(_){}try{sfx.confirm();}catch(_){}openStory();};}
  if(P.firstElementChild!==b)P.insertBefore(b,P.firstElementChild);
  P.querySelectorAll('.tt-mode').forEach(x=>{if(x.id!=='ttStory'&&/修/.test(x.textContent)&&!/單人/.test(x.textContent)){const ic=x.querySelector('.tt-ic');if(ic){ic.insertAdjacentText('afterend',' 單人');const n=ic.nextSibling&&ic.nextSibling.nextSibling;if(n&&n.nodeType===3)n.textContent=n.textContent.replace(/^\s+/,'');}else x.textContent=x.textContent.replace('自修','單人自修');}});}
addBtn();[300,800,2000,4000].forEach(t=>setTimeout(addBtn,t));
window.STORYMODE={open:openStory,data:STORY};
})();
