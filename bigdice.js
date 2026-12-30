/* ================= 🎲 共用大骰子 =================
   bigRoll(p,{max:6,n:1,title,sub})
   ・自己這台的玩家：螢幕中間出現大骰子，按下去（或按空白／Enter／G／W）才擲，骰子轉動後停在點數上
   ・電腦玩家、遠端玩家：自動擲，一樣播轉動動畫
   回傳：n=1 回傳點數；n>1 回傳點數陣列 */
(function(){
const css=document.createElement('style');css.textContent=`
#bigDice{position:fixed;inset:0;z-index:57;display:none;align-items:center;justify-content:center;font-family:inherit}
#bigDice.on{display:flex}
#bigDice .bg{position:absolute;inset:0;background:rgba(25,16,8,.55)}
#bigDice .box{position:relative;width:min(340px,90vw);background:#fffaf0;border:4px solid #e3c78f;border-radius:22px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:16px 14px 18px;text-align:center;animation:bdIn .22s ease both}
@keyframes bdIn{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
#bigDice .who{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:15px;color:#7a4a1c}
#bigDice .who .av{width:34px;height:34px}
#bigDice .ttl{font-size:19px;font-weight:900;color:#7a2410;margin-top:4px}
#bigDice .sub{font-size:13.5px;color:#8a6a4a;margin-top:2px;line-height:1.5}
#bigDice .dice{display:flex;justify-content:center;gap:14px;margin:16px 0 6px;min-height:118px;align-items:center}
#bigDice .die{width:110px;height:110px;border-radius:24px;background:linear-gradient(145deg,#ffffff,#f1e6d2);box-shadow:inset 0 -6px 0 rgba(0,0,0,.08),0 6px 0 #c9a46a,0 10px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative}
#bigDice .dice.n2 .die,#bigDice .dice.n3 .die{width:84px;height:84px;border-radius:18px}
#bigDice .die svg{width:84%;height:84%}
#bigDice .die .num{font-size:54px;font-weight:900;color:#c0392b;font-family:inherit}
#bigDice .dice.n2 .die .num,#bigDice .dice.n3 .die .num{font-size:40px}
#bigDice .die.spin{animation:bdSpin .16s linear infinite}
@keyframes bdSpin{0%{transform:rotate(0) translateY(0)}25%{transform:rotate(90deg) translateY(-8px)}50%{transform:rotate(180deg) translateY(0)}75%{transform:rotate(270deg) translateY(-8px)}100%{transform:rotate(360deg) translateY(0)}}
#bigDice .die.land{animation:bdLand .38s cubic-bezier(.3,1.6,.6,1) both}
@keyframes bdLand{from{transform:scale(1.35) rotate(-12deg)}to{transform:none}}
#bigDice .die.wait{animation:bdWait 1.1s ease-in-out infinite}
@keyframes bdWait{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) scale(1.04)}}
#bigDice .go{margin-top:10px}
#bigDice .res{min-height:30px;margin-top:8px;font-size:22px;font-weight:900;color:#c0392b}
#bigDice .res small{display:block;font-size:14px;color:#6b4a2a;font-weight:700}
#bigDice .hint{font-size:12px;color:#9a7a5a;margin-top:4px}
`;document.head.appendChild(css);
const P={1:[[50,50]],2:[[28,28],[72,72]],3:[[27,27],[50,50],[73,73]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[27,27],[73,27],[50,50],[27,73],[73,73]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};
const face=(v,max)=>max<=6?`<svg viewBox="0 0 100 100">${P[v].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${v===1?13:10}" fill="${v===1?'#d0312d':'#3a2a20'}"/>`).join('')}</svg>`:`<span class="num">${v}</span>`;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const S=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]();}catch(e){}};
function el(){let e=document.getElementById('bigDice');if(!e){e=document.createElement('div');e.id='bigDice';document.body.appendChild(e);}return e;}
let busy=Promise.resolve();
window.bigRoll=function(p,o){const job=busy.then(()=>run(p,o||{}));busy=job.catch(()=>{});return job;};
async function run(p,o){const max=o.max||6,n=o.n||1;
  let auto=true;try{auto=!p||p.cpu||p.remote||(typeof NET==='object'&&NET&&NET.role==='client');}catch(e){}
  const vals=Array.from({length:n},()=>R(1,max));
  const E=el();let av='';try{if(p&&typeof avatar==='function')av=`<span class="av">${avatar(p.char.id)}</span>`;}catch(e){}
  E.innerHTML=`<div class="bg"></div><div class="box"><div class="who">${av}<span style="color:${p&&p.color||'#7a4a1c'}">${p?p.name:''}</span>${auto&&p&&p.cpu?' 🤖':''}</div>
    <div class="ttl">${o.title||'🎲 擲骰子'}</div>${o.sub?`<div class="sub">${o.sub}</div>`:''}
    <div class="dice n${n}">${vals.map(()=>`<div class="die ${auto?'':'wait'}">${face(R(1,max),max)}</div>`).join('')}</div>
    <div class="res"></div>${auto?'':`<button class="btn big go">🎲 擲骰子！</button><div class="hint">按骰子或按鈕（空白鍵／Enter／G／W）</div>`}</div>`;
  E.classList.add('on');
  if(!auto){await new Promise(res=>{let done=false;const fire=()=>{if(done)return;done=true;document.removeEventListener('keydown',kd,true);res();};
    const kd=e=>{if(!E.classList.contains('on'))return;if([' ','Enter','g','G','w','W','ArrowUp'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();fire();}};
    document.addEventListener('keydown',kd,true);E.querySelectorAll('.die,.go').forEach(b=>b.onclick=e=>{e.stopPropagation();fire();});});
    const g=E.querySelector('.go');if(g)g.remove();const h=E.querySelector('.hint');if(h)h.remove();}
  else await sl(350);
  const ds=[...E.querySelectorAll('.die')];ds.forEach(d=>{d.classList.remove('wait');d.classList.add('spin');});
  for(let i=0;i<11;i++){S('dice');ds.forEach(d=>d.innerHTML=face(R(1,max),max));await sl(70+i*6);}
  ds.forEach((d,i)=>{d.classList.remove('spin');d.innerHTML=face(vals[i],max);void d.offsetWidth;d.classList.add('land');});S('diceEnd');
  const sum=vals.reduce((a,b)=>a+b,0);
  E.querySelector('.res').innerHTML=n>1?`${vals.join(' ＋ ')} ＝ ${sum}`:`擲出 ${sum}！`+(o.res?`<small>${typeof o.res==='function'?o.res(sum,vals):o.res}</small>`:'');
  try{if(typeof netFx==='function')netFx('dice',[sum,max*n,`${p?p.name+'：':''}${(o.title||'').replace(/<[^>]+>/g,'')} 擲出 ${sum}`]);}catch(e){}
  await sl(auto?900:1100);
  E.classList.remove('on');E.innerHTML='';
  return n===1?vals[0]:vals;}
})();
