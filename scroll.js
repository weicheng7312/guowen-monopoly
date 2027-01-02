/* ================================================================
   國文大富翁・📜 書卷系統（📚 文庫地形、61 張書卷）（兩版共用）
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
const TY={now:{n:'立即',i:'⚡',c:'#e8590c'},hang:{n:'配掛',i:'🪝',c:'#2f9e44'},hold:{n:'留存',i:'🗃️',c:'#5f3dc4'}};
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
 /* 16～36、57～61 角色代表作 */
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
 ['58','《聊齋志異》','SR','now','🦊',0,'隨機一位對手被狐仙迷住：你拿走他 1 個道具，他下回合休息','蒲松齡','狐鬼有情','pusongling'],
 ['59','《閱微草堂筆記》','R','now','📖',0,'聽一則狐鬼故事長見識：技能 +1、+3,000 兩','紀昀','姑妄聽之','jiyun'],
 ['60','《老殘遊記》','SR','now','🔔',0,'搖著串鈴四處行醫：擲 1～6 往前走幾格，得到點數 ×250 兩、生命 +點數÷2（無條件捨去，至少 +1）','劉鶚','走方行醫','liue'],
 ['61','《官場現形記》','SSR','now','🎩',0,'免費拿走土地最多的對手一塊地（連房子）；其他對手各送你 500 兩','李寶嘉','官場現形','libaojia'],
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
const pool=()=>{if(window.CUP&&CUP.role==='student'&&CUP.inTable&&CUP.opt&&CUP.opt.scrAll!==false)return C.slice();/* 團體戰：房主設定全部書卷都抽得到 */const d=ld();return C.filter(c=>unlocked(c,d));};
function drawId(ex,minR){const RK=['N','R','SR','SSR'],m=RK.indexOf(minR);let L=pool().filter(c=>!ex||!ex.includes(c.id));if(m>0){const L2=L.filter(c=>RK.indexOf(c.r)>=m);if(L2.length)L=L2;}let t=0;L.forEach(c=>t+=RAR[c.r].w);let r=Math.random()*t;for(const c of L){r-=RAR[c.r].w;if(r<0)return c.id;}return L[0].id;}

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
.scrd{--m1:#c9b48e;--m2:#fff7e2;--m3:#8f7a55;--bg1:#fbf3df;--bg2:#ecdcb8;--ink:#6b5a40;--acc:#b08a4e;--pat:none;width:244px;height:430px;margin:14px auto 16px;perspective:1000px;position:relative;text-align:left;font-family:inherit}
.scrd.R{--m1:#7fb2f0;--m2:#eef6ff;--m3:#3f6fae;--bg1:#f3f8ff;--bg2:#cfe1f8;--ink:#2a5ea8;--acc:#3d8bfd}
.scrd.SR{--m1:#b58cf0;--m2:#f6eeff;--m3:#6a3fb3;--bg1:#faf6ff;--bg2:#e2d2fa;--ink:#5b36a0;--acc:#9b59f0}
.scrd.SSR{--m1:#e8c14a;--m2:#fff6c8;--m3:#a77a00;--bg1:#fffaea;--bg2:#f8e3a0;--ink:#7d5a00;--acc:#d9a400}
.scrd.N{--pat:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M2 22V2h20v16H8V8h8v6' fill='none' stroke='%23b8a27a' stroke-width='1.3' opacity='.28'/></svg>")}
.scrd.R{--pat:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='20'><g fill='none' stroke='%233d8bfd' stroke-width='1' opacity='.2'><path d='M0 20a20 20 0 0 1 40 0M6 20a14 14 0 0 1 28 0M12 20a8 8 0 0 1 16 0'/><path d='M-20 10a20 20 0 0 1 40 0M20 10a20 20 0 0 1 40 0'/></g></svg>")}
.scrd.SR{--pat:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='70' height='46'><g fill='none' stroke='%239b59f0' stroke-width='1.1' opacity='.24'><path d='M8 34q0-8 8-8q2-8 10-6q6-6 12 0q8-1 8 7q6 1 5 7z'/><path d='M22 30q4-4 8 0M34 28q3-3 6 1'/></g></svg>")}
.scrd.SSR{--pat:repeating-conic-gradient(from 0deg at 50% 26%,rgba(255,255,255,.55) 0 6deg,rgba(255,215,90,.15) 6deg 12deg)}
.scrd-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateY(180deg)}
.scrd.flip .scrd-in{animation:scrflip .9s cubic-bezier(.3,1.4,.5,1) both}
@keyframes scrflip{0%{transform:rotateY(0) scale(.85)}55%{transform:rotateY(200deg) scale(1.05)}100%{transform:rotateY(180deg) scale(1)}}
.scrd-b,.scrd-f{position:absolute;inset:0;border-radius:6px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box}
.scrd-b{background:repeating-linear-gradient(45deg,#8a5a2b 0 10px,#7a4c22 10px 20px);border:6px solid #e8c99a;display:flex;align-items:center;justify-content:center;font-size:74px}
.scrd-f{transform:rotateY(180deg);padding:7px;background:linear-gradient(135deg,var(--m3),var(--m1) 18%,var(--m2) 32%,var(--m1) 46%,var(--m3) 60%,var(--m1) 78%,var(--m2) 90%,var(--m1));box-shadow:0 7px 14px rgba(0,0,0,.28)}
.scrd .rod{position:absolute;left:-9px;right:-9px;height:15px;border-radius:8px/7px;background:linear-gradient(to bottom,#3e230c 0,#8c5a2a 14%,#e9bd83 30%,#c48a4c 42%,#8e5826 66%,#5a3512 86%,#2e1a08 100%);z-index:3;box-shadow:0 4px 6px -1px rgba(0,0,0,.45),inset 0 -1px 0 rgba(0,0,0,.35)}
.scrd .rod::before,.scrd .rod::after{content:'';position:absolute;top:-6px;width:17px;height:27px;border-radius:5px;background:repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 5px,rgba(0,0,0,.28) 5px 6px,rgba(255,255,255,.35) 6px 7px,rgba(0,0,0,0) 7px 11px),linear-gradient(to bottom,var(--m3) 0,var(--m1) 30%,#fff 40%,var(--m1) 52%,var(--m3) 100%);box-shadow:0 4px 6px -1px rgba(0,0,0,.45)}
.scrd .rod::before{left:-9px;border-radius:9px 4px 4px 9px/14px 4px 4px 14px;box-shadow:0 4px 6px -1px rgba(0,0,0,.45),inset 4px 0 0 rgba(0,0,0,.22)}.scrd .rod::after{right:-9px;border-radius:4px 9px 9px 4px/4px 14px 14px 4px;box-shadow:0 4px 6px -1px rgba(0,0,0,.45),inset -4px 0 0 rgba(0,0,0,.22)}.scrd .rod.t{top:-10px}.scrd .rod.b{bottom:-10px}
.scrd .pn{position:absolute;inset:7px;border-radius:3px;overflow:hidden;background:var(--pat),radial-gradient(130% 100% at 50% 30%,var(--bg1) 0%,var(--bg2) 100%);box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.12)}
.scrd.SSR .pn::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 20%,rgba(255,120,200,.16) 35%,rgba(120,220,255,.18) 45%,rgba(255,255,140,.2) 55%,transparent 70%)}
.scrd.SSR.flip .pn::before{content:'';position:absolute;inset:-40%;z-index:5;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.85) 50%,transparent 60%);animation:scrshine 1.6s .9s ease-out both;pointer-events:none}
@keyframes scrshine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}
.scrd .in{position:absolute;inset:7px;padding:5px 8px 4px;display:flex;flex-direction:column;z-index:2}
.scrd .top{display:flex;align-items:center;justify-content:space-between;height:20px;font-size:11.5px;font-weight:900;color:var(--ink)}
.scrd .top .no{width:52px}.scrd .top .rr{width:52px;display:flex;justify-content:flex-end}
.scrd .top .rr b{background:linear-gradient(var(--acc),var(--m3));color:#fff;border-radius:7px;padding:0 7px;font-size:11px;box-shadow:0 0 0 1.5px #fff}
.scrd .tim{color:#fff;font-size:11.5px;font-weight:900;border-radius:10px;padding:1px 10px;box-shadow:0 0 0 2px #fff,0 2px 4px rgba(0,0,0,.25);letter-spacing:1px;white-space:nowrap}
.scrd .aw{position:relative;margin-top:4px;border-radius:4px;padding:3px;flex:none;background:linear-gradient(135deg,var(--m3),var(--m2) 35%,var(--m1) 55%,var(--m3));box-shadow:0 2px 5px rgba(0,0,0,.3)}
.scrd .sart{aspect-ratio:200/130;border-radius:2px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}.scrd .sart>svg{display:block;width:100%;height:100%}
.scrd .sic{aspect-ratio:200/130;display:flex;align-items:center;justify-content:center;font-size:64px;background:#fffaf0}
.scrd .aw .cat{position:absolute;left:-2px;top:7px;background:linear-gradient(90deg,#fff,var(--m2));color:var(--ink);font-size:10px;font-weight:900;padding:0 8px 0 6px;border-radius:0 8px 8px 0;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.scrd .np{display:flex;align-items:baseline;justify-content:space-between;gap:4px;margin:5px -2px 0;padding:2px 7px;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,.85),rgba(255,255,255,.45));box-shadow:inset 0 -2px 0 var(--acc)}
.scrd .np .t{font-family:serif;font-weight:900;font-size:17px;color:#2e2010;white-space:nowrap;overflow:hidden}.scrd .np .a{font-size:11.5px;font-weight:700;color:var(--ink);white-space:nowrap}
.scrd .np.c{justify-content:center}.scrd .np.c .t{font-size:18px}.scrd .np.lg .t{font-size:14.5px}
.scrd .gi{margin:5px 1px 0;font-size:11px;line-height:1.5;color:#3d2f1c;text-align:justify}.scrd .gi p{margin:0 0 5px}
.scrd .gi i{font-style:normal;display:inline-block;background:linear-gradient(#e0483a,#a8261b);color:#fff;font-size:10px;font-weight:900;padding:0 6px;margin-right:4px;border-radius:3px 9px 9px 3px;line-height:15px;vertical-align:1px}
.scrd .gi.id{font-size:12.2px;line-height:1.5;flex:1}.scrd .gi p.mn{background:rgba(255,255,255,.55);border-radius:6px;padding:3px 5px;font-weight:700;color:#5a2a10}
.scrd .ef{flex:1;display:flex;flex-direction:column;justify-content:center;margin-top:5px;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,.75);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);font-size:12.5px;line-height:1.42;color:#2e2010}
.scrd .gi.id+.ef{flex:none;padding:5px 8px;font-size:12px}
.scrd .ef .sk{font-weight:900;color:#a8261b;font-size:13px;margin-bottom:1px}.scrd .ef .acn{margin-top:2px;font-weight:900;color:#5f3dc4;font-size:12px}.scrd.sm .ef.ac{font-size:15.5px!important;line-height:1.32}.scrd.sm .ef .acn{font-size:16px}
.scrd .ft{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:9px;color:var(--ink);opacity:.85;font-weight:700}.scrd .ft .st{color:var(--acc);letter-spacing:1px;font-size:10px}
.scrd.lock .scrd-f{filter:grayscale(1) brightness(1.05);opacity:.6}
.scrd.lockx{--m1:#8a8394;--m2:#d9d4e0;--m3:#3b3644;--ink:#9a92a8}
.scrd.lockx .rod{background:linear-gradient(to bottom,#2a1f16 0,#5a4838 18%,#9a8570 32%,#6d5a48 46%,#3d2f22 80%,#231a12 100%)}
.scrd.lockx .pn{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='70' height='46'><path d='M8 34q0-8 8-8q2-8 10-6q6-6 12 0q8-1 8 7q6 1 5 7z' fill='none' stroke='%23a99fc0' stroke-width='1.1' opacity='.22'/></svg>"),radial-gradient(120% 90% at 50% 35%,#2e2a38,#15131b);box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.4)}
.scrd.lockx .in{align-items:center;text-align:center;color:#cfc8dc}
.scrd.lockx .top{width:100%;color:#9a92a8}.scrd.lockx .lq{font-size:15px}
.scrd.lockx .lart{margin-top:8px;width:100%;aspect-ratio:200/130;border-radius:4px;background:#1c1924;box-shadow:inset 0 0 0 2px #4a4452;display:flex;align-items:center;justify-content:center}
.scrd.lockx .lnm{margin-top:16px;font-family:serif;font-weight:900;font-size:28px;letter-spacing:6px;color:#d8d0e6}
.scrd.lockx .lhow{margin:16px 6px 0;font-size:14px;line-height:1.6;color:#bdb4cc;background:rgba(255,255,255,.06);border:1.5px dashed #5a5266;border-radius:8px;padding:8px 10px;width:calc(100% - 12px);box-sizing:border-box}
.scrd.lockx .lhow b{color:#ffd78a;font-size:15px}
.scrd.lockx .ft{margin-top:auto;width:100%;color:#7d7590}
.scrd.sm.lockx .top{font-size:17px}.scrd.sm.lockx .lq{font-size:22px}.scrd.sm.lockx .lnm{font-size:34px;margin-top:12px}
.scrd.sm.lockx .lhow{font-size:19px;line-height:1.42;margin-top:12px}.scrd.sm.lockx .lhow b{font-size:20px}.scrd.sm.lockx .ft span:first-child{display:inline;font-size:13px}
.scrd.sm{width:152px;height:268px;margin:6px 0}
.scrd.sm .scrd-in{width:244px;height:430px;transform-origin:0 0;transform:scale(.623)!important;animation:none!important}
.scrd.sm .scrd-f{transform:none}.scrd.sm .scrd-b{display:none}.scrd.sm.lockb .scrd-b{display:flex}
.scrd.sm .gi,.scrd.sm .np .a,.scrd.sm .ft span:first-child{display:none}
.scrd.sm .top{font-size:16px;height:28px}.scrd.sm .top .no,.scrd.sm .top .rr{width:auto}.scrd.sm .top .rr b{font-size:15px}.scrd.sm .tim{font-size:15px;padding:1px 9px}
.scrd.sm .np{justify-content:center;margin-top:7px}.scrd.sm .np .t{font-size:23px}.scrd.sm .np.lg .t{font-size:19px}
.scrd.sm .ef{flex:1!important;font-size:18.5px!important;line-height:1.38;margin-top:6px;padding:5px 9px!important}.scrd.sm .ef .sk{font-size:18px}.scrd.sm .ft{justify-content:flex-end;font-size:14px}.scrd.sm .ft .st{font-size:15px}
.scrhold{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.scrhold .hc{display:flex;flex-direction:column;align-items:center;gap:6px}
.scrhold .hc .btn{padding:4px 12px;font-size:14px}
.acts.a4{grid-template-columns:repeat(4,1fr)!important}
.scrbad{display:inline-block;cursor:pointer}.scrbad:active{transform:scale(.94)}.scract{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.scract .sa{display:flex;flex-direction:column;align-items:center;gap:4px;width:150px}.scract .sa .scrd{width:150px}.scract .sast{font-size:12.5px;font-weight:800;color:#6b4a00;background:#fff4cf;border:1.5px solid #e9c46a;border-radius:10px;padding:3px 8px;text-align:center;line-height:1.35}.dscr .scract .scrd{cursor:pointer}
.dscr .scrhold{justify-content:flex-start}
`;document.head.appendChild(css);
const ART=c=>{try{const f=window.SCRART&&SCRART[c.id];if(f)return `<div class="sart">${f()}</div>`;}catch(e){}return `<div class="sic">${c.ic}</div>`;};
/* 文義（16～61）與成語由來（出處簡稱、由來、意思） */
const GI={"16": "杜甫晚年漂泊夔州，重陽節登高所作。前四句寫風急天高、落葉紛飛、長江奔流的秋景；後四句寫自己長年作客他鄉、年老多病、生活困頓，又憂心國事的悲愁。", "17": "李清照回憶少女時代：在溪邊亭子遊玩到黃昏，喝得微醉忘了回家的路；盡興划船回去時誤入荷花深處，急忙搶著划出去，驚起滿灘的鷗鷺，充滿無憂的歡樂。", "18": "王維寫秋天雨後黃昏的山居：明月照松林、清泉流過石上，洗衣女子談笑歸來、漁舟穿過蓮葉。即使春天的花草已經凋謝，秋景一樣美好，詩人願意留在山中隱居。", "19": "蘇軾被貶黃州，月夜與客泛舟赤壁。客吹簫悲嘆曹操那樣的英雄也已不在，人生短暫渺小；蘇軾用水和月說明變與不變，「物與我皆無盡」，勸客盡情享受清風明月，豁達面對人生。", "20": "李白用神話和誇張的想像，寫入蜀的山路高峻險惡，連黃鶴、猿猴都難以通過；劍閣「一夫當關，萬夫莫開」，又擔心守關的人叛亂，反覆嘆息「蜀道之難，難於上青天」，勸人不要久留。", "21": "武陵漁人沿溪誤入桃花林，穿過山洞，見到良田屋舍、老少安樂的村落；村人祖先為躲避秦朝戰亂來此，從此與世隔絕。漁人出來後再去找卻迷了路，寄託陶淵明對和平理想社會的嚮往。", "22": "白居易寫唐玄宗寵愛楊貴妃而荒廢朝政，安史之亂中貴妃在馬嵬坡被賜死；亂平後玄宗日夜思念，派道士在仙山找到貴妃，她重提七夕的誓言，結尾「天長地久有時盡，此恨綿綿無絕期」。", "23": "《論語》第二篇，記孔子談治國與學習：主張「為政以德」；自述從十五歲立志向學，到七十歲「從心所欲，不踰矩」的修養歷程；「溫故而知新，可以為師矣」「學而不思則罔，思而不學則殆」。", "24": "相傳是諸葛亮第二次北伐前上給後主劉禪的表。說明蜀漢與曹魏勢不兩立，坐著等待只會滅亡，不如主動出擊；並表明自己「鞠躬盡瘁，死而後已」，至於成敗則無法預料。", "25": "王羲之與友人在會稽蘭亭聚會，曲水流觴、飲酒賦詩。前半寫天朗氣清、群賢歡聚的樂趣；後半感嘆快樂容易消逝、人生短暫，「死生亦大矣」，因此把眾人的詩編成集子，留給後人感懷。", "26": "屈原被放逐，在江邊憔悴行吟。他說「舉世皆濁我獨清，眾人皆醉我獨醒」，所以才被放逐；漁父勸他隨波逐流，他寧可投江，也不願讓清白受到汙染。漁父笑著唱「滄浪之歌」划船離去。", "27": "韓愈寫給學生李蟠的文章。說明「師者，所以傳道、受業、解惑也」，學習不分貴賤長幼，誰懂道理就向誰學；批評當時士大夫恥於從師，並以孔子也向別人請教為例，鼓勵虛心求學。", "28": "大鵬乘風高飛九萬里，蟬和小斑鳩卻嘲笑牠。莊子指出，不論大小，只要還得依靠外物就不算真正自由；真正的逍遙是「至人無己，神人無功，聖人無名」，心靈不受任何束縛。", "29": "古代圖書分成經、史、子、集四部：經部是儒家經典，如《論語》；史部是歷史，如《史記》；子部是諸子百家，如《莊子》；集部是詩文集，如《昭明文選》。清朝《四庫全書》就照這四部分類。", "30": "Break a leg! 是英文裡祝表演者「演出順利」的話，通常在上臺前說。字面意思是「摔斷一條腿」，一般說法是劇場的人覺得直接說 Good luck 反而不吉利，所以故意反著說。", "31": "1492 年，哥倫布在西班牙王室資助下，率領三艘船向西航行，想找到通往亞洲的新航路。日誌記錄航程中船員的不安，直到看見陸地、登上巴哈馬群島；他以為到了亞洲，其實是美洲。", "32": "亞里斯多德討論詩與戲劇的著作。他認為藝術是對人生的「模仿」，悲劇裡最重要的是情節；悲劇讓觀眾產生憐憫與恐懼，使這些情緒得到「淨化」。", "33": "凱撒以第三人稱記錄自己率領羅馬軍隊征服高盧（今法國一帶）的八年戰爭，包括渡過萊茵河、遠征不列顛、在阿萊西亞擊敗高盧領袖。文字簡潔清楚，是拉丁文的經典。", "34": "記司馬懿一生：輔佐曹魏幾代君主，多次抵擋諸葛亮北伐，以堅守不戰拖到蜀軍退兵；曹爽專權時，他裝病隱忍，再發動高平陵之變奪得大權，為孫子司馬炎建立晉朝打下基礎。", "35": "松尾芭蕉在近江的幻住庵暫住時寫的俳文。描寫山中簡樸的生活和四周景色，回顧自己一生漂泊、無所成就，只走上俳諧這一條路，感嘆世間一切都只是暫時寄身的「幻住」。", "36": "日本室町時代禪僧一休宗純的漢詩集，「狂雲」是他的號。詩中批評當時寺院僧人追求名利、虛偽做作，也寫自己不拘世俗規矩、自由放達的生活與修行體悟。", "37": "周敦頤說陶淵明愛菊、世人愛牡丹，他獨愛蓮「出淤泥而不染，濯清漣而不妖」。以菊比隱士、牡丹比富貴的人、蓮比君子，感嘆愛蓮的人太少，表達自己想做君子的志向。", "38": "陳堯咨擅長射箭而自滿，賣油老翁看他十箭中八九，只微微點頭。老翁把油從銅錢的方孔倒進葫蘆，錢卻不沾油，說「我亦無他，惟手熟爾」，說明熟能生巧，不必驕傲自滿。", "39": "魯迅以酒店小夥計的眼光，寫沒考取功名、又不會謀生的讀書人孔乙己：愛面子、常被取笑，偷書還說「竊書不能算偷」；後來被打斷腿，最後不知下落。批判科舉害人與社會的冷漠。", "40": "朱自清回憶家中遭逢變故那年，父親到車站送他北上，堅持穿過鐵道、吃力地爬上月臺為他買橘子。看著父親肥胖蹣跚的背影，作者感動落淚，也後悔當年不懂父親的愛。", "41": "徐志摩重遊英國劍橋後寫下的告別之詩：「輕輕的我走了，正如我輕輕的來」，寫河畔金柳、水底青荇、榆蔭下的潭水，想撐篙尋夢卻只能悄悄離開，最後「揮一揮衣袖，不帶走一片雲彩」。", "42": "柳宗元被貶永州，常遊山玩水，以為看遍了這裡的奇山異水。後來發現西山，開路登上山頂，群山都在腳下，感到「心凝形釋，與萬化冥合」，才明白真正的遊賞是從這次才開始。", "43": "塞翁的馬跑了，他說可能是福；馬帶回胡人的駿馬，他說可能是禍；兒子騎馬摔斷腿，他又說可能是福；後來戰爭爆發，兒子因為跛腳不必上戰場而保住性命。說明禍福會互相轉化。", "44": "北朝民歌。可汗徵兵，父親年老又沒有成年的兒子，木蘭便女扮男裝替父從軍；征戰十多年立功歸來，不要官位，只想回家。換回女裝後，同袍才驚覺她原來是女子。", "45": "方仲永五歲就能作詩，父親貪圖好處，天天帶他去拜訪鄉人，不讓他學習，長大後「泯然眾人矣」。王安石感嘆：天資再好，不學習也會變平凡，何況天資普通又不學習的人。", "46": "歐陽脩被貶滁州時，寫琅琊山醉翁亭的朝暮四季景色，以及滁人出遊、太守與賓客宴飲的歡樂，「醉翁之意不在酒，在乎山水之間也」；最後點出太守是以百姓的快樂為快樂。", "47": "顧炎武認為「禮義廉恥，國之四維」，其中廉、恥最重要：不廉就什麼都敢拿，不恥就什麼都敢做；讀書人沒有羞恥心，是國家的恥辱。勸人在亂世中也要堅守節操。", "48": "荀子主張「學不可以已」：「青，取之於藍，而青於藍」，學習能讓人超越自己；君子懂得「善假於物」；「積土成山」「鍥而不舍，金石可鏤」，強調學習要日積月累、專心持久。", "49": "范仲淹應滕子京之請，為重修的岳陽樓作記。寫洞庭湖陰雨時令人悲傷、晴朗時令人歡喜，說古仁人「不以物喜，不以己悲」，要「先天下之憂而憂，後天下之樂而樂」。", "50": "李密自幼喪父、母親改嫁，由祖母撫養長大。晉武帝徵召他做官，他上表說明祖母已九十六歲又病重，「烏鳥私情，願乞終養」，請求先奉養祖母，情意懇切，打動了晉武帝。", "51": "梁實秋抗戰時住在重慶一間簡陋的房子，取名「雅舍」：牆薄不隔音、下雨會漏水、老鼠蚊子很多，他卻隨遇而安、苦中作樂。全書以幽默的筆調寫日常生活與人情世故。", "52": "孟子以魚和熊掌比喻，生命與道義不能兼得時，要「舍生而取義」。人人都有羞惡之心，連乞丐都不接受被喝斥施捨的食物；有人卻為了豪宅、名利而放棄道義，這就是「失其本心」。", "53": "劉邦先攻入關中，項羽想攻打他，劉邦親自到鴻門謝罪。宴上范增叫項莊舞劍，想趁機刺殺劉邦，項伯也起舞保護；樊噲闖入帳中責備項羽，劉邦趁機逃走。范增大罵「豎子不足與謀」。", "54": "賴和的小說。日治時期，農民秦得參借來一桿秤到市場賣菜，巡警想佔便宜沒得逞，就說秤不準、把秤折斷，還害他被判罰入獄。他看清百姓受欺壓毫無公道，最後與巡警同歸於盡。", "55": "連橫說臺灣過去沒有完整的歷史，舊志記載狹隘又多錯誤；先民「篳路藍縷，以啟山林」，開墾艱辛，所以他寫《臺灣通史》，記錄從隋代到割讓給日本的歷史，希望後人不忘先人的努力。", "56": "劉禹錫說「山不在高，有仙則名；水不在深，有龍則靈」，屋子雖簡陋，只要主人品德高尚就有光彩；這裡苔綠草青，往來都是飽學之士，最後引孔子的話「何陋之有」作結。", "57": "李賀〈馬詩〉其五：沙漠白得像雪、燕山上的月亮像彎鉤，駿馬盼望有一天戴上黃金馬籠頭，在秋天的原野上奔馳。借馬自比，表達渴望被重用、建功立業的心情。", "58": "清代蒲松齡的文言短篇小說集，收錄近五百篇故事，大多寫狐仙、鬼魅、花妖等奇異的人物。作者借鬼狐寫人間：讚美真情、善良和正直，也諷刺科舉制度的弊病、貪官污吏的殘暴和社會的不公平。有名的篇章有〈聶小倩〉〈畫皮〉〈嶗山道士〉〈促織〉等。", "59": "清代紀昀晚年寫的文言筆記小說集，「閱微草堂」是他書房的名字。書中記下他聽來的狐鬼神怪和奇聞軼事，文字簡潔樸實，每則故事常藏著勸人為善、做人處世的道理。其中一部分取名「姑妄聽之」，意思是「姑且隨便聽聽」，表示這些故事只是說說而已，重點在背後的道理。", "60": "清末劉鶚的章回小說，晚清四大譴責小說之一。主角老殘是搖著串鈴走四方的江湖郎中，一路行醫、一路觀察社會。書中描寫濟南大明湖、千佛山的美景，以及〈明湖居聽書〉裡白妞說書的高超技藝；也揭露自以為清廉、卻嚴刑濫殺的「清官」，提出「贓官可恨，清官尤可恨」的看法。", "61": "清末李寶嘉（李伯元）的章回小說，晚清四大譴責小說之一。全書由許多小故事串連而成，寫上自軍機大臣、下至地方小吏的種種醜態：花錢捐官、送禮行賄、貪污斂財、欺上瞞下，用誇張諷刺的筆法揭露晚清官場的腐敗。"};
const I2={"01": ["《史記》", "司馬遷稱讚管仲治理齊國「善因禍而為福，轉敗而為功」，很會把危機變成轉機，後人就用「因禍得福」形容壞事反而帶來好結果。", "本來是壞事，反而因此得到好處。"], "02": ["宋・范成大", "范成大在大雪天送炭給朋友，作詩寫「不是雪中須送炭」。下大雪時最需要的是取暖的炭，所以「雪中送炭」比「錦上添花」更難得。", "在別人最需要的時候給予幫助。"], "03": ["宋・王安石", "王安石的詩寫「麗唱仍添錦上花」。錦本來就是華美的絲織品，再繡上花朵就更漂亮了，所以叫「錦上添花」，常和「雪中送炭」對比使用。", "在美好的事物上再加上美好的東西。"], "04": ["《水滸傳》", "魯智深聽說金老漢父女被惡霸鎮關西欺負，就找上門拳打鎮關西，替他們出氣，是最有名的「路見不平」。常說「路見不平，拔刀相助」。", "在路上看到不公平的事，就出手幫忙。"], "05": ["俗語", "「橫財」指不是靠正常工作得來、意外到手的錢，俗語說「人無橫財不富」。這種錢就像從天上掉下來，可遇不可求，不能只靠運氣過日子。", "意外得到的一大筆錢財。"], "06": ["《戰國策》", "莊辛勸楚襄王不要只顧玩樂，楚王不聽，後來國都被秦國攻破。楚王後悔，莊辛說「亡羊而補牢，未為遲也」，鼓勵他現在改正還來得及。", "羊跑了才修補羊圈。比喻出錯後趕快補救。"], "07": ["英文俗語", "譯自英文 kill two birds with one stone，和中國的「一箭雙鵰」意思相同：北周的長孫晟看到兩隻鵰在空中搶肉，一箭就射下兩隻。", "一個行動同時達到兩個目的。"], "08": ["清・葉廷琯", "《鷗陂漁話》說：「欲使他人幹事，彼坐享其成，必誤公事。」叫別人做事、自己坐著等成果，一定會誤了大事。這是帶有批評意味的成語。", "自己不出力，只享受別人努力的成果。"], "09": ["《三國志》", "劉璋想請劉備去打張魯，劉巴勸他：劉備是英雄，讓他帶兵「是放虎於山林也」。劉璋不聽，後來益州果然被劉備拿下。", "把老虎放回山林。比喻放走敵人，留下後患。"], "10": ["《歷代名畫記》", "南朝畫家張僧繇在金陵安樂寺畫了四條龍，都不畫眼睛，說點了就會飛走。大家不信，他點了兩條，那兩條龍就破壁飛上天了。", "比喻在關鍵處加上一筆，讓整體更生動。"], "11": ["《韓非子》", "宋國有個農夫，看到兔子撞上樹樁死了，就放下鋤頭天天守著樹樁，結果再也沒等到兔子，田也荒了，被宋國人笑話。", "比喻死守舊經驗不知變通，或想不勞而獲。"], "12": ["俗語", "古人常用味道比喻人生。橄欖剛吃很苦澀，嚼久了卻會回甘，古人叫它「諫果」；就像辛苦熬過去，甜美的日子就會到來。", "辛苦的日子過去了，美好的日子就來了。"], "13": ["《史記》", "汲黯不滿漢武帝重用新人，說皇上用人「如積薪耳，後來者居上」，像堆柴火，後放的反而在最上面。原本是抱怨，現在多用來稱讚後輩超越前輩。", "後來的人超越先前的人。"], "14": ["《周易》", "「否」和「泰」是《周易》的兩個卦名：「否」是閉塞不通的壞運，「泰」是通達順利的好運。古人相信事情壞到極點就會轉好，所以說「否極泰來」。", "壞運到了盡頭，好運就會來。"], "15": ["《詩經》", "詩中說「投我以桃，報之以李」：你送我桃子，我就回送你李子。教人懂得禮尚往來，別人對你好，也要真心回報。", "比喻朋友之間友好往來、互相回報。"]};
const TG={now:'linear-gradient(#ff7a2e,#d9480f)',hang:'linear-gradient(#40c057,#2b8a3e)',hold:'linear-gradient(#7950f2,#5f3dc4)'};
const STAR={N:'★',R:'★★',SR:'★★★',SSR:'★★★★'};
const catOf=c=>{const n=+c.id;return n<=15?'成語':(n<=36||n>=57)?'角色':'名篇';};
function face(c,o={}){const T=TY[c.ty],idm=isIdiom(c),I=I2[c.id]||['','',''],au=idm?I[0]:c.au,nm=dispName(c),lg=(nm.length+(au||'').length)>=12;
  const gi=idm?`<p><i>由來</i>${esc(I[1])}</p><p class="mn"><i>意思</i>${esc(I[2])}</p>`:`<p><i>文義</i>${esc(GI[c.id]||'')}</p>`;
  return `<div class="scrd ${c.r} ${o.flip?'flip':''} ${o.sm?'sm':''} ${o.lock?'lock':''}"><div class="scrd-in"${o.flip?'':' style="transform:rotateY(180deg)"'}><div class="scrd-b">📜</div><div class="scrd-f"><div class="rod t"></div><div class="pn"></div><div class="in">
   <div class="top"><span class="no">No.${c.id}</span><span class="tim" style="background:${TG[c.ty]}">${T.i} ${T.n}</span><span class="rr"><b>${c.r}</b></span></div>
   <div class="aw">${ART(c)}<span class="cat">${catOf(c)}</span></div>
   <div class="np${au?'':' c'}${lg?' lg':''}"><span class="t">${esc(nm)}</span>${au?`<span class="a">${esc(au)}</span>`:''}</div>
   <div class="gi${idm?' id':''}">${gi}</div>
   <div class="ef${o.acc!=null?' ac':''}">${c.sk?`<div class="sk">【${esc(c.sk)}】</div>`:''}<div>${esc(c.e)}</div>${o.acc!=null?`<div class="acn">🗃️ 已累積 ${fmt(o.acc)} 兩</div>`:''}</div>
   <div class="ft"><span>📜 國文大富翁・書卷</span><span class="st">${STAR[c.r]}</span></div></div><div class="rod b"></div></div></div></div>`;}


/* ---------- 文庫：木頭卷缸抽一卷 → 紅繩鬆開 → 展開（閃光）→ 卡面 ---------- */
const css4=document.createElement('style');css4.textContent=`
#scrPk{position:fixed;inset:0;z-index:55;display:none;align-items:center;justify-content:center;font-family:inherit}
#scrPk.on{display:flex}
#scrPk .bg{position:absolute;inset:0;background:rgba(30,20,10,.58)}
#scrPk .win{position:relative;width:min(330px,92vw);background:#fffaf0;border:4px solid #e3c78f;border-radius:18px;box-shadow:0 10px 24px rgba(0,0,0,.45);padding:12px 8px 12px;text-align:center;animation:spkIn .25s ease both}
@keyframes spkIn{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
#scrPk h4{margin:0;color:#7a2410;font-size:17px}#scrPk .s{font-size:12px;color:#8a6a4a;margin-top:2px}
#scrPk .cards{position:relative;width:244px;height:206px;margin:8px auto 0}
#scrPk .sc{position:absolute;transform-origin:50% 100%;cursor:pointer;transition:top .18s,filter .18s}
#scrPk .sc.hi{filter:drop-shadow(0 0 6px #ffd54a) drop-shadow(0 0 12px #ffd54a)}
#scrPk .cards.dim .sc:not(.hi){filter:brightness(.62)}
#scrPk .hint{font-size:13px;color:#7a4a1c;margin-top:4px}.scx-st{font-size:13px;font-weight:900;padding:1px 9px;border-radius:99px;margin-left:6px;vertical-align:2px}.scx-st.ok{background:#e3f7e7;color:#1f7a3a}.scx-st.wt{background:#fff1d6;color:#a0640a}.scx-st.lk{background:#eee;color:#777}#scrPk .hint b{color:#c0392b}
#scrRv{position:fixed;inset:0;z-index:56;display:none;align-items:center;justify-content:center;flex-direction:column;overflow:hidden}
#scrRv.on{display:flex}
#scrRv .bg{position:absolute;inset:0;background:rgba(20,12,6,.8)}
#scrRv .ttl{position:relative;z-index:6;color:#ffe9b8;font-weight:900;font-size:20px;text-shadow:0 2px 4px #000;margin-bottom:8px;min-height:28px}
#scrRv .stg{position:relative;width:244px;height:452px;display:flex;align-items:flex-start;justify-content:center;z-index:4}
#scrRv .roll{position:absolute;left:50%;top:50%;width:230px;margin:-33px 0 0 -115px;z-index:5}
#scrRv .roll.in{animation:rvIn .45s cubic-bezier(.3,1.5,.6,1) both}
@keyframes rvIn{from{transform:scale(.3) translateY(120px);opacity:0}to{transform:none;opacity:1}}
#scrRv .roll.spin{animation:rvSpin var(--sd) cubic-bezier(.45,.1,.4,1) both}
@keyframes rvSpin{from{transform:rotate(0)}to{transform:rotate(var(--deg))}}
#scrRv .rib{position:absolute;width:14px;height:30px;border-radius:3px;background:linear-gradient(90deg,#a8261b,#e0483a,#a8261b);z-index:7;left:50%;top:50%;animation:rvRib .7s ease-out forwards}
@keyframes rvRib{from{transform:translate(-7px,-15px) rotate(0);opacity:1}to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
#scrRv .clip{position:absolute;left:-9px;top:0;width:262px;overflow:hidden;height:0;z-index:5}
#scrRv .clip .scrd{margin:10px 9px 0}
#scrRv .mrod{position:absolute;left:-9px;right:-9px;height:15px;border-radius:8px/7px;background:linear-gradient(to bottom,#3e230c 0,#8c5a2a 14%,#e9bd83 30%,#c48a4c 42%,#8e5826 66%,#5a3512 86%,#2e1a08 100%);z-index:8}
#scrRv .mrod::before,#scrRv .mrod::after{content:'';position:absolute;top:-6px;width:17px;height:27px;border-radius:5px;background:repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 5px,rgba(0,0,0,.28) 5px 6px,rgba(255,255,255,.35) 6px 7px,rgba(0,0,0,0) 7px 11px),linear-gradient(to bottom,var(--k1) 0,var(--k2) 30%,#fff 40%,var(--k2) 52%,var(--k1) 100%);box-shadow:0 4px 6px -1px rgba(0,0,0,.45)}
#scrRv .mrod::before{left:-9px;border-radius:9px 4px 4px 9px/14px 4px 4px 14px;box-shadow:inset 4px 0 0 rgba(0,0,0,.22)}#scrRv .mrod::after{right:-9px;border-radius:4px 9px 9px 4px/4px 14px 14px 4px;box-shadow:inset -4px 0 0 rgba(0,0,0,.22)}
#scrRv .burst{position:absolute;left:50%;top:50%;width:620px;height:620px;margin:-310px 0 0 -310px;border-radius:50%;z-index:3;opacity:0;pointer-events:none;background:radial-gradient(circle,#fff 0,var(--c1) 14%,var(--c2) 28%,rgba(255,255,255,0) 60%)}
#scrRv .burst.boom{animation:rvBurst .9s ease-out both}
#scrRv .swirl{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;z-index:4;pointer-events:none;opacity:0;background:conic-gradient(from 0deg,transparent 0,var(--c2) 18%,#fff 24%,transparent 34%,transparent 50%,var(--c2) 68%,#fff 74%,transparent 84%);-webkit-mask:radial-gradient(circle,transparent 0 92px,#000 104px 128px,transparent 146px);mask:radial-gradient(circle,transparent 0 92px,#000 104px 128px,transparent 146px);filter:blur(1.5px)}
#scrRv .swirl.on{opacity:1;animation:rvSw var(--sd) cubic-bezier(.45,.1,.4,1) both}
@keyframes rvSw{0%{opacity:0;transform:rotate(0) scale(.7)}15%{opacity:1}80%{opacity:1}100%{opacity:0;transform:rotate(calc(var(--deg) * 1.6)) scale(1.15)}}
#scrRv .roll.spin{filter:drop-shadow(0 0 10px var(--c2)) drop-shadow(0 0 22px var(--c2))}
#scrRv .fly{position:absolute;left:50%;top:50%;z-index:6;pointer-events:none;color:#fff;text-shadow:0 0 6px var(--c2),0 0 12px var(--c2);animation:rvFly .75s ease-out forwards}
@keyframes rvFly{from{transform:translate(-50%,-50%) scale(.5);opacity:1}to{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.1) rotate(160deg);opacity:0}}
#scrRv .mrod{box-shadow:0 0 12px 3px var(--c2),0 0 26px 6px rgba(255,255,255,.55)}
#scrRv .sweep{position:absolute;left:-9px;right:-9px;height:60px;z-index:7;pointer-events:none;background:linear-gradient(to bottom,rgba(255,255,255,0),rgba(255,255,255,.55) 80%,rgba(255,255,255,.9));mix-blend-mode:screen}
#scrRv .dust{position:absolute;z-index:9;pointer-events:none;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:radial-gradient(circle,#fff 0,var(--c2) 55%,transparent 72%);animation:rvDust .9s ease-out forwards}
@keyframes rvDust{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}
#scrRv .flash{position:absolute;inset:-40px;z-index:10;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);animation:rvFlash .5s ease-out forwards}
@keyframes rvFlash{from{opacity:1}to{opacity:0}}
@keyframes rvBurst{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}
#scrRv .rays{position:absolute;left:50%;top:50%;width:640px;height:640px;margin:-320px 0 0 -320px;border-radius:50%;z-index:2;opacity:0;pointer-events:none;background:repeating-conic-gradient(from 0deg,var(--ry) 0 9deg,transparent 9deg 20deg);-webkit-mask:radial-gradient(circle,transparent 0 70px,#000 71px 220px,transparent 310px);mask:radial-gradient(circle,transparent 0 40px,#000 41px 250px,transparent 320px);transition:opacity .5s;filter:drop-shadow(0 0 6px #fff)}
#scrRv .rays.on{opacity:1;animation:rvRot 14s linear infinite}
#scrRv .halo{position:absolute;left:50%;top:50%;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(circle,rgba(255,255,255,.95) 0,var(--c1) 22%,var(--c2) 38%,rgba(255,255,255,0) 66%);transition:opacity .5s}
#scrRv .halo.on{opacity:1;animation:rvHalo 1.8s ease-in-out infinite alternate}
@keyframes rvHalo{from{transform:scale(.92);opacity:.75}to{transform:scale(1.06);opacity:1}}
@keyframes rvRot{to{transform:rotate(360deg)}}
#scrRv .sp{position:absolute;z-index:6;color:#ffe08a;text-shadow:0 0 8px #fff;animation:rvTw 1.4s ease-in-out infinite alternate;pointer-events:none}
@keyframes rvTw{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1.15)}}
#scrRv .gobtn{position:relative;z-index:7;margin-top:10px;opacity:0;transition:opacity .3s}#scrRv .gobtn.on{opacity:1}
#scrRv .skip{position:absolute;bottom:14px;left:0;right:0;text-align:center;color:#f3d9a8;font-size:12px;opacity:.7;z-index:7}
`;document.head.appendChild(css4);
const RAYC={N:['#fff7cc','rgba(255,225,140,.9)','rgba(255,246,205,1)'],R:['#eaf4ff','rgba(150,200,255,.9)','rgba(225,240,255,1)'],SR:['#f4e8ff','rgba(190,130,255,.92)','rgba(230,205,255,1)'],SSR:['#fff6c0','rgba(255,205,50,.95)','rgba(255,236,150,1)']};
const scrSVG=(w,h,vert,tag)=>`<svg width="${vert?h:w}" height="${vert?w:h}" viewBox="${vert?'0 0 34 120':'0 0 120 34'}" style="display:block;overflow:visible"><g transform="${vert?'translate(34 0) rotate(90)':''}"><defs><linearGradient id="spp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c294"/><stop offset=".35" stop-color="#fffaf0"/><stop offset=".7" stop-color="#efe0bd"/><stop offset="1" stop-color="#b99f6c"/></linearGradient><linearGradient id="srd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2e"/><stop offset=".4" stop-color="#c89a62"/><stop offset="1" stop-color="#5b3a1c"/></linearGradient><linearGradient id="srb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8261b"/><stop offset=".5" stop-color="#e8503e"/><stop offset="1" stop-color="#a8261b"/></linearGradient></defs>
 <rect x="1" y="9" width="11" height="16" rx="3" fill="url(#srd)"/><rect x="108" y="9" width="11" height="16" rx="3" fill="url(#srd)"/>
 <rect x="10" y="3" width="100" height="28" rx="6" fill="url(#spp)" stroke="#a88a55" stroke-width=".8"/>
 <ellipse cx="11" cy="17" rx="3.2" ry="13" fill="#f3e6c6" stroke="#a88a55" stroke-width=".8"/><path d="M11 9 q2.4 8 0 16 M11 12 q1.4 5 0 10" stroke="#b99f6c" stroke-width=".7" fill="none"/><ellipse cx="109" cy="17" rx="3.2" ry="13" fill="#e9dab4" stroke="#a88a55" stroke-width=".8"/>
 ${tag===0?'':`<g class="rbn"><rect x="54" y="2.2" width="12" height="29.6" rx="1.5" fill="url(#srb)"/><path d="M60 31 l-7 9 M60 31 l6 10" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="17" r="5.6" fill="#f3d38a" stroke="#a8261b" stroke-width="1.2"/><text x="60" y="20.4" font-size="8" text-anchor="middle" fill="#a8261b" font-weight="900" font-family="serif">卷</text></g>`}</g></svg>`;
const JAR_B=`<svg style="position:absolute;left:37px;top:106px;z-index:5" width="170" height="30" viewBox="0 0 170 30"><defs><radialGradient id="jwi" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#120a05"/><stop offset="1" stop-color="#3a2416"/></radialGradient></defs><ellipse cx="85" cy="14" rx="80" ry="13" fill="url(#jwi)"/><path d="M5 14 A80 13 0 0 1 165 14" fill="none" stroke="#8a5a32" stroke-width="5"/><path d="M5 14 A80 13 0 0 1 165 14" fill="none" stroke="#2a170b" stroke-width="1.2"/></svg>`;
const JAR_F=`<svg style="position:absolute;left:37px;top:106px;z-index:20" width="170" height="98" viewBox="0 0 170 98"><defs><linearGradient id="jwb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e1a0d"/><stop offset=".2" stop-color="#5a351c"/><stop offset=".45" stop-color="#8a5a32"/><stop offset=".7" stop-color="#5e3a1f"/><stop offset="1" stop-color="#26150a"/></linearGradient><linearGradient id="jwh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a26a"/><stop offset=".5" stop-color="#7a5326"/><stop offset="1" stop-color="#4a3012"/></linearGradient></defs>
 <path d="M5 14 A80 13 0 0 0 165 14 L157 84 Q154 95 140 95 H30 Q16 95 13 84 Z" fill="url(#jwb)" stroke="#1e1008" stroke-width="1.6"/>
 <g fill="none" stroke="#2a160a" stroke-width="1.1" opacity=".55"><path d="M30 26 q-4 30 2 64"/><path d="M52 28 q3 32 -1 66"/><path d="M76 28 q-3 34 2 67"/><path d="M98 28 q4 32 -1 67"/><path d="M120 28 q-3 30 2 66"/><path d="M142 26 q3 30 -2 63"/></g>
 <g fill="none" stroke="#a87a4a" stroke-width=".8" opacity=".45"><path d="M40 44 q4 -4 8 0 q4 4 8 0"/><path d="M108 60 q5 -5 10 0 q5 5 10 0"/><ellipse cx="64" cy="70" rx="4" ry="2.5"/></g>
 <path d="M5.6 22 A80 13 0 0 0 164.4 22 L163.4 30 A80 13 0 0 1 6.6 30 Z" fill="url(#jwh)" stroke="#3a2410" stroke-width=".8"/>
 <path d="M12 76 A75 11 0 0 0 158 76 L157 84 A75 11 0 0 1 13 84 Z" fill="url(#jwh)" stroke="#3a2410" stroke-width=".8"/>
 ${[[30,27],[85,31],[140,27],[30,81],[85,85],[140,81]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#f1d9a0" stroke="#5a3a14" stroke-width=".5"/>`).join('')}
 <path d="M5 14 A80 13 0 0 0 165 14" fill="none" stroke="#a5754a" stroke-width="5"/><path d="M5 14 A80 13 0 0 0 165 14" fill="none" stroke="#1e1008" stroke-width="1.3"/>
 <path d="M24 36 q-5 22 1 44" stroke="rgba(255,220,170,.28)" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
function pkEl(id){let e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;document.body.appendChild(e);}return e;}
function pickUI(why){return new Promise(res=>{const el=pkEl('scrPk');const N=9;let sel=-1,done=false;
  const put=()=>{const box=el.querySelector('.cards');box.classList.toggle('dim',sel>=0);el.querySelectorAll('.sc').forEach((d,i)=>{const h=i===sel;d.classList.toggle('hi',h);d.style.top=((h?-18:16)+Math.abs(i-4)*1.5)+'px';d.style.zIndex=h?19:10+i;});
    el.querySelector('.hint').innerHTML=sel<0?'<b>點一卷</b>或左右滑（A／D）選書卷':'再點一次（或按 W）確定，左右滑可以換';};
  el.innerHTML=`<div class="bg"></div><div class="win"><h4>📚 ${why?esc(why)+'・':'文庫・'}抽一卷書</h4><div class="s">每一卷都綁著紅繩，憑直覺選一卷！</div><div class="cards">${JAR_B}${Array.from({length:N},(_,i)=>`<div class="sc" data-i="${i}" style="left:${122+(i-4)*14-15}px;transform:rotate(${-20+i*5}deg)">${scrSVG(130,30,1)}</div>`).join('')}${JAR_F}</div><div class="hint"></div></div>`;
  el.classList.add('on');put();
  const fin=()=>{if(done)return;done=true;document.removeEventListener('keydown',kd,true);try{sfx.good();}catch(e){}
    const d=el.querySelectorAll('.sc')[sel];if(d){d.style.transition='top .3s, opacity .3s';d.style.top='-120px';d.style.opacity='0';}
    setTimeout(()=>{el.classList.remove('on');el.innerHTML='';res();},320);};
  const choose=i=>{if(done)return;try{sfx.click();}catch(e){}if(sel===i)return fin();sel=i;put();};
  el.querySelectorAll('.sc').forEach(d=>{d.onclick=e=>{e.stopPropagation();choose(+d.dataset.i);};
    d.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!done&&sel!==+d.dataset.i){sel=+d.dataset.i;put();try{sfx.click();}catch(_){}}});});
  /* 手指在書卷上左右滑：滑到哪卷就凸出哪卷（放開不會抽，要再點一下或按 W） */
  const box=el.querySelector('.cards');let tmv=false;
  box.addEventListener('touchmove',e=>{const t=e.touches[0];const hit=document.elementFromPoint(t.clientX,t.clientY);const d=hit&&hit.closest&&hit.closest('#scrPk .sc');tmv=true;if(d&&sel!==+d.dataset.i){sel=+d.dataset.i;put();try{sfx.click();}catch(_){}}e.preventDefault();},{passive:false});
  box.addEventListener('touchend',e=>{if(tmv){tmv=false;e.preventDefault();}},{passive:false});
  const kd=e=>{if(!el.classList.contains('on'))return;const k=e.key;let used=true;
    if(k==='ArrowLeft'||k==='a'||k==='A'){sel=sel<0?4:(sel+N-1)%N;put();try{sfx.click();}catch(_){}}
    else if(k==='ArrowRight'||k==='d'||k==='D'){sel=sel<0?4:(sel+1)%N;put();try{sfx.click();}catch(_){}}
    else if(k==='Enter'||k===' '||k==='g'||k==='G'||k==='w'||k==='W'||k==='ArrowUp'){if(sel<0){sel=4;put();}else fin();}else used=false;
    if(used){e.preventDefault();e.stopImmediatePropagation();}};
  document.addEventListener('keydown',kd,true);});}
/* 抽書卷音效：旋轉咻咻聲、紅繩彈開、展開紙聲＋鈴聲、木軸落定 */
const RVA={ok(){try{return SND.on&&SND.ctx&&SND.out&&!(typeof SPEED==='number'&&SPEED<.5);}catch(e){return false;}},
  nz(){if(RVA._n)return RVA._n;const c=SND.ctx,b=c.createBuffer(1,c.sampleRate*1.2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return RVA._n=b;},
  noise(at,d,vol,type,f0,f1,q,shape){if(!RVA.ok())return;try{const c=SND.ctx,t=c.currentTime+at,n=c.createBufferSource(),F=c.createBiquadFilter(),g=c.createGain();n.buffer=RVA.nz();n.loop=true;F.type=type;F.Q.value=q||1;
    F.frequency.setValueAtTime(f0,t);if(f1)F.frequency.exponentialRampToValueAtTime(f1,t+d);
    g.gain.setValueAtTime(0,t);if(shape==='swell'){g.gain.linearRampToValueAtTime(vol,t+d*.55);g.gain.linearRampToValueAtTime(0,t+d);}else{g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);}
    n.connect(F);F.connect(g);g.connect(SND.out);n.start(t);n.stop(t+d+.05);}catch(e){}},
  tn(at,f,d,type,vol,f1){if(!RVA.ok())return;try{tone(f,d,type,vol,at,f1);}catch(e){}},
  spin(n,dur){const per=dur/n;for(let i=0;i<n;i++){const a=i*per;RVA.noise(a,per*.9,.22,'bandpass',500+i*120,2600+i*500,2.2,'swell');RVA.tn(a+per*.45,320+i*90,per*.5,'sine',.05,700+i*160);}},
  pop(){RVA.tn(0,520,.09,'sine',.18,1400);RVA.noise(0,.08,.18,'highpass',2500,0,1);[0,.04,.09].forEach((a,i)=>RVA.noise(.06+a,.05,.07,'bandpass',3000+i*800,0,4));},
  unroll(r,dur){RVA.noise(0,dur,.16,'bandpass',1800,4200,1.4,'swell');RVA.noise(0,dur*.9,.06,'lowpass',380,900,1,'swell');
    const L={N:['C5','E5','G5'],R:['C5','E5','G5','C6'],SR:['C5','D5','E5','G5','A5','C6'],SSR:['C5','D5','E5','G5','A5','C6','D6','E6']}[r]||['C5','E5','G5'];
    L.forEach((x,i)=>RVA.tn(i*dur/L.length,hz(x),.5,'triangle',.07));},
  close(dur){RVA.noise(0,dur,.15,'bandpass',4200,1500,1.4,'swell');RVA.noise(0,dur*.9,.05,'lowpass',900,380,1,'swell');['C6','A5','G5','E5','C5'].forEach((x,i)=>RVA.tn(i*dur/5,hz(x),.35,'triangle',.05));RVA.tn(dur,180,.16,'triangle',.2,110);RVA.noise(dur,.1,.1,'lowpass',800,0,1);RVA.noise(dur+.12,.35,.12,'bandpass',2600,500,2,'swell');},
  land(r){RVA.tn(0,140,.18,'triangle',.22,90);RVA.noise(0,.12,.12,'lowpass',900,0,1);
    const ch={N:['C6'],R:['C6','E6'],SR:['C6','E6','G6'],SSR:['C6','E6','G6','C7']}[r]||['C6'];ch.forEach((x,i)=>RVA.tn(.05+i*.07,hz(x),.9,'sine',.06));}};
function revealUI(c,bt){return new Promise(res=>{const el=pkEl('scrRv');const C=RAYC[c.r]||RAYC.N,SP={N:1,R:1,SR:2,SSR:3}[c.r]||1;
  const kn={N:['#8f7a55','#fff7e2'],R:['#3f6fae','#eef6ff'],SR:['#6a3fb3','#f6eeff'],SSR:['#a77a00','#fff6c8']}[c.r]||['#8f7a55','#fff7e2'];
  el.innerHTML=`<div class="bg"></div><div class="ttl">📜 抽到……</div><div class="stg" style="--c1:${C[0]};--c2:${C[1]};--ry:${C[2]};--k1:${kn[0]};--k2:${kn[1]}"><div class="rays"></div><div class="halo"></div><div class="burst"></div><div class="swirl"></div><div class="roll in">${scrSVG(230,66,0)}</div></div><button class="btn big gobtn" data-v="1">${bt}</button><div class="skip">點畫面可以跳過動畫</div>`;
  el.classList.add('on');const stg=el.querySelector('.stg'),roll=el.querySelector('.roll'),go=el.querySelector('.gobtn'),ttl=el.querySelector('.ttl');
  const vw=window.innerWidth,vh=window.innerHeight,k=Math.min(1,(vh-150)/452,(vw-40)/262);stg.style.transform=`scale(${k})`;stg.style.transformOrigin='50% 50%';stg.style.margin=`${-(1-k)*226}px 0`;
  let ph=0,timers=[],raf=0,ended=false;const T=(f,ms)=>timers.push(setTimeout(f,ms));
  const finalShow=()=>{if(ended)return;ended=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);
    stg.querySelectorAll('.roll,.rib,.clip,.mrod,.sweep,.swirl,.fly,.dust').forEach(x=>x.remove());const w=document.createElement('div');w.innerHTML=face(c);const f=w.firstElementChild;f.style.margin='10px auto 0';f.style.position='relative';f.style.zIndex=5;stg.appendChild(f);
    stg.querySelector('.rays').classList.add('on');stg.querySelector('.halo').classList.add('on');ttl.textContent=`📜 ${c.r==='SSR'?'✨ 超稀有！':c.r==='SR'?'稀有！':''}抽到書卷！`;
    [[-30,60,24],[250,110,18],[-24,330,16],[256,300,22],[10,-6,14],[230,20,16]].forEach(([x,y,s])=>{const e=document.createElement('span');e.className='sp';e.textContent=Math.random()<.5?'✦':'✧';e.style.cssText=`left:${x}px;top:${y}px;font-size:${s}px;animation-delay:${(Math.random()*1.2).toFixed(2)}s`;stg.appendChild(e);});
    go.classList.add('on');el.querySelector('.skip').style.display='none';};
  /* ② 旋轉＋紅繩彈開 */
  T(()=>{roll.classList.remove('in');roll.style.setProperty('--deg',(360*SP)+'deg');roll.style.setProperty('--sd',(.5+SP*.25)+'s');roll.classList.add('spin');const sd=.5+SP*.25;const sw=stg.querySelector('.swirl');sw.style.setProperty('--deg',(360*SP)+'deg');sw.style.setProperty('--sd',sd+'s');sw.classList.add('on');RVA.spin(SP+1,sd);
    for(let i=0;i<SP*6+4;i++)T(()=>{const f=document.createElement('span');f.className='fly';f.textContent=Math.random()<.5?'✦':'✧';const a=Math.random()*Math.PI*2,r=110+Math.random()*80;f.style.setProperty('--x',(Math.cos(a)*r).toFixed(0)+'px');f.style.setProperty('--y',(Math.sin(a)*r).toFixed(0)+'px');f.style.fontSize=(12+Math.random()*12)+'px';stg.appendChild(f);setTimeout(()=>f.remove(),800);},i*sd*1000/(SP*6+4));},460);
  T(()=>{const r=roll.querySelector('.rbn');if(r)r.style.display='none';RVA.pop();
    [[-120,-90,-220],[110,-70,260],[-60,110,-160],[90,120,200]].forEach(([x,y,rr])=>{const b=document.createElement('div');b.className='rib';b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');b.style.setProperty('--r',rr+'deg');stg.appendChild(b);});},460+(500+SP*250));
  /* ③ 展開＋閃光 */
  T(()=>{roll.remove();const cl=document.createElement('div');cl.className='clip';cl.innerHTML=face(c);stg.appendChild(cl);const mr=document.createElement('div');mr.className='mrod';stg.appendChild(mr);
    const bu=stg.querySelector('.burst');bu.classList.add('boom');const sp=document.createElement('div');sp.className='sweep';stg.appendChild(sp);
    const t0=performance.now(),D=900,H=452;RVA.unroll(c.r,D/1000);let lastD=0;const step=t=>{const q=Math.min(1,(t-t0)/D),e=1-Math.pow(1-q,3),h=Math.round(H*e);cl.style.height=h+'px';mr.style.top=Math.max(0,h-8)+'px';mr.style.left='-9px';mr.style.right='-9px';sp.style.top=Math.max(0,h-60)+'px';
      if(t-lastD>35&&q<1){lastD=t;for(let k=0;k<(c.r==='SSR'?4:c.r==='SR'?3:2);k++){const d=document.createElement('span');d.className='dust';d.style.left=(Math.random()*262-9)+'px';d.style.top=(h-2)+'px';d.style.setProperty('--x',((Math.random()-.5)*60).toFixed(0)+'px');d.style.setProperty('--y',(-10-Math.random()*50).toFixed(0)+'px');stg.appendChild(d);setTimeout(()=>d.remove(),950);}}
      if(q<1)raf=requestAnimationFrame(step);else{RVA.land(c.r);try{c.r==='SSR'?sfx.fanfare():sfx.good();}catch(e){}const fl=document.createElement('div');fl.className='flash';stg.appendChild(fl);setTimeout(()=>fl.remove(),600);finalShow();}};
    stg.querySelector('.rays').classList.add('on');raf=requestAnimationFrame(step);},460+(500+SP*250)+380);
  el.querySelector('.bg').onclick=()=>finalShow();stg.onclick=()=>finalShow();
  let closing=false,shutDone=false;const shut=()=>{if(shutDone)return;shutDone=true;el.classList.remove('on');el.innerHTML='';res();};
  const rollUp=()=>{try{const f=stg.querySelector('.scrd');if(!f)return shut();go.classList.remove('on');go.style.visibility='hidden';ttl.textContent='📜 收起書卷……';
    stg.querySelector('.rays').classList.remove('on');stg.querySelector('.halo').classList.remove('on');stg.querySelectorAll('.sp').forEach(x=>x.remove());
    const cl=document.createElement('div');cl.className='clip';cl.style.height='452px';f.style.margin='';f.style.position='';cl.appendChild(f);stg.appendChild(cl);const mr=document.createElement('div');mr.className='mrod';stg.appendChild(mr);
    const D=620,H=452,t0=performance.now();RVA.close(D/1000);let lastD=0;
    const step=t=>{const q=Math.min(1,(t-t0)/D),e=q*q,h=Math.round(H*(1-e));cl.style.height=h+'px';mr.style.top=Math.max(0,h-8)+'px';mr.style.left='-9px';mr.style.right='-9px';
      if(t-lastD>40&&q<1){lastD=t;for(let k=0;k<2;k++){const d=document.createElement('span');d.className='dust';d.style.left=(Math.random()*262-9)+'px';d.style.top=(h-2)+'px';d.style.setProperty('--x',((Math.random()-.5)*50).toFixed(0)+'px');d.style.setProperty('--y',(10+Math.random()*40).toFixed(0)+'px');stg.appendChild(d);setTimeout(()=>d.remove(),950);}}
      if(q<1)return requestAnimationFrame(step);
      cl.remove();mr.remove();const rl=document.createElement('div');rl.className='roll';rl.style.top='-8px';rl.style.marginTop='0';rl.innerHTML=scrSVG(230,66,0);stg.appendChild(rl);
      const a=rl.animate([{transform:'scale(1.06)',opacity:1},{transform:'scale(1)',opacity:1,offset:.25},{transform:'translateY(300px) scale(.25) rotate(-25deg)',opacity:0}],{duration:520,easing:'cubic-bezier(.5,0,.9,.6)'});
      el.querySelector('.bg').animate([{opacity:1},{opacity:0}],{duration:520,delay:150,fill:'forwards'});a.onfinish=shut;setTimeout(shut,900);};
    requestAnimationFrame(step);}catch(e){shut();}};
  go.onclick=e=>{e.stopPropagation();if(!ended)return finalShow();if(closing)return;closing=true;try{sfx.click();}catch(_){}document.removeEventListener('keydown',kd,true);rollUp();};
  const kd=e=>{if(!el.classList.contains('on'))return;if(['Enter',' ','g','G','w','W','ArrowUp'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();go.click();}};
  document.addEventListener('keydown',kd,true);});}
/* ---------- 紀錄（收集） ---------- */
function meOf(p){try{if(typeof NET==='object'&&NET.role==='client')return p.remote===NET.me;}catch(e){}return !p.cpu&&!p.remote;}
function record(p,id,late){try{if(!meOf(p)||G.__taint)return;const d=ld();d.draws++;if(d.gift&&d.gift[id]){delete d.gift[id];d.got[id]=0;}const nw=!d.got[id];d.got[id]=(d.got[id]||0)+1;sv(d);if(nw){setTimeout(()=>toast(`📜 新書卷「${dispName(CM[id])}」收進圖鑑的書卷集！`,2600),late||400);try{localStorage.setItem('gwNewNote','1');}catch(e){}}}catch(e){}}

/* ---------- 抽卡 ---------- */
async function drawAt(p,why,depth,minR){depth=depth||0;
  let loc=false;try{loc=!p.cpu&&!p.remote&&!(typeof NET==='object'&&NET.role==='client');}catch(e){}
  if(loc){try{await pickUI(why);}catch(e){loc=false;}}
  const id=drawId(null,minR),c=CM[id];record(p,id,loc?4600:0);
  log(`📜 ${p.name} ${why||'在文庫'}抽到書卷「${dispName(c)}」（${c.r}）`);
  const bt=c.ty==='now'?'⚡ 發動！':c.ty==='hang'?'🪝 配掛':'🗃️ 收進留存欄';
  if(p.cpu){showEffect({icon:c.ic,kind:`📜 ${p.name}・${why||'文庫'}抽書卷`,title:`${dispName(c)}${c.sk?'【'+c.sk+'】':''}`,text:`${RAR[c.r].t}・${TY[c.ty].i}${TY[c.ty].n}｜${c.e}`,color:RAR[c.r].c,user:p});try{sfx.good();}catch(e){}await sleep(2000);}
  else if(loc){await revealUI(c,bt);}
  else{try{sfx.good();}catch(e){}if(c.r==='SSR')try{sfx.fanfare();}catch(e){}
    /* 連線房客：在房客自己的畫面跑完整的選卷→展開→收起動畫（舊版房客就顯示一般視窗） */
    await modal({title:`📜 ${why||'文庫'}抽到一張書卷！`,html:face(c,{flip:1}),buttons:[{t:bt,v:1}],scr:p.remote?{id,bt,why:why||'',pi:p.idx}:null});}
  await take(p,c,depth);renderAll();}
async function take(p,c,depth){const s=S(p);
  if(c.ty==='hang'){const k='h'+c.id;s.h[k]=c.id==='23'?2:1;log(`🪝 ${p.name} 配掛「${dispName(c)}」`);toast(`🪝 ${p.name}：配掛「${dispName(c)}」`);return;}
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
  if(r===false){const fb=500,d=await bigRoll(p,{title:`📜 ${dispName(c)}：條件不符`,sub:`改擲骰子：點數 × ${fb} 兩`}),v=add(p,d*fb);r=`條件不符，改擲骰子：🎲 ${d} × ${fb} ＝ ${fmt(v)} 兩`;}
  if(r===null)return;
  log(`📜 ${p.name}「${dispName(c)}」：${String(r).replace(/<div class="gotit">.*<\/div>/,'').replace(/<[^>]+>/g,'')}`);renderAll();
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
 '05':async p=>{const d=await bigRoll(p,{max:12,title:'💰 天降橫財',sub:'擲 1～12，點數 × 300 兩'}),v=add(p,d*300);return `🎲 擲出 ${d}，得到 ${fmt(v)} 兩`;},
 '07':async p=>{const v=add(p,3000);heal(p,1);S(p).h.h07=1;return `+${fmt(v)} 兩、生命 +1；下次答對再 +200 兩`;},
 '08':async p=>{const L=myLands(p);if(!L.length)return false;const per=L.reduce((a,n)=>a+[300,400,500][Math.min(2,n.level||0)],0);let sum=0;const sk=[];
   others(p).forEach(o=>{if(itemSafe(o)){sk.push(o.name);return;}sum+=pay(o,per,p);});if(sum)fx(p,'+'+fmt(sum),'#1f9d55');return `每位對手付 ${fmt(per)} 兩，共收到 ${fmt(sum)} 兩${sk.length?`（${sk.join('、')} 有保護）`:''}`;},
 '09':async p=>{let n=0;const BK=['dog','dog','snake','bear'];const on=(()=>{try{return !setup.mgc||setup.mgc.beast==null||!!+setup.mgc.beast;}catch(e){return true;}})();
   if(on){G.beasts=G.beasts||[];for(let i=0;i<2;i++){const free=G.nodes.filter(x=>x.id!==G.startId&&x.id!==p.pos&&!G.players.some(q=>q.pos===x.id)&&!G.beasts.some(b=>b.pos===x.id));if(!free.length)break;const c=pick(free);G.beasts.push({k:pick(BK),pos:c.id,until:G.round+2});n++;}try{renderTokens();}catch(e){}}
   const v=add(p,2000);return `${n?`地圖上放出 ${n} 隻野生動物（3 回合），`:''}領到保育獎金 ${fmt(v)} 兩`;},
 '13':async p=>{const top=G.players.slice().sort((a,b)=>total(b)-total(a))[0];if(top===p)return false;const gap=total(top)-total(p),v0=Math.min(5000,Math.floor(gap/10000)*1000);if(v0<=0)return false;const v=add(p,v0);return `和第一名 ${top.name} 差 ${fmt(gap)} 兩，得到 ${fmt(v)} 兩`;},
 '14':async p=>{if(p.hp*2>=BASEHP(p))return false;heal(p,5);const v=add(p,3000);return `生命 +5、+${fmt(v)} 兩`;},
 '15':async p=>{const d=await bigRoll(p,{title:'🍑 投桃報李',sub:'點數 × 200 送給資金最少的對手，你得到 1.5 倍'}),a=d*200,os=others(p);let t='';if(os.length){const o=os.slice().sort((x,y)=>x.money-y.money)[0];o.money+=a;fx(o,'+'+fmt(a),'#1f9d55');t=`系統送 ${o.name} ${fmt(a)} 兩；`;}const v=add(p,a*1.5);heal(p,2);return `🎲 擲出 ${d}：${t}你得到 ${fmt(v)} 兩、生命 +2`;},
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
 '38':async p=>{const d=await bigRoll(p,{n:3,title:'🫗 唯手熟爾',sub:'擲 3 顆骰子，總和 × 300 兩'}),s=d[0]+d[1]+d[2],v=add(p,s*300);return `🎲 ${d.join('＋')} ＝ ${s}，得到 ${fmt(v)} 兩（無他，但手熟爾）`;},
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
 '58':async p=>{const os=others(p).filter(o=>!itemSafe(o));if(!os.length)return false;const has=os.filter(o=>Object.keys(o.items||{}).some(k=>o.items[k]>0)),o=pick(has.length?has:os);let t='他身上沒有道具';
   const ks=Object.keys(o.items||{}).filter(k=>o.items[k]>0);if(ks.length){const k=pick(ks);o.items[k]--;if(o.items[k]<=0)delete o.items[k];const full=(p.items[k]||0)>=ITEM_MAX;addItem(p,k);t=`你拿走他的 ${ITEMS[k].icon}${ITEMS[k].name}`+(typeof gotBox==='function'?gotBox(p,k,full):'');try{trig06(o);}catch(e){}}
   o.rest=(o.rest||0)+1;fx(o,'🦊','#d9822b');return `${o.name} 被狐仙迷住，下回合休息；${t}`;},
 '59':async p=>{addSkill(p,1);const v=add(p,3000);return `技能 +1、+${fmt(v)} 兩（姑妄言之，姑妄聽之）`;},
 '60':async p=>{const d=typeof bigRoll==='function'?await bigRoll(p,{title:'🔔 老殘搖串鈴行醫',sub:'點數 ×250 兩、生命 +點數÷2'}):R(1,6);try{await moveSteps(p,d);}catch(e){}try{if(p.t)p.t.ferried=false;}catch(e){}const v=add(p,d*250),h=Math.max(1,Math.floor(d/2));heal(p,h);try{renderTokens();}catch(e){}return `🎲 擲出 ${d}：一路行醫走到 ${label(G.nodes[p.pos])}，賺了 ${fmt(v)} 兩、生命 +${h}`;},
 '61':async p=>{const os=others(p).filter(o=>!itemSafe(o));if(!os.length)return false;let t='',vic=null;
   const cnt=o=>myLands(o).length,mx=Math.max(...os.map(cnt));if(mx>0){const top=os.filter(o=>cnt(o)===mx);vic=pick(top);const n=pick(myLands(vic));n.owner=p.idx;try{renderBoard(false);}catch(e){}t=`拿走 ${vic.name} 的 ${n.name}${n.level?`（連 ${n.level} 棟房子）`:''}`;}
   let sum=0;os.forEach(o=>{if(o!==vic)sum+=pay(o,500,p);});if(sum)fx(p,'+'+fmt(sum),'#1f9d55');const sk=others(p).filter(o=>itemSafe(o)).map(o=>o.name);
   return `${t||'對手都沒有土地'}；其他對手送你紅包共 ${fmt(sum)} 兩${sk.length?`（${sk.join('、')} 有保護）`:''}`;},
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
CT.wenku={n:'文庫',i:'📚',c:'#efe2c4',d:'停下來可以抽一張「📜 書卷」：有立即生效、配掛等觸發、收進留存欄三種（經過不算）'};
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
/* 身上正在作用的書卷（配掛、持續效果、留存）：[{id,st}]，給「點一下看效果」用 */
function scrActive(p){const s=p&&p.scr;if(!s)return [];const a=[],h=s.h||{};
  Object.keys(h).forEach(k=>{if(!h[k]||!CM[k.slice(1)])return;const id=k.slice(1);a.push({id,st:id==='23'?`🪝 配掛中：還可以用 ${h[k]} 次`:id==='07'?'🪝 下次答對再 +200 兩':'🪝 配掛中：條件達成時自動發動（用一次就沒了）'});});
  if(s.f16)a.push({id:'16',st:'♾️ 這局一直有效'});if(s.q27)a.push({id:'27',st:`♾️ 這局一直有效：每次答對 +${fmt(300*s.q27)} 兩`});if(s.regen>0)a.push({id:'18',st:`⏳ 還有 ${s.regen} 回合`});
  if(G&&s.lan25>=G.round)a.push({id:'25',st:`⏳ 到第 ${s.lan25} 回合`});if(G&&s.half45>=G.round)a.push({id:'45',st:`😣 被別人施放：收入減半到第 ${s.half45} 回合`});
  if(G&&s.r19&&s.r19.until>=G.round)a.push({id:'19',st:`⏳ 到第 ${s.r19.until} 回合`});if(s.t22!=null&&G&&G.players[s.t22])a.push({id:'22',st:`👀 盯著 ${G.players[s.t22].name}`});if(s.y49)a.push({id:'49',st:'⏳ 這回合付出去的錢，下回合加倍還你'});
  (s.hold||[]).forEach(e=>a.push({id:e.id,st:e.id==='34'?`🗃️ 留存中：已累積 ${fmt(e.acc||0)} 兩`:'🗃️ 留存中：輪到自己時按「📜 書卷」使用',acc:e.id==='34'?e.acc:null}));
  return a;}
async function scrActiveShow(p){const a=scrActive(p);if(!a.length)return;try{sfx.click();}catch(e){}
  await modal({local:true,cls:'wide',title:`📜 ${esc(p.name)} 身上的書卷`,html:`<div class="scract">${a.map(x=>`<div class="sa" data-sid="${x.id}">${face(CM[x.id],{sm:1,acc:x.acc})}<div class="sast">${x.st}</div></div>`).join('')}</div><div style="text-align:center;font-size:12.5px;opacity:.7;margin-top:6px">卡片下方寫著效果；點卡片可以看出處和小故事</div>`,buttons:[{t:'知道了',v:1}]});}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.scrbad,.scract .scrd');if(!b)return;
  if(b.classList.contains('scrd')){e.preventDefault();e.stopPropagation();const id=b.closest('[data-sid]')?.dataset.sid;if(id)scxShow(id);return;}
  const pc=b.closest('.pc');const d=pc&&pc.querySelector('.pdet[data-det]');const p=d&&G&&G.players[+d.dataset.det];if(!p)return;e.preventDefault();e.stopPropagation();scrActiveShow(p);},true);
try{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(!G||!G.players||!isMono())return r;
  G.players.forEach(p=>{const b=badges(p);if(!b.length)return;const d=document.querySelector(`#players .pdet[data-det="${p.idx}"]`);const pc=d&&d.closest('.pc');if(!pc)return;const inf=pc.querySelector('.pinfo');if(!inf)return;
    let bx=inf.querySelector('.badges');if(!bx){bx=document.createElement('div');bx.className='badges';inf.appendChild(bx);}bx.insertAdjacentHTML('beforeend',b.map(x=>`<span class="scrbad" title="點一下看書卷效果">${x}</span>`).join(''));});
  const ac=document.querySelector('#actbox .acts');const p=curP();
  if(ac&&p&&(hasWenku()||(p.scr&&p.scr.hold&&p.scr.hold.length))&&!ac.querySelector('[data-act="scroll"]')){const n=(p.scr&&p.scr.hold||[]).length;ac.classList.add('a4');ac.insertAdjacentHTML('beforeend',`<button class="abtn" data-act="scroll" ${n?'':'disabled'}>📜<span>書卷 ${n}</span></button>`);}
  if(p&&p.t&&p.t.b34){const sb=document.querySelector('#actbox [data-act="skill"]');if(sb)sb.disabled=true;}
}catch(e){console.error(e);}return r;};}catch(e){}
/* 個人資訊 */
try{const _sd=showDetail;showDetail=function(p){const r=_sd.apply(this,arguments);try{const s=p.scr;const g=document.querySelector('#mbox .dgrid > div:last-child');if(g&&(hasWenku()||(s&&(s.hold.length||badges(p).length)))){
  const A=scrActive(p);const hold=A.length?`<div class="scract">${A.map(x=>`<div class="sa" data-sid="${x.id}">${face(CM[x.id],{sm:1,acc:x.acc})}<div class="sast">${x.st}</div></div>`).join('')}</div>`:'<div style="opacity:.6;font-size:13px">身上沒有書卷</div>';
  const b=[];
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
      /* 新解鎖的書卷由 unlockCheck 在慶祝結束後播特效 */}}}catch(e){console.error(e);}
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
 '58':'蒲松齡的文言短篇小說集，借狐鬼花妖的故事寫人間的善惡。',
 '59':'紀昀的筆記小說，記下聽來的狐鬼奇聞，每則故事都藏著做人的道理。',
 '60':'劉鶚的小說，搖著串鈴的江湖郎中老殘四處行醫，看盡山水和官場。',
 '61':'李寶嘉的小說，把晚清官場捐官、送禮、貪污的醜態寫得活靈活現。',
};
let SFT='all';
const GRPS={all:['📜 全部',()=>true],idm:['🀄 成語',c=>+c.id<=15],ch:['🎭 角色',c=>(+c.id>=16&&+c.id<=36)||+c.id>=57],cls:['📖 名篇',c=>+c.id>=37&&+c.id<=56]};
function backHTML(c,t,big){const sil=`<svg width="150" height="62" viewBox="0 0 120 34" style="filter:brightness(0) drop-shadow(0 0 4px rgba(170,140,255,.85))"><rect x="1" y="9" width="11" height="16" rx="3"/><rect x="108" y="9" width="11" height="16" rx="3"/><rect x="10" y="3" width="100" height="28" rx="6"/><rect x="54" y="1" width="12" height="32" rx="1.5"/></svg>`;
  return `<div class="scrd lockx ${big?'':'sm'}"><div class="scrd-in" style="transform:rotateY(180deg)"><div class="scrd-b"></div><div class="scrd-f"><div class="rod t"></div><div class="pn"></div><div class="in">
   <div class="top"><span class="no">No.${c.id}</span><span class="lq">🔒</span></div>
   <div class="lart">${sil}</div><div class="lnm">？？？</div>
   <div class="lhow">解鎖條件<br><b>${esc(t)}</b></div>
   <div class="ft"><span>📜 國文大富翁・書卷</span><span></span></div></div><div class="rod b"></div></div></div></div>`;}
const css2=document.createElement('style');css2.textContent=`
.scx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px 8px;justify-items:center}
.scx-it{position:relative;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;animation:cdxIn .35s ease both}
.scx-it .scx-n{font-size:12px;font-weight:900;color:#7a5a3a}
.scx-it .scx-c{position:absolute;top:-6px;right:-4px;background:#a64b23;color:#fff;border-radius:10px;font-size:11px;font-weight:900;padding:0 6px;z-index:2}
.scx-it.nogot .scrd-f{filter:grayscale(.9);opacity:.55}
.scx-it.nogot::after{content:'還沒取得';position:absolute;top:40%;left:50%;transform:translate(-50%,-50%) rotate(-8deg);background:#fff8;border:2px dashed #a0784a;color:#7a4a1c;font-weight:900;font-size:13px;padding:2px 8px;border-radius:8px}
@media(max-width:560px){.scx-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 6px}.scx-it{width:100%}}
.scx-nav span{white-space:nowrap}.scx-cw{position:relative;margin:0 34px}.scx-ar{position:absolute;top:50%;transform:translateY(-50%);z-index:3;border:0;background:none;padding:6px 0;cursor:pointer;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));transition:transform .12s}.scx-ar.l{left:-46px}.scx-ar.r{right:-46px}.scx-ar.r svg{transform:scaleX(-1)}.scx-ar svg .tp{transition:transform .08s}.scx-ar.pz svg .tp{transform:translateY(5px)}.scx-ar:active svg .tp{transform:translateY(5px)}.scx-ar:hover svg{filter:brightness(1.08)}@media(max-width:560px){.scx-ar.l{left:-40px}.scx-ar.r{right:-40px}}#mbox:has(.scx-dt) .mbtns{flex-wrap:nowrap;gap:6px}#mbox:has(.scx-dt) .mbtns .btn{padding:8px 14px;font-size:15px;min-width:0}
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
  box.innerHTML=`<div class="scx-sum">📜 已收集 <b>${C.filter(got).length}</b> / ${C.length} 張・可以抽到 ${C.filter(c=>unlocked(c,d)).length} 張</div>
   <div class="cdx-wrap"><div class="cdx-bm">${Object.keys(GRPS).map(k=>`<button data-k="${k}" class="${SFT===k?'on':''}">${GRPS[k][0]} ${cnt(k)}</button>`).join('')}</div>
   <div class="cdx-frame"><span class="cdx-cn a">❖</span><span class="cdx-cn b">❖</span><span class="cdx-cn c">❖</span><span class="cdx-cn d">❖</span>
   <div class="scx-grid">${L.map(c=>{const u=unlocked(c,d),g=got(c);return `<div class="scx-it ${u&&!g?'nogot':''}" data-sid="${c.id}">${u||g?face(c,{sm:1}):backHTML(c,unlockOf(c).t)}</div>`;}).join('')}</div></div></div>`;
  box.querySelectorAll('.cdx-bm [data-k]').forEach(b=>b.onclick=()=>{try{sfx.click();}catch(e){}SFT=b.dataset.k;scxRender(box);});
  box.querySelectorAll('[data-sid]').forEach(el=>el.onclick=()=>{try{sfx.click();}catch(e){}scxShow(el.dataset.sid);});}
let SCXL=null;
const ARW='<svg viewBox="0 0 66 64" width="56" height="54" style="overflow:visible"><defs><linearGradient id="scxwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2ad72"/><stop offset=".5" stop-color="#b07a43"/><stop offset="1" stop-color="#86552a"/></linearGradient></defs><g class="sh"><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 6)" fill="rgba(0,0,0,.28)" stroke="none" stroke-width="3" stroke-linejoin="round"/><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 5)" fill="#5d3a1e" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 4)" fill="#5d3a1e" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 3)" fill="#5d3a1e" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 2)" fill="#5d3a1e" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" transform="translate(0 1)" fill="#5d3a1e" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/></g><g class="tp"><path d="M30 6 L4 31 L30 56 L30 42 L60 42 Q63 42 63 39 L63 23 Q63 20 60 20 L30 20 Z" fill="url(#scxwg)" stroke="#ffe3a8" stroke-width="3" stroke-linejoin="round"/><path d="M33 27 q10 -2 20 0 M36 35 q9 2 22 -1 M14 31 q6 -3 12 -1" stroke="rgba(90,55,25,.45)" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M28 12 L10 30 L28 30 Z M30 23 L60 23 L60 28 L30 28Z" fill="rgba(255,240,210,.4)"/></g></svg>';
async function scxShow(id){const L=SCXL||C.filter(GRPS[SFT][1]);SCXL=null;const c=CM[id],d=ld(),u=unlocked(c,d),g=d.got[id]||0,U=unlockOf(c),pr=U.p?U.p():null,base=+id<=15;
  const I=IDM[id];const tx=I?`<h4>📖 由來</h4>${esc(I2[id][1])}<h4>💡 意思</h4>${esc(I2[id][2])}<h4>📜 出處</h4>${esc(I[1])}`:`<h4>📖 關於這篇</h4>${esc(TV[id]||'')}`;
  const i=Math.max(0,L.findIndex(x=>x.id===id)),n=L.length;
  const v=await modal({local:true,cls:'wide',title:`📜 No.${c.id} ${u||g?esc(dispName(c)):'？？？'}`,html:`<div class="scx-dt"><div class="scx-cw"><button class="scx-ar l" data-v="p" aria-label="上一張">${ARW}</button>${u||g?face(c,{flip:1}):backHTML(c,U.t,1)}<button class="scx-ar r" data-v="n" aria-label="下一張">${ARW}</button></div><div class="scx-tx">${u||g?tx:''}
   <h4>🔓 取得方式 <span class="scx-st ${g||base?'ok':u?'wt':'lk'}">${g?'✅ 已取得':base?'✅ 已開啟':u?'⏳ 可以抽到了':'🔒 還沒解鎖'}</span></h4>${esc(U.t)}${pr&&!u?`（目前 ${pr[0]} / ${pr[1]}）`:''}${!g&&base?'<br><small>在 📚 文庫可以抽到</small>':!g&&u?'<br><small>已經可以在 📚 文庫抽到，還沒取得</small>':''}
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
  const A=C.filter(c=>+c.id<=15&&hit(c.n,...IDM[c.id],...I2[c.id])).map(c=>{const I=IDM[c.id];return `<div class="idm"><div class="idm-t">${c.ic} ${esc(c.n)}<small>書卷 No.${c.id}</small></div><span class="idm-l z">由來</span>${esc(I2[c.id][1])}<br><span class="idm-l y">意思</span>${esc(I2[c.id][2])}<br><span class="idm-l">出處</span>${esc(I[1])}</div>`;});
  const B=Object.keys(J).sort((a,b)=>J[a][0]-J[b][0]).filter(k=>hit(k,J[k][1],J[k][2])).map(k=>`<div class="idm"><div class="idm-t">⚔️ ${esc(k)}<small>第 ${J[k][0]} 計</small></div><span class="idm-l y">意思</span>${J[k][1]}<br><span class="idm-l z">典故</span>${esc(J[k][2])}</div>`);
  const S2=SG.filter(e=>hit(e.t,e.st||'',e.kw||'')).map(e=>`<div class="idm"><div class="idm-t">${e.i} ${esc(e.t)}<small>三國事件</small></div>${e.st?`<span class="idm-l z">典故</span>${esc(e.st)}<br>`:''}${e.kw?`<span class="idm-l">出處</span>${esc(e.kw)}`:''}</div>`);
  box.innerHTML=`<div class="idm-q"><input id="idmQ" placeholder="🔍 搜尋成語、人物、出處⋯⋯" value="${esc(IQ)}"></div>
   ${sec('🀄 書卷成語卡','開局就有的 15 張成語卡',A)}${sec('⚔️ 三十六計','遊戲裡的計策道具，也是兵法成語',B)}${sec('📖 三國事件','說書亭講的《三國演義》故事與成語',S2)}
   ${!A.length&&!B.length&&!S2.length?'<div style="text-align:center;opacity:.6;padding:20px">找不到相關的成語</div>':''}`;
  const q=box.querySelector('#idmQ');q.oninput=()=>{IQ=q.value.trim();const pos=q.selectionStart;idmRender(box);const q2=box.querySelector('#idmQ');q2.focus();try{q2.setSelectionRange(pos,pos);}catch(e){}};}
window.SCR_UI={render:(box,tab)=>tab==='idiom'?idmRender(box):scxRender(box),show:scxShow,IDM,TV};

/* ---------- 解鎖新書卷特效（角色破關、自修題數）：上鎖 → 開鎖 → 展開 → 收進書卷集 ---------- */
const cssU=document.createElement('style');cssU.textContent=`
#scrUn{position:fixed;inset:0;z-index:57;display:none;align-items:center;justify-content:center;flex-direction:column;overflow:hidden}
#scrUn.on{display:flex}
#scrUn .bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(60,35,10,.9),rgba(12,7,3,.96));animation:unBg .35s ease-out both}
@keyframes unBg{from{opacity:0}to{opacity:1}}
#scrUn .ttl{position:relative;z-index:6;color:#ffe9b8;font-weight:900;font-size:21px;text-shadow:0 2px 4px #000;margin-bottom:2px;text-align:center;padding:0 12px}
#scrUn .sub{position:relative;z-index:6;color:#f3d9a6;font-size:13.5px;margin-bottom:6px;opacity:.9;text-align:center;min-height:19px}
#scrUn .stg{position:relative;width:244px;height:452px;z-index:4}
#scrUn .rays{position:absolute;left:50%;top:50%;width:700px;height:700px;margin:-350px 0 0 -350px;border-radius:50%;z-index:1;opacity:0;pointer-events:none;background:repeating-conic-gradient(from 8deg,var(--ry) 0 9deg,transparent 9deg 20deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);transition:opacity .5s}
#scrUn .rays.on{opacity:.9;animation:rvRot 14s linear infinite}
#scrUn .halo{position:absolute;left:50%;top:50%;width:460px;height:460px;margin:-230px 0 0 -230px;border-radius:50%;z-index:2;pointer-events:none;opacity:.3;background:radial-gradient(circle,rgba(255,255,255,.9) 0,var(--c1) 20%,var(--c2) 38%,rgba(255,255,255,0) 66%);transition:opacity .4s}
#scrUn .halo.on{opacity:.9}
#scrUn .roll{position:absolute;left:50%;top:50%;width:230px;margin:-33px 0 0 -115px;z-index:5;animation:rvIn .45s cubic-bezier(.3,1.5,.6,1) both}
#scrUn .chain{position:absolute;left:50%;top:50%;width:250px;height:16px;margin:-8px 0 0 -125px;z-index:6;border-radius:3px;background:repeating-linear-gradient(90deg,#c9a24a 0 12px,#6b5320 12px 14px,#f5dc8a 14px 18px,#6b5320 18px 20px);box-shadow:0 2px 4px rgba(0,0,0,.5)}
#scrUn .chain.l,#scrUn .chain.r{width:120px}
#scrUn .chain.l{margin-left:-125px;animation:unCl .8s cubic-bezier(.4,0,.8,.6) forwards}
#scrUn .chain.r{margin-left:5px;animation:unCr .8s cubic-bezier(.4,0,.8,.6) forwards}
@keyframes unCl{to{transform:translate(-40px,170px) rotate(-38deg);opacity:0}}
@keyframes unCr{to{transform:translate(40px,180px) rotate(42deg);opacity:0}}
#scrUn .lock{position:absolute;left:50%;top:50%;z-index:7;font-size:58px;line-height:1;transform:translate(-50%,-56%);filter:drop-shadow(0 0 10px #ffd34d) drop-shadow(0 3px 4px rgba(0,0,0,.6))}
#scrUn .lock.shake{animation:unSh .14s ease-in-out infinite alternate}
@keyframes unSh{from{transform:translate(-50%,-56%) rotate(-10deg)}to{transform:translate(-50%,-56%) rotate(10deg)}}
#scrUn .lock.fly{animation:unFly .8s cubic-bezier(.3,.6,.6,1) forwards}
@keyframes unFly{0%{transform:translate(-50%,-56%) scale(1.15)}100%{transform:translate(-160%,-260%) rotate(-70deg) scale(.6);opacity:0}}
#scrUn .ring{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;z-index:6;border-radius:50%;border:4px solid rgba(255,240,180,.95);box-shadow:0 0 24px 6px var(--c2);pointer-events:none;animation:unRing .7s ease-out forwards}
@keyframes unRing{to{transform:scale(7);opacity:0}}
#scrUn .sh{position:absolute;left:50%;top:50%;z-index:8;color:#ffe9a0;text-shadow:0 0 6px var(--c2),0 0 14px var(--c2);pointer-events:none;animation:unShd .8s ease-out forwards}
@keyframes unShd{from{transform:translate(-50%,-50%) scale(.4);opacity:1}to{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(200deg) scale(1.1);opacity:0}}
#scrUn .clip{position:absolute;left:-9px;top:0;width:262px;overflow:hidden;height:0;z-index:5}
#scrUn .clip .scrd{margin:10px 9px 0}
#scrUn .mrod{position:absolute;left:-9px;right:-9px;height:15px;border-radius:8px/7px;z-index:8;background:linear-gradient(to bottom,#3e230c 0,#8c5a2a 14%,#e9bd83 30%,#c48a4c 42%,#8e5826 66%,#5a3512 86%,#2e1a08 100%);box-shadow:0 0 12px 3px var(--c2),0 0 26px 6px rgba(255,255,255,.5)}
#scrUn .dust{position:absolute;z-index:9;pointer-events:none;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:radial-gradient(circle,#fff 0,var(--c2) 55%,transparent 72%);animation:rvDust .9s ease-out forwards}
#scrUn .flash{position:absolute;inset:-40px;z-index:10;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);animation:rvFlash .5s ease-out forwards}
#scrUn .fc{position:relative;z-index:5}
#scrUn .new{position:absolute;right:-14px;top:-4px;z-index:9;background:linear-gradient(#ff6b5b,#d9342b);color:#fff;font-weight:900;font-size:15px;padding:3px 10px;border-radius:12px;transform:rotate(12deg);box-shadow:0 3px 8px rgba(0,0,0,.4);border:2px solid #fff;animation:unNew .5s .15s cubic-bezier(.3,1.8,.6,1) both}
@keyframes unNew{from{transform:rotate(12deg) scale(0)}to{transform:rotate(12deg) scale(1)}}
#scrUn .why{position:relative;z-index:6;margin-top:4px;background:linear-gradient(#fff8e1,#ffeebd);border:2px solid #e9b949;border-radius:14px;padding:7px 14px;color:#6b4a00;font-size:14px;font-weight:700;text-align:center;line-height:1.5;box-shadow:0 4px 10px rgba(0,0,0,.35);opacity:0;transition:opacity .3s}
#scrUn .why b{color:#c2410c}
#scrUn .btns{position:relative;z-index:6;display:flex;gap:10px;margin-top:10px;align-items:center;opacity:0;transition:opacity .3s}
#scrUn .on2{opacity:1}
#scrUn .cnt{color:#f3d9a6;font-size:13px;font-weight:700}
#scrUn .bk{position:absolute;z-index:9;left:0;right:0;margin:0 auto;width:fit-content;bottom:36px;background:#fff8e1;border:3px solid #e9b949;border-radius:16px;padding:6px 14px;font-weight:900;color:#7a4a00;font-size:16px;box-shadow:0 0 22px 6px rgba(255,201,64,.8);white-space:nowrap;animation:rvIn .35s cubic-bezier(.3,1.5,.6,1) both}
#scrUn .bk i{font-style:normal;background:#d9342b;color:#fff;border-radius:10px;padding:0 7px;font-size:13px;margin-left:4px}
#scrUn .bk.pop{animation:unPop .35s ease-out}
@keyframes unPop{50%{transform:scale(1.25)}}
#scrUn .skip{position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#f3d9a6;opacity:.55;font-size:12px;z-index:6}
`;document.head.appendChild(cssU);
const UNA={shake(){[0,.15,.3,.45,.6].forEach(a=>{RVA.noise(a,.05,.16,'highpass',2600,0,1);RVA.tn(a,1700+Math.random()*300,.04,'square',.04);});},
  open(){RVA.tn(0,900,.06,'square',.1);RVA.tn(.05,1500,.08,'square',.08);RVA.noise(0,.09,.2,'highpass',3000,0,1);RVA.noise(.08,.5,.1,'bandpass',3200,1800,3);
    ['C6','E6','G6','C7'].forEach((x,i)=>RVA.tn(.12+i*.09,hz(x),.6,'sine',.07));}};
function unlockWhy(c){const n=+c.id;if(n>=37&&n<=56){const k=(n-36)*30;return {t:`📖 自修累積答題 ${k} 題！`,w:`📖 自修累積答題 <b>${k}</b> 題`};}
  return {t:`🏆 ${esc(CN(c.ch))} 贏得大富翁！`,w:`🏆 用 <b>${esc(CN(c.ch))}</b> 贏得大富翁（3 人以上）`};}
function unlockUI(c,idx,tot){return new Promise(res=>{const el=pkEl('scrUn');const C=RAYC[c.r]||RAYC.N;
  const kn={N:['#8f7a55','#fff7e2'],R:['#3f6fae','#eef6ff'],SR:['#6a3fb3','#f6eeff'],SSR:['#a77a00','#fff6c8']}[c.r]||['#8f7a55','#fff7e2'];const W=unlockWhy(c);
  el.innerHTML=`<div class="bg"></div><div class="ttl">${W.t}</div><div class="sub">獲得了什麼……？</div><div class="stg" style="--c1:${C[0]};--c2:${C[1]};--ry:${C[2]};--k1:${kn[0]};--k2:${kn[1]}"><div class="rays"></div><div class="halo"></div><div class="roll">${scrSVG(230,66,0)}</div><div class="chain"></div><div class="lock">🔒</div></div>
    <div class="why">${W.w}<br>📜 以後在 <b>文庫</b> 抽得到這張書卷了</div><div class="btns">${tot>1?`<span class="cnt">${idx+1} / ${tot}</span>`:''}<button class="btn big" style="margin:0">📥 收進書卷集</button></div><div class="skip">點畫面可以跳過動畫</div>`;
  el.classList.add('on');const stg=el.querySelector('.stg'),ttl=el.querySelector('.ttl'),sub=el.querySelector('.sub'),why=el.querySelector('.why'),bts=el.querySelector('.btns'),go=bts.querySelector('button');
  const vw=window.innerWidth,vh=window.innerHeight,k=Math.min(1,(vh-250)/452,(vw-40)/262);stg.style.transform=`scale(${k})`;stg.style.transformOrigin='50% 50%';stg.style.margin=`${-(1-k)*226}px 0`;
  let timers=[],raf=0,ended=false,closing=false;const T=(f,ms)=>timers.push(setTimeout(f,ms));
  const finalShow=()=>{if(ended)return;ended=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);
    stg.querySelectorAll('.roll,.chain,.lock,.ring,.sh,.clip,.mrod,.dust').forEach(x=>x.remove());
    const w=document.createElement('div');w.className='fc';w.innerHTML=face(c,{flip:1})+'<span class="new">NEW!</span>';w.firstElementChild.style.margin='10px auto 0';stg.appendChild(w);
    stg.querySelector('.rays').classList.add('on');stg.querySelector('.halo').classList.add('on');ttl.textContent='🔓 解鎖新書卷！';sub.textContent='';
    why.classList.add('on2');bts.classList.add('on2');el.querySelector('.skip').style.display='none';};
  /* ① 鎖抖動 */
  T(()=>{const lk=stg.querySelector('.lock');if(lk)lk.classList.add('shake');UNA.shake();},550);
  /* ② 開鎖 */
  T(()=>{const lk=stg.querySelector('.lock');if(lk){lk.classList.remove('shake');lk.textContent='🔓';lk.classList.add('fly');}const ch=stg.querySelector('.chain');if(ch){ch.remove();['l','r'].forEach(s=>{const e=document.createElement('div');e.className='chain '+s;stg.appendChild(e);});}
    const rg=document.createElement('div');rg.className='ring';stg.appendChild(rg);stg.querySelector('.halo').classList.add('on');sub.textContent='喀啦！鎖打開了';UNA.open();
    for(let i=0;i<12;i++){const s=document.createElement('span');s.className='sh';s.textContent=i%2?'✦':'✧';const a=Math.random()*Math.PI*2,r=90+Math.random()*80;s.style.setProperty('--x',(Math.cos(a)*r).toFixed(0)+'px');s.style.setProperty('--y',(Math.sin(a)*r).toFixed(0)+'px');s.style.fontSize=(12+Math.random()*12)+'px';stg.appendChild(s);setTimeout(()=>s.remove(),850);}},1250);
  /* ③ 展開 */
  T(()=>{stg.querySelectorAll('.roll,.lock,.chain').forEach(x=>x.remove());sub.textContent='書卷展開中……';const cl=document.createElement('div');cl.className='clip';cl.innerHTML=face(c);stg.appendChild(cl);const mr=document.createElement('div');mr.className='mrod';stg.appendChild(mr);
    stg.querySelector('.rays').classList.add('on');const t0=performance.now(),D=900,H=452;RVA.unroll(c.r,D/1000);let lastD=0;
    const step=t=>{const q=Math.min(1,(t-t0)/D),e=1-Math.pow(1-q,3),h=Math.round(H*e);cl.style.height=h+'px';mr.style.top=Math.max(0,h-8)+'px';
      if(t-lastD>35&&q<1){lastD=t;for(let j=0;j<3;j++){const d=document.createElement('span');d.className='dust';d.style.left=(Math.random()*262-9)+'px';d.style.top=(h-2)+'px';d.style.setProperty('--x',((Math.random()-.5)*60).toFixed(0)+'px');d.style.setProperty('--y',(-10-Math.random()*50).toFixed(0)+'px');stg.appendChild(d);setTimeout(()=>d.remove(),950);}}
      if(q<1)raf=requestAnimationFrame(step);else{RVA.land(c.r);try{c.r==='SSR'?sfx.fanfare():sfx.good();}catch(e){}const fl=document.createElement('div');fl.className='flash';stg.appendChild(fl);setTimeout(()=>fl.remove(),600);finalShow();}};
    raf=requestAnimationFrame(step);},2050);
  el.querySelector('.bg').onclick=()=>finalShow();stg.onclick=()=>finalShow();
  /* ⑤ 收進書卷集 */
  let shutDone=false;const shut=()=>{if(shutDone)return;shutDone=true;document.removeEventListener('keydown',kd,true);el.classList.remove('on');el.innerHTML='';res();};
  const collect=()=>{try{why.classList.remove('on2');bts.classList.remove('on2');ttl.textContent='📜 收進書卷集……';stg.querySelector('.rays').classList.remove('on');stg.querySelector('.halo').classList.remove('on');
    const fc=stg.querySelector('.fc'),f=fc&&fc.querySelector('.scrd');if(!f)return shut();fc.remove();f.style.margin='';const cl=document.createElement('div');cl.className='clip';cl.style.height='452px';cl.appendChild(f);stg.appendChild(cl);const mr=document.createElement('div');mr.className='mrod';stg.appendChild(mr);
    const bk=document.createElement('div');bk.className='bk';bk.innerHTML='📚 書卷集';el.appendChild(bk);
    const D=620,H=452,t0=performance.now();RVA.close(D/1000);
    const step=t=>{const q=Math.min(1,(t-t0)/D),h=Math.round(H*(1-q*q));cl.style.height=h+'px';mr.style.top=Math.max(0,h-8)+'px';if(q<1)return requestAnimationFrame(step);
      cl.remove();mr.remove();const rl=document.createElement('div');rl.className='roll';rl.style.top='-8px';rl.style.marginTop='0';rl.style.animation='none';rl.innerHTML=scrSVG(230,66,0);stg.appendChild(rl);
      const sr=stg.getBoundingClientRect(),br=bk.getBoundingClientRect(),dx=(br.left+br.width/2)-(sr.left+sr.width/2),dy=(br.top+br.height/2)-(sr.top+20);
      const a=rl.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.5}px,${dy*.4}px) rotate(-20deg) scale(.7)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) rotate(-30deg) scale(.15)`,opacity:.2}],{duration:650,easing:'cubic-bezier(.5,0,.6,1)'});
      a.onfinish=()=>{rl.remove();bk.innerHTML='📚 書卷集<i>+1</i>';bk.classList.add('pop');RVA.tn(0,hz('G6'),.25,'sine',.08);RVA.tn(.08,hz('C7'),.35,'sine',.07);setTimeout(shut,650);};setTimeout(shut,2200);};
    requestAnimationFrame(step);}catch(e){shut();}};
  go.onclick=e=>{e.stopPropagation();if(!ended)return finalShow();if(closing)return;closing=true;try{sfx.click();}catch(_){}collect();};
  const kd=e=>{if(!el.classList.contains('on'))return;if(['Enter',' ','g','G','w','W','ArrowUp'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();go.click();}};
  document.addEventListener('keydown',kd,true);});}
/* 什麼時候播：有新解鎖、而且畫面空下來（不在遊戲中、沒有其他視窗或慶祝動畫）。第一次載入時，已經解鎖的不補播。 */
let UNQ=false;
function unlockSafe(){try{if(document.querySelector('#mgOv.on,#stOv.on,#modal.on,#gdOv.on,#unlockOv.on,#rhOv.on,.celeb,#endov.on,#ncOv.on,#scrRv.on,#scrPk.on,#scrUn.on'))return false;const sc=document.querySelector('.screen.on');const id=sc&&sc.id;return !id||['title','home','setup','over','story'].includes(id);}catch(e){return false;}}
async function unlockCheck(){if(UNQ||!unlockSafe())return;const d=ld();const now=C.filter(c=>unlockOf(c).ok(d)).map(c=>c.id);
  if(!Array.isArray(d.unl)){d.unl=now;sv(d);return;}const nw=now.filter(id=>!d.unl.includes(id));if(!nw.length)return;
  UNQ=true;try{for(let i=0;i<nw.length;i++){await unlockUI(CM[nw[i]],i,nw.length);const d2=ld();d2.unl=Array.isArray(d2.unl)?d2.unl:[];if(!d2.unl.includes(nw[i]))d2.unl.push(nw[i]);sv(d2);}}catch(e){console.error(e);}UNQ=false;}
setInterval(()=>{unlockCheck();},1500);
/* 房客收到抽書卷：自己選卷、展開、收起，並記進自己的書卷集 */
async function remoteReveal(o){const c=CM[o.id];if(!c)throw new Error('no card');try{await pickUI(o.why);}catch(e){}
  try{const me=G&&G.players&&G.players[o.pi];if(me)record(me,o.id,4600);}catch(e){}await revealUI(c,o.bt||'好');return '1';}
window.SCR={C,CM,RAR,TY,face,scxShow,revealUI,remoteReveal,unlockUI,unlockCheck,RVA,ld,sv,unlocked,unlockOf,pool,drawAt,take,run,qOpts,cpuQ,qOk,tollPay,passBar,onBarrier,badges,S,dispName,isIdiom};
})();
