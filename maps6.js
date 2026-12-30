/* ================================================================
   國文大富翁・晚清地圖：蘭若寺（囚字型，鬼怪）、京城官場（回字型，夜生活）（兩版共用）
   蘭若寺：外圈「口」＋裡面的「人」字寺道，兩條寺道都是死路，盡頭是傳送門；
           其中一扇（每局隨機）通往只能傳送進去的蘭若寺：廟／石階／寺內傳送點
   京城官場：外城、內城、紫禁城三圈，越裡面越有錢；貪官、酷吏巡邏；上元燈會
   ================================================================ */
(function(){
if(typeof MAPS!=='object'||typeof raster!=='function'||typeof CT!=='object')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const PK=a=>a[Math.floor(Math.random()*a.length)];
const KEYS=['lanruo','jingcheng'];const isLR=()=>typeof G==='object'&&G&&G.key==='lanruo';const isJC=()=>typeof G==='object'&&G&&G.key==='jingcheng';
let CS='m';const SZ=()=>{try{if(typeof G==='object'&&G&&G.M&&KEYS.includes(G.key)&&G.M.size)return G.M.size;}catch(e){}return CS;};
const box=(x0,y0,x1,y1)=>raster([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]);

/* ---------- 形狀 ---------- */
const LRG={s:{W:13,H:11,cx:6,fy:2,lx:4,ly:4,ex:2,ey:7,t:[6,5],mid:1},
           m:{W:15,H:13,cx:7,fy:3,lx:5,ly:6,ex:3,ey:8,t:[7,6],mid:2},
           l:{W:17,H:15,cx:8,fy:3,lx:6,ly:6,ex:4,ey:10,t:[8,7],mid:2}};
const JCG={s:{W:13,H:11,m:[2,2,10,8],i:[5,4,7,6]},m:{W:15,H:13,m:[3,3,11,9],i:[6,5,8,7]},l:{W:17,H:15,m:[3,3,13,11],i:[6,6,10,8]}};
const lrg=z=>LRG[z||SZ()]||LRG.m,jcg=z=>JCG[z||SZ()]||JCG.m;
function lrPaths(){const g=lrg(CS),{W,H,cx,fy,lx,ly,ex,ey}=g,X=x=>W-1-x;
  return [raster([[0,H-1],[0,0],[W-1,0],[W-1,H-1],[0,H-1]]),raster([[cx,0],[cx,fy]]),
    raster([[cx,fy],[lx,fy],[lx,ly],[ex,ly],[ex,ey]]),raster([[cx,fy],[X(lx),fy],[X(lx),ly],[X(ex),ly],[X(ex),ey]]),
    raster([[g.t[0],g.t[1]],[g.t[0],g.t[1]+g.mid+1]])];}
function jcPaths(){const g=jcg(CS),{W,H}=g,[a,b,c,d]=g.m,[e,f,h,i]=g.i,cy=Math.floor((H-1)/2),cx=Math.floor((W-1)/2);
  return [raster([[0,H-1],[0,0],[W-1,0],[W-1,H-1],[0,H-1]]),box(a,b,c,d),box(e,f,h,i),
    raster([[0,cy],[a,cy]]),raster([[c,cy],[W-1,cy]]),raster([[cx,b],[cx,f]]),raster([[cx,d],[cx,i]])];}

/* ---------- 地景 ---------- */
try{Object.assign(ZONES,{
  lrout:{g:'rgba(10,8,24,.38)',e:['🌲','🌳','⛰️'],d:.7,big:1},
  lrin:{g:'rgba(24,18,46,.18)',e:['🌲','🪦'],d:.7},
  lrsanct:{g:'rgba(255,200,90,.07)',e:['🕯️'],d:.8},
  jcout:{g:'rgba(16,20,52,.35)',e:['🏯','🏮'],d:.7},
  jcband:{g:'rgba(60,30,40,.16)',e:['🏮','🏘️'],d:.8},
  jccourt:{g:'rgba(120,50,30,.16)',e:['🏮','🦁'],d:.7},
  jcpal:{g:'rgba(255,190,80,.14)',e:['🏯'],d:1,big:1},
});}catch(e){}
function lrZone(x,y){const g=lrg();if(x<=0||y<=0||x>=g.W-1||y>=g.H-1)return 'lrout';
  if(Math.abs(x-g.t[0])<=1&&y>=g.t[1]-1&&y<=g.t[1]+g.mid+2)return 'lrsanct';return 'lrin';}
function jcZone(x,y){const g=jcg();if(x<=0||y<=0||x>=g.W-1||y>=g.H-1)return 'jcout';const [a,b,c,d]=g.m,[e,f,h,i]=g.i;
  if(x>e&&x<h&&y>f&&y<i)return 'jcpal';if(x>a&&x<c&&y>b&&y<d)return 'jccourt';return 'jcband';}
const lrMoon=()=>{const g=lrg();return [g.W-3.5,g.fy/2+.5];};
const jcMoon=()=>{const g=jcg();return [1.7,g.m[1]/2];};

MAPS.lanruo={name:'蘭若寺',shape:'囚字型',feat:'外框是荒山野路，經過山門可以走進「人」字寺道；兩條寺道都是死路，盡頭是傳送門——其中一扇（每局隨機）通往只能傳送進去的蘭若寺，一定要停在寺裡才能拿大獎；每 3 回合「子時」一到，燈火全熄、鬼怪效果加倍',diff:'hard',hidden:'lanruo',
  w:15,h:13,paths:lrPaths,start:[0,12],prev:[1,12],stFr:[.2,.62,.84],
  wm:[7,10.5,.62],zone:lrZone,
  temples:['城隍廟','土地廟','柳泉庵'],spots:['聊齋','柳泉','郭北荒村','古墓','亂葬崗','金華城'],
  lands:['郭北','荒村','古驛','柳泉','淄川','蒲家莊','青柯','鬼谷','寒林','野店','荒祠','孤墳'],
  stations:['郭北驛','荒村驛','柳泉驛','淄川驛'],night:'鬼市'};
MAPS.jingcheng={name:'京城官場',shape:'回字型',feat:'外城、內城、紫禁城一圈套一圈，越往裡面地價越貴、獎勵越多；貪官在內城巡街、酷吏守著紫禁城；每 4 回合一次上元燈會，滿城燈火、全員有賞',diff:'mid',hidden:'jingcheng',
  w:15,h:13,paths:jcPaths,start:[0,12],prev:[1,12],stFr:[.2,.62,.84],
  wm:[7,10.5,.62],zone:jcZone,
  temples:['白雲觀','雍和宮','東嶽廟','天壇'],spots:['正陽門','天壇','前門大街','琉璃廠','什剎海','大柵欄','國子監','鐘鼓樓'],
  lands:['前門','崇文','宣武','東四','西單','鼓樓','安定','德勝','朝陽','阜成','東直','西直','琉璃廠','大柵欄'],
  stations:['正陽門驛','崇文門驛','德勝門驛','朝陽門驛'],night:'天橋夜市'};
try{const _sm=scaledMap;scaledMap=function(key,size){if(KEYS.includes(key))CS=size||'m';const M=_sm.apply(this,arguments);try{if(key==='lanruo'){const g=lrg(CS);M.wm=[g.cx,(g.t[1]+g.mid+1+g.H-1)/2,.62];}if(key==='jingcheng'){const g=jcg(CS);M.wm=[Math.floor((g.W-1)/2),(g.m[3]+g.H-1)/2,.62];}}catch(e){}return M;};}catch(e){}
try{Object.assign(SIZEF,{lanruo:{s:1,m:1,l:1},jingcheng:{s:1,m:1,l:1}});}catch(e){}
try{Object.assign(CH_NAME,{lanruo:'城隍廟',jingcheng:'順天府'});Object.assign(CU_NAME,{lanruo:'柳泉書屋',jingcheng:'國子監'});}catch(e){}
try{Object.assign(SP_MAP,{lanruo:'gutemple',jingcheng:'bank'});}catch(e){}
try{Object.assign(SPOT_INFO,{
 '蘭若寺':['🛕','《聊齋志異・聶小倩》裡荒廢的古寺，書生寧采臣借住在寺中，遇見了女鬼聶小倩。'],
 '聊齋':['📖','蒲松齡的書房名，他把聽來的狐鬼故事寫成《聊齋志異》。'],
 '柳泉':['🍵','相傳蒲松齡在柳泉邊擺茶攤，請路人講奇聞怪事來換茶喝。'],
 '郭北荒村':['🏚️','聊齋故事裡常出現的荒涼村落，夜裡只有狐狸和鬼火。'],
 '古墓':['⚰️','荒山裡的古墓，傳說藏著寶物，也藏著不安分的鬼。'],
 '亂葬崗':['🪦','無人祭拜的墳地，聊齋裡的鬼怪常在這裡出沒。'],
 '金華城':['🏯','寧采臣的故鄉，聶小倩後來跟著他回到這裡。'],
 '正陽門':['🏯','北京內城的正門，俗稱「前門」，門外就是熱鬧的前門大街。'],
 '天壇':['🛕','明清皇帝祭天、祈求豐收的地方，祈年殿是圓形的三層屋頂。'],
 '前門大街':['🏮','北京最熱鬧的老街，戲園、茶館、餐館一家接一家。'],
 '琉璃廠':['📚','北京的書畫古玩街，讀書人和官員常來這裡買書、買字畫。'],
 '什剎海':['🌊','北京城裡的湖，夏天賞荷、冬天溜冰，岸邊都是酒樓和茶館。'],
 '大柵欄':['🛍️','前門外的商業街，老字號店鋪林立，晚上點滿燈籠。'],
 '國子監':['🎓','元明清三朝的最高學府，也是讀書人準備考試、做官的地方。'],
 '鐘鼓樓':['🔔','北京城的報時台，晨鐘暮鼓，告訴全城的人什麼時候該起床、該睡覺。'],
});}catch(e){}

/* ---------- 地區限定格子 ---------- */
Object.assign(CT,{
  lrfire:{n:'鬼火',i:'🔥',c:'#1d4a52',d:'【蘭若寺限定】鬼火飄過來帶路：隨機往前或往後飄 1～3 格（子時加倍）',only:'lanruo',dk:1},
  lrfox:{n:'狐仙',i:'🦊',c:'#5a3a22',d:'【蘭若寺限定】狐仙出題考你：擲骰，單數得點數 ×500 兩；雙數被迷住，下回合休息',only:'lanruo',dk:1},
  lrgrave:{n:'荒塚',i:'🪦',c:'#38344a',d:'【蘭若寺限定】誤闖荒塚，燒紙錢賠罪：付 500 兩',only:'lanruo',dk:1},
  lrqian:{n:'聶小倩',i:'👻',c:'#5a2a4a',d:'【蘭若寺限定】善良的女鬼聶小倩報恩：送你一張書卷',only:'lanruo',dk:1},
  lrskin:{n:'畫皮',i:'👹',c:'#5a1f2a',d:'【蘭若寺限定】被披著人皮的惡鬼騙了：到下回合結束，你付的錢都加倍（子時多 1 回合）',only:'lanruo',dk:1},
  lrtomb:{n:'古墓寶',i:'💰',c:'#4a3a1a',d:'【蘭若寺限定】在古墓裡挖到寶：擲骰，點數 ×400 兩',only:'lanruo',dk:1},
  lrghost:{n:'女鬼',i:'😱',c:'#3a2a48',d:'【蘭若寺限定】半夜遇到女鬼，嚇得往回跑 3 格（子時 6 格）',only:'lanruo',dk:1},
  lrgate:{n:'山門',i:'⛩️',c:'#4a3a24',d:'【蘭若寺限定】蘭若寺的山門：從這裡可以往下走進「人」字寺道',only:'lanruo',dk:1},
  lrfork:{n:'分岔',i:'🔀',c:'#3e2a34',d:'【蘭若寺限定】寺道分成左右兩條，兩條都是死路，盡頭各有一扇傳送門',only:'lanruo',dk:1},
  lrpath:{n:'荒徑',i:'👣',c:'#33283c',d:'【蘭若寺限定】長滿野草的小路',only:'lanruo',dk:1},
  lrportal:{n:'傳送門',i:'🌀',c:'#3a2a80',d:'【蘭若寺限定】走到或經過就會被傳送（像驛站一樣）：其中一扇通往蘭若寺，另一扇隨機傳到外圈任一格；寺裡的傳送點會把你送回來時的門',only:'lanruo',dk:1},
  lrstep:{n:'寺前石階',i:'🕯️',c:'#4a3c20',d:'【蘭若寺限定】長明燈照著石階：生命 +1',only:'lanruo',dk:1},
  lrtemple:{n:'蘭若寺',i:'🛕',c:'#c89a30',d:'【蘭若寺限定】只能傳送進來的古寺。一定要「停」在寺裡，才能三選一拿大獎：SR 以上書卷／5,000 兩／好神明附身 3 回合',only:'lanruo',dk:1},
  jcwine:{n:'酒樓',i:'🍶',c:'#6a3a20',d:'【京城官場限定】請客吃飯付 300 兩，席間得到 1 個道具',only:'jingcheng'},
  jcopera:{n:'戲樓',i:'🎭',c:'#7a2a2a',d:'【京城官場限定】聽一齣京戲：生命 +2（燈會時 +4）',only:'jingcheng'},
  jcnight:{n:'前門夜市',i:'🍢',c:'#7a4a1a',d:'【京城官場限定】吃宵夜付 200 兩，生命 +1（燈會時免費、生命 +2）',only:'jingcheng'},
  jctea:{n:'茶館',i:'🍵',c:'#3f5a3a',d:'【京城官場限定】在茶館聽說書：技能 +1',only:'jingcheng'},
  jcgamble:{n:'賭坊',i:'🎲',c:'#4a2a5a',d:'【京城官場限定】跟莊家比骰子：比莊家大 +1,000 兩，比莊家小付 1,000 兩，一樣大不輸不贏',only:'jingcheng'},
  jcjuan:{n:'捐官',i:'🎩',c:'#7a3a20',d:'【京城官場限定】花 3,000 兩買一個官銜，之後每次經過或停在衙門領俸祿 500 兩',only:'jingcheng'},
  jcyamen:{n:'衙門',i:'⚖️',c:'#5a3a2a',d:'【京城官場限定】有官銜的人經過或停下都能領俸祿（捐來的官 500、一品官 1,000）',only:'jingcheng'},
  jcyushi:{n:'御史巡查',i:'🔍',c:'#3a3a5a',d:'【京城官場限定】御史出來查貪：全場最有錢的人罰 10%',only:'jingcheng'},
  jclantern:{n:'花燈會',i:'🏮',c:'#9a2a1a',d:'【京城官場限定】賞花燈：+1,000 兩（燈會時加倍）',only:'jingcheng'},
  jcmemo:{n:'奏摺',i:'📜',c:'#6a4a1a',d:'【京城官場限定】上奏摺：擲骰，1～3 被駁回付 500 兩，4～6 皇上嘉獎 +1,500 兩',only:'jingcheng'},
  jctreasury:{n:'國庫',i:'💰',c:'#8a6a1a',d:'【京城官場限定】紫禁城的國庫：停下拿 8,000 兩',only:'jingcheng'},
  jcjunji:{n:'軍機處',i:'👑',c:'#7a5a1a',d:'【京城官場限定】軍機大臣下令：指定一位玩家下回合休息',only:'jingcheng'},
  jcwenyuan:{n:'文淵閣',i:'📚',c:'#5a5a2a',d:'【京城官場限定】《四庫全書》的藏書樓：抽一張書卷',only:'jingcheng'},
  jcrank:{n:'一品頂戴',i:'🎩',c:'#8a5a1a',d:'【京城官場限定】皇上賞你一品頂戴：直接當上一品官，之後經過衙門領俸祿 1,000 兩',only:'jingcheng'},
  jcgate:{n:'城門',i:'🚪',c:'#3c2a5c',d:'【京城官場限定】連接外城、內城、紫禁城的門',only:'jingcheng'},
});
const MINE=Object.keys(CT).filter(k=>CT[k].only&&KEYS.includes(CT[k].only));

/* ---------- 擺格子 ---------- */
const idsOf=pa=>{const L=(pa||[]).map(c=>G.idx.get(c.join(','))).filter(id=>id!=null);return L.filter((id,i)=>L.indexOf(id)===i);};
function setT(id,t,nm){const n=G.nodes[id];if(!n)return;n.type=t;n.name=nm||'';n.owner=null;n.level=0;n.fixedName=1;delete n.amount;delete n.icon;delete n.price;delete n.sp;}
function freeOn(L,bad){return shuffle(L.filter(id=>{const n=G.nodes[id];return id!==G.startId&&!bad.has(id)&&n.nb.length<=2&&!['start','station','dock'].includes(n.type)&&!n.cluster&&!G.nodes[G.startId].nb.includes(id);}));}
function dropClusters(fixed){G.clusters=(G.clusters||[]).filter(c=>{if(c.cells.some(id=>fixed.has(id))){c.cells.forEach(id=>{const n=G.nodes[id];if(n)n.cluster=null;});return false;}return true;});}
function lrFix(){const P=G.paths,loop=idsOf(P[0]),stem=idsOf(P[1]),lg=[idsOf(P[2]),idsOf(P[3])],sp=idsOf(P[4]);
  const fixed=new Set([...stem,...lg[0],...lg[1],...sp]);dropClusters(fixed);
  setT(stem[0],'lrgate','山門');stem.slice(1,-1).forEach(id=>setT(id,'lrpath','寺道'));setT(stem[stem.length-1],'lrfork','分岔');
  const SPC=[['lrskin','lrtomb','lrgrave'],['lrfox','lrtomb','lrghost']],NM={lrskin:'畫皮',lrtomb:'古墓寶',lrgrave:'亂葬崗',lrfox:'狐窟',lrghost:'女鬼'};
  lg.forEach((L,s)=>{const cells=L.slice(1);cells.forEach((id,i)=>{if(i===cells.length-1)return setT(id,'lrportal',s?'右傳送門':'左傳送門');const k=[1,3,5].indexOf(i);if(k>=0&&i<cells.length-2)setT(id,SPC[s][k],NM[SPC[s][k]]);else setT(id,'lrpath','荒徑');});});
  setT(sp[0],'lrtemple','蘭若寺');sp.slice(1,-1).forEach(id=>setT(id,'lrstep','寺前石階'));setT(sp[sp.length-1],'lrportal','寺內傳送點');
  const lp=lg.map(L=>L[L.length-1]),s=R(0,1);
  G.lr={sp:sp[sp.length-1],temple:sp[0],portals:lp,truth:lp[s],fake:lp[1-s],found:null,loop};
  const fr=freeOn(loop,new Set([stem[0]]));[['lrfire','鬼火'],['lrfire','鬼火'],['lrfire','鬼火'],['lrgrave','荒塚'],['lrgrave','荒塚'],['lrfox','狐仙'],['lrqian','聶小倩']].forEach(([t,nm],i)=>{if(fr[i]!=null)setT(fr[i],t,nm);});
}
const JC_LAND=['恭王府','禮王府','鄭王府','肅王府','東交民巷','什剎海畔','景山前街','南鑼鼓巷'];
function jcFix(){const P=G.paths,r0=idsOf(P[0]),r1=idsOf(P[1]),r2=idsOf(P[2]),gates=[3,4,5,6].map(k=>idsOf(P[k]));
  const gi=new Set();gates.forEach((L,k)=>L.slice(1,-1).forEach(id=>{gi.add(id);setT(id,'jcgate',k<2?'城門':'宮門');}));
  const junc=new Set();gates.forEach(L=>{junc.add(L[0]);junc.add(L[L.length-1]);});
  dropClusters(new Set([...gi,...r2]));
  G.nodes.forEach(n=>n.ring=null);r0.forEach(id=>G.nodes[id].ring=0);r1.forEach(id=>G.nodes[id].ring=1);r2.forEach(id=>G.nodes[id].ring=2);gi.forEach(id=>G.nodes[id].ring=3);
  const put=(L,list)=>{const fr=freeOn(L,junc);list.forEach(([t,nm],i)=>{if(fr[i]!=null)setT(fr[i],t,nm);});};
  put(r0,[['jcwine','酒樓'],['jcopera','戲樓'],['jcnight','前門夜市'],['jctea','茶館'],['jcgamble','賭坊'],['jcyamen','衙門']]);
  put(r1,[['jcjuan','捐官'],['jcjuan','捐官'],['jcyushi','御史巡查'],['jclantern','花燈會'],['jcyamen','衙門'],['jcyamen','衙門'],['jcmemo','奏摺']]);
  const inner=r2.filter(id=>!junc.has(id)),fx=[['jctreasury','國庫'],['jcjunji','軍機處'],['jcwenyuan','文淵閣'],['jcrank','一品頂戴']];
  const step=inner.length/fx.length;fx.forEach(([t,nm],i)=>setT(inner[Math.floor(i*step)],t,nm));
  let li=0;r2.forEach(id=>{const n=G.nodes[id];if(n.type.startsWith('jc'))return;n.type='land';n.name=JC_LAND[li++%JC_LAND.length];n.owner=null;n.level=0;n.fixedName=1;delete n.sp;});
  G.nodes.forEach(n=>{if(n.type==='land'&&n.ring===1&&n.price)n.price=Math.round(n.price*2.5/500)*500;if(n.type==='land'&&n.ring===2)n.price=R(10,16)*1000;if(n.type==='gold'&&n.ring===1&&n.amount)n.amount=Math.round(n.amount*2.5/100)*100;});
  G.jc={npc:[{k:'tan',ring:1,i:R(0,r1.length-1)},{k:'ku',ring:2,i:R(0,r2.length-1)}],r1,r2,fest:0};
}
try{const _ac=assignCells;assignCells=function(){const hid={};try{MINE.forEach(k=>{hid[k]=CT[k];delete CT[k];});}catch(e){}
  let r;try{r=_ac.apply(this,arguments);}finally{Object.assign(CT,hid);}
  try{if(G){G.lr=null;G.jc=null;if(G.key==='lanruo')lrFix();if(G.key==='jingcheng')jcFix();}}catch(e){console.error(e);}return r;};}catch(e){}
/* 特殊空地不要放到寺道、紫禁城 */
try{const _ps=placeSpecial;placeSpecial=function(){const r=_ps.apply(this,arguments);try{if(G&&(isLR()||isJC()))G.nodes.forEach(n=>{if(n.sp&&(n.type.startsWith('lr')||n.type.startsWith('jc')||n.ring===2))delete n.sp;});}catch(e){}return r;};}catch(e){}

/* ---------- 地圖裝飾：大顆的樹、墳、燈籠 ---------- */
const DECO={lrout:[['🌲',5],['🌳',2],['⛰️',2],['🪦',1]],lrin:[['🌲',4],['🪦',3],['🕸️',1],['🦇',1],['⛰️',1],['🏚️',1]],lrsanct:[['🕯️',3],['🏮',1]],
  jcout:[['🏯',2],['🌳',2],['🏮',2],['🏘️',1]],jcband:[['🏮',4],['🏘️',3],['🏠',1],['🎐',1],['🌳',1]],jccourt:[['🏮',3],['🦁',2],['🏛️',2],['🎐',1]],jcpal:[['🏯',1]]};
const DDEN={lrout:.72,lrin:.78,lrsanct:.85,jcout:.7,jcband:.85,jccourt:.8,jcpal:1};
const wpick=L=>{let t=0;L.forEach(x=>t+=x[1]);let r=Math.random()*t;for(const x of L){r-=x[1];if(r<0)return x[0];}return L[0][0];};
try{const _md=makeDeco;makeDeco=function(){const r=_md.apply(this,arguments);try{if(!(isLR()||isJC()))return r;
  const mn=isLR()?lrMoon():jcMoon(),skip=(d)=>Math.abs(d.x-mn[0])<=1.2&&Math.abs(d.y-mn[1])<=1;
  const fw=isJC()?fwSpots():[];
  G.deco.forEach(d=>{const L=DECO[d.z];if(!L)return;d.e=null;if(skip(d)||fw.some(f=>Math.abs(d.x-f[0])<.8&&Math.abs(d.y-f[1])<.8))return;
    if(Math.random()<(DDEN[d.z]||.7)){d.e=wpick(L);d.s=d.z==='jcpal'?1.05:d.z==='lrout'||d.z==='jcout'?.7+Math.random()*.25:.58+Math.random()*.3;d.dx=(Math.random()-.5)*.25;d.dy=(Math.random()-.5)*.2;}});}catch(e){console.error(e);}return r;};}catch(e){}
function fwSpots(){const g=jcg();const y=g.m[1]/2;return [[g.W*.45,y],[g.W*.75,y]];}

/* ---------- 狀態 ---------- */
const isMid=()=>!!(isLR()&&G.round>0&&G.round%3===0);
const isFest=()=>!!(isJC()&&G.jc&&G.jc.fest===G.round&&G.round>0);
const rankOf=p=>(p&&p.jcRank)||0,salary=p=>rankOf(p)>=2?1000:rankOf(p)?500:0;
const RANKN=['','捐來的官（七品）','一品大員'];
const others=p=>G.players.filter(q=>q!==p&&!q.out);
const safe=o=>{try{return typeof skillSafe==='function'&&skillSafe(o);}catch(e){return false;}};
function add(p,v){v=Math.round(v);if(v<=0)return 0;return gain(p,v);}
function randItem(p){const L=Object.keys(ITEMS).filter(k=>!['plan','charm'].includes(ITEMS[k].cat));const k=PK(L);addItem(p,k);return `${ITEMS[k].icon} ${ITEMS[k].name}`;}
try{const _lose=lose;lose=function(p,amt,to){try{if(p&&p.lrDbl&&G&&p.lrDbl>=G.round&&amt>0){amt=amt*2;log(`👹 ${p.name} 被畫皮騙了，這筆錢加倍`);}}catch(e){}return _lose.call(this,p,amt,to);};}catch(e){}

/* ---------- 傳送、往回走 ---------- */
function tp(p,id){p.pos=id;p.prev=id;try{sfx.secret&&sfx.secret();}catch(e){}renderTokens();}
async function walkBack(p,k){let last=p.pos,cur=p.pos;const nb=G.nodes[cur].nb;let nx=nb.includes(p.prev)?p.prev:PK(nb);
  for(let i=0;i<k&&nx!=null;i++){if(G.nodes[nx].type==='lrportal')break;last=cur;cur=nx;p.pos=cur;p.prev=last;try{sfx.step();}catch(e){}renderTokens();await sleep(260);
    const o=G.nodes[cur].nb.filter(x=>x!==last);nx=o.length?PK(o):null;}
  const o=G.nodes[p.pos].nb.filter(x=>x!==last);p.prev=o.length?PK(o):last;renderTokens();}
async function lrPortal(p,n){const L=G.lr;if(!L)return null;let t;
  if(n.id===L.sp){tp(p,L.truth);t=`${p.name} 從寺裡的傳送點回到${label(G.nodes[L.truth])}`;log(`🌀 ${t}`);toast(`🌀 ${t}`,2200);}
  else if(n.id===L.truth){tp(p,L.sp);const first=L.found==null;if(first)L.found=p.idx;
    t=`${p.name} 穿過${label(n)}，來到了蘭若寺前！${first?'（第一個找到的，之後大家都知道是這扇門）':''}`;log(`🛕 ${t}`);
    try{showEffect({icon:'🛕',kind:`🌀 ${p.name}`,title:'傳送到蘭若寺！',text:`${t}<br>往上走，一定要「停」在蘭若寺才能拿大獎；回到寺內傳送點就會被送回來。`,color:'#c89a30'});}catch(e){toast(`🛕 ${t}`,2600);}}
  else{const lp=L.loop,i=R(1,lp.length-1),id=lp[i];p.pos=id;p.prev=lp[i-1];try{sfx.badfx&&sfx.badfx();}catch(e){}renderTokens();
    t=`${p.name} 穿過${label(n)}……不是通往蘭若寺的門！被傳到了 ${label(G.nodes[id])}`;log(`🌀 ${t}`);
    try{showEffect({icon:'🌀',kind:`🌀 ${p.name}`,title:'被傳送走了！',text:t,color:'#7a5cff'});}catch(e){toast(`🌀 ${t}`,2600);}}
  p.t.ferried=true;renderAll();await sleep(900);return 'stop';}
async function npcHit(p,id){const J=G.jc;if(!J)return;p.t.jcMet=p.t.jcMet||{};
  for(const c of J.npc){const L=c.ring===1?J.r1:J.r2;if(L[c.i%L.length]!==id||p.t.jcMet[c.k])continue;p.t.jcMet[c.k]=1;
    if(safe(p)){log(`💎 ${p.name} 有保護，${c.k==='tan'?'貪官':'酷吏'}不敢動手`);continue;}
    if(c.k==='tan'){const v=lose(p,1000);log(`😏 ${p.name} 碰到巡街的貪官，被勒索 ${fmt(v)} 兩`);toast(`😏 貪官勒索 ${p.name}：-${fmt(v)} 兩`,2200);}
    else{const v=lose(p,Math.max(500,Math.round(p.money*.1/100)*100));log(`😠 ${p.name} 碰到紫禁城的酷吏，被罰 ${fmt(v)} 兩`);toast(`😠 酷吏罰 ${p.name}：-${fmt(v)} 兩`,2200);}
    renderAll();await sleep(500);}}
window.onPassCell=async function(p,id,left){if(!G||G.client)return null;const n=G.nodes[id];if(!n)return null;
  if(isLR()&&n.type==='lrportal')return lrPortal(p,n);
  if(isJC()){await npcHit(p,id);if(left>0&&n.type==='jcyamen'&&salary(p)){const v=add(p,salary(p));log(`⚖️ ${p.name} 路過衙門領俸祿 +${fmt(v)} 兩`);fx(p,'+'+fmt(v),'#1f9d55');}}
  return null;};

/* ---------- 格子效果 ---------- */
const _rc=resolveCell;
resolveCell=async function(p){const r=await _rc.apply(this,arguments);try{if(!(isLR()||isJC())||G.client||!(p.hp>0)||p.out)return r;
  const n=G.nodes[p.pos];if(n&&MINE.includes(n.type))await cellFx(p,n);}catch(e){console.error(e);}return r;};
async function cellFx(p,n){const T=n.type,mid=isMid(),fest=isFest();
  if(T==='lrfire'){const k=R(1,3)*(mid?2:1),fwd=Math.random()<.5;log(`🔥 ${p.name} 跟著鬼火${fwd?'往前':'往後'}飄了 ${k} 格${mid?'（子時加倍）':''}`);
    await notify(p,'🔥','鬼火',`一團青綠色的鬼火在 ${p.name} 身邊打轉，好像要帶路……`,`${fwd?'往前':'往後'}飄 ${k} 格${mid?'（子時加倍）':''}`,['🔥','👻','🌫️'],'#1d4a52','bad');
    if(fwd){await moveSteps(p,k);p.t.ferried=false;}else await walkBack(p,k);renderAll();return;}
  if(T==='lrfox'){const d=await bigRoll(p,{title:'🦊 狐仙出題',sub:'單數：點數 ×500 兩／雙數：被迷住休息一回合'});let t;
    if(d%2){const v=add(p,d*500);t=`🎲 ${d} 是單數，狐仙很滿意：+${fmt(v)} 兩`;}else{p.rest=Math.max(p.rest||0,1);t=`🎲 ${d} 是雙數，被狐仙迷住了：下回合休息`;}
    log(`🦊 ${p.name} 遇到狐仙：${t}`);renderAll();return notify(p,'🦊','狐仙','聊齋裡的狐仙有善有惡，喜歡捉弄讀書人，也會報答好心人。',t,['🦊','🌙','✨'],'#5a3a22',d%2?'good':'bad');}
  if(T==='lrgrave'){const v=lose(p,500);log(`🪦 ${p.name} 誤闖荒塚，燒紙錢賠罪 ${fmt(v)} 兩`);renderAll();
    return notify(p,'🪦',label(n),'半夜走錯路，踩進了沒人祭拜的荒墳，趕快燒點紙錢賠罪。',`付 ${fmt(v)} 兩`,['🪦','🕯️','💸'],'#38344a','bad');}
  if(T==='lrqian'){await notify(p,'👻','聶小倩','「妾，聶小倩也。」小倩感謝你沒有被妖怪嚇跑，送你一卷書。','抽一張書卷',['👻','📜','🌸'],'#5a2a4a','good');
    if(window.SCR&&SCR.drawAt)await SCR.drawAt(p,'聶小倩送的書卷');else{const v=add(p,1000);log(`👻 ${p.name} 得到聶小倩的謝禮 +${fmt(v)} 兩`);}renderAll();return;}
  if(T==='lrskin'){p.lrDbl=G.round+(mid?2:1);log(`👹 ${p.name} 被畫皮騙了：到第 ${p.lrDbl} 回合結束，付的錢都加倍`);renderAll();
    return notify(p,'👹','畫皮','《聊齋・畫皮》：惡鬼在人皮上畫出美女的臉，披在身上騙人。',`到第 ${p.lrDbl} 回合結束，你付的錢都加倍${mid?'（子時多 1 回合）':''}`,['👹','🖌️','😨'],'#5a1f2a','bad');}
  if(T==='lrtomb'){const d=await bigRoll(p,{title:'💰 古墓挖寶',sub:'點數 × 400 兩'}),v=add(p,d*400);log(`💰 ${p.name} 在古墓挖到寶：🎲${d}，+${fmt(v)} 兩`);renderAll();
    return notify(p,'💰','古墓寶','荒山古墓裡埋著不知哪個朝代的金銀珠寶……',`🎲 擲出 ${d}：+${fmt(v)} 兩`,['💰','⚰️','💎'],'#4a3a1a','good');}
  if(T==='lrghost'){const k=mid?6:3;log(`😱 ${p.name} 遇到女鬼，嚇得往回跑 ${k} 格`);
    await notify(p,'😱','女鬼',`長髮白衣的女鬼從樹後飄出來，${p.name} 嚇得拔腿就跑！`,`往回跑 ${k} 格${mid?'（子時加倍）':''}`,['😱','👻','🏃'],'#3a2a48','bad');await walkBack(p,k);renderAll();return;}
  if(T==='lrstep'){heal(p,1);renderAll();return notify(p,'🕯️','寺前石階','石階兩旁的長明燈一直亮著，照得心裡暖暖的。','生命 +1',['🕯️','🛕','✨'],'#4a3c20','good');}
  if(T==='lrtemple')return templeReward(p);
  if(T==='jcwine'){const v=lose(p,300),it=randItem(p);log(`🍶 ${p.name} 在酒樓請客 ${fmt(v)} 兩，得到 ${it}`);renderAll();
    return notify(p,'🍶','酒樓','京城的酒樓夜夜笙歌，官員、商人都在這裡交朋友、談生意。',`請客付 ${fmt(v)} 兩・得到 ${it}`,['🍶','🥟','🎎'],'#6a3a20','good');}
  if(T==='jcopera'){const h=fest?4:2;heal(p,h);renderAll();return notify(p,'🎭','戲樓','鑼鼓一響，京戲開演！台上唱念做打，台下叫好聲不斷。',`生命 +${h}${fest?'（燈會加倍）':''}`,['🎭','🥁','👏'],'#7a2a2a','good');}
  if(T==='jcnight'){let t;if(fest){heal(p,2);t='燈會請客，宵夜免費！生命 +2';}else{const v=lose(p,200);heal(p,1);t=`宵夜付 ${fmt(v)} 兩・生命 +1`;}renderAll();
    return notify(p,'🍢','前門夜市','糖葫蘆、炒肝、豆汁兒……前門外的夜市燈火通明。',t,['🍢','🏮','🥮'],'#7a4a1a','good');}
  if(T==='jctea'){addSkill(p,1);renderAll();return notify(p,'🍵','茶館','泡一壺茶，聽說書先生講三國、說聊齋，聽完腦袋特別靈光。','技能 +1',['🍵','📖','🪭'],'#3f5a3a','good');}
  if(T==='jcgamble'){const d=await bigRoll(p,{title:'🎲 賭坊比大小',sub:'比莊家大就贏 1,000 兩'}),h=R(1,6);let t,ok=null;
    if(d>h){const v=add(p,1000);t=`你 ${d} 點、莊家 ${h} 點，贏了！+${fmt(v)} 兩`;ok=true;}else if(d<h){const v=lose(p,1000);t=`你 ${d} 點、莊家 ${h} 點，輸了，付 ${fmt(v)} 兩`;ok=false;}else t=`兩邊都是 ${d} 點，不輸不贏`;
    log(`🎲 ${p.name} 在賭坊：${t}`);renderAll();return notify(p,'🎲','賭坊','十賭九輸，見好就收！',t,['🎲','🀄','💰'],'#4a2a5a',ok===false?'bad':'good');}
  if(T==='jcjuan'){if(rankOf(p)){return notify(p,'🎩','捐官',`${p.name} 已經是${RANKN[rankOf(p)]}了，不用再捐。`,'',['🎩','📜'],'#7a3a20','good');}
    let buy;if(p.money<3000)buy=false;else if(p.cpu)buy=p.money>8000;else buy=await ask(p,'🎩 捐官','<div style="text-align:center;line-height:1.8">花 <b>3,000 兩</b>買一個官銜？<br><small>之後每次經過或停在 ⚖️ 衙門，領俸祿 500 兩</small><br><small>《官場現形記》裡，很多官都是花錢「捐」來的</small></div>','捐！','不要');
    if(!buy){log(`🎩 ${p.name} 沒有捐官`);return;}const v=lose(p,3000);p.jcRank=1;log(`🎩 ${p.name} 花 ${fmt(v)} 兩捐了官，之後經過衙門領俸祿 500 兩`);renderAll();
    return notify(p,'🎩','捐官成功',`${p.name} 戴上了官帽，成了「候補知縣」！`,'之後經過或停在衙門：俸祿 +500 兩',['🎩','📜','💰'],'#7a3a20','good');}
  if(T==='jcyamen'){if(salary(p)){const v=add(p,salary(p));log(`⚖️ ${p.name} 在衙門領俸祿 +${fmt(v)} 兩`);renderAll();return notify(p,'⚖️','衙門・領俸祿',`${p.name}（${RANKN[rankOf(p)]}）來衙門領薪水。`,`+${fmt(v)} 兩`,['⚖️','💰','🎩'],'#5a3a2a','good');}
    return notify(p,'⚖️','衙門','沒有官銜，只能在門口看看。到「🎩 捐官」或紫禁城的「一品頂戴」就能當官領俸祿。','',['⚖️','🚪'],'#5a3a2a','good');}
  if(T==='jcyushi'){const al=G.players.filter(q=>!q.out),top=al.slice().sort((a,b)=>b.money-a.money)[0];let t;
    if(!top||safe(top))t='最有錢的人有保護，御史查不下去';else{const v=lose(top,Math.max(300,Math.round(top.money*.1/100)*100));t=`最有錢的 ${top.name} 被罰 ${fmt(v)} 兩`;}
    log(`🔍 御史巡查：${t}`);renderAll();return notify(p,'🔍','御史巡查','御史專門監督百官，查到誰最有錢，就先查誰！',t,['🔍','📜','⚖️'],'#3a3a5a',top===p?'bad':'good');}
  if(T==='jclantern'){const v=add(p,fest?2000:1000);renderAll();return notify(p,'🏮','花燈會','滿街的走馬燈、荷花燈、兔子燈，還有猜燈謎。',`+${fmt(v)} 兩${fest?'（燈會加倍）':''}`,['🏮','🐇','🎆'],'#9a2a1a','good');}
  if(T==='jcmemo'){const d=await bigRoll(p,{title:'📜 上奏摺',sub:'1～3 被駁回・4～6 皇上嘉獎'});let t;if(d>=4){const v=add(p,1500);t=`🎲 ${d}：皇上硃批「知道了」，嘉獎 +${fmt(v)} 兩`;}else{const v=lose(p,500);t=`🎲 ${d}：奏摺被駁回，打點關係付 ${fmt(v)} 兩`;}
    log(`📜 ${p.name} 上奏摺：${t}`);renderAll();return notify(p,'📜','奏摺','清朝大臣把意見寫成奏摺，皇帝看完用紅筆批示，叫做「硃批」。',t,['📜','🖌️',d>=4?'👍':'😓'],'#6a4a1a',d>=4?'good':'bad');}
  if(T==='jctreasury'){const v=add(p,8000);log(`💰 ${p.name} 進了國庫：+${fmt(v)} 兩`);renderAll();return notify(p,'💰','國庫','紫禁城裡的國庫堆滿了銀兩。',`+${fmt(v)} 兩`,['💰','🏯','👑'],'#8a6a1a','good');}
  if(T==='jcjunji'){let o;if(p.cpu)o=others(p).filter(q=>!safe(q)).sort((a,b)=>b.money-a.money)[0];else o=await pickTarget(p,'👑 軍機處：指定誰下回合休息？','skill');
    if(!o){log(`👑 ${p.name} 在軍機處，沒有指定任何人`);return;}o.rest=Math.max(o.rest||0,1);log(`👑 ${p.name} 在軍機處下令：${o.name} 下回合休息`);renderAll();
    return notify(p,'👑','軍機處',`軍機處是清朝處理國家大事的地方。${p.name} 下令：「${o.name}，你先在家候旨！」`,`${o.name} 下回合休息`,['👑','📜','🛑'],'#7a5a1a','good');}
  if(T==='jcwenyuan'){await notify(p,'📚','文淵閣','乾隆皇帝蓋文淵閣收藏《四庫全書》，總纂官就是紀昀（紀曉嵐）。','抽一張書卷',['📚','📜','🏯'],'#5a5a2a','good');
    if(window.SCR&&SCR.drawAt)await SCR.drawAt(p,'在文淵閣');else add(p,1500);renderAll();return;}
  if(T==='jcrank'){p.jcRank=2;log(`🎩 ${p.name} 得到一品頂戴！之後經過衙門領俸祿 1,000 兩`);renderAll();
    return notify(p,'🎩','一品頂戴','清朝官員帽子頂上的珠子分品級，一品官戴紅寶石頂子，是最高的官。',`${p.name} 當上一品大員！經過或停在衙門：俸祿 +1,000 兩`,['🎩','💎','👑'],'#8a5a1a','good');}
}
async function templeReward(p){const L=G.lr;
  const opts=[{t:'📜 抽一張 SR 以上書卷',v:'scr'},{t:'💰 5,000 兩',v:'money'},{t:'🙏 好神明附身 3 回合',v:'god'}];let v;
  try{sfx.fanfare&&sfx.fanfare();}catch(e){}
  if(p.cpu)v=PK(['scr','money','money','god']);
  else v=await modal({title:'🛕 抵達蘭若寺！',html:`${sceneHTML(p,'🛕',['🕯️','👻','✨'],'#c89a30')}<div class="evcard"><div class="et">蘭若寺</div><div class="ed">「蘭若寺」是《聊齋・聶小倩》裡的古寺。寺裡的老僧送你一份禮物，三選一：</div></div>`,buttons:opts});
  let t;
  if(v==='scr'&&window.SCR&&SCR.drawAt){log(`🛕 ${p.name} 在蘭若寺選了書卷`);await SCR.drawAt(p,'在蘭若寺',0,'SR');t='抽了一張 SR 以上書卷';}
  else if(v==='god'&&typeof GODS==='object'){const ks=Object.keys(GODS).filter(k=>GODS[k].good),k=PK(ks);p.god={k,until:G.round+3};try{sfx.heal();}catch(e){}t=`${GODS[k].i} ${GODS[k].n}附身到第 ${G.round+3} 回合`;}
  else{const a=add(p,5000);t=`+${fmt(a)} 兩`;}
  log(`🛕 ${p.name} 抵達蘭若寺：${t}`);renderAll();
  if(p.cpu)try{showEffect({icon:'🛕',kind:`🛕 ${p.name}`,title:'抵達蘭若寺！',text:t,color:'#c89a30'});await sleep(1800);}catch(e){}
  else if(v!=='scr')toast(`🛕 ${t}`,2200);}

/* ---------- 每回合：子時、上元燈會、貪官酷吏 ---------- */
try{const _rs=roundStart;roundStart=async function(){const r=await _rs.apply(this,arguments);try{if((isLR()||isJC())&&!G.client){const rd=G.round;
  if(isLR()){if(isMid()){log('🌑 子時到了！燈火全熄，只看得到身邊的格子；鬼火、女鬼、畫皮效果加倍');try{showEffect({icon:'🌑',kind:'地圖事件',title:'子時',text:'夜半子時，燈火全熄……這一回合只看得到身邊的格子，鬼火、女鬼、畫皮的效果加倍！',color:'#3a2a80'});}catch(e){}}
    else if(rd%3===1&&rd>1)log('🐓 雞叫了，子時過去，天快亮了');}
  if(isJC()){const J=G.jc;if(J){J.npc.forEach(c=>{const L=c.ring===1?J.r1:J.r2;c.i=(c.i+(c.k==='tan'?3:1))%L.length;});}
    if(rd>0&&rd%4===0&&J){J.fest=rd;G.players.filter(q=>!q.out).forEach(q=>gain(q,500));log('🏮 上元燈會！滿城張燈結綵，全員各拿 500 兩；這回合戲樓、夜市、花燈會獎勵加倍');
      try{showEffect({icon:'🏮',kind:'地圖事件',title:'上元燈會',text:'正月十五鬧元宵！滿城燈火、煙火齊放：全員各 +500 兩，這回合戲樓、夜市、花燈會獎勵加倍',color:'#c0392b'});}catch(e){}}}
  renderAll();try{window.__mgMusicUpdate&&__mgMusicUpdate();}catch(e){}}}catch(e){console.error(e);}return r;};}catch(e){}

/* ---------- 畫面 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#boardWrap.m-lr{background:#100c20!important;border-color:#5a4a78}
#boardWrap.m-jc{background:#121638!important;border-color:#b07a3a}
#board.m-lr{background:radial-gradient(ellipse at 50% 58%,rgba(120,90,210,.28),transparent 62%),linear-gradient(180deg,#221d48 0%,#1b1638 45%,#120e26 100%)}
#board.m-jc{background:radial-gradient(ellipse at 50% 52%,rgba(255,165,60,.42),transparent 48%),radial-gradient(ellipse at 50% 100%,rgba(255,120,60,.22),transparent 50%),linear-gradient(180deg,#1c2a66 0%,#1a2052 45%,#26183e 100%)}
.mfx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.mfx .stars{position:absolute;inset:0;background-image:radial-gradient(1.4px 1.4px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 33% 9%,#fff,transparent),radial-gradient(1.6px 1.6px at 58% 14%,#fffbe0,transparent),radial-gradient(1px 1px at 76% 6%,#fff,transparent),radial-gradient(1.2px 1.2px at 88% 22%,#fff,transparent),radial-gradient(1px 1px at 22% 41%,#fff,transparent),radial-gradient(1.3px 1.3px at 67% 37%,#fff,transparent),radial-gradient(1px 1px at 45% 73%,#fff,transparent),radial-gradient(1.2px 1.2px at 8% 82%,#fff,transparent),radial-gradient(1px 1px at 91% 66%,#fff,transparent);background-size:340px 300px;opacity:.75;animation:mfxtw 3.2s ease-in-out infinite alternate}
@keyframes mfxtw{from{opacity:.4}to{opacity:.9}}
.mfx .moon{position:absolute;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 36% 34%,#fffdf0 0,#f7e8b8 45%,#dcc380 100%);box-shadow:0 0 30px 10px rgba(255,240,190,.55),0 0 110px 45px rgba(255,236,180,.2)}
.mfx .moon:before,.mfx .moon:after{content:'';position:absolute;border-radius:50%;background:rgba(190,165,100,.35)}
.mfx .moon:before{width:22%;height:22%;left:52%;top:28%}.mfx .moon:after{width:14%;height:14%;left:30%;top:58%}
.mfx .moon.cres{background:transparent;box-shadow:inset -.32em .1em 0 0 #fff2c2,0 0 26px 2px rgba(255,236,170,.25)}
.mfx .moon.cres:before,.mfx .moon.cres:after{display:none}
.mfx .fog{position:absolute;left:-50%;width:200%;filter:blur(6px);animation:mfxfog 46s ease-in-out infinite alternate}
.mfx .fog i{position:absolute;top:0;bottom:0;border-radius:50%;background:radial-gradient(ellipse at center,rgba(205,195,255,.2),transparent 70%)}
@keyframes mfxfog{from{transform:translateX(-12%)}to{transform:translateX(12%)}}
.mfx .wisp{position:absolute;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle,#c8fff4 0,#4fe0c8 45%,transparent 72%);box-shadow:0 0 12px 4px rgba(79,224,200,.55);animation:mfxwisp 5s ease-in-out infinite}
@keyframes mfxwisp{0%{transform:translate(0,0);opacity:.15}30%{opacity:.95}60%{transform:translate(10px,-22px);opacity:.7}100%{transform:translate(-6px,-38px);opacity:0}}
.mfx .aura{position:absolute;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,210,110,.38),rgba(255,190,80,.12) 45%,transparent 70%);animation:mfxau 2.6s ease-in-out infinite alternate}
@keyframes mfxau{from{opacity:.65}to{opacity:1}}
.mfx .vig{position:absolute;inset:0;box-shadow:inset 0 0 90px 30px rgba(0,0,0,.55)}
.mfx .lstr{position:absolute;inset:0;overflow:visible}
.mfx .lan{animation:mfxsw 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}
@keyframes mfxsw{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
.mfx .fw{position:absolute;width:0;height:0}
.mfx .fw i{position:absolute;left:0;top:0;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:var(--c);box-shadow:0 0 6px 2px var(--c);opacity:0;animation:mfxfw 3.6s ease-out infinite;animation-delay:var(--d)}
@keyframes mfxfw{0%,8%{transform:translate(0,0) scale(.4);opacity:0}12%{opacity:1}55%{transform:translate(var(--x),var(--y)) scale(1);opacity:.9}75%,100%{transform:translate(var(--x),calc(var(--y) + 14px)) scale(.6);opacity:0}}
#board.jcfest .mfx .fw i{animation-duration:1.9s}
#board.m-lr .de{filter:drop-shadow(0 2px 0 rgba(0,0,0,.45)) brightness(.78) saturate(.75)}
#board.m-jc .de{filter:drop-shadow(0 0 5px rgba(255,160,60,.75)) drop-shadow(0 2px 0 rgba(0,0,0,.35))}
#board.m-lr .wm,#board.m-jc .wm{color:#ffe8b8;opacity:.22;text-shadow:0 0 8px rgba(0,0,0,.6)}
#board.m-lr .cell.dkc{color:#ece4ff;border-color:rgba(175,155,235,.5);box-shadow:0 2px 0 rgba(0,0,0,.45)}
#board.m-jc .cell.dkc{color:#fff2dc;border-color:rgba(255,205,140,.6);box-shadow:0 2px 0 rgba(0,0,0,.4)}
#board.m-jc .cell.r1{border-color:#ff9a5a;box-shadow:0 0 7px rgba(255,110,50,.55)}
#board.m-jc .cell.r2{border:2px solid #ffd54a;box-shadow:0 0 10px rgba(255,213,74,.7)}
#board.m-jc .cell.r3{border:2px dashed #ffd27a}
#board.m-lr .cell .cg,#board.m-jc .cell .cg{color:#ffd24a}
#board.m-lr .cell .ci{background:rgba(200,185,255,.13)}#board.m-jc .cell .ci{background:rgba(255,225,170,.16)}#board.m-lr .cell.land .ci,#board.m-jc .cell.land .ci{background:rgba(255,255,255,.18)}
.cell.lrtemple .ci{background:rgba(255,255,255,.35)!important}
.cell.lrtemple{box-shadow:0 0 14px #ffd54a,0 0 28px rgba(255,213,74,.55)!important;border:2px solid #fff3c0!important;color:#3a2000!important;animation:lrtm 2s ease-in-out infinite alternate}
@keyframes lrtm{from{filter:brightness(1)}to{filter:brightness(1.25)}}
.cell.lrportal{background:radial-gradient(circle,#8a6cff 0,#3a2a90 72%)!important;border:2px solid #c9b8ff!important;box-shadow:0 0 12px #9a80ff!important}
.cell.lrportal .ci{animation:lrsp 3s linear infinite}
@keyframes lrsp{to{transform:rotate(360deg)}}
.cell .lrtag{position:absolute;right:-1px;top:-1px;font-size:.62em;line-height:1;filter:drop-shadow(0 0 3px #ffd54a)}
#board.lrmidn .cell:not(.lit){filter:brightness(.22) saturate(.35)}#board.lrmidn .cell:not(.lit)>*{visibility:hidden}
#board.lrmidn #deco{filter:brightness(.35);transition:filter .5s}#board.lrmidn #bsvg{opacity:.3}#board.lrmidn .mfx .moon{opacity:.15}
.jcnpc{position:absolute;transform:translate(-50%,-62%);z-index:4;pointer-events:none;animation:godf 1s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #ff5a3a) drop-shadow(0 0 2px #fff)}
.jcnpc b{position:absolute;left:50%;top:92%;transform:translateX(-50%);font-size:.32em;background:#7a1010;color:#fff;border-radius:6px;padding:0 3px;white-space:nowrap;font-weight:900}
`;document.head.appendChild(st);})();
const hex=c=>{c=String(c||'').trim();let m=c.match(/^#([0-9a-f]{6})$/i);if(m)return [0,2,4].map(i=>parseInt(m[1].substr(i,2),16));m=c.match(/^#([0-9a-f]{3})$/i);if(m)return [0,1,2].map(i=>parseInt(m[1][i]+m[1][i],16));return null;};
function mix(a,b,t){const A=hex(a),B=hex(b);if(!A||!B)return b;return '#'+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,'0')).join('');}
try{const _ch=cellHTML;cellHTML=function(n){let s=_ch.apply(this,arguments);try{if(!(isLR()||isJC()))return s;const t=CT[n.type];if(!t)return s;
  let bg=t.c,cls='dkc';
  if(isLR()){if(!t.dk)bg=mix(t.c,'#1c1830',.7);}
  else{const rg=n.ring;if(rg===3)bg='#3c2a5c';else if(rg===2&&!t.only)bg=mix(t.c,'#8a6418',.6);else if(rg===1&&!t.only)bg=mix(t.c,'#8a2416',.74);else if(!t.only)bg=mix(t.c,'#4e3220',.74);cls+=rg!=null?' r'+rg:'';}
  s=s.replace(`background:${t.c};`,`background:${bg};`).replace('class="cell ',`class="cell ${cls} `);
  if(isLR()&&n.type==='lrportal'&&G.lr&&G.lr.found!=null&&n.id===G.lr.truth)s=s.replace(/<\/div>$/,`<span class="lrtag">🛕</span></div>`);}catch(e){}return s;};}catch(e){}
function fxHTML(k){const cs=G.cs,P=v=>(v+1.5)*cs;let h='<div class="stars"></div>';
  if(k==='lanruo'){const g=lrg(),[mx,my]=lrMoon();
    h+=`<div class="moon" style="left:${P(mx)}px;top:${P(my)}px;width:${cs*1.45}px;height:${cs*1.45}px"></div>`;
    [[.22,.5],[.55,.42],[.82,.55]].forEach(([y,hh],i)=>{h+=`<div class="fog" style="top:${y*100}%;height:${hh*cs*3}px;animation-delay:${-i*13}s">${[8,30,52,74,92].map(x=>`<i style="left:${x}%;width:${14+((x*7)%9)}%"></i>`).join('')}</div>`;});
    h+=`<div class="aura" style="left:${P(g.t[0])}px;top:${P(g.t[1]+(g.mid+1)/2)}px;width:${cs*3.2}px;height:${cs*(g.mid+4)}px"></div>`;
    for(let i=0;i<11;i++){const x=R(1,g.W-2)+Math.random(),y=R(1,g.H-2)+Math.random();h+=`<div class="wisp" style="left:${P(x)}px;top:${P(y)}px;animation-delay:${(-Math.random()*5).toFixed(2)}s;animation-duration:${(4+Math.random()*3).toFixed(1)}s"></div>`;}
    h+='<div class="vig"></div>';}
  else{const g=jcg(),[mx,my]=jcMoon(),cx=Math.floor((g.W-1)/2),cy=Math.floor((g.H-1)/2);
    h+=`<div class="moon cres" style="left:${P(mx)}px;top:${P(my)}px;width:${cs*1.2}px;height:${cs*1.2}px;font-size:${cs*1.2}px"></div>`;
    h+=`<div class="aura" style="left:${P(cx)}px;top:${P(cy)}px;width:${cs*(g.i[2]-g.i[0]+4)}px;height:${cs*(g.i[3]-g.i[1]+4)}px"></div>`;
    /* 燈籠串：外城和內城之間上下兩條 */
    const BW=(g.W+2)*cs,ys=[(g.m[1]/2+.15),(g.m[3]+g.H-1)/2+.15];let sv=`<svg class="lstr" width="${BW}" height="${(g.H+2)*cs}">`;
    ys.forEach((y,j)=>{const x0=P(.6),x1=P(g.W-1.6),Y=P(y)-cs*.55,seg=4;for(let s=0;s<seg;s++){const a=x0+(x1-x0)*s/seg,b=x0+(x1-x0)*(s+1)/seg,m=(a+b)/2;
      sv+=`<path d="M${a} ${Y} Q${m} ${Y+cs*.7} ${b} ${Y}" stroke="#3a2010" stroke-width="1.5" fill="none" opacity=".8"/>`;
      for(let q=1;q<5;q++){const tt=q/5,x=(1-tt)*(1-tt)*a+2*(1-tt)*tt*m+tt*tt*b,yy=(1-tt)*(1-tt)*Y+2*(1-tt)*tt*(Y+cs*.7)+tt*tt*Y;
        sv+=`<g class="lan" style="animation-delay:${-(s*5+q)*.3}s"><line x1="${x}" y1="${yy}" x2="${x}" y2="${yy+cs*.08}" stroke="#3a2010"/><ellipse cx="${x}" cy="${yy+cs*.2}" rx="${cs*.11}" ry="${cs*.14}" fill="#ff4a2a" style="filter:drop-shadow(0 0 5px #ff8a3a)"/><rect x="${x-cs*.05}" y="${yy+cs*.32}" width="${cs*.1}" height="${cs*.05}" fill="#ffd27a"/></g>`;}}});
    h+=sv+'</svg>';
    const C=['#ffd54a','#ff6a8a','#7ad8ff','#b6ff7a','#ffb04a'];
    fwSpots().forEach(([x,y],j)=>{const c=C[(j*2)%C.length],d=(j*1.3)+'s';h+=`<div class="fw" style="left:${P(x)}px;top:${P(y)}px">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2,r=cs*.75;return `<i style="--c:${c};--d:${d};--x:${(Math.cos(a)*r).toFixed(1)}px;--y:${(Math.sin(a)*r).toFixed(1)}px"></i>`;}).join('')}</div>`;});
    h+='<div class="vig" style="box-shadow:inset 0 0 70px 18px rgba(0,0,20,.45)"></div>';}
  return h;}
