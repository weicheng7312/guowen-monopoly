/* 國文大富翁・多人連線／團體戰「離開後回來」（兩版共用）
   房主：連線中每 4 秒把進度存在這台裝置；按「離開」可以選「暫時離開」；重新整理或關掉也沒關係，
        標題畫面按「🌐 回到連線房間」會用同一個房間碼重新開房、讀回進度，房客自動接回自己的角色。
   房客：標題畫面按「🌐 回到連線房間」直接回到原本的房間與角色（6 小時內）。
   團體戰的桌長也用同一套方式回到自己那一桌。 */
(function(){
'use strict';
if(typeof NET!=='object'||typeof saveData!=='function')return;
const HK='gwNetHost1',FRESH=6*3600e3;
const $n=s=>document.querySelector(s);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cupInfo=()=>{try{const C=window.CUP;if(C&&C.role==='student'&&C.isHost&&C.myTable)return {code:C.code,table:C.myTable,team:C.myTeam,seat:C.mySeat,name:(C.myReg||{}).name||'',opt:C.opt,cfg:C.cfg,seatOf:C.seatOf||{}};}catch(e){}return null;};
function hostSave(){try{if(NET.role!=='host'||!NET.code||!G||!G.players||G.over)return false;const d=saveData(true);if(!d)return false;
  localStorage.setItem(HK,JSON.stringify({code:NET.code,d,cup:cupInfo(),t:Date.now(),map:(G.M||{}).name||'',round:G.round,rounds:G.rounds}));return true;}catch(e){return false;}}
const hostLoad=()=>{try{const x=JSON.parse(localStorage.getItem(HK)||'null');return x&&Date.now()-x.t<FRESH?x:null;}catch(e){return null;}};
const hostClear=()=>{try{localStorage.removeItem(HK);}catch(e){}};
setInterval(()=>{if(NET.role==='host'&&G&&G.players){if(G.over)hostClear();else if($n('#game.on'))hostSave();}},4000);

/* 房主暫時離開：存好進度、安靜離開房間（不通知房客「房間關閉」，房客會等房主回來） */
async function hostAway(){hostSave();NET.quitting=true;setTimeout(()=>NET.quitting=false,1500);clearInterval(NET.hb);
  try{await NET.R&&NET.R.leave();}catch(e){}NET.role=null;NET.R=null;NET.code=null;NET.host=null;try{NET.pend.clear();}catch(e){}
  try{abortGame();}catch(e){}G=null;try{resetAll();renderHome();}catch(e){}show('title');btnUpdate();
  toast('⏸️ 已暫時離開，房客會等你回來（約 1 分鐘內回來最好）。按標題畫面下方的按鈕回到房間',3800,true);}

/* 房主回來：同一個房間碼重新開房（剛關掉時伺服器可能還佔著這個碼，會自動重試） */
async function hostResume(){const x=hostLoad();if(!x){toast('找不到連線紀錄');btnUpdate();return;}
  const room=await getRoom();if(!room){toast('😢 這個畫面不能用連線，請用網站版');return;}
  let R=null;for(let i=0;i<10&&!R;i++){try{R=await room.join('mh-'+x.code,'host');}catch(e){if(i===0)toast('🌐 重新開房中，請稍等…',2500,true);await sleep(3000);}}
  if(!R){toast('😢 回不到房間，請等 10 秒再試一次',3000,true);btnUpdate();return;}
  NET.R=R;NET.role='host';NET.code=x.code;R.on('mp',onRaw);R.onPeers(ch=>netPeers(ch,'host'));R.presence({role:'host',code:x.code});
  NET.hb=setInterval(()=>{if(NET.role==='host'){if(G&&!G.over&&$n('#game').classList.contains('on'))netState(true);else netLobby();}},2500);
  if(!restore(x.d)){toast('😢 進度讀取失敗');return;}
  try{netLobbyUI();}catch(e){}
  if(x.cup&&window.CUP&&CUP.tableHostResume)try{await CUP.tableHostResume(x.cup);}catch(e){console.error(e);}
  toast(`🌐 回到房間 ${x.code}！房客會在幾秒內自動接回自己的角色`,3200,true);btnUpdate();}
function restore(d){
  try{GAME++;closeModal();MODE='mono';
    const M=scaledMap(d.g.key,d.g.size),gr=buildGraph(M);
    G={...d.g,M,nodes:d.nodes,idx:gr.idx,paths:gr.paths,barriers:new Set(d.barriers||[]),phase:'idle',uiBusy:false,over:false,picking:false,fit:false,zoom:1};
    G.players=d.players.map(p=>({...p,char:CHARS.find(c=>c.id===p.char),garage:(p.garage||[]).map(q=>({...q,until:q.until<0||q.until==null?Infinity:q.until}))}));
    /* 原本的房客先由電腦代打，等他們重新連上就接回 */
    G.players.forEach(p=>{if(p.remote){p.remote=null;p.cpu=true;p.lostRemote=1;}});
    lineup=G.players.slice().sort((a,b)=>a.slot-b.slot).map(p=>({id:p.char.id,cpu:p.cpu&&!p.lostRemote}));
    Object.assign(setup,{map:d.g.key,size:d.g.size,rounds:d.g.rounds,diff:d.g.cust?'custom':d.g.diff});
    show('game');$n('#fitBtn').textContent='🔍全圖';const tk=$n('#toks');if(tk)tk.innerHTML='';const fl=$n('#fxl');if(fl)fl.innerHTML='';
    $n('#logbox').innerHTML=(G.log||[]).map(v=>`<div>${v}</div>`).join('');
    renderBoard(true);renderPanel();try{sndUI();bgmStart();}catch(e){}
    try{log('🌐 房主回到房間，繼續遊戲');}catch(e){}
    resumeLoop();return true;}catch(e){console.error(e);G=null;show('title');return false;}}

/* 房客：直接回到上次的房間（團體戰的桌次交給團體戰按鈕） */
function cliLast(){try{const v=JSON.parse(localStorage.getItem('gwNetLast')||'null');return v&&Date.now()-v.t<FRESH&&!/t/.test(String(v.code))?v:null;}catch(e){return null;}}
async function cliResume(){const v=cliLast();if(!v)return;const ok=await netOpen(v.code,'client');if(!ok){btnUpdate();return;}try{renderHome();}catch(e){}show('home');toast(`🌐 回到房間 ${v.code}，正在接回你的角色…`,2600,true);btnUpdate();}

/* 標題畫面按鈕（放在團體戰按鈕上方，不會重疊） */
const bw=document.createElement('div');bw.id='netBackW';bw.style.cssText='position:fixed;left:50%;bottom:72px;transform:translateX(-50%);z-index:9002;display:none;align-items:center;gap:6px;white-space:nowrap';
const b=document.createElement('button');b.id='netBack';b.className='btn';b.style.cssText='font-size:17px;padding:10px 18px;background:#3b82f6;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3);margin:0';
const bx=document.createElement('button');bx.className='btn sec';bx.textContent='✕';bx.title='不回去了（不再顯示）';bx.style.cssText='font-size:16px;padding:8px 12px;margin:0;box-shadow:0 4px 14px rgba(0,0,0,.3)';
bw.appendChild(b);bw.appendChild(bx);document.body.appendChild(bw);
function btnState(){const id=(document.querySelector('.screen.on')||{}).id;if(id!=='title'&&id!=='home')return null;if(NET.role||(G&&G.players&&!G.over))return null;
  const x=hostLoad();if(x)return {t:x.cup?`🔄 回到團體戰第 ${x.cup.table.k+1} 桌（桌長）`:`🌐 回到連線房間 ${x.code}（房主・${x.map} 第 ${x.round}/${x.rounds} 回合）`,f:hostResume};
  if(id==='title'){const v=cliLast();if(v)return {t:`🌐 回到連線房間 ${v.code}`,f:cliResume};}return null;}
function btnUpdate(){const st=btnState();if(!st){bw.style.display='none';return;}b.textContent=st.t;b.onclick=()=>{bw.style.display='none';try{sfx.click();}catch(e){}st.f();};bx.onclick=()=>dismiss(st);bw.style.display='flex';}
/* 按 ✕：不回這個房間了，清掉紀錄 */
async function dismiss(st){try{sfx.click();}catch(e){}const host=st.f===hostResume;
  const v=await localModal({title:host?'🚪 不回這個房間了？':'🚪 不回這個房間了？',html:`<div style="text-align:center;line-height:1.7">${host?'清除後這場連線遊戲的進度就不能接著玩了，房客也接不回來。':'清除後標題畫面不會再顯示「回到連線房間」。'}</div>`,buttons:[{t:'清除',v:'y',cls:'pink'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;
  if(host){hostClear();}else{try{localStorage.removeItem('gwNetLast');}catch(e){}}
  toast('👌 已清除，不會再顯示',1800);btnUpdate();}
setInterval(btnUpdate,1000);

/* 房主按「離開」：可以選暫時離開（之後回來）或結束房間 */
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('#leaveBtn');if(!t||NET.role!=='host'||!G||!G.players||G.over)return;
  if(typeof MR!=='undefined'&&MR||G.uiBusy||G.picking){return;}
  e.preventDefault();e.stopImmediatePropagation();const cup=!!cupInfo();
  const v=await localModal({title:cup?'🚪 桌長要離開這一桌？':'🚪 房主要離開？',html:`<div style="text-align:center;line-height:1.7">${cup?'遊戲在你的裝置上進行。':''}<b>⏸️ 暫時離開</b>：進度會保留，同桌／房間的人會等你，之後在標題畫面按「回到…」就能繼續（約 1 分鐘內回來最好）。<br><b>🚪 結束房間</b>：這一場就結束了，大家都不能再繼續。</div>`,
    buttons:[{t:'⏸️ 暫時離開',v:'away',cls:'green'},{t:'🚪 結束房間',v:'end',cls:'pink'},{t:'繼續玩',v:'n',cls:'sec'}]});
  if(v==='away')return hostAway();
  if(v==='end'){hostClear();if(cup){try{await netQuit();}catch(_){}show('title');return;}try{abortGame();}catch(_){}G=null;resetLobby();renderHome();show('home');}},true);

window.NETBACK={hostSave,hostLoad,hostResume,hostAway,cliResume,clear:hostClear};
})();
