/* ================= 🃏 圖鑑・暗號卡片 ================= */
(function(){
if(typeof CHARS==='undefined')return;
const KEY='gwCards1';
const ld=()=>{try{const d=JSON.parse(localStorage.getItem(KEY)||'null')||{};d.got=d.got||{};d.st=d.st||{};d.st.maps=d.st.maps||{};return d;}catch(e){return {got:{},st:{maps:{}}};}};
const sv=d=>{try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}};
const storyDone=()=>{try{const s=JSON.parse(localStorage.getItem('gwStory1')||'null');return (s&&s.done)||{};}catch(e){return {};}};
const CN=id=>{const c=CHARS.find(x=>x.id===id);return c?c.name:id;};

/* 條件 */
const T={
  story:cid=>({t:`故事模式「${CN(cid)}」全破`,ok:()=>!!storyDone()[cid]}),
  storyAny:ids=>({t:`故事模式「${ids.map(CN).join('」或「')}」任一位全破`,ok:()=>ids.some(c=>storyDone()[c])}),
  storyN:n=>({t:`故事模式全破 ${n} 位人物`,ok:()=>Object.keys(storyDone()).length>=n,p:()=>[Object.keys(storyDone()).length,n]}),
  wins3:n=>({t:`大富翁勝利 ${n} 場（3 人以上）`,ok:d=>(d.st.wins3||0)>=n,p:d=>[d.st.wins3||0,n]}),
  chars:n=>({t:`大富翁使用角色 ${n} 個`,ok:d=>Object.keys(d.st.chars||{}).length>=n,p:d=>[Object.keys(d.st.chars||{}).length,n]}),
  maps:n=>({t:`大富翁使用地圖 ${n} 張`,ok:d=>Object.keys(d.st.maps||{}).length>=n,p:d=>[Object.keys(d.st.maps||{}).length,n]}),
  mp:n=>({t:`多人連線遊玩 ${n} 場`,ok:d=>(d.st.mp||0)>=n,p:d=>[d.st.mp||0,n]}),
  qn:n=>({t:`自修累積 ${n} 題`,ok:d=>(d.st.qn||0)>=n,p:d=>[d.st.qn||0,n]}),
  mgk:n=>({t:`小遊戲玩過 ${n} 款`,ok:d=>Object.keys(d.st.mg||{}).length>=n,p:d=>[Object.keys(d.st.mg||{}).length,n]}),
  cards:(ids,t)=>({t,ok:d=>ids.every(i=>d.ok?d.ok[i]:d.got[i])}),
  games:n=>({t:`完成 ${n} 場大富翁`,ok:d=>(d.st.games||0)>=n}),wins:n=>({t:`大富翁贏 ${n} 場`,ok:d=>(d.st.wins||0)>=n}),
};
/* 卡片：id、類別、暗號、圖示（人物用頭像）、名稱、效果、輸入位置、小知識、取得方式 */
const CARDS=[
 {id:'c1212',cat:'char',code:'1212',av:'pig',name:'孔子',eff:'解鎖隱藏角色「孔子」',at:'char',tv:'據說孔子身高「九尺六寸」，大家都叫他「長人」，是個大高個兒！',ob:T.games(1)},
 {id:'c1001',cat:'char',code:'1001',av:'bro2',name:'屈原',eff:'解鎖隱藏角色「屈原」',at:'char',tv:'屈原本名「平」，「原」其實是他的字。',ob:T.story('dad')},
 {id:'c1224',cat:'char',code:'1224',av:'kid2',name:'韓愈',eff:'解鎖隱藏角色「韓愈」',at:'char',tv:'他常自稱「昌黎韓愈」，所以大家也叫他「韓昌黎」。',ob:T.story('kid')},
 {id:'c????',cat:'char',code:'????',av:'shadow',name:'莊子',eff:'解鎖隱藏角色「莊子」',at:'char',tv:'莊子做過管理漆樹園的小官，叫「漆園吏」。',ob:T.story('swallow')},
 {id:'c0227',cat:'char',code:'0227',av:'shrimp',name:'諸葛亮',eff:'解鎖隱藏角色「諸葛亮」',at:'char',tv:'傳說「孔明燈」是他發明的，用來傳遞軍情。暗號 0227：寫下〈出師表〉的那一年。',ob:T.story('gorilla')},
 {id:'c0353',cat:'char',code:'0353',av:'lion',name:'王羲之',eff:'解鎖隱藏角色「王羲之」',at:'char',tv:'兒子王獻之也是大書法家，父子合稱「二王」。暗號 0353：〈蘭亭集序〉誕生的那一年。',ob:T.story('bro')},
 {id:'c5411',cat:'char',code:'5411',av:'tli',name:'李老師',eff:'解鎖隱藏角色「李老師」',at:'char',tv:'「上課不要滑手機！」聽說這句話她一天要說十次。',ob:T.wins(3)},
 {id:'c5438',cat:'char',code:'5438',av:'tchen',name:'陳老師',eff:'解鎖隱藏角色「陳老師」',at:'char',tv:'「Class dismissed!」一出口，全班跑得比她還快。',ob:T.games(5)},
 {id:'c1492',cat:'char',code:'1492',av:'colum',name:'哥倫布',eff:'解鎖隱藏角色「哥倫布」',at:'char',tv:'他的船隊只有三艘船：聖瑪利亞號、平塔號、尼尼亞號。',ob:T.maps(3)},
 {id:'c0384',cat:'char',code:'0384',av:'arist',name:'亞里斯多德',eff:'解鎖隱藏角色「亞里斯多德」',at:'char',tv:'他觀察研究過五百多種動物，被稱為「動物學之父」。',ob:T.story('mom')},
 {id:'c0047',cat:'char',code:'0047',av:'caesar',name:'凱撒大帝',eff:'解鎖隱藏角色「凱撒大帝」',at:'char',tv:'他寫祕密信會把字母往後移三格，這就是有名的「凱撒密碼」——也是一種暗號喔！',ob:T.wins(5)},
 {id:'c1394',cat:'char',code:'1394',av:'ikkyu',name:'一休和尚',eff:'解鎖隱藏角色「一休和尚」',at:'char',tv:'一休小時候的名字叫「千菊丸」。',ob:T.story('fish')},
 {id:'c1689',cat:'char',code:'1689',av:'basho',name:'松尾芭蕉',eff:'解鎖隱藏角色「松尾芭蕉」',at:'char',tv:'《奧之細道》的旅程大約兩千四百公里，走了一百五十天左右。',ob:T.maps(5)},
 {id:'c0179',cat:'char',code:'0179',av:'sima',name:'司馬懿',eff:'解鎖隱藏角色「司馬懿」',at:'char',tv:'五丈原對峙時，諸葛亮送他女人的衣服想激怒他，他卻笑著收下。暗號 0179：他出生的那一年。',ob:T.story('shrimp')},
 {id:'c0790',cat:'char',code:'0790',av:'lihe',name:'李賀',eff:'解鎖隱藏角色「李賀」',at:'char',tv:'李賀出門時騎著瘦驢、背著錦囊，想到好句子就寫下來丟進囊裡。暗號 0790：他出生的那一年。',ob:{t:'書卷集收集 20 種書卷',ok:()=>{try{const d=JSON.parse(localStorage.getItem('gwScroll1')||'{}');return Object.keys(d.got||{}).length>=20;}catch(e){return false;}},p:()=>{try{const d=JSON.parse(localStorage.getItem('gwScroll1')||'{}');return [Math.min(Object.keys(d.got||{}).length,20),20];}catch(e){return [0,20];}}}},
 {id:'c1640',cat:'char',code:'1640',av:'pusongling',name:'蒲松齡',eff:'解鎖隱藏角色「蒲松齡」',at:'char',tv:'相傳蒲松齡在柳泉邊擺茶攤，請路過的人講奇聞怪事，聽完就記下來，寫成《聊齋志異》。暗號 1640：他出生的那一年。',ob:{t:'書卷集收集 25 種書卷',ok:()=>(()=>{try{const d=JSON.parse(localStorage.getItem('gwScroll1')||'{}');return Object.keys(d.got||{}).length;}catch(e){return 0;}})()>=25,p:()=>[(()=>{try{const d=JSON.parse(localStorage.getItem('gwScroll1')||'{}');return Object.keys(d.got||{}).length;}catch(e){return 0;}})(),25]}},
 {id:'c1724',cat:'char',code:'1724',av:'jiyun',name:'紀昀',eff:'解鎖隱藏角色「紀昀」',at:'char',tv:'紀昀（紀曉嵐）總纂《四庫全書》，晚年把聽來的狐鬼奇聞寫成《閱微草堂筆記》。暗號 1724：他出生的那一年。',ob:T.qn(500)},
 {id:'c1857',cat:'char',code:'1857',av:'liue',name:'劉鶚',eff:'解鎖隱藏角色「劉鶚」',at:'char',tv:'劉鶚寫《老殘遊記》，主角老殘是搖著串鈴的走方郎中；他也是最早收藏、研究甲骨文的人之一。暗號 1857：他出生的那一年。',ob:T.maps(6)},
 {id:'c1867',cat:'char',code:'1867',av:'libaojia',name:'李寶嘉',eff:'解鎖隱藏角色「李寶嘉」',at:'char',tv:'李寶嘉（李伯元）在上海辦小報，寫《官場現形記》，把晚清官場的貪腐寫得活靈活現。暗號 1867：他出生的那一年。',ob:T.wins3(5)},
 {id:'m1204',cat:'map',code:'1204',ic:'⛰️',name:'巴蜀',eff:'解鎖隱藏地圖「巴蜀」',at:'map',tv:'李白〈蜀道難〉：「蜀道之難，難於上青天」，寫的就是這裡的山路。',ob:T.games(2)},
 {id:'m1114',cat:'map',code:'1114',ic:'🏮',name:'汴京',eff:'解鎖隱藏地圖「汴京」',at:'map',tv:'名畫〈清明上河圖〉畫的，就是北宋汴京熱鬧的街景。',ob:T.wins(1)},
 {id:'m1127',cat:'map',code:'1127',ic:'🌉',name:'臨安',eff:'解鎖隱藏地圖「臨安」',at:'map',tv:'就是今天的杭州，「上有天堂，下有蘇杭」的「杭」。',ob:T.maps(2)},
 {id:'m0229',cat:'map',code:'0229',ic:'🏯',name:'金陵',eff:'解鎖隱藏地圖「金陵」',at:'map',tv:'今天的南京。「金陵」這個名字，在戰國時代就有了。',ob:T.wins(2)},
 {id:'m0366',cat:'map',code:'0366',ic:'🐫',name:'敦煌',eff:'解鎖隱藏地圖「敦煌」',at:'map',tv:'莫高窟有七百多個洞窟，壁畫上常常看到會飛的「飛天」仙女。',ob:T.storyN(1)},
 {id:'m0514',cat:'map',code:'0514',ic:'🛶',name:'姑蘇',eff:'解鎖隱藏地圖「姑蘇」',at:'map',tv:'張繼〈楓橋夜泊〉：「姑蘇城外寒山寺，夜半鐘聲到客船。」',ob:T.games(10)},
 {id:'m0794',cat:'map',code:'0794',ic:'🌸',name:'平安京',eff:'解鎖隱藏地圖「平安京」',at:'map',tv:'西元 794 年遷都，城市照著唐朝長安的棋盤格蓋成。',ob:T.storyN(2)},
 {id:'m0753',cat:'map',code:'0753',ic:'🏛️',name:'羅馬',eff:'解鎖隱藏地圖「羅馬」',at:'map',tv:'傳說羅馬在西元前 753 年建城，建城的兩兄弟是母狼養大的。',ob:T.wins(8)},
 {id:'m1325',cat:'map',code:'1325',ic:'🌽',name:'阿茲特克',eff:'解鎖隱藏地圖「阿茲特克」',at:'map',tv:'傳說看到「老鷹站在仙人掌上」的地方就建城——結果在湖中央的小島上！',ob:T.maps(8)},
 {id:'m0220',cat:'map',code:'0220',ic:'⚔️',name:'三國',eff:'解鎖隱藏地圖「三國」',at:'map',tv:'西元 220 年曹丕稱帝，三國時代正式開始。',ob:T.story('sima')},
 {id:'m1684',cat:'map',code:'1684',ic:'🏯',name:'臺灣府城',eff:'解鎖隱藏地圖「臺灣府城」',at:'map',tv:'1684 年清朝設立臺灣府，府城就在今天的臺南，「一府二鹿三艋舺」的「一府」就是這裡。',ob:{t:'收集書卷《國學常識》和《English Phrases》',ok:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return !!(d.got&&d.got['29']&&d.got['30']);}}},
 {id:'m1046',cat:'map',code:'1046',ic:'🍶',name:'滁州',eff:'解鎖隱藏地圖「滁州」',at:'map',tv:'1046 年，被貶到滁州的歐陽脩寫下〈醉翁亭記〉，那年他還不到四十歲，卻自稱「醉翁」。',ob:{t:'收集歐陽脩的兩張書卷《賣油翁》和《醉翁亭記》',ok:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return !!(d.got&&d.got['38']&&d.got['46']);}}},
 {id:'m1080',cat:'map',code:'1080',ic:'🌙',name:'黃州',eff:'解鎖隱藏地圖「黃州」',at:'map',tv:'1080 年蘇軾因為「烏臺詩案」被貶到黃州，在這裡寫出〈赤壁賦〉和〈記承天寺夜遊〉。',ob:{t:'用「蘇軾」贏 3 場大富翁（3 人以上）',ok:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return ((d.win&&d.win.kid)||0)>=3;},p:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return [Math.min(3,(d.win&&d.win.kid)||0),3];}}},
 {id:'m0736',cat:'map',code:'0736',ic:'🏔️',name:'泰山',eff:'解鎖隱藏地圖「泰山」',at:'map',tv:'杜甫年輕時遊歷齊魯，大約在 736 年寫下〈望嶽〉：「會當凌絕頂，一覽眾山小。」',ob:{t:'用「杜甫」玩 3 場多人連線大富翁',ok:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return ((d.net&&d.net.dad)||0)>=3;},p:()=>{const d=(()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}})();return [Math.min(3,(d.net&&d.net.dad)||0),3];}}},
 {id:'m1766',cat:'map',code:'1766',ic:'🛕',name:'蘭若寺',eff:'解鎖隱藏地圖「蘭若寺」',at:'map',tv:'《聊齋志異》寫成後一直是手抄本，到 1766 年才第一次刻印出版（青柯亭本）。蘭若寺就是〈聶小倩〉裡的荒寺。',ob:{t:'用「蒲松齡」或「紀昀」玩完 1 場大富翁',ok:d=>!!(d.st&&d.st.chars&&(d.st.chars.pusongling||d.st.chars.jiyun))}},
 {id:'m1903',cat:'map',code:'1903',ic:'🏮',name:'京城官場',eff:'解鎖隱藏地圖「京城官場」',at:'map',tv:'李寶嘉的《官場現形記》從 1903 年開始在報紙上連載，寫盡晚清官場的捐官、貪污和送禮。',ob:{t:'用「劉鶚」或「李寶嘉」玩完 1 場大富翁',ok:d=>!!(d.st&&d.st.chars&&(d.st.chars.liue||d.st.chars.libaojia))}},
 {id:'o1111',cat:'other',code:'1111',ic:'👥',name:'臥龍與書聖',eff:'同時解鎖「諸葛亮」「王羲之」',at:'char',tv:'1111 排排站，就像兩對好朋友手牽手一起登場。',ob:T.cards(['c0227','c0353'],'取得「諸葛亮」「王羲之」兩張卡')},
 {id:'o1010',cat:'other',code:'1010',ic:'🌏',name:'世界名人',eff:'同時解鎖哥倫布、亞里斯多德、凱撒大帝、一休和尚、松尾芭蕉',at:'char',tv:'Hello！Ciao！こんにちは！五位外國朋友坐船來報到。',ob:T.cards(['c1492','c0384','c0047','c1394','c1689'],'取得五位世界名人的卡')},
 {id:'o9448',cat:'other',code:'9448',ic:'🎮',name:'小遊戲密技',eff:'開啟「💜 極難」和隱藏小遊戲',at:'map',tv:'準備好了嗎？手指頭要先暖身囉！',ob:T.storyN(3)},
 {id:'o9999',cat:'other',code:'9999',ic:'💰',name:'十萬兩',eff:'所有玩家開始資金 100000 兩',at:'char',tv:'九九九九，錢多到數不完……小心別被搶走！',ob:T.wins(10)},
 {id:'o9168',cat:'other',code:'9168',ic:'🎒',name:'百寶袋',eff:'每位玩家每種道具各 1 個',at:'map',tv:'91「68」——一路發，每樣寶貝都先拿一個！',ob:T.games(20)},
 {id:'o0000',cat:'other',code:'0000',ic:'💸',name:'窮書生',eff:'所有玩家（含電腦）資金只剩 1000 兩',at:'map',tv:'大家都變成窮書生，一切從零開始！',ob:T.games(12)},
 {id:'o0208',cat:'other',code:'0208',ic:'📖',name:'說書人',eff:'開放事件設定「📖 三國事件」：所有地圖都會出現說書亭',at:'map',tv:'西元 208 年的赤壁之戰，是《三國演義》裡最精彩的一段。',ob:{t:'大富翁玩完 3 局三國地圖',ok:d=>((d.st.mapn||{}).sanguo||0)>=3,p:d=>[Math.min(3,(d.st.mapn||{}).sanguo||0),3]}},
 {id:'o1925',cat:'other',code:'1925',ic:'🗝️',name:'萬能鑰匙',eff:'一次解鎖所有隱藏角色',at:'char',tv:'恭喜收集完成！這就是傳說中的萬能鑰匙。',ob:null,secret:1},
 {id:'o0707',cat:'other',code:'7070',ic:'🧹',name:'洗心革面',eff:'清除所有秘技，只留下自己達成的卡片',at:'char',tv:'用了秘技想重新來過？輸入這組暗號，一切回到自己的真本事！',ob:null,secret:1,noTick:1},
];
CARDS.forEach((c,i)=>c.no=i+1);
const OB={c0353:T.chars(3),c1394:T.mp(1),c1689:T.maps(3),c0227:T.story('gorilla'),c1001:T.story('dad'),c1224:T.story('kid'),c1492:T.maps(5),
 c5438:T.qn(50),c5411:T.qn(100),c0384:T.storyN(5),c1212:T.storyN(8),c0047:T.wins3(8),'c????':T.storyN(10),
 m1204:T.story('swallow'),m1127:T.story('mom'),m0366:T.story('bro'),m0514:T.story('fish'),m1114:T.wins3(1),m0229:T.wins3(3),
 m0794:T.storyAny(['ikkyu','basho']),m0753:T.story('caesar'),m1325:T.story('colum'),
 o9448:T.mgk(10),o9999:T.wins3(12),o9168:T.chars(12),o0000:T.mp(3)};
