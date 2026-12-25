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
  storyN:n=>({t:`故事模式全破 ${n} 位人物`,ok:()=>Object.keys(storyDone()).length>=n}),
  games:n=>({t:`完成 ${n} 場大富翁`,ok:d=>(d.st.games||0)>=n,p:d=>[d.st.games||0,n]}),
  wins:n=>({t:`大富翁贏 ${n} 場（玩家拿第一）`,ok:d=>(d.st.wins||0)>=n,p:d=>[d.st.wins||0,n]}),
  maps:n=>({t:`玩過 ${n} 張不同的地圖`,ok:d=>Object.keys(d.st.maps).length>=n,p:d=>[Object.keys(d.st.maps).length,n]}),
  cards:(ids,t)=>({t,ok:d=>ids.every(i=>d.got[i])}),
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
 {id:'m1204',cat:'map',code:'1204',ic:'⛰️',name:'巴蜀',eff:'解鎖隱藏地圖「巴蜀」',at:'map',tv:'李白〈蜀道難〉：「蜀道之難，難於上青天」，寫的就是這裡的山路。',ob:T.games(2)},
 {id:'m1114',cat:'map',code:'1114',ic:'🏮',name:'汴京',eff:'解鎖隱藏地圖「汴京」',at:'map',tv:'名畫〈清明上河圖〉畫的，就是北宋汴京熱鬧的街景。',ob:T.wins(1)},
 {id:'m1127',cat:'map',code:'1127',ic:'🌉',name:'臨安',eff:'解鎖隱藏地圖「臨安」',at:'map',tv:'就是今天的杭州，「上有天堂，下有蘇杭」的「杭」。',ob:T.maps(2)},
 {id:'m0229',cat:'map',code:'0229',ic:'🏯',name:'金陵',eff:'解鎖隱藏地圖「金陵」',at:'map',tv:'今天的南京。「金陵」這個名字，在戰國時代就有了。',ob:T.wins(2)},
 {id:'m0366',cat:'map',code:'0366',ic:'🐫',name:'敦煌',eff:'解鎖隱藏地圖「敦煌」',at:'map',tv:'莫高窟有七百多個洞窟，壁畫上常常看到會飛的「飛天」仙女。',ob:T.storyN(1)},
 {id:'m0514',cat:'map',code:'0514',ic:'🛶',name:'姑蘇',eff:'解鎖隱藏地圖「姑蘇」',at:'map',tv:'張繼〈楓橋夜泊〉：「姑蘇城外寒山寺，夜半鐘聲到客船。」',ob:T.games(10)},
 {id:'m0794',cat:'map',code:'0794',ic:'🌸',name:'平安京',eff:'解鎖隱藏地圖「平安京」',at:'map',tv:'西元 794 年遷都，城市照著唐朝長安的棋盤格蓋成。',ob:T.storyN(2)},
 {id:'m0753',cat:'map',code:'0753',ic:'🏛️',name:'羅馬',eff:'解鎖隱藏地圖「羅馬」',at:'map',tv:'傳說羅馬在西元前 753 年建城，建城的兩兄弟是母狼養大的。',ob:T.wins(8)},
 {id:'m1325',cat:'map',code:'1325',ic:'🌽',name:'阿茲特克',eff:'解鎖隱藏地圖「阿茲特克」',at:'map',tv:'傳說看到「老鷹站在仙人掌上」的地方就建城——結果在湖中央的小島上！',ob:T.maps(8)},
 {id:'o1111',cat:'other',code:'1111',ic:'👥',name:'臥龍與書聖',eff:'同時解鎖「諸葛亮」「王羲之」',at:'char',tv:'1111 排排站，就像兩對好朋友手牽手一起登場。',ob:T.cards(['c0227','c0353'],'取得「諸葛亮」「王羲之」兩張卡')},
 {id:'o1010',cat:'other',code:'1010',ic:'🌏',name:'世界名人',eff:'同時解鎖哥倫布、亞里斯多德、凱撒大帝、一休和尚、松尾芭蕉',at:'char',tv:'Hello！Ciao！こんにちは！五位外國朋友坐船來報到。',ob:T.cards(['c1492','c0384','c0047','c1394','c1689'],'取得五位世界名人的卡')},
 {id:'o9448',cat:'other',code:'9448',ic:'🎮',name:'小遊戲密技',eff:'開啟「💜 極難」和隱藏小遊戲',at:'map',tv:'準備好了嗎？手指頭要先暖身囉！',ob:T.storyN(3)},
 {id:'o9999',cat:'other',code:'9999',ic:'💰',name:'十萬兩',eff:'所有玩家開始資金 100000 兩',at:'char',tv:'九九九九，錢多到數不完……小心別被搶走！',ob:T.wins(10)},
 {id:'o9168',cat:'other',code:'9168',ic:'🎒',name:'百寶袋',eff:'每位玩家每種道具各 1 個',at:'map',tv:'91「68」——一路發，每樣寶貝都先拿一個！',ob:T.games(20)},
 {id:'o0000',cat:'other',code:'0000',ic:'💸',name:'窮書生',eff:'所有玩家（含電腦）資金只剩 1000 兩',at:'map',tv:'大家都變成窮書生，一切從零開始！',ob:T.games(12)},
 {id:'o1925',cat:'other',code:'1925',ic:'🗝️',name:'萬能鑰匙',eff:'一次解鎖所有隱藏角色',at:'char',tv:'恭喜收集完成！這就是傳說中的萬能鑰匙。',ob:null,secret:1},
];
CARDS.forEach((c,i)=>c.no=i+1);
const AT={char:'人物頁面輸入',map:'地圖頁面輸入'};
const CAT={all:'全部',char:'人物',map:'地圖',other:'其他'};
const others=CARDS.filter(c=>!c.secret);
T.all={t:'收集其他全部卡片',ok:d=>others.every(c=>d.got[c.id])};
CARDS.find(c=>c.id==='o1925').ob=T.all;

