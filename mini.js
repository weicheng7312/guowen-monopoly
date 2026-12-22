/* ================================================================
   國文大富翁・活動搶答題（小遊戲闖關 → 依名次搶答）
   - 大富翁：踩到「🎪 擂臺」、隨機發生、固定回合
   - 機智問答：每幾題固定／隨機；另有「🎪 活動搶答」模式（只玩小遊戲）
   - 連線（網站版）：每位玩家在自己的螢幕同時闖關
   ================================================================ */
(function(){
'use strict';
const $q=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const now=()=>performance.now();
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------------- 樣式 ---------------- */
const css=document.createElement('style');
css.textContent=`
#mgOv{position:fixed;inset:0;z-index:47;background:rgba(48,30,14,.72);display:none;align-items:center;justify-content:center;padding:10px}
#mgOv.on{display:flex}
#mgOv .mgp{background:#fff8ec;border:5px solid #c9a66b;border-radius:24px;width:min(640px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.35)}
#mgOv .mgh{background:linear-gradient(#f6dfb2,#efcf92);padding:8px 14px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#mgOv .mgt{font-size:22px;font-weight:800;color:#6b3410}
#mgOv .mgw{font-size:14px;background:#fff;border-radius:12px;padding:2px 10px;font-weight:700}
#mgOv .mgi{margin-left:auto;font-weight:800;font-size:18px;color:#6b3410}
#mgOv .mgbar{height:8px;background:#e8d7b4;width:100%}
#mgOv .mgbar i{display:block;height:100%;background:linear-gradient(90deg,#2e8b57,#f0b429,#d9534f);width:100%;transform-origin:left;transition:none}
#mgOv .mgb{flex:1;min-height:0;overflow:auto;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#mgOv .mgf{padding:8px 12px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;border-top:2px dashed #e2cfa6}
#mgOv .mgf:empty{display:none}
.mgbtn{font:inherit;font-size:20px;font-weight:800;border:0;border-radius:16px;padding:12px 20px;background:#2e8b57;color:#fff;box-shadow:0 4px 0 #1f6640;cursor:pointer;min-width:64px;touch-action:manipulation}
.mgbtn.sec{background:#fff;color:#5a3d22;border:3px solid #c9a66b;box-shadow:0 3px 0 #e2cfa6}
.mgbtn:active{transform:translateY(3px);box-shadow:none}
.mgbtn.dir{font-size:28px;width:72px;height:64px;padding:0}
.mgintro{text-align:center;line-height:1.7;max-width:520px}
.mgintro .big{font-size:56px}
.mgintro h3{margin:4px 0;font-size:28px;color:#7a3b12}
.mgintro .how{background:#fff;border:2px solid #e2cfa6;border-radius:14px;padding:8px 12px;margin:8px 0;text-align:left}
.mgcd{font-size:96px;font-weight:900;color:#d9534f;text-shadow:0 4px 0 #fff}
.mgres{font-size:30px;font-weight:900;text-align:center}
.mgboard{width:100%;max-width:520px}
.mgboard .row{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e8d7b4;border-radius:14px;padding:6px 10px;margin:6px 0;font-size:17px}
.mgboard .row.top{border-color:#f0b429;background:#fff7dc}
.mgboard .rk{font-size:22px;width:34px;text-align:center}
.mgboard .nm{flex:1;font-weight:700}
.mgmsg{text-align:center;font-size:19px;font-weight:700;color:#5a3d22;min-height:1.4em}
.mggrid{display:grid;gap:6px}
.mgcell{background:#fff;border:2px solid #e2cfa6;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:30px;aspect-ratio:1;touch-action:manipulation}
.mgcell.ok{background:#d8f2df;border-color:#2e8b57}
.mgcell.bad{animation:mgshake .3s}
.mgcell.sel{outline:4px solid #f0b429}
@keyframes mgshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.mgshake{animation:mgshake .3s}
.mgseq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:560px}
.mgseq span{font-size:30px;width:48px;height:48px;border-radius:12px;background:#fff;border:2px solid #e2cfa6;display:flex;align-items:center;justify-content:center}
.mgseq span.rev{color:#d9534f;border-color:#d9534f;background:#fff0ef}
.mgseq span.done{background:#d8f2df;border-color:#2e8b57;opacity:.6}
.mgseq span.cur{outline:4px solid #f0b429;transform:scale(1.12)}
.mgcanvas{background:#e8f4ff;border-radius:14px;border:3px solid #c9a66b;touch-action:none;max-width:100%}
.mgtag{font-size:15px;background:#fff;border:2px solid #e2cfa6;border-radius:12px;padding:3px 10px}
.mgq .qq{font-size:20px;line-height:1.6;margin:8px 0;font-weight:700}
.mgq .opts{display:grid;gap:8px}
.mgq .opts button{font:inherit;font-size:18px;text-align:left;padding:10px 14px;border-radius:14px;border:3px solid #e2cfa6;background:#fff;cursor:pointer}
.mgq .tbar{height:8px;background:#e8d7b4;border-radius:6px;overflow:hidden;margin-top:8px}
.mgq .tbar i{display:block;height:100%;background:#d9534f;animation:mgtb linear forwards}
@keyframes mgtb{from{width:100%}to{width:0}}
`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.id='mgOv';
ov.innerHTML='<div class="mgp"><div class="mgh"><span class="mgt"></span><span class="mgw"></span><span class="mgi"></span></div><div class="mgbar"><i></i></div><div class="mgb"></div><div class="mgf"></div></div>';
document.body.appendChild(ov);
const H={t:ov.querySelector('.mgt'),w:ov.querySelector('.mgw'),i:ov.querySelector('.mgi'),bar:ov.querySelector('.mgbar i'),b:ov.querySelector('.mgb'),f:ov.querySelector('.mgf')};
function ovShow(on){ov.classList.toggle('on',!!on);if(!on){H.b.innerHTML='';H.f.innerHTML='';}}
function setHead(t,w,i){H.t.textContent=t||'';H.w.textContent=w||'';H.w.style.display=w?'':'none';H.i.textContent=i||'';}
function setBar(f){H.bar.style.transform=`scaleX(${Math.max(0,Math.min(1,f))})`;}

/* ---------------- 輸入（鍵盤／手把） ---------------- */
const IN={fn:null,hold:{}};
const KEYMAP={ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',' ':'a',Enter:'a',g:'a',G:'a'};
window.addEventListener('keydown',e=>{if(!window.MG_PAD)return;const k=KEYMAP[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();if(!IN.hold[k]){IN.hold[k]=true;IN.fn&&IN.fn(k,true);}},true);
window.addEventListener('keyup',e=>{if(!window.MG_PAD)return;const k=KEYMAP[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();IN.hold[k]=false;IN.fn&&IN.fn(k,false);},true);
const GP={};
(function gpoll(){
  if(window.MG_PAD&&navigator.getGamepads){
    const gs=[...navigator.getGamepads()].filter(Boolean);
    gs.forEach((g,gi)=>{const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5));const ax=g.axes[0]||0,ay=g.axes[1]||0;
      const st={up:B(12)||ay<-.6,down:B(13)||ay>.6,left:B(14)||ax<-.6,right:B(15)||ax>.6,a:B(0)||B(1)||B(2)||B(3)};
      for(const k in st){const key=gi+k;if(st[k]!==!!GP[key]){GP[key]=st[k];IN.hold[k]=st[k];IN.fn&&IN.fn(k,st[k]);}}});
  }
  requestAnimationFrame(gpoll);
})();
function padBtns(keys,opt){
  H.f.innerHTML='';
  keys.forEach(k=>{const b=document.createElement('button');b.className='mgbtn '+(opt&&opt.cls||'dir');
    b.textContent={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️',a:(opt&&opt.aLabel)||'Ⓐ'}[k]||k;
    const dn=e=>{e.preventDefault();IN.hold[k]=true;IN.fn&&IN.fn(k,true);},up=e=>{e.preventDefault();if(!IN.hold[k])return;IN.hold[k]=false;IN.fn&&IN.fn(k,false);};
    b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
    H.f.appendChild(b);});
}

/* ---------------- 小遊戲共用小工具 ---------------- */
function shuffleR(a,R){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickR(a,R){return a[Math.floor(R()*a.length)];}
function grid(cols,cells,size){const g=document.createElement('div');g.className='mggrid';g.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;g.style.width=`min(${size||460}px,92vw)`;cells.forEach(c=>g.appendChild(c));return g;}
function cell(txt,fs){const c=document.createElement('div');c.className='mgcell';c.textContent=txt;if(fs)c.style.fontSize=fs;return c;}
function flashBad(el){el.classList.remove('bad','mgshake');void el.offsetWidth;el.classList.add(el.classList.contains('mgcell')?'bad':'mgshake');try{tone(180,.15,'square',.07);}catch(e){}}
function ding(){try{tone(880,.08,'triangle',.06);}catch(e){}}
function canvasFit(cv,w,h){cv.width=w;cv.height=h;cv.className='mgcanvas';cv.style.width=`min(${w}px,92vw)`;return cv.getContext('2d');}
function cvPos(cv,e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height];}

/* ================================================================
   16 種小遊戲
   kind：time＝完成越快越好（失敗看進度）；score＝分數越高越好
   ================================================================ */
const GAMES=[];
const def=g=>GAMES.push(g);

/* 1 循規蹈矩：照箭頭順序輸入 */
def({id:'guiju',name:'循規蹈矩',icon:'🧭',kind:'time',limit:lv=>45,
  desc:'畫面出現一串箭頭，照順序按出來！',how:lv=>'按方向鍵（WASD）或畫面上的箭頭按鈕。'+(lv>=3?'<b style="color:#d9534f">紅色箭頭要按相反方向！</b>':'')+(lv>=2?'按錯會倒退兩格。':'按錯要重按。'),
  cpu:[[.85,9,18],[.75,12,25],[.6,16,35]],
  init(A){const n=[8,12,16][A.lv-1],D=['up','down','left','right'],AR={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️'},OPP={up:'down',down:'up',left:'right',right:'left'};
    const seq=Array.from({length:n},()=>({d:pickR(D,A.R),rev:A.lv>=3&&A.R()<.35}));let i=0;
    const box=document.createElement('div');box.className='mgseq';A.stage.appendChild(box);
    const draw=()=>{box.innerHTML=seq.map((s,j)=>`<span class="${s.rev?'rev':''} ${j<i?'done':''} ${j===i?'cur':''}">${AR[s.d]}</span>`).join('');A.info(`${i} / ${n}`);};draw();
    padBtns(['left','up','down','right']);
    A.onKey=(k,dn)=>{if(!dn||!AR[k])return;const s=seq[i],need=s.rev?OPP[s.d]:s.d;
      if(k===need){i++;ding();if(i>=n){draw();A.finish({ok:true});return;}}else{flashBad(box);if(A.lv>=2)i=Math.max(0,i-2);}draw();A.prog(i/n);};}});

/* 2 按圖索驥：找出所有指定的小動物 */
def({id:'antu',name:'按圖索驥',icon:'🐶',kind:'time',limit:lv=>45,
  desc:'圖中藏著好幾隻指定的小動物，把牠們全部找出來！',how:lv=>'用手指或滑鼠點小動物。點錯要多加 2 秒。',
  cpu:[[.9,10,20],[.8,14,28],[.7,18,38]],
  init(A){const T=pickR([['🐶','小狗'],['🐱','小貓']],A.R),size=[5,6,7][A.lv-1],cnt=[4,6,8][A.lv-1];
    const pool=[['🐭','🐰','🐸','🐵','🐔','🐷'],['🐭','🐰','🐸','🐵','🦊','🐯','🐨','🐮'],['🦊','🐯','🐻','🐹','🦁','🐨','🐼','🐺','🐮','🐰']][A.lv-1].filter(x=>x!==T[0]);
    const N=size*size,pos=new Set(shuffleR([...Array(N).keys()],A.R).slice(0,cnt));let found=0;
    A.msg(`找出所有的 ${T[0]} ${T[1]}（共 ${cnt} 隻）`);
    const cells=[...Array(N).keys()].map(i=>{const c=cell(pos.has(i)?T[0]:pickR(pool,A.R),size>6?'24px':'');c.style.transform=`rotate(${Math.floor(A.R()*30-15)}deg)`;
      c.onclick=()=>{if(c.dataset.ok)return;if(pos.has(i)){c.dataset.ok=1;c.classList.add('ok');found++;ding();A.info(`${found} / ${cnt}`);A.prog(found/cnt);if(found>=cnt)A.finish({ok:true});}else{flashBad(c);A.penalty(2000);}};return c;});
    A.stage.appendChild(grid(size,cells,size>6?430:400));A.info(`0 / ${cnt}`);}});

/* 3 明察秋毫：找不同 */
def({id:'mingcha',name:'明察秋毫',icon:'🔍',kind:'time',limit:lv=>60,
  desc:'左右兩張圖有幾個地方不一樣，在右邊的圖點出不同的地方！',how:lv=>'點右邊圖中和左邊不一樣的格子。點錯要多加 2 秒。',
  cpu:[[.85,15,30],[.75,20,40],[.6,28,52]],
  init(A){const n=[4,5,6][A.lv-1],k=[3,4,5][A.lv-1];const P=['🌸','🍃','🏮','🐟','🌙','⛰️','🏯','🎐','🍵','📜','🐦','🌲','🦋','🍑','🎋','🪷'];
    const L=Array.from({length:n*n},()=>pickR(P,A.R)),Rr=L.slice(),diff=new Set(shuffleR([...Array(n*n).keys()],A.R).slice(0,k));
    diff.forEach(i=>{let x;do{x=pickR(P,A.R);}while(x===L[i]);Rr[i]=x;});let got=0;
    A.msg(`找出 ${k} 個不同的地方`);
    const wrap=document.createElement('div');wrap.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%';
    const fs=n>5?'18px':'22px',W=n>5?250:240;
    const g1=grid(n,L.map(x=>{const c=cell(x,fs);c.style.cursor='default';return c;}),W);
    const g2=grid(n,Rr.map((x,i)=>{const c=cell(x,fs);c.onclick=()=>{if(c.dataset.ok)return;if(diff.has(i)){c.dataset.ok=1;c.classList.add('ok');g1.children[i].classList.add('ok');got++;ding();A.info(`${got} / ${k}`);A.prog(got/k);if(got>=k)A.finish({ok:true});}else{flashBad(c);A.penalty(2000);}};return c;}),W);
    g1.style.width=g2.style.width=`min(${W}px,44vw)`;wrap.append(g1,g2);A.stage.appendChild(wrap);A.info(`0 / ${k}`);}});

/* 4 破鏡重圓：拼圖（交換圖塊） */
def({id:'pojing',name:'破鏡重圓',icon:'🧩',kind:'time',limit:lv=>60,
  desc:'一幅畫被打亂了！交換圖塊，把畫拼回原樣。',how:lv=>'先點一塊，再點另一塊，兩塊就會交換位置。'+(lv<3?'圖塊左上角有小數字可以參考。':'這一關沒有數字提示！'),
  cpu:[[.85,15,30],[.7,25,45],[.55,32,55]],
  init(A){const n=[3,4,4][A.lv-1],S=360;const cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');
    const sky=x.createLinearGradient(0,0,0,S);sky.addColorStop(0,pickR(['#8fd3ff','#ffc58f','#c6b5ff'],A.R));sky.addColorStop(1,'#fff3d6');x.fillStyle=sky;x.fillRect(0,0,S,S);
    x.fillStyle='#ffdf5d';x.beginPath();x.arc(60+A.R()*240,70,32,0,7);x.fill();
    const hills=['#7cc67c','#4f9d63','#3d7a52'];hills.forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,S);for(let t=0;t<=S;t+=20)x.lineTo(t,190+i*45+Math.sin(t/40+i+A.R()*2)*25);x.lineTo(S,S);x.fill();});
    x.fillStyle='#5fb3e6';x.beginPath();x.moveTo(140,S);x.quadraticCurveTo(200,290,330,250);x.lineTo(360,262);x.quadraticCurveTo(230,300,220,S);x.fill();
    x.font='64px serif';x.textAlign='center';x.fillText(pickR(['🏯','⛩️','🛕'],A.R),100,250);x.font='48px serif';x.fillText('🌸',300,170);x.fillText('⛵',260,300);x.fillText(pickR(['🐦','🕊️','🦢'],A.R),220,90);
    const url=cv.toDataURL();let order=shuffleR([...Array(n*n).keys()],A.R);if(order.every((v,i)=>v===i))order=[order[1],order[0],...order.slice(2)];let sel=-1;
    const g=document.createElement('div');g.style.cssText=`display:grid;grid-template-columns:repeat(${n},1fr);gap:3px;width:min(${S}px,88vw);aspect-ratio:1;background:#c9a66b;border:4px solid #c9a66b;border-radius:10px`;
    const draw=()=>{g.innerHTML='';let ok=0;order.forEach((t,i)=>{const d=document.createElement('div');const r=Math.floor(t/n),c=t%n;
        d.style.cssText=`background:url(${url}) ${c*100/(n-1)}% ${r*100/(n-1)}% / ${n*100}% ${n*100}%;cursor:pointer;position:relative;${i===sel?'outline:4px solid #f0b429;z-index:2':''}`;
        if(A.lv<3)d.innerHTML=`<small style="position:absolute;left:3px;top:1px;font-size:11px;color:#fff;text-shadow:0 0 3px #000">${t+1}</small>`;
        if(t===i)ok++;d.onclick=()=>{if(sel<0){sel=i;draw();return;}if(sel!==i){[order[sel],order[i]]=[order[i],order[sel]];ding();}sel=-1;draw();};g.appendChild(d);});
      A.info(`${ok} / ${n*n}`);A.prog(ok/(n*n));if(ok===n*n)A.finish({ok:true});};
    const prev=document.createElement('img');prev.src=url;prev.style.cssText='width:90px;border-radius:8px;border:2px solid #c9a66b';
    const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap;justify-content:center';
    const pv=document.createElement('div');pv.style.textAlign='center';pv.innerHTML='<small>原圖</small><br>';pv.appendChild(prev);row.append(g,pv);A.stage.appendChild(row);draw();}});

/* 5 巧奪天工：用積木拼出陰影 */
def({id:'qiao',name:'巧奪天工',icon:'🧱',kind:'time',limit:lv=>60,
  desc:'灰色是一個物品的陰影，用下面的積木把陰影剛好拼滿！',how:lv=>'先點下面一塊積木，再點格子放上去（積木的左上角會對齊你點的格子）。點已放好的積木可以拿回來。'+(lv>=2?'選好積木後按「🔄 旋轉」可以轉方向。':''),
  cpu:[[.8,15,35],[.65,22,45],[.5,30,55]],
  init(A){const n=[5,6,6][A.lv-1],K=[2,3,4][A.lv-1];
    const SH=[[[0,0],[0,1],[0,2]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[0,2],[1,1]],[[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[1,0],[1,1]]];
    const COL=['#ff8a65','#4fc3f7','#81c784','#ffd54f','#ba68c8'];
    const norm=c=>{const mr=Math.min(...c.map(p=>p[0])),mc=Math.min(...c.map(p=>p[1]));return c.map(([r,q])=>[r-mr,q-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);};
    const rot=c=>norm(c.map(([r,q])=>[q,-r]));
    let pieces,shadow;
    for(let tries=0;tries<200;tries++){const occ=new Set(),ps=[];let ok=true;
      for(let k=0;k<K&&ok;k++){let shp=pickR(SH,A.R);for(let t=Math.floor(A.R()*4);t>0;t--)shp=rot(shp);shp=norm(shp);let placed=false;
        for(let a=0;a<80&&!placed;a++){const r0=Math.floor(A.R()*n),c0=Math.floor(A.R()*n),cells=shp.map(([r,q])=>[r+r0,q+c0]);
          if(cells.some(([r,q])=>r>=n||q>=n||occ.has(r*n+q)))continue;
          if(k>0&&!cells.some(([r,q])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dr,dc])=>occ.has((r+dr)*n+(q+dc))&&r+dr>=0&&q+dc>=0&&r+dr<n&&q+dc<n)))continue;
          cells.forEach(([r,q])=>occ.add(r*n+q));ps.push({shape:shp,col:COL[k]});placed=true;}
        if(!placed)ok=false;}
      if(ok){pieces=ps;shadow=occ;break;}}
    if(!pieces){A.finish({ok:true});return;}
    pieces.forEach(p=>{if(A.lv>=2)for(let t=1+Math.floor(A.R()*3);t>0;t--)p.shape=rot(p.shape);p.at=null;});
    let sel=-1;const board=document.createElement('div');board.style.cssText=`display:grid;grid-template-columns:repeat(${n},1fr);gap:2px;width:min(${n*52}px,84vw);background:#e8d7b4;padding:4px;border-radius:10px`;
    const tray=document.createElement('div');tray.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center';
    const occAt=()=>{const m={};pieces.forEach((p,pi)=>{if(p.at)p.shape.forEach(([r,q])=>{m[(r+p.at[0])*n+(q+p.at[1])]=pi;});});return m;};
    const draw=()=>{const m=occAt();board.innerHTML='';
      for(let i=0;i<n*n;i++){const d=document.createElement('div');d.style.cssText=`aspect-ratio:1;border-radius:5px;cursor:pointer;background:${m[i]!=null?pieces[m[i]].col:shadow.has(i)?'#6b6b6b':'#fff8ec'};${m[i]!=null&&!shadow.has(i)?'outline:3px solid #d9534f;outline-offset:-3px':''}`;
        d.onclick=()=>{if(m[i]!=null){pieces[m[i]].at=null;sel=-1;draw();return;}if(sel<0)return;const p=pieces[sel],r0=Math.floor(i/n),c0=i%n;
          const cells=p.shape.map(([r,q])=>[r+r0,q+c0]);if(cells.some(([r,q])=>r>=n||q>=n||m[r*n+q]!=null)){flashBad(board);return;}p.at=[r0,c0];sel=-1;ding();draw();};board.appendChild(d);}
      tray.innerHTML='';pieces.forEach((p,pi)=>{if(p.at)return;const w=Math.max(...p.shape.map(c=>c[1]))+1,h=Math.max(...p.shape.map(c=>c[0]))+1;
        const t=document.createElement('div');t.style.cssText=`display:grid;grid-template-columns:repeat(${w},22px);grid-template-rows:repeat(${h},22px);gap:2px;padding:6px;border-radius:10px;cursor:pointer;background:#fff;border:3px solid ${pi===sel?'#f0b429':'#e2cfa6'}`;
        for(let r=0;r<h;r++)for(let c=0;c<w;c++){const s=document.createElement('div');s.style.cssText=`border-radius:4px;background:${p.shape.some(x=>x[0]===r&&x[1]===c)?p.col:'transparent'}`;t.appendChild(s);}
        t.onclick=()=>{sel=pi===sel?-1:pi;draw();};tray.appendChild(t);});
      const cov=[...shadow].filter(i=>m[i]!=null).length,extra=Object.keys(m).filter(i=>!shadow.has(+i)).length;
      A.info(`${cov} / ${shadow.size}`);A.prog(Math.max(0,cov-extra)/shadow.size);
      if(pieces.every(p=>p.at)&&cov===shadow.size&&!extra)A.finish({ok:true});};
    A.stage.append(board,tray);
    if(A.lv>=2){H.f.innerHTML='';const b=document.createElement('button');b.className='mgbtn sec';b.textContent='🔄 旋轉';b.onclick=()=>{if(sel>=0){pieces[sel].shape=rot(pieces[sel].shape);draw();}};H.f.appendChild(b);}
    A.onKey=(k,dn)=>{if(dn&&k==='a'&&sel>=0&&A.lv>=2){pieces[sel].shape=rot(pieces[sel].shape);draw();}};draw();}});

/* 6 天降甘霖：接水躲石頭 */
def({id:'ganlin',name:'天降甘霖',icon:'💧',kind:'score',limit:lv=>30,
  desc:'天上一直掉下雨水，接越多越好！小心石頭，被砸到會掉 3 滴水，還會暈 1 秒。',how:lv=>'左右鍵（A／D）、畫面按鈕，或用手指在畫面上左右滑動。',
  cpu:[[14,30],[16,34],[16,36]],
  init(A){const W=360,Hh=440,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.stage.appendChild(cv);padBtns(['left','right']);
    const sp=[140,180,220][A.lv-1],rockP=[.15,.25,.35][A.lv-1],every=[.55,.45,.38][A.lv-1];let px=W/2,tx=null,items=[],acc=0,score=0,stun=0;
    cv.addEventListener('pointerdown',e=>{tx=cvPos(cv,e)[0];});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')tx=cvPos(cv,e)[0];});cv.addEventListener('pointerup',()=>tx=null);
    A.onTick=(dt)=>{acc+=dt;while(acc>every){acc-=every;items.push({x:20+A.R()*(W-40),y:-20,rock:A.R()<rockP,v:sp*(.8+A.R()*.5)});}
      if(stun>0)stun-=dt;else{let dir=(IN.hold.right?1:0)-(IN.hold.left?1:0);if(tx!=null&&!dir)dir=Math.abs(tx-px)>6?Math.sign(tx-px):0;px=Math.max(24,Math.min(W-24,px+dir*280*dt));}
      items.forEach(it=>it.y+=it.v*dt);
      items=items.filter(it=>{if(it.y>Hh-70&&it.y<Hh-30&&Math.abs(it.x-px)<34){if(it.rock){score=Math.max(0,score-3);stun=1;try{tone(140,.2,'sawtooth',.08);}catch(e){}}else{score++;ding();}return false;}return it.y<Hh+20;});
      x.clearRect(0,0,W,Hh);x.fillStyle='#bfe3ff';x.fillRect(0,0,W,Hh);x.fillStyle='#9bd48d';x.fillRect(0,Hh-24,W,24);
      x.font='30px serif';x.textAlign='center';x.textBaseline='middle';items.forEach(it=>x.fillText(it.rock?'🪨':'💧',it.x,it.y));
      x.font='44px serif';x.fillText(stun>0?'😵':'🧑‍🌾',px,Hh-62);x.font='34px serif';x.fillText('🪣',px,Hh-30);A.info(`💧 ${score}`);A.setScore(score);};}});

/* 7 車水馬龍：躲馬過街 */
def({id:'chema',name:'車水馬龍',icon:'🐎',kind:'time',limit:lv=>60,
  desc:'書生要穿過車水馬龍的大街去趕考！躲開奔馬，走到對面。'+'',how:lv=>'方向鍵（WASD）或畫面上的箭頭按鈕，一次走一格。被馬撞到會回到起點。'+(lv>=3?'這關要來回走兩趟！':''),
  cpu:[[.8,14,30],[.7,18,38],[.55,30,52]],
  init(A){const C=9,L=[4,5,6][A.lv-1],ROWS=L+2,cs=40,W=C*cs,Hh=ROWS*cs,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.stage.appendChild(cv);padBtns(['left','up','down','right']);
    const lanes=[];for(let i=0;i<L;i++){const dir=i%2?1:-1,v=(55+A.R()*45+i*8)*[1,1.3,1.55][A.lv-1]*dir,cnt=1+Math.floor(A.R()*[2,3,3][A.lv-1]);
      lanes.push({row:i+1,v,hs:Array.from({length:cnt},(_,k)=>(k*W/cnt+A.R()*60))});}
    const need=A.lv>=3?2:1;let pr=ROWS-1,pc=Math.floor(C/2),done=0,best=0,flash=0;const goal=()=>done%2===0?0:ROWS-1;
    A.onKey=(k,dn)=>{if(!dn)return;const m={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[k];if(!m)return;pr=Math.max(0,Math.min(ROWS-1,pr+m[0]));pc=Math.max(0,Math.min(C-1,pc+m[1]));
      if(pr===goal()){done++;ding();if(done>=need){A.finish({ok:true});return;}}
      const dist=done%2===0?ROWS-1-pr:pr;best=Math.max(best,(done*(ROWS-1)+dist)/(need*(ROWS-1)));A.prog(best);};
    A.onTick=(dt)=>{lanes.forEach(l=>{l.hs=l.hs.map(h=>{let n=h+l.v*dt;if(n>W+cs)n-=W+2*cs;if(n<-cs)n+=W+2*cs;return n;});});
      const lane=lanes.find(l=>l.row===pr);if(lane&&lane.hs.some(h=>Math.abs(h-(pc*cs+cs/2))<cs*.72)){pr=done%2===0?ROWS-1:0;flash=.4;try{tone(160,.2,'square',.08);}catch(e){}}
      if(flash>0)flash-=dt;
      for(let r=0;r<ROWS;r++){x.fillStyle=r===0||r===ROWS-1?'#a5d6a7':(r%2?'#d7b98a':'#cfae7c');x.fillRect(0,r*cs,W,cs);}
      x.fillStyle='#fff8';for(let r=1;r<ROWS-1;r++)for(let c=0;c<W;c+=40)x.fillRect(c,r*cs+cs/2-1,18,2);
      x.font='30px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🏯',W-cs/2,goal()===0?cs/2:Hh-cs/2);
      lanes.forEach(l=>l.hs.forEach(h=>{x.save();x.translate(h,l.row*cs+cs/2);if(l.v>0)x.scale(-1,1);x.fillText('🐎',0,0);x.restore();}));
      x.fillText(flash>0?'😵':'🧑‍🎓',pc*cs+cs/2,pr*cs+cs/2);A.info(`${done} / ${need} 趟`);};}});

/* 8 大禹治水：轉水管讓水流到出口 */
def({id:'dayu',name:'大禹治水',icon:'🌊',kind:'time',limit:lv=>60,
  desc:'河道被堵住了！轉動水道，讓水從左邊的🏔️流到右邊的🏘️。',how:lv=>'點一格水道就會轉 90 度。水流到的地方會變成藍色。',
  cpu:[[.8,15,32],[.65,22,45],[.5,30,55]],
  init(A){const n=[4,5,6][A.lv-1],N=1,E=2,S=4,Wd=8,DIRS=[[N,-1,0],[E,0,1],[S,1,0],[Wd,0,-1]],OPP={1:4,2:8,4:1,8:2};
    const rotB=b=>((b<<1)|(b>>3))&15;let path=null,sr=Math.floor(A.R()*n),er=Math.floor(A.R()*n);
    for(let t=0;t<300&&!path;t++){const vis=new Set([sr*n]),st=[[sr,0]];
      const dfs=(r,c)=>{if(r===er&&c===n-1)return true;for(const [,dr,dc] of shuffleR(DIRS,A.R)){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||vis.has(nr*n+nc))continue;vis.add(nr*n+nc);st.push([nr,nc]);if(dfs(nr,nc))return true;st.pop();}return false;};
      if(dfs(sr,0)&&st.length>=n+1)path=st.slice();}
    if(!path){A.finish({ok:true});return;}
    const tiles=Array(n*n).fill(0),onPath=new Set();
    path.forEach(([r,c],i)=>{let b=0;const pv=i?path[i-1]:[r,-1],nx=i<path.length-1?path[i+1]:[r,n];
      [pv,nx].forEach(([pr2,pc2])=>{const d=DIRS.find(([,dr,dc])=>r+dr===pr2&&c+dc===pc2);b|=d[0];});tiles[r*n+c]=b;onPath.add(r*n+c);});
    for(let i=0;i<n*n;i++)if(!onPath.has(i))tiles[i]=pickR([5,10,3,6,12,9],A.R);
    for(let i=0;i<n*n;i++)for(let k=1+Math.floor(A.R()*3);k>0;k--)tiles[i]=rotB(tiles[i]);
    const flow=()=>{const wet=new Set();if(!(tiles[sr*n]&Wd))return {wet,ok:false};const q=[sr*n];wet.add(sr*n);
      while(q.length){const i=q.shift(),r=Math.floor(i/n),c=i%n;for(const [d,dr,dc] of DIRS){if(!(tiles[i]&d))continue;const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n)continue;const j=nr*n+nc;if(wet.has(j)||!(tiles[j]&OPP[d]))continue;wet.add(j);q.push(j);}}
      return {wet,ok:wet.has(er*n+n-1)&&!!(tiles[er*n+n-1]&E)};};
    const box=document.createElement('div');box.style.cssText='display:flex;align-items:center;gap:4px';
    const g=document.createElement('div');g.style.cssText=`display:grid;grid-template-columns:repeat(${n},1fr);gap:2px;width:min(${n*58}px,76vw);background:#8d6e47;padding:3px;border-radius:8px`;
    const side=(t,r)=>{const d=document.createElement('div');d.style.cssText=`display:grid;grid-template-rows:repeat(${n},1fr);height:min(${n*58}px,76vw);font-size:24px;align-items:center`;for(let i=0;i<n;i++){const s=document.createElement('div');s.textContent=i===r?t:'';d.appendChild(s);}return d;};
    box.append(side('🏔️',sr),g,side('🏘️',er));A.stage.appendChild(box);
    const svg=(b,wet)=>{const col=wet?'#2196f3':'#c8a06a',seg={1:'M50 50 L50 0',2:'M50 50 L100 50',4:'M50 50 L50 100',8:'M50 50 L0 50'};
      return `<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="${wet?'#e3f2fd':'#f5e6c8'}"/>${[1,2,4,8].filter(d=>b&d).map(d=>`<path d="${seg[d]}" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="13" fill="${col}"/></svg>`;};
    const draw=()=>{const {wet,ok}=flow();g.innerHTML='';tiles.forEach((b,i)=>{const d=document.createElement('div');d.style.cssText='aspect-ratio:1;cursor:pointer';d.innerHTML=svg(b,wet.has(i));d.onclick=()=>{tiles[i]=rotB(tiles[i]);ding();draw();};g.appendChild(d);});
      const p=[...wet].filter(i=>onPath.has(i)).length/path.length;A.prog(ok?1:Math.min(.95,p));A.info(`💧 ${Math.round((ok?1:p)*100)}%`);if(ok)A.finish({ok:true});};draw();}});

/* 9 一觸即發：反應力 */
def({id:'yichu',name:'一觸即發',icon:'🥁',kind:'time',limit:lv=>35,
  desc:'鼓變紅色、出現「敲！」的瞬間，用最快的速度敲下去！太早敲會加罰 1 秒。',how:lv=>`共 ${[3,4,5][lv-1]} 次，比總反應時間。按空白鍵／G／手把Ⓐ，或直接點鼓。`,
  cpu:[[.97,1.2,2.2],[.95,1.6,3],[.93,2,3.8]],
  init(A){const R=[3,4,5][A.lv-1];let k=0,state='wait',t0=0,total=0,tm=null;const drum=document.createElement('div');drum.style.cssText='width:min(260px,70vw);aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:900;color:#fff;cursor:pointer;transition:background .05s;user-select:none';A.stage.appendChild(drum);
    const arm=()=>{state='wait';drum.style.background='#8d6e63';drum.textContent='準備…';tm=setTimeout(()=>{state='go';t0=now();drum.style.background='#e53935';drum.textContent='敲！🥁';try{tone(660,.08,'square',.07);}catch(e){}},900+A.R()*2200);};
    const hit=()=>{if(state==='wait'){clearTimeout(tm);total+=1000;flashBad(drum);A.penalty(0);A.msg('太早了！加罰 1 秒');arm();return;}
      if(state!=='go')return;const rt=now()-t0;total+=rt;k++;state='rest';drum.style.background='#43a047';drum.textContent=`${Math.round(rt)} 毫秒`;A.prog(k/R);A.info(`${k} / ${R}`);
      if(k>=R){A.finish({ok:true,ms:total});return;}setTimeout(arm,900);};
    drum.addEventListener('pointerdown',e=>{e.preventDefault();hit();});A.onKey=(kk,dn)=>{if(dn&&kk==='a')hit();};A.info(`0 / ${R}`);A.cleanup=()=>clearTimeout(tm);arm();}});

/* 10 百步穿楊：打靶 */
def({id:'baibu',name:'百步穿楊',icon:'🎯',kind:'score',limit:lv=>25,
  desc:'箭靶會一下子出現又消失，快點射中它！不要射到鴿子🕊️（扣 2 分）。',how:lv=>'用手指或滑鼠點箭靶。',
  cpu:[[10,20],[9,18],[8,16]],
  init(A){const area=document.createElement('div');area.style.cssText='position:relative;width:min(420px,92vw);height:min(380px,52vh);background:linear-gradient(#cfe8ff,#eaf7e0);border-radius:14px;border:3px solid #c9a66b;overflow:hidden';A.stage.appendChild(area);
    const life=[1300,950,700][A.lv-1],every=[.75,.58,.45][A.lv-1];let acc=0,score=0;
    A.onTick=(dt)=>{acc+=dt;while(acc>every){acc-=every;const bad=A.R()<.2,t=document.createElement('div');const s=[64,54,46][A.lv-1];
        t.style.cssText=`position:absolute;left:${A.R()*85}%;top:${A.R()*82}%;font-size:${s}px;cursor:pointer;line-height:1;transition:transform .1s`;t.textContent=bad?'🕊️':'🎯';
        t.addEventListener('pointerdown',e=>{e.preventDefault();if(t.dataset.h)return;t.dataset.h=1;if(bad){score=Math.max(0,score-2);flashBad(area);}else{score++;ding();}t.style.transform='scale(1.4)';t.style.opacity='.3';A.setScore(score);A.info(`🎯 ${score}`);setTimeout(()=>t.remove(),150);});
        area.appendChild(t);setTimeout(()=>t.remove(),life);}};A.info('🎯 0');}});

/* 11 過目不忘：記憶順序 */
def({id:'guomu',name:'過目不忘',icon:'🧠',kind:'score',limit:lv=>60,
  desc:'格子會依序亮起來，記住順序再照著點一次！每答對一次，順序就多一個。',how:lv=>'看完亮燈後，依序點格子。點錯就結束，分數是記住的最長長度。',
  cpu:[[4,8],[4,7],[3,6]],
  init(A){const n=[4,6,9][A.lv-1],cols=[2,3,3][A.lv-1],sp=[550,430,330][A.lv-1],IC=['🌸','🌙','🏮','🍵','📜','🎐','🐟','⛰️','🎋'],CO=['#ffcdd2','#c5cae9','#ffe0b2','#c8e6c9','#fff9c4','#b3e5fc','#f8bbd0','#d7ccc8','#dcedc8'];
    let seq=[],inp=0,best=0,busy=true;const cells=[...Array(n).keys()].map(i=>{const c=cell(IC[i]);c.style.background=CO[i];c.onclick=()=>press(i);return c;});A.stage.appendChild(grid(cols,cells,cols*110));
    const lit=async i=>{cells[i].style.transform='scale(1.12)';cells[i].style.filter='brightness(1.25)';cells[i].style.outline='5px solid #f0b429';try{tone(330+i*70,.18,'triangle',.07);}catch(e){}await wait(sp*.7);cells[i].style.transform='';cells[i].style.filter='';cells[i].style.outline='';await wait(sp*.3);};
    const next=async()=>{busy=true;seq.push(Math.floor(A.R()*n));if(seq.length===1){seq.push(Math.floor(A.R()*n));seq.push(Math.floor(A.R()*n));}A.msg('仔細看…');await wait(500);for(const i of seq){if(A.ended)return;await lit(i);}inp=0;busy=false;A.msg('換你了！');};
    const press=i=>{if(busy||A.ended)return;lit(i);if(i===seq[inp]){inp++;if(inp===seq.length){best=seq.length;A.setScore(best);A.info(`🧠 ${best}`);next();}}else{flashBad(cells[i]);A.msg('記錯了！');A.finish({ok:true,score:best});}};
    A.info('🧠 0');next();}});

/* 12 井然有序：依序點數字 */
def({id:'jingran',name:'井然有序',icon:'🔢',kind:'time',limit:lv=>60,
  desc:'數字被打亂了，從小到大依序點完！',how:lv=>'照 1、2、3…的順序點。'+(lv>=3?'這關用國字數字（一、二、三…）！':'')+'點錯要多加 1 秒。',
  cpu:[[.95,8,15],[.85,16,28],[.7,30,50]],
  init(A){const s=[3,4,5][A.lv-1],N=s*s,CN=['','一','二','三','四','五','六','七','八','九','十'];const lab=k=>A.lv>=3?(k<=10?CN[k]:k<20?'十'+CN[k-10]:'二十'+(k>20?CN[k-20]:'')):String(k);
    let nx=1;const order=shuffleR([...Array(N).keys()].map(i=>i+1),A.R);
    const cells=order.map(k=>{const c=cell(lab(k),A.lv>=3?'20px':'26px');c.onclick=()=>{if(c.dataset.ok)return;if(k===nx){c.dataset.ok=1;c.classList.add('ok');nx++;ding();A.prog((nx-1)/N);A.info(`下一個：${nx<=N?lab(nx):'完成'}`);if(nx>N)A.finish({ok:true});}else{flashBad(c);A.penalty(1000);}};return c;});
    A.stage.appendChild(grid(s,cells,s*80));A.info(`下一個：${lab(1)}`);}});

/* 13 打草驚蛇：打地鼠 */
def({id:'dacao',name:'打草驚蛇',icon:'🐍',kind:'score',limit:lv=>25,
  desc:'草叢裡的蛇探出頭來了，快敲牠！小白兔🐇是好朋友，敲到要扣 2 分。',how:lv=>'用手指或滑鼠點探出頭的蛇。',
  cpu:[[11,20],[10,19],[9,17]],
  init(A){const cols=A.lv>=3?4:3,n=cols*3,every=[.65,.52,.42][A.lv-1],life=[950,780,620][A.lv-1];let acc=0,score=0;
    const holes=[...Array(n).keys()].map(()=>{const c=cell('🌿');c.style.background='#a5d6a7';c.style.fontSize='34px';return c;});A.stage.appendChild(grid(cols,holes,cols*100));
    holes.forEach(h=>h.addEventListener('pointerdown',e=>{e.preventDefault();const t=h.dataset.t;if(!t)return;h.dataset.t='';if(t==='s'){score++;ding();h.textContent='💥';}else{score=Math.max(0,score-2);flashBad(h);h.textContent='😢';}A.setScore(score);A.info(`🐍 ${score}`);setTimeout(()=>{if(!h.dataset.t)h.textContent='🌿';},200);}));
    A.onTick=(dt)=>{acc+=dt;while(acc>every){acc-=every;const free=holes.filter(h=>!h.dataset.t);if(!free.length)continue;const h=pickR(free,A.R),t=A.R()<.8?'s':'r';h.dataset.t=t;h.textContent=t==='s'?'🐍':'🐇';
        setTimeout(()=>{if(h.dataset.t===t){h.dataset.t='';h.textContent='🌿';}},life);}};A.info('🐍 0');}});

/* 14 目不暇給：辨認字的顏色 */
def({id:'mubu',name:'目不暇給',icon:'🎨',kind:'score',limit:lv=>25,
  desc:'看「字的顏色」，不是看字！例如藍色寫的「紅」，要選藍色。',how:lv=>'點下面顏色正確的按鈕。答錯扣 1 分。',
  cpu:[[10,18],[9,16],[8,15]],
  init(A){const C=[['紅','#e53935'],['藍','#1e88e5'],['綠','#43a047'],['黃','#f9a825'],['紫','#8e24aa']].slice(0,A.lv>=3?5:4);let score=0,cur=null,lock=0;
    const word=document.createElement('div');word.style.cssText='font-size:96px;font-weight:900;line-height:1.1';A.stage.appendChild(word);
    const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center';A.stage.appendChild(row);
    const nextW=()=>{const t=pickR(C,A.R);let ink=t;if(A.R()<.75)do{ink=pickR(C,A.R);}while(ink===t);cur=ink;word.textContent=t[0];word.style.color=ink[1];};
    shuffleR(C,A.R).forEach(c=>{const b=document.createElement('button');b.className='mgbtn';b.style.cssText=`background:${c[1]};box-shadow:0 4px 0 #0003;width:80px;height:64px;font-size:16px`;b.textContent=' ';
      b.onclick=()=>{if(A.ended||lock>now())return;if(c===cur){score++;ding();}else{score=Math.max(0,score-1);flashBad(word);lock=now()+400;}A.setScore(score);A.info(`🎨 ${score}`);nextW();};row.appendChild(b);});
    nextW();A.info('🎨 0');}});

