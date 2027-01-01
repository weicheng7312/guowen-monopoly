/* 國文大富翁・圖鑑「New!」標記（兩版共用）
   新取得的人物、新解鎖／新抽到的書卷、新拿到的卡片：卡片右上角一個小紅「New!」，
   分頁按鈕顯示還沒看過的數量，標題「📚 圖鑑」按鈕也有「New!」。
   進到那個分頁看過之後就算看過：這次還會看到 New!，下次再進圖鑑就消失。 */
(function(){
'use strict';
const SK='gwNewSeen1';
const st=document.createElement('style');st.textContent=`
.nwB{position:absolute;top:-8px;right:-8px;z-index:20;background:linear-gradient(#ff6b5b,#d9342b);color:#fff;font:900 12px/1 system-ui,sans-serif;padding:4px 7px 3px;border-radius:10px;border:2px solid #fff;box-shadow:0 2px 5px rgba(0,0,0,.35);transform:rotate(10deg);letter-spacing:.3px;pointer-events:none;animation:nwP 1.1s ease-in-out infinite alternate}
@keyframes nwP{to{transform:rotate(10deg) scale(1.1)}}
.cdx-card>.nwB{top:64px;right:-12px}
.nwT{position:absolute;top:-6px;right:-6px;z-index:20;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#d9342b;color:#fff;font:900 11px/18px system-ui,sans-serif;text-align:center;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.3);pointer-events:none}
#ttEncy>.nwB{top:-9px;right:12px}
`;document.head.appendChild(st);
const sload=()=>{try{const v=JSON.parse(localStorage.getItem(SK)||'null');return v&&Array.isArray(v.k)?v:null;}catch(e){return null;}};
const ssave=v=>{try{localStorage.setItem(SK,JSON.stringify(v));}catch(e){}};
/* 目前擁有的東西（每一項一個 key） */
function owned(){const K={char:[],scr:[],card:[]};
  try{CHARS.forEach(c=>{if(!c.hidden||UNLOCK[c.hidden])K.char.push('h'+c.id);});}catch(e){}
  try{if(window.SCR){const d=SCR.ld();SCR.C.forEach(c=>{if(SCR.unlockOf(c).ok(d))K.scr.push('u'+c.id);if(d.got&&d.got[c.id])K.scr.push('g'+c.id);});}}catch(e){}
  try{if(window.CARDS_API){const d=CARDS_API.load();Object.keys(d.got||{}).forEach(id=>{if(d.got[id])K.card.push('c'+id);});}}catch(e){}
  return K;}
function seenSet(){let v=sload();if(!v){const K=owned();v={k:[...K.char,...K.scr,...K.card]};ssave(v);}return new Set(v.k);}
function unseen(){const S=seenSet(),K=owned(),R={};Object.keys(K).forEach(t=>R[t]=K[t].filter(k=>!S.has(k)));return R;}
function markSeen(keys){if(!keys.length)return;const v=sload()||{k:[]};const S=new Set(v.k);keys.forEach(k=>S.add(k));v.k=[...S];ssave(v);}
/* 這一次進圖鑑要標 New! 的項目（每個分頁第一次打開時決定，離開圖鑑就清掉） */
let VIS=null;
const curTab=()=>{const b=document.querySelector('#story.on .cdx-tabs .on[data-et]');return b?b.dataset.et:null;};
const addB=(el,cls,txt)=>{if(!el||el.querySelector(':scope>.'+cls))return;if(getComputedStyle(el).position==='static')el.style.position='relative';const s=document.createElement('span');s.className=cls;s.textContent=txt;el.appendChild(s);};
function deco(){const tabs=document.querySelector('#story.on .cdx-tabs');
  if(!tabs){VIS=null;titleBadge();return;}
  if(!VIS)VIS={};const t=curTab();
  if(t&&['char','scr','card'].includes(t)&&!VIS[t]){const U=unseen();VIS[t]=new Set(U[t]);markSeen(U[t]);}
  const pg=tabs.closest('#story');
  if(VIS.char)pg.querySelectorAll('.char.has[data-sc]').forEach(el=>{if(VIS.char.has('h'+el.dataset.sc))addB(el,'nwB','New!');});
  if(VIS.scr)pg.querySelectorAll('.scx-it[data-sid]').forEach(el=>{const id=el.dataset.sid;if(VIS.scr.has('u'+id)||VIS.scr.has('g'+id))addB(el,'nwB','New!');});
  if(VIS.card)pg.querySelectorAll('.cdx-card[data-cid]').forEach(el=>{if(VIS.card.has('c'+el.dataset.cid))addB(el,'nwB','New!');});
  const U=unseen();tabs.querySelectorAll('[data-et]').forEach(b=>{const k=b.dataset.et,n=(U[k]||[]).length;let s=b.querySelector(':scope>.nwT');
    if(n>0&&k!==t){if(!s){b.style.position='relative';b.style.overflow='visible';s=document.createElement('span');s.className='nwT';b.appendChild(s);}if(s.textContent!==String(n))s.textContent=String(n);}else if(s)s.remove();});}
function titleBadge(){const b=document.getElementById('ttEncy');if(!b)return;const U=unseen();const n=U.char.length+U.scr.length+U.card.length;let s=b.querySelector(':scope>.nwB');
  if(n>0){if(!s){b.style.position='relative';b.style.overflow='visible';s=document.createElement('span');s.className='nwB';s.textContent='New!';b.appendChild(s);}}else if(s)s.remove();}
setInterval(()=>{try{deco();}catch(e){}},400);
window.NEWMARK={unseen,markSeen,reset:()=>{try{localStorage.removeItem(SK);}catch(e){}}};
})();
