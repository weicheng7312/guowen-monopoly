/* 國文大富翁・隊伍團體戰（房主總部＋房客報到＋分桌連線＋即時計分）
   房主：🌐 多人連線 →「🏫 開設隊伍團體戰」；房客：「🎫 加入團體戰」或掃 QR Code（?cup=比賽碼）
   每隊 4 人、8 種顏色；每桌 4 人來自不同隊伍；每桌名次 4／3／2／1 分加總成隊伍分數。 */
(function(){
'use strict';
const TEAMS=[['紅','#e74c3c','#fde3e0','🔴'],['藍','#3b82f6','#dde9fd','🔵'],['綠','#2e9b57','#dff2e6','🟢'],['黃','#e8b10a','#fdf3cf','🟡'],
  ['小熊','#8b5a2b','#efe2d4','🐻'],['草原','#7cb342','#e9f4dc','🌾'],['巨象','#78909c','#e6ebee','🐘'],['騎士','#1e3a8a','#dbe3f5','🛡️'],
  ['老鷹','#374151','#e3e5e8','🦅'],['獅子','#f07c1e','#fde9d6','🦁'],['飛龍','#c2185b','#f8dce7','🐉'],['靈猿','#14a3a3','#d6f2f2','🐒']];
const T_COLOR=[0,1,2,3],T_ANIMAL=[4,6,8,9,10,11];
const PTS=[4,3,2,1],TSIZE=4;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $c=s=>document.querySelector(s);
const C={role:null,L:null,code:null,cfg:null,opt:null,ros:new Map(),tables:[],tstat:{},start:0,end:0,ended:false,finalSent:false,
  me:null,myReg:null,myTable:null,myTeam:-1,lastMsg:0,std:null,saved:null,tpeer:{},inTable:false,lastRank:0,cfgMode:false};
window.CUP=C;

/* ---------- 樣式與畫面 ---------- */
const st=document.createElement('style');st.textContent=`
#cup .wrap,#cupS .wrap{max-width:980px;margin:0 auto;padding:12px}
.cupbox{background:#fdf6e8;border:3px solid #e3cfa6;border-radius:18px;padding:12px;margin-bottom:10px;color:#4a2a10}
.cupbox h3{margin:0 0 8px;font-size:18px}
.cuphd{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.cupcode{font-size:30px;font-weight:900;letter-spacing:6px;color:#7a3b12}
.cupqr img{width:120px;height:120px;border:3px solid #e3cfa6;border-radius:10px;background:#fff}
.cupros{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:5px;margin-top:6px}
.cupros div{background:#fff;border-radius:9px;padding:4px 8px;font-size:14px;display:flex;align-items:center;gap:5px}
.cupros div.bad{background:#fdeaea}
.cupdot{display:inline-block;width:11px;height:11px;border-radius:50%;flex:none}
.cupbars{display:grid;grid-template-columns:96px 1fr 46px;gap:5px 8px;align-items:center;font-size:15px}
.cupbar{height:18px;border-radius:9px;transition:width .6s}
.cuptbls{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
.cuptb{background:#fff;border:2px solid #e3cfa6;border-radius:12px;padding:6px 8px;font-size:14px}
.cuptb h4{margin:0 0 4px;font-size:15px;display:flex;justify-content:space-between}
.cuptb .pr{display:flex;align-items:center;gap:6px;padding:2px 0}
.cuptb .rk{width:18px;text-align:center;font-weight:900}
.cuptb .pt{margin-left:auto;background:#fff3d6;color:#7a4a0a;border-radius:8px;padding:0 6px;font-weight:800;font-size:13px}
.cupbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.cupteam{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.cupteam button{border:0;border-radius:12px;padding:8px 0;color:#fff;font:inherit;font-weight:800;font-size:14px;line-height:1.3;cursor:pointer;opacity:.6;transition:transform .15s}
.cupteam button b{display:block;font-size:22px}
.cupteam button.on{opacity:1;transform:scale(1.08);box-shadow:inset 0 0 0 3px #fff,0 0 0 4px #ffd27a}
.cupteam button:disabled{opacity:.2;cursor:default}
.cupteam.none button{opacity:1}
.cupmine{margin-top:10px;background:#fff;border:3px solid #ccc;border-radius:12px;padding:8px;text-align:center;font-size:17px;font-weight:900}
.cupin{width:100%;box-sizing:border-box;font:inherit;font-size:20px;padding:8px 12px;border-radius:12px;border:3px solid #e3cfa6;margin:4px 0 8px}
#cupBan{position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:9000;background:#fff;border:3px solid #999;border-radius:14px;padding:4px 12px;font-size:14px;font-weight:800;color:#4a2a10;box-shadow:0 3px 10px rgba(0,0,0,.2);display:none;white-space:nowrap;pointer-events:none}
#cupBan .chip{color:#fff;border-radius:9px;padding:1px 9px;margin-right:6px}
#cupFin{position:fixed;inset:0;z-index:99980;background:rgba(40,25,10,.75);display:none;align-items:center;justify-content:center}
#cupFin.on{display:flex}
#cupFin .box{background:#fffaf0;border:4px solid #c9a66b;border-radius:22px;padding:16px;max-width:520px;width:92vw;max-height:88vh;overflow:auto;text-align:center;color:#4a2a10}
.cuppod{display:flex;flex-direction:column;gap:6px;margin:10px 0;text-align:left}
.cuppod div{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:6px 10px;font-size:17px;font-weight:800}
`;document.head.appendChild(st);
const mkScreen=id=>{const s=document.createElement('section');s.id=id;s.className='screen';(document.querySelector('#title')||document.body).parentNode.appendChild(s);return s;};
const SC=mkScreen('cup'),SS=mkScreen('cupS');
const ban=document.createElement('div');ban.id='cupBan';document.body.appendChild(ban);
const fin=document.createElement('div');fin.id='cupFin';document.body.appendChild(fin);

const teamChip=t=>t>=0&&TEAMS[t]?`<span class="cupdot" style="background:${TEAMS[t][1]}"></span>`:'<span class="cupdot" style="background:#ccc"></span>';
const tName=t=>t>=0&&TEAMS[t]?TEAMS[t][3]+' '+TEAMS[t][0]+'隊':'未分隊';
const link=code=>{const q=new URLSearchParams(location.search).get('srv');return location.origin+location.pathname+'?cup='+code+(q?'&srv='+q:'');};
const qrImg=code=>{try{const q=qrcode(0,'M');q.addData(link(code));q.make();return q.createImgTag(4,4);}catch(e){return '';}};
const needWeb=()=>{if(window.PeerRoom)return false;localModal({title:'🏫 隊伍團體戰',html:'<div style="text-align:center;line-height:1.7">隊伍團體戰需要用網站版開啟：<br><b>weicheng7312.github.io/guowen-monopoly</b></div>',buttons:[{t:'知道了',v:1}]});return true;};

/* ================================================================
   房主端
   ================================================================ */
C.host=async function(){
  if(needWeb())return;
  MODE='mono';C.cfgMode=true;
  if(lineup.length<2)lineup=[{id:CHARS[0].id,cpu:false},{id:CHARS[1].id,cpu:true}];
  show('setup');renderSetup();setLabel();
  toast('🏫 先設定團體戰的地圖、回合、難度，再按下方「🏫 開設團體戰」',3200);
};
function setLabel(){const b=$c('#startGame');if(!b)return;if(C.cfgMode){if(!b.dataset.cupOld)b.dataset.cupOld=b.innerHTML;b.innerHTML='🏫 開設團體戰';}else if(b.dataset.cupOld){b.innerHTML=b.dataset.cupOld;delete b.dataset.cupOld;}}
try{const _show=show;show=function(id){if(id!=='setup'&&C.cfgMode){C.cfgMode=false;setLabel();}const r=_show.apply(this,arguments);
  try{ban.style.display=(C.role==='student'&&C.inTable&&(id==='game'||id==='over'||id==='home'))?'block':'none';}catch(e){}return r;};}catch(e){}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#startGame');if(!b||!C.cfgMode)return;
  e.preventDefault();e.stopImmediatePropagation();C.cfgMode=false;setLabel();
  C.cfg=JSON.parse(JSON.stringify(setup));
  const ok=await optModal();if(!ok){show('setup');return;}
  openLobby();},true);

