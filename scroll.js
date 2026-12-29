/* ================================================================
   國文大富翁・📜 書卷系統（📚 文庫地形、57 張書卷）（兩版共用）
   ================================================================ */
(function(){
if(typeof CT!=='object'||typeof resolveCell!=='function'||typeof MAPS!=='object')return;
const KEY='gwScroll1';
const ld=()=>{try{const d=JSON.parse(localStorage.getItem(KEY)||'null')||{};d.got=d.got||{};d.win=d.win||{};d.draws=d.draws||0;return d;}catch(e){return {got:{},win:{},draws:0};}};
const sv=d=>{try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}};
const dev=()=>{try{return localStorage.getItem('gwDev')==='1';}catch(e){return false;}};
const qn=()=>{try{return (window.CARDS_API.load().st.qn)||0;}catch(e){return 0;}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const isMono=()=>typeof MODE==='undefined'||MODE==='mono';

/* ---------- 書卷資料 ---------- */
const RAR={N:{w:6,c:'#b9b2a4',bg:'#fbf8f1',t:'N'},R:{w:4,c:'#3d8bfd',bg:'#eef5ff',t:'R'},SR:{w:2,c:'#a35bff',bg:'#f5eeff',t:'SR'},SSR:{w:1,c:'#e0a800',bg:'#fff8dc',t:'SSR'}};
const TY={now:{n:'立即',i:'⚡',c:'#e8590c'},hang:{n:'掛著',i:'🪝',c:'#2f9e44'},hold:{n:'留存',i:'🗃️',c:'#5f3dc4'}};
const C=[
 /* 01～15 基礎成語卡 */
 ['01','因禍得福','N','now','🔄',100,'身上每個負面狀態換 1,500 兩，然後全部清除'],
 ['02','雪中送炭','N','now','🔥',0,'資金低於 8,000 兩得 2,000 兩，否則得 800 兩'],
 ['03','錦上添花','N','now','🌺',300,'隨機一塊有房子（還沒蓋滿）的地多蓋 1 棟'],
 ['04','路見不平','N','hang','🦺',0,'下次踩到坑洞不會受傷，還得 2,000 兩'],
 ['05','天降橫財','N','now','💰',0,'擲 1～12，點數 ×300 兩'],
 ['06','亡羊補牢','N','hang','🐑',0,'下次被別人拿走道具或錢時，補回 1 個道具'],
 ['07','一石二鳥','N','now','🐦',0,'+3,000 兩、生命 +1；下次答對再多 200 兩'],
 ['08','坐享其成','N','now','🪑',300,'你的每塊地向每位對手收錢：空地 300、1 棟 400、2 棟 500'],
 ['09','放虎歸山','N','now','🐯',0,'地圖上隨機放出 2 隻野生動物，你領 2,000 兩保育獎金'],
 ['10','畫龍點睛','N','hang','🐉',0,'下次答對，那一題的獎金 ×3'],
 ['11','守株待兔','N','hang','🐇',0,'下次有對手踩到你的地，多付你 2,000 兩'],
 ['12','苦盡甘來','N','hang','🍬',0,'下次碰到野生動物、坑洞或水坑不扣血，反而生命 +3、+3,000 兩'],
 ['13','後來居上','N','hold','🏃',100,'和第一名的總資產每差 10,000 兩，得 1,000 兩（最多 5,000）'],
 ['14','否極泰來','N','hold','🌈',200,'生命低於一半時使用：生命 +5、+3,000 兩'],
 ['15','投桃報李','N','now','🍑',0,'擲 1～6，點數 ×200 由系統送給資金最少的對手；你得到同額 ×1.5、生命 +2'],
 /* 16～36、57 角色代表作 */
 ['16','《登高》','SR','now','🏔️',0,'這局之後每次經過起點，多拿 2,000 兩','杜甫','艱難苦恨','dad'],
 ['17','《如夢令》','R','now','🛶',0,'生命 +3、+800 兩','李清照','爭渡爭渡','mom'],
 ['18','《山居秋暝》','R','now','🍂',0,'接下來 3 回合，每回合生命 +1','王維','隨意春芳歇','bro'],
 ['19','《赤壁賦》','SSR','now','🌊',200,'指定別人的一塊地，2 回合內那塊地收到的過路費分你一半','蘇軾','物與我皆無盡','kid'],
 ['20','《蜀道難》','SSR','now','⛰️',0,'在身旁擺一道禁行令，下一位撞到的對手付你 1,500 兩（自己撞到也會被擋下）','李白','一夫當關','swallow'],
 ['21','《桃花源記》','SSR','hold','🍑',300,'生命補滿（回到開局的生命值）、+1,000 兩','陶淵明','世外桃源','gorilla'],
 ['22','《長恨歌》','SR','now','💔',0,'指定一位對手，他下次買地或蓋房子時要付你 2,000 兩','白居易','此恨綿綿','fish'],
 ['23','《論語・為政》','SR','hang','📖',0,'之後 2 次答題，各刪掉 2 個錯誤選項','孔子','溫故知新','pig'],
 ['24','〈後出師表〉','SSR','now','🪶',0,'技能 +1、+3,000 兩、道具 +1','諸葛亮','鞠躬盡瘁','shrimp'],
 ['25','《蘭亭集序》','SR','hold','🍶',100,'接下來 2 回合，你所有土地的過路費 +50%','王羲之','曲水流觴','lion'],
 ['26','《漁父》','R','hang','🎣',0,'下一個別人對你用的道具或技能，反彈回他自己身上','屈原','眾人皆醉我獨醒','bro2'],
 ['27','《師說》','R','now','🍎',0,'這局之後每次答對，獎金一直 +300 兩','韓愈','傳道授業','kid2'],
 ['28','《逍遙遊》','SSR','now','🐋',200,'傳送到隨機一塊無主空地（可以買下）','莊子','扶搖直上','shadow'],
 ['29','《國學常識》','R','now','📚',0,'連答 4 題國學常識題：每答對 1 題 +1,000 兩，4 題全對再 +2,000 兩','李老師','經史子集','tli'],
 ['30','《English Phrases》','SSR','now','🎭',0,'隨機玩一場小遊戲，獎金照百戲場算再 ×2（最多 18,000 兩）','陳老師','Break a leg!','tchen'],
 ['31','《航海日誌》','SR','hold','🧭',100,'你每擁有一塊地，得 600 兩','哥倫布','新大陸稅收','colum'],
 ['32','《詩學》','R','hold','🎭',100,'比開局少掉的生命，每 1 點換 400 兩','亞里斯多德','悲劇淨化','arist'],
 ['33','《高盧戰記》','SR','now','⚔️',200,'隨機一位對手最高的房子少 1 棟','凱撒大帝','凱旋歸來','caesar'],
 ['34','《晉書・宣帝紀》','SR','hold','🀄',0,'留著不能用技能和道具；每回合存 2,000 兩（最多 10,000），使用時領錢、技能 +1、道具 +1','司馬懿','韜光養晦','sima'],
 ['35','《幻住庵記》','SR','now','🏚️',0,'生命 +3，再抽一張書卷','松尾芭蕉','暫寄幻住','basho'],
 ['36','《狂雲集》','SSR','now','☁️',0,'隨機一位對手被送到壞地形、停 1 回合；你得 1 個道具','一休和尚','狂雲無礙','ikkyu'],
 /* 37～56 經典名篇 */
 ['37','《愛蓮說》','R','hang','🪷',0,'下次踩到水坑不會受傷，還得 3,000 兩','周敦頤','出淤泥而不染'],
 ['38','《賣油翁》','R','now','🫗',0,'擲 3 次 1～6，總和 ×300 兩','歐陽脩','唯手熟爾'],
 ['39','《孔乙己》','R','now','🍶',0,'得到 1 個書籍類道具','魯迅','竊書不算偷'],
 ['40','《背影》','R','now','🍊',0,'得到 1 個道具、生命 +2','朱自清','買橘子去'],
 ['41','《再別康橋》','R','now','🚣',0,'傳送到一個驛站或渡口，+2,000 兩','徐志摩','揮一揮衣袖'],
 ['42','《始得西山宴遊記》','R','now','🏞️',200,'傳送到一個還沒集到章的集章地形，並觸發它','柳宗元','心凝形釋'],
 ['43','《淮南子・塞翁失馬》','R','hang','🐴',0,'下次扣錢或扣血，改成得到同樣數量 ×2','淮南子','焉知非福'],
 ['44','《木蘭詩》','R','hang','🗡️',0,'下次付過路費，系統幫你付一半','樂府','替父從軍'],
 ['45','《傷仲永》','R','now','📉',0,'總資產第一的對手，2 回合內收入減半','王安石','泯然眾人'],
 ['46','《醉翁亭記》','SR','now','🍷',0,'全場每人 +1,000 兩，你再多 +2,000 兩','歐陽脩','與民同樂'],
 ['47','《廉恥》','R','now','⚖️',0,'對手各繳 1,000 兩給系統；你免繳還 +1,000 兩','顧炎武','四維不張'],
 ['48','《勸學》','SR','now','🧱',100,'領出這局答對累積的錢（每答對 1 題 200 兩）','荀子','積土成山'],
 ['49','《岳陽樓記》','SR','hold','🏯',0,'回合開始時使用：這回合付出去的錢，下回合加倍還你','范仲淹','先憂後樂'],
 ['50','《陳情表》','R','now','🐦‍⬛',200,'回到自己的一塊地，免費多蓋 1 棟','李密','烏鳥私情'],
 ['51','《雅舍小品》','R','now','🏠',0,'依總資產名次：第 1 名 1,000；第 2 名 2,000；第 3 名 3,000＋1 道具；第 4 名 4,000＋2 道具','梁實秋','隨遇而安'],
 ['52','《魚我所欲也》','R','now','🐟',100,'二選一：生命 -3 換 6,000 兩（生命低於 4 不能選），或付 3,000 兩換生命 +3','孟子','捨生取義'],
 ['53','《鴻門宴》','SR','now','🗡️',0,'和指定對手比 3 題，答對多的拿走對方 2,500 兩','司馬遷','項莊舞劍'],
 ['54','《一桿「稱仔」》','SSR','now','⚖️',0,'資金最多和最少的兩個人，把資金加起來平分','賴和','公平秤'],
 ['55','《臺灣通史序》','SSR','now','🌾',300,'免費拿到隨機一塊無主空地','連橫','篳路藍縷'],
 ['56','《陋室銘》','SSR','now','🪴',300,'你的一塊地直接蓋滿','劉禹錫','惟吾德馨'],
 ['57','〈馬詩〉','SR','now','🐎',200,'坐騎升一級（毛驢→駿馬→馬車→大鵬鳥→赤兔馬），沒有坐騎就得到毛驢','李賀','何當金絡腦','lihe'],
].map(a=>({id:a[0],n:a[1],r:a[2],ty:a[3],ic:a[4],fb:a[5],e:a[6],au:a[7]||'',sk:a[8]||'',ch:a[9]||''}));
const CM={};C.forEach(c=>CM[c.id]=c);
const isIdiom=c=>+c.id<=15;
const dispName=c=>isIdiom(c)?`【${c.n}】`:c.n;
const CN=id=>{try{const c=CHARS.find(x=>x.id===id);return c?c.name:id;}catch(e){return id;}};
/* 解鎖 */
function unlockOf(c){const n=+c.id;
  if(n<=15)return {t:'開局就有',ok:()=>true};
  if(n>=37&&n<=56){const k=(n-36)*30;return {t:`自修累積答題 ${k} 題`,ok:()=>qn()>=k,p:()=>[Math.min(qn(),k),k]};}
  return {t:`用「${CN(c.ch)}」贏 1 場大富翁（3 人以上，故事模式不算）`,ok:d=>((d||ld()).win[c.ch]||0)>=1};}
const unlocked=(c,d)=>dev()||unlockOf(c).ok(d||ld());
const pool=()=>{const d=ld();return C.filter(c=>unlocked(c,d));};
function drawId(ex){const L=pool().filter(c=>!ex||!ex.includes(c.id));let t=0;L.forEach(c=>t+=RAR[c.r].w);let r=Math.random()*t;for(const c of L){r-=RAR[c.r].w;if(r<0)return c.id;}return L[0].id;}

/* ---------- 玩家狀態 ---------- */
function S(p){if(!p.scr||typeof p.scr!=='object')p.scr={hold:[],h:{},qok:0};const s=p.scr;s.hold=s.hold||[];s.h=s.h||{};s.qok=s.qok||0;return s;}
const holds=(p,id)=>S(p).hold.find(e=>e.id===id);
const in34=p=>!!(p&&p.scr&&p.scr.hold&&p.scr.hold.some(e=>e.id==='34'));
const others=p=>G.players.filter(o=>o!==p&&!o.out);
const itemPool=()=>Object.keys(ITEMS).filter(k=>!['plan','charm'].includes(ITEMS[k].cat));
const icnt=p=>Object.values(p.items||{}).reduce((a,b)=>a+b,0);
function add(p,v,quiet){v=Math.round(v);if(v<=0)return 0;const s=S(p);if(s.half45>=G.round)v=Math.round(v/2/100)*100;p.money+=v;try{sfx.coin();}catch(e){}fx(p,'+'+fmt(v),'#1f9d55');return v;}
function giveItem(p,list){const L=list||itemPool();const k=pick(L);addItem(p,k);return ITEMS[k].icon+ITEMS[k].name;}
function tp(p,id){const n=G.nodes[id];if(!n)return;p.pos=id;p.prev=n.nb.length?n.nb[n.nb.length-1]:id;try{renderTokens();}catch(e){}try{netPos();}catch(e){}}
const BASEHP=p=>(p.base&&p.base.hp)||15;
const left=()=>G.rounds-G.round+1;

/* ---------- 抽卡畫面 ---------- */
const css=document.createElement('style');css.textContent=`
.scrd{--rc:#b9b2a4;--rb:#fbf8f1;width:230px;height:346px;margin:4px auto 6px;perspective:900px}
.scrd.sm{width:152px;height:238px;margin:0}
.scrd .sart{width:100%;aspect-ratio:200/130;flex:none;border-radius:9px;overflow:hidden;margin:4px 0 3px;box-shadow:0 0 0 2px #e6d9bf,0 2px 6px rgba(0,0,0,.15)}.scrd.sm .sart{margin:3px 0 1px;border-radius:7px}.scrd.sm .sau{display:none}.scrd.sm .sef{font-size:10px!important;line-height:1.28}.scrd.sm .ssk{margin-top:0}.scrd.lock .sart{filter:grayscale(1)}
.scrd-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateY(180deg)}
.scrd.flip .scrd-in{animation:scrflip .9s cubic-bezier(.3,1.4,.5,1) both}
@keyframes scrflip{0%{transform:rotateY(0) scale(.85)}55%{transform:rotateY(200deg) scale(1.05)}100%{transform:rotateY(180deg) scale(1)}}
.scrd-b,.scrd-f{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box}
.scrd-b{background:repeating-linear-gradient(45deg,#8a5a2b 0 10px,#7a4c22 10px 20px);border:6px solid #e8c99a;display:flex;align-items:center;justify-content:center;font-size:74px}
.scrd-f{transform:rotateY(180deg);background:var(--rb);border:6px solid var(--rc);box-shadow:0 0 0 2px #fff inset,0 6px 18px rgba(0,0,0,.25);padding:8px 10px;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
.scrd.SSR .scrd-f{box-shadow:0 0 0 2px #fff inset,0 0 22px #ffd24a,0 6px 18px rgba(0,0,0,.25);background:linear-gradient(160deg,#fffdf0,#fff1b8)}
.scrd.SSR.flip .scrd-f::after{content:'';position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.85) 50%,transparent 60%);animation:scrshine 1.6s .9s ease-out both;pointer-events:none}
@keyframes scrshine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}
.scrd.SR .scrd-f{background:linear-gradient(160deg,#fbf7ff,#ecdfff)}
.scrd .sno{width:100%;display:flex;justify-content:space-between;font-size:12px;font-weight:900;color:#7a6a55}
.scrd .sno b{background:var(--rc);color:#fff;border-radius:8px;padding:0 7px}
.scrd .sic{font-size:64px;line-height:1.15;margin:4px 0 2px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.15))}
.scrd.sm .sic{font-size:42px}
.scrd .snm{font-size:21px;font-weight:900;color:#3a2a1a;line-height:1.2}
.scrd.sm .snm{font-size:15px}
.scrd .sau{font-size:13px;color:#8a6a4a;margin-top:1px}
.scrd .ssk{font-size:15px;font-weight:900;color:#a64b23;margin-top:2px}
.scrd .sty{font-size:12px;font-weight:900;color:#fff;border-radius:10px;padding:1px 9px;margin:5px 0 4px}
.scrd .sef{font-size:13.5px;line-height:1.45;color:#3a2a1a;flex:1;display:flex;align-items:center}
.scrd.sm .sef{font-size:10.5px;line-height:1.32}
.scrd.sm .sty{margin:3px 0 2px}.scrd.sm .snm{font-size:14px}
.scrd.sm .sau,.scrd.sm .ssk{font-size:11px}
.scrd.lock .scrd-f{filter:grayscale(1) brightness(1.05);opacity:.6}
.scrhold{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.scrhold .hc{display:flex;flex-direction:column;align-items:center;gap:6px}
.scrhold .hc .btn{padding:4px 12px;font-size:14px}
.acts.a4{grid-template-columns:repeat(4,1fr)!important}
.scrbad{display:inline-block}
.dscr .scrhold{justify-content:flex-start}
`;document.head.appendChild(css);
const ART=c=>{try{const f=window.SCRART&&SCRART[c.id];if(f)return `<div class="sart">${f()}</div>`;}catch(e){}return `<div class="sic">${c.ic}</div>`;};
function face(c,o={}){const R0=RAR[c.r],T=TY[c.ty];
  return `<div class="scrd ${c.r} ${o.flip?'flip':''} ${o.sm?'sm':''} ${o.lock?'lock':''}" style="--rc:${R0.c};--rb:${R0.bg}"><div class="scrd-in"${o.flip?'':' style="transform:rotateY(180deg)"'}><div class="scrd-b">📜</div><div class="scrd-f">
   <div class="sno"><span>No.${c.id}</span><b>${R0.t}</b></div>${ART(c)}<div class="snm">${esc(dispName(c))}</div>
   ${c.au?`<div class="sau">${esc(c.au)}</div><div class="ssk">【${esc(c.sk)}】</div>`:''}
   <div class="sty" style="background:${T.c}">${T.i} ${T.n}</div><div class="sef">${esc(c.e)}${o.acc!=null?`<br>（已累積 ${fmt(o.acc)} 兩）`:''}</div></div></div></div>`;}

/* ---------- 紀錄（收集） ---------- */
function meOf(p){try{if(typeof NET==='object'&&NET.role==='client')return p.remote===NET.me;}catch(e){}return !p.cpu&&!p.remote;}
function record(p,id){try{if(!meOf(p)||G.__taint)return;const d=ld();d.draws++;const nw=!d.got[id];d.got[id]=(d.got[id]||0)+1;sv(d);if(nw){setTimeout(()=>toast(`📜 新書卷「${dispName(CM[id])}」收進圖鑑的書卷集！`,2600),400);try{localStorage.setItem('gwNewNote','1');}catch(e){}}}catch(e){}}

/* ---------- 抽卡 ---------- */
async function drawAt(p,why,depth){depth=depth||0;
  const id=drawId(),c=CM[id];record(p,id);
  log(`📜 ${p.name} ${why||'在文庫'}抽到書卷「${dispName(c)}」（${c.r}）`);
  if(p.cpu){showEffect({icon:c.ic,kind:`📜 ${p.name}・${why||'文庫'}抽書卷`,title:`${dispName(c)}${c.sk?'【'+c.sk+'】':''}`,text:`${RAR[c.r].t}・${TY[c.ty].i}${TY[c.ty].n}｜${c.e}`,color:RAR[c.r].c,user:p});try{sfx.good();}catch(e){}await sleep(2000);}
  else{try{sfx.good();}catch(e){}if(c.r==='SSR')try{sfx.fanfare();}catch(e){}
    await modal({title:`📜 ${why||'文庫'}抽到一張書卷！`,html:face(c,{flip:1}),buttons:[{t:c.ty==='now'?'⚡ 發動！':c.ty==='hang'?'🪝 掛上':'🗃️ 收進留存欄',v:1}]});}
  await take(p,c,depth);renderAll();}
async function take(p,c,depth){const s=S(p);
  if(c.ty==='hang'){const k='h'+c.id;s.h[k]=c.id==='23'?2:1;log(`🪝 ${p.name} 掛上「${dispName(c)}」`);toast(`🪝 ${p.name}：${dispName(c)} 掛上了`);return;}
  if(c.ty==='hold'){
    if(s.hold.length<2){s.hold.push(mkHold(c.id));log(`🗃️ ${p.name} 把「${dispName(c)}」收進留存欄`);toast(`🗃️ ${dispName(c)} 收進留存欄（${s.hold.length}/2）`);return;}
    if(p.cpu){log(`🗃️ ${p.name} 的留存欄滿了，直接使用「${dispName(c)}」`);return run(p,c.id,mkHold(c.id),depth);}
    const v=await modal({title:'🗃️ 留存欄滿了（最多 2 張）',html:`<div style="text-align:center;margin-bottom:6px">新的「${esc(dispName(c))}」要怎麼處理？<br><small>丟掉的書卷就不能再用了</small></div><div class="scrhold">${[...s.hold.map((e,i)=>[CM[e.id],'d'+i,e]),[c,'dn',null]].map(([x,v,e])=>`<div class="hc">${face(x,{sm:1,acc:e&&e.id==='34'?e.acc:null})}<button class="btn sec" data-v="${v}">🗑️ 丟掉${v==='dn'?'新的':''}</button></div>`).join('')}</div>`,cls:'wide',buttons:[{t:`⚡ 馬上使用新的`,v:'use'}]});
    if(v==='use')return run(p,c.id,mkHold(c.id),depth);
    if(v==='dn'){log(`🗑️ ${p.name} 丟掉新的「${dispName(c)}」`);return;}
    const i=+String(v).slice(1);const old=s.hold.splice(i,1)[0];log(`🗑️ ${p.name} 丟掉「${dispName(CM[old.id])}」`);s.hold.push(mkHold(c.id));return;}
  return run(p,c.id,null,depth);}
const mkHold=id=>id==='34'?{id,acc:0,r0:G.round}:{id};

/* 執行效果：回傳結果文字；false＝落空 */
async function run(p,id,e,depth){const c=CM[id];let r;
  try{r=await EFF[id](p,e||{},depth||0);}catch(err){console.error(err);r='（發生錯誤，沒有效果）';}
  if(r===false){const d=R(1,6),fb=c.fb||100,v=add(p,d*fb);r=`條件不符，改擲骰子：🎲 ${d} × ${fb} ＝ ${fmt(v)} 兩`;}
  if(r===null)return;
  log(`📜 ${p.name}「${dispName(c)}」：${String(r).replace(/<[^>]+>/g,'')}`);renderAll();
  await notify(p,c.ic,`📜 ${dispName(c)}${c.sk?'【'+c.sk+'】':''}`,c.e,r,[c.ic,'📜','✨'],RAR[c.r].bg,'good');}

/* ---------- 問答小工具 ---------- */
const QCATS=['國學常識','成語詞語','詩詞曲','文學家','文言文'];
function rq(cats){const L=[].concat(...(cats||QCATS).map(k=>(typeof QBANK==='object'&&QBANK[k])||[]));return L.length?pick(L):null;}
async function askQ(p,q,title,hint,local){if(!q)return Math.random()<.5;
  if(p.cpu||(local&&p.remote))return Math.random()<.55;
  const o=shuffle([q[1],q[2],q[3],q[4]]);const html=`<div class="qtag">${title}</div><div class="qq">${esc(q[0])}</div>${hint?`<div class="qhint">${hint}</div>`:''}`;
  const btn=o.map((x,i)=>({t:`${'ABCD'[i]}. ${esc(x)}`,v:String(i)}));
  const v=await (local?localModal({title,cls:'quiz',html,buttons:btn}):modal({title,cls:'quiz',html,buttons:btn}));
  const ok=o[+v]===q[1];toast(ok?'✅ 答對了！':`❌ 答錯，正確答案：${q[1]}`,1800);return ok;}

/* ---------- 各卡效果 ---------- */
const BAD_CELLS=['pothole','puddle','hospital','police','night','typhoon','traffic'];
const EFF={
 '01':async p=>{let n=0;const f=[];if(p.rest>0){n++;f.push('休息');p.rest=0;}if(p.noItem>0){n++;f.push('禁道具');p.noItem=0;}if(p.noSkill>0){n++;f.push('禁技能');p.noSkill=0;}
   if(p.halfNext>0){n++;f.push('移動減半');p.halfNext=0;}if(p.nextMod<0){n++;f.push('移動力減少');p.nextMod=0;}if(p.fixedSteps){n++;f.push('指定步數');p.fixedSteps=0;}if(p.stay>0){n++;f.push('原地停留');p.stay=0;}
   if(p.noVeh>0){n++;f.push('不能騎坐騎');p.noVeh=0;}if(p.god&&p.god.k==='shuai'){n++;f.push('衰神');p.god=null;}if(S(p).half45>=G.round){n++;f.push('收入減半');S(p).half45=0;}
   if(!n)return false;const v=add(p,n*1500);return `清除 ${f.join('、')}（${n} 個），換到 ${fmt(v)} 兩`;},
 '02':async p=>{const v=add(p,p.money<8000?2000:800);return `得到 ${fmt(v)} 兩`;},
 '03':async p=>{const L=myLands(p).filter(n=>!n.sp&&n.level>=1&&n.level<2);if(!L.length)return false;const n=pick(L);n.level++;try{sfx.build();}catch(e){}renderBoard(false);return `${n.name} 多蓋了 1 棟（${n.level} 棟）`;},
 '05':async p=>{const d=R(1,12),v=add(p,d*300);return `🎲 擲出 ${d}，得到 ${fmt(v)} 兩`;},
 '07':async p=>{const v=add(p,3000);heal(p,1);S(p).h.h07=1;return `+${fmt(v)} 兩、生命 +1；下次答對再 +200 兩`;},
 '08':async p=>{const L=myLands(p);if(!L.length)return false;const per=L.reduce((a,n)=>a+[300,400,500][Math.min(2,n.level||0)],0);let sum=0;const sk=[];
   others(p).forEach(o=>{if(itemSafe(o)){sk.push(o.name);return;}sum+=pay(o,per,p);});if(sum)fx(p,'+'+fmt(sum),'#1f9d55');return `每位對手付 ${fmt(per)} 兩，共收到 ${fmt(sum)} 兩${sk.length?`（${sk.join('、')} 有保護）`:''}`;},
 '09':async p=>{let n=0;const BK=['dog','dog','snake','bear'];const on=(()=>{try{return !setup.mgc||setup.mgc.beast==null||!!+setup.mgc.beast;}catch(e){return true;}})();
   if(on){G.beasts=G.beasts||[];for(let i=0;i<2;i++){const free=G.nodes.filter(x=>x.id!==G.startId&&x.id!==p.pos&&!G.players.some(q=>q.pos===x.id)&&!G.beasts.some(b=>b.pos===x.id));if(!free.length)break;const c=pick(free);G.beasts.push({k:pick(BK),pos:c.id,until:G.round+2});n++;}try{renderTokens();}catch(e){}}
   const v=add(p,2000);return `${n?`地圖上放出 ${n} 隻野生動物（3 回合），`:''}領到保育獎金 ${fmt(v)} 兩`;},
 '13':async p=>{const top=G.players.slice().sort((a,b)=>total(b)-total(a))[0];if(top===p)return false;const gap=total(top)-total(p),v0=Math.min(5000,Math.floor(gap/10000)*1000);if(v0<=0)return false;const v=add(p,v0);return `和第一名 ${top.name} 差 ${fmt(gap)} 兩，得到 ${fmt(v)} 兩`;},
 '14':async p=>{if(p.hp*2>=BASEHP(p))return false;heal(p,5);const v=add(p,3000);return `生命 +5、+${fmt(v)} 兩`;},
 '15':async p=>{const d=R(1,6),a=d*200,os=others(p);let t='';if(os.length){const o=os.slice().sort((x,y)=>x.money-y.money)[0];o.money+=a;fx(o,'+'+fmt(a),'#1f9d55');t=`系統送 ${o.name} ${fmt(a)} 兩；`;}const v=add(p,a*1.5);heal(p,2);return `🎲 擲出 ${d}：${t}你得到 ${fmt(v)} 兩、生命 +2`;},
 '16':async p=>{const s=S(p);if(s.f16){const v=add(p,2000);return `已經有〈登高〉的效果了，改得 ${fmt(v)} 兩`;}s.f16=1;return '這局之後每次經過起點，多拿 2,000 兩';},
 '17':async p=>{heal(p,3);const v=add(p,800);return `生命 +3、+${fmt(v)} 兩`;},
 '18':async p=>{S(p).regen=3;return '接下來 3 回合，每回合生命 +1';},
 '19':async p=>{const L=othersLands(p,n=>!itemSafe(G.players[n.owner]));if(!L.length)return false;let n;
   if(p.cpu)n=L.slice().sort((a,b)=>landToll(b)-landToll(a))[0];else{n=await pickLand(p,'🌊 赤壁賦：要分哪一塊地的過路費？',L,'2 回合內這塊地收到的過路費，一半分給你');if(!n)return false;}
   S(p).r19={node:n.id,until:G.round+2};return `接下來 2 回合，${n.name}（${G.players[n.owner].name}的地）收到的過路費分你一半`;},
 '20':async p=>{const c=G.nodes[p.pos];const L=c.nb.filter(id=>id!==G.startId&&!G.barriers.has(id));if(!L.length)return false;const id=pick(L);G.barriers.add(id);G.barOwn=G.barOwn||{};G.barOwn[id]=p.idx;renderBoard(false);return `在 ${label(G.nodes[id])} 擺好禁行令：一夫當關，萬夫莫開！下一位撞到的對手付你 1,500 兩`;},
 '21':async p=>{const b=BASEHP(p);if(p.hp>=b)return false;heal(p,b-p.hp);const v=add(p,1000);return `生命回到 ${p.hp}、+${fmt(v)} 兩`;},
 '22':async p=>{let t;const os=others(p).filter(o=>!itemSafe(o));if(!os.length)return '對手都有保護，沒有效果';if(p.cpu)t=os.slice().sort((a,b)=>b.money-a.money)[0];else{t=await pickTarget(p,'💔 長恨歌：指定一位對手','item');if(!t)return '沒有指定對手';}
   S(p).t22=t.idx;return `${t.name} 下次買地或蓋房子時，要付你 2,000 兩`;},
 '24':async p=>{addSkill(p,1);const v=add(p,3000);const it=giveItem(p);return `技能 +1、+${fmt(v)} 兩、得到 ${it}`;},
 '25':async p=>{if(!myLands(p).length)return false;S(p).lan25=G.round+2;return `接下來 2 回合，你所有土地的過路費 ×1.5`;},
 '27':async p=>{const s=S(p);s.q27=(s.q27||0)+1;return `這局之後每次答對，獎金 +${fmt(300*s.q27)} 兩`;},
 '28':async p=>{const L=G.nodes.filter(n=>n.type==='land'&&n.owner==null&&!n.sp);if(!L.length)return false;const n=pick(L);tp(p,n.id);log(`🐋 ${p.name} 扶搖直上，飛到 ${n.name}`);await sleep(500);await landCell(p,n);return `飛到 ${n.name}`;},
 '29':async p=>{let k=0;for(let i=0;i<4;i++){const q=rq(['國學常識']);if(await askQ(p,q,`📚 經史子集・第 ${i+1} / 4 題`,'答對 +1,000 兩，4 題全對再 +2,000')){k++;S(p).qok++;}}
   let v=add(p,k*1000);if(k===4)v+=add(p,2000);return `答對 ${k} / 4 題，得到 ${fmt(v)} 兩${k===4?'（全對加碼！）':''}`;},
 '30':async p=>{if(!window.MG||!MG.runEvent){const v=add(p,R(20,90)*100);return `表演很成功，得到 ${fmt(v)} 兩`;}
   toast('🎭 Break a leg! 是英文「祝你表演順利」的意思（不是真的要你摔斷腿）',3200);await sleep(600);
   const m0=p.money;await MG.runEvent({mode:'mono',why:'Break a leg!',only:[p],pool:'',noAsk:true,mult:50,cap:18000});return `小遊戲表演結束，得到 ${fmt(Math.max(0,p.money-m0))} 兩（Break a leg = 祝表演順利）`;},
 '31':async p=>{const n=myLands(p).length;if(!n)return false;const v=add(p,n*600);return `擁有 ${n} 塊地，得到 ${fmt(v)} 兩`;},
 '32':async p=>{const m=BASEHP(p)-p.hp;if(m<=0)return false;const v=add(p,m*400);return `少了 ${m} 點生命，換到 ${fmt(v)} 兩`;},
 '33':async p=>{const os=others(p).filter(o=>!itemSafe(o)&&myLands(o).some(n=>n.level>0));if(!os.length)return false;const o=pick(os);const n=myLands(o).filter(n=>n.level>0).sort((a,b)=>b.level-a.level)[0];n.level--;renderBoard(false);return `${o.name} 的 ${n.name} 少了 1 棟房子`;},
 '34':async (p,e)=>{const a=e.acc||0,v=a?add(p,a):0;addSkill(p,1);const it=giveItem(p);return `出山了！領出累積的 ${fmt(v)} 兩、技能 +1、得到 ${it}`;},
 '35':async (p,e,depth)=>{heal(p,3);if(depth>=2)return '生命 +3';await notify(p,'🏚️','暫寄幻住','生命 +3，再抽一張書卷！');await drawAt(p,'幻住庵記',depth+1);return null;},
 '36':async p=>{const os=others(p).filter(o=>!itemSafe(o));const it=giveItem(p);if(!os.length)return `對手都有保護；你得到 ${it}`;const o=pick(os);
   const L=G.nodes.filter(n=>BAD_CELLS.includes(n.type)&&!G.players.some(q=>q.pos===n.id));if(L.length){const n=pick(L);tp(o,n.id);}o.rest=(o.rest||0)+1;fx(o,'☁️','#7a6aa0');
   return `${o.name} 被狂雲捲到 ${label(G.nodes[o.pos])}，停 1 回合；你得到 ${it}`;},
 '38':async p=>{const d=[R(1,6),R(1,6),R(1,6)],s=d[0]+d[1]+d[2],v=add(p,s*300);return `🎲 ${d.join('＋')} ＝ ${s}，得到 ${fmt(v)} 兩（無他，但手熟爾）`;},
 '39':async p=>{const L=Object.keys(ITEMS).filter(k=>ITEMS[k].cat==='book');return `得到 ${giveItem(p,L.length?L:null)}（竊書不能算偷⋯⋯讀書人的事）`;},
 '40':async p=>{const it=giveItem(p);heal(p,2);return `得到 ${it}、生命 +2`;},
 '41':async p=>{const L=G.nodes.filter(n=>(n.type==='station'||n.type==='dock')&&n.id!==p.pos);let t='';if(L.length){const n=pick(L);tp(p,n.id);t=`輕輕地來到 ${label(n)}，`;}const v=add(p,2000);return `${t}+${fmt(v)} 兩`;},
 '42':async p=>{if(!G.stamps||!G.stamps.length)return false;const need=G.stamps.filter(T=>!(p.stamps||[]).includes(T));const L=G.nodes.filter(n=>need.includes(n.type)&&n.id!==p.pos);if(!L.length)return false;const n=pick(L);tp(p,n.id);
   await notify(p,'🏞️','心凝形釋',`${p.name} 來到 ${label(n)}`,'');await resolveCell(p);return null;},
 '45':async p=>{const os=others(p).filter(o=>!itemSafe(o));if(!os.length)return '對手都有保護，沒有效果';const o=os.slice().sort((a,b)=>total(b)-total(a))[0];S(o).half45=G.round+2;fx(o,'📉','#7a6aa0');return `${o.name} 接下來 2 回合收入減半`;},
 '46':async p=>{G.players.forEach(o=>{if(!o.out)add(o,1000);});const v=add(p,2000);return `全場每人 +1,000 兩，你再多 ${fmt(v)} 兩（醉翁之意不在酒）`;},
 '47':async p=>{let sum=0;const sk=[];others(p).forEach(o=>{if(itemSafe(o)){sk.push(o.name);return;}sum+=pay(o,1000);});const v=add(p,1000);return `對手共繳 ${fmt(sum)} 兩給系統${sk.length?`（${sk.join('、')} 有保護）`:''}，你 +${fmt(v)} 兩`;},
 '48':async p=>{const n=S(p).qok||0;if(!n)return false;const v=add(p,n*200);return `這局答對 ${n} 題，領出 ${fmt(v)} 兩`;},
 '49':async p=>{S(p).y49={r:G.round,sum:0};return '先天下之憂而憂：這回合付出去的錢，下回合加倍還你';},
 '50':async p=>{const L=myLands(p).filter(n=>!n.sp&&n.level<2);if(!L.length)return false;const n=pick(L);tp(p,n.id);n.level++;try{sfx.build();}catch(e){}renderBoard(false);return `回到 ${n.name}，免費蓋了 1 棟（${n.level} 棟）`;},
 '51':async p=>{const rk=G.players.filter(o=>!o.out).sort((a,b)=>total(b)-total(a)).indexOf(p);const i=Math.max(0,Math.min(3,rk));const v=add(p,[1000,2000,3000,4000][i]);const its=[];for(let k=0;k<[0,0,1,2][i];k++)its.push(giveItem(p));
   return `你是第 ${i+1} 名：得到 ${fmt(v)} 兩${its.length?'、'+its.join('、'):''}`;},
 '52':async p=>{const a=p.hp>=4,b=p.money>=3000;if(!a&&!b)return false;let v;
   if(p.cpu)v=a&&(p.hp>=10||!b)?'a':'b';else v=await modal({title:'🐟 魚我所欲也：二者不可得兼',html:`<div style="text-align:center;line-height:1.8">捨魚而取熊掌者也⋯⋯你要選哪一個？<br><small>目前生命 ${p.hp}、資金 ${fmt(p.money)} 兩</small></div>`,buttons:[{t:a?'❤️-3 換 6,000 兩':'（生命太低不能選）',v:a?'a':'x',cls:a?'':'sec'},{t:b?'💰 付 3,000 換 ❤️+3':'（錢不夠）',v:b?'b':'x',cls:b?'':'sec'}]});
   if(v==='a'){p.hp-=3;fx(p,'💔-3','#e03a3a');const x=add(p,6000);return `生命 -3，換到 ${fmt(x)} 兩`;}
   if(v==='b'){pay(p,3000);heal(p,3);return '付 3,000 兩，生命 +3';}return false;},
 '53':async p=>{const os=others(p).filter(o=>!itemSafe(o));if(!os.length)return '對手都有保護，沒有效果';let o;if(p.cpu)o=os.slice().sort((a,b)=>b.money-a.money)[0];else{o=await pickTarget(p,'🗡️ 鴻門宴：要和誰比？','item');if(!o)return '沒有指定對手';}
   let a=0,b=0;for(let i=0;i<3;i++){const q=rq();if(await askQ(p,q,`🗡️ 鴻門宴・${p.name} 第 ${i+1} / 3 題`))a++;}
   const loc=!o.cpu&&!o.remote;for(let i=0;i<3;i++){const q=rq();if(await askQ(o,q,`🗡️ 鴻門宴・${o.name} 第 ${i+1} / 3 題`,'換你答題了！',true))b++;}
   if(a===b)return `${p.name} ${a} 題、${o.name} ${b} 題，平手！項莊舞劍沒有結果`;const w=a>b?p:o,l=a>b?o:p,v=pay(l,2500,w);fx(w,'+'+fmt(v),'#1f9d55');return `${p.name} ${a} 題、${o.name} ${b} 題：${w.name} 拿走 ${l.name} ${fmt(v)} 兩${loc?'':''}`;},
 '54':async p=>{const L=G.players.filter(o=>!o.out).sort((a,b)=>b.money-a.money);const a=L[0],b=L[L.length-1];if(a===b||a.money===b.money)return false;const m=Math.round((a.money+b.money)/2);const d=a.money-m;a.money=m;b.money+=d;fx(a,'-'+fmt(d),'#e03a3a');fx(b,'+'+fmt(d),'#1f9d55');return `${a.name} 和 ${b.name} 平分資金，各有 ${fmt(m)} 兩`;},
 '55':async p=>{const L=G.nodes.filter(n=>n.type==='land'&&n.owner==null&&!n.sp);if(!L.length)return false;const n=pick(L);n.owner=p.idx;n.level=0;renderBoard(false);return `免費拿到 ${n.name}！`;},
 '56':async p=>{const L=myLands(p).filter(n=>!n.sp&&n.level<2).sort((a,b)=>b.level-a.level);if(!L.length)return false;const n=L.filter(x=>x.level===L[0].level);const t=pick(n);t.level=2;try{sfx.build();}catch(e){}renderBoard(false);return `${t.name} 直接蓋滿！（斯是陋室，惟吾德馨）`;},
 '57':async p=>{const ORD=['bike','ev','car','plane','chitu'];const cur=p.veh?ORD.indexOf(p.veh):-1;let best=cur;(p.garage||[]).forEach(g=>{const i=ORD.indexOf(g.k);if(i>best)best=i;});if(best>=ORD.length-1)return false;const k=ORD[best+1];giveVeh(p,k,Infinity);p.veh=k;return `得到 ${VEH[k].icon} ${VEH[k].name}！何當金絡腦，快走踏清秋`;},
};

/* ---------- 留存欄：使用 ---------- */
async function useHeld(p,i){const s=S(p),e=s.hold[i];if(!e)return;s.hold.splice(i,1);await run(p,e.id,e,0);renderAll();}
async function openScroll(p){const s=S(p);
  if(!s.hold.length)return modal({title:'🗃️ 留存欄',html:'<div style="text-align:center">留存欄是空的～<br><small>停在 📚 文庫可以抽書卷，「留存」類的書卷會放在這裡</small></div>',buttons:[{t:'好',v:1}]});
  const v=await modal({title:`🗃️ 留存欄（${s.hold.length} / 2）`,cls:'wide',html:`<div class="scrhold">${s.hold.map((e,i)=>`<div class="hc">${face(CM[e.id],{sm:1,acc:e.id==='34'?e.acc:null})}<div style="display:flex;gap:6px"><button class="btn" data-v="u${i}">⚡ 使用</button><button class="btn sec" data-v="d${i}">🗑️</button></div></div>`).join('')}</div><div style="text-align:center;font-size:12.5px;opacity:.7;margin-top:6px">丟掉的書卷不能再用；遊戲結束沒用完就作廢</div>`,buttons:[{t:'關閉',v:'x',cls:'sec'}]});
  if(!v||v==='x')return;const i=+String(v).slice(1),e=s.hold[i];if(!e)return;
  if(v[0]==='d'){if(await ask(p,'🗑️ 丟掉書卷',`<div style="text-align:center">確定丟掉「${esc(dispName(CM[e.id]))}」嗎？丟掉就不能再用了</div>`,'丟掉','不要')){s.hold.splice(i,1);log(`🗑️ ${p.name} 丟掉書卷「${dispName(CM[e.id])}」`);}return;}
  await useHeld(p,i);}
function cpuWant(p,e){const c=CM[e.id],L=left();if(L<=2)return true;
  switch(e.id){case '13':{const top=G.players.slice().sort((a,b)=>total(b)-total(a))[0];return top!==p&&total(top)-total(p)>=30000;}
    case '14':return p.hp*2<BASEHP(p);case '21':return BASEHP(p)-p.hp>=5;case '25':return myLands(p).length>=3;case '31':return myLands(p).length>=4;
    case '32':return BASEHP(p)-p.hp>=6;case '34':return (e.acc||0)>=10000||p.hp*2<BASEHP(p);case '49':return Math.random()<.35;default:return Math.random()<.3;}}

/* ---------- 地形 ---------- */
CT.wenku={n:'文庫',i:'📚',c:'#efe2c4',d:'停下來可以抽一張「📜 書卷」：有立即生效、掛著等觸發、收進留存欄三種（經過不算）'};
try{const _ac=assignCells;assignCells=function(){const hid=CT.wenku;delete CT.wenku;let r;try{r=_ac.apply(this,arguments);}finally{CT.wenku=hid;}
  try{if(G&&G.nodes&&isMono()){const N=(typeof BIG_MAP!=='undefined'&&BIG_MAP.includes(G.key))||G.nodes.length>110?2:R(1,2);const st=G.nodes[G.startId];
    const cnt={};G.nodes.forEach(n=>cnt[n.type]=(cnt[n.type]||0)+1);const NO=['start','station','dock','land','jungle','baixi','arena'];
    const okN=n=>n.id!==G.startId&&!n.cluster&&!n.fixedName&&!n.sp&&!(st&&st.nb.includes(n.id))&&!NO.includes(n.type)&&(n.type==='road'||n.type==='gold'||cnt[n.type]>2);
    const pr=n=>n.type==='road'?0:n.type==='gold'?1:2;
    const cand=shuffle(G.nodes.filter(okN)).sort((a,b)=>pr(a)-pr(b));const ch=[];
    for(const n of cand){if(ch.length>=N)break;if(ch.some(m=>Math.abs(m.x-n.x)+Math.abs(m.y-n.y)<8))continue;if(n.type!=='road'&&n.type!=='gold'&&cnt[n.type]<=2)continue;ch.push(n);cnt[n.type]--;}
    for(const n of cand){if(ch.length>=N)break;if(!ch.includes(n))ch.push(n);}
    ch.forEach(n=>{n.type='wenku';n.name='';delete n.amount;});}}catch(e){console.error(e);}
  return r;};}catch(e){}
try{const _cs=cellScore;cellScore=function(p,id){const n=G.nodes[id];if(n&&n.type==='wenku')return 9;return _cs.apply(this,arguments);};}catch(e){}

/* ---------- 掛著的觸發 ---------- */
async function bonus12(p,what){const s=S(p);delete s.h.h12;heal(p,3);const v=add(p,3000);log(`🍬 ${p.name} 苦盡甘來：碰到${what}沒受傷，生命 +3、+${fmt(v)} 兩`);renderAll();
  return notify(p,'🍬','苦盡甘來！',`碰到${what}，不但沒受傷——`,`生命 +3、+${fmt(v)} 兩`,['🍬','✨','💪'],'#e6f4dc','good');}
function trig06(t){const s=S(t);if(!s.h.h06)return;delete s.h.h06;const it=giveItem(t);log(`🐑 ${t.name} 亡羊補牢，補回 ${it}`);setTimeout(()=>{try{toast(`🐑 ${t.name} 亡羊補牢：補回 ${it}`);fx(t,'🐑','#1f9d55');renderPanel();}catch(e){}},300);}
try{const _rc=resolveCell;resolveCell=async function(p){
  if(G&&G.nodes&&!G.client&&isMono()){const c=G.nodes[p.pos],s=S(p),T=c&&c.type,safe=p.scopeUntil>=G.round||(p.t&&p.t.zen);
    if(T==='wenku'){if(G.horse&&G.horse.pos===p.pos)try{await takeHorse(p);}catch(e){}await drawAt(p);return;}
    const bi=(G.beasts||[]).findIndex(b=>b.pos===p.pos);
    if(bi>=0&&s.h.h12&&!(p.t&&p.t.zen)){G.beasts.splice(bi,1);try{renderTokens();}catch(e){}await bonus12(p,'野生動物');}
    if(T==='jungle'&&s.h.h12&&!(p.t&&p.t.zen)){await bonus12(p,'叢林裡的野獸');return;}
    if(!safe&&T==='pothole'&&s.h.h04){delete s.h.h04;stampHit(p,T);const v=add(p,2000);log(`🦺 ${p.name} 路見不平：跨過坑洞，+${fmt(v)} 兩`);renderAll();return notify(p,'🦺','路見不平！','看到坑洞，順手把它填平了',`沒有受傷，還得到 ${fmt(v)} 兩`,['🦺','🕳️','✨'],'#e6f4dc','good');}
    if(!safe&&T==='puddle'&&s.h.h37){delete s.h.h37;stampHit(p,T);const v=add(p,3000);log(`🪷 ${p.name} 出淤泥而不染：踩過水坑，+${fmt(v)} 兩`);renderAll();return notify(p,'🪷','出淤泥而不染！','踩過水坑，衣服一點都沒弄髒',`沒有受傷，還得到 ${fmt(v)} 兩`,['🪷','💧','✨'],'#e6f4dc','good');}
    if(!safe&&(T==='pothole'||T==='puddle')&&s.h.h12){stampHit(p,T);return bonus12(p,CT[T].n);}
  }
  const hide=in34(p)&&p.cpu&&p.items&&p.items.staff>0?p.items.staff:0;if(hide)p.items.staff=0;
  const s6=p.scr&&p.scr.h&&p.scr.h.h06?icnt(p):-1;
  try{return await _rc.apply(this,arguments);}finally{if(hide)p.items.staff=(p.items.staff||0)+hide;if(s6>=0&&icnt(p)<s6)trig06(p);}};}catch(e){}

/* 過路費 */
function tollPay(p,o,c,toll){let t=toll;const so=S(o),sp=S(p);
  if(so.lan25>=G.round)t=Math.round(t*1.5/100)*100;
  let sys=0;if(sp.h.h44){delete sp.h.h44;sys=Math.round(t/2/100)*100;t-=sys;}
  const v=lose(p,t,o);
  if(sys){o.money+=sys;log(`🗡️ ${p.name} 替父從軍：系統代付一半過路費 ${fmt(sys)} 兩`);toast(`🗡️ 木蘭詩：系統幫 ${p.name} 付了 ${fmt(sys)} 兩`);}
  if(so.h.h11){delete so.h.h11;const x=pay(p,2000,o);log(`🐇 ${o.name} 守株待兔：${p.name} 多付 ${fmt(x)} 兩`);toast(`🐇 守株待兔！${p.name} 多付 ${o.name} ${fmt(x)} 兩`);}
  if(so.lan25>=G.round&&t>toll)log(`🍶 ${o.name} 曲水流觴：過路費 ×1.5`);
  G.players.forEach(h=>{const r=h.scr&&h.scr.r19;if(h===o||!r||r.node!==c.id||r.until<G.round)return;const half=Math.min(o.money,Math.round((v+sys)/2/100)*100);if(half<=0)return;o.money-=half;h.money+=half;fx(h,'+'+fmt(half),'#1f9d55');log(`🌊 ${h.name} 赤壁賦：分到 ${c.name} 過路費 ${fmt(half)} 兩`);toast(`🌊 物與我皆無盡：${h.name} 分到 ${fmt(half)} 兩`);});
  return v;}
/* 禁行令（蜀道難） */
function passBar(p,id){return false;}
function onBarrier(p,id){if(!G.barOwn||G.barOwn[id]==null)return;const o=G.players[G.barOwn[id]];delete G.barOwn[id];if(!o)return;if(o===p){log(`⛰️ ${p.name} 被自己擺的蜀道禁行令擋住了`);toast(`⛰️ ${p.name} 撞到自己的禁行令，停下來了`);return;}const v=pay(p,1500,o);fx(o,'+'+fmt(v),'#1f9d55');log(`⛰️ ${p.name} 撞上 ${o.name} 的蜀道禁行令，付了 ${fmt(v)} 兩`);toast(`⛰️ 一夫當關！${p.name} 付 ${o.name} ${fmt(v)} 兩`);}
/* 答題 */
function qOpts(p,opts,q){if(!p||p.cpu||!p.scr||!p.scr.h||!(p.scr.h.h23>0))return opts;const s=p.scr;s.h.h23--;if(!s.h.h23)delete s.h.h23;
  const w=shuffle(opts.filter(o=>o!==q[1])).slice(0,2);toast('📖 溫故知新：刪掉兩個錯誤選項',1800);return opts.filter(o=>!w.includes(o));}
function cpuQ(p,ok){const s=p&&p.scr;if(s&&s.h&&s.h.h23>0){s.h.h23--;if(!s.h.h23)delete s.h.h23;if(!ok&&Math.random()<.5)ok=true;}return ok;}
function qOk(p,base){const s=S(p);s.qok++;let x=0;const parts=[];
  if(s.h.h10){delete s.h.h10;const a=Math.max(0,Math.round((base||0)*2));x+=a;parts.push('🐉 畫龍點睛 ×3');}
  if(s.h.h07){delete s.h.h07;x+=200;parts.push('🐦 +200');}
  if(s.q27){x+=300*s.q27;parts.push(`🍎 師說 +${300*s.q27}`);}
  if(x<=0)return '';const v=add(p,x);log(`📜 ${p.name} 書卷加成（${parts.join('、')}）+${fmt(v)} 兩`);try{toast(`📜 書卷加成 +${fmt(v)} 兩（${parts.join('、')}）`,2000);}catch(e){}return `（書卷加成 +${fmt(v)}）`;}

/* ---------- 包裝核心函式 ---------- */
try{const _lose=lose;lose=function(p,amt,to){const s=p&&p.scr;if(s&&s.h&&s.h.h43&&amt>0&&G&&!G.client){delete s.h.h43;const v=Math.round(amt*2/100)*100;p.money+=v;fx(p,'🐴+'+fmt(v),'#1f9d55');log(`🐴 ${p.name} 塞翁失馬，焉知非福：本來要損失 ${fmt(Math.round(amt))} 兩，反而得到 ${fmt(v)} 兩`);toast(`🐴 塞翁失馬！${p.name} 反而得到 ${fmt(v)} 兩`,2400);return 0;}
  const v=_lose.apply(this,arguments);if(to&&to!==p&&v>0&&s&&s.h&&s.h.h06)trig06(p);return v;};}catch(e){}
try{const _hurt=hurt;hurt=function(p,n,lethal,floor){const s=p&&p.scr;if(s&&s.h&&s.h.h43&&n>0&&!hasGod(p,'tudi')&&!p.shield&&G&&!G.client){delete s.h.h43;const k=(G.diff==='hard'?Math.ceil(n*1.5):n)*2;heal(p,k);log(`🐴 ${p.name} 塞翁失馬：本來要受傷，反而生命 +${k}`);toast(`🐴 塞翁失馬！${p.name} 生命 +${k}`,2400);return false;}return _hurt.apply(this,arguments);};}catch(e){}
try{const _pay=pay;pay=function(p,amt,to){const v=_pay.apply(this,arguments);try{const y=p&&p.scr&&p.scr.y49;if(y&&y.r===G.round&&curP()===p&&v>0)y.sum+=v;}catch(e){}return v;};}catch(e){}
try{const _gain=gain;gain=function(p,amt){const s=p&&p.scr;if(s&&s.half45>=G.round&&amt>0){amt=amt/2;}return _gain.call(this,p,amt);};}catch(e){}
try{const _ps=passStart;passStart=function(p){const ok=p.sinceStart>=Math.min(20,G.nodes.length*.5);const r=_ps.apply(this,arguments);if(ok&&p.scr&&p.scr.f16){p.money+=2000;fx(p,'🏔️+2000','#1f9d55');log(`🏔️ ${p.name} 登高：經過起點多拿 2,000 兩`);}return r;};}catch(e){}
function wrapUse(fn){return function(p,k,t){const a=arguments;
  if(t&&t!==p&&t.scr&&t.scr.h&&t.scr.h.h26){delete t.scr.h.h26;log(`🎣 ${t.name} 眾人皆醉我獨醒：把效果反彈給 ${p.name}！`);toast(`🎣 漁父：${t.name} 把效果反彈回 ${p.name} 身上！`,2600);fx(t,'🎣','#3d8bfd');const b=[...a];b[2]=p;return fn.apply(this,b);}
  const s6=t&&t!==p&&t.scr&&t.scr.h&&t.scr.h.h06?[icnt(t),t.money]:null;const r=fn.apply(this,a);if(s6){const chk=()=>{if(icnt(t)<s6[0]||t.money<s6[1])trig06(t);};if(r&&r.then)r.then(chk);else chk();}return r;};}
try{const _ai=applyItem;applyItem=function(p,k,t,extra){return wrapUse(_ai).apply(this,[p,k,t,extra]);};}catch(e){}
try{const _as=applySkill;applySkill=function(p,t,ov){const f=function(p2,t2,ov2){return _as.call(this,p2,t2,ov2);};
  if(t&&t!==p&&t.scr&&t.scr.h&&t.scr.h.h26){delete t.scr.h.h26;log(`🎣 ${t.name} 眾人皆醉我獨醒：把技能反彈給 ${p.name}！`);toast(`🎣 漁父：${t.name} 把技能反彈回 ${p.name} 身上！`,2600);return _as.call(this,p,p,ov);}
  const s6=t&&t!==p&&t.scr&&t.scr.h&&t.scr.h.h06?[icnt(t),t.money]:null;const r=f(p,t,ov);if(s6){if(icnt(t)<s6[0]||t.money<s6[1])trig06(t);}return r;};}catch(e){}
/* 22 長恨歌：買地／蓋房 */
function chk22(q){G.players.forEach(h=>{if(h===q||!h.scr||h.scr.t22!==q.idx)return;delete h.scr.t22;const v=pay(q,2000,h);fx(h,'+'+fmt(v),'#1f9d55');log(`💔 此恨綿綿：${q.name} 買地蓋房，付給 ${h.name} ${fmt(v)} 兩`);toast(`💔 長恨歌：${q.name} 付 ${h.name} ${fmt(v)} 兩`,2400);});}
try{const _lc=landCell;landCell=async function(p,c){const o0=c&&c.owner;const r=await _lc.apply(this,arguments);try{if(c&&o0==null&&c.owner===p.idx)chk22(p);}catch(e){}return r;};}catch(e){}
try{const _bh=buildHouse;buildHouse=async function(p,c){const l0=c&&c.level;const r=await _bh.apply(this,arguments);try{if(c&&c.level>l0)chk22(p);}catch(e){}return r;};}catch(e){}
/* 回合 */
try{const _rs=roundStart;roundStart=async function(){const r=await _rs.apply(this,arguments);try{if(G&&!G.client)G.players.forEach(p=>{const e=holds(p,'34');if(e&&G.round>e.r0&&(e.acc||0)<10000){e.acc=Math.min(10000,(e.acc||0)+2000);}});}catch(e){}return r;};}catch(e){}
try{const _pt=playTurn;playTurn=async function(){const p=curP();let hid=0;
  try{if(p&&!G.client){const s=S(p);
    if(s.regen>0){s.regen--;heal(p,1);log(`🍂 ${p.name} 隨意春芳歇：生命 +1${s.regen?`（還有 ${s.regen} 回合）`:''}`);}
    if(s.y49&&G.round>s.y49.r){const v=s.y49.sum*2;delete s.y49;if(v>0){p.money+=v;fx(p,'🏯+'+fmt(v),'#1f9d55');log(`🏯 ${p.name} 後天下之樂而樂：上回合付出的錢加倍還你 ${fmt(v)} 兩`);toast(`🏯 岳陽樓記：${p.name} 拿回 ${fmt(v)} 兩`,2400);await sleep(500);}}
    if(in34(p)&&p.items&&p.items.rooster>0){hid=p.items.rooster;p.items.rooster=0;}}}catch(e){}
  try{return await _pt.apply(this,arguments);}finally{if(hid)p.items.rooster=(p.items.rooster||0)+hid;}};}catch(e){}
function block34(p){if(in34(p)&&p.t){p.t.blocked=true;p.t.skillBlocked=true;p.t.b34=1;toast(`🀄 ${p.name} 韜光養晦中：這回合不能用技能和道具`,2000);}}
try{const _ht=humanTurn;humanTurn=async function(p){block34(p);return _ht.apply(this,arguments);};}catch(e){}
try{const _ct=cpuTurn;cpuTurn=async function(p){try{const s=S(p);for(let i=s.hold.length-1;i>=0;i--){if(cpuWant(p,s.hold[i])){await useHeld(p,i);await sleep(400);}}}catch(e){console.error(e);}block34(p);return _ct.apply(this,arguments);};}catch(e){}
try{const _oi=openItems;openItems=async function(p){if(p&&p.t&&p.t.b34&&in34(p))return modal({title:'🀄 韜光養晦中',html:'<div style="text-align:center">留著《晉書・宣帝紀》的時候不能用道具和技能。<br><small>到留存欄使用它，下回合就能恢復</small></div>',buttons:[{t:'好',v:1}]});return _oi.apply(this,arguments);};}catch(e){}
/* 動作：📜 書卷 */
try{const _da=doAct;doAct=async function(p,a){if(a!=='scroll')return _da.apply(this,arguments);
  if(!G||G.phase!=='action'||G.uiBusy||curP()!==p)return;G.uiBusy=true;try{await openScroll(p);}finally{G.uiBusy=false;if(G.phase==='action')renderPanel();}};}catch(e){}

/* ---------- 面板 ---------- */
function badges(p){const s=p.scr;if(!s)return [];const b=[],h=s.h||{};
  if(h.h04)b.push('🦺 路見不平');if(h.h06)b.push('🐑 亡羊補牢');if(h.h07)b.push('🐦 答對+200');if(h.h10)b.push('🐉 畫龍點睛');if(h.h11)b.push('🐇 守株待兔');if(h.h12)b.push('🍬 苦盡甘來');
  if(h.h23)b.push(`📖 溫故知新×${h.h23}`);if(h.h26)b.push('🎣 漁父反彈');if(h.h37)b.push('🪷 愛蓮說');if(h.h43)b.push('🐴 塞翁失馬');if(h.h44)b.push('🗡️ 木蘭代付');
  if(s.f16)b.push('🏔️ 登高');if(s.q27)b.push(`🍎 師說+${300*s.q27}`);if(s.regen>0)b.push(`🍂 回血×${s.regen}`);
  if(G&&s.lan25>=G.round)b.push(`🍶 過路費×1.5（到第${s.lan25}回合）`);if(G&&s.half45>=G.round)b.push(`📉 收入減半（到第${s.half45}回合）`);
  if(G&&s.r19&&s.r19.until>=G.round)b.push('🌊 赤壁分帳');if(s.t22!=null&&G&&G.players[s.t22])b.push(`💔 盯著${G.players[s.t22].name}`);if(s.y49)b.push('🏯 先憂後樂');
  const e=(s.hold||[]).find(x=>x.id==='34');if(e)b.push(`🀄 韜光養晦 ${fmt(e.acc||0)}`);
  if(s.hold&&s.hold.length)b.push(`🗃️ 書卷 ${s.hold.length}/2`);return b;}
const hasWenku=()=>G&&G.nodes&&G.nodes.some(n=>n.type==='wenku');
try{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(!G||!G.players||!isMono())return r;
  G.players.forEach(p=>{const b=badges(p);if(!b.length)return;const d=document.querySelector(`#players .pdet[data-det="${p.idx}"]`);const pc=d&&d.closest('.pc');if(!pc)return;const inf=pc.querySelector('.pinfo');if(!inf)return;
    let bx=inf.querySelector('.badges');if(!bx){bx=document.createElement('div');bx.className='badges';inf.appendChild(bx);}bx.insertAdjacentHTML('beforeend',b.map(x=>`<span class="scrbad">${x}</span>`).join(''));});
  const ac=document.querySelector('#actbox .acts');const p=curP();
  if(ac&&p&&(hasWenku()||(p.scr&&p.scr.hold&&p.scr.hold.length))&&!ac.querySelector('[data-act="scroll"]')){const n=(p.scr&&p.scr.hold||[]).length;ac.classList.add('a4');ac.insertAdjacentHTML('beforeend',`<button class="abtn" data-act="scroll" ${n?'':'disabled'}>📜<span>書卷 ${n}</span></button>`);}
  if(p&&p.t&&p.t.b34){const sb=document.querySelector('#actbox [data-act="skill"]');if(sb)sb.disabled=true;}
}catch(e){console.error(e);}return r;};}catch(e){}
/* 個人資訊 */
try{const _sd=showDetail;showDetail=function(p){const r=_sd.apply(this,arguments);try{const s=p.scr;const g=document.querySelector('#mbox .dgrid > div:last-child');if(g&&(hasWenku()||(s&&(s.hold.length||badges(p).length)))){
  const hold=s&&s.hold&&s.hold.length?`<div class="scrhold">${s.hold.map(e=>face(CM[e.id],{sm:1,acc:e.id==='34'?e.acc:null})).join('')}</div>`:'<div style="opacity:.6;font-size:13px">留存欄是空的</div>';
  const b=badges(p).filter(x=>!/^🗃️/.test(x));
  g.insertAdjacentHTML('beforeend',`<div class="dbox dscr"><div class="dsec">📜 書卷（留存 ${s?s.hold.length:0} / 2）</div>${hold}${b.length?`<div class="badges" style="margin-top:6px">${b.map(x=>`<span>${x}</span>`).join('')}</div>`:''}<div style="font-size:12px;opacity:.65;margin-top:4px">這局答對 ${s?s.qok||0:0} 題</div></div>`);}}catch(e){console.error(e);}return r;};}catch(e){}