/* 15 物以類聚：分類 */
def({id:'wuyi',name:'物以類聚',icon:'🧺',kind:'score',limit:lv=>25,
  desc:'把中間出現的東西，放進正確的籃子！',how:lv=>'按左／右鍵（A／D），或點左右的籃子。分錯扣 1 分。',
  cpu:[[11,20],[10,18],[9,17]],
  init(A){const SETS=[[['📚 書房用品',['🖌️','📜','🪶','📖','🖋️','📝']],['🍡 點心',['🥮','🍡','🥟','🍵','🍙','🍰']]],[['🎵 樂器',['🪕','🥁','🎻','🎺','🎷','🪈']],['✏️ 文具',['✏️','📏','📐','📎','✂️','🖍️']]],[['☁️ 天上的',['☁️','🌙','⭐','☀️','🌈','🪁','🦅']],['🌊 水裡的',['🐟','🐳','🐙','🦀','🐢','🐠','🦑']]]];
    const [Lc,Rc]=SETS[A.lv-1];let score=0,cur=null,side=0,lock=0;
    const wrap=document.createElement('div');wrap.style.cssText='display:flex;align-items:center;gap:12px;width:100%;justify-content:center';
    const mk=(c,s)=>{const b=document.createElement('button');b.className='mgbtn sec';b.style.cssText='width:min(150px,30vw);height:150px;font-size:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px';b.innerHTML=`<span style="font-size:42px">🧺</span>${esc(c[0])}`;b.onclick=()=>put(s);return b;};
    const item=document.createElement('div');item.style.cssText='font-size:80px;min-width:100px;text-align:center';wrap.append(mk(Lc,0),item,mk(Rc,1));A.stage.appendChild(wrap);
    const nextI=()=>{side=A.R()<.5?0:1;cur=pickR((side?Rc:Lc)[1],A.R);item.textContent=cur;item.style.transform=`rotate(${A.R()*20-10}deg)`;};
    const put=s=>{if(A.ended||lock>now())return;if(s===side){score++;ding();}else{score=Math.max(0,score-1);flashBad(item);lock=now()+350;}A.setScore(score);A.info(`🧺 ${score}`);nextI();};
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='left')put(0);if(k==='right')put(1);};nextI();A.info('🧺 0');}});

