/* ================================================================
   國文大富翁・世界隱藏地圖：平安京（日本）、羅馬（歐洲）、阿茲特克（美洲）
   地區限定格子、特別事件、天災、生物與信仰、可可行情（兩版共用）
   ================================================================ */
(function(){
if(typeof MAPS!=='object'||typeof raster!=='function'||typeof CT!=='object')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const PK=a=>a[Math.floor(Math.random()*a.length)];
const WORLD=['heian','roma','aztec'];const isW=()=>typeof G==='object'&&G&&WORLD.includes(G.key);

try{Object.assign(ZONES,{
  sakura:{g:'#f6e1e6',e:['🌸','⛩️','🏯','🌸','🎎'],d:.65},
  kyo:{g:'#ece2cc',e:['🏯','🏮','⛩️','🎋','🏯'],d:.75},
  bamboo:{g:'#cfe3b8',e:['🎋','🎍','🌿','🎋'],d:.7},
  hill:{g:'#dfe2c0',e:['🏛️','🌳','🍇','⛲','🏛️'],d:.6},
  forum:{g:'#efe6d2',e:['🏛️','🗿','🏺','🏛️'],d:.6,big:1},
  olive:{g:'#d8e2bc',e:['🫒','🍇','🌾','🐐','🌳'],d:.55},
  aqua:{g:'#a9d4e4',e:['🛶','🦆','🌿','🐟','🪷'],d:.28},
  pyramid:{g:'#ead8b4',e:['🛕','🌽','🏺','🌺','🛕'],d:.7,big:1},
  maize:{g:'#e4e6b4',e:['🌽','🌵','🌽','🛖','🦃'],d:.6},
});}catch(e){}

/* ---------- 地圖 ---------- */
MAPS.heian={name:'平安京',shape:'棋盤型',feat:'像棋盤一樣方方正正的街道，岔路很多；神社、賞櫻、茶道是這裡才有的格子',diff:'mid',w:17,h:19,hidden:'heian',world:1,
  paths:()=>[raster([[0,0],[16,0],[16,18],[0,18],[0,0]]),raster([[4,0],[4,18]]),raster([[8,0],[8,18]]),raster([[12,0],[12,18]]),raster([[0,6],[16,6]]),raster([[0,12],[16,12]])],start:[0,0],prev:[0,1],wm:[10,15,.9],
  zone:(x,y)=>{if(x<0||y<0||x>16||y>18)return 'bamboo';if(y<6)return x>=4&&x<=12?'kyo':'sakura';if(y>12)return 'bamboo';return x<8?'sakura':'kyo';},
  extraW:{omikuji:3,hanami:2,sado:2},reqAdd:['omikuji','omikuji','hanami','sado'],temples:['清水寺','東寺','金閣寺','銀閣寺','平等院'],
  spots:['清水寺','伏見稻荷','金閣寺','銀閣寺','嵐山','平等院','東寺五重塔','鴨川','比叡山','朱雀大路','羅城門','宇治川'],
  lands:['左京','右京','嵯峨','宇治','伏見','鞍馬','大原','醍醐','山科','紫野','白河','六條','九條','嵐山'],
  stations:['羅城門驛','朱雀驛','鴨川驛','嵯峨驛'],night:'祇園夜市'};
MAPS.roma={name:'羅馬',shape:'放射型',feat:'條條大路通羅馬：外圈一環，大道從四面直通中央的羅馬廣場；競技場、浴場、元老院是這裡才有的格子',diff:'mid',w:19,h:19,hidden:'roma',world:1,
  paths:()=>[circlePath(9,9,9),raster([[9,0],[9,18]]),raster([[0,9],[18,9]]),circlePath(9,9,3)],start:[18,9],prev:'loop',wm:[4,4,.9],xst:[[9,9]],stFr:[.25,.5,.75],
  zone:(x,y)=>{const d=Math.hypot(x-9,y-9);if(d>9.3)return 'olive';if(d<=3.4)return 'forum';return 'hill';},
  extraW:{colos:2,bath:2,senate:2},reqAdd:['colos','colos','bath','senate'],temples:['萬神殿','朱比特神殿','維斯塔神廟','農神廟'],
  spots:['競技場','萬神殿','羅馬廣場','卡比托利歐山','帕拉提諾山','台伯河','阿庇亞大道','引水道','卡拉卡拉浴場','凱旋門','大競技場','七丘'],
  lands:['拉丁姆','奧斯提亞','提布爾','普勒尼斯特','圖斯庫倫','阿爾巴','維愛','蓋比','卡普亞','庫邁','那不勒斯','龐貝'],
  stations:['羅馬驛','奧斯提亞驛','阿庇亞驛','佛拉米尼亞驛','廣場驛'],night:'台伯河夜市'};
MAPS.aztec={name:'阿茲特克',shape:'湖中城型',feat:'城建在湖中央的島上，三條堤道連到湖岸；浮田、可可市集、蹴球場是這裡才有的格子，可可豆像股票一樣有行情',diff:'hard',w:21,h:21,hidden:'aztec',world:1,
  paths:()=>[raster([[0,0],[20,0],[20,20],[0,20],[0,0]]),raster([[7,7],[13,7],[13,13],[7,13],[7,7]]),raster([[10,0],[10,7]]),raster([[0,10],[7,10]]),raster([[10,13],[10,20]])],start:[0,0],prev:[0,1],wm:[15.5,3.5,.75],
  zone:(x,y)=>{if(x<0||y<0||x>20||y>20)return 'maize';if(x>=7&&x<=13&&y>=7&&y<=13)return (x>8&&x<12&&y>8&&y<12)?'pyramid':'pyramid';if(x>0&&x<20&&y>0&&y<20)return 'aqua';return 'maize';},
  extraW:{chinampa:3,cacao:2,ball:1},reqAdd:['chinampa','chinampa','chinampa','cacao','cacao','ball'],temples:['大神廟','羽蛇神廟','雨神廟','太陽神廟'],
  spots:['大神廟','特拉特洛爾科市集','太陽金字塔','月亮金字塔','浮田','查普爾特佩克','堤道','特斯科科湖','羽蛇神廟','黑曜石工坊'],
  lands:['特拉科潘','特斯科科','霍奇米爾科','查爾科','科約阿坎','伊斯塔帕拉帕','阿斯卡波察爾科','特佩亞克','米斯基克','庫爾瓦坎','托盧卡','喬盧拉'],
  stations:['北堤驛','西堤驛','南堤驛','湖岸驛'],xst:[[10,4],[3,10],[10,16]],night:'湖畔夜市'};
try{Object.assign(SIZEF,{heian:{s:.8,m:1,l:1.25},roma:{s:.85,m:1,l:1.25},aztec:{s:.8,m:1,l:1.2}});}catch(e){}
try{Object.assign(CH_NAME,{heian:'太政官',roma:'執政官府',aztec:'王宮'});Object.assign(CU_NAME,{heian:'大學寮',roma:'圖書館',aztec:'學堂'});}catch(e){}

/* ---------- 地區限定格子 ---------- */
Object.assign(CT,{
  omikuji:{n:'神社抽籤',i:'⛩️',c:'#fde2e2',d:'【平安京限定】抽一支籤：大吉、中吉、小吉、吉，都有獎勵',only:'heian'},
  hanami:{n:'賞櫻',i:'🌸',c:'#fbe4ee',d:'【平安京限定】一起賞花：自己和同一條街上的玩家生命值 +1',only:'heian'},
  sado:{n:'茶道',i:'🍵',c:'#e1f0d6',d:'【平安京限定】靜心品一碗抹茶：生命值 +2、技能 +1',only:'heian'},
  colos:{n:'競技場',i:'🏟️',c:'#f3dcc4',d:'【羅馬限定】和隨機一位對手猜拳，三戰兩勝，贏的人向對方拿 1500 兩',only:'roma'},
  bath:{n:'公共浴場',i:'🛁',c:'#dcebf6',d:'【羅馬限定】泡個澡放鬆一下：生命值 +3',only:'roma'},
  senate:{n:'元老院',i:'🏛️',c:'#ece5d6',d:'【羅馬限定】提出一項法案：大家各付 500 兩修路，或大家各得 500 兩',only:'roma'},
  chinampa:{n:'浮田',i:'🌽',c:'#e6efc4',d:'【阿茲特克限定】湖上的田園收成：繞越多圈收成越多（500～3000 兩）',only:'aztec'},
  cacao:{n:'可可市集',i:'🍫',c:'#ead6c4',d:'【阿茲特克限定】用目前的行情買賣可可豆；可可豆算在總資產裡',only:'aztec'},
  ball:{n:'蹴球場',i:'⚽',c:'#f1e3c8',d:'【阿茲特克限定】來一場阿茲特克球賽：玩小遊戲「一蹴而就」，分數越高賺越多',only:'aztec'},
});
const ONLY=Object.keys(CT).filter(k=>CT[k].only);
try{const _ac=assignCells;assignCells=function(){const hid={};try{ONLY.forEach(k=>{if(CT[k].only!==G.key){hid[k]=CT[k];delete CT[k];}});}catch(e){}
  let r;try{r=_ac.apply(this,arguments);}finally{Object.assign(CT,hid);}
  try{G.spirits=[];G.cacao=(isW()&&G.key==='aztec')?{rate:R(25,45)*10,hist:[]}:null;if(isW())spawn(3);}catch(e){console.error(e);}return r;};}catch(e){}

/* ---------- 生物與信仰 ---------- */
const SPR={
 fox:{m:'heian',n:'稻荷神的狐狸使者',i:'🦊',good:1,dur:3,d:'附身 3 回合：每次經過起點多拿 2000 兩（五穀豐收）'},
 onmyo:{m:'heian',n:'陰陽師',i:'🧙',good:1,d:'幫你驅邪：清除一個不好的狀態'},
 kappa:{m:'heian',n:'河童',i:'🐢',good:0,d:'河童最愛吃小黃瓜：被拿走 1 個食物道具（不扣血）'},
 tengu:{m:'heian',n:'天狗',i:'👺',good:0,d:'一陣大風：被吹到附近 3 格內的隨機位置'},
 kama:{m:'heian',n:'鎌鼬',i:'🌪️',good:0,dur:2,d:'旋風般的小妖怪：2 回合內移動 -3'},
 wolf:{m:'roma',n:'母狼（建城傳說）',i:'🐺',good:1,dur:5,d:'附身：下一次受傷時傷害減半'},
 goose:{m:'roma',n:'卡比托利歐山的鵝',i:'🦢',good:1,d:'鵝叫聲預警：下一個別人對你用的道具會被擋下'},
 mercury:{m:'roma',n:'墨丘利（商業與旅行之神）',i:'🪽',good:1,dur:3,d:'附身 3 回合：擲骰點數 +1'},
 janus:{m:'roma',n:'雅努斯（雙面門神）',i:'🚪',good:1,dur:3,d:'附身 3 回合：每次移動前可以選擇往前或往後走'},
 quetzal:{m:'aztec',n:'鳳尾綠咬鵑',i:'🦜',good:1,d:'得到一根神聖的羽毛：+2000 兩'},
 axolotl:{m:'aztec',n:'美西螈（湖裡的小精靈）',i:'🦎',good:1,d:'生命值 +2'},
 jaguar:{m:'aztec',n:'美洲豹',i:'🐆',good:0,d:'野生動物：生命值 -2（哨棒可以擋）'},
 qcoatl:{m:'aztec',n:'羽蛇神（智慧與風）',i:'🐉',good:1,dur:3,d:'附身 3 回合：技能 +1，可可價格每回合上漲'},
 tlaloc:{m:'aztec',n:'雨神',i:'🌧️',good:1,dur:3,d:'附身 3 回合：浮田收成加倍，但你身邊的湖水會上漲'},
};
window.MFXN={};Object.keys(SPR).forEach(k=>{if(SPR[k].dur)MFXN[k]=`${SPR[k].i} ${SPR[k].n.replace(/（.*）/,'')}`;});MFXN.goose='🦢 鵝的預警';
const fxOn=(p,k)=>!!(p&&p.mfx&&p.mfx[k]!=null&&p.mfx[k]>=G.round);
const fxSet=(p,k,until)=>{p.mfx=p.mfx||{};p.mfx[k]=until;};const fxDel=(p,k)=>{if(p&&p.mfx)delete p.mfx[k];};
function spawn(n){if(!isW())return;const pool=Object.keys(SPR).filter(k=>SPR[k].m===G.key);G.spirits=G.spirits||[];
  while(n-->0&&G.spirits.length<4){const free=G.nodes.filter(x=>x.id!==G.startId&&x.type!=='station'&&!(G.players||[]).some(p=>p.pos===x.id)&&!G.spirits.some(s=>s.pos===x.id)&&!(G.beasts||[]).some(b=>b.pos===x.id));if(!free.length)break;
    const k=PK(pool),c=PK(free);G.spirits.push({k,pos:c.id,until:G.round+4});}}
/* 地圖上顯示 */
(function(){const st=document.createElement('style');st.textContent='.sprt{position:absolute;transform:translate(-50%,-60%);z-index:4;pointer-events:none;animation:godf 1.3s ease-in-out infinite alternate}.sprt.g{filter:drop-shadow(0 0 4px #ffd34d) drop-shadow(0 0 2px #fff)}.sprt.b{filter:drop-shadow(0 0 4px #b56cff) drop-shadow(0 0 2px #fff)}'
 +'#ccTick{margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#fff7ea;border:2px solid #e3c9a3;border-radius:12px;padding:4px 10px;font-size:14px;font-weight:800;color:#5a3d22}#ccTick .up{color:#d9342b}#ccTick .dn{color:#1f8a4c}#ccTick small{font-weight:600;opacity:.75}';document.head.appendChild(st);})();
try{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#toks .sprt').forEach(e=>e.remove());if(G&&G.spirits&&G.nodes){const cs=G.cs||30;
  G.spirits.forEach(s=>{const n=G.nodes[s.pos],S=SPR[s.k];if(!n||!S)return;const d=document.createElement('div');d.className='sprt '+(S.good?'g':'b');d.textContent=S.i;d.style.cssText=`left:${(n.x+1.5)*cs}px;top:${(n.y+1.5)*cs}px;font-size:${cs*.6}px`;document.querySelector('#toks').appendChild(d);});}}catch(e){}return r;};}catch(e){}