async function optModal(){
  const R=(n,arr,def)=>arr.map(([v,t])=>`<label style="display:inline-flex;align-items:center;gap:4px;margin:3px 8px 3px 0;font-size:16px"><input type="radio" name="${n}" value="${v}" ${v===def?'checked':''}>${t}</label>`).join('');
  const v=await localModal({title:'🏫 團體戰設定',cls:'wide',html:`<div style="text-align:left;line-height:1.6">
    <div style="margin:6px 0"><b>⏱️ 時間上限</b>（回合或時間先到先結束，並輪完這一輪）<br>${R('cupT',[['0','不限'],['15','15 分'],['20','20 分'],['25','25 分'],['30','30 分']],'20')}</div>
    <div style="margin:6px 0"><b>⚖️ 角色能力</b><br>${R('cupF',[['1','公平數值（資金、生命、骰子、技能次數都一樣，保留專屬技能）'],['0','原始數值']],'1')}</div>
    <div style="margin:6px 0"><b>🔒 隱藏人物</b><br>${R('cupH',[['1','全部開放'],['0','關閉（只能選一般角色）']],'1')}</div>
    <div style="margin:6px 0"><b>🗺️ 隱藏地圖</b>（各桌自選、隨機地圖時）<br>${R('cupHM',[['1','全部開放'],['0','關閉（只用一般地圖）']],'1')}</div>
    <div style="margin:6px 0"><b>📜 書卷</b>（停在文庫抽書卷）<br>${R('cupSc',[['1','全部書卷都抽得到'],['0','依各桌桌長這台已解鎖的書卷']],'1')}</div>
    <div style="margin:6px 0"><b>🚩 開放的隊伍</b>（每隊最多 ${TSIZE} 人）<br>${R('cupTm',[['auto','依人數自動（每 4 人開 1 隊）'],['color','只用顏色隊'],['animal','只用動物隊'],['manual','手動勾選']],'auto')}
      <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">${TEAMS.map((t,i)=>`<label style="background:${t[1]};color:#fff;border-radius:9px;padding:2px 8px;font-size:13px;display:inline-flex;align-items:center;gap:3px"><input type="checkbox" name="cupTk" value="${i}" ${i<8?'checked':''}>${t[3]} ${t[0]}</label>`).join('')}</div>
      <small style="opacity:.7">勾選只在「手動勾選」時使用</small></div>
    <div style="margin:6px 0"><b>🗺️ 地圖</b><br>${R('cupM',[['0','房主統一（'+esc(mapLab())+'）'],['1','各桌桌長 30 秒內自選']],'0')}</div>
    <div style="font-size:13px;opacity:.75">暗號、秘技卡在團體戰中都不能使用。</div></div>`,buttons:[{t:'✅ 開設',v:'ok',cls:'green'},{t:'取消',v:'x',cls:'sec'}]});
  if(v!=='ok')return false;
  const g=n=>(document.querySelector(`#mbox input[name="${n}"]:checked`)||{}).value;
  const tm=g('cupTm')||'auto';let teams=tm;if(tm==='manual'){teams=[...document.querySelectorAll('#mbox input[name="cupTk"]:checked')].map(x=>+x.value);if(teams.length<2)teams='auto';}
  C.opt={time:+g('cupT')||0,fair:g('cupF')!=='0',hidden:g('cupH')!=='0',hmap:g('cupHM')!=='0',scrAll:g('cupSc')!=='0',tmap:g('cupM')==='1',teams};return true;
}

async function openLobby(){
  const code=String(rnd(1000,9999));
  try{C.L=await window.PeerRoom.join('cup-'+code,'host',{max:60});}catch(e){await localModal({title:'😢 開設失敗',html:`<div style="text-align:center">${esc(e&&e.message||'請稍後再試')}</div>`,buttons:[{t:'知道了',v:1}]});return;}
  C.role='teacher';C.code=code;C.ros.clear();C.tables=[];C.tstat={};C.start=0;C.end=0;C.ended=false;C.finalSent=false;try{localStorage.removeItem(HKEY);}catch(e){}
  C.L.on('cup',m=>{try{tMsg(m.data||{},m.peer);}catch(err){console.error(err);}});
  C.L.onPeers(ch=>{ch.left.forEach(lp=>{const r=C.ros.get(lp.peer);if(r)r.ok=false;});tRender();});
  clearInterval(C.tick);C.tick=setInterval(tTick,1000);
  show('cup');tRender();sfx&&sfx.good&&sfx.good();
}
/* 團體戰開放的隱藏人物：全部（不看房主這台解鎖了哪些） */
function allUnlock(){const u={};if(C.opt.hidden)CHARS.forEach(c=>{if(c.hidden)u[c.hidden]=true;});return u;}
function tSend(d){if(C.L)C.L.emit('cup',d).catch(()=>{});}
/* ---------- 房主：自動記錄，不小心離開或重新整理也能回到總部 ---------- */
const HKEY='gwCupHost1',SKEY='gwCupMe1',FRESH=5*3600e3;
/* 報到只要名字：每台裝置自動一個看不到的代號（分辨同名、斷線回來接回自己） */
function devId(){try{let v=localStorage.getItem('gwCupDev');if(!/^[a-z0-9]{4}$/.test(v||'')){v=Math.random().toString(36).slice(2,6).padEnd(4,'0');localStorage.setItem('gwCupDev',v);}return v;}catch(e){return 'x'+Math.floor(Math.random()*900+100);}}
const lastName=()=>{try{return localStorage.getItem('gwCupName')||'';}catch(e){return '';}};
function hSave(){if(C.role!=='teacher'||!C.code)return;try{localStorage.setItem(HKEY,JSON.stringify({code:C.code,cfg:C.cfg,opt:C.opt,ros:[...C.ros.values()].map(r=>({...r,ok:false})),tables:C.tables,tstat:C.tstat,start:C.start,end:C.end,ended:C.ended,finalSent:C.finalSent,t:Date.now()}));}catch(e){}}
function hLoad(){try{const d=JSON.parse(localStorage.getItem(HKEY)||'null');return d&&Date.now()-d.t<FRESH?d:null;}catch(e){return null;}}
C.hostResume=async function(){const d=hLoad();if(!d){toast('找不到團體戰紀錄');rbUpdate();return;}if(needWeb())return;
  let L=null,err=null;for(let i=0;i<6&&!L;i++){try{L=await window.PeerRoom.join('cup-'+d.code,'host',{max:60});}catch(e){err=e;await sleep(2500);}}
  if(!L){await localModal({title:'😢 回不到總部',html:`<div style="text-align:center;line-height:1.7">${esc(err&&err.message||'請稍後再試')}<br><small>如果剛剛才關掉，等 10 秒再按一次</small></div>`,buttons:[{t:'知道了',v:1}]});return;}
  C.L=L;C.role='teacher';C.code=d.code;C.cfg=d.cfg;C.opt=d.opt;C.ros=new Map((d.ros||[]).map(r=>[r.peer,r]));C.tables=d.tables||[];C.tstat=d.tstat||{};C.start=d.start||0;C.end=d.end||0;C.ended=!!d.ended;C.finalSent=!!d.finalSent;
  C.L.on('cup',m=>{try{tMsg(m.data||{},m.peer);}catch(err){console.error(err);}});
  C.L.onPeers(ch=>{ch.left.forEach(lp=>{const r=C.ros.get(lp.peer);if(r)r.ok=false;});tRender();});
  clearInterval(C.tick);C.tick=setInterval(tTick,1000);show('cup');tRender();toast('🏫 回到團體戰總部！房客會在幾秒內自動重新連上',3000);rbUpdate();};