CARDS.forEach(c=>{if(OB[c.id])c.ob=OB[c.id];});
/* 卡片 → 效果 */
const EKEY={c1212:'b',c1001:'c',c1224:'d','c????':'e',c0227:'a1',c0353:'a2',c5411:'f',c5438:'g',c1492:'h1',c0384:'h2',c0047:'h3',c1394:'h4',c1689:'h5',c0179:'h6',c0790:'h7',c1640:'h8',c1724:'h9',c1857:'h10',c1867:'h11',
 m1204:'nantou',m1114:'hsinchu',m1127:'lin',m0229:'jin',m0366:'dun',m0514:'su',m0794:'heian',m0753:'roma',m1325:'aztec',m0220:'sanguo',m1684:'fucheng',m1046:'chuzhou',m1080:'huangzhou',m0736:'taishan',m1766:'lanruo',m1903:'jingcheng',o0208:'sgev',o9448:'mg'};
const CHK={o9999:'rich',o9168:'items',o0000:'poor'};
const GRP={o1111:['c0227','c0353'],o1010:['c1492','c0384','c0047','c1394','c1689'],o1925:CARDS.filter(c=>c.cat==='char').map(c=>c.id)};
const AT={char:'人物頁面輸入',map:'地圖頁面輸入'};
const CAT={all:'全部',char:'人物',map:'地圖',other:'其他'};
const others=CARDS.filter(c=>!c.secret);
T.all={t:'收集其他全部卡片',ok:d=>others.every(c=>d.ok?d.ok[c.id]:d.got[c.id])};
CARDS.find(c=>c.id==='o1925').ob=T.all;CARDS.find(c=>c.id==='o0707').ob=T.all;