/* 16 穩如泰山：保持平衡 */
def({id:'wenru',name:'穩如泰山',icon:'🍵',kind:'score',limit:lv=>20,
  desc:'讓茶杯🍵一直待在會移動的綠色區域裡！按住會往上飄，放開會往下掉。',how:lv=>'按住空白鍵／G／手把Ⓐ，或按住下面的「按住」按鈕。分數是待在區域裡的時間。',
  cpu:[[80,150],[70,140],[55,120]],
  init(A){const Hh=360,W=120,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);cv.style.width='120px';A.stage.appendChild(cv);padBtns(['a'],{cls:'',aLabel:'✋ 按住'});
    cv.addEventListener('pointerdown',e=>{e.preventDefault();IN.hold.a=true;});cv.addEventListener('pointerup',()=>IN.hold.a=false);cv.addEventListener('pointerleave',()=>IN.hold.a=false);
    const zh=[80,62,48][A.lv-1];let y=Hh/2,v=0,t=0,inside=0;const f1=.6+A.R(),f2=1.3+A.R()*1.5,ph=A.R()*6;
    A.onTick=(dt)=>{t+=dt;const zc=Hh/2+Math.sin(t*f1*[1,1.25,1.5][A.lv-1]+ph)*(Hh*.28)+Math.sin(t*f2)*(Hh*.1);v+=(IN.hold.a?-520:420)*dt;v=Math.max(-260,Math.min(260,v));y+=v*dt;if(y<14){y=14;v=0;}if(y>Hh-14){y=Hh-14;v=0;}
      const ok=Math.abs(y-zc)<zh/2;if(ok)inside+=dt;const sc=Math.round(inside*10);
      x.fillStyle='#f5e6c8';x.fillRect(0,0,W,Hh);x.fillStyle=ok?'#66bb6a':'#a5d6a7';x.fillRect(20,zc-zh/2,W-40,zh);x.font='30px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🍵',W/2,y);
      A.setScore(sc);A.info(`⏱️ ${(inside).toFixed(1)} 秒`);};}});