try{if(typeof netSend==='function'){const _ns=netSend;netSend=function(o){try{if(o&&o.t==='st'&&G){o.SP=G.spirits||[];o.CC=G.cacao||null;}}catch(e){}return _ns.apply(this,arguments);};}
 if(typeof clientMsg==='function'){const _cm=clientMsg;clientMsg=function(m){const r=_cm.apply(this,arguments);try{if(m&&m.t==='st'&&G){if(Array.isArray(m.SP)){G.spirits=m.SP.filter(s=>s&&SPR[s.k]&&Number.isInteger(s.pos));renderTokens();}if('CC' in m)G.cacao=m.CC;}}catch(e){}return r;};}}catch(e){}

async function meet(p,s){const S=SPR[s.k];if(!S)return;G.spirits=G.spirits.filter(x=>x!==s);renderTokens();let extra='';
  switch(s.k){
   case 'fox':case 'mercury':case 'janus':case 'kama':case 'wolf':fxSet(p,s.k,G.round+S.dur-1);break;
   case 'qcoatl':fxSet(p,s.k,G.round+S.dur-1);if(p.skill<5)p.skill++;break;
   case 'tlaloc':{fxSet(p,s.k,G.round+S.dur-1);const cells=near(p.pos,2).filter(id=>id!==G.startId).slice(0,3);if(cells.length){G.hazards=G.hazards||[];G.hazards.push({type:'flood',cells,until:G.round+1,icon:'🌧️',name:'湖水上漲'});extra='身邊的湖水上漲了';}break;}
   case 'onmyo':{const L=[['rest','休息'],['noItem','禁用道具'],['noSkill','禁用技能'],['noVeh','不能騎坐騎'],['halfNext','移動減半'],['fixedSteps','指定步數'],['stay','停留原地']];const b=L.find(([k])=>p[k]);if(b){p[b[0]]=0;extra=`清除了「${b[1]}」`;}else if(p.nextMod<0){p.nextMod=0;extra='清除了「步數減少」';}else if(fxOn(p,'kama')){fxDel(p,'kama');extra='趕走了鎌鼬';}else extra='身上沒有不好的狀態，陰陽師祝你一路平安';break;}
   case 'kappa':{const fk=Object.keys(p.items||{}).filter(k=>p.items[k]>0&&ITEMS[k]&&ITEMS[k].cat==='food');if(fk.length){const k=PK(fk);p.items[k]--;extra=`被拿走了 ${ITEMS[k].icon} ${ITEMS[k].name}`;}else extra='你身上沒有食物，河童失望地走了';break;}
   case 'tengu':{const c=near(p.pos,3).filter(id=>id!==p.pos);if(c.length){p.pos=PK(c);p.prev=null;extra=`被吹到 ${label(G.nodes[p.pos])}`;}break;}
   case 'goose':fxSet(p,'goose',G.round+9);break;
   case 'quetzal':p.money+=2000;break;
   case 'axolotl':heal(p,2);break;
   case 'jaguar':{if(p.staff){p.staff=0;extra='用哨棒把美洲豹趕走了，沒有受傷';}else{hurt(p,2);extra='生命值 -2';}break;}
  }
  log(`${S.i} ${p.name} 遇到${S.n}：${extra||S.d}`);renderAll();try{S.good?sfx.good():sfx.badfx();}catch(e){}
  await notify(p,S.i,S.n,S.d,extra,[S.i,S.good?'✨':'💨'],S.good?'#fff6d6':'#efe4fb',S.good?'good':'bad');
  if(s.k==='tengu')await resolveCell(p);}