/* 檢查條件，回傳新拿到的卡 */
/* d.ok[id]=1 表示「條件真的達成」；用暗號拿到的卡只有 d.got，沒有 d.ok */
const LATE=new Set();
function check(d){const nw=[];const init=!d.okInit;d.ok=d.ok||{};
  for(let k=0;k<6;k++){let ch=false;CARDS.forEach(c=>{if(d.ok[c.id]||!c.ob||!c.ob.ok(d))return;d.ok[c.id]=1;ch=true;
    if(!d.got[c.id]){d.got[c.id]=1;nw.push(c);}else if(!init){LATE.add(c.id);nw.push(c);}});if(!ch)break;}
  if(init)d.okInit=1;return nw;}
let NQ=[];function gain(list){if(!list.length)return;list.forEach(c=>{if(!NQ.includes(c))NQ.push(c);});try{localStorage.setItem('gwNewNote','1');localStorage.setItem('gwDirty','1');}catch(e){}setTimeout(flush,300);}
function markCode(page,code){const c=CARDS.find(x=>x.code===code&&x.at===page);if(!c)return;const d=ld();const nw=[];if(!d.got[c.id]){d.got[c.id]=1;nw.push(c);}nw.push(...check(d));sv(d);gain(nw);}
window.CARDS_API={list:CARDS,load:ld,check:()=>{const d=ld();const nw=check(d);sv(d);return nw;}};

/* ---------- 勾選：已取得＋勾選的卡片才生效；暗號只是這次的臨時秘技 ---------- */
const SESS={u:{},c:{}};
const isOn=(d,id)=>!!(d.got[id]&&d.on&&d.on[id]);
function hasCardKey(k){const d=ld();return Object.keys(EKEY).some(id=>EKEY[id]===k&&d.got[id]);}
function onKey(k){const d=ld();return Object.keys(EKEY).some(id=>EKEY[id]===k&&isOn(d,id));}
let HOLD=0;
function apply(){try{if(HOLD||typeof UNLOCK!=='object'||!UNLOCK)return;if(window.CUP&&CUP.role==='student'&&CUP.inTable)return;/* 團體戰桌上：人物、地圖、秘技照房主的設定，不套自己的卡片 */const d=ld();
  Object.keys(EKEY).forEach(id=>{const k=EKEY[id];UNLOCK[k]=!!(isOn(d,id)||SESS.u[k]);});
  ['a','h'].forEach(k=>{UNLOCK[k]=!!SESS.u[k];});
  if(typeof CHEAT==='object'&&CHEAT){Object.keys(CHK).forEach(id=>{const k=CHK[id];CHEAT[k]=!!(isOn(d,id)||SESS.c[k]);});if(CHEAT.rich&&CHEAT.poor){if(SESS.c.poor&&!isOn(d,'o9999'))CHEAT.rich=false;else CHEAT.poor=false;}}
}catch(e){}}
function toggle(id,force){const d=ld();d.on=d.on||{};const ids=GRP[id]?GRP[id].filter(x=>d.got[x]):[id];if(!ids.length)return;
  const v=force!=null?force:!(GRP[id]?ids.every(x=>d.on[x]):d.on[id]);ids.forEach(x=>{if(v)d.on[x]=1;else delete d.on[x];});
  if(v&&id==='o9999')delete d.on.o0000;if(v&&id==='o0000')delete d.on.o9999;sv(d);apply();}
/* 5487 也把書卷集全部開啟（標記成 gift，7070 會收回；之後真的在文庫抽到就算自己的） */
function scrGift(){try{if(!window.SCR)return;const s=SCR.ld();s.gift=s.gift||{};SCR.C.forEach(c=>{if(!s.got[c.id]){s.got[c.id]=1;s.gift[c.id]=1;}});SCR.sv(s);}catch(e){}}
function scrUngift(){try{if(!window.SCR)return 0;const s=SCR.ld();const ks=Object.keys(s.gift||{});ks.forEach(id=>{delete s.got[id];});delete s.gift;SCR.sv(s);return ks.length;}catch(e){return 0;}}
function grantAll(){try{localStorage.setItem('gwDev','1');}catch(e){}scrGift();const d=ld();d.on=d.on||{};CARDS.forEach(c=>{d.got[c.id]=1;if(c.cat!=='other')d.on[c.id]=1;});sv(d);apply();try{renderHome();}catch(e){}try{if(document.querySelector('#setup.on'))renderSetup();}catch(e){}}
/* 7070：清除所有秘技（只留下真的達成條件的卡片） */
async function clearCheats(){const d=ld();check(d);sv(d);const rm=CARDS.filter(c=>d.got[c.id]&&!(d.ok&&d.ok[c.id]));
  let dev=false;try{dev=localStorage.getItem('gwDev')==='1';}catch(e){}const ses=Object.keys(SESS.u).length+Object.keys(SESS.c).length;let sgn=0;try{sgn=Object.keys((window.SCR&&SCR.ld().gift)||{}).length;}catch(e){}
  if(!rm.length&&!dev&&!ses&&!sgn){try{unlockPop('✅ 目前沒有任何秘技效果，卡片都是自己達成的');}catch(e){}return;}
  const list=rm.slice(0,12).map(c=>c.name).join('、')+(rm.length>12?` 等 ${rm.length} 張`:'');
  const yes=typeof ask==='function'?await ask(null,'🧹 清除所有秘技？',`<div style="text-align:left;line-height:1.8">會收回用暗號拿到、但條件還沒達成的卡片${rm.length?`（共 <b>${rm.length}</b> 張）：<br><small style="color:#8a6a4a">${list}</small>`:'（目前沒有）'}${sgn?`<br>用 5487 開啟、但還沒在文庫抽到的書卷（${sgn} 張）也會收回。`:''}<br>暗號臨時開啟的人物、地圖和秘技也會一起關掉。<br><b>自己破關、達成條件拿到的卡片都會保留。</b><br>之後真的達成條件，還是會再拿到卡片。</div>`,'確定清除','取消'):confirm('清除所有秘技？');
  if(!yes)return;const d2=ld();d2.on=d2.on||{};rm.forEach(c=>{delete d2.got[c.id];delete d2.on[c.id];});sv(d2);const sg=scrUngift();
  try{localStorage.removeItem('gwDev');}catch(e){}SESS.u={};SESS.c={};apply();
  try{renderHome();}catch(e){}try{if(document.querySelector('#setup.on'))renderSetup();}catch(e){}try{setupBar();}catch(e){}try{if(LASTBOX&&document.body.contains(LASTBOX))render(LASTBOX);}catch(e){}
  try{sfx.click();}catch(e){}try{unlockPop(`🧹 秘技已全部清除${rm.length?`，收回 ${rm.length} 張卡片`:''}${sg?`、${sg} 張書卷`:''}；自己拿到的卡片和書卷都還在`);}catch(e){}}
let pend=null;
const SRC={codeCharBtn:'codeChar',codeChar:'codeChar',stCodeBtn:'stCode',stCode:'stCode',codeMapBtn:'codeMap',codeMap:'codeMap'};
function grab(id,e){const el=document.getElementById(SRC[id]);if(!el)return;const v=el.value.trim();if(!v)return;
  if(/^\d{4}$/.test(v)&&qh('gw:'+v)==='uqyakj'){e.preventDefault();e.stopImmediatePropagation();el.value='';grantAll();try{sfx.secret();}catch(_){}try{unlockPop('🎉 隱藏要素全開！所有卡片和書卷都拿到了，人物和地圖已經幫你勾好；圖鑑裡每位人物的晚年介紹和劇情回顧也都能看了');}catch(_){}return;}
  if(v==='7070'){e.preventDefault();e.stopImmediatePropagation();el.value='';clearCheats();return;}
  const bu=Object.assign({},UNLOCK||{}),bc=Object.assign({},CHEAT||{});HOLD=1;
  setTimeout(()=>{HOLD=0;
    Object.keys(UNLOCK||{}).forEach(k=>{if(UNLOCK[k]&&!bu[k])SESS.u[k]=1;});
    Object.keys(CHEAT||{}).forEach(k=>{if(CHEAT[k]&&!bc[k]){SESS.c[k]=1;if(k==='rich')delete SESS.c.poor;if(k==='poor')delete SESS.c.rich;}});apply();try{setupBar();}catch(e){}},30);}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#codeCharBtn,#codeMapBtn,#stCodeBtn');if(b)grab(b.id,e);},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&SRC[e.target.id])grab(e.target.id,e);},true);
