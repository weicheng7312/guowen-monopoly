/* ================================================================
   國文大富翁・書卷地圖：臺灣府城、滁州、黃州（兩版共用）
   地區限定格子、鹿耳門漲退潮、媽祖遶境、太守宴、黃州夜色
   ================================================================ */
(function(){
if(typeof MAPS!=='object'||typeof raster!=='function'||typeof CT!=='object')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const PK=a=>a[Math.floor(Math.random()*a.length)];
const KEYS=['fucheng','chuzhou','huangzhou','taishan'];const isM=()=>typeof G==='object'&&G&&KEYS.includes(G.key);
const ld=()=>{try{return JSON.parse(localStorage.getItem('gwScroll1')||'{}')||{};}catch(e){return {};}};

try{Object.assign(ZONES,{
  harbor:{g:'#bcdbe6',e:['🌊','⛵','🦀','🐟','⛵','🌊'],d:.32},
  fucity:{g:'#efdcc6',e:['🏮','🛕','🏯','🏠','🏮','🍜'],d:.78},
  saltf:{g:'#e8e4d6',e:['🧂','🦩','🌾','🛖','🐟'],d:.5},
  langya:{g:'#cddcb4',e:['🌲','🍁','⛰️','🌲','🍶','🌳'],d:.7,big:1},
  chutown:{g:'#ece0c4',e:['🏠','🛖','🌾','🏮','🌳'],d:.65},
  river:{g:'#b6d4e2',e:['🌊','⛵','🐟','🛶','🌊'],d:.3},
  cliff:{g:'#e3cdb4',e:['🪨','⛰️','🌙','🪨','🌲'],d:.6,big:1},
  dongpo:{g:'#e2e6bc',e:['🌾','🛖','🌿','🐂','🌾'],d:.55},
  tsfoot:{g:'#e8e0c6',e:['🏯','🏮','🛖','🌳','🏠'],d:.65},
  tspine:{g:'#c6d8b0',e:['🌲','🪨','⛰️','🌲','🌲','🐒'],d:.72,big:1},
  tssummit:{g:'#e6ecf2',e:['☁️','🏔️','⛰️','☁️','🌄'],d:.55,big:1},
});}catch(e){}

/* ---------- 地圖 ---------- */
MAPS.fucheng={name:'臺灣府城',shape:'港口城型',feat:'西邊是台江內海、東邊是府城街巷；鹿耳門水道是捷徑，但漲潮時會封住；有時媽祖遶境隊伍經過，隊伍所在的格子不能停',diff:'mid',w:19,h:17,hidden:'fucheng',
  paths:()=>[raster([[0,0],[18,0],[18,16],[0,16],[0,0]]),raster([[10,0],[10,16]]),raster([[0,8],[10,8]])],start:[18,16],prev:[18,15],wm:[14,8,.9],
  zone:(x,y)=>{if(x<0||y<0||x>18||y>16)return x<5?'harbor':'fucity';if(x<4)return 'harbor';if(x<10)return y>10?'saltf':'harbor';return 'fucity';},
  extraW:{chikan:2,anping:2,kongmiao:2,temple:2},reqAdd:['chikan','anping','kongmiao','kongmiao','temple'],temples:['大天后宮','祀典武廟','開基天后宮','法華寺','開元寺'],
  spots:['赤崁樓','安平古堡','億載金城','臺南孔廟','大天后宮','祀典武廟','延平郡王祠','鹿耳門','安平老街','神農街','四草綠色隧道','七股鹽山'],
  lands:['東安坊','西定坊','寧南坊','鎮北坊','安平','鹿耳門','鹽水','麻豆','新化','佳里','學甲','關廟','歸仁','永康'],
  stations:['府城驛','安平驛','大西門驛','鹿耳門驛'],night:'大東夜市'};
MAPS.chuzhou={name:'滁州',shape:'山林型',feat:'繞著琅琊山走一圈，有山路可以上山到醉翁亭；醉翁亭的「與民同樂」宴、釀泉、賣油翁街頭表演是這裡才有的格子',diff:'easy',w:17,h:17,hidden:'chuzhou',
  paths:()=>[raster([[0,0],[16,0],[16,16],[0,16],[0,0]]),raster([[8,0],[8,8]]),raster([[0,8],[8,8]]),raster([[8,8],[8,12],[12,12],[12,16]])],start:[0,16],prev:[1,16],wm:[12.5,4,.9],
  zone:(x,y)=>{if(x<0||y<0||x>16||y>16)return 'langya';const d=Math.hypot(x-8,y-7);if(d<=5)return 'langya';return y>10?'chutown':'langya';},
  extraW:{zuiweng:2,niangquan:2,maiyou:2},reqAdd:['zuiweng','niangquan','maiyou','maiyou'],temples:['琅琊寺','城隍廟','關帝廟'],
  spots:['醉翁亭','琅琊山','釀泉','琅琊寺','豐樂亭','醒園','歸雲洞','西澗','清流關','滁河'],
  lands:['清流','全椒','來安','永陽','南譙','烏衣','大柳','章廣','沙河','珠龍','施集','三界'],
  stations:['滁州驛','清流驛','全椒驛','來安驛'],night:'滁州夜市'};
MAPS.huangzhou={name:'黃州',shape:'江岸型',feat:'沿著長江又長又窄，東邊是赤壁；每 4 回合入夜一次：看不到遠處的格子，但承天寺的獎勵加倍',diff:'mid',w:23,h:11,hidden:'huangzhou',
  paths:()=>[raster([[0,0],[22,0],[22,10],[0,10],[0,0]]),raster([[11,0],[11,10]])],start:[0,0],prev:[0,1],wm:[5.5,5,.8],
  zone:(x,y)=>{if(x<0||y<0||x>22||y>10)return y>8?'river':'dongpo';if(y>=7)return 'river';if(x>16)return 'cliff';return x<6?'dongpo':'chutown';},
  extraW:{xuetang:2,chengtian:2,chibiyou:2},reqAdd:['xuetang','chengtian','chengtian','chibiyou'],temples:['安國寺','定惠院','城隍廟'],
  spots:['赤壁','赤鼻磯','臨皋亭','雪堂','快哉亭','定惠院','沙湖','安國寺','東坡','長江','黃岡','樊口'],
  lands:['黃岡','麻城','黃陂','蘄水','蘄春','羅田','團風','浠水','武昌','鄂州','巴河','岐亭'],
  stations:['黃州驛','臨皋驛','樊口驛','巴河驛'],night:'黃州夜市'};
MAPS.taishan={name:'泰山',shape:'登山型',feat:'繞著泰山走一圈，正中間有一條登山步道，可以直接爬上山頂；十八盤很陡，每格耗 2 步；南天門、封禪台、會當凌絕頂是這裡才有的格子',diff:'hard',w:17,h:19,hidden:'taishan',
  paths:()=>[raster([[0,18],[16,18],[16,0],[0,0],[0,18]]),raster([[8,18],[8,14],[12,14],[12,10],[5,10],[5,6],[8,6],[8,0]])],start:[0,18],prev:[0,17],wm:[3,15,.85],
  zone:(x,y)=>{if(x<0||y<0||x>16||y>18)return y<6?'tssummit':y>13?'tsfoot':'tspine';if(y<5)return 'tssummit';if(y>14)return 'tsfoot';return 'tspine';},
  extraW:{fengshan:1},reqAdd:['fengshan'],temples:['岱廟','碧霞祠','斗母宮','普照寺'],
  spots:['岱廟','紅門','中天門','天街','碧霞祠','玉皇頂','日觀峰','經石峪','五大夫松','拱北石'],
  lands:['泰安','岱嶽','肥城','新泰','寧陽','東平','萊蕪','博山','曲阜','鄒城','汶上','平陰'],
  stations:['泰安驛','紅門驛','中天門驛','天街驛'],night:'泰安夜市'};
try{Object.assign(SIZEF,{taishan:{s:.85,m:1,l:1.25},fucheng:{s:.8,m:1,l:1.25},chuzhou:{s:.85,m:1,l:1.3},huangzhou:{s:.8,m:1,l:1.2}});}catch(e){}
try{Object.assign(CH_NAME,{taishan:'泰安州衙',fucheng:'臺灣府署',chuzhou:'滁州州衙',huangzhou:'黃州州衙'});Object.assign(CU_NAME,{taishan:'泰山書院',fucheng:'海東書院',chuzhou:'滁州州學',huangzhou:'黃州州學'});}catch(e){}
try{Object.assign(SP_MAP,{taishan:'gutemple',fucheng:'fish',chuzhou:'tea',huangzhou:'fish'});}catch(e){}

/* ---------- 地區限定格子 ---------- */
Object.assign(CT,{
  chikan:{n:'赤崁樓',i:'🏯',c:'#f6d9c8',d:'【臺灣府城限定】登上赤崁樓遠望台江：+800 兩，下回合骰子範圍 +2',only:'fucheng'},
  anping:{n:'安平古堡',i:'🏰',c:'#efd6bf',d:'【臺灣府城限定】港口貿易：擲 1～6，點數 ×400 兩',only:'fucheng'},
  kongmiao:{n:'全臺首學',i:'🎓',c:'#f3e6c4',d:'【臺灣府城限定】臺南孔廟考一題國學常識：答對 +2,000 兩、技能 +1；答錯也能讀書養性，生命 +1',only:'fucheng'},
  zuiweng:{n:'醉翁亭',i:'🍶',c:'#f2e3c8',d:'【滁州限定】「與民同樂」宴：你請全場每人 500 兩，自己生命 +2（醉翁之意不在酒）',only:'chuzhou'},
  niangquan:{n:'釀泉',i:'💧',c:'#d8ecf2',d:'【滁州限定】泉香而酒冽：生命 +2、+500 兩',only:'chuzhou'},
  maiyou:{n:'賣油翁',i:'🫗',c:'#f4e6c0',d:'【滁州限定】賣油翁的街頭表演：猜骰子點數「大（4～6）」或「小（1～3）」，猜對 +1,500 兩，猜錯付 500 兩',only:'chuzhou'},
  xuetang:{n:'東坡雪堂',i:'🏡',c:'#eef0dc',d:'【黃州限定】在東坡開荒種田：生命 +1，收成 1,000 兩（每繞一圈多 500，最多 3,000）',only:'huangzhou'},
  chengtian:{n:'承天寺',i:'🌙',c:'#dfe2f2',d:'【黃州限定】「懷民亦未寢」夜遊承天寺：生命 +2、+1,000 兩；入夜時加倍',only:'huangzhou'},
  nantian:{n:'南天門',i:'⛩️',c:'#f6dede',d:'【泰山限定】爬過十八盤來到南天門：生命 +1，下回合骰子範圍 +3',only:'taishan'},
  fengshan:{n:'封禪台',i:'🔥',c:'#f6e2c8',d:'【泰山限定】學古代帝王封禪祭天：你的一塊地免費多蓋 1 棟（沒有地就得 2,000 兩）',only:'taishan'},
  jueding:{n:'會當凌絕頂',i:'🏔️',c:'#e6eef8',d:'【泰山限定】登上玉皇頂，一覽眾山小：+2,500 兩、技能 +1',only:'taishan'},
  chibiyou:{n:'赤壁夜遊',i:'🛶',c:'#e9dccb',d:'【黃州限定】泛舟赤壁之下：擲骰，1～2 江上清風（生命 +2）、3～4 山間明月（+2,000 兩）、5～6 遇見孤鶴（得到 1 個道具）',only:'huangzhou'},
});
const ONLY=Object.keys(CT).filter(k=>CT[k].only&&KEYS.includes(CT[k].only));
try{const _ac=assignCells;assignCells=function(){const hid={};try{ONLY.forEach(k=>{if(!G||CT[k].only!==G.key){hid[k]=CT[k];delete CT[k];}});}catch(e){}
  let r;try{r=_ac.apply(this,arguments);}finally{Object.assign(CT,hid);}
  try{if(G){G.mazu=null;G.tide=null;}if(G&&G.key==='taishan')tsFix();}catch(e){console.error(e);}return r;};}catch(e){}
/* 泰山：會當凌絕頂固定在步道最上面、南天門在它下面三格，十八盤在南天門下方 */
function tsTrail(){const P=G.paths&&G.paths[1];if(!P)return [];return P.map(c=>G.idx.get(c.join(','))).filter((id,i,a)=>id!=null&&a.indexOf(id)===i&&id!==G.startId&&G.nodes[id].nb.length<=2);}
function tsFix(){const L=tsTrail();if(L.length<10)return;const top=L[L.length-1],gate=L[L.length-4];
  G.nodes.forEach(n=>{if((n.type==='jueding'&&n.id!==top)||(n.type==='nantian'&&n.id!==gate)){n.type='mountain';n.name='';}});
  [[top,'jueding'],[gate,'nantian']].forEach(([id,t])=>{const n=G.nodes[id];n.type=t;n.name='';n.owner=null;n.level=0;delete n.amount;delete n.icon;});}

/* ---------- 小工具 ---------- */
const others=p=>G.players.filter(q=>q!==p&&!q.out);
function add(p,v){v=Math.round(v);if(v<=0)return 0;return gain(p,v);}
async function quiz1(p,title){const L=(typeof QBANK==='object'&&QBANK['國學常識'])||[];if(!L.length)return Math.random()<.5;const q=PK(L);
  if(p.cpu){showEffect({icon:'🎓',kind:`🎓 ${p.name}`,title,text:`${esc(q[0])}<br>🤖 思考中…`,color:'#4a90e2'});await sleep(1600);return Math.random()<.6;}
  let o=shuffle([q[1],q[2],q[3],q[4]]);try{if(window.SCR)o=SCR.qOpts(p,o,q);}catch(e){}
  const v=await modal({title,cls:'quiz',html:`<div class="qtag">🎓 國學常識</div><div class="qq">${esc(q[0])}</div><div class="qhint">答對 +2,000 兩、技能 +1</div>`,buttons:o.map((x,i)=>({t:`${'ABCD'[i]}. ${esc(x)}`,v:String(i)}))});
  const ok=o[+v]===q[1];if(!ok)toast(`❌ 正確答案：${q[1]}`,2200);return ok;}

/* ---------- 地區限定格子的效果 ---------- */
const _rc=resolveCell;
resolveCell=async function(p){const r=await _rc.apply(this,arguments);try{if(!isM()||G.client||!(p.hp>0)||p.out)return r;
  const n=G.nodes[p.pos];if(n&&CT[n.type]&&CT[n.type].only===G.key)await cellFx(p,n);}catch(e){console.error(e);}return r;};
async function cellFx(p,n){const T=n.type;
  if(T==='nantian'){heal(p,1);p.rngNext=(p.rngNext||0)+3;log(`⛩️ ${p.name} 爬到南天門：生命 +1，下回合骰子範圍 +3`);renderAll();
    return notify(p,'⛩️','南天門','爬完陡峭的十八盤，終於看到紅色的南天門——再往上就是天街和山頂了！','生命 +1・下回合骰子範圍 +3',['⛩️','🧗','☁️'],'#f6dede','good');}
  if(T==='fengshan'){const L=myLands(p).filter(n=>!n.sp&&n.level<2);let t;if(L.length){const n=PK(L);n.level++;try{sfx.build();}catch(e){}renderBoard(false);t=`${n.name} 免費多蓋 1 棟`;}else{const v=add(p,2000);t=`還沒有可以蓋的地，改得 ${fmt(v)} 兩`;}
    log(`🔥 ${p.name} 在封禪台祭天：${t}`);renderAll();return notify(p,'🔥','封禪台','古代帝王會到泰山頂祭天（封）、在山下祭地（禪），表示天下太平，這就是「封禪」。',t,['🔥','📜','🏯'],'#f6e2c8','good');}
  if(T==='jueding'){const v=add(p,2500);addSkill(p,1);log(`🏔️ ${p.name} 會當凌絕頂：+${fmt(v)} 兩、技能 +1`);renderAll();
    return notify(p,'🏔️','會當凌絕頂','杜甫〈望嶽〉：「岱宗夫如何？齊魯青未了……會當凌絕頂，一覽眾山小。」',`+${fmt(v)} 兩・技能 +1`,['🏔️','🌄','👀'],'#e6eef8','good');}
  if(T==='chikan'){const v=add(p,800);p.rngNext=(p.rngNext||0)+2;log(`🏯 ${p.name} 登上赤崁樓：+${fmt(v)} 兩，下回合骰子範圍 +2`);renderAll();
    return notify(p,'🏯','赤崁樓','荷蘭人蓋的普羅民遮城，後來改建成赤崁樓。登樓遠望，台江內海的船帆一覽無遺。',`+${fmt(v)} 兩・下回合骰子範圍 +2`,['🏯','⛵','🌅'],'#f6d9c8','good');}
  if(T==='anping'){const d=await bigRoll(p,{title:'🏰 安平古堡做貿易',sub:'點數 × 400 兩'}),v=add(p,d*400);log(`🏰 ${p.name} 在安平古堡做貿易：擲出 ${d}，+${fmt(v)} 兩`);renderAll();
    return notify(p,'🏰','安平古堡','熱蘭遮城是台灣最早的貿易港口之一，商船從這裡把糖和鹿皮運到世界各地。',`🎲 擲出 ${d}：+${fmt(v)} 兩`,['🏰','⛵','💰'],'#efd6bf','good');}
  if(T==='kongmiao'){const ok=await quiz1(p,'🎓 全臺首學・臺南孔廟');let t;
    if(ok){const v=add(p,2000);addSkill(p,1);t=`答對了！+${fmt(v)} 兩、技能 +1`;try{if(window.SCR)SCR.S(p).qok++;}catch(e){}}else{heal(p,1);t='答錯了，但讀書養性：生命 +1';}
    log(`🎓 ${p.name} 在全臺首學答題：${t}`);renderAll();return notify(p,'🎓','全臺首學','臺南孔廟是台灣第一座孔廟，也是清朝時全臺灣最高的學府，所以叫「全臺首學」。',t,['🎓','📜',ok?'💯':'📖'],'#f3e6c4',ok?'good':'bad');}
  if(T==='zuiweng'){const os=others(p);let sum=0;os.forEach(o=>{const x=Math.min(500,p.money);if(x>0){p.money-=x;o.money+=x;sum+=x;fx(o,'+'+x,'#1f9d55');}});if(sum)fx(p,'-'+fmt(sum),'#e03a3a');heal(p,2);
    log(`🍶 ${p.name} 在醉翁亭辦「與民同樂」宴，請每人 500 兩（共 ${fmt(sum)} 兩），生命 +2`);renderAll();
    return notify(p,'🍶','醉翁亭・與民同樂','歐陽脩當滁州太守時常在醉翁亭宴客：「醉翁之意不在酒，在乎山水之間也。」',`請全場每人 500 兩、生命 +2`,['🍶','🎉','⛰️'],'#f2e3c8','good');}
  if(T==='niangquan'){heal(p,2);const v=add(p,500);log(`💧 ${p.name} 在釀泉喝了一口泉水：生命 +2、+${fmt(v)} 兩`);renderAll();
    return notify(p,'💧','釀泉','〈醉翁亭記〉：「臨溪而漁，溪深而魚肥；釀泉為酒，泉香而酒洌。」',`生命 +2、+${fmt(v)} 兩`,['💧','🍶','🐟'],'#d8ecf2','good');}
  if(T==='maiyou'){let g;if(p.cpu)g=Math.random()<.5?'big':'small';else g=await modal({title:'🫗 賣油翁的街頭表演',html:`<div style="text-align:center;line-height:1.8">老翁把銅錢蓋在葫蘆口，從上面倒油，油從錢孔流進去，錢一點都沒沾濕——<br>「無他，但手熟爾！」<br><b>猜猜看，等一下骰子會擲出大還是小？</b></div>`,buttons:[{t:'🔼 大（4～6）',v:'big'},{t:'🔽 小（1～3）',v:'small'}]});
    const d=await bigRoll(p,{title:'🫗 賣油翁的街頭表演',sub:`你猜「${g==='big'?'大（4～6）':'小（1～3）'}」`}),ok=(d>=4)===(g==='big');let t;if(ok){const v=add(p,1500);t=`🎲 擲出 ${d}，猜對了！+${fmt(v)} 兩`;}else{const v=lose(p,500);t=`🎲 擲出 ${d}，猜錯了，付了 ${fmt(v)} 兩`;}
    log(`🫗 ${p.name} 猜${g==='big'?'大':'小'}：${t}`);renderAll();return notify(p,'🫗','賣油翁',`${p.name} 猜「${g==='big'?'大':'小'}」`,t,['🫗','🎲',ok?'🎉':'😅'],'#f4e6c0',ok?'good':'bad');}
  if(T==='xuetang'){heal(p,1);const v=add(p,Math.min(3000,1000+500*(p.laps||0)));log(`🏡 ${p.name} 在東坡雪堂種田：生命 +1、收成 ${fmt(v)} 兩`);renderAll();
    return notify(p,'🏡','東坡雪堂','蘇軾被貶到黃州，在城東的坡地開荒種田，從此自號「東坡居士」，還在那裡蓋了「雪堂」。',`生命 +1、收成 +${fmt(v)} 兩`,['🏡','🌾','❄️'],'#eef0dc','good');}
  if(T==='chengtian'){const nt=isNight();heal(p,nt?4:2);const v=add(p,nt?2000:1000);log(`🌙 ${p.name} 夜遊承天寺：生命 +${nt?4:2}、+${fmt(v)} 兩${nt?'（入夜加倍）':''}`);renderAll();
    return notify(p,'🌙','承天寺',`〈記承天寺夜遊〉：「庭下如積水空明，水中藻荇交橫，蓋竹柏影也。」${nt?'今晚月色正好，獎勵加倍！':''}`,`生命 +${nt?4:2}、+${fmt(v)} 兩`,['🌙','🎋','🌕'],'#dfe2f2','good');}
  if(T==='chibiyou'){const d=await bigRoll(p,{title:'🌙 夜遊赤壁',sub:'1～2 江上清風・3～4 山間明月・5～6 隨機道具'});let t;if(d<=2){heal(p,2);t='江上清風：生命 +2';}else if(d<=4){const v=add(p,2000);t=`山間明月：+${fmt(v)} 兩`;}else{const L=Object.keys(ITEMS).filter(k=>!['plan','charm'].includes(ITEMS[k].cat));const k=PK(L);addItem(p,k);t=`一隻孤鶴從江上飛過……得到 ${ITEMS[k].icon} ${ITEMS[k].name}`;}
    log(`🛶 ${p.name} 赤壁夜遊（🎲${d}）：${t}`);renderAll();return notify(p,'🛶','赤壁夜遊','〈赤壁賦〉：「惟江上之清風，與山間之明月，耳得之而為聲，目遇之而成色。」',`🎲 ${d}：${t}`,['🛶','🌕','🪨'],'#e9dccb','good');}
}

/* ---------- 臺灣府城：鹿耳門漲退潮、媽祖遶境 ---------- */
function waterway(){const P=G.paths&&G.paths[2];if(!P)return [];return P.map(c=>G.idx.get(c.join(','))).filter(id=>id!=null&&id!==G.startId&&G.nodes[id].nb.length<=2&&G.nodes[id].type!=='station');}
function loopIds(){const P=G.paths&&G.paths[0];if(!P)return [];const L=P.map(c=>G.idx.get(c.join(','))).filter(id=>id!=null);return L.filter((id,i)=>L.indexOf(id)===i);}
function mazuStep(n0){const L=loopIds();if(!L.length)return;const M=G.mazu;let i=M?(M.i+3)%L.length:R(0,L.length-1);G.mazu={i,cells:[0,1,2,3].map(k=>L[(i+k)%L.length]).filter(id=>id!==G.startId),until:M?M.until:G.round+(n0||1),r0:M?M.r0:G.round};}
const onMazu=id=>!!(G&&G.mazu&&G.mazu.until>=G.round&&G.mazu.cells.includes(id));
try{const _mv=moveSteps;moveSteps=async function(p,s){const r=await _mv.apply(this,arguments);try{if(G&&G.key==='fucheng'&&!G.client&&!p.__mz&&onMazu(p.pos)){p.__mz=1;try{let k=0;
  log(`👸 媽祖遶境的隊伍經過 ${label(G.nodes[p.pos])}，${p.name} 不能停在這裡，跟著隊伍往前走`);toast(`👸 媽祖遶境經過！${p.name} 不能停，往前走到隊伍後面`,2400);
  while(onMazu(p.pos)&&k++<6){await _mv.call(this,p,1);}const v=gain(p,300);log(`👸 ${p.name} 沾到媽祖的福氣 +${fmt(v)} 兩`);}finally{delete p.__mz;}}}catch(e){console.error(e);}return r;};}catch(e){}
/* ---------- 黃州：入夜 ---------- */
const isNight=()=>!!(G&&G.key==='huangzhou'&&G.round%4===0&&G.round>0);
/* ---------- 每回合 ---------- */
function hz(h,msg,ic){G.hazards=G.hazards||[];G.hazards.push(h);log(`${ic} ${msg}`);try{showEffect({icon:ic,kind:'地圖事件',title:h.name,text:msg,color:'#2f7fb5'});}catch(e){toast(`${ic} ${msg}`);}}
try{const _rs=roundStart;roundStart=async function(){const r=await _rs.apply(this,arguments);try{if(isM()&&!G.client){const rd=G.round;
  if(G.key==='fucheng'){
    if(rd%4===2){const c=waterway();if(c.length)hz({type:'wall',cells:c,until:rd+1,icon:'🌊',name:'鹿耳門漲潮'},`鹿耳門漲潮了！水道（${c.length} 格）暫時封住，要繞外圈走；第 ${rd+2} 回合退潮。`,'🌊');}
    if(G.mazu&&G.mazu.until>=rd&&rd>G.mazu.r0){mazuStep();log('👸 媽祖遶境的隊伍往前移動了');renderTokens();}
    else if(rd%5===3){G.mazu=null;mazuStep(1);const c=G.mazu.cells;log(`👸 媽祖遶境開始！隊伍在 ${c.map(id=>label(G.nodes[id])).join('、')}，接下來 2 回合沿著外圈前進；隊伍所在的格子不能停`);
      try{showEffect({icon:'👸',kind:'地圖事件',title:'媽祖遶境',text:'鑼鼓陣頭、神轎經過！隊伍所在的格子不能停，停到的人會跟著往前走，還能沾到福氣 +300 兩',color:'#c0392b'});}catch(e){}renderTokens();}
    if(G.mazu&&G.mazu.until<rd){G.mazu=null;log('👸 媽祖遶境結束，隊伍回廟了');renderTokens();}}
  if(G.key==='taishan'){
    if(!(G.hazards||[]).some(h=>h.name==='十八盤')){const P2=G.paths&&G.paths[1];if(P2){const T=tsTrail();const L=T.slice(Math.max(0,T.length-8),T.length-4);if(L.length){G.hazards=G.hazards||[];G.hazards.push({type:'flood',cells:L,until:9999,icon:'🧗',name:'十八盤'});}}}
    if(rd>1&&rd%3===0){const P2=(G.paths&&G.paths[1])||[],TOP=new Set(P2.filter(c=>c[1]<=6).map(c=>G.idx.get(c.join(','))));G.nodes.forEach(n=>{if(n.type==='jueding'||n.type==='nantian')TOP.add(n.id);});const top=G.players.filter(q=>!q.out&&TOP.has(q.pos));top.forEach(q=>{heal(q,1);gain(q,1000);});
      log(`🌄 泰山日出！${top.length?top.map(q=>q.name).join('、')+' 在山上看日出：生命 +1、+1,000 兩':'可惜沒有人在山上'}`);try{showEffect({icon:'🌄',kind:'地圖事件',title:'泰山日出',text:top.length?`${top.map(q=>q.name).join('、')} 在山頂看到雲海日出：生命 +1、+1,000 兩`:'雲海上升起紅紅的太陽……可惜這次沒有人在山上',color:'#e07a2a'});}catch(e){}}}
  if(G.key==='chuzhou'&&rd>1&&rd%4===0){G.players.filter(q=>!q.out).forEach(q=>heal(q,1));log('🍶 太守設宴：「宴酣之樂，非絲非竹」——全場生命 +1');try{showEffect({icon:'🍶',kind:'地圖事件',title:'太守宴',text:'歐陽太守在醉翁亭宴請滁州百姓：全場生命 +1',color:'#a64b23'});}catch(e){}}
  if(G.key==='huangzhou'){if(isNight()){log('🌙 黃州入夜了：只看得到身邊的格子，承天寺的獎勵加倍');try{showEffect({icon:'🌙',kind:'地圖事件',title:'黃州入夜',text:'「何夜無月？何處無竹柏？但少閒人如吾兩人者耳。」這一回合看不到遠處的格子，承天寺獎勵加倍',color:'#3a3f7a'});}catch(e){}}
    else if(rd%4===1&&rd>1)log('🌅 天亮了，黃州的格子又看得清楚了');}
  renderAll();}}catch(e){console.error(e);}return r;};}catch(e){}

/* ---------- 畫面：媽祖隊伍、夜色 ---------- */
(function(){const st=document.createElement('style');st.textContent=`.mzt{position:absolute;transform:translate(-50%,-55%);z-index:4;pointer-events:none;animation:godf 1s ease-in-out infinite alternate;filter:drop-shadow(0 0 4px #ffcf3a) drop-shadow(0 0 2px #fff)}
#board.hznight .cell{transition:filter .4s}#board.hznight .cell:not(.lit){filter:brightness(.28) saturate(.4)}#board.hznight .cell:not(.lit)>*{visibility:hidden}
#board.hznight #deco{filter:brightness(.3) saturate(.6);transition:filter .5s}#board.hznight #bsvg{opacity:.35}#board.hznight{background:#1a1d3a}`;document.head.appendChild(st);})();
try{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#toks .mzt').forEach(e=>e.remove());
  if(G&&G.mazu&&G.mazu.until>=G.round&&G.nodes){const cs=G.cs||30;G.mazu.cells.forEach((id,i)=>{const n=G.nodes[id];if(!n)return;const d=document.createElement('div');d.className='mzt';d.textContent=i===1?'👸':i===0?'🥁':'🏮';d.style.cssText=`left:${(n.x+1.5)*cs}px;top:${(n.y+1.5)*cs}px;font-size:${cs*.6}px`;document.querySelector('#toks')&&document.querySelector('#toks').appendChild(d);});}
  night();}catch(e){}return r;};}catch(e){}