/* ---------------- 執行一個小遊戲 ---------------- */
const LVN=['','⭐','⭐⭐','⭐⭐⭐'];
function resText(g,r){if(!r)return '😴 沒有參加';if(g.kind==='time')return r.ok?`✅ ${(r.ms/1000).toFixed(1)} 秒`:`⌛ 未完成（${Math.round((r.prog||0)*100)}%）`;return `🏅 ${r.score||0} 分`;}
function resVal(g,r){if(!r)return 0;if(g.kind==='time')return r.ok?1e6-Math.min(r.ms,999000):Math.round((r.prog||0)*1000);return r.score||0;}
async function play(g,lv,seed,who,opt){
  opt=opt||{};const R=mulberry(seed>>>0);const lim=g.limit(lv)*1000;
  ovShow(true);setHead(`${g.icon} ${g.name}`,`${LVN[lv]}　限時 ${lim/1000} 秒`,who?`👤 ${who}`:'');setBar(1);
  H.b.innerHTML=`<div class="mgintro"><div class="big">${g.icon}</div><h3>${esc(g.name)}</h3><div>${g.desc}</div><div class="how">🎮 ${g.how(lv)}<br>${g.kind==='time'?'⏱️ 越快完成越好，時間到還沒完成就比進度。':'🏅 時間內分數越高越好。'}</div>${who?`<div style="font-size:20px;font-weight:800">輪到：${esc(who)}</div>`:''}</div>`;
  H.f.innerHTML='';
  await new Promise(res=>{
    if(opt.auto){let k=Math.ceil((opt.auto||3000)/1000);const s=document.createElement('div');s.className='mgmsg';H.b.appendChild(s);const tk=()=>{s.textContent=`${k} 秒後開始…`;if(k--<=0)return res();setTimeout(tk,1000);};tk();return;}
    const b=document.createElement('button');b.className='mgbtn';b.textContent='▶ 開始（Enter／Ⓐ）';b.onclick=()=>{IN.fn=null;res();};H.f.appendChild(b);
    window.MG_PAD=true;IN.fn=(k,dn)=>{if(dn&&k==='a'){IN.fn=null;res();}};
    let left=15;const s=document.createElement('div');s.className='mgmsg';s.style.fontSize='14px';H.b.appendChild(s);
    const tk=()=>{if(!ov.classList.contains('on')||IN.fn===null&&left<15)return;s.textContent=`（${left} 秒後自動開始）`;if(left--<=0){IN.fn=null;return res();}setTimeout(tk,1000);};tk();
  });
  H.f.innerHTML='';
  for(const c of ['3','2','1']){H.b.innerHTML=`<div class="mgcd">${c}</div>`;try{tone(523,.12,'square',.07);}catch(e){}await wait(650);}
  H.b.innerHTML='';try{tone(1046,.18,'square',.08);}catch(e){}
  return await new Promise(resolve=>{
    let ended=false,pen=0,prog=0,score=0,raf=0,last=now();const t0=now();
    const A={stage:H.b,lv,R,ended:false,onKey:null,onTick:null,cleanup:null,
      info:t=>{H.i.textContent=t;},msg:t=>{let m=H.b.querySelector('.mgmsg.live');if(!m){m=document.createElement('div');m.className='mgmsg live';H.b.prepend(m);}m.textContent=t;},
      prog:p=>{prog=Math.max(prog,p);},setScore:s=>{score=s;},penalty:ms=>{pen+=ms;},
      finish:r=>{if(ended)return;ended=true;A.ended=true;cancelAnimationFrame(raf);window.MG_PAD=false;IN.fn=null;IN.hold={};try{A.cleanup&&A.cleanup();}catch(e){}
        const ms=r.ms!=null?r.ms+pen:Math.round(now()-t0+pen);const out=g.kind==='time'?{ok:!!r.ok,ms,prog:r.ok?1:prog}:{ok:true,score:r.score!=null?r.score:score};
        H.f.innerHTML='';setTimeout(()=>{H.b.innerHTML=`<div class="mgres">${g.kind==='time'?(out.ok?'🎉 完成！':'⌛ 時間到！'):'⏰ 時間到！'}<br>${resText(g,out)}</div>`;try{(out.ok&&g.kind==='time'||g.kind==='score'?SFX0.good:SFX0.badfx)();}catch(e){}},50);
        setTimeout(()=>resolve(out),1600);}};
    window.MG_PAD=true;IN.hold={};IN.fn=(k,dn)=>{A.onKey&&A.onKey(k,dn);};
    try{g.init(A);}catch(e){console.error(e);A.finish({ok:false});return;}
    const loop=()=>{if(ended)return;const t=now(),dt=Math.min(.05,(t-last)/1000);last=t;const el=t-t0;setBar(1-el/lim);
      if(A.onTick)try{A.onTick(dt,el);}catch(e){console.error(e);}
      if(el>=lim){A.finish(g.kind==='time'?{ok:false}:{});return;}raf=requestAnimationFrame(loop);};
    raf=requestAnimationFrame(loop);
  });
}
function cpuRes(g,lv,R){const c=g.cpu[lv-1];if(g.kind==='time'){const ok=R()<c[0];return ok?{ok:true,ms:Math.round((c[1]+R()*(c[2]-c[1]))*1000),prog:1}:{ok:false,ms:g.limit(lv)*1000,prog:.3+R()*.6};}
  return {ok:true,score:Math.round(c[0]+R()*(c[1]-c[0]))};}