['renderHome','renderSetup'].forEach(fn=>{try{const o=window[fn];if(typeof o!=='function')return;window[fn]=function(){apply();const r=o.apply(this,arguments);try{if(fn==='renderSetup')setupBar();}catch(e){}return r;};}catch(e){}});
function setupBar(){const sc=document.getElementById('setup');if(!sc)return;let b=document.getElementById('cardOnBar');const tb=sc.querySelector('.topbtns');if(!tb)return;
  if(!b){b=document.createElement('div');b.id='cardOnBar';tb.insertAdjacentElement('afterend',b);}
  const d=ld();const L=CARDS.filter(c=>!GRP[c.id]&&isOn(d,c.id));const ses=Object.keys(SESS.u).length+Object.keys(SESS.c).length;
  const part=k=>{const a=L.filter(c=>c.cat===k);if(!a.length)return '';return k!=='other'&&a.length>4?`<span class="cob-${k}">${k==='char'?'人物':'地圖'} ${a.length} 張</span>`:a.map(c=>`<span class="cob-${c.cat}">${c.name}</span>`).join('');};
  b.innerHTML=(L.length?`<div class="cob">🃏 卡片效果啟用中：${part('char')}${part('map')}${part('other')}<small>到「📚 圖鑑 → 卡片」可以取消</small></div>`:'')+(ses?'<div class="cob warn">⚠️ 有用暗號臨時開啟的內容：用到它們的那一局不列入紀錄</div>':'');}
/* 這局有沒有用到「只靠暗號」的東西 */
function taintOf(){try{const why=[];const hid=k=>k&&!onKey(k);
  if(G.M&&G.M.hidden&&!onKey(G.M.hidden))why.push('地圖');
  if(G.players.some(p=>!p.cpu&&p.char&&p.char.hidden&&hid(p.char.hidden)))why.push('人物');
  if(Object.keys(SESS.c).some(k=>CHEAT&&CHEAT[k]))why.push('秘技');
  return why;}catch(e){return [];}}
try{const _sg=startGame;startGame=function(){apply();let keep=null;if(window.__stStart&&typeof CHEAT==='object'){keep=Object.assign({},CHEAT);CHEAT.rich=CHEAT.items=CHEAT.poor=false;}let r;try{r=_sg.apply(this,arguments);}finally{if(keep)Object.assign(CHEAT,keep);}try{if(G){const w=taintOf();G.__taint=w.length?w:null;G.__ccheat=!!(CHEAT&&(CHEAT.rich||CHEAT.items));
  if(G.__taint)setTimeout(()=>{try{if(!G.story)toast('⚠️ 這局使用了暗號，不列入紀錄',3200);}catch(e){}},900);}}catch(e){}return r;};}catch(e){}
window.CARDS_API.hasKey=hasCardKey;window.CARDS_API.apply=apply;window.CARDS_API.sess=SESS;

/* 一局結束 → 統計 */
function meOf(p){try{if(typeof NET==='object'&&NET.role==='client')return p.remote===NET.me;}catch(e){}return !p.cpu&&!p.remote;}
try{const _sr=showResults;showResults=function(){const r=_sr.apply(this,arguments);
  try{if(G&&G.__taint&&!G.story){const ch=document.getElementById('champ');if(ch&&!ch.querySelector('.taintN'))ch.insertAdjacentHTML('beforeend','<div class="taintN">⚠️ 這局使用了暗號，不列入紀錄</div>');}}catch(e){}
  try{if(G&&!G.__cardCounted&&!G.story&&!G.__taint){G.__cardCounted=1;const d=ld(),st=d.st;st.games=(st.games||0)+1;if(G.key){st.maps[G.key]=1;st.mapn=st.mapn||{};st.mapn[G.key]=(st.mapn[G.key]||0)+1;}
    st.chars=st.chars||{};const mine=G.players.filter(meOf);mine.forEach(p=>{if(p.char&&p.char.id)st.chars[p.char.id]=1;});
    let net=false;try{net=typeof NET==='object'&&!!NET.role;}catch(e){}if(net)st.mp=(st.mp||0)+1;
    const rk=G.players.slice().sort((a,b)=>total(b)-total(a));if(rk[0]&&meOf(rk[0])&&!G.__ccheat){st.wins=(st.wins||0)+1;if(G.players.length>=3)st.wins3=(st.wins3||0)+1;}
    const nw=check(d);sv(d);setTimeout(()=>gain(nw),1800);}}catch(e){}
  return r;};}catch(e){}

/* 小遊戲：玩完一局記錄（極難不計分） */
window.MGREC=function(g,lv0,hp,out){try{if(typeof G!=='undefined'&&G&&G.__taint)return;if(g.hidden&&!onKey('mg'))return;}catch(e){}const d=ld(),st=d.st;st.mg=st.mg||{};st.mgN=(st.mgN||0)+1;const r=st.mg[g.id]=st.mg[g.id]||{};r.n=(r.n||0)+1;const sc=out.score||0;
  if(hp){if(sc>(r.hp||0))r.hp=sc;}else if(lv0>=1&&lv0<=3){const k='emh'[lv0-1];if(r[k]==null||sc>r[k])r[k]=sc;}
  const nw=check(d);sv(d);if(nw.length)setTimeout(()=>gain(nw),2600);};
const fmtN=n=>Number(n||0).toLocaleString();
const LVC=[['e','簡','#2f6b3a','#e7f3e3'],['m','普','#a0602a','#fff1de'],['h','難','#b3261e','#fdeaea']];
window.MGSCORE={
  get:id=>(ld().st.mg||{})[id]||null,
  head(id,hp){const r=this.get(id);if(!r||(hp?r.hp==null:!LVC.some(([k])=>r[k]!=null)))return '<span class="mgsc-none">🏅 還沒有紀錄，來挑戰看看吧！</span>';
    if(hp)return `<span class="mgsc-lab">🏅 最高分</span><b class="mgsc-hp">${fmtN(r.hp)}</b>`;
    return '<span class="mgsc-lab">🏅 最高分</span>'+LVC.map(([k,n,c,b])=>`<span class="mgsc-pill" style="color:${c};background:${b}">${n} ${r[k]!=null?fmtN(r[k]):'—'}</span>`).join('');},
  badge(id,hp){const r=this.get(id);let v;if(hp)v=r&&r.hp!=null?`<b style="font-size:17px;color:#a64b23">${fmtN(r.hp)}</b>`:'<span style="color:#a08a6a">—</span>';
    else v=LVC.map(([k,n,c])=>`<span style="color:${c}">${n} ${r&&r[k]!=null?fmtN(r[k]):'—'}</span>`).join('・');
    return `<div style="position:absolute;top:8px;right:8px;background:#fff1de;border:1.5px solid #e0b070;border-radius:10px;padding:3px 9px;text-align:right;line-height:1.35;font-size:13px"><div style="font-size:11px;color:#a0602a">🏅 最高分${hp?'':'（一般模式）'}</div>${v}</div>`;},
  table(){const M=window.MG;if(!M)return;const all=(M.GAMES||[]),cats=M.cats||{};const mg=ld().st.mg||{};
    const tt=r=>r&&LVC.some(([k])=>r[k]!=null)?LVC.map(([k,n,c])=>r[k]!=null?`<span style="color:${c}">${n} ${fmtN(r[k])}</span>`:`<span style="color:#b0a08a">${n} —</span>`).join('・'):'<span style="color:#b0a08a">—</span>';
    const rows=Object.entries(cats).map(([ck,[ci,cn]])=>{const L=all.filter(g=>g.cat===ck);if(!L.length)return '';
      return `<div class="mgst-cat">${ci} ${cn}</div>`+L.map(g=>{const r=mg[g.id];const none=!r||(r.hp==null&&!LVC.some(([k])=>r[k]!=null));
        return `<div class="mgst-row"><span>${g.icon} ${g.name}</span>${none?'<span style="color:#b0a08a">—</span><span style="color:#b0a08a">—</span>':`<span>${tt(r)}</span><span>${r.hp!=null?`<b style="color:#a64b23">${fmtN(r.hp)}</b>`:'<span style="color:#b0a08a">—</span>'}</span>`}</div>`;}).join('');}).join('');
    const html=`<div style="text-align:center;font-size:13px;color:#8a6a4a;margin-bottom:6px">各難度最高分・極難不計分</div><div class="mgst"><div class="mgst-row mgst-h"><span>小遊戲</span><span>⏱️ 計時</span><span>❤️ 血量</span></div>${rows}</div>`;
    try{(typeof localModal==='function'?localModal:modal)({local:true,title:'🏅 小遊戲得分紀錄',cls:'wide',html,buttons:[{t:'關閉',v:1}]});}catch(e){}}
};

/* 自修：每題都記（答對答錯都算），依國一／國二／國三記不重複題目 */
function qh(t){let h=2166136261>>>0;t=String(t);for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(36);}
function soloStudy(){try{return typeof MODE!=='undefined'&&MODE==='quiz'&&typeof setup==='object'&&setup&&setup.solo&&setup.solo!=='gym'&&typeof QZ!=='undefined'&&QZ&&!(typeof NET==='object'&&NET.role);}catch(e){return false;}}
function recQ(p,q){if(!soloStudy()||!p||p.cpu||p.remote||!q)return;const d=ld(),st=d.st;st.qn=(st.qn||0)+1;const lv=q[5];if(lv==='e'||lv==='j'||lv==='s'){st.qs=st.qs||{e:{},j:{},s:{}};st.qs[lv]=st.qs[lv]||{};st.qs[lv][qh(q[0])]=1;}
  const nw=check(d);sv(d);if(nw.length)gain(nw);}
['qzGain','qzLose'].forEach(fn=>{try{const o=window[fn];if(typeof o!=='function')return;window[fn]=function(p,q){try{recQ(p,q);}catch(e){}return o.apply(this,arguments);};}catch(e){}});
let QTOT=null;function qTot(){if(QTOT)return QTOT;const t={e:new Set(),j:new Set(),s:new Set()};try{Object.values(QBANK).forEach(a=>a.forEach(q=>{if(t[q[5]])t[q[5]].add(q[0]);}));}catch(e){}QTOT={e:t.e.size,j:t.j.size,s:t.s.size};return QTOT;}