/* 檢查條件，回傳新拿到的卡 */
function check(d){const nw=[];for(let k=0;k<3;k++){let ch=false;CARDS.forEach(c=>{if(!d.got[c.id]&&c.ob&&c.ob.ok(d)){d.got[c.id]=1;nw.push(c);ch=true;}});if(!ch)break;}return nw;}
function gain(list){if(!list.length)return;const n=list.map(c=>`「${c.name}」`).join('');
  try{toast(`🃏 獲得新卡片：${n}！到「📚 圖鑑 → 卡片」看看暗號吧`,3600);}catch(e){}}
function markCode(page,code){const c=CARDS.find(x=>x.code===code&&x.at===page);if(!c)return;const d=ld();const nw=[];if(!d.got[c.id]){d.got[c.id]=1;nw.push(c);}nw.push(...check(d));sv(d);gain(nw);}
window.CARDS_API={list:CARDS,load:ld,check:()=>{const d=ld();const nw=check(d);sv(d);return nw;}};

/* 輸入暗號成功 → 記錄卡片 */
let pend=null;
function grab(id){const map={codeCharBtn:['codeChar','char'],codeChar:['codeChar','char'],stCodeBtn:['stCode','char'],stCode:['stCode','char'],codeMapBtn:['codeMap','map'],codeMap:['codeMap','map']};const m=map[id];if(!m)return;
  const el=document.getElementById(m[0]);if(!el)return;const v=el.value.trim().replace(/？/g,'?');if(!v)return;pend={v,page:m[1]};
  setTimeout(()=>{const p=pend;pend=null;const o=document.getElementById('unlockOv');if(p&&o&&o.classList.contains('on'))markCode(p.page,p.v);},30);}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#codeCharBtn,#codeMapBtn,#stCodeBtn');if(b)grab(b.id);},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&/^(codeChar|codeMap|stCode)$/.test(e.target.id))grab(e.target.id);},true);