function near(id,d){const seen=new Set([id]);let fr=[id];for(let i=0;i<d;i++){const nx=[];fr.forEach(a=>G.nodes[a].nb.forEach(b=>{if(!seen.has(b)){seen.add(b);nx.push(b);}}));fr=nx;}return [...seen];}

/* ---------- 狀態效果的掛勾 ---------- */
try{const _ps=passStart;passStart=function(p){const r=_ps.apply(this,arguments);try{if(isW()){p.mlaps=(p.mlaps||0)+1;if(fxOn(p,'fox')){p.money+=2000;log(`🦊 ${p.name} 有狐狸使者保佑，經過起點多拿 2000 兩`);toast(`🦊 五穀豐收！+2000 兩`);}}}catch(e){}return r;};}catch(e){}
try{const _hu=hurt;hurt=function(p,n,...a){try{if(isW()&&fxOn(p,'wolf')&&n>0){const m=Math.ceil(n/2);fxDel(p,'wolf');log(`🐺 母狼保護 ${p.name}，傷害從 ${n} 減成 ${m}`);toast(`🐺 母狼保護！傷害減半`);n=m;}}catch(e){}return _hu.call(this,p,n,...a);};}catch(e){}
try{const _ai=applyItem;applyItem=function(p,k,t,...a){try{if(isW()&&t&&t!==p&&t.name&&fxOn(t,'goose')&&ITEMS[k]&&ITEMS[k].target){fxDel(t,'goose');log(`🦢 鵝叫聲響起！${t.name} 擋下了 ${p.name} 的「${ITEMS[k].name}」`);try{p.items[k]--;}catch(e){}showEffect({icon:'🦢',kind:'道具',title:`${t.name} 的鵝預警`,text:`擋下了 ${p.name} 的「${ITEMS[k].name}」！`,color:'#3d8bfd',user:p});renderAll();return;}}catch(e){}return _ai.call(this,p,k,t,...a);};}catch(e){}
try{const _cs=computeSteps;computeSteps=async function(p){let s=await _cs.apply(this,arguments);try{if(isW()&&s>0){if(fxOn(p,'mercury')){s+=1;toast('🪽 墨丘利：多走 1 步');}if(fxOn(p,'kama')){s=Math.max(1,s-3);toast('🌪️ 鎌鼬：移動 -3');}}}catch(e){}return s;};}catch(e){}
try{const _mv=moveSteps;moveSteps=async function(p,s){try{if(isW()&&fxOn(p,'janus')&&s>0){let back=false;if(p.cpu)back=Math.random()<.3;else back=await ask(p,'🚪 雅努斯的雙面門',`<div style="text-align:center">${esc(p.name)} 這次要往哪個方向走 ${s} 步？</div>`,'⬅️ 往後走','➡️ 往前走');
   if(back){const o=nextOpts(p.pos,p.prev);if(o.length)p.prev=o[0];log(`🚪 ${p.name} 在雅努斯的門前轉身，往回走`);}}}catch(e){}return _mv.apply(this,arguments);};}catch(e){}

