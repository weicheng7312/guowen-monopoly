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

/* ---------- 場景背景（自己畫的 SVG） ---------- */
const SC={
 open:['#1b2a4a','#3d5a80','<circle cx="320" cy="70" r="34" fill="#fdf3c4"/><path d="M0 230 L70 150 L130 200 L200 120 L280 210 L360 140 L400 180 L400 300 L0 300Z" fill="#26344f"/><path d="M0 260 Q100 240 200 262 T400 255 L400 300 L0 300Z" fill="#40597a"/>'],
 nantou:['#9fc7e8','#e8f1f7','<path d="M0 220 L60 110 L110 170 L170 70 L230 180 L290 100 L350 190 L400 130 L400 300 L0 300Z" fill="#6f8f7a"/><path d="M0 250 L80 180 L150 230 L230 170 L320 240 L400 200 L400 300 L0 300Z" fill="#4e6e5a"/><path d="M0 275 Q120 255 220 278 T400 270 L400 300 L0 300Z" fill="#7fb3d5"/><circle cx="330" cy="60" r="22" fill="#fff8dc"/>'],
 kaohsiung:['#ffd9a8','#fff3e0','<circle cx="80" cy="80" r="30" fill="#ffb35c" opacity=".8"/><path d="M0 220 L400 220 L400 300 L0 300Z" fill="#8fc1d9"/><path d="M250 220 L262 150 L274 220Z" fill="#a0522d"/><rect x="248" y="140" width="28" height="8" fill="#8b4513"/><path d="M120 240 l40 0 l-6 10 l-28 0z" fill="#6b4226"/><path d="M140 240 l0 -30 l16 26z" fill="#fff"/><path d="M330 120 q-20 60 -6 100 M345 120 q-10 60 4 100" stroke="#6b8e23" stroke-width="3" fill="none"/>'],
 taipei:['#f6d6a8','#fff4e0','<rect x="40" y="170" width="320" height="70" fill="#b3412e"/><path d="M20 172 L200 120 L380 172Z" fill="#5a3a22"/><rect x="170" y="190" width="60" height="50" fill="#5a3a22"/><path d="M0 240 L400 240 L400 300 L0 300Z" fill="#c9a66b"/><circle cx="80" cy="205" r="9" fill="#ff5a36"/><circle cx="320" cy="205" r="9" fill="#ff5a36"/>'],
 taichung:['#f7d9e3','#fff5f8','<path d="M0 230 L400 230 L400 300 L0 300Z" fill="#a7c58a"/><rect x="150" y="150" width="100" height="80" fill="#8b5a3c"/><path d="M130 152 L200 112 L270 152Z" fill="#4a3226"/><g fill="#e75480"><circle cx="60" cy="250" r="12"/><circle cx="90" cy="262" r="10"/><circle cx="320" cy="255" r="12"/><circle cx="350" cy="266" r="9"/></g>'],
 end:['#ffcf8a','#fff6e5','<circle cx="200" cy="200" r="70" fill="#ffb347"/><path d="M0 220 L80 170 L150 210 L230 160 L310 215 L400 180 L400 300 L0 300Z" fill="#7a5c3c" opacity=".7"/><path d="M0 255 Q100 240 200 258 T400 252 L400 300 L0 300Z" fill="#6b8fbf"/>']};