/* 樣式 */
const st=document.createElement('style');st.textContent=`
.cdx-tabs{display:flex;justify-content:center;gap:8px;margin:4px 0 14px}
.cdx-tabs button{font:inherit;font-size:17px;padding:7px 26px;border-radius:99px;border:2.5px solid #e3cfa6;background:#fff;color:#7a5a3a;cursor:pointer}
.cdx-tabs button.on{background:#a64b23;border-color:#a64b23;color:#fff6ea;font-weight:900}
.cdx-wrap{position:relative;padding-top:30px;margin:0 auto;max-width:980px}
.cdx-bm{position:absolute;top:0;left:18px;display:flex;gap:4px;z-index:1}
.cdx-bm button{font:inherit;font-size:14px;border:0;border-radius:10px 10px 0 0;padding:6px 12px 8px;margin-top:3px;cursor:pointer;color:#7a4a1c;background:#ead6b0}
.cdx-bm button[data-k=map]{background:#d6e3ef;color:#2f5f8f}.cdx-bm button[data-k=other]{background:#e8dcef;color:#6a3f80}
.cdx-bm button.on{margin-top:0;padding-bottom:11px;font-weight:900;background:#a64b23!important;color:#fff6ea!important}
.cdx-frame{position:relative;background:#fdf6e8;border:4px solid #8a5a2b;border-radius:8px;padding:22px 14px 14px;box-shadow:inset 0 0 0 5px #fdf6e8,inset 0 0 0 7px #c99a55,0 6px 0 #d9c49c}
.cdx-frame .cdx-cn{position:absolute;color:#a9773f;font-size:20px;line-height:1}.cdx-cn.a{left:6px;top:5px}.cdx-cn.b{right:6px;top:5px}.cdx-cn.c{left:6px;bottom:5px}.cdx-cn.d{right:6px;bottom:5px}
.cdx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.cdx-card{--b:#c99a55;--bd:#e3c78f;--bg:#fffaf0;--tag:#3f7d4a;--tx:#7a2410;--sub:#a0784a;--chip:#fff1de;--chipt:#7a4a1c;background:var(--bg);border:3px solid var(--b);border-radius:14px;padding:5px;position:relative;animation:cdxIn .35s ease both}
.cdx-card.map{--b:#6f9bc4;--bd:#b5d0ea;--bg:#f3f8fd;--tag:#2f5f8f;--tx:#2f4f7a;--sub:#5a7a9a;--chip:#e6f0fa;--chipt:#2f5f8f}
.cdx-card.other{--b:#a46ab8;--bd:#d6bde2;--bg:#f8f2fb;--tag:#6a3f80;--tx:#4a2a5a;--sub:#8a6a9a;--chip:#efe4f5;--chipt:#6a3f80}
.cdx-card.lock{--b:#4a403a;--bd:#5a4e46;--bg:#2b2622;--tag:#3a332e;--tx:#8a7a6a;--sub:#6a5e54;--chip:#3a332e;--chipt:#d9b87a}
@keyframes cdxIn{from{transform:translateY(8px);opacity:0}}
.cdx-in{border:1.5px dashed var(--bd);border-radius:10px;padding:6px 6px 8px;text-align:center;height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center}
.cdx-no{align-self:flex-end;font-size:11px;color:var(--b);line-height:1.2}
.cdx-code{background:var(--tag);color:#fff;border-radius:8px;padding:1px 10px;font-size:22px;font-weight:900;letter-spacing:5px;font-family:'Courier New',monospace;margin-top:1px}
.cdx-card.lock .cdx-code{color:#8a7a6a}
.cdx-pic{width:64px;height:64px;border-radius:50%;margin:7px auto 3px;display:flex;align-items:center;justify-content:center;font-size:34px;background:var(--chip);border:2.5px solid var(--bd);overflow:hidden}
.cdx-card.map .cdx-pic,.cdx-card.other .cdx-pic{border-radius:14px}
.cdx-pic svg{width:100%;height:100%}
.cdx-card.lock .cdx-pic{background:#1c1916;border-color:#3a332e;color:#5a4e46;filter:grayscale(1)}
.cdx-nm{font-size:16px;font-weight:900;color:var(--tx)}
.cdx-eff{background:var(--chip);color:var(--chipt);border-radius:8px;padding:4px 6px;margin-top:5px;font-size:12.5px;line-height:1.45;width:100%;box-sizing:border-box}
.cdx-use{font-size:12px;color:var(--tag);margin-top:5px;font-weight:700}
.cdx-tv{border-top:1.5px dashed var(--bd);margin-top:6px;padding-top:5px;font-size:12px;color:var(--sub);line-height:1.55;width:100%}
.cdx-prog{font-size:11px;color:#a08a6a;margin-top:3px}

#nov .nc-ob,.nc-ob{margin:6px 4px 0;padding:4px 6px;border-radius:9px;background:#fff3d6;color:#8a4b12;font-size:12.5px;font-weight:800;line-height:1.4}
#newNote{display:none;text-align:center;font-size:15px;font-weight:900;color:rgba(122,36,16,.5);letter-spacing:2px;margin:2px auto 0;pointer-events:none}
#newNote.on{display:block;animation:nnPulse 1.8s ease-in-out infinite}@keyframes nnPulse{50%{color:rgba(166,75,35,.3)}}
#expRem{display:flex;align-items:center;gap:8px;max-width:520px;margin:12px auto 0;background:rgba(255,248,238,.95);border:2px dashed #e0b070;border-radius:14px;padding:7px 10px;font-size:15px;color:#5a3a1a}
#expRem span{flex:1;text-align:left}#expRem .btn{margin:0;padding:5px 12px;font-size:14px}#expRem .erx{border:0;background:none;font-size:16px;color:#a08a6a;cursor:pointer}

.slwrap{display:flex;flex-direction:column;gap:8px;text-align:left}
.slrow{display:flex;gap:10px;align-items:center;background:#fffaf0;border:2px solid #e3cfa6;border-radius:12px;padding:8px 10px}
.slrow.empty{border-style:dashed}.slrow.auto{background:#eef6ea;border-color:#8fc48a}
.slic{width:38px;height:38px;border-radius:9px;background:#a64b23;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;flex:none}
.slrow.empty .slic{background:#e3cfa6;color:#7a5a3a}.slic.auto{background:#3f7d4a;font-size:13px}
.slinf{flex:1;min-width:0;font-size:14px;color:#5a3a1a;line-height:1.5}.slinf span{font-size:13px;color:#7a5a3a}.slinf small{color:#a08a6a}.slinf .slempty{color:#a08a6a}
.slrow .btn{margin:0;padding:6px 12px;font-size:14px;white-space:nowrap}.slbt{display:flex;flex-direction:column;gap:5px}
#ncOv .ubox{width:min(320px,100%)}
.cdx-big .cdx-card{max-width:320px;margin:0 auto;animation:none}.cdx-big .cdx-code{font-size:30px}.cdx-big .cdx-pic{width:96px;height:96px;font-size:52px}.cdx-big .cdx-nm{font-size:22px}.cdx-big .cdx-eff,.cdx-big .cdx-use{font-size:15px}.cdx-big .cdx-tv,.cdx-big .cdx-prog{font-size:14px}.cdx-big .cdx-no{font-size:13px}
.cdx-ck{position:absolute;top:-9px;left:-7px;width:30px;height:30px;border-radius:9px;border:2.5px solid var(--b);background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff;z-index:2;padding:0;font-family:inherit}
.cdx-card.on{border-color:#3f7d4a;box-shadow:0 0 0 3px #cfe8c4}.cdx-card.on .cdx-ck{background:#3f7d4a;border-color:#fff}
.cdx-use2{position:absolute;top:-9px;right:8px;background:#3f7d4a;color:#fff;font-size:11px;border-radius:8px;padding:1px 8px;z-index:2}
.cdx-bar{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;background:#fff;border:1.5px solid #e3cfa6;border-radius:12px;padding:6px 10px;font-size:14px;color:#5a3a1a;margin-bottom:12px}
.cdx-bar button{font:inherit;font-size:13px;border:1.5px solid #c9a97a;background:#fff8ee;color:#7a4a1c;border-radius:12px;padding:3px 10px;cursor:pointer}
.cdx-bar small{margin-left:auto;color:#8a6a4a}
.cdx-x{font-size:11px;color:#a46ab8;margin-top:3px}
#cardOnBar .cob{background:#fff8ee;border:1.5px dashed #e0b070;border-radius:12px;padding:6px 10px;margin:6px 0;font-size:14px;color:#5a3a1a;line-height:1.8}
#cardOnBar .cob span{display:inline-block;border-radius:8px;padding:0 7px;margin:0 3px;font-size:13px;background:#e7f3e3;color:#2f6b3a}#cardOnBar .cob span.cob-map{background:#e6f0fa;color:#2f5f8f}#cardOnBar .cob span.cob-other{background:#efe4f5;color:#6a3f80}
#cardOnBar .cob small{display:block;color:#8a6a4a;font-size:12px}#cardOnBar .cob.warn{border-color:#e09080;background:#fdf0ec;color:#a3322d}
.taintN{margin-top:6px;font-size:14px;color:#a3322d;background:#fdf0ec;border-radius:10px;padding:4px 10px;display:inline-block}
.cdx-slogan{text-align:center;margin-top:12px;font-size:14px;color:#7a4a1c;background:#fff1de;border:1.5px dashed #e0b070;border-radius:18px;padding:7px 10px}
.cdx-sum{text-align:center;font-size:13px;color:#8a6a4a;margin-bottom:8px}

#mgOv .mgt.mgscH{flex:1;display:flex;justify-content:center;align-items:center;gap:7px;flex-wrap:wrap;font-size:15px;font-weight:700}
.mgsc-lab{color:#a0602a}.mgsc-pill{border-radius:10px;padding:1px 9px;font-size:14px}.mgsc-hp{color:#a64b23;font-size:19px}.mgsc-none{color:#a08a6a;font-size:14px;font-weight:600}
.mgst{border:1.5px solid #e3cfa6;border-radius:10px;overflow:hidden;background:#fffaf0}
.mgst-row{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) minmax(0,.8fr);font-size:14px;color:#5a3a1a;border-top:1px dashed #e3cfa6}
.mgst-row>span{padding:6px 8px}.mgst-row>span+span{border-left:1px dashed #e3cfa6}
.mgst-h{background:#ead6b0;color:#7a4a1c;font-weight:900;border-top:0}
.mgst-cat{background:#f3e6cc;color:#7a4a1c;font-size:13px;font-weight:900;padding:3px 8px}
.mgst-none{grid-column:span 2;color:#a08a6a}
.rec-top{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid #e3cfa6;border-radius:14px;padding:10px 12px}
.rec-top .ic{width:56px;height:56px;border-radius:50%;background:#fff1de;border:2.5px solid #f0a040;display:flex;align-items:center;justify-content:center;font-size:28px;flex:none}
.rec-bar{height:9px;background:#efe3cc;border-radius:5px;overflow:hidden;margin-top:5px}.rec-bar i{display:block;height:100%;background:#f0a040}
.rec-sec{margin-top:10px;border-radius:12px;padding:8px 12px;border:1.5px solid var(--bd);background:var(--bg)}
.rec-sec h4{margin:0 0 4px;font-size:16px;color:var(--tc)}
.rec-li{display:flex;justify-content:space-between;gap:8px;padding:5px 2px;border-top:1px dashed var(--bd);font-size:15px;color:#5a3a1a}
.rec-li:first-of-type{border-top:0}.rec-li b{color:var(--tc)}
@media(max-width:420px){.cdx-tabs button{padding:6px 14px;font-size:15px}.rec-li{font-size:14px}}
@media(max-width:420px){.cdx-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cdx-bm button{font-size:13px;padding:5px 9px 7px}.cdx-code{font-size:19px;letter-spacing:4px}}
.cdx-card.chk{position:relative}.cdx-card.chk .cdx-in{filter:saturate(.55)}
.cdx-chk{position:absolute;top:-12px;right:14px;background:linear-gradient(#ffb74d,#f57c00);color:#fff;font-weight:900;font-size:12px;padding:3px 10px 3px 8px;border-radius:10px;border:2px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.25);z-index:3;pointer-events:none;white-space:nowrap}
`;document.head.appendChild(st);