/* ---------- 地區限定格子與遇到生物 ---------- */
const _rc=resolveCell;
resolveCell=async function(p){const r=await _rc.apply(this,arguments);try{if(!isW()||G.client||!(p.hp>0)||p.out)return r;
  const n=G.nodes[p.pos];if(n&&CT[n.type]&&CT[n.type].only===G.key)await cellFx(p,n);
  const s=(G.spirits||[]).find(x=>x.pos===p.pos);if(s)await meet(p,s);}catch(e){console.error(e);}return r;};
async function cellFx(p,n){const T=n.type,C=CT[T];
  if(T==='omikuji'){const r=Math.random(),[nm,amt,it]=r<.1?['大吉',3000,1]:r<.35?['中吉',2000,0]:r<.7?['小吉',1000,0]:['吉',500,0];p.money+=amt;let ex=`+${amt.toLocaleString()} 兩`;
    if(it){const ks=Object.keys(ITEMS).filter(k=>!['charm','plan'].includes(ITEMS[k].cat));const k=PK(ks);p.items[k]=(p.items[k]||0)+1;ex+=`、得到 ${ITEMS[k].icon} ${ITEMS[k].name}`;}
    log(`⛩️ ${p.name} 抽到「${nm}」！${ex}`);renderAll();try{sfx.coin();}catch(e){}return notify(p,'⛩️',`抽到「${nm}」！`,'神社的籤筒搖一搖，抽出一支籤……',ex,['⛩️','🎋',nm==='大吉'?'🌟':'✨'],'#fde2e2','good');}
  if(T==='hanami'){const me=G.nodes[p.pos],ps=G.players.filter(q=>!q.out&&q.hp>0&&(q===p||G.nodes[q.pos].y===me.y||G.nodes[q.pos].x===me.x));ps.forEach(q=>heal(q,1));
    log(`🌸 ${p.name} 在賞櫻：${ps.map(q=>q.name).join('、')} 生命值 +1`);renderAll();return notify(p,'🌸','賞櫻','櫻花盛開，大家一起坐在樹下賞花～',`${ps.map(q=>q.name).join('、')} 生命值 +1`,['🌸','🍡','🌸'],'#fbe4ee','good');}
  if(T==='sado'){heal(p,2);if(p.skill<5)p.skill++;log(`🍵 ${p.name} 品了一碗抹茶，生命值 +2、技能 +1`);renderAll();return notify(p,'🍵','茶道','安靜地品一碗抹茶，心也跟著平靜下來。','生命值 +2、技能 +1',['🍵','🍡','🎋'],'#e1f0d6','good');}
  if(T==='bath'){heal(p,3);log(`🛁 ${p.name} 在公共浴場泡澡，生命值 +3`);renderAll();return notify(p,'🛁','公共浴場','羅馬人最愛泡澡聊天，熱水、溫水、冷水池輪流泡！','生命值 +3',['🛁','💦','😌'],'#dcebf6','good');}
  if(T==='senate'){let v='b';if(!p.cpu)v=await modal({title:'🏛️ 元老院',html:`<div style="text-align:center;line-height:1.8">${esc(p.name)} 在元老院提出一項法案：</div>`,buttons:[{t:'🛠️ 修路法案：大家各付 500 兩',v:'a'},{t:'🌾 分糧法案：大家各得 500 兩',v:'b',cls:'green'}]});
    else{const rich=G.players.filter(q=>!q.out).sort((a,b)=>total(b)-total(a))[0];v=rich===p?'a':'b';}
    G.players.filter(q=>!q.out).forEach(q=>{q.money=Math.max(0,q.money+(v==='a'?-500:500));});const t=v==='a'?'修路法案通過：大家各付 500 兩':'分糧法案通過：大家各得 500 兩';
    log(`🏛️ ${p.name} 在元老院提出${t}`);renderAll();return notify(p,'🏛️','元老院',`元老們投票表決……`,t,['🏛️','📜','🗳️'],'#ece5d6','good');}
  if(T==='colos')return rps(p);
  if(T==='chinampa'){const tl=fxOn(p,'tlaloc');let amt=Math.min(3000,500+300*(p.mlaps||0));if(tl)amt*=2;p.money+=amt;log(`🌽 ${p.name} 在浮田收成 +${amt} 兩${tl?'（雨神保佑加倍）':''}`);renderAll();try{sfx.coin();}catch(e){}
    return notify(p,'🌽','浮田收成',`阿茲特克人在湖上鋪泥土、種玉米，做成會「漂浮」的田。${tl?'雨神保佑，收成加倍！':''}`,`+${amt.toLocaleString()} 兩`,['🌽','🌶️','🫘'],'#e6efc4','good');}
  if(T==='cacao')return market(p);
  if(T==='ball'){await notify(p,'⚽','蹴球場',`${p.name} 走進蹴球場，來一場阿茲特克球賽！`,'玩「一蹴而就」，分數越高賺越多');try{return await MG.runEvent({mode:'mono',why:'蹴球場',only:[p],gameId:'yicu',noAsk:true,mult:25});}catch(e){console.error(e);}}}

