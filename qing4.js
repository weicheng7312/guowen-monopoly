/* ================= 清代四位隱藏人物：蒲松齡・紀昀（鬼怪組）／劉鶚・李寶嘉（官場組） ================= */
(function(){if(typeof CHARS==='undefined'||CHARS.find(c=>c.id==='pusongling'))return;
/* ---------- 頭像 ---------- */
const CAP=(c='#2b2b3a',k='#c0392b')=>`<path d="M21 45 Q20 15 50 13 Q80 15 79 45 Q50 35 21 45Z" fill="${c}"/><path d="M36 16 Q34 30 33 39 M50 13 V37 M64 16 Q66 30 67 39" stroke="rgba(255,255,255,.18)" stroke-width="1.6" fill="none"/><path d="M22 42 Q50 33 78 42" stroke="rgba(0,0,0,.35)" stroke-width="3.5" fill="none"/><circle cx="50" cy="12" r="4.2" fill="${k}"/><circle cx="48.8" cy="10.8" r="1.3" fill="rgba(255,255,255,.5)"/>`;
const FOXH=(x,y,s=1,op=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-9 -2 L-11 -14 L-3 -7Z M9 -2 L11 -14 L3 -7Z" fill="#f0a050"/><path d="M-8 -9 L-9 -12 L-5 -8Z M8 -9 L9 -12 L5 -8Z" fill="#ffd9b0"/><ellipse cx="0" cy="0" rx="10.5" ry="9" fill="#f0a050"/><path d="M-10 2 Q0 12 10 2 Q0 6 -10 2Z" fill="#fff4e4"/><path d="M-6 -1 q2 -2 4 0 M2 -1 q2 -2 4 0" stroke="#3a2010" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="0" cy="4" r="1.5" fill="#3a2010"/></g>`;
AV.pusongling=()=>person({skin:'#f3dcc4',hair:'#9a9a9a',
  brow:`<path d="M32 51 Q39 47 46 50 M54 50 Q61 47 68 51" stroke="#bdbdbd" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  eyes:calmEyes(61),mouth:'',
  beard:`<path d="M38 70 Q50 64 62 70 Q60 88 50 99 Q40 88 38 70Z" fill="#e6e6e6"/><path d="M40 70 Q45 66.5 50 69.5 Q55 66.5 60 70 Q55 70 50 72 Q45 70 40 70Z" fill="#cfcfcf"/><path d="M46 78 Q50 86 54 78" stroke="#c9c9c9" stroke-width="1.2" fill="none"/>`,
  hat:CAP('#2e3a2e','#c0392b'),
  front:`<g transform="translate(16 89)"><path d="M-9 -4 H9 Q8 6 0 7 Q-8 6 -9 -4Z" fill="#f4f1e8" stroke="#6b8f71" stroke-width="1.4"/><path d="M-8 -1 H8" stroke="#6b8f71" stroke-width="1"/><path d="M-3 -9 q2 -3 0 -5 M2 -9 q2 -3 0 -5" stroke="#bbb" stroke-width="1.2" fill="none"/></g>${FOXH(85,86,1)}`});
AV.jiyun=()=>person({hair:'#2b2320',
  brow:`<path d="M32 51 Q39 46.5 46 50 M54 50 Q61 46.5 68 51" stroke="#2b2320" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  eyes:happyEyes(61),mouth:`<path d="M44 74 Q50 79 56 74" stroke="#a0522d" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  beard:stache('#2b2320')+goatee('#2b2320',86),
  hat:`<path d="M25 43 Q25 18 50 16 Q75 18 75 43Z" fill="#c0392b"/>${[30,38,46,54,62,70].map(x=>`<path d="M50 17 L${x} 42" stroke="#e05a4a" stroke-width="1.4"/>`).join('')}<path d="M15 45 Q50 29 85 45 Q86 51 50 46 Q14 51 15 45Z" fill="#2b2320"/><circle cx="50" cy="14" r="5" fill="#1565c0" stroke="#ffd54a" stroke-width="1.4"/><path d="M53 17 Q74 18 90 33" stroke="#2e8b6e" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="89" cy="33" r="3.4" fill="#1565c0" stroke="#ffd54a" stroke-width="1.1"/>`,
  front:`<g transform="translate(84 90) rotate(25)"><rect x="-2" y="-13" width="4" height="18" rx="1.5" fill="#8d5a2b"/><path d="M-2 5 Q0 12 2 5Z" fill="#222"/></g>${FOXH(15,86,.95,.6)}<g fill="#bfe9ff" opacity=".7"><circle cx="8" cy="74" r="1.6"/><circle cx="23" cy="72" r="1.2"/></g>`});
AV.liue=()=>person({hair:'#2b2320',
  brow:`<path d="M32 52 Q39 48 46 51 M54 51 Q61 48 68 52" stroke="#2b2320" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  beard:stache('#3a2a20')+`<path d="M42 77 Q50 89 58 77 Q50 81 42 77Z" fill="#3a2a20"/>`,
  hat:`<path d="M20 46 Q17 17 50 14 Q83 17 80 46 Q50 37 20 46Z" fill="#6d4c41"/><path d="M28 24 Q50 18 72 24" stroke="#8d6e63" stroke-width="3" fill="none"/><path d="M21 43 Q50 34 79 43" stroke="#4e342e" stroke-width="4" fill="none"/>`,
  front:`<g transform="translate(84 87)"><circle r="8.5" fill="none" stroke="#d4a017" stroke-width="3"/><circle r="8.5" fill="none" stroke="#fff3b0" stroke-width="1" opacity=".7"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(8.5*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(8.5*Math.sin(a*Math.PI/180)).toFixed(1)}" r="2.2" fill="#f1c40f" stroke="#a67c00" stroke-width=".6"/>`).join('')}</g><g transform="translate(15 88)"><rect x="-9" y="-7" width="18" height="14" rx="2" fill="#8d6e63" stroke="#5d4037" stroke-width="1.2"/><path d="M-3 0 H3 M0 -3 V3" stroke="#e53935" stroke-width="2.2"/></g>`});
AV.libaojia=()=>person({hair:'#2b2320',
  brow:`<path d="M31 50 Q38 46 45 49.5 M55 48 Q62 44.5 69 49" stroke="#2b2320" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  mouth:`<path d="M43 73 Q51 79 58 71.5" stroke="#a0522d" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  beard:`<path d="M41 70 Q45 67.5 49 69.5 M51 69.5 Q55 67.5 59 70" stroke="#2b2320" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  hat:CAP('#1d1b22','#c0392b'),
  front:`<g fill="none" stroke="#3a2a20" stroke-width="2"><circle cx="39.5" cy="61" r="8"/><circle cx="60.5" cy="61" r="8"/><path d="M47.5 60 Q50 58.5 52.5 60 M31.5 59 L22 56 M68.5 59 L78 56"/></g><g fill="rgba(200,230,255,.25)"><circle cx="39.5" cy="61" r="7"/><circle cx="60.5" cy="61" r="7"/></g>
   <g transform="translate(84 88) rotate(-12)"><rect x="-11" y="-9" width="22" height="18" rx="1.5" fill="#f6f1e2" stroke="#8a7a5a" stroke-width="1"/><text x="0" y="1.5" font-size="8" text-anchor="middle" fill="#c0392b" font-weight="900" font-family="serif">報</text><path d="M-8 4.5 H8 M-8 6.8 H5" stroke="#999" stroke-width=".8"/></g>`});
/* ---------- 技能 ---------- */
SKILLS.huapi={name:'畫皮',icon:'🎭',desc:'披上指定玩家的「畫皮」：2 回合內，你要付的過路費和罰款都由他替你付',target:1};
SKILLS.wenguang={name:'胸中文光',icon:'✨',desc:'讀書人胸中文光，鬼神也敬三分：隨機請一位好神明附身到下一回合結束（請到財神爺當場先給一次錢），身上的負面效果全部消失'};
SKILLS.shuoshu={name:'明湖居聽書',icon:'🎶',desc:'白妞說書轟動全城！擲骰子，其他玩家全部被吸引到你身邊，每人付「點數 ×200」兩書錢給你'};
SKILLS.yanguo={name:'雁過拔毛',icon:'🪶',desc:'官場層層抽成：2 回合內，其他玩家每次收到錢都要被抽 20% 給你'};
try{Object.assign(SK_ALIAS,{huapi:'model',wenguang:'drink',shuoshu:'car',yanguo:'oil'});}catch(e){}
/* ---------- 人物 ---------- */
CHARS.push(
 {id:'pusongling',name:'蒲松齡',ttl:'聊齋先生',move:7,hp:16,money:11000,skill:3,sk:'huapi',hidden:'h8',intro:'清朝山東淄川人，號柳泉居士，人稱「聊齋先生」。十九歲考上秀才，之後卻屢試不第，一輩子當私塾老師。相傳他在柳泉邊擺茶攤，請路人講奇聞怪事，花了二十多年寫成短篇小說集《聊齋志異》，借狐鬼故事諷刺人間。'},
 {id:'jiyun',name:'紀昀',ttl:'閱微草堂主人',move:8,hp:18,money:16000,skill:3,sk:'wenguang',hidden:'h9',intro:'清朝直隸河間人，字曉嵐，就是大家熟悉的「紀曉嵐」。乾隆年間擔任《四庫全書》總纂官，帶領眾人整理古今典籍；晚年把聽來的狐鬼奇聞寫成《閱微草堂筆記》，一則一則都藏著做人的道理。'},
 {id:'liue',name:'劉鶚',ttl:'老殘',move:9,hp:20,money:13000,skill:2,sk:'shuoshu',hidden:'h10',intro:'清末江蘇丹徒人，字鐵雲。學過醫、治過黃河，也是最早收藏、研究甲骨文的人之一，編了第一本甲骨文著錄《鐵雲藏龜》。他寫的小說《老殘遊記》，主角老殘是搖著串鈴的走方郎中，書中「明湖居聽書」寫白妞說書，是有名的段落。'},
 {id:'libaojia',name:'李寶嘉',ttl:'南亭亭長',move:7,hp:14,money:12000,skill:4,sk:'yanguo',hidden:'h11',intro:'清末江蘇武進人，字伯元，號南亭亭長。在上海辦過《遊戲報》等小報，寫了長篇小說《官場現形記》，把晚清官員買官、貪污、層層剝削的醜態寫得活靈活現，是「晚清四大譴責小說」之一。'});
try{if(window.COS_API&&COS_API.COS)Object.assign(COS_API.COS,{
  pusongling:{dy:0,sty:'yuan',robe:'#5e6b58',edge:'#3e4a3a',belt:'#8a6a3a',plate:'#c9a04a',shoe:'#2a2a22',sl:'n',r:'scroll'},
  jiyun:{dy:0,sty:'yuan',robe:'#1f3a6b',edge:'#12264a',belt:'#c9a04a',plate:'#e0b25c',shoe:'#1a1a22',sl:'n',r:'scroll'},
  liue:{dy:0,sty:'yuan',robe:'#6d4c41',edge:'#4e342e',belt:'#8a5a2b',plate:'#c9a04a',shoe:'#2a1e18',sl:'n',r:'scroll'},
  libaojia:{dy:0,sty:'yuan',robe:'#3a2a4a',edge:'#241830',belt:'#8a2a3a',plate:'#c9a04a',shoe:'#1a1420',sl:'n',r:'scroll'}});}catch(e){}

const NEW=['huapi','wenguang','shuoshu','yanguo'];
const on=x=>x&&x.until>=G.round;
/* 畫皮：要付的過路費、罰款改由被披皮的人付 */
try{const _lose=lose;lose=function(p,amt,to){try{const h=p&&p.huapi;if(on(h)){const o=G.players[h.o];if(o&&o!==p&&o!==to&&!o.out){log(`🎭 ${p.name} 披著 ${o.name} 的畫皮，這筆錢由 ${o.name} 付`);try{fx(p,'🎭','#a35bff');}catch(_){}return _lose.call(this,o,amt,to);}}}catch(e){}return _lose.apply(this,arguments);};}catch(e){}
/* 雁過拔毛：其他人收到錢被抽 20% */
const tax=(o,v)=>{try{const Y=G&&G.yanguo;if(!on(Y)||!(v>0))return;const by=G.players[Y.by];if(!by||by===o||by.out||o.out)return;if(o.ygFree>=G.round)return;if(typeof skillSafe==='function'&&skillSafe(o))return;
  const c=Math.min(o.money,Math.floor(v*.2));if(c<=0)return;o.money-=c;by.money+=c;log(`🪶 雁過拔毛：${o.name} 被抽 ${fmt(c)} 兩給 ${by.name}`);try{fx(o,'🪶-'+fmt(c),'#a35bff');}catch(_){}}catch(e){}};
try{const _pay=pay;pay=function(p,amt,to){const v=_pay.apply(this,arguments);if(to&&v>0)tax(to,v);return v;};}catch(e){}
try{const _gain=gain;gain=function(p,amt){const v=_gain.apply(this,arguments);tax(p,v);return v;};}catch(e){}
/* 胸中文光：清除身上的負面效果 */
function cleanse(p){const L=[];
  if(p.rest>0){p.rest=0;L.push('休息');}if(p.stay>0){p.stay=0;L.push('停留原地');}if(p.noItem){p.noItem=0;L.push('不能用道具');}
  if(p.nextMod<0){p.nextMod=0;L.push('移動力下降');}if(p.halfNext){p.halfNext=0;L.push('移動力減半');}if(p.t&&p.t.blocked){p.t.blocked=false;L.push('封印');}
  if(p.god&&GODS[p.god.k]&&!GODS[p.god.k].good&&p.god.until>=G.round)L.push(GODS[p.god.k].n);
  try{if(p.scr&&p.scr.half45>=G.round){p.scr.half45=0;L.push('收入減半');}}catch(e){}
  G.players.forEach(o=>{if(o!==p&&on(o.huapi)&&o.huapi.o===p.idx){o.huapi.until=-1;L.push(`${o.name} 的畫皮`);}});
  if(on(G.yanguo)&&G.yanguo.by!==p.idx){p.ygFree=G.yanguo.until;L.push('雁過拔毛');}
  return L;}
/* 技能效果 */
try{const _as=applySkill;applySkill=function(p,t,ov){const K=ov&&ov.k||p.char.sk;if(!NEW.includes(K))return _as.apply(this,arguments);
  const sk=SKILLS[K];if(!(ov&&ov.free)){p.skill=Math.max(0,p.skill-1);p.t.skillUsed=true;}if(!(ov&&ov.burst)){try{sfx.skill();}catch(e){}try{skillBurst(sk.icon,p.color,sk.name,`${p.name} 發動技能`);}catch(e){}}
  log(`${sk.icon} ${p.name} 發動技能「${sk.name}」${t?`→ ${t.name}`:''}`);let res='';
  if(K==='huapi'){if(!t){res='沒有可以披皮的對象';}else{p.huapi={o:t.idx,until:G.round+1};res=`${p.name} 披上 ${t.name} 的畫皮：到第 ${G.round+1} 回合，${p.name} 要付的過路費和罰款都由 ${t.name} 付`;}}
  else if(K==='wenguang'){const L=cleanse(p);const ks=Object.keys(GODS).filter(k=>GODS[k].good);const k=ks[Math.floor(Math.random()*ks.length)];p.god={k,until:G.round+1};let cx='';if(k==='cai'){const v=rnd(5,30)*100;p.money+=v;try{fx(p,'🤑+'+fmt(v),'#1f9d55');sfx.coin();}catch(e){}log(`🤑 財神爺一降臨就先給 ${p.name} ${fmt(v)} 兩`);cx=`，當場先給 ${fmt(v)} 兩`;}try{sfx.heal();}catch(e){}
    res=`${GODS[k].i} ${GODS[k].n}附身到第 ${G.round+1} 回合結束（${GODS[k].d}）${cx}；${L.length?'清除了：'+L.join('、'):'身上沒有負面效果'}`;}
  else if(K==='shuoshu'){const d=(ov&&ov.d)||rnd(1,6),a=d*200;let sum=0;const M=[];
    G.players.forEach(o=>{if(o===p||o.out)return;if(typeof skillSafe==='function'&&skillSafe(o)){log(`💎 ${o.name} 有保護，不受影響`);return;}o.pos=p.pos;o.prev=p.prev;M.push(o.name);sum+=pay(o,a,p);});
    try{renderTokens();}catch(e){}if(sum)try{fx(p,'+'+fmt(sum),'#1f9d55');}catch(e){}
    res=`🎲 擲出 ${d}！${M.length?M.join('、')+' 被說書吸引過來':'沒有人被吸引'}，每人付 ${fmt(a)} 兩書錢，共收 ${fmt(sum)} 兩`;}
  else if(K==='yanguo'){G.yanguo={by:p.idx,until:G.round+1};res=`到第 ${G.round+1} 回合，其他玩家每次收到錢都要被抽 20% 給 ${p.name}`;}
  log(`${sk.icon} ${res}`);
  showEffect({icon:sk.icon,kind:'✨ 技能',title:`${p.name} 發動「${sk.name}」`,text:res,color:'#a35bff',user:p,target:t});renderAll();};}catch(e){console.error(e);}
/* 擲骰子的技能：先讓玩家按大骰子 */
try{const _sp=skillPrep;skillPrep=async function(p,k,depth){const pre=await _sp.apply(this,arguments);if(!pre)return pre;
  try{const D={veni:['🏛️ 我來我見我征服','每位玩家都要付「點數 × 200」兩給你'],shuoshu:['🎶 明湖居聽書','其他玩家被吸引過來，每人付「點數 × 200」兩']};
    /* 順序：先出現技能名字 → 再擲骰子 → 最後顯示效果 */
    const cp=k==='callig'&&pre.ov&&pre.ov.copy,roll=!depth&&(D[k]||(cp&&(pre.ov.copy.char.sk==='callig'||D[pre.ov.copy.char.sk])));
    if(roll){const sk=SKILLS[k];try{sfx.skill();}catch(e){}try{skillBurst(sk.icon,p.color,sk.name,`${p.name} 發動技能`);}catch(e){}pre.ov=pre.ov||{};pre.ov.burst=1;await sleep(1600);}
    if(D[k]&&!depth){pre.ov=pre.ov||{};pre.ov.d=await bigRoll(p,{title:D[k][0],sub:D[k][1]});}
    if(k==='callig'&&pre.ov&&pre.ov.copy){const ck=pre.ov.copy.char.sk;if(ck==='callig')pre.ov.d=await bigRoll(p,{title:'🖌️ 臨摹到王羲之自己的字',sub:'點數 × 500 兩'});else if(D[ck])pre.ov.d2=await bigRoll(p,{title:`🖌️ 臨摹「${SKILLS[ck].name}」`,sub:D[ck][1]});}}catch(e){console.error(e);}
  return pre;};}catch(e){}
/* 電腦：身上有負面效果時優先用胸中文光；雁過拔毛在前段用 */
try{const _ct=cpuTurn;cpuTurn=async function(p){let lock=false;try{if(p&&p.char.sk==='wenguang'&&p.skill>0&&!p.t.skillBlocked&&(p.rest>0||p.noItem||p.nextMod<0||p.halfNext||(p.god&&GODS[p.god.k]&&!GODS[p.god.k].good))){applySkill(p,null,null);await sleep(2200);lock=true;p.t.skillBlocked=true;}}catch(e){console.error(e);}try{return await _ct.apply(this,arguments);}finally{if(lock&&p.t)p.t.skillBlocked=false;}};}catch(e){}
})();