let CUR='all';
function cardHTML(c,d){const got=!!d.got[c.id];
  if(!got){const pr=c.ob&&c.ob.p?c.ob.p(d):null;
    if(c.secret&&!others.every(x=>d.got[x.id]))return `<div class="cdx-card lock other" data-cid="${c.id}" onclick="window.CARDS_UI&&CARDS_UI.prev('${c.id}')" style="cursor:pointer"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">????</div><div class="cdx-pic">❔</div><div class="cdx-nm">傳說中的卡片</div><div class="cdx-eff">🔑 取得方式<br>收集其他全部卡片後出現</div></div></div>`;
    return `<div class="cdx-card lock" data-cid="${c.id}" onclick="window.CARDS_UI&&CARDS_UI.prev('${c.id}')" style="cursor:pointer"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">????</div><div class="cdx-pic">🔒</div><div class="cdx-nm">？？？</div><div class="cdx-eff">🔑 取得方式<br>${c.ob?c.ob.t:'—'}</div>${pr?`<div class="cdx-prog">進度 ${Math.min(pr[0],pr[1])} / ${pr[1]}</div>`:''}</div></div>`;}
  const pic=c.av&&typeof avatar==='function'?avatar(c.av):(c.ic||'🃏');const on=GRP[c.id]?GRP[c.id].filter(x=>d.got[x]).every(x=>isOn(d,x)):isOn(d,c.id);
  const chk=!(d.ok&&d.ok[c.id]);
  return `<div class="cdx-card ${c.cat==='char'?'':c.cat} ${on?'on':''} ${chk?'chk':''}" data-cid="${c.id}" onclick="window.CARDS_UI&&CARDS_UI.prev('${c.id}')" style="cursor:pointer">${c.noTick?'':`<button class="cdx-ck" data-ck="${c.id}" aria-label="勾選${c.name}">${on?'✓':''}</button>`}${chk?'<span class="cdx-chk">🔑 暗號取得</span>':''}${on?'<span class="cdx-use2">使用中</span>':''}<div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">${c.code}</div><div class="cdx-pic">${pic}</div><div class="cdx-nm">${c.name}</div><div class="cdx-eff">${c.eff}</div><div class="cdx-use">📍 使用方式：${AT[c.at]}</div>${c.id==='o9999'?'<div class="cdx-x">⚠️ 跟「窮書生」只能二選一</div>':c.id==='o0000'?'<div class="cdx-x">⚠️ 跟「十萬兩」只能二選一</div>':''}<div class="cdx-tv">💡 ${c.tv}</div></div></div>`;}
function render(box){LASTBOX=box;const d=ld();const nw=check(d);sv(d);if(nw.length)gain(nw);
  const cnt=k=>{const L=k==='all'?CARDS:CARDS.filter(c=>c.cat===k);return `${L.filter(c=>d.got[c.id]).length}/${L.length}`;};
  const L=CUR==='all'?CARDS:CARDS.filter(c=>c.cat===CUR);
  box.innerHTML=`<div class="cdx-wrap"><div class="cdx-bm">${Object.keys(CAT).map(k=>`<button data-k="${k}" class="${CUR===k?'on':''}">${CAT[k]} ${cnt(k)}</button>`).join('')}</div>
   <div class="cdx-frame"><span class="cdx-cn a">❖</span><span class="cdx-cn b">❖</span><span class="cdx-cn c">❖</span><span class="cdx-cn d">❖</span>
   <div class="cdx-bar">☑️ 已啟用 <b style="color:#2f6b3a">${CARDS.filter(c=>!GRP[c.id]&&isOn(d,c.id)).length}</b> 張${CUR==='char'||CUR==='map'?'<button data-all="1">全部勾選</button><button data-all="0">全部取消</button>':''}<small>單人故事模式不套用</small></div>
   <div class="cdx-grid">${L.map(c=>cardHTML(c,d)).join('')}</div>
   <div class="cdx-slogan">🃏 在暗號欄輸入卡片上的號碼，就會發生效果喔！</div></div></div>`;
  box.querySelectorAll('.cdx-bm button').forEach(b=>b.onclick=()=>{try{sfx.click();}catch(e){}CUR=b.dataset.k;render(box);});
  box.querySelectorAll('[data-ck]').forEach(b=>b.onclick=e=>{e.stopPropagation();try{sfx.click();}catch(_){}toggle(b.dataset.ck);refresh(box);});
  box.querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{const v=b.dataset.all==='1';const d2=ld();CARDS.filter(c=>c.cat===CUR&&d2.got[c.id]).forEach(c=>toggle(c.id,v));try{sfx.click();}catch(_){}refresh(box);});}


/* ---------- 獲得新卡片：慶祝視窗 ---------- */
function cheer(){try{sfx.fanfare();}catch(e){}try{const c=ac();if(!c||!SND.on)return;const len=.06;
  for(let i=0;i<14;i++){const t=c.currentTime+.15+Math.random()*1.3,b=c.createBuffer(1,Math.floor(c.sampleRate*len),c.sampleRate),d=b.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/d.length,3);
    const src=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();f.type='highpass';f.frequency.value=900+Math.random()*1500;src.buffer=b;g.gain.value=.25+Math.random()*.25;src.connect(f);f.connect(g);g.connect(SND.out);src.start(t);}
  [784,988,1175,1568].forEach((f,i)=>tone(f,.35,'triangle',.06,1.0+i*.09));}catch(e){}}
const nov=document.createElement('div');nov.className='uov';nov.id='ncOv';document.body.appendChild(nov);
let NIDX=0,NSHOW=false,NCK={};
const ncCan=c=>!c.noTick&&!CHK[c.id]&&c.id!=='o9448';
function safeNow(){try{if(document.querySelector('#mgOv.on,#stOv.on,#modal.on,#gdOv.on,#unlockOv.on,#rhOv.on,.celeb,#endov.on'))return false;const sc=document.querySelector('.screen.on');const id=sc&&sc.id;return !id||['title','home','setup','over','story'].includes(id);}catch(e){return false;}}
function flush(){if(NSHOW||!NQ.length||!safeNow())return;NSHOW=true;NCK={};NQ.forEach(c=>{if(ncCan(c))NCK[c.id]=true;});try{tn.classList.remove('on');}catch(_){}NIDX=0;drawN();nov.classList.add('on');cheer();}
function drawN(){const c=NQ[NIDX],d=ld();const cheatC=!!CHK[c.id]||c.id==='o9448',noT=!!c.noTick;const on=GRP[c.id]?GRP[c.id].filter(x=>d.got[x]).every(x=>isOn(d,x)):isOn(d,c.id);
  const pic=c.av&&typeof avatar==='function'?avatar(c.av):(c.ic||'🃏');
  nov.innerHTML=`<div class="ubox"><span class="ucn a">❀</span><span class="ucn b">❀</span><span class="ucn c">❀</span><span class="ucn d">❀</span><div class="urib">${LATE.has(c.id)?'🏅 條件達成！取得卡片！':'🃏 獲得新卡片！'}</div>
   <div class="ncard ${c.cat}"><div class="cdx-card ${c.cat==='char'?'':c.cat} ${ncCan(c)&&NCK[c.id]?'on':''}" style="max-width:190px;margin:8px auto 0">${ncCan(c)?`<button class="cdx-ck" data-nc="ck" aria-label="勾選使用">${NCK[c.id]?'✓':''}</button>`:''}<div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">${c.code}</div><div class="cdx-pic">${pic}</div><div class="cdx-nm">${c.name}</div><div class="cdx-eff">${c.eff}</div><div class="cdx-use">📍 ${AT[c.at]}</div><div class="nc-ob">🎯 取得條件：${c.ob?c.ob.t:'收集完成'}</div></div></div></div>
   ${NQ.length>1?`<div style="font-size:12px;color:#8a6a4a;margin-top:6px">${NIDX+1} / ${NQ.length} 張</div>`:''}
   ${ncCan(c)?`<div class="nc-st" style="font-size:13px;color:${NCK[c.id]?'#2e7d32':'#8a6a4a'};margin-top:6px;font-weight:800">${NCK[c.id]?'☑️ 已勾選：按確認後直接生效':'⬜ 沒勾選：之後可到圖鑑再勾'}</div>`:''}
   ${NQ.length>1&&NIDX<NQ.length-1?'<div style="display:flex;gap:8px;margin-top:10px"><button class="btn sec" data-nc="next" style="flex:1;margin:0;min-width:0">下一張 ▶</button></div>':''}
   ${cheatC&&!noT?'<div style="font-size:12px;color:#8a6a4a;margin-top:4px">秘技卡要到「📚 圖鑑 → 卡片」自己勾選</div>':noT?'<div style="font-size:12px;color:#8a6a4a;margin-top:4px">在人物頁的暗號欄輸入 7070 就能使用</div>':''}
   <button class="btn green" data-nc="ok" style="width:100%;margin:8px 0 0">確認</button></div>`;}