/* ---------------- 設定（開關與發生機率） ---------------- */
const FREQ={off:{n:'🚫 關閉',d:'不會出現活動搶答題'},low:{n:'🌙 偶爾',d:'大富翁每 5 回合、問答每 8 題；隨機機率低'},std:{n:'⭐ 標準',d:'大富翁每 3 回合、問答每 5 題；偶爾隨機出現'},high:{n:'🔥 經常',d:'大富翁每 2 回合、問答每 3 題；常常隨機出現'}};
const PAR={off:{every:0,p:0,qe:0,qp:0},low:{every:5,p:.04,qe:8,qp:.04},std:{every:3,p:.07,qe:5,qp:.07},high:{every:2,p:.12,qe:3,qp:.12}};
function cfg(){if(typeof setup!=='object')return PAR.std;return PAR[setup.mgf||'std']||PAR.std;}
const sect=document.createElement('div');sect.className='sect';sect.id='secMG';sect.innerHTML='<h2>🎪 活動搶答題 <small>遊戲中出現小遊戲，闖關名次最好的先搶答，答對有獎勵、答錯不扣分</small></h2><div class="opts" id="mgOpts"></div>';
(function(){const ev=$q('#secEvent')||$q('#secDiff');if(ev&&ev.parentNode)ev.parentNode.insertBefore(sect,ev.nextSibling);})();
$q('#mgOpts').onclick=e=>{const b=e.target.closest('[data-mgf]');if(!b)return;setup.mgf=b.dataset.mgf;try{localStorage.setItem('gwMgf',setup.mgf);}catch(_){}drawOpts();};
function drawOpts(){setup.mgf=setup.mgf||(()=>{try{return localStorage.getItem('gwMgf')}catch(e){return null}})()||'std';
  $q('#mgOpts').innerHTML=Object.entries(FREQ).map(([k,v])=>`<button class="opt ${setup.mgf===k?'on':''}" data-mgf="${k}">${v.n}<br><small style="font-size:12px;opacity:.75">${v.d}</small></button>`).join('');
  sect.style.display=(MODE==='quiz'&&setup.qstyle==='mg')?'none':'';}