try{const _rb=renderBoard;renderBoard=function(full){const r=_rb.apply(this,arguments);try{const b=document.getElementById('board'),w=document.getElementById('boardWrap');if(!b)return r;
  const k=G&&G.key,lr=k==='lanruo',jc=k==='jingcheng';b.classList.toggle('m-lr',lr);b.classList.toggle('m-jc',jc);w.classList.toggle('m-lr',lr);w.classList.toggle('m-jc',jc);b.classList.toggle('jcfest',isFest());
  if(full){b.querySelectorAll('.mfx').forEach(e=>e.remove());if(lr||jc){w.style.background=lr?'#100c20':'#121638';const d=document.createElement('div');d.className='mfx';d.innerHTML=fxHTML(k);b.insertBefore(d,document.getElementById('bsvg'));
    const sv=document.getElementById('bsvg');if(sv)sv.querySelectorAll('line').forEach(l=>{const s=l.getAttribute('stroke');if(s==='#c9a77a')l.setAttribute('stroke',lr?'#0e0b1c':'#2a160a');else if(s==='#f6d9a6')l.setAttribute('stroke',lr?'#4a4064':'#c8955a');});}}}catch(e){console.error(e);}return r;};}catch(e){}
try{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#toks .jcnpc').forEach(e=>e.remove());
  if(isJC()&&G.jc&&G.nodes){const cs=G.cs||30,J=G.jc;J.npc.forEach(c=>{const L=c.ring===1?J.r1:J.r2,n=G.nodes[L[c.i%L.length]];if(!n)return;const d=document.createElement('div');d.className='jcnpc';
    d.innerHTML=`${c.k==='tan'?'😏':'😠'}<b>${c.k==='tan'?'貪官':'酷吏'}</b>`;d.style.cssText=`left:${(n.x+1.5)*cs}px;top:${(n.y+1.5)*cs}px;font-size:${cs*.62}px`;document.getElementById('toks').appendChild(d);});}
  midnight();const b=document.getElementById('board');if(b)b.classList.toggle('jcfest',isFest());}catch(e){}return r;};}catch(e){}