/* 🏟️ 競技場：猜拳三戰兩勝 */
const HAND=[['r','✊','石頭'],['s','✌️','剪刀'],['p','🖐','布']];const BEAT={r:'s',s:'p',p:'r'};
async function pickHand(q,round,score,opp){if(q.cpu)return PK(HAND)[0];
  return await modal({title:`🏟️ 競技場・第 ${round} 局`,html:`<div style="text-align:center;line-height:1.8"><b>${esc(q.name)}</b> 出拳！<br><span style="font-size:14px;opacity:.75">比數 ${score}（對手：${esc(opp.name)}）</span></div>`,buttons:HAND.map(h=>({t:`${h[1]} ${h[2]}`,v:h[0]}))});}
async function rps(p){const os=G.players.filter(q=>q!==p&&!q.out&&q.hp>0);if(!os.length)return;const o=PK(os);
  await notify(p,'🏟️','競技場',`${p.name} 走進競技場，對手是 ${o.name}！猜拳三戰兩勝，贏的人向對方拿 1500 兩。`,'');
  let a=0,b=0,rd=1;const H=k=>HAND.find(h=>h[0]===k);
  while(a<2&&b<2&&rd<=9){const x=await pickHand(p,rd,`${a}：${b}`,o);let y;
    if(o.cpu||p.cpu)y=await pickHand(o,rd,`${b}：${a}`,p);else y=PK(HAND)[0];/* 兩位都是真人時，暫時由對手隨機出拳 */
    let res='平手';if(BEAT[x]===y){a++;res=`${p.name} 贏這局`;}else if(BEAT[y]===x){b++;res=`${o.name} 贏這局`;}
    try{res==='平手'?sfx.click():sfx.good();}catch(e){}
    if(!p.cpu||!o.cpu)await modal({title:`🏟️ 第 ${rd} 局：${res}`,html:`<div style="text-align:center;font-size:44px;line-height:1.3">${H(x)[1]} <span style="font-size:22px">vs</span> ${H(y)[1]}</div><div style="text-align:center">${esc(p.name)} ${a}：${b} ${esc(o.name)}</div>`,buttons:[{t:'繼續',v:1}]});
    rd++;}
  if(a===b)return;const w=a>b?p:o,l=a>b?o:p,amt=Math.min(1500,l.money);l.money-=amt;w.money+=amt;log(`🏟️ 競技場猜拳：${w.name} 以 ${Math.max(a,b)}：${Math.min(a,b)} 獲勝，向 ${l.name} 拿 ${amt} 兩`);renderAll();
  return notify(w,'🏆',`${w.name} 贏了！`,`競技場猜拳 ${Math.max(a,b)}：${Math.min(a,b)}`,`向 ${l.name} 拿 ${amt.toLocaleString()} 兩`,['🏟️','🏆','✊'],'#f3dcc4','good');}