const scSVG=k=>{const [a,b,body]=SC[k]||SC.open;return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="stg_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#stg_${k})"/>${body}</svg>`;};

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.textContent=`
#stOv{position:fixed;inset:0;z-index:99990;display:none;align-items:center;justify-content:center;background:#000;font-family:inherit}
#stOv.on{display:flex}#stOv .bg{position:absolute;inset:0;overflow:hidden}
#stOv .box{position:relative;width:min(560px,94vw);margin-top:auto;margin-bottom:4vh;background:rgba(255,250,238,.94);border:4px solid #c9a66b;border-radius:20px;padding:14px 16px 12px;box-shadow:0 8px 30px rgba(0,0,0,.35);animation:stIn .35s}
#stOv .pt{position:relative;width:min(220px,46vw);margin:auto auto 0;filter:drop-shadow(0 6px 12px rgba(0,0,0,.35));animation:stIn .5s}
#stOv .pt svg{width:100%;height:auto}
#stOv .nm{position:absolute;top:-18px;left:16px;background:#7a3b12;color:#fff;font-weight:900;border-radius:12px;padding:3px 12px;font-size:17px}
#stOv .tx{font-size:18px;line-height:1.75;color:#4a2a10;min-height:5.2em}
#stOv .tx b{color:#b3261e}
#stOv .nx{text-align:right;font-size:13px;opacity:.7;margin-top:4px}
#stOv .pg{position:absolute;top:10px;right:14px;font-size:13px;opacity:.6}
#stOv .skip{position:absolute;top:12px;right:12px;z-index:2;background:rgba(255,255,255,.8);border:2px solid #c9a66b;border-radius:12px;padding:4px 12px;font-weight:800;color:#5a3d22}
#stOv .ttl{position:absolute;top:8vh;left:0;right:0;text-align:center;font-size:30px;font-weight:900;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.6);animation:stIn .5s}
@keyframes stIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.stgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;max-height:56vh;overflow:auto;padding:4px}
.stc{border:3px solid #e2cfa6;border-radius:14px;background:#fff;padding:6px;text-align:center;cursor:pointer;font-weight:800;color:#5a3d22;position:relative}
.stc.lock{opacity:.45;cursor:default}.stc svg{width:64px;height:64px}.stc small{display:block;font-weight:600;font-size:12px;opacity:.75}
.stc .done{position:absolute;top:4px;right:6px;font-size:18px}
.stmp{display:inline-flex;gap:4px;font-size:22px}
.stbag{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.stbag button{border:3px solid #e2cfa6;border-radius:14px;background:#fffaf0;padding:8px;font:inherit;font-weight:800;color:#5a3d22;cursor:pointer;line-height:1.4}
.stbag button.on{border-color:#2e8b57;background:#e7f6ea}
.stbag button small{display:block;font-weight:600;font-size:12.5px;opacity:.8}
.stlate{background:#fffaf0;border:3px solid #e2c98f;border-radius:16px;padding:12px;line-height:1.8;font-size:16px;color:#4a2a10}
.stlate b{color:#b3261e}`;document.head.appendChild(css);
const ov=document.createElement('div');ov.id='stOv';document.body.appendChild(ov);

/* 播放一段劇情：pages=[{t,x}]，點一下換下一頁 */
function scene(pages,{bg='open',cid=null,title='',song=null}={}){return new Promise(res=>{
  if(song)try{musicPlay(song);}catch(e){}
  let i=0;ov.classList.add('on');
  const draw=()=>{const p=pages[i];ov.innerHTML=`<div class="bg">${scSVG(bg)}</div>${title?`<div class="ttl">${title}</div>`:''}<button class="skip">略過 ⏭</button>
    <div style="position:relative;display:flex;flex-direction:column;align-items:center;width:100%;height:100%">${cid?`<div class="pt">${avatar(cid)}</div>`:'<div style="margin-top:auto"></div>'}
    <div class="box"><span class="nm">${p.t}</span><span class="pg">${i+1} / ${pages.length}</span><div class="tx">${p.x}</div><div class="nx">${i<pages.length-1?'點一下繼續 ▶':'點一下開始 ▶'}</div></div></div>`;
    ov.querySelector('.skip').onclick=e=>{e.stopPropagation();done();};};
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

/* ---------- 關卡前：劇情＋關卡卡片 ---------- */
async function stageIntro(){const d=ld(),st=d.cur,S=STORY[st.cid],g=S.stages[st.stage];
  if(!st.seen){await scene(g.pre,{bg:g.map,cid:st.cid,title:g.title,song:S.song});st.seen=1;sv(d);}
  const oppN=g.opp.map(id=>CHARS.find(c=>c.id===id).name).join('、'),bt=bonusText(st);
  const v=await modal({local:true,title:`📜 ${g.title}`,html:`<div style="text-align:center;line-height:1.8">
    <div class="stmp">${[0,1,2,3].map(i=>stampIc(st,i)).join('')}</div>
    <div>🗺️ 地圖：<b>${MAPS[g.map].name}</b>　⭐ 難度：<b>${DIFFN[g.diff]}</b>　⏳ ${g.rounds} 回合</div>
    <div>👥 對手：<b>${oppN}</b>（共 ${g.opp.length+1} 人）</div>
    <div style="color:#b3261e;font-weight:800">🏆 過關條件：總資產第一名</div>
    ${bt.length?`<div style="background:#e7f6ea;border-radius:12px;padding:6px 10px;margin-top:6px;text-align:left">${bt.map(x=>'・'+x).join('<br>')}</div>`:''}</div>`,
    buttons:[{t:st.retry?`🔁 再挑戰（第 ${st.retry+1} 次）`:'▶ 出發！',v:'go'},{t:'🏠 先回標題',v:'home',cls:'sec'}]});
  if(v!=='go'){closeModal();show('title');return;}
  startStage();}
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
  await lateCard(st.cid,st.stamps);show('title');}
function lateCard(cid,stamps){const S=STORY[cid],c=CHARS.find(x=>x.id===cid);
  return modal({local:true,cls:'wide',title:`🌟 ${S.late.t}`,html:`<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div style="width:84px;flex:none">${avatar(cid)}</div><div><div style="font-size:20px;font-weight:900;color:#7a3b12">${c.name}・${c.ttl}</div><div class="stmp">${(stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')}</div></div></div><div class="stlate">${S.late.x.map(p=>`<p style="margin:4px 0">${p}</p>`).join('')}</div>`,buttons:[{t:'📜 收進人物圖鑑',v:1}]});}

/* ---------- 選角色、圖鑑 ---------- */
async function openStory(){const d=ld();
  const cards=CHARS.filter(c=>!c.hidden||(typeof UNLOCK==='object'&&UNLOCK[c.hidden])).map(c=>{const has=!!STORY[c.id],dn=d.done&&d.done[c.id],cur=d.cur&&d.cur.cid===c.id;
    return `<div class="stc ${has?'':'lock'}" data-sc="${has?c.id:''}">${dn?'<span class="done">🏆</span>':''}${avatar(c.id)}<div>${c.name}</div><small>${has?(cur?`📍 進行到第 ${d.cur.stage+1} 站`:dn?'已全破・可重玩':'可以開始'):'🔒 故事製作中'}</small></div>`;}).join('');
  const p=modal({local:true,cls:'wide',title:'📜 故事模式',html:`<div style="text-align:center;margin-bottom:6px;line-height:1.6">單人遊玩：選一位文學家，走完四站旅程（易 2 人 → 普 3 人 → 普 4 人 → 難 3 人）。<br>每站都要拿<b>第一名</b>才能前進。</div><div class="stgrid">${cards}</div>`,buttons:[{t:'📖 人物圖鑑',v:'book'},{t:'關閉',v:'x',cls:'sec'}]});
  let picked=null;const box=document.querySelector('#mbox');const h=e=>{const b=e.target.closest('[data-sc]');if(!b||!b.dataset.sc)return;e.stopPropagation();picked=b.dataset.sc;MR&&MR('pick');};box&&box.addEventListener('click',h,true);
  const v=await p;box&&box.removeEventListener('click',h,true);
  if(picked)return beginStory(picked);if(v==='book')return book();}
async function book(){const d=ld(),ks=Object.keys(d.done||{}).filter(k=>STORY[k]);
  if(!ks.length){await modal({local:true,title:'📖 人物圖鑑',html:'<div style="text-align:center">還沒有全破的人物。<br>完成一位文學家的故事，就能在這裡看到他的晚年介紹！</div>',buttons:[{t:'好',v:1}]});return openStory();}
  let pk=null;const p=modal({local:true,cls:'wide',title:'📖 人物圖鑑',html:`<div class="stgrid">${ks.map(k=>{const c=CHARS.find(x=>x.id===k);return `<div class="stc" data-bk="${k}"><span class="done">🏆</span>${avatar(k)}<div>${c.name}</div><small>${(d.done[k].stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')}</small></div>`;}).join('')}</div>`,buttons:[{t:'返回',v:'x',cls:'sec'}]});
  const box=document.querySelector('#mbox');const h=e=>{const b=e.target.closest('[data-bk]');if(!b)return;e.stopPropagation();pk=b.dataset.bk;MR&&MR('pick');};box&&box.addEventListener('click',h,true);await p;box&&box.removeEventListener('click',h,true);
  if(pk){await lateCard(pk,d.done[pk].stamps);return book();}return openStory();}
async function beginStory(cid){const d=ld();
  if(d.cur&&d.cur.cid===cid){const v=await modal({local:true,title:'📜 繼續故事？',html:`<div style="text-align:center">${CHARS.find(c=>c.id===cid).name}的旅程進行到第 ${d.cur.stage+1} 站。</div>`,buttons:[{t:'▶ 繼續',v:'c'},{t:'🔄 從頭開始',v:'n',cls:'sec'}]});
    if(v==='c'){closeModal();return stageIntro();}}
  else if(d.cur){const v=await modal({local:true,title:'📜 換角色？',html:`<div style="text-align:center">目前 ${CHARS.find(c=>c.id===d.cur.cid).name} 的故事還沒走完，換角色會從頭開始新的故事。</div>`,buttons:[{t:'換成新角色',v:'y'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;}
  closeModal();d.cur={cid,stage:0,retry:0,picks:[],stamps:[],seen:0};sv(d);const S=STORY[cid];
  await scene(S.intro,{bg:'open',cid,title:'📜 '+CHARS.find(c=>c.id===cid).name,song:S.song});
  await stageIntro();}

/* ---------- 接上遊戲 ---------- */
try{const _sr=showResults;showResults=function(){const r=_sr.apply(this,arguments);if(G&&G.story)setTimeout(afterGame,50);return r;};}catch(e){}
/* 標題畫面加按鈕 */
function addBtn(){const mo=document.querySelector('.tt-mode[data-mode="mono"]');if(!mo||document.querySelector('#ttStory'))return;
  const b=document.createElement('button');b.className='tt-mode';b.id='ttStory';b.textContent='📜 故事模式';b.onclick=e=>{e.stopPropagation();try{if(NET&&NET.role){toast('故事模式是單人遊玩，請先離開連線');return;}}catch(_){}try{sfx.confirm();}catch(_){}openStory();};
  mo.parentNode.insertBefore(b,mo.nextSibling);}
addBtn();setTimeout(addBtn,600);setTimeout(addBtn,2000);
window.STORYMODE={open:openStory,data:STORY};
})();