function midnight(){const b=document.getElementById('board');if(!b)return;const on=isMid();b.classList.toggle('lrmidn',on);if(!on){b.querySelectorAll('.cell.lit').forEach(c=>c.classList.remove('lit'));return;}
  let me=null;try{me=G.players.find(q=>!q.cpu&&ctrlMine(q)&&G.players[G.cur]===q)||G.players[G.cur];}catch(e){me=G.players[G.cur];}
  const LIT=new Set();G.players.forEach(q=>{const c=G.nodes[q.pos];if(!c)return;const rad=q===me?3:1;G.nodes.forEach(n=>{if(Math.abs(n.x-c.x)+Math.abs(n.y-c.y)<=rad)LIT.add(n.id);});});
  b.querySelectorAll('.cell[data-id]').forEach(c=>c.classList.toggle('lit',LIT.has(+c.dataset.id)));}
setInterval(()=>{try{if(G&&G.nodes&&isLR())midnight();}catch(e){}},900);
/* 連線同步 */
try{if(typeof netSend==='function'){const _ns=netSend;netSend=function(o){try{if(o&&o.t==='st'&&G&&(isLR()||isJC())){o.LR=G.lr||null;o.JC=G.jc||null;}}catch(e){}return _ns.apply(this,arguments);};}
 if(typeof clientMsg==='function'){const _cm=clientMsg;clientMsg=function(m){const r=_cm.apply(this,arguments);try{if(m&&m.t==='st'&&G){if('LR' in m)G.lr=m.LR;if('JC' in m)G.jc=m.JC;renderTokens();}}catch(e){}return r;};}}catch(e){}