function tMsg(m,peer){
  if(m.t==='reg'){const seat=String(m.seat||'').slice(0,4),name=String(m.name||'').slice(0,10);let team=Number.isInteger(m.team)&&m.team>=0&&m.team<TEAMS.length&&openTeams(C.ros.size+1).includes(m.team)?m.team:-1;
    [...C.ros.values()].forEach(r=>{if(r.peer!==peer&&String(r.seat)===seat&&r.name===name)C.ros.delete(r.peer);});
    const old=C.ros.get(peer);if(team>=0&&(!old||old.team!==team)&&countTeam(team,peer)>=TSIZE){team=old?old.team:-1;tSend({t:'msg',to:peer,a:`${TEAMS[m.team][0]}隊已經滿 ${TSIZE} 人了，請換一隊`});}
    C.ros.set(peer,{peer,seat,name,team,ok:true,last:Date.now(),rtt:old?old.rtt:null});
    if(C.start){const tb=C.tables.find(t=>t.players.some(p=>String(p.seat)===seat&&p.name===name));if(tb){const pl=tb.players.find(p=>String(p.seat)===seat&&p.name===name);if(pl.peer!==peer){if(tb.host===pl.peer)tb.host=peer;pl.peer=peer;}const r=C.ros.get(peer);if(r)r.team=pl.team;
      const unlock=allUnlock();tSend({t:'go',to:peer,re:1,code:C.code,tables:C.tables,cfg:C.cfg,opt:C.opt,unlock});}}
    tRender();tRos();hSave();return;}
  if(m.t==='pong'){const r=C.ros.get(peer);if(r){r.ok=true;r.last=Date.now();r.rtt=Date.now()-(+m.ts||Date.now());}return;}
  if(m.t==='tbl'){if(!Number.isInteger(m.k))return;C.tstat[m.k]={mn:typeof m.mn==='string'?m.mn.slice(0,12):'',r:m.r,rs:m.rs,over:!!m.over,P:Array.isArray(m.P)?m.P.slice(0,6):[],at:Date.now()};tRender();
    if(C.tables.length&&C.tables.every(t=>C.tstat[t.k]&&C.tstat[t.k].over)&&!C.finalSent)setTimeout(tFinal,1500);return;}
}
function openTeams(n){const o=C.opt||{};if(Array.isArray(o.teams)&&o.teams.length)return o.teams.slice();if(o.teams==='color')return T_COLOR.slice();if(o.teams==='animal')return T_ANIMAL.slice();
  const N=n!=null?n:C.ros.size;const k=Math.max(4,Math.min(TEAMS.length,Math.ceil((N+1)/TSIZE)));return TEAMS.map((_,i)=>i).slice(0,k);}