/* 🍫 可可行情 */
function ccStep(){const C=G.cacao;if(!C)return;let f=1+(Math.random()-.5)*.3,ev='';const rr=Math.random();if(rr<.1){f=.7;ev='🌽 可可豐收，價格大跌！';}else if(rr<.2){f=1.35;ev='🌧️ 雨季延誤，價格大漲！';}
  if(G.players.some(q=>fxOn(q,'qcoatl'))){f*=1.15;}C.hist.push(C.rate);if(C.hist.length>12)C.hist.shift();C.rate=Math.max(100,Math.min(1000,Math.round(C.rate*f/10)*10));
  if(ev){log(`🍫 ${ev}（1 顆可可＝${C.rate} 兩）`);toast(`🍫 ${ev}`);}}
async function market(p){const C=G.cacao;if(!C)return;
  if(p.cpu){p.cacao=p.cacao||0;if(C.rate<=350&&p.money>C.rate*2){const n=Math.min(10,Math.floor(p.money*.3/C.rate));if(n>0){p.cacao+=n;p.money-=n*C.rate;log(`🍫 ${p.name} 用 ${C.rate} 兩的價格買進 ${n} 顆可可`);}}
    else if(C.rate>=650&&p.cacao>0){const n=p.cacao;p.money+=n*C.rate;p.cacao=0;log(`🍫 ${p.name} 用 ${C.rate} 兩的價格賣出 ${n} 顆可可`);}renderAll();return;}
  for(let i=0;i<20;i++){p.cacao=p.cacao||0;const mx=Math.floor(p.money/C.rate);
    const v=await modal({title:'🍫 可可市集',html:`<div style="text-align:center;line-height:1.9">今天的行情：<b style="font-size:20px">1 顆＝${C.rate} 兩</b><br>${esc(p.name)} 有 <b>${p.cacao}</b> 顆可可（值 ${(p.cacao*C.rate).toLocaleString()} 兩）、銀兩 ${p.money.toLocaleString()} 兩<br><span style="font-size:13px;opacity:.7">阿茲特克人真的拿可可豆當錢用；可可豆照最後的行情算進總資產</span></div>`,
      buttons:[{t:'買 1 顆',v:'b1',cls:mx>=1?'':'sec'},{t:'買 5 顆',v:'b5',cls:mx>=5?'':'sec'},{t:`全部賣出（${p.cacao} 顆）`,v:'sa',cls:'sec'},{t:'離開',v:'x',cls:'green'}]});
    if(v==='b1'||v==='b5'){const n=Math.min(v==='b1'?1:5,mx);if(n<=0){toast('銀兩不夠喔');continue;}p.cacao+=n;p.money-=n*C.rate;log(`🍫 ${p.name} 買進 ${n} 顆可可（每顆 ${C.rate} 兩）`);try{sfx.coin();}catch(e){}renderAll();}
    else if(v==='sa'){if(!p.cacao){toast('你還沒有可可豆');continue;}const n=p.cacao;p.money+=n*C.rate;p.cacao=0;log(`🍫 ${p.name} 賣出 ${n} 顆可可（每顆 ${C.rate} 兩）`);try{sfx.coin();}catch(e){}renderAll();}
    else break;}}
/* 回合資訊卡上的可可行情 */
setInterval(()=>{try{const ri=document.getElementById('roundInfo');let b=document.getElementById('ccTick');if(!ri||!G||!G.cacao||G.key!=='aztec'){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='ccTick';ri.parentElement.appendChild(b);}const C=G.cacao,prev=C.hist.length?C.hist[C.hist.length-1]:C.rate,d=C.rate-prev;
  const H=[...C.hist,C.rate].slice(-10),mn=Math.min(...H),mx=Math.max(...H),pts=H.map((v,i)=>`${(i*(70/Math.max(1,H.length-1))).toFixed(1)},${(18-(mx===mn?9:(v-mn)/(mx-mn)*16)-1).toFixed(1)}`).join(' ');
  const cp=G.players[G.cur],mine=cp&&cp.cacao?`<small>（${esc(cp.name)} 有 ${cp.cacao} 顆）</small>`:'';
  const html=`🍫 可可 1 顆＝${C.rate} 兩 <span class="${d>0?'up':d<0?'dn':''}">${d>0?'▲':d<0?'▼':'－'}${Math.abs(d)}</span><svg width="72" height="20" viewBox="0 0 72 20"><polyline points="${pts}" fill="none" stroke="${d>=0?'#d9342b':'#1f8a4c'}" stroke-width="2"/></svg>${mine}`;
  if(b.innerHTML!==html)b.innerHTML=html;}catch(e){}},700);