/* ---------- 地圖音樂：蘭若寺（慢、陰森）、京城官場（古裝劇的靡靡之音） ---------- */
try{Object.assign(CHD,{Fm:['F','Ab','C'],Gm:['G','Bb','D'],Ddim:['D','F','Ab'],Cm:['C','Eb','G']});}catch(e){}
const XFX={};
function osc(type,f,t,d,vol,o){o=o||{};const c=SND.ctx,O=c.createOscillator(),g=c.createGain();O.type=type;O.frequency.setValueAtTime(f,t);
  if(o.to)O.frequency.exponentialRampToValueAtTime(o.to,t+d*(o.toAt||.9));
  if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib;lg.gain.value=f*(o.vd||.012);l.connect(lg);lg.connect(O.frequency);l.start(t);l.stop(t+d+.5);}
  let node=O;if(o.lp){const F=c.createBiquadFilter();F.type='lowpass';F.frequency.setValueAtTime(o.lp,t);if(o.lpTo)F.frequency.exponentialRampToValueAtTime(o.lpTo,t+d);O.connect(F);node=F;}
  const a=o.a==null?.02:o.a;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);
  if(o.pluck)g.gain.exponentialRampToValueAtTime(.0008,t+Math.max(d,a+.02));else{g.gain.setValueAtTime(vol,t+Math.max(a,d*(o.hold==null?.6:o.hold)));g.gain.linearRampToValueAtTime(0,t+d);}
  node.connect(g);g.connect(MUS.gain);O.start(t);O.stop(t+d+.6);}