function night(){const b=document.getElementById('board');if(!b)return;const on=isNight();b.classList.toggle('hznight',on);if(!on){b.querySelectorAll('.cell.lit').forEach(c=>c.classList.remove('lit'));return;}
  let me=null;try{me=G.players.find(q=>!q.cpu&&ctrlMine(q)&&G.players[G.cur]===q)||G.players[G.cur];}catch(e){me=G.players[G.cur];}
  const LIT=new Set();G.players.forEach(q=>{const c=G.nodes[q.pos];if(!c)return;const rad=q===me?4:1;G.nodes.forEach(n=>{if(Math.abs(n.x-c.x)+Math.abs(n.y-c.y)<=rad)LIT.add(n.id);});});
  b.querySelectorAll('.cell[data-id]').forEach(c=>c.classList.toggle('lit',LIT.has(+c.dataset.id)));}
setInterval(()=>{try{if(G&&G.nodes)night();}catch(e){}},900);
/* 連線同步 */
try{if(typeof netSend==='function'){const _ns=netSend;netSend=function(o){try{if(o&&o.t==='st'&&G)o.MZ=G.mazu||null;}catch(e){}return _ns.apply(this,arguments);};}
 if(typeof clientMsg==='function'){const _cm=clientMsg;clientMsg=function(m){const r=_cm.apply(this,arguments);try{if(m&&m.t==='st'&&G&&'MZ' in m){G.mazu=m.MZ;renderTokens();}}catch(e){}return r;};}}catch(e){}