nov.addEventListener('click',e=>{const b=e.target.closest('[data-nc]');if(!b||b.disabled)return;const k=b.dataset.nc;
  if(k==='ck'){const id=NQ[NIDX].id;NCK[id]=!NCK[id];try{NCK[id]?sfx.coin():sfx.click();}catch(_){}
    /* 只更新勾勾和提示字，不重畫整個視窗（重畫會讓進場動畫重播，畫面閃一下） */
    const on=!!NCK[id];b.textContent=on?'✓':'';const cd=b.closest('.cdx-card');if(cd)cd.classList.toggle('on',on);const st=nov.querySelector('.nc-st');if(st){st.textContent=on?'☑️ 已勾選：按確認後直接生效':'⬜ 沒勾選：之後可到圖鑑再勾';st.style.color=on?'#2e7d32':'#8a6a4a';}}
  else if(k==='next'){NIDX++;drawN();try{sfx.click();}catch(_){}}
  else if(k==='ok'){try{const d=ld();NQ.forEach(c=>{if(!(c.id in NCK))return;const cur=GRP[c.id]?GRP[c.id].filter(x=>d.got[x]).every(x=>isOn(d,x)):isOn(d,c.id);if(!!NCK[c.id]!==cur)toggle(c.id,!!NCK[c.id]);});}catch(_){}try{renderHome();}catch(_){}try{if(document.querySelector('#setup.on'))renderSetup();}catch(_){}
    nov.classList.remove('on');NQ.forEach(c=>LATE.delete(c.id));NQ=[];NSHOW=false;NCK={};}});
setInterval(()=>{try{if(NSHOW)return;if(safeNow()){const d=ld();const b0=JSON.stringify(d.ok||{})+d.okInit;const nw=check(d);if(nw.length||JSON.stringify(d.ok||{})+d.okInit!==b0)sv(d);if(nw.length)gain(nw);else flush();}}catch(e){}},1500);

/* ---------- 回到標題：半透明提醒 ---------- */
const tn=document.createElement('div');tn.id='newNote';tn.textContent='🃏 獲得新卡片';
/* 放在標題四張臉（和 New!）的正下方，一行半透明小字，離開標題就收起來 */
function notePlace(){try{const t=document.getElementById('title');const a=t&&(t.querySelector('.ttnewrow')||t.querySelector('#ttChars'));if(a)a.after(tn);}catch(e){}}
try{const _sh=show;show=function(id){const r=_sh.apply(this,arguments);try{if(id==='title'&&localStorage.getItem('gwNewNote')==='1'){localStorage.removeItem('gwNewNote');setTimeout(()=>{if(!document.querySelector('#title.on')||NSHOW||NQ.length)return;notePlace();tn.classList.add('on');try{[660,880,1320].forEach((f,i)=>tone(f,.18,'triangle',.08,i*.1));}catch(_){}},400);}
  if(id!=='title')tn.classList.remove('on');
  if(id==='title')setTimeout(expRemind,600);}catch(e){}return r;};}catch(e){}

/* ---------- 標題：記得匯出 ---------- */
let EXPX=false;
function expRemind(){try{const t=document.getElementById('title');if(!t||!t.classList.contains('on')||EXPX)return;let b=document.getElementById('expRem');
  const last=+localStorage.getItem('gwExpTs')||0,dirty=localStorage.getItem('gwDirty')==='1',has=!!localStorage.getItem('gwCards1')||!!localStorage.getItem('gwStory1');
  const need=has&&(dirty||(Date.now()-last>7*864e5));if(!need){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='expRem';b.innerHTML='<span>💾 有新的紀錄，記得到「檔案保存」匯出喔！</span><button class="btn green" data-er="go">去匯出</button><button class="erx" data-er="x" aria-label="關閉">✕</button>';
    const host=t.querySelector('.tt-modes')||t.firstElementChild;(host&&host.parentNode||t).insertBefore(b,host?host.nextSibling:null);
    b.addEventListener('click',e=>{const k=e.target.closest('[data-er]');if(!k)return;e.stopPropagation();if(k.dataset.er==='x'){EXPX=true;b.remove();return;}if(window.openGuide)openGuide('save',null,null,'export');});}}catch(e){}}
setInterval(expRemind,3000);

/* ---------- 存檔：1 格自動＋3 格手動（多人連線不能存） ---------- */
/* 開新的一局時清掉上一局的暫存，避免開局抽籤時存到上一局的進度 */
try{const _sgS=startGame;startGame=function(){try{LAST_SAVE=null;}catch(e){}return _sgS.apply(this,arguments);};}catch(e){}
const SLOTS=[{k:'guowenSave1',m:'guowenSaveMeta1',auto:1},{k:'guowenSaveS1',m:'guowenSaveMetaS1',n:1},{k:'guowenSaveS2',m:'guowenSaveMetaS2',n:2},{k:'guowenSaveS3',m:'guowenSaveMetaS3',n:3}];
const mOf=sl=>{try{return localStorage.getItem(sl.k)?JSON.parse(localStorage.getItem(sl.m)||'null'):null;}catch(e){return null;}};
const tsT=ts=>{const t=new Date(ts);return `${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`;};
function slotRow(sl,mode){const m=mOf(sl);const ic=sl.auto?'<div class="slic auto">自動</div>':`<div class="slic">${sl.n}</div>`;
  const info=m?`<b>${sl.auto?'🔄 自動存檔・':''}${m.st?`📜 ${m.st.name} 第 ${m.st.stage+1} 關`:'🎲 大富翁'}</b>・${m.map}・第 ${m.round}/${m.rounds} 回合<br><span>${(m.ps||[]).join('、')}</span><br><small>${tsT(m.ts)}</small>`:`<span class="slempty">${sl.auto?'🔄 自動存檔（還沒有）':'（空白）'}</span>`;
  let bt='';if(mode==='save'&&!sl.auto)bt=`<button class="btn ${m?'sec':'green'}" data-v="w${sl.n}">${m?'覆蓋':'存在這格'}</button>`;
  if(mode==='load'&&m)bt=`<div class="slbt"><button class="btn green" data-v="r${SLOTS.indexOf(sl)}">讀取</button><button class="btn sec" data-v="d${SLOTS.indexOf(sl)}">刪除</button></div>`;
  return `<div class="slrow ${sl.auto?'auto':''} ${m?'':'empty'}">${ic}<div class="slinf">${info}</div>${bt}</div>`;}