function noiseF(t,d,vol,type,f0,f1,q){const c=SND.ctx,n=c.createBufferSource(),F=c.createBiquadFilter(),g=c.createGain();n.buffer=MUS.noise;n.loop=true;F.type=type;F.Q.value=q||1;F.frequency.setValueAtTime(f0,t);
  if(f1){F.frequency.exponentialRampToValueAtTime(f1,t+d/2);F.frequency.exponentialRampToValueAtTime(f0,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+d/2);g.gain.linearRampToValueAtTime(0,t+d);}
  else{g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);}
  n.connect(F);F.connect(g);g.connect(MUS.gain);n.start(t);n.stop(t+d+.1);}
const wind=(t,d,vol)=>noiseF(t,d,vol,'bandpass',260,950,6);
const cymbal=(t,vol,d)=>noiseF(t,d,vol,'highpass',5200);
function block(t,f,vol){osc('sine',f,t,.1,vol,{pluck:1,a:.002});osc('square',f*2.7,t,.05,vol*.2,{pluck:1,a:.001,lp:3000});}
function zheng(f,t,vol,d){d=d||1.2;osc('triangle',f,t,d,vol,{pluck:1,a:.003,lp:3400,lpTo:900});osc('sawtooth',f,t,d*.5,vol*.22,{pluck:1,a:.002,lp:2400,lpTo:500});}
/* 蘭若寺：低音持續、風聲、音樂盒、女鬼哀號 */
XFX.eerie=(S,i,t,dt)=>{const st=i%8,bar=Math.floor(i/8),lv=S.lv||1,B=dt*8;
  if(st===0){osc('sine',hz('A1'),t,B*1.02,.07,{a:B*.3,hold:.5});osc('sine',hz('E2'),t,B*1.02,.03,{a:B*.3,hold:.5});
    if(bar%4===2||lv>1)osc('sine',hz('Bb2'),t,B,.02,{a:B*.4,hold:.4,vib:.35,vd:.006});
    if(bar%2===0)wind(t,B*1.7,.05*lv);}
  if((st===3&&bar%2===1)||(lv>1&&st===6&&bar%3===0)){const f=hz(PK(['A6','C7','Eb6','E6','Bb6']));osc('sine',f,t,dt*5,.024,{pluck:1,a:.004});osc('sine',f*2.01,t,dt*3,.006,{pluck:1,a:.004});}
  if(st===4&&(bar%4===3||(lv>1&&bar%2===1))){osc('sine',hz('E5'),t,dt*6,.032,{to:hz('A4'),toAt:.95,vib:5.5,a:dt*.8,hold:.5});osc('triangle',hz('E5')*1.006,t,dt*6,.012,{to:hz('Ab4'),toAt:.95,vib:6,a:dt,hold:.5});}
  if(st===0&&bar%8===7)osc('sine',hz('D3'),t,B*.9,.03,{to:hz('Ab2'),toAt:.9,a:B*.2,hold:.4});};