/* 一局結束 → 統計 */
try{const _sr=showResults;showResults=function(){const r=_sr.apply(this,arguments);
  try{if(G&&!G.__cardCounted&&!(typeof NET==='object'&&NET.role==='client')){G.__cardCounted=1;const d=ld();d.st.games=(d.st.games||0)+1;if(G.key)d.st.maps[G.key]=1;
    const rk=G.players.slice().sort((a,b)=>total(b)-total(a));if(rk[0]&&!rk[0].cpu&&!rk[0].remote)d.st.wins=(d.st.wins||0)+1;
    const nw=check(d);sv(d);setTimeout(()=>gain(nw),1800);}}catch(e){}
  return r;};}catch(e){}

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
.cdx-slogan{text-align:center;margin-top:12px;font-size:14px;color:#7a4a1c;background:#fff1de;border:1.5px dashed #e0b070;border-radius:18px;padding:7px 10px}
.cdx-sum{text-align:center;font-size:13px;color:#8a6a4a;margin-bottom:8px}
@media(max-width:420px){.cdx-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cdx-bm button{font-size:13px;padding:5px 9px 7px}.cdx-code{font-size:19px;letter-spacing:4px}}
`;document.head.appendChild(st);

let CUR='all';
function cardHTML(c,d){const got=!!d.got[c.id];
  if(!got){const pr=c.ob&&c.ob.p?c.ob.p(d):null;
    if(c.secret&&!others.every(x=>d.got[x.id]))return `<div class="cdx-card lock other"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">????</div><div class="cdx-pic">❔</div><div class="cdx-nm">傳說中的卡片</div><div class="cdx-eff">🔑 取得方式<br>收集其他全部卡片後出現</div></div></div>`;
    return `<div class="cdx-card lock"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">????</div><div class="cdx-pic">🔒</div><div class="cdx-nm">？？？</div><div class="cdx-eff">🔑 取得方式<br>${c.ob?c.ob.t:'—'}</div>${pr?`<div class="cdx-prog">進度 ${Math.min(pr[0],pr[1])} / ${pr[1]}</div>`:''}<div class="cdx-prog">（輸入正確暗號也能取得）</div></div></div>`;}
  const pic=c.av&&typeof avatar==='function'?avatar(c.av):(c.ic||'🃏');
  return `<div class="cdx-card ${c.cat==='char'?'':c.cat}"><div class="cdx-in"><div class="cdx-no">${CAT[c.cat]}・No.${String(c.no).padStart(2,'0')}</div><div class="cdx-code">${c.code}</div><div class="cdx-pic">${pic}</div><div class="cdx-nm">${c.name}</div><div class="cdx-eff">${c.eff}</div><div class="cdx-use">📍 使用方式：${AT[c.at]}</div><div class="cdx-tv">💡 ${c.tv}</div></div></div>`;}
function render(box){const d=ld();const nw=check(d);sv(d);if(nw.length)gain(nw);
  const cnt=k=>{const L=k==='all'?CARDS:CARDS.filter(c=>c.cat===k);return `${L.filter(c=>d.got[c.id]).length}/${L.length}`;};
  const L=CUR==='all'?CARDS:CARDS.filter(c=>c.cat===CUR);
  box.innerHTML=`<div class="cdx-wrap"><div class="cdx-bm">${Object.keys(CAT).map(k=>`<button data-k="${k}" class="${CUR===k?'on':''}">${CAT[k]} ${cnt(k)}</button>`).join('')}</div>
   <div class="cdx-frame"><span class="cdx-cn a">❖</span><span class="cdx-cn b">❖</span><span class="cdx-cn c">❖</span><span class="cdx-cn d">❖</span>
   <div class="cdx-grid">${L.map(c=>cardHTML(c,d)).join('')}</div>
   <div class="cdx-slogan">🃏 在暗號欄輸入卡片上的號碼，就會發生效果喔！</div></div></div>`;
  box.querySelectorAll('.cdx-bm button').forEach(b=>b.onclick=()=>{try{sfx.click();}catch(e){}CUR=b.dataset.k;render(box);});}
window.CARDS_UI={render};
})();