/* ---------- 連線同步 ---------- */
try{const _wp=wireP;wireP=function(p){const w=_wp.apply(this,arguments);try{w.SC=p.scr||null;}catch(e){}return w;};}catch(e){}
try{const _as2=applySt;applySt=function(m){const r=_as2.apply(this,arguments);try{(m.P||[]).forEach((w,i)=>{const p=G.players[i];if(p&&w&&'SC' in w)p.scr=w.SC;});if(m.BO)G.barOwn=m.BO;renderPanel();}catch(e){}return r;};}catch(e){}
try{const _ns=netSend;netSend=function(o){try{if(o&&o.t==='st'&&G)o.BO=G.barOwn||{};}catch(e){}return _ns.apply(this,arguments);};}catch(e){}

/* ---------- 一局結束：角色勝場紀錄 ---------- */
try{const _sr=showResults;showResults=function(){
  try{let net=false;try{net=typeof NET==='object'&&!!NET.role;}catch(e){}if(G&&net&&!G.__scrNet&&isMono()&&!G.story){G.__scrNet=1;const me=G.players.find(meOf);if(me&&me.char){const d=ld();d.net=d.net||{};d.net[me.char.id]=(d.net[me.char.id]||0)+1;sv(d);}}}catch(e){}
  try{if(G&&!G.__scrCounted&&!G.story&&!G.__taint&&isMono()){G.__scrCounted=1;const rk=G.players.slice().sort((a,b)=>total(b)-total(a));const w=rk[0];
    if(w&&meOf(w)&&G.players.length>=3&&!G.__ccheat&&w.char){const d=ld();const before=C.filter(c=>unlocked(c,d)).map(c=>c.id);d.win[w.char.id]=(d.win[w.char.id]||0)+1;sv(d);
      const nw=C.filter(c=>unlocked(c,d)&&!before.includes(c.id));if(nw.length)setTimeout(()=>toast(`📜 解鎖新書卷：${nw.map(dispName).join('、')}（文庫抽得到了）`,3600),2600);}}}catch(e){console.error(e);}
  return _sr.apply(this,arguments);};}catch(e){}