/* 京城官場：古箏刮奏、琵琶輪指、木魚、小鈸 */
XFX.court=(S,i,t,dt)=>{const st=i%8,bar=Math.floor(i/8),n=S._mel[i],lv=S.lv||1;
  if(st===0&&bar%4===0){(lv>1?['F4','G4','A4','C5','D5','F5','G5','A5','C6']:['D4','F4','G4','A4','C5','D5','F5','G5','A5']).forEach((x,j)=>zheng(hz(x),t+j*.042,.045,1.4));}
  if(st===0&&bar%2===0)cymbal(t,lv>1?.06:.032,lv>1?1.8:1.3);
  if(st===3||st===7||(lv>1&&(st===1||st===5)))block(t,st===7?820:1180,lv>1?.08:.065);
  if(n&&n!=='.'&&n!=='-'){let len=1;while(S._mel[(i+len)%S.len]==='-'&&len<8)len++;const f=hz(n);zheng(f,t,.065,dt*len+.7);
    if(len>=3)for(let k=1;k<len*2;k++)zheng(f,t+k*dt/2,.024*(1-k/(len*2)),.25);}
  if(st===4)zheng(hz(CHD[S._ch[bar%S._ch.length]][0]+'3'),t,.055,1.7);
  if(st===2&&bar%2===1)zheng(hz(CHD[S._ch[bar%S._ch.length]][1]+'4'),t,.03,1);};