function anySave(){return SLOTS.some(sl=>mOf(sl));}
async function saveSlots(){if(!G||G.over)return;if(document.querySelector('#intro.on')||!LAST_SAVE){toast('💾 開局抽籤完、輪到第一位玩家後才能存檔喔');return;}try{if(NET.role){toast('💾 多人連線不能存檔喔');return;}}catch(e){}
  const v=await modal({local:true,title:'💾 存檔（選一格存放）',cls:'wide',html:`<div class="slwrap">${SLOTS.map(sl=>slotRow(sl,'save')).join('')}</div><div style="text-align:center;font-size:13px;color:#8a6a4a;margin-top:6px">記錄到這一回合開始時的進度；第一格每輪自動更新</div>`,buttons:[{t:'取消',v:'x',cls:'sec'}]});
  if(!v||v[0]!=='w')return;const sl=SLOTS.find(x=>x.n===+v.slice(1));if(!sl)return;
  if(mOf(sl)){const c=await modal({local:true,title:`覆蓋第 ${sl.n} 格？`,html:'<div style="text-align:center">原本這格的存檔會被取代喔！</div>',buttons:[{t:'覆蓋',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});if(c!=='y')return;}
  let ok=false;try{if(!LAST_SAVE)autoSave();if(LAST_SAVE){localStorage.setItem(sl.k,LAST_SAVE);const m=JSON.parse(localStorage.getItem(SAVE_META)||'null')||{};m.ts=Date.now();localStorage.setItem(sl.m,JSON.stringify(m));ok=true;}}catch(e){ok=false;}
  if(ok){try{sfx.coin();localStorage.setItem('gwDirty','1');}catch(e){}toast(`💾 已存到第 ${sl.n} 格！`,2200,true);}else toast('😢 這個瀏覽器不能存檔（可能是私密瀏覽模式）',2600,true);}
async function loadSlots(e){if(e)e.stopPropagation();try{ac();}catch(_){}
  for(;;){if(!anySave()){ttLoadUI();return;}
    const v=await modal({local:true,title:'📂 繼續遊戲（選一格讀取）',cls:'wide',html:`<div class="slwrap">${SLOTS.map(sl=>slotRow(sl,'load')).join('')}</div>`,buttons:[{t:'📥 匯入',v:'imp',cls:'sec'},{t:'取消',v:'x',cls:'sec'}]});
    if(v==='imp'){if(window.openGuide)openGuide('save',null,null,'import');return;}
    if(!v||!/^[rd]\d$/.test(v))return;const sl=SLOTS[+v[1]];if(!sl)return;
    if(v[0]==='d'){const c=await modal({local:true,title:'🗑️ 確定刪除這格存檔？',html:'<div style="text-align:center">刪除後就不能再接著玩了喔！</div>',buttons:[{t:'刪除',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});
      if(c==='y'){try{localStorage.removeItem(sl.k);localStorage.removeItem(sl.m);if(sl.auto)LAST_SAVE=null;}catch(_){}toast('🗑️ 存檔已刪除');ttLoadUI();}continue;}
    if(!sl.auto){try{localStorage.setItem(SAVE_KEY,localStorage.getItem(sl.k));localStorage.setItem(SAVE_META,localStorage.getItem(sl.m));}catch(_){}}
    loadSave();return;}}
try{const sb=document.getElementById('saveBtn');if(sb)sb.onclick=saveSlots;const tl=document.getElementById('ttLoad');if(tl)tl.onclick=loadSlots;}catch(e){}
try{window.ttLoadUI=function(){const b=document.getElementById('ttLoad');if(!b)return;const n=SLOTS.filter(sl=>mOf(sl)).length;b.style.display=n?'':'none';if(n)b.textContent=`📂 繼續遊戲（${n} 個存檔）`;};}catch(e){}
setInterval(()=>{try{const sb=document.getElementById('saveBtn');if(!sb)return;const net=typeof NET==='object'&&!!NET.role;sb.style.opacity=net?'.45':'';sb.title=net?'多人連線不能存檔':'';}catch(e){}},1000);

const TITLES=[[29,'文曲星','🌟'],[21,'文壇大家','🖋️'],[13,'翰林學士','📜'],[6,'書院學子','📚'],[0,'初入學堂','🎒']];
function records(box){const d=ld();const nw=check(d);sv(d);if(nw.length)gain(nw);const st=d.st;
  const got=CARDS.filter(c=>d.got[c.id]).length,tt=TITLES.find(t=>got>=t[0]);
  let sd={},cur=null;try{const s=JSON.parse(localStorage.getItem('gwStory1')||'null')||{};sd=s.done||{};cur=s.cur;}catch(e){}
  const _sa=Object.values(sd).flatMap(x=>x.stamps||[]),_g=_sa.filter(s=>s==='gold').length,_s=_sa.length-_g;
  const stamps=_sa.length?`<span style="white-space:nowrap">🌟 ×${_g}</span>${_s?`　<span style="white-space:nowrap">⭐ ×${_s}</span>`:''}`:'';
  const nChars=CHARS.length,nMaps=Object.keys(MAPS).length,nSt=Object.keys((window.STORYMODE&&STORYMODE.data)||{}).length||nChars;
  const mgTot=(window.MG&&MG.total)?MG.total():((window.MG&&MG.GAMES)||[]).length;const mgPlayed=Object.keys(st.mg||{}).length;
  const QT=qTot(),qs=st.qs||{};const qc=k=>Object.keys(qs[k]||{}).length;
  const li=(a,b)=>`<div class="rec-li"><span>${a}</span><b>${b}</b></div>`;
  const sec=(ic,t,c,items)=>`<div class="rec-sec" style="--bd:${c[0]};--bg:${c[1]};--tc:${c[2]}"><h4>${ic} ${t}</h4>${items.join('')}</div>`;
  const cc=k=>{const L=CARDS.filter(c=>c.cat===k);return `${L.filter(c=>d.got[c.id]).length} / ${L.length}`;};
  const curTxt=cur&&cur.cid?`${CN(cur.cid)} 第 ${(cur.stage||0)+1} 關`:'—';
  box.innerHTML=`<div class="cdx-wrap" style="padding-top:0"><div class="cdx-frame"><span class="cdx-cn a">❖</span><span class="cdx-cn b">❖</span><span class="cdx-cn c">❖</span><span class="cdx-cn d">❖</span>
   <div class="rec-top"><div class="ic">${tt[2]}</div><div style="flex:1;min-width:0"><div style="font-size:19px;font-weight:900;color:#7a2410">${tt[1]} <small style="font-size:12px;background:#fff1de;color:#a0602a;border-radius:8px;padding:1px 7px;vertical-align:middle">稱號</small></div>
    <div style="font-size:13px;color:#8a6a4a;margin-top:2px">卡片收集 ${got} / ${CARDS.length}</div><div class="rec-bar"><i style="width:${Math.round(got/CARDS.length*100)}%"></i></div></div></div>
   ${sec('📜','故事模式',['#c4dfb8','#f4f9f1','#2f6b3a'],[li('全破',`${Object.keys(sd).length} / ${nSt} 位`),li('獲得印章',stamps||'—'),li('進行中',curTxt)])}
   ${sec('🎲','大富翁',['#e8c99a','#fff8ee','#a64b23'],[li('勝利（3 人以上）',`${st.wins3||0} 場`),li('使用角色',`${Object.keys(st.chars||{}).length} / ${nChars}`),li('使用地圖',`${Object.keys(st.maps||{}).length} / ${nMaps}`)])}
   ${sec('🌐','多人連線',['#b5d0ea','#f3f8fd','#2f5f8f'],[li('遊玩',`${st.mp||0} 場`)])}
   ${sec('🎮','小遊戲',['#d6bde2','#f8f2fb','#6a3f80'],[li('玩過',`${mgPlayed} / ${mgTot} 款`),li('累積',`${st.mgN||0} 次`)])}
   ${sec('📖','自修',['#e3c78f','#fffaf0','#a0602a'],[li('累積題數（答對答錯都算）',`${st.qn||0} 題`),li('🌱 國一',`${qc('e')} / ${QT.e}`),li('🌿 國二',`${qc('j')} / ${QT.j}`),li('🌳 國三',`${qc('s')} / ${QT.s}`)])}
   ${sec('🃏','獲得卡片數',['#e0c090','#fffaf0','#7a4a1c'],[li('人物卡',cc('char')),li('地圖卡',cc('map')),li('其他',cc('other'))])}
   <div class="cdx-slogan">📌 紀錄從這個版本開始累積；故事模式全破紀錄會直接算進來</div></div></div>`;}

function refresh(box){if(!box||!document.body.contains(box))return;const d=ld();
  box.querySelectorAll('.cdx-card[data-cid]').forEach(el=>{const id=el.dataset.cid;if(!d.got[id])return;const on=GRP[id]?GRP[id].filter(x=>d.got[x]).every(x=>isOn(d,x)):isOn(d,id);
    el.classList.toggle('on',on);const ck=el.querySelector('.cdx-ck');if(ck)ck.textContent=on?'✓':'';let rb=el.querySelector('.cdx-use2');
    if(on&&!rb){rb=document.createElement('span');rb.className='cdx-use2';rb.textContent='使用中';el.insertBefore(rb,el.querySelector('.cdx-in'));}if(!on&&rb)rb.remove();});
  const b=box.querySelector('.cdx-bar b');if(b)b.textContent=CARDS.filter(c=>!GRP[c.id]&&isOn(d,c.id)).length;}
let LASTBOX=null,PREV=null;
function full(c,d){const got=!!d.got[c.id];if(!got)return cardHTML(c,d);const pic=c.av&&typeof avatar==='function'?avatar(c.av):(c.ic||'🃏');
  return `<div class="cdx-card ${c.cat==='char'?'':c.cat}"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">${c.code}</div><div class="cdx-pic">${pic}</div><div class="cdx-nm">${c.name}</div><div class="cdx-eff">${c.eff}</div><div class="cdx-use">📍 使用方式：${AT[c.at]}</div>${c.id==='o9999'?'<div class="cdx-x">⚠️ 跟「窮書生」只能二選一</div>':c.id==='o0000'?'<div class="cdx-x">⚠️ 跟「十萬兩」只能二選一</div>':''}<div class="cdx-tv">💡 ${c.tv}</div><div class="cdx-tv" style="border-top-style:dotted">🔑 取得方式：${c.ob?c.ob.t:'—'}</div></div></div>`;}
async function prev(id){const c=CARDS.find(x=>x.id===id);if(!c)return;try{sfx.click();}catch(e){}
  for(;;){const d=ld(),got=!!d.got[c.id];const on=GRP[c.id]?GRP[c.id].filter(x=>d.got[x]).every(x=>isOn(d,x)):isOn(d,c.id);PREV=c.id;
    const bt=got&&!c.noTick?[{t:on?'⬜ 移除勾選（M）':'☑️ 勾選使用（M）',v:'ck',cls:on?'sec':'green'},{t:'關閉',v:'x',cls:'sec'}]:[{t:'關閉',v:'x',cls:'sec'}];
    const v=await (typeof localModal==='function'?localModal:modal)({title:got?`🃏 ${c.name}`:'🃏 尚未取得的卡片',cls:'cdxpv',html:`<div class="cdx-big">${full(c,d)}</div>`,buttons:bt});
    PREV=null;if(v==='ck'){toggle(c.id);try{sfx.coin();}catch(e){}refresh(LASTBOX);continue;}
    return;}}
function mKey(){try{if(PREV&&document.querySelector('#modal.on')){const b=document.querySelector('#mbox [data-v="ck"]');if(b){b.click();return true;}return false;}
  const f=document.querySelector('.kfocus');const card=f&&f.closest&&f.closest('.cdx-card');if(!card)return false;const ck=card.querySelector('.cdx-ck');if(ck){ck.click();return true;}return false;}catch(e){return false;}}
window.CARDS_UI={render,records,prev,mKey};
})();