/* ---------- 每回合的特別事件與天災 ---------- */
function seg(path,len){const ids=path.map(c=>G.idx.get(c.join(','))).filter(id=>id!=null&&id!==G.startId&&G.nodes[id].type!=='station');if(ids.length<len)return ids;const i=R(0,ids.length-len);return ids.slice(i,i+len);}
function region(k){const c=PK(G.nodes.filter(n=>n.id!==G.startId));return near(c.id,2).filter(id=>id!==G.startId).slice(0,k);}
function hz(h,msg,ic){G.hazards=G.hazards||[];G.hazards.push(h);log(`${ic} ${msg}`);try{showEffect({icon:ic,kind:'地圖事件',title:h.name,text:msg,color:'#b5522e'});}catch(e){toast(`${ic} ${msg}`);}}
try{const _rs=roundStart;roundStart=async function(){const r=await _rs.apply(this,arguments);try{if(isW()&&!G.client){const rd=G.round,P=G.paths;
  G.spirits=(G.spirits||[]).filter(s=>s.until>=rd);if(rd%3===0)spawn(2);
  if(G.key==='heian'){if(rd%4===2){const c=seg(P[R(1,5)],3);if(c.length)hz({type:'wall',cells:c,until:rd+1,icon:'🎏',name:'祇園祭山鉾',gift:1000},`祇園祭的山鉾花車出巡！${c.map(id=>label(G.nodes[id])).join('、')} 暫時不能通過；被花車擋下的人可以得到祭典祝福 +1000 兩`,'🎏');}
    else if(rd>2&&Math.random()<.25){const c=region(R(2,3));hz({type:'collapse',cells:c,until:rd+1,icon:'🌏',name:'地震'},`發生地震！${c.map(id=>label(G.nodes[id])).join('、')} 的路面受損，停留生命值 -1`,'🌏');}}
  if(G.key==='roma'){if(rd%4===3){const c=seg(P[R(1,2)],3);if(c.length)hz({type:'wall',cells:c,until:rd+1,icon:'🎺',name:'凱旋遊行'},`將軍凱旋歸來，大道上舉行遊行！${c.map(id=>label(G.nodes[id])).join('、')} 暫時不能通過，請繞外圈`,'🎺');}
    else if(rd>2&&Math.random()<.22){const c=region(3);hz({type:'flood',cells:c,until:rd+1,icon:'🌋',name:'火山灰'},`維蘇威火山噴發，火山灰飄了過來！${c.map(id=>label(G.nodes[id])).join('、')} 通過每格耗 2 步`,'🌋');}}
  if(G.key==='aztec'){ccStep();if(rd%3===0){const pi=R(2,4),ids=P[pi].map(c=>G.idx.get(c.join(','))).filter(id=>id!=null&&id!==G.startId&&G.nodes[id].type!=='station');if(ids.length){const c=[ids[Math.floor(ids.length/2)]];hz({type:'wall',cells:c,until:rd+1,icon:'🌉',name:'堤道吊橋收起'},`${['','','北','西','南'][pi]}堤道的木橋收起來了！${label(G.nodes[c[0]])} 暫時不能通過，請改走別條堤道`,'🌉');}}
    else if(rd>2&&Math.random()<.25){const isl=P[1].map(c=>G.idx.get(c.join(','))).filter(id=>id!=null);const s0=PK(isl);const c=near(s0,1).filter(id=>id!==G.startId).slice(0,3);hz({type:'flood',cells:c,until:rd+1,icon:'🌧️',name:'雨季湖水上漲'},`雨季來了，湖水上漲！${c.map(id=>label(G.nodes[id])).join('、')} 通過每格耗 2 步`,'🌧️');}}
  renderAll();}}catch(e){console.error(e);}return r;};}catch(e){}

