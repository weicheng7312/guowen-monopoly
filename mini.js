/* ================================================================
   國文大富翁・小遊戲搶答題 v2（小遊戲闖關 → 第一名搶答）
   - 大富翁：踩到「🎪 擂臺」、固定回合、隨機發生（設定畫面可調、可選小遊戲）
   - 題庫搶答：每幾題固定／隨機；另有「🎪 小遊戲搶答」模式（只玩小遊戲，可自選小遊戲）
   - 連線（網站版）：每位玩家在自己的螢幕同時闖關
   - 所有小遊戲都用「分數」比：做對加分、做錯扣分，完成還有剩餘秒數加分
   ================================================================ */
(function(){
'use strict';
const $q=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const now=()=>performance.now();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let SHK=false;
const su=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const snd=(...a)=>{try{tone(...a);}catch(e){}};

/* ---------------- 背景圖案 ---------------- */
const BGS={
  paper:`${su(`<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><g fill='#ecd3a3' opacity='.55'><path d='M14 52c4-14 22-16 28-6 6-12 26-10 28 4 12 0 16 14 6 18H18c-10 0-12-12-4-16z'/><path d='M100 140c3-10 16-12 20-4 4-8 18-7 20 3 9 0 11 10 4 13h-40c-7 0-9-8-4-12z'/></g><g font-family='serif' font-size='28' fill='#b5462b' opacity='.07'><text x='112' y='56'>詩</text><text x='30' y='150'>文</text></g><circle cx='150' cy='100' r='3' fill='#d9b77a' opacity='.5'/><circle cx='70' cy='92' r='2' fill='#d9b77a' opacity='.5'/></svg>`)}, linear-gradient(#fdf5e4,#f6e6c6)`,
  ink:`${su(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 130' preserveAspectRatio='none'><path d='M0 130V70l40-30 30 22 50-50 45 40 30-18 55 45 40-35 50 30 60-20v76z' fill='#9aa3a0' opacity='.35'/><path d='M0 130V95l55-25 40 18 60-35 50 30 45-12 60 28 50-22 40 14v39z' fill='#5f6b66' opacity='.4'/><path d='M0 130v-18l80-10 70 8 90-12 80 10 80-6v28z' fill='#3d4a44' opacity='.35'/></svg>`)} bottom/100% 34% no-repeat, ${su(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><circle cx='30' cy='30' r='26' fill='#d9534f' opacity='.75'/></svg>`)} right 26px top 18px/54px no-repeat, linear-gradient(#f8f4ea,#e9e1cf)`,
  space:`${su(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><g fill='#fff'><circle cx='20' cy='30' r='1.4'/><circle cx='90' cy='12' r='1'/><circle cx='160' cy='50' r='1.8' opacity='.8'/><circle cx='200' cy='140' r='1'/><circle cx='60' cy='110' r='1.2' opacity='.7'/><circle cx='130' cy='170' r='1.6'/><circle cx='30' cy='190' r='1' opacity='.6'/><circle cx='110' cy='80' r='.8'/><circle cx='185' cy='205' r='1.2' opacity='.7'/></g><path d='M150 95l3 7 7 3-7 3-3 7-3-7-7-3 7-3z' fill='#ffe9a8' opacity='.8'/></svg>`)}, ${su(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><circle cx='60' cy='60' r='34' fill='#f6c768'/><ellipse cx='60' cy='60' rx='58' ry='12' fill='none' stroke='#ffd98a' stroke-width='5' opacity='.8' transform='rotate(-18 60 60)'/></svg>`)} left 18px bottom 14px/70px no-repeat, radial-gradient(circle at 70% 20%,#34407a,#121836 70%)`,
  bamboo:`${su(`<svg xmlns='http://www.w3.org/2000/svg' width='140' height='220'><g stroke='#8dc27a' stroke-width='9' opacity='.45'><line x1='22' y1='0' x2='22' y2='220'/><line x1='96' y1='0' x2='96' y2='220'/></g><g stroke='#6aa85a' stroke-width='3' opacity='.45'><line x1='16' y1='60' x2='28' y2='60'/><line x1='16' y1='150' x2='28' y2='150'/><line x1='90' y1='30' x2='102' y2='30'/><line x1='90' y1='120' x2='102' y2='120'/></g><g fill='#7dbb69' opacity='.45'><path d='M28 58c18-10 30-8 40-2-14 4-26 6-40 2z'/><path d='M102 118c-18-10-30-8-40-2 14 4 26 6 40 2z'/></g></svg>`)}, linear-gradient(#f1f9ea,#d7ecc9)`,
  sea:`${su(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='60'><path d='M0 40c15-12 30-12 45 0s30 12 45 0 30-12 45 0' fill='none' stroke='#fff' stroke-width='3' opacity='.35'/><path d='M-60 15c15-10 30-10 45 0s30 10 45 0 30-10 45 0 30-10 45 0 30-10 45 0' fill='none' stroke='#fff' stroke-width='2' opacity='.25'/></svg>`)}, linear-gradient(#bfe6ff,#7cc4ec)`
};

/* ---------------- 樣式 ---------------- */
const css=document.createElement('style');
css.textContent=`
#mgOv{position:fixed;inset:0;z-index:47;background:rgba(30,18,8,.88);display:none;align-items:center;justify-content:center;padding:8px}
#mgOv.on{display:flex}
#mgOv .mgp{background:#fff8ec;border:5px solid #c9a66b;border-radius:24px;width:min(720px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.35)}
#mgOv .mgh{background:linear-gradient(#f6dfb2,#efcf92);padding:6px 12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mgh .mgi{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:46%}
#mgOv .mgt{font-size:21px;font-weight:800;color:#6b3410}
#mgOv .mgw{font-size:13px;background:#fff;border-radius:12px;padding:2px 9px;font-weight:700}
#mgOv .mgi{margin-left:auto;font-weight:800;font-size:15px;color:#6b3410}
#mgOv .mgsc{font-weight:900;font-size:22px;background:#fff;border:3px solid #f0b429;border-radius:14px;padding:0 10px;color:#7a3b12;min-width:74px;text-align:center;transition:transform .12s}
#mgOv .mgsc:empty{display:none}
#mgOv .mgsc.gup{transform:scale(1.18);border-color:#2e8b57;color:#2e8b57}
#mgOv .mgsc.gdn{transform:scale(.9);border-color:#d9534f;color:#d9534f}
#mgOv .mgbar{height:8px;background:#e8d7b4;width:100%}
#mgOv .mgbar i{display:block;height:100%;background:linear-gradient(90deg,#2e8b57,#f0b429,#d9534f);width:100%;transform-origin:left;transition:none}
#mgOv .mgtop{padding:4px 10px 5px;background:#fff8e6;border-bottom:2px solid #e2cfa6;text-align:center;display:flex;flex-direction:column;gap:3px;align-items:center}
#mgOv .mgtop{display:none!important}
#mgOv .mgtp{flex-basis:100%;font-size:13px;font-weight:700;color:#5a3d22;line-height:1.3;text-align:center;margin-top:-2px}
#mgOv .mgtp:empty{display:none}
#mgOv .mgtp b{font-weight:900}
.mgin{display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
@media (max-width:480px){#mgOv .mgw{display:none}#mgOv .mgt{font-size:18px}#mgOv .mgsc{font-size:18px;min-width:60px}#mgOv .mgh{padding:4px 10px;gap:6px}}
#mgOv .mgtop .tp{font-size:17px;font-weight:800;color:#5a3d22;line-height:1.35}
#mgOv .mgb{flex:1;min-height:0;overflow:auto;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;justify-content:safe center;gap:10px;position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#mgOv .mgf{padding:8px 12px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;border-top:2px dashed #e2cfa6;background:#fff8ec}
#mgOv .mgf:empty{display:none}
.mgb.bg-paper{background:${BGS.paper}}.mgb.bg-ink{background:${BGS.ink}}.mgb.bg-space{background:${BGS.space}}.mgb.bg-bamboo{background:${BGS.bamboo}}.mgb.bg-sea{background:${BGS.sea}}
.mgb.bg-space .mgmsg,.mgb.bg-space .mgintro{color:#fff;text-shadow:0 2px 4px #000}
.mgb.bg-space .mgintro .how{color:#5a3d22;text-shadow:none}
.mgbtn{font:inherit;font-size:20px;font-weight:800;border:0;border-radius:16px;padding:12px 20px;background:#2e8b57;color:#fff;box-shadow:0 4px 0 #1f6640;cursor:pointer;min-width:64px;touch-action:manipulation}
.mgbtn.sec{background:#fff;color:#5a3d22;border:3px solid #c9a66b;box-shadow:0 3px 0 #e2cfa6}
.mgbtn:active{transform:translateY(3px);box-shadow:none}
.mgbtn.dir{font-size:28px;width:72px;height:60px;padding:0}
#mgOv .mgcnt{position:absolute;left:12px;z-index:6;font-size:46px;line-height:1;font-weight:900;color:rgba(90,61,34,.32);pointer-events:none;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 rgba(255,255,255,.6)}
#mgOv .mgcnt.red{color:rgba(217,52,43,.8);animation:mgblink .5s infinite alternate}
#mgOv .mgcnt:empty{display:none}
.mgintro{text-align:center;line-height:1.65;max-width:560px}
.mgintro .big{font-size:54px}
.mgintro h3{margin:2px 0;font-size:28px;color:#7a3b12}
.mgb.bg-space .mgintro h3{color:#ffd98a}
.mgintro .how{background:#fffdf7;border:2px solid #e2cfa6;border-radius:14px;padding:8px 12px;margin:8px 0;text-align:left}
.mgintro .idiom{background:#fff3dc;border:2px dashed #d9b77a;border-radius:14px;padding:6px 12px;margin:6px 0;text-align:left;font-size:15px;color:#5a3d22}
.mgintro .idiom b{color:#7a3b12}
.mgintro .lim{font-size:18px;font-weight:800}
.mgintro .av{width:64px;height:64px;vertical-align:middle}
.mgcd{font-size:96px;font-weight:900;color:#d9534f;text-shadow:0 4px 0 #fff}
.mgcdT{font-size:min(130px,28vw);font-weight:900;color:rgba(217,83,79,.72);text-shadow:0 0 14px rgba(255,255,255,.95),0 4px 0 rgba(255,255,255,.7);animation:mgcdP .6s ease-out;pointer-events:none;line-height:1}
.mgcdT.go{font-size:min(80px,18vw);color:rgba(46,139,87,.85);animation:mgcdG .55s ease-out forwards}
@keyframes mgcdP{0%{transform:scale(1.6);opacity:0}35%{opacity:1}100%{transform:scale(1)}}@keyframes mgcdG{0%{transform:scale(.7);opacity:0}30%{opacity:1;transform:scale(1.1)}100%{opacity:0;transform:scale(1.3)}}
.mgres{font-size:30px;font-weight:900;text-align:center;background:#fffdf7;border:3px solid #e2cfa6;border-radius:20px;padding:14px 26px;line-height:1.5}
.mgres small{font-size:17px;font-weight:700;color:#7a5a3a}
.mgboard{width:100%;max-width:540px}
.mgboard .row{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e8d7b4;border-radius:14px;padding:6px 10px;margin:6px 0;font-size:17px}
.mgboard .row.top{border-color:#f0b429;background:#fff7dc}
.mgboard .rk{font-size:22px;width:34px;text-align:center}
.mgboard .nm{flex:1;font-weight:700}
.mgmsg{white-space:pre-line;text-align:center;font-size:19px;font-weight:700;color:#5a3d22;min-height:1.4em}
.mgmsg.live{position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:30;pointer-events:none;min-height:0;max-width:94%;width:max-content;background:rgba(255,248,236,.9);border-radius:12px;padding:3px 12px;box-shadow:0 2px 6px rgba(0,0,0,.18);transition:opacity .3s;color:#5a3d22;text-shadow:none}
.mggrid{display:grid;gap:6px}
.mgcell{background:#fffdf7;border:2px solid #e2cfa6;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:30px;aspect-ratio:1;touch-action:manipulation;box-shadow:0 2px 0 #e2cfa6}
.mgcell.ok{background:#d8f2df;border-color:#2e8b57}
.mgcell.bad{animation:mgshake .3s}
@keyframes mgshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.mgshake{animation:mgshake .3s}
.mgseq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:600px}
.mgseq span{font-size:30px;width:50px;height:50px;border-radius:12px;background:#fffdf7;border:2px solid #e2cfa6;display:flex;align-items:center;justify-content:center}
.mgseq span.rev{color:#fff;border-color:#8d1a1a;background:#e03131;box-shadow:0 0 0 3px rgba(224,49,49,.22)}
.mgrev{margin:0 auto 8px;max-width:330px;background:#e03131;color:#fff;border-radius:12px;padding:6px 12px;font-size:17px;font-weight:700;text-align:center;box-shadow:0 3px 0 rgba(0,0,0,.18)}
.mgseq span.done{background:#d8f2df;border-color:#2e8b57;opacity:.55}
.mgseq span.cur{outline:4px solid #f0b429;transform:scale(1.15)}
.mgcanvas{border-radius:14px;border:3px solid #c9a66b;touch-action:none;max-width:100%;background:#e8f4ff}
.mgtag{font-size:15px;background:#fff;border:2px solid #e2cfa6;border-radius:12px;padding:3px 10px}
.mgpop{position:absolute;z-index:5;font-weight:900;font-size:26px;pointer-events:none;transform:translate(-50%,-50%);animation:mgpop .9s ease-out forwards;text-shadow:0 2px 0 #fff,0 0 6px #fff;white-space:nowrap}
.mgpop.up{color:#1f8a4c}.mgpop.dn{color:#d9342b}.mgpop.bn{color:#c77800;font-size:22px}
@keyframes mgpop{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}15%{opacity:1;transform:translate(-50%,-60%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-160%) scale(1)}}
.mgq .qq{font-size:20px;line-height:1.6;margin:8px 0;font-weight:700}
.mgq .opts{display:grid;gap:8px}
.mgq .opts button{font:inherit;font-size:18px;text-align:left;padding:10px 14px;border-radius:14px;border:3px solid #e2cfa6;background:#fff;cursor:pointer}
.mgq .tbar{height:8px;background:#e8d7b4;border-radius:6px;overflow:hidden;margin-top:8px}
.mgq .tbar i{display:block;height:100%;background:#d9534f;animation:mgtb linear forwards}
@keyframes mgtb{from{width:100%}to{width:0}}
.mgpiece{display:grid;gap:2px;padding:6px;border-radius:12px;background:#fff;border:3px solid #e2cfa6;cursor:grab;touch-action:none}
.mgghost{position:fixed;z-index:60;pointer-events:none;display:grid;gap:2px;opacity:.85;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
#secMG .mgrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0}
#secMG .mgrow>b{min-width:118px;font-size:15px}
#secMG .mgch{font:inherit;font-size:14px;border:2px solid #e2cfa6;background:#fff;border-radius:12px;padding:5px 10px;cursor:pointer;color:#5a3d22}
#secMG .mgch.on{background:#2e8b57;border-color:#2e8b57;color:#fff;font-weight:700}
#secMG .mggames{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
#secMG .mggames .mgch{padding:6px 9px}
#secMG .mgnote{font-size:13px;opacity:.8;margin-top:4px}
`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.id='mgOv';
ov.innerHTML='<div class="mgp"><div class="mgh"><span class="mgt"></span><span class="mgw"></span><span class="mgi"></span><span class="mgsc"></span><span class="mgtp"></span></div><div class="mgbar"><i></i></div><div class="mgtop"></div><div class="mgb bg-paper"></div><div class="mgf"></div></div>';
document.body.appendChild(ov);
const cntEl=document.createElement('div');cntEl.className='mgcnt';ov.querySelector('.mgp').appendChild(cntEl);
const H={cnt:cntEl,tp:ov.querySelector('.mgtp'),top:ov.querySelector('.mgtop'),t:ov.querySelector('.mgt'),w:ov.querySelector('.mgw'),i:ov.querySelector('.mgi'),sc:ov.querySelector('.mgsc'),bar:ov.querySelector('.mgbar i'),b:ov.querySelector('.mgb'),f:ov.querySelector('.mgf')};
function ovShow(on){ov.classList.toggle('on',!!on);if(!on)ov.classList.remove('big');if(!on){H.b.innerHTML='';H.f.innerHTML='';H.sc.textContent='';H.top.innerHTML='';H.tp.innerHTML='';cnt(null);}}
function cnt(v){H.cnt.textContent=v==null?'':String(v);H.cnt.classList.toggle('red',v!=null&&v<=3);H.cnt.style.top=(H.b.offsetTop+2)+'px';}
function setHead(t,w,i){H.t.textContent=t||'';H.w.textContent=w||'';H.w.style.display=w?'':'none';H.i.textContent=i||'';}
function setBar(f){H.bar.style.transform=`scaleX(${Math.max(0,Math.min(1,f))})`;}
function setBg(k){H.b.className='mgb bg-'+(k||'paper');}

/* ---------------- 玩家頭像 ---------------- */
const AVC={};
function avImg(id){if(!id||typeof avatar!=='function')return null;if(AVC[id])return AVC[id];
  try{let s=avatar(id);if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);AVC[id]=im;return im;}catch(e){return null;}}
function avHTML(id,px){if(!id||typeof avatar!=='function')return '🧑‍🎓';try{return avatar(id,'av').replace('<svg',`<svg style="width:${px}px;height:${px}px;vertical-align:middle"`);}catch(e){return '🧑‍🎓';}}
function drawAv(x,im,cx,cy,s){if(im&&im.complete&&im.naturalWidth){x.drawImage(im,cx-s/2,cy-s/2,s,s);}else{x.font=`${Math.round(s*.8)}px serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🧑‍🎓',cx,cy);}}

/* ---------------- 輸入（鍵盤／手把） ---------------- */
const IN={fn:null,hold:{},raw:false,useB:false};
const KEYMAP={ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',' ':'a',Enter:'pause',Escape:'pause',g:'a',G:'a',h:'b',H:'b',t:'x',T:'x',y:'y',Y:'y'};
/* 小遊戲裡的視窗（說明頁、暫停、說明、確認、放大圖）：十字鍵／WASD 選、G／Ⓐ 確定、H／Ⓑ 取消、T／Ⓧ・Y／Ⓨ 捲動、Enter／START 繼續 */
const NAV={kf:null};
function navBox(){const z=document.getElementById('mgZoom');if(z)return {zoom:z};
  const ps=[...ov.querySelectorAll('.mgpz.on')];if(ps.length){const top=ps.filter(e=>e!==pzv).pop()||pzv;return {box:top,scr:top.querySelector('.bx')};}
  if(IN.intro)return {box:ov,scr:H.b,intro:IN.intro};return null;}
function navItems(box){return [...box.querySelectorAll('button,.mgshots img')].filter(e=>{if(e.closest('.mgx'))return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!=='hidden';});}
function navSet(e){ov.querySelectorAll('.mgkf').forEach(x=>x.classList.remove('mgkf'));NAV.kf=e;if(e){e.classList.add('mgkf');try{e.scrollIntoView({block:'nearest',inline:'nearest'});window.kfBottom&&window.kfBottom(e,navItems(ov));}catch(_){}}}
function navDef(N,L){return N.box.querySelector('[data-pz="go"]')||N.box.querySelector('[data-x="n"]')||(N.intro&&N.intro.b)||L[0]||null;}
function navKey(k){const N=navBox();if(!N)return false;
  if(N.zoom){const z=N.zoom;if(k==='left'||k==='up')z._go&&z._go(-1);else if(k==='right'||k==='down'||k==='a')z._go?z._go(1):z.click();else if(k==='b'||k==='pause'||k==='x'||k==='y')z.remove();return true;}
  const L=navItems(N.box);if(!L.includes(NAV.kf))navSet(navDef(N,L));
  if(k==='x'||k==='y'){N.scr&&N.scr.scrollBy({top:(k==='x'?-1:1)*N.scr.clientHeight*.6,behavior:'smooth'});return true;}
  if(k==='pause'){if(N.intro){N.intro.go();return true;}const c=navDef(N,L);if(c)c.click();return true;}
  if(k==='b'){if(N.intro)return true;const c=N.box.querySelector('[data-pz="go"]')||N.box.querySelector('[data-x="n"]');if(c)c.click();return true;}
  if(k==='a'){const e=NAV.kf;if(e&&document.body.contains(e)){if(N.intro&&e===N.intro.b)N.intro.go();else e.click();}setTimeout(()=>{const M=navBox();if(M&&!M.zoom){const L2=navItems(M.box);if(!L2.includes(NAV.kf))navSet(navDef(M,L2));}},60);return true;}
  const D={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];if(D&&NAV.kf){const [dx,dy]=D;const r0=NAV.kf.getBoundingClientRect(),x0=r0.left+r0.width/2,y0=r0.top+r0.height/2;let best=null,bs=1e9;
    for(const e of L){if(e===NAV.kf)continue;const r=e.getBoundingClientRect(),vx=r.left+r.width/2-x0,vy=r.top+r.height/2-y0,main=dx?vx*dx:vy*dy,side=dx?Math.abs(vy):Math.abs(vx);if(main<=4)continue;const sc=main+side*2.2;if(sc<bs){bs=sc;best=e;}}
    if(best)navSet(best);}
  return true;}
/* 虛擬游標：沒有鍵盤玩法（要用滑鼠點、拖）的小遊戲，用十字鍵／WASD 移動游標，按住 T／Ⓧ 或 Y／Ⓨ 加速，G／Ⓐ 點一下（按住可拖曳），H／Ⓑ 取消拖曳 */
const VC={on:false,x:0,y:0,el:null,down:null,shown:false,raf:0,last:0};
(function(){try{const P=Element.prototype,o=P.setPointerCapture,r=P.releasePointerCapture;P.setPointerCapture=function(id){try{return o.call(this,id);}catch(e){}};P.releasePointerCapture=function(id){try{return r.call(this,id);}catch(e){}};}catch(e){}})();
function vcEl(){if(!VC.el){VC.el=document.createElement('div');VC.el.id='mgCur';VC.el.innerHTML='<span>👆</span>';VC.el.style.cssText='position:fixed;left:0;top:0;z-index:70;pointer-events:none;display:none;font-size:34px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45));transform:translate(-32%,-6%)';
  const st=document.createElement('style');st.textContent='#mgCur.dn span{display:inline-block;transform:scale(.82)}#mgCur::after{content:"";position:absolute;left:28%;top:2%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;border:2px solid #fff;background:#ff6d00;box-shadow:0 0 0 2px rgba(0,0,0,.35)}';document.head.appendChild(st);document.body.appendChild(VC.el);}return VC.el;}
function vcPlace(){const e=vcEl();e.style.left=VC.x+'px';e.style.top=VC.y+'px';e.style.display=VC.shown?'block':'none';e.classList.toggle('dn',!!VC.down);}
function vcUnder(){return document.elementFromPoint(VC.x,VC.y);}
function vcEv(type,t){if(!t)return;const o={bubbles:true,cancelable:true,composed:true,clientX:VC.x,clientY:VC.y,screenX:VC.x,screenY:VC.y,pageX:VC.x+scrollX,pageY:VC.y+scrollY,pointerId:77,pointerType:'mouse',isPrimary:true,button:/move/.test(type)?-1:0,buttons:VC.down?1:0};
  try{t.dispatchEvent(new PointerEvent(type,o));}catch(e){}const m={pointerdown:'mousedown',pointerup:'mouseup',pointermove:'mousemove'}[type];if(m)try{t.dispatchEvent(new MouseEvent(m,o));}catch(e){}}
function vcShow(){if(!VC.shown){VC.shown=true;vcPlace();}}
function vcPress(){const t=vcUnder();if(!t)return;VC.down=t;vcPlace();vcEv('pointerdown',t);}
const vcT=()=>VC.down&&document.contains(VC.down)?VC.down:(vcUnder()||document.body);
function vcRelease(){let t=VC.down;if(!t)return;t=vcT();VC.down=null;vcPlace();vcEv('pointerup',t);const u=vcUnder();if(u&&(u===t||t.contains(u)||u.contains(t)))try{u.click();}catch(e){}}
function vcCancel(){if(!VC.down)return;const t=vcT();VC.down=null;vcPlace();vcEv('pointercancel',t);}
function vcLoop(){if(!VC.on)return;VC.raf=requestAnimationFrame(vcLoop);const n=performance.now(),dt=Math.min(.05,(n-(VC.last||n))/1000);VC.last=n;if(PAUSE.on||navBox())return;
  const h=IN.hold,dx=(h.right?1:0)-(h.left?1:0),dy=(h.down?1:0)-(h.up?1:0);if(!dx&&!dy)return;
  const sp=(h.x||h.y)?950:340,k=dx&&dy?.7071:1;const r=ov.querySelector('.mgp').getBoundingClientRect();
  VC.x=Math.max(r.left+4,Math.min(r.right-4,VC.x+dx*sp*k*dt));VC.y=Math.max(r.top+4,Math.min(r.bottom-4,VC.y+dy*sp*k*dt));vcShow();vcPlace();vcEv('pointermove',VC.down?vcT():vcUnder());}
function vcStart(){vcStop();VC.on=true;IN.cur=true;const r=H.b.getBoundingClientRect();VC.x=r.left+r.width/2;VC.y=r.top+r.height/2;VC.last=0;VC.shown=false;vcPlace();vcLoop();
  try{const tx=H.x.querySelector('.tx');if(tx&&!tx.querySelector('.vchint'))tx.insertAdjacentHTML('beforeend','<br><small class="vchint">⌨️🎮 十字鍵／WASD 移動游標（按住 T／Y 加速）・G／Ⓐ 點一下或按住拖曳・H／Ⓑ 取消拖曳</small>');}catch(e){}}
function vcStop(){if(VC.down)vcCancel();VC.on=false;IN.cur=false;cancelAnimationFrame(VC.raf);VC.shown=false;if(VC.el)VC.el.style.display='none';}
function vcKey(k,dn){if(k==='a'){vcShow();if(dn)vcPress();else vcRelease();return true;}if(k==='b'){if(dn)vcCancel();return true;}if(['up','down','left','right','x','y'].includes(k)){if(dn)vcShow();return true;}return false;}
document.addEventListener('mousemove',e=>{if(e.isTrusted&&VC.shown&&(Math.abs(e.movementX)+Math.abs(e.movementY))>3){VC.shown=false;vcPlace();}},true);
function mgFire(k,dn){if(navBox()){if(dn)navKey(k);IN.hold[k]=false;return;}IN.hold[k]=dn;IN.fn&&IN.fn(k,dn);}
window.addEventListener('keydown',e=>{if(!window.MG_PAD||window.GD_PAD)return;const k=KEYMAP[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat&&navBox())return;if(!IN.hold[k]||navBox())mgFire(k,true);},true);
window.addEventListener('keyup',e=>{if(!window.MG_PAD||window.GD_PAD)return;const k=KEYMAP[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();mgFire(k,false);},true);
const GP={};
(function gpoll(){
  if(window.MG_PAD&&!window.GD_PAD&&navigator.getGamepads){
    const raw=IN.raw||IN.cur||!!navBox();
    const gs=[...navigator.getGamepads()].filter(Boolean);
    gs.forEach((g,gi)=>{const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5));const ax=g.axes[0]||0,ay=g.axes[1]||0;
      const st={up:B(12)||ay<-.6,down:B(13)||ay>.6,left:B(14)||ax<-.6,right:B(15)||ax>.6,a:B(0)||(!raw&&!IN.useXY&&(B(2)||B(3)))||(!raw&&!IN.useB&&B(1)),b:(raw||IN.useB)&&B(1),x:(raw||IN.useXY)&&B(2),y:(raw||IN.useXY)&&B(3)};
      for(const k in st){const key=gi+k;if(st[k]!==!!GP[key]){GP[key]=st[k];mgFire(k,st[k]);}}});
  }
  if(window.MG_PAD&&(NAV.n=(NAV.n||0)+1)%8===0){const N=navBox();if(N&&!N.zoom){const L=navItems(N.box);if(!L.includes(NAV.kf))navSet(navDef(N,L));}}
  requestAnimationFrame(gpoll);
})();
(function(){const st=document.createElement('style');st.textContent='#mgOv .mgf.yc{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px!important;max-width:none!important;width:auto!important;padding-left:8px!important;padding-right:8px!important}#mgOv .mgf.yc>.mgbtn{width:auto!important;min-width:0!important;max-width:none!important;height:50px;font-size:18px!important;padding:0!important}#mgOv .mgf.yc>.k-up{grid-column:2;grid-row:1}#mgOv .mgf.yc>.k-y{grid-column:5;grid-row:1}#mgOv .mgf.yc>.k-left{grid-column:1;grid-row:2}#mgOv .mgf.yc>.k-down{grid-column:2;grid-row:2}#mgOv .mgf.yc>.k-right{grid-column:3;grid-row:2}#mgOv .mgf.yc>.k-x{grid-column:4;grid-row:2}#mgOv .mgf.yc>.k-a{grid-column:5;grid-row:2}#mgOv .mgf.yc>.k-b{grid-column:6;grid-row:2}';document.head.appendChild(st);})();
function padBtns(keys,opt){
  H.f.innerHTML='';
  keys.forEach(k=>{const b=document.createElement('button');b.className='mgbtn '+(opt&&opt.cls!=null?opt.cls:'dir');
    b.textContent={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️',a:(opt&&opt.aLabel)||'Ⓐ',b:(opt&&opt.bLabel)||'Ⓑ'}[k]||k;
    const dn=e=>{e.preventDefault();window.__mgPadT=Date.now();IN.hold[k]=true;IN.fn&&IN.fn(k,true);},up=e=>{e.preventDefault();window.__mgPadT=Date.now();if(!IN.hold[k])return;IN.hold[k]=false;IN.fn&&IN.fn(k,false);};
    b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
    b.classList.add('k-'+k);H.f.appendChild(b);});
  H.f.classList.remove('yc');H.f.classList.add('fill');H.f.classList.toggle('six',keys.length===6);
}
(function(){const st=document.createElement('style');st.textContent='@media (max-width:760px){#mgOv .mgf.fill{gap:6px;padding-left:8px!important;padding-right:8px!important;justify-content:stretch}#mgOv .mgf.fill>.mgbtn{flex:1 1 0;min-width:0;max-width:none!important;width:auto}#mgOv .mgf.fill.six>.mgbtn{flex:1 1 calc(25% - 6px)}#mgOv .mgf.fill.six>.mgbtn.k-a,#mgOv .mgf.fill.six>.mgbtn.k-b{flex:1 1 calc(50% - 6px);order:-1}#mgOv .mgf.fill.six>.k-left{order:1}#mgOv .mgf.fill.six>.k-up{order:2}#mgOv .mgf.fill.six>.k-down{order:3}#mgOv .mgf.fill.six>.k-right{order:4}}';document.head.appendChild(st);})();

/* 方向鍵和下方「暫停／跳出…」離太近：剛按完方向鍵 0.8 秒內，或手指不是從那顆按鈕按下去的，都不算按到下方按鈕 */
(function(){const sel='#mgOv .mgx button';
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(sel);if(!b||e.detail===0)return;if(Date.now()-(window.__mgPadT||0)<700){e.stopImmediatePropagation();e.preventDefault();}},true);
  const st=document.createElement('style');st.textContent='#mgOv .mgf:not(:empty){padding-bottom:14px!important;margin-bottom:6px;border-bottom:2px dashed #e2cfa6}#mgOv .mgx{margin-top:4px;flex-wrap:wrap!important;align-items:stretch!important}#mgOv .mgx .tx{flex:1 1 100%!important;max-height:2.9em}#mgOv .mgx .bs{flex:1 1 100%!important;display:grid!important;grid-template-columns:repeat(auto-fit,minmax(88px,1fr))!important;gap:5px!important}#mgOv .mgx .bs button{white-space:nowrap}';document.head.appendChild(st);})();
(function(){const st=document.createElement('style');st.textContent='body:has(#mgOv.on) #kpad{display:none!important}#mgOv button.mgkf{outline:4px solid #ffb300!important;outline-offset:3px;box-shadow:0 0 0 7px rgba(255,179,0,.25)!important}#mgOv img.mgkf{outline:5px solid #ff8f00!important;outline-offset:2px;transform:scale(1.07);transition:transform .15s;box-shadow:0 0 0 9px rgba(255,143,0,.3),0 8px 18px rgba(0,0,0,.3)!important;position:relative;z-index:2}#mgOv figure:has(img.mgkf) figcaption,#mgOv figure:has(img.mgkf)+*{color:#e65100!important}#mgOv figure:has(img.mgkf) figcaption::before{content:"👉 "}';document.head.appendChild(st);})();
(function(){const st=document.createElement('style');st.textContent='#mgOv.big .mgp{width:min(1400px,100%);height:100%}#mgOv.big .mgb{padding:6px}@media (min-width:900px) and (min-aspect-ratio:5/4){#mgOv.big .mgp{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto minmax(0,1fr) auto}#mgOv.big .mgh,#mgOv.big .mgbar,#mgOv.big .mgtop,#mgOv.big .mgx{grid-column:1/3}#mgOv.big .mgh{grid-row:1}#mgOv.big .mgbar{grid-row:2}#mgOv.big .mgtop{grid-row:3}#mgOv.big .mgb{grid-row:4;grid-column:1}#mgOv.big .mgf{grid-row:4;grid-column:2;flex-direction:row;flex-wrap:wrap;align-content:center;justify-content:center;max-width:230px;border-top:0!important;border-left:2px dashed #e2cfa6;padding:10px!important;margin:0!important;border-bottom:0!important}#mgOv.big .mgf:empty{display:none}#mgOv.big .mgx{grid-row:5;grid-column:2!important;width:250px;box-sizing:border-box;border-left:2px dashed #e2cfa6;border-top:0!important;margin:0!important;padding:8px 10px!important;align-self:end}#mgOv.big .mgx .tx{max-height:7.5em!important;font-size:12.5px;overflow:auto}#mgOv.big .mgx .tx small{display:inline!important}#mgOv.big .mgx .bs{grid-template-columns:1fr 1fr!important}#mgOv.big .mgx .bs button{font-size:13px;padding:5px 4px}#mgOv.big .mgb{grid-row:4/6!important}#mgOv.big .mgf{max-width:250px;width:250px;box-sizing:border-box;align-self:stretch}}';document.head.appendChild(st);})();
/* ---------------- 小工具 ---------------- */
function shuffleR(a,R){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickR(a,R){return a[Math.floor(R()*a.length)];}
function mk(tag,css,html){const e=document.createElement(tag);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e;}
function grid(cols,cells,size){const g=document.createElement('div');g.className='mggrid';g.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;g.style.width=`min(${size||460}px,92vw)`;cells.forEach(c=>g.appendChild(c));return g;}
function cell(txt,fs){const c=document.createElement('div');c.className='mgcell';c.textContent=txt;if(fs)c.style.fontSize=fs;return c;}
function flashBad(el){if(!el)return;el.classList.remove('bad','mgshake');void el.offsetWidth;el.classList.add(el.classList.contains('mgcell')?'bad':'mgshake');}
/* 表情符號用 fillText 畫時會吃到 fillStyle 的透明度，造成圖示變淡：一律用不透明色畫 */
(function(){try{const P=CanvasRenderingContext2D.prototype;if(P.__emo)return;P.__emo=1;const o=P.fillText,re=/\p{Extended_Pictographic}/u;
  P.fillText=function(t){if(typeof this.fillStyle==='string'&&/^rgba/.test(this.fillStyle)&&re.test(String(t))){const f=this.fillStyle;this.fillStyle='#000';try{return o.apply(this,arguments);}finally{this.fillStyle=f;}}return o.apply(this,arguments);};}catch(e){}})();
function canvasFit(cv,w,h){const k=Math.max(1,Math.min(3,Math.ceil((window.devicePixelRatio||1)*2)));cv.width=Math.round(w*k);cv.height=Math.round(h*k);cv._lw=w;cv._lh=h;cv.className='mgcanvas';cv.style.width=`${w}px`;const c=cv.getContext('2d');c.scale(k,k);c.imageSmoothingQuality='high';return c;}
function cvPos(cv,e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*(cv._lw||cv.width)/r.width,(e.clientY-r.top)*(cv._lh||cv.height)/r.height];}
function popAt(cx,cy,txt,cls){const r=H.b.getBoundingClientRect();const d=document.createElement('div');d.className='mgpop '+cls;d.textContent=txt;
  d.style.left=(cx-r.left+H.b.scrollLeft)+'px';d.style.top=(cy-r.top+H.b.scrollTop)+'px';H.b.appendChild(d);setTimeout(()=>d.remove(),950);}

/* ================================================================
   遊戲時鐘、暫停、跳出
   ================================================================ */
const PAUSE={on:false,by:'',t0:0,acc:0};
const mgNow=()=>now()-PAUSE.acc-(PAUSE.on?now()-PAUSE.t0:0);
let CUR=null;      // 正在玩的 {g,lv,A,quit}
const LVN=['','⭐','⭐⭐','⭐⭐⭐'];
ov.querySelector('.mgp').style.position='relative';
const strip=document.createElement('div');strip.className='mgx';ov.querySelector('.mgp').appendChild(strip);H.x=strip;
const pzv=document.createElement('div');pzv.className='mgpz';ov.querySelector('.mgp').appendChild(pzv);
css.textContent+=`
#mgOv .mglg{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:100%}
#mgOv .mglg span{font-size:13px;background:#fffdf7;border:2px solid #e2cfa6;border-radius:10px;padding:1px 8px;color:#5a3d22;white-space:nowrap}
#mgOv .mglg span.up{border-color:#7cc58f;background:#effaf1}#mgOv .mglg span.up b{color:#1f8a4c}
#mgOv .mglg span.dn{border-color:#f0a19b;background:#fff0ee}#mgOv .mglg span.dn b{color:#d9342b}
#mgOv .mgtr{position:absolute;inset:0;z-index:8;background:rgba(15,10,5,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-size:30px;font-weight:900;text-align:center;animation:mgfade .2s}
#mgOv .mgtr small{font-size:15px;font-weight:700;opacity:.8;margin-top:6px}
@keyframes mgfade{from{opacity:0}to{opacity:1}}
#mgOv{backdrop-filter:blur(3px)}
#mgOv .pzcol{display:flex;flex-direction:column;gap:10px;width:100%;max-width:360px;margin:8px auto 0}#mgOv .pzb{width:100%;font-size:20px!important;padding:12px 8px!important;margin:0!important;min-height:0}
#title .tt-modes.mgttcol{flex-direction:column;align-items:center;gap:12px}
#title .mgttcol .tt-mode{width:min(360px,86vw);font-size:clamp(22px,5.6vw,30px);padding:10px 18px}
#title .tt-ic{display:inline-block;animation:ttwig 1.8s ease-in-out infinite}
#title .tt-j{display:inline-block;animation:ttjmp 1.5s ease-in-out infinite;color:#ffe08a;text-shadow:0 2px 0 rgba(0,0,0,.25)}
@keyframes ttwig{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg) scale(1.08)}}
@keyframes ttjmp{0%,55%,100%{transform:translateY(0)}25%{transform:translateY(-7px) scale(1.15) rotate(-6deg)}40%{transform:translateY(0) rotate(4deg)}}
@media (max-width:480px){.mgbtn.dir{width:56px;height:50px;font-size:22px}#mgOv .mgf{gap:6px;padding:6px}}
.zxwrap{display:flex;flex-direction:column;gap:10px}
.zxcard{font:inherit;display:grid;grid-template-columns:56px 1fr;grid-template-rows:auto auto;align-items:center;text-align:left;border:3px solid var(--c);border-radius:18px;background:#fffdf7;padding:8px 14px;cursor:pointer;box-shadow:0 4px 0 var(--c);transition:transform .1s}
.zxcard:active{transform:translateY(3px);box-shadow:none}.zxcard:hover{background:#fff6e4}
.zxic{grid-row:1/3;font-size:40px;display:inline-block;animation:ttwig 1.8s ease-in-out infinite}
.zxt{font-family:'LXGW WenKai TC','Kaiti TC','BiauKai','DFKai-SB',serif;font-size:28px;font-weight:900;color:var(--c);letter-spacing:3px}
.zxt i{font-style:normal;display:inline-block;animation:zxb 1.6s ease-in-out infinite}
@keyframes zxb{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px) rotate(-4deg)}}
.zxd{font-size:14px;color:#5a3d22}
#setup #secMG .mgrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;margin:10px 0}
#setup #secMG .mgrow>b{grid-column:1/-1;min-width:0;font-size:16px}
#setup #secMG .mgrow>.mgnote{grid-column:1/-1}
#setup #secMG .mgch{text-align:center;padding:7px 6px}
#secMG .mgcat{font-weight:900;font-size:15px;margin:10px 0 4px;color:#7a3b12}
#setup #secMG h2 small,#setup #secEvent h2 small{display:block;flex:1 1 100%;line-height:1.5;margin-top:2px}
#evOpts>.opt:not(.sm){flex:1 1 40%;font-size:16px;padding:8px 10px}
#evOpts .cr{display:grid!important;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
#evOpts .cr>b{grid-column:1/-1;min-width:0!important}
#evOpts .cr .opt.sm{text-align:center;padding:6px 4px;margin:0}
#mgOv .mgx{display:flex;align-items:center;gap:8px;padding:6px 10px;background:#f6e7c8;border-top:2px solid #e2cfa6;font-size:14px;line-height:1.45;color:#5a3d22}
#mgOv .mgx:empty{display:none}
#mgOv .mgx .tx{flex:1;min-width:0;max-height:3.1em;overflow:auto}
#mgOv .mgx .tx b{color:#7a3b12}
#mgOv .mgx .bs{display:grid;grid-template-columns:1fr 1fr;gap:4px;flex-shrink:0}
@media (max-width:480px){#mgOv .mgx{padding:4px 8px;font-size:12px}#mgOv .mgx .tx{max-height:2.9em}#mgOv .mgx .tx small{display:none}#mgOv .mgx button{font-size:12px;padding:3px 7px;border-radius:9px}}
#mgOv .mgx button{font:inherit;font-size:14px;font-weight:800;border:2px solid #c9a66b;background:#fff;border-radius:12px;padding:6px 10px;cursor:pointer;white-space:nowrap;color:#5a3d22}
#mgOv .mgpz{position:absolute;inset:0;z-index:9;background:rgba(40,25,10,.8);display:none;align-items:center;justify-content:center;padding:14px}
#mgOv .mgpz.on{display:flex}
#mgOv .mgpz .bx{background:#fff8ec;border:4px solid #c9a66b;border-radius:20px;padding:14px 18px;max-width:520px;text-align:center;line-height:1.6;max-height:100%;overflow:auto}
#mgOv .mgpz h3{margin:0;font-size:26px;color:#7a3b12}
#mgOv .mgpz .how{background:#fff;border:2px solid #e2cfa6;border-radius:12px;padding:8px 10px;margin:8px 0;text-align:left;font-size:15px}
#mgOv .mgpz .bt{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:6px}
`;
function pzShow(){
  if(!PAUSE.on){pzv.classList.remove('on');return;}
  const c=CUR,g=c&&c.g;
  pzv.innerHTML=`<div class="bx" style="position:relative">${(()=>{try{return c&&g&&window.MGSCORE?MGSCORE.badge(g.id,c.hp):'';}catch(e){return '';}})()}<h3 style="margin-top:${c&&g&&window.MGSCORE?'34px':'0'}">⏸️ 暫停中</h3>${PAUSE.by?`<div style="font-size:15px">由 <b>${esc(PAUSE.by)}</b> 暫停（所有玩家一起暫停，任何人都可以按繼續）</div>`:''}
    ${g?`<div style="font-size:40px;margin-top:6px">${g.icon}</div><div style="font-size:22px;font-weight:800">${esc(g.name)}</div>${g.mean?`<div style="font-size:14px;background:#fff3dc;border-radius:10px;padding:4px 8px;margin:4px 0">📜 ${g.mean}</div>`:''}<div>${g.desc}</div><div class="how">🎮 ${g.how(c.lv)}<br>🏅 做對加分、做錯扣分${g.kind==='time'?'；全部完成後，剩下的秒數還會加分':''}。</div>`:''}
    <div class="pzcol"><button class="mgbtn pzb" data-pz="go">▶ 繼續</button>${c&&c.A?'<button class="mgbtn sec pzb" data-pz="quit">🚪 跳出這個小遊戲</button>':''}${isSolo()?'<button class="mgbtn sec pzb" data-pz="setup">⚙️ 返回設定</button>':''}<button class="mgbtn sec pzb" data-pz="home">👥 重新選人</button><button class="mgbtn sec pzb" data-pz="title">🏠 返回標題</button></div></div>`;
  pzv.classList.add('on');
}
pzv.addEventListener('click',e=>{const b=e.target.closest('[data-pz]');if(!b)return;const k=b.dataset.pz;if(k==='go')pauseSet(false,myName(),true);else if(k==='home'||k==='title'||k==='setup'||k==='quit')exitAsk(k);else{pauseSet(false,myName(),true);CUR&&CUR.quit&&CUR.quit();}});
function exitAsk(kind){const was=PAUSE.on;if(!was){PAUSE.on=true;PAUSE.t0=now();PAUSE.by='';}
  const box=mk('div');box.className='mgpz on';box.style.zIndex='12';box.innerHTML=kind==='quit'?`<div class="bx"><h3>🚪 跳出這個小遊戲？</h3><div>這一局會直接結束，用目前的分數結算。</div><div class="bt"><button class="mgbtn" data-x="y">✅ 是，跳出</button><button class="mgbtn sec" data-x="n">❌ 否，繼續玩</button></div></div>`:`<div class="bx"><h3>${kind==='setup'?'⚙️ 返回設定':kind==='home'?'👥 重新選人':'🏠 返回標題'}？</h3><div>${kind==='setup'?'用同一個角色，回到設定畫面重新選小遊戲和設定':kind==='home'?'回到這個模式的選角色畫面':'回到標題畫面'}，目前這一局的進度不會保留喔！</div><div class="bt"><button class="mgbtn" data-x="y">✅ 是</button><button class="mgbtn sec" data-x="n">❌ 否，繼續玩</button></div></div>`;
  ov.querySelector('.mgp').appendChild(box);box.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;box.remove();if(b.dataset.x==='y'&&kind==='quit'){if(PAUSE.on){PAUSE.acc+=now()-PAUSE.t0;PAUSE.on=false;}try{pzShow();}catch(e){}CUR&&CUR.quit&&CUR.quit();return;}if(b.dataset.x==='y')doExit(kind);else if(!was){PAUSE.acc+=now()-PAUSE.t0;PAUSE.on=false;}});}
function helpShow(html){const was=PAUSE.on;if(!was){PAUSE.on=true;PAUSE.t0=now();PAUSE.by='';}
  const box=mk('div');box.className='mgpz on mghelp';box.style.zIndex='12';box.innerHTML=`<div class="bx" style="max-height:82vh;overflow:auto;text-align:left">${html}<div class="bt"><button class="mgbtn" data-x="n">▶ 了解，繼續玩</button></div></div>`;
  ov.querySelector('.mgp').appendChild(box);box.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;box.remove();if(!was){PAUSE.acc+=now()-PAUSE.t0;PAUSE.on=false;}});}
window.__mgHelp=helpShow;
function isSolo(){try{if(typeof MODE==='undefined'||MODE!=='quiz'||(typeof NET!=='undefined'&&NET.role))return false;return !!((window.MG&&MG.solo&&MG.solo())||(typeof QZ!=='undefined'&&QZ&&QZ.style==='mg'));}catch(e){return false;}}
function doExit(kind){const q=CUR&&CUR.quit;let keepL=null,keepS=null;if(kind==='setup'){try{keepL=lineup.slice();keepS=Object.assign({},setup);}catch(e){}}EXITING=true;try{q&&q();}catch(e){}PAUSE.on=false;PAUSE.acc=0;pzShow();ovShow(false);window.MG_PAD=false;CUR=null;
  const client=typeof NET!=='undefined'&&NET.role==='client';
  try{if(client)netQuit();else if(typeof QZ!=='undefined'&&QZ){abortQuiz();QZ=null;resetLobby();renderHome();show('home');}else if(typeof G!=='undefined'&&G){abortGame();G=null;resetLobby();renderHome();show('home');}else{renderHome();show('home');}}catch(e){console.error(e);}
  setTimeout(()=>{EXITING=false;ovShow(false);},2300);if(kind==='title')setTimeout(()=>{const b=$q('#backTitle');if(b)b.click();},60);
  if(kind==='setup'&&keepL)setTimeout(()=>{try{lineup.length=0;keepL.forEach(l=>lineup.push(l));Object.assign(setup,keepS);renderHome();renderSetup();show('setup');}catch(e){console.error(e);}},80);}
let EXITING=false;
function myName(){try{if(typeof NET!=='undefined'&&NET.role){const P=(typeof G==='object'&&G&&G.players)||[];const me=P.find(p=>NET.role==='client'?p.remote===NET.me:!p.remote&&!p.cpu);if(me)return me.name;}
  if(CUR&&CUR.who)return CUR.who;}catch(e){}return '';}
function pauseSet(on,by,local){
  on=!!on;if(on===PAUSE.on){if(on)pzShow();return;}
  if(on){PAUSE.on=true;PAUSE.t0=now();PAUSE.by=by||'';}else{PAUSE.acc+=now()-PAUSE.t0;PAUSE.on=false;}
  pzShow();snd(on?330:520,.12,'triangle',.06);
  if(local&&typeof NET!=='undefined'&&NET.role){try{netSend({t:'mgpz',on:on?1:0,by:by||''});}catch(e){}}
}
function stripShow(g,lv){
  H.x.innerHTML='';const tx=mk('div');tx.className='tx';tx.innerHTML=`${g.icon} <b>${esc(g.name)}</b>：${g.desc}<br><small>🎮 ${g.how(lv)}</small>`;
  const bs=mk('div');bs.className='bs';const B=(t,f)=>{const b=mk('button');b.textContent=t;b.onclick=f;bs.appendChild(b);};
  B('⏸️ 暫停',()=>pauseSet(true,myName(),true));B('🚪 跳出',()=>exitAsk('quit'));if(isSolo())B('⚙️ 返回設定',()=>exitAsk('setup'));B('👥 重新選人',()=>exitAsk('home'));B('🏠 返回標題',()=>exitAsk('title'));
  H.x.append(tx,bs);
}

/* ================================================================
   16 種小遊戲（全部用分數比，做對加分、做錯扣分）
   kind：time＝闖關型（完成後剩餘秒數 × bonus 加分）；score＝限時拿分
   par：正常玩家大約的分數（電腦玩家依此給分）
   ================================================================ */
const GAMES=[];
const def=g=>GAMES.push(g);


css.textContent+=`
.mgseq span.gold{background:#fff3c4;border-color:#f0b429;box-shadow:0 0 10px #f0b429}
.mgcell.gold{background:#fff3c4;border-color:#f0b429;box-shadow:0 0 10px #f0b429}
.mgwarn{position:absolute;left:50%;top:40px;transform:translateX(-50%);z-index:4;background:#d9342b;color:#fff;font-weight:900;border-radius:14px;padding:3px 12px;font-size:16px;white-space:nowrap;pointer-events:none;animation:mgblink .4s infinite alternate}
@keyframes mgblink{from{opacity:1}to{opacity:.55}}
`;
/* 畫面上方的提示（干擾、特殊狀況） */
function warnBox(A,txt,ms){const w=mk('div');w.className='mgwarn';w.textContent=txt;A.stage.appendChild(w);try{const mx=((A.cv&&A.cv.offsetWidth)||A.stage.offsetWidth||320)*.96;let fs=16;w.style.fontSize=fs+'px';while(w.offsetWidth>mx&&fs>10){fs--;w.style.fontSize=fs+'px';}}catch(e){}A.after(ms||1400,()=>w.remove());}
/* 每隔一段時間做一件事（干擾） */
function every(A,ms,fn,first){const f=()=>{if(A.ended)return;fn();A.after(ms*(.8+A.R()*.4),f);};A.after(first!=null?first:ms,f);}

/* 1 循規蹈矩 */
def({id:'guiju',name:'循規蹈矩',icon:'🧭',bg:'space',kind:'time',limit:()=>20,bonus:5,par:[190,210,230],
  desc:'畫面出現一串箭頭，照順序按出來！',
  how:lv=>`方向鍵（WASD）或下面的箭頭按鈕。按對 +10、金色箭頭 +20、按錯 -5${lv>=2?'而且倒退一格':''}。${lv>=3?'<b style="color:#d9342b">紅色箭頭要按「相反」方向！</b>':''}💨 狂風會讓箭頭看不清楚！`,
  init(A){const n=[10,14,18][A.lv-1],D=['up','down','left','right'],AR={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️'},OPP={up:'down',down:'up',left:'right',right:'left'};
    const seq=Array.from({length:n},()=>{const rev=A.lv>=3&&A.R()<.35;return {d:pickR(D,A.R),rev,gold:!rev&&A.R()<.15};});let i=0;
    if(A.lv>=3){const h=mk('div');h.className='mgrev';h.innerHTML='🔄 紅色箭頭＝方向相反';A.stage.appendChild(h);}
    const box=mk('div','transition:filter .2s');box.className='mgseq';A.stage.appendChild(box);
    const draw=()=>{box.innerHTML=seq.map((s,j)=>`<span class="${s.rev?'rev':''} ${s.gold?'gold':''} ${j<i?'done':''} ${j===i?'cur':''}">${AR[s.d]}</span>`).join('');A.info(`${i} / ${n}`);};draw();
    padBtns(['left','up','down','right']);
    every(A,4500,()=>{box.style.filter=`blur(${[3,4,6][A.lv-1]}px)`;warnBox(A,'💨 一陣狂風！',1200);A.after(1200,()=>box.style.filter='');},3500);
    A.onKey=(k,dn)=>{if(!dn||!AR[k]||i>=n)return;const s=seq[i],need=s.rev?OPP[s.d]:s.d,sp=box.children[i];
      if(k===need){A.hit(s.gold?20:10,sp);i++;draw();if(i>=n)A.done();}else{A.miss(5,sp);flashBad(box);if(A.lv>=2)i=Math.max(0,i-1);draw();}};}});

/* 2 按圖索驥 */
def({id:'antu',name:'按圖索驥',icon:'🐶',bg:'paper',kind:'time',limit:()=>30,bonus:5,par:[160,170,180],
  desc:'圖中藏著好幾隻指定的小動物，把牠們全部找出來！',how:lv=>'',
  init(A){const AN=[['🐶','小狗',['🐺','🦊']],['🐱','小貓',['🐯','🦁']],['🐵','猴子',['🙈','🦍']],['🦁','獅子',['🐯','🐱']],['🐷','小豬',['🐗','🐽']],['🐼','熊貓',['🐻','🐨']],['🐰','兔子',['🐭','🐹']],['🐸','青蛙',['🐢','🐊']],['🐮','牛',['🐃','🦬']],['🐔','雞',['🐤','🐦']],['🐨','無尾熊',['🐻','🐼']],['🦊','狐狸',['🐶','🐺']],['🐻','熊',['🐨','🐼']],['🐴','馬',['🦓','🦄']],['🐑','綿羊',['🐐','🦙']],['🐘','大象',['🦏','🦛']],['🐧','企鵝',['🐦','🦆']],['🦉','貓頭鷹',['🦅','🐦']],['🐢','烏龜',['🐊','🦎']],['🐟','魚',['🐠','🐡']],['🦒','長頸鹿',['🦌','🐪']],['🐿️','松鼠',['🐭','🐹']],['🦔','刺蝟',['🐭','🦡']],['🐬','海豚',['🐳','🦈']],['🦜','鸚鵡',['🐦','🦚']],['🐝','蜜蜂',['🐞','🦋']]];
    const nt=[1,2,3][A.lv-1],size=[5,6,7][A.lv-1];const tg=shuffleR(AN,A.R).slice(0,nt).map(t=>({e:t[0],n:t[1],look:t[2],c:A.lv===1?4+Math.floor(A.R()*3):2+Math.floor(A.R()*(A.lv===2?3:5)),f:0}));
    const tset=new Set(tg.map(t=>t.e));let pool=[...new Set(AN.flatMap(t=>[t[0],...t[2]]).concat(['🐧','🦉','🐤','🐨','🦒','🐘']))].filter(e=>!tset.has(e));
    if(A.lv===1){const lk=new Set(tg.flatMap(t=>t.look));pool=pool.filter(e=>!lk.has(e));}else pool=pool.concat(tg.flatMap(t=>t.look).filter(e=>!tset.has(e)));
    const N=size*size,content=Array.from({length:N},()=>pickR(pool,A.R)),found=new Set();let k0=0;const spots=shuffleR([...Array(N).keys()],A.R);tg.forEach(t=>{for(let i=0;i<t.c;i++)content[spots[k0++]]=t.e;});
    let gold=spots[Math.floor(A.R()*k0)];const total=tg.reduce((a,t)=>a+t.c,0);
    const tipf=()=>A.tip('🔍 找出：'+tg.map(t=>`<span style="font-size:20px">${t.e}</span><b style="color:${t.f>=t.c?'#1f8a4c':'#7a3b12'}">${t.n} ${t.f}/${t.c}</b>`).join('　'));tipf();
    const cells=content.map((_,i)=>{const c=cell(content[i],size>6?'24px':'');c.style.transform=`rotate(${Math.floor(A.R()*30-15)}deg)`;c.style.transition='filter .3s';
      c.onclick=()=>{if(found.has(i)||A.ended)return;const t=tg.find(t=>t.e===content[i]);if(t&&t.f<t.c){found.add(i);t.f++;c.classList.remove('gold');c.classList.add('ok');A.hit(i===gold?30:15,c);tipf();A.info(`${found.size} / ${total}`);if(found.size>=total)A.done();}else{flashBad(c);A.cut(1500,c);}};return c;});
    cells[gold].classList.add('gold');
    A.stage.appendChild(grid(size,cells,size>6?440:400));A.info(`0 / ${total}`);
    every(A,5000,()=>{const fog=shuffleR([...Array(N).keys()],A.R).slice(0,Math.floor(N*.35));fog.forEach(i=>cells[i].style.filter='blur(6px) grayscale(.6)');warnBox(A,'🌫️ 起霧了！',1600);A.after(1600,()=>fog.forEach(i=>cells[i].style.filter=''));},4000);
    if(A.shake)every(A,5000,()=>A.shift('🔀 動物要換位置了！',()=>{const idx=[...Array(N).keys()].filter(i=>!found.has(i)),vals=shuffleR(idx.map(i=>content[i]),A.R);idx.forEach((i,k)=>{content[i]=vals[k];cells[i].textContent=vals[k];cells[i].classList.remove('gold');});
      if(!found.has(gold)){const left=idx.filter(i=>tset.has(content[i]));gold=left.length?pickR(left,A.R):-1;if(gold>=0)cells[gold].classList.add('gold');}}),4500);}});

/* 3 明察秋毫 */
def({id:'mingcha',name:'明察秋毫',icon:'🔍',bg:'ink',kind:'time',limit:()=>40,bonus:4,par:[170,175,170],
  desc:'左右兩張圖有幾個地方不一樣，在右邊的圖點出不同的地方！',
  how:lv=>'點右圖中和左圖不一樣的格子。找到 +20、連續找到還有加分、點錯 -5。'+(lv>=2?'有的只是<b>變小</b>':'')+(lv>=3?'或<b>轉了方向</b>':'')+(lv>=2?'，要仔細看！🍂 落葉會暫時遮住左圖！':''),
  init(A){const n=[4,5,6][A.lv-1],k=[3,4,5][A.lv-1];const P=shuffleR(['🌸','🍃','🏮','🐟','🌙','⛰️','🏯','🎐','🍵','📜','🐦','🌲','🦋','🍑','🎋','🪷','🍄','🌻','🐢','🦚','🐇','🦌','🍇','🌰','🔔','🪁','🎑','⛵','🗻','🍁','🌵','🐝','🐞','🌈','☀️','⭐','🪕','🎎','🥮','🧧'],A.R).slice(0,18).concat(['🐟','🐦','🦋','📜','🍃','🌙']),FL=['🐟','🐦','🦋','📜','🍃','🌙'];
    const L=Array.from({length:n*n},()=>pickR(P,A.R)),diff=new Map();
    shuffleR([...Array(n*n).keys()],A.R).slice(0,k).forEach(i=>{const t=['swap'];if(A.lv>=2)t.push('small');if(A.lv>=3&&FL.includes(L[i]))t.push('flip','flip');diff.set(i,pickR(t,A.R));});
    let got=0,lastT=-9e9;A.tip(`👉 <b style="color:#c77800">右邊有框的圖</b>有 <b style="color:#d9342b">${k} 個</b>地方不一樣，點出來！`);
    const wrap=mk('div','display:flex;gap:12px;flex-wrap:nowrap;justify-content:center');const fs=n>5?'18px':'22px',W=n>5?260:250;
    const g1=grid(n,L.map(x=>{const c=cell(x,fs);c.style.cursor='default';return c;}),W);g1.style.transition='opacity .3s';
    const g2=grid(n,L.map((x,i)=>{const t=diff.get(i);let e=x;if(t==='swap'){do{e=pickR(P,A.R);}while(e===x);}const c=cell(e,fs);
      if(t==='small')c.style.fontSize=(parseInt(fs)*.55)+'px';if(t==='flip')c.innerHTML=`<span style="display:inline-block;transform:scaleX(-1)">${x}</span>`;
      c.onclick=()=>{if(c.dataset.ok||A.ended)return;if(diff.has(i)){c.dataset.ok=1;c.classList.add('ok');g1.children[i].classList.add('ok');got++;const quick=A.t()-lastT<4000;lastT=A.t();A.hit(quick?30:20,c);if(quick)A.msg('⚡ 眼明手快！');A.info(`${got} / ${k}`);if(got>=k)A.done();}else{flashBad(c);A.cut(1500,c);}};return c;}),W);
    g1.style.width=g2.style.width=W+'px';g2.style.outline='4px solid #f0b429';g2.style.borderRadius='10px';g2.style.outlineOffset='3px';
    const col=(lab,gg,c)=>{const d=mk('div','display:flex;flex-direction:column;align-items:center;gap:4px');d.appendChild(mk('div',`font-weight:900;font-size:15px;background:${c};color:#fff;border-radius:10px;padding:2px 12px`,lab));d.appendChild(gg);return d;};
    wrap.append(col('👀 原本的圖（只看不點）',g1,'#8d6e63'),col('👉 在這張圖點出不一樣的',g2,'#e0892a'));A.stage.appendChild(wrap);A.info(`0 / ${k}`);
    if(A.lv>=2)every(A,6500,()=>{g1.style.opacity='.08';warnBox(A,'🍂 落葉遮住左圖！',1300);A.after(1300,()=>g1.style.opacity='');},5000);}});

/* 4 破鏡重圓 */
def({id:'pojing',name:'破鏡重圓',icon:'🧩',bg:'paper',kind:'time',limit:()=>45,bonus:4,par:[165,160,130],
  desc:'一幅畫（畫裡有你喔！）被打亂了，交換圖塊把畫拼回原樣。',
  how:lv=>'先點一塊，再點另一塊，兩塊就會交換。每多拼對一塊 +5、拼好一整排 +10。'+(lv<3?'圖塊左上角有小數字可以參考。':'這一關沒有數字提示！')+(lv>=3?'困難：🌀 地震會把兩塊震亂！':''),
  init(A){const n=[3,4,4][A.lv-1],S=360,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');
    const sky=x.createLinearGradient(0,0,0,S);sky.addColorStop(0,pickR(['#8fd3ff','#ffc58f','#c6b5ff'],A.R));sky.addColorStop(1,'#fff3d6');x.fillStyle=sky;x.fillRect(0,0,S,S);
    x.fillStyle='#ffdf5d';x.beginPath();x.arc(60+A.R()*240,70,32,0,7);x.fill();
    ['#7cc67c','#4f9d63','#3d7a52'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,S);for(let t=0;t<=S;t+=20)x.lineTo(t,190+i*45+Math.sin(t/40+i+A.R()*2)*25);x.lineTo(S,S);x.fill();});
    x.fillStyle='#5fb3e6';x.beginPath();x.moveTo(140,S);x.quadraticCurveTo(200,290,330,250);x.lineTo(360,262);x.quadraticCurveTo(230,300,220,S);x.fill();
    x.font='64px serif';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(pickR(['🏯','⛩️','🛕'],A.R),90,250);x.font='44px serif';x.fillText('🌸',310,170);x.fillText('⛵',270,320);x.fillText(pickR(['🐦','🕊️','🦢'],A.R),210,90);
    drawAv(x,A.img,180,235,96);
    const url=cv.toDataURL();let order=shuffleR([...Array(n*n).keys()],A.R);if(order.every((v,i)=>v===i))order=[order[1],order[0],...order.slice(2)];let sel=-1;
    const okN=()=>order.filter((t,i)=>t===i).length,rowsOk=()=>{let r=0;for(let y=0;y<n;y++)if(order.slice(y*n,y*n+n).every((t,j)=>t===y*n+j))r++;return r;};let best=okN(),bestR=rowsOk();
    const g=mk('div',`display:grid;grid-template-columns:repeat(${n},1fr);gap:3px;width:min(${S}px,80vw);aspect-ratio:1;background:#c9a66b;border:4px solid #c9a66b;border-radius:10px;transition:transform .1s`);
    const check=()=>{const k=okN(),r=rowsOk();if(k>best){A.hit(5*(k-best),g);best=k;}if(r>bestR){A.add(10*(r-bestR),g);bestR=r;}if(k===n*n)A.done();};
    const draw=()=>{g.innerHTML='';order.forEach((t,i)=>{const d=mk('div');const r=Math.floor(t/n),c=t%n;
        d.style.cssText=`background:url(${url}) ${c*100/(n-1)}% ${r*100/(n-1)}% / ${n*100}% ${n*100}%;cursor:pointer;position:relative;${i===sel?'outline:4px solid #f0b429;z-index:2':''}`;
        if(A.lv<3)d.innerHTML=`<small style="position:absolute;left:3px;top:1px;font-size:11px;color:#fff;text-shadow:0 0 3px #000">${t+1}</small>`;
        d.onclick=()=>{if(A.ended)return;if(sel<0){sel=i;draw();return;}if(sel!==i){[order[sel],order[i]]=[order[i],order[sel]];snd(660,.05,'triangle',.05);}sel=-1;draw();check();};g.appendChild(d);});
      A.info(`${okN()} / ${n*n}`);};
    if(A.shake)every(A,10000,()=>{const bad=[...Array(n*n).keys()].filter(i=>order[i]!==i);if(bad.length<2)return;A.shift('🌀 地震！有兩塊要被震亂了',()=>{const bd=[...Array(n*n).keys()].filter(i=>order[i]!==i);if(bd.length<2)return;const [a,b]=shuffleR(bd,A.R);[order[a],order[b]]=[order[b],order[a]];sel=-1;draw();});},9000);
    const prev=mk('img','width:90px;border-radius:8px;border:2px solid #c9a66b');prev.src=url;
    const row=mk('div','display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap;justify-content:center');const pv=mk('div','text-align:center','<small>原圖</small><br>');pv.appendChild(prev);row.append(g,pv);A.stage.appendChild(row);draw();}});

/* 5 巧奪天工（拖曳積木） */
def({id:'qiao',name:'巧奪天工',icon:'🧱',bg:'bamboo',kind:'time',limit:()=>45,bonus:4,par:[175,160,140],
  desc:'灰色是一個物品的陰影，把下面的積木拖到陰影上，剛好拼滿！',
  how:lv=>'按住積木拖到格子上放開（綠框＝可以放）。第一次就放對 +15、放好 +10、放不下 -3；放好的積木可以再拖走。'+(lv>=2?'<b>點一下積木（不要拖）可以旋轉。</b>下面會多出<b>用不到的積木</b>，要自己判斷！':'')+(lv>=3?'困難：🌀 怪風會吹轉積木、🐦 小鳥會叼走放好的積木！':''),
  init(A){const BO=A.boost||0,n=Math.min(8,[5,6,7][A.lv-1]+Math.floor(BO/2));let K=Math.min(7,[2,3,4][A.lv-1]+BO);const ND=Math.min(3,(A.lv>=3?1:0)+BO);
    const SH=[[[0,0],[0,1],[0,2]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[0,2],[1,1]],[[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,1],[1,0],[1,1],[1,2],[2,1]],[[0,0],[0,1],[0,2],[1,0],[1,2]],[[0,0],[1,0],[2,0],[2,1],[2,2]],[[0,0],[0,1]],[[0,0],[0,1],[1,1],[1,2]]];
    const COL=['#ff8a65','#4fc3f7','#81c784','#ffd54f','#ba68c8','#f06292','#4db6ac','#a1887f','#9575cd','#aed581'];
    const norm=c=>{const mr=Math.min(...c.map(p=>p[0])),mc=Math.min(...c.map(p=>p[1]));return c.map(([r,q])=>[r-mr,q-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);};
    const rot=c=>norm(c.map(([r,q])=>[q,-r]));
    let pieces=null,shadow=null;
    for(;K>=1&&!pieces;K--)for(let tries=0;tries<300&&!pieces;tries++){const occ=new Set(),ps=[];let ok=true;
      for(let k=0;k<K&&ok;k++){let shp=pickR(SH,A.R);for(let t=Math.floor(A.R()*4);t>0;t--)shp=rot(shp);shp=norm(shp);let placed=false;
        for(let a=0;a<80&&!placed;a++){const r0=Math.floor(A.R()*n),c0=Math.floor(A.R()*n),cells=shp.map(([r,q])=>[r+r0,q+c0]);
          if(cells.some(([r,q])=>r>=n||q>=n||occ.has(r*n+q)))continue;
          if(k>0&&!cells.some(([r,q])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dr,dc])=>r+dr>=0&&q+dc>=0&&r+dr<n&&q+dc<n&&occ.has((r+dr)*n+(q+dc)))))continue;
          cells.forEach(([r,q])=>occ.add(r*n+q));ps.push({shape:shp,col:COL[k]});placed=true;}
        if(!placed)ok=false;}
      if(ok){pieces=ps;shadow=occ;}}
    for(let k=0;k<ND;k++){let shp=norm(pickR(SH,A.R));pieces.push({shape:shp,col:COL[(pieces.length)%COL.length],decoy:true});}
    pieces=shuffleR(pieces,A.R);pieces.forEach(p=>{if(A.lv>=2)for(let t=1+Math.floor(A.R()*3);t>0;t--)p.shape=rot(p.shape);p.at=null;p.got=false;});
    const board=mk('div',`display:grid;grid-template-columns:repeat(${n},1fr);gap:2px;width:min(${n*54}px,78vw);background:#c9a66b;padding:4px;border-radius:10px;touch-action:none`);
    const bc=[];for(let i=0;i<n*n;i++){const d=mk('div','aspect-ratio:1;border-radius:5px');board.appendChild(d);bc.push(d);}
    const tray=mk('div','display:flex;gap:10px;flex-wrap:wrap;justify-content:center;min-height:72px;align-items:center');
    const lab=mk('div','font-size:14px;font-weight:700;color:#3d6b30','⬆️ 把積木拖到灰色陰影上');
    A.stage.append(board,lab,tray);
    let D=null,hl=null;
    const occAt=()=>{const m={};pieces.forEach((p,pi)=>{if(p.at)p.shape.forEach(([r,q])=>{m[(r+p.at[0])*n+(q+p.at[1])]=pi;});});return m;};
    const dims=p=>[Math.max(...p.shape.map(c=>c[0]))+1,Math.max(...p.shape.map(c=>c[1]))+1];
    const drawBoard=()=>{const m=occAt();bc.forEach((d,i)=>{const pi=m[i];d.style.background=pi!=null?pieces[pi].col:shadow.has(i)?'#5e5e5e':'#fff8ec';d.style.boxShadow=pi!=null?'inset 0 -4px 0 rgba(0,0,0,.18)':'';d.style.outline='';d.style.cursor=pi!=null?'grab':'default';
        if(pi!=null&&!shadow.has(i))d.style.outline='3px solid #d9534f';});
      if(hl)hl.cells.forEach(i=>{if(i>=0&&bc[i])bc[i].style.outline=`4px solid ${hl.ok?'#2e8b57':'#d9534f'}`;});
      const cov=[...shadow].filter(i=>m[i]!=null).length,extra=Object.keys(m).filter(i=>!shadow.has(+i)).length;A.info(`${cov} / ${shadow.size}`);
      return pieces.filter(p=>!p.decoy).every(p=>p.at)&&cov===shadow.size&&!extra;};
    const pieceEl=(p,pi)=>{const [h,w]=dims(p);const t=mk('div');t.className='mgpiece';t.style.gridTemplateColumns=`repeat(${w},24px)`;t.style.gridTemplateRows=`repeat(${h},24px)`;
      for(let r=0;r<h;r++)for(let c=0;c<w;c++)t.appendChild(mk('div',`border-radius:4px;background:${p.shape.some(x=>x[0]===r&&x[1]===c)?p.col:'transparent'}`));
      t.addEventListener('pointerdown',e=>{if(A.ended)return;const rc=t.getBoundingClientRect();let cc=Math.floor((e.clientX-rc.left-9)/26),rr=Math.floor((e.clientY-rc.top-9)/26);
        let best=p.shape[0],bd=1e9;p.shape.forEach(s=>{const d=(s[0]-rr)**2+(s[1]-cc)**2;if(d<bd){bd=d;best=s;}});startDrag(e,pi,[best[0],best[1]],false);});return t;};
    const drawTray=()=>{tray.innerHTML='';pieces.forEach((p,pi)=>{if(p.at||(D&&D.pi===pi))return;tray.appendChild(pieceEl(p,pi));});};
    const drawAll=()=>{const fin=drawBoard();drawTray();if(fin)A.done();};
    const target=e=>{const r=board.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return null;
      const cs=(r.width-8-2*(n-1))/n,col=Math.floor((e.clientX-r.left-4)/(cs+2)),row=Math.floor((e.clientY-r.top-4)/(cs+2)),r0=row-D.off[0],c0=col-D.off[1],m=occAt();let ok=true;
      const cells=pieces[D.pi].shape.map(([a,b])=>{const rr=a+r0,cc=b+c0;if(rr<0||cc<0||rr>=n||cc>=n){ok=false;return -1;}const i=rr*n+cc;if(m[i]!=null)ok=false;return i;});return {r0,c0,cells,ok};};
    const moveG=e=>{const cs=D.cs;D.ghost.style.left=(e.clientX-(D.off[1]+.5)*(cs+2))+'px';D.ghost.style.top=(e.clientY-(D.off[0]+.5)*(cs+2))+'px';
      if(Math.hypot(e.clientX-D.sx,e.clientY-D.sy)>7)D.moved=true;const t=D.moved?target(e):null;hl=t;drawBoard();};
    function startDrag(e,pi,off,from){e.preventDefault();const p=pieces[pi],[h,w]=dims(p),cs=bc[0].getBoundingClientRect().width;
      const gh=mk('div');gh.className='mgghost';gh.style.gridTemplateColumns=`repeat(${w},${cs}px)`;gh.style.gridTemplateRows=`repeat(${h},${cs}px)`;
      for(let r=0;r<h;r++)for(let c=0;c<w;c++)gh.appendChild(mk('div',`border-radius:5px;background:${p.shape.some(x=>x[0]===r&&x[1]===c)?p.col:'transparent'}`));
      document.body.appendChild(gh);D={pi,off,from,sx:e.clientX,sy:e.clientY,moved:false,ghost:gh,cs};moveG(e);drawTray();}
    const onMove=e=>{if(D)moveG(e);};
    const onUp=e=>{if(!D)return;const d=D,t=d.moved?target(e):null;D=null;d.ghost.remove();hl=null;const p=pieces[d.pi];
      if(!d.moved){if(!d.from&&A.lv>=2){p.shape=rot(p.shape);snd(700,.05,'triangle',.05);}drawAll();return;}
      if(t&&t.ok){p.at=[t.r0,t.c0];if(p.decoy){A.msg('🤔 這塊好像用不到…');}else if(!p.got){p.got=true;A.hit(p.fail?10:15,board);}else snd(660,.05,'triangle',.05);}
      else if(t){p.fail=true;A.miss(3,board);flashBad(board);}
      drawAll();};
    board.addEventListener('pointerdown',e=>{if(A.ended)return;const i=bc.indexOf(e.target);if(i<0)return;const pi=occAt()[i];if(pi==null)return;const p=pieces[pi];
      const off=[Math.floor(i/n)-p.at[0],i%n-p.at[1]];p.at=null;startDrag(e,pi,off,true);drawBoard();});
    document.addEventListener('pointermove',onMove);document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onUp);
    A.cleanup=()=>{document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onUp);if(D&&D.ghost)D.ghost.remove();D=null;};
    const cancelDrag=()=>{if(D){if(D.ghost)D.ghost.remove();D=null;hl=null;}};
    if(A.shake)every(A,9000,()=>{if(!pieces.some(p=>!p.at))return;A.shift('🌀 怪風要把積木吹轉了！',()=>{cancelDrag();const fr=pieces.filter(p=>!p.at);if(!fr.length)return;const p=pickR(fr,A.R);p.shape=rot(p.shape);drawAll();});},8000);
    if(A.shake)every(A,12000,()=>{const pl=pieces.filter(p=>p.at);if(!pl.length||pieces.every(p=>p.at))return;A.shift('🐦 小鳥飛來叼積木了！',()=>{cancelDrag();const pl2=pieces.filter(p=>p.at);if(!pl2.length)return;pickR(pl2,A.R).at=null;drawAll();});},11000);
    drawAll();}});

/* 6 天降甘霖 */
def({id:'ganlin',name:'天降甘霖',icon:'💧',bg:'sea',kind:'score',limit:()=>20,par:[300,320,340],
  desc:'久旱逢甘霖！操作自己的角色，用水桶接住天上掉下來的雨水。',
  how:lv=>'左右鍵（A／D）、下面的按鈕，或在畫面上左右滑動。小水滴 +5、大水滴 +20、🌟 +40；🐦 鳥屎 💩 -8、落葉 🍂 -5（只扣分，不會暈）；小石頭 -15（暈 0.5 秒）、大石頭 -30（暈 1 秒）。⚠️ 會突然下起落石雨！',
  init(A){const W=380,Hh=460,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','right']);
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh;const b=bg.getContext('2d');
    let gr=b.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#8fa9c9');gr.addColorStop(.55,'#cfe3f2');gr.addColorStop(1,'#e9f5e1');b.fillStyle=gr;b.fillRect(0,0,W,Hh);
    const hill=(y,amp,col,ph)=>{b.fillStyle=col;b.beginPath();b.moveTo(0,Hh);for(let t=0;t<=W;t+=10)b.lineTo(t,y-Math.abs(Math.sin(t/70+ph))*amp-Math.sin(t/23+ph)*6);b.lineTo(W,Hh);b.fill();};
    hill(300,90,'#a9b8c4',1);hill(340,70,'#7f9a8c',2.4);hill(385,40,'#6aa765',.7);
    b.fillStyle='#5b9a52';b.fillRect(0,Hh-30,W,30);b.font='18px serif';b.textAlign='center';for(let i=0;i<9;i++)b.fillText(pickR(['🌱','🌼','🌿','🌷'],A.R),20+i*42+A.R()*10,Hh-10);
    b.font='34px serif';b.fillText('🏯',60+A.R()*260,318);
    const clouds=Array.from({length:5},(_,i)=>({x:i*90+A.R()*40,y:22+A.R()*50,s:.8+A.R()*.6,v:(8+A.R()*14)*(A.R()<.5?-1:1)}));
    const cloud=(c,dark)=>{x.fillStyle=dark?'rgba(110,110,125,.95)':'rgba(255,255,255,.92)';[[0,0,26],[22,-10,22],[44,0,24],[22,8,24]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(c.x+dx*c.s,c.y+dy*c.s,r*c.s,0,7);x.fill();});};
    const T={ds:{ic:'💧',sz:20,pt:5},db:{ic:'💧',sz:38,pt:20},st:{ic:'🌟',sz:30,pt:40},rs:{ic:'🪨',sz:22,pt:-15,stun:.5},rb:{ic:'🪨',sz:42,pt:-30,stun:1},bp:{ic:'💩',sz:22,pt:-8},lf:{ic:'🍂',sz:24,pt:-5}};const birds=[];
    const sp=[150,180,210][A.lv-1],rockP=[.04,.055,.07][A.lv-1],junkP=[.08,.11,.14][A.lv-1],ev=[.3,.25,.21][A.lv-1];let px=W/2,tx=null,items=[],acc=0,stun=0,inv=0,t=0,storm=0;
    const spawn=ty=>{const c=pickR(clouds,A.R);items.push({x:Math.max(20,Math.min(W-20,c.x+22*c.s+(A.R()-.5)*70)),y:c.y+16,ty,v:(sp+t*4)*(.8+A.R()*.5)*(ty[0]==='r'?1.1:1)});};
    cv.addEventListener('pointerdown',e=>{tx=cvPos(cv,e)[0];});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')tx=cvPos(cv,e)[0];});['pointerup','pointercancel','pointerleave','lostpointercapture'].forEach(ev=>cv.addEventListener(ev,()=>tx=null));
    every(A,8000,()=>{warnBox(A,'⚠️ 落石雨！',1000);A.after(900,()=>{storm=1.2;});},6000);
    every(A,[3200,2600,2100][A.lv-1],()=>{const dir=A.R()<.5?1:-1;birds.push({x:dir>0?-30:W+30,y:40+A.R()*70,v:dir*(110+A.R()*60),drop:.4+A.R()*.8});},1500);
    A.onTick=(dt)=>{t+=dt;acc+=dt;if(storm>0){storm-=dt;if(A.R()<dt*[2,2.8,3.5][A.lv-1])spawn(A.R()<.5?'lf':A.R()<.3?'rb':'rs');}
      for(let i=birds.length-1;i>=0;i--){const bd=birds[i];bd.x+=bd.v*dt;bd.drop-=dt;if(bd.drop<=0&&bd.x>20&&bd.x<W-20){bd.drop=.7+A.R()*1.1;items.push({x:bd.x,y:bd.y+10,ty:'bp',v:(sp+t*4)*(.9+A.R()*.3)});}if(bd.x<-50||bd.x>W+50)birds.splice(i,1);}
      while(acc>ev){acc-=ev;const k=1+(A.R()<.25*A.lv?1:0)+(A.lv>=3&&A.R()<.2?1:0);
        for(let j=0;j<k;j++){const r=A.R();spawn(r<rockP?(A.R()<.35?'rb':'rs'):r<rockP+junkP?'lf':r<rockP+junkP+.05?'st':A.R()<.3?'db':'ds');}}
      clouds.forEach(c=>{c.x+=c.v*dt;if(c.x<-60)c.x=W+10;if(c.x>W+10)c.x=-60;});
      if(stun>0){stun-=dt;if(stun<=0)inv=1;}else{if(inv>0)inv-=dt;let dir=(IN.hold.right?1:0)-(IN.hold.left?1:0);if(dir)tx=null;if(tx!=null&&!dir)dir=Math.abs(tx-px)>6?Math.sign(tx-px):0;px=Math.max(28,Math.min(W-28,px+dir*300*dt));}
      items.forEach(it=>it.y+=it.v*dt);
      items=items.filter(it=>{const d=T[it.ty];if(it.y>Hh-100&&it.y<Hh-36&&Math.abs(it.x-px)<28+d.sz/3){if(d.stun&&(stun>0||inv>0))return true;if(d.stun){A.miss(-d.pt,[it.x,it.y]);stun=Math.max(stun,d.stun);snd(140,.25,'sawtooth',.08);}else if(d.pt<0){A.miss(-d.pt,[it.x,it.y]);snd(220,.08,'triangle',.05);}else A.hit(d.pt,[it.x,it.y]);return false;}return it.y<Hh+30;});
      x.drawImage(bg,0,0);clouds.forEach(c=>cloud(c,storm>0));x.textAlign='center';x.textBaseline='middle';x.font='28px serif';birds.forEach(bd=>{x.save();x.translate(bd.x,bd.y);if(bd.v>0)x.scale(-1,1);x.fillText('🐦',0,0);x.restore();});
      x.strokeStyle='rgba(90,140,200,.25)';x.lineWidth=1;for(let i=0;i<14;i++){const rx=(i*31+t*60)%W,ry=(i*53+t*300)%Hh;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+10);x.stroke();}
      x.textAlign='center';x.textBaseline='middle';items.forEach(it=>{const d=T[it.ty];x.font=`${d.sz}px serif`;x.fillText(d.ic,it.x,it.y);});
      x.globalAlpha=stun>0?.55:inv>0?(Math.floor(t*12)%2?.35:1):1;drawAv(x,A.img,px,Hh-86,58);x.globalAlpha=1;x.font='36px serif';x.fillText('🪣',px,Hh-46);
      if(stun>0){x.font='26px serif';x.fillText('💫',px,Hh-122);}};}});

/* 7 車水馬龍 */
def({id:'chema',name:'車水馬龍',icon:'🐎',bg:'paper',kind:'time',limit:()=>40,bonus:3,par:[220,240,310],
  desc:'書生要穿過大街去趕考！躲開奔馬和馬車，中間的分隔島要繞過石頭和樹。',
  how:lv=>'方向鍵（WASD）或下面的箭頭，一次走一格。往前走到新的一排 +10、撿到🪙 +15、走到對面 +50；被撞到 -10，回到起點（過了分隔島就回到分隔島）。'+(lv>=2?'<b style="color:#d9342b">⚠️ 出現時，赤兔馬會飛快衝出來！</b>':'')+(lv>=3?'這關要來回走兩趟！':''),
  init(A){const C=9,cs=42,LP=[2,3,3][A.lv-1],ROWS=LP*2+3,W=C*cs,Hh=ROWS*cs,MID=LP+1,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','up','down','right']);
    const BO=A.boost||0,nb=Math.min(6,[2,3,4][A.lv-1]+BO);let blocked=new Set(),obsIc={};const puddles=new Set();let stuck=0;
    const KIND={horse:{ic:['🐎','🛒'],vm:1},ox:{ic:['🐂','🛒','🛒'],vm:.45},camel:{ic:['🐪','🐪'],vm:.8},boar:{ic:['🐗'],vm:1.45},goat:{ic:['🐐','🐐'],vm:1.1},buffalo:{ic:['🐃','🛒'],vm:.55}};
    const need=A.lv>=3?2:1;let pr=ROWS-1,pc=Math.floor(C/2),px=pc*cs+cs/2,trips=0,flash=0,ck=ROWS-1,far=0,red=null,redT=[0,0,6,4.5][A.lv],t=0,night=0,slowT=0,splash=0;const coins=new Set();let tea=null;const poof=[];let cmsg=null;const say=txt=>{cmsg={txt,t:2.2};};
    let road=new Map();const mkBlocked=()=>{blocked=new Set();obsIc={};shuffleR([...Array(C).keys()],A.R).filter(c=>c!==pc).slice(0,nb).forEach(c=>{blocked.add(c);obsIc[c]=pickR(['🌳','🌲','🌳'],A.R);});};
    const mkRoad=()=>{road=new Map();const rd=lanes.filter(l=>!l.river).map(l=>l.row);const per={};const put=(ty,n)=>{for(let i=0,tr=0;i<n&&tr<60;tr++){const r=pickR(rd,A.R),c=Math.floor(A.R()*C),k=r*C+c;if(road.has(k)||(per[r]||0)>=2||coins.has(k)||puddles.has(k))continue;per[r]=(per[r]||0)+1;road.set(k,ty);i++;}};put('moai',Math.min(4,[1,2,2][A.lv-1]+Math.floor(BO/2)));put('rock',Math.min(5,[1,2,3][A.lv-1]+Math.floor(BO/2)));};
    let lanes=[];const mkLanes=()=>{lanes=[];const rows=[];for(let r=1;r<ROWS-1;r++)if(r!==MID)rows.push(r);const nRiver=A.lv<2?0:(A.lv>=3&&BO>=1?2:1),rivers=shuffleR(rows.filter(r=>Math.abs(r-MID)>0),A.R).slice(0,nRiver);
      rows.forEach(r=>{const dir=(r%2?1:-1)*(night?-1:1),base=(55+A.R()*45+r*5)*([1,1.25,1.45][A.lv-1]+BO*.12)*(night?1.25:1);
        if(rivers.includes(r)){lanes.push({row:r,dir,v:base*.55*dir,river:1,objs:Array.from({length:3},(_,k)=>({x:k*(W+4*cs)/3+A.R()*30,len:2+Math.floor(A.R()*2)}))});return;}
        const kd=pickR(A.lv===1?['horse','horse','ox','goat']:['horse','ox','camel','boar','goat','buffalo'],A.R),K=KIND[kd],cnt=1+Math.floor(A.R()*[2,3,3][A.lv-1]);
        lanes.push({row:r,dir,v:base*K.vm*dir,kind:kd,objs:Array.from({length:kd==='ox'?Math.min(cnt,2):cnt},(_,k)=>({x:k*(W+2*cs)/cnt+A.R()*50,len:kd==='horse'?(A.lv>=2&&A.R()<.4?2:1):K.ic.length}))});});};
    const addCoin=()=>{for(let tr=0;tr<20;tr++){const l=pickR(lanes.filter(l=>!l.river),A.R),c=Math.floor(A.R()*C),k=l.row*C+c;if(road.has(k))continue;coins.add(k);return;}};
    const mkPud=()=>{puddles.clear();const n=[0,1,2][A.lv-1]+BO*2;const rd=lanes.filter(l=>!l.river);for(let i=0;i<n&&rd.length;i++){const l=pickR(rd,A.R);puddles.add(l.row*C+Math.floor(A.R()*C));}};
    mkBlocked();mkLanes();mkPud();mkRoad();for(let i=0;i<[2,3,3][A.lv-1];i++)addCoin();
    const goalRow=()=>trips%2===0?0:ROWS-1,startRow=()=>trips%2===0?ROWS-1:0,dist=r=>Math.abs(r-startRow());
    const span=(l,o)=>{const head=o.x,tail=o.x-l.dir*(o.len-1)*cs;return [Math.min(head,tail),Math.max(head,tail)];};
    const hitAt=(l,o)=>{const [a,b]=span(l,o);return px>a-cs*.62&&px<b+cs*.62;};
    const onLog=l=>l.objs.some(o=>{const [a,b]=span(l,o);return px>a-cs*.5&&px<b+cs*.5;});
    const hurt=(why)=>{A.miss(10,[px,pr*cs]);if(why)say(why);pr=ck;pc=Math.max(0,Math.min(C-1,pc));px=pc*cs+cs/2;flash=.5;snd(160,.2,'square',.08);far=Math.min(far,dist(pr));};
    A.onKey=(k,dn)=>{if(!dn||A.ended||stuck>0)return;const m={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[k];if(!m)return;const nr=Math.max(0,Math.min(ROWS-1,pr+m[0])),nc=Math.max(0,Math.min(C-1,pc+m[1]));
      if((nr===MID&&blocked.has(nc))||road.has(nr*C+nc)){flashBad(cv);if(road.get(nr*C+nc)==='moai')say('🗿 石像擋住了！');return;}pr=nr;pc=nc;px=pc*cs+cs/2;snd(500,.03,'triangle',.04);
      if(pr===MID)ck=MID;
      if(coins.has(pr*C+pc)){coins.delete(pr*C+pc);A.hit(15,[px,pr*cs]);A.after(2500,addCoin);}
      if(puddles.has(pr*C+pc)){stuck=.7;say('💧 踩到水漬，滑了一下！');snd(260,.15,'sine',.06);}
      if(tea&&tea.r===pr&&tea.c===pc){tea=null;slowT=3.5;say('🍵 喝口茶，車馬都慢下來了！');snd(700,.25,'sine',.06);}
      const d=dist(pr);if(d>far){A.add(10*(d-far),[px,pr*cs]);far=d;}
      if(pr===goalRow()){trips++;A.add(50,[px,pr*cs+cs/2]);if(trips>=need){A.done();return;}ck=pr;far=0;
        night=1;mkBlocked();mkLanes();mkPud();coins.clear();mkRoad();for(let i=0;i<3;i++)addCoin();say('🌙 天黑了！回程車馬更快、方向也換了');snd(330,.4,'sine',.06);}};
    let turnW=0;every(A,[16000,13000,11000][A.lv-1]-(BO*1000),()=>{if(turnW>0)return;turnW=3;snd(523,.15,'square',.06);snd(523,.15,'square',.06,1);snd(523,.15,'square',.06,2);snd(784,.3,'square',.07,2.8);},[12000,10000,9000][A.lv-1]);
    every(A,8000,()=>{if(tea)return;const l=pickR(lanes.filter(l=>!l.river),A.R);tea={r:l.row,c:Math.floor(A.R()*C),life:6};},4000);
    A.onTick=(dt)=>{t+=dt;if(turnW>0){turnW-=dt;if(turnW<=0){lanes.forEach(l=>{l.dir*=-1;l.v*=-1;});say('🔄 動物全部掉頭了！');snd(300,.3,'sawtooth',.06);}}if(slowT>0)slowT-=dt;if(stuck>0)stuck-=dt;const sf=slowT>0?.4:1;if(tea){tea.life-=dt;if(tea.life<=0)tea=null;}
      lanes.forEach(l=>l.objs.forEach(o=>{o.x+=l.v*dt*sf;if(o.x>W+cs*3)o.x-=W+cs*6;if(o.x<-cs*3)o.x+=W+cs*6;if(!l.river){const hc=Math.floor(o.x/cs);if(hc>=0&&hc<C&&road.get(l.row*C+hc)==='moai'&&Math.abs(o.x-(hc*cs+cs/2))<cs*.35){poof.push({x:hc*cs+cs/2,y:l.row*cs+cs/2,t:.5});o.x=l.dir>0?-cs*3+1:W+cs*3-1;}}}));poof.forEach(p=>p.t-=dt);for(let i=poof.length-1;i>=0;i--)if(poof[i].t<=0)poof.splice(i,1);
      if(redT&&!red&&t>redT){const l=pickR(lanes.filter(l=>!l.river),A.R);red={l,x:l.dir>0?-cs:W+cs,warn:1};redT=t+[0,0,6,4.5][A.lv]+A.R()*2;}
      if(red){if(red.warn>0)red.warn-=dt;else{red.x+=red.l.dir*560*dt*sf;const hc=Math.floor(red.x/cs);if(hc>=0&&hc<C&&road.get(red.l.row*C+hc)==='moai'){poof.push({x:hc*cs+cs/2,y:red.l.row*cs+cs/2,t:.5});red=null;}else if(red.x<-cs*2||red.x>W+cs*2)red=null;}}
      const lane=lanes.find(l=>l.row===pr);
      if(lane&&lane.river&&flash<=0){if(onLog(lane)){px+=lane.v*dt*sf;pc=Math.max(0,Math.min(C-1,Math.round((px-cs/2)/cs)));if(px<cs*.25||px>W-cs*.25){splash=.6;hurt('💦 被沖走了！');}}else{splash=.6;hurt('💦 掉進河裡了！');}}
      else if(lane&&!lane.river&&(lane.objs.some(o=>hitAt(lane,o))||(red&&red.l===lane&&red.warn<=0&&hitAt(lane,{x:red.x,len:1}))))hurt();
      if(flash>0)flash-=dt;if(splash>0)splash-=dt;
      for(let r=0;r<ROWS;r++){const y=r*cs,ln=lanes.find(l=>l.row===r);if(r===0||r===ROWS-1){x.fillStyle='#a5d6a7';x.fillRect(0,y,W,cs);x.fillStyle='#8cc98f';for(let c=0;c<W;c+=18)x.fillRect(c+(r*7)%18,y+8+(c*3)%20,3,6);}
        else if(r===MID){x.fillStyle='#cfc6b8';x.fillRect(0,y,W,cs);x.fillStyle='#b5aa98';x.fillRect(0,y,W,4);x.fillRect(0,y+cs-4,W,4);}
        else if(ln&&ln.river){x.fillStyle='#5fa9c8';x.fillRect(0,y,W,cs);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=2;for(let c=((t*30*Math.sign(ln.v))%40+40)%40-40;c<W;c+=40){x.beginPath();x.moveTo(c,y+cs*.55);x.quadraticCurveTo(c+10,y+cs*.4,c+20,y+cs*.55);x.stroke();}}
        else{x.fillStyle=r%2?'#d7b98a':'#cfae7c';x.fillRect(0,y,W,cs);x.fillStyle='rgba(255,255,255,.45)';for(let c=(r*13)%40;c<W;c+=40)x.fillRect(c,y+cs/2-1,18,2);}}
      if(night){x.fillStyle='rgba(20,30,80,.16)';x.fillRect(0,0,W,Hh);}
      x.textAlign='center';x.textBaseline='middle';x.font='16px serif';x.globalAlpha=.7;[[cs*1.5,0],[cs*3.5,0],[cs*5.5,ROWS-1],[cs*7.5,ROWS-1]].forEach(([dx,r])=>x.fillText(r?'🏮':'🌸',dx,r*cs+10));x.globalAlpha=1;
      lanes.filter(l=>l.river).forEach(l=>l.objs.forEach(o=>{const [a,b]=span(l,o);x.fillStyle='#8b5a2b';x.fillRect(a-cs*.45,l.row*cs+8,b-a+cs*.9,cs-16);x.fillStyle='#6b4423';for(let k=a-cs*.3;k<b+cs*.4;k+=14)x.fillRect(k,l.row*cs+8,3,cs-16);}));
      puddles.forEach(k=>{const c=k%C,r=Math.floor(k/C);x.fillStyle='rgba(90,150,200,.55)';x.beginPath();x.ellipse(c*cs+cs/2,r*cs+cs/2,cs*.42,cs*.26,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(c*cs+cs/2-6,r*cs+cs/2-3,6,3,0,0,7);x.fill();});
      if(night){x.shadowColor='#fff8d0';x.shadowBlur=12;}x.font='30px serif';blocked.forEach(c=>x.fillText(obsIc[c],c*cs+cs/2,MID*cs+cs/2));x.shadowBlur=0;
      x.font='24px serif';coins.forEach(k=>x.fillText('🪙',(k%C)*cs+cs/2,Math.floor(k/C)*cs+cs/2));if(tea){x.globalAlpha=tea.life<1.5?(Math.floor(t*10)%2?.4:1):1;x.fillText('🍵',tea.c*cs+cs/2,tea.r*cs+cs/2);x.globalAlpha=1;}
      x.font='28px serif';x.fillText('🏯',W-cs/2,goalRow()*cs+cs/2);x.font='20px serif';x.fillText('📜',cs/2,goalRow()*cs+cs/2);
      if(night){x.font='18px serif';for(let c=0;c<C;c+=2){x.save();x.shadowColor='#ffb300';x.shadowBlur=14;x.fillText('🏮',c*cs+cs/2,MID*cs+8);x.restore();}}
      if(night){x.shadowColor='#fff8d0';x.shadowBlur=12;}x.font='28px serif';road.forEach((ty,k)=>{if(ty!=='rock')return;const c=k%C,r=Math.floor(k/C);x.fillText('🪨',c*cs+cs/2,r*cs+cs/2);});x.shadowBlur=0;
      x.font='32px serif';if(night){x.shadowColor='#fff8d0';x.shadowBlur=10;}
      lanes.filter(l=>!l.river).forEach(l=>{const ic=KIND[l.kind].ic;l.objs.forEach(o=>{for(let k=0;k<o.len;k++){x.save();x.translate(o.x-l.dir*k*cs,l.row*cs+cs/2);if(l.dir>0)x.scale(-1,1);x.fillText(l.kind==='horse'?(k?'🛒':'🐎'):ic[Math.min(k,ic.length-1)],0,0);x.restore();}});});
      x.shadowBlur=0;if(night){x.shadowColor='#fff8d0';x.shadowBlur=12;}road.forEach((ty,k)=>{const c=k%C,r=Math.floor(k/C);if(ty==='rock')return;if(ty==='moai'){x.fillStyle='rgba(120,90,60,.25)';x.fillRect(c*cs+2,r*cs+2,cs-4,cs-4);}x.font=ty==='moai'?'32px serif':'28px serif';x.fillText(ty==='moai'?'🗿':'🪨',c*cs+cs/2,r*cs+cs/2);});x.shadowBlur=0;poof.forEach(p=>{x.globalAlpha=p.t*2;x.font='26px serif';x.fillText('💨',p.x+(Math.random()-.5)*4,p.y-(.5-p.t)*20);x.globalAlpha=1;});
      if(red){const ry=red.l.row*cs+cs/2;if(red.warn>0){if(Math.floor(t*8)%2){x.fillStyle='rgba(217,52,43,.25)';x.fillRect(0,red.l.row*cs,W,cs);x.font='26px serif';x.fillText('⚠️',red.l.dir>0?16:W-16,ry);x.font='bold 15px sans-serif';x.fillStyle='#b71c1c';x.fillText('赤兔馬！',red.l.dir>0?62:W-62,ry);}}
        else{x.fillStyle='rgba(229,57,53,.45)';x.beginPath();x.ellipse(red.x,ry,26,15,0,0,7);x.fill();x.font='32px serif';x.save();x.translate(red.x,ry);if(red.l.dir>0)x.scale(-1,1);x.fillText('🐎',0,0);x.restore();}}
      if(slowT>0){x.fillStyle='rgba(120,200,140,.15)';x.fillRect(0,0,W,Hh);}
      if(turnW>0){const on=Math.floor(t*6)%2;x.fillStyle=`rgba(255,152,0,${on?.18:.06})`;x.fillRect(0,0,W,Hh);lanes.forEach(l=>{const nd=-l.dir,ex=nd>0?cs*.55:W-cs*.55,ry=l.row*cs+cs/2;x.fillStyle=on?'rgba(230,81,0,.85)':'rgba(230,81,0,.55)';x.beginPath();x.ellipse(ex,ry,cs*.5,cs*.36,0,0,7);x.fill();x.font='bold 22px sans-serif';x.fillStyle='#fff';x.fillText(nd>0?'➡':'⬅',ex,ry+1);});}
      {const mt=turnW>0?`⚠️ 動物要掉頭了！ ${Math.ceil(turnW)}`:cmsg?cmsg.txt:'';if(cmsg){cmsg.t-=dt;if(cmsg.t<=0)cmsg=null;}if(mt){const my=MID*cs+cs/2;x.fillStyle=turnW>0?'rgba(255,243,224,.55)':'rgba(255,255,255,.45)';x.fillRect(0,MID*cs+3,W,cs-6);x.lineJoin='round';x.font='bold 19px sans-serif';x.strokeStyle='#fff';x.lineWidth=5;x.strokeText(mt,W/2,my);x.fillStyle=turnW>0?'#bf360c':'#5a3d22';x.fillText(mt,W/2,my);}}
      x.globalAlpha=flash>0?.5:1;drawAv(x,A.img,px,pr*cs+cs/2,38);x.globalAlpha=1;if(flash>0){x.font='22px serif';x.fillText(splash>0?'💦':'💫',px,pr*cs+6);}if(stuck>0){x.font='18px serif';x.fillText('💧',px+16,pr*cs+8);}
      A.info(`${night?'🌙':'☀️'} ${trips} / ${need} 趟`);};}});

/* 8 大禹治水 */
def({id:'dayu',name:'大禹治水',icon:'🌊',bg:'ink',kind:'time',limit:()=>45,bonus:4,par:[210,185,150],
  desc:'河道被堵住了！學大禹疏導河水，轉動水道讓水從左邊的🏔️流到右邊的🏘️。',
  how:lv=>'點一格水道就會轉 90 度。水每多流到一格 +5、流過有🐟的水道 +15、流到村莊 +30。'+'<b>💜 極難（分數模式）會有兩個村莊 🏘️🏘️</b>，兩個都要有水才過關，有 ┳ 形三通水道可以分流。'+(lv>=3?'困難：🌊 洪水會把水道沖歪！':''),
  init(A){const BO=A.boost||0,n=Math.min(8,[5,6,7][A.lv-1]+Math.floor(BO/2)),TWO=BO>=1,N=1,E=2,S=4,Wd=8,DIRS=[[N,-1,0],[E,0,1],[S,1,0],[Wd,0,-1]],OPP={1:4,2:8,4:1,8:2};
    const rotB=b=>((b<<1)|(b>>3))&15;let path=null,sr=Math.floor(A.R()*n),er=Math.floor(A.R()*n);
    for(let t=0;t<300&&!path;t++){const vis=new Set([sr*n]),st=[[sr,0]];
      const dfs=(r,c)=>{if(r===er&&c===n-1)return true;for(const [,dr,dc] of shuffleR(DIRS,A.R)){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||vis.has(nr*n+nc))continue;vis.add(nr*n+nc);st.push([nr,nc]);if(dfs(nr,nc))return true;st.pop();}return false;};
      if(dfs(sr,0)&&st.length>=n+1)path=st.slice();}
    if(!path)path=Array.from({length:n},(_,c)=>[sr,c]),er=sr;
    let er2=-1,path2=null;
    if(TWO){const inP=new Set(path.map(([r,c])=>r*n+c));for(let t=0;t<400&&!path2;t++){const bi=1+Math.floor(A.R()*(path.length-2));const [br,bc]=path[bi];const tr=Math.floor(A.R()*n);if(Math.abs(tr-er)<2)continue;
        const vis=new Set([br*n+bc]),st=[[br,bc]];const dfs=(r,c)=>{if(r===tr&&c===n-1&&st.length>2)return true;for(const [,dr,dc] of shuffleR(DIRS,A.R)){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||vis.has(nr*n+nc)||inP.has(nr*n+nc))continue;vis.add(nr*n+nc);st.push([nr,nc]);if(dfs(nr,nc))return true;st.pop();}return false;};
        if(dfs(br,bc)){path2=st.slice();er2=tr;}}}
    const tiles=Array(n*n).fill(0),onPath=new Set();
    const lay=(P,isFirst)=>P.forEach(([r,c],i)=>{const nb=[];if(i)nb.push(P[i-1]);else if(isFirst)nb.push([r,-1]);if(i<P.length-1)nb.push(P[i+1]);else nb.push([r,n]);
      nb.forEach(([pr2,pc2])=>{const d=DIRS.find(([,dr,dc])=>r+dr===pr2&&c+dc===pc2);if(d)tiles[r*n+c]|=d[0];});onPath.add(r*n+c);});
    lay(path,true);if(path2)lay(path2,false);
    for(let i=0;i<n*n;i++)if(!onPath.has(i))tiles[i]=pickR(TWO?[5,10,3,6,12,9,7,11,13,14]:[5,10,3,6,12,9],A.R);
    for(let i=0;i<n*n;i++)for(let k=1+Math.floor(A.R()*3);k>0;k--)tiles[i]=rotB(tiles[i]);
    const flow=()=>{const wet=new Set();if(!(tiles[sr*n]&Wd))return {wet,ok:false};const q=[sr*n];wet.add(sr*n);
      while(q.length){const i=q.shift(),r=Math.floor(i/n),c=i%n;for(const [d,dr,dc] of DIRS){if(!(tiles[i]&d))continue;const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n)continue;const j=nr*n+nc;if(wet.has(j)||!(tiles[j]&OPP[d]))continue;wet.add(j);q.push(j);}}
      const o1=wet.has(er*n+n-1)&&!!(tiles[er*n+n-1]&E),o2=er2<0||(wet.has(er2*n+n-1)&&!!(tiles[er2*n+n-1]&E));return {wet,ok:o1&&o2,o1,o2};};
    const box=mk('div','display:flex;align-items:center;gap:4px');
    const g=mk('div',`display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:2px;width:min(${n*50}px,calc(90vw - 90px),42vh);box-sizing:border-box;flex:none;background:#8d6e47;padding:3px;border-radius:8px`);
    const side=(t,r,r2)=>{const d=mk('div',`display:grid;grid-template-rows:repeat(${n},minmax(0,1fr));gap:2px;padding:3px 0;box-sizing:border-box;align-self:stretch;width:${n>6?26:32}px;font-size:${n>6?20:26}px;align-items:center;text-align:center`);for(let i=0;i<n;i++)d.appendChild(mk('div','',i===r||i===r2?t:''));return d;};
    box.append(side('🏔️',sr,-1),g,side('🏘️',er,er2));A.stage.appendChild(box);
    const svg=(b,wet)=>{const col=wet?'#2196f3':'#c8a06a',seg={1:'M50 50 L50 0',2:'M50 50 L100 50',4:'M50 50 L50 100',8:'M50 50 L0 50'};
      return `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block"><rect width="100" height="100" fill="${wet?'#e3f2fd':'#f5e6c8'}"/>${[1,2,4,8].filter(d=>b&d).map(d=>`<path d="${seg[d]}" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="13" fill="${col}"/></svg>`;};
    const fish=new Set(shuffleR([...onPath].filter(i=>i!==sr*n),A.R).slice(0,[2,3,4][A.lv-1])),gotF=new Set();let best=0;
    const draw=()=>{const {wet,ok}=flow();g.innerHTML='';tiles.forEach((b,i)=>{const d=mk('div','aspect-ratio:1;cursor:pointer;overflow:hidden;min-width:0');d.innerHTML=svg(b,wet.has(i));d.style.position='relative';if(fish.has(i)&&!gotF.has(i))d.insertAdjacentHTML('beforeend','<span style="position:absolute;right:2px;top:0;font-size:18px">🐟</span>');d.onclick=()=>{if(A.ended)return;tiles[i]=rotB(tiles[i]);snd(600,.04,'triangle',.05);draw();};g.appendChild(d);});
      fish.forEach(i=>{if(wet.has(i)&&!gotF.has(i)){gotF.add(i);A.hit(15,g.children[i]);g.children[i].lastChild.remove();}});const w=wet.size;if(w>best){if(best||w>1)A.hit(5*(w-best),g);best=w;}const fl=flow();A.info(`💧 ${w} 格${er2>=0?`・🏘️ ${(fl.o1?1:0)+(fl.o2?1:0)}/2`:''}`);if(ok){A.add(er2>=0?60:30,g);A.done();}};draw();
    if(A.shake)every(A,9000,()=>A.shift('🌊 洪水來了！會沖歪一格水道',()=>{const i=Math.floor(A.R()*n*n);tiles[i]=rotB(tiles[i]);draw();const d=g.children[i];if(d){d.style.outline='4px solid #d9342b';A.after(1500,()=>{if(g.children[i])g.children[i].style.outline='';});}}),8000);}});

/* 9 一觸即發 */
def({id:'yichu',name:'一觸即發',icon:'🥁',bg:'paper',kind:'score',limit:()=>45,par:[620,560,500],
  desc:'鼓面亮燈的瞬間，用最快的速度敲！紅燈馬上敲、黃燈是陷阱、綠燈會一直接下去，後半場變成兩顆鼓！',
  how:lv=>'',
  init(A){const R=8,HALF=4;let k=0,state='wait',dual=false,L=[],t0=0,tok=0,presses=0,chainLeft=0;
    const HK=[{top:'up',bottom:'down',left:'left',right:'right'},{top:'y',bottom:'a',left:'x',right:'b'}];
    const KL={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️',x:'T',y:'Y',a:'G',b:'H'},AR={top:'⬆️',bottom:'⬇️',left:'⬅️',right:'➡️'};
    const ZN={top:'上面',bottom:'下面',left:'左邊',right:'右邊',center:'中心',ring:'整圈'},COL={r:'#e53935',y:'#fdd835',g:'#43a047'};
    const wrap=mk('div','display:flex;flex-direction:column;align-items:center;gap:4px');const av=mk('div','',avHTML(A.char,56));
    const row=mk('div','display:flex;gap:10px;align-items:center;justify-content:center');const D=[0,1].map(()=>mk('div','width:min(170px,42vw);aspect-ratio:1;cursor:pointer;user-select:none;touch-action:none;transition:opacity .3s,filter .3s'));
    row.append(D[0],D[1]);const lab=mk('div','font-size:19px;font-weight:900;min-height:1.4em;text-align:center');wrap.append(av,row,lab);A.stage.appendChild(wrap);
    const SEC={top:'M100 100L34.9 34.9A92 92 0 0 1 165.1 34.9Z',right:'M100 100L165.1 34.9A92 92 0 0 1 165.1 165.1Z',bottom:'M100 100L165.1 165.1A92 92 0 0 1 34.9 165.1Z',left:'M100 100L34.9 165.1A92 92 0 0 1 34.9 34.9Z'};
    const keyOf=(d,z,sym)=>z==='ring'?Object.values(HK[d]):z==='center'?[dual?HK[d][sym]:sym]:[HK[d][z]];
    const paint=()=>{[0,1].forEach(d=>{const on=d===0||dual,el=D[d];el.style.opacity=on?1:.35;el.style.filter=on?'none':'grayscale(1)';
      const ls=L.filter(l=>l.d===d&&!l.done),zc=z=>{const l=ls.find(l=>l.z===z||(l.z==='ring'&&z!=='center'));return l?COL[l.c]:null;};
      const T=(x,y,t,fs)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="${fs||20}" font-weight="900" fill="#fff" stroke="#3e2723" stroke-width="4" paint-order="stroke">${t}</text>`;
      let s=`<svg viewBox="0 0 200 200" width="100%" height="100%"><circle cx="100" cy="100" r="98" fill="#6d4c41"/><circle cx="100" cy="100" r="92" fill="${on?'#a1887f':'#bdbdbd'}"/>`;
      for(const z of ['top','right','bottom','left']){const c=zc(z);if(c)s+=`<path d="${SEC[z]}" fill="${c}"/>`;}
      const cc=zc('center');s+=`<circle cx="100" cy="100" r="40" fill="${cc||'#5d4037'}"/><g stroke="#3e2723" stroke-width="4"><line x1="34.9" y1="34.9" x2="71.7" y2="71.7"/><line x1="165.1" y1="34.9" x2="128.3" y2="71.7"/><line x1="34.9" y1="165.1" x2="71.7" y2="128.3"/><line x1="165.1" y1="165.1" x2="128.3" y2="128.3"/></g><circle cx="100" cy="100" r="40" fill="none" stroke="#3e2723" stroke-width="4"/><circle cx="100" cy="100" r="92" fill="none" stroke="#3e2723" stroke-width="5"/>`;
      if(on&&state==='go'){const P={top:[100,32],bottom:[100,170],left:[30,101],right:[170,101]};for(const z in P){if(zc(z))s+=T(P[z][0],P[z][1],KL[HK[d][z]],z==='top'||z==='bottom'?18:17);}
        const lc=ls.find(l=>l.z==='center');if(lc)s+=T(100,101,dual?AR[lc.sym]:KL[lc.sym],dual?30:34);}
      else if(state!=='go'&&on&&d===0&&!dual&&state==='wait')s+=T(100,101,'準備',22);
      el.innerHTML=s+'</svg>';});};
    const say=h=>{lab.innerHTML=h;A.tip('🥁 '+h.replace(/<[^>]+>/g,''));};
    const zonesFree=(d,used)=>['top','bottom','left','right','center'].filter(z=>!used.some(u=>u.d===d&&(u.z===z||u.z==='ring')));
    const mkL=(c,used,allowRing)=>{const ds=dual?[0,1]:[0];for(let tr=0;tr<20;tr++){const d=pickR(ds,A.R);if(allowRing&&!used.some(u=>u.d===d)&&A.R()<.22)return {d,z:'ring',c};
        const fz=zonesFree(d,used);if(!fz.length)continue;const z=pickR(fz,A.R);let sym=null;
        if(z==='center'){if(dual){const busy=used.filter(u=>u.d===d).flatMap(u=>keyOf(u.d,u.z,u.sym));const opts=['top','bottom','left','right'].filter(q=>!busy.includes(HK[d][q]));if(!opts.length)continue;sym=pickR(opts,A.R);}else sym=pickR(['a','b'],A.R);}
        const l={d,z,c,sym};const ks=keyOf(d,z,sym);if(used.some(u=>keyOf(u.d,u.z,u.sym).some(q=>ks.includes(q))))continue;return l;}return null;};
    const pattern=()=>{const lv=A.lv,P=[['r1',5],['ry',lv>=2?3:1.5]];if(lv>=2)P.push(['r2',3],['g',3],['ring',2]);if(lv>=3)P.push(['r3',2],['yg',2],['g',2]);
      let r=A.R()*P.reduce((a,b)=>a+b[1],0);for(const [k2,v] of P){if((r-=v)<0)return k2;}return 'r1';};
    const build=()=>{const used=[],add=(c,ring)=>{const l=mkL(c,used,ring);if(l)used.push(l);return l;};const p=pattern();chainLeft=0;
      if(p==='r1')add('r',false);else if(p==='ry'){add('r');add('y');}else if(p==='r2'){add('r');add('r');}else if(p==='r3'){add('r');add('r');add('r');}
      else if(p==='ring'){add('r',true);}else if(p==='g'){add('g');chainLeft=1+Math.floor(A.R()*(A.lv>=3?3:2));}else if(p==='yg'){add('g');add('y');chainLeft=1+Math.floor(A.R()*2);}
      if(!used.some(l=>l.c!=='y'))add('r');used.forEach(l=>{l.need=new Set(keyOf(l.d,l.z,l.sym));});return used;};
    const desc=()=>{const parts=L.filter(l=>!l.done).map(l=>{const nm=(dual?(l.d?'右鼓':'左鼓'):'')+ZN[l.z];return l.c==='r'?`<span style="color:#d9342b">${nm}</span>`:l.c==='g'?`<span style="color:#2e7d32">${nm}🟢</span>`:'';}).filter(Boolean);
      const hasY=L.some(l=>l.c==='y'&&!l.done);return `敲 ${parts.join('、')}！${hasY?'<span style="color:#b38600">（黃色別敲）</span>':''}`;};
    const arm=()=>{const my=++tok;state='wait';L=[];presses=0;paint();say('準備…亮燈就敲！');
      A.after(700+A.R()*1600,()=>{if(my!==tok||A.ended)return;L=build();state='go';t0=A.t();paint();say(desc());snd(660,.08,'square',.07);});};
    const done=()=>!L.some(l=>!l.done&&l.c!=='y');
    const finishRound=()=>{state='rest';const rt=A.t()-t0-Math.max(0,presses-1)*170,pts=Math.min(100,Math.max(5,Math.round(100-(rt-150)/4)));k++;
      L.forEach(l=>l.done=true);paint();say(`<span style="color:#2e7d32">✔ ${Math.round(A.t()-t0)} 毫秒</span>`);A.hit(pts,row);A.info(`${k} / ${R}`);
      if(k>=R){A.after(600,()=>A.end());return;}
      if(k===HALF&&!dual){A.after(500,()=>{dual=true;setPad();paint();A.msg('🥁🥁 雙鼓登場！左鼓用方向鍵、右鼓用 T Y G H');snd(523,.1,'triangle',.06);snd(784,.15,'triangle',.06,.1);});A.after(2200,arm);return;}
      A.after(900,arm);};
    const press=(key,fromTap)=>{if(A.ended)return;if(state==='wait'){A.miss(0,row);flashBad(row);say('<span style="color:#d9342b">太早了！（不扣分）</span>');arm();return;}if(state!=='go')return;
      const l=L.find(l=>!l.done&&l.c!=='y'&&l.need.has(key));
      if(!l){const y=L.find(l=>!l.done&&l.c==='y'&&l.need.has(key));if(y){A.miss(30,D[y.d]);flashBad(D[y.d]);say('<span style="color:#d9342b">那是黃燈陷阱！</span>');}else{A.miss(20,row);flashBad(row);say('<span style="color:#d9342b">敲錯地方了！</span>');}return;}
      presses++;l.need.delete(key);snd(700+presses*40,.05,'square',.05);if(l.need.size)return paint();l.done=true;
      if(l.c==='g'){const used=L.filter(q=>!q.done);const c=chainLeft>0?'g':'r';chainLeft--;const n=mkL(c,used.concat([l]),false)||mkL(c,used,false);if(n){n.need=new Set(keyOf(n.d,n.z,n.sym));L.push(n);}}
      if(done())return finishRound();paint();say(desc());};
    const ZK=(d,dx,dy)=>{const r=Math.hypot(dx,dy);if(r>1.05)return null;if(r<.44)return 'center';return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'bottom':'top');};
    D.forEach((el,d)=>el.addEventListener('pointerdown',e=>{e.preventDefault();if(d===1&&!dual)return;const rc=el.getBoundingClientRect();const z=ZK(d,(e.clientX-rc.left-rc.width/2)/(rc.width*.46),(e.clientY-rc.top-rc.height/2)/(rc.height*.46));if(!z)return;
      let key;if(z==='center'){const lc=L.find(l=>!l.done&&l.d===d&&l.z==='center');key=lc?[...lc.need][0]:(dual?HK[d].top:'a');}else{const lr=L.find(l=>!l.done&&l.d===d&&l.z==='ring');key=HK[d][z];if(lr&&!lr.need.has(key))key=[...lr.need][0]||key;}press(key,true);}));
    A.useB=true;IN.useB=true;A.useXY=true;IN.useXY=true;A.onKey=(kk,dn)=>{if(!dn)return;if(['up','down','left','right','a','b','x','y'].includes(kk))press(kk);};
    const setPad=()=>{padBtns(['up','y','left','down','right','x','a','b']);H.f.classList.add('yc');const lab2={x:'Ⓧ T',y:'Ⓨ Y',a:'Ⓐ G',b:'Ⓑ H'};
      H.f.querySelectorAll('.mgbtn').forEach(b=>{const kk=[...b.classList].find(c=>c.startsWith('k-')).slice(2);if(lab2[kk])b.textContent=lab2[kk];if(!dual&&(kk==='x'||kk==='y')){b.style.opacity='.35';b.style.filter='grayscale(1)';}});};
    setPad();A.info(`0 / ${R}`);arm();}});

/* 10 百步穿楊 */
def({id:'baibu',name:'百步穿楊',icon:'🎯',bg:'ink',kind:'score',limit:()=>15,par:[260,250,240],
  desc:'很多箭靶一起出現又消失，快射中它們！',
  how:lv=>'點箭靶。大靶 +10、小靶 +20、⭐ 金靶 +40；射到鴿子🕊️ -20、射到老鷹🦅 -10。🦅 老鷹會從旁邊飛過，把箭靶叼走！'+(lv>=2?'箭靶會移動！':''),
  init(A){const area=mk('div','position:relative;width:min(480px,92vw);height:min(360px,48vh);border-radius:14px;border:3px solid #c9a66b;overflow:hidden;background:linear-gradient(#d4e8f6,#eef3e6 70%,#e3efd2)');A.stage.appendChild(area);{if(!document.getElementById('bbBgCss')){const st=document.createElement('style');st.id='bbBgCss';st.textContent='@keyframes bbCl{from{transform:translateX(-140px)}to{transform:translateX(620px)}}.bbCl{position:absolute;left:0;width:90px;height:34px;pointer-events:none;animation:bbCl linear infinite}.bbCl::before,.bbCl::after{content:"";position:absolute;background:#fff;border-radius:50%}.bbCl::before{left:0;top:12px;width:90px;height:22px}.bbCl::after{left:22px;top:0;width:46px;height:30px}';document.head.appendChild(st);}const bg=mk('div','position:absolute;inset:0;z-index:0;pointer-events:none');bg.innerHTML='<svg viewBox="0 0 480 360" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M0 260 L60 200 L120 235 L200 170 L270 225 L340 185 L410 230 L480 195 L480 360 L0 360Z" fill="rgba(120,140,150,.25)"/><path d="M0 300 Q80 255 160 290 T320 285 T480 280 L480 360 L0 360Z" fill="rgba(110,150,100,.35)"/><path d="M0 335 Q120 315 240 332 T480 328 L480 360 L0 360Z" fill="rgba(90,130,80,.4)"/></svg>';[[8,.8,38,-5],[22,.7,52,-30],[42,.6,46,-18],[62,.55,60,-44]].forEach(([top,op,dur,dl])=>{const c=mk('div',`top:${top}%;opacity:${op};animation-duration:${dur}s;animation-delay:${dl}s`);c.className='bbCl';bg.appendChild(c);});area.appendChild(bg);}
    const life=[1500,1200,950][A.lv-1],ev=[.38,.32,.27][A.lv-1];let acc=0;const tg=new Set();
    const spawn=()=>{const r=A.R(),ty=r<.16?'b':r<.24?'g':r<.5?'s':'t',t=mk('div');const s={t:[60,54,48][A.lv-1],s:34,g:32,b:48}[ty];
      t.style.cssText=`position:absolute;left:${A.R()*84}%;top:${A.R()*80}%;font-size:${s}px;cursor:pointer;line-height:1;transition:left ${life}ms linear,top ${life}ms linear,transform .1s,opacity .1s;z-index:1`;t.textContent=ty==='b'?'🕊️':ty==='g'?'⭐':'🎯';if(ty==='b')t.classList.add('mgBad');if(ty==='g')t.style.filter='drop-shadow(0 0 6px #f0b429)';
      t.addEventListener('pointerdown',e=>{e.preventDefault();if(t.dataset.h||A.ended)return;t.dataset.h=1;tg.delete(t);if(ty==='b'){A.miss(20,t);flashBad(area);}else A.hit({t:10,s:20,g:40}[ty],t);t.style.transform='scale(1.4)';t.style.opacity='.2';A.after(150,()=>t.remove());});
      area.appendChild(t);tg.add(t);if(A.lv>=2||ty==='s')requestAnimationFrame(()=>{t.style.left=(A.R()*84)+'%';t.style.top=(A.R()*80)+'%';});A.after(life,()=>{tg.delete(t);t.remove();});};
    let eagle=null;
    every(A,[4500,3800,3000][A.lv-1],()=>{const dir=A.R()<.5?1:-1,y=10+A.R()*65;const e=mk('div',`position:absolute;top:${y}%;left:${dir>0?-15:105}%;font-size:56px;z-index:3;cursor:pointer;line-height:1;transform:scaleX(${dir>0?-1:1})`,'🦅');e.classList.add('mgBad');area.appendChild(e);
      warnBox(A,'🦅 老鷹來了！',900);eagle={e,dir,x:dir>0?-15:105,y};e.addEventListener('pointerdown',ev2=>{ev2.preventDefault();if(e.dataset.h)return;e.dataset.h=1;A.miss(10,e);});},2500);
    A.onTick=(dt)=>{acc+=dt;while(acc>ev){acc-=ev;spawn();if(A.R()<.3*A.lv)spawn();}
      if(eagle){eagle.x+=eagle.dir*[42,52,62][A.lv-1]*dt;eagle.e.style.left=eagle.x+'%';const er=eagle.e.getBoundingClientRect();
        tg.forEach(t=>{const r=t.getBoundingClientRect();if(Math.abs(r.left+r.width/2-(er.left+er.width/2))<34&&Math.abs(r.top+r.height/2-(er.top+er.height/2))<40){tg.delete(t);t.style.opacity='0';A.after(150,()=>t.remove());}});
        if(eagle.x<-20||eagle.x>110){eagle.e.remove();eagle=null;}}};}});

/* 11 過目不忘 */
def({id:'guomu',name:'過目不忘',icon:'🧠',bg:'space',kind:'score',limit:()=>30,par:[140,130,120],
  desc:'格子會依序亮起來，記住順序再照著點一次！每成功一次，順序就多一個。',
  how:lv=>'看完亮燈後依序點格子。每點對一下 +5、整串完成 +10×長度；點錯就結束。'+(lv>=2?'<b>灰色閃一下的是干擾，不要記！</b>':'')+'⭐ 金色的那一下 +20。',
  init(A){const n=[4,6,9][A.lv-1],cols=[2,3,3][A.lv-1],sp=[550,430,330][A.lv-1],IC=['🌸','🌙','🏮','🍵','📜','🎐','🐟','⛰️','🎋'],CO=['#ffcdd2','#c5cae9','#ffe0b2','#c8e6c9','#fff9c4','#b3e5fc','#f8bbd0','#d7ccc8','#dcedc8'];
    let seq=[],inp=0,busy=true,gi=-1;const cells=[...Array(n).keys()].map(i=>{const c=cell(IC[i]);c.style.background=CO[i];c.onclick=()=>press(i);return c;});
    const big=mk('div','font-size:30px;font-weight:900;height:84px;display:flex;align-items:center;justify-content:center;text-shadow:0 3px 0 #000a');A.stage.append(big,grid(cols,cells,cols*110));
    const show=(t,c,fs)=>{big.innerHTML=`<span style="color:${c};font-size:${fs||30}px">${t}</span>`;};
    /* 亮燈顏色輪流：第 1 下黃光、第 2 下紅光、第 3 下黃光…（同一格連亮兩次也看得出來） */
    const lit=async(i,mode,col)=>{const c=cells[i];col=col||'#4cd964';c.style.transform='scale(1.12)';c.style.filter=mode==='fake'?'grayscale(1) brightness(.7)':'brightness(1.18)';c.style.outline=mode==='fake'?'5px dashed #888':`7px solid ${col}`;if(mode!=='fake')c.style.boxShadow=`0 0 0 3px #fff,0 0 26px 8px ${col}`;if(mode==='gold'){c.style.boxShadow=`0 0 0 3px #fff,0 0 26px 8px ${col},0 0 46px 16px #ffd54f`;show('⭐','#ffd54f',54);}
      snd(mode==='fake'?200:330+i*70,.18,'triangle',.07);await A.wait(sp*.7);c.style.transform='';c.style.filter='';c.style.outline='';c.style.boxShadow='';await A.wait(sp*.3);};
    const next=async()=>{busy=true;const first=!seq.length;seq.push(Math.floor(A.R()*n));if(seq.length===1){seq.push(Math.floor(A.R()*n));seq.push(Math.floor(A.R()*n));}gi=Math.floor(A.R()*seq.length);
      const CC={'3':'#ff5252','2':'#ffb300','1':'#4cd964'};for(const c of first?['3','2','1']:['2','1']){if(A.ended)return;show(c,CC[c],80);A.tip(`🧠 ${first?'':'下一輪，'}準備看亮燈… <b style="color:${CC[c]}">${c}</b>`);snd(c==='1'?784:523,.1,'square',.06);await A.wait(700);}show('👀 仔細看！','#7ec8ff');A.tip('🧠 <b style="color:#1e63c8">👀 仔細看亮燈的順序！</b>');
      for(let j=0;j<seq.length;j++){if(A.ended)return;await lit(seq[j],j===gi?'gold':'',j%2?'#ff3b30':'#ffc400');if(j===gi)show('👀 仔細看！','#7ec8ff');if(A.lv>=2&&A.R()<.35){if(A.ended)return;await lit(Math.floor(A.R()*n),'fake');}}inp=0;busy=false;show('✋ 換你了！','#4cd964');A.tip('🧠 <b style="color:#1f8a4c">✋ 換你了！照順序點</b>');A.info(`長度 ${seq.length}`);};
    const press=i=>{if(busy||A.ended)return;lit(i);if(i===seq[inp]){A.hit(inp===gi?20:5,cells[i]);inp++;if(inp===seq.length){A.add(10*seq.length);next();}}else{flashBad(cells[i]);show('❌ 記錯了！','#ff5252');A.end();}};
    next();}});

/* 12 井然有序 */
def({id:'jingran',name:'井然有序',icon:'🔢',bg:'paper',kind:'time',limit:()=>30,bonus:5,par:[220,210,250],
  desc:'數字被打亂了，依照順序點完！每一場隨機決定「由小到大」或「由大到小」，要點的顏色也會換。',how:lv=>'',
  init(A){const s=[4,5,5][A.lv-1],N=s*s,need=[16,15,18][A.lv-1],CN=['','一','二','三','四','五','六','七','八','九','十'];
    const lab=k=>A.lv>=3?(k<=10?CN[k]:k<20?'十'+CN[k-10]:'二十'):String(k);
    const COLS=[['黑色','#2b1d12'],['紅色','#d9342b'],['藍色','#1e63c8'],['綠色','#2e7d32']],BGS2=['#fffdf7','#fff1a8','#d4f3cc','#d3e6ff','#ffdbe4'];
    const tc=pickR(COLS,A.R),others=shuffleR(COLS.filter(c=>c!==tc),A.R).slice(0,A.lv===2?1:3);
    const items=[];for(let k=1;k<=need;k++)items.push({k,real:true,gold:A.R()<.18});while(items.length<N)items.push({k:1+Math.floor(A.R()*need),real:false,col:pickR(others,A.R)});
    const up=Math.random()<.5;let order=shuffleR(items,A.R),nx=up?1:need;const nextOK=()=>up?nx>need:nx<1;
    const colTxt=`<b style="color:${tc[1]};${tc[0]==='黑色'?'':'text-decoration:underline'}">${tc[0]}</b>`;
    const filt=A.lv===1?'':` ・只點${colTxt}的，其他顏色是假的`;
    A.tip(up?`🔢 ${cB(`⬆️ 由小到大`)}：${cB(lab(1))} → ${cB(lab(need))}${filt}`:`🔢 ${cR(`⬇️ 由大到小`)}：${cR(lab(need))} → ${cR(lab(1))}${filt}`);
    warnBox(A,`${up?'⬆️ 由小到大':'⬇️ 由大到小'}${A.lv>1?'・只點'+tc[0]:''}`,1800);
    const g=grid(s,[],s*84);A.stage.appendChild(g);
    const draw=()=>{g.innerHTML='';order.forEach(it=>{const fs=(A.lv>=3?18:16)+Math.floor(A.R()*20);const c=cell(lab(it.k),fs+'px');
        c.style.color=it.real?(A.lv===1?pickR(COLS,A.R)[1]:tc[1]):it.col[1];if(A.lv>=2)c.style.background=pickR(BGS2,A.R);c.style.fontWeight='900';
        c.style.transform=`rotate(${Math.floor(A.R()*40-20)}deg)`;if(it.gold&&!it.done)c.classList.add('gold');if(it.done){c.classList.add('ok');c.style.opacity='.5';}
        c.onclick=()=>{if(it.done||A.ended)return;if(it.real&&it.k===nx){it.done=true;c.classList.remove('gold');c.classList.add('ok');c.style.opacity='.5';nx+=up?1:-1;A.hit(it.gold?25:10,c);A.info(`下一個：${!nextOK()?lab(nx):'完成'}`);
            if(nextOK()){A.done();return;}const cnt=up?nx-1:need-nx;if(A.shake&&cnt%5===0)A.shift('🔀 數字要換位置了！',()=>{order=shuffleR(order,A.R);draw();});}
          else{flashBad(c);A.miss(5,c);}};g.appendChild(c);});};
    draw();A.info(`下一個：${lab(nx)}`);}});

/* 13 打草驚蛇 */
def({id:'dacao',name:'打草驚蛇',icon:'🐍',bg:'bamboo',kind:'score',limit:()=>15,par:[230,220,210],
  desc:'草叢裡的蛇探出頭來了，快敲牠！小白兔🐇是好朋友，不要敲。越後面蛇越快、越多！',
  how:lv=>'點探出頭的蛇。🐍 +10、金色的龍🐲 +30；敲到兔子🐇 -20、敲到💣炸彈 -30 而且整排草叢會被炸掉 1 秒。',
  init(A){const cols=A.lv>=3?4:3,n=cols*3,lim=25;let acc=0,t=0;
    const holes=[...Array(n).keys()].map(()=>{const c=cell('🌿');c.style.background='#a5d6a7';c.style.fontSize='34px';return c;});A.stage.appendChild(grid(cols,holes,cols*100));
    holes.forEach((h,hi)=>h.addEventListener('pointerdown',e=>{e.preventDefault();const t2=h.dataset.t;if(!t2||A.ended||h.dataset.dead)return;h.dataset.t='';h.classList.remove('mgBad');
      if(t2==='r'){A.miss(20,h);flashBad(h);h.textContent='😢';}else if(t2==='b'){A.miss(30,h);h.textContent='💥';const row=Math.floor(hi/cols);holes.forEach((x2,j)=>{if(Math.floor(j/cols)===row){x2.dataset.dead=1;x2.dataset.t='';x2.classList.remove('mgBad');x2.style.background='#8d6e63';x2.textContent='💨';A.after(1000,()=>{delete x2.dataset.dead;x2.style.background='#a5d6a7';x2.textContent='🌿';});}});}
      else{A.hit(t2==='g'?30:10,h);h.textContent='💥';}A.after(220,()=>{if(!h.dataset.t&&!h.dataset.dead)h.textContent='🌿';});}));
    A.onTick=(dt)=>{t+=dt;const f=Math.min(1,t/lim),ev=[.6,.5,.42][A.lv-1]*(1-.5*f),life=[950,800,650][A.lv-1]*(1-.4*f),many=1+Math.floor(f*[2,3,3][A.lv-1]);A.info(`⚡ 速度 ×${(1/(1-.5*f)).toFixed(1)}`);
      acc+=dt;while(acc>ev){acc-=ev;for(let m=0;m<many;m++){const free=holes.filter(h=>!h.dataset.t&&!h.dataset.dead);if(!free.length)break;const h=pickR(free,A.R),r=A.R(),ty=r<.15?'r':r<.23?'g':r<.23+.06*A.lv?'b':'s';h.dataset.t=ty;h.textContent={s:'🐍',g:'🐲',r:'🐇',b:'💣'}[ty];h.classList.toggle('mgBad',ty==='r'||ty==='b');
        A.after(life,()=>{if(h.dataset.t===ty){h.dataset.t='';h.classList.remove('mgBad');if(!h.dataset.dead)h.textContent='🌿';}});}}};}});

/* 14 目不暇給 */
def({id:'mubu',name:'目不暇給',icon:'🎨',bg:'space',kind:'score',limit:()=>15,par:[170,150,130],
  desc:'看「字的顏色」，不是看字！例如藍色寫的「紅」，要選藍色。',
  how:lv=>'點下面顏色正確的按鈕（每按一次按鈕會換位置）。對 +10、⭐ 金框的字 +25、錯 -10。'+(lv>=2?'按鈕上的字是騙人的！':'')+(lv>=3?'<b>上面寫「看字」時，要改選字的意思！</b>':''),
  init(A){const ALL=[['紅','#e53935'],['橙','#fb8c00'],['黃','#fbc02d'],['綠','#43a047'],['藍','#1e88e5'],['紫','#8e24aa'],['粉','#ec407a'],['黑','#212121']],C=ALL.slice(0,[5,6,8][A.lv-1]);let cur=null,mode='ink',lock=0,gold=false;
    const card=mk('div','background:#fffdf7;border:4px solid #e2cfa6;border-radius:20px;padding:4px 34px;text-align:center;transition:box-shadow .2s');const md=mk('div','font-size:16px;font-weight:800;color:#5a3d22;border-radius:8px');const word=mk('div','font-size:92px;font-weight:900;line-height:1.1');card.append(md,word);A.stage.appendChild(card);
    const row=mk('div','display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:460px');A.stage.appendChild(row);
    const nextW=()=>{const t=pickR(C,A.R);let ink=t;if(A.R()<.8)do{ink=pickR(C,A.R);}while(ink===t);mode=A.lv>=3&&A.R()<.35?'word':'ink';cur=mode==='ink'?ink:t;gold=A.R()<.15;word.textContent=t[0];word.style.color=ink[1];
      card.style.borderColor=gold?'#f0b429':'#e2cfa6';card.style.boxShadow=gold?'0 0 22px #ffd54f':'';
      md.innerHTML=(gold?'⭐ ':'')+(mode==='ink'?'👀 看<b style="color:#d9342b">顏色</b>':'📖 看<b style="color:#1e63c8">字</b>');md.style.background=mode==='ink'?'':'#e3f2fd';drawB();};
    const drawB=()=>{row.innerHTML='';shuffleR(C,A.R).forEach(c=>{const b=mk('button');b.className='mgbtn';b.style.cssText=`background:${c[1]};box-shadow:0 4px 0 #0004;width:84px;height:62px;font-size:20px;color:#fff;text-shadow:0 1px 2px #000`;
        if(A.lv>=2){let lie;do{lie=pickR(C,A.R);}while(lie===c);b.textContent=lie[0];}else b.textContent='';
        b.onclick=()=>{if(A.ended||lock>A.t())return;if(c===cur)A.hit(gold?25:10,b);else{A.cut(2000,b);flashBad(card);lock=A.t()+350;}nextW();};row.appendChild(b);});};
    nextW();}});

/* 15 物以類聚 */
def({id:'wuyi',name:'物以類聚',icon:'🧺',bg:'sea',kind:'score',limit:()=>15,par:[190,170,150],
  desc:'把中間出現的東西，放進正確的籃子！',
  how:lv=>(lv>=3?'三個籃子：⬆️（W）☁️ 天上、⬅️（A）🌳 地上、➡️（D）🌊 水裡，或直接點籃子；困難：籃子會交換位置！':'按左／右鍵（A／D），或點左右的籃子。')+'籃子在哪一邊，就按那一邊。放對 +10、⭐ 金色的 +25、放錯 -10。<b>💣 炸彈和病毒不能放進籃子</b>：下面的丟棄區按 ⬇️（S）或點它丟掉 +10，放進籃子 -25。',
  init(A){const BO=A.boost||0;const SETS=[[['📚 文房',['🖌️','📜','🪶','📖','🖋️','📝','📕','🧧']],['🍡 點心',['🥮','🍡','🥟','🍵','🍙','🍰','🍪','🧁','🍮']]],[['🎵 樂器',['🪕','🥁','🎻','🎺','🎷','🪈','🎹','🔔','🪇']],['✏️ 文具',['✏️','📏','📐','📎','✂️','🖍️','🖊️','📌','📓']]],[['🌳 地上',['🐘','🦒','🐇','🌳','🏯','🐄','🌻','🐓','🦤','🦚','🐪','🌵']],['☁️ 天上',['☁️','🌙','⭐','☀️','🌈','🪁','🦅','🛸','🎈','🌠','🕊️']],['🌊 水裡',['🐟','🐳','🐙','🦀','🐢','🐠','🦑','🪸','🐚','🦭','🏄','🦞','🐬']]]];
    const JUNK=[['💣','🗑️','💩'],['💣','🗑️','💩','☠️'],['💣','🗑️','💩','☠️','🧪','🦠']][A.lv-1];let tLeft=0,tMax=3;
    let cats=SETS[A.lv-1].slice(),cur=null,cat=null,lock=0,cnt=0,gold=false,SH=0;
    const item=mk('div','font-size:80px;text-align:center;background:#fffdf7;border-radius:50%;width:124px;height:124px;display:flex;align-items:center;justify-content:center;border:4px solid #e2cfa6;cursor:pointer');
    const bwrap=mk('div','display:flex;gap:10px;justify-content:center;flex-wrap:wrap');
    const trash=mk('button','display:flex;align-items:center;justify-content:center;gap:10px;width:min(300px,80vw);height:62px;border-radius:18px;border:3px solid #8b1e1e;background:#fbe3df;color:#8b1e1e;font-size:22px;font-weight:900;cursor:pointer;transition:transform .15s');
    trash.innerHTML=`<span style="font-size:30px">🗑️</span>丟棄（${JUNK.join('')}）<small style="opacity:.7">⬇️</small>`;const bar=mk('div','width:124px;height:8px;border-radius:4px;background:#e8dcc0;overflow:hidden;margin:4px auto 0');const barIn=mk('div','height:100%;width:100%;background:#2e8b57');bar.appendChild(barIn);trash.onclick=()=>toss(true);
    const sty=document.createElement('style');sty.textContent='@keyframes wyp{0%,100%{transform:scale(1);box-shadow:0 0 0 #d9342b}50%{transform:scale(1.06);box-shadow:0 0 18px #d9342b}}';
    const twrap=mk('div','display:flex;justify-content:center;margin-bottom:2px');
    A.stage.append(twrap,item,bar,bwrap,trash,sty);
    /* 籃子放在哪一邊，就按哪一個方向：上面的按 ⬆️、左右的按 ⬅️ ➡️、下面的丟棄按 ⬇️ */
    const mkB=(c,ar,wide)=>{const b=mk('button');b.className='mgbtn sec';b.style.cssText=wide?'width:min(190px,54vw);height:84px;font-size:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:2px 4px':'width:min(140px,30vw);height:120px;font-size:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:2px 4px';
      b.innerHTML=wide?`<span style="font-size:32px;line-height:1.1">🧺</span><span style="white-space:nowrap">${esc(c[0])} <small style="opacity:.6">${ar}</small></span>`:`<span style="font-size:40px;line-height:1.1">🧺</span><span style="white-space:nowrap">${esc(c[0])}</span><small style="opacity:.6">${ar}</small>`;
      b.onclick=()=>put(c,b);return b;};
    const drawB=()=>{bwrap.innerHTML='';twrap.innerHTML='';
      if(cats.length>=3){twrap.appendChild(mkB(cats[1],'⬆️',true));bwrap.appendChild(mkB(cats[0],'⬅️'));bwrap.appendChild(mkB(cats[2],'➡️'));}
      else cats.forEach((c,i)=>bwrap.appendChild(mkB(c,['⬅️','➡️'][i])));};
    const nextI=()=>{SH=Math.max(A.t(),lock);tMax=Math.max(.85,[3.2,2.6,2.2][A.lv-1]-cnt*.035-BO*.25);tLeft=tMax+Math.max(0,lock-A.t())/1000;if(A.R()<[.12,.16,.2][A.lv-1]+BO*.02){cat='bomb';cur=pickR(JUNK,A.R);gold=false;}else{cat=pickR(cats,A.R);cur=pickR(cat[1],A.R);gold=A.R()<.15;}item.textContent=cur;item.style.transform=`rotate(${A.R()*20-10}deg)`;item.style.borderColor=gold?'#f0b429':cat==='bomb'?'#d9342b':'#e2cfa6';item.style.boxShadow=gold?'0 0 20px #ffd54f':'';trash.style.animation=cat==='bomb'?'wyp .6s ease-in-out infinite':'';trash.style.background=cat==='bomb'?'#ffcfc8':'#fbe3df';};
    const toss=(fromBtn)=>{if(A.ended||lock>A.t())return;if(cat==='bomb')A.hit(10,fromBtn===true?trash:item);else{A.cut(2000,item);flashBad(item);lock=A.t()+350;}cnt++;nextI();};
    const put=(c,el)=>{if(A.ended||lock>A.t())return;if(cat==='bomb'){A.miss(25,el);flashBad(item);lock=A.t()+400;}else if(c===cat&&A.t()-SH>=280)A.hit(gold?25:10,el||item);else{A.cut(2000,el||item);if(A.t()-SH<280)A.msg('太快了！看清楚再放');flashBad(item);lock=A.t()+350;}cnt++;if(A.shake&&cnt%6===0)A.shift('🔀 籃子要換位置了！',()=>{cats=shuffleR(cats,A.R);drawB();});nextI();};
    item.onclick=toss;
    A.onTick=dt=>{if(A.ended)return;tLeft-=dt;const f=Math.max(0,tLeft/tMax);barIn.style.width=(f*100)+'%';barIn.style.background=f<.3?'#d9342b':f<.6?'#e0a800':'#2e8b57';if(tLeft<=0){A.cut(1500,item);A.msg(cat==='bomb'?'太慢了！要丟掉':'太慢了！');flashBad(item);cnt++;nextI();}};
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='down'){toss();return;}
      const ix=cats.length===2?{left:0,right:1}[k]:{left:0,up:1,right:2}[k];if(ix==null)return;
      const el=cats.length>=3?(ix===1?twrap.children[0]:bwrap.children[ix===0?0:1]):bwrap.children[ix];
      put(cats[ix],el);};drawB();nextI();}});

/* 16 穩如泰山 */
def({id:'wenru',name:'穩如泰山',icon:'⛰️',bg:'ink',kind:'score',limit:()=>15,par:[140,125,110],
  desc:'讓自己的角色一直待在會移動的雲朵☁️裡！按住會往上飄，放開會往下掉。',
  how:lv=>'按住空白鍵／G／手把Ⓐ，或按住畫面、下面的「按住」按鈕。待在雲裡每 0.1 秒 +1 分；碰到飛過來的⭐ +20。💨 強風會把你吹走！隨時都可以<b>連按</b>（一直快速按）快速往上飛，颳風時連按更有力！兩邊會飛來 🐦 小鳥（快，-10）、🦅 老鷹（大，-15），☁️ 雲朵碰到會卡住一下，🌙 月亮 +30。',
  init(A){const Hh=380,W=170,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);cv.style.width='170px';A.cv=cv;A.stage.appendChild(cv);padBtns(['a'],{cls:'',aLabel:'✋ 按住'});
    cv.addEventListener('pointerdown',e=>{e.preventDefault();IN.hold.a=true;mash();});cv.addEventListener('pointerup',()=>IN.hold.a=false);cv.addEventListener('pointerleave',()=>IN.hold.a=false);
    const zh=[90,70,54][A.lv-1];let y=Hh/2,v=0,t=0,inside=0,last=0,gust=0,gdir=1,stopT=0,inv=0;const fly=[];const f1=.6+A.R(),f2=1.3+A.R()*1.5,ph=A.R()*6;const stars=[];
    const BG=document.createElement('canvas');BG.width=W*2;BG.height=Hh*2;{const b=BG.getContext('2d');b.scale(2,2);const gr=b.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#d6e6f3');gr.addColorStop(.6,'#eef0e6');gr.addColorStop(1,'#f3ead8');b.fillStyle=gr;b.fillRect(0,0,W,Hh);
      b.fillStyle='rgba(255,236,200,.7)';b.beginPath();b.arc(W*.74,62,20,0,7);b.fill();
      const mt=(base,amp,col,ph,fq)=>{b.fillStyle=col;b.beginPath();b.moveTo(0,Hh);for(let xx=0;xx<=W;xx+=4)b.lineTo(xx,base-Math.abs(Math.sin(xx/fq+ph))*amp-Math.sin(xx/13+ph)*3);b.lineTo(W,Hh);b.fill();};
      mt(Hh*.42,70,'rgba(140,160,170,.22)',1.1,38);mt(Hh*.58,80,'rgba(110,130,125,.26)',2.4,30);mt(Hh*.74,70,'rgba(85,105,95,.3)',.5,26);mt(Hh*.9,40,'rgba(70,90,75,.34)',3.1,22);
      b.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++){b.fillRect(0,Hh*(.5+i*.14),W,6);}}
    const BGC=[...Array(6)].map((_,i)=>({x:A.R()*W,y:24+i*(Hh*.15)+A.R()*18,w:24+A.R()*20,v:(6+A.R()*10)*(i%2?-1:1),a:.65+A.R()*.25}));
    every(A,[5000,4000,3200][A.lv-1],()=>{gdir=A.R()<.5?-1:1;gust=.9;warnBox(A,gdir<0?'💨 強風往上吹！不按就停住':'💨 強風往下壓！快連按！',900);},3000);
    const mash=()=>{if(stopT>0)return;v=Math.max(-340,v-(gust>0?170:120));snd(700,.03,'triangle',.03);};A.onKey=(k,dn)=>{if(dn&&k==='a')mash();};
    every(A,2600,()=>stars.push({x:W+10,y:30+A.R()*(Hh-60)}),1500);
    every(A,[2600,2000,1600][A.lv-1],()=>{const fromL=A.R()<.5,r=A.R();const ty=r<.38?'small':r<.62?'big':r<.85?'cloud':'moon';const sp={small:[150,190,220][A.lv-1],big:[70,85,100][A.lv-1],cloud:55,moon:70}[ty];fly.push({ty,x:fromL?-24:W+24,y:24+A.R()*(Hh-48),vx:(fromL?1:-1)*sp*(1+(A.boost||0)*.1)});},2200);
    A.onTick=(dt)=>{t+=dt;const zc=Hh/2+Math.sin(t*f1*[1,1.25,1.5][A.lv-1]+ph)*(Hh*.28)+Math.sin(t*f2)*(Hh*.1);if(stopT>0){stopT-=dt;v=0;}else if(gust>0&&gdir<0){if(IN.hold.a)v+=-820*dt;else v*=Math.pow(.03,dt);}else v+=(IN.hold.a?-520:420)*dt;if(inv>0)inv-=dt;if(gust>0){gust-=dt;if(gdir>0)v+=700*dt;}v=Math.max(-300,Math.min(300,v));y+=v*dt;if(y<18){y=18;v=0;}if(y>Hh-18){y=Hh-18;v=0;}
      const ok=Math.abs(y-zc)<zh/2;if(ok)inside+=dt;const sc=Math.floor(inside*10);if(sc>last){A.add(sc-last,null,true);last=sc;}
      for(let i=fly.length-1;i>=0;i--){const f=fly[i];f.x+=f.vx*dt;const R2=f.ty==='big'?24:f.ty==='cloud'?22:16;if(Math.abs(f.x-W/2)<R2&&Math.abs(f.y-y)<R2+6){
          if(f.ty==='moon'){A.hit(30,[f.x,f.y]);fly.splice(i,1);continue;}if(f.ty==='cloud'){if(stopT<=0){stopT=.8;A.msg('☁️ 被雲卡住了！');snd(300,.2,'sine',.05);}fly.splice(i,1);continue;}
          if(inv<=0){A.miss(f.ty==='big'?15:10,[f.x,f.y]);inv=1;A.msg(f.ty==='big'?'🦅 被老鷹撞到了！':'🐦 被小鳥撞到了！');snd(150,.2,'sawtooth',.07);}fly.splice(i,1);continue;}
        if(f.x<-40||f.x>W+40)fly.splice(i,1);}
      for(let i=stars.length-1;i>=0;i--){const s=stars[i];s.x-=90*dt;if(Math.abs(s.x-W/2)<20&&Math.abs(s.y-y)<26){A.hit(20,[s.x,s.y]);stars.splice(i,1);continue;}if(s.x<-20)stars.splice(i,1);}
      x.drawImage(BG,0,0,W,Hh);
      /* 背景的雲：淡淡地慢慢飄（在最底層，不擋角色） */
      BGC.forEach(c=>{c.x+=c.v*dt;if(c.x>W+60)c.x=-60;if(c.x<-60)c.x=W+60;x.globalAlpha=c.a;x.fillStyle='#fff';x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.42,0,0,7);x.ellipse(c.x-c.w*.45,c.y+4,c.w*.55,c.w*.3,0,0,7);x.ellipse(c.x+c.w*.5,c.y+5,c.w*.5,c.w*.28,0,0,7);x.fill();x.globalAlpha=1;});
      x.fillStyle=ok?'rgba(255,255,255,.98)':'rgba(255,255,255,.75)';x.strokeStyle=ok?'#2e8b57':'#c9a66b';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(14,zc-zh/2,W-28,zh,zh/2):x.rect(14,zc-zh/2,W-28,zh);x.fill();x.stroke();
      if(gust>0){x.strokeStyle='rgba(80,120,160,.5)';x.lineWidth=2;for(let i=0;i<5;i++){const yy=(i*80+t*gdir*400)%Hh;x.beginPath();x.moveTo(10,(yy+Hh)%Hh);x.lineTo(30,(yy+Hh)%Hh+gdir*20);x.stroke();}}
      x.font='24px serif';x.textAlign='center';x.textBaseline='middle';stars.forEach(s=>x.fillText('⭐',s.x,s.y));
      fly.forEach(f=>{x.save();x.translate(f.x,f.y);if(f.vx>0&&(f.ty==='small'||f.ty==='big'))x.scale(-1,1);x.font=f.ty==='big'?'40px serif':f.ty==='cloud'?'36px serif':'26px serif';if(f.ty==='moon'){x.shadowColor='#ffe082';x.shadowBlur=14;}x.fillText({small:'🐦',big:'🦅',cloud:'☁️',moon:'🌙'}[f.ty],0,0);x.restore();});
      x.globalAlpha=inv>0?(Math.floor(t*12)%2?.35:1):1;drawAv(x,A.img,W/2,y,40);x.globalAlpha=1;if(stopT>0){x.font='18px serif';x.fillText('☁️',W/2+22,y-18);}A.info(`☁️ ${inside.toFixed(1)} 秒`);};}});

/* 17 珠聯璧合（連連看） */
def({id:'lianlian',name:'珠聯璧合',icon:'🀄',bg:'bamboo',kind:'time',limit:()=>45,bonus:3,par:[150,200,240],
  desc:'連連看！找出兩個一樣的圖案，用最多轉兩個彎的線連起來就能消掉。',
  how:lv=>'先點一個，再點另一個一樣的；中間的路線不能被擋住，最多轉兩個彎。消一對 +10、⭐ 金色那一對 +30、連不起來 -5。'+(lv>=3?'困難：🔀 會突然洗牌！':''),
  init(A){const RR=[4,5,6][A.lv-1],CC=[6,6,8][A.lv-1],N=RR*CC,P=['🏮','📜','🖌️','🍵','🌸','🎋','🐟','🌙','⛰️','🏯','🎐','🦋','🍑','🪷','🥮','🐉','🎎','🪭','🍡','🎍','🐼','🌾','🪕','🧧','🐢','🦚','🐓','🐇','🐒','🦌','🐎','🐂','🍄','🌰','🍇','🍉','🌻','🌵','🍁','🌈','☀️','⭐','🔔','🪁','🎑','🏹','🛶','⛵','🗻','🌋'];
    const kinds=shuffleR(P,A.R).slice(0,Math.min(P.length,[8,10,14][A.lv-1]));const vals=[];for(let i=0;i<N/2;i++){const k=kinds[i%kinds.length];vals.push(k,k);}
    let B=shuffleR(vals,A.R);const goldK=pickR(kinds,A.R);let goldLeft=true,sel=-1;
    const wrap=mk('div','position:relative');const g=mk('div',`display:grid;grid-template-columns:repeat(${CC},1fr);gap:3px;width:min(${CC*56}px,90vw);padding:22px;background:rgba(255,255,255,.35);border-radius:14px`);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible';wrap.append(g,svg);A.stage.appendChild(wrap);
    const at=(r,c)=>r>=0&&c>=0&&r<RR&&c<CC?B[r*CC+c]:null;
    const path=(a,b)=>{const ar=Math.floor(a/CC),ac=a%CC,br=Math.floor(b/CC),bc=b%CC,D=[[-1,0],[1,0],[0,-1],[0,1]];const best={},q=[];
      for(let d=0;d<4;d++)q.push([ar,ac,d,0,null]);
      while(q.length){const cur=q.shift();const [r,c,d,tn]=cur;const nr=r+D[d][0],nc=c+D[d][1];if(nr<-1||nc<-1||nr>RR||nc>CC)continue;
        if(nr===br&&nc===bc){const pts=[[nr,nc]];let p=cur;while(p){pts.push([p[0],p[1]]);p=p[4];}return pts.reverse();}
        if(at(nr,nc))continue;for(let d2=0;d2<4;d2++){const t2=tn+(d2===d?0:1);if(t2>2)continue;const key=nr+','+nc+','+d2;if(best[key]!=null&&best[key]<=t2)continue;best[key]=t2;q.push([nr,nc,d2,t2,cur]);}}
      return null;};
    const center=(r,c)=>{const wr=wrap.getBoundingClientRect(),k=wrap.offsetWidth/Math.max(1,wr.width),c0=g.children[0].getBoundingClientRect(),cw=c0.width+3*A.scale,ch=c0.height+3*A.scale;return [(c0.left-wr.left+c0.width/2+c*cw)*k,(c0.top-wr.top+c0.height/2+r*ch)*k];};
    const anyMove=()=>{const idx=B.map((v,i)=>v?i:-1).filter(i=>i>=0);for(let i=0;i<idx.length;i++)for(let j=i+1;j<idx.length;j++)if(B[idx[i]]===B[idx[j]]&&path(idx[i],idx[j]))return true;return false;};
    const reshuffle0=()=>{const idx=B.map((v,i)=>v?i:-1).filter(i=>i>=0),v=shuffleR(idx.map(i=>B[i]),A.R);idx.forEach((i,k)=>B[i]=v[k]);sel=-1;draw();};const reshuffle=msg=>msg?A.shift(msg,reshuffle0):reshuffle0();
    const draw=()=>{g.innerHTML='';B.forEach((v,i)=>{const c=cell(v||'',CC>6?'24px':'28px');if(!v){c.style.visibility='hidden';}if(v===goldK&&goldLeft&&v)c.classList.add('gold');if(i===sel)c.style.outline='4px solid #2e8b57';
        c.onclick=()=>{if(!B[i]||A.ended)return;if(sel<0||sel===i){sel=sel===i?-1:i;draw();return;}
          if(B[i]===B[sel]){const p=path(sel,i);if(p){const k=B[i],a=sel;svg.innerHTML=`<polyline points="${p.map(([r,c2])=>center(r,c2).join(',')).join(' ')}" fill="none" stroke="#f0b429" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;A.after(250,()=>svg.innerHTML='');
              B[a]=null;B[i]=null;sel=-1;const gd=k===goldK&&goldLeft;if(gd)goldLeft=false;A.hit(gd?30:10,c);draw();if(B.every(x=>!x)){A.done();return;}if(!anyMove())reshuffle('🔀 沒有路了，重新洗牌！');return;}}
          A.miss(5,c);flashBad(c);sel=-1;draw();};g.appendChild(c);});A.info(`剩 ${B.filter(Boolean).length/2} 對`);};
    draw();if(!anyMove())reshuffle();
    if(A.shake)every(A,12000,()=>reshuffle('🔀 要重新洗牌了！'),11000);}});

/* 18 天作之合（配對） */
def({id:'peidui',name:'天作之合',icon:'🦴',bg:'paper',kind:'time',limit:lv=>[30,35,40][lv-1],bonus:4,par:[150,190,220],
  desc:'幫上面的每一個找到最合適的另一半！例如：狗🐶配骨頭🦴、牛🐮配草🌾、筆🖌️配書📖。',
  how:lv=>'',
  init(A){const PAIRS=[['🐶','狗','🦴','骨頭'],['🐮','牛','🌾','草'],['🖌️','筆','📖','書'],['🐰','兔子','🥕','紅蘿蔔'],['🐼','貓熊','🎋','竹子'],['🐝','蜜蜂','🌸','花'],['🐒','猴子','🍌','香蕉'],['🔑','鑰匙','🔒','鎖'],['🐔','母雞','🥚','蛋'],['🐭','老鼠','🧀','起司'],['🫖','茶壺','🍵','茶杯'],['🏹','弓','🎯','箭靶'],['🐦','鳥','🪺','鳥巢'],['🧵','線','🪡','針'],['✉️','信','📮','郵筒'],['☂️','雨傘','🌧️','下雨'],['🐧','企鵝','🧊','冰'],['🐻','熊','🍯','蜂蜜'],['⛵','船','⚓','錨'],['🍚','飯','🥢','筷子'],['🐟','魚','🎣','釣竿'],['🔥','火','🪵','木柴'],['👟','鞋子','🧦','襪子'],['🌙','月亮','⭐','星星'],['🦷','牙齒','🪥','牙刷'],
      ['🐑','綿羊','🧶','毛線'],['🕷️','蜘蛛','🕸️','蜘蛛網'],['🐿️','松鼠','🌰','栗子'],['🚗','汽車','⛽','加油站'],['✏️','鉛筆','📓','筆記本'],['🍞','麵包','🧈','奶油'],['🥛','牛奶','🍪','餅乾'],['❄️','雪','⛄','雪人'],['🎂','蛋糕','🕯️','蠟燭'],['🎁','禮物','🎀','緞帶'],['🪚','鋸子','🌲','樹'],['🧹','掃把','🗑️','垃圾桶'],['🎸','吉他','🎵','音樂'],['📷','相機','🖼️','照片'],['☀️','太陽','🕶️','墨鏡'],['🦁','獅子','👑','王冠'],['🐸','青蛙','🪷','荷花'],['🐌','蝸牛','🥬','菜葉'],['🥄','湯匙','🥣','碗'],['🔦','手電筒','🔋','電池'],['💡','燈泡','🔌','插頭'],['🚿','蓮蓬頭','🧼','肥皂'],['🏮','燈籠','🎑','中秋'],['🪁','風箏','🌬️','風'],['🧩','拼圖','🎲','骰子']];
    const TRI=[['🐔','母雞','🥚','蛋','🐣','小雞'],['🐛','毛毛蟲','🦋','蝴蝶','🌼','花朵'],['🌾','稻子','🍚','米飯','🥢','筷子'],['🐄','乳牛','🥛','牛奶','🧀','起司'],['🐑','綿羊','🧶','毛線','🧣','圍巾'],['🐝','蜜蜂','🌸','花','🍯','蜂蜜'],['🌧️','下雨','☂️','雨傘','🌈','彩虹'],['🪵','木柴','🔥','火','🍠','烤地瓜'],['🧵','線','🪡','針','👕','衣服'],['🎣','釣竿','🐟','魚','🍣','壽司'],['🌙','月亮','🥮','月餅','🐇','玉兔'],['🍎','蘋果','🌳','果樹','🧃','果汁'],['🧊','冰','💧','水','♨️','水蒸氣'],['⛵','船','⚓','錨','🌊','大海'],['🎂','蛋糕','🕯️','蠟燭','🎉','慶生'],['🖌️','毛筆','📜','紙','🏯','書法'],['🐼','貓熊','🎋','竹子','🏔️','山林'],['🦷','牙齒','🪥','牙刷','🫧','牙膏泡泡'],
      ['👨‍🍳','廚師','🔪','菜刀','🍲','料理'],['👩‍🏫','老師','📚','課本','🏫','學校'],['👨‍⚕️','醫生','💉','打針','🏥','醫院'],['👮','警察','🚓','警車','🚨','警笛'],['👨‍🚒','消防員','🚒','消防車','🧯','滅火器'],['👨‍🌾','農夫','🚜','耕耘機','🌽','玉米'],['👩‍🎨','畫家','🎨','調色盤','🖼️','畫作'],['👨‍🚀','太空人','🚀','火箭','🌕','月球'],['🧑‍✈️','機師','✈️','飛機','🛫','機場'],['👷','工人','🏗️','起重機','🏢','大樓'],['🤴','王子','👸','公主','🏰','城堡'],['🧙','巫師','🪄','魔杖','🔮','水晶球'],
      ['🤿','潛水','🐠','熱帶魚','🪸','珊瑚'],['⚽','足球','🥅','球門','🏟️','球場'],['🏀','籃球','⛹️','運球','🏆','獎盃'],['🏊','游泳','🥽','泳鏡','🏖️','海灘'],['⛷️','滑雪','🎿','雪板','🏔️','雪山'],['🚴','騎車','🚲','腳踏車','⛑️','安全帽'],['🏹','射箭','🎯','箭靶','🥇','金牌'],['⚾','棒球','🧤','手套','🧢','球帽'],['🏓','桌球','🏓','球拍','🥈','銀牌'],
      ['🚂','火車','🛤️','鐵軌','🚉','車站'],['🚌','公車','🚏','站牌','🎒','書包'],['🚕','計程車','🚦','紅綠燈','🛣️','公路'],['🚑','救護車','🩹','繃帶','🩺','聽診器'],['🛶','獨木舟','🏞️','河流','🦆','鴨子'],['🚢','輪船','🧭','指南針','🏝️','島嶼'],['🛸','飛碟','👽','外星人','🌌','星空'],
      ['🎈','氣球','🎪','馬戲團','🤡','小丑'],['🧸','泰迪熊','🛏️','床','😴','睡覺'],['📱','手機','🔋','電池','🔌','充電'],['☕','咖啡','🫘','咖啡豆','🥐','可頌'],['🌱','種子','🌷','花苞','💐','花束'],['🎹','鋼琴','🎼','樂譜','🎤','唱歌'],['🎮','遊戲機','🕹️','搖桿','📺','電視'],['🧳','行李箱','🗺️','地圖','🏨','旅館'],['👶','嬰兒','🍼','奶瓶','🧷','別針']].filter(t=>t[0]!==t[2]);
    const BO=A.boost||0,TRIM=BO>=1;const lab=t=>mk('div','font-weight:900;font-size:14px;color:#7a3b12;margin-top:2px',t);
    const card=(o,show,gold)=>{const b=mk('div','background:#fffdf7;border:3px solid #e2cfa6;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:3px 2px;min-height:66px;box-shadow:0 3px 0 #e2cfa6;transition:transform .1s,opacity .3s');
      b.innerHTML=`<span style="font-size:30px;line-height:1.1">${o.e}</span>${show?`<small style="font-size:12px;font-weight:700">${esc(o.n)}</small>`:''}`;if(gold){b.style.borderColor='#f0b429';b.style.boxShadow='0 0 10px #f0b429';}return b;};
    const ok=x=>{x.dataset.ok=1;x.style.opacity='.35';x.style.background='#d8f2df';x.style.borderColor='#2e8b57';x.style.boxShadow='';};
    if(!TRIM){const np=Math.min(10,[6,8,10][A.lv-1]),nd=[0,2,3][A.lv-1];const ps=shuffleR(PAIRS,A.R),use=ps.slice(0,np),dec=ps.slice(np,np+nd);const gold=Math.floor(A.R()*np);
      const top=use.map((p,i)=>({i,e:p[0],n:p[1]})),bot=shuffleR(use.map((p,i)=>({i,e:p[2],n:p[3]})).concat(dec.map(p=>({i:-1,e:p[2],n:p[3]}))),A.R);let sT=-1,sB=-1,left=np;
      const gt=grid(Math.min(5,np),[],Math.min(5,np)*86),gb=grid(Math.min(5,bot.length),[],Math.min(5,bot.length)*86);
      const tE=top.map(o=>{const b=card(o,true,o.i===gold);b.onclick=()=>pick(true,o.i,b);gt.appendChild(b);return b;}),bE=bot.map((o,k)=>{const b=card(o,true,o.i===gold);b.onclick=()=>pick(false,k,b);gb.appendChild(b);return b;});
      A.stage.append(lab('⬇️ 幫它們找另一半'),gt,lab('⬆️ 從這裡選'),gb);
      const hl=()=>{tE.forEach((b,i)=>b.style.outline=i===sT?'4px solid #2e8b57':'');bE.forEach((b,k)=>b.style.outline=k===sB?'4px solid #2e8b57':'');};
      const pick=(isTop,k,el)=>{if(A.ended||el.dataset.ok)return;if(isTop)sT=sT===k?-1:k;else sB=sB===k?-1:k;hl();if(sT<0||sB<0)return;const a=tE[sT],b=bE[sB];
        if(bot[sB].i===sT){ok(a);ok(b);A.hit(sT===gold?30:15,b);left--;A.info(`${np-left} / ${np}`);sT=sB=-1;hl();if(!left)A.done();}else{A.miss(5,b);flashBad(a);flashBad(b);sT=sB=-1;hl();}};
      A.info(`0 / ${np}`);return;}
    const nt=Math.min(7,5+BO),RU=window.__pdUsed||(window.__pdUsed=new Set());if(TRI.filter(t=>!RU.has(t[1])).length<nt)RU.clear();const ts=shuffleR(TRI,A.R).sort((a,b)=>(RU.has(a[1])?1:0)-(RU.has(b[1])?1:0)),use=[],seen=new Set();for(const t of ts){const es=[t[0],t[2],t[4]];if(es.some(e=>seen.has(e)))continue;es.forEach(e=>seen.add(e));use.push(t);if(use.length>=nt)break;}
    use.forEach(t=>RU.add(t[1]));const n=use.length,gold=Math.floor(A.R()*n);const rows=[0,1,2].map(r=>shuffleR(use.map((t,i)=>({i,e:t[r*2],n:t[r*2+1]})),A.R));
    const sel=[-1,-1,-1],els=[[],[],[]];let left=n;
    const titles=['① 第一個','② 跟它有關的','③ 最後一個'];
    rows.forEach((row,r)=>{const gg=grid(Math.min(5,n),[],Math.min(5,n)*80);row.forEach((o,k)=>{const b=card(o,true,o.i===gold);b.onclick=()=>pick3(r,k,b);gg.appendChild(b);els[r].push(b);});A.stage.append(lab(titles[r]),gg);});
    const hl3=()=>els.forEach((row,r)=>row.forEach((b,k)=>b.style.outline=k===sel[r]?'4px solid #2e8b57':''));
    const pick3=(r,k,el)=>{if(A.ended||el.dataset.ok)return;sel[r]=sel[r]===k?-1:k;hl3();if(sel.some(v=>v<0))return;const ids=sel.map((v,rr)=>rows[rr][v].i),bs=sel.map((v,rr)=>els[rr][v]);
      if(ids[0]===ids[1]&&ids[1]===ids[2]){bs.forEach(ok);A.hit(ids[0]===gold?40:20,bs[2]);left--;A.info(`${n-left} / ${n}`);}else{A.miss(5,bs[2]);bs.forEach(flashBad);}sel.fill(-1);hl3();if(!left)A.done();};
    A.info(`0 / ${n}`);
    every(A,6500,()=>{const f=shuffleR(els[2].filter(b=>!b.dataset.ok),A.R).slice(0,2);f.forEach(b=>b.style.filter='blur(6px)');warnBox(A,'🌫️ 起霧了！',1400);A.after(1400,()=>f.forEach(b=>b.style.filter=''));},6000);}});

/* ---------------- 每個遊戲上方的得分表 ---------------- */
const LEG={
  guiju:lv=>[['按對','+10'],['⭐ 金箭頭','+20'],['按錯','-5'],...(lv>=3?[['🔴 紅箭頭','按相反']]:[]),['連續 5 次','+20']],
  antu:lv=>[['找對','+15'],['⭐ 金色','+30'],['點錯','-1.5 秒']],
  mingcha:lv=>[['找到','+20'],['⚡ 4 秒內再找到','+30'],['點錯','-1.5 秒']],
  pojing:lv=>[['多拼對一塊','+5'],['拼好一整排','+10'],['提早完成','+剩秒×4']],
  qiao:lv=>[['一次放對','+15'],['放好','+10'],['放不下','-3']].concat(lv>=3?[['🤔 多餘零件','不用放']]:[]),
  ganlin:lv=>[['💧 小','+5'],['💧 大','+20'],['🌟','+40'],['💩','-8'],['🍂','-5'],['🪨 小','-15'],['🪨 大','-30']],
  chema:lv=>[['前進一排','+10'],['🪙','+15'],['走到對面','+50'],['🍵','車馬變慢'],['被撞／落水','-10']],
  dayu:lv=>[['水多流一格','+5'],['🐟','+15'],['🏘️ 流到村莊','+30']].concat(lv>=3?[['💜 極難兩村都到','+60']]:[]),
  yichu:lv=>[['越快越高','+100'],['⭐ 金鼓','×2'],[lv>=2?'太早／黃色假鼓':'太早','-30']],
  baibu:lv=>[['🎯 大','+10'],['🎯 小','+20'],['⭐','+40'],['🕊️','-20'],['🦅','-10']],
  guomu:lv=>[['點對','+5'],['⭐ 金色那下','+20'],['整串完成','+10×長度'],['點錯','結束']],
  jingran:lv=>[['點對','+10'],['⭐ 金色','+25'],['點錯','-5']],
  dacao:lv=>[['🐍','+10'],['🐲','+30'],['🐇','-20'],['💣','-30']],
  mubu:lv=>[['對','+10'],['⭐ 金框','+25'],['錯','-2 秒']],
  wuyi:lv=>[['放對','+10'],['⭐ 金色','+25'],['放錯','-2 秒'],['太慢','-1.5 秒'],[['💣🗑️💩','💣🗑️💩☠️','💣🗑️💩☠️🧪🦠'][lv-1]+' 丟掉','+10'],['垃圾放進籃子','-25']],
  wenru:lv=>[['☁️ 每 0.1 秒','+1'],['⭐','+20'],['🌙 月亮','+30'],['🐦 小鳥','-10'],['🦅 老鷹','-15'],['☁️ 飛來的雲','卡住']],
  lianlian:lv=>[['消一對','+10'],['⭐ 金色','+30'],['連不起來','-5']],
  peidui:lv=>[['配對成功','+15'],['⭐ 金色','+30'],['配錯','-5']].concat(lv>=3?[['💜 極難三個一組','+20']]:[])};
GAMES.forEach(g=>{if(LEG[g.id])g.legend=LEG[g.id];});

/* ---------------- 成語解釋、玩法（關鍵字上色）、上方提示 ---------------- */
const cR=t=>`<b style="color:#d9342b">${t}</b>`,cG=t=>`<b style="color:#1f8a4c">${t}</b>`,cY=t=>`<b style="color:#c77800">${t}</b>`,cB=t=>`<b style="color:#1e63c8">${t}</b>`,cK=t=>`<b style="color:#7a3b12">${t}</b>`;
const MEAN={
  guiju:'循：依照；蹈：踩、遵行；矩：畫方形的工具，引申為規矩。指遵守規矩、按照規定做事，不敢越軌。',
  antu:'驥：好馬。原指照著圖像去找好馬，比喻依照線索去尋找；也比喻做事死板、不知變通。',
  mingcha:'秋毫：秋天鳥獸新長出來的細毛。眼光銳利到連極細的毛都看得清楚，比喻能洞察細微的事物。',
  pojing:'打破的鏡子重新合在一起，比喻夫妻失散或分開後又重新團聚。',
  qiao:'人工做出來的精巧，勝過天然生成的，形容技藝非常精巧。',
  ganlin:'甘霖：及時的好雨。久旱時天上降下及時雨，比喻在困境中得到及時的幫助。',
  chema:'車子像流水、馬匹像游龍，形容車馬往來不絕，非常熱鬧繁華。',
  dayu:'相傳大禹用「疏導」的方法治理洪水，三過家門而不入，比喻做事要找對方法、盡心盡力。',
  yichu:'箭已經搭在弦上，一碰就會射出去，比喻情勢非常緊張，隨時可能發生。',
  baibu:'在一百步外射箭，能射穿楊柳的葉子，形容射箭技術非常高超。',
  guomu:'看過一遍就不會忘記，形容記憶力非常好。',
  jingran:'井然：整齊、有條理的樣子。形容整齊、有條理、有次序。',
  dacao:'原指處罰甲而讓乙有所警覺；後比喻做事不小心，反而驚動了對方。',
  mubu:'暇：空閒；給：充足。東西太多太美，眼睛都看不過來。',
  wuyi:'同類的東西常聚在一起，比喻志趣相同的人互相聚合。',
  wenru:'像泰山一樣穩固，形容非常穩定、不可動搖。',
  lianlian:'珍珠串在一起、美玉合在一起，比喻美好的人或事物結合在一起。',
  peidui:'好像是上天安排的美好結合，多用來祝福婚姻美滿。'};
const HOW={
  guiju:lv=>`按${cK('方向鍵（WASD）')}或下面的箭頭按鈕，照順序輸入。按對 ${cG('+10')}、${cY('金色箭頭')} ${cG('+20')}、按錯 ${cR('-5')}${lv>=2?'而且'+cR('倒退一格'):''}。${lv>=3?cR('紅色箭頭')+'要按'+cR('相反方向')+'！':''}💨 狂風會讓箭頭看不清楚。`,
  antu:lv=>`照上面寫的，找出${cK('指定的小動物')}（每局隨機，${lv>=2?cR(lv>=3?'同時找 3 種':'同時找 2 種')+'，每種隻數不一樣':'猴子、獅子、熊貓…都有可能'}）。找對 ${cG('+15')}、${cY('金色那隻')} ${cG('+30')}、點錯${cR('扣 1.5 秒')}（亂點時間會很快用完）。🌫️ 起霧會遮住一些格子。${lv>=2?'有'+cK('長得很像')+'的動物，看清楚！':''}${SHK?cR('🌀 影響盤面')+'：動物會換位置！':''}`,
  mingcha:lv=>`左邊是${cK('原本的圖')}（只看不點），在${cY('右邊有框的圖')}點出不一樣的地方。找到 ${cG('+20')}、4 秒內再找到 ${cG('+30')}、點錯${cR('扣 1.5 秒')}（亂點時間會很快用完）。${lv>=2?'有的只是'+cK('變小')+(lv>=3?'或'+cK('轉方向'):'')+'，要仔細看！🍂 落葉會暫時遮住左圖。':''}`,
  pojing:lv=>`先點一塊、再點另一塊，兩塊就會${cK('交換')}，把畫拼回原樣（右邊有原圖）。每多拼對一塊 ${cG('+5')}、拼好一整排 ${cG('+10')}。${lv<3?'圖塊左上角有小數字可以參考。':'這一關'+cR('沒有數字')+'！'+(SHK?cR('🌀 影響盤面')+'：地震會震亂兩塊。':'')}`,
  qiao:lv=>`按住積木${cK('拖到灰色陰影上')}放開（${cG('綠框')}＝可以放、${cR('紅框')}＝放不下）。第一次就放對 ${cG('+15')}、放好 ${cG('+10')}、放不下 ${cR('-3')}；放好的積木可以再拖走。${lv>=2?cK('點一下積木')+'（不要拖）可以旋轉。':''}${SHK?cR('🌀 影響盤面')+'：怪風會吹轉積木、🐦 小鳥會叼走放好的積木！':''}${lv>=3?cR('困難起會多出用不到的積木')+'，要自己判斷哪塊不要放！':''}`,
  ganlin:lv=>`按${cK('左右鍵（A／D）')}、下面的按鈕，或在畫面上左右滑動，用水桶接東西。${cB('💧 小水滴')} ${cG('+5')}、${cB('💧 大水滴')} ${cG('+20')}、${cY('🌟')} ${cG('+40')}；🐦 鳥屎 💩 ${cR('-8')}、🍂 落葉 ${cR('-5')}（${cK('只扣分不會暈')}）；🪨 小石頭 ${cR('-15')}（暈 0.5 秒）、🪨 大石頭 ${cR('-30')}（暈 1 秒）。暈完會有 ${cG('1 秒無敵')}（角色閃爍，石頭打不到）。${cR('⚠️ 落石雨')}來時要小心！`,
  chema:lv=>`按${cK('方向鍵（WASD）')}或箭頭一次走一格，走到對面的 🏯。往前走到新的一排 ${cG('+10')}、撿到 ${cY('🪙')} ${cG('+15')}、走到對面 ${cG('+50')}；被撞到 ${cR('-10')} 並退回起點（過了${cK('分隔島')}就退回分隔島）。路上有 🐎 馬車、🐂 牛車（慢但很長）${lv>=2?'、🐪 駱駝、🐗 山豬（很快）':''}；撿到 🍵 熱茶，車馬會慢下來一陣子。${lv>=2?cK('🌊 河道')+'要踩著 🪵 浮木過河，掉進水裡或被沖出畫面也算被撞！'+cR('⚠️ 赤兔馬')+'會飛快衝出來！':''}${lv>=3?'要來回兩趟，'+cK('🌙 回程天黑')+'，車馬更快、方向也會換！':''}${lv>=2?'路上的 '+cB('💧 水漬')+'踩到會滑一下、停一會兒。':''}分隔島的 🌳 樹、路上的 🪨 石頭都過不去（石頭不擋動物）；🗿 石像也過不去，但跑來的動物撞到石像就會消失，可以躲在石像後面！每隔一陣子${cR('所有動物會掉頭')}，掉頭前畫面會${cK('倒數 3 秒')}並標出新的方向。`,
  dayu:lv=>`${cK('點一格水道')}就會轉 90 度，讓水從左邊的 🏔️ 流到右邊的 🏘️（${cB('藍色')}＝有水）。水每多流到一格 ${cG('+5')}、流過 ${cY('🐟')} ${cG('+15')}、流到村莊 ${cG('+30')}。${SHK?cR('🌀 影響盤面')+'：🌊 洪水會沖歪水道！':''}'💜 '+cR('極難（分數模式）有兩個村莊 🏘️🏘️')+'，兩個都要有水才過關，有 ┳ 形'+cK('三通水道')+'可以分流。'`,
  yichu:lv=>`鼓面亮燈就敲那一塊（點鼓面，或按鍵）：${cR('🔴 紅燈')}馬上敲；${cY('🟡 黃燈')}是陷阱，敲了 ${cR('-30')}；${cG('🟢 綠燈')}敲完會在別的地方接著亮，一直到紅燈敲完才算過關。可能同時亮好幾個燈。鼓分外圈上下左右四塊加中心：${cK('單鼓')}時外圈用方向鍵，中心顯示 G 或 H 就按那個；${cK('第 5 回合起變雙鼓')}，左鼓用方向鍵、右鼓用 Y（上）T（左）G（下）H（右），中心會顯示箭頭，按那隻手同方向的鍵；整圈亮就四個鍵都要敲。越快分數越高（每回合最多 ${cG('+100')}）；還沒亮燈就空敲${cK('不扣分')}，敲到${cY('黃燈')} ${cR('-30')}、敲錯地方 ${cR('-20')}，共 8 回合。${lv>=2?'普通起會有多燈、綠燈連鎖、整圈。':''}`,
  baibu:lv=>`${cK('點箭靶')}射擊。🎯 大靶 ${cG('+10')}、🎯 小靶 ${cG('+20')}、${cY('⭐ 金靶')} ${cG('+40')}；射到鴿子 🕊️ ${cR('-20')}、射到老鷹 🦅 ${cR('-10')}。🦅 老鷹會從旁邊飛過，把箭靶叼走！${lv>=2?'箭靶會'+cK('移動')+'！':''}`,
  guomu:lv=>`先${cK('看格子亮燈的順序')}（會先倒數 3、2、1；亮燈顏色${cY('黃')}、${cR('紅')}輪流，第 1 下黃、第 2 下紅…，同一格亮兩次也看得出來），再照順序點一次。每點對一下 ${cG('+5')}、出現 ${cY('⭐')} 的那一下 ${cG('+20')}、整串完成 ${cG('+10×長度')}；${cR('點錯就結束')}。${lv>=2?cR('灰色虛線')+'閃一下的是干擾，不要記！':''}`,
  jingran:lv=>`看上面寫的是${cB('⬆️ 由小到大')}還是${cR('⬇️ 由大到小')}，照順序點數字（每場隨機）。${['數字大小、顏色、方向都不一樣喔。','上面會寫這局要點'+cK('哪一種顏色')+'（黑、'+cR('紅')+'、'+cB('藍')+'、'+cG('綠')+'隨機），其他顏色的是假的；格子底色也會干擾你！','用'+cK('國字數字')+'，上面會寫這局要點'+cK('哪一種顏色')+'，其他顏色都是假的，底色也會干擾！'+(SHK?cR('🌀 影響盤面')+'：每點對 5 個，數字會換位置！':'')][lv-1]}點對 ${cG('+10')}、${cY('⭐ 金色')}數字 ${cG('+25')}、點錯 ${cR('-5')}。`,
  dacao:lv=>`${cK('點探出頭的蛇')}，越後面越快、越多！🐍 ${cG('+10')}、${cY('🐲 金龍')} ${cG('+30')}；敲到兔子 🐇 ${cR('-20')}、敲到炸彈 💣 ${cR('-30')}，而且${cR('整排草叢')}會被炸掉 1 秒。`,
  mubu:lv=>`看「${cK('字的顏色')}」，不是看字！例如${cB('藍色')}寫的「紅」，要選${cB('藍色')}。按鈕每按一次會${cK('換位置')}。對 ${cG('+10')}、${cY('⭐ 金框')}的字 ${cG('+25')}、錯${cR('扣 2 秒')}（不扣分）。${lv>=2?'按鈕上的字是'+cR('騙人')+'的！':''}${lv>=3?cR('困難')+'：上面寫「📖 看字」時，要改選'+cK('字的意思')+'！':''}`,
  wuyi:lv=>`${lv>=3?'籃子在上面、左邊、右邊，就按'+cK('⬆️ ⬅️ ➡️（W／A／D）'):'按'+cK('左／右鍵（A／D）')}，或點籃子，把中間的東西放進${cK('對的籃子')}。放對 ${cG('+10')}、${cY('⭐ 金色')} ${cG('+25')}、放錯${cR('扣 2 秒')}（不扣分）。${cR('不要的東西')}（${['💣🗑️💩','💣🗑️💩☠️','💣🗑️💩☠️🧪🦠'][lv-1]}）不能放進籃子：按 ⬇️（S）、點最下面紅色的 ${cR('「🗑️ 丟棄」')}或點那個東西丟掉 ${cG('+10')}，放進籃子 ${cR('-25')}。東西下面的${cK('時間條')}跑完還沒放就${cR('扣 1.5 秒')}，${cK('越後面換得越快')}！有些東西${cK('很像')}（🛸🎈天上、🦭🏄水裡、🐓🦤地上），要看清楚！${(lv>=3?cR('困難')+'：三個籃子！':'')+(SHK?cR('🌀 影響盤面')+'：籃子會交換位置！':'')}`,
  wenru:lv=>`${cK('按住')}空白鍵／G／手把Ⓐ，或按住畫面、下面的「按住」按鈕，角色會往上飄，放開會往下掉。待在${cK('☁️ 雲朵')}裡每 0.1 秒 ${cG('+1')}、碰到飛來的 ${cY('⭐')} ${cG('+20')}。${cR('💨 強風')}會把你吹走：${cB('往上吹')}時${cK('不按就會停住')}，按了會衝更高；${cR('往下壓')}時要快連按！${'隨時都可以'+cK('連按')+'（一直快速按）快速往上飛，颳風時連按更有力！兩邊會飛來 🐦 小鳥（快，'+cR('-10')+'）、🦅 老鷹（大，'+cR('-15')+'），☁️ 雲朵碰到會'+cK('卡住')+'一下，🌙 月亮 '+cG('+30')+'。'}`,
  lianlian:lv=>`先點一個、再點另一個${cK('一樣的圖案')}；中間的路線不能被擋住，${cK('最多轉兩個彎')}就能消掉。消一對 ${cG('+10')}、${cY('⭐ 金色')}那一對 ${cG('+30')}、連不起來 ${cR('-5')}。${SHK?cR('🌀 影響盤面')+'：🔀 會突然洗牌！':''}`,
  peidui:lv=>`先點上面一個，再點下面${cK('和它最配的')}（也可以先點下面）。配對成功 ${cG('+15')}、${cY('⭐ 金色')}那一對 ${cG('+30')}、配錯 ${cR('-5')}。${lv>=2?'下面有'+cR('多出來')+'的東西，不是每個都用得到！':''}${lv>=3?'💜 '+cR('極難（分數模式）會變成三個一組')+'：':''}${lv>=3?`從 ①②③ 三排各點一個，${cK('三個要有關係')}（例如 🐔 母雞 → 🥚 蛋 → 🐣 小雞）。配對成功 ${cG('+20')}、${cY('⭐ 金色')}那一組 ${cG('+40')}、配錯 ${cR('-5')}。第 ③ 排會 🌫️ 起霧！`:''}`};
const TIP={
  guiju:lv=>`🧭 照順序按箭頭${lv>=3?'・'+cR('紅色')+'按相反方向':''}`,
  antu:lv=>'🔍 把上面寫的小動物全部找出來',
  mingcha:lv=>`👉 在${cY('右邊有框')}的圖點出不一樣的地方`,
  pojing:lv=>'🧩 點兩塊交換，拼回原圖',
  qiao:lv=>`🧱 把積木${cK('拖到灰色陰影')}上${lv>=2?'・點一下旋轉':''}`,
  ganlin:lv=>`💧 接 ${cB('水滴')}和 ${cY('🌟')}，躲開 ${cR('🪨 石頭')}、💩、🍂`,
  chema:lv=>`🐎 走到對面的 🏯，躲開馬${lv>=2?'・'+cR('⚠️ 赤兔馬'):''}`,
  dayu:lv=>'🌊 點水道旋轉，讓水流到 🏘️',
  yichu:lv=>`🥁 ${cR('紅燈')}馬上敲、${cY('黃燈')}別敲、${cG('綠燈')}會接下去`,
  baibu:lv=>`🎯 射 🎯 和 ${cY('⭐')}，別射 ${cR('🕊️ 🦅')}`,
  guomu:lv=>`🧠 記住亮燈順序，再照著點${lv>=2?'・'+cR('灰色虛線')+'不要記':''}`,
  jingran:lv=>'🔢 照順序點數字',
  dacao:lv=>`🐍 敲 🐍 和 ${cY('🐲')}，不要敲 ${cR('🐇 💣')}`,
  mubu:lv=>`🎨 選「${cK('字的顏色')}」${lv>=3?'・寫「看字」就選字的意思':''}`,
  wuyi:lv=>`🧺 籃子在哪邊就按哪邊・${cR('💣')} 按 ⬇️ 丟掉`,
  wenru:lv=>`⛰️ 按住往上飄，待在${cK('☁️ 雲裡')}`,
  lianlian:lv=>'🀄 點兩個一樣的，路線最多轉兩個彎',
  peidui:lv=>'🦴 幫上面的每一個找到另一半'};
const LIM={guiju:30,antu:40,mingcha:50,pojing:60,qiao:60,ganlin:30,chema:50,dayu:60,yichu:30,baibu:25,guomu:40,jingran:40,dacao:25,mubu:25,wuyi:25,wenru:25,lianlian:60,peidui:lv=>[40,45,50][lv-1]};
GAMES.forEach(g=>{const n=LIM[g.id];if(n==null)return;const o=g.limit(2);g.limit=typeof n==='function'?n:()=>n;if(g.kind==='score')g.par=g.par.map(v=>Math.round(v*g.limit(2)/o));});
GAMES.forEach(g=>{if(MEAN[g.id])g.mean=MEAN[g.id];if(HOW[g.id])g.how=HOW[g.id];if(TIP[g.id])g.tip=TIP[g.id];});
LEG.yichu=lv=>[['越快越高','+100'],['⭐ 金鼓','×2'],['黃燈陷阱','-30'],['太早空敲','不扣分'],...(lv>=2?[['敲錯地方','-20']]:[])];GAMES.find(g=>g.id==='yichu').legend=LEG.yichu;

/* ================================================================
   第 19～27 款小遊戲
   ================================================================ */
/* 19 念念不忘（翻牌記憶） */
def({id:'niannian',name:'念念不忘',icon:'🃏',bg:'space',kind:'time',limit:()=>60,bonus:3,par:[170,210,250],cat:'mem',
  mean:'時時刻刻想著，一直忘不了。',
  desc:'翻牌記憶！先記住每張牌的位置，再兩張兩張翻開，找出一樣的。',
  how:lv=>`一開始所有牌會${cK('打開幾秒')}，趕快記住位置！之後每次翻兩張：${cK('一樣')}就留著 ${cG('+15')}，${cY('⭐ 金色')}那一對 ${cG('+30')}；不一樣會蓋回去 ${cR('-3')}。${lv>=3?cB('👁️ 透視牌')+'：翻到會讓所有牌亮一下 '+cG('+5')+'。'+cR('💜 極難')+'：有幾張蓋著的牌會'+cK('🔄 互換位置')+'，換之前會先標出來！':''}`,
  tip:lv=>'🃏 翻兩張一樣的牌',
  legend:lv=>[['配對','+15'],['⭐ 金色','+30'],['翻錯','-3'],...(lv>=3?[['👁️ 透視','+5'],['💜 極難 🔄','幾張牌會互換位置']]:[])],
  init(A){const [C,Rw]=[[4,3],[4,4],[5,4]][A.lv-1],N=C*Rw,P=['🏮','📜','🖌️','🍵','🌸','🎋','🐟','🌙','⛰️','🏯','🎐','🦋','🍑','🪷','🥮','🐉','🎎','🪭','🍡','🎍','🐼','🌾','🪕','🧧','🐢','🦚','🐓','🐇','🐒','🦌','🐎','🐂','🍄','🌰','🍇','🍉','🌻','🌵','🍁','🌈','☀️','⭐','🔔','🪁','🎑','🏹','🛶','⛵','🗻','🌋'];
    const np=Math.floor(N/2)-(A.lv>=3?1:0),kinds=shuffleR(P,A.R).slice(0,np);let cards=[];kinds.forEach(k=>cards.push(k,k));if(A.lv>=3)cards.push('👁️','👁️');
    cards=shuffleR(cards,A.R);const gold=kinds[0],st=cards.map(()=>({open:true,done:false}));let busy=true,first=-1,left=np;
    const els=cards.map((e,i)=>{const c=cell('',C>4?'26px':'30px');c.onclick=()=>flip(i);return c;});
    const paint=i=>{const c=els[i],s=st[i],show=s.open||s.done;c.textContent=show?cards[i]:'❓';c.style.background=s.done?'#d8f2df':show?'#fffdf7':'#6b5bb8';c.classList.toggle('gold',cards[i]===gold&&!s.done&&show);};
    A.stage.appendChild(grid(C,els,C*86));els.forEach((_,i)=>paint(i));A.info(`剩 ${left} 對`);A.tip('🃏 <b style="color:#c77800">先記住位置！</b>');
    A.after([3600,3100,2700][A.lv-1],()=>{st.forEach(s=>s.open=false);els.forEach((_,i)=>paint(i));busy=false;A.tip('🃏 翻兩張一樣的牌');});
    const flip=i=>{if(busy||A.ended||st[i].done||st[i].open)return;st[i].open=true;paint(i);snd(600,.04,'triangle',.05);
      if(cards[i]==='👁️'){st[i].done=true;paint(i);A.hit(5,els[i]);busy=true;const sh=st.map((s,j)=>!s.done&&!s.open?j:-1).filter(j=>j>=0);sh.forEach(j=>{st[j].open=true;paint(j);});A.after(1000,()=>{sh.forEach(j=>{st[j].open=false;paint(j);});busy=false;});return;}
      if(first<0){first=i;return;}const a=first;first=-1;
      if(cards[a]===cards[i]){st[a].done=st[i].done=true;paint(a);paint(i);left--;A.hit(cards[i]===gold?30:15,els[i]);A.info(`剩 ${left} 對`);if(!left)A.done();}
      else{busy=true;A.miss(3,els[i]);A.after(700,()=>{st[a].open=st[i].open=false;paint(a);paint(i);busy=false;});}};
    if((A.boost||0)>=1)every(A,Math.max(4500,7000-(A.boost-1)*800),()=>{if(busy||first>=0||A.ended)return;const cand=st.map((s,j)=>!s.done&&!s.open?j:-1).filter(j=>j>=0);if(cand.length<4)return;
      const k=Math.min(3,1+Math.floor(A.boost/2)),pick=shuffleR(cand,A.R).slice(0,k*2);busy=true;pick.forEach(j=>{els[j].style.outline='4px solid #ff7043';els[j].textContent='🔄';});A.msg('🔄 有幾張牌要換位置了！');snd(500,.15,'square',.05);
      A.after(900,()=>{for(let q=0;q<pick.length;q+=2){const a=pick[q],b=pick[q+1];[cards[a],cards[b]]=[cards[b],cards[a]];}pick.forEach(j=>{els[j].style.outline='';paint(j);els[j].animate&&els[j].animate([{transform:'scale(.6) rotate(-90deg)'},{transform:'none'}],{duration:350});});busy=false;});},6000);}});

/* 20 似曾相識（看過沒看過） */
def({id:'sizeng',name:'似曾相識',icon:'🔁',bg:'paper',kind:'score',limit:()=>30,par:[150,140,130],cat:'mem',
  mean:'好像曾經見過、認識似的，形容看到的事物不陌生。',
  desc:'東西會一個一個出現，判斷它剛剛是不是出現過！',
  how:lv=>`每次出現一樣東西：${cG('出現過')}按 ⬅️（A）或左邊按鈕，${cR('第一次看到')}按 ➡️（D）或右邊按鈕。答對 ${cG('+10')}、${cY('⭐ 金框')} ${cG('+20')}；答錯或太慢${cR('扣 2 秒')}（不扣分）。東西有動物、植物、器物，很多都只出現一次，${cK('不要一直按出現過')}！${lv>=2?'有些東西'+cK('長得很像')+'，要看清楚！':''}${lv>=3?'東西還會'+cK('轉方向')+'（轉了還是同一個）。':''}`,
  tip:lv=>`🔁 ${cG('⬅️ 出現過')}　${cR('第一次看到 ➡️')}`,
  legend:lv=>[['答對','+10'],['⭐ 金框','+20'],['答錯／太慢','-2 秒']],
  init(A){const P1=['🍎','🍊','🍋','🍇','🍉','🍓','🍑','🍒','🍍','🌽','🥕','🍄','🌰','🍵','🍶','🥢','🏮','🪭','🎐','🔔','🪕','📜','🖌️','🏺','⚱️','🗡️','🏹','🛡️','🪓','⛵','🛶','🐎','🐂','🐑','🐓','🐕','🐈','🐇','🐒','🐘','🐅','🐉','🐢','🐟','🦋','🐝','🐞','🦉','🦢','🦚','🌸','🌻','🌵','🎋','🍁','🌙','⛰️','🏯','🎎','🧧'],
      LK=['🍏','🍐','🍅','🍈','🐄','🐃','🐐','🐖','🐆','🦌','🐦','🐤','🦆','🦅','🐠','🐡','🦎','🐍','🌺','🌷','🌼','🍂','🍃','🕯️','🪔','🎏','🥮','🍡'];
    const pool=shuffleR(A.lv===1?P1.slice():P1.concat(LK.slice(0,A.lv===2?14:LK.length)),A.R).slice(0,[36,56,80][A.lv-1]),seen=new Set();let cur=null,gold=false,t0=0,tok=0;const lim=[2700,2200,1800][A.lv-1];
    const card=mk('div','width:170px;height:170px;border-radius:24px;background:#fffdf7;border:5px solid #e2cfa6;display:flex;align-items:center;justify-content:center;font-size:96px;transition:transform .12s');
    const bar=mk('div','width:170px;height:8px;background:#e8d7b4;border-radius:5px;overflow:hidden');const bi=mk('i','display:block;height:100%;background:#f0b429;width:100%');bar.appendChild(bi);
    const row=mk('div','display:flex;gap:14px');const bL=mk('button');bL.className='mgbtn';bL.textContent='⬅️ 出現過';const bR=mk('button');bR.className='mgbtn';bR.style.cssText='background:#d9534f;box-shadow:0 4px 0 #a33a36';bR.textContent='第一次 ➡️';row.append(bL,bR);A.stage.append(card,bar,row);
    const next=()=>{const my=++tok,rep=seen.size>=2&&A.R()<.42,fresh=pool.filter(x=>!seen.has(x));const sv=[...seen],near=sv.slice(-12);const e=rep||!fresh.length?pickR(A.R()<.65?near:sv,A.R):pickR(fresh,A.R);
      cur={e,was:seen.has(e)};seen.add(e);gold=A.R()<.12;card.textContent=e;card.style.borderColor=gold?'#f0b429':'#e2cfa6';card.style.boxShadow=gold?'0 0 18px #ffd54f':'';card.style.transform=A.lv>=3?`rotate(${pickR([0,0,90,180,-90],A.R)}deg)`:'';
      t0=A.t();A.after(lim,()=>{if(my!==tok||A.ended)return;A.cut(2000,card);A.msg('太慢了！');next();});};
    const ans=v=>{if(A.ended||!cur)return;if(v===cur.was)A.hit(gold?20:10,card);else{A.cut(2000,card);flashBad(card);A.msg(cur.was?'這個剛剛出現過！':'這個是第一次出現！');}next();};
    bL.onclick=()=>ans(true);bR.onclick=()=>ans(false);A.onKey=(k,dn)=>{if(!dn)return;if(k==='left')ans(true);if(k==='right')ans(false);};
    A.onTick=()=>{bi.style.width=Math.max(0,100*(1-(A.t()-t0)/lim))+'%';};A.after(400,next);}});

/* 21 當機立斷（左右判斷，規則會變） */
def({id:'dangji',name:'當機立斷',icon:'⚖️',bg:'sea',kind:'score',limit:()=>30,par:[170,150,130],cat:'react',
  mean:'抓住時機，立刻做出決定。',
  desc:'照上面的規則，把出現的東西分到左邊或右邊！規則會突然改變喔。',
  how:lv=>`看上面的${cK('規則')}（例如：單數 ⬅️、雙數 ➡️），按 ⬅️／➡️（A／D）或點按鈕。對 ${cG('+10')}、${cY('⭐ 金色')} ${cG('+20')}、錯${cR('扣 3 秒')}（不扣分，亂按時間會很快用完）。${cR('⚠️ 規則要換')}的時候畫面會先暫停倒數，看清楚新規則再繼續。${lv>=3?'<b style="color:#d9342b">困難：上下各一張圖</b>。上面那張的選項在圖的'+cK('上下')+'，按 ⬆️ ⬇️（W／S）；下面那張的選項在圖的'+cK('左右')+'，按 ⬅️ ➡️（A／D）；'+cR('兩張都對才得分')+'，只對一張不給分也不扣時間。還會出現'+cK('國字數字')+'。':''}`,
  tip:lv=>lv>=3?'⚖️ 上面分上下、下面分左右，兩張都要對':'⚖️ 照規則分左右',
  legend:lv=>lv>=3?[['兩張都對','+10'],['⭐ 金色','+20'],['只對一張','不給分'],['都錯','-3 秒']]:[['對','+10'],['⭐ 金色','+20'],['錯','-3 秒']],
  init(A){const CN=['','一','二','三','四','五','六','七','八','九'];const num=(f)=>()=>{const k=pickR([1,2,3,4,6,7,8,9],A.R);return {t:A.lv>=3&&A.R()<.4?CN[k]:String(k),s:f(k)};};
    const pk=(L,R)=>()=>{const s=A.R()<.5?0:1;return {t:pickR(s?R:L,A.R),s};};
    const RULES=[{l:'單數',r:'雙數',g:num(k=>k%2?0:1)},{l:'小於 5',r:'大於 5',g:num(k=>k<5?0:1)},{l:'🐾 動物',r:'🌿 植物',g:pk(['🐶','🐱','🐼','🐵','🐰','🐯','🐸','🐷'],['🌳','🌸','🌵','🍀','🌻','🎋','🌷','🍁'])},{l:'☁️ 天上',r:'🌊 水裡',g:pk(['🦅','🌙','⭐','☁️','🪁','🌈'],['🐟','🐳','🐙','🦀','🐢','🐠'])},{l:'🍎 吃的',r:'✏️ 用的',g:pk(['🍎','🍙','🥟','🍡','🍉','🥮','🍞','🍗','🍜','🍰','🍓','🌽'],['✏️','📏','✂️','🧹','🔑','🖌️','🔨','📎','🪥','🧽','🪣','🔦'])},{l:'🔥 熱的',r:'❄️ 冷的',g:pk(['🔥','☀️','🌋','♨️','🍵','🍲','☕','🌶️'],['❄️','⛄','🧊','🍦','🐧','🏔️','🥶','🍧'])},{l:'🚗 地上跑',r:'✈️ 天上飛',g:pk(['🚗','🚌','🚂','🚲','🛵','🚜','🐎','🐆'],['✈️','🚁','🚀','🪂','🎈','🦅','🕊️','🛸'])},{l:'🍉 水果',r:'🥕 蔬菜',g:pk(['🍉','🍇','🍓','🍌','🍑','🍒','🍍','🥝'],['🥕','🥦','🌽','🥬','🍆','🥒','🧅','🥔'])},{l:'🌞 白天',r:'🌙 晚上',g:pk(['☀️','🌅','🐓','🌻','😎','🏖️','🌤️','🪁'],['🌙','⭐','🦉','🌌','😴','🏮','🌃','🦇'])}];
    const avail=[RULES[0],...shuffleR(RULES.slice(1),A.R)].slice(0,[3,5,7][A.lv-1]+Math.min(3,A.boost||0));
    const DUAL=A.lv>=3,CIR=DUAL?96:150;
    const C1='#1e63c8',C2='#d9342b',C3='#1e8a5a',C4='#8a5ec8';
    let rule=avail[0],rule2=null,cur=null,cur2=null,gold=false,lock=0,SH=0,aH=null,aV=null;
    const banRow=(ca,cb)=>{const b=mk('div','display:flex;gap:8px;font-size:'+(DUAL?17:20)+'px;font-weight:900;justify-content:center;flex-wrap:wrap');
      const l=mk('div',`background:${ca};color:#fff;border-radius:12px;padding:3px 12px`),r=mk('div',`background:${cb};color:#fff;border-radius:12px;padding:3px 12px`);
      b.append(l,r);return {b,l,r};};
    const BH=banRow(C1,C2),BV=DUAL?banRow(C3,C4):null;
    const mkItem=()=>mk('div',`width:${CIR}px;height:${CIR}px;border-radius:50%;background:#fffdf7;border:5px solid #e2cfa6;display:flex;align-items:center;justify-content:center;font-size:${Math.round(CIR*.5)}px;font-weight:900;color:#3b2a1a;transition:opacity .12s`);
    const itemH=mkItem(),itemV=DUAL?mkItem():null;const mid=mk('div','height:0;width:0;position:relative;top:40px');
    const mkBtn=(bg,sh,side)=>{const b=mk('button');b.className='mgbtn';
      b.style.cssText=`background:${bg};box-shadow:0 4px 0 ${sh}`+(DUAL?(side?';font-size:14px;padding:9px 5px;line-height:1.15;flex:1 1 0;min-width:0;max-width:126px':';font-size:16px;padding:8px 14px;min-width:150px'):'');return b;};
    const bL=mkBtn(C1,'#134a99',1),bR=mkBtn(C2,'#a32520',1);
    const row=mk('div','display:flex;gap:12px;justify-content:center');
    let bU=null,bD=null;
    if(DUAL){bU=mkBtn(C3,'#0f5c3a');bD=mkBtn(C4,'#5e3f8f');
      /* 選項放在對應圖片的那一邊：上面這張用上下、下面這張用左右 */
      const topG=mk('div','display:flex;flex-direction:column;align-items:center;gap:7px');topG.append(bU,itemV,bD);
      const botG=mk('div','display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border-top:3px dashed rgba(0,0,0,.14);padding-top:18px');botG.append(bL,itemH,bR);
      const wrap=mk('div','display:flex;flex-direction:column;align-items:center;gap:18px;padding-bottom:44px;width:100%');wrap.append(topG,mid,botG);
      A.stage.append(wrap);}
    else{row.append(bL,bR);A.stage.append(BH.b,itemH,row);}
    const setRule=(r,r2)=>{rule=r;if(r2)rule2=r2;
      BH.l.textContent='⬅️ '+rule.l;BH.r.textContent=rule.r+' ➡️';bL.textContent='⬅️ '+rule.l;bR.textContent=rule.r+' ➡️';
      if(DUAL&&rule2){BV.l.textContent='⬆️ '+rule2.l;BV.r.textContent=rule2.r+' ⬇️';bU.textContent='⬆️ '+rule2.l;bD.textContent=rule2.r+' ⬇️';}
      A.tip(DUAL&&rule2?`⚖️ ${cB('⬅️ '+rule.l)} ${cR(rule.r+' ➡️')}　｜　${cG('⬆️ '+rule2.l)} ${cY(rule2.r+' ⬇️')}`:`⚖️ 規則：${cB('⬅️ '+rule.l)}　${cR(rule.r+' ➡️')}`);};
    const paint=(el,c,g)=>{el.textContent=c.t;el.style.borderColor=g?'#f0b429':'#e2cfa6';el.style.boxShadow=g?'0 0 18px #ffd54f':'';el.style.transform=`rotate(${Math.floor(A.R()*20-10)}deg)`;el.style.opacity='1';};
    const next=()=>{cur=rule.g();SH=Math.max(A.t(),lock);gold=A.R()<.12;aH=null;aV=null;paint(itemH,cur,gold);
      if(DUAL){cur2=rule2.g();paint(itemV,cur2,false);}};
    const judge=()=>{if(!cur)return;const fast=A.t()-SH<280;
      const okH=aH===cur.s,okV=!DUAL||aV===cur2.s;
      if(fast){A.cut(3000,itemH);A.msg('太快了！看清楚再按');flashBad(itemH);lock=A.t()+300;}
      else if(okH&&okV)A.hit(gold?20:10,DUAL?mid:itemH);
      else if(DUAL&&(okH||okV)){A.msg('只對一張，這次不給分');flashBad(okH?itemV:itemH);lock=A.t()+250;}
      else{A.cut(3000,itemH);flashBad(itemH);if(DUAL)flashBad(itemV);lock=A.t()+300;}
      next();};
    const pickSide=(el,col)=>{el.style.borderColor=col;el.style.opacity='.55';};
    const ansH=s=>{if(A.ended||!cur||lock>A.t()||aH!=null)return;aH=s;if(DUAL){pickSide(itemH,s?C2:C1);if(aV!=null)judge();}else judge();};
    const ansV=s=>{if(A.ended||!DUAL||!cur2||lock>A.t()||aV!=null)return;aV=s;pickSide(itemV,s?C4:C3);if(aH!=null)judge();};
    bL.onclick=()=>ansH(0);bR.onclick=()=>ansH(1);if(DUAL){bU.onclick=()=>ansV(0);bD.onclick=()=>ansV(1);}
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='left')ansH(0);else if(k==='right')ansH(1);else if(k==='up')ansV(0);else if(k==='down')ansV(1);};
    {const r1=pickR(avail,A.R);const rest=avail.filter(r=>r!==r1);setRule(r1,DUAL?(rest.length?pickR(rest,A.R):r1):null);}
    next();
    /* 換規則前先全部暫停，過場看清楚新規則，倒數時間也停住 */
    const swap=()=>{const o=avail.filter(r=>r!==rule&&r!==rule2);if(!o.length)return;
      const nr=pickR(o,A.R);const o2=avail.filter(r=>r!==rule&&r!==rule2&&r!==nr);
      const nr2=DUAL?(o2.length?pickR(o2,A.R):nr):null;const MS=1900;
      A.hold(MS);A.block=A.t()+MS;lock=A.t()+MS;
      const p=(A.stage.closest&&A.stage.closest('.mgp'))||A.stage;const w=mk('div');w.className='mgtr';
      const line=(a,b,ia,ib,ca,cb)=>`<div style="font-size:${DUAL?21:25}px;margin-top:8px;background:rgba(255,255,255,.14);border-radius:14px;padding:7px 14px"><span style="color:${ca}">${ia} ${esc(a)}</span>　<span style="color:${cb}">${esc(b)} ${ib}</span></div>`;
      w.innerHTML=`<div>⚠️ 規則要換了！</div>${line(nr.l,nr.r,'⬅️','➡️','#9bc8ff','#ffb0a4')}${DUAL&&nr2?line(nr2.l,nr2.r,'⬆️','⬇️','#9be07a','#d6b4ff'):''}<div class="dgcd" style="font-size:${DUAL?48:60}px;line-height:1.1;margin-top:6px">2</div><small>⏸ 倒數時間暫停中</small>`;
      p.appendChild(w);let n=2;
      const iv=setInterval(()=>{n--;if(n>=1){const e=w.querySelector('.dgcd');if(e)e.textContent=n;snd(523,.1,'square',.06);}},800);
      const fin=setTimeout(()=>{clearInterval(iv);w.remove();setRule(nr,nr2);next();},MS);
      const cl=A.cleanup;A.cleanup=()=>{clearInterval(iv);clearTimeout(fin);w.remove();cl&&cl();};};
    every(A,[8000,6500,5000][A.lv-1],swap,[8000,6500,5000][A.lv-1]);}});
def({id:'yijian',name:'一箭雙鵰',icon:'🏹',bg:'ink',kind:'score',limit:()=>30,par:[160,150,140],cat:'react',
  mean:'一支箭射中兩隻鵰，比喻做一件事得到兩種好處，一舉兩得。',
  desc:'弓會左右移動，看準時機放箭射中飛鳥！一支箭射中越多隻，分數倍數越高！',
  how:lv=>`按 ${cK('W／⬆️／手把十字鍵上')}，或點畫面、按「放箭」放箭；弓會自己左右移動，${cK('按住 G／空白鍵／手把Ⓐ')}或「加速」按鈕可以讓弓移動變快，但${cY('加速會消耗能量')}（弓旁邊的圓圈、按鈕下的能量條），用完要等回滿才能再加速；射中 ${cY('🌪️ 疾風')} 可以 3 秒無限加速；射中${cY('⭐ 星星')}（飛很快）4 秒內${cY('放箭不用等')}，可以一直按。🐦 ${cG('+10')}、${cY('🦚 孔雀')} ${cG('+30')}；一支箭射中越多隻，這支箭的分數${cY('倍數')}越高：兩隻 ${cG('×2')}、三隻 ${cG('×3')}、四隻以上 ${cG('×4')}；射到 🕊️ 鴿子 ${cR('-20')}。${lv>=2?cB('💨 風')+'會把箭吹歪，看上面的風向！':''}`,
  tip:lv=>'🏹 W 放箭、按住 G 加速，一箭多鵰分數加倍',
  legend:lv=>[['🐦','+10'],['🦚','+30'],['🌪️ 疾風','+3 秒無限加速'],['⭐ 星星','4 秒連射'],['一箭雙鵰','×2'],['一箭三鵰','×3'],['四隻以上','×4'],['🕊️','-20']],
  init(A){const W=380,Hh=430,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['up','a'],{cls:'',aLabel:'⏩ 加速（按住 G）'});try{const bb=H.f.querySelectorAll('button');if(bb[0])bb[0].textContent='🏹 放箭（W）';H.f.style.flexWrap='nowrap';bb.forEach(b=>{b.style.flex='1 1 0';b.style.minWidth='0';b.style.maxWidth='240px';b.style.fontSize='17px';b.style.padding='10px 6px';});}catch(e){}
    let t=0,acc=0,cd=0,wind=0,ph=0;const EMAX=[1.5,1,.8][A.lv-1],EREG=EMAX/[2,3,3.5][A.lv-1],PMAX=[2,2,1][A.lv-1];const PR=[[12,18],[25,35],[38,52]][A.lv-1],PIV=()=>PR[0]+A.R()*(PR[1]-PR[0]);let en=EMAX,lock=false,pw=0,pN=0,cdMsg=0,nextP=PIV()/2,rapid=0;const SIV=()=>[13,11,10][A.lv-1]+A.R()*6;let nextS=SIV()*.7;const RAPID=4;const abtn=(()=>{try{return H.f.querySelectorAll('button')[1];}catch(e){return null;}})();const sbtn=(()=>{try{return H.f.querySelectorAll('button')[0];}catch(e){return null;}})();let ebar=null;if(abtn){abtn.style.position='relative';ebar=document.createElement('div');ebar.style.cssText='height:6px;border-radius:4px;background:rgba(255,255,255,.35);margin-top:4px;overflow:hidden';ebar.innerHTML='<div style="height:100%;width:100%;background:#fff6b0"></div>';abtn.appendChild(ebar);}const CLD=[...Array(7)].map((_,k)=>({x:A.R()*W,y:20+k*34+A.R()*14,w:28+A.R()*26,v:(8+A.R()*14)*(A.R()<.5?1:-1),a:.7+A.R()*.25}));const birds=[],arrows=[];const bs=[1.1,1.35,1.6][A.lv-1];
    const shoot=()=>{if(A.ended||cd>0)return;cd=rapid>0?.07:.35;arrows.push({x:bx(),y:Hh-70,hits:0,sum:0,bon:0});snd(520,.05,'triangle',.05);};
    const bx=()=>W/2+Math.sin(ph)*(W/2-34);
    cv.addEventListener('pointerdown',e=>{e.preventDefault();shoot();});A.onKey=(k,dn)=>{if(dn&&k==='up')shoot();};
    if(A.lv>=2)every(A,6000,()=>{wind=(A.R()-.5)*[0,140,220][A.lv-1];A.tip(`🏹 風向：${wind<-20?'⬅️⬅️ 往左吹':wind>20?'往右吹 ➡️➡️':'幾乎沒有風'}`);warnBox(A,'💨 風向改變！',1000);},2500);
    A.onTick=(dt)=>{t+=dt;cd-=dt;acc+=dt;if(rapid>0){rapid-=dt;if(rapid<=0)A.msg('⭐ 連射結束');}const want=!!IN.hold.a;if(pw>0)pw-=dt;const fast=want&&(pw>0||(!lock&&en>0));if(fast&&pw<=0){en-=dt;if(en<=0){en=0;lock=true;A.msg('⏳ 能量用完，冷卻中');}}else if(!fast){en=Math.min(EMAX,en+EREG*dt);if(lock&&en>=EMAX)lock=false;}if(want&&lock&&pw<=0&&t-cdMsg>1.2){cdMsg=t;A.msg('⏳ 冷卻中');}
      if(sbtn){const lab=rapid>0?`⭐ 連射中 ${rapid.toFixed(1)}`:'🏹 放箭（W）';if(sbtn.textContent!==lab)sbtn.textContent=lab;sbtn.style.background=rapid>0?'#f2b705':'';}
      if(abtn&&ebar){const f=pw>0?1:en/EMAX,bar=ebar.firstChild;bar.style.width=(f*100)+'%';bar.style.background=pw>0?'#ffe14d':lock?'#ddd':'#fff6b0';abtn.style.background=pw>0?'#ffb300':lock?'#a8a8a8':fast?'#ff8a00':'';const lab=pw>0?'🌪️ 疾風加速中':lock?`⏳ 冷卻 ${Math.ceil((EMAX-en)/EREG)}`:'⏩ 加速（按住 G）';if(abtn.firstChild&&abtn.firstChild.nodeType===3){if(abtn.firstChild.nodeValue!==lab)abtn.firstChild.nodeValue=lab;}}
      ph+=dt*bs*(fast?2.3:1);const ev=[.9,.75,.6][A.lv-1];
      while(acc>ev){acc-=ev;const r=A.R();let ty=r<.1?'g':r<.25?'d':'b';if(t>=nextP){ty='p';pN++;nextP=t+PIV();}else if(t>=nextS){ty='s';nextS=t+SIV();}const dir=A.R()<.5?1:-1;birds.push({x:dir>0?-20:W+20,y:(ty==='s'?34:50)+A.R()*(ty==='s'?150:210),v:(70+A.R()*70)*[1,1.25,1.5][A.lv-1]*dir*(ty==='s'?2.4:1),ty});}
      birds.forEach(b=>b.x+=b.v*dt);for(let i=birds.length-1;i>=0;i--)if(birds[i].x<-40||birds[i].x>W+40)birds.splice(i,1);
      arrows.forEach(a=>{a.y-=560*dt;a.x+=wind*dt;for(let i=birds.length-1;i>=0;i--){const b=birds[i];if(Math.abs(b.x-a.x)<20&&Math.abs(b.y-a.y)<18){birds.splice(i,1);if(b.ty==='d'){A.miss(20,[b.x,b.y]);}else if(b.ty==='p'){pw=3;lock=false;en=EMAX;warnBox(A,'🌪️ 疾風！3 秒無限加速',1200);snd(880,.12,'triangle',.07);snd(1180,.15,'triangle',.06,.08);}else if(b.ty==='s'){rapid=RAPID;cd=0;warnBox(A,'⭐ 連射！'+RAPID+' 秒箭不用等',1200);snd(988,.1,'triangle',.07);snd(1319,.14,'triangle',.06,.07);}else{const pt=b.ty==='g'?30:10;A.hit(pt,[b.x,b.y]);a.hits++;a.sum+=pt;if(a.hits>=2){const m=Math.min(4,a.hits),want=a.sum*(m-1),d=want-a.bon;a.bon=want;if(d>0)A.add(d,[b.x,b.y-26]);const CN=['','一','雙','三','四','五','六','七','八','九','十'];warnBox(A,`🎯 一箭${CN[a.hits]||a.hits}鵰！分數 ×${m}`,1200);}}}}});
      for(let i=arrows.length-1;i>=0;i--)if(arrows[i].y<-20)arrows.splice(i,1);
      const gr=x.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#cfe6f7');gr.addColorStop(1,'#f3ead8');x.fillStyle=gr;x.fillRect(0,0,W,Hh);CLD.forEach(c=>{c.x+=c.v*dt;if(c.x>W+70)c.x=-70;if(c.x<-70)c.x=W+70;x.globalAlpha=c.a;x.fillStyle='#fff';x.beginPath();x.ellipse(c.x,c.y,c.w,c.w*.42,0,0,7);x.ellipse(c.x-c.w*.5,c.y+5,c.w*.6,c.w*.32,0,0,7);x.ellipse(c.x+c.w*.55,c.y+6,c.w*.5,c.w*.28,0,0,7);x.fill();x.globalAlpha=1;});
      x.fillStyle='rgba(120,140,150,.28)';x.beginPath();x.moveTo(0,Hh-90);x.lineTo(40,Hh-150);x.lineTo(95,Hh-115);x.lineTo(160,Hh-190);x.lineTo(215,Hh-130);x.lineTo(270,Hh-170);x.lineTo(330,Hh-120);x.lineTo(W,Hh-160);x.lineTo(W,Hh);x.lineTo(0,Hh);x.fill();x.fillStyle='rgba(255,255,255,.55)';[[160,190],[270,170],[40,150]].forEach(([px,py])=>{x.beginPath();x.moveTo(px,Hh-py);x.lineTo(px-12,Hh-py+16);x.lineTo(px+12,Hh-py+16);x.fill();});x.fillStyle='rgba(95,107,102,.38)';x.beginPath();x.moveTo(0,Hh);x.lineTo(60,Hh-110);x.lineTo(130,Hh-62);x.lineTo(220,Hh-128);x.lineTo(300,Hh-70);x.lineTo(W,Hh-108);x.lineTo(W,Hh);x.fill();x.fillStyle='rgba(70,95,80,.45)';x.beginPath();x.moveTo(0,Hh-30);for(let xx=0;xx<=W;xx+=10)x.lineTo(xx,Hh-46-Math.sin(xx/37)*10-Math.sin(xx/13)*4);x.lineTo(W,Hh);x.lineTo(0,Hh);x.fill();
      x.fillStyle='#8fbf7a';x.fillRect(0,Hh-36,W,36);
      if(wind){x.strokeStyle='rgba(60,100,150,.45)';x.lineWidth=2;for(let i=0;i<4;i++){const yy=40+i*60,xx=((t*wind*2+i*90)%W+W)%W;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+Math.sign(wind)*24,yy);x.stroke();}}
      x.textAlign='center';x.textBaseline='middle';birds.forEach(b=>{x.save();x.translate(b.x,b.y);if(b.v>0)x.scale(-1,1);x.font=b.ty==='g'?'34px serif':b.ty==='s'?'32px serif':'30px serif';if(b.ty==='s'){x.save();x.globalAlpha=.75;x.fillStyle='#ffd54f';x.fillRect(b.v>0?-46:6,-4,40,8);x.restore();}x.fillText(b.ty==='g'?'🦚':b.ty==='d'?'🕊️':b.ty==='p'?'🌪️':b.ty==='s'?'⭐':'🐦',0,0);x.restore();});
      x.strokeStyle='#6d4c41';x.lineWidth=3;arrows.forEach(a=>{x.beginPath();x.moveTo(a.x,a.y);x.lineTo(a.x-wind*.03,a.y+26);x.stroke();x.fillStyle='#6d4c41';x.beginPath();x.moveTo(a.x,a.y-6);x.lineTo(a.x-4,a.y+2);x.lineTo(a.x+4,a.y+2);x.fill();});
      const b=bx();if(fast){x.strokeStyle='rgba(255,180,0,.7)';x.lineWidth=3;for(let i=1;i<=3;i++){const dx=-Math.sign(Math.cos(ph))*i*9;x.beginPath();x.moveTo(b+dx,Hh-46);x.lineTo(b+dx,Hh-14);x.stroke();}}{const f=pw>0?1:en/EMAX;x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.15)';x.beginPath();x.arc(b,Hh-30,26,0,7);x.stroke();x.strokeStyle=pw>0?'#ffd000':lock?'#9a9a9a':fast?'#ff8a00':'#f2b705';x.beginPath();x.arc(b,Hh-30,26,-Math.PI/2,-Math.PI/2+f*Math.PI*2);x.stroke();if(lock&&pw<=0){x.font='bold 12px sans-serif';x.fillStyle='#555';x.fillText(`⏳${Math.ceil((EMAX-en)/EREG)}`,b+34,Hh-52);}}drawAv(x,A.img,b,Hh-30,40);x.font='30px serif';x.fillText('🏹',b,Hh-70);};}});

/* 23 如履薄冰（踩過的冰會裂） */
def({id:'rulu',name:'如履薄冰',icon:'🧊',bg:'sea',kind:'time',limit:()=>60,bonus:3,par:[150,170,190],cat:'puzzle',
  mean:'像走在薄薄的冰上一樣，比喻做事非常小心謹慎。',
  desc:'冰面上踩過的冰塊會裂開，不能再走！撿完所有 🪙 再走到 🚪 出口。',
  how:lv=>`按${cK('方向鍵（WASD）')}或點旁邊的冰塊移動。${cK('走過的冰會裂開')}（變成水），不能再走回去，要先想好路線！撿到 🪙 ${cG('+15')}、${cY('⭐ 金幣')} ${cG('+30')}，撿完全部再走到 🚪 ${cG('+30')}。${lv===2?cK('中間有一片深水')+'，地圖分成上、下兩條路，起步前先看清楚 🪙 在哪一條！':lv>=3?cK('中間有一大片深水')+'，地圖分成上、中、下三條路，起步前先想好路線！':''}走投無路會${cR('重來')} ${cR('-10')}（撿過的錢要重撿，但分數保留）。`,
  tip:lv=>'🧊 撿完 🪙 再走到 🚪，走過的冰會裂',
  legend:lv=>[['🪙','+15'],['⭐ 金幣','+30'],['到出口','+30'],['卡住重來','-10']],
  init(A){const n=[5,6,7][A.lv-1],S=n*n,st=[n-1,0],ex=[0,n-1];let path=null;
    /* 分區：中間一片水域擋住，地圖分成上下兩條（普通）或上中下三條（困難），起步就要判斷路線 */
    const wall=new Set();if(A.lv>=2){const lanes=A.lv===2?[0,n-1]:[0,Math.floor(n/2),n-1],c0=Math.floor(n/2)-(A.lv===3?1:0),c1=Math.floor(n/2);
      for(let r=0;r<n;r++){if(lanes.includes(r))continue;for(let c=c0;c<=c1;c++)wall.add(r*n+c);}}
    for(let tr=0;tr<80&&!path;tr++){const vis=new Set([st.join(),...[...wall].map(i=>Math.floor(i/n)+','+i%n)]),p=[st];let calls=0;const dfs=(r,c)=>{if(++calls>4000)return false;if(r===ex[0]&&c===ex[1])return p.length>=n*2;for(const [dr,dc] of shuffleR([[1,0],[-1,0],[0,1],[0,-1]],A.R)){const a=r+dr,b=c+dc;if(a<0||b<0||a>=n||b>=n||vis.has(a+','+b))continue;vis.add(a+','+b);p.push([a,b]);if(dfs(a,b))return true;p.pop();vis.delete(a+','+b);if(calls>4000)return false;}return false;};if(dfs(st[0],st[1]))path=p.slice();}
    if(!path){path=[];for(let r=n-1;r>=0;r--)path.push([r,0]);for(let c=1;c<n;c++)path.push([0,c]);}
    const onP=new Set(path.map(p=>p[0]*n+p[1])),mid=path.slice(1,-1),coins0=new Set(shuffleR(mid,A.R).slice(0,[3,4,5][A.lv-1]).map(p=>p[0]*n+p[1])),gold=[...coins0][0];
    const holes=new Set(wall);for(let i=0;i<S;i++)if(!onP.has(i)&&!wall.has(i)&&A.R()<[.12,.14,.16][A.lv-1])holes.add(i);
    let pos,broken,coins;const reset=()=>{pos=st[0]*n+st[1];broken=new Set();coins=new Set(coins0);};reset();
    const g=mk('div',`display:grid;grid-template-columns:repeat(${n},1fr);gap:3px;width:${n*56}px;background:#5aa9d6;padding:4px;border-radius:10px`);const els=[];for(let i=0;i<S;i++){const d=mk('div','aspect-ratio:1;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer');d.onclick=()=>tap(i);g.appendChild(d);els.push(d);}
    A.stage.appendChild(g);padBtns(['left','up','down','right']);
    const exI=ex[0]*n+ex[1];
    const draw=()=>{for(let i=0;i<S;i++){const d=els[i],h=holes.has(i)||broken.has(i);d.style.background=h?'#2f7fb5':'linear-gradient(135deg,#f4fbff,#cfeaf8)';d.style.boxShadow=h?'inset 0 2px 6px #0004':'0 2px 0 #9cc9e3';
        if(wall.has(i)){d.style.background='#1f6fa8';d.style.boxShadow='inset 0 2px 8px #0006';}d.innerHTML=i===pos?avHTML(A.char,40):i===exI?'🚪':coins.has(i)?(i===gold?'⭐':'🪙'):broken.has(i)?'💧':wall.has(i)?(i%3?'🌊':'🐟'):holes.has(i)?'🌊':'';}A.info(`🪙 剩 ${coins.size}`);};
    const nb=i=>{const r=Math.floor(i/n),c=i%n;return [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n).map(([a,b])=>a*n+b);};
    const ok=i=>!holes.has(i)&&!broken.has(i)&&(i!==exI||!coins.size);
    const go=i=>{if(A.ended)return;if(!nb(pos).includes(i))return;if(i===exI&&coins.size){A.msg('還有 🪙 沒撿完喔！');flashBad(els[i]);return;}if(!ok(i)){flashBad(els[i]);return;}
      broken.add(pos);pos=i;snd(700,.03,'triangle',.04);if(coins.has(i)){coins.delete(i);A.hit(i===gold?30:15,els[i]);}draw();
      if(i===exI){A.add(30,els[i]);A.done();return;}
      if(!nb(pos).some(ok))A.shift('🧊 冰裂了，走投無路！重新來過',()=>{A.miss(10);reset();draw();},1200);};
    const tap=i=>go(i);A.onKey=(k,dn)=>{if(!dn)return;const r=Math.floor(pos/n),c=pos%n,m={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[k];if(!m)return;const a=r+m[0],b=c+m[1];if(a<0||b<0||a>=n||b>=n)return;go(a*n+b);};
    draw();}});

/* 24 左右逢源（換跑道） */
def({id:'zuoyou',name:'左右逢源',icon:'🛤️',bg:'bamboo',kind:'score',limit:()=>30,par:[260,300,340],cat:'ctrl',
  mean:'原指學問深厚，到處都能找到源頭；後來形容做事得心應手、處處順利。',
  desc:'三條路上總有兩條排著金幣！左右換道把金幣撿光，躲開石頭，比誰撿得多。',
  how:lv=>`按 ⬅️／➡️（A／D）、下面按鈕，或點畫面左右邊換道。每一段路${cK('三條裡有兩條排著金幣')}，看清楚再換過去！🪙 ${cG('+10')}、${cY('💰 錢袋')} ${cG('+30')}；撞到 🪨 ${cR('-20')} 會暈一下。撿到 ${cY('😇 福神')}：一段時間內${cG('金幣加倍')}；撿到 👻 衰神：一段時間內${cR('金幣減半')}，要躲開！${lv>=2?cK('🔀 岔路')+'：中間是樹叢，只能走左或右，'+cG('一邊排滿金幣')+'、另一邊什麼都沒有'+'，岔路裡不會有石頭；中間樹叢有時會留一段 '+cY('↔ 通路')+'（還放著加分道具），可以從這裡換邊。路上也會出現 🚫 封路，只剩一條能走。':''}${lv>=3?cR('🔄 左右顛倒')+'：畫面會先倒數 2 秒，顛倒時按左會往右！':''}`,
  tip:lv=>'🛤️ 換到有 🪙 的那條路，躲開 🪨 和 👻',
  legend:lv=>[['🪙','+10'],['💰','+30'],['😇 福神','金幣加倍'],['🪨','-20'],['👻 衰神','金幣減半'],...(lv>=2?[['🔀 岔路','一邊有金幣'],['🚫 封路','只剩一條路']]:[]),...(lv>=3?[['🔄 左右顛倒','先倒數再顛倒']]:[])],
  init(A){const L=3,W=330,Hh=440,lw=W/L,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','right']);
    const BO=A.boost||0;let lane=1,px=lane*lw+lw/2,t=0,stun=0,inv=0,rev=0,quiet=0,fork=null,gate=null,segAcc=0,god=null,godAcc=0,lastPair='';const obs=[];
    const GOD_T=[7,6,6][A.lv-1];
    if(A.lv>=2)every(A,[0,11000,9000][A.lv-1],()=>{if(fork||gate||rev>0)return;gate={open:Math.floor(A.R()*L),warn:2.2,y:null,len:[0,380,480][A.lv-1],hit:false};quiet=2.4;warnBox(A,'🚫 前方只剩一條路，快換過去！',1400);},12000);
    if(A.lv>=2)every(A,[0,8500,7000][A.lv-1],()=>{if(fork||gate)return;quiet=1.3;A.after(1100,()=>{if(A.ended||gate)return;const len=[0,420,520][A.lv-1],bonus=A.R()<.5?0:L-1,dead=A.lv>=3?L-1-bonus:-1;
      fork={y:-len-10,len,dead:-1,hit:false,gap:A.R()<.5?{o:len*(.3+A.R()*.3),h:64}:null};for(let i=obs.length-1;i>=0;i--){const o=obs[i];if(o.y<120&&(o.ty==='r'||o.ty==='g-'||o.ty==='g+'||o.l===1))obs.splice(i,1);}for(let k=0;k*48<len-40;k++)obs.push({l:bonus,y:-len-10+20+k*48,ty:k%6===5?'b':'c',f:1});if(fork.gap){obs.push({l:1,y:-len-10+fork.gap.o+fork.gap.h/2,ty:A.R()<.5?'b':'c',f:1});}warnBox(A,'🔀 岔路！哪一邊有金幣？',1100);});},5000);
    const mv=d=>{if(A.ended||stun>0)return;if(rev>0)d=-d;lane=Math.max(0,Math.min(L-1,lane+d));snd(500,.03,'triangle',.04);};
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='left')mv(-1);if(k==='right')mv(1);};cv.addEventListener('pointerdown',e=>{e.preventDefault();const [cx]=cvPos(cv,e);mv(cx<px?-1:1);});
    let revW=0;if(A.lv>=3)every(A,8000,()=>{if(fork||gate||quiet>0||rev>0||revW>0)return;revW=2;snd(440,.12,'square',.06);snd(440,.12,'square',.06,.5);snd(440,.12,'square',.06,1);snd(660,.25,'square',.07,1.5);},9000);
    /* 一段路：任選兩條排金幣，第三條空著（偶爾放石頭） */
    const HZ=o=>o.ty==='r'||o.ty==='g-';const addHz=o=>{if(obs.some(h=>HZ(h)&&Math.abs(h.y-o.y)<150))return false;obs.push(o);return true;};
    const segment=()=>{const pairs=['01','02','12'].filter(p=>p!==lastPair);const pr=pickR(pairs,A.R);lastPair=pr;const ls=pr.split('').map(Number),empty=[0,1,2].find(i=>!ls.includes(i));
      const n=4+Math.floor(A.R()*3);ls.forEach((l,j)=>{const off=j*24*(A.R()<.5?1:0);for(let k=0;k<n;k++)obs.push({l,y:-20-off-k*48,ty:A.R()<.08?'b':'c'});});
      const rk=[.35,.55,.7][A.lv-1]+BO*.08;if(A.R()<rk)addHz({l:empty,y:-20-A.R()*n*40,ty:'r'});
      if(A.lv>=2&&A.R()<[0,.3,.45][A.lv-1]+BO*.08){const l=pickR(ls,A.R);addHz({l,y:-20-n*48-10,ty:'r'});}
      return n*48+60;};
    let segGap=0;
    A.onTick=(dt)=>{t+=dt;if(stun>0){stun-=dt;if(stun<=0)inv=.8;}else if(inv>0)inv-=dt;if(rev>0)rev-=dt;if(revW>0){revW-=dt;if(revW<=0){rev=3.5;A.msg('🔄 左右顛倒中！按左會往右');}}if(god){god.t-=dt;if(god.t<=0){A.msg(god.k==='fu'?'😇 福神離開了':'👻 衰神走了，鬆一口氣');god=null;}}
      const v=[170,205,240][A.lv-1]+t*5+BO*15;if(quiet>0)quiet-=dt;
      segGap-=v*dt;if(segGap<=0&&(!fork||fork.y>200)&&quiet<=0&&!(gate&&gate.y==null&&gate.warn>0))segGap=segment();
      if(!fork&&gate){segGap=Math.max(segGap,40);}
      godAcc+=dt;if(godAcc>[6,5.5,5][A.lv-1]&&(!fork||fork.y>200)){godAcc=0;const bad=A.R()<[.4,.5,.55][A.lv-1];const go={l:Math.floor(A.R()*L),y:-30,ty:bad?'g-':'g+'};if(bad)addHz(go);else obs.push(go);}
      obs.forEach(o=>o.y+=v*dt);
      if(fork){fork.y+=v*dt;const top=fork.y,bot=fork.y+fork.len,pyT=Hh-95,pyB=Hh-45;
        const inGap=fork.gap&&(()=>{const g0=top+fork.gap.o,g1=g0+fork.gap.h;return pyT>=g0-6&&pyB<=g1+20;})();const hitNow=(lane===1&&bot>pyT&&top<pyB&&!inGap)||(lane===fork.dead&&top+30>pyT&&top<pyB);
        if(!fork.hit&&hitNow&&!(stun>0||inv>0)){fork.hit=true;A.miss(20,[px,Hh-70]);stun=.5;snd(140,.2,'sawtooth',.07);lane=lane===1?(fork.dead===0?L-1:0):(lane===0?L-1:0);}
        if(top>Hh+20){fork=null;}}
      if(gate){if(gate.warn>0){gate.warn-=dt;if(gate.warn<=0)gate.y=-gate.len;}else{gate.y+=v*dt;const top=gate.y,bot=gate.y+gate.len,pyT=Hh-95,pyB=Hh-45;
          for(let i=obs.length-1;i>=0;i--){const o=obs[i];if(o.l!==gate.open&&o.y>top-20&&o.y<bot+20)obs.splice(i,1);}
          if(lane!==gate.open&&bot>pyT&&top<pyB&&!(stun>0||inv>0)){A.miss(20,[px,Hh-70]);stun=.5;snd(140,.2,'sawtooth',.07);lane=gate.open;}
          if(top>Hh+20){gate=null;}}}
      px+=(lane*lw+lw/2-px)*Math.min(1,dt*14);
      const mul=god?(god.k==='fu'?2:.5):1;
      for(let i=obs.length-1;i>=0;i--){const o=obs[i];if(o.l===lane&&o.y>Hh-95&&o.y<Hh-45){
          if(o.ty==='r'){if(stun>0||inv>0)continue;A.miss(20,[o.l*lw+lw/2,o.y]);stun=.6;snd(140,.2,'sawtooth',.07);}
          else if(o.ty==='g+'){god={k:'fu',t:GOD_T};A.msg(`😇 福神降臨！${GOD_T} 秒內金幣加倍`);snd(880,.15,'triangle',.06);snd(1320,.2,'triangle',.05,.1);}
          else if(o.ty==='g-'){if(stun>0||inv>0)continue;god={k:'shuai',t:GOD_T};A.msg(`👻 衰神上身…${GOD_T} 秒內金幣減半`);snd(200,.3,'sawtooth',.06);}
          else A.hit(Math.max(1,Math.round((o.ty==='b'?30:10)*mul)),[o.l*lw+lw/2,o.y]);obs.splice(i,1);continue;}if(o.y>Hh+30)obs.splice(i,1);}
      x.fillStyle='#d8c39a';x.fillRect(0,0,W,Hh);x.fillStyle='#c9b184';for(let i=0;i<L;i++)x.fillRect(i*lw+4,0,lw-8,Hh);
      x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=4;x.setLineDash([22,18]);x.lineDashOffset=-t*v;for(let i=1;i<L;i++){x.beginPath();x.moveTo(i*lw,0);x.lineTo(i*lw,Hh);x.stroke();}x.setLineDash([]);
      if(god){x.fillStyle=god.k==='fu'?'rgba(255,215,0,.16)':'rgba(90,60,140,.18)';x.fillRect(0,0,W,Hh);}
      if(fork){const top=fork.y,len=fork.len,G=fork.gap;x.fillStyle='#6a9a4a';x.fillRect(lw+6,top,lw-12,len);x.font='24px serif';x.textAlign='center';x.textBaseline='middle';
        if(G){x.fillStyle='#e8d6a8';x.fillRect(lw+6,top+G.o,lw-12,G.h);x.strokeStyle='#8a6a3a';x.lineWidth=2;x.setLineDash([5,5]);x.beginPath();x.moveTo(lw+10,top+G.o+G.h/2);x.lineTo(2*lw-10,top+G.o+G.h/2);x.stroke();x.setLineDash([]);}
        for(let yy=top+20;yy<top+len;yy+=44){if(G&&yy>top+G.o-14&&yy<top+G.o+G.h+14)continue;x.fillText(['🌳','🌲','🎋'][((yy-top)/44|0)%3],lw*1.5,yy);}
        x.fillStyle='#fff';x.font='bold 16px sans-serif';x.fillText('⬅️ 岔路 ➡️',lw*1.5,top+len+16);
        if(fork.dead>=0){x.fillStyle='#8b5a2b';x.fillRect(fork.dead*lw+6,top,lw-12,30);x.font='24px serif';x.fillText('🚧',fork.dead*lw+lw/2,top+15);x.font='22px serif';x.fillText('🚫 封路',fork.dead*lw+lw/2,top+len+16);}}
      if(gate&&gate.y!=null){for(let i=0;i<L;i++){if(i===gate.open)continue;x.fillStyle='#8b5a2b';x.fillRect(i*lw+6,gate.y,lw-12,gate.len);x.font='24px serif';x.textAlign='center';x.textBaseline='middle';for(let yy=gate.y+20;yy<gate.y+gate.len;yy+=46)x.fillText('🚧',i*lw+lw/2,yy);}}
      if(gate&&gate.warn>0){const bl=[...Array(L).keys()].filter(i=>i!==gate.open);const on=Math.floor(t*6)%2;bl.forEach(i=>{x.fillStyle=`rgba(217,52,43,${on?.32:.18})`;x.fillRect(i*lw+3,0,lw-6,150);x.font='34px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🚫',i*lw+lw/2,60);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.fillText('禁止通行',i*lw+lw/2,100);});
        x.fillStyle='rgba(46,139,87,.28)';x.fillRect(gate.open*lw+3,0,lw-6,150);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.fillText('走這條！',gate.open*lw+lw/2,40);x.font='30px serif';x.fillText('⬆️',gate.open*lw+lw/2,82);x.globalAlpha=.85;x.fillText('⬆️',gate.open*lw+lw/2,124);x.globalAlpha=1;}
      x.textAlign='center';x.textBaseline='middle';obs.forEach(o=>{const cx=o.l*lw+lw/2;if(o.ty==='g+'||o.ty==='g-'){x.save();x.shadowColor=o.ty==='g+'?'#ffd700':'#7b5ea7';x.shadowBlur=16;x.font='34px serif';x.fillText(o.ty==='g+'?'😇':'👻',cx,o.y+Math.sin(t*6+o.y)*3);x.restore();return;}
        x.font=o.ty==='b'?'34px serif':'30px serif';x.fillText(o.ty==='r'?'🪨':o.ty==='b'?'💰':'🪙',cx,o.y);if(god&&god.k==='fu'&&o.ty!=='r'){x.font='bold 12px sans-serif';x.fillStyle='#b8860b';x.fillText('×2',cx+16,o.y-14);}});
      if(revW>0){x.save();x.lineJoin='round';x.strokeStyle='#fff';x.fillStyle='#c62828';x.font='bold 26px sans-serif';x.lineWidth=6;x.strokeText('⚠️ 左右要顛倒了！',W/2,Hh/2-38);x.fillText('⚠️ 左右要顛倒了！',W/2,Hh/2-38);x.font='bold 54px sans-serif';x.lineWidth=8;x.strokeText(String(Math.ceil(revW)),W/2,Hh/2+14);x.fillText(String(Math.ceil(revW)),W/2,Hh/2+14);x.restore();}
      if(rev>0){const end=rev<1.2,on=Math.floor(t*(end?10:4))%2;if(!end||on){x.fillStyle='rgba(217,52,43,.2)';x.fillRect(0,0,W,Hh);}if(end){x.save();x.lineJoin='round';x.font='bold 18px sans-serif';x.strokeStyle='#fff';x.lineWidth=5;x.fillStyle='#2e7d32';x.strokeText('✅ 快恢復了！',W/2,92);x.fillText('✅ 快恢復了！',W/2,92);x.restore();}x.strokeStyle=on?'#ff1744':'#ff8a80';x.lineWidth=10;x.strokeRect(5,5,W-10,Hh-10);x.fillStyle='rgba(183,28,28,.9)';x.fillRect(W/2-100,30,200,40);x.font='bold 20px sans-serif';x.fillStyle='#fff';x.fillText(`🔄 顛倒中 ${rev.toFixed(1)}`,W/2,50);x.save();x.lineJoin='round';x.textAlign='center';x.font='900 56px "LXGW WenKai TC","Kaiti TC",sans-serif';x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=7;x.fillStyle='rgba(224,49,49,.42)';
        x.strokeText('左右',W/2,Hh/2-24);x.fillText('左右',W/2,Hh/2-24);x.strokeText('相反',W/2,Hh/2+34);x.fillText('相反',W/2,Hh/2+34);x.restore();}
      if(god){const fu=god.k==='fu';x.fillStyle=fu?'rgba(255,243,176,.95)':'rgba(217,200,240,.95)';x.fillRect(W/2-90,40,180,30);x.strokeStyle=fu?'#f0b429':'#7b5ea7';x.lineWidth=2;x.strokeRect(W/2-90,40,180,30);x.fillStyle=fu?'#f0b429':'#7b5ea7';x.fillRect(W/2-88,64,176*(god.t/GOD_T),4);
        x.font='bold 15px sans-serif';x.fillStyle=fu?'#8a5a00':'#4a2c7a';x.fillText(fu?`😇 金幣加倍 ${god.t.toFixed(1)}s`:`👻 金幣減半 ${god.t.toFixed(1)}s`,W/2,54);}
      x.globalAlpha=stun>0?.5:inv>0?(Math.floor(t*12)%2?.35:1):1;drawAv(x,A.img,px,Hh-70,52);x.globalAlpha=1;if(stun>0){x.font='22px serif';x.fillText('💫',px,Hh-104);}
      if(god&&god.k==='fu'){x.font='18px serif';x.fillText('😇',px+24,Hh-96);}if(god&&god.k==='shuai'){x.font='18px serif';x.fillText('👻',px+24,Hh-96);}};}});

/* 25 數一數二（數數看） */
def({id:'shuyi',name:'數一數二',icon:'🧮',bg:'paper',kind:'score',limit:()=>40,par:[140,130,120],cat:'eye',
  mean:'數起來是第一或第二，形容非常突出、名列前茅。',
  desc:'畫面上會出現一堆東西，趁消失前數清楚，再回答有幾個！',
  how:lv=>`東西只會出現${cK('幾秒鐘')}（${cR('右上角')}有這一局的倒數），${lv===1?'上面會先告訴你要數什麼':cR('看完才會問你要數哪一種，全部都要數！')}。答對 ${cG('+20')}、${cY('⭐ 金色回合')} ${cG('+40')}、答錯${cK('不扣分')}。${lv>=3?'東西還會'+cK('飄來飄去')+'！':''}鍵盤：⬅️⬆️⬇️➡️ 對應四個答案。`,
  tip:lv=>'🧮 數清楚再回答',
  legend:lv=>[['答對','+20'],['⭐ 金色回合','+40'],['答錯','不扣分']],
  init(A){const SETS=[['🐟','🐢','🦀','🐙'],['🍎','🍊','🍋','🍇'],['🐶','🐱','🐰','🐼'],['⭐','🌙','☁️','🌸'],['🚗','🚌','🚲','✈️'],['🌳','🌵','🍀','🌻'],['🍔','🍕','🍩','🍙'],['⚽','🏀','⚾','🎾'],['🐘','🦒','🦓','🦏'],['🐦','🦆','🦉','🦜'],['🎸','🥁','🎺','🎻'],['🏠','🏯','⛺','🏰'],['🔑','✂️','🔨','📎'],['🐝','🐞','🦋','🐌'],['🍓','🍒','🍑','🍌']];
    const area=mk('div','position:relative;width:330px;height:250px;border-radius:16px;border:3px solid #c9a66b;background:#fffdf7;overflow:hidden');const q=mk('div','font-size:20px;font-weight:900;min-height:1.5em;text-align:center');const opts=mk('div','display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:330px');
    A.stage.append(q,area,opts);let ans=null,ch=[],gold=false,phase='';
    const css2=document.createElement('style');css2.textContent='@keyframes mgdrift{0%{transform:translate(0,0)}50%{transform:translate(var(--dx),var(--dy))}100%{transform:translate(0,0)}}';A.stage.appendChild(css2);
    let tok=0;const round=()=>{if(A.ended)return;const my=++tok;const set=pickR(SETS,A.R),kinds=set.slice(0,[2,3,4][A.lv-1]),cnt={};kinds.forEach(k=>cnt[k]=[3,4,5][A.lv-1]+Math.floor(A.R()*[4,5,6][A.lv-1]));
      const target=pickR(kinds,A.R);gold=A.R()<.2;area.innerHTML='';opts.innerHTML='';phase='show';area.style.borderColor=gold?'#f0b429':'#c9a66b';
      q.innerHTML=(gold?'⭐ ':'')+(A.lv===1?`數一數有幾個 <span style="font-size:26px">${target}</span>？`:'👀 全部都數清楚！');
      kinds.forEach(k=>{for(let i=0;i<cnt[k];i++){const e=mk('span',`position:absolute;left:${4+A.R()*84}%;top:${4+A.R()*80}%;font-size:${22+Math.floor(A.R()*14)}px;${A.lv>=3?`--dx:${Math.floor(A.R()*60-30)}px;--dy:${Math.floor(A.R()*40-20)}px;animation:mgdrift ${2+A.R()*2}s ease-in-out infinite`:''}`,k);area.appendChild(e);}});
      const dur=[5200,4600,4200][A.lv-1],t0=Date.now();const bd=mk('div','position:absolute;right:8px;top:6px;z-index:3;min-width:44px;height:44px;border-radius:50%;background:rgba(201,166,107,.92);color:#fff;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.2)');area.appendChild(bd);
      let left=Math.ceil(dur/1000),gap=dur%1000||1000;const tk=()=>{if(A.ended||my!==tok||phase!=='show')return;bd.textContent=left;bd.style.background=left<=1?'rgba(214,69,65,.95)':'rgba(201,166,107,.92)';if(left>1){left--;const g=gap;gap=1000;A.after(g,tk);}};tk();
      A.after(dur,()=>{if(A.ended||my!==tok)return;area.innerHTML=`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#e8d7b4;text-align:center"><div style="font-size:46px">❓</div><div style="font-size:30px;font-weight:900;color:#5a3d1e;line-height:1.3">剛剛有幾個<br><span style="font-size:56px">${target}</span>？</div></div>`;phase='ask';
        q.innerHTML=(gold?'⭐ 金色回合・':'')+'選出正確的數量';ans=cnt[target];const s=new Set([ans]);while(s.size<4){const d=ans+pickR([-3,-2,-1,1,2,3],A.R);if(d>0)s.add(d);}ch=shuffleR([...s],A.R);
        ch.forEach((v,i)=>{const b=mk('button');b.className='mgbtn sec';b.style.fontSize='24px';b.textContent=`${['⬅️','⬆️','⬇️','➡️'][i]} ${v}`;b.onclick=()=>pick(i,b);opts.appendChild(b);});});};
    const pick=(i,b)=>{if(phase!=='ask'||A.ended)return;phase='';if(ch[i]===ans){A.hit(gold?40:20,b||area);q.innerHTML=`⭕ 答對了！是 ${ans} 個`;}else{A.miss(0,b||area);flashBad(area);q.innerHTML=`❌ 答案是 ${ans} 個（不扣分）`;}A.after(1000,round);};
    A.onKey=(k,dn)=>{if(!dn)return;const i={left:0,up:1,down:2,right:3}[k];if(i!=null)pick(i,opts.children[i]);};round();}});

/* 26 字字珠璣（點字拼成語） */
const IDIOMS=['循規蹈矩','按圖索驥','明察秋毫','破鏡重圓','巧奪天工','天降甘霖','車水馬龍','大禹治水','一觸即發','百步穿楊','過目不忘','井然有序','打草驚蛇','目不暇給','物以類聚','穩如泰山','珠聯璧合','天作之合','念念不忘','似曾相識','當機立斷','一箭雙鵰','如履薄冰','左右逢源','數一數二','字字珠璣','見縫插針','畫龍點睛','守株待兔','亡羊補牢','對牛彈琴','狐假虎威','鶴立雞群','杯弓蛇影','井底之蛙','胸有成竹','青出於藍','愚公移山','臥薪嘗膽','一鳴驚人','三顧茅廬','自相矛盾','刻舟求劍','半途而廢','温故知新','學而不厭','熟能生巧','聞雞起舞','一心一意','三心二意','一石二鳥','畫蛇添足','掩耳盜鈴','拔苗助長','精衛填海','破釜沉舟','四面楚歌','指鹿為馬','草船借箭','望梅止渴','九牛一毛','十全十美','百發百中','千鈞一髮','萬紫千紅','五顏六色','七上八下','心花怒放','興高采烈','歡天喜地','手舞足蹈','眉開眼笑','目不轉睛','津津有味','廢寢忘食','專心致志','持之以恆','鍥而不捨','滴水穿石','溫故知新','學以致用','舉一反三','不恥下問','因材施教','有教無類','名列前茅','金榜題名','一帆風順','馬到成功','步步高升','鵬程萬里','春暖花開','鳥語花香','山明水秀','風和日麗','秋高氣爽','冰天雪地','狂風暴雨','雪中送炭','錦上添花','同心協力','齊心協力','眾志成城','助人為樂','見義勇為','捨己為人','光明磊落','實事求是','腳踏實地'];
def({id:'zizi',name:'字字珠璣',icon:'📝',bg:'paper',kind:'score',limit:()=>45,par:[170,150,130],cat:'puzzle',
  mean:'每個字都像珍珠美玉一樣珍貴，形容文章用字精美。',
  desc:'字被打散了！依照順序點出正確的四字成語。',
  how:lv=>`依照順序點字，拼出一個${cK('四字成語')}。每點對一個字 ${cG('+5')}、拼完一個成語 ${cG('+30')}、${cY('⭐ 金色成語')}再 ${cG('+30')}；點錯 ${cR('-5')}。${lv===1?'第一個字會'+cY('發亮')+'提示你。':''}${lv>=2?'有很多'+cR('多出來的字')+'混在裡面！':''}`,
  tip:lv=>'📝 依照順序點出四字成語',
  legend:lv=>[['點對','+5'],['拼完成語','+30'],['⭐ 金色','+30'],['點錯','-5']],
  init(A){const slots=mk('div','display:flex;gap:6px');const g=mk('div','display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:330px');A.stage.append(slots,g);let id='',k=0,gold=false,used=[];
    const round=()=>{if(A.ended)return;const pool=IDIOMS.filter(x=>!used.includes(x));id=pickR(pool.length?pool:IDIOMS,A.R);used.push(id);k=0;gold=A.R()<.2;
      const nd=[2,4,8][A.lv-1],dec=[];const all=[...IDIOMS.join('')].filter(c=>!id.includes(c));while(dec.length<nd){const c=pickR(all,A.R);if(!dec.includes(c))dec.push(c);}
      const tiles=shuffleR([...id].map((c,i)=>({c,i})).concat(dec.map(c=>({c,i:-1}))),A.R);
      slots.innerHTML=[...id].map(()=>`<span style="width:56px;height:56px;border:3px dashed ${gold?'#f0b429':'#c9a66b'};border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;background:#fffdf7"></span>`).join('');
      g.innerHTML='';tiles.forEach(tl=>{const c=cell(tl.c,'30px');c.style.fontWeight='900';c.style.fontFamily="'LXGW WenKai TC','Kaiti TC','BiauKai',serif";if(A.lv===1&&tl.i===0)c.classList.add('gold');
        c.onclick=()=>{if(A.ended||c.dataset.ok)return;if(tl.i===k){c.dataset.ok=1;c.style.visibility='hidden';slots.children[k].textContent=tl.c;slots.children[k].style.borderStyle='solid';k++;A.hit(5,c);
            if(A.lv===1&&k<4){const nx=[...g.children].find((e,j)=>tiles[j].i===k);if(nx)nx.classList.add('gold');}
            if(k===4){A.add(gold?60:30,slots);A.msg(`✨ ${id}！`);A.after(900,round);}}else{A.miss(5,c);flashBad(c);}};g.appendChild(c);});
      A.tip(`📝 拼出四字成語${gold?'　'+cY('⭐ 金色成語，分數加倍！'):''}`);};round();}});

/* 27 見縫插針（轉盤插針） */
def({id:'jianfeng',name:'見縫插針',icon:'📍',bg:'space',kind:'score',limit:()=>30,par:[160,150,140],cat:'ctrl',
  mean:'看到縫隙就把針插進去，比喻善於利用一切可以利用的空間或時間。',
  desc:'轉盤一直在轉，看準空隙把針射上去，不能碰到別的針！',
  how:lv=>`按空白鍵／G／手把Ⓐ，或點畫面把針射出去。插上去 ${cG('+10')}、插在${cY('金色區域')} ${cG('+20')}、插完一盤 ${cG('+30')}；碰到別的針 ${cR('-15')}。${lv>=3?cR('🔄 轉盤會突然反轉')+'！':''}`,
  tip:lv=>'📍 看準空隙射針',
  legend:lv=>[['插上','+10'],['⭐ 金色區','+20'],['插完一盤','+30'],['碰到針','-15']],
  init(A){const W=340,Hh=440,cx=W/2,cy=160,R=58,Lg=78,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['a'],{cls:'',aLabel:'📍 射針'});
    const BO=A.boost||0;let rot=0,w=[1.5,1.9,2.3][A.lv-1]+BO*.25,dir=1,needles=[],left=0,lvl=0,fly=null,fall=[],cd=0,gA=0;const TH=.2;
    const setup2=()=>{lvl++;needles=[];const k=Math.min(9,[2,3,4][A.lv-1]+lvl-1+BO);for(let i=0;i<k;i++)needles.push(i*2*Math.PI/k+A.R()*.3);left=[6,8,10][A.lv-1]+(lvl-1)*2+BO*2;gA=A.R()*Math.PI*2;A.info(`第 ${lvl} 盤・剩 ${left} 根`);};setup2();
    const shoot=()=>{if(A.ended||fly||cd>0)return;fly={y:Hh-60};snd(620,.04,'triangle',.05);};
    cv.addEventListener('pointerdown',e=>{e.preventDefault();shoot();});A.onKey=(k,dn)=>{if(dn&&k==='a')shoot();};
    if(A.lv>=3||BO>0)every(A,Math.max(2500,5000-BO*600),()=>{dir=-dir;warnBox(A,'🔄 反轉了！',900);},4000);
    const norm=a=>((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
    A.onTick=(dt)=>{rot+=w*dir*dt;cd-=dt;
      if(fly){fly.y-=900*dt;if(fly.y<=cy+R+Lg){const ang=norm(Math.PI/2-rot);const hit=needles.some(a=>{const d=Math.abs(norm(a-ang));return Math.min(d,2*Math.PI-d)<TH;});
          if(hit){A.miss(15,[cx,cy+R+Lg]);fall.push({x:cx,y:cy+R+Lg,v:0});snd(150,.2,'square',.07);cd=.3;}
          else{needles.push(ang);const gd=Math.abs(norm(ang-gA));const inG=Math.min(gd,2*Math.PI-gd)<.45;A.hit(inG?20:10,[cx,cy+R+Lg]);left--;A.info(`第 ${lvl} 盤・剩 ${left} 根`);if(left<=0){A.add(30,[cx,cy]);warnBox(A,'🎉 插完一盤！',1000);w*=1.12;setup2();}}fly=null;}}
      fall.forEach(f=>{f.v+=900*dt;f.y+=f.v*dt;});fall=fall.filter(f=>f.y<Hh+40);
      x.clearRect(0,0,W,Hh);x.fillStyle='rgba(255,255,255,.06)';x.fillRect(0,0,W,Hh);
      x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle='rgba(255,213,79,.55)';x.beginPath();x.moveTo(0,0);x.arc(0,0,R+Lg+10,gA-.45,gA+.45);x.fill();
      x.strokeStyle='#eee';x.lineWidth=2;needles.forEach(a=>{x.beginPath();x.moveTo(Math.cos(a)*R,Math.sin(a)*R);x.lineTo(Math.cos(a)*(R+Lg),Math.sin(a)*(R+Lg));x.stroke();x.fillStyle='#ff8a65';x.beginPath();x.arc(Math.cos(a)*(R+Lg),Math.sin(a)*(R+Lg),8,0,7);x.fill();});
      x.fillStyle='#6b5bb8';x.beginPath();x.arc(0,0,R,0,7);x.fill();x.restore();
      x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(left),cx,cy);
      const ny=fly?fly.y:Hh-60;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(cx,ny);x.lineTo(cx,ny+Lg);x.stroke();x.fillStyle='#4fc3f7';x.beginPath();x.arc(cx,ny,8,0,7);x.fill();
      fall.forEach(f=>{x.strokeStyle='#ff5252';x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x+10,f.y+Lg);x.stroke();});};}});

/* ---------------- 分類 ---------------- */
const CATS={react:['⚡','反應類'],eye:['👀','眼力類'],mem:['🧠','記憶類'],puzzle:['🧩','益智類'],ctrl:['🎮','操作類']};
/* 28 一鼓作氣（太鼓節奏） */
def({id:'yigu',name:'一鼓作氣',icon:'🥁',bg:'paper',kind:'score',limit:()=>35,par:[260,300,340],cat:'react',
  mean:'作戰時第一次擊鼓最能振奮士氣，比喻趁著一開始的旺盛氣勢，一口氣把事情完成。',
  desc:'鼓樂響起！鼓點跟著音樂的拍子從右邊滑過來，到了左邊的圓圈時，按下對的鼓！鼓點上的數字是要快速連打幾下。',
  how:lv=>`鼓點滑到左邊 ⭕ 圈裡時按下去：${cR('🔴 紅鼓')}按十字鍵／WASD 任一方向、${cB('🔵 藍鼓')}按 G／空白鍵／手把Ⓐ、${cY('🟡 黃鼓')}按 H／手把Ⓑ（也可以按下面的按鈕）。鼓點上的${cK('數字')}是要${cK('快速連打幾下')}：第一下打中後鼓點會停在圈裡，要趕快打完，${cR('太慢或下一個鼓點到了就失敗')}。抓得剛剛好「良」${cG('+20')}、差一點「可」${cG('+10')}，連打每多一下 ${cG('+5')}；只有${cR('打錯顏色')}才 ${cR('-5')}，漏掉、太慢或空打都${cK('不扣分')}。${lv>=2?cY('大鼓點')+'分數加倍！':''}${lv>=3?cK('節奏會忽快忽慢')+'！':''}`,
  tip:lv=>'🥁 鼓點到圈裡再按：🔴 十字鍵、🔵 G、🟡 H，數字＝連打次數',
  legend:lv=>[['良','+20'],['可','+10'],['連打每下','+5'],['打錯顏色','-5'],['漏掉／太慢／空打','不扣分']],
  init(A){const W=540,Hh=170,hx=62,hy=86,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);
    const CL={d:{fill:'#e0473b',bd:'#a3261c',name:'🔴 紅',key:'十字鍵'},k:{fill:'#3a8ed8',bd:'#1d5f9b',name:'🔵 藍',key:'G／Ⓐ'},y:{fill:'#f2b705',bd:'#a87b00',name:'🟡 黃',key:'H／Ⓑ'}};
    const row=mk('div','display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;width:540px;margin-top:8px');const BT={};
    ['d','k','y'].forEach(c=>{const b=mk('button',`font-size:20px;line-height:1.25;padding:12px 0;border-radius:18px;border:3px solid ${CL[c].bd};background:${CL[c].fill};color:#fff;font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,.4)`,`${CL[c].name}<br><small style="font-size:13px">${CL[c].key}</small>`);b.addEventListener('pointerdown',e=>{e.preventDefault();press(c);});BT[c]=b;row.appendChild(b);});A.stage.appendChild(row);
    const v=[170,200,230][A.lv-1],beat=[.62,.5,.42][A.lv-1],okW=.14,perW=.06,NMAX=[2,3,5][A.lv-1];let t=0,next=1.2,flash=0,flashC='',judge='',jt=0,tempo=1,tmT=0,held=null;const notes=[];
    const pickN=()=>{const r=A.R();if(r<.5)return 1;return 2+Math.floor(A.R()*(NMAX-1));};
    /* 鼓樂譜（八分音符一格）：嗩吶旋律＋低音＋小鈸，鼓點都落在拍子上 */
    const TK=['G5 - A5 G5 E5 - D5 E5 G5 - C6 A5 G5 - - . A5 - G5 E5 D5 - C5 D5 E5 - G5 E5 D5 - - .','C6 - A5 C6 D6 - C6 A5 G5 - A5 G5 E5 - - . D5 E5 G5 A5 G5 - E5 D5 C5 - D5 E5 C5 - - .','E5 G5 A5 - G5 E5 D5 - E5 G5 C6 - A5 G5 E5 - D5 - E5 G5 A5 G5 E5 D5 C5 - D5 E5 C5 - - .'].map(z=>z.split(' '));
    let gT=1.2,si=0,block=0,tk=TK[Math.floor(A.R()*TK.length)];const steps=[];
    const gen=()=>{while(gT-t<(W-hx+30)/v){if(A.lv>=3&&si>0&&si%16===0)tempo=A.R()<.5?.7:1.25;const sd=beat/2/(A.lv>=3?tempo:1),tok=tk[si%tk.length];let dur=sd,k=1;while(tk[(si+k)%tk.length]==='-'&&k<8){dur+=sd;k++;}
      steps.push({T:gT,i:si,tok,dur});
      if(gT>=block-1e-6){const on=si%2===0?A.R()<[.62,.7,.76][A.lv-1]:(A.lv>=2&&A.R()<.18);if(on){const nd=pickN(),r=A.R();notes.push({at:gT,x:hx+(gT-t)*v,c:r<.4?'d':r<.75?'k':'y',big:A.lv>=2&&A.R()<.15,need:nd,got:0,done:false});block=gT+(nd>1?.18*nd+.25+sd*.5:sd*.9);}}
      gT+=sd;si++;if(si%tk.length===0)tk=TK[Math.floor(A.R()*TK.length)];}};
    const playStep=(st,w)=>{const q=st.i%16;if(st.tok!=='-'&&st.tok!=='.'){const f=hz(st.tok);snd(f,Math.min(.6,st.dur*.95),'sawtooth',.026,w);snd(f*2,.07,'square',.009,w);}
      if(q%4===0)snd(hz(['C3','G2','A2','G2'][(st.i>>3)%4]),.35,'triangle',.085,w);if(q%4===2)snd(1250,.04,'sine',.035,w);if(q===0){snd(3400,.09,'square',.016,w);snd(5200,.14,'square',.01,w);}};
    const sndC=c=>{if(c==='d'){snd(68,.32,'sine',.26);snd(120,.14,'triangle',.14);snd(55,.2,'sine',.12,.02);}else if(c==='k'){snd(1650,.035,'square',.07);snd(2500,.03,'triangle',.06,.035);snd(900,.025,'square',.04,.01);}else{snd(392,.25,'triangle',.12);snd(784,.2,'sine',.06,.01);snd(1175,.15,'sine',.03,.02);}};
    const failHeld=(why,pen)=>{if(!held)return;held.done=true;A.miss(pen?5:0,[hx,hy]);judge=why;jt=.6;held=null;};
    const press=c=>{if(A.ended)return;flash=.12;flashC=c;sndC(c);
      if(held){if(held.c!==c){failHeld('✖ 打錯了',1);return;}held.got++;A.hit(5,[hx,hy-30]);if(held.got>=held.need){const n=held;held=null;n.done=true;const pt=(n.q?20:10)*(n.big?2:1);A.hit(pt,[hx,hy-40]);judge=`${n.q?'良':'可'}！×${n.need}`;jt=.6;}return;}
      let best=null,bd=1e9;notes.forEach(n=>{if(n.done)return;const dt=(n.x-hx)/v;if(Math.abs(dt)<okW&&Math.abs(dt)<bd){bd=Math.abs(dt);best=n;}});
      if(!best){A.miss(0,[hx,hy]);judge='✖ 空打（不扣分）';jt=.4;return;}if(best.c!==c){best.done=true;A.miss(5,[best.x,hy]);judge='✖ 打錯了';jt=.6;return;}
      best.q=bd<perW;best.got=1;
      if(best.need>1){held=best;best.x=hx;best.dead=t+.18*best.need+.25;judge=`連打！`;jt=.3;return;}
      best.done=true;const pt=(best.q?20:10)*(best.big?2:1);A.hit(pt,[hx,hy-30]);judge=best.q?'良！':'可';jt=.5;};
    A.useB=true;IN.useB=true;
    A.onKey=(k,dn)=>{if(!dn)return;if(['left','up','right','down'].includes(k))press('d');else if(k==='a')press('k');else if(k==='b')press('y');};
    A.onTick=(dt)=>{t+=dt;if(dt>0){gen();for(const st of steps)if(!st.pl&&st.T<=t+.06){st.pl=1;playStep(st,Math.max(0,st.T-t));}while(steps.length&&steps[0].pl&&steps[0].T<t-1)steps.shift();}
      notes.forEach(n=>{if(n!==held)n.x-=v*dt;});if(held){if(t>held.dead)failHeld('⏰ 太慢了');else if(notes.some(n=>n!==held&&!n.done&&(n.x-hx)/v<okW))failHeld('✖ 下一個來了');}for(let i=notes.length-1;i>=0;i--){const n=notes[i];if(!n.done&&n!==held&&(hx-n.x)/v>okW){n.done=true;A.miss(0,[hx,hy]);judge='漏掉了';jt=.5;}if(n.x<-30)notes.splice(i,1);}
      if(flash>0)flash-=dt;if(jt>0)jt-=dt;
      x.fillStyle='#3b2a1e';x.fillRect(0,0,W,Hh);x.fillStyle='#5a4130';x.fillRect(0,hy-38,W,76);
      x.strokeStyle='#f3e2c0';x.lineWidth=4;x.beginPath();x.arc(hx,hy,32,0,7);x.stroke();x.strokeStyle='rgba(243,226,192,.45)';x.lineWidth=2;x.beginPath();x.arc(hx,hy,24,0,7);x.stroke();
      if(flash>0){x.fillStyle=flashC==='d'?'rgba(224,71,59,.55)':flashC==='k'?'rgba(58,142,216,.55)':'rgba(242,183,5,.6)';x.beginPath();x.arc(hx,hy,34,0,7);x.fill();}
      notes.forEach(n=>{if(n.done)return;const r=(n.big?28:20)+(n.need>1?3:0);x.fillStyle=CL[n.c].fill;x.beginPath();x.arc(n.x,hy,r,0,7);x.fill();x.strokeStyle=n===held?'#ffd34d':'#fff';x.lineWidth=n===held?5:3;x.stroke();x.fillStyle='#fff';x.font=`900 ${n.big?24:20}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=3;const lab=String(n===held?n.need-n.got:n.need);x.strokeText(lab,n.x,hy+1);x.fillText(lab,n.x,hy+1);if(n===held){const f=Math.max(0,(n.dead-t)/(.18*n.need+.25));x.strokeStyle='#ffd34d';x.lineWidth=4;x.beginPath();x.arc(hx,hy,r+8,-Math.PI/2,-Math.PI/2+f*Math.PI*2);x.stroke();}});
      x.font='30px serif';x.textAlign='center';x.fillText('🥁',hx,hy+62);
      if(jt>0){x.font='bold 22px sans-serif';x.fillStyle=/^(良|可|連打)/.test(judge)?(judge.startsWith('良')?'#ffd34d':'#9fe39f'):'#ff8a80';x.fillText(judge,hx+70,hy-50);}
      if(A.lv>=3&&tempo!==1){x.font='bold 15px sans-serif';x.fillStyle='#ffd34d';x.textAlign='right';x.fillText(tempo>1?'🐇 變快了':'🐢 變慢了',W-10,18);}};}});

/* 29 高山流水（彈琴） */
def({id:'gaoshan',name:'高山流水',icon:'🪕',bg:'paper',kind:'score',limit:()=>35,par:[220,260,300],cat:'react',
  mean:'伯牙彈琴，鍾子期聽出「巍巍乎若高山，洋洋乎若流水」。比喻知音難遇，也形容樂曲高妙。',
  desc:'山間落花順著溪水飄下，飄到古琴弦上時撥那一根弦！每撥中一次就彈出古曲的下一個音；速度忽快忽慢，曲子也會跟著換成慢板、中板、快板。',
  how:lv=>`落花飄到下方${cY('古琴')}的位置時，撥那一根弦：宮（古琴）、商（琵琶）、角（竹笛）、徵（編鐘），四種樂器聲音都不一樣（點那一排，或按 ${cK('⬅️ ➡️ G H')}：左手方向鍵、右手 G／H；手把 ⬅️ ➡️ Ⓐ Ⓑ）。剛好 ${cG('+15')}、差一點 ${cG('+10')}、${cY('🌼 金花')} ${cG('+30')}、${cY('⭐ 流星')}會${cK('很快衝下來')}，撥到 ${cG('+40')}（沒撥到不扣分）；撥空 ${cR('-5')}、漏掉 ${cR('-10')}。${cK('溪水忽快忽慢')}，看準時機！${lv>=3?'有時會'+cR('兩朵花同時')+'飄下！':''}`,
  tip:lv=>'🪕 落花飄到古琴時撥弦',
  legend:lv=>[['剛好','+15'],['差一點','+10'],['🌼 金花','+30'],['⭐ 流星（很快）','+40'],['撥空','-5'],['漏掉','-10']],
  init(A){const W=320,Hh=580,C=4,cw=W/C,th=64,hy=Hh-78,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','right','a','b'],{aLabel:'角 G',bLabel:'徵 H'});
    const LC=['#2f7fd4','#e07b1a','#2e9e5b','#8e44ad'],LRGB=['47,127,212','224,123,26','46,158,91','142,68,173'];
    try{const bb=H.f.querySelectorAll('button');['宮 ⬅️','商 ➡️','角 G','徵 H'].forEach((tx,c)=>{if(!bb[c])return;bb[c].textContent=tx;bb[c].style.background=LC[c];bb[c].style.borderColor='rgba(0,0,0,.28)';bb[c].style.color='#fff';});}catch(e){}
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=Hh;{const b=bgc.getContext('2d');const gr=b.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#f4ead3');gr.addColorStop(1,'#e6d6b0');b.fillStyle=gr;b.fillRect(0,0,W,Hh);
      const mt=(base,amp,col,ph)=>{b.fillStyle=col;b.beginPath();b.moveTo(0,Hh);for(let xx=0;xx<=W;xx+=6)b.lineTo(xx,base-Math.abs(Math.sin(xx/55+ph))*amp-Math.sin(xx/17+ph)*5);b.lineTo(W,Hh);b.fill();};
      mt(160,110,'rgba(110,110,105,.22)',1.3);mt(220,90,'rgba(80,85,80,.28)',2.6);mt(290,60,'rgba(60,70,62,.32)',.4);
      b.fillStyle='rgba(150,190,205,.35)';b.beginPath();b.moveTo(W*.62,120);b.quadraticCurveTo(W*.5,260,W*.2,Hh);b.lineTo(W*.55,Hh);b.quadraticCurveTo(W*.62,260,W*.7,120);b.fill();
      b.font='bold 20px serif';b.fillStyle='rgba(139,30,30,.7)';b.fillText('高山',14,40);b.fillText('流水',14,64);b.strokeStyle='rgba(139,30,30,.7)';b.lineWidth=2;b.strokeRect(10,22,48,50);
      b.font='26px serif';b.fillText('🌲',W-54,150);b.fillText('🌲',W-34,170);b.fillText('🛖',24,250);}
    /* 古曲譜：一格＝八分音符；「-」延長、「.」休止。每個音符就是一朵落花，落到古琴弦上剛好對上拍子 */
    const TUNES={slow:[['慢板','〈山居吟〉','E5 - G5 A5 G5 - E5 D5 C5 - D5 E5 G5 - - . E5 D5 C5 A4 C5 - D5 . E5 - D5 E5 G5 A5 C6 - A5 G5 E5 G5 E5 - D5 C5 D5 - C5 - A4 - - .'],['慢板','〈松風〉','A4 - C5 D5 E5 - D5 C5 A4 - G4 A4 C5 - - . D5 C5 A4 G4 E4 - G4 . A4 C5 D5 E5 G5 - E5 D5 C5 - D5 E5 D5 C5 A4 G4 A4 - - - . . . .']],
      mid:[['中板','〈茉莉花〉（民歌）','E5 - E5 G5 A5 C6 C6 A5 G5 - G5 A5 G5 - - . E5 - E5 G5 A5 C6 C6 A5 G5 - G5 A5 G5 - - . G5 - G5 - G5 E5 G5 A5 A5 - G5 - - - . . E5 - D5 E5 G5 E5 D5 C5 C5 - D5 C5 C5 - - .'],['中板','〈流水行〉','C5 D5 E5 - G5 A5 G5 E5 G5 A5 C6 - A5 G5 E5 . D5 E5 G5 E5 D5 C5 D5 - E5 G5 A5 G5 E5 D5 C5 . A4 C5 D5 - C5 - - .']],
      fast:[['快板','〈踏歌行〉','G5 A5 G5 E5 D5 E5 G5 . A5 C6 A5 G5 A5 G5 E5 . D5 C5 D5 E5 G5 E5 D5 . C5 A4 C5 D5 E5 G5 A5 . G5 E5 D5 C5 D5 - C5 .'],['快板','〈飛泉〉','C6 A5 G5 A5 C6 D6 C6 . A5 G5 E5 G5 A5 G5 E5 . D5 E5 G5 A5 C6 A5 G5 . E5 D5 C5 D5 E5 G5 E5 . D5 C5 C5 - - . . .']]};
    const BPM={slow:66,mid:84,fast:104},BASS={slow:['A2','E3','C3','G2'],mid:['C3','G2','A2','G2'],fast:['C3','C3','G2','A2']};
    Object.values(TUNES).forEach(L=>L.forEach(tn=>{tn.toks=tn[2].split(' ');const ps=[...new Set(tn.toks.filter(k=>k!=='-'&&k!=='.'))].sort((p,q)=>hz(p)-hz(q));tn.col=k=>Math.min(C-1,Math.floor(ps.indexOf(k)*C/ps.length));}));
    const clsOf=vv=>vv<205?'slow':vv<275?'mid':'fast';
    let t=0,v=[170,190,210][A.lv-1],tv=v,segT=3,spd='',tips=[],flash=[0,0,0,0],tune=null,tuneTip=0;
    const tiles=[];const range=[[150,250],[160,330],[170,390]][A.lv-1];
    const INS=[f=>{snd(f/2,.7,'triangle',.13,0,f/2*.985);snd(f,.45,'sine',.05);snd(f*1.5,.25,'sine',.02);},
      f=>{snd(f,.16,'sawtooth',.05);snd(f,.22,'triangle',.08,.07);snd(f,.18,'triangle',.06,.13);snd(f*2,.1,'triangle',.03,.07);},
      f=>{snd(f*2*.94,.42,'sine',.09,0,f*2);snd(f*2,.36,'sine',.035,.06);snd(f*4,.2,'sine',.012,.06);},
      f=>{snd(f,1.1,'sine',.11);snd(f*2.76,.55,'sine',.045);snd(f*5.4,.25,'sine',.02);snd(f*.5,.8,'sine',.04);}];
    /* 排譜：提前排好接下來幾秒的每一格 */
    const steps=[];let genT=1.4,gi=0,gTune=null,gCls='',stepI=0;
    const DIST=hy+th/2,look=()=>DIST/Math.min(v,140)+.8;
    const gen=()=>{while(genT<t+look()){const c=clsOf(tv);if(!gTune||(c!==gCls&&gi%8===0)){gCls=c;const L=TUNES[c];gTune=L[Math.floor(A.R()*L.length)];gi=0;}
      const toks=gTune.toks,tok=toks[gi%toks.length],sd=60/BPM[gCls]/2;let dur=sd,k=1;while(toks[(gi+k)%toks.length]==='-'&&k<8){dur+=sd;k++;}
      const st={T:genT,tok,dur,i:stepI,tune:gTune,cls:gCls,sd};
      if(tok!=='.'&&tok!=='-'){st.f=hz(tok);st.col=gTune.col(tok);st.star=A.R()<[.05,.07,.09][A.lv-1];st.gold=!st.star&&A.lv>=2&&A.R()<.12;st.chord=A.lv>=3&&!st.star&&A.R()<.15;}
      steps.push(st);genT+=sd;gi++;stepI++;}};
    const playStep=(st,w)=>{const B=BASS[st.cls],q=st.i%8;
      if(q===0||q===4)snd(hz(B[(st.i>>3)%B.length])*(q===4?1.5:1),.6,'triangle',.075,w);else if(q===2||q===6)snd(hz(B[(st.i>>3)%B.length])*2,.25,'triangle',.025,w);
      if(q===0)snd(1180,.06,'sine',.06,w);else if(q===4)snd(820,.06,'sine',.05,w);if(st.cls==='fast'&&q%2)snd(1500,.03,'sine',.022,w);
      if(st.f){snd(st.f,Math.min(1.2,st.dur*1.1),'sine',.034,w);snd(st.f*2,Math.min(.6,st.dur*.7),'sine',.008,w);}
      if(tune!==st.tune){tune=st.tune;tuneTip=2.4;}};
    const tap=c=>{if(A.ended)return;flash[c]=.15;let best=null,bd=1e9;tiles.forEach(tl=>{if(tl.done||tl.c!==c)return;const d=Math.abs(tl.y+th/2-hy);if(d<th*.85&&d<bd){bd=d;best=tl;}});
      if(!best){A.miss(5,[c*cw+cw/2,hy]);snd(180,.06,'square',.04);return;}
      best.done=true;INS[c](best.f);tips.push({x:c*cw+cw/2,y:hy-62,txt:['🎵琴','🎵琵琶','🎵笛','🔔鐘'][c],a:.5,n:1});
      if(best.star){A.hit(40,[c*cw+cw/2,hy-20]);tips.push({x:c*cw+cw/2,y:hy-34,txt:'⭐ 流星！',a:.7});snd(1568,.15,'sine',.06);snd(2093,.2,'sine',.05,.08);return;}const pt=best.gold?30:bd<th*.35?15:10;A.hit(pt,[c*cw+cw/2,hy-20]);tips.push({x:c*cw+cw/2,y:hy-30,txt:bd<th*.35?'剛好！':'不錯',a:.6});};
    cv.addEventListener('pointerdown',e=>{e.preventDefault();const [px]=cvPos(cv,e);tap(Math.max(0,Math.min(C-1,Math.floor(px/cw))));});
    A.onKey=(k,dn)=>{if(!dn)return;const c={left:0,right:1,a:2,b:3}[k];if(c!=null)tap(c);};A.useB=true;IN.useB=true;
    A.onTick=(dt)=>{t+=dt;segT-=dt;if(segT<=0){segT=3+A.R()*3;const old=tv;tv=range[0]+A.R()*(range[1]-range[0])+t*2;spd=tv>old+30?'🐇 變快了！':tv<old-30?'🐢 變慢了':'';}
      v+=(tv-v)*Math.min(1,dt*1.5);if(tuneTip>0)tuneTip-=dt;
      if(dt>0){gen();for(let i=0;i<steps.length;i++){const st=steps[i];
        if(st.f&&!st.sp){const spd2=v*(st.star?2.6:1);if(st.T-t<=DIST/spd2){st.sp=1;tiles.push({c:st.col,at:st.T,v:spd2,f:st.f,star:st.star,gold:st.gold,done:false,y:-th});
          if(st.chord){const c2=(st.col+1+Math.floor(A.R()*3))%C;tiles.push({c:c2,at:st.T,v:spd2,f:st.f*.75,gold:false,done:false,y:-th});}}}
        if(!st.pl&&st.T<=t+.06){st.pl=1;playStep(st,Math.max(0,st.T-t));}}
        while(steps.length&&steps[0].pl&&(!steps[0].f||steps[0].sp)&&steps[0].T<t-1)steps.shift();}
      tiles.forEach(tl=>{tl.y=hy-th/2-(tl.at-t)*tl.v;});for(let i=tiles.length-1;i>=0;i--){const tl=tiles[i];if(!tl.done&&tl.y+th/2-hy>th*.85){tl.done=true;if(!tl.star)A.miss(10,[tl.c*cw+cw/2,hy]);}if(tl.y>Hh+10)tiles.splice(i,1);}
      for(let c=0;c<C;c++)if(flash[c]>0)flash[c]-=dt;
      x.drawImage(bgc,0,0);const flow=(t*v*.35)%40;
      x.strokeStyle='rgba(120,160,180,.35)';x.lineWidth=2;for(let k=0;k<6;k++){const yy=(k*80+flow*2)%Hh;x.beginPath();x.moveTo(10,yy);x.quadraticCurveTo(W/2,yy+18,W-10,yy+4);x.stroke();}
      for(let c=0;c<C;c++){const sx=c*cw+cw/2,amp=flash[c]>0?flash[c]*30:0;x.strokeStyle=flash[c]>0?'#f0b429':'rgba(60,40,25,.55)';x.lineWidth=flash[c]>0?3:1.5;x.beginPath();for(let yy=0;yy<=hy+20;yy+=8){const xx=sx+Math.sin(yy/9+t*60)*amp;yy?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}
      for(let c=0;c<C;c++){x.fillStyle=`rgba(${LRGB[c]},.09)`;x.fillRect(c*cw,0,cw,hy-18);}
      x.fillStyle='#4a2c1a';x.beginPath();x.moveTo(4,hy-16);x.quadraticCurveTo(W/2,hy-30,W-4,hy-16);x.lineTo(W-10,hy+18);x.quadraticCurveTo(W/2,hy+26,10,hy+18);x.closePath();x.fill();
      {const pulse=.6+.4*Math.sin(t*6);x.fillStyle=`rgba(255,214,90,${.22+.12*pulse})`;x.fillRect(0,hy-th*.35,W,th*.7);
        x.save();x.shadowColor='#ffd34d';x.shadowBlur=16;x.strokeStyle='#ffe27a';x.lineWidth=5;x.beginPath();x.moveTo(0,hy);x.lineTo(W,hy);x.stroke();x.restore();
        for(let c=0;c<C;c++){const cx=c*cw+cw/2;let near=1e9;tiles.forEach(tl=>{if(!tl.done&&tl.c===c)near=Math.min(near,Math.abs(tl.y+th/2-hy));});const on=near<th*.85,perfect=near<th*.35;
          x.save();x.fillStyle=`rgba(${LRGB[c]},.14)`;x.beginPath();x.arc(cx,hy,28,0,7);x.fill();
          if(on){x.shadowColor=perfect?'#fff3a0':LC[c];x.shadowBlur=perfect?26:14;x.fillStyle=perfect?'rgba(255,240,150,.85)':`rgba(${LRGB[c]},.42)`;x.beginPath();x.arc(cx,hy,28,0,7);x.fill();}
          x.strokeStyle=on?'#fff':LC[c];x.lineWidth=on?5:4;x.setLineDash(on?[]:[7,5]);x.beginPath();x.arc(cx,hy,28,0,7);x.stroke();x.restore();}}
      x.fillStyle='#e8d29a';for(let k=0;k<13;k++){x.beginPath();x.arc(16+k*(W-32)/12,hy-10,2.4,0,7);x.fill();}
      x.strokeStyle='#d8c08a';x.lineWidth=1;for(let c=0;c<C;c++){x.beginPath();x.moveTo(c*cw+cw/2,hy-18);x.lineTo(c*cw+cw/2,hy+20);x.stroke();}
      x.textAlign='center';x.textBaseline='middle';
      tiles.forEach(tl=>{if(tl.done)return;const cx=tl.c*cw+cw/2,cy=tl.y+th/2,rot=Math.sin(t*2+tl.c)*.4;if(tl.star){const gr=x.createLinearGradient(cx,cy-110,cx,cy);gr.addColorStop(0,'rgba(255,230,120,0)');gr.addColorStop(1,'rgba(255,230,120,.75)');x.fillStyle=gr;x.fillRect(cx-9,cy-110,18,110);x.save();x.translate(cx,cy);x.rotate(t*8);x.shadowColor='#ffd54f';x.shadowBlur=22;x.font='34px serif';x.fillText('⭐',0,0);x.restore();return;}x.save();x.translate(cx,cy);x.rotate(rot);
        x.fillStyle=tl.gold?'rgba(240,180,41,.28)':'rgba(255,255,255,.55)';x.beginPath();x.arc(0,0,30,0,7);x.fill();x.font=tl.gold?'40px serif':'36px serif';x.fillText(tl.gold?'🌼':(tl.c%2?'🍃':'🌸'),0,1);x.restore();});
      if(tune){x.save();x.textAlign='left';x.textBaseline='top';x.font='bold 13px serif';const tx=`🎼 ${tune[0]}${tune[1]}`;x.fillStyle='rgba(255,250,235,.85)';const tw=x.measureText(tx).width;if(x.roundRect){x.beginPath();x.roundRect(6,80,tw+12,21,9);x.fill();}x.fillStyle=tuneTip>0?'#b3261e':'#6b4226';x.fillText(tx,12,84);x.restore();}
      ['宮','商','角','徵'].forEach((k,c)=>{const cx=c*cw+cw/2;x.fillStyle=LC[c];const bw=cw-10;if(x.roundRect){x.beginPath();x.roundRect(cx-bw/2,hy+28,bw,24,8);x.fill();}else x.fillRect(cx-bw/2,hy+28,bw,24);
        x.font='bold 15px serif';x.fillStyle='#fff';x.fillText(k+['·琴','·琵','·笛','·鐘'][c],cx,hy+41);
        x.font='bold 17px sans-serif';x.fillStyle=LC[c];x.fillText(['⬅️','➡️','G','H'][c],cx,hy+64);});
      tips=tips.filter(tp=>{tp.a-=dt;tp.y-=30*dt;x.globalAlpha=Math.max(0,tp.a/.6);x.fillStyle=tp.n?'#5a3d1e':tp.bad?'#c62828':'#1f8a4c';x.font='bold 18px serif';x.fillText(tp.txt,tp.x,tp.y);x.globalAlpha=1;return tp.a>0;});
      if(spd){x.fillStyle='#5a3d1e';x.font='bold 16px serif';x.textAlign='right';x.fillText(spd==='🐇 變快了！'?'🌊 水流變急了！':'🍃 水流變緩了',W-8,18);x.textAlign='center';}};}});

/* 30 一擊即中（古風棒球） */
def({id:'yiji',name:'一擊即中',icon:'🏮',bg:'paper',kind:'score',limit:()=>40,par:[220,260,300],cat:'react',
  mean:'一出手就命中目標，比喻做事準確、一次就成功。',
  desc:'宮中蹴鞠場上，書童把蹴鞠拋過來，看準時機用球杖擊出去！',
  how:lv=>`蹴鞠飛到${cY('金色圈')}時，按${cK('空白鍵')}、⬆️（W）或點「揮杖」。抓得剛好是 ${cY('直上青雲')} ${cG('+50')}、稍早稍晚是 ${cG('擊中 +20')}、差太多是偏出 ${cG('+0')}；揮空或沒揮 ${cR('-5')}，連續三次落空 ${cR('-15')}。${lv>=2?cK('會拋慢球和旋轉球')+'！':''}${lv>=3?cR('疾球')+'飛很快，要更早出杖！':''}`,
  tip:lv=>'🏮 蹴鞠到金色圈時揮杖',
  legend:lv=>[['直上青雲','+50'],['擊中','+20'],['揮空／沒揮','-5'],['三次落空','-15']],
  init(A){const W=360,Hh=420,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);
    const bt=mk('button','width:360px;margin-top:8px;font-size:26px;padding:14px 0;border-radius:18px;border:3px solid #8b5a2b;background:#c0392b;color:#fff;font-weight:900','🎋 揮杖！');A.stage.appendChild(bt);const pid=(typeof CHARS!=='undefined'&&CHARS.length)?pickR(CHARS.filter(c=>!c.hidden&&c.id!==A.char),A.R).id:null,pim=avImg(pid);
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh;const b=bg.getContext('2d');
    let g=b.createLinearGradient(0,0,0,170);g.addColorStop(0,'#f6d9a8');g.addColorStop(1,'#f9ecd0');b.fillStyle=g;b.fillRect(0,0,W,170);
    b.fillStyle='#a8322b';b.fillRect(0,96,W,64);b.fillStyle='#3d3a40';b.beginPath();b.moveTo(-10,100);b.quadraticCurveTo(W/2,62,W+10,100);b.lineTo(W+10,112);b.quadraticCurveTo(W/2,76,-10,112);b.fill();
    b.fillStyle='#e9c46a';for(let i=0;i<6;i++){b.fillRect(20+i*62,118,22,30);}b.font='22px serif';b.textAlign='center';b.fillText('🏮',40,92);b.fillText('🏮',W-40,92);b.font='bold 16px serif';b.fillStyle='#fff3c4';b.fillText('蹴 鞠 場',W/2,140);
    g=b.createLinearGradient(0,160,0,Hh);g.addColorStop(0,'#cdb58a');g.addColorStop(1,'#a8895a');b.fillStyle=g;b.fillRect(0,160,W,Hh-160);
    b.strokeStyle='rgba(90,60,30,.25)';b.lineWidth=1;for(let yy=170;yy<Hh;yy+=22){b.beginPath();b.moveTo(0,yy);b.lineTo(W,yy);b.stroke();for(let xx=(yy/22%2)*20;xx<W;xx+=40){b.beginPath();b.moveTo(xx,yy);b.lineTo(xx,yy+22);b.stroke();}}
    b.fillStyle='rgba(255,255,255,.75)';b.beginPath();b.moveTo(W/2,Hh-40);b.lineTo(W/2-22,Hh-58);b.lineTo(W/2-22,Hh-72);b.lineTo(W/2+22,Hh-72);b.lineTo(W/2+22,Hh-58);b.fill();
    const ju=(cx,cy,r)=>{x.save();x.translate(cx,cy);x.fillStyle='#b5651d';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.strokeStyle='#f3d9a4';x.lineWidth=Math.max(1,r/7);x.beginPath();x.arc(0,0,r,0,7);x.stroke();for(let k=0;k<3;k++){x.rotate(Math.PI/3);x.beginPath();x.moveTo(-r,0);x.quadraticCurveTo(0,r*.5,r,0);x.stroke();}x.restore();};
    const sx=W/2,sy=236,tx=W/2,ty=Hh-104;let ball=null,wait=1,swing=0,strikes=0,fly=null,msg='',mt=0,t=0;
    const types=()=>A.lv===1?['n']:A.lv===2?['n','n','s','c']:['n','s','c','f','f'];
    const pitch=()=>{const ty_=pickR(types(),A.R),dur={n:1.15,s:1.6,c:1.25,f:.78}[ty_]*(A.lv===1?1.1:1);ball={p:0,dur,ty:ty_,cx:ty_==='c'?(A.R()<.5?-1:1)*60:0,done:false};msg=ty_==='s'?'🐢 慢球':ty_==='c'?'🌀 旋轉球':ty_==='f'?'⚡ 疾球':'';mt=ty_==='n'?0:.8;};
    const res=(m,pt,c)=>{msg=m;mt=1.1;if(pt>0)A.hit(pt,[tx,ty-40]);else if(pt<0)A.miss(-pt,[tx,ty-40]);};
    const doSwing=()=>{if(A.ended||swing>0)return;swing=.25;snd(300,.06,'triangle',.06);
      if(!ball||ball.done){return;}const d=Math.abs(ball.p-0.96);ball.done=true;
      if(d<.025){fly={x:tx,y:ty,vx:(A.R()-.5)*120,vy:-620,hr:true,t:0};res('🎆 直上青雲！',50);snd(880,.25,'triangle',.1);strikes=0;}
      else if(d<.06){fly={x:tx,y:ty,vx:(A.R()<.5?-1:1)*(160+A.R()*80),vy:-380,t:0};res('✨ 擊中了！',20);snd(660,.15,'triangle',.08);strikes=0;}
      else if(d<.1){fly={x:tx,y:ty,vx:(A.R()<.5?-1:1)*320,vy:-200,t:0};res('↗️ 偏出去了',0);}
      else{strikes++;res(strikes>=3?'😵 三次落空！':`💨 揮空（第 ${strikes} 次）`,strikes>=3?-15:-5);if(strikes>=3)strikes=0;}
      wait=1.1;};
    bt.addEventListener('pointerdown',e=>{e.preventDefault();doSwing();});cv.addEventListener('pointerdown',e=>{e.preventDefault();doSwing();});
    A.onKey=(k,dn)=>{if(dn&&(k==='up'||k==='a'||k==='space'||k==='down'||k==='left'||k==='right'))doSwing();};
    A.onTick=(dt)=>{t+=dt;if(swing>0)swing-=dt;if(mt>0)mt-=dt;
      if(!ball||ball.done){if(fly){fly.t+=dt;fly.x+=fly.vx*dt;fly.y+=fly.vy*dt;fly.vy+=420*dt;if(fly.t>1.4)fly=null;}wait-=dt;if(wait<=0&&!fly){ball=null;pitch();wait=0;}}
      else{ball.p+=dt/ball.dur;if(ball.p>1.1){ball.done=true;strikes++;res(strikes>=3?'😵 三次落空！':`👀 沒揮杖（第 ${strikes} 次）`,strikes>=3?-15:-5);if(strikes>=3)strikes=0;wait=1;}}
      x.drawImage(bg,0,0);x.textAlign='center';x.textBaseline='middle';
      drawAv(x,pim,sx,sy-34,56);x.font='18px serif';x.fillText(ball&&!ball.done&&ball.p<.08?'💨':'',sx+26,sy-30);
      x.strokeStyle='rgba(240,180,41,.9)';x.lineWidth=3;x.beginPath();x.arc(tx,ty-6,26,0,7);x.stroke();
      if(ball&&!ball.done){const p=Math.min(1.1,ball.p),e=p*p*(ball.ty==='f'?1:1),bx=sx+(tx-sx)*p+ball.cx*Math.sin(p*Math.PI),by=sy+(ty-6-sy)*e,r=6+16*p;x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(bx,by+r+4,r*.9,r*.3,0,0,7);x.fill();ju(bx,by,r);}
      if(fly){ju(fly.x,fly.y,fly.hr?12:10);if(fly.hr){x.font='22px serif';x.fillText('✨',fly.x+16,fly.y+14);}}
      drawAv(x,A.img,tx-46,ty+6,58);x.save();x.translate(tx-30,ty+10);x.rotate(swing>0?(-1.6+(.25-swing)*10):-.6);x.strokeStyle='#6b3f1f';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(0,-50);x.quadraticCurveTo(0,-62,10,-64);x.stroke();x.fillStyle='#c0392b';x.beginPath();x.arc(0,4,4,0,7);x.fill();x.fillRect(-1.5,4,3,10);x.restore();
      x.fillStyle='rgba(60,40,20,.75)';x.fillRect(8,Hh-30,96,22);x.fillStyle='#fff';x.font='bold 13px sans-serif';x.fillText(`落空 ${'●'.repeat(strikes)}${'○'.repeat(2-Math.min(2,strikes))}`,56,Hh-19);
      if(mt>0&&msg){x.font='bold 22px sans-serif';x.fillStyle='#8b1e1e';x.strokeStyle='#fff';x.lineWidth=4;x.strokeText(msg,W/2,300);x.fillText(msg,W/2,300);}};}});

/* 31 說文解字（拼字） */
const SWJZ=[
['明','lr',['日','月'],'ㄇㄧㄥˊ','日月相照，光亮'],['好','lr',['女','子'],'ㄏㄠˇ','美好、良善'],['休','lr',['亻','木'],'ㄒㄧㄡ','人靠在樹旁，表示休息'],['林','lr',['木','木'],'ㄌㄧㄣˊ','樹木成片'],
['江','lr',['氵','工'],'ㄐㄧㄤ','大河，古代專指長江'],['鳴','lr',['口','鳥'],'ㄇㄧㄥˊ','鳥叫'],['仙','lr',['亻','山'],'ㄒㄧㄢ','住在山上修行的人'],['信','lr',['亻','言'],'ㄒㄧㄣˋ','人說的話要算數，誠實'],
['炎','tb',['火','火'],'ㄧㄢˊ','火光很盛、很熱'],['思','tb',['田','心'],'ㄙ','用心思考'],['男','tb',['田','力'],'ㄋㄢˊ','在田裡出力的人'],['尖','tb',['小','大'],'ㄐㄧㄢ','上小下大，末端銳利'],
['岩','tb',['山','石'],'ㄧㄢˊ','山上的大石'],['字','tb',['宀','子'],'ㄗˋ','文字'],['安','tb',['宀','女'],'ㄢ','平安、安定'],['想','tb',['相','心'],'ㄒㄧㄤˇ','思考、想念'],
['問','out',['門','口'],'ㄨㄣˋ','詢問'],['國','out',['囗','或'],'ㄍㄨㄛˊ','國家'],['困','out',['囗','木'],'ㄎㄨㄣˋ','樹被圍住，比喻受困'],['囚','out',['囗','人'],'ㄑㄧㄡˊ','人被關住'],['閃','out',['門','人'],'ㄕㄢˇ','人在門中一閃而過'],
['謝','lmr',['言','身','寸'],'ㄒㄧㄝˋ','感謝'],['湖','lmr',['氵','古','月'],'ㄏㄨˊ','陸地上的大片水域'],['街','lmr',['彳','圭','亍'],'ㄐㄧㄝ','城中的大路'],['解','lmr',['角','刀','牛'],'ㄐㄧㄝˇ','用刀剖開牛角，分解'],
['意','tmb',['立','日','心'],'ㄧˋ','心意、想法'],['草','tmb',['艹','日','十'],'ㄘㄠˇ','草本植物']];
const SWJZ_SIM={'日':['曰','目','白'],'月':['用','肉','丹'],'女':['如','母'],'子':['孑','了','字'],'亻':['彳','人','入'],'木':['禾','未','本'],'氵':['冫','水','川'],'工':['土','干','士'],'口':['囗','日','回'],'鳥':['烏','馬','島'],'山':['出','凶'],'言':['音','信','訁'],'火':['大','灭','水'],'田':['由','甲','申'],'心':['必','忄','小'],'力':['刀','九','乃'],'小':['少','尖'],'大':['太','犬','天'],'石':['右','古'],'宀':['冖','穴','广'],'相':['想','柏'],'門':['鬥','問'],'囗':['口','冂'],'或':['戒','咸'],'人':['入','八','亻'],'身':['射','耳'],'寸':['才','丁','于'],'古':['舌','石','吉'],'彳':['亻','行'],'圭':['土','佳'],'亍':['于','丁'],'角':['用','魚'],'刀':['力','刁','刃'],'牛':['午','生','半'],'立':['辛','音','位'],'艹':['卄','竹'],'十':['千','干','土']};
def({id:'shuowen',name:'說文解字',icon:'🔣',bg:'paper',kind:'score',limit:()=>50,par:[180,220,260],cat:'puzzle',
  mean:'東漢許慎所著的字書，分析字形、解說字義；也指解說字的結構與意思。',
  desc:'字被拆成好幾塊！依照位置把部件放回去，拼成一個字（困難還要拼出兩個字的詞）。',
  how:lv=>`依照框框的位置（${cK('先左後右、先上後下、先外後內')}），點下方的部件放進去。放對一塊 ${cG('+5')}、拼出一個字 ${cG('+25')}、${cY('⭐ 金色')}再加倍；放錯 ${cR('-5')}。${lv===1?'上方有'+cY('字義提示')+'。':''}${lv===2?'會有'+cK('三塊部件')+'的字，也會混進'+cR('長得很像的部件')+'！':''}${lv>=3?'會出現'+cK('三、四塊組成的字')+'，還有'+cR('兩個字的詞語')+'要一起拼！':''}拼好會顯示${cK('字音和字義')}。`,
  tip:lv=>'🔣 依位置點部件，拼回字',
  legend:lv=>[['放對一塊','+5'],['拼出一字','+25'],['⭐ 金色','加倍'],['放錯','-5']],
  init(A){const hint=mk('div','font-size:17px;font-weight:700;min-height:1.6em;text-align:center;color:#6b4423');const row=mk('div','display:flex;gap:10px;justify-content:center');
    const info=mk('div','min-height:3.4em;font-size:15px;text-align:center;line-height:1.45;color:#4a3520;width:340px');const g=mk('div','display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:340px');A.stage.append(hint,row,info,g);
    const BY=Object.fromEntries(SWJZ.map(c=>[c[0],c]));const words=SWJZ_W.filter(w=>[...w].every(ch=>BY[ch]));
    const layout={lr:[[0,0,.5,1],[.5,0,.5,1]],tb:[[0,0,1,.5],[0,.5,1,.5]],lmr:[[0,0,.33,1],[.33,0,.34,1],[.67,0,.33,1]],tmb:[[0,0,1,.33],[0,.33,1,.34],[0,.67,1,.33]],out:[[0,0,1,1],[.28,.3,.44,.5]],tlr:[[.25,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]]};
    const LN={lr:'左右',tb:'上下',lmr:'左中右',tmb:'上中下',out:'外包內',tlr:'上一下二'};
    let tg=[],ti=0,k=0,gold=false,used=[],boxes=[],busy=false;
    const pool=()=>SWJZ.filter(c=>A.lv===1?c[2].length===2&&c[1]!=='out':A.lv===2?c[1]!=='tlr':c[2].length>=3||c[1]==='out');
    const round=()=>{if(A.ended)return;busy=false;ti=0;k=0;gold=A.R()<.2;info.innerHTML='';
      if(A.lv>=3&&words.length&&A.R()<.45){const wp=words.filter(w=>!used.includes(w));const w=pickR(wp.length?wp:words,A.R);used.push(w);tg=[...w].map(ch=>BY[ch]);}
      else{const p=pool().filter(c=>!used.includes(c[0]));const c=pickR(p.length?p:pool(),A.R);used.push(c[0]);tg=[c];}
      const one=tg.length===1,c0=tg[0];hint.innerHTML=(gold?'⭐ ':'')+(one?(A.lv<3?`${LN[c0[1]]}結構・`:'')+(A.lv===1?`提示：${c0[4]}`:'拼出一個字'):`🀄 拼出兩個字的詞語（${tg.map(c=>LN[c[1]]).join('＋')}）`);
      row.innerHTML='';const sz=one?190:150;boxes=tg.map((c,bi)=>{const box=mk('div',`position:relative;width:${sz}px;height:${sz}px;border:3px solid ${gold?'#f0b429':'#c9a66b'};border-radius:14px;background:#fffdf7`);
        const slots=layout[c[1]].map(([l,t,w,h],i)=>{const isOut=c[1]==='out'&&i===0;const s=mk('div',`position:absolute;left:${l*100}%;top:${t*100}%;width:${w*100}%;height:${h*100}%;box-sizing:border-box;border:2px dashed #d9c39a;display:flex;align-items:${isOut?'flex-start':'center'};justify-content:${isOut?'flex-start':'center'};padding:${isOut?'4px':'0'};font-size:${isOut?16:(sz>160?44:34)}px;font-weight:900;color:#c9a66b;${c[1]==='out'&&i===1?'background:#fffdf7':''}`,(tg.length>1?(bi+1)+'-':'')+(i+1));box.appendChild(s);return s;});
        row.appendChild(box);return {box,slots,c};});
      const need=tg.flatMap(c=>c[2]);const nd=[2,4,5][A.lv-1]+(tg.length>1?1:0),dec=[];need.forEach(pt=>(SWJZ_SIM[pt]||[]).forEach(d=>{if(!need.includes(d)&&!dec.includes(d))dec.push(d);}));
      if(dec.length<nd){const allp=[...new Set(SWJZ.flatMap(c=>c[2]))].filter(x=>!need.includes(x));while(dec.length<nd&&allp.length)dec.push(allp.splice(Math.floor(A.R()*allp.length),1)[0]);}
      const tiles=shuffleR(need.map(c=>({c})).concat(shuffleR(dec,A.R).slice(0,nd).map(c=>({c}))),A.R);
      g.innerHTML='';tiles.forEach(tl=>{const cc=cell(tl.c,'26px');cc.style.fontWeight='900';cc.style.fontFamily="'LXGW WenKai TC','Kaiti TC','BiauKai',serif";if(A.lv===1&&tl.c===tg[0][2][0])cc.classList.add('gold');
        cc.onclick=()=>{if(A.ended||cc.dataset.ok||busy)return;const cur=tg[ti];if(cur[2][k]===tl.c){cc.dataset.ok=1;cc.style.visibility='hidden';const B=boxes[ti],s=B.slots[k];s.textContent=tl.c;s.style.color='#3b2a1e';s.style.borderStyle='solid';
            if(cur[1]==='out'&&k===0){s.style.fontSize=(B.box.offsetWidth*.75|0)+'px';s.style.alignItems='center';s.style.justifyContent='center';s.style.padding='0';s.style.opacity='.9';}
            k++;A.hit(5,cc);snd(600+k*80,.05,'triangle',.05);
            if(k===cur[2].length){B.box.innerHTML=`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:${B.box.offsetWidth*.68|0}px;font-weight:900;font-family:'LXGW WenKai TC','Kaiti TC','BiauKai',serif;color:${gold?'#c98a00':'#3b2a1e'}">${cur[0]}</div>`;A.hit(gold?50:25,B.box);ti++;k=0;
              if(ti===tg.length){busy=true;info.innerHTML=tg.map(c=>`<b style="font-size:20px">${c[0]}</b> ${c[3]}：${c[4]}`).join('<br>');A.after(tg.length>1?2000:1500,round);}}}
          else{A.miss(5,cc);flashBad(cc);}};g.appendChild(cc);});};
    round();}});

/* 32 咬文嚼字（認識罕見字） */
const RARE=[['魑','ㄔ','山林中的鬼怪','魑魅魍魎'],['魅','ㄇㄟˋ','鬼怪；也指吸引人（魅力）','魑魅魍魎'],['魍','ㄨㄤˇ','水邊、山川的精怪','魑魅魍魎'],['魎','ㄌㄧㄤˇ','水邊、山川的精怪','魑魅魍魎'],
['琴','ㄑㄧㄣˊ','古代的弦樂器，七根弦','琴瑟琵琶'],['瑟','ㄙㄜˋ','古代的弦樂器，比琴大、弦較多','琴瑟琵琶'],['琵','ㄆㄧˊ','琵琶：彈撥樂器','琴瑟琵琶'],['琶','ㄆㄚˊ','琵琶：彈撥樂器','琴瑟琵琶'],
['饕','ㄊㄠ','饕餮：傳說中貪吃的凶獸，比喻貪吃的人','饕餮'],['餮','ㄊㄧㄝˋ','饕餮：傳說中貪吃的凶獸','饕餮'],['魃','ㄅㄚˊ','旱魃：傳說中造成旱災的鬼怪','旱魃'],['龘','ㄉㄚˊ','龍飛翔的樣子','龘'],
['靐','ㄅㄧㄥˋ','雷聲','靐'],['犇','ㄅㄣ','同「奔」，牛群奔跑','犇'],['淼','ㄇㄧㄠˇ','水勢浩大','淼'],['焱','ㄧㄢˋ','火花、火焰','焱'],['垚','ㄧㄠˊ','山很高','垚'],['骉','ㄅㄧㄠ','眾馬奔騰','骉'],
['鑫','ㄒㄧㄣ','財富興盛（常用於名字、店名）','鑫'],['麤','ㄘㄨ','同「粗」','麤'],['囧','ㄐㄩㄥˇ','光明（今多當作表情符號）','囧'],['蠡','ㄌㄧˇ','瓢；人名，如范蠡','范蠡'],
['耄','ㄇㄠˋ','年老，約八、九十歲','耄耋'],['耋','ㄉㄧㄝˊ','年老，約七、八十歲','耄耋'],['囹','ㄌㄧㄥˊ','囹圄：監獄','囹圄'],['圄','ㄩˇ','囹圄：監獄','囹圄'],
['覬','ㄐㄧˋ','覬覦：希望得到不該得的東西','覬覦'],['覦','ㄩˊ','覬覦：希望得到不該得的東西','覬覦'],['齟','ㄐㄩˇ','齟齬：上下牙齒不合，比喻意見不合','齟齬'],['齬','ㄩˇ','齟齬：比喻意見不合','齟齬'],
['踟','ㄔˊ','踟躕：徘徊不前','踟躕'],['躕','ㄔㄨˊ','踟躕：徘徊不前','踟躕'],['繾','ㄑㄧㄢˇ','繾綣：情意纏綿','繾綣'],['綣','ㄑㄩㄢˇ','繾綣：情意纏綿','繾綣'],
['旮','ㄍㄚ','旮旯：角落','旮旯'],['旯','ㄌㄚˊ','旮旯：角落','旮旯'],['彳','ㄔˋ','小步走','彳亍'],['亍','ㄔㄨˋ','彳亍：慢慢走、走走停停','彳亍'],
['睚','ㄧㄚˊ','睚眥：發怒時瞪眼睛','睚眥必報'],['眥','ㄗˋ','眼眶；睚眥：瞪眼','睚眥必報'],['龕','ㄎㄢ','供奉神佛的小閣子','神龕'],['鬣','ㄌㄧㄝˋ','獸類頸上的長毛','馬鬣'],
['罄','ㄑㄧㄥˋ','用盡','罄竹難書'],['黝','ㄧㄡˇ','青黑色','黝黑'],['狻','ㄙㄨㄢ','狻猊：獅子','狻猊'],['猊','ㄋㄧˊ','狻猊：獅子','狻猊'],['窸','ㄒㄧ','窸窣：細小的摩擦聲','窸窣'],['窣','ㄙㄨ','窸窣：細小的摩擦聲','窸窣']];
def({id:'yaowen',name:'咬文嚼字',icon:'🈷️',bg:'paper',kind:'score',limit:()=>45,par:[160,200,240],cat:'puzzle',
  mean:'過分斟酌字句；也形容仔細推敲文字。',
  desc:'出現罕見的怪字，猜猜它怎麼唸！答完下面會解釋字音和意思。',
  how:lv=>`看大字選出正確的${cK('注音')}（鍵盤 ⬅️⬆️⬇️➡️ 對應四個答案）。答對 ${cG('+20')}、${cY('⭐ 金色字')} ${cG('+40')}；答錯 ${cR('-10')}。答完下方會顯示${cK('字音、意思和常見詞語')}。${lv===1?'上方會給'+cY('詞語提示')+'。':''}${lv>=3?cR('選項的注音會很像')+'！':''}`,
  tip:lv=>'🈷️ 猜猜這個怪字怎麼唸',
  legend:lv=>[['答對','+20'],['⭐ 金色字','+40'],['答錯','-10']],
  init(A){const hint=mk('div','font-size:17px;font-weight:700;min-height:1.5em;text-align:center;color:#6b4423');const big=mk('div',"width:200px;height:170px;display:flex;align-items:center;justify-content:center;font-size:130px;font-weight:900;border:3px solid #c9a66b;border-radius:18px;background:#fffdf7;font-family:'LXGW WenKai TC','Kaiti TC','BiauKai',serif");
    const opts=mk('div','display:grid;grid-template-columns:repeat(2,1fr);gap:8px;width:330px');const info=mk('div','min-height:4.2em;font-size:16px;text-align:center;line-height:1.55;color:#4a3520;width:330px;margin-top:4px');A.stage.append(hint,big,opts,info);
    let cur=null,ch=[],gold=false,used=[],phase='';
    const tones=['','ˊ','ˇ','ˋ'];const toneOf=z=>{const m=z.match(/[ˊˇˋ˙]$/);return m?m[0]:'';},base=z=>z.replace(/[ˊˇˋ˙]$/,'');
    const round=()=>{if(A.ended)return;const p=RARE.filter(r=>!used.includes(r[0]));cur=pickR(p.length?p:RARE,A.R);used.push(cur[0]);gold=A.R()<.2;phase='ask';
      big.textContent=cur[0];big.style.borderColor=gold?'#f0b429':'#c9a66b';big.style.color=gold?'#c98a00':'#2b2320';info.innerHTML='';
      hint.innerHTML=(gold?'⭐ 金色字・':'')+(A.lv===1?(cur[3].length>1?`提示：常見詞「${cur[3].replace(cur[0],'□')}」`:`提示：${cur[2]}`):'這個字怎麼唸？');
      const s=new Set([cur[1]]);const b=base(cur[1]);
      if(A.lv>=2)tones.forEach(tn=>{if(s.size<(A.lv>=3?3:2)&&b+tn!==cur[1])s.add(b+tn);});
      let guard=0;while(s.size<4&&guard++<200){const o=pickR(RARE,A.R)[1];s.add(A.lv>=3&&A.R()<.5?base(o)+toneOf(cur[1]):o);}
      ch=shuffleR([...s].slice(0,4),A.R);opts.innerHTML='';ch.forEach((v,i)=>{const bt=mk('button');bt.className='mgbtn sec';bt.style.fontSize='22px';bt.style.whiteSpace='nowrap';bt.textContent=`${['⬅️','⬆️','⬇️','➡️'][i]} ${v}`;bt.onclick=()=>pickA(i,bt);opts.appendChild(bt);});};
    const pickA=(i,bt)=>{if(phase!=='ask'||A.ended)return;phase='';const ok=ch[i]===cur[1];
      if(ok){A.hit(gold?40:20,bt||big);hint.innerHTML='⭕ 答對了！';}else{A.miss(10,bt||big);flashBad(big);hint.innerHTML=`❌ 正確是 ${cur[1]}`;}
      [...opts.children].forEach((b2,j)=>{if(ch[j]===cur[1])b2.style.background='#c8f0c8';else if(j===i)b2.style.background='#ffd0cc';});
      info.innerHTML=`<b style="font-size:22px">${cur[0]}</b>　<b style="color:#b5442a">${cur[1]}</b><br>${cur[2]}<br>📖 常見：<b>${cur[3]}</b>`;A.after(2300,round);};
    A.onKey=(k,dn)=>{if(!dn)return;const i={left:0,up:1,down:2,right:3}[k];if(i!=null)pickA(i,opts.children[i]);};round();}});


/* 33 一筆一畫（算筆畫） */
const BIHUA=[['口',3],['山',3],['女',3],['弓',3],['水',4],['火',4],['木',4],['日',4],['月',4],['心',4],['王',4],['方',4],['母',5],['生',5],['目',5],['田',5],['石',5],['白',5],['玉',5],['年',6],['竹',6],['米',6],['耳',6],['自',6],['羊',6],['衣',6],
['車',7],['身',7],['言',7],['走',7],['足',7],['雨',8],['金',8],['門',8],['青',8],['長',8],['飛',9],['風',9],['春',9],['秋',9],['美',9],['書',10],['馬',10],['草',10],['魚',11],['鳥',11],['國',11],['鹿',11],
['黃',12],['黑',12],['鼎',13],['鼠',13],['鳳',14],['舞',14],['齒',15],['龍',16],['龜',16],['學',16],['聽',22],['靈',24],['鬱',29]];
def({id:'bihua',name:'一筆一畫',icon:'🖌️',bg:'paper',kind:'score',limit:()=>45,par:[160,200,240],cat:'eye',
  mean:'寫字時每一筆每一畫都很工整，比喻做事認真、一絲不苟。',
  desc:'數一數這個字一共有幾畫，選出正確的筆畫數！',
  how:lv=>`看大字，選出它的${cK('總筆畫數')}（鍵盤 ⬅️⬆️⬇️➡️ 對應四個答案）。${lv===2?'有時會出'+cK('兩個字')+'，要算'+cR('筆畫總和')+'！':lv>=3?'有時會出'+cK('兩到四個字')+'，要算'+cR('筆畫總和')+'！':''}答對 ${cG('+20')}、${cY('⭐ 金色字')} ${cG('+40')}；答錯 ${cR('-10')}。${lv===1?'都是'+cK('筆畫少的字')+'。':lv===2?'筆畫會'+cK('多一點')+'。':cR('會出現二、三十畫的難字')+'，選項也很接近！'}`,
  tip:lv=>'🖌️ 數數看有幾畫',
  legend:lv=>[['答對','+20'],['⭐ 金色字','+40'],['答錯','-10']],
  init(A){const hint=mk('div','font-size:17px;font-weight:700;min-height:1.5em;text-align:center;color:#6b4423');const big=mk('div',"width:200px;height:170px;display:flex;align-items:center;justify-content:center;font-size:130px;font-weight:900;border:3px solid #c9a66b;border-radius:18px;background:#fffdf7;font-family:'LXGW WenKai TC','Kaiti TC','BiauKai',serif");
    const opts=mk('div','display:grid;grid-template-columns:repeat(2,1fr);gap:8px;width:330px');const info=mk('div','min-height:2em;font-size:17px;text-align:center;color:#4a3520;width:330px;margin-top:4px');A.stage.append(hint,big,opts,info);
    let cur=null,ch=[],gold=false,used=[],phase='',multi=null;const pool=()=>BIHUA.filter(b=>A.lv===1?b[1]<=7:A.lv===2?b[1]>=5&&b[1]<=14:b[1]>=9);
    const round=()=>{if(A.ended)return;gold=A.R()<.2;phase='ask';multi=null;
      const BO=A.boost||0;if(A.lv>=2&&A.R()<(A.lv===2?.35:Math.min(.85,.5+BO*.15))){const n=A.lv===2?2:Math.min(4,(A.R()<.5?2:3)+(BO>=1?1:0));const sm=BIHUA.filter(b=>b[1]<=(A.lv===2?9:n>=4?10:14));const pick=shuffleR(sm,A.R).slice(0,n);multi=pick;cur=[pick.map(b=>b[0]).join(''),pick.reduce((a,b)=>a+b[1],0)];}
      else{const p=pool().filter(b=>!used.includes(b[0]));cur=pickR(p.length?p:pool(),A.R);used.push(cur[0]);}
      big.style.fontSize=cur[0].length>3?'58px':cur[0].length>2?'70px':cur[0].length>1?'92px':'130px';big.style.width=cur[0].length>1?'300px':'200px';
      big.textContent=cur[0];big.style.borderColor=gold?'#f0b429':'#c9a66b';big.style.color=gold?'#c98a00':'#2b2320';info.innerHTML='';hint.innerHTML=(gold?'⭐ 金色字・':'')+(multi?`這 ${multi.length} 個字的筆畫${cR('加起來')}共幾畫？`:'這個字共有幾畫？');
      const s=new Set([cur[1]]);const sp=multi?[-3,-2,-1,1,2,3]:A.lv>=3?[-2,-1,1,2]:[-3,-2,-1,1,2,3];let g2=0;while(s.size<4&&g2++<50){const d=cur[1]+pickR(sp,A.R);if(d>0)s.add(d);}
      ch=shuffleR([...s],A.R);opts.innerHTML='';ch.forEach((v,i)=>{const bt=mk('button');bt.className='mgbtn sec';bt.style.fontSize='24px';bt.textContent=`${['⬅️','⬆️','⬇️','➡️'][i]} ${v} 畫`;bt.onclick=()=>pickA(i,bt);opts.appendChild(bt);});};
    const pickA=(i,bt)=>{if(phase!=='ask'||A.ended)return;phase='';const ok=ch[i]===cur[1];
      if(ok){A.hit(gold?40:20,bt||big);hint.innerHTML='⭕ 答對了！';}else{A.miss(10,bt||big);flashBad(big);hint.innerHTML='❌ 再數數看';}
      [...opts.children].forEach((b2,j)=>{if(ch[j]===cur[1])b2.style.background='#c8f0c8';else if(j===i)b2.style.background='#ffd0cc';});
      info.innerHTML=multi?multi.map(b=>`<b style="font-size:20px">${b[0]}</b> ${b[1]}`).join(' ＋ ')+` ＝ <b style="color:#b5442a">${cur[1]}</b> 畫`:`<b style="font-size:22px">${cur[0]}</b>　共 <b style="color:#b5442a">${cur[1]}</b> 畫`;A.after(multi?2000:1500,round);};
    A.onKey=(k,dn)=>{if(!dn)return;const i={left:0,up:1,down:2,right:3}[k];if(i!=null)pickA(i,opts.children[i]);};round();}});

/* ---- 擴充資料：說文解字、咬文嚼字、一筆一畫 ---- */
SWJZ.push(
['秋','lr',['禾','火'],'ㄑㄧㄡ','禾穀成熟的季節'],['和','lr',['禾','口'],'ㄏㄜˊ','和諧、和平'],['知','lr',['矢','口'],'ㄓ','知道、明白'],['河','lr',['氵','可'],'ㄏㄜˊ','河流'],
['海','lr',['氵','每'],'ㄏㄞˇ','大海'],['洗','lr',['氵','先'],'ㄒㄧˇ','用水清洗'],['沙','lr',['氵','少'],'ㄕㄚ','細碎的石粒'],['情','lr',['忄','青'],'ㄑㄧㄥˊ','感情'],
['晴','lr',['日','青'],'ㄑㄧㄥˊ','天氣晴朗'],['清','lr',['氵','青'],'ㄑㄧㄥ','水清澈'],['請','lr',['言','青'],'ㄑㄧㄥˇ','請求、邀請'],['時','lr',['日','寺'],'ㄕˊ','時間'],
['詩','lr',['言','寺'],'ㄕ','詩歌'],['村','lr',['木','寸'],'ㄘㄨㄣ','村莊'],['材','lr',['木','才'],'ㄘㄞˊ','木材、材料'],['地','lr',['土','也'],'ㄉㄧˋ','土地'],
['他','lr',['亻','也'],'ㄊㄚ','指別人'],['池','lr',['氵','也'],'ㄔˊ','水池'],['吹','lr',['口','欠'],'ㄔㄨㄟ','吹氣'],['唱','lr',['口','昌'],'ㄔㄤˋ','唱歌'],
['動','lr',['重','力'],'ㄉㄨㄥˋ','移動、行動'],['功','lr',['工','力'],'ㄍㄨㄥ','功勞'],['粉','lr',['米','分'],'ㄈㄣˇ','細末'],['紅','lr',['糸','工'],'ㄏㄨㄥˊ','紅色'],
['姐','lr',['女','且'],'ㄐㄧㄝˇ','姊姊'],['媽','lr',['女','馬'],'ㄇㄚ','母親'],['鴨','lr',['甲','鳥'],'ㄧㄚ','鴨子'],['鵝','lr',['我','鳥'],'ㄜˊ','鵝'],
['頂','lr',['丁','頁'],'ㄉㄧㄥˇ','頭頂、最高處'],['順','lr',['川','頁'],'ㄕㄨㄣˋ','順利'],['野','lr',['里','予'],'ㄧㄝˇ','郊外、野外'],['新','lr',['亲','斤'],'ㄒㄧㄣ','新的'],
['早','tb',['日','十'],'ㄗㄠˇ','早上'],['星','tb',['日','生'],'ㄒㄧㄥ','星星'],['昌','tb',['日','日'],'ㄔㄤ','興盛'],['晨','tb',['日','辰'],'ㄔㄣˊ','清晨'],
['李','tb',['木','子'],'ㄌㄧˇ','李樹；姓氏'],['杏','tb',['木','口'],'ㄒㄧㄥˋ','杏樹'],['呆','tb',['口','木'],'ㄉㄞ','發呆'],['雷','tb',['雨','田'],'ㄌㄟˊ','打雷'],
['雪','tb',['雨','彐'],'ㄒㄩㄝˇ','下雪'],['霜','tb',['雨','相'],'ㄕㄨㄤ','寒霜'],['花','tb',['艹','化'],'ㄏㄨㄚ','花朵'],['苗','tb',['艹','田'],'ㄇㄧㄠˊ','田裡的幼苗'],
['笑','tb',['⺮','夭'],'ㄒㄧㄠˋ','笑容'],['筆','tb',['⺮','聿'],'ㄅㄧˇ','寫字的筆'],['忘','tb',['亡','心'],'ㄨㄤˋ','忘記'],['忠','tb',['中','心'],'ㄓㄨㄥ','忠誠'],
['念','tb',['今','心'],'ㄋㄧㄢˋ','想念'],['愁','tb',['秋','心'],'ㄔㄡˊ','憂愁'],['貨','tb',['化','貝'],'ㄏㄨㄛˋ','貨物'],['盒','tb',['合','皿'],'ㄏㄜˊ','盒子'],
['盆','tb',['分','皿'],'ㄆㄣˊ','盆子'],['宇','tb',['宀','于'],'ㄩˇ','宇宙'],['宙','tb',['宀','由'],'ㄓㄡˋ','宇宙'],['室','tb',['宀','至'],'ㄕˋ','房間'],
['圭','tb',['土','土'],'ㄍㄨㄟ','古代玉器'],['多','tb',['夕','夕'],'ㄉㄨㄛ','數量大'],
['回','out',['囗','口'],'ㄏㄨㄟˊ','返回'],['因','out',['囗','大'],'ㄧㄣ','原因'],['園','out',['囗','袁'],'ㄩㄢˊ','花園'],['圓','out',['囗','員'],'ㄩㄢˊ','圓形'],
['開','out',['門','开'],'ㄎㄞ','打開'],['間','out',['門','日'],'ㄐㄧㄢ','中間'],['聞','out',['門','耳'],'ㄨㄣˊ','聽到'],['閉','out',['門','才'],'ㄅㄧˋ','關閉'],
['班','lmr',['王','刂','王'],'ㄅㄢ','班級'],['粥','lmr',['弓','米','弓'],'ㄓㄡ','稀飯'],['測','lmr',['氵','貝','刂'],'ㄘㄜˋ','測量'],['側','lmr',['亻','貝','刂'],'ㄘㄜˋ','旁邊'],['術','lmr',['彳','朮','亍'],'ㄕㄨˋ','技術'],
['森','tlr',['木','木','木'],'ㄙㄣ','樹木很多'],['晶','tlr',['日','日','日'],'ㄐㄧㄥ','光亮'],['品','tlr',['口','口','口'],'ㄆㄧㄣˇ','物品、品味'],['淼','tlr',['水','水','水'],'ㄇㄧㄠˇ','水勢浩大'],
['焱','tlr',['火','火','火'],'ㄧㄢˋ','火焰'],['磊','tlr',['石','石','石'],'ㄌㄟˇ','石頭很多；光明磊落'],['鑫','tlr',['金','金','金'],'ㄒㄧㄣ','財富興盛'],['犇','tlr',['牛','牛','牛'],'ㄅㄣ','牛群奔跑'],['垚','tlr',['土','土','土'],'ㄧㄠˊ','山很高'],
['樹','lmr',['木','壴','寸'],'ㄕㄨˋ','樹木'],['謝','lmr',['言','身','寸'],'ㄒㄧㄝˋ','感謝']);
{const seen=new Set();for(let i=SWJZ.length-1;i>=0;i--){if(seen.has(SWJZ[i][0]))SWJZ.splice(i,1);else seen.add(SWJZ[i][0]);}}
Object.assign(SWJZ_SIM,{'禾':['木','未','米'],'矢':['失','夫','天'],'可':['司','何','叮'],'每':['母','海'],'先':['光','洗'],'少':['小','沙'],'忄':['心','亻','巾'],'青':['責','清','情'],'寺':['時','等','持'],'才':['寸','木','材'],'也':['他','乜','池'],'欠':['吹','次','久'],'昌':['唱','冒','晶'],'重':['童','量','動'],'分':['今','公','粉'],'糸':['系','絲','紅'],'且':['目','旦','具'],'甲':['田','由','申'],'我':['找','代','伐'],'丁':['寸','于','了'],'頁':['貝','負','首'],'川':['三','州','巛'],'里':['黑','田','重'],'予':['矛','子','了'],'亲':['辛','新'],'斤':['斥','近','斗'],'生':['主','星','牛'],'辰':['長','振','唇'],'雨':['兩','雪','而'],'彐':['巳','己','习'],'化':['北','花','比'],'⺮':['艹','竹'],'夭':['天','夫','犬'],'聿':['書','律'],'亡':['忘','己','亢'],'中':['申','仲','虫'],'今':['令','念','合'],'秋':['愁','和','科'],'貝':['見','頁','目'],'合':['今','含','盒'],'皿':['血','四','罒'],'于':['干','千','子'],'由':['田','甲','申'],'至':['室','到','王'],'夕':['多','歹','名'],'袁':['遠','哀','衣'],'員':['圓','貝','真'],'开':['井','并','升'],'耳':['目','且','身'],'王':['玉','主','土'],'刂':['刀','力','丨'],'弓':['己','引','另'],'米':['木','未','禾'],'朮':['木','術','未'],'水':['氵','永','木'],'金':['全','令','鑫'],'壴':['喜','豆','鼓'],'土':['士','工','上']});
RARE.push(['犀','ㄒㄧ','犀牛','犀牛'],['鰲','ㄠˊ','傳說海中的大龜','獨占鰲頭'],['麒','ㄑㄧˊ','麒麟：傳說中的瑞獸','麒麟'],['麟','ㄌㄧㄣˊ','麒麟：傳說中的瑞獸','麒麟'],['貔','ㄆㄧˊ','貔貅：傳說中的猛獸','貔貅'],['貅','ㄒㄧㄡ','貔貅：傳說中的猛獸','貔貅'],
['魘','ㄧㄢˇ','夢中驚叫；惡夢','夢魘'],['囫','ㄏㄨˊ','囫圇：完整的','囫圇吞棗'],['圇','ㄌㄨㄣˊ','囫圇：完整的','囫圇吞棗'],['蹣','ㄆㄢˊ','蹣跚：走路不穩','蹣跚'],['跚','ㄕㄢ','蹣跚：走路不穩','蹣跚'],
['齷','ㄨㄛˋ','齷齪：骯髒、卑劣','齷齪'],['齪','ㄔㄨㄛˋ','齷齪：骯髒、卑劣','齷齪'],['尷','ㄍㄢ','尷尬：處境為難','尷尬'],['尬','ㄍㄚˋ','尷尬：處境為難','尷尬'],['忐','ㄊㄢˇ','忐忑：心神不定','忐忑不安'],['忑','ㄊㄜˋ','忐忑：心神不定','忐忑不安'],
['魁','ㄎㄨㄟˊ','為首的；身材高大','魁梧'],['曩','ㄋㄤˇ','從前','曩昔'],['夔','ㄎㄨㄟˊ','傳說中只有一隻腳的怪獸','夔龍'],['噩','ㄜˋ','驚人的、不吉利的','噩夢'],['囂','ㄒㄧㄠ','喧鬧；放肆','囂張'],['皚','ㄞˊ','雪很白的樣子','白雪皚皚'],
['蹂','ㄖㄡˊ','蹂躪：踐踏、摧殘','蹂躪'],['躪','ㄌㄧㄣˋ','蹂躪：踐踏、摧殘','蹂躪'],['罹','ㄌㄧˊ','遭遇（災禍）','罹難'],['贗','ㄧㄢˋ','假的','贗品'],['婀','ㄜ','婀娜：姿態柔美','婀娜多姿'],['娜','ㄋㄨㄛˊ','婀娜：姿態柔美','婀娜多姿'],
['嫵','ㄨˇ','嫵媚：姿態美好可愛','嫵媚'],['窈','ㄧㄠˇ','窈窕：文靜美好','窈窕淑女'],['窕','ㄊㄧㄠˇ','窈窕：文靜美好','窈窕淑女'],['鏗','ㄎㄥ','鏗鏘：響亮有力的聲音','鏗鏘有力'],['鏘','ㄑㄧㄤ','鏗鏘：響亮有力的聲音','鏗鏘有力'],
['黿','ㄩㄢˊ','大鱉','黿鼉'],['鼉','ㄊㄨㄛˊ','揚子鱷','黿鼉'],['龠','ㄩㄝˋ','古代的管樂器','龠'],['爨','ㄘㄨㄢˋ','燒火煮飯','分爨'],['彘','ㄓˋ','豬','彘'],['兕','ㄙˋ','古書中像犀牛的野獸','兕'],
['蠹','ㄉㄨˋ','蛀蟲；比喻危害團體的人','書蠹'],['鷸','ㄩˋ','一種水鳥','鷸蚌相爭'],['鴟','ㄔ','鴟鴞：貓頭鷹','鴟鴞'],['鴞','ㄒㄧㄠ','鴟鴞：貓頭鷹','鴟鴞'],['魈','ㄒㄧㄠ','山魈：傳說山中的精怪','山魈'],
['蜉','ㄈㄨˊ','蜉蝣：壽命很短的小蟲','蜉蝣'],['蝣','ㄧㄡˊ','蜉蝣：壽命很短的小蟲','蜉蝣'],['鼴','ㄧㄢˇ','鼴鼠：在地下挖洞的小動物','鼴鼠'],['蟀','ㄕㄨㄞˋ','蟋蟀','蟋蟀'],['鬻','ㄩˋ','賣','賣官鬻爵'],
['弈','ㄧˋ','下棋','對弈'],['耒','ㄌㄟˇ','古代翻土的農具','耒耜'],['耜','ㄙˋ','古代翻土的農具','耒耜'],['皎','ㄐㄧㄠˇ','潔白明亮','皎潔'],['瀟','ㄒㄧㄠ','瀟灑：自然大方','瀟灑']);
BIHUA.push(['一',1],['乙',1],['二',2],['十',2],['人',2],['入',2],['八',2],['九',2],['力',2],['刀',2],['又',2],['七',2],['了',2],['三',3],['上',3],['下',3],['大',3],['小',3],['川',3],['子',3],['工',3],['土',3],['寸',3],['才',3],['千',3],['夕',3],['已',3],
['中',4],['天',4],['太',4],['文',4],['手',4],['牛',4],['父',4],['毛',4],['犬',4],['少',4],['午',4],['五',4],['六',4],['分',4],['今',4],['片',4],['斤',4],
['皮',5],['立',5],['半',5],['古',5],['右',5],['左',5],['出',5],['北',5],['四',5],['外',5],['本',5],['未',5],['永',5],['民',5],['世',5],['主',5],['冬',5],['平',5],['甲',5],['由',5],['示',5],
['西',6],['先',6],['光',6],['回',6],['字',6],['早',6],['有',6],['次',6],['百',6],['老',6],['考',6],['色',6],['血',6],['舟',6],['吉',6],['安',6],['地',6],['江',6],['灰',6],
['貝',7],['見',7],['角',7],['豆',7],['赤',7],['里',7],['弟',7],['我',7],['每',7],['何',7],['作',7],['住',7],['低',7],['告',7],['君',7],['吹',7],['李',7],['村',7],['步',7],['男',7],['秀',7],['系',7],
['東',8],['林',8],['明',8],['夜',8],['虎',8],['姓',8],['果',8],['河',8],['油',8],['爭',8],['狗',8],['京',8],['兒',8],['委',8],['岸',8],['牧',8],['花',8],
['香',9],['面',9],['首',9],['音',9],['星',9],['室',9],['很',9],['怎',9],['苦',9],['英',9],['南',9],['是',9],['城',9],['洋',9],['活',9],['紅',9],['計',9],
['骨',10],['高',10],['鬼',10],['酒',10],['海',10],['起',10],['家',10],['時',10],['笑',10],['紙',10],['素',10],['能',10],['隻',10],
['麥',11],['雪',11],['細',11],['船',11],['現',11],['理',11],['參',11],['夠',11],['晨',11],['雲',12],['喜',12],['開',12],['間',12],['陽',12],['象',12],['筆',12],['等',12],['結',12],['番',12],['森',12],['雁',12],
['新',13],['會',13],['意',13],['想',13],['楚',13],['電',13],['聖',13],['鼓',13],['經',13],['歲',13],['塊',13],['歌',14],['壽',14],['鼻',14],['聞',14],['語',14],['銀',14],['綠',14],['對',14],['圖',14],['種',14],
['樂',15],['熱',15],['寫',15],['劍',15],['墨',15],['德',15],['蝴',15],['箭',15],['論',15],['數',15],['線',15],['錢',16],['燕',16],['樹',16],['橋',16],['歷',16],['頭',16],['雕',16],['靜',16],['曉',16],
['聲',17],['臨',17],['謝',17],['講',17],['點',17],['雖',17],['環',17],['縮',17],['雞',18],['舊',18],['藍',18],['雙',18],['題',18],['職',18],['醫',18],['豐',18],['斷',18],['翻',18],
['難',19],['關',19],['願',19],['鏡',19],['麗',19],['識',19],['繩',19],['寶',20],['蘇',20],['爐',20],['籃',20],['黨',20],['競',20],['覺',20],['議',20],['鐵',21],['露',21],['顧',21],['驅',21],
['讀',22],['歡',22],['響',22],['權',22],['疊',22],['體',23],['變',23],['顯',23],['驚',23],['戀',23],['讓',24],['鷹',24],['蠶',24],['鹽',24],['觀',25],['灣',25],['讚',26],['驢',26],['鑽',27],['鑼',27],['驪',29],['鸞',30]);
{const seen=new Set();for(let i=BIHUA.length-1;i>=0;i--){if(seen.has(BIHUA[i][0]))BIHUA.splice(i,1);else seen.add(BIHUA[i][0]);}}
const SWJZ_W=['思想','江湖','清晨','森林','時間','新聞','開花','花園','想念','問好','和好','杏花','雪花','詩情','唱詩','早晨','晴明','秋霜','知音','安好','忠信','國花','園林','好詩'];

/* 34 順水推舟（竹筏三道閃躲） */
def({id:'shunshui',name:'順水推舟',icon:'🛶',bg:'sea',kind:'time',limit:()=>60,bonus:4,par:[150,165,180],cat:'ctrl',
  mean:'順著水流的方向推船，比喻順著情勢去做事，不費力就能成功。',
  desc:'撐竹筏順溪而下，比誰最快划到終點 🏁！挑對水道：急流快、逆流慢、乾掉的河道會擱淺。',
  how:lv=>`按 ⬅️／➡️（A／D）、下面按鈕，或點畫面左右邊換水道。${cK('越快到終點越好')}，剩下的秒數會加分。水道有不同水流：${cB('⏫ 急流')}（很快）、一般水流、${cR('⏬ 逆流')}（很慢）、${cR('🏜️ 乾枯河道')}（${cR('扣時間')}，竹筏會變透明直接穿過乾枯區再恢復）、瀑布（飛起來往前衝，空中可以左右移動，${cG('什麼都不怕')}）：💦 小瀑布跳一下、${cY('🌊 石崖瀑布')}飛最久、${cY('🪜 階梯瀑布')}連跳兩下、${cY('🌈 彩虹瀑布')}很稀有，額外 ${cG('+20')}（血量模式再補 1 命）。水流有時${cK('整片')}、有時${cK('只有一條')}、有時${cK('只有幾格')}。撿到 ${cY('🛶 木筏')}會加速一陣子（遇到急流更快）；撿到 🗿 石像會變慢（遇到逆流更慢）。撞到 🪨🪵 會停頓一下。${lv>=2?cK('🔀 分岔水道')+'：三條水流都不同，裡面可以換道，但'+cR('🏜️ 乾枯')+'的河道進不去（中間有一段 '+cB('↔ 有水')+' 可以穿過）！分岔水道裡和前後一段'+cG('不會有礁石、浮木')+'，只可能出現 🛶 木筏。':''}${lv>=2?'🦐 大蝦、⚫ 大黑魚、🌀 漩渦會擋路！':'🦐 大蝦會擋路！'}${lv>=3?'🦀 螃蟹會左右橫走！':''}`,
  tip:lv=>'🛶 挑 ⏫ 急流、撿 🛶 木筏，最快划到 🏁',
  legend:lv=>[['🏁 終點','+剩秒×4'],['⏫ 急流','+速度×1.75'],['💦 小瀑布','+跳一下'],['🌊 石崖瀑布','+飛最久、無敵'],['🪜 階梯瀑布','+連跳兩下'],['🌈 彩虹瀑布','+20、補命'],['🛶 木筏','+加速 4 秒（急流更快）'],['⏬ 逆流','-速度×0.4'],['🏜️ 乾枯河道','-2.5 秒，隱身穿過'],['🗿 石像','-減速 4 秒（逆流更慢）'],['🪨／🪵','-停頓一下'],['🦐 大蝦','突然往下衝'],...(lv>=2?[['🔀 分岔水道','乾枯河道進不去'],['↔ 乾枯中的水','可以穿過'],['⚫ 大黑魚（黑色魚影）','跳到旁邊'],['🌀 漩渦','捲到旁邊']]:[]),...(lv>=3?[['🦀 螃蟹','左右橫走']]:[])],
  init(A){const L=3,W=330,Hh=440,lw=W/L,PY=Hh-74,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','right']);
    const EN=!!A.endless,BO=A.boost||0,D=EN?Infinity:[5200,6400,7600][A.lv-1]+BO*900;const BL=()=>EN?(A.boost||0):BO;
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh*2;{const b=bg.getContext('2d');const gr=b.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#3f8f6e');gr.addColorStop(.12,'#5fa9b8');gr.addColorStop(.5,'#7cc3d1');gr.addColorStop(.88,'#5fa9b8');gr.addColorStop(1,'#3f8f6e');b.fillStyle=gr;b.fillRect(0,0,W,Hh*2);
      b.fillStyle='#6b8f3e';b.fillRect(0,0,14,Hh*2);b.fillRect(W-14,0,14,Hh*2);b.font='22px serif';b.textAlign='center';b.textBaseline='middle';for(let yy=10;yy<Hh*2;yy+=46){b.fillText(['🎋','🌿','🎍','🌾'][(yy/46|0)%4],8,yy);b.fillText(['🌾','🎋','🌿','🎍'][(yy/46|0)%4],W-8,yy+20);}
      b.strokeStyle='rgba(255,255,255,.35)';b.lineWidth=2;for(let yy=0;yy<Hh*2;yy+=34){for(let k=0;k<3;k++){const xx=30+k*110+((yy/34|0)%2)*30;b.beginPath();b.moveTo(xx,yy);b.quadraticCurveTo(xx+12,yy+6,xx+24,yy);b.stroke();}}}
    let ghost=0,airMax=1.25,airMul=2.1,hop2=false;let lane=1,px=lw*1.5,t=0,stun=0,inv=0,scroll=0,s=0,air=0,boostT=0,slowT=0,freeze=0,nextZ=260,nextO=120,nextI=500,mark=0,lastV=0;const obs=[],Z=[];
    const TER={n:{m:1},fast:{m:1.75},slow:{m:.42},dry:{m:0},fall:{m:1},fallA:{m:1},fallB:{m:1},fallC:{m:1}};
    const FALL={fall:{air:.8,mul:1.5,len:44,msg:'💦 小瀑布！跳一下'},fallA:{air:1.25,mul:2.1,len:58,msg:'🌊 石崖瀑布！飛起來了！'},fallB:{air:.75,mul:1.8,len:92,msg:'🪜 階梯瀑布！連跳兩下！'},fallC:{air:1.25,mul:2.1,len:58,msg:'🌈 彩虹瀑布！'}};
    const isFall=ty=>!!FALL[ty];let nC=0;
    const pickFall=()=>{const lv=A.lv;if(nC<2&&A.R()<[.12,.14,.16][lv-1]){nC++;return 'fallC';}const w=lv===1?[['fall',5],['fallA',5]]:lv===2?[['fall',35],['fallA',35],['fallB',30]]:[['fall',30],['fallA',35],['fallB',35]];let r=A.R()*w.reduce((a,b)=>a+b[1],0);for(const [k,v] of w){if((r-=v)<0)return k;}return 'fallA';};
    const mkZone=()=>{const lv=A.lv,r=A.R();let z;
      if(lv>=2&&r<[0,.22,.3][lv-1]+BO*.03){const ty=lv>=3?['fast','slow','dry']:pickR([['fast','slow','n'],['fast','slow','dry']],A.R);z={len:380+A.R()*120,t:shuffleR(ty,A.R),fork:1,pre:260};warnBox(A,'🔀 前方分岔，先選好水道！',1300);}
      else if(r<.52){let ty=pickR(['fast','slow','fast','slow','fall'],A.R);if(ty==='fall'){ty=pickFall();if(ty==='fallC'&&A.lv>=3){const l=Math.floor(A.R()*L),tt=['n','n','n'];tt[l]=ty;z={len:FALL[ty].len,t:tt};}else z={len:FALL[ty].len,t:[ty,ty,ty]};}else z={len:240+A.R()*180,t:[ty,ty,ty]};}
      else if(r<.78){const ty=pickR(['fast','slow','dry'],A.R),l=Math.floor(A.R()*L),tt=['n','n','n'];tt[l]=ty;z={len:280+A.R()*220,t:tt};}
      else{let ty=pickR(['fast','slow','dry','fall','fall'],A.R);if(ty==='fall')ty=pickFall();const l=Math.floor(A.R()*L),tt=['n','n','n'];tt[l]=ty;z={len:isFall(ty)?FALL[ty].len:70+A.R()*80,t:tt};}
      if(z.t.includes('dry')&&z.len>=200){const gl=Math.min(110,z.len*.3);z.gap=[z.len/2-gl/2,z.len/2+gl/2];}z.y=-z.len-10-(z.pre||0);Z.push(z);fixZone(z);return z.len+(z.pre||0)+(z.fork?260:140)+A.R()*160;};
    const nearFork=y=>Z.some(z=>z.fork&&y>z.y-220&&y<z.y+z.len+220);
    const zoneAt=y=>Z.find(z=>y>=z.y&&y<=z.y+z.len);
    const terAt=(l,y)=>{const z=zoneAt(y);if(!z)return 'n';const ty=z.t[l]||'n';if(ty==='dry'&&z.gap&&y>=z.y+z.gap[0]&&y<=z.y+z.gap[1])return 'n';return ty;};
    const dryNear=(l,y)=>terAt(l,y)==='dry'||terAt(l,y-30)==='dry';
    const inFork=()=>{const z=Z.find(z=>z.fork&&PY+30>=z.y&&PY-20<=z.y+z.len);return z;};
    const mv=d=>{if(A.ended||stun>0||freeze>0)return;const nl=Math.max(0,Math.min(L-1,lane+d));if(nl===lane)return;if(!air&&dryNear(nl,PY)){A.msg('🏜️ 那條河道乾了，不能進去！');flashBad(cv);snd(160,.12,'square',.05);return;}lane=nl;snd(420,.04,'triangle',.04);};
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='left')mv(-1);if(k==='right')mv(1);};cv.addEventListener('pointerdown',e=>{e.preventDefault();const [cx]=cvPos(cv,e);mv(cx<px?-1:1);});
    /* 安全檢查：同一段（上下 RW 內）三條水道不能全部被擋住 */
    const RW=140;
    const laneBlk=(o)=>o.ty==='raft'||o.ty==='moai'?[]:o.ty==='crab'?['c1','c2']:o.ty==='bfish'?[o.l,o.l+o.d].filter(v=>v>=0&&v<L):Array.from({length:o.span||1},(_,k)=>o.l+k);
    const blkAt=(y,skip)=>{const bb=new Set();obs.forEach(o=>{if(o===skip)return;const r=o.ty==='shrimp'?RW+60:RW;if(Math.abs(o.y-y)<r)laneBlk(o).forEach(v=>bb.add(v));});Z.forEach(z=>{if(y>z.y-RW&&y<z.y+z.len+RW)z.t.forEach((ty,l)=>{if(ty==='dry')bb.add(l);});});return bb;};
    const ITM=o=>o.ty==='raft'||o.ty==='moai';const lnOf=o=>o.age!=null?[o.l]:Array.from({length:o.span||1},(_,k)=>o.l+k);
    const clearAt=(l,y,r,itemOnly)=>!obs.some(o=>(itemOnly?ITM(o):!ITM(o)||true)&&Math.abs(o.y-y)<r&&lnOf(o).includes(l));
    const okAdd=o=>{if(lnOf(o).some(l=>!clearAt(l,o.y,64,true)))return false;const bb=blkAt(o.y);laneBlk(o).forEach(v=>bb.add(v));return bb.size<L;};
    const tryPush=o=>{if(okAdd(o)){obs.push(o);return true;}if((o.span||1)===1&&o.age==null){for(let l=0;l<L;l++){o.l=l;if(okAdd(o)){obs.push(o);return true;}}}return false;};
    const fallNear=y=>Z.some(z=>z.t.some(isFall)&&y>z.y-50&&y<z.y+z.len+50);
    const dryZoneNear=y=>Z.some(z=>z.t.includes('dry')&&y>z.y-RW&&y<z.y+z.len+RW);
    const spawnObs=()=>{if(fallNear(-30)||dryZoneNear(-30))return;const zf=zoneAt(-30)||Z.find(z=>-30>z.y-60&&-30<z.y+z.len+20);if(zf&&zf.t.some(v=>v==='fast'||v==='slow')){tryPush({l:Math.floor(A.R()*L),span:1,y:-30,ty:'rock'});return;}const bo=BL(),CR=[['shrimp'],['shrimp','bfish','whirl'],['shrimp','bfish','crab','whirl']][A.lv-1];if(A.R()<Math.min(.6,[.18,.25,.32][A.lv-1]+bo*.05)){const ty=pickR(CR,A.R);if(ty==='whirl'){tryPush({l:Math.floor(A.R()*L),span:1,y:-30,ty});return;}let l=Math.floor(A.R()*L);if(ty==='bfish')l=1;const d=ty==='bfish'?(A.R()<.5?-1:1):0;tryPush({l,span:1,y:-30,ty,age:0,fx:l*lw+lw/2,d,c0:l*lw+lw/2});return;}
      if(A.lv>=3&&A.R()<.15){tryPush({l:A.R()<.5?0:1,span:2,y:-30,ty:'big'});return;}tryPush({l:Math.floor(A.R()*L),span:1,y:-30,ty:A.R()<.55?'rock':'log'});};
    /* 新的乾枯水道出現時，把會造成死路的障礙物移掉 */
    const fixZone=z=>{if(!z.t.includes('dry'))return;for(let i=obs.length-1;i>=0;i--){const o=obs[i];if(o.ty!=='raft'&&o.ty!=='moai'&&o.y>z.y-RW&&o.y<z.y+z.len+RW)obs.splice(i,1);}};
    const drawFall=(ty,X0,X1,y0,h,used)=>{const wd=X1-X0,cx=(X0+X1)/2;x.save();
      const curtain=(yy,hh)=>{x.fillStyle='#eaf7fb';x.fillRect(X0,yy,wd,hh);x.strokeStyle='#9fd3e6';x.lineWidth=3;for(let k=0;k<6;k++){const xx=X0+8+k*(wd-16)/5,o=(t*120+k*7)%10;x.beginPath();x.moveTo(xx,yy+2+o*.3);x.lineTo(xx,yy+hh-2);x.stroke();}};
      const foam=(yy,r)=>{x.fillStyle='#fff';for(let k=0;k<5;k++){const xx=X0+6+k*(wd-12)/4,rr=r*(.75+.35*Math.sin(t*6+k*1.7));x.beginPath();x.arc(xx,yy,rr,0,7);x.fill();}x.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<3;k++){x.beginPath();x.arc(X0+wd*(.25+k*.25),yy+r+5+Math.sin(t*4+k)*2,r*.5,0,7);x.fill();}};
      const lip=(yy,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(X0,yy+6);for(let k=0;k<=6;k++)x.lineTo(X0+k*wd/6,yy+(k%2?2:7));x.lineTo(X1,yy+12);x.lineTo(X0,yy+12);x.fill();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X0,yy+10,wd,2);};
      if(ty==='fall'){curtain(y0,h-10);foam(y0+h-8,6);x.font='bold 11px sans-serif';x.fillStyle='#0d4f6b';x.fillText('💦 小瀑布',cx,y0+h/2-4);}
      else if(ty==='fallA'||ty==='fallC'){lip(y0,'#7a5a3a');curtain(y0+12,h-24);foam(y0+h-10,8);
        if(ty==='fallC'){const R0=wd*.42;['#e57373','#ffb74d','#fff176','#81c784','#64b5f6'].forEach((c,k)=>{x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.arc(cx,y0+h+4,R0-k*3.5,Math.PI*1.05,Math.PI*1.95);x.stroke();});x.font='bold 11px sans-serif';x.fillStyle='#8a3d8f';x.fillText(used?'🌈':'🌈 +20',cx,y0+h/2+2);}
        else{x.font='bold 11px sans-serif';x.fillStyle='#0d4f6b';x.fillText('🌊 石崖瀑布',cx,y0+h/2+2);}}
      else if(ty==='fallB'){const hh=h/2;for(let s2=0;s2<2;s2++){const yy=y0+s2*hh;lip(yy,s2?'#7a5a3a':'#8a6a48');curtain(yy+12,hh-22);foam(yy+hh-8,6);}x.font='bold 11px sans-serif';x.fillStyle='#0d4f6b';x.fillText('🪜 階梯瀑布',cx,y0+h/2+2);}
      x.restore();};
    A.onTick=(dt)=>{t+=dt;if(stun>0){stun-=dt;if(stun<=0)inv=.7;}else if(inv>0)inv-=dt;if(boostT>0)boostT-=dt;if(slowT>0)slowT-=dt;
      let ter='n';const zc=zoneAt(PY);if(zc)ter=terAt(lane,PY);
      if(freeze>0){freeze-=dt;if(freeze<=0){A.msg('🛶 重新出發！');inv=1;}}
      if(!air&&freeze<=0&&isFall(ter)&&zc&&!zc.used){zc.used=1;const F=FALL[ter];air=airMax=F.air;airMul=F.mul;hop2=ter==='fallB';A.msg(F.msg);snd(520,.25,'sine',.07);snd(780,.3,'sine',.05,.1);
        if(ter==='fallC'){A.hit(20,[px,PY-40]);if(A.hpMode&&A.heal)A.heal([px,PY-60]);snd(1046,.2,'sine',.06,.15);snd(1318,.25,'sine',.05,.3);}}
      if(!air&&!ghost&&ter==='dry'&&zc){A.cut(2500,[px,PY-30]);A.msg('🏜️ 河道乾了！扣時間，隱身穿過去');snd(150,.35,'sawtooth',.07);ghost=1;}
      if(ghost&&ter!=='dry'){ghost=0;inv=.7;A.msg('🛶 恢復了，繼續前進！');}
      if(air>0){air-=dt;if(air<=0){if(hop2){hop2=false;air=airMax=.7;airMul=2.2;snd(640,.15,'sine',.06);}else{air=0;inv=.4;}}}
      let m=air>0?airMul:ghost?1:TER[ter].m;if(boostT>0)m*=ter==='fast'&&!air?1.45:1.3;if(slowT>0)m*=ter==='slow'&&!air?.55:.65;if(stun>0)m*=.25;if(freeze>0)m=0;
      const v=([175,195,215][A.lv-1]+BO*12)*m;lastV=m;const dy=v*dt;s+=dy;scroll=(scroll+dy)%Hh;
      obs.forEach(o=>o.y+=dy);Z.forEach(z=>z.y+=dy);for(let i=Z.length-1;i>=0;i--)if(Z[i].y>Hh+20)Z.splice(i,1);
      nextZ-=dy;if(nextZ<=0&&D-s>Hh)nextZ=mkZone();nextO-=dy;if(nextO<=0&&D-s>Hh*.8){nextO=Math.max(125+BL()*6,[160,140,128][A.lv-1]+A.R()*60);if(!nearFork(-30))spawnObs();}
      nextI-=dy;if(nextI<=0&&D-s>Hh){nextI=420+A.R()*380;const fz=Z.find(z=>z.fork&&-30>z.y&&-30<z.y+z.len);const ok=fallNear(-30)?[]:[0,1,2].filter(l=>clearAt(l,-30,80)&&terAt(l,-30)!=='dry');if(ok.length)obs.push({l:pickR(ok,A.R),span:1,y:-30,ty:fz?'raft':A.R()<.55?'raft':'moai'});}
      obs.forEach(o=>{if(o.age==null)return;o.age+=dt;const T=.85;
        if(o.ty==='bfish'&&o.age>T&&!o.jumped){const k=Math.min(1,(o.age-T)/.35);o.fx=o.c0+o.d*lw*k;o.hop=Math.sin(k*Math.PI)*26;if(k>=1){o.jumped=1;o.l+=o.d;o.hop=0;}}
        if(o.ty==='shrimp'&&o.age>T){o.y+=120*dt;}
        if(o.ty==='crab'&&o.age>T){o.fx=Math.max(lw/2,Math.min(W-lw/2,o.c0+Math.sin((o.age-T)*3.2)*lw*1.05));}});
      px+=(lane*lw+lw/2-px)*Math.min(1,dt*12);
      if(EN){const pc=Math.floor(s/300);if(pc>mark){mark=pc;A.add(4,[px,PY-50]);}}else{const pc=Math.floor(Math.min(100,s/D*100)/5);if(pc>mark){mark=pc;A.add(4,[px,PY-50]);}}
      if(s>=D){A.done();return;}
      for(let i=obs.length-1;i>=0;i--){const o=obs[i];const inL=o.age!=null?Math.abs(o.fx-(lane*lw+lw/2))<lw*.5:lane>=o.l&&lane<o.l+o.span;if(inL&&o.y>PY-26&&o.y<PY+26&&freeze<=0){
          if(o.ty==='raft'){boostT=4;slowT=0;A.msg('🛶 撿到木筏，加速！');snd(880,.15,'triangle',.06);obs.splice(i,1);continue;}
          if(o.ty==='moai'){if(air>0)continue;slowT=4;boostT=0;A.msg('🗿 撈到石像，好重…變慢了');snd(180,.3,'sawtooth',.06);obs.splice(i,1);continue;}
          if(air>0||ghost||stun>0||inv>0)continue;
          if(o.ty==='whirl'){const d=lane===0?1:lane===L-1?-1:(A.R()<.5?-1:1);if(!dryNear(lane+d,PY))lane+=d;stun=.3;A.msg('🌀 被漩渦捲住了！');snd(300,.3,'sine',.06);obs.splice(i,1);continue;}
          stun=.55;A.msg('💥 撞到了！');snd(120,.22,'sawtooth',.07);if(EN)A.cut(800,[px,PY-30]);obs.splice(i,1);continue;}
        if(o.y>Hh+40)obs.splice(i,1);}
      x.drawImage(bg,0,scroll-Hh*2+Hh,W,Hh*2);x.drawImage(bg,0,scroll-Hh*2,W,Hh*2);
      x.textAlign='center';x.textBaseline='middle';
      Z.forEach(z=>{for(let l=0;l<L;l++){const ty=z.t[l];if(ty==='n')continue;const X0=l*lw+(l===0?14:2),X1=(l+1)*lw-(l===L-1?14:2),y0=z.y,h=z.len;
          if(ty==='fast'){x.fillStyle='rgba(8,52,110,.55)';x.fillRect(X0,y0,X1-X0,h);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3;for(let yy=y0+40-((t*260)%40);yy<y0+h-8;yy+=40){x.beginPath();x.moveTo((X0+X1)/2-10,yy+8);x.lineTo((X0+X1)/2,yy-2);x.lineTo((X0+X1)/2+10,yy+8);x.stroke();}x.font='bold 13px sans-serif';x.fillStyle='#fff';x.fillText('⏫ 急流',(X0+X1)/2,y0+h-12);}
          else if(ty==='slow'){x.fillStyle='rgba(215,245,255,.62)';x.fillRect(X0,y0,X1-X0,h);x.strokeStyle='rgba(214,110,40,.9)';x.lineWidth=3;for(let yy=y0+((t*60)%40);yy<y0+h-8;yy+=40){x.beginPath();x.moveTo((X0+X1)/2-10,yy);x.lineTo((X0+X1)/2,yy+10);x.lineTo((X0+X1)/2+10,yy);x.stroke();}x.font='bold 13px sans-serif';x.fillStyle='#a0521c';x.fillText('⏬ 逆流',(X0+X1)/2,y0+h-12);}
          else if(ty==='dry'){const wd=X1-X0;x.fillStyle='#8a6a45';x.fillRect(X0,y0,wd,h);x.strokeStyle='#4e3824';x.lineWidth=1.8;x.lineJoin='round';
            for(let yy=y0+12,k=0;yy<y0+h-6;yy+=28,k++){const sh=(k*37)%11;x.beginPath();x.moveTo(X0+4,yy+sh%5);x.lineTo(X0+wd*.22,yy+6);x.lineTo(X0+wd*.38,yy+1);x.lineTo(X0+wd*.58,yy+9);x.lineTo(X0+wd*.76,yy+3);x.lineTo(X1-4,yy+8);x.stroke();x.beginPath();const bx=X0+wd*(.3+(sh%4)*.12);x.moveTo(bx,yy+4);x.lineTo(bx-4,yy+15);x.lineTo(bx+3,yy+24);x.stroke();}
            x.fillStyle='#6b5236';for(let yy=y0+22,k=0;yy<y0+h-8;yy+=46,k++){x.beginPath();x.ellipse(X0+wd*(k%2?.72:.26),yy,4+(k%3),3,0,0,7);x.fill();}
            x.font='bold 13px sans-serif';x.fillStyle='#f3e2c4';x.fillText('乾枯',(X0+X1)/2,y0+h-12);
            if(z.gap){const g0=y0+z.gap[0],g1=y0+z.gap[1];x.fillStyle='#6fb9cc';x.fillRect(X0,g0,X1-X0,g1-g0);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;for(let yy=g0+12;yy<g1-6;yy+=22){x.beginPath();x.moveTo(X0+10,yy);x.quadraticCurveTo((X0+X1)/2,yy+6,X1-10,yy);x.stroke();}x.font='bold 12px sans-serif';x.fillStyle='#0d4f6b';x.fillText('↔ 可通過',(X0+X1)/2,(g0+g1)/2);}}
          else if(isFall(ty))drawFall(ty,X0,X1,y0,h,z.used);}
        if(z.fork){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;x.setLineDash([14,12]);for(let l=1;l<L;l++){x.beginPath();x.moveTo(l*lw,z.y);x.lineTo(l*lw,z.y+z.len);x.stroke();}x.setLineDash([]);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.fillText('🔀 分岔水道',W/2,z.y+z.len+14);}});
      if(D-s<Hh+40){const fy=PY-(D-s);for(let k=0;k<W;k+=20){x.fillStyle=(k/20)%2?'#222':'#fff';x.fillRect(k,fy-6,20,6);x.fillStyle=(k/20)%2?'#fff':'#222';x.fillRect(k,fy,20,6);}x.font='28px serif';x.fillText('🏁',W-30,fy-22);}
      obs.forEach(o=>{if(o.age!=null){const T=.85,warn=o.age<T,bl=Math.floor(t*8)%2;const yy=o.y-(o.hop||0);
          if(o.ty==='bfish'){x.save();x.translate(o.fx,yy);if(o.d<0)x.scale(-1,1);x.fillStyle='#1f2326';x.beginPath();x.ellipse(0,0,26,14,0,0,7);x.fill();x.beginPath();x.moveTo(-20,0);x.lineTo(-38,-14);x.lineTo(-34,0);x.lineTo(-38,14);x.closePath();x.fill();x.fillStyle='#fff';x.beginPath();x.arc(13,-4,4,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(14,-4,2,0,7);x.fill();x.restore();if(warn&&bl){x.font='bold 22px sans-serif';x.fillStyle='#ffeb3b';x.fillText(o.d>0?'➡️':'⬅️',o.fx+o.d*34,yy);}}
          else if(o.ty==='shrimp'){x.save();x.translate(o.fx,o.y);x.rotate(Math.PI/2);x.font='36px serif';x.fillText('🦐',0,0);x.restore();if(warn&&bl){x.font='22px serif';x.fillText('⬇️',o.fx,o.y+34);}}
          else if(o.ty==='crab'){x.font='38px serif';x.fillText('🦀',o.fx,o.y);if(warn&&bl){x.font='20px serif';x.fillText('↔️',o.fx,o.y-30);}}
          return;}
        const cx=o.l*lw+lw*o.span/2;if(o.ty==='big'){x.fillStyle='#8b5a2b';x.fillRect(o.l*lw+10,o.y-12,lw*2-20,24);x.font='22px serif';x.fillText('🪵',o.l*lw+14,o.y);x.fillText('🪵',o.l*lw+lw*2-14,o.y);return;}
        if(o.ty==='whirl'){x.save();x.translate(cx,o.y);x.rotate(t*5);x.font='34px serif';x.fillText('🌀',0,0);x.restore();return;}
        if(o.ty==='raft'||o.ty==='moai'){x.save();x.shadowColor=o.ty==='raft'?'#ffd700':'#555';x.shadowBlur=16;x.font='32px serif';x.fillText(o.ty==='raft'?'🛶':'🗿',cx,o.y+Math.sin(t*5+o.y)*3);x.restore();return;}
        x.font='30px serif';x.fillText(o.ty==='rock'?'🪨':'🪵',cx,o.y);});
      const lift=air>0?Math.sin(Math.min(1,(airMax-air)/airMax)*Math.PI)*(airMax>1?46:32):0,sc=1+lift/120;
      if(air>0){x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(px,PY+20,26,8,0,0,7);x.fill();}
      const sway=stun>0?Math.sin(t*40)*6:Math.sin(t*3)*2;x.save();x.translate(px+sway,PY-lift);x.scale(sc,sc);x.fillStyle='#c9a15a';x.fillRect(-26,6,52,30);x.strokeStyle='#8b6b2e';x.lineWidth=2;for(let k=-20;k<=20;k+=10){x.beginPath();x.moveTo(k,6);x.lineTo(k,36);x.stroke();}x.restore();
      x.globalAlpha=ghost?.35:freeze>0?(Math.floor(t*10)%2?.3:.7):stun>0?.55:inv>0?(Math.floor(t*12)%2?.35:1):1;drawAv(x,A.img,px+sway,PY-10-lift,50*sc);x.globalAlpha=1;
      if(stun>0){x.font='20px serif';x.fillText('💫',px,PY-44);}if(freeze>0){x.font='26px serif';x.fillText('🏜️',px+26,PY-40);}if(boostT>0){x.font='18px serif';x.fillText('💨',px-30,PY+20);}if(slowT>0){x.font='18px serif';x.fillText('🗿',px+30,PY+14);}
      x.fillStyle='rgba(255,255,255,.85)';x.fillRect(20,8,W-40,12);x.fillStyle='#2e8b57';x.fillRect(20,8,(W-40)*Math.min(1,s/D),12);x.strokeStyle='#5a3a1a';x.lineWidth=1.5;x.strokeRect(20,8,W-40,12);x.font='16px serif';x.fillText('🏁',W-14,14);x.fillText('🛶',20+(W-40)*Math.min(1,s/D),14);
      const tl={n:'',fast:'⏫ 急流',slow:'⏬ 逆流',dry:'🏜️ 乾枯'}[ter]||'';x.font='bold 14px sans-serif';x.fillStyle='#fff';x.strokeStyle='#123';x.lineWidth=3;const lab=`${air>0?'🌊 飛起來了！':tl}${boostT>0?' 🛶加速':''}${slowT>0?' 🗿變慢':''}  ×${lastV.toFixed(1)}`;x.strokeText(lab,W/2,34);x.fillText(lab,W/2,34);
      {const ms=EN?`🛶 ${Math.floor(s/10)} 公尺`:`🏁 ${Math.min(100,Math.floor(s/D*100))}%`;x.font='bold 14px sans-serif';const tw=x.measureText(ms).width+22;x.fillStyle='rgba(255,248,236,.92)';x.beginPath();if(x.roundRect)x.roundRect(W/2-tw/2,Hh-24,tw,20,10);else x.rect(W/2-tw/2,Hh-24,tw,20);x.fill();x.strokeStyle='#2e8b57';x.lineWidth=1.5;x.stroke();x.fillStyle='#1f6b43';x.fillText(ms,W/2,Hh-14);}};}});

/* 35 險象環生（滿天飛箭閃躲） */
def({id:'xianxiang',name:'險象環生',icon:'🏹',bg:'bamboo',kind:'score',limit:()=>30,par:[150,190,230],cat:'ctrl',
  mean:'危險的情況接連不斷地出現。',
  desc:'山林中四面八方射來飛箭和松果！移動角色躲過全部，順手撿仙桃和銅錢。',
  how:lv=>`用${cK('方向鍵（WASD）')}或${cK('在畫面上拖曳')}移動角色。每撐過 1 秒 ${cG('+3')}；🍑 仙桃 ${cG('+20')}、🪙 銅錢 ${cG('+10')}；${cY('👟 神行靴')}：${cK('5 秒內跑得更快')}、不怕荊棘；${cY('🛡️ 金鐘罩')}：${cK('5 秒內無敵')}，擋下的箭每支 ${cG('+5')}。被 🏹 飛箭或 🌰 松果打到 ${cR('-10')}（之後短暫無敵）。🪨 大石頭擋路、🌿 荊棘叢會讓你${cK('變慢')}。${lv>=2?cR('會有瞄準你射的箭')+'！':''}${lv>=3?cR('箭樓會一圈一圈放箭')+'！':''}`,
  tip:lv=>'🏹 躲開飛箭，撿 🍑🪙',
  legend:lv=>[['每秒','+3'],['🍑','+20'],['🪙','+10'],['👟 加速','5 秒'],['🛡️ 無敵','5 秒'],['被打中','-10']],
  init(A){const W=340,Hh=420,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','up','down','right']);
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh;{const b=bg.getContext('2d');const gr=b.createRadialGradient(W/2,Hh/2,40,W/2,Hh/2,Hh*.7);gr.addColorStop(0,'#d8e6b8');gr.addColorStop(1,'#8fae6a');b.fillStyle=gr;b.fillRect(0,0,W,Hh);
      b.globalAlpha=.13;b.font='22px serif';b.textAlign='center';for(let k=0;k<26;k++)b.fillText(['🌱','🍃','🌱','🍃'][k%4],(k*71)%W,(k*113)%Hh);b.globalAlpha=1;b.font='30px serif';[[16,18],[W-18,20],[16,Hh-14],[W-18,Hh-16],[W/2,12]].forEach(([a,c])=>b.fillText('🌲',a,c));}
    const R=16;let px=W/2,py=Hh/2,t=0,sec=0,inv=0,acc=0,tgt=null,fastT=0,shieldT=0;const bul=[],items=[];
    const rocks=[],thorns=[];const nR=[1,2,3][A.lv-1],nT=[1,2,2][A.lv-1];const place=(arr,n,r)=>{for(let k=0;k<n;k++){for(let tr=0;tr<30;tr++){const ox=40+A.R()*(W-80),oy=40+A.R()*(Hh-80);if(Math.hypot(ox-W/2,oy-Hh/2)<70)continue;if([...rocks,...thorns].some(o=>Math.hypot(o.x-ox,o.y-oy)<o.r+r+16))continue;arr.push({x:ox,y:oy,r});break;}}};
    place(rocks,nR,22);place(thorns,nT,30);
    const blockedAt=(nx,ny)=>rocks.some(o=>Math.hypot(o.x-nx,o.y-ny)<o.r+R-4);
    cv.addEventListener('pointerdown',e=>{e.preventDefault();const [a,c]=cvPos(cv,e);tgt=[a,c];});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'){const [a,c]=cvPos(cv,e);tgt=[a,c];}});cv.addEventListener('pointerup',()=>tgt=null);
    const shoot=(x0,y0,ang,sp,kind)=>bul.push({x:x0,y:y0,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,kind});
    const edge=()=>{const s=Math.floor(A.R()*4);return s===0?[A.R()*W,-10]:s===1?[W+10,A.R()*Hh]:s===2?[A.R()*W,Hh+10]:[-10,A.R()*Hh];};
    every(A,[2600,2200,1900][A.lv-1],()=>items.push({x:30+A.R()*(W-60),y:30+A.R()*(Hh-60),ty:A.R()<.35?'peach':'coin',life:5}),1200);
    every(A,[7000,6500,6000][A.lv-1],()=>items.push({x:40+A.R()*(W-80),y:40+A.R()*(Hh-80),ty:A.R()<.5?'boot':'shield',life:5}),[4500,4000,3500][A.lv-1]);
    if(A.lv>=3)every(A,4200,()=>{const tx=40+A.R()*(W-80),ty=40+A.R()*(Hh-80);items.push({x:tx,y:ty,ty:'tower',life:1.2});A.after(1100,()=>{if(A.ended)return;const n=12,o=A.R()*6;for(let k=0;k<n;k++)shoot(tx,ty,o+k*Math.PI*2/n,110,'arrow');snd(260,.15,'sawtooth',.05);});},3500);
    A.onTick=(dt)=>{t+=dt;sec+=dt;if(sec>=1){sec-=1;A.add(3,[px,py-26],true);}if(inv>0)inv-=dt;if(fastT>0)fastT-=dt;if(shieldT>0)shieldT-=dt;
      const slow=fastT>0?1:thorns.some(o=>Math.hypot(o.x-px,o.y-py)<o.r+R-6)?.45:1,sp=190*slow*(fastT>0?1.65:1);let dx=(IN.hold.right?1:0)-(IN.hold.left?1:0),dy=(IN.hold.down?1:0)-(IN.hold.up?1:0);
      if(tgt&&!dx&&!dy){const ddx=tgt[0]-px,ddy=tgt[1]-py,dd=Math.hypot(ddx,ddy);if(dd>4){dx=ddx/dd;dy=ddy/dd;}}const dl=Math.hypot(dx,dy)||1;
      const nx=Math.max(R,Math.min(W-R,px+dx/dl*sp*dt)),ny=Math.max(R,Math.min(Hh-R,py+dy/dl*sp*dt));if(!blockedAt(nx,py))px=nx;if(!blockedAt(px,ny))py=ny;
      acc+=dt;const ev=Math.max(.12,[.42,.32,.25][A.lv-1]-t*.004);
      while(acc>ev){acc-=ev;const [x0,y0]=edge();const aim=A.lv>=2&&A.R()<.35;const ang=aim?Math.atan2(py-y0,px-x0):Math.atan2(Hh/2-y0+(A.R()-.5)*Hh*.8,W/2-x0+(A.R()-.5)*W*.8);shoot(x0,y0,ang,[120,150,175][A.lv-1]+t*1.5+A.R()*40,A.R()<.7?'arrow':'cone');}
      for(let i=bul.length-1;i>=0;i--){const b=bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;if(rocks.some(o=>Math.hypot(o.x-b.x,o.y-b.y)<o.r)){bul.splice(i,1);continue;}
        if(Math.hypot(b.x-px,b.y-py)<R+(b.kind==='cone'?8:5)+(shieldT>0?8:0)){if(shieldT>0){A.add(5,[b.x,b.y-10]);snd(1400,.06,'triangle',.05);bul.splice(i,1);continue;}if(inv<=0){A.miss(10,[px,py-20]);inv=1;snd(140,.2,'sawtooth',.07);bul.splice(i,1);continue;}}
        if(b.x<-30||b.x>W+30||b.y<-30||b.y>Hh+30)bul.splice(i,1);}
      for(let i=items.length-1;i>=0;i--){const it=items[i];it.life-=dt;if(it.ty!=='tower'&&Math.hypot(it.x-px,it.y-py)<R+14){if(it.ty==='boot'){fastT=5;A.msg('👟 神行靴！5 秒內跑得更快');snd(660,.08,'triangle',.07);snd(990,.1,'triangle',.07,.07);snd(1320,.12,'triangle',.06,.14);}else if(it.ty==='shield'){shieldT=5;A.msg('🛡️ 金鐘罩！5 秒內無敵');snd(523,.15,'sine',.08);snd(784,.2,'sine',.07,.1);snd(1046,.3,'sine',.06,.2);}else A.hit(it.ty==='peach'?20:10,[it.x,it.y]);items.splice(i,1);continue;}if(it.life<=0)items.splice(i,1);}
      x.drawImage(bg,0,0);x.textAlign='center';x.textBaseline='middle';
      thorns.forEach(o=>{x.fillStyle='rgba(70,110,40,.45)';x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.fill();x.font='26px serif';x.fillText('🌿',o.x-8,o.y-4);x.fillText('🌿',o.x+10,o.y+8);});
      rocks.forEach(o=>{x.font=`${o.r*2.1}px serif`;x.fillText('🪨',o.x,o.y);});
      items.forEach(it=>{if(it.ty==='tower'){x.globalAlpha=.6+.4*Math.sin(t*20);x.font='34px serif';x.fillText('🏯',it.x,it.y);x.globalAlpha=1;return;}x.globalAlpha=it.life<1.2?(Math.floor(t*10)%2?.4:1):1;if(it.ty==='boot'||it.ty==='shield'){x.save();x.shadowColor=it.ty==='boot'?'#4fc3f7':'#ffd54f';x.shadowBlur=14+6*Math.sin(t*8);x.font='28px serif';x.fillText(it.ty==='boot'?'👟':'🛡️',it.x,it.y+Math.sin(t*5)*3);x.restore();x.globalAlpha=1;return;}x.font='26px serif';x.fillText(it.ty==='peach'?'🍑':'🪙',it.x,it.y);x.globalAlpha=1;});
      bul.forEach(b=>{if(b.kind==='cone'){x.font='18px serif';x.fillText('🌰',b.x,b.y);return;}const a=Math.atan2(b.vy,b.vx);x.save();x.translate(b.x,b.y);x.rotate(a);x.strokeStyle='#5a3d1e';x.lineWidth=2.5;x.beginPath();x.moveTo(-14,0);x.lineTo(8,0);x.stroke();x.fillStyle='#444';x.beginPath();x.moveTo(12,0);x.lineTo(5,-4);x.lineTo(5,4);x.fill();x.fillStyle='#c0392b';x.beginPath();x.moveTo(-14,0);x.lineTo(-19,-4);x.lineTo(-12,0);x.lineTo(-19,4);x.fill();x.restore();});
      if(shieldT>0){x.save();const pa=.55+.35*Math.sin(t*10);x.strokeStyle=`rgba(255,213,79,${shieldT<1.2&&Math.floor(t*10)%2?.25:pa})`;x.lineWidth=4;x.shadowColor='#ffd54f';x.shadowBlur=16;x.beginPath();x.arc(px,py,R+10,0,7);x.stroke();x.fillStyle='rgba(255,230,120,.16)';x.fill();x.restore();}
      if(fastT>0){x.save();x.globalAlpha=.35;for(let k=1;k<=3;k++){x.fillStyle='#4fc3f7';x.beginPath();x.arc(px-(IN.hold.right?1:IN.hold.left?-1:0)*k*9,py-(IN.hold.down?1:IN.hold.up?-1:0)*k*9,R-k*3,0,7);x.fill();}x.restore();}
      x.globalAlpha=inv>0&&shieldT<=0?(Math.floor(t*12)%2?.35:1):1;drawAv(x,A.img,px,py,40);x.globalAlpha=1;
      {let yy=12;x.save();x.textAlign='left';x.textBaseline='top';x.font='bold 13px sans-serif';if(fastT>0){x.fillStyle='rgba(20,80,120,.8)';x.fillText(`👟 加速 ${fastT.toFixed(1)}s`,8,yy);yy+=18;}if(shieldT>0){x.fillStyle='rgba(140,90,0,.9)';x.fillText(`🛡️ 無敵 ${shieldT.toFixed(1)}s`,8,yy);}x.restore();}
      if(slow<1){x.font='14px sans-serif';x.fillStyle='#2f5a1a';x.fillText('🐢 好難走',px,py+28);}};}});

/* 36 曲徑通幽（黑暗迷宮） */
def({id:'qujing',name:'曲徑通幽',icon:'🏮',bg:'ink',kind:'time',limit:lv=>[60,70,80][lv-1],par:[140,160,180],cat:'ctrl',
  mean:'彎彎曲曲的小路，通往幽靜深遠的地方。',
  desc:'在庭園迷宮裡找到出口 🚪！燈會一下亮、一下暗，趁亮的時候記住路。',
  how:lv=>`用${cK('方向鍵（WASD）')}、下面按鈕，或${cK('在迷宮上滑動／點角色旁邊')}走一格。走到 🚪 出口就過關（剩下的秒數會加分）。${cY('💡 燈亮時')}可以看到整個迷宮，${cK('🌑 變暗時')}只看得到身邊，要${cR('趁亮記路')}！🪙 銅錢 ${cG('+10')}、🏮 燈籠會讓燈多亮 4 秒；按 ${cK('🏮 手燈籠')}（Ⓐ／G 鍵）可以自己點亮 5 秒，一場 ${cY('2 次')}。黑暗中 🐯🐂🐍🏹 和飛來的箭都會${cK('發光')}。${lv>=2?'🐍 蛇會咬人 '+cR('-10')+'，還會停一下。':''}${lv>=3?'🕳️ 陷阱會把你'+cR('送回起點')+'！':''}🐯 老虎會在直路上${cK('來回走')}；${lv>=2?'🐂 牛在你'+cK('靠近 2 格內')+'會衝過來撞你；牆上的 🏹 會'+cK('一直射箭')+'；':''}碰到都 ${cR('-10')}。🪞 穿越鏡：踩到 A 會${cK('傳送到 B')}（B 也能傳回 A），可以抄近路！`,
  tip:lv=>'🏮 趁燈亮記路，走到 🚪 出口',
  legend:lv=>[['🚪 出口','過關'],['🪙','+10'],['🏮','亮 4 秒'],['🏮 手燈籠','一場 2 次'],['🪞 A↔B','傳送'],['🐯 來回走','-10'],...(lv>=2?[['🐂 靠近會衝','-10'],['🏹 射箭','-10'],['🐍','-10']]:[]),...(lv>=3?[['🕳️','回起點']]:[])],
  init(A){const CW=[6,7,8][A.lv-1],CH=[7,9,10][A.lv-1],C=CW*2+1,Rr=CH*2+1,cs=Math.floor(Math.min(330/C,420/Rr)),W=C*cs,Hh=Rr*cs;
    const cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['left','up','down','right','a'],{aLabel:'🏮×2'});
    const g=[];for(let r=0;r<Rr;r++){g.push(new Array(C).fill(1));}
    const st=[[0,0]],seen=new Set(['0,0']);g[1][1]=0;
    while(st.length){const [cx,cy]=st[st.length-1];const nb=shuffleR([[1,0],[-1,0],[0,1],[0,-1]],A.R).filter(([dx,dy])=>{const nx=cx+dx,ny=cy+dy;return nx>=0&&ny>=0&&nx<CW&&ny<CH&&!seen.has(nx+','+ny);});
      if(!nb.length){st.pop();continue;}const [dx,dy]=nb[0],nx=cx+dx,ny=cy+dy;seen.add(nx+','+ny);g[cy*2+1+dy][cx*2+1+dx]=0;g[ny*2+1][nx*2+1]=0;st.push([nx,ny]);}
    const loops=[0,4,7][A.lv-1];for(let k=0,tr=0;k<loops&&tr<200;tr++){const rx=1+Math.floor(A.R()*(C-2)),ry=1+Math.floor(A.R()*(Rr-2));if(g[ry][rx]!==1)continue;
      if((g[ry][rx-1]===0&&g[ry][rx+1]===0&&g[ry-1][rx]===1&&g[ry+1][rx]===1)||(g[ry-1][rx]===0&&g[ry+1][rx]===0&&g[ry][rx-1]===1&&g[ry][rx+1]===1)){g[ry][rx]=0;k++;}}
    const bfs=(sx,sy)=>{const D=new Map([[sx+','+sy,0]]),Pv=new Map(),q=[[sx,sy]];while(q.length){const [cx,cy]=q.shift();for(const [ddx,ddy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+ddx,ny=cy+ddy,k=nx+','+ny;if(g[ny]&&g[ny][nx]===0&&!D.has(k)){D.set(k,D.get(cx+','+cy)+1);Pv.set(k,cx+','+cy);q.push([nx,ny]);}}}return [D,Pv];};
    const isEdge=([c,r])=>c===1||r===1||c===C-2||r===Rr-2;const cellsE=[];for(let r=1;r<Rr;r+=2)for(let c=1;c<C;c+=2)if(isEdge([c,r]))cellsE.push([c,r]);
    const S=pickR(cellsE,A.R);const [D0,P0]=bfs(S[0],S[1]);let far=-1,E=S;D0.forEach((d,k)=>{const cr=k.split(',').map(Number);if(cr[0]%2===1&&cr[1]%2===1&&isEdge(cr)&&d>far){far=d;E=cr;}});
    const route=new Set();{let k=E[0]+','+E[1];while(k){route.add(k);k=P0.get(k);}}
    let t2=0,px=S[0],py=S[1],dx0=S[0],dy0=S[1],stun=0,light=3.5,cyc=0,cd=0,lastK=null,won=false;
    const LIT=[5,3.5,2.5][A.lv-1],DARK=[3,4.5,5.5][A.lv-1],RAD=[2.7,2.2,1.8][A.lv-1]*cs;
    const items=new Map(),floor=[];for(let r=1;r<Rr-1;r++)for(let c=1;c<C-1;c++)if(g[r][c]===0&&!(r===S[1]&&c===S[0])&&!(r===E[1]&&c===E[0])&&(D0.get(c+','+r)||0)>3)floor.push([c,r]);
    const put=(ty,n)=>{const bad=ty==='snake'||ty==='hole';for(let k=0,tr=0;k<n&&floor.length&&tr<200;tr++){const i=Math.floor(A.R()*floor.length);if(bad&&route.has(floor[i][0]+','+floor[i][1]))continue;k++;const [c,r]=floor.splice(i,1)[0];items.set(c+','+r,ty);}};
    put('coin',[6,7,8][A.lv-1]);put('lamp',[1,2,2][A.lv-1]);put('snake',[0,2,3][A.lv-1]);put('hole',[0,0,2][A.lv-1]);
    const BO=A.boost||0,NT=[1,2,2][A.lv-1]+Math.floor(BO/2),NB=[0,1,2][A.lv-1]+Math.floor((BO+1)/2),NM=[1,1,2][A.lv-1],NA=[0,1,2][A.lv-1]+Math.floor(BO/2);
    const isF=(c,r)=>g[r]&&g[r][c]===0;const [DE]=bfs(E[0],E[1]);const far4=(c,r)=>(D0.get(c+','+r)||0)>4&&(DE.get(c+','+r)||0)>4;
    const tigers=[],bulls=[],mirrors=new Map(),traps=[],arrows=[];let inv=0,tpLock='';
    /* 保證有一條不扣血的路：起點到出口的主路上不放老虎路線、牛（離主路 3 格以上才不會衝過來）、箭道 */
    A._route=[...route].reverse();
    const RA=[...route].map(k=>k.split(',').map(Number)),onR=(c,r)=>route.has(c+','+r),nearR=(c,r,m)=>RA.some(([a,b])=>Math.abs(a-c)+Math.abs(b-r)<=m);
    for(let k=0,tr=0;k<NT&&tr<300;tr++){const [c,r]=pickR(floor,A.R);if(!far4(c,r))continue;let path=[];for(const [ddx,ddy] of shuffleR([[1,0],[0,1]],A.R)){let a=0,b=0;while(isF(c-ddx*(a+1),r-ddy*(a+1)))a++;while(isF(c+ddx*(b+1),r+ddy*(b+1)))b++;if(a+b>=3){for(let s=-a;s<=b;s++)path.push([c+ddx*s,r+ddy*s]);break;}}
      if(path.length<4||path.some(([pc,pr])=>onR(pc,pr)||(D0.get(pc+','+pr)||0)<4||(DE.get(pc+','+pr)||0)<5))continue;tigers.push({path,i:0,dir:1,t:0,sp:Math.max(.22,[.5,.42,.36][A.lv-1]-BO*.03)});k++;}
    for(let k=0,tr=0;k<NB&&tr<300;tr++){const [c,r]=pickR(floor,A.R);if(!far4(c,r)||items.has(c+','+r)||nearR(c,r,3))continue;bulls.push({c,r,hc:c,hr:r,st:'idle',t:0,cool:0});k++;}
    for(let k=0,tr=0;k<NA&&tr<400;tr++){const [c,r]=pickR(floor,A.R);if(!far4(c,r))continue;const [ddx,ddy]=pickR([[1,0],[-1,0],[0,1],[0,-1]],A.R);if(isF(c-ddx,r-ddy))continue;let n=0;while(isF(c+ddx*(n+1),r+ddy*(n+1)))n++;if(n<3)continue;{let hitR=false;for(let s2=0;s2<=n;s2++)if(onR(c+ddx*s2,r+ddy*s2))hitR=true;if(hitR)continue;}traps.push({wc:c-ddx,wr:r-ddy,c,r,dx:ddx,dy:ddy,t:A.R()*2,per:Math.max(1.4,2.6-BO*.2)});k++;}
    const lane=new Set();traps.forEach(tp=>{let c=tp.c,r=tp.r;while(isF(c,r)){lane.add(c+','+r);c+=tp.dx;r+=tp.dy;}});
    const LET='ABCD';for(let k=0,tr=0;k<NM&&tr<300;tr++){const a=pickR(floor,A.R),b=pickR(floor,A.R),ka=a[0]+','+a[1],kb=b[0]+','+b[1];if(ka===kb||route.has(ka)||route.has(kb)||lane.has(ka)||lane.has(kb)||!far4(a[0],a[1])||!far4(b[0],b[1])||mirrors.has(ka)||mirrors.has(kb)||items.has(ka)||items.has(kb)||Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<6)continue;
      const col=['#7e57c2','#00897b'][k%2];mirrors.set(ka,{to:kb,lab:LET[k*2]+'→'+LET[k*2+1],col});mirrors.set(kb,{to:ka,lab:LET[k*2+1]+'→'+LET[k*2],col});k++;}
    const hitP=(why)=>{if(inv>0||won)return;A.miss(10,[px*cs+cs/2,py*cs]);A.msg(why);stun=.7;inv=1.3;snd(140,.2,'sawtooth',.07);};
    const bfsTo=(fc,fr,tc,tr2)=>{const q=[[fc,fr]],pv=new Map([[fc+','+fr,null]]);while(q.length){const [cx,cy]=q.shift();if(cx===tc&&cy===tr2)break;for(const [ddx,ddy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+ddx,ny=cy+ddy,k=nx+','+ny;if(isF(nx,ny)&&!pv.has(k)){pv.set(k,cx+','+cy);q.push([nx,ny]);}}}let k=tc+','+tr2;if(!pv.has(k))return null;let prev=pv.get(k);if(prev===null)return null;while(prev&&prev!==fc+','+fr){k=prev;prev=pv.get(k);}return k.split(',').map(Number);};
    const bfsStep=(fc,fr)=>{const q=[[fc,fr]],pv=new Map([[fc+','+fr,null]]);while(q.length){const [cx,cy]=q.shift();if(cx===px&&cy===py)break;for(const [ddx,ddy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+ddx,ny=cy+ddy,k=nx+','+ny;if(isF(nx,ny)&&!pv.has(k)){pv.set(k,cx+','+cy);q.push([nx,ny]);}}}
      let k=px+','+py;if(!pv.has(k))return null;let prev=pv.get(k);if(prev===null)return null;while(prev&&prev!==fc+','+fr){k=prev;prev=pv.get(k);}return k.split(',').map(Number);};
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh;{const b=bg.getContext('2d');b.fillStyle='#efe3c2';b.fillRect(0,0,W,Hh);
      for(let r=0;r<Rr;r++)for(let c=0;c<C;c++){if(g[r][c]!==1)continue;b.fillStyle=(r+c)%2?'#5f8a3a':'#6b9842';b.fillRect(c*cs,r*cs,cs,cs);b.fillStyle='rgba(255,255,255,.12)';b.fillRect(c*cs+2,r*cs+2,cs-4,3);}
      b.font=`${cs*.8}px serif`;b.textAlign='center';b.textBaseline='middle';b.fillText('🚪',E[0]*cs+cs/2,E[1]*cs+cs/2);b.globalAlpha=.5;b.fillText('🏁',S[0]*cs+cs/2,S[1]*cs+cs/2);b.globalAlpha=1;}
    const dk=document.createElement('canvas');dk.width=W;dk.height=Hh;const d=dk.getContext('2d');
    const step=(ddx,ddy)=>{if(A.ended||won||stun>0||ready>0)return;const nx=px+ddx,ny=py+ddy;if(g[ny]&&g[ny][nx]===0){px=nx;py=ny;snd(500,.03,'triangle',.03);
        const k=px+','+py,it=items.get(k);if(it){items.delete(k);const at=[px*cs+cs/2,py*cs];
          if(it==='coin')A.hit(10,at);else if(it==='lamp'){light=Math.max(light,4);cyc=0;A.msg('🏮 點亮燈籠！');snd(880,.2,'sine',.06);}
          else if(it==='snake'){A.miss(10,at);stun=.8;snd(140,.2,'sawtooth',.07);}else if(it==='hole'){A.miss(10,at);A.msg('🕳️ 掉進陷阱，回到起點！');px=S[0];py=S[1];dx0=px;dy0=py;stun=.5;}}
        {const k2=px+','+py,m=mirrors.get(k2);if(m&&tpLock!==k2){const [tx,ty]=m.to.split(',').map(Number);px=tx;py=ty;dx0=px;dy0=py;tpLock=m.to;A.msg('🪞 穿過鏡子，到了另一邊！');snd(990,.15,'sine',.06);snd(1480,.2,'sine',.05,.1);}else if(!m)tpLock='';}
        if(px===E[0]&&py===E[1]){won=true;A.hit(30,[px*cs+cs/2,py*cs]);A.after(300,()=>A.done());}}else snd(160,.04,'square',.03);};
    const DIR={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
    let lamps=2;
    const updLamp=()=>{const b=document.querySelector('#mgOv .mgf .k-a');if(b)b.textContent=`🏮×${lamps}`;b.style.opacity=lamps>0?'':'.55';};
    const useLamp=()=>{if(A.ended||won)return;if(lamps<=0){A.msg('🏮 手燈籠用完了');return;}lamps--;light=Math.max(light,5);updLamp();A.msg('🏮 點亮手燈籠！');snd(880,.18,'triangle',.07);};
    updLamp();
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='a'){useLamp();return;}if(!DIR[k])return;step(...DIR[k]);cd=.24;lastK=k;};
    let sx=0,sy=0;cv.addEventListener('pointerdown',e=>{e.preventDefault();[sx,sy]=cvPos(cv,e);});
    cv.addEventListener('pointerup',e=>{const [ex,ey]=cvPos(cv,e);let ddx=ex-sx,ddy=ey-sy;if(Math.hypot(ddx,ddy)<12){ddx=ex-(px*cs+cs/2);ddy=ey-(py*cs+cs/2);}
      if(Math.abs(ddx)>Math.abs(ddy))step(Math.sign(ddx),0);else step(0,Math.sign(ddy));});
    const upd=dt=>{if(inv>0)inv-=dt;
      tigers.forEach(tg=>{tg.t+=dt;if(tg.t>=tg.sp){tg.t=0;tg.i+=tg.dir;if(tg.i>=tg.path.length-1||tg.i<=0)tg.dir*=-1;tg.i=Math.max(0,Math.min(tg.path.length-1,tg.i));}const [c,r]=tg.path[tg.i];if(c===px&&r===py)hitP('🐯 被老虎撲到了！');});
      bulls.forEach(b=>{b.t+=dt;if(b.cool>0)b.cool-=dt;const dist=Math.abs(b.c-px)+Math.abs(b.r-py);
        const dh=Math.abs(b.hc-px)+Math.abs(b.hr-py);
        if(b.st!=='charge'&&b.cool<=0&&dist<=2){b.st='charge';b.t=0;snd(110,.3,'sawtooth',.07);}
        if(b.st==='charge'){if(dh>3){b.st='home';}else if(b.t>=.32){b.t=0;const n=bfsStep(b.c,b.r);if(n&&Math.abs(n[0]-b.hc)+Math.abs(n[1]-b.hr)<=3){b.c=n[0];b.r=n[1];}}}
        if(b.st==='home'){if(b.c===b.hc&&b.r===b.hr)b.st='idle';else if(b.t>=.4){b.t=0;const n=bfsTo(b.c,b.r,b.hc,b.hr);if(n){b.c=n[0];b.r=n[1];}}}
        if(b.c===px&&b.r===py){hitP('🐂 被牛撞了！');b.st='home';b.cool=2.5;}});
      traps.forEach(tp=>{tp.t+=dt;if(tp.t>=tp.per){tp.t=0;arrows.push({x:tp.c,y:tp.r,dx:tp.dx,dy:tp.dy});snd(900,.05,'square',.03);}});
      for(let i=arrows.length-1;i>=0;i--){const ar=arrows[i];ar.x+=ar.dx*7*dt;ar.y+=ar.dy*7*dt;const cc=Math.round(ar.x),rr=Math.round(ar.y);if(!isF(cc,rr)){arrows.splice(i,1);continue;}if(cc===px&&rr===py){hitP('🏹 被箭射中了！');arrows.splice(i,1);}}};
    let ready=2;
    A.onTick=(dt)=>{if(ready>0){ready-=dt;light=Math.max(light,.01);}else upd(dt);if(stun>0)stun-=dt;cd-=dt;const hk=['left','right','up','down'].find(k=>IN.hold[k]);if(hk&&cd<=0){step(...DIR[hk]);cd=.13;}
      let lit;if(light>0){light-=dt;lit=true;}else{cyc+=dt;const ph=cyc%(LIT+DARK);lit=ph>=DARK;}
      dx0+=(px-dx0)*Math.min(1,dt*16);dy0+=(py-dy0)*Math.min(1,dt*16);
      x.drawImage(bg,0,0);x.textAlign='center';x.textBaseline='middle';x.font=`${cs*.72}px serif`;
      items.forEach((ty,k)=>{const [c,r]=k.split(',').map(Number);x.fillText({coin:'🪙',lamp:'🏮',snake:'🐍',hole:'🕳️'}[ty],c*cs+cs/2,r*cs+cs/2);});
      mirrors.forEach((m,k)=>{const [c,r]=k.split(',').map(Number);x.save();x.shadowColor=m.col;x.shadowBlur=12;x.fillStyle=m.col;x.globalAlpha=.35;x.beginPath();x.arc(c*cs+cs/2,r*cs+cs/2,cs*.45,0,7);x.fill();x.restore();x.font=`${cs*.62}px serif`;x.fillText('🪞',c*cs+cs/2,r*cs+cs/2);x.font=`bold ${Math.max(9,cs*.34)}px sans-serif`;x.fillStyle=m.col;x.fillText(m.lab[0],c*cs+cs*.82,r*cs+cs*.2);x.font=`${cs*.72}px serif`;});
      traps.forEach(tp=>{x.save();x.translate(tp.wc*cs+cs/2,tp.wr*cs+cs/2);x.rotate(Math.atan2(tp.dy,tp.dx)-Math.PI/4);x.font=`${cs*.7}px serif`;x.fillText('🏹',0,0);x.restore();});
      x.strokeStyle='#4a2c1a';x.lineWidth=3;arrows.forEach(ar=>{const ax2=ar.x*cs+cs/2,ay2=ar.y*cs+cs/2;x.beginPath();x.moveTo(ax2-ar.dx*cs*.4,ay2-ar.dy*cs*.4);x.lineTo(ax2+ar.dx*cs*.4,ay2+ar.dy*cs*.4);x.stroke();x.fillStyle='#c62828';x.beginPath();x.arc(ax2+ar.dx*cs*.4,ay2+ar.dy*cs*.4,3,0,7);x.fill();});
      x.font=`${cs*.8}px serif`;tigers.forEach(tg=>{const [c,r]=tg.path[tg.i];x.fillText('🐯',c*cs+cs/2,r*cs+cs/2);});
      bulls.forEach(b=>{if(b.st==='charge'){x.fillStyle='rgba(217,52,43,.35)';x.beginPath();x.arc(b.c*cs+cs/2,b.r*cs+cs/2,cs*.55,0,7);x.fill();}x.fillText('🐂',b.c*cs+cs/2,b.r*cs+cs/2);if(b.st==='charge'){x.font=`${cs*.5}px serif`;x.fillText('💢',b.c*cs+cs*.85,b.r*cs+cs*.15);x.font=`${cs*.8}px serif`;}});
      x.font=`${cs*.72}px serif`;
      const ax=dx0*cs+cs/2,ay=dy0*cs+cs/2;x.globalAlpha=stun>0?.55:inv>0?(Math.floor(t2*12)%2?.4:1):1;drawAv(x,A.img,ax,ay,cs*1.15);x.globalAlpha=1;
      if(!lit){d.globalCompositeOperation='source-over';d.clearRect(0,0,W,Hh);d.fillStyle='rgba(12,10,24,.9)';d.fillRect(0,0,W,Hh);d.globalCompositeOperation='destination-out';
        const gr=d.createRadialGradient(ax,ay,RAD*.35,ax,ay,RAD);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=gr;d.beginPath();d.arc(ax,ay,RAD,0,7);d.fill();x.drawImage(dk,0,0);
        x.save();x.textAlign='center';x.textBaseline='middle';
        const glow=(gx,gy,col,rr)=>{const gg=x.createRadialGradient(gx,gy,0,gx,gy,rr);gg.addColorStop(0,col);gg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gg;x.beginPath();x.arc(gx,gy,rr,0,7);x.fill();};
        x.font=`${cs*.8}px serif`;
        tigers.forEach(tg=>{const [c,r]=tg.path[tg.i],gx=c*cs+cs/2,gy=r*cs+cs/2;glow(gx,gy,'rgba(255,150,60,.6)',cs*1.15);x.fillText('🐯',gx,gy);});
        bulls.forEach(b=>{const gx=b.c*cs+cs/2,gy=b.r*cs+cs/2;glow(gx,gy,b.st==='charge'?'rgba(255,70,60,.7)':'rgba(255,170,90,.55)',cs*1.15);x.fillText('🐂',gx,gy);});
        items.forEach((ty,k)=>{if(ty!=='snake')return;const [c,r]=k.split(',').map(Number),gx=c*cs+cs/2,gy=r*cs+cs/2;glow(gx,gy,'rgba(150,235,120,.55)',cs*.95);x.fillText('🐍',gx,gy);});
        traps.forEach(tp=>{const gx=tp.wc*cs+cs/2,gy=tp.wr*cs+cs/2;glow(gx,gy,'rgba(255,225,130,.55)',cs*.95);x.save();x.translate(gx,gy);x.rotate(Math.atan2(tp.dy,tp.dx)-Math.PI/4);x.font=`${cs*.7}px serif`;x.fillText('🏹',0,0);x.restore();});
        x.strokeStyle='#ffe082';x.lineWidth=3.5;x.shadowColor='#ffd54f';x.shadowBlur=12;
        arrows.forEach(ar=>{const ax2=ar.x*cs+cs/2,ay2=ar.y*cs+cs/2;glow(ax2,ay2,'rgba(255,225,130,.55)',cs*.75);x.beginPath();x.moveTo(ax2-ar.dx*cs*.4,ay2-ar.dy*cs*.4);x.lineTo(ax2+ar.dx*cs*.4,ay2+ar.dy*cs*.4);x.stroke();});
        x.restore();}
      {const ex=E[0]*cs+cs/2,ey=E[1]*cs+cs/2,pu=.5+.5*Math.sin(t2*5);t2+=dt;x.save();x.shadowColor='#ffcc33';x.shadowBlur=18+14*pu;x.strokeStyle=`rgba(255,200,40,${.6+.4*pu})`;x.lineWidth=3;x.beginPath();x.arc(ex,ey,cs*(.75+.15*pu),0,7);x.stroke();x.restore();x.font=`${cs*.95}px serif`;x.fillText('🚪',ex,ey);x.font=`bold ${Math.max(10,cs*.45)}px sans-serif`;x.fillStyle='#ffd54f';x.strokeStyle='#5a2a0a';x.lineWidth=3;x.strokeText('出口',ex,ey-cs*.95);x.fillText('出口',ex,ey-cs*.95);}
      if(ready>0){const pu=.5+.5*Math.sin(t2*10);const mark=(c,r,txt,col)=>{const mx=c*cs+cs/2,my=r*cs+cs/2;x.save();x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=16;x.beginPath();x.arc(mx,my,cs*(.9+.25*pu),0,7);x.stroke();x.restore();x.font='bold 14px sans-serif';const tw=x.measureText(txt).width+14;const ly=my-cs*1.35<14?my+cs*1.4:my-cs*1.35;const lx=Math.max(tw/2+2,Math.min(W-tw/2-2,mx));x.fillStyle=col;x.fillRect(lx-tw/2,ly-11,tw,22);x.fillStyle='#fff';x.fillText(txt,lx,ly);};
        mark(px,py,'👤 你在這裡','#1e88e5');mark(E[0],E[1],'🚪 出口','#e53935');x.fillStyle='rgba(0,0,0,.45)';x.fillRect(W/2-70,Hh/2-24,140,48);x.fillStyle='#ffd54f';x.font='bold 24px sans-serif';x.fillText(`預備 ${Math.ceil(ready)}`,W/2,Hh/2);}
      let left;if(light>0)left=light;else{const ph=cyc%(LIT+DARK);left=lit?LIT+DARK-ph:DARK-ph;}
      x.font='bold 15px sans-serif';x.fillStyle=lit?'#7a3b12':'#ffd54f';x.fillText(`${light>0?'🏮 燈籠':lit?'💡 亮燈':'🌑 黑暗'} ${Math.ceil(left)}`,W/2,cs*.5);};}});

/* 37 鶴立雞群（找出不一樣的） */
def({id:'heli',name:'鶴立雞群',icon:'🦢',bg:'paper',kind:'score',limit:()=>30,par:[150,170,190],cat:'eye',
  mean:'像一隻鶴站在雞群中，比喻一個人的才能或外表特別突出。',
  desc:'一大堆同類的東西裡，混了不一樣的！快把它找出來。',
  how:lv=>`畫面上幾乎都是同一類東西，其中有${lv>=3?cR('兩個'):'一個'}${cK('不同類')}的，點它！找到 ${cG('+15')}，2 秒內找到再 ${cG('+10')}；點錯${cR('扣 1.5 秒')}（亂點時間很快用完）。找完會換下一盤。`,
  tip:lv=>`🦢 找出${lv>=3?'兩個':'一個'}「不同類」的東西`,
  legend:lv=>[['找到','+15'],['2 秒內','+10'],['點錯','-1.5 秒']],
  init(A){const CAT=[['🚗 車子',['🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜']],['🌿 植物',['🌲','🌳','🌴','🌵','🌾','🌿','☘️','🍀','🌱','🎋','🍁','🌷','🌹','🌻','🌼','🌸']],
      ['🍜 食物',['🍔','🍟','🍕','🌭','🥪','🌮','🍜','🍝','🍣','🍙','🍚','🍛','🥟','🍩','🍪','🎂','🍰']],['🐼 動物',['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵']],
      ['✏️ 文具器物',['✏️','📏','📐','✂️','📎','🖊️','🖌️','🖍️','📒','📕','📚','🔑','🔒','🔨','🔧']],['🐟 水中生物',['🐟','🐠','🐡','🦈','🐙','🦑','🦐','🦀','🐳','🐬']],
      ['🍎 水果',['🍎','🍊','🍋','🍇','🍉','🍓','🍑','🍒','🍍','🥝','🍌','🍐']],['⚽ 球類運動',['⚽','🏀','🏈','⚾','🎾','🏐','🏉','🎱','🏓','🏸']],['🎵 樂器',['🎸','🎹','🎺','🎻','🥁','🪕','🎷','🪈','🪇','🔔']],['👕 衣物',['👕','👖','👗','🧥','🧣','🧤','🧦','👟','👒','🎩','👘','🥾']],['✈️ 交通工具',['✈️','🚀','🚁','⛵','🚢','🚂','🚲','🛵','🛶','🚡']],['🌦️ 天氣',['☀️','🌤️','⛅','🌧️','⛈️','🌩️','❄️','🌈','🌪️','🌫️']],['🏠 建築',['🏠','🏯','🏰','⛩️','🏛️','🏢','🏫','🏥','🏦','⛪']],['🔧 工具',['🔨','🔧','🪛','🪚','⛏️','🪓','🧰','🔩','🪜','🧲']],['🍬 甜點',['🍬','🍭','🍫','🍩','🍪','🎂','🍰','🧁','🍮','🍦']]];
    const N=[4,5,6][A.lv-1],K=A.lv>=3?2:1;
    const head=mk('div','font-size:20px;font-weight:900;text-align:center;margin:4px 0;color:#5a2a0a');const grid=mk('div',`display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;max-width:${N*66}px;margin:0 auto`);
    A.stage.append(head,grid);let lastCat=-1,found=0,shown=0;
    const board=()=>{let ci;do{ci=Math.floor(A.R()*CAT.length);}while(ci===lastCat);lastCat=ci;const main=CAT[ci];let oi;do{oi=Math.floor(A.R()*CAT.length);}while(oi===ci);const odd=CAT[oi];
      const cells=[];for(let i=0;i<N*N-K;i++)cells.push({e:pickR(main[1],A.R),odd:false});for(let i=0;i<K;i++)cells.push({e:pickR(odd[1],A.R),odd:true});
      const arr=shuffleR(cells,A.R);found=0;shown=A.t();head.innerHTML=`找出 <span style="color:#d9342b">${K}</span> 個不一樣的！`;grid.innerHTML='';
      arr.forEach(c=>{const b=mk('button',`font-size:${[40,34,28][A.lv-1]}px;aspect-ratio:1;border-radius:12px;border:3px solid #e2cfa6;background:#fffdf7;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;transform:rotate(${Math.floor(A.R()*16-8)}deg)`,c.e);
        b.onclick=()=>{if(A.ended||b.dataset.ok)return;if(c.odd){b.dataset.ok=1;b.style.background='#d8f5e0';b.style.borderColor='#2e8b57';b.style.transform='scale(1.12)';const q=A.t()-shown<2000;A.hit(q?25:15,b);if(q)A.msg('⚡ 眼明手快！');found++;
            if(found>=K)A.after(450,board);}else{flashBad(b);A.cut(1500,b);}};grid.appendChild(b);});};
    board();}});

/* 38 步步高升（小朋友上樓梯：角色自己走，只按跳；可蹬牆、可長按大跳；畫面往上捲，跳到塔頂） */
def({id:'bubu',name:'步步高升',icon:'🪜',bg:'ink',kind:'time',limit:lv=>[55,65,75][lv-1],bonus:2,par:[260,320,380],cat:'ctrl',
  mean:'一步一步往上升，比喻職位、地位不斷提高。',
  desc:'書生在高塔裡自己左右走個不停，你只要抓準時機按「跳」，一層層跳到塔頂的 🏯！',
  how:lv=>`角色會${cK('自己左右走')}，碰到牆會轉頭。你有兩個跳：${cK('🦘 小跳')}（G／空白鍵／手把Ⓐ，或點畫面）跳一層、${cK('🚀 大跳')}（H／⬆️／W／手把Ⓑ）跳兩層。在空中${cK('碰到牆的瞬間按小跳')}可以${cY('蹬牆反彈')}（大跳只能在石板上用，空中會顯示 ✖）！畫面會${cR('一直往上捲，越來越快')}，掉出畫面下方 ${cR('-30')}（分數模式少 1 命），下面一層會變成整片地面，畫面重新慢慢捲。每上新的一層 ${cG('+10')}、🪙 ${cG('+10')}、🍑 ${cG('+25')}；${cY('空中')}飄著的 🖌️ 毛筆 ${cG('+20')}、📚📜 書卷 ${cG('+15')}，跳過去碰到就拿到！跳到 🏯 塔頂就過關（剩下秒數加分）。${lv>=2?cR('🌵 紅色尖刺')+' 擋在石板中間，走過去會 '+cR('-15')+'，要小跳越過！':''}${lv>=3?cK('有的石板會左右移動')+'！':''}有些樓層會用 📦 木箱隔開，也會有跨好幾層的 🧱 石柱把塔隔成兩邊（碰到會轉頭，不扣分，可以蹬牆）；也有一直上下移動的 🪜 電梯，站上去照樣會走，可以搭它往上（不一定要走）。每 10 層是一整片地板。`,
  tip:lv=>'🪜 小跳、大跳、蹬牆，一路往上',
  legend:lv=>[['新的一層','+10'],['🪙','+10'],['🍑','+25'],['🖌️ 空中毛筆','+20'],['📚📜 空中書卷','+15'],['🏯 塔頂','過關'],['掉出畫面','-30'],...(lv>=2?[['🔺 紅色尖刺','-15']]:[]),...(lv>=3?[['↔ 移動石板','小心']]:[])],
  init(A){const BO=A.boost||0,W=330,Hh=440,GAP=64,WR=[[105,150],[95,138],[86,126]][A.lv-1],WALL=12,EN=!!A.endless;let NF=EN?30:[25,32,40][A.lv-1]+BO*5;
    const cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);padBtns(['a','up'],{aLabel:'🦘 小跳',cls:''});let BIG=null;try{const bs=H.f.querySelectorAll('button');if(bs[1]){bs[1].textContent='🚀 大跳';BIG=bs[1];}}catch(e){}let bigOff=null;
    const P=[{y:0,x1:WALL,x2:W-WALL,g:1,i:0}],AIR=[],CRT=[],LD=[];let PIL=null;const EXP=[];
    const inPil=(i)=>PIL&&i>PIL.i0&&i<PIL.i1;const pilHit=(a,b)=>CRT.some(c=>c.pil&&a<c.x2+6&&b>c.x1-6&&true);
    const BX0=BO;const addP=i=>{if(i===NF&&!EN){P.push({y:-i*GAP,x1:WALL,x2:W-WALL,top:1,i});return;}const DF=EN?Math.min(5,Math.floor(i/25)):0,BX=BO+DF;const pr=P[i-1];let w=Math.max(60,WR[0]-DF*6)+A.R()*(Math.max(80,WR[1]-DF*8)-Math.max(60,WR[0]-DF*6));let x1,tr=0;
      do{x1=WALL+2+A.R()*(W-2*WALL-4-w);tr++;}while(tr<60&&((inPil(i)&&x1<PIL.x2+8&&x1+w>PIL.x1-8)||(!inPil(i)||tr<30)&&(Math.abs((x1+w/2)-(pr.x1+pr.x2)/2)<40||Math.abs((x1+w/2)-(pr.x1+pr.x2)/2)>170)));
      if(inPil(i)){const L0=PIL.x1-8-WALL-2,R0=W-WALL-2-(PIL.x2+8),fitL=()=>{const ww=Math.min(w,L0);return [WALL+2+A.R()*Math.max(0,L0-ww),ww];},fitR=()=>{const ww=Math.min(w,R0);return [PIL.x2+8+A.R()*Math.max(0,R0-ww),ww];};
        if(PIL.mid){const a=PIL.sA?fitL():fitR(),b=PIL.sA?fitR():fitL();x1=a[0];w=a[1];EXP.push({x1:b[0],x2:b[0]+b[1],y:-i*GAP,i,ex:1});}
        else if(x1<PIL.x2+8&&x1+w>PIL.x1-8){const a=L0>=R0?fitL():fitR();x1=a[0];w=a[1];}}
      const full=i%10===0,p={y:-i*GAP,x1:full?WALL:x1,x2:full?W-WALL:x1+w,i,mv:!full&&!inPil(i)&&(A.lv>=3||BX>=2)&&i>3&&A.R()<.25+BX*.05?(A.R()<.5?1:-1):0,ph:A.R()*6,full};
      if(PIL&&i>=PIL.i1)PIL=null;
      if(!PIL&&!full&&i>4&&i<NF-8&&A.R()<[.07,.09,.11][A.lv-1]+BX0*.02){const k=3+Math.floor(A.R()*4),mid=A.R()<.5,pw=mid?36+A.R()*20:40+A.R()*30,side=A.R()<.5,px1=mid?W/2-pw/2+(A.R()-.5)*40:(side?WALL:W-WALL-pw);
        PIL={i0:i,i1:i+k,x1:px1,x2:px1+pw,mid,sA:A.R()<.5};p.x1=WALL;p.x2=W-WALL;p.full=1;CRT.push({x1:px1,x2:px1+pw,y:-(i+k)*GAP+22,base:p.y,i,pil:1});}
      if((A.lv>=2||BX)&&i>3&&!p.mv&&!p.full&&!inPil(i)&&A.R()<.2+BX*.06){const w2=Math.min(W-2*WALL-8,Math.max(w+50,165));let c=(p.x1+p.x2)/2;p.x1=Math.max(WALL+4,Math.min(W-WALL-4-w2,c-w2/2));p.x2=p.x1+w2;const sw=18,s1=40+A.R()*(w2-80-sw);p.sp=[s1,s1+sw];}
      if(i>3&&!p.mv&&!p.sp&&!p.full&&!PIL&&A.R()<[.14,.2,.24][A.lv-1]+BX0*.03){p.x1=WALL;p.x2=W-WALL;const fw=p.x2-p.x1,S=16,bw=Math.max(2,Math.round(fw*(.2+A.R()*.13)/S))*S,rows=A.R()<.4?1:A.R()<.6?2:3,pos=pickR(['L','R','M','M'],A.R);
        const bx1=pos==='L'?p.x1:pos==='R'?p.x2-bw:p.x1+fw*(.3+A.R()*.4)-bw/2;CRT.push({x1:bx1,x2:bx1+bw,y:p.y-rows*S,base:p.y,i,rows,box:1});p.boxed=1;}
      if(i>2&&!PIL&&A.R()<[.08,.12,.14][A.lv-1]){const lw2=84,c=(p.x1+p.x2)/2,lx=c<W/2?Math.min(W-WALL-lw2-6,c+70+A.R()*60):Math.max(WALL+6,c-70-lw2-A.R()*60),k=A.R()<.6?1:2;LD.push({x1:lx,x2:lx+lw2,base:p.y,amp:GAP*k,sp:.9+A.R()*.5+A.lv*.15,ph:A.R()*6,i,y:p.y,ladder:1});}
      const r=A.R();if(p.boxed){}else if(r<.28)p.it={k:'coin',o:12+A.R()*(w-24)};else if(r<.33)p.it={k:'peach',o:12+A.R()*(w-24)};P.push(p);
      if(i>1&&A.R()<.32){const ax=WALL+24+A.R()*(W-2*WALL-48);if(!(PIL&&ax>PIL.x1-16&&ax<PIL.x2+16))AIR.push({x:ax,y:p.y+GAP*.45-A.R()*GAP*.5,k:pickR(['🖌️','📚','📜'],A.R),ph:A.R()*6});}};
    for(let i=1;i<=NF;i++)addP(i);
    let t=0;const off=p=>p.mv?Math.sin(t*1.3+p.ph)*38*p.mv:0;
    const SP=[118,132,146][A.lv-1]+BO*10,G=1700,JV=-560;
    let wk=0,px=W/2,py=0,dir=1,vy=0,on=P[0],camY=-Hh+46,best=0,inv=0,hold=0,offT=0,wallT=0,won=false,ts=0;
    const press=big=>{if(A.ended||won||wk>0)return;const J=big?JV*1.42:JV;
      if(on||offT>0){vy=J;on=null;offT=0;snd(big?440:560,.08,'triangle',.06);if(big)snd(660,.1,'triangle',.04,.05);}
      else if(wallT>0&&!big){vy=J*1.05;wallT=0;A.msg('🧱 蹬牆！');snd(760,.08,'square',.05);snd(1020,.08,'triangle',.04,.05);}};
    A.useB=true;IN.useB=true;A.onKey=(k,dn)=>{if(!dn)return;if(k==='a')press(false);else if(k==='up'||k==='b')press(true);};
    cv.addEventListener('pointerdown',e=>{e.preventDefault();press(false);});
    const bg=document.createElement('canvas');bg.width=W;bg.height=Hh;{const b=bg.getContext('2d');const gr=b.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#3b2a22');gr.addColorStop(1,'#5a3b2a');b.fillStyle=gr;b.fillRect(0,0,W,Hh);}
    const respawn=()=>{const k=Math.max(0,best-1),p=P[k];p.x1=WALL;p.x2=W-WALL;p.mv=0;p.sp=null;p.g=1;
      on=p;py=p.y;px=W/2;{const c=CRT.find(c=>c.pil&&p.y<=c.base+1&&p.y>c.y&&px>c.x1-14&&px<c.x2+14);if(c)px=c.x1-WALL>W-WALL-c.x2?Math.max(WALL+20,c.x1-30):Math.min(W-WALL-20,c.x2+30);}vy=0;inv=1.6;hold=2.5;ts=0;wk=.5;camY=p.y-Hh+46;A.msg(`😱 掉下去了！從第 ${k} 層重新開始`);};
    const grab=p=>{if(!p||!p.it)return;const o=off(p);if(Math.abs(p.x1+o+p.it.o-px)<22){const k=p.it.k;p.it=null;A.hit(k==='peach'?25:10,[px,py-camY-30]);}};
    A.onTick=(dt)=>{t+=dt;if(inv>0)inv-=dt;if(offT>0)offT-=dt;if(wallT>0)wallT-=dt;
      LD.forEach(l=>{l.y=l.base-l.amp*(.5-.5*Math.cos(t*l.sp+l.ph));});if(on&&on.ladder)py=on.y;
      if(on&&on.mv){const o0=on._o==null?off(on):on._o;px+=off(on)-o0;}P.forEach(p=>{if(p.mv)p._o=off(p);});
      if(wk>0)wk-=dt;else px+=dir*SP*dt;if(px>W-WALL-12){px=W-WALL-12;dir=-1;if(!on)wallT=.22;}if(px<WALL+12){px=WALL+12;dir=1;if(!on)wallT=.22;}
      for(const b of CRT){if(py>b.y+1&&py-34<b.base&&px+11>b.x1&&px-11<b.x2){if(dir>0){px=b.x1-11;dir=-1;}else{px=b.x2+11;dir=1;}if(!on)wallT=.22;break;}}
      if(on){const o=off(on);if(px<on.x1+o-8||px>on.x2+o+8){on=null;vy=0;offT=.09;}}
      if(!on){vy+=G*dt;const ny=py+vy*dt;
        if(vy>0){for(const p of P){const o=off(p);if(py<=p.y+1&&ny>=p.y&&px>=p.x1+o-8&&px<=p.x2+o+8){on=p;break;}}if(!on)for(const p of CRT.concat(LD,EXP)){if(py<=p.y+4&&ny>=p.y&&px>=p.x1-6&&px<=p.x2+6){on=p;break;}}}
        if(on){py=on.y;vy=0;wallT=0;if(on.i>best){const gn=on.i-best;best=on.i;A.add(10*gn,[px,py-camY-30],true);snd(620+best*6,.05,'square',.03);}
          if(on.sp&&inv<=0){const o=off(on);if(px>=on.x1+o+on.sp[0]-8&&px<=on.x1+o+on.sp[1]+8){A.miss(15,[px,py-camY]);inv=1;snd(150,.2,'sawtooth',.07);}}
          if(on&&on.top&&!won){won=true;A.hit(30,[px,py-camY-40]);A.msg('🏯 登上塔頂！');A.after(500,()=>A.done());}
          grab(on);}
        else py=ny;}
      else grab(on);
      if(on&&on.sp&&inv<=0){const o=off(on);if(px>=on.x1+o+on.sp[0]-10&&px<=on.x1+o+on.sp[1]+10){A.miss(15,[px,py-camY]);inv=1;snd(150,.2,'sawtooth',.07);}}
      for(let k=AIR.length-1;k>=0;k--){const a=AIR[k];if(Math.hypot(a.x-px,a.y-(py-20))<26){A.hit(a.k==='🖌️'?20:15,[a.x,a.y-camY]);snd(1180,.1,'sine',.06);snd(1480,.12,'sine',.04,.06);AIR.splice(k,1);}}
      {const off2=!(on||offT>0);if(BIG&&off2!==bigOff){bigOff=off2;BIG.textContent=off2?'🚀 大跳 ✖':'🚀 大跳';BIG.style.opacity=off2?'.4':'1';BIG.style.filter=off2?'grayscale(1)':'';}}
      if(hold>0)hold-=dt;else if(!won){ts+=dt;if(ts>2.5){const v=[14,20,26][A.lv-1]+BO*4+(ts-2.5)*[.4,.55,.7][A.lv-1];camY-=v*dt;}}
      if(EN&&best>NF-15){const n0=NF;NF+=20;for(let i=n0+1;i<=NF;i++)addP(i);for(let k=AIR.length-1;k>=0;k--)if(AIR[k].y-camY>Hh+200)AIR.splice(k,1);for(const arr of [CRT,LD,EXP])for(let k=arr.length-1;k>=0;k--)if(arr[k].base-camY>Hh+400&&arr[k]!==on)arr.splice(k,1);}
      const topY=EN?-1e9:-NF*GAP-Hh+90;if(py-camY<Hh*.4)camY=py-Hh*.4;if(camY<topY)camY=topY;
      if(py-camY>Hh+30&&!A.dying){A.miss(30,[W/2,Hh-40]);snd(120,.4,'sawtooth',.08);if(!A.dying)respawn();}
      x.drawImage(bg,0,0);x.globalAlpha=.16;x.strokeStyle='#e8c99a';x.lineWidth=1;const so=((-camY*.6)%22+22)%22;for(let yy=-22+so;yy<Hh;yy+=22){const odd=Math.floor((yy-so+camY*.6)/22)%2;for(let xx=odd?20:0;xx<W;xx+=40)x.strokeRect(xx,yy,40,22);}x.globalAlpha=1;
      x.fillStyle='#8a5a3a';x.fillRect(0,0,WALL,Hh);x.fillRect(W-WALL,0,WALL,Hh);x.fillStyle='rgba(0,0,0,.25)';for(let yy=(-camY%24+24)%24-24;yy<Hh;yy+=24){x.fillRect(0,yy,WALL,2);x.fillRect(W-WALL,yy+12,WALL,2);}
      if(wallT>0){x.fillStyle='rgba(255,220,120,.5)';x.fillRect(dir>0?0:W-WALL,0,WALL,Hh);}
      x.textAlign='center';x.textBaseline='middle';
      P.forEach(p=>{const sy=p.y-camY;if(sy<-60||sy>Hh+20)return;const o=off(p),x1=p.x1+o,x2=p.x2+o;
        x.fillStyle=p.top?'#c9952e':p.g?'#7b6a4a':'#d9a066';x.fillRect(x1,sy,x2-x1,11);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(x1,sy,x2-x1,3);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(x1,sy+9,x2-x1,3);
        if(p.mv){x.font='11px sans-serif';x.fillStyle='#fff';x.fillText('↔',x1+8,sy+6);}
        if(p.sp){const sx=x1+p.sp[0];x.save();x.shadowColor='#ff1744';x.shadowBlur=12;x.fillStyle='#d32f2f';x.fillRect(sx-4,sy,p.sp[1]-p.sp[0]+8,11);x.fillStyle='#ff5252';x.beginPath();for(let s=0;s<3;s++){const bx=sx-3+s*8;x.moveTo(bx,sy);x.lineTo(bx+4,sy-14);x.lineTo(bx+8,sy);}x.fill();x.restore();}
        if(p.it){x.save();x.shadowColor='#ffd54f';x.shadowBlur=16+6*Math.sin(t*6);x.font='20px serif';x.fillText(p.it.k==='peach'?'🍑':'🪙',x1+p.it.o,sy-12);x.restore();}
        if(p.top){x.font='46px serif';x.fillText('🏯',W/2,sy-30);}
        if(p.i&&p.i%5===0&&!p.top){x.font='bold 11px sans-serif';x.fillStyle='rgba(255,230,180,.75)';x.fillText(p.i+'F',W-WALL-16,sy-8);}});
      EXP.forEach(p=>{const sy=p.y-camY;if(sy<-20||sy>Hh+20)return;x.fillStyle='#d9a066';x.fillRect(p.x1,sy,p.x2-p.x1,11);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(p.x1,sy,p.x2-p.x1,3);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(p.x1,sy+9,p.x2-p.x1,3);});
      LD.forEach(l=>{const sy=l.y-camY;if(sy<-40||sy>Hh+40)return;x.strokeStyle='rgba(255,210,122,.35)';x.setLineDash([5,5]);x.beginPath();x.moveTo((l.x1+l.x2)/2,l.base-camY-6);x.lineTo((l.x1+l.x2)/2,l.base-l.amp-camY-6);x.stroke();x.setLineDash([]);
        x.fillStyle='#e8b10a';x.fillRect(l.x1,sy,l.x2-l.x1,8);x.strokeStyle='#a8741a';x.lineWidth=3;x.beginPath();x.moveTo(l.x1+5,sy);x.lineTo(l.x1+5,sy-26);x.moveTo(l.x2-5,sy);x.lineTo(l.x2-5,sy-26);for(let r2=1;r2<=2;r2++){x.moveTo(l.x1+5,sy-r2*9);x.lineTo(l.x2-5,sy-r2*9);}x.stroke();});
      CRT.forEach(b=>{if(b.pil){const sy=b.y-camY,ey=b.base-camY;if(ey<-10||sy>Hh+10)return;x.fillStyle='#7a5a3a';x.fillRect(b.x1,sy,b.x2-b.x1,ey-sy);x.strokeStyle='#5a3f26';x.lineWidth=1.5;for(let yy=sy,k=0;yy<ey;yy+=22,k++){x.beginPath();x.moveTo(b.x1,yy);x.lineTo(b.x2,yy);x.stroke();const mx=b.x1+(b.x2-b.x1)*(k%2?.33:.66);x.beginPath();x.moveTo(mx,yy);x.lineTo(mx,Math.min(ey,yy+22));x.stroke();}x.fillStyle='rgba(255,255,255,.18)';x.fillRect(b.x1,sy,b.x2-b.x1,4);return;}
        const sy=b.y-camY;if(sy<-80||sy>Hh+20)return;const S=16;for(let r2=0;r2<b.rows;r2++)for(let xx=b.x1;xx<b.x2-1;xx+=S){const yy=sy+r2*S;x.fillStyle=(r2+(xx-b.x1)/S)%2?'#a0703f':'#b07d48';x.fillRect(xx,yy,S,S);x.strokeStyle='#6b4423';x.lineWidth=1.5;x.strokeRect(xx+.75,yy+.75,S-1.5,S-1.5);x.beginPath();x.moveTo(xx+2,yy+2);x.lineTo(xx+S-2,yy+S-2);x.moveTo(xx+S-2,yy+2);x.lineTo(xx+2,yy+S-2);x.stroke();}});
      AIR.forEach(a=>{const sy=a.y-camY+Math.sin(t*3+a.ph)*4;if(sy<-30||sy>Hh+30)return;x.save();x.shadowColor='#ffe082';x.shadowBlur=18;x.fillStyle='rgba(255,235,150,.35)';x.beginPath();x.arc(a.x,sy,15,0,7);x.fill();x.font='22px serif';x.fillText(a.k,a.x,sy);x.restore();});
      x.globalAlpha=inv>0?.35:1;x.save();x.translate(px,py-camY-20);if(dir<0)x.scale(-1,1);drawAv(x,A.img,0,0,40);x.restore();x.globalAlpha=1;
      const dg=Math.max(0,Math.min(1,(py-camY-Hh*.6)/(Hh*.4)));if(dg>0){const gr=x.createLinearGradient(0,Hh-70,0,Hh);gr.addColorStop(0,'rgba(217,52,43,0)');gr.addColorStop(1,`rgba(217,52,43,${.55*dg})`);x.fillStyle=gr;x.fillRect(0,Hh-70,W,70);}
      x.font='bold 18px sans-serif';x.fillStyle='#ffe08a';x.strokeStyle='#3b2a22';x.lineWidth=4;const s=EN?`🪜 ${best} F`:`🪜 ${best} / ${NF} F`;x.strokeText(s,W/2,18);x.fillText(s,W/2,18);};}});

const CATOF={yichu:'react',baibu:'react',dacao:'react',mubu:'react',wuyi:'react',dangji:'react',yijian:'react',antu:'eye',mingcha:'eye',jingran:'eye',shuyi:'eye',guomu:'mem',niannian:'mem',sizeng:'mem',pojing:'puzzle',qiao:'puzzle',dayu:'puzzle',lianlian:'puzzle',peidui:'puzzle',rulu:'puzzle',zizi:'puzzle',guiju:'ctrl',ganlin:'ctrl',chema:'ctrl',wenru:'ctrl',zuoyou:'ctrl',jianfeng:'ctrl',yigu:'react',gaoshan:'react',yiji:'react',shuowen:'puzzle',yaowen:'puzzle',bihua:'eye',shunshui:'ctrl',xianxiang:'ctrl',qujing:'ctrl',heli:'eye',bubu:'ctrl'};
GAMES.forEach(g=>{g.cat=CATOF[g.id]||g.cat||'puzzle';});
(function(){const X={
  yijian:lv=>[['💨 風','把箭吹歪']],antu:lv=>[['🌫️ 霧','遮住格子']],mingcha:lv=>[['🍂 落葉','遮住左圖']],peidui:lv=>lv>=3?[['🌫️ 霧','遮住']]:[],
  guiju:lv=>[['💨 狂風','看不清楚']],wenru:lv=>[['💨 強風','把你吹走']],ganlin:lv=>[['🐦 鳥','會丟 💩']],
  jianfeng:lv=>lv>=3?[['🔄','突然反轉']]:[]};
  Object.keys(X).forEach(id=>{const g=GAMES.find(x=>x.id===id);if(!g||!g.legend)return;const o=g.legend;g.legend=lv=>[...o(lv),...X[id](lv)];});
  const S=(id,f)=>{const g=GAMES.find(x=>x.id===id);if(g)g.legend=f;};
  S('chema',lv=>[['🪙','+15'],['🏯 走到對面','+50'],['🍵 熱茶','車馬變慢'],['🐎🐂'+(lv>=2?'🐪🐗🐐🐃':'🐐')+' 撞到','-10'],...(lv>=2?[['🌊 落水','-10'],['💧 水漬','停一下'],['⚠️ 赤兔馬','超快']]:[]),...(lv>=3?[['🌙 回程','更快']]:[])]);
  S('xianxiang',lv=>[['每撐 1 秒','+3'],['🍑','+20'],['🪙','+10'],['🏹🌰 打中','-10'],['🪨 石頭','擋路擋箭'],['🌿 荊棘','變慢'],...(lv>=3?[['🏯 箭樓','環射']]:[])]);
  S('rulu',lv=>[['🪙','+15'],['⭐ 金幣','+30'],['🚪 出口','+30'],['卡住重來','-10']]);
})();
(function(){const X2={
  yigu:lv=>[['🐇／🐢','節奏變快／變慢']],
  yiji:lv=>[...(lv>=2?[['🐢 慢球','晚一點揮'],['🌀 旋轉球','會轉彎']]:[]),...(lv>=3?[['⚡ 疾球','要更早揮']]:[])],
  rulu:lv=>[['🌊🐟 河水','不能走'],['💧 碎冰','走過就碎，不能再踩']],
  bubu:lv=>[['🧱 蹬牆','碰牆時小跳反彈']],
  chema:lv=>[['🔄 動物掉頭','先倒數 3 秒'],['🌳🌲 分隔島的樹','擋路'],['🪨 路上石頭','擋人，動物照樣通過'],['🗿 石像','擋人，動物撞到就消失']],
  dacao:lv=>[['🌿 草叢','東西會從這裡冒出來'],['💨','被炸過，暫時空著']],
  qujing:lv=>[['🏁','起點']]};
  Object.keys(X2).forEach(id=>{const g=GAMES.find(x=>x.id===id);if(!g||!g.legend)return;const o=g.legend;g.legend=lv=>[...o(lv),...X2[id](lv)];});})();
{const q=GAMES.find(x=>x.id==='qujing');if(q)q.hpTimed=1;}
['yigu','gaoshan'].forEach(id=>{const g=GAMES.find(x=>x.id===id);if(g){g.noBgm=1;g.hpSoft=4;}});
['yigu','gaoshan','bubu','zuoyou','shunshui'].forEach(id=>{const g=GAMES.find(x=>x.id===id);if(g)g.hpEndless=1;});
GAMES.sort((a,b)=>Object.keys(CATS).indexOf(a.cat)-Object.keys(CATS).indexOf(b.cat));
{const gm=GAMES.find(g=>g.id==='guomu');if(gm)gm.limit=()=>60;}
/* 咬文嚼字（注音）、一擊即中（棒球）是隱藏小遊戲：輸入密碼 1925 才會出現 */
{const HG=['yaowen','yiji'].map(id=>GAMES.find(g=>g.id===id)).filter(Boolean);const hg=HG[0];if(HG.length){HG.forEach(h=>{h.hidden=true;GAMES.splice(GAMES.indexOf(h),1);});
  const unlockHidden=()=>{if(GAMES.includes(hg))return;HG.forEach(h=>GAMES.push(h));GAMES.sort((a,b)=>Object.keys(CATS).indexOf(a.cat)-Object.keys(CATS).indexOf(b.cat));try{if(typeof renderSetup==='function'&&document.querySelector('#setup.on,#setup.screen.on'))renderSetup();}catch(e){}};
  window.__mgHG=HG;  window.__mgHidden=unlockHidden;setInterval(()=>{try{if(typeof UNLOCK==='object'&&UNLOCK&&UNLOCK.mg)unlockHidden();}catch(e){}},1000);}}

/* 一蹴而就：阿茲特克球賽（蓄力踢球穿過石環） */
def({id:'yicu',name:'一蹴而就',icon:'⚽',bg:'ink',kind:'score',limit:()=>35,par:[110,100,90],cat:'ctrl',
  mean:'踢一腳就完成了；比喻事情很容易，一下子就能做好。',
  desc:'古代阿茲特克人的球賽！牆上的石環會左右移動，看準時機蓄力把球踢上去，讓球穿過石環！',
  how:lv=>`右邊的力量條會自己上下跑，按 ${cK('G／手把Ⓐ／點畫面')}把力量${cK('鎖住')}（想重選再按一次 G）。力量要停在${cG('綠色區')}，球才會飛到石環的高度。鎖住後用 ${cK('◀ ▶（A／D）')}調發射角度、${cK('▲（W）')}拉回正中間，畫面上的紅色虛線和準心就是球會飛到的地方；看準石環的位置，按 ${cK('H／手把Ⓑ')}發射。穿過石環 ${cG('+10')}、正中心 ${cG('+20')}；沒踢進${cK('不扣分')}。${lv>=2?cB('💨 風')+'會把球吹偏，看上面的風向！':''}${lv>=3?cR('🧤 守門員')+'會左右擋球，石環也會忽高忽低！':''}`,
  tip:lv=>'⚽ G 鎖力量 → ◀ ▶ 調角度 → H 發射',
  legend:lv=>[['穿過石環','+10'],['正中心','+20'],['沒進','不扣分'],...(lv>=3?[['被守門員擋','不扣分']]:[])],
  init(A){const W=380,Hh=440,cv=document.createElement('canvas'),x=canvasFit(cv,W,Hh);A.cv=cv;A.stage.appendChild(cv);
    padBtns(['left','up','right','a','b'],{cls:'',aLabel:'🔒 鎖定 G',bLabel:'⚽ 發射 H'});
    A.useB=true;IN.useB=true;
    try{const bb=H.f.querySelectorAll('button');['◀','▲','▶'].forEach((tx,i)=>{if(bb[i])bb[i].textContent=tx;});
      bb.forEach(b=>{b.style.flex='1 1 0';b.style.minWidth='0';b.style.maxWidth='none';b.style.fontSize='16px';b.style.padding='10px 4px';});
      if(bb[3]){bb[3].style.background='#c0392b';bb[3].style.color='#fff';bb[3].style.flex='1.3 1 0';}
      if(bb[4]){bb[4].style.background='#1b7f4b';bb[4].style.color='#fff';bb[4].style.flex='1.3 1 0';}}catch(e){}
    const rr=[34,27,22][A.lv-1],rs=[.9,1.25,1.6][A.lv-1];let t=0,ph=0,ringY=96,ringYt=96,locked=false,ang=0,pw=0,pd=1,ball=null,wind=0,cool=0,msg='',mt=0;
    const AMAX=38,DUR=.75;
    const keeper={x:W/2,v:110,on:A.lv>=3};const bx0=W/2,by0=Hh-62;
    const ringX=()=>W/2+Math.sin(ph)*(W/2-rr-36);
    const band=()=>{const d=(by0-ringY)/(by0-70);return [Math.max(.12,d-.09),Math.min(.98,d+.09)];};
    const tgtY=()=>70+(1-pw)*(by0-70);
    const predX=()=>bx0+Math.tan(ang*Math.PI/180)*(by0-tgtY())+wind*.55*DUR;
    const lockP=()=>{if(A.ended||ball||cool>0)return;locked=!locked;snd(locked?720:420,.07,'square',.06);if(locked)say('🔒 力量鎖定！用 ◀ ▶ 調角度，按 H 發射');};
    const kick=()=>{if(A.ended||ball||cool>0)return;if(!locked){say('先按 G 鎖定力量');snd(200,.08,'square',.05);return;}
      const tgt=tgtY(),vx=Math.tan(ang*Math.PI/180)*((by0-tgt)/DUR)+wind*.55;
      ball={x:bx0,y:by0,sy:by0,ty:tgt,t:0,dur:DUR,vx,done:false};locked=false;snd(180,.08,'triangle',.18);snd(90,.12,'sine',.2);};
    cv.addEventListener('pointerdown',e=>{e.preventDefault();if(!locked)lockP();else kick();});
    A.onKey=(k,dn)=>{if(!dn)return;if(k==='a')lockP();else if(k==='b')kick();else if(k==='up')ang=0;else if(k==='left')ang=Math.max(-AMAX,ang-3);else if(k==='right')ang=Math.min(AMAX,ang+3);};
    if(A.lv>=2)every(A,5500,()=>{wind=(A.R()-.5)*[0,90,140][A.lv-1];A.tip(`⚽ 風向：${wind<-15?'⬅️ 往左吹':wind>15?'往右吹 ➡️':'幾乎沒有風'}`);},2000);
    if(A.lv>=3)every(A,4200,()=>{ringYt=80+A.R()*90;},3000);
    const say=(s)=>{msg=s;mt=.9;};
    A.onTick=(dt)=>{t+=dt;ph+=dt*rs;cool-=dt;mt-=dt;ringY+=(ringYt-ringY)*Math.min(1,dt*2);
      if(keeper.on){keeper.x+=keeper.v*dt;if(keeper.x<60||keeper.x>W-60){keeper.v*=-1;keeper.x=Math.max(60,Math.min(W-60,keeper.x));}}
      if(!locked&&!ball){pw+=pd*dt*[1.1,1.35,1.6][A.lv-1];if(pw>=1){pw=1;pd=-1;}if(pw<=0){pw=0;pd=1;}}
      if(!ball){if(IN.hold.left)ang=Math.max(-AMAX,ang-48*dt);if(IN.hold.right)ang=Math.min(AMAX,ang+48*dt);}
      if(ball&&!ball.done){ball.t+=dt;const k=Math.min(1,ball.t/ball.dur),e=1-Math.pow(1-k,2);ball.y=ball.sy+(ball.ty-ball.sy)*e;ball.x+=ball.vx*dt;
        if(keeper.on&&!ball.kept&&Math.abs(ball.y-(Hh*.55))<10&&Math.abs(ball.x-keeper.x)<30){ball.kept=true;ball.done=true;A.miss(0,[ball.x,ball.y]);say('🧤 被守門員擋下了！');snd(140,.1,'square',.08);cool=.5;}
        if(k>=1&&!ball.done){ball.done=true;cool=.45;const [lo,hi]=band(),ok=pw>=lo&&pw<=hi,dx=Math.abs(ball.x-ringX());
          if(ok&&dx<rr*.35){A.hit(20,[ball.x,ball.y]);say('🎯 正中心！');snd(880,.1,'triangle',.1);snd(1320,.12,'sine',.07,.08);}
          else if(ok&&dx<rr*.9){A.hit(10,[ball.x,ball.y]);say('⭕ 穿過石環！');snd(660,.1,'triangle',.1);}
          else{A.miss(0,[ball.x,ball.y]);say(!ok?(pw<lo?'太輕了…':'太用力了！'):'沒對準石環…');snd(200,.1,'sawtooth',.05);}}}
      if(ball&&ball.done&&cool<=0)ball=null;
      /* ---- 畫面 ---- */
      const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#f8d9a8');g.addColorStop(1,'#f3ead8');x.fillStyle=g;x.fillRect(0,0,W,Hh);
      x.fillStyle='rgba(140,90,50,.18)';x.beginPath();x.moveTo(0,150);x.lineTo(60,90);x.lineTo(120,150);x.lineTo(190,70);x.lineTo(260,150);x.lineTo(320,100);x.lineTo(W,150);x.lineTo(W,170);x.lineTo(0,170);x.fill();
      x.fillStyle='#c9a27a';x.fillRect(0,44,W,26);for(let i=0;i<W;i+=38){x.fillStyle='#b48a60';x.fillRect(i+2,48,34,18);}
      x.fillStyle='#d8c08f';x.fillRect(0,170,W,Hh-170);x.fillStyle='rgba(120,80,40,.12)';for(let i=0;i<8;i++)x.fillRect(0,190+i*32,W,2);
      x.fillStyle='#a8825a';x.fillRect(0,170,26,Hh-170);x.fillRect(W-26,170,26,Hh-170);
      const rx=ringX();x.save();x.translate(rx,ringY);x.fillStyle='#7d6a58';x.beginPath();x.arc(0,0,rr+12,0,7);x.arc(0,0,rr,0,7,true);x.fill();x.strokeStyle='#5a4a3a';x.lineWidth=2;x.beginPath();x.arc(0,0,rr+12,0,7);x.stroke();x.beginPath();x.arc(0,0,rr,0,7);x.stroke();
      x.strokeStyle='rgba(255,215,0,.55)';x.setLineDash([3,4]);x.beginPath();x.arc(0,0,rr*.35,0,7);x.stroke();x.setLineDash([]);x.restore();
      if(keeper.on){x.font='30px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🧤',keeper.x,Hh*.55);x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(keeper.x,Hh*.55+18,18,5,0,0,7);x.fill();}
      drawAv(x,A.img,bx0,Hh-26,40);
      if(ball){const s=1-(by0-ball.y)/(by0-40)*.45;x.fillStyle='#2b2118';x.beginPath();x.arc(ball.x,ball.y,13*s,0,7);x.fill();x.strokeStyle='#5a4636';x.lineWidth=2;x.stroke();}
      else{x.fillStyle='#2b2118';x.beginPath();x.arc(bx0,by0,13,0,7);x.fill();}
      /* 力量條 */
      const bxp=W-20,top=190,bot=Hh-40,[lo,hi]=band();x.fillStyle='rgba(255,255,255,.8)';x.fillRect(bxp-9,top,18,bot-top);x.fillStyle='rgba(46,139,87,.55)';x.fillRect(bxp-9,bot-(bot-top)*hi,18,(bot-top)*(hi-lo));
      x.fillStyle=locked?'#d9342b':'#4a2c1a';x.fillRect(bxp-12,bot-(bot-top)*pw-2,24,locked?6:4);
      if(locked){x.font='bold 13px sans-serif';x.textAlign='right';x.fillStyle='#d9342b';x.fillText('🔒',bxp-16,bot-(bot-top)*pw+4);}
      x.strokeStyle='#7a5a3a';x.lineWidth=2;x.strokeRect(bxp-9,top,18,bot-top);
      if(mt>0){x.globalAlpha=Math.min(1,mt*2);x.fillStyle=/中心|穿過/.test(msg)?'#1f8a4c':'#c62828';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText(msg,W/2,Hh*.42);x.globalAlpha=1;}
      if(!ball){const ty=tgtY(),px=predX();
        x.save();x.strokeStyle=locked?'rgba(217,52,43,.9)':'rgba(120,90,60,.45)';x.lineWidth=locked?4:3;x.setLineDash([9,7]);
        x.beginPath();x.moveTo(bx0,by0-10);x.lineTo(px,ty);x.stroke();x.setLineDash([]);
        x.beginPath();x.arc(px,ty,9,0,7);x.stroke();x.beginPath();x.moveTo(px-13,ty);x.lineTo(px+13,ty);x.moveTo(px,ty-13);x.lineTo(px,ty+13);x.stroke();x.restore();
        x.font='bold 15px sans-serif';x.textAlign='center';x.fillStyle=locked?'#d9342b':'#6b4a2a';x.fillText(`${ang>0?'+':''}${Math.round(ang)}°`,Math.max(40,Math.min(W-40,px)),Math.max(26,ty-20));}
      if(!ball&&t<8){x.fillStyle='rgba(74,44,26,.85)';x.font='bold 15px sans-serif';x.textAlign='center';x.fillText(locked?'◀ ▶ 調角度，按 H 發射':'力量條到想要的高度就按 G 鎖定',W/2,186);}
    };}});
/* ---- 點到加分／扣分的回饋：加分高音「叮」＋金色碎片散開；扣分低音＋暗紫煙、碎片往下掉 ---- */
function hitFx(at,good,px){try{
  const el=at&&at.nodeType===1?at:null;let r=null;if(el){if(!document.body.contains(el))return;r=el.getBoundingClientRect();if(!r.width)return;}
  const cx=r?r.left+r.width/2:px[0],cy=r?r.top+r.height/2:px[1];if(!isFinite(cx)||!isFinite(cy))return;
  const lay=document.createElement('div');lay.style.cssText='position:fixed;left:0;top:0;width:0;height:0;z-index:100050;pointer-events:none';document.body.appendChild(lay);
  const add=(css,html,k,o)=>{const d=document.createElement('div');d.style.cssText='position:absolute;'+css;d.innerHTML=html;lay.appendChild(d);try{d.animate(k,Object.assign({fill:'forwards'},o));}catch(e){}return d;};
  const txt=el?(el.textContent||'').trim():'';const cs=el?getComputedStyle(el):null;
  if(el&&txt&&[...txt].length<=3&&!el.children.length&&el.tagName!=='BUTTON'&&r.width<160){
    const N=6;for(let i=0;i<N;i++){const a0=i/N*360,a1=(i+1)/N*360,am=(a0+a1)/2*Math.PI/180;
      const pts=['50% 50%',...[a0-2,(a0+a1)/2,a1+2].map(a=>{const q=a*Math.PI/180;return `${50+90*Math.cos(q)}% ${50+90*Math.sin(q)}%`;})].join(',');
      const d=26+Math.random()*26,dx=Math.cos(am)*d,dy=Math.sin(am)*d+(good?-6:22);
      add(`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;font-size:${cs.fontSize};line-height:${r.height}px;text-align:center;clip-path:polygon(${pts});${good?'':'filter:grayscale(.8) brightness(.55);'}`,txt,
        [{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${(Math.random()-.5)*140}deg)`,opacity:0}],{duration:good?520:650,easing:'cubic-bezier(.2,.7,.4,1)'});}
    if(cs.position==='absolute'){el.style.visibility='hidden';setTimeout(()=>{if(el.isConnected)el.style.visibility='';},700);}}
  add(`left:${cx-30}px;top:${cy-30}px;width:60px;height:60px;border-radius:50%;border:4px solid ${good?'#ffd34d':'#4a2d5c'};box-shadow:0 0 16px ${good?'#ffe9a0':'#3a2248'}`,'',
    [{transform:'scale(.3)',opacity:1},{transform:'scale(1.7)',opacity:0}],{duration:420,easing:'ease-out'});
  for(let i=0;i<(good?9:7);i++){const a=Math.random()*Math.PI*2,d=38+Math.random()*42;
    add(good?`left:${cx-8}px;top:${cy-8}px;width:16px;height:16px;text-align:center;font-size:${12+Math.random()*8}px;line-height:16px;color:#ffc61a;text-shadow:0 0 6px #fff3b0`:`left:${cx-9}px;top:${cy-9}px;width:18px;height:18px;border-radius:50%;background:rgba(58,36,74,.55)`,good?'✦':'',
      [{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+(good?-12:14)}px) scale(${good?.4:2.2})`,opacity:0}],{duration:good?560:760,easing:'ease-out'});}
  setTimeout(()=>lay.remove(),900);}catch(e){}}

/* ================================================================
   執行一個小遊戲
   ================================================================ */
function resText(g,r){if(!r)return '😴 沒有參加';if(r.hp)return `🏅 ${r.score||0} 分・${g.kind==='time'?`過了 ${r.stg||0} 關`:`撐了 ${Math.round((r.ms||0)/1000)} 秒`}`;return `🏅 ${r.score||0} 分`+(r.quit?'（跳出）':r.ok&&g.kind==='time'?`・✅ ${(r.ms/1000).toFixed(1)} 秒完成`:'');}
function resVal(g,r){if(!r)return 0;const s=r.score||0;if(s<=0)return 0;return s*1000+(r.ok?Math.max(0,999-Math.floor((r.ms||0)/100)):0);}
async function play(g,lv,seed,who,opt){
  opt=opt||{};const R=mulberry(seed>>>0);const HP=opt.hp|0;const LV0=lv;lv=Math.min(3,lv);let lim0=g.limit(lv)*1000;const lim=HP?1e12:lim0;const shake=opt.shake!=null?!!opt.shake:cfg().shake;SHK=shake;const cid=opt.char,img=avImg(cid);
  CUR={g,lv,who};setBg(g.bg);ovShow(true);H.x.innerHTML='';const EN=!!(HP&&g.hpEndless);
  setHead(`${g.icon} ${g.name}`,HP?`${lvLab(lv,Math.max(0,LV0-3))}　❤️×${HP}・不限時`:`${lvLab(lv,0)}　限時 ${lim/1000} 秒`,who?`👤 ${who}`:'');setBar(1);
  H.b.innerHTML=`<div class="mgintro"><div class="big">${g.icon}</div><h3>${esc(g.name)}</h3><div class="mglv lv${lv}">難度：${lvLab(lv,Math.max(0,LV0-3))} ${LV0>3?'':LVN[lv]}${HP?(EN?'<small>（不換關，一直玩下去，每 25 秒速度加快，越來越難）</small>':'<small>（每 2 關升一級，困難之後進入極難，越來越難）</small>'):''}</div>${g.mean?`<div class="idiom">📜 <b>${esc(g.name)}</b>：${g.mean}</div>`:''}<div class="how mgguide">${guideHTML(g,lv,HP?'':g.kind==='time'?'全部完成後，剩下的秒數還會加分':'時間內分數越高越好')}</div>${shotsHTML(g)}${HP?`<div class="lim" style="line-height:1.5">🎯 分數模式：有 <b style="color:#d9342b">${'❤️'.repeat(HP)}</b> ${HP} 條命・<b>不限時間</b><br><small style="font-size:15px">做錯、被打到、漏掉就少 1 條命（命用完就結束）・${g.kind==='time'?'完成一關會接著下一關 '+cG('+'+(20+10*lv)):'撐越久越難'}${g.hpSoft?`・這款要錯 ${g.hpSoft} 次才少 1 命`:''}${g.hpTimed?`・每關限時 ${lim0/1000} 秒，時間到少 1 命並換一張新迷宮`:''}${g.cat==='ctrl'?'・每得 500 分補 1 命（最多 5 命）':''}・太久沒得分也會少命</small></div>`:`<div class="lim">⏱️ 限時 <b style="color:#d9342b">${lim/1000} 秒</b></div>`}${who||cid?`<div style="font-size:20px;font-weight:800">${cid?avHTML(cid,54):''} ${who?'輪到：'+esc(who):''}</div>`:''}</div>`;
  CUR.hp=HP;CUR.lv0=LV0;try{if(window.MGSCORE&&!opt.auto){H.t.innerHTML=MGSCORE.head(g.id,HP);H.w.style.display='none';H.t.classList.add('mgscH');}}catch(e){}
  H.f.innerHTML='';H.f.classList.remove('fill','six','yc');
  window.MG_PAD=true;
  await new Promise(res=>{
    if(opt.auto){let k=Math.ceil((opt.auto||3000)/1000);const s=mk('div');s.className='mgmsg';H.b.appendChild(s);const tk=()=>{if(PAUSE.on){setTimeout(tk,300);return;}s.textContent='即將開始…';cnt(k);if(k--<=0){cnt(null);return res();}setTimeout(tk,1000);};tk();return;}
    let done=false;const go=()=>{if(done)return;done=true;try{const z=document.getElementById('mgZoom');if(z)z.remove();}catch(e){}try{H.t.classList.remove('mgscH');setHead(`${g.icon} ${g.name}`,HP?`${lvLab(lv,Math.max(0,LV0-3))}　❤️×${HP}・不限時`:`${lvLab(lv,0)}　限時 ${lim/1000} 秒`,who?`👤 ${who}`:'');}catch(e){}IN.fn=null;IN.raw=false;IN.intro=null;navSet(null);res();};
    const b=mk('button');b.className='mgbtn';b.textContent='▶ 開始（Enter／START・G／Ⓐ）';b.onclick=go;H.f.appendChild(b);
    /* 說明頁：交給小遊戲視窗導覽（十字鍵選、G／Ⓐ 按、T／Ⓧ・Y／Ⓨ 捲動、Enter／START 開始；圖解左右選圖、G 放大、H 關閉） */
    IN.raw=true;IN.intro={b,go};IN.fn=(k,dn)=>{if(dn&&k==='pause')go();};setTimeout(()=>{if(!done)navSet(b);},50);
    let left=15;const s=mk('div','font-size:14px');s.className='mgmsg';H.b.appendChild(s);
    s.textContent='（左上角倒數完會自動開始・T／Ⓧ、Y／Ⓨ 上下捲動說明）';const tk=()=>{if(done){cnt(null);return;}if(PAUSE.on||document.getElementById('mgZoom')){setTimeout(tk,300);return;}cnt(left);if(left--<=0){cnt(null);return go();}setTimeout(tk,1000);};tk();
  });
  H.f.innerHTML='';H.f.classList.remove('fill','six','yc');
  H.b.innerHTML='';
  const outer=mk('div','position:relative;flex-shrink:0');const inner=mk('div');inner.className='mgin';outer.appendChild(inner);H.b.appendChild(outer);
  ov.classList.add('big');stripShow(g,lv);H.sc.textContent='🏅 0';
  return await new Promise(resolve=>{
    let ended=false,score=0,raf=0,holdLeft=0;let t0=mgNow();let last=t0;const timers=[];let hp=HP,softN=0,nextHeal=500,hurtAt=-9e9,lastGain=0,stg=0,dead=0,stg0=mgNow(),restarting=false;
    const scTxt=()=>'🏅 '+score+(HP?'　'+(hp>3?'❤️×'+hp:'❤️'.repeat(Math.max(0,hp))+'🤍'.repeat(Math.max(0,Math.min(3,HP)-hp))):'');
    const pos=at=>{if(at&&at.getBoundingClientRect){const r=at.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/3];}
      if(Array.isArray(at)&&A.cv){const r=A.cv.getBoundingClientRect();return [r.left+at[0]*r.width/(A.cv._lw||A.cv.width),r.top+at[1]*r.height/(A.cv._lh||A.cv.height)];}
      const r=H.b.getBoundingClientRect();return [r.left+r.width/2,r.top+60];};
    const A={boost:Math.max(0,LV0-3),stage:inner,scale:1,shake,lv,R,char:cid,img,ended:false,onKey:null,onTick:null,cleanup:null,cv:null,
      t:()=>mgNow()-t0,
      info:t=>{H.i.textContent=t;},
      msg:t=>{let m=inner.querySelector('.mgmsg.live');if(!m){m=mk('div');m.className='mgmsg live';inner.style.position='relative';inner.prepend(m);}m.textContent=t;m.style.opacity=t?'1':'0';clearTimeout(m._t);if(t)m._t=setTimeout(()=>{m.style.opacity='0';},2200);},tip:()=>{},
      after:(ms,fn)=>{timers.push({t:A.t()+ms,fn});},
      wait:ms=>new Promise(r=>A.after(ms,r)),
      heal:(at)=>{if(ended||!HP||hp>=HP+2)return false;hp++;const [hx,hy]=pos(at);popAt(hx,hy-50,'💖 +1 命','up');snd(880,.15,'sine',.07);snd(1320,.2,'sine',.05,.1);H.sc.textContent=scTxt();return true;},
      add:(n,at,quiet)=>{if(ended||!n)return;score=Math.max(0,score+n);if(n>0)lastGain=mgNow();if(n<0&&HP&&!restarting)hurt(at);if(HP&&g.cat==='ctrl'&&score>=nextHeal){while(score>=nextHeal)nextHeal+=500;if(hp<HP+2){hp++;const [hx,hy]=pos(at);popAt(hx,hy-50,'💖 +1 命','up');snd(880,.15,'sine',.07);snd(1320,.2,'sine',.05,.1);}}H.sc.textContent=scTxt();
        H.sc.classList.remove('gup','gdn');void H.sc.offsetWidth;H.sc.classList.add(n>0?'gup':'gdn');setTimeout(()=>H.sc.classList.remove('gup','gdn'),160);
        if(quiet)return;const [x,y]=pos(at);popAt(x,y,(n>0?'+':'')+n,n>0?'up':'dn');if(quiet===0){hitFx(at,n>0,[x,y]);if(n>0){snd(1568,.09,'sine',.09);snd(2093,.18,'sine',.07,.05);}else{snd(130,.22,'sawtooth',.08);snd(82,.32,'square',.06,.06);}return;}if(n>0)snd(880,.07,'triangle',.06);else snd(180,.15,'square',.07);},
      done:()=>{if(ended)return;if(HP){nextStage(true);return;}const rem=Math.max(0,lim-A.t()),b=Math.round(rem/1000*(g.bonus||0));
        if(b>0){score+=b;H.sc.textContent='🏅 '+score;const r=H.b.getBoundingClientRect();popAt(r.left+r.width/2,r.top+r.height/2,`⏱️ 剩 ${Math.ceil(rem/1000)} 秒 +${b}`,'bn');}
        finish(true,'done');},
      end:()=>{if(HP&&mgNow()-stg0>2500){nextStage(false);return;}finish(true,'end');},
      streak:0,
      hit:(n,at)=>{A.add(n,at,0);A.streak++;if(A.streak%5===0){const b=20;score+=b;H.sc.textContent='🏅 '+score;const r=H.b.getBoundingClientRect();popAt(r.right-110,r.top+30,`🔥 連續 ${A.streak} 次 +${b}`,'bn');snd(1175,.12,'triangle',.07);}},
      miss:(n,at)=>{A.add(-Math.abs(n),at,0);A.streak=0;},
      cut:(ms,at)=>{if(ended)return;A.streak=0;if(HP){hurt(at);return;}t0-=ms;const [x,y]=pos(at);popAt(x,y,`⏱️ -${ms%1000?(ms/1000).toFixed(1):ms/1000} 秒`,'dn');snd(180,.15,'square',.07);},
      block:0,
      hold:ms=>{holdLeft=Math.max(holdLeft,ms||0);},
      shift:(txt,fn,ms)=>{ms=ms||1000;A.block=A.t()+ms;const o=mk('div');o.className='mgtr';o.innerHTML=`<div>${txt}</div><small>（畫面變化中，先停手）</small>`;ov.querySelector('.mgp').appendChild(o);
        snd(220,.2,'sawtooth',.06);A.after(ms*.4,()=>{try{fn();}catch(e){console.error(e);}});A.after(ms,()=>o.remove());const cl=A.cleanup;A.cleanup=()=>{o.remove();cl&&cl();};}};
    H.tp.innerHTML=legHTML(g,lv);H.tp.onclick=e=>{if(!e.target.closest('[data-mghelp]'))return;window.__mgHelp&&window.__mgHelp(`<h3>${g.icon} ${esc(g.name)}・${lvLab(lv,A.boost||0)}</h3><div class="mgguide">${guideHTML(g,lv)}</div>`);};A.tip=h=>{const d=H.tp.querySelector('.dtip');if(d){d.innerHTML=h;d.style.display=h?'':'none';}else H.tp.innerHTML=h;};
    function hurt(at,why){if(ended||!HP)return;const nt=mgNow();if(nt-hurtAt<800)return;hurtAt=nt;if(g.hpSoft&&!why){softN++;if(softN<g.hpSoft){const [sx,sy]=pos(at);popAt(sx,sy-30,`💔 ${softN}/${g.hpSoft}`,'dn');return;}softN=0;}hp--;lastGain=nt;H.sc.textContent=scTxt();
      const [x,y]=pos(at);popAt(x,y-30,why||'💔 -1 命','dn');snd(150,.3,'sawtooth',.08);try{ov.querySelector('.mgp').animate([{boxShadow:'inset 0 0 0 0 rgba(220,40,40,0)'},{boxShadow:'inset 0 0 60px 20px rgba(220,40,40,.55)'},{boxShadow:'inset 0 0 0 0 rgba(220,40,40,0)'}],{duration:500});}catch(e){}
      if(hp<=0){dead=1;A.dying=true;A.after(350,()=>finish(true,'dead'));}}
    function nextStage(clear){if(ended||restarting)return;restarting=true;stg+=clear?1:0;let b=0;if(clear){b=20+10*lv;score+=b;H.sc.textContent=scTxt();}
      const L=LV0+Math.floor(stg/2),nl=Math.min(3,L),nb=Math.max(0,L-3),up=nl!==lv||nb!==(A.boost||0);lv=nl;A.lv=lv;A.boost=nb;lim0=g.limit(lv)*1000;
      try{setHead(`${g.icon} ${g.name}`,`${lvLab(lv,nb)}　❤️ 第 ${stg+1} 關`,who?`👤 ${who}`:'');H.tp.innerHTML=legHTML(g,lv);}catch(e){}
      const o=mk('div');o.className='mgtr';o.innerHTML=`<div>${clear?`✅ 過關！+${b}`:'🏁 這輪結束'}</div>${up?`<div style="color:#ffd54f;font-size:.8em">⬆️ 難度提升！</div>`:''}<small>第 ${stg+1} 關・${lvLab(lv,nb)}・準備中…</small>`;ov.querySelector('.mgp').appendChild(o);try{(SFX0.good)();}catch(e){}
      setTimeout(()=>{o.remove();if(ended)return;try{A.cleanup&&A.cleanup();}catch(e){}A._rem=null;timers.length=0;A.onKey=null;A.onTick=null;A.cleanup=null;A.cv=null;A.block=0;A.streak=0;inner.innerHTML='';inner.style.cssText='';
        H.f.innerHTML='';H.f.classList.remove('fill','six','yc');t0=mgNow();last=t0;stg0=t0;lastGain=t0;A._rem=null;restarting=false;A.ended=false;
        try{g.init(A);}catch(e){console.error(e);finish(true,'end');return;}if(!A.onKey&&!['ganlin','xianxiang'].includes(g.id))vcStart();else vcStop();fit();requestAnimationFrame(fit);},1300);}
    let lastFit=0,rampAt=0;const fit=(soft)=>{if(ended)return;const s0=A.scale;outer.style.width='';outer.style.height='';inner.style.transform='';inner.style.width='';
      const hid=[...inner.querySelectorAll('.mgwarn,.mgmsg.live,.mgpop,.mgcdT')].filter(e=>e.style.display!=='none');hid.forEach(e=>e.style.display='none');
      const w=Math.max(inner.scrollWidth,inner.offsetWidth,1),h=Math.max(inner.scrollHeight,inner.offsetHeight,1);hid.forEach(e=>e.style.display='');const aw=H.b.clientWidth-14,ah=H.b.clientHeight-14,s0n=Math.max(.3,Math.min(A.cv?2.6:1.8,aw/w,ah/h)),s=soft===1&&s0&&s0n>s0&&s0n<s0*1.25?s0:s0n;
      inner.style.width=w+'px';inner.style.transformOrigin='0 0';inner.style.transform=`scale(${s})`;outer.style.width=(w*s)+'px';outer.style.height=(h*s)+'px';A.scale=s;};A.fit=fit;
    const onRs=()=>fit();window.addEventListener('resize',onRs);
    function finish(ok,why){if(ended)return;IN.useB=false;IN.useXY=false;vcStop();ov.classList.remove('big');window.__noBgm=0;window.removeEventListener('resize',onRs);ended=true;A.ended=true;cancelAnimationFrame(raf);IN.fn=null;IN.hold={};CUR.quit=null;CUR.A=null;try{A.cleanup&&A.cleanup();}catch(e){}
      const out={ok:why==='done'||why==='dead'||(g.kind==='score'&&why!=='quit'),ms:Math.round(HP?mgNow()-T00:A.t()),score,quit:why==='quit'};if(why==='done'&&!HP)out.done=1;if(HP){out.hp=1;out.stg=stg;}
      try{if(!out.quit&&window.MGREC)MGREC(g,LV0,HP,out);}catch(e){}
      H.f.innerHTML='';H.f.classList.remove('fill','six','yc');H.x.innerHTML='';H.top.innerHTML='';H.tp.innerHTML='';cnt(null);
      setTimeout(()=>{if(EXITING)return;H.b.innerHTML=`<div class="mgres">${why==='dead'?'💔 命用完了！':why==='done'?'🎉 完成！':why==='quit'?'🚪 跳出':why==='end'?'🏁 結束！':'⏰ 時間到！'}<br>🏅 ${score} 分${why==='done'&&g.kind==='time'?`<br><small>✅ ${(out.ms/1000).toFixed(1)} 秒完成</small>`:''}</div>`;try{(score>0?SFX0.good:SFX0.badfx)();}catch(e){}},why==='done'?650:50);
      setTimeout(()=>{if(!EVT)window.MG_PAD=false;resolve(out);},why==='done'?2200:1700);}
    window.__noBgm=!!g.noBgm;CUR.A=A;CUR.quit=()=>finish(false,'quit');const T00=mgNow();lastGain=T00;H.sc.textContent=scTxt();
    IN.hold={};IN.raw=false;IN.fn=(k,dn)=>{if(VC.on&&k!=='pause'&&!PAUSE.on&&A.t()>=A.block&&vcKey(k,dn))return;if(((k==='x'||k==='y')&&!A.useXY)||(k==='b'&&!A.useB))return;if(k!=='pause'&&A.t()<A.block)return;if(k==='pause'){if(dn)pauseSet(!PAUSE.on,myName(),true);return;}if(PAUSE.on){if(dn&&k==='a')pauseSet(false,myName(),true);return;}A.onKey&&A.onKey(k,dn);};
    A.endless=EN;A.hpMode=!!HP;A.block=0;
    try{g.init(A);}catch(e){console.error(e);finish(false,'end');return;}
    if(!A.onKey&&!['ganlin','xianxiang'].includes(g.id))vcStart();
    fit();requestAnimationFrame(fit);
    /* 開始倒數：直接疊在遊戲畫面上（半透明），倒數時遊戲暫停、不能操作 */
    const CDMS=1950;t0+=CDMS;lastGain+=CDMS;last=mgNow();let cdN=-1;
    const cdo=mk('div','position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;pointer-events:auto;background:rgba(255,255,255,.06)');outer.appendChild(cdo);
    ['pointerdown','click','touchstart'].forEach(ev=>cdo.addEventListener(ev,e=>{e.preventDefault();e.stopPropagation();},{passive:false}));
    try{A.onTick&&A.onTick(0,-CDMS);}catch(e){}
    const loop=()=>{if(ended)return;raf=requestAnimationFrame(loop);if(PAUSE.on){last=mgNow();if(cdo.parentNode&&cdo.style.display!=='none')cdo.style.display='none';return;}if(cdo.parentNode&&cdo.style.display==='none')cdo.style.display='flex';
      const t=mgNow(),dt=Math.min(.05,(t-last)/1000);last=t;
      if(holdLeft>0){holdLeft-=dt*1000;t0+=dt*1000;return;}
      const el=t-t0;if(restarting)return;
      if(el<0){const n=Math.ceil(-el/650);if(n!==cdN&&n>=1&&n<=3){cdN=n;cdo.innerHTML=`<div class="mgcdT">${n}</div>`;snd(523,.12,'square',.07);}return;}
      if(cdo.parentNode){cdo.innerHTML='<div class="mgcdT go">開始！</div>';cdo.style.pointerEvents='none';cdo.style.background='none';snd(1046,.18,'square',.08);setTimeout(()=>cdo.remove(),550);}
if(HP){setBar(hp/HP);if(el-lastFit>350){lastFit=el;fit(1);}if(!g.hpTimed&&t-lastGain>15000)hurt(null,'💤 太久沒得分 -1 命');else if(!EN&&g.kind!=='score'&&el>lim0*2&&t-hurtAt>12000)hurt(null,'😮‍💨 體力不支 -1 命');if(ended)return;if(EN){if(el-rampAt>25000){rampAt=el;A.boost=Math.min(8,(A.boost||0)+1);try{A.msg(`⬆️ 速度加快！（第 ${A.boost+1} 段）`);snd(660,.1,'triangle',.07);snd(880,.12,'triangle',.07,.1);setHead(`${g.icon} ${g.name}`,`${lvLab(lv,0)}・速度 ×${(1+.15*A.boost).toFixed(2)}　❤️ 無限挑戰`,who?`👤 ${who}`:'');}catch(e){}}}else if(g.kind==='score'&&el>lim0){nextStage(true);return;}if(g.hpTimed&&el>lim0&&!restarting){hurt(null,'⌛ 時間到 -1 命');if(!ended)nextStage(false);return;}const rs=Math.max(0,Math.ceil((lim0-el)/1000));if(!EN&&(g.kind==='score'||g.hpTimed)&&rs!==A._rem){A._rem=rs;cnt(rs);}}else{setBar(1-el/lim);if(el-lastFit>350){lastFit=el;fit(1);}const rem=Math.max(0,Math.ceil((lim-el)/1000));if(rem!==A._rem){A._rem=rem;cnt(rem);}}
      for(let i=timers.length-1;i>=0;i--)if(timers[i].t<=el){const f=timers.splice(i,1)[0].fn;try{f();}catch(e){console.error(e);}if(ended)return;}
      if(A.onTick)try{A.onTick(dt*(1+.15*(A.boost||0)),el);}catch(e){console.error(e);}
      if(el>=lim)finish(g.kind==='score','time');};
    raf=requestAnimationFrame(loop);
  });
}
KEYMAP.Enter='pause';KEYMAP.Escape='pause';KEYMAP.p='pause';KEYMAP.P='pause';
(function gpPause(){let was=false;(function f(){if(window.MG_PAD&&!window.GD_PAD&&navigator.getGamepads){const st=[...navigator.getGamepads()].some(g=>g&&g.buttons[9]&&g.buttons[9].pressed);if(st&&!was)mgFire('pause',true);was=st;}requestAnimationFrame(f);})();})();
function cpuRes(g,lv,R){const par=g.par[lv-1],k={easy:.8,mid:1,hard:1.12}[(typeof G==='object'&&G&&G.diff)||(typeof QZ==='object'&&QZ&&QZ.diff)]||1;
  const s=Math.round(par*k*(.4+R()*.55)),ok=g.kind==='score'||R()<.6;return {ok,ms:Math.round(g.limit(lv)*1000*(.5+R()*.5)),score:s,done:g.kind==='time'&&ok?1:0};}
/* 大富翁：提早完成，剩下的秒數換獎金（每秒 100 兩，最多 5,000） */
const EARLY_RATE=100,EARLY_CAP=5000;
function earlySec(g,lv,r){if(!r||r.quit||!r.done||r.hp)return 0;return Math.max(0,Math.floor((g.limit(lv)*1000-(r.ms||0))/1000));}

/* ================================================================
   設定：頻率、難度、出現哪些小遊戲（大富翁／題庫搶答／小遊戲搶答共用）
   ================================================================ */
const MGDEF={on:1,ask:0,shake:0,arena:1,baixi:1,every:3,qe:0,qp:0,p:5,lv:0,mix:50,sel:[]};
const SOLOG=['pojing','qiao','dayu','lianlian','chema','rulu'];let EVT=false,SOLO=null;
/* 競賽題開場：短號角＋大字卡（約 1.5 秒） */
function shotsHTML(g){return `<div class="mgshots"><div class="cap">🖼️ 圖解說明（點圖片放大看文字）</div><div class="row">${[['① 畫面'],['② 怎麼玩'],['③ 加扣分']].map(([t],k)=>`<figure><img src="mgimg/${g.id}_${k+1}.webp?v=5" alt="${t}" loading="lazy" onerror="this.parentNode.remove()"><figcaption>${t}</figcaption></figure>`).join('')}</div></div>`;}
(function(){const st=document.createElement('style');st.textContent='#mgOv .mgshots{margin:8px 0 4px;text-align:center}#mgOv .mgshots .cap{font-size:15px;font-weight:800;color:#7a3b12;margin-bottom:4px}#mgOv .mgshots .row{display:flex;gap:6px;justify-content:center}#mgOv .mgshots figure{margin:0;width:31%;max-width:150px;display:flex;flex-direction:column;align-items:center}.mgshots figcaption{font-size:13px;font-weight:800;color:#7a3b12;margin-top:2px}.mgshots img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;border-radius:10px;border:3px solid #e2cfa6;background:#f3e7cc;cursor:zoom-in}#mgZoom{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;cursor:zoom-out}#mgZoom img{max-width:94vw;max-height:84vh;border-radius:14px;border:4px solid #f3e7cc}#mgZoom .hint{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#fff;font-weight:800}';document.head.appendChild(st);
  document.addEventListener('click',e=>{const im=e.target.closest&&e.target.closest('#mgOv .mgshots img');if(!im)return;e.stopPropagation();const z=document.createElement('div');z.id='mgZoom';const ims=[...im.closest('.row').querySelectorAll('img')];let k=ims.indexOf(im);
    const show=()=>{z.innerHTML=`<img src="${ims[k].getAttribute('src')}"><div class="hint">${k+1} / ${ims.length}・點一下／G／Ⓐ／➡️ 下一張・⬅️ 上一張・H／Ⓑ 關閉</div>`;};show();z._go=d=>{k+=d;if(k<0)k=0;if(k>=ims.length)z.remove();else show();};z.onclick=ev=>{ev.stopPropagation();z._go(1);};document.body.appendChild(z);},true);})();
function legChips(g,lv){let L=[];try{L=g.legend?g.legend(lv):[];}catch(e){}
  const ch=L.map(([a,b])=>{const v=String(b);const c=/^\+|^×/.test(v)||/過關/.test(v)?'g':/^-|扣|結束/.test(v)?'r':'n';return `<span class="lgc ${c}">${a} <b>${v}</b></span>`;}).join('');
  return `<div class="lgchips">${ch}</div>`;}
function guideHTML(g,lv,extra){let L=[];try{L=g.legend?g.legend(lv):[];}catch(e){}const how=String(g.how?g.how(lv):'');
  const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent;};
  let ops=how,k=how.indexOf('。');if(k>0)ops=how.slice(0,k+1);if(plain(ops).length>70){const k2=ops.search(/[，；]/);if(k2>0)ops=ops.slice(0,k2)+'。';}
  const kind=v=>/^\+|過關|^×/.test(v)?'p':/^-|扣|結束|回起點|停|卡住|遮|擋|捲|衝|射|撞|吹|顛倒|反轉|死路|掉|咬|超快|更快|變快|環射|小心|看不清|左右橫走|跳到旁邊/.test(v)?'m':'n';
  const li=([a,b])=>{const v=String(b);const c=kind(v);return `<li>${a}${/^[+\-]/.test(v)?` <b class="${c==='p'?'mggp':'mggm'}">${v}</b>`:`：${v}`}</li>`;};
  const P=L.filter(x=>kind(String(x[1]))==='p'),M=L.filter(x=>kind(String(x[1]))==='m'),N=L.filter(x=>kind(String(x[1]))==='n');
  const sec=(t,arr)=>arr.length?`<div class="mggt">${t}</div><ul>${arr.map(li).join('')}</ul>`:'';
  return `<div class="mggt">🎮 玩法</div><ul><li>${esc(g.desc||'')}</li>${extra?`<li>${extra}</li>`:''}</ul><div class="mggt">👆 操作</div><ul><li>${ops}</li></ul>${sec('➕ 加分',P)}${sec('➖ 扣分',M)}${sec('🧰 道具／特殊',N)}<details><summary>📖 詳細規則</summary><div style="line-height:1.6;margin-top:4px">${how}</div></details>`;}
(function(){const st=document.createElement('style');st.textContent='.mgguide{text-align:left}.mgguide .mggt{font-weight:900;color:#7a3b12;font-size:17px;margin:6px 0 2px}.mgguide ul{margin:0 0 4px;padding-left:1.3em}.mgguide li{font-size:16px;line-height:1.5;margin:1px 0}.mgguide .mggp{color:#1d8a4a}.mgguide .mggm{color:#c62828}.mgguide details{margin-top:6px;font-size:15px}.mgguide summary{cursor:pointer;font-weight:800;color:#7a3b12}';document.head.appendChild(st);})();
function legHTML(g,lv){return `<div class="lgrow"><span class="lgtip">${g.tip?g.tip(lv):''}</span><button class="lgbtn" data-mghelp="1">📖 說明・加扣分</button></div><div class="dtip" style="display:none"></div>`;}
(function(){const st=document.createElement('style');st.textContent='.lgchips{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;line-height:1.2}.lgchips .lgc{display:inline-block;font-size:13px;font-weight:700;padding:2px 7px;border-radius:999px;border:2px solid;white-space:nowrap}.lgchips .lgc b{font-weight:900}.lgchips .lgc.g{background:#e7f6ea;border-color:#7cc596;color:#1d6b3f}.lgchips .lgc.r{background:#fdeaea;border-color:#ee9a93;color:#a52018}.lgchips .lgc.n{background:#fff6e0;border-color:#e2c27a;color:#7a3b12}.dtip{margin-top:3px;font-weight:800}.lgrow{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:nowrap}.lgtip{font-size:14px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.lgbtn{flex:none;font-size:14px;font-weight:900;padding:3px 10px;border-radius:999px;border:2px solid #c9a15a;background:#fff6e0;color:#7a3b12;cursor:pointer}.mghelp .lgchips{justify-content:flex-start;margin:6px 0 10px}.mghelp h3{text-align:center}';document.head.appendChild(st);})();
(function(){const ro=document.querySelector('#roundOpts');if(!ro)return;ro.addEventListener('click',async e=>{const b=e.target.closest('[data-gr]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();const MC=mgc(),v=b.dataset.gr;
  if(v==='each'){MC.gymEach=1;}else if(v==='free'){const r=await modal({local:true,title:'✏️ 自由設定局數',html:`<div style="text-align:center">請輸入 1～99 局<br><input id="gymRIn" oninput="window.__gymR=this.value" type="number" min="1" max="99" inputmode="numeric" value="${MC.gymR||10}" style="font-size:28px;width:120px;text-align:center;margin-top:10px;border:3px solid #c9a15a;border-radius:12px"></div>`,buttons:[{t:'確定',v:'ok'},{t:'取消',v:'x',cls:'sec'}]});
    const n=Math.round(+(window.__gymR||MC.gymR));window.__gymR=null;if(r!=='ok')return;MC.gymR=Math.max(1,Math.min(99,n||10));MC.gymEach=0;}else{MC.gymR=+v;MC.gymEach=0;}
  saveMg();try{sfx.pick&&sfx.pick();}catch(_){}renderSetup();},true);})();
(function(){const st=document.createElement('style');st.textContent='#mgOv .mgmsg.live{position:absolute;top:4px;left:50%;transform:translateX(-50%);z-index:6;pointer-events:none;white-space:nowrap;min-height:0;background:rgba(255,248,230,.92);color:#5a3d22;text-shadow:none;border:2px solid #e2c27a;border-radius:999px;padding:2px 14px;font-size:17px;transition:opacity .3s;box-shadow:0 3px 8px rgba(0,0,0,.15)}#mgOv .mgpz .bt{display:flex;flex-direction:column;align-items:stretch;gap:10px;max-width:320px;margin:12px auto 0}#mgOv .mgpz .bt .mgbtn{width:100%!important;font-size:21px!important;padding:12px 8px!important;margin:0!important;min-height:0}';document.head.appendChild(st);})();
function lvLab(lv,b){return b?'🟣 極難'+(b>1?` ＋${b-1}`:''):['','🟢 簡單','🟡 普通','🔴 困難'][lv];}
(function(){const st=document.createElement('style');st.textContent='#mgOv .mglv{display:inline-block;margin:4px auto 8px;padding:4px 16px;border-radius:999px;font-size:20px;font-weight:900;border:3px solid}#mgOv .mglv small{display:block;font-size:13px;font-weight:700}#mgOv .mglv.lv1{background:#e7f6ea;color:#1d6b3f;border-color:#2e8b57}#mgOv .mglv.lv2{background:#fff4d6;color:#8a5a00;border-color:#e0a800}#mgOv .mglv.lv3{background:#fdeaea;color:#a52018;border-color:#d9342b}';document.head.appendChild(st);})();
function evCard(evn,g){return new Promise(res=>{try{musicStop();}catch(e){}
  try{snd(98,1.3,'sine',.22);snd(147,1,'triangle',.08);[523,659,784,1047].forEach((f,i)=>{snd(f,.22,'triangle',.11,.12+i*.11);snd(f*2,.12,'square',.025,.12+i*.11);});snd(1047,.6,'triangle',.1,.6);snd(1568,.5,'sine',.05,.62);}catch(e){}
  if(!document.getElementById('evcSty')){const st=document.createElement('style');st.id='evcSty';st.textContent='@keyframes evcIn{0%{transform:scale(.3) rotate(-8deg);opacity:0}60%{transform:scale(1.12) rotate(2deg);opacity:1}100%{transform:scale(1)}}@keyframes evcOut{to{opacity:0;transform:scale(1.15)}}@keyframes evcRay{to{transform:rotate(360deg)}}#evCard{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(120,40,10,.55),rgba(20,8,2,.85));pointer-events:none;overflow:hidden}#evCard .ray{position:absolute;width:160vmax;height:160vmax;background:repeating-conic-gradient(rgba(255,210,90,.16) 0 10deg,transparent 10deg 20deg);animation:evcRay 6s linear infinite}#evCard .bx{position:relative;text-align:center;animation:evcIn .45s cubic-bezier(.2,1.4,.4,1) both}#evCard .t1{font-size:min(13vw,62px);font-weight:900;color:#ffd54f;-webkit-text-stroke:2px #7a2e0e;text-shadow:0 5px 0 #7a2e0e,0 0 30px rgba(255,200,60,.8);letter-spacing:4px}#evCard .ic{font-size:min(22vw,96px);margin:6px 0}#evCard .t2{display:inline-block;font-size:min(9vw,40px);font-weight:900;color:#5a2a0a;background:#fff3d6;border:4px solid #c9a15a;border-radius:20px;padding:4px 22px;box-shadow:0 6px 0 rgba(0,0,0,.3)}';document.head.appendChild(st);}
  const d=document.createElement('div');d.id='evCard';d.innerHTML=`<div class="ray"></div><div class="bx"><div class="t1">${evn}</div><div class="ic">${g.icon}</div><div class="t2">${g.name}</div></div>`;document.body.appendChild(d);
  setTimeout(()=>{d.style.animation='evcOut .25s forwards';},1300);setTimeout(()=>{d.remove();res();},1550);});}
const isVS=()=>typeof MODE!=='undefined'&&MODE==='quiz'&&typeof setup==='object'&&setup&&!setup.solo&&setup.qstyle==='mg'&&!!+mgc().vs;
try{if(typeof SONGS==='object'){SONGS.mini2={bpm:170,lead:['sawtooth','square'],pad:'arp',dv:1.2,ch:'Am F C G Am F C G',dr:'kshskhss',mel:'A5 . C6 A5 E5 . A5 . | F5 . A5 F5 C5 . F5 . | E5 G5 C6 . G5 E5 C5 . | D5 . G5 . B5 - - . | A5 A5 C6 . B5 A5 G5 . | F5 F5 A5 . G5 F5 E5 . | E5 . G5 . C6 . E6 . | D6 - B5 - G5 - - .'};
  SONGS.mini3={bpm:128,lead:['triangle','sine'],pad:'hold',dv:.9,ch:'D G A D Bm G A D',dr:'k.hsk.hs',mel:'F#5 A5 B5 . A5 F#5 E5 . | D5 E5 F#5 . B5 . A5 . | E5 . F#5 A5 B5 . D6 . | A5 - - - F#5 - - . | B5 . A5 F#5 E5 . D5 . | B4 D5 E5 . G5 . F#5 . | E5 F#5 A5 . E5 . F#5 . | D5 - - - . . . .'};
  SONGS.mini4={bpm:182,lead:['square','square'],pad:'arp',dv:1.1,ch:'C Am F G C Am F G',dr:'khskkhsk',mel:'C6 . G5 . E5 . G5 C6 | A5 . E5 . C5 . E5 A5 | F5 . A5 . C6 . A5 F5 | G5 . B5 . D6 - - . | E6 D6 C6 . G5 . E5 . | A5 G5 E5 . C5 . A4 . | F5 G5 A5 . C6 . F6 . | G5 - B5 - D6 - - .'};}}catch(e){}
let LASTSONG='';
try{if(typeof SONGS==='object'&&!SONGS.mini)SONGS.mini={bpm:156,lead:['square','triangle'],pad:'arp',dv:1.15,ch:'G Em C D G Em C D',dr:'khskkhss',
  mel:'G5 . E5 G5 A5 . G5 E5 | D5 . E5 . G5 - - . | C5 . E5 G5 A5 . C6 A5 | G5 - E5 - D5 - - . | E5 G5 A5 . G5 E5 D5 . | E5 . G5 . A5 - G5 . | C6 . A5 G5 E5 . D5 . | G5 - - - G4 - - .'};}catch(e){}
function mgc(){if(typeof setup!=='object'||!setup)return {...MGDEF};if(setup.mgc&&!Array.isArray(setup.mgc.sel)){setup.mgc=Object.assign({...MGDEF},setup.mgc);setup.mgc.sel=[];}if(!setup.mgc){let s=null;try{s=JSON.parse(localStorage.getItem('gwMg2')||'null');}catch(e){}setup.mgc=Object.assign({...MGDEF},s&&typeof s==='object'?s:{});if(!Array.isArray(setup.mgc.sel))setup.mgc.sel=[];}if(!setup.mgc.v2){setup.mgc.v2=1;setup.mgc.qe=0;setup.mgc.qp=0;}if(!setup.mgc.v4){setup.mgc.v3=1;setup.mgc.v4=1;setup.mgc.on=1;}return setup.mgc;}
function saveMg(){try{localStorage.setItem('gwMg2',JSON.stringify(mgc()));}catch(e){}}
function cfg(){const ST=(typeof G==='object'&&G&&G.story)||window.__stStart,SM=ST&&(!window.__stMgOn||window.__stMgOn());const c=ST?Object.assign({...MGDEF},SM?{on:1,arena:1,baixi:1,every:3,p:5}:{on:0,arena:0,baixi:0,every:0,p:0},{lv:0,sel:[]}):mgc(),r=_cfg0(c);if(+c.on===0&&!(typeof MODE!=='undefined'&&MODE==='quiz')){r.arena=false;r.baixi=false;r.every=0;r.p=0;}return r;}
function _cfg0(c){return {ask:!!+c.ask,shake:!!+c.shake,baixi:c.baixi==null?true:!!+c.baixi,arena:!!+c.arena,every:+c.every||0,qe:+c.qe||0,qp:(+c.qp||0)/100,p:(+c.p||0)/100,lv:+c.lv||0,mix:(+c.mix||50)/100,sel:(c.sel||[]).filter(id=>GAMES.some(g=>g.id===id))};}
const ROWS=[
  {k:'on',t:'🎪 小遊戲',m:[],o:[[1,'✅ 開（預設）'],[0,'🚫 關']],note:'關掉後，大富翁裡不會出現任何小遊戲（擂臺格、百戲場也不會出現）。'},
  {k:'ask',t:'❓ 競賽答題',m:['mono'],o:[[0,'不用答題'],[1,'第一名搶答']],note:'不用答題：小遊戲前 3 名直接拿獎金（自己的小遊戲分數 ×10 兩）。第一名搶答：拿完獎金後，第一名還可以搶答一題，答對再拿銀兩＋道具。'},
  {k:'arena',t:'🎪 擂臺格',m:['mono'],o:[[1,'有'],[0,'沒有']]},
  {k:'baixi',t:'🤹 百戲場',m:['mono'],o:[[1,'有'],[0,'沒有']]},
  {k:'every',t:'⏰ 固定回合',m:['mono'],o:[[0,'不會'],[2,'每 2 回合'],[3,'每 3 回合'],[5,'每 5 回合']]},
  {k:'qe',t:'⏰ 固定題數',m:['quiz'],o:[[0,'不會'],[3,'每 3 題'],[5,'每 5 題'],[8,'每 8 題']]},
  {k:'p',t:'🎲 隨機發生',m:['mono'],o:[[0,'不會'],[5,'偶爾'],[10,'有時'],[20,'常常']]},
  {k:'qp',t:'🎲 隨機發生',m:['quiz'],o:[[0,'不會'],[5,'偶爾'],[10,'有時'],[20,'常常']]},
  {k:'mix',t:'⚔️ 小遊戲比例',m:['mix'],o:[[25,'少'],[50,'一半'],[75,'多']]},
  {k:'shake',t:'🌀 影響盤面',m:['mono','quiz','mg','mix'],o:[[0,'不會'],[1,'會']],note:'地震、小鳥叼走、換位置、洗牌…會改變盤面的干擾（煙霧、變淡這種只影響視線的一直都有）'},
  {k:'lv',t:'⭐ 小遊戲難度',m:['mono','quiz','mg','mix'],o:[[0,'自動（預設）'],[1,'⭐ 簡單'],[2,'⭐⭐ 普通'],[3,'⭐⭐⭐ 困難']]}];
const curMode=()=>typeof MODE!=='undefined'&&MODE==='quiz'?(setup.solo==='gym'?'mg':setup.solo==='mix'?'mix':setup.solo==='study'?'study':setup.qstyle==='mg'?'mg':'quiz'):'mono';
const sect=document.createElement('div');sect.className='sect';sect.id='secMG';{const st=document.createElement('style');st.textContent='#secMG.mgoff>:not(h2):not(.mgon){display:none!important}';document.head.appendChild(st);}
(function(){const ev=$q('#secEvent')||$q('#secDiff');if(ev&&ev.parentNode)ev.parentNode.insertBefore(sect,ev.nextSibling);})();
const xhOK=()=>{try{return typeof UNLOCK==='object'&&UNLOCK&&!!UNLOCK.mg;}catch(e){return false;}};
function drawOpts(){const c=mgc(),md=curMode(),eff=c.sel.length?c.sel:GAMES.map(g=>g.id);
  sect.style.display=md==='study'?'none':'';const qOff=(md==='quiz'&&!+c.qe&&!+c.qp)||(md==='mono'&&+c.on===0),pre=md==='quiz'?(qOff?'off':+c.qe===5&&+c.qp===5?'std':+c.qe===3&&+c.qp===20?'high':''):md==='mono'?(qOff?'off':+c.every===3&&+c.p===5&&+c.arena?'std':+c.every===2&&+c.p===20&&+c.arena?'high':''):'';sect.classList.toggle('mgoff',qOff);
  sect.innerHTML=`<h2>🎪 ${md==='mg'||md==='mix'?'小遊戲':md==='mono'?'小遊戲（小遊戲搶答）':'小遊戲搶答題'} <button class="mgch" data-help="1" style="font-size:15px;vertical-align:middle">📖 遊戲說明</button> <button class="mgch" data-score="1" style="font-size:15px;vertical-align:middle;float:right;background:#fff1de;border-color:#e0a040;color:#a0602a">🏅 得分紀錄</button> <small>${md==='mg'||md==='mix'?'選擇要玩的小遊戲（可以多選，不選＝全部隨機）':md==='mono'?'遊戲中出現小遊戲，前 3 名把自己的小遊戲分數換成獎金（分數 ×10 兩）；打開「競賽答題」第一名還可以搶答':'遊戲中出現小遊戲，第一名可以搶答，答對有獎勵、答錯不扣分'}</small></h2>`+
   (md!=='mg'&&md!=='mix'?`<div class="mgrow mgon"><b>⚡ 快速設定</b><button class="mgch ${pre==='off'?'on':''}" data-pre="off">🚫 全部關閉</button><button class="mgch ${pre==='std'?'on':''}" data-pre="std">⭐ 標準</button><button class="mgch ${pre==='high'?'on':''}" data-pre="high">🔥 經常</button>${qOff?'<span class="mgnote">'+(md==='quiz'?'預設全部關閉':'目前全部關閉')+'，不會出現小遊戲；按「標準」或「經常」打開後，下面才會出現詳細設定</span>':''}</div>`:'')+
   ROWS.filter(r=>r.m.includes(md)&&!(md==='mono'&&+c.on===0&&r.k!=='on')).map(r=>`<div class="mgrow${r.k==='on'?' mgon':''}"><b>${r.t}</b>${(r.k==='lv'&&md!=='mono'&&xhOK()?[...r.o,[4,'💜 極難']]:r.o).map(([v,n])=>`<button class="mgch ${+c[r.k]===v?'on':''}" data-k="${r.k}" data-v="${v}">${n}</button>`).join('')}${r.note?`<span class="mgnote">${r.note}</span>`:''}</div>`).join('')+
   `<div class="mgrow" style="margin-bottom:0"><b>🎮 出現哪些小遊戲</b><button class="mgch ${c.sel.length?'':'on'}" data-g="*">🎲 全部隨機</button><button class="mgch ${c.sel.length===GAMES.length?'on':''}" data-g="**">✅ 全部遊戲</button><span class="mgnote">${c.sel.length===GAMES.length?`全部 ${GAMES.length} 種都勾了，點掉不想玩的`:c.sel.length?`已選 ${c.sel.length} 種，從裡面隨機出題`:`全部 ${GAMES.length} 種隨機出題`}</span></div>`+
   Object.entries(CATS).map(([ck,[ci,cn]])=>`<div class="mgcat">${ci} ${cn}</div><div class="mggames">${GAMES.filter(g=>g.cat===ck).map(g=>`<button class="mgch ${c.sel.includes(g.id)?'on':''}" data-g="${g.id}" title="${esc(g.desc)}">${g.icon} ${g.name}${SOLOG.includes(g.id)?' <small style="opacity:.7">🤹</small>':''}</button>`).join('')}</div>`).join('')+
   (md==='mono'||md==='quiz'?`<div class="mgnote">🤹＝比較久的闖關遊戲，${md==='mono'?'只在「🤹 百戲場」一個人玩，不會出現在大家一起比的小遊戲搶答':'不會出現在大家一起比的小遊戲搶答'}（除非你自己勾選）。</div>`:'');}
sect.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=mgc();
  if(b.dataset.pre){const MQ=curMode()==='quiz';Object.assign(c,MQ?(b.dataset.pre==='off'?{qe:0,qp:0}:b.dataset.pre==='std'?{qe:5,qp:5}:{qe:3,qp:20}):(b.dataset.pre==='off'?{on:0}:b.dataset.pre==='std'?{on:1,arena:1,baixi:1,every:3,p:5}:{on:1,arena:1,baixi:1,every:2,p:20}));}
  else if(b.dataset.k){c[b.dataset.k]=+b.dataset.v;}
  else if(b.dataset.score){try{window.MGSCORE&&MGSCORE.table();}catch(e){}return;}
  else if(b.dataset.help){modal({local:true,title:'📖 小遊戲說明',cls:'wide',buttons:[{t:'了解！',v:1}],html:`<div style="text-align:left;line-height:1.6;max-height:62vh;overflow:auto">${(SHK=true,'')}${Object.entries(CATS).map(([ck,[ci,cn]])=>`<div style="font-size:20px;font-weight:900;background:#f6e7c8;border-radius:10px;padding:4px 10px;margin-top:10px">${ci} ${cn}</div>`+GAMES.filter(g=>g.cat===ck).map(g=>`<div style="border-bottom:2px dashed #e2cfa6;padding:8px 2px"><div style="font-size:19px;font-weight:900;color:#7a3b12">${g.icon} ${esc(g.name)} <small style="font-size:13px;color:#d9342b">限時 ${g.limit(2)} 秒</small></div>${g.mean?`<div style="font-size:14px;background:#fff3dc;border-radius:10px;padding:3px 8px;margin:3px 0">📜 ${g.mean}</div>`:''}<div style="font-size:15px"><b style="color:#7a3b12">🎮 玩法：</b>${g.how(3)}</div></div>`).join('')).join('')}<div style="font-size:13px;opacity:.75;margin-top:6px">標示「困難」的只在 ⭐⭐⭐ 困難出現；標示「🌀 影響盤面」的要在設定裡打開才會出現。</div></div>${(SHK=false,'')}`});return;}
  else if(b.dataset.g){const id=b.dataset.g;if(id==='*')c.sel=[];else if(id==='**')c.sel=GAMES.map(g=>g.id);else{const s=new Set(c.sel);s.has(id)?s.delete(id):s.add(id);c.sel=[...s];}}
  else return;saveMg();drawOpts();try{sfx.confirm&&sfx.confirm();}catch(_){}});
const _rs=renderSetup;
renderSetup=function(){const r=_rs.apply(this,arguments);const md=curMode();
  const mapS=($q('#mapGrid')||{}).closest?$q('#mapGrid').closest('.sect'):null,styS=$q('#secStyle'),rS=($q('#roundOpts')||{}).closest?$q('#roundOpts').closest('.sect'):null;
  if(typeof MODE!=='undefined'&&MODE==='quiz'){if(mapS)mapS.style.display='none';const sub=$q('#setupSub');if(sub&&!setup.solo&&md!=='mg')sub.textContent='🧠 題庫搶答：選擇答題方式、題數、難度與國文題庫';}
  if(typeof MODE!=='undefined'&&MODE==='quiz'){const so=$q('#styleOpts');if(so&&!so.querySelector('[data-qs="mg"]')){const b=document.createElement('button');b.className='opt '+(setup.qstyle==='mg'?'on':'');b.dataset.qs='mg';b.innerHTML='🎪 小遊戲搶答<br><small style="font-size:12px;opacity:.75">只玩小遊戲，第一名搶答</small>';so.appendChild(b);}}
  const dS=$q('#secDiff'),bS=$q('#secBank');if(dS)dS.style.display='';
  const solo=typeof MODE!=='undefined'&&MODE==='quiz'&&setup.solo;
  if(solo){const T={study:['📖 自修・閉關苦讀','一個人專心答題：選擇題數、難度與題庫'],gym:['📖 自修・強身體魄','一個人玩小遊戲：選擇局數、要玩的小遊戲與難度'],mix:['📖 自修・文武雙全','答題和小遊戲隨機穿插：選擇題數、小遊戲、難度與題庫']}[setup.solo]||['📖 自修',''];
    $q('#setupH1').textContent=T[0];$q('#setupSub').textContent=T[1];if(styS)styS.style.display='none';if(mapS)mapS.style.display='none';
    if(setup.solo==='gym'){if(dS)dS.style.display='none';if(bS)bS.style.display='none';const MC=mgc();if(MC.gymR==null)MC.gymR=10;const nSel=(cfg().sel||[]).length||GAMES.length;setup.qrounds=+MC.gymEach?nSel:MC.gymR;const fr=![1,3,5,10].includes(+MC.gymR);
      $q('#roundH').innerHTML='⏳ 局數 <small>總共玩幾局小遊戲</small>';$q('#roundOpts').innerHTML=[1,3,5,10].map(r=>`<button class="opt ${!+MC.gymEach&&+MC.gymR===r?'on':''}" data-gr="${r}">${r} 局</button>`).join('')+`<button class="opt ${!+MC.gymEach&&fr?'on':''}" data-gr="free">✏️ 自由設定${!+MC.gymEach&&fr?`：${MC.gymR} 局`:'（1～99）'}</button><button class="opt ${+MC.gymEach?'on':''}" data-gr="each">🎯 各一次<br><small style="font-size:12px;opacity:.75">選的小遊戲每個玩一次（${nSel} 局）</small></button>`;}
    else $q('#roundH').innerHTML='⏳ 題數 <small>'+(setup.solo==='mix'?'總共答幾題（小遊戲另外穿插）':'總共答幾題')+'・無回合＝一直答到按「結算」</small>';
    if(rS&&sect.previousElementSibling!==rS)rS.parentNode.insertBefore(sect,rS.nextSibling);}
  else if(md==='mg'){const vs=!!+mgc().vs;$q('#setupH1').textContent=vs?'💪 小遊戲對戰':'🎪 小遊戲搶答';$q('#setupSub').textContent=vs?'大家只玩小遊戲：每局分數直接加總，不用答題':'只玩小遊戲：選擇關數、要玩的小遊戲、題目難度與題庫';if(vs){if(dS)dS.style.display='none';if(bS)bS.style.display='none';}
    if(styS)styS.style.display='none';if(mapS)mapS.style.display='none';
    $q('#roundH').innerHTML='⏳ 關數 <small>總共玩幾關小遊戲・無回合＝一直玩到按「結算」</small>';
    $q('#roundOpts').querySelectorAll('[data-r]').forEach(b=>{b.innerHTML=b.innerHTML.replace(/ 題/g,' 關').replace('題數','關數');});
    if(rS&&sect.previousElementSibling!==rS)rS.parentNode.insertBefore(sect,rS.nextSibling);}
  else{if(mapS)mapS.style.display=(typeof MODE!=='undefined'&&MODE==='quiz')?'none':'';const ev=$q('#secEvent');if(ev&&sect.previousElementSibling!==ev)ev.parentNode.insertBefore(sect,ev.nextSibling);}
  try{const h=$q('#secEvent h2');if(h&&!h.querySelector('#evHelpBtn')){const b=document.createElement('button');b.className='mgch';b.id='evHelpBtn';b.style.cssText='font-size:15px;margin-left:6px';b.textContent='📖 事件說明';const sm=h.querySelector('small');sm?h.insertBefore(b,sm):h.appendChild(b);}}catch(_){}
  try{let gm=$q('#secGymMode');const gymOn=(solo&&setup.solo==='gym')||(md==='mg'&&!setup.solo&&typeof MODE!=='undefined'&&MODE==='quiz'),vsRow=gymOn&&!setup.solo;
    if(gymOn){if(!gm){gm=document.createElement('div');gm.className='sect';gm.id='secGymMode';gm.addEventListener('click',e=>{const b=e.target.closest('[data-hp],[data-vs]');if(!b)return;if(b.dataset.vs!=null)mgc().vs=+b.dataset.vs;else mgc().hp=+b.dataset.hp;saveMg();renderSetup();try{sfx.confirm&&sfx.confirm();}catch(_){}});}
      const on=+mgc().hp||0,vs=+mgc().vs||0;const showHp=!vsRow||vs;gm.innerHTML=(vsRow?`<h2>⚔️ 比賽方式</h2><div class="opts" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px">`+[[0,'🎪 小遊戲搶答','每關小遊戲第一名可以搶答一題，答對再加分'],[1,'💪 小遊戲對戰','只玩小遊戲、不用答題，每個人每局的分數直接加進總分']].map(([v,t,d])=>`<button class="opt ${vs===v?'on':''}" data-vs="${v}" style="flex:1;min-width:140px">${t}<br><small style="font-size:12px;opacity:.75">${d}</small></button>`).join('')+`</div>`:'')+(showHp?`<h2>🎯 遊戲模式 <small>選一種玩法</small></h2><div class="opts" style="display:flex;gap:10px;flex-wrap:wrap">`+
        [[0,'⏱️ 一般模式','時間制：每局限時，時間內拿越多分越好'],[1,'❤️ 分數模式','血量制：每局有 3 條命、不限時間，玩到命用完為止，比誰分數高']].map(([v,t,d])=>`<button class="opt ${on===v?'on':''}" data-hp="${v}" style="flex:1;min-width:140px">${t}<br><small style="font-size:12px;opacity:.75">${d}</small></button>`).join('')+`</div>`:'');
      const first=rS||$q('#setup .sect');if(first&&first.parentNode&&gm.nextElementSibling!==first)first.parentNode.insertBefore(gm,first);gm.style.display='';}
    else if(gm)gm.style.display='none';}catch(e){console.error(e);}
  drawOpts();return r;};

/* ---------------- 大富翁：擂臺格 ---------------- */
CT.arena={n:'擂臺',i:'🎪',c:'#ffd0a8',d:'小遊戲搶答題！所有玩家一起玩小遊戲，前 3 名把小遊戲分數換成獎金（打開「競賽答題」時第一名還可以搶答）'};
CT.baixi={n:'百戲場',i:'🤹',c:'#e3cdfa',d:'古代的雜技遊藝場。踩到的人自己玩一個闖關小遊戲，分數越高賺越多銀兩（不用答題）'};
const _ac=assignCells;
assignCells=function(){const r=_ac.apply(this,arguments);if(!G||!G.nodes)return r;if(!cfg().baixi)G.nodes.forEach(n=>{if(n.type==='baixi'){n.type='gold';n.amount=rnd(5,20)*100;}});if(!cfg().arena)G.nodes.forEach(n=>{if(n.type==='arena'){n.type='gold';n.amount=rnd(5,20)*100;}});
  else if(G.nodes.length>=60&&G.nodes.filter(n=>n.type==='arena').length<2){const c=G.nodes.filter(n=>n.type==='road'&&!n.fixedName&&!n.cluster);if(c.length)c[Math.floor(Math.random()*c.length)].type='arena';}return r;};

/* ================================================================
   活動流程
   ================================================================ */
const MGW={};let SEQ=0,LASTG=[];
let EACHQ=null;
function chooseGame(pool){if(EACHQ&&EACHQ.length){const id=EACHQ.shift(),gg=GAMES.find(x=>x.id===id);if(gg){LASTG.push(gg.id);return gg;}}const sel=cfg().sel;let all=sel.length?GAMES.filter(g=>sel.includes(g.id)):GAMES;
  if(pool==='solo'){const s=all.filter(g=>SOLOG.includes(g.id));all=s.length?s:GAMES.filter(g=>SOLOG.includes(g.id));}else if(pool==='group'&&!sel.length)all=GAMES.filter(g=>!SOLOG.includes(g.id));const keep=Math.min(6,all.length-1);
  const recent=LASTG.slice(-keep),pl=all.filter(g=>!recent.includes(g.id));const g=(pl.length?pl:all)[Math.floor(Math.random()*(pl.length?pl:all).length)]||GAMES[0];LASTG.push(g.id);if(LASTG.length>20)LASTG.shift();return g;}
const isNet=()=>typeof NET!=='undefined'&&NET.role==='host';
function bcast(o){if(isNet())netSend(o);}
function board(g,rows,msg){
  H.b.innerHTML=`<div class="mgboard">${rows.map((r,i)=>`<div class="row ${i===0&&r.v>0?'top':''}"><span class="rk">${r.v>0?['🥇','🥈','🥉','4'][i]||i+1:'—'}</span>${r.c?avHTML(r.c,34):''}<span class="nm">${esc(r.name)}</span><span>${esc(r.txt)}</span></div>`).join('')}</div><div class="mgmsg" style="background:#fffdf7;border-radius:12px;padding:4px 12px">${esc(msg||'')}</div>`;
}
function showBoard(g,rows,msg){ovShow(true);setBg('paper');H.x.innerHTML='';setHead(`${g.icon} ${g.name}・成績`,'','');setBar(0);H.f.innerHTML='';H.f.classList.remove('fill','six','yc');board(g,rows,msg);
  bcast({t:'mgst',g:g.id,rows:rows.map(r=>({name:r.name,txt:r.txt,v:r.v,c:r.c})),msg:msg||''});}
async function askAnswer(p,q,opts){
  const html=`<div class="mgq"><div class="mgtag">🎪 小遊戲搶答・${esc(p.name)} 搶答！</div><div class="qq">${q[0]}</div><div class="opts">${opts.map((o,i)=>`<button data-v="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}</div><div class="tbar"><i style="animation-duration:12s"></i></div><div style="font-size:13px;opacity:.7;margin-top:4px">限時 12 秒・答錯不扣分</div></div>`;
  if(p.cpu){await sleep(1500);return Math.random()<.6?opts.indexOf(q[1]):Math.floor(Math.random()*4);}
  const o={title:'🎪 小遊戲搶答題',html,buttons:[]};
  ov.style.zIndex='45';window.MG_PAD=false;
  let pr;if(p.remote&&isNet())pr=remoteModal(p,o);else pr=localModal(o);
  const v=await Promise.race([pr,wait(12000).then(()=>'__to')]);
  if(v==='__to'){closeModal();if(p.remote&&isNet()){for(const [id,e] of NET.pend)if(e.peer===p.remote){clearTimeout(e.timer);NET.pend.delete(id);}netSend({t:'mgclose'},p.remote);}}
  ov.style.zIndex='';if(EVT)window.MG_PAD=true;return v==='__to'||v==null?-1:+v;
}
async function runEvent(ctx){if(ctx&&ctx.mode==='mono')SOLO=null;
  const g0=GAME,QM=ctx.mode==='quiz',players=(ctx.only||(QM?QZ.players.filter(p=>!p.out):G.players)).slice();if(!players.length)return;
  const g=(ctx.gameId&&GAMES.find(x=>x.id===ctx.gameId))||chooseGame(ctx.pool||(SOLO||(QM&&QZ.style==='mg'&&QZ.players.filter(p=>!p.cpu).length<=1)?'':'group'));
  let lv=ctx.lv||cfg().lv||0;if(lv>3&&(ctx.mode==='mono'||!xhOK()))lv=3;if(!lv){if(QM)lv={easy:1,mid:2,hard:3}[QZ.diff]||1+Math.floor(Math.random()*3);else{const base={easy:1,mid:2,hard:3}[G&&G.diff]||2,r=Math.random();lv=r<.5?base:[1,2,3].filter(x=>x!==base)[r<.75?0:1];}}
  const id=++SEQ,base=Math.floor(Math.random()*1e9);
  PAUSE.on=false;PAUSE.acc=0;pzShow();EVT=true;window.MG_PAD=true;const prevSong=(typeof MUS==='object'&&MUS&&MUS.cur)||null;
  try{
    const EVN=ctx.pool==='solo'?'🤹 百戲場':QM&&QZ&&QZ.vs?'💪 小遊戲對戰':'🎪 小遊戲搶答題';if(QM)qzLog(`${EVN}：${g.name}`);else log(`${EVN}：${g.name}（${ctx.why||''}）`);
    if(!QM&&!SOLO)await evCard(EVN,g);else{toast(`${EVN}：${g.icon} ${g.name}！`,2600);try{SFX0.round();}catch(e){}}
    try{const L=['mini','mini2','mini3','mini4'].filter(s=>SONGS[s]&&s!==LASTSONG);LASTSONG=L[Math.floor(Math.random()*L.length)]||'mini';musicPlay(LASTSONG);}catch(e){}
    const res={},remotes=players.filter(p=>p.remote&&!p.cpu&&isNet());
    if(remotes.length){MGW[id]={};bcast({t:'mg',id,g:g.id,lv,sh:cfg().shake?1:0,seed:base,players:remotes.map(p=>[p.remote,p.idx,p.name,p.char&&p.char.id])});}
    const locals=players.filter(p=>!p.cpu&&!p.remote);
    for(const p of locals){if(g0!==GAME)return;res[p.idx]=await play(g,lv,base+p.idx*7919,locals.length>1||remotes.length?p.name:'',{char:p.char&&p.char.id,shake:cfg().shake,hp:QM&&(SOLO==='gym'||isVS())&&+mgc().hp?3:0});}
    const R=mulberry(base^0x5bd1e995);players.filter(p=>p.cpu).forEach(p=>res[p.idx]=cpuRes(g,lv,R));
    if(remotes.length){CUR={g,lv,who:''};ovShow(true);setBg('paper');H.x.innerHTML='';setHead(`${g.icon} ${g.name}`,'','');H.f.innerHTML='';H.f.classList.remove('fill','six','yc');H.sc.textContent='';
      const wb=()=>{H.b.innerHTML=`<div class="mgmsg">⏳ 等待連線玩家完成…<br><small>${remotes.map(p=>`${esc(p.name)} ${(MGW[id]||{})[p.remote]?'✅':'🎮'}`).join('　')}</small></div>`;};
      const pb=mk('button');pb.textContent='⏸️ 暫停';pb.onclick=()=>pauseSet(true,myName(),true);H.x.appendChild(pb);
      let until=mgNow()+(g.limit(lv)+30)*1000;
      while(mgNow()<until&&remotes.some(p=>!(MGW[id]||{})[p.remote])){if(g0!==GAME)return;wb();await wait(300);}
      remotes.forEach(p=>{const r=(MGW[id]||{})[p.remote];if(r)res[p.idx]=r;});delete MGW[id];}
    PAUSE.on=false;pzShow();
    if(g0!==GAME)return;
    const rows=players.map(p=>({p,name:p.name,c:p.char&&p.char.id,txt:resText(g,res[p.idx]),v:resVal(g,res[p.idx])})).sort((a,b)=>b.v-a.v);
    const top=rows[0]&&rows[0].v>0?rows[0]:null;
    if(ctx.noAsk&&!QM){const p=players[0],r=res[p.idx],add=Math.min(ctx.cap||12000,Math.round(((r&&r.score)||0)*(ctx.mult||1)/100)*100);let m=0;if(add>0){m=gain(p,add);log(`🤹 ${p.name} 在${ctx.why||'百戲場'}玩「${g.name}」，賺到 ${fmt(m)} 兩`);renderAll();}
      const es=earlySec(g,lv,r);let eb=0;if(es>0){eb=gain(p,Math.min(EARLY_CAP,es*EARLY_RATE));m+=eb;log(`⏱️ ${p.name} 提早 ${es} 秒完成，加發 ${fmt(eb)} 兩`);renderAll();}
      showBoard(g,rows,m?`🤹 ${p.name} 表演精彩，賺到 ${fmt(m)} 兩！${eb?`\n⏱️ 其中提早 ${es} 秒完成，加發 ${fmt(eb)} 兩`:''}`:'😅 這次沒有賺到銀兩，下次加油！');try{(m?SFX0.good:SFX0.badfx)();}catch(e){}await sleep(2800);return;}
    if(ctx.noAsk&&players.length>1){players.forEach(p=>{const r=res[p.idx],add=Math.round(((r&&r.score)||0)*(ctx.mult||1));p.score+=add;});if(QM){qzLog(`💪 ${g.name}：`+rows.map(r=>`${r.name} +${fmt(Math.round(((res[r.p.idx]||{}).score||0)*(ctx.mult||1)))}`).join('、'));renderQZ();}
      showBoard(g,rows,top?`🥇 ${top.name} 這局最高分！分數都加進總分`:'😅 這局大家都沒有得分');try{SFX0.good();}catch(e){}await sleep(3200);return;}
    if(ctx.noAsk){const p=players[0],r=res[p.idx],add=Math.round(((r&&r.score)||0)*(ctx.mult||1));p.score+=add;if(QM){qzLog(`💪 ${g.name}：+${fmt(add)} 分`);renderQZ();}
      showBoard(g,rows,add?`🏅 ${p.name} 得到 +${fmt(add)} 分！`:'😅 這局沒有得分，下一局加油！');try{(add?SFX0.good:SFX0.badfx)();}catch(e){}await sleep(2600);return;}
    if(QM&&top){top.p.score+=300;qzLog(`🥇 ${top.name} 闖關第一名 +300 分`);}
    const ASK=QM||cfg().ask;
    if(!QM){const got=[];rows.filter(r=>r.v>0).slice(0,3).forEach((r,i)=>{const sc=(res[r.p.idx]&&res[r.p.idx].score)||0;const m=gain(r.p,Math.max(100,Math.round(sc*10/100)*100));got.push(`${['🥇','🥈','🥉'][i]} ${r.name} +${fmt(m)} 兩`);r.txt+=`　💰 +${fmt(m)}`;});
      rows.forEach(r=>{const es=earlySec(g,lv,res[r.p.idx]);if(es>0){const m=gain(r.p,Math.min(EARLY_CAP,es*EARLY_RATE));got.push(`⏱️ ${r.name} 提早 ${es} 秒 +${fmt(m)} 兩`);r.txt+=`　⏱️ +${fmt(m)}`;}});
      if(got.length){log(`🎪 ${g.name} 獎金：${got.join('、')}`);renderAll();try{SFX0.good();}catch(e){}}
      showBoard(g,rows,got.length?`💰 獎金：${got.join('　')}${ASK&&top?`\n🔔 第一名 ${top.name} 可以搶答！`:''}`:'😅 大家都是 0 分，這次沒有獎金');await sleep(got.length?3800:3000);}
    else{showBoard(g,rows,top?`🔔 第一名 ${top.name} 可以搶答！`:'😅 大家都是 0 分，這次活動結束');await sleep(3200);}
    if(ASK&&top&&g0===GAME){const p=top.p;
      showBoard(g,rows,`🔔 ${p.name} 搶答中…`);
      const pk=QM?qzPickQ():monoPickQ('culture');const q=pk.q,opts=shuffle([q[1],q[2],q[3],q[4]]);
      const v=await askAnswer(p,q,opts);if(g0!==GAME)return;
      if(v>=0&&opts[v]===q[1]){let rw;
        if(QM){const add=1500*lv;p.score+=add;p.skill=Math.min(5,(p.skill||0)+1);rw=`+${fmt(add)} 分、技能 +1`;qzLog(`🎪 ${p.name} 搶答正確！${rw}`);renderQZ();}
        else{const m=gain(p,rnd(30,60)*100*lv);const k=pick(NORMAL_ITEMS());addItem(p,k);rw=`+${fmt(m)} 兩、${ITEMS[k].icon} ${ITEMS[k].name}`;log(`🎪 ${p.name} 搶答正確：${rw}`);renderAll();}
        showBoard(g,rows,`⭕ ${p.name} 答對了！${rw}（答案：${q[1]}）`);try{SFX0.good();}catch(e){}}
      else{showBoard(g,rows,`❌ ${p.name} ${v<0?'時間到':'答錯了'}，不扣分！正確答案：${q[1]}`);try{SFX0.badfx();}catch(e){}if(QM)qzLog(`🎪 ${p.name} 搶答失敗`);else log(`🎪 ${p.name} 搶答失敗`);}
      await sleep(3200);}
  }finally{EVT=false;ovShow(false);ov.style.zIndex='';window.MG_PAD=false;CUR=null;PAUSE.on=false;pzShow();bcast({t:'mgend',id});try{if(prevSong&&g0===GAME)musicPlay(prevSong);}catch(e){}}
}
window.MG={GAMES,play,runEvent,cfg,solo:()=>SOLO,cur:()=>CUR,evCard,cats:CATS,total:()=>GAMES.length+((window.__mgHG||[]).filter(h=>!GAMES.includes(h)).length)};

/* ---------------- 觸發：大富翁 ---------------- */
const _rcell=resolveCell;
resolveCell=async function(p){const c=G&&G.nodes&&G.nodes[p.pos];
  if(c&&c.type==='baixi'){await notify(p,'🤹','百戲場',`${p.name} 走進百戲場，自己玩一個小遊戲，分數越高賺越多銀兩！`);return runEvent({mode:'mono',why:'百戲場',only:[p],pool:'solo',noAsk:true,mult:25});}
  if(c&&c.type==='arena'){G.mgLast=G.round;await notify(p,'🎪','小遊戲搶答題！',`${p.name} 踩到擂臺，大家一起來闖關！`);return runEvent({mode:'mono',why:'擂臺'});}
  return _rcell.apply(this,arguments);};
const _rstart=roundStart;
roundStart=async function(){const r=await _rstart.apply(this,arguments);try{window.__mgMusicUpdate&&__mgMusicUpdate();}catch(e){}const C=cfg();
  if(C.every&&G&&G.round>1&&(G.round-1)%C.every===0&&!G.client){G.mgLast=G.round;await runEvent({mode:'mono',why:`第 ${G.round} 回合活動`});}return r;};
const _pturn=playTurn;
playTurn=async function(){const r=await _pturn.apply(this,arguments);try{window.__mgMusicUpdate&&__mgMusicUpdate();}catch(e){}const C=cfg();
  if(C.p&&G&&!G.client&&G.mgLast!==G.round&&Math.random()<C.p){G.mgLast=G.round;await runEvent({mode:'mono',why:'隨機活動'});}return r;};

/* ---------------- 觸發：題庫搶答＋「小遊戲搶答」模式 ---------------- */
let qCount=0,qLast=-9;
async function quizMaybe(){if(!QZ||QZ.style==='mg'||QZ.over)return;const C=cfg();qCount++;
  if(SOLO==='study')return;if(SOLO==='mix'){if(Math.random()<C.mix){await runEvent({mode:'quiz',noAsk:true,mult:5});renderQZ();}return;}
  if((C.qe&&qCount%C.qe===0)||(C.qp&&qCount-qLast>2&&Math.random()<C.qp)){qLast=qCount;await runEvent({mode:'quiz'});renderQZ();}}
['qzTurn','qzReadTurn','qzBuzz'].forEach(fn=>{if(typeof window[fn]!=='function')return;const o=window[fn];window[fn]=async function(){const r=await o.apply(this,arguments);await quizMaybe();return r;};});
const _qloop=qzLoop;
qzLoop=async function(){qCount=0;qLast=-9;SOLO=(typeof setup==='object'&&setup&&setup.solo)||null;if(!QZ||QZ.style!=='mg')return _qloop.apply(this,arguments);const VS=!SOLO&&!!+mgc().vs,GYM=SOLO==='gym'||VS,U=GYM?'局':'關';
  EACHQ=null;if(SOLO==='gym'&&+mgc().gymEach){const sel=cfg().sel;const ids=(sel.length?GAMES.filter(x=>sel.includes(x.id)):GAMES).map(x=>x.id);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}EACHQ=ids;QZ.rounds=ids.length;}
  const g=GAME,N=QZ.rounds||9999;QZ.vs=VS;
  try{await startIntro({noOrd:true,ps:QZ.players.map(p=>({n:p.name,c:p.color,id:p.char.id})),sub:`${VS?'💪 小遊戲對戰':GYM?'💪 強身體魄':'🎪 小遊戲搶答'}・${QZ.rounds?`共 ${QZ.rounds} ${U}`:'無回合'}`},true);
    for(let i=1;i<=N;i++){if(g!==GAME)return;QZ.round=i;renderQZ();qzLog(`── 第 ${i} ${U} ──`);
      if(!GYM)$q('#qzStage').innerHTML=`<div style="text-align:center;font-size:28px;font-weight:800;padding:30px">${GYM?'💪':'🎪'} 第 ${i} ${U}<br><small style="font-size:16px">${VS?'每個人的小遊戲分數直接加進總分，不用答題！':GYM?'小遊戲的分數直接加進總分！':'小遊戲闖關，第一名可以搶答！'}</small></div>`;
      if(!GYM)await sleep(900);await runEvent(GYM?{mode:'quiz',noAsk:true,mult:1}:{mode:'quiz'});if(g!==GAME)return;renderQZ();if(qzEnd()||QZ.stop)break;await sleep(500);}
    if(g===GAME)qzOver();}catch(e){if(e.message!=='abort')throw e;}};

/* 標題畫面：新增「🎪 小遊戲搶答」 */
(function(){const qb=$q('#title [data-mode="quiz"]');if(!qb)return;const b=document.createElement('button');b.className='tt-mode q';b.textContent='🎪 小遊戲搶答';b.style.background='#e2553d';b.style.boxShadow='0 5px 0 #b33a26,0 8px 20px rgba(0,0,0,.18)';
  b.addEventListener('click',e=>{e.stopPropagation();setup.solo=null;setup.qstyle='mg';window.__mgPick=true;qb.click();window.__mgPick=false;});qb.parentNode.appendChild(b);
  const s=document.createElement('button');s.className='tt-mode q';s.textContent='📖 自修';s.style.background='#5b7fb8';s.style.boxShadow='0 5px 0 #3f5f8f,0 8px 20px rgba(0,0,0,.18)';
  s.addEventListener('click',async e=>{e.stopPropagation();const card=(v,ic,t,c,d)=>`<button class="zxcard" data-v="${v}" style="--c:${c}"><span class="zxic">${ic}</span><span class="zxt">${[...t].map((ch,i)=>`<i style="animation-delay:${i*.12}s">${ch}</i>`).join('')}</span><span class="zxd">${d}</span></button>`;
    const v=await modal({local:true,title:'📖 自修（一個人玩）',cls:'wide',html:`<div class="zxwrap"><div style="font-size:14px;opacity:.75;text-align:center">點一種練習方式就開始</div>${card('study','📖','閉關苦讀','#8d5a2b','只答題，可以選題庫、題數、難度')}${card('gym','💪','強身體魄','#2e8b57','只玩小遊戲，可以選小遊戲、局數、難度')}${card('mix','⚔️','文武雙全','#5b4fb8','答題和小遊戲隨機穿插')}</div>`,buttons:[{t:'取消',v:0,cls:'sec'}]});
    if(!v||v==='0')return;setup.solo=v;setup.qstyle=v==='gym'?'mg':'turn';window.__mgPick=true;qb.click();window.__mgPick=false;});qb.parentNode.appendChild(s);
  qb.addEventListener('click',()=>{if(!window.__mgPick){setup.solo=null;if(setup.qstyle==='mg')setup.qstyle='turn';}},true);
  b.dataset.ttk='race';s.dataset.ttk='solo';
  try{const P=qb.parentNode,mo=P.querySelector('[data-mode="mono"]'),mq=P.querySelector('[data-mode="mqmono"]'),first=P.querySelector('.tt-mode');const order=[mo,mq,qb,b,s].filter(Boolean);
    order.forEach(el=>P.appendChild(el));[...P.children].filter(x=>!order.includes(x)).forEach(x=>P.appendChild(x));}catch(e){console.error(e);}
  const tm=qb.parentNode;tm.classList.add('mgttcol');const J={mono:'富',quiz:'智',mqmono:'答'};
  [...tm.querySelectorAll('.tt-mode')].forEach((b,i)=>{const t=b.textContent.trim(),m=t.match(/^(\S+)\s+(.+)$/);if(!m)return;const jc=J[b.dataset.mode]||(/搶/.test(t)?'搶':/修/.test(t)?'修':m[2][0]);
    b.innerHTML=`<span class="tt-ic" style="animation-delay:${i*.3}s">${m[1]}</span> ${[...m[2]].map(ch=>ch===jc?`<span class="tt-j" style="animation-delay:${i*.25}s">${ch}</span>`:ch).join('')}`;});
  const mb=$q('#title [data-mode]:not([data-mode="quiz"])');if(mb)mb.addEventListener('click',()=>{setup.solo=null;},true);
  /* 自修：只能選一個角色、不加電腦 */
  const cg=$q('#charGrid');if(cg)cg.addEventListener('click',e=>{if(!(setup.solo&&MODE==='quiz'))return;const el=e.target.closest('[data-c]');if(!el)return;if(!lineup.some(l=>l.id===el.dataset.c))lineup.length=0;},true);
  const ts=$q('#toSetup');if(ts)ts.addEventListener('click',()=>{if(setup.solo&&MODE==='quiz')lineup=lineup.filter(l=>!l.cpu&&!l.remote).slice(0,1);},true);
  if(typeof renderHome==='function'){const _rh=renderHome;renderHome=function(){const r=_rh.apply(this,arguments);try{if(setup.solo&&MODE==='quiz'){$q('#homeH1').textContent='📖 自修';$q('#homeHint').textContent='📖 自修：點一位角色（一個人玩，不會加電腦）・按住角色 1 秒看介紹';}}catch(_){}return r;};}
  if(typeof resetLobby==='function'){const _rl=resetLobby;resetLobby=function(){const k=(typeof setup==='object'&&setup)?{solo:setup.solo,qstyle:setup.qstyle}:{};const r=_rl.apply(this,arguments);try{if(MODE==='quiz'&&setup){if(k.solo)setup.solo=k.solo;if(k.qstyle)setup.qstyle=k.qstyle;}}catch(e){}return r;};}
  if(typeof celebrate==='function'){const _ce=celebrate;celebrate=function(n,c,t,q){if(!SOLO&&QZ&&QZ.vs&&t==='成為問答王')t='成為小遊戲王';if(SOLO&&t==='成為問答王')t={study:'完成閉關苦讀',gym:'完成強身體魄',mix:'完成文武雙全'}[SOLO]||t;return _ce.call(this,n,c,t,q);};}
  if(typeof qzTotal==='function'){const _qt=qzTotal;qzTotal=function(p){return (SOLO==='gym'||(QZ&&QZ.vs))?(p&&p.score)||0:_qt.apply(this,arguments);};}
  if(typeof qzResults==='function'){const _qr=qzResults;qzResults=function(){const r=_qr.apply(this,arguments);try{if(SOLO){const nm={study:'完成閉關苦讀',gym:'完成強身體魄',mix:'完成文武雙全'}[SOLO]||'完成自修';const ct=$q('#champ .ct');if(ct)ct.innerHTML=ct.innerHTML.replace('成為問答王',nm);
    if(SOLO==='gym'){$q('#overSub').textContent='總分＝每一局小遊戲的分數加起來';const sc=fmt(QZ.players[0].score);const sm=$q('#champ small');if(sm)sm.textContent=`小遊戲總分 ${sc}`;document.querySelectorAll('#podium .rs').forEach(e=>e.innerHTML=`🏅 小遊戲總分 ${sc}`);}$q('#overH').textContent={study:'📖 閉關苦讀結束',gym:'💪 強身體魄結束',mix:'⚔️ 文武雙全結束'}[SOLO]||'📖 自修結束';}else if(QZ&&QZ.vs){$q('#overH').textContent='💪 小遊戲對戰結束';$q('#overSub').textContent='總分＝每一局小遊戲的分數加起來';const sm=$q('#champ small');if(sm)sm.textContent=sm.textContent.replace(/（.*）/,'');const ct=$q('#champ .ct');if(ct)ct.innerHTML=ct.innerHTML.replace('成為問答王','成為小遊戲王');}}catch(_){}return r;};}
})();

/* ---------------- 連線 ---------------- */
if(typeof hostMsg==='function'){
  const _hm=hostMsg;hostMsg=function(m,peer){
    if(m&&m.t==='mgr'){const w=MGW[m.id];if(w&&m.r&&typeof m.r==='object')w[peer]={ok:!!m.r.ok,ms:+m.r.ms||0,score:Math.max(0,Math.min(99999,+m.r.score||0)),quit:!!m.r.quit};return;}
    if(m&&m.t==='mgpz'){pauseSet(!!m.on,String(m.by||'').slice(0,20),false);netSend({t:'mgpz',on:m.on?1:0,by:String(m.by||'').slice(0,20)});return;}
    return _hm.apply(this,arguments);};
  const _cm=clientMsg;clientMsg=function(m,peer){
    if(m&&(m.t==='mg'||m.t==='mgst'||m.t==='mgend'||m.t==='mgclose'||m.t==='mgpz')){if(NET.host&&peer!==NET.host)return;
      if(m.t==='mgpz'){pauseSet(!!m.on,String(m.by||'').slice(0,20),false);return;}
      if(m.t==='mgclose'){closeModal();return;}
      if(m.t==='mgend'){PAUSE.on=false;pzShow();if(!window.MG_PAD){ovShow(false);CUR=null;}return;}
      const g=GAMES.find(x=>x.id===m.g);if(!g)return;
      if(m.t==='mgst'){if(window.MG_PAD)return;ovShow(true);setBg('paper');H.x.innerHTML='';setHead(`${g.icon} ${g.name}・成績`,'','');setBar(0);H.f.innerHTML='';H.f.classList.remove('fill','six','yc');board(g,(m.rows||[]).map(r=>({name:String(r.name||''),txt:String(r.txt||''),v:+r.v||0,c:typeof r.c==='string'&&/^[a-z0-9_]+$/i.test(r.c)?r.c:''})),String(m.msg||''));return;}
      const me=(m.players||[]).find(x=>x[0]===NET.me);if(!me)return;
      PAUSE.on=false;PAUSE.acc=0;pzShow();
      const cid=typeof me[3]==='string'&&/^[a-z0-9_]+$/i.test(me[3])?me[3]:'';
      (async()=>{const r=await play(g,Math.max(1,Math.min(3,+m.lv||1)),(+m.seed||1)+(+me[1]||0)*7919,'',{auto:3000,char:cid,shake:!!m.sh});netSend({t:'mgr',id:m.id,r});
        if(ov.classList.contains('on')){CUR={g,lv:+m.lv||1};setHead(`${g.icon} ${g.name}`,'','');H.f.innerHTML='';H.f.classList.remove('fill','six','yc');H.x.innerHTML='';H.b.innerHTML='<div class="mgmsg">⏳ 等待其他玩家完成…</div>';
          const pb=mk('button');pb.textContent='⏸️ 暫停';pb.onclick=()=>pauseSet(true,myName(),true);H.x.appendChild(pb);}})();
      return;}
    return _cm.apply(this,arguments);};
}
})();

/* 小遊戲搶答模式：上方標題顯示「小遊戲搶答・第 N 關」 */
(function(){if(typeof renderQZ!=='function')return;const _r=renderQZ;
renderQZ=function(){const r=_r.apply(this,arguments);try{const so=window.MG&&MG.solo&&MG.solo();const e=document.querySelector('#qzRound span');if(e&&QZ){if(QZ.style==='mg')e.innerHTML=(!so&&+mgc().vs)?`💪 小遊戲對戰・第 ${QZ.round||1}${QZ.rounds?' / '+QZ.rounds:''} 局`:so==='gym'?`💪 強身體魄・第 ${QZ.round||1}${QZ.rounds?' / '+QZ.rounds:''} 局`:`🎪 小遊戲搶答・第 ${QZ.round||1}${QZ.rounds?' / '+QZ.rounds:''} 關`;else if(so)e.innerHTML=e.innerHTML.replace('輪流',so==='mix'?'⚔️ 文武雙全':'📖 閉關苦讀');
      if(so){const sm=document.querySelector('#qzRound small');if(sm)sm.innerHTML=so==='gym'?'':sm.innerHTML.replace(/・🗺️[^<]*/,'');}}}catch(_){}return r;};})();

/* 說明：自動補上「小遊戲搶答題」段落（兩個版本共用） */
(function(){const box=document.querySelector('#mbox');if(!box||!window.MG)return;
const list=()=>MG.GAMES.map(g=>`${g.icon} ${g.name}`).join('、');
function add(){const r=box.querySelector('.rules');if(!r||r.querySelector('.mgHelp'))return;
  const quiz=typeof MODE!=='undefined'&&MODE==='quiz';const d=document.createElement('div');d.className='mgHelp';
  d.innerHTML=`<h4>🎪 小遊戲搶答題</h4><ul>
<li>遊戲中會出現小遊戲（共 ${MG.GAMES.length} 種，每種 3 個難度）：${list()}。</li>
<li>每種都有高低分和干擾（金色加分、扣分的東西、狂風、起霧…），上方有得分表。會改變位置的干擾（地震、洗牌、換位置、小鳥叼走…）只在<b>⭐⭐⭐ 困難</b>出現，而且變化前畫面會先暗下來，讓你先停手。</li>
<li>${quiz?'每答幾題會出現一次，也可能隨機發生。':'觸發方式：踩到 🎪 擂臺格、每隔固定回合、或隨機發生。'}開始前會顯示標題與說明，按「開始」（Enter／Ⓐ）才計時；遊戲中下方也一直會顯示說明。</li>
<li>全部用分數比：做對加分、做錯扣分，畫面右上角隨時看得到自己的分數；闖關型的遊戲提早完成，剩下的秒數還會加分。</li>
<li>⏸️ 暫停（Enter／START／Esc）：所有玩家一起暫停並顯示說明，任何人都可以按繼續。🚪 跳出：馬上結束自己這一局，保留目前分數。</li>
<li>同一台裝置的玩家輪流玩、比分數；連線時每個人在自己的螢幕上同時玩。電腦玩家依難度給分數。</li>
${quiz?'':'<li>大富翁：小遊戲<b>前 3 名</b>拿獎金，獎金就是自己的小遊戲分數換成銀兩（分數 ×10 兩）。設定「❓ 競賽答題」打開時，第一名還可以搶答一題（預設不用答題）。</li>'}<li>${quiz?'':'（打開競賽答題時）'}<b>只有第一名</b>可以搶答一題：答對有獎勵，答錯不扣分。獎勵：${quiz?'分數 +1500×難度、技能 +1；第一名另外 +300 分。':'銀兩 3000～6000×難度＋隨機一個道具。'}</li>
<li>設定畫面「🎪 小遊戲搶答題」：可以調擂臺格、固定回合（題數）、隨機機率、小遊戲難度，也可以自己選要出現哪些小遊戲。</li>
<li>標題畫面「🎪 小遊戲搶答」：只玩小遊戲的模式，可以選關數和要玩的小遊戲（同一台裝置遊玩）。</li>
<li>標題畫面「📖 自修」：一個人練習。📖 閉關苦讀＝只答題；💪 強身體魄＝只玩小遊戲（每局分數直接加總）；⚔️ 文武雙全＝答題和小遊戲隨機穿插（小遊戲分數 ×5 加進總分）。</li>
<li>大富翁裡的小遊戲（百戲場、大家一起玩的小遊戲）：<b>提早完成</b>的話，剩下的每 1 秒換 100 兩獎金（最多 5,000 兩），跟名次獎金分開算。</li><li>大富翁的「🤹 百戲場」格：踩到的人自己玩一個比較久的闖關小遊戲（破鏡重圓、巧奪天工、大禹治水、珠聯璧合、車水馬龍），分數 ×25 換成銀兩（最多 12000 兩），不用答題；這幾個遊戲不會出現在大家一起比的小遊戲搶答。</li>
<li>大富翁進入小遊戲時會換成小遊戲音樂，後面的大富翁畫面會鎖住，等活動結束才繼續。</li></ul>`;
  const k=[...r.querySelectorAll('h4')].find(h=>/鍵盤與手把/.test(h.textContent));r.insertBefore(d,k||null);}
new MutationObserver(add).observe(box,{childList:true,subtree:true});})();

/* 事件說明（按類別） */
(function(){const se=document.querySelector('#secEvent');if(!se)return;
const NEWSD={hurricane:'附近的房子受損，降一級',flood:'一塊區域淹水 1～3 回合，經過時每格要多花 2 步',collapse:'一段路坍塌 1～3 回合，停在上面會受傷，坑洞、水坑傷害加倍',typhoon:'同一塊區域又淹水又坍塌 1～3 回合',up:'全體玩家獲利 2000～5000 兩',down:'全體玩家損失 1000～3000 兩'};
se.addEventListener('click',e=>{if(!e.target.closest('#evHelpBtn'))return;e.stopPropagation();
  const E=typeof EVENTS!=='undefined'?EVENTS:[],BAD=typeof BAD_EV!=='undefined'?BAD_EV:new Set(),plan=x=>/^【三十六計】/.test(x.d);
  const row=x=>`<div style="padding:5px 2px;border-bottom:1px dashed #e2cfa6"><b>${x.i} ${x.t}</b>${BAD.has(x.t)?' <span style="color:#d9342b;font-size:12px">▼壞事</span>':' <span style="color:#1f8a4c;font-size:12px">▲好事</span>'}<div style="font-size:14px;color:#5a3d22">${String(x.d).replace(/^【三十六計】/,'')}</div></div>`;
  const H=(t,c)=>`<div style="font-size:19px;font-weight:900;background:${c};border-radius:10px;padding:4px 10px;margin-top:10px">${t}</div>`;
  const life=E.filter(x=>!plan(x)),pl=E.filter(plan);
  let html=`<div style="text-align:left;line-height:1.5;max-height:62vh;overflow:auto">`+
   H(`🏮 生活好事（${life.filter(x=>!BAD.has(x.t)).length}）`,'#e2f6d8')+life.filter(x=>!BAD.has(x.t)).map(row).join('')+
   H(`😣 生活壞事（${life.filter(x=>BAD.has(x.t)).length}）`,'#f6dede')+life.filter(x=>BAD.has(x.t)).map(row).join('')+
   H(`⚔️ 三十六計（${pl.length}）`,'#e6e0ff')+pl.map(row).join('')+
   H('📺 朝廷邸報（每回合突發）','#dfe9ff')+(typeof NEWS!=='undefined'?NEWS:[]).map(n=>`<div style="padding:5px 2px;border-bottom:1px dashed #e2cfa6"><b>${n.i} ${n.t}</b>${n.bad?' <span style="color:#d9342b;font-size:12px">▼壞事</span>':' <span style="color:#1f8a4c;font-size:12px">▲好事</span>'}<div style="font-size:14px">${NEWSD[n.k]||''}</div></div>`).join('')+
   H('✨ 神蹟降臨（每回合突發）','#fff1c2')+`<div style="font-size:13px;opacity:.8;margin:4px 2px">神明出現在地圖上停留 3 回合，走到祂的格子或旁邊 1 格就會被附身 3 回合。</div>`+(typeof GODS!=='undefined'?Object.values(GODS):[]).map(d=>`<div style="padding:5px 2px;border-bottom:1px dashed #e2cfa6"><b>${d.i} ${d.n}</b>${d.good?' <span style="color:#1f8a4c;font-size:12px">▲好神</span>':' <span style="color:#d9342b;font-size:12px">▼壞神</span>'}<div style="font-size:14px">${d.d}</div></div>`).join('')+`</div>`;
  modal({local:true,title:'📖 事件說明',cls:'wide',buttons:[{t:'了解！',v:1}],html});},true);})();

/* 結束畫面：新增「返回標題」 */
(function(){const hb=document.querySelector('#homeBtn');if(!hb||document.querySelector('#overTitleBtn'))return;
const b=document.createElement('button');b.id='overTitleBtn';b.className=hb.className;b.textContent='🏯 返回標題';
b.onclick=()=>{try{if(typeof NET!=='undefined'&&NET.role==='client'){netQuit();return;}}catch(e){}hb.click();setTimeout(()=>{const t=document.querySelector('#backTitle');if(t)t.click();},60);};
hb.parentNode.insertBefore(b,hb.nextSibling);})();
(function(){const hb=document.querySelector('#homeBtn');if(!hb||document.querySelector('#overSetupBtn'))return;
const b=document.createElement('button');b.id='overSetupBtn';b.className=hb.className;b.textContent='⚙️ 返回設定';b.style.display='none';
b.onclick=()=>{try{const L=lineup.slice(),S=Object.assign({},setup);if(QZ){abortQuiz();QZ=null;}resetLobby();lineup.length=0;L.forEach(l=>lineup.push(l));Object.assign(setup,S);renderHome();renderSetup();show('setup');}catch(e){console.error(e);}};
hb.parentNode.insertBefore(b,hb);
setInterval(()=>{try{const so=window.MG&&MG.solo?MG.solo():null;const on=!!(MODE==='quiz'&&!(typeof NET!=='undefined'&&NET.role)&&((so&&setup&&setup.solo)||(typeof QZ!=='undefined'&&QZ&&QZ.style==='mg')));if((b.style.display!=='none')!==on)b.style.display=on?'':'none';}catch(e){}},700);})();

/* ================================================================
   大富翁：地圖專屬音樂＋依遊戲狀況換曲（兩版共用）
   ================================================================ */
(function(){
if(typeof SONGS!=='object'||typeof gameSong!=='function')return;
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const nm=(semi)=>NN[((semi%12)+12)%12]+(Math.floor(semi/12));
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/* 依五聲音階產生 8 小節旋律（A A' B A'' 結構） */
function gen(o){const R=rng(o.seed),root=o.root,minor=!!o.minor,deg=minor?[0,3,5,7,10]:[0,2,4,7,9];
  const scale=[];for(let oc=4;oc<=6;oc++)deg.forEach(d=>scale.push(root+d+12*oc));const base=scale.findIndex(v=>v>=root+60);
  const RH=['n . n n n . n .','n - n . n n n .','n n n . n - - .','n . n . n n n n','n - - n n . n .','n n . n n . n .','n . . n n n n .'];
  let pos=base+2;const bar=(fin)=>{const r=pickR2(RH,R).split(' ');return r.map((t,i)=>{if(t!=='n')return t;if(fin&&i===0){pos=base+(R()<.5?0:5);return nm(scale[pos]);}
    pos=Math.max(0,Math.min(scale.length-1,pos+[-2,-1,-1,0,1,1,2][Math.floor(R()*7)]));return nm(scale[pos]);}).join(' ');};
  const A1=bar(),A2=bar(),B1=bar(),B2=bar(),C1=bar(),C2=bar();
  const end=()=>{const t=nm(scale[base+(o.hi?5:0)]);return `${t} - - - . . . .`;};
  const mel=[A1,A2,A1,end(),B1,B2,C1,end()].join(' | ');
  return {bpm:o.bpm,lead:o.lead||['square','triangle'],pad:o.pad||'arp',dv:o.dv==null?1:o.dv,bv:o.bv,bass:o.bass,ch:o.ch,dr:o.dr||'khskkhsh',mel};}
function pickR2(a,R){return a[Math.floor(R()*a.length)];}
const nC=0,nD=2,nF=5,nG=7,nA=9;
const MAPSONG={
  taipei:{root:nD,ch:'D Bm G A D Bm G A',bpm:126,lead:['triangle','square'],pad:'hold',dr:'k.hsk.hs'},
  taichung:{root:nF,ch:'F Dm Bb C F Dm Bb C',bpm:134,lead:['triangle','sine'],pad:'arp',dr:'k.hsk.hh'},
  kaohsiung:{root:nC,ch:'C F G C Am F G C',bpm:144,lead:['square','triangle'],pad:'arp',dr:'khskkhsh'},
  penghu:{root:nG,ch:'G Em C D G Em C D',bpm:116,lead:['sine','triangle'],pad:'hold',dv:.7,dr:'k...s.h.'},
  nantou:{root:nA,minor:1,ch:'Am F C G Am F C G',bpm:124,lead:['triangle','square'],pad:'arp',dr:'k.h.s.hh'},
  hsinchu:{root:nD,ch:'D G A D Bm G A D',bpm:152,lead:['sawtooth','square'],bass:'sawtooth',pad:'arp',dv:1.2,dr:'khskkhss'}};
Object.entries(MAPSONG).forEach(([k,o],i)=>{SONGS['map_'+k]=gen({...o,seed:1000+i*77});SONGS['map_'+k+'2']=gen({...o,seed:5000+i*131,bpm:o.bpm+8,hi:1});});
SONGS.st_mid=gen({root:nA,minor:1,ch:'Am F G E Am F G E',bpm:150,lead:['square','sawtooth'],pad:'arp',dv:1.2,dr:'khskkhss',seed:77});
SONGS.st_end=gen({root:nD,minor:1,ch:'Dm Bb C A Dm Bb C A',bpm:168,lead:['sawtooth','square'],bass:'sawtooth',pad:'arp',dv:1.35,bv:1.1,dr:'khskkhss',seed:91});
SONGS.st_danger=gen({root:nA,minor:1,ch:'Am E Am E F E Am E',bpm:176,lead:['square','sawtooth'],bass:'sawtooth',pad:'arp',dv:1.4,dr:'kskskhss',seed:303});
SONGS.god_good=gen({root:nC,ch:'C F G C Am F G C',bpm:118,lead:['sine','triangle'],pad:'hold',dv:.6,dr:'k...s...',seed:888,hi:1});
SONGS.god_bad=gen({root:nD,minor:1,ch:'Dm A Dm A Bb A Dm A',bpm:96,lead:['sawtooth','triangle'],bass:'sawtooth',pad:'hold',dv:.9,dr:'k..sk.s.',seed:444});
const _gs=gameSong;
gameSong=function(){try{
  if(!G||!G.players)return _gs.apply(this,arguments);
  const alive=G.players.filter(p=>!p.out&&!p.broke);
  if(G.round>2&&alive.some(p=>(p.money<2500)||(p.hp!=null&&p.hp<=3)))return 'st_danger';
  const gd=alive.find(p=>p.god&&p.god.until>=G.round);if(gd&&GODS[gd.god.k])return GODS[gd.god.k].good?'god_good':'god_bad';
  if(G.rounds){if(G.rounds-G.round<=2)return 'st_end';if((G.round-1)/G.rounds>=.5)return 'st_mid';}
  const k='map_'+G.key;if(SONGS[k])return Math.floor((G.round-1)/4)%2?k+'2':k;
}catch(e){}return _gs.apply(this,arguments);};
window.__mgMusicUpdate=function(){try{if(typeof MUS!=='object'||MUS.pick)return;const s=document.querySelector('.screen.on');if(!s||s.id!=='game'||!G)return;musicPlay(gameSong());}catch(e){}};
try{if(Array.isArray(SONG_LIST)){SONG_LIST.push(['map_'+'taipei','🏯 長安曲'],['map_taichung','🏛️ 洛陽曲'],['map_kaohsiung','⛵ 揚州曲'],['map_penghu','🌊 洞庭曲'],['map_nantou','⛰️ 巴蜀曲'],['map_hsinchu','🏮 汴京曲'],['st_mid','🔥 過半衝刺曲'],['st_end','⏰ 最後關頭曲'],['st_danger','🚨 危機曲'],['god_good','😇 神明保佑曲'],['god_bad','👻 衰神附身曲'],['mini','🎪 小遊戲曲 1'],['mini2','🎪 小遊戲曲 2'],['mini3','🎪 小遊戲曲 3'],['mini4','🎪 小遊戲曲 4']);}}catch(e){}
})();

/* ================================================================
   大富翁：野生動物＋叢林（兩版共用）
   ================================================================ */
(function(){
if(typeof CT!=='object'||typeof resolveCell!=='function'||typeof renderTokens!=='function')return;
const $q=s=>document.querySelector(s);
const BEAST={dog:{i:'🐕',n:'野狗',d:1,t:'被野狗追著咬了一口'},snake:{i:'🐍',n:'毒蛇',d:2,t:'被草叢裡的毒蛇咬到了'},bear:{i:'🐻',n:'黑熊',d:3,t:'遇到黑熊，被一掌拍倒！'}};
const W={easy:[.7,.25,.05],mid:[.6,.3,.1],hard:[.45,.35,.2]};
const SPAWN={easy:[.35,0],mid:[.5,.15],hard:[.65,.3]},JUNGLE={easy:.4,mid:.55,hard:.7};
const on=()=>{try{return !setup.mgc||setup.mgc.beast==null||!!+setup.mgc.beast;}catch(e){return true;}};
const dk=()=>(G&&W[G.diff])?G.diff:'mid';
const pickType=()=>{const w=W[dk()],r=Math.random();return r<w[0]?'dog':r<w[0]+w[1]?'snake':'bear';};
CT.jungle={n:'叢林',i:'🌲',c:'#9ccf8a',d:'草木茂密的叢林：走進去可能遇到野狗、毒蛇，甚至黑熊（難度越高越危險）'};
const css=document.createElement('style');css.textContent=`.beastt{position:absolute;transform:translate(-50%,-60%);z-index:4;pointer-events:none;animation:godf 1.2s ease-in-out infinite alternate;filter:drop-shadow(0 0 4px #ff5a3c) drop-shadow(0 0 2px #fff)}
#evOpts .bstrow{grid-column:1/-1}`;document.head.appendChild(css);
/* 地圖上畫出動物 */
const _rb=renderTokens;
renderTokens=function(){const r=_rb.apply(this,arguments);try{document.querySelectorAll('#toks .beastt').forEach(e=>e.remove());if(G&&G.beasts&&G.nodes){const cs=G.cs||30;
  G.beasts.forEach(b=>{const n=G.nodes[b.pos];if(!n)return;const d=document.createElement('div');d.className='beastt';d.textContent=BEAST[b.k].i;d.style.cssText=`left:${(n.x+1.5)*cs}px;top:${(n.y+1.5)*cs}px;font-size:${cs*.6}px`;$q('#toks').appendChild(d);});}}catch(e){}return r;};
/* 連線同步 */
if(typeof netSend==='function'){const _ns=netSend;netSend=function(o){try{if(o&&o.t==='st'&&G)o.BE=G.beasts||[];}catch(e){}return _ns.apply(this,arguments);};}
if(typeof clientMsg==='function'){const _cm=clientMsg;clientMsg=function(m){const r=_cm.apply(this,arguments);try{if(m&&m.t==='st'&&G&&Array.isArray(m.BE)){G.beasts=m.BE.filter(b=>b&&BEAST[b.k]&&Number.isInteger(b.pos));renderTokens();}}catch(e){}return r;};}
/* 叢林格：關掉野生動物時換成金礦 */
const _ac=assignCells;
assignCells=function(){const r=_ac.apply(this,arguments);try{if(G&&G.nodes){G.beasts=[];if(!on())G.nodes.forEach(n=>{if(n.type==='jungle'){n.type='gold';n.amount=rnd(5,20)*100;}});}}catch(e){}return r;};
/* 每回合：動物離開／出現 */
const _rs=roundStart;
roundStart=async function(){const r=await _rs.apply(this,arguments);try{if(G&&!G.client){G.beasts=(G.beasts||[]).filter(b=>{if(b.until<G.round){log(`${BEAST[b.k].i} ${BEAST[b.k].n}離開了`);return false;}return true;});
  if(on()&&G.round>1){const [p1,p2]=SPAWN[dk()];let n=(Math.random()<p1?1:0)+(Math.random()<p2?1:0);
    while(n-->0&&G.beasts.length<4){const free=G.nodes.filter(x=>x.id!==G.startId&&!G.players.some(p=>p.pos===x.id)&&!G.beasts.some(b=>b.pos===x.id)&&!(G.gods||[]).some(g=>g.pos===x.id));if(!free.length)break;
      const k=pickType(),c=pick(free),k2=rnd(2,3);G.beasts.push({k,pos:c.id,until:G.round+k2-1});log(`${BEAST[k].i} ${label(c)} 出現了${BEAST[k].n}！（${k2} 回合）`);try{toast(`${BEAST[k].i} ${label(c)} 出現${BEAST[k].n}了，小心！`,2200);}catch(e){}}}
  renderTokens();try{netState&&netState(true);}catch(e){}}}catch(e){console.error(e);}return r;};
/* 被動物攻擊 */
async function attack(p,k,why){const B=BEAST[k];let dead=false,txt='';
  if(p&&p.t&&p.t.zen){log(`🌉 ${p.name} ${why}遇到${B.n}，從旁邊繞過去了`);await notify(p,'🌉',`繞過${B.n}`,`${why}遇到 ${B.i} ${B.n}——此橋不可過，我走中間！`,'沒有受傷',['🌉',B.i,'💨'],'#e6f4dc','good');return false;}
  /* 🏏 哨棒：擋一次（電腦玩家身上有哨棒時自動拿出來用） */
  if(p&&!p.staff&&p.cpu&&p.items&&p.items.staff>0){p.items.staff--;p.staff=1;}
  if(p&&p.staff){p.staff=0;log(`🏏 ${p.name} ${why}遇到${B.n}，用哨棒把牠趕走了`);renderAll();try{sfx.good&&sfx.good();}catch(e){}
    await notify(p,'🏏',`用哨棒趕走${B.n}！`,`${why}遇到 ${B.i} ${B.n}，${p.name} 揮著哨棒把牠趕跑了`,'沒有受傷（哨棒用掉了）',['🏏',B.i,'💨'],'#e6f4dc','good');return false;}
  if(k==='bear'){dead=hurt(p,B.d,true);txt=dead?'生命值歸零了…':'生命值 -3，還要就醫休養 1 回合';if(!dead){p.rest=(p.rest||0)+1;}}
  else{hurt(p,B.d,false);txt=`生命值 -${B.d}（最低剩 1）`;}
  log(`${B.i} ${p.name} ${why}遇到${B.n}：${txt}`);renderAll();try{(k==='bear'?sfx.badfx:sfx.hurt)();}catch(e){}
  await notify(p,B.i,`遇到${B.n}！`,`${B.t}${k==='bear'?'':''}`,txt,[B.i,'💥','🤕'],k==='bear'?'#f3d6c8':'#e9e2d0','bad');return dead;}
const _rc=resolveCell;
resolveCell=async function(p){try{if(G&&G.nodes&&!G.client){
  const bi=(G.beasts||[]).findIndex(b=>b.pos===p.pos);
  if(bi>=0){const b=G.beasts[bi];G.beasts.splice(bi,1);renderTokens();const dead=await attack(p,b.k,'在路上');if(dead)return;}
  const c=G.nodes[p.pos];
  if(c&&c.type==='jungle'){if(!on())return notify(p,'🌲','叢林','今天叢林很安靜，平安走過');
    if(Math.random()<JUNGLE[dk()]){await attack(p,pickType(),'在叢林裡');return;}
    return notify(p,'🌲','穿過叢林',`${p.name} 小心翼翼地穿過叢林，什麼都沒遇到`,'',['🌲','🍃','😮‍💨'],'#dcefd2','good');}
}}catch(e){console.error(e);}return _rc.apply(this,arguments);};
/* 設定：事件區新增「🐾 野生動物」 */
const _rsu=renderSetup;
renderSetup=function(){const r=_rsu.apply(this,arguments);try{const eo=$q('#evOpts');if(eo&&!eo.querySelector('.bstrow')){const v=on();const d=document.createElement('div');d.className='cr bstrow';
  d.innerHTML=`<b>🐾 野生動物・🌲 叢林</b><button class="opt sm ${v?'on':''}" data-bst="1">有</button><button class="opt sm ${!v?'on':''}" data-bst="0">沒有</button>`;
  const n=document.createElement('div');n.style.cssText='width:100%;font-size:12.5px;opacity:.7;margin:-2px 0 4px';n.textContent='路上會隨機出現野狗（-1）、毒蛇（-2）、黑熊（-3、可能歸零，還要就醫休養 1 回合），幾回合後離開；踩到叢林也可能遇到。難度越高越常出現。';
  eo.appendChild(d);eo.appendChild(n);}}catch(e){}return r;};
const se=$q('#secEvent');if(se)se.addEventListener('click',e=>{const b=e.target.closest('[data-bst]');if(!b)return;e.stopPropagation();try{if(setup.mgc)setup.mgc.beast=+b.dataset.bst;const s=JSON.parse(localStorage.getItem('gwMg2')||'{}');s.beast=+b.dataset.bst;localStorage.setItem('gwMg2',JSON.stringify(s));}catch(_){}renderSetup();},true);
/* 說明 */
window.__beastHelp=()=>`<div style="font-size:19px;font-weight:900;background:#e6d6c4;border-radius:10px;padding:4px 10px;margin-top:10px">🐾 野生動物・🌲 叢林</div><div style="font-size:14px;line-height:1.6;padding:4px 2px">路上會隨機出現野生動物，停留 2～3 回合後離開；停在那一格就會被攻擊。走進 🌲 叢林也可能遇到（易 40%、中 55%、難 70%）。難度越高越常出現，黑熊也越多。</div>`+
  Object.values(BEAST).map(b=>`<div style="padding:5px 2px;border-bottom:1px dashed #e2cfa6"><b>${b.i} ${b.n}</b> <span style="color:#d9342b;font-size:12px">生命值 -${b.d}</span><div style="font-size:14px">${b.n==='黑熊'?'唯一可能一次歸零的動物，沒倒下也要就醫休養 1 回合；出現機率低（「難」比較常見）':b.n==='野狗'?'最常出現，最低剩 1 不會歸零':'中等機率，最低剩 1 不會歸零'}</div></div>`).join('');
const box=$q('#mbox');
if(box)new MutationObserver(()=>{const r=box.querySelector('.rules');if(r&&!r.querySelector('.bstHelp')&&!(typeof MODE!=='undefined'&&MODE==='quiz')){const d=document.createElement('div');d.className='bstHelp';
  d.innerHTML='<h4>🐾 野生動物・🌲 叢林</h4><ul><li>路上會隨機出現 🐕 野狗（生命值 -1）、🐍 毒蛇（-2）、🐻 黑熊（-3），停留 2～3 回合後離開，停在那一格就會被攻擊。</li><li>野狗、毒蛇最低剩 1；黑熊是唯一可能一次歸零的動物，沒倒下也要就醫休養 1 回合。</li><li>走進 🌲 叢林可能遇到上面的動物（易 40%、中 55%、難 70%）。難度越高動物越常出現、黑熊越多。設定「事件」裡可以關掉。</li></ul>';
  const k=[...r.querySelectorAll('h4')].find(h=>/鍵盤與手把/.test(h.textContent));r.insertBefore(d,k||null);}
  const eh=[...box.querySelectorAll('div')].find(x=>/✨ 神蹟降臨（每回合突發）/.test(x.textContent)&&x.children.length===0);if(eh&&!box.querySelector('.bstEv')){const w=document.createElement('div');w.className='bstEv';w.innerHTML=window.__beastHelp();eh.parentNode.appendChild(w);}
}).observe(box,{childList:true,subtree:true});
})();

/* ================================================================
   🏏 哨棒（擋一次野生動物）・⛲ 洗心泉（清除全身狀態）
   ================================================================ */
(function(){
if(typeof ITEMS!=='object'||typeof CT!=='object')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
ITEMS.staff={name:'哨棒',cat:'goods',icon:'🏏',price:3000,desc:'帶著哨棒防身：下一次遇到野生動物（野狗、毒蛇、黑熊）不會受傷，還會把牠趕走（只擋一次）'};
ITEMS.rooster={name:'聞雞起舞',cat:'goods',icon:'🐓',price:1200,desc:'睡著（休息）時用：馬上醒來，不管還要休息幾回合都一次解除，這回合照常行動。輪到你休息時會自動詢問'};
CT.spring={n:'洗心泉',i:'⛲',c:'#d4f1ee',d:'停在這格：身上所有狀態（好的、壞的）都會清除；附身的神不會離開'};
try{['easy','mid','hard'].forEach(k=>{if(DIFFW[k])DIFFW[k].spring=1;});}catch(e){}
/* 🐓 聞雞起舞：輪到自己但在休息時，詢問要不要用（電腦玩家自動用；被禁用道具時不能用） */
try{const _pt=playTurn;playTurn=async function(){try{const p=curP();if(p&&!G.client&&p.rest>0&&p.items&&p.items.rooster>0&&!(p.noItem>0)){
  let use=!!p.cpu;if(!p.cpu){use=await ask(p,'😴 你正在休息',`<div style="text-align:center;line-height:1.8">${esc(p.name)} 還要休息 <b>${p.rest}</b> 回合。<br>要使用 <b>🐓 聞雞起舞</b>（剩 ${p.items.rooster} 個）馬上醒來，這回合照常行動嗎？</div>`,'🐓 使用，起床！','繼續睡');}
  if(use){p.items.rooster--;const n=p.rest;p.rest=0;log(`🐓 ${p.name} 聽到雞叫，聞雞起舞醒過來了（解除休息 ${n} 回合）`);try{sfx.item&&sfx.item();}catch(e){}
    showEffect({icon:'🐓',kind:'道具',title:`${p.name} 使用「聞雞起舞」`,text:`精神飽滿醒過來了！解除休息 ${n} 回合，這回合照常行動`,color:'#3cc47c',user:p});renderAll();await sleep(1200);}}}catch(e){console.error(e);}
  return _pt.apply(this,arguments);};}catch(e){}
try{const _ai0=applyItem;applyItem=function(p,k){if(k==='rooster'&&p&&!(p.rest>0)){try{toast('🐓 聞雞起舞要在休息（睡著）時才能用；輪到你休息時會自動詢問',2600,true);}catch(e){}return;}return _ai0.apply(this,arguments);};}catch(e){}
/* 使用哨棒 */
try{const _ai=applyItem;applyItem=function(p,k){if(k==='staff'&&p)p.staff=1;return _ai.apply(this,arguments);};}catch(e){}
/* 洗心泉 */
const STL=p=>{const L=[];if(p.rest)L.push(`😴 休息 ${p.rest} 回合`);if(p.noItem)L.push('🚫 禁用道具');if(p.noSkill)L.push('📡 禁用技能');if(p.noVeh)L.push('🐴 不能騎坐騎');if(p.halfNext)L.push('🐢 下次移動減半');
  if(p.nextMod)L.push(`👟 下次移動 ${p.nextMod>0?'+':''}${p.nextMod}`);if(p.fixedSteps)L.push(`📟 下次只能走 ${p.fixedSteps} 步`);if(p.stay)L.push('🧺 下回合停留原地');if(p.shield)L.push('📜 古文觀止（免傷）');
  if(p.scopeUntil>=G.round)L.push('🪞 望月鏡');if(p.amuletUntil>=G.round)L.push('🧧 平安符');if(p.crystalUntil>=G.round)L.push('💎 玉珮');if(p.staff)L.push('🏏 哨棒');return L;};
const _rc2=resolveCell;
resolveCell=async function(p){const r=await _rc2.apply(this,arguments);try{const n=G&&G.nodes&&G.nodes[p.pos];if(n&&n.type==='spring'&&!G.client&&p.hp>0&&!p.out){
  const L=STL(p);p.rest=0;p.noItem=0;p.noSkill=0;p.noVeh=0;p.halfNext=0;p.nextMod=0;p.fixedSteps=0;p.stay=0;p.shield=false;p.scopeUntil=0;p.amuletUntil=0;p.crystalUntil=0;p.staff=0;
  try{if(p===curP()&&p.t){p.t.blocked=false;p.t.stay=false;p.t.skillBlocked=false;}}catch(e){}
  log(`⛲ ${p.name} 在洗心泉洗去一身狀態${L.length?'：'+L.join('、'):'（身上本來就沒有狀態）'}`);renderAll();try{sfx.good&&sfx.good();}catch(e){}
  await notify(p,'⛲','洗心泉',L.length?`泉水清涼，${p.name} 身上的狀態全部消除了：`:`${p.name} 身上本來就沒有任何狀態，洗洗臉精神好～`,L.length?L.join('、'):'（附身的神不會離開）',['⛲','💧','✨'],'#d4f1ee','good');}}catch(e){console.error(e);}
  return r;};
})();

/* ================================================================
   操作型小遊戲：一般加分金光、大加分加強金光、扣分黑紫煙（統一辨識）
   ================================================================ */
(function(){
const GL={
  ganlin:{'💧':'g','🌟':'s','💩':'b','🍂':'b','🪨':'b'},
  chema:{'🪙':'g','🍵':'s'},
  wenru:{'⭐':'s','🌙':'s','🐦':'b','🦅':'b'},
  zuoyou:{'🪙':'g','💰':'s','😇':'s','🪨':'b','👻':'b'},
  jianfeng:{'⭐':'s'},
  shunshui:{'🛶':'s','🗿':'b'},
  xianxiang:{'🍑':'s','🪙':'g','🌰':'b'},
  qujing:{'🪙':'g','🏮':'s','🐯':'b','🐂':'b','🐍':'b'},
  bubu:{'🪙':'g','🍑':'s','🖌️':'s','📚':'g','📜':'g'},
  yijian:{'🐦':'g','🦚':'s','🌪️':'s','🕊️':'b'}
};
const COL={g:[255,200,40],s:[255,205,50],b:[70,30,100]};
const SPR={};
const spr=k=>{if(SPR[k])return SPR[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),[r,g,b]=COL[k],gr=x.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,`rgba(${r},${g},${b},.95)`);gr.addColorStop(.42,`rgba(${r},${g},${b},.8)`);gr.addColorStop(.7,`rgba(${r},${g},${b},.35)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=gr;x.fillRect(0,0,128,128);return SPR[k]=c;};
const P=CanvasRenderingContext2D.prototype,ORIG=P.fillText;
let busy=false;
P.fillText=function(t,x,y){
  if(!busy){try{const cu=window.MG&&MG.cur&&MG.cur(),c=cu&&cu.g,m=c&&GL[c.id];if(m&&typeof t==='string'){const k=m[t.trim()];if(k){busy=true;try{halo(this,k,x,y);}finally{busy=false;}}}}catch(e){busy=false;}}
  return ORIG.apply(this,arguments);};
function halo(ctx,k,x,y){
  const fs=+((ctx.font.match(/([\d.]+)px/)||[])[1])||20,al=ctx.textAlign,bl=ctx.textBaseline;
  const cx=al==='left'||al==='start'?x+fs/2:al==='right'||al==='end'?x-fs/2:x;
  const cy=bl==='middle'?y:bl==='top'||bl==='hanging'?y+fs/2:y-fs*.38;
  const now=performance.now()/1000,BIG=k==='s',pul=.72+.28*Math.sin(now*(BIG?6.3:5.2)),R=fs*(BIG?1.5+.18*Math.sin(now*6.3):1.12+.12*Math.sin(now*5.2));
  ctx.save();const ga=ctx.globalAlpha;
  if(BIG){ctx.globalAlpha=ga*.45;ctx.fillStyle='#ffe678';const rr=fs*1.55,a0=now*1.05;for(let i=0;i<9;i++){const a=a0+i*Math.PI*2/9;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*fs*.5,cy+Math.sin(a)*fs*.5);ctx.lineTo(cx+Math.cos(a-.13)*rr,cy+Math.sin(a-.13)*rr);ctx.lineTo(cx+Math.cos(a+.13)*rr,cy+Math.sin(a+.13)*rr);ctx.closePath();ctx.fill();}
    for(let i=0;i<2;i++){const ph=(now/1.4+i*.5)%1;ctx.globalAlpha=ga*.9*(1-ph);ctx.strokeStyle='#ffdc5a';ctx.lineWidth=Math.max(1.5,fs*.08);ctx.beginPath();ctx.arc(cx,cy,fs*(.5+ph*.9),0,Math.PI*2);ctx.stroke();}}
  ctx.globalAlpha=ga*pul;ctx.drawImage(spr(k),cx-R,cy-R,R*2,R*2);ctx.globalAlpha=ga;
  if(k==='b'){for(let i=0;i<3;i++){const ph=(now/1.6+i/3)%1;ctx.globalAlpha=ga*.85*(1-ph);ctx.fillStyle='#3a1a5a';ctx.beginPath();ctx.arc(cx+(i-1)*fs*.32+Math.sin(ph*6+i)*fs*.08,cy-fs*.25-ph*fs*1.1,fs*.17*(1+ph*.9),0,Math.PI*2);ctx.fill();}ctx.globalAlpha=ga;}
  if(k==='s'){for(let i=0;i<4;i++){const ph=(now*1.1+i*.29)%1,a=Math.sin(ph*Math.PI),ang=i*1.57+now*.6,sx=cx+Math.cos(ang)*fs*.85,sy=cy+Math.sin(ang)*fs*.85,s=fs*.15*a;
    ctx.globalAlpha=ga*a;ctx.fillStyle='#fff6b0';ctx.beginPath();ctx.moveTo(sx,sy-s*2);ctx.lineTo(sx+s*.5,sy-s*.5);ctx.lineTo(sx+s*2,sy);ctx.lineTo(sx+s*.5,sy+s*.5);ctx.lineTo(sx,sy+s*2);ctx.lineTo(sx-s*.5,sy+s*.5);ctx.lineTo(sx-s*2,sy);ctx.lineTo(sx-s*.5,sy-s*.5);ctx.closePath();ctx.fill();}ctx.globalAlpha=ga;}
  if(fs>=14){const mr=Math.max(5,fs*(BIG?.24:.2)),mx=cx+fs*.42,my=cy+fs*.38;ctx.fillStyle=k==='b'?'#3c1a5a':'#d08a00';ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fff';ctx.font=`bold ${Math.round(mr*(BIG?1.3:1.7))}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ORIG.call(ctx,k==='b'?'−':BIG?'++':'+',mx,my+mr*.05);}
  ctx.restore();}
/* 循規蹈矩（DOM）：金箭頭加呼吸金光 */
const st=document.createElement('style');st.textContent='@keyframes mgGoldPulse{0%,100%{box-shadow:0 0 6px 2px rgba(255,200,40,.55)}50%{box-shadow:0 0 16px 6px rgba(255,200,40,.95)}}.mgseq span.gold{animation:mgGoldPulse 1.2s ease-in-out infinite}@keyframes mgSmoke{0%{transform:translateY(0) scale(.6);opacity:.85}100%{transform:translateY(-28px) scale(1.6);opacity:0}}#mgOv .mgBad{filter:drop-shadow(0 0 5px rgba(70,30,100,.95)) drop-shadow(0 0 12px rgba(90,40,130,.7))}#mgOv .mgBad::before,#mgOv .mgBad::after{content:"";position:absolute;left:38%;top:8%;width:11px;height:11px;border-radius:50%;background:#3a1a5a;animation:mgSmoke 1.6s ease-out infinite;pointer-events:none}#mgOv .mgBad::after{left:58%;animation-delay:.8s}';document.head.appendChild(st);
})();
