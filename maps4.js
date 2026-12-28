/* ================================================================
   國文大富翁・隱藏地圖：三國（魏・蜀・吳）
   三國限定地形、說書亭（三國事件）、屯田（兩版共用）
   ================================================================ */
(function(){
if(typeof MAPS!=='object'||typeof raster!=='function'||typeof CT!=='object')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const PK=a=>a[Math.floor(Math.random()*a.length)];
const isSG=()=>typeof G==='object'&&G&&G.key==='sanguo';
const sgOn=()=>typeof G==='object'&&G&&(G.key==='sanguo'||(G.evcfg&&G.evcfg.sg));

try{Object.assign(ZONES,{
  wei:{g:'#e2e5ea',e:['🏯','🌾','🌲','⛰️','🏔️','⚔️','🐎','🛡️','🚩'],d:.62},
  shu:{g:'#d5e8c6',e:['🎋','🌲','⛰️','🏔️','🏯','🐼','🌿'],d:.64},
  wu:{g:'#f4ddd2',e:['🌊','💧','🪷','🌴','🏯','🏮','⛵','🐟','🦆'],d:.56},
  jing:{g:'#f2e7c2',e:['🌾','🌿','🏯','🏮','🐴','🚩'],d:.58,big:1},
});}catch(e){}

/* ---------- 地圖 ---------- */
MAPS.sanguo={name:'三國',shape:'三分天下型',feat:'天下三分：北邊是魏、西南是蜀、東南是吳，荊州在正中間交界；借東風、八陣圖、千里走單騎、說書亭是這裡才有的格子',diff:'hard',w:21,h:19,hidden:'sanguo',
  paths:()=>[raster([[0,0],[20,0],[20,18],[0,18],[0,0]]),raster([[0,9],[20,9]]),raster([[10,9],[10,18]])],start:[0,0],prev:[0,1],wm:[10,4.5,1],xst:[[10,9]],zones:[[10,5.6,'魏'],[4.5,13.5,'蜀'],[15,13.5,'吳']],
  zone:(x,y)=>{if(x<0||y<0||x>20||y>18)return y<9?'wei':x<10?'shu':'wu';if(Math.abs(x-10)<=2.5&&Math.abs(y-9)<=2.5)return 'jing';if(y<9)return 'wei';return x<10?'shu':'wu';},
  extraW:{dongfeng:2,bazhen:2,danji:2,changban:1,huoshao:1,shuoshu:3,chitu:2},reqAdd:['shuoshu','shuoshu','dongfeng','bazhen','danji','changban','huoshao','chitu'],
  temples:['關帝廟','昭烈廟','白馬寺','東林寺'],
  spots:['赤壁','隆中','白帝城','武侯祠','五丈原','銅雀臺','華容道','長坂坡','虎牢關','官渡','定軍山','街亭','魚腹浦','逍遙津','甘露寺','麥城'],
  lands:['許昌','洛陽','鄴城','陳留','宛城','合肥','成都','漢中','江州','綿竹','建業','柴桑','江陵','襄陽','樊城','夏口','吳郡','會稽'],
  stations:['許昌驛','成都驛','建業驛','荊州驛'],night:'成都夜市'};
try{Object.assign(SIZEF,{sanguo:{s:.8,m:1,l:1.2}});}catch(e){}
try{Object.assign(CH_NAME,{sanguo:'丞相府'});Object.assign(CU_NAME,{sanguo:'太學'});}catch(e){}

/* ---------- 三國限定地形 ---------- */
Object.assign(CT,{
  dongfeng:{n:'借東風',i:'🌬️',c:'#dff0f7',d:'【三國限定】東風吹起：可以再擲一次骰子',sg:1},
  bazhen:{n:'八陣圖',i:'🪨',c:'#e6e1d6',d:'【三國限定】走進諸葛亮的石陣迷了路：被傳送到隨機一格',sg:1},
  chitu:{n:'赤兔馬',i:'🐎',c:'#f8d7c0',d:'【三國限定】路上遇到名駒赤兔馬：直接得到 🏇 赤兔馬；已經有赤兔馬就得到半價 4000 兩',sg:1},
  danji:{n:'千里走單騎',i:'🗡️',c:'#f6e3c6',d:'【三國限定】關羽過五關斬六將：下一回合骰子範圍 +5，但生命值 -1',sg:1},
  changban:{n:'長坂坡',i:'🐴',c:'#efe0cc',d:'【三國限定】趙雲單騎救主：生命值 -1，得到 2000 兩',sg:1},
  huoshao:{n:'火燒連營',i:'🔥',c:'#fbd9cc',d:'【三國限定】夷陵大火：地圖上隨機燒掉一棟房子（石敢當可以擋）',sg:1},
  shuoshu:{n:'說書亭',i:'📖',c:'#f7e7c8',d:'聽說書人講《三國演義》：隨機發生一個三國事件（三國地圖，或在事件設定打開「三國事件」）'},
});
const SGT=Object.keys(CT).filter(k=>CT[k].sg);
try{const _ac=assignCells;assignCells=function(){const hid={};try{if(!isSG())SGT.forEach(k=>{hid[k]=CT[k];delete CT[k];});if(!sgOn()){hid.shuoshu=CT.shuoshu;delete CT.shuoshu;}}catch(e){}
  let r;try{r=_ac.apply(this,arguments);}finally{Object.assign(CT,hid);}
  try{if(sgOn()&&!isSG()){let n=G.nodes.filter(x=>x.type==='shuoshu').length;const rd=shuffle(G.nodes.filter(x=>x.type==='road'&&x.id!==G.startId&&!x.cluster));while(n<2&&rd.length){const x=rd.pop();x.type='shuoshu';n++;}}}catch(e){console.error(e);}
  return r;};}catch(e){}

/* ---------- 小工具 ---------- */
const others=p=>G.players.filter(q=>q!==p&&!q.out&&q.hp>0);
function dropItem(q){const ks=Object.keys(q.items||{}).filter(k=>q.items[k]>0);if(!ks.length)return null;const k=PK(ks);q.items[k]--;return k;}
function takeItem(from,to){const k=dropItem(from);if(k)addItem(to,k);return k;}
async function choose(p,title,f){const L=others(p).filter(f||(()=>true));if(!L.length)return null;
  if(p.cpu)return L.slice().sort((a,b)=>total(b)-total(a))[0];
  const v=await modal({title,html:`<div class="tlist">${L.map(q=>`<button data-v="${q.idx}">${avatar(q.char.id)}<div><b style="color:${q.color}">${esc(q.name)}</b><br><small>💰 ${fmt(q.money)}・❤️ ${q.hp}・🎒 ${Object.values(q.items||{}).reduce((a,b)=>a+b,0)}</small></div></button>`).join('')}</div>`});
  return G.players[+v];}
async function duel(p,o,title){let a,b;do{a=R(1,6);b=R(1,6);}while(a===b);
  if(!p.cpu||!o.cpu)await modal({title,html:`<div style="text-align:center;font-size:20px;line-height:1.8">${esc(p.name)} 🎲 <b style="font-size:34px">${a}</b>　vs　<b style="font-size:34px">${b}</b> 🎲 ${esc(o.name)}</div>`,buttons:[{t:'看結果',v:1}]});
  return a>b;}
async function sgQuiz(p,title){const {s,q}=monoPickQ('culture'),opts=shuffle([q[1],q[2],q[3],q[4]]);let ok;
  if(p.cpu){ok=Math.random()<.6;toast(`🤖 ${p.name} ${ok?'答對了':'答錯了'}`);await sleep(700);}
  else{const v=await modal({title,cls:'quiz',html:`<div class="qtag">📖 ${esc(s)}${q[6]?'・'+esc(q[6]):''}</div><div class="qq">${q[0]}</div>`,buttons:opts.map((o,i)=>({t:`${'ABCD'[i]}. ${o}`,v:String(i)}))});ok=opts[+v]===q[1];
    if(!ok)toast(`❌ 正確答案：${q[1]}`,2200);else toast('⭕ 答對了！');await sleep(400);}
  return ok;}

/* ---------- 三國事件（說書亭） ---------- */
const SGEV=[
 {i:'🍑',t:'桃園結義',g:1,eff:'選一位玩家，拿走他 1 個道具',st:'劉備、關羽、張飛在桃園結拜為兄弟，誓言「不求同年同月同日生，但願同年同月同日死」。',kw:'《三國演義》第一回',
  f:async p=>{const o=await choose(p,'🍑 桃園結義：要找誰結拜？（拿走他 1 個道具）',q=>Object.values(q.items||{}).some(v=>v>0));if(!o)return '大家身上都沒有道具，只好一起喝杯酒';const k=takeItem(o,p);return `從 ${o.name} 那裡拿到 ${ITEMS[k].icon} ${ITEMS[k].name}`;}},
 {i:'🍶',t:'煮酒論英雄',g:1,eff:'隨機和一位玩家比骰子，大的人拿走對方 2000 兩',st:'曹操請劉備喝酒，說「天下英雄，唯使君與操耳」，劉備嚇得筷子都掉了。',kw:'成語「青梅煮酒」',
  f:async p=>{const L=others(p);if(!L.length)return '沒有人可以對飲';const o=PK(L),win=await duel(p,o,`🍶 ${p.name} 和 ${o.name} 論英雄`);const w=win?p:o,l=win?o:p,v=pay(l,2000,w);return `${w.name} 擲得比較大，從 ${l.name} 拿走 ${fmt(v)} 兩`;}},
 {i:'🏯',t:'空城計',g:1,eff:'這一回合內，別人不能對你用道具和技能',st:'諸葛亮城中無兵，卻大開城門在城樓上彈琴，司馬懿懷疑有埋伏，退兵而去。',kw:'《三國演義》・三十六計',
  f:async p=>{p.amuletUntil=Math.max(p.amuletUntil||0,G.round);p.crystalUntil=Math.max(p.crystalUntil||0,G.round);return '這一回合內，別人不能對你用道具和技能';}},
 {i:'🏠',t:'三顧茅廬',g:1,eff:'技能 +1',st:'劉備三次到隆中拜訪諸葛亮，終於請他出山。',kw:'〈出師表〉「先帝不以臣卑鄙……三顧臣於草廬之中」',f:async p=>{addSkill(p,1);return '技能 +1';}},
 {i:'📜',t:'鞠躬盡瘁',g:1,eff:'生命值 -1，技能 +2',st:'諸葛亮一生為蜀漢盡心盡力，直到病逝五丈原。',kw:'〈後出師表〉「鞠躬盡瘁，死而後已」',f:async p=>{hurt(p,1);addSkill(p,2);return '生命值 -1、技能 +2';}},
 {i:'🫘',t:'七步成詩',g:1,eff:'回答 3 道國文題，每答對一題得 1500 兩',st:'曹丕要弟弟曹植在七步之內作詩，曹植作了「煮豆燃豆萁，豆在釜中泣。本是同根生，相煎何太急」。',kw:'曹植〈七步詩〉',
  f:async p=>{let n=0;for(let i=1;i<=3;i++){if(await sgQuiz(p,`🫘 七步成詩・第 ${i} 題`))n++;}const v=n?gain(p,n*1500):0;return `答對 ${n} 題${n?`，得到 ${fmt(v)} 兩`:''}`;}},
 {i:'🍑',t:'望梅止渴',g:1,eff:'生命值 +1，下一回合骰子範圍 +1',st:'行軍途中大家口渴，曹操說前面有梅林，士兵想到酸梅流出口水，就不渴了。',kw:'成語「望梅止渴」',f:async p=>{heal(p,1);p.rngNext=(p.rngNext||0)+1;return '生命值 +1、下一回合骰子範圍 +1';}},
 {i:'👀',t:'刮目相看',g:1,eff:'回答 1 道國文題，答對得 3000 兩',st:'呂蒙聽孫權的勸告努力讀書，魯肅再見到他時大吃一驚：「士別三日，即更刮目相待。」',kw:'成語「吳下阿蒙」「刮目相看」',
  f:async p=>{if(await sgQuiz(p,'👀 刮目相看'))return `答對了！得到 ${fmt(gain(p,3000))} 兩`;return '答錯了，回去再多讀點書';}},
 {i:'🗣️',t:'舌戰群儒',g:0,eff:'回答 1 道國文題：答對 +2000 兩，答錯 -1000 兩',st:'諸葛亮到東吳，和一群反對聯合抗曹的謀士辯論，一一說服他們。',kw:'《三國演義》',
  f:async p=>{if(await sgQuiz(p,'🗣️ 舌戰群儒'))return `辯贏了！得到 ${fmt(gain(p,2000))} 兩`;const v=lose(p,1000);return `辯輸了，損失 ${fmt(v)} 兩`;}},
 {i:'🎎',t:'樂不思蜀',g:0,eff:'原地休息 1 回合，但得到 3000 兩',st:'蜀國滅亡後，劉禪在洛陽過得很快樂，被問到想不想念蜀國時，他說：「此間樂，不思蜀。」',kw:'成語「樂不思蜀」',
  f:async p=>{p.rest=(p.rest||0)+1;return `下回合休息，得到 ${fmt(gain(p,3000))} 兩`;}},
 {i:'🪢',t:'七擒孟獲',g:1,eff:'指定一位玩家暫停 1 回合',st:'諸葛亮南征，抓了孟獲七次又放了七次，孟獲終於心服口服。',kw:'成語「七擒七縱」',
  f:async p=>{const o=await choose(p,'🪢 七擒孟獲：要擒住誰？');if(!o)return '沒有對手';o.rest=(o.rest||0)+1;return `${o.name} 下回合暫停`;}},
 {i:'🐉',t:'臥龍鳳雛',g:1,eff:'隨機得到 1 個三十六計',st:'司馬徽說：「臥龍、鳳雛，兩人得一，可安天下。」臥龍是諸葛亮，鳳雛是龐統。',kw:'《三國志》注',
  f:async p=>{const L=Object.keys(ITEMS).filter(k=>ITEMS[k].cat==='plan');const k=PK(L);addItem(p,k);return `得到 ${ITEMS[k].icon} ${ITEMS[k].name}`;}},
 {i:'🎁',t:'錦囊妙計',g:1,eff:'隨機得到 2 個道具',st:'諸葛亮交給趙雲三個錦囊，遇到困難時打開，果然都化險為夷。',kw:'成語「錦囊妙計」',
  f:async p=>{const L=Object.keys(ITEMS).filter(k=>!['plan','charm'].includes(ITEMS[k].cat)),got=[];for(let i=0;i<2;i++){const k=PK(L);addItem(p,k);got.push(ITEMS[k].icon+ITEMS[k].name);}return `得到 ${got.join('、')}`;}},
 {i:'🛡️',t:'一身是膽',g:1,eff:'下一回合不受坑洞、水坑、禁行令等地形影響，也不用付過路費',st:'趙雲在漢水邊大開營門，獨自擊退曹軍，劉備稱讚：「子龍一身都是膽也！」',kw:'成語「渾身是膽」',
  f:async p=>{p.zenNext=1;return '下一回合不受地形影響、不用付過路費';}},
 {i:'🩹',t:'刮骨療毒',g:1,eff:'生命值 +3，但下一回合暫停',st:'關羽手臂中了毒箭，華佗替他刮骨去毒，關羽一邊下棋一邊談笑。',kw:'《三國演義》',
  f:async p=>{heal(p,3);p.rest=(p.rest||0)+1;return '生命值 +3，下回合休息養傷';}},
 {i:'👑',t:'白帝託孤',g:0,eff:'指定一位玩家，隨機丟掉他 1 個道具',st:'劉備在白帝城病重，把兒子劉禪託付給諸葛亮。',kw:'〈出師表〉「先帝知臣謹慎，故臨崩寄臣以大事也」',
  f:async p=>{const o=await choose(p,'👑 白帝託孤：要讓誰丟掉 1 個道具？',q=>Object.values(q.items||{}).some(v=>v>0)&&!(typeof itemSafe==='function'&&itemSafe(q)));if(!o)return '大家身上都沒有道具';const k=dropItem(o);return `${o.name} 丟掉了 ${ITEMS[k].icon} ${ITEMS[k].name}`;}},
 {i:'🏃',t:'說曹操曹操就到',g:0,eff:'地圖上隨機出現一位神明（好壞都有可能）',st:'曹操消息靈通、行動迅速，才剛提到他，他就出現了。',kw:'俗語「說曹操，曹操就到」',
  f:async p=>{const g=typeof spawnGod==='function'?spawnGod():null;if(!g)return '神明們都在忙，沒有出現';const D=GODS[g.k];return `${D.i} ${D.n}出現在 ${label(G.nodes[g.pos])}！`;}},
 {i:'🧔',t:'割鬚棄袍',g:0,eff:'下一回合骰子範圍 +3，但必須丟掉 1 個道具',st:'曹操被馬超追趕，聽到「穿紅袍的是曹操」就脫掉紅袍，又聽到「長鬍子的是曹操」就割掉鬍子逃走。',kw:'《三國演義》',
  f:async p=>{p.rngNext=(p.rngNext||0)+3;const k=dropItem(p);return `下一回合骰子範圍 +3${k?`，丟掉了 ${ITEMS[k].icon} ${ITEMS[k].name}`:'（身上沒有道具可丟）'}`;}},
 {i:'⚔️',t:'既生瑜何生亮',g:0,eff:'和一位玩家比骰子，輸的人生命值 -1',st:'周瑜一再被諸葛亮比下去，臨終前嘆道：「既生瑜，何生亮！」',kw:'《三國演義》',
  f:async p=>{const L=others(p);if(!L.length)return '沒有對手';const o=PK(L),win=await duel(p,o,`⚔️ ${p.name} vs ${o.name}`);const l=win?o:p;hurt(l,1);return `${l.name} 輸了，生命值 -1`;}},
 {i:'💸',t:'賠了夫人又折兵',g:0,eff:'損失 1500 兩，並失去 1 個道具',st:'周瑜想用孫權的妹妹當誘餌扣住劉備，結果劉備娶了夫人平安回去，追兵還被打敗。',kw:'成語「賠了夫人又折兵」',
  f:async p=>{const v=lose(p,1500),k=dropItem(p);return `損失 ${fmt(v)} 兩${k?`，失去 ${ITEMS[k].icon} ${ITEMS[k].name}`:''}`;}},
 {i:'😢',t:'失街亭',g:0,eff:'失去 1 個道具',st:'馬謖不聽諸葛亮的指示，在山上紮營，街亭失守，諸葛亮只好揮淚斬馬謖。',kw:'成語「揮淚斬馬謖」',
  f:async p=>{const k=dropItem(p);return k?`失去 ${ITEMS[k].icon} ${ITEMS[k].name}`:'身上沒有道具，逃過一劫';}},
 {i:'🚶',t:'走麥城',g:0,eff:'生命值 -2',st:'關羽大意失了荊州，敗走麥城，最後被擒。後來用「走麥城」比喻失敗的處境。',kw:'俗語「走麥城」',f:async p=>{hurt(p,2);return '生命值 -2';}},
 {i:'🏯',t:'大意失荊州',g:0,eff:'自己一塊土地上的房子少 1 棟（石敢當可以擋）',st:'關羽北伐時輕視東吳，被呂蒙白衣渡江偷襲，丟了荊州。',kw:'成語「大意失荊州」',
  f:async p=>{const L=G.nodes.filter(n=>n.type==='land'&&n.owner===p.idx&&n.level>0);if(!L.length)return '你還沒有蓋房子，沒有損失';const n=PK(L),why=typeof landBlock==='function'?landBlock(n):null;if(why)return why;n.level--;renderBoard(false);return `${n.name} 的房子少了 1 棟`;}},
 {i:'🔥',t:'赤壁之戰',g:0,eff:'損失 2000 兩',st:'孫劉聯軍用火攻，大破曹操連在一起的戰船。',kw:'杜牧〈赤壁〉「東風不與周郎便，銅雀春深鎖二喬」、蘇軾〈赤壁賦〉',f:async p=>{const v=lose(p,2000);return `損失 ${fmt(v)} 兩`;}},
];
window.SGEV=SGEV;

async function storyTeller(p){const E=PK(SGEV);let res='';
  try{sfx.event();}catch(e){}
  if(!p.cpu)await modal({title:`📖 說書亭：${E.i} ${E.t}`,html:`<div class="sgev"><div class="sgart">${window.SGART&&SGART[E.t]?SGART[E.t].svg()+`<div style="text-align:center;font-size:13px;color:#7a5a3a;margin-top:4px">${esc(SGART[E.t].cap)}</div>`:`<div style="font-size:64px;text-align:center">${E.i}</div>`}</div><div class="sgst">${esc(E.st)}</div><div class="sgkw">📚 ${esc(E.kw)}</div><div class="sgeff">${E.g?'😊':'😣'} ${esc(E.eff)}</div></div>`,cls:'wide',buttons:[{t:'看結果',v:1}]});
  try{res=await E.f(p);}catch(e){console.error(e);}
  log(`📖 ${p.name} 在說書亭聽到「${E.t}」：${res}`);renderAll();
  return notify(p,E.i,`說書亭：${E.t}`,E.st,(p.cpu&&window.SGART&&SGART[E.t]?`<div style="max-width:300px;margin:4px auto 2px">${SGART[E.t].svg()}</div>`:'')+res,['📖',E.i,'🏮'],'#f7e7c8',E.g?'good':'bad');}

/* ---------- 限定地形效果 ---------- */
const _rc=resolveCell;
resolveCell=async function(p){const r=await _rc.apply(this,arguments);try{if(G.client||!(p.hp>0)||p.out||MODE!=='mono')return r;
  const n=G.nodes[p.pos];if(!n)return r;const T=n.type;if(p.t&&p.t.zen&&['bazhen','danji','changban','huoshao'].includes(T)){log(`🌉 ${p.name} 不受${CT[T].n}影響`);return r;}
  if(T==='shuoshu')await storyTeller(p);
  else if(T==='chitu'){const had=(p.garage||[]).some(x=>x.k==='chitu');
    if(had){const v=gain(p,Math.round((VEH.chitu.price||8000)/2));log(`🐎 ${p.name} 又遇到赤兔馬，已經有一匹了，得到 ${fmt(v)} 兩`);await notify(p,'🐎','赤兔馬','又遇到一匹赤兔馬！你已經有牠的同伴了，馬商改用銀兩答謝你。',`得到 ${fmt(v)} 兩（赤兔馬半價）`,['🐎','💰','✨'],'#f8d7c0');}
    else{giveVeh(p,'chitu');log(`🐎 ${p.name} 在路上收服了赤兔馬！`);await notify(p,'🐎','赤兔馬','「人中呂布，馬中赤兔」！一匹渾身赤紅、日行千里的寶馬跟著你走了。','得到 🏇 赤兔馬（可以擲兩顆骰子）',['🐎','🔥','✨'],'#f8d7c0');renderAll();}}
  else if(T==='dongfeng'){p.t.extra=(p.t.extra||0)+1;log(`🌬️ ${p.name} 借到東風，可以再擲一次骰子`);await notify(p,'🌬️','借東風','諸葛亮在七星壇作法，借來一陣東風！','可以再擲一次骰子',['🌬️','⛵','🔥'],'#dff0f7','good');}
  else if(T==='bazhen'){const c=PK(G.nodes.filter(x=>x.id!==G.startId&&x.id!==p.pos));p.pos=c.id;p.prev=null;renderTokens();log(`🪨 ${p.name} 走進八陣圖迷了路，被傳送到 ${label(c)}`);
    await notify(p,'🪨','八陣圖','石頭排成的陣法變化無窮，一走進去就迷了路……',`被傳送到 ${label(c)}`,['🪨','🌀','❓'],'#e6e1d6','bad');await resolveCell(p);}
  else if(T==='danji'){p.rngNext=(p.rngNext||0)+5;hurt(p,1);log(`🐎 ${p.name} 千里走單騎：下一回合骰子範圍 +5，生命值 -1`);await notify(p,'🐎','千里走單騎','關羽護送兩位嫂嫂，一路過五關、斬六將！','下一回合骰子範圍 +5，生命值 -1',['🐎','⚔️','🏯'],'#f6e3c6','good');}
  else if(T==='changban'){hurt(p,1);const v=gain(p,2000);log(`🐴 ${p.name} 長坂坡單騎救主：生命值 -1，得到 ${v} 兩`);await notify(p,'🐴','長坂坡','趙雲懷抱阿斗，在曹軍中七進七出！',`生命值 -1，得到 ${fmt(v)} 兩`,['🐴','👶','🛡️'],'#efe0cc','good');}
  else if(T==='huoshao'){const L=G.nodes.filter(x=>x.type==='land'&&x.owner!=null&&x.level>0);let t='地圖上沒有房子，大火只燒到空地';
    if(L.length){const x=PK(L),o=G.players[x.owner],why=typeof landBlock==='function'?landBlock(x):null;if(why)t=why;else{x.level--;renderBoard(false);t=`燒掉了 ${o.name} 在 ${x.name} 的 1 棟房子`;}}
    log(`🔥 火燒連營：${t}`);renderAll();await notify(p,'🔥','火燒連營','陸遜在夷陵放火，劉備連綿七百里的營寨陷入火海！',t,['🔥','⛺','💨'],'#fbd9cc','bad');}
 }catch(e){console.error(e);}return r;};

/* ---------- 名勝介紹 ---------- */
try{Object.assign(SPOT_INFO,{
 '赤壁':['🔥','孫權、劉備聯軍用火攻大敗曹操的地方。蘇軾〈赤壁賦〉、〈念奴嬌・赤壁懷古〉和杜牧〈赤壁〉都寫到這場戰爭。'],
 '隆中':['🏠','諸葛亮年輕時隱居耕讀的地方，劉備「三顧茅廬」就是到這裡；劉禹錫〈陋室銘〉說「南陽諸葛廬」。'],
 '白帝城':['🏯','劉備臨終託孤給諸葛亮的地方；李白〈早發白帝城〉「朝辭白帝彩雲間」也從這裡出發。'],
 '武侯祠':['🛕','祭祀諸葛亮（武鄉侯）的祠堂；杜甫〈蜀相〉「丞相祠堂何處尋，錦官城外柏森森」。'],
 '五丈原':['⭐','諸葛亮最後一次北伐，病逝在這裡，實踐了「鞠躬盡瘁，死而後已」。'],
 '銅雀臺':['🏛️','曹操在鄴城蓋的高臺，曹植作過〈登臺賦〉；杜牧「銅雀春深鎖二喬」。'],
 '華容道':['🛣️','曹操赤壁戰敗後逃走的小路，《三國演義》寫關羽在這裡放走曹操。'],
 '長坂坡':['🐴','趙雲單騎救阿斗、張飛據水斷橋喝退曹軍的地方。'],
 '虎牢關':['🏯','《三國演義》「三英戰呂布」的地方。'],
 '官渡':['⚔️','曹操以少勝多、打敗袁紹的官渡之戰發生在這裡。'],
 '定軍山':['⛰️','老將黃忠在這裡斬了夏侯淵。'],
 '街亭':['🚩','馬謖違反諸葛亮的指示失守街亭，諸葛亮「揮淚斬馬謖」。'],
 '魚腹浦':['🪨','傳說諸葛亮的八陣圖石陣就在這裡；杜甫〈八陣圖〉「功蓋三分國，名成八陣圖」。'],
 '逍遙津':['🌊','張遼以八百人突襲孫權十萬大軍，威震江東。'],
 '甘露寺':['🛕','傳說劉備到東吳招親，在甘露寺見吳國太的地方。'],
 '麥城':['🏚️','關羽失荊州後敗走麥城，後來「走麥城」比喻陷入困境。'],
});}catch(e){}

/* ---------- 地圖音樂 ---------- */
try{const SG=(id,s)=>{if(typeof SONGS==='object'&&!SONGS[id]){SONGS[id]=s;SONGS[id+'2']={...s,bpm:s.bpm+10};}};
 SG('map_sanguo',{bpm:112,lead:['square','sawtooth'],pad:'arp',dv:1,ch:'Em C D Bm Em C D Em',dr:'k.hsk.hs',mel:'E5 . G5 . A5 . B5 . | D6 . B5 . A5 - - . | G5 A5 B5 . E6 . D6 B5 | A5 - - - . . G5 . | E5 . G5 . A5 - G5 E5 | D5 . E5 . G5 - - . | A5 G5 E5 D5 B4 . D5 . | E5 - - - . . . .'});
 if(Array.isArray(SONG_LIST))SONG_LIST.push(['map_sanguo','⚔️ 三國曲']);}catch(e){}

/* 遊戲說明用 */
try{window.MAPX=window.MAPX||{};MAPX.sanguo={cells:['dongfeng','bazhen','danji','changban','huoshao','chitu','shuoshu'],ev:[['🏯','三分天下','北邊是魏、西南是蜀、東南是吳，正中間的荊州是三方交界。'],['🌾','屯田','5 塊特殊空地「屯田」分散在各地，買齊後每回合得到 1 個食物和 1000 兩。'],['📖','說書亭','停下來聽說書人講《三國演義》，隨機發生 24 個三國事件之一。']]};}catch(e){}

/* 說書亭彈窗樣式 */
(function(){const st=document.createElement('style');st.textContent='.sgev{text-align:left;line-height:1.7}.sgart svg{width:100%;height:auto;max-height:230px;display:block;border-radius:12px}.sgst{margin-top:8px;font-size:15px}.sgkw{margin-top:6px;font-size:13.5px;color:#1f6f43;background:#e7f5ea;border-radius:9px;padding:4px 8px}.sgeff{margin-top:6px;font-weight:900;color:#8a4b12;background:#fff3d6;border-radius:9px;padding:4px 8px}';document.head.appendChild(st);})();
})();