/* ================= 👻 詩鬼 李賀 ================= */
try{if(typeof CHARS!=='undefined'&&!CHARS.find(c=>c.id==='lihe')){
  AV.lihe=()=>person({skin:'#f7e6d6',hair:'#1f1c26',
    back:`<path d="M27 40 Q15 50 11 72" stroke="#1f1f2a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M73 40 Q85 50 89 72" stroke="#1f1f2a" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    brow:`<path d="M32 52 Q41 47.5 50 51 Q59 47.5 68 52" stroke="#2a2030" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    mouth:`<path d="M46.5 74.5 Q50 76.5 53.5 74.5" stroke="#a0522d" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    hat:`<path d="M23 45 Q22 13 50 11 Q78 13 77 45 Q50 35 23 45Z" fill="#1f1f2a"/><path d="M36 14 Q50 4 64 14" stroke="#3a3a4e" stroke-width="3" fill="none"/><path d="M24 41 Q50 32 76 41" stroke="#3b3f5c" stroke-width="4" fill="none"/>`,
    front:`<path d="M34 67 Q39.5 69.5 45 67 M55 67 Q60.5 69.5 66 67" stroke="#cdb0cf" stroke-width="1.6" fill="none"/><g transform="translate(83 88)"><path d="M-9 -6 Q0 -11 9 -6 L11 8 Q0 14 -11 8Z" fill="#c0392b" stroke="#f1c40f" stroke-width="1.6"/><path d="M-8 -6 Q0 -1 8 -6" stroke="#f1c40f" stroke-width="1.6" fill="none"/><circle cx="0" cy="3" r="2.8" fill="none" stroke="#f1c40f" stroke-width="1.3"/><path d="M-3 -9 Q0 -14 3 -9" stroke="#f1c40f" stroke-width="1.4" fill="none"/></g>`});
  SKILLS.jinnang={name:'錦囊',icon:'🎒',desc:'嘔心瀝血寫好句：抽兩張書卷，挑一張使用或收進留存欄'};
  try{SK_ALIAS.jinnang='phone';}catch(e){}
  CHARS.push({id:'lihe',name:'李賀',ttl:'詩鬼',move:7,hp:9,money:14000,skill:3,sk:'jinnang',hidden:'h7',intro:'唐朝詩人，字長吉，被稱為「詩鬼」。年輕時常騎著瘦驢、背著錦囊出門，想到好句子就寫下來丟進錦囊，回家再整理成詩；母親心疼地說：「是兒要當嘔出心乃已爾！」只活了 27 歲，詩風奇特瑰麗。'});
  try{if(window.COS_API&&COS_API.COS)COS_API.COS.lihe={dy:0,sty:'yuan',robe:'#4a4f6a',edge:'#2a2e44',belt:'#8a2a3a',plate:'#c9a04a',shoe:'#22243a',sl:'n',r:'scroll'};}catch(e){}
}}catch(e){console.error(e);}
async function jinnang(p){const a=drawId(),b=drawId([a]);record(p,a);if(b!==a)record(p,b);const A=CM[a],B=CM[b];let pickId;
  log(`🎒 ${p.name} 打開錦囊，抽到「${dispName(A)}」和「${dispName(B)}」`);
  if(p.cpu){const sc=c=>RAR[c.r].w*-1+(c.ty==='now'?0:.5);pickId=sc(A)<=sc(B)?a:b;showEffect({icon:'🎒',kind:`🎒 ${p.name}・錦囊`,title:`挑了「${dispName(CM[pickId])}」`,text:`抽到 ${dispName(A)}、${dispName(B)}`,color:'#a35bff',user:p});await sleep(1800);}
  else{try{sfx.good();}catch(e){}const v=await modal({title:'🎒 錦囊：兩張書卷挑一張',cls:'wide',html:`<div class="scrhold">${[A,B].map(c=>`<div class="hc">${face(c,{flip:1})}<button class="btn" data-v="${c.id}">✅ 選這張</button></div>`).join('')}</div>`,buttons:[]});pickId=CM[v]?v:a;}
  await take(p,CM[pickId],0);renderAll();}
try{const _as3=applySkill;applySkill=function(p,t,ov){const K=ov&&ov.k||p.char.sk;const r=_as3.apply(this,arguments);if(K==='jinnang'&&!p.__jn){setTimeout(()=>{jinnang(p).catch(e=>console.error(e));},1200);}return r;};}catch(e){}
try{const _os=openSkill;openSkill=async function(p){if(!p||p.char.sk!=='jinnang')return _os.apply(this,arguments);const sk=SKILLS.jinnang;
  const ok=await ask(p,`${sk.icon} 技能「${sk.name}」`,`<div style="text-align:center">${sk.desc}<br><small>剩餘 ${p.skill} 次，每回合只能使用 1 次</small></div>`,'發動！','取消');if(!ok)return;
  p.__jn=1;try{applySkill(p,null,null);}finally{delete p.__jn;}await sleep(1300);await jinnang(p);};}catch(e){}
try{const _ct2=cpuTurn;cpuTurn=async function(p){let lock=false;try{if(p&&p.char.sk==='jinnang'&&p.skill>0&&!p.t.skillBlocked&&!in34(p)&&Math.random()<.6){p.__jn=1;try{applySkill(p,null,null);}finally{delete p.__jn;}await sleep(1300);await jinnang(p);lock=!p.t.skillBlocked;if(lock)p.t.skillBlocked=true;}}catch(e){console.error(e);}
  try{return await _ct2.apply(this,arguments);}finally{if(lock&&p.t)p.t.skillBlocked=false;}};}catch(e){}


/* ================= 介面小修正 ================= */
/* 拖曳／捲動地圖時，6 秒內不要自動把畫面拉回目前玩家 */
(function(){const w=document.getElementById('boardWrap');if(!w)return;const hold=()=>{try{if(typeof G==='object'&&G)G.noFollowUntil=Date.now()+6000;}catch(e){}};
  ['touchstart','touchmove','wheel','pointerdown'].forEach(t=>w.addEventListener(t,hold,{passive:true}));
  w.addEventListener('pointermove',e=>{if(e.buttons)hold();},{passive:true});})();
/* 「答對／答錯」大卡片出現時：第一下點擊或按鍵只用來關掉它，不會按到下面的題目或按鈕 */
(function(){let SW=0;const pop=()=>document.querySelector('.ansPop');const kill=()=>document.querySelectorAll('.ansPop').forEach(x=>x.remove());
  window.addEventListener('pointerdown',e=>{if(!pop())return;e.preventDefault();e.stopImmediatePropagation();kill();SW=Date.now();},true);
  window.addEventListener('touchstart',e=>{if(!pop()&&Date.now()-SW>600)return;SW=Date.now();kill();},{capture:true,passive:true});
  ['click','pointerup','mouseup','touchend'].forEach(t=>window.addEventListener(t,e=>{if(Date.now()-SW<500){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();}},{capture:true,passive:false}));
  window.addEventListener('keydown',e=>{if(!pop())return;e.preventDefault();e.stopImmediatePropagation();kill();},true);})();
/* 跳出新視窗時，先把還停在畫面上的事件卡片收掉，避免好幾層疊在一起 */
try{const _lm=localModal;localModal=function(){try{const e=document.getElementById('efx');if(e&&e.classList.contains('on')&&typeof efxClose==='function')efxClose();}catch(_){}return _lm.apply(this,arguments);};}catch(e){}

/* ================= 📚 圖鑑：書卷集・成語解釋 ================= */
/* 成語卡：意思、出處、典故 */
const IDM={
 '01':['本來是壞事，反而因此得到好處。','《史記・管晏列傳》：「其為政也，善因禍而為福，轉敗而為功。」','管仲治理齊國，很會把危機變成轉機。後來大家就用「因禍得福」形容壞事變好事。'],
 '02':['在別人最需要的時候給予幫助。','宋・范成大〈大雪送炭與芥隱〉：「不是雪中須送炭，聊裝風景要詩來。」','下大雪時最需要的是取暖的炭，不是漂亮的風景。所以「雪中送炭」比「錦上添花」更難得。'],
 '03':['在美好的事物上再加上美好的東西。','宋・王安石〈即事〉：「嘉招欲覆杯中淥，麗唱仍添錦上花。」','錦本來就是華美的絲織品，再繡上花朵就更漂亮了。常和「雪中送炭」對比使用。'],
 '04':['在路上看到不公平的事，就出手幫忙。常說「路見不平，拔刀相助」。','《水滸傳》中常用；明・湯顯祖《紫釵記》作「拔刀相濟」。','《水滸傳》裡的魯智深聽說金老漢父女被惡霸鎮關西欺負，三拳打倒惡霸，是最有名的「路見不平」。'],
 '05':['意外得到的一大筆錢財。','俗語「人無橫財不富，馬無夜草不肥」。','「橫財」指不是靠正常工作得來的錢。遊戲裡天上掉下來的銀兩，正是「天降橫財」！'],
 '06':['羊跑掉了才修補羊圈，還不算太晚。比喻出錯後趕快補救。','《戰國策・楚策四》：「見兔而顧犬，未為晚也；亡羊而補牢，未為遲也。」','楚國大臣莊辛勸楚襄王不要只顧玩樂，楚王不聽，後來國都被秦國攻破。楚王後悔，莊辛就用這句話鼓勵他現在改還來得及。'],
 '07':['一個行動同時達到兩個目的。','英文俗語 kill two birds with one stone；中文意思相近的成語是「一箭雙鵰」（《北史・長孫晟傳》）。','北周的長孫晟箭術高明，看到兩隻鵰在空中搶肉，一箭射出，兩隻鵰一起掉下來。'],
 '08':['自己不出力，只享受別人努力的成果。','清・葉廷琯《鷗陂漁話・葛蒼公傳》：「欲使他人幹事，彼坐享其成，必誤公事。」','這是一句帶點批評的成語。在遊戲裡，坐著收租就是「坐享其成」！'],
 '09':['把老虎放回山林。比喻放走敵人，留下後患。','《三國志・蜀書・劉巴傳》裴松之注引《零陵先賢傳》：「若使備討張魯，是放虎於山林也。」','劉璋想請劉備去打張魯，劉巴勸他：劉備是英雄，讓他帶兵就像把老虎放回山林。劉璋不聽，後來益州果然被劉備拿下。'],
 '10':['畫龍時最後點上眼睛。比喻在關鍵地方加上一筆，讓整體更生動。','唐・張彥遠《歷代名畫記》','南朝畫家張僧繇在金陵安樂寺畫了四條龍，都不畫眼睛，說點了就會飛走。大家不信，他點了兩條，那兩條龍就破壁飛上天了。'],
 '11':['守在樹樁旁等兔子撞上來。比喻死守舊經驗，不知變通；也指想不勞而獲。','《韓非子・五蠹》','宋國有個農夫，看到兔子撞上樹樁死了，就放下鋤頭天天守著樹樁，結果再也沒等到兔子，田也荒了。'],
 '12':['辛苦的日子過去了，美好的日子就來了。','古代俗語：苦味吃完了，甜味就跟著來。','橄欖剛吃很苦澀，嚼久了卻回甘，古人叫它「諫果」，就像先苦後甜的道理。'],
 '13':['後來的人超越先前的人。','《史記・汲鄭列傳》：「陛下用群臣如積薪耳，後來者居上。」','汲黯不滿漢武帝重用後進的新人，說皇上用人就像堆柴火，後放的反而堆在最上面。原本是抱怨，現在多用來稱讚後輩超越前輩。'],
 '14':['壞運到了盡頭，好運就會來。','源自《周易》的「否」卦和「泰」卦。','「否」是閉塞不通的壞運，「泰」是通達的好運。古人相信事情壞到極點就會轉好，所以說「否極泰來」。'],
 '15':['你送我桃子，我回送你李子。比喻彼此友好往來、互相回報。','《詩經・大雅・抑》：「投我以桃，報之以李。」','這句詩教人做人要懂得禮尚往來，別人對你好，你也要真心回報。'],
};
/* 篇章小介紹 */
const TV={
 '16':'杜甫晚年在夔州寫的七律，「無邊落木蕭蕭下，不盡長江滾滾來」被稱為古今七律第一。',
 '17':'李清照的詞，寫少女划船遊玩、「爭渡，爭渡，驚起一灘鷗鷺」的歡樂畫面。',
 '18':'王維的山水詩，「明月松間照，清泉石上流」，畫面安靜又清新，有「詩中有畫」之稱。',
 '19':'蘇軾被貶黃州時遊赤壁所寫，主客問答中說出「物與我皆無盡也」的豁達。',
 '20':'李白描寫入蜀山路艱險的名篇，開頭就是「噫吁嚱，危乎高哉！蜀道之難，難於上青天」。',
 '21':'陶淵明描寫漁人誤入與世隔絕的桃花源，「世外桃源」就是從這裡來的。',
 '22':'白居易寫唐玄宗和楊貴妃故事的長篇敘事詩，結尾「此恨綿綿無絕期」。',
 '23':'《論語・為政》記載孔子說「溫故而知新，可以為師矣」，複習舊的也能得到新體會。',
 '24':'相傳是諸葛亮再次北伐前寫給後主劉禪的表文，「鞠躬盡瘁，死而後已」出自這裡。',
 '25':'王羲之和朋友在蘭亭「曲水流觴」、飲酒賦詩，寫下這篇序，書法被稱為「天下第一行書」。',
 '26':'屈原被放逐後和漁父的對話，「舉世皆濁我獨清，眾人皆醉我獨醒」。',
 '27':'韓愈寫給學生李蟠的文章，「師者，所以傳道、受業、解惑也」。',
 '28':'《莊子》第一篇，大鵬鳥「摶扶搖而上者九萬里」，講真正自由自在的境界。',
 '29':'國學常識：經、史、子、集是古代圖書的四大分類，《四庫全書》就是這樣分的。',
 '30':'Break a leg! 是英文祝表演者「演出順利」的話，表演前說，不是真的要你摔斷腿喔！',
 '31':'哥倫布航海時記錄的日誌，寫下第一次看到美洲新大陸的經過。',
 '32':'亞里斯多德討論悲劇與詩的著作，提出悲劇能讓觀眾得到「淨化」。',
 '33':'凱撒親自寫的戰爭紀錄，記載他征服高盧（今天的法國一帶）的經過。',
 '34':'《晉書》記載司馬懿生平的本紀，他善於隱忍等待，最後奠定晉朝基業。',
 '35':'松尾芭蕉在幻住庵暫住時寫的俳文，寫隱居山中、暫寄此身的心情。',
 '36':'一休和尚的詩集，「狂雲」是他的號，詩風自由不受拘束。',
 '37':'周敦頤以蓮花比喻君子，「出淤泥而不染，濯清漣而不妖」。',
 '38':'歐陽脩的故事：神射手陳堯咨遇到倒油的老翁，老翁說「無他，但手熟爾」。',
 '39':'魯迅的小說，窮讀書人孔乙己愛面子，被說偷書還辯稱「竊書不能算偷」。',
 '40':'朱自清回憶父親在車站爬月臺買橘子的背影，寫出深深的父愛。',
 '41':'徐志摩離開劍橋時寫的新詩，「輕輕的我走了，正如我輕輕的來」。',
 '42':'柳宗元〈永州八記〉第一篇，登上西山後「心凝形釋，與萬化冥合」。',
 '43':'《淮南子》的故事：塞翁的馬跑了，大家來安慰，他卻說「焉知非福」。',
 '44':'北朝民歌，木蘭女扮男裝替父從軍，「雄兔腳撲朔，雌兔眼迷離」。',
 '45':'王安石寫神童方仲永，因為沒有繼續學習，最後「泯然眾人矣」。',
 '46':'歐陽脩在滁州寫的散文，「醉翁之意不在酒，在乎山水之間也」。',
 '47':'顧炎武《日知錄》的文章，強調「禮義廉恥，國之四維」。',
 '48':'《荀子》第一篇，「青，取之於藍，而青於藍」「積土成山，風雨興焉」。',
 '49':'范仲淹為岳陽樓寫的記，「先天下之憂而憂，後天下之樂而樂」。',
 '50':'李密寫給晉武帝的表文，因為要奉養祖母而推辭做官，「烏鳥私情，願乞終養」。',
 '51':'梁實秋的散文集，寫在重慶「雅舍」的生活，隨遇而安又幽默。',
 '52':'《孟子・告子上》，「魚，我所欲也；熊掌，亦我所欲也。二者不可得兼，舍魚而取熊掌者也」。',
 '53':'《史記・項羽本紀》的名場面，「項莊舞劍，意在沛公」。',
 '54':'賴和的小說，寫日治時期菜販秦得參被警察欺壓的不公平，臺灣新文學的代表作。',
 '55':'連橫為《臺灣通史》寫的序，「篳路藍縷，以啟山林」說先民開墾臺灣的辛苦。',
 '56':'劉禹錫的短文，「山不在高，有仙則名」「斯是陋室，惟吾德馨」。',
 '57':'李賀的組詩，借馬寫懷才不遇，「何當金絡腦，快走踏清秋」。',
};
let SFT='all';
const GRPS={all:['📜 全部',()=>true],idm:['🀄 成語',c=>+c.id<=15],ch:['🎭 角色',c=>(+c.id>=16&&+c.id<=36)||c.id==='57'],cls:['📖 名篇',c=>+c.id>=37&&+c.id<=56]};
function backHTML(c,t){return `<div class="scrd sm lockb"><div class="scrd-in" style="transform:none"><div class="scrd-b" style="flex-direction:column;font-size:40px;gap:6px;text-align:center;padding:8px"><span>🔒</span><span style="font-size:12px;color:#fff3dc;line-height:1.4;font-weight:700">No.${c.id}<br>${esc(t)}</span></div></div></div>`;}
const css2=document.createElement('style');css2.textContent=`
.scx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(156px,1fr));gap:12px 8px;justify-items:center}
.scx-it{position:relative;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;animation:cdxIn .35s ease both}
.scx-it .scx-n{font-size:12px;font-weight:900;color:#7a5a3a}
.scx-it .scx-c{position:absolute;top:-6px;right:-4px;background:#a64b23;color:#fff;border-radius:10px;font-size:11px;font-weight:900;padding:0 6px;z-index:2}
.scx-it.nogot .scrd-f{filter:grayscale(.9);opacity:.55}
.scx-it.nogot::after{content:'還沒取得';position:absolute;top:40%;left:50%;transform:translate(-50%,-50%) rotate(-8deg);background:#fff8;border:2px dashed #a0784a;color:#7a4a1c;font-weight:900;font-size:13px;padding:2px 8px;border-radius:8px}
@media(max-width:560px){.scx-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 6px}.scx-grid .scrd.sm{width:100%;max-width:152px;height:auto;aspect-ratio:152/238}.scx-grid .scrd.sm .sic{font-size:36px}.scx-grid .scrd.sm .sef{font-size:10px}.scx-grid .scrd.sm .snm{font-size:13px}.scx-it{width:100%}}
.scx-nav span{white-space:nowrap}.scx-cw{position:relative;margin:0 34px}.scx-ar{position:absolute;top:50%;transform:translateY(-50%);z-index:3;border:0;background:none;padding:6px 0;cursor:pointer;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));transition:transform .12s}.scx-ar.l{left:-46px}.scx-ar.r{right:-46px}.scx-ar.r svg{transform:scaleX(-1)}.scx-ar:active{transform:translateY(-50%) scale(.9)}@media(max-width:560px){.scx-ar.l{left:-40px}.scx-ar.r{right:-40px}}#mbox:has(.scx-dt) .mbtns{flex-wrap:nowrap;gap:6px}#mbox:has(.scx-dt) .mbtns .btn{padding:8px 14px;font-size:15px;min-width:0}
.scx-nav{display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:8px;font-size:12.5px;color:#7a5a3a}
.scx-sum{text-align:center;font-size:14px;color:#7a5a3a;margin:-6px 0 10px}
.scx-dt{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;justify-content:center}
.scx-dt .scx-tx{flex:1;min-width:220px;max-width:340px;font-size:14.5px;line-height:1.7}
.scx-dt .scx-tx h4{margin:6px 0 2px;color:#a64b23;font-size:15px}
.idm-sec{margin:4px 0 14px}.idm-sec>h3{margin:4px 0 8px;color:#7a2410;font-size:18px}
.idm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
.idm{background:#fffaf0;border:2.5px solid #e3c78f;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.65}
.idm .idm-t{font-size:19px;font-weight:900;color:#7a2410;display:flex;align-items:center;gap:6px;margin-bottom:2px}
.idm .idm-t small{font-size:12px;font-weight:700;color:#a0784a;margin-left:auto}
.idm .idm-l{display:inline-block;font-size:12px;font-weight:900;color:#fff;background:#a0784a;border-radius:6px;padding:0 6px;margin-right:4px}
.idm .idm-l.y{background:#3f7d4a}.idm .idm-l.z{background:#6a3f80}
.idm.lk{opacity:.55;filter:grayscale(.6)}
.cdx-tabs{flex-wrap:wrap}.cdx-tabs button{padding:7px 18px!important}
@media(max-width:560px){.cdx-tabs{gap:5px}.cdx-tabs button{padding:5px 10px!important;font-size:14px!important}}
.idm-q{display:flex;justify-content:center;margin:-4px 0 12px}.idm-q input{font:inherit;font-size:15px;padding:6px 14px;border-radius:99px;border:2.5px solid #e3cfa6;width:min(320px,80vw)}
`;document.head.appendChild(css2);
function scxRender(box){const d=ld();const L=C.filter(GRPS[SFT][1]);const got=c=>!!d.got[c.id]||+c.id<=15;
  const cnt=k=>{const X=C.filter(GRPS[k][1]);return `${X.filter(got).length}/${X.length}`;};
  box.innerHTML=`<div class="scx-sum">📜 已收集 <b>${C.filter(got).length}</b> / ${C.length} 張・可以抽到 ${C.filter(c=>unlocked(c,d)).length} 張・在文庫抽過 ${d.draws||0} 次</div>
   <div class="cdx-wrap"><div class="cdx-bm">${Object.keys(GRPS).map(k=>`<button data-k="${k}" class="${SFT===k?'on':''}">${GRPS[k][0]} ${cnt(k)}</button>`).join('')}</div>
   <div class="cdx-frame"><span class="cdx-cn a">❖</span><span class="cdx-cn b">❖</span><span class="cdx-cn c">❖</span><span class="cdx-cn d">❖</span>
   <div class="scx-grid">${L.map(c=>{const u=unlocked(c,d),g=got(c);return `<div class="scx-it ${u&&!g?'nogot':''}" data-sid="${c.id}">${g&&d.got[c.id]>1?`<span class="scx-c">×${d.got[c.id]}</span>`:''}${u||g?face(c,{sm:1}):backHTML(c,unlockOf(c).t)}</div>`;}).join('')}</div></div></div>`;
  box.querySelectorAll('.cdx-bm [data-k]').forEach(b=>b.onclick=()=>{try{sfx.click();}catch(e){}SFT=b.dataset.k;scxRender(box);});
  box.querySelectorAll('[data-sid]').forEach(el=>el.onclick=()=>{try{sfx.click();}catch(e){}scxShow(el.dataset.sid);});}
let SCXL=null;
const ARW='<svg viewBox="0 0 60 40" width="58" height="40"><path d="M4 20 L24 3 L24 13 L57 12 L57 28 L24 27 L24 37 Z" fill="#e5394b" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
async function scxShow(id){const L=SCXL||C.filter(GRPS[SFT][1]);SCXL=null;const c=CM[id],d=ld(),u=unlocked(c,d),g=d.got[id]||0,U=unlockOf(c),pr=U.p?U.p():null,base=+id<=15;
  const I=IDM[id];const tx=I?`<h4>💡 意思</h4>${esc(I[0])}<h4>📜 出處</h4>${esc(I[1])}<h4>📖 典故</h4>${esc(I[2])}`:`<h4>📖 關於這篇</h4>${esc(TV[id]||'')}`;
  const i=Math.max(0,L.findIndex(x=>x.id===id)),n=L.length;
  const v=await modal({local:true,cls:'wide',title:`📜 No.${c.id} ${u||g?esc(dispName(c)):'？？？'}`,html:`<div class="scx-dt"><div class="scx-cw"><button class="scx-ar l" data-v="p" aria-label="上一張">${ARW}</button>${u||g?face(c,{flip:1}):backHTML(c,U.t)}<button class="scx-ar r" data-v="n" aria-label="下一張">${ARW}</button></div><div class="scx-tx">${u||g?tx:''}
   <h4>🔓 取得方式</h4>${esc(U.t)}${pr&&!u?`（目前 ${pr[0]} / ${pr[1]}）`:''}<br>${g?`✅ 已取得，在文庫抽到過 ${g} 次`:base?'✅ 已開啟（在 📚 文庫可以抽到）':u?'⏳ 已經可以在 📚 文庫抽到，還沒取得':'🔒 還沒解鎖'}
   <h4>🎲 稀有度</h4>${RAR[c.r].t}（抽中機率：N 6、R 4、SR 2、SSR 1）</div></div><div class="scx-nav"><span>${GRPS[SFT][0]}　${i+1} / ${n}</span><span>點兩邊箭頭、A／D 或左右滑動翻頁</span></div>`,
   buttons:[{t:'關閉',v:'x',cls:'sec'}]});
  if(v==='p'||v==='n'){try{sfx.click();}catch(e){}const nx=L[(i+(v==='n'?1:-1)+n)%n];SCXL=L;setTimeout(()=>scxShow(nx.id),30);}}
/* 翻頁：A／D、左右方向鍵、左右滑 */
const scxOpen=()=>{const m=document.getElementById('modal');return m&&m.classList.contains('on')&&document.querySelector('#mbox .scx-dt');};
document.addEventListener('keydown',e=>{if(!scxOpen()||e.repeat)return;const k=e.key;let v=null;if(k==='a'||k==='A'||k==='ArrowLeft')v='p';else if(k==='d'||k==='D'||k==='ArrowRight')v='n';if(!v)return;e.preventDefault();e.stopImmediatePropagation();try{MR&&MR(v);}catch(_){}},true);
let SW=null;document.addEventListener('touchstart',e=>{if(!scxOpen()||!e.target.closest('#mbox'))return;const t=e.touches[0];SW=[t.clientX,t.clientY];},{passive:true});
document.addEventListener('touchend',e=>{if(!SW||!scxOpen())return;const t=e.changedTouches[0],dx=t.clientX-SW[0],dy=t.clientY-SW[1];SW=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){try{MR&&MR(dx<0?'n':'p');}catch(_){}}},{passive:true});
/* 成語解釋 */
let IQ='';
function idmRender(box){const d=ld();const J=window.JI36||{},SG=window.SGEV||[];
  const sec=(t,sub,items)=>items.length?`<div class="idm-sec"><h3>${t} <small style="font-size:13px;opacity:.65;font-weight:400">${sub}</small></h3><div class="idm-grid">${items.join('')}</div></div>`:'';
  const hit=(...a)=>!IQ||a.join(' ').includes(IQ);
  const A=C.filter(c=>+c.id<=15&&hit(c.n,...IDM[c.id])).map(c=>{const I=IDM[c.id];return `<div class="idm"><div class="idm-t">${c.ic} ${esc(c.n)}<small>書卷 No.${c.id}</small></div><span class="idm-l y">意思</span>${esc(I[0])}<br><span class="idm-l">出處</span>${esc(I[1])}<br><span class="idm-l z">典故</span>${esc(I[2])}</div>`;});
  const B=Object.keys(J).sort((a,b)=>J[a][0]-J[b][0]).filter(k=>hit(k,J[k][1],J[k][2])).map(k=>`<div class="idm"><div class="idm-t">⚔️ ${esc(k)}<small>第 ${J[k][0]} 計</small></div><span class="idm-l y">意思</span>${J[k][1]}<br><span class="idm-l z">典故</span>${esc(J[k][2])}</div>`);
  const S2=SG.filter(e=>hit(e.t,e.st||'',e.kw||'')).map(e=>`<div class="idm"><div class="idm-t">${e.i} ${esc(e.t)}<small>三國事件</small></div>${e.st?`<span class="idm-l z">典故</span>${esc(e.st)}<br>`:''}${e.kw?`<span class="idm-l">出處</span>${esc(e.kw)}`:''}</div>`);
  box.innerHTML=`<div class="idm-q"><input id="idmQ" placeholder="🔍 搜尋成語、人物、出處⋯⋯" value="${esc(IQ)}"></div>
   ${sec('🀄 書卷成語卡','開局就有的 15 張成語卡',A)}${sec('⚔️ 三十六計','遊戲裡的計策道具，也是兵法成語',B)}${sec('📖 三國事件','說書亭講的《三國演義》故事與成語',S2)}
   ${!A.length&&!B.length&&!S2.length?'<div style="text-align:center;opacity:.6;padding:20px">找不到相關的成語</div>':''}`;
  const q=box.querySelector('#idmQ');q.oninput=()=>{IQ=q.value.trim();const pos=q.selectionStart;idmRender(box);const q2=box.querySelector('#idmQ');q2.focus();try{q2.setSelectionRange(pos,pos);}catch(e){}};}
window.SCR_UI={render:(box,tab)=>tab==='idiom'?idmRender(box):scxRender(box),show:scxShow,IDM,TV};

window.SCR={C,CM,RAR,TY,face,ld,sv,unlocked,unlockOf,pool,drawAt,take,run,qOpts,cpuQ,qOk,tollPay,passBar,onBarrier,badges,S,dispName,isIdiom};
})();