const _rs=renderSetup;
renderSetup=function(){const r=_rs.apply(this,arguments);
  if(MODE==='quiz'){const so=$q('#styleOpts');if(so&&!so.querySelector('[data-qs="mg"]')){const b=document.createElement('button');b.className='opt '+(setup.qstyle==='mg'?'on':'');b.dataset.qs='mg';b.innerHTML='🎪 活動搶答<br><small style="font-size:12px;opacity:.75">只玩小遊戲，名次最好的先搶答</small>';so.appendChild(b);}
    if(setup.qstyle==='mg')$q('#roundH').innerHTML='⏳ 關數 <small>總共玩幾關小遊戲・無回合＝一直玩到按「結算」</small>';}
  drawOpts();return r;};

/* ---------------- 大富翁：擂臺格 ---------------- */
CT.arena={n:'擂臺',i:'🎪',c:'#ffd0a8',d:'活動搶答題！所有玩家一起玩小遊戲，名次最好的先搶答，答對有銀兩和道具'};
const _ac=assignCells;
assignCells=function(){const r=_ac.apply(this,arguments);if(!G||!G.nodes)return r;if(cfg().every===0)G.nodes.forEach(n=>{if(n.type==='arena'){n.type='gold';n.amount=rnd(5,20)*100;}});
  else if(G.nodes.length>=60&&G.nodes.filter(n=>n.type==='arena').length<2){const c=G.nodes.filter(n=>n.type==='road'&&!n.fixedName&&!n.cluster);if(c.length)c[Math.floor(Math.random()*c.length)].type='arena';}return r;};