/* ---------- 名勝介紹 ---------- */
try{Object.assign(SPOT_INFO,{
 '赤崁樓':['🏯','原本是荷蘭人蓋的普羅民遮城，清朝時在上面蓋了文昌閣和海神廟，就是今天的赤崁樓。'],
 '安平古堡':['🏰','荷蘭人在 1624 年蓋的熱蘭遮城，鄭成功打敗荷蘭人後改名安平，是台灣最早的城堡之一。'],
 '億載金城':['🏯','清朝沈葆楨為了防守安平港蓋的大砲臺，城門上寫著「億載金城」，希望它永遠堅固。'],
 '臺南孔廟':['🎓','台灣第一座孔廟，清朝時是全臺灣最高的學府，被稱為「全臺首學」。'],
 '大天后宮':['🛕','祭祀媽祖的古廟，是台灣最早由官方建立的媽祖廟。'],
 '祀典武廟':['🛕','祭祀關公的古廟，紅色的長牆很有名。'],
 '延平郡王祠':['🛕','紀念鄭成功的祠堂；鄭成功被封為「延平郡王」。'],
 '鹿耳門':['🌊','台江內海的出入口，傳說鄭成功的船隊趁漲潮從這裡開進台江，打敗了荷蘭人。'],
 '安平老街':['🏘️','台灣最早的街道之一，老房子、劍獅和蝦餅都是特色。'],
 '神農街':['🏮','保留清朝街屋的老街，晚上掛滿燈籠。'],
 '四草綠色隧道':['🛶','紅樹林的枝葉在水道上方交錯，坐竹筏就像穿過一條綠色隧道。'],
 '七股鹽山':['🧂','台南沿海曬鹽留下的白色鹽山，以前這一帶到處是鹽田。'],
 '醉翁亭':['🍶','歐陽脩當滁州太守時常去宴遊的亭子，寫下〈醉翁亭記〉：「醉翁之意不在酒，在乎山水之間也。」'],
 '琅琊山':['⛰️','滁州西南的名山，〈醉翁亭記〉開頭「環滁皆山也……蔚然而深秀者，琅琊也」。'],
 '釀泉':['💧','醉翁亭旁的泉水，〈醉翁亭記〉說「釀泉為酒，泉香而酒洌」。'],
 '琅琊寺':['🛕','琅琊山裡的古寺。'],
 '豐樂亭':['🏯','歐陽脩在滁州建的另一座亭子，還寫了〈豐樂亭記〉，希望百姓豐收安樂。'],
 '醒園':['🌳','醉翁亭旁的小園林，「醉」了之後再去「醒」一醒。'],
 '歸雲洞':['🕳️','琅琊山上的山洞，傳說雲霧會飄回洞裡。'],
 '西澗':['🌊','韋應物〈滁州西澗〉：「春潮帶雨晚來急，野渡無人舟自橫。」'],
 '清流關':['🏯','滁州西北的關口，地勢險要。'],
 '滁河':['🌊','流過滁州的河。'],
 '岱廟':['🏯','泰山腳下的大廟，古代帝王來泰山祭天時，會先在這裡舉行典禮。'],
 '紅門':['⛩️','登泰山步道的起點，從這裡開始一路往上爬。'],
 '中天門':['⛩️','登山步道的中點，也是纜車站，爬到這裡大約走了一半。'],
 '十八盤':['🧗','南天門下方最陡的一段石階，一千六百多級，爬起來腿都會發抖。'],
 '南天門':['⛩️','十八盤盡頭的紅色門樓，穿過它就到了山頂的天街。'],
 '天街':['🏮','南天門到山頂之間的一條街，像是開在天上的街道。'],
 '碧霞祠':['🛕','泰山頂上祭祀碧霞元君的廟，屋頂用銅瓦和鐵瓦，不怕山上的大風。'],
 '玉皇頂':['🏔️','泰山的最高峰，海拔一千五百多公尺，「會當凌絕頂，一覽眾山小」說的就是這裡。'],
 '日觀峰':['🌄','看日出的好地方，天氣好的時候可以看到雲海上升起的太陽。'],
 '經石峪':['📜','一大片石坪上刻著《金剛經》，每個字都比人的臉還大。'],
 '五大夫松':['🌲','相傳秦始皇上泰山遇到大雨，在松樹下躲雨，就封這棵樹為「五大夫」。'],
 '拱北石':['🪨','山頂一塊斜斜伸出去的大石頭，又叫「探海石」。'],
 '赤壁':['🪨','黃州城外江邊的紅色石壁，蘇軾在這裡寫下〈赤壁賦〉和〈念奴嬌・赤壁懷古〉（三國的赤壁之戰其實不在這裡）。'],
 '赤鼻磯':['🪨','黃州赤壁的另一個名字，因為石壁的形狀像鼻子。'],
 '臨皋亭':['🏠','蘇軾在黃州住過的地方，就在長江邊。'],
 '雪堂':['❄️','蘇軾在東坡蓋的房子，因為在下雪天完工，牆上畫滿雪景，所以叫「雪堂」。'],
 '快哉亭':['🌬️','張懷民在黃州江邊蓋的亭子，蘇軾取名「快哉」，弟弟蘇轍寫了〈黃州快哉亭記〉。'],
 '定惠院':['🛕','蘇軾剛到黃州時借住的寺院。'],
 '沙湖':['🌧️','蘇軾在去沙湖的路上遇到大雨，寫下〈定風波〉：「竹杖芒鞋輕勝馬，誰怕？一蓑煙雨任平生。」'],
 '安國寺':['🛕','蘇軾在黃州常去靜坐的寺院，還寫了〈黃州安國寺記〉。'],
 '東坡':['🌾','黃州城東的坡地，蘇軾在這裡開荒種田，從此自號「東坡居士」。'],
 '長江':['🌊','中國最長的河，「大江東去，浪淘盡，千古風流人物」。'],
 '黃岡':['🏘️','黃州一帶的地名。'],
 '樊口':['⛵','長江南岸的渡口，和黃州隔江相望。'],
});}catch(e){}