try{const _pst=playStep;playStep=function(S,i,t,dt){_pst.apply(this,arguments);if(S&&S.xfx&&XFX[S.xfx])try{XFX[S.xfx](S,i,t,dt);}catch(e){if(!XFX._e){XFX._e=1;console.error(e);}}};}catch(e){}
try{const LRM='A4 - - . C5 - B4 - | Bb4 - - - . . . . | A4 . . E5 - - Eb5 - | D5 - - - . . G#4 . | A4 - C5 - F5 - - E5 | D5 - - Bb4 - - - . | Ab4 - - . F4 - G#4 - | A4 - - - - . . .';
  const LRM2='E5 - - . F5 - E5 - | Eb5 - - - . . D5 . | C5 . . B4 - - Bb4 - | A4 - - - . . E4 . | A4 - C5 - Eb5 - - D5 | C#5 - - Bb4 - - - . | Ab4 - - . F4 - E4 - | A4 - - - - . . .';
  const JCM='D5 - F5 G5 A5 - - G5 | F5 - D5 - C5 - D5 - | A4 - C5 D5 F5 - D5 C5 | A4 - - - . . G4 A4 | D5 . F5 . A5 C6 A5 G5 | F5 - G5 F5 D5 - - . | C5 D5 F5 . G5 - F5 D5 | D5 - - - - . . .';
  const JCF='C6 . A5 . G5 A5 C6 . | D6 - C6 A5 G5 - - . | A5 . G5 . F5 G5 A5 . | C6 - - - . . A5 C6 | D6 . C6 . A5 G5 F5 . | G5 - A5 G5 F5 - - . | F5 G5 A5 C6 D6 - C6 A5 | F5 - - - - . . .';
  const LRB={lead:['sine','triangle'],pad:'hold',bass:'sine',bv:.9,dv:.55,xfx:'eerie'};
  const JCB={lead:['sine','sine'],pad:'hold',bass:'triangle',bv:.75,dv:.45,xfx:'court'};
  Object.assign(SONGS,{
    map_lanruo:{...LRB,bpm:58,ch:'Am Am Fm E Dm Bb Ddim E',dr:'k.k.....',mel:LRM},
    map_lanruo2:{...LRB,bpm:63,ch:'Am Fm Am E Dm Bb Ddim E',dr:'k.k.....',mel:LRM2,lv:1},
    map_lanruo3:{...LRB,bpm:72,ch:'Am Fm Dm E Am Bb Ddim E',dr:'k.k...h.',dv:.7,mel:LRM2,lv:2},
    map_lanruo_mid:{...LRB,bpm:50,ch:'Am Fm Ddim E Am Bb Ddim E',dr:'k.......',dv:.6,mel:LRM,lv:2},
    map_jingcheng:{...JCB,bpm:82,ch:'Dm Dm Bb C Dm Gm A Dm',dr:'k...h.h.',mel:JCM},
    map_jingcheng2:{...JCB,bpm:90,ch:'Dm Bb Gm A Dm F Gm A',dr:'k..hk.h.',mel:JCM},
    map_jingcheng3:{...JCB,bpm:102,ch:'Dm Bb Gm A Dm F Gm A',dr:'k.hsk.hs',dv:.6,mel:JCM,lv:2},
    map_jingcheng_fest:{...JCB,bpm:116,lead:['triangle','sine'],pad:'arp',ch:'F C Dm Bb F C Bb C',dr:'k.hsk.hs',dv:.7,mel:JCF,lv:2}});
  if(Array.isArray(SONG_LIST))SONG_LIST.push(['map_lanruo','👻 蘭若寺曲'],['map_lanruo_mid','🌑 子時曲'],['map_jingcheng','🏮 京城夜曲'],['map_jingcheng_fest','🎆 上元燈會曲']);}catch(e){console.error(e);}
try{const _gs=gameSong;gameSong=function(){try{if(G&&G.players&&(isLR()||isJC())){const k='map_'+G.key;
  if(isMid())return 'map_lanruo_mid';if(isFest())return 'map_jingcheng_fest';
  if(G.rounds&&G.rounds-G.round<=2)return k+'3';if(G.rounds&&(G.round-1)/G.rounds>=.5)return k+'2';return k;}}catch(e){}return _gs.apply(this,arguments);};}catch(e){}
window.MAPS6={lrPortal,isMid,isFest};
})();