/* ---------------- 活動流程 ---------------- */
const MGW={};let SEQ=0,LASTG=[];
function chooseGame(){const pool=GAMES.filter(g=>!LASTG.includes(g.id));const g=pool[Math.floor(Math.random()*pool.length)]||GAMES[0];LASTG.push(g.id);if(LASTG.length>6)LASTG.shift();return g;}
const isNet=()=>typeof NET!=='undefined'&&NET.role==='host';
function bcast(o){if(isNet())netSend(o);}
function board(g,rows,msg){
  H.b.innerHTML=`<div class="mgboard">${rows.map((r,i)=>`<div class="row ${i===0&&r.v>0?'top':''}"><span class="rk">${r.v>0?['🥇','🥈','🥉','4'][i]||i+1:'—'}</span><span class="nm">${esc(r.name)}</span><span>${esc(r.txt)}</span></div>`).join('')}</div><div class="mgmsg">${esc(msg||'')}</div>`;
}
function showBoard(g,rows,msg){ovShow(true);setHead(`${g.icon} ${g.name}・成績`,'','');setBar(0);H.f.innerHTML='';board(g,rows,msg);bcast({t:'mgst',g:g.id,rows:rows.map(r=>({name:r.name,txt:r.txt,v:r.v})),msg:msg||''});}
async function askAnswer(p,q,opts,ctxMode){
  const html=`<div class="mgq"><div class="mgtag">🎪 活動搶答・${esc(p.name)} 搶答！</div><div class="qq">${q[0]}</div><div class="opts">${opts.map((o,i)=>`<button data-v="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}</div><div class="tbar"><i style="animation-duration:12s"></i></div><div style="font-size:13px;opacity:.7;margin-top:4px">限時 12 秒・答錯不扣分</div></div>`;
  if(p.cpu){await sleep(1500);return Math.random()<.6?opts.indexOf(q[1]):Math.floor(Math.random()*4);}
  const o={title:'🎪 活動搶答題',html,buttons:[]};
  ov.style.zIndex='45';
  let pr;if(p.remote&&isNet())pr=remoteModal(p,o);else pr=localModal(o);
  const v=await Promise.race([pr,wait(12000).then(()=>'__to')]);
  if(v==='__to'){closeModal();if(p.remote&&isNet()){for(const [id,e] of NET.pend)if(e.peer===p.remote){clearTimeout(e.timer);NET.pend.delete(id);}netSend({t:'mgclose'},p.remote);}}
  ov.style.zIndex='';return v==='__to'||v==null?-1:+v;
}
async function runEvent(ctx){
  const g0=GAME,QM=ctx.mode==='quiz',players=(QM?QZ.players.filter(p=>!p.out):G.players).slice(),g=chooseGame();
  let lv=ctx.lv;if(!lv){if(QM)lv={easy:1,mid:2,hard:3}[QZ.diff]||1+Math.floor(Math.random()*3);else lv=Math.min(3,1+Math.floor(3*(G.round-1)/Math.max(1,G.rounds)));}
  const id=++SEQ,base=Math.floor(Math.random()*1e9);
  try{
    try{musicDuck&&musicDuck(true);}catch(e){}
    if(QM)qzLog(`🎪 活動搶答題：${g.name}`);else log(`🎪 活動搶答題：${g.name}（${ctx.why||''}）`);
    toast(`🎪 活動搶答題：${g.icon} ${g.name}！`,2600);try{SFX0.round();}catch(e){}
    const res={},remotes=players.filter(p=>p.remote&&!p.cpu&&isNet());
    if(remotes.length){MGW[id]={};bcast({t:'mg',id,g:g.id,lv,seed:base,players:remotes.map(p=>[p.remote,p.idx,p.name])});}
    // 本機玩家輪流
    for(const p of players.filter(p=>!p.cpu&&!p.remote)){if(g0!==GAME)return;res[p.idx]=await play(g,lv,base+p.idx*7919,players.length>1?p.name:'');}
    // 電腦
    const R=mulberry(base^0x5bd1e995);players.filter(p=>p.cpu).forEach(p=>res[p.idx]=cpuRes(g,lv,R));
    // 等連線玩家
    if(remotes.length){ovShow(true);setHead(`${g.icon} ${g.name}`,'','');H.f.innerHTML='';H.b.innerHTML='<div class="mgmsg">⏳ 等待連線玩家完成…</div>';
      const until=Date.now()+(g.limit(lv)+25)*1000;
      while(Date.now()<until&&remotes.some(p=>!(MGW[id]||{})[p.remote])){if(g0!==GAME)return;await wait(300);}
      remotes.forEach(p=>{const r=(MGW[id]||{})[p.remote];if(r)res[p.idx]=r;});delete MGW[id];}
    if(g0!==GAME)return;
    const rows=players.map(p=>({p,name:p.name,txt:resText(g,res[p.idx]),v:resVal(g,res[p.idx])})).sort((a,b)=>b.v-a.v);
    const cand=rows.filter(r=>r.v>0).slice(0,3);
    if(QM&&rows[0]&&rows[0].v>0){rows[0].p.score+=300;qzLog(`🥇 ${rows[0].name} 闖關第一名 +300 分`);}
    showBoard(g,rows,cand.length?`🔔 ${cand[0].name} 第一個搶答！`:'😅 沒有人闖關成功，這次活動結束');
    await sleep(cand.length?3200:3000);
    let win=null;
    for(const r of cand){if(g0!==GAME)return;const p=r.p;
      showBoard(g,rows,`🔔 ${p.name} 搶答中…`);
      const pk=QM?qzPickQ():monoPickQ('culture');const q=pk.q,opts=shuffle([q[1],q[2],q[3],q[4]]);
      const v=await askAnswer(p,q,opts,ctx.mode);if(g0!==GAME)return;
      const ok=v>=0&&opts[v]===q[1];
      if(ok){win=p;let rw;
        if(QM){const add=1500*lv;p.score+=add;p.skill=Math.min(5,(p.skill||0)+1);rw=`+${fmt(add)} 分、技能 +1`;qzLog(`🎪 ${p.name} 搶答正確！${rw}`);renderQZ();}
        else{const m=gain(p,rnd(30,60)*100*lv);const k=pick(NORMAL_ITEMS());addItem(p,k);rw=`+${fmt(m)} 兩、${ITEMS[k].icon} ${ITEMS[k].name}`;log(`🎪 ${p.name} 搶答正確：${rw}`);renderAll();}
        showBoard(g,rows,`⭕ ${p.name} 答對了！${rw}（答案：${q[1]}）`);try{SFX0.good();}catch(e){}await sleep(3200);break;}
      else{showBoard(g,rows,`❌ ${p.name} ${v<0?'時間到':'答錯了'}，不扣分！${cand[cand.indexOf(r)+1]?'換下一位搶答':'正確答案：'+q[1]}`);try{SFX0.badfx();}catch(e){}if(QM)qzLog(`🎪 ${p.name} 搶答失敗`);else log(`🎪 ${p.name} 搶答失敗`);await sleep(2600);}
    }
  }finally{ovShow(false);ov.style.zIndex='';window.MG_PAD=false;bcast({t:'mgend',id});try{musicDuck&&musicDuck(false);}catch(e){}}
}
window.MG={GAMES,play,runEvent};