const countTeam=(t,except)=>[...C.ros.values()].filter(r=>r.team===t&&r.peer!==except).length;
function tRos(){const counts=TEAMS.map((_,i)=>countTeam(i));tSend({t:'ros',counts,open:openTeams(),list:[...C.ros.values()].map(r=>({peer:r.peer,seat:r.seat,name:r.name,team:r.team})),started:!!C.start});}
function tTick(){
  if(!C.L||C.role!=='teacher')return;const now=Date.now();
  tSend({t:'ping',ts:now});
  C.ros.forEach(r=>{if(now-r.last>9000)r.ok=false;});
  if(now%3000<1000)tRos();
  if(now%5000<1000)hSave();
  if(C.start){tSend({t:'std',S:scores().teams.map(x=>({i:x.i,p:x.p,rank:x.rank}))});
    if(C.end&&now>=C.end&&!C.ended){C.ended=true;tSend({t:'end'});toast('⏰ 時間到！各桌輪完這一輪後結算',3000);}}
  tRender(true);
}
/* 自動分隊：已報到的人隨機分成每隊 4 人 */
function autoTeams(){const L=shuffle([...C.ros.values()]);const N=L.length,op=openTeams(Math.max(0,N-1)),n=Math.max(1,Math.min(op.length,Math.max(Math.min(4,N),Math.ceil(N/TSIZE))));L.forEach((r,i)=>r.team=op[i%n]);tRender();tRos();toast(`🔀 已分成 ${n} 隊`);}
/* 自動排桌：每桌最多 4 人，同一桌的人來自不同隊伍 */
function autoTables(){
  const L=[...C.ros.values()];if(L.some(r=>r.team<0)){const cap=Math.min(TSIZE,Math.ceil(L.length/4)),op=openTeams(Math.max(0,L.length-1));const un=L.filter(r=>r.team<0);un.forEach(r=>{let best=-1,bc=-1;op.forEach(i=>{const c=countTeam(i);if(c>0&&c<cap&&c>bc){bc=c;best=i;}});if(best<0)best=op.find(i=>countTeam(i)===0);if(best==null||best<0)best=op.reduce((a,b)=>countTeam(a)<=countTeam(b)?a:b);r.team=best;});}
  const N=L.length;if(N<2){toast('至少要 2 位房客報到');return false;}
  const nT=Math.ceil(N/4),base=Math.floor(N/nT),extra=N%nT;
  const Q={};L.forEach(r=>{(Q[r.team]=Q[r.team]||[]).push(r);});Object.values(Q).forEach(a=>shuffle(a));
  const tables=[];
  for(let t=0;t<nT;t++){const want=base+(t<extra?1:0),pl=[];
    const ks=Object.keys(Q).filter(k=>Q[k].length).sort((a,b)=>Q[b].length-Q[a].length);
    for(const k of ks){if(pl.length>=want)break;pl.push(Q[k].shift());}
    while(pl.length<want){const k=Object.keys(Q).find(k=>Q[k].length);if(!k)break;pl.push(Q[k].shift());}
    tables.push({k:t,players:pl.map(r=>({peer:r.peer,seat:r.seat,name:r.name,team:r.team}))});}
  Object.keys(Q).forEach(k=>{while(Q[k].length){const r=Q[k].shift();const tb=tables.reduce((a,b)=>a.players.length<=b.players.length?a:b);tb.players.push({peer:r.peer,seat:r.seat,name:r.name,team:r.team});}});
  tables.forEach(t=>{const ok=t.players.filter(p=>(C.ros.get(p.peer)||{}).ok);t.host=(ok[0]||t.players[0]).peer;});
  C.tables=tables;tRender();hSave();toast(`🪑 已排成 ${nT} 桌`);return true;
}
function tStart(){
  if(C.start){toast('已經開始了');return;}
  if(!C.tables.length&&!autoTables())return;
  const unlock=allUnlock();
  tSend({t:'go',code:C.code,tables:C.tables,cfg:C.cfg,opt:C.opt,unlock});
  C.start=Date.now();C.end=C.opt.time?C.start+C.opt.time*60000:0;tRender();hSave();toast('▶ 全部開始！');
}
function scores(){
  const tp={},mem={};TEAMS.forEach((_,i)=>{tp[i]=0;mem[i]=0;});
  C.tables.forEach(t=>t.players.forEach(p=>{if(p.team>=0)mem[p.team]++;}));
  const per={};
  Object.entries(C.tstat).forEach(([k,s])=>{const P=s.P.slice().sort((a,b)=>b.tot-a.tot);per[k]=P.map((p,i)=>({...p,rank:i+1,pts:p.seat==null?0:PTS[i]||0}));
    per[k].forEach(p=>{if(p.seat!=null&&p.team>=0)tp[p.team]+=p.pts;});});
  const mx=Math.max(1,...Object.values(mem));
  const teams=TEAMS.map((_,i)=>({i,raw:tp[i],m:mem[i],p:mem[i]&&mem[i]<mx?Math.round(tp[i]/mem[i]*mx*10)/10:tp[i]})).filter(x=>x.m>0).sort((a,b)=>b.p-a.p);
  teams.forEach((x,j)=>x.rank=teams.findIndex(y=>y.p===x.p)+1);
  return {teams,per,mx};
}
function tRender(soft){
  if(C.role!=='teacher')return;if(soft&&!$c('#cup.on'))return;
  const L=[...C.ros.values()];const okN=L.filter(r=>r.ok).length;
  const S=scores(),top=Math.max(1,...S.teams.map(x=>x.p));
  const left=C.end?Math.max(0,Math.ceil((C.end-Date.now())/1000)):null;
  const tm=left!=null?`<span style="background:#2e8b57;color:#fff;border-radius:10px;padding:3px 10px;font-weight:800">⏱️ 剩 ${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}</span>`:'';
  const head=`<div class="cupbox"><div class="cuphd"><div class="cupqr">${qrImg(C.code)}</div><div><div style="font-size:15px">🏫 隊伍團體戰・比賽碼</div><div class="cupcode">${C.code}</div>
    <div style="font-size:13px;opacity:.8">${C.opt.tmap?'🗺️ 各桌自選（預設 '+esc(mapLab())+'）':esc(mapLab())}・${C.cfg.rounds} 回合${C.opt.time?`・上限 ${C.opt.time} 分`:''}・${C.opt.fair?'公平數值':'原始數值'}・隱藏人物${C.opt.hidden?'開放':'關閉'}・隱藏地圖${C.opt.hmap!==false?'開放':'關閉'}・書卷${C.opt.scrAll!==false?'全開':'依桌長'}・三國事件${C.cfg.ev&&C.cfg.ev.sg?'開':'關'}</div>
    <div style="font-size:13px;opacity:.8">房客用平板掃 QR Code，或按「🌐 多人連線 → 🎫 加入團體戰」輸入比賽碼</div></div><div style="margin-left:auto">${tm}</div></div></div>`;
  const ros=!C.start?`<div class="cupbox"><h3>📋 報到名單　<small style="font-weight:normal">已報到 ${L.length} 人・🟢 ${okN}　🔴 ${L.length-okN}</small></h3>
    <div class="cupros">${L.map(r=>`<div class="${r.ok?'':'bad'}">${r.ok?'🟢':'🔴'} ${teamChip(r.team)} ${esc(r.name)}</div>`).join('')||'<span style="opacity:.6">等待房客報到…</span>'}</div>
    ${L.length-okN?'<div style="font-size:13px;color:#a32d2d;margin-top:6px">🔴 連不上的房客請檢查網路，或改用 4G 後重新報到</div>':''}
    <div style="font-size:13px;margin-top:6px">隊伍人數：${openTeams().map(i=>`${TEAMS[i][3]}${TEAMS[i][0]} ${countTeam(i)}`).join('　')}</div></div>`:'';
  const tbl=C.tables.length?`<div class="cupbox"><h3>🎲 各桌${C.start?'即時戰況':'座位'}</h3><div class="cuptbls">${C.tables.map(t=>{const s=C.tstat[t.k],per=S.per[t.k];
      const rows=per?per.map(p=>`<div class="pr"><span class="rk">${p.rank}</span>${p.seat==null?'<span class="cupdot" style="background:#aaa"></span>🤖 電腦':`${teamChip(p.team)}${esc(p.name)}`}<span class="pt" ${p.seat==null?'style="background:#eee;color:#888"':''}>${p.seat==null?'不計':'+'+p.pts}</span></div><div style="font-size:12px;opacity:.65;margin:-2px 0 2px 24px">💰 ${fmt(p.tot)}</div>`).join('')
        :t.players.map(p=>`<div class="pr">${teamChip(p.team)}${esc(p.name)}${p.peer===t.host?' <small>🏠桌長</small>':''}</div>`).join('');
      return `<div class="cuptb"><h4><span>第 ${t.k+1} 桌${s&&s.mn?` <small style="font-weight:normal;opacity:.75">🗺️ ${esc(s.mn)}</small>`:''}</span><span style="font-weight:normal;opacity:.7;font-size:13px">${s?(s.over?'🏁 結束':`第 ${s.r}／${s.rs} 回合`):C.start?'準備中…':''}</span></h4>${rows}</div>`;}).join('')}</div></div>`:'';
  const bars=C.start?`<div class="cupbox"><h3>🏆 隊伍總分 <small style="font-weight:normal">每桌名次 4／3／2／1 分加總${S.teams.some(x=>x.m<S.mx)?`；不滿 ${S.mx} 人的隊伍以平均分 ×${S.mx} 計算`:''}</small></h3>
    <div class="cupbars">${S.teams.map(x=>`<span>${x.rank<=3?['🥇','🥈','🥉'][x.rank-1]:x.rank} ${TEAMS[x.i][3]} ${TEAMS[x.i][0]}隊</span><div class="cupbar" style="background:${TEAMS[x.i][1]};width:${Math.max(4,x.p/top*100)}%"></div><b>${x.p}</b>`).join('')}</div></div>`:'';
  const btns=`<div class="cupbox"><div class="cupbtns">${!C.start?`<button class="btn sec" data-cup="team">🔀 自動分隊</button><button class="btn sec" data-cup="tbl">🪑 自動排桌</button><button class="btn green" data-cup="go">▶ 全部開始</button>`
    :`<button class="btn sec" data-cup="end">🏁 全部結算</button><button class="btn" data-cup="fin">🏆 公布成績</button><button class="btn sec" data-cup="csv">📥 匯出成績</button>`}<button class="btn sec" data-cup="away" style="margin-left:auto">↩️ 暫時離開</button><button class="btn sec" data-cup="quit">🚪 結束團體戰</button></div></div>`;
  const sy=window.scrollY;SC.innerHTML=`<div class="wrap">${head}${bars}${ros}${tbl}${btns}</div>`;if(soft)window.scrollTo(0,sy);
}
SC.addEventListener('click',async e=>{const b=e.target.closest('[data-cup]');if(!b)return;const k=b.dataset.cup;try{sfx.click();}catch(_){}
  if(k==='team'){if([...C.ros.values()].some(r=>r.team>=0)){const v=await localModal({title:'🔀 自動分隊',html:'<div style="text-align:center">會重新分配所有人的隊伍（房客自己選的會被取代），確定嗎？</div>',buttons:[{t:'確定',v:'y',cls:'green'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;}autoTeams();}
  if(k==='tbl')autoTables();
  if(k==='go')tStart();
  if(k==='end'){if(!C.ended){C.ended=true;tSend({t:'end'});toast('🏁 已通知各桌：輪完這一輪就結算',3000);}}
  if(k==='fin')tFinal();
  if(k==='csv')csv();
  if(k==='away'){show('title');rbUpdate();toast('🏫 總部還開著，按標題畫面的「回到團體戰總部」就能回來',3000);return;}
  if(k==='quit'){const v=await localModal({title:'🚪 結束團體戰？',html:'<div style="text-align:center">房客的連線會中斷，成績記得先匯出。</div>',buttons:[{t:'結束',v:'y'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;tSend({t:'bye'});clearInterval(C.tick);try{await C.L.leave();}catch(_){}C.role=null;C.L=null;try{localStorage.removeItem(HKEY);}catch(e){}show('title');rbUpdate();}
});
function tFinal(){
  const S=scores();C.finalSent=true;
  let mvp=null;Object.values(S.per).forEach(P=>P.forEach(p=>{if(p.seat!=null&&(!mvp||p.tot>mvp.tot))mvp=p;}));
  tSend({t:'final',teams:S.teams.map(x=>({i:x.i,p:x.p,rank:x.rank})),mvp:mvp&&{name:mvp.name,team:mvp.team,tot:mvp.tot}});
  showFinal(S.teams,mvp,true);
}
function showFinal(teams,mvp,teacher){
  fin.innerHTML=`<div class="box"><div style="font-size:46px">🏆</div><div style="font-size:24px;font-weight:900;color:#7a3b12">隊伍團體戰結果</div>
    ${teams[0]?`<div style="font-size:20px;font-weight:900;margin:6px 0;color:${TEAMS[teams[0].i][1]}">🎉 恭喜 ${TEAMS[teams[0].i][0]}隊 獲得冠軍！</div>`:''}
    <div class="cuppod">${teams.map(x=>`<div style="border:3px solid ${TEAMS[x.i][1]}"><span style="width:34px;text-align:center">${x.rank<=3?['🥇','🥈','🥉'][x.rank-1]:x.rank}</span><span class="cupdot" style="width:16px;height:16px;background:${TEAMS[x.i][1]}"></span>${TEAMS[x.i][3]} ${TEAMS[x.i][0]}隊<span style="margin-left:auto">${x.p} 分</span></div>`).join('')}</div>
    ${mvp?`<div style="font-size:16px;margin:6px 0">⭐ 個人 MVP：${teamChip(mvp.team)} <b>${esc(mvp.name)}</b>（總資產 ${fmt(mvp.tot)} 兩）</div>`:''}
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">${teacher?'<button class="btn sec" data-f="close">關閉</button><button class="btn sec" data-f="csv">📥 匯出成績</button>':'<button class="btn" data-f="leave">🏠 回到標題</button>'}</div></div>`;
  fin.classList.add('on');try{sfx.gameEnd();}catch(e){}
  for(let i=0;i<30;i++){const c=document.createElement('div');c.className='confetti';c.textContent=pick(['🎉','⭐','🎊','🏆']);c.style.left=Math.random()*100+'vw';c.style.animationDuration=(2+Math.random()*3)+'s';c.style.animationDelay=Math.random()*2+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),6000);}
}
fin.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;fin.classList.remove('on');if(f==='csv')csv();if(f==='leave')sLeave(true);});
function csv(){
  const S=scores(),rows=[['名字','隊伍','桌次','名次','得分','總資產']];
  Object.entries(S.per).forEach(([k,P])=>P.forEach(p=>{if(p.seat!=null)rows.push([p.name,tName(p.team),+k+1,p.rank,p.pts,p.tot]);}));
  rows.push([]);rows.push(['隊伍','名次','隊伍分數','人數']);S.teams.forEach(x=>rows.push([TEAMS[x.i][0]+'隊',x.rank,x.p,x.m]));
  const txt='\ufeff'+rows.map(r=>r.map(v=>`"${String(v==null?'':v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv'}));a.download=`團體戰成績_${C.code}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
}

/* ================================================================
   房客端
   ================================================================ */
C.join=async function(code0,quiet){
  if(needWeb())return;
  let code=code0;
  if(!code){const v=await localModal({title:'🎫 加入團體戰',html:'<div style="text-align:center">輸入房主畫面上的 4 位數比賽碼<br><input id="cupCodeIn" maxlength="4" inputmode="numeric" style="font-size:28px;width:150px;text-align:center;letter-spacing:8px;margin-top:10px;border-radius:14px;border:3px solid var(--line);font-family:inherit"></div>',buttons:[{t:'加入',v:'ok',cls:'green'},{t:'取消',v:'x',cls:'sec'}]});
    code=(window.__cupCode||'').trim();if(v!=='ok')return;if(!/^\d{4}$/.test(code)){toast('比賽碼是 4 位數字喔');return;}}
  try{C.L=await window.PeerRoom.join('cup-'+code,'client');}catch(e){await localModal({title:'😢 連不上',html:`<div style="text-align:center">${esc(e&&e.message||'請確認比賽碼')}</div>`,buttons:[{t:'知道了',v:1}]});return;}
  C.role='student';C.code=code;if(!quiet){C.myReg=null;C.myTeam=-1;}C.lastMsg=Date.now();C.counts=TEAMS.map(()=>0);
  C.me=(C.L.peers().find(p=>p.isMe)||{}).peer;
  C.L.on('cup',m=>{try{sMsg(m.data||{},m.peer);}catch(err){console.error(err);}});
  C.L.onPeers(ch=>{if(!C.me){const me=ch.peers.find(p=>p.isMe);if(me)C.me=me.peer;}});
  clearInterval(C.stick);C.stick=setInterval(sTick,1000);
  if(quiet!=='bg'){show('cupS');sRender();}
};
document.addEventListener('input',e=>{if(e.target.id==='cupCodeIn')window.__cupCode=e.target.value;});
function sSend(d){if(C.L&&C.L.emitHost)C.L.emitHost('cup',d).catch(()=>{});}
function sSave(){if(C.role!=='student'||!C.code||!C.myReg)return;try{localStorage.setItem(SKEY,JSON.stringify({code:C.code,seat:C.myReg.seat,name:C.myReg.name,team:C.myTeam,k:C.myTable?C.myTable.k:null,host:!!C.isHost,t:Date.now()}));}catch(e){}}
function sLoad(){try{const d=JSON.parse(localStorage.getItem(SKEY)||'null');return d&&Date.now()-d.t<FRESH?d:null;}catch(e){return null;}}
/* 房客：重新整理或關掉後回到團體戰（自動用原本的名字報到；比賽已開始就回到原本那一桌） */
C.studentResume=async function(){const d=sLoad();if(!d){toast('找不到團體戰紀錄');rbUpdate();return;}
  if(!(await cupAlive(d.code))){const v=await localModal({title:'😢 找不到這場團體戰',html:`<div style="text-align:center;line-height:1.7">比賽 ${esc(d.code)} 可能已經結束了。<br>要清除紀錄嗎？清除後就不會再顯示「回到團體戰」。</div>`,buttons:[{t:'清除紀錄',v:'y',cls:'pink'},{t:'再試一次',v:'r',cls:'sec'}]});if(v==='y'){try{localStorage.removeItem(SKEY);}catch(_){}rbUpdate();return;}if(v==='r'){return C.studentResume();}return;}
  C.myReg={seat:d.seat,name:d.name,team:d.team};C.myTeam=d.team;await C.join(d.code,true);
  if(C.role==='student'){C.myReg={seat:d.seat,name:d.name,team:d.team};C.myTeam=d.team;C.ack=false;C.regAt=Date.now();sSend({t:'reg',...C.myReg,team:C.myTeam});sUpdate();toast('🎫 已用原本的名字重新報到',2400);}rbUpdate();};
/* 桌長回來（由 netback.js 重新開桌後呼叫）：接回團體戰大廳，繼續回報這一桌的分數 */
C.tableHostResume=async function(info){if(!info)return;
  C.myTable=info.table;C.isHost=true;C.inTable=true;C.myTeam=info.team;C.mySeat=info.seat;C.opt=info.opt||{};C.cfg=info.cfg||{};C.seatOf=info.seatOf||{};C.reported=false;C.myReg={seat:info.seat,name:info.name,team:info.team};
  if(C.role!=='student'||C.code!==info.code||!C.L){await C.join(info.code,'bg');}
  if(C.role==='student'){C.myReg={seat:info.seat,name:info.name,team:info.team};C.myTeam=info.team;sSend({t:'reg',...C.myReg,team:C.myTeam});sSave();}
  clearInterval(C.rep);C.rep=setInterval(hostReport,3000);hostReport();sBanner();};
/* 房客：按了離開、回到標題後，回到原本那一桌（離開期間電腦代打，回來接回自己的角色） */
C.tableBack=async function(){if(C.role!=='student'||!C.myTable)return;const tcode=C.code+'t'+C.myTable.k;
  if(C.isHost){toast('桌長離開後這一桌已經結束，沒辦法回去了');return;}
  let ok=false;for(let i=0;i<4&&!ok;i++){ok=await netOpen(tcode,'client');if(!ok)await sleep(1500);}
  if(!ok){toast('😢 連不上這一桌，可能桌長已經離開');return;}renderHome();show('home');toast(`🔄 回到第 ${C.myTable.k+1} 桌，正在接回你的角色…`,2600);rbUpdate();};
function sMsg(m){
  C.lastMsg=Date.now();if(m.to&&m.to!==C.me)return;
  if(m.t==='ping'){sSend({t:'pong',ts:m.ts});return;}
  if(m.t==='msg'){toast(String(m.a||'').slice(0,60),2600);return;}
  if(m.t==='ros'){C.counts=Array.isArray(m.counts)?m.counts:C.counts;if(Array.isArray(m.open))C.open=m.open;const me=(m.list||[]).find(r=>r.peer===C.me);C.ack=!!(me&&C.myReg&&me.name===C.myReg.name&&String(me.seat)===String(C.myReg.seat));if(me){C.myTeam=me.team;if(C.myReg)C.myReg.team=me.team;}if($c('#cupS.on'))sUpdate();return;}
  if(m.t==='go'){sGo(m);return;}
  if(m.t==='std'){C.std=m.S;sBanner();return;}
  if(m.t==='end'){if(C.isHost&&G&&G.players&&!G.over){G.rounds=Math.min(G.rounds,G.round);try{log('⏰ 房主宣布結算：這一輪結束後結算');}catch(e){}netSend({t:'fx',k:'toast',a:'⏰ 房主宣布結算：這一輪結束後結算'});}toast('⏰ 房主宣布結算：這一輪結束後結算',3000);return;}
  if(m.t==='final'){C.over=true;try{localStorage.removeItem(SKEY);}catch(_){}showFinal(m.teams||[],m.mvp||null,false);return;}
  if(m.t==='bye'){C.over=true;try{localStorage.removeItem(SKEY);}catch(_){}toast('🏫 房主結束了團體戰');if(!C.inTable)sLeave(true);return;}/* 比賽結束了，標題畫面不再顯示「回到團體戰」 */
}
async function lobbyRejoin(){if(C.lobbyRe||!C.code)return;C.lobbyRe=true;try{try{await C.L.leave();}catch(e){}const L=await window.PeerRoom.join('cup-'+C.code,'client');C.L=L;C.me=(L.peers().find(p=>p.isMe)||{}).peer;L.on('cup',m=>{try{sMsg(m.data||{},m.peer);}catch(err){}});L.onPeers(ch=>{if(!C.me){const me=ch.peers.find(p=>p.isMe);if(me)C.me=me.peer;}});C.lastMsg=Date.now();C.ack=false;if(C.myReg&&!C.inTable)sSend({t:'reg',...C.myReg,team:C.myTeam});}catch(e){}C.lobbyRe=false;}
function sTick(){if(C.role!=='student')return;if(Date.now()-C.lastMsg>12000&&!C.lobbyRe){C.lastMsg=Date.now();lobbyRejoin();}if(C.myReg&&!C.ack&&!C.inTable&&Date.now()-(C.regAt||0)>2500){C.regAt=Date.now();sSend({t:'reg',...C.myReg,team:C.myTeam});}const ok=Date.now()-C.lastMsg<6000;const e=$c('#cupConn');if(e)e.innerHTML=ok?'🟢 已連上房主':'🔴 連線中斷，請檢查網路';if(C.inTable)sWatch();}
function teamBtns(){const T=C.myTeam,op=C.open||TEAMS.map((_,i)=>i).slice(0,8);return op.map(i=>{const t=TEAMS[i];if(!t)return '';const n=C.counts[i]||0,mine=T===i,full=n>=TSIZE&&!mine;return `<button style="background:${t[1]}" data-tm="${i}" class="${mine?'on':''}" ${full?'disabled':''}><b>${t[3]}</b>${t[0]}隊 (${n})${mine?' ✔':full?' 滿':''}</button>`;}).join('');}
function mineBox(){const t=TEAMS[C.myTeam];return t?`<div class="cupmine" style="border-color:${t[1]};color:${t[1]}">你選的是：${t[3]} ${t[0]}隊</div>`:'<div class="cupmine" style="color:#8a6a4a;font-size:14px;font-weight:700">還沒選隊伍（也可以等房主自動分隊）</div>';}
function regInfo(){const T=C.myTeam;return C.myReg?`${teamChip(T)} ${esc(C.myReg.name)}・${tName(T)}<br><small style="opacity:.7">等待房主分桌、開始比賽…</small>`:'';}
function sRender(){
  const r=C.myReg||{};
  SS.innerHTML=`<div class="wrap" style="max-width:520px"><div class="cupbox"><div style="text-align:center;font-size:22px;font-weight:900">🎫 隊伍團體戰報到</div><div style="text-align:center;font-size:13px;opacity:.75;margin-bottom:8px">比賽碼 ${C.code}</div>
    <div>名字</div><input class="cupin" id="cupName" maxlength="10" autocomplete="off" value="${esc(r.name||lastName())}">
    <div style="margin:4px 0">選擇隊伍 <small style="opacity:.7">（括號為人數，滿 ${TSIZE} 人不能選；也可以等房主自動分隊）</small></div>
    <div class="cupteam ${C.myTeam<0?'none':''}" id="cupTeams">${teamBtns()}</div><div id="cupMine">${mineBox()}</div>
    <div id="cupConn" style="margin-top:10px;background:#e7f3e3;border-radius:10px;padding:6px 10px;font-size:14px">🟢 已連上房主</div>
    <button class="btn green" id="cupReg" style="width:100%;margin-top:10px">${C.myReg?'✅ 已報到（可修改後再按一次）':'✅ 報到'}</button>
    <div id="cupInfo" style="text-align:center;margin-top:8px;font-size:15px">${regInfo()}</div>
    <button class="btn sec" id="cupLeave" style="width:100%;margin-top:8px">離開</button></div></div>`;
}
/* 只更新隊伍按鈕與報到資訊，不重畫輸入框（避免打到一半的名字消失） */
function sUpdate(){const tb=$c('#cupTeams');if(!tb){sRender();return;}tb.innerHTML=teamBtns();tb.classList.toggle('none',C.myTeam<0);const mb=$c('#cupMine');if(mb)mb.innerHTML=mineBox();const inf=$c('#cupInfo');if(inf)inf.innerHTML=regInfo();const rb=$c('#cupReg');if(rb)rb.textContent=C.myReg?'✅ 已報到（可修改後再按一次）':'✅ 報到';}
SS.addEventListener('click',e=>{
  const t=e.target.closest('[data-tm]');if(t){C.myTeam=+t.dataset.tm;if(C.myReg){C.myReg={...C.myReg,seat:devId(),name:$c('#cupName').value.trim()||C.myReg.name};C.ack=false;sSend({t:'reg',...C.myReg,team:C.myTeam});}sUpdate();return;}
  if(e.target.closest('#cupReg')){const seat=devId(),name=$c('#cupName').value.trim();if(!name){toast('請輸入名字');return;}try{localStorage.setItem('gwCupName',name);}catch(_){}
    C.myReg={seat,name,team:C.myTeam};C.ack=false;C.regAt=Date.now();sSend({t:'reg',seat,name,team:C.myTeam});sSave();try{sfx.good();}catch(_){}sUpdate();return;}
  if(e.target.closest('#cupLeave'))sLeave(true);
});

/* ---------- 分桌開始 ---------- */
async function sGo(m){
  const tb=(m.tables||[]).find(t=>(t.players||[]).some(p=>p.peer===C.me));if(!tb){toast('沒有排到桌子，請找房主');return;}
  if(m.re&&C.inTable&&NET.role)return;
  C.myTable=tb;C.opt=m.opt||{};C.cfg=m.cfg||{};C.isHost=tb.host===C.me;C.inTable=true;C.tpeer={};C.lastRank=0;C.reported=false;
  const me=tb.players.find(p=>p.peer===C.me);C.myTeam=me.team;C.mySeat=me.seat;
  if(!C.saved)C.saved={setup:JSON.parse(JSON.stringify(setup)),unlock:{...UNLOCK},cheat:{...CHEAT},mode:MODE};sSave();
  Object.keys(CHEAT).forEach(k=>CHEAT[k]=false);
  CHARS.forEach(c=>{if(c.hidden)UNLOCK[c.hidden]=!!(C.opt.hidden&&m.unlock&&m.unlock[c.hidden]);});
  Object.values(MAPS).forEach(mp=>{if(mp.hidden)UNLOCK[mp.hidden]=C.opt.hmap!==false;});
  UNLOCK.sgev=!!(C.cfg.ev&&C.cfg.ev.sg);/* 三國事件照房主的事件設定，不看桌長這台有沒有輸入 0208 *//* 舊版房主沒有這個設定，就當作開放 */
  Object.assign(setup,C.cfg,{teams:[0,0,0,0]});MODE='mono';try{NET.nick=String(me.name||'').replace(/[<>&"'`]/g,'').slice(0,6);}catch(e){}
  const tcode=C.code+'t'+tb.k;
  toast(`🪑 你在第 ${tb.k+1} 桌${C.isHost?'（桌長）':''}`,2500);
  if(m.re){if(C.isHost){toast('😢 你是這一桌的桌長，桌長離開後這一桌已經結束，請找房主');return;}let ok=false;for(let i=0;i<4&&!ok;i++){ok=await netOpen(tcode,'client');if(!ok)await sleep(1500);}if(!ok){toast('😢 連不上這一桌，可能桌長已經離開');return;}renderHome();show('home');toast(`🔄 回到第 ${tb.k+1} 桌，正在接回你的角色…`,2600);sBanner();rbUpdate();return;}
  if(C.isHost){lineup=[];if(!(await netOpen(tcode,'host'))){toast('😢 開桌失敗，請找房主');return;}renderHome();show('home');hostPhase();}
  else{let ok=false;for(let i=0;i<6&&!ok;i++){await sleep(2000+i*500);ok=await netOpen(tcode,'client');}
    if(!ok){toast('😢 連不上同桌的桌長，請找房主');return;}lineup=[];renderHome();show('home');
    const hi=setInterval(()=>{if(!NET.role){clearInterval(hi);return;}if(NET.host){netSend({t:'cupid',seat:C.mySeat});clearInterval(hi);}},500);
    pickTimer(C.opt.tmap?50:20,'選角色');}
  sBanner();
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* 地圖顯示：房主選「隨機」時顯示隨機，開局後各桌顯示實際抽到的地圖 */
function mapLab(cf){cf=cf||C.cfg||{};return cf.mapRand?'🎲 隨機地圖':((MAPS[cf.map]||{}).name||'');}
function pickTimer(sec,lab){let n=sec;const b=document.createElement('div');b.id='cupPick';b.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:9001;background:#7a3b12;color:#fff;border-radius:14px;padding:6px 14px;font-size:16px;font-weight:800';document.body.appendChild(b);
  const f=()=>{b.textContent=`⏳ ${lab}：${n} 秒（同桌不能選一樣的角色）`;if(n--<=0||(G&&G.players)){clearInterval(t);b.remove();}};f();const t=setInterval(f,1000);}
if(typeof hostMsg==='function'){const _hm=hostMsg;hostMsg=function(m,peer){if(m&&m.t==='cupid'){C.tpeer[peer]=String(m.seat||'');return;}return _hm.apply(this,arguments);};}
async function hostPhase(){
  if(C.opt.tmap){const ks=Object.keys(MAPS).filter(k=>!MAPS[k].hidden||UNLOCK[MAPS[k].hidden]);let chosen=null;
    const tm=setTimeout(()=>{if(!chosen)closeModal();},30000);
    const v=await localModal({title:'🗺️ 選這一桌的地圖（30 秒）',cls:'wide',html:`<div class="qzpick" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${ks.map(k=>`<button class="btn sec" data-v="${k}">${esc(MAPS[k].name)}</button>`).join('')}</div>`,buttons:[{t:`用房主預設（${esc(mapLab(setup))}）`,v:'x',cls:'sec'}]});
    clearTimeout(tm);if(v&&MAPS[v]){chosen=v;setup.map=v;setup.mapRand=false;netSend({t:'fx',k:'toast',a:`🗺️ 這一桌的地圖：${MAPS[v].name}`});}}
  pickTimer(20,'選角色');
  const end=Date.now()+20000;
  while(Date.now()<end){await sleep(500);const need=C.myTable.players.length;const humans=lineup.filter(l=>!l.cpu).length;if(humans>=need&&Date.now()>end-17000)break;}
  hostLaunch();
}
function hostLaunch(){
  const T=C.myTable,used=new Set(lineup.map(l=>l.id));
  const free=()=>shuffle(CHARS.filter(c=>!used.has(c.id)&&(!c.hidden||UNLOCK[c.hidden]))).map(c=>c.id);
  if(!lineup.some(l=>!l.cpu&&!l.remote)){const id=free()[0];used.add(id);lineup.unshift({id,cpu:false});}
  Object.keys(C.tpeer).forEach(peer=>{if(!lineup.some(l=>l.remote===peer)&&lineup.length<4){const id=free()[0];used.add(id);lineup.push({id,cpu:false,remote:peer});}});
  while(lineup.length<4){const id=free()[0];used.add(id);lineup.push({id,cpu:true});}
  lineup=lineup.slice(0,4);
  C.seatOf={};lineup.forEach(l=>{if(!l.cpu)C.seatOf[l.id]=l.remote?C.tpeer[l.remote]:C.mySeat;});
  Object.keys(CHEAT).forEach(k=>CHEAT[k]=false);
  try{startGame();}catch(e){console.error(e);toast('😢 開局失敗');return;}
  const tmOf=seat=>{const p=T.players.find(x=>String(x.seat)===String(seat));return p?p.team:-1;};
  G.players.forEach(p=>{const seat=C.seatOf[p.char.id];p.cupSeat=seat==null?null:seat;p.cupTeam=seat==null?-1:tmOf(seat);
    const pl=T.players.find(x=>String(x.seat)===String(seat));if(pl){p.cupName=pl.name;p.nick=String(pl.name).replace(/[<>&"'`]/g,'').slice(0,6);}
    if(p.cupTeam>=0){p.color=TEAMS[p.cupTeam][1];p.light=TEAMS[p.cupTeam][2];}else if(p.cpu){p.color='#9aa0a6';p.light='#eceff1';}
    if(C.opt.fair){p.money=12000;p.hp=15;p.base.hp=15;p.skill=3;p.base.skill=3;p.move=8;}});
  try{renderAll();netInit();}catch(e){}
  clearInterval(C.rep);C.rep=setInterval(hostReport,3000);hostReport();
}
function hostReport(){
  if(!C.isHost||!G||!G.players||!C.L)return;
  const P=G.players.map(p=>({seat:p.cupSeat==null?null:p.cupSeat,name:p.cupName||p.name,team:p.cupTeam==null?-1:p.cupTeam,tot:total(p)}));
  C.L.emitHost('cup',{t:'tbl',k:C.myTable.k,mn:String((MAPS[G.key]||{}).name||'').slice(0,12),r:Math.min(G.round,G.rounds),rs:G.rounds,over:!!G.over,P}).catch(()=>{});
  if(G.over){if(C.reported)clearInterval(C.rep);C.reported=true;}
}
/* 自己名次變動提示＋上方隊伍戰況 */
function sWatch(){
  if(!G||!G.players||G.over)return;const mine=G.players.find(p=>typeof ctrlMine==='function'&&ctrlMine(p)&&!p.cpu);if(!mine)return;
  const r=G.players.slice().sort((a,b)=>total(b)-total(a)).indexOf(mine)+1;
  if(C.lastRank&&r<C.lastRank)toast(`⬆️ 你升到第 ${r} 名！幫${TEAMS[C.myTeam]?TEAMS[C.myTeam][0]+'隊':'隊伍'} +${PTS[r-1]} 分`,2200,true);
  C.lastRank=r;sBanner();
}
function sBanner(){
  if(C.role!=='student'||!C.inTable){ban.style.display='none';return;}
  const t=TEAMS[C.myTeam];if(!t)return;const S=C.std||[],me=S.find(x=>x.i===C.myTeam);
  ban.style.borderColor=t[1];
  ban.innerHTML=`<span class="chip" style="background:${t[1]}">${t[0]}隊</span>${me?`隊伍第 ${me.rank} 名・${me.p} 分`:'團體戰進行中'}${C.lastRank?`　｜　本桌第 ${C.lastRank} 名`:''}`;
  const id=(document.querySelector('.screen.on')||{}).id;ban.style.display=(id==='game'||id==='over'||id==='home')?'block':'none';
}
async function sLeave(full){
  clearInterval(C.rep);clearInterval(C.stick);
  if(NET.role){try{await netQuit(true);}catch(e){}}
  if(C.saved){Object.assign(setup,C.saved.setup);Object.keys(C.saved.unlock).forEach(k=>UNLOCK[k]=C.saved.unlock[k]);Object.assign(CHEAT,C.saved.cheat);MODE=C.saved.mode;C.saved=null;}
  if(full||C.over){try{await C.L&&C.L.leave();}catch(e){}C.L=null;C.role=null;C.over=false;try{localStorage.removeItem(SKEY);}catch(e){}}
  C.inTable=false;ban.style.display='none';show('title');rbUpdate();
}
/* 比賽還在嗎：試著連一下房主（連得到就馬上斷開） */
async function cupAlive(code){try{const L=await window.PeerRoom.join('cup-'+code,'client');try{await L.leave();}catch(_){}return true;}catch(e){return false;}}
/* ---------- 標題畫面的「回到團體戰」按鈕 ---------- */
const rbw=document.createElement('div');rbw.id='cupBackW';rbw.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9002;display:none;align-items:center;gap:6px;white-space:nowrap';
const rb=document.createElement('button');rb.id='cupBack';rb.className='btn green';rb.style.cssText='font-size:17px;padding:10px 18px;box-shadow:0 4px 14px rgba(0,0,0,.3);margin:0';
const rbx=document.createElement('button');rbx.className='btn sec';rbx.title='不回去了（不再顯示）';rbx.textContent='✕';rbx.style.cssText='font-size:16px;padding:8px 12px;margin:0;box-shadow:0 4px 14px rgba(0,0,0,.3)';
rbw.appendChild(rb);rbw.appendChild(rbx);document.body.appendChild(rbw);
function rbState(){const id=(document.querySelector('.screen.on')||{}).id;if(!['title','home','setup'].includes(id))return null;
  if(C.role==='teacher')return {t:`🏫 回到團體戰總部（比賽碼 ${C.code}）`,f:()=>{show('cup');tRender();}};
  if(C.role==='student'){if(C.inTable&&C.myTable&&!NET.role&&!(G&&G.players&&!G.over))return C.isHost?null:{t:`🔄 回到團體戰第 ${C.myTable.k+1} 桌`,f:C.tableBack};/* 桌長的回去按鈕由連線回復（netback.js）負責 */if(!C.inTable)return {t:`🎫 回到團體戰報到（比賽碼 ${C.code}）`,f:()=>{show('cupS');sRender();}};return null;}
  if(id!=='title')return null;const h=hLoad();if(h&&!h.finalSent)return {t:`🏫 繼續團體戰總部（比賽碼 ${h.code}）`,f:C.hostResume};
  const s=sLoad();if(s&&s.host&&window.NETBACK&&NETBACK.hostLoad())return null;if(s)return {t:`🎫 回到團體戰（比賽碼 ${s.code}${s.k!=null?`・第 ${s.k+1} 桌`:''}）`,f:C.studentResume};return null;}
function rbUpdate(){const st=rbState();if(!st){rbw.style.display='none';return;}rb.textContent=st.t;rb.onclick=()=>{rbw.style.display='none';try{sfx.click();}catch(e){}st.f();};rbx.onclick=()=>rbDismiss(st);rbw.style.display='flex';}
/* 按 ✕：不回團體戰了，清掉紀錄，按鈕就不再出現 */
async function rbDismiss(st){try{sfx.click();}catch(e){}
  if(C.role==='teacher'){const v=await localModal({title:'🏫 結束團體戰？',html:'<div style="text-align:center;line-height:1.7">按 ✕ 會<b>結束這場團體戰</b>，房客的連線會中斷。<br>成績記得先匯出。<br>只是想回去看看的話，按「取消」再按綠色按鈕。</div>',buttons:[{t:'結束團體戰',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;
    tSend({t:'bye'});clearInterval(C.tick);try{await C.L.leave();}catch(_){}C.role=null;C.L=null;}
  else if(C.role==='student'){const v=await localModal({title:'🚪 離開團體戰？',html:'<div style="text-align:center;line-height:1.7">離開後標題畫面不會再顯示「回到團體戰」。<br>之後想再參加，重新掃 QR Code 或輸入比賽碼就好。</div>',buttons:[{t:'離開團體戰',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;
    await sLeave(true);}
  else{const h=hLoad();const v=await localModal({title:h?'🏫 清除團體戰總部紀錄？':'🚪 不回團體戰了？',html:`<div style="text-align:center;line-height:1.7">${h?'清除後就不能再回到這場團體戰的總部，房客也接不回來。<br>成績記得先匯出。':'清除後標題畫面不會再顯示「回到團體戰」。<br>之後想再參加，重新掃 QR Code 或輸入比賽碼就好。'}</div>`,buttons:[{t:'清除',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;}
  try{localStorage.removeItem(HKEY);localStorage.removeItem(SKEY);}catch(e){}
  try{if(window.NETBACK&&NETBACK.hostLoad()&&NETBACK.hostLoad().cup)NETBACK.clear();}catch(e){}
  toast('👌 已經不會再顯示「回到團體戰」',2000);rbUpdate();}
setInterval(rbUpdate,1000);
/* 團體戰中按「離開」：房客可以回來；桌長離開整桌會結束，先提醒 */
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#leaveBtn,#homeBtn');if(!b||C.role!=='student'||!C.inTable)return;
  if(C.isHost&&b.id==='leaveBtn'&&G&&G.players&&!G.over)return;/* 桌長離開交給連線回復（可以暫時離開再回來） */
  if(b.id==='homeBtn'&&G&&G.over&&!C.isHost)return;
  e.preventDefault();e.stopImmediatePropagation();
  const v=await localModal({title:'🚪 離開這一桌？',html:C.isHost?'<div style="text-align:center;line-height:1.7">⚠️ 你是這一桌的<b>桌長</b>，遊戲在你的裝置上進行。<br>你離開的話，<b>這一桌的遊戲會結束</b>，同桌的人都不能繼續。</div>':'<div style="text-align:center;line-height:1.7">離開期間由電腦幫你代打。<br>之後在標題畫面按「🔄 回到團體戰第 '+(C.myTable?C.myTable.k+1:'')+' 桌」就能接回自己的角色。</div>',buttons:[{t:'離開',v:'y',cls:C.isHost?'pink':''},{t:'繼續玩',v:'n',cls:'sec'}]});
  if(v!=='y')return;try{await netQuit(true);}catch(_){}show('title');rbUpdate();},true);

/* 掃 QR Code 進來：自動加入 */
(function(){const code=new URLSearchParams(location.search).get('cup');if(!/^\d{4}$/.test(code||''))return;
  let tries=0;const go=()=>{if(++tries>40)return;if(!window.PeerRoom||typeof localModal!=='function'){setTimeout(go,300);return;}
    localModal({title:'🎫 隊伍團體戰',html:`<div style="text-align:center;line-height:1.7">要加入比賽 <b>${code}</b> 嗎？<br>加入後輸入名字報到</div>`,buttons:[{t:'🎫 加入',v:'y',cls:'green'},{t:'先不要',v:'n',cls:'sec'}]}).then(v=>{if(v==='y')C.join(code);});};
  setTimeout(go,1200);})();
})();