/* ---------- 地圖音樂 ---------- */
try{const SG=(id,s)=>{if(typeof SONGS==='object'&&!SONGS[id]){SONGS[id]=s;SONGS[id+'2']={...s,bpm:s.bpm+10};}};
 SG('map_fucheng',{bpm:112,lead:['square','triangle'],pad:'arp',ch:'C Am F G C Am F C',dr:'k.hsk.hs',mel:'E5 . G5 . A5 . G5 E5 | D5 . C5 . D5 - - . | E5 G5 A5 . C6 . A5 G5 | E5 - - - . . D5 . | C5 . D5 . E5 - G5 E5 | D5 . C5 . A4 - - . | C5 D5 E5 G5 A5 . G5 . | C5 - - - . . . .'});
 SG('map_chuzhou',{bpm:96,lead:['triangle','sine'],pad:'hold',dv:.5,ch:'F C Dm Bb F C Bb F',dr:'k...s...',mel:'F5 . A5 . C6 . A5 . | G5 . F5 . D5 - - . | F5 G5 A5 . C6 . D6 C6 | A5 - - - . . G5 . | F5 . G5 . A5 - G5 F5 | D5 . C5 . D5 - - . | F5 G5 A5 C6 A5 . G5 . | F5 - - - . . . .'});
 SG('map_huangzhou',{bpm:88,lead:['sine','triangle'],pad:'hold',dv:.45,ch:'Am Em F C Am Em F Am',dr:'k...s...',mel:'A4 . C5 . E5 . D5 C5 | B4 . G4 . A4 - - . | C5 D5 E5 . G5 . E5 D5 | C5 - - - . . B4 . | A4 . C5 . D5 - E5 D5 | C5 . B4 . G4 - - . | A4 C5 D5 E5 D5 . C5 . | A4 - - - . . . .'});
 SG('map_taishan',{bpm:100,lead:['square','triangle'],pad:'hold',dv:.5,ch:'D G A D Bm G A D',dr:'k.h.s.h.',mel:'D5 . F#5 . A5 - B5 A5 | G5 . F#5 . E5 - - . | D5 E5 F#5 . A5 . D6 B5 | A5 - - - . . F#5 . | G5 . A5 . B5 - A5 G5 | F#5 . E5 . D5 - - . | E5 F#5 A5 B5 A5 . E5 . | D5 - - - . . . .'});
 if(Array.isArray(SONG_LIST))SONG_LIST.push(['map_taishan','🏔️ 泰山曲']);
 if(Array.isArray(SONG_LIST))SONG_LIST.push(['map_fucheng','🏯 臺灣府城曲'],['map_chuzhou','🍶 滁州曲'],['map_huangzhou','🌙 黃州曲']);}catch(e){}