/* ---------------- 觸發：大富翁 ---------------- */
const _rcell=resolveCell;
resolveCell=async function(p){const c=G&&G.nodes&&G.nodes[p.pos];
  if(c&&c.type==='arena'){if(cfg().every===0)return notify(p,'🎪','擂臺休息中','今天擂臺沒有活動');G.mgLast=G.round;
    await notify(p,'🎪','活動搶答題！',`${p.name} 踩到擂臺，大家一起來闖關！`);return runEvent({mode:'mono',why:'擂臺'});}
  return _rcell.apply(this,arguments);};
const _rstart=roundStart;
roundStart=async function(){const r=await _rstart.apply(this,arguments);const C=cfg();
  if(C.every&&G&&G.round>1&&(G.round-1)%C.every===0&&!G.client){G.mgLast=G.round;await runEvent({mode:'mono',why:`第 ${G.round} 回合活動`});}return r;};
const _pturn=playTurn;
playTurn=async function(){const r=await _pturn.apply(this,arguments);const C=cfg();
  if(C.p&&G&&!G.client&&G.mgLast!==G.round&&Math.random()<C.p){G.mgLast=G.round;await runEvent({mode:'mono',why:'隨機活動'});}return r;};

/* ---------------- 觸發：機智問答＋「活動搶答」模式 ---------------- */
let qCount=0,qLast=-9;
async function quizMaybe(){if(!QZ||QZ.style==='mg'||QZ.over)return;const C=cfg();qCount++;
  if((C.qe&&qCount%C.qe===0)||(C.qp&&qCount-qLast>2&&Math.random()<C.qp)){qLast=qCount;await runEvent({mode:'quiz'});renderQZ();}}
['qzTurn','qzReadTurn','qzBuzz'].forEach(fn=>{if(typeof window[fn]!=='function')return;const o=window[fn];window[fn]=async function(){const r=await o.apply(this,arguments);await quizMaybe();return r;};});
const _qloop=qzLoop;
qzLoop=async function(){qCount=0;qLast=-9;if(!QZ||QZ.style!=='mg')return _qloop.apply(this,arguments);
  const g=GAME,N=QZ.rounds||9999;
  try{await startIntro({noOrd:true,ps:QZ.players.map(p=>({n:p.name,c:p.color,id:p.char.id})),sub:`🎪 活動搶答・${QZ.rounds?`共 ${QZ.rounds} 關`:'無回合'}`},true);
    for(let i=1;i<=N;i++){if(g!==GAME)return;QZ.round=i;renderQZ();qzLog(`── 第 ${i} 關 ──`);
      $q('#qzStage').innerHTML=`<div style="text-align:center;font-size:28px;font-weight:800;padding:30px">🎪 第 ${i} 關<br><small style="font-size:16px">小遊戲闖關，名次最好的先搶答！</small></div>`;
      await sleep(900);await runEvent({mode:'quiz'});if(g!==GAME)return;renderQZ();if(qzEnd()||QZ.stop)break;await sleep(500);}
    if(g===GAME)qzOver();}catch(e){if(e.message!=='abort')throw e;}};

/* 標題畫面：新增「🎪 活動搶答」 */
(function(){const qb=$q('#title [data-mode="quiz"]');if(!qb)return;const b=document.createElement('button');b.className='tt-mode q';b.textContent='🎪 活動搶答';b.style.background='#e2553d';b.style.boxShadow='0 5px 0 #b33a26,0 8px 20px rgba(0,0,0,.18)';
  b.addEventListener('click',e=>{e.stopPropagation();setup.qstyle='mg';window.__mgPick=true;qb.click();window.__mgPick=false;});qb.parentNode.appendChild(b);
  qb.addEventListener('click',()=>{if(!window.__mgPick&&setup.qstyle==='mg')setup.qstyle='turn';},true);})();

/* ---------------- 連線：房客端 ---------------- */
if(typeof hostMsg==='function'){
  const _hm=hostMsg;hostMsg=function(m,peer){if(m&&m.t==='mgr'){const w=MGW[m.id];if(w&&m.r&&typeof m.r==='object')w[peer]={ok:!!m.r.ok,ms:+m.r.ms||0,prog:+m.r.prog||0,score:+m.r.score||0};return;}return _hm.apply(this,arguments);};
  const _cm=clientMsg;clientMsg=function(m,peer){
    if(m&&(m.t==='mg'||m.t==='mgst'||m.t==='mgend'||m.t==='mgclose')){if(NET.host&&peer!==NET.host)return;
      if(m.t==='mgclose'){closeModal();return;}
      if(m.t==='mgend'){if(!window.MG_PAD)ovShow(false);return;}
      const g=GAMES.find(x=>x.id===m.g);if(!g)return;
      if(m.t==='mgst'){if(window.MG_PAD)return;ovShow(true);setHead(`${g.icon} ${g.name}・成績`,'','');setBar(0);H.f.innerHTML='';board(g,(m.rows||[]).map(r=>({name:String(r.name||''),txt:String(r.txt||''),v:+r.v||0})),String(m.msg||''));return;}
      const me=(m.players||[]).find(x=>x[0]===NET.me);if(!me)return;
      (async()=>{const r=await play(g,Math.max(1,Math.min(3,+m.lv||1)),(+m.seed||1)+(+me[1]||0)*7919,'',{auto:3000});netSend({t:'mgr',id:m.id,r});
        if(ov.classList.contains('on')){setHead(`${g.icon} ${g.name}`,'','');H.f.innerHTML='';H.b.innerHTML='<div class="mgmsg">⏳ 等待其他玩家完成…</div>';}})();
      return;}
    return _cm.apply(this,arguments);};
}
})();

/* 活動搶答模式：上方標題顯示「活動搶答・第 N 關」 */
(function(){if(typeof renderQZ!=='function')return;const _r=renderQZ;
renderQZ=function(){const r=_r.apply(this,arguments);try{if(QZ&&QZ.style==='mg'){const e=document.querySelector('#qzRound span');if(e)e.innerHTML=`🎪 活動搶答・第 ${QZ.round||1}${QZ.rounds?' / '+QZ.rounds:''} 關`;}}catch(_){}return r;};})();

/* 說明：自動補上「活動搶答題」段落（兩個版本共用） */
(function(){const box=document.querySelector('#mbox');if(!box||!window.MG)return;
const list=()=>MG.GAMES.map(g=>`${g.icon} ${g.name}`).join('、');
function add(){const r=box.querySelector('.rules');if(!r||r.querySelector('.mgHelp'))return;
  const quiz=typeof MODE!=='undefined'&&MODE==='quiz';const d=document.createElement('div');d.className='mgHelp';
  d.innerHTML=`<h4>🎪 活動搶答題</h4><ul>
<li>遊戲中會突然出現小遊戲（共 ${MG.GAMES.length} 種，限時最多 60 秒）：${list()}。</li>
<li>${quiz?'每答幾題會出現一次，也可能隨機發生。':'觸發方式：踩到 🎪 擂臺格、每隔固定回合、或隨機發生。'}開始前會顯示標題與說明，按「開始」（Enter／Ⓐ）才計時。</li>
<li>同一台裝置的玩家輪流玩、比成績；連線時每個人在自己的螢幕上同時玩，別人看不到。電腦玩家依難度自動給成績。</li>
<li>闖關最快（或分數最高）的前 3 名依序搶答一題：答對有獎勵，答錯不扣分，換下一名。</li>
<li>獎勵：${quiz?'分數 +1500×難度、技能 +1；闖關第一名另外 +300 分。':'銀兩 3000～6000×難度＋隨機一個道具。'}</li>
<li>設定畫面「🎪 活動搶答題」可以選：🚫 關閉／🌙 偶爾／⭐ 標準／🔥 經常，決定出現的頻率與機率。</li>
<li>標題畫面「🎪 活動搶答」：只玩小遊戲的模式，每一關都是小遊戲＋搶答（同一台裝置遊玩）。</li></ul>`;
  const k=[...r.querySelectorAll('h4')].find(h=>/鍵盤與手把/.test(h.textContent));r.insertBefore(d,k||null);}
new MutationObserver(add).observe(box,{childList:true,subtree:true});})();