/* ---------- 名勝介紹 ---------- */
try{Object.assign(SPOT_INFO,{
 '清水寺':['🛕','京都的古寺，正殿前有懸空的大木臺「清水舞臺」，春天櫻花、秋天楓葉都很美。'],
 '伏見稻荷':['⛩️','祭祀稻荷神的神社，有上千座紅色鳥居排成長長的隧道；狐狸是稻荷神的使者。'],
 '金閣寺':['🛕','貼滿金箔的樓閣倒映在池塘裡，閃閃發亮。'],
 '銀閣寺':['🛕','樸素安靜的寺院，庭園裡有用白沙堆成的「銀沙灘」。'],
 '嵐山':['🍁','京都西邊的名勝，有竹林小徑和渡月橋，秋天滿山楓紅。'],
 '平等院':['🛕','鳳凰堂像一隻展翅的鳳凰，日本十圓硬幣上的圖案就是它。'],
 '東寺五重塔':['🛕','京都最高的木造古塔，是平安京留下來的地標。'],
 '鴨川':['🌊','流過京都的河，夏天河邊有納涼的川床。'],
 '比叡山':['⛰️','京都東北的名山，山上的延曆寺是佛教名寺。'],
 '朱雀大路':['🛣️','平安京正中央的大道，把城分成左京和右京，仿照唐朝長安的朱雀大街。'],
 '羅城門':['🏯','平安京南邊的正門，仿照長安城門建造。'],
 '宇治川':['🌊','流經宇治的河，宇治也是有名的抹茶產地。'],
 '競技場':['🏟️','古羅馬的圓形大劇場，可以容納五萬人觀看表演。'],
 '萬神殿':['🏛️','祭祀羅馬眾神的神殿，圓頂中央有一個大圓洞，陽光從洞口灑下來。'],
 '羅馬廣場':['🏛️','古羅馬的市中心，有神殿、法院和市場，大家在這裡開會、做生意。'],
 '卡比托利歐山':['⛰️','羅馬七丘之一，傳說有一群鵝的叫聲吵醒守軍，救了羅馬城。'],
 '帕拉提諾山':['⛰️','羅馬七丘之一，傳說羅馬的建城者羅慕路斯小時候被母狼養大，就在這附近。'],
 '台伯河':['🌊','流過羅馬城的河，羅馬就是沿著這條河發展起來的。'],
 '阿庇亞大道':['🛣️','古羅馬最有名的石板大道，「條條大路通羅馬」說的就是這樣的道路網。'],
 '引水道':['🌉','古羅馬人蓋的輸水橋，用高高的石拱把山上的水送進城裡。'],
 '卡拉卡拉浴場':['🛁','古羅馬的大浴場，有熱水池、溫水池、冷水池，還有圖書館和運動場。'],
 '凱旋門':['🏛️','為了慶祝將軍打勝仗蓋的拱門，凱旋的軍隊會從門下走過。'],
 '大競技場':['🐎','古羅馬比賽戰車的長形大跑道。'],
 '七丘':['⛰️','羅馬城建在七座小山丘上，所以又叫「七丘之城」。'],
 '大神廟':['🛕','特諾奇提特蘭中央的大金字塔神廟，頂端有兩座神殿。'],
 '特拉特洛爾科市集':['🍫','阿茲特克最大的市集，每天有上萬人來買賣，可可豆可以當錢用。'],
 '太陽金字塔':['🛕','特奧蒂瓦坎古城裡巨大的金字塔，阿茲特克人也把它當成聖地。'],
 '月亮金字塔':['🌙','特奧蒂瓦坎古城北端的金字塔，和太陽金字塔遙遙相望。'],
 '浮田':['🌽','在湖上用蘆葦和泥土堆成的田，可以種玉米、豆子和辣椒。'],
 '查普爾特佩克':['⛰️','湖邊的小山，有清澈的泉水，用引水道送進城裡。'],
 '堤道':['🛣️','連接湖中城和湖岸的長堤，中間有可以收起來的木橋。'],
 '特斯科科湖':['🌊','特諾奇提特蘭所在的大湖。'],
 '羽蛇神廟':['🐉','祭祀羽蛇神的神廟；羽蛇神代表智慧和風。'],
 '黑曜石工坊':['🪨','阿茲特克人用黑曜石做工具和鏡子。'],
});}catch(e){}

/* ---------- 地圖音樂 ---------- */
try{const SG=(id,s)=>{if(typeof SONGS==='object'&&!SONGS[id]){SONGS[id]=s;SONGS[id+'2']={...s,bpm:s.bpm+10};}};
 SG('map_heian',{bpm:100,lead:['sine','triangle'],pad:'hold',dv:.45,ch:'Am F G Em Am F G Am',dr:'k...s...',mel:'A4 . C5 . D5 . E5 . | G5 E5 D5 . C5 - - . | A4 C5 D5 . E5 . A5 G5 | E5 - - - . . D5 . | E5 . G5 . A5 - G5 E5 | D5 . C5 . D5 - - . | E5 D5 C5 A4 G4 . A4 . | A4 - - - . . . .'});
 SG('map_roma',{bpm:128,lead:['square','triangle'],pad:'arp',ch:'C G Am F C G F C',dr:'k.h.s.hh',mel:'C5 . E5 . G5 . C6 . | B5 . G5 . A5 - - . | F5 A5 C6 . A5 . G5 . | E5 - - - . . G4 . | C5 . E5 . G5 - E5 C5 | D5 . E5 . F5 - - . | G5 F5 E5 D5 C5 . D5 . | C5 - - - . . . .'});
 SG('map_aztec',{bpm:118,lead:['triangle','sawtooth'],pad:'arp',dv:1.1,ch:'Dm C Bb A Dm C Bb A',dr:'kkhskhsh',mel:'D5 . F5 . A5 . G5 F5 | E5 . C5 . D5 - - . | D5 F5 G5 . A5 . C6 A5 | G5 - - - . . A4 . | Bb4 . D5 . F5 - E5 D5 | C5 . D5 . E5 - - . | F5 E5 D5 C5 A4 . C#5 . | D5 - - - . . . .'});
 if(Array.isArray(SONG_LIST))SONG_LIST.push(['map_heian','🌸 平安京曲'],['map_roma','🏛️ 羅馬曲'],['map_aztec','🌽 阿茲特克曲']);}catch(e){}

/* 遊戲說明用：各地特色 */
window.MAPX={heian:{cells:['omikuji','hanami','sado'],ev:[['🎏','祇園祭','每 4 回合，山鉾花車沿著一條街出巡，花車所在的格子暫時不能通過；被花車擋下的人得到祭典祝福 +1000 兩。'],['🌏','地震','偶爾發生，幾格路面受損，停留時生命值 -1。']]},
 roma:{cells:['colos','bath','senate'],ev:[['🎺','凱旋遊行','每 4 回合，遊行隊伍走在一條大道上，那幾格暫時不能通過，要繞外圈。'],['🌋','維蘇威火山','偶爾噴發，火山灰飄過的地方通過每格耗 2 步。'],['🛣️','條條大路通羅馬','大道從外圈直通中央廣場，可以抄近路。']]},
 aztec:{cells:['chinampa','cacao','ball'],ev:[['🌉','堤道吊橋','每 3 回合，一條堤道的木橋收起來，暫時不能通過。'],['🌧️','雨季湖水上漲','偶爾發生，湖邊幾格通過每格耗 2 步。'],['🍫','可可行情','可可豆每回合漲跌（100～1000 兩），豐收時大跌、雨季延誤時大漲；回合資訊卡上會顯示行情。']]}};
window.MAPX_SPR=SPR;
})();