/* 遊戲說明用 */
try{window.MAPX=window.MAPX||{};Object.assign(MAPX,{
 fucheng:{cells:['chikan','anping','kongmiao'],ev:[['🌊','鹿耳門漲潮','每 4 回合漲潮一次，西邊的鹿耳門水道（捷徑）封住 2 回合，要繞外圈走。'],['👸','媽祖遶境','每 5 回合，媽祖的遶境隊伍沿著外圈前進 2 回合；隊伍所在的格子不能停，停到的人跟著隊伍往前走，還能沾福氣 +300 兩。']]},
 chuzhou:{cells:['zuiweng','niangquan','maiyou'],ev:[['🍶','太守宴','每 4 回合，歐陽太守在醉翁亭宴請百姓：全場生命 +1。']]},
 taishan:{cells:['nantian','fengshan','jueding'],ev:[['🧗','十八盤','登山步道中段最陡的一段，通過每格耗 2 步。'],['🌄','泰山日出','每 3 回合，站在登山步道上半段（或南天門、會當凌絕頂）的玩家看到日出：生命 +1、+1,000 兩。']]},
 huangzhou:{cells:['xuetang','chengtian','chibiyou'],ev:[['🌙','黃州入夜','每 4 回合入夜一次：只看得到自己身邊的格子，承天寺的獎勵加倍。']]},
});}catch(e){}
})();
