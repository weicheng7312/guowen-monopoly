/* ================================================================
   三十六計道具插圖（全部用 SVG 自己畫，不用 emoji）
   每張 viewBox 300x150，色塊都用漸層做出明暗
   JIART[名稱] = {svg:()=>字串, cap:'白話說明'}
   ================================================================ */
(function(){
let SEQ=0;
const G=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const RG=(id,a,b)=>`<radialGradient id="${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
/* 共用調色盤：每個顏色都是一組漸層 */
const PAL={sky:['#eaf6fd','#cfe8f7',1],sky2:['#fdf3df','#f6e2bd',1],water:['#6cb8e0','#3d8fc2',1],sea:['#5aa9d6','#2f7fb5',1],
  grass:['#9ccc65','#6a9e3a',1],grass2:['#b5d98a','#86b85a',1],ground:['#e6d2a8','#cdb27c',1],dirt:['#c9a46c','#a37f4a',1],
  wood:['#b07a4a','#7d4f2a',0],wood2:['#c99263','#93633a',1],plank:['#d6a774','#a87745',1],
  stone:['#c9b89a','#a08b6a',1],stone2:['#b9a585','#8f7a5a',0],brick:['#c47c52','#9a5634',1],roof:['#8a3b2e','#5e2219',1],roof2:['#4a5a6a','#2e3a46',1],
  wall:['#f3e6cc','#dcc8a2',1],pillar:['#c0392b','#8e2a1f',0],
  iron:['#5f6368','#33363a',1],ironT:['#7c8086','#4d5156',0],steel:['#dfe5ea','#9aa3ab',0],
  skin:['#fbdcc0','#eab48c',1],hair:['#4a3a32','#2a1e18',1],
  red:['#ef5350','#b71c1c',1],blue:['#5c9cf5','#1e4fb0',1],green:['#5fbf6a','#2e7d32',1],yellow:['#ffd54f','#f0a500',1],purple:['#a77be6','#6a3fb0',1],
  pink:['#f7a8c4','#e0679a',1],white:['#ffffff','#e6edf2',1],cloth:['#fff4dc','#e8d2a6',0],sack:['#d9b98a','#b08d5a',1],
  fire:['#ffe082','#f4511e',1],gold:['#ffe28a','#d49b16',1],fog:['#ffffff','#e9f3fa',1],sheep:['#fffaf0','#e8dcc6',1],
  snake:['#8bc34a','#4e7d1e',0],tiger:['#ffb74d','#e67e22',1],cicada:['#9c8a5a','#5d4f2e',1],shell:['#e9d7a8','#bfa46a',1],
  leaf:['#7cb342','#4b7a23',1],trunk:['#8d6e63','#5d4037',0],mtn:['#a5b39a','#6f8264',1],mtn2:['#c8d1bf','#98a68d',1],
  paper:['#fffaf0','#efe2c6',1],ink:['#555','#222',1]};
function defs(P){let s='<defs>';for(const k in PAL){const [a,b,v]=PAL[k];s+=G(P+k,a,b,v);}
  s+=RG(P+'face','#fde6d0','#e9b58c')+RG(P+'glow','rgba(255,236,150,.9)','rgba(255,236,150,0)')+'</defs>';return s;}
/* 小工具：人物（頭、髮、帽、袍、袖、手），s=縮放，robe=調色盤名，hat:'cap'|'helm'|'crown'|'bun'|'none'，dir=1 面右 -1 面左 */
function man(P,x,y,s,robe,hat,dir,extra){dir=dir||1;const f=k=>`url(#${P+k})`;let h='';
  if(hat==='helm')h=`<path d="M-11-30q11-16 22 0v4h-22z" fill="${f('ironT')}"/><path d="M0-31v-7" stroke="#b71c1c" stroke-width="3"/><circle cx="0" cy="-38" r="2.5" fill="#b71c1c"/><path d="M-12-26h24" stroke="#33363a" stroke-width="2"/>`;
  else if(hat==='crown')h=`<path d="M-9-30l-2-12l6 5l5-8l5 8l6-5l-2 12z" fill="${f('gold')}" stroke="#a07610" stroke-width="1"/>`;
  else if(hat==='cap')h=`<path d="M-10-31q10-12 20 0z" fill="${f('ink')}"/><rect x="-3" y="-44" width="6" height="7" rx="2" fill="${f('ink')}"/>`;
  else if(hat==='bun')h=`<circle cx="0" cy="-42" r="6" fill="${f('hair')}"/><path d="M-6-40l12-3" stroke="#d4a017" stroke-width="2"/>`;
  else if(hat==='mask')h=`<path d="M-11-29q11-12 22 0v4h-22z" fill="${f('ink')}"/><rect x="-11" y="-25" width="22" height="6" fill="#222"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})">
   <path d="M-14 30l4-38q10-6 20 0l4 38z" fill="${f(robe)}"/><path d="M-14 30h28" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
   <path d="M-2-8l2 10l2-10" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>
   <path d="M8-6q10 4 12 14" stroke="${f(robe)}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="20" cy="9" r="3.5" fill="${f('skin')}"/>
   <path d="M-8-6q-8 6-8 14" stroke="${f(robe)}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="-16" cy="9" r="3.5" fill="${f('skin')}"/>
   <circle cx="0" cy="-20" r="11" fill="${f('face')}"/><path d="M-11-22q2-12 11-12q9 0 11 12q-6-6-11-6t-11 6z" fill="${f('hair')}"/>
   <circle cx="4" cy="-20" r="1.4" fill="#3a2a20"/><circle cx="-3" cy="-20" r="1.4" fill="#3a2a20"/><path d="M-1-14q2 1.5 4 0" stroke="#a05a3a" stroke-width="1.2" fill="none"/>
   <circle cx="7" cy="-15" r="2" fill="rgba(240,120,120,.35)"/>${h}${extra||''}</g>`;}
function castle(P,x,y,w,h,flag,flagCol){const f=k=>`url(#${P+k})`;let m='';for(let i=0;i<w;i+=10)m+=`<rect x="${x+i}" y="${y-6}" width="6" height="6" fill="${f('stone')}"/>`;
  let lines='';for(let j=10;j<h;j+=10)lines+=`<path d="M${x} ${y+j}h${w}" stroke="rgba(90,60,30,.35)" stroke-width="1"/>`;
  for(let j=0;j<h;j+=10)for(let i=(j/10%2)*8;i<w;i+=16)lines+=`<path d="M${x+i} ${y+j}v10" stroke="rgba(90,60,30,.3)" stroke-width="1"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f('stone')}"/>${lines}${m}
   <path d="M${x+w/2-7} ${y+h}v-14a7 7 0 0 1 14 0v14z" fill="${f('wood')}"/><path d="M${x+w/2} ${y+h-20}v20" stroke="rgba(0,0,0,.3)"/>
   <path d="M${x+w/2} ${y-6}v-22" stroke="#5a3d22" stroke-width="1.6"/><path d="M${x+w/2} ${y-28}h16l-4 5l4 5h-16z" fill="url(#${P+flagCol})"/>
   <text x="${x+w/2+7}" y="${y-20}" font-size="7" fill="#fff" text-anchor="middle" font-weight="900">${flag}</text>`;}
function soldier(P,x,y,col,dir){const f=k=>`url(#${P+k})`;dir=dir||1;return `<g transform="translate(${x} ${y}) scale(${dir} 1)">
   <path d="M-5 14l1-11h8l1 11z" fill="${f(col)}"/><circle cx="0" cy="-2" r="4.5" fill="${f('face')}"/><path d="M-5-3q5-8 10 0z" fill="${f('ironT')}"/>
   <path d="M6-12v26" stroke="#6b4020" stroke-width="1.4"/><path d="M4.5-12l1.5-5l1.5 5z" fill="${f('steel')}"/></g>`;}
/* 背景點綴：雲朵＋遠山（畫在最底層，不蓋到主圖）；位置依內容雜湊固定 */
const cloud=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="4" rx="22" ry="7" fill="#fff"/><circle cx="-9" cy="0" r="8" fill="#fff"/><circle cx="4" cy="-3" r="11" fill="#fff"/><circle cx="15" cy="2" r="7" fill="#fff"/><ellipse cx="0" cy="8" rx="20" ry="3" fill="rgba(180,205,225,.45)"/></g>`;
function scenery(P,bg,seed){let h=seed;const r=()=>{h=(h*9301+49297)%233280;return h/233280;};
  const warm=bg==='sky2',far=warm?['#e9d6b0','#d9c095']:['#cfe0d6','#a9c4b4'],near=warm?['#dcc79c','#c7ad7e']:['#b8d3a8','#8fb57f'];
  let o=`<linearGradient id="${P}far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${far[0]}"/><stop offset="1" stop-color="${far[1]}"/></linearGradient><linearGradient id="${P}near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${near[0]}"/><stop offset="1" stop-color="${near[1]}"/></linearGradient>`;
  const ridge=(base,amp,n)=>{let d=`M0 ${base}`;for(let i=0;i<=n;i++){const x=i*300/n;d+=`Q${x-150/n} ${base-amp*(0.4+r())} ${x} ${base-amp*0.25*r()}`;}return d+'V150H0z';};
  o+=`<path d="${ridge(112,34,4)}" fill="url(#${P}far)" opacity=".75"/><path d="${ridge(122,20,6)}" fill="url(#${P}near)" opacity=".65"/>`;
  const n=3;for(let i=0;i<n;i++){o+=cloud(20+i*100+r()*60,14+r()*26,.7+r()*.5,warm?.75:.9);}
  return o;}
const frame=(P,inner,bg,deco)=>{bg=bg||'sky';let sc='';if(deco!==false&&(bg==='sky'||bg==='sky2')&&!/<rect (y="0" )?width="300" height="150"/.test(inner)){let h=0;for(let i=0;i<inner.length;i+=7)h=(h*31+inner.charCodeAt(i))%233280;sc=scenery(P,bg,h);}
  return `<svg viewBox="0 0 300 150" width="100%" role="img" style="display:block;border-radius:12px">${defs(P)}<rect width="300" height="150" fill="url(#${P+bg})"/>${sc}${inner}</svg>`;};
const ART={};
const A=(name,cap,fn)=>{ART[name]={cap,svg:()=>{const P='j'+(++SEQ)+'_';return fn(P,k=>`url(#${P+k})`);}};};

/* 1 瞞天過海 */
A('瞞天過海','躲在大霧裡偷偷開過去，岸上的守兵完全沒發現',(P,f)=>frame(P,`
 <rect y="92" width="300" height="58" fill="${f('sea')}"/>${[100,114,128,142].map((y,i)=>`<path d="M${i*8} ${y}${Array.from({length:16},()=>'q10-4 20 0').join('')}" stroke="rgba(255,255,255,.45)" stroke-width="1.5" fill="none"/>`).join('')}
 <g><path d="M50 94h110l-16 22h-78z" fill="${f('wood')}"/><path d="M50 94h110" stroke="#4a2a12" stroke-width="3"/>${[70,90,110,130].map(x=>`<rect x="${x}" y="99" width="8" height="7" rx="1" fill="#4a2a12"/>`).join('')}
  <rect x="102" y="30" width="5" height="64" fill="${f('wood')}"/><path d="M107 36q40 22 0 54z" fill="${f('cloth')}" stroke="#cdb085"/><path d="M102 42q-32 18 0 46z" fill="${f('cloth')}" stroke="#cdb085"/>
  <path d="M107 30l18 6l-18 6z" fill="${f('red')}"/></g>
 <g opacity=".93"><ellipse cx="80" cy="80" rx="58" ry="20" fill="${f('fog')}"/><ellipse cx="128" cy="64" rx="50" ry="22" fill="${f('fog')}"/><ellipse cx="160" cy="86" rx="40" ry="16" fill="${f('fog')}"/><ellipse cx="100" cy="98" rx="70" ry="12" fill="${f('fog')}"/></g>
 <g opacity=".7"><ellipse cx="110" cy="70" rx="26" ry="8" fill="#fff"/><ellipse cx="150" cy="76" rx="18" ry="6" fill="#fff"/></g>
 <g><path d="M228 94l8-40h36l8 40z" fill="${f('stone2')}"/><path d="M231 78h46M234 62h40" stroke="rgba(70,45,20,.35)"/><rect x="230" y="48" width="48" height="10" fill="${f('stone')}"/>
  ${[230,240,250,260,270].map(x=>`<rect x="${x}" y="42" width="6" height="6" fill="${f('stone')}"/>`).join('')}<rect x="220" y="92" width="80" height="58" fill="${f('ground')}"/></g>
 ${man(P,254,40,.6,'red','helm',-1,`<path d="M-22-40v62" stroke="#6b4020" stroke-width="2.5"/><path d="M-24-40l2-8l2 8z" fill="url(#${P}steel)"/>`)}
 <g fill="#7a3b12" font-size="16" font-weight="900"><text x="230" y="22">?</text></g>`));

/* 2 圍魏救趙 */
A('圍魏救趙','齊軍直攻空虛的魏都，魏軍只好撤圍回去救',(P,f)=>frame(P,`
 <rect y="112" width="300" height="38" fill="${f('ground')}"/><path d="M0 112h300" stroke="#b89c6c" stroke-width="2"/>
 ${castle(P,16,62,62,50,'趙','green')}${castle(P,222,62,62,50,'魏','red')}
 ${soldier(P,94,100,'red',-1)}${soldier(P,106,84,'red',-1)}${soldier(P,92,74,'red',-1)}
 <path d="M110 82q40-34 96-10" stroke="#c62828" stroke-width="3" fill="none"/><path d="M200 66l10 6l-11 4z" fill="#c62828"/>
 ${soldier(P,146,118,'blue')}${soldier(P,160,122,'blue')}${soldier(P,174,118,'blue')}
 <path d="M184 120q24-4 32-18" stroke="#1e4fb0" stroke-width="3" stroke-dasharray="6 4" fill="none"/><path d="M209 102l9-5l-1 10z" fill="#1e4fb0"/>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="47" y="126" text-anchor="middle">趙國・邯鄲</text><text x="253" y="126" text-anchor="middle">魏國・大梁</text><text x="164" y="146" text-anchor="middle">齊軍</text></g>`,'sky2'));

/* 3 借刀殺人 */
A('借刀殺人','自己不出手，把刀交給別人，讓他去對付對手',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass')}"/>
 ${man(P,52,92,1,'blue','cap',1)}
 <g transform="translate(78 86) rotate(-12)"><rect x="0" y="-3" width="60" height="6" rx="2" fill="${f('steel')}"/><rect x="-14" y="-4" width="14" height="8" rx="2" fill="${f('wood')}"/><rect x="-2" y="-8" width="4" height="16" fill="${f('gold')}"/></g>
 <path d="M60 70q20-18 46-6" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
 ${man(P,170,86,1.25,'purple','helm',1,`<g transform="translate(18 6) rotate(-55)"><rect x="0" y="-3" width="46" height="6" rx="2" fill="url(#${P}steel)"/><rect x="-10" y="-4" width="10" height="8" rx="2" fill="url(#${P}wood)"/></g>`)}
 <g><path d="M240 116v-42h46v42z" fill="${f('wall')}"/><path d="M234 74l29-20l29 20z" fill="${f('roof')}"/><rect x="256" y="92" width="14" height="24" fill="${f('wood')}"/></g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="52" y="140" text-anchor="middle">自己</text><text x="170" y="140" text-anchor="middle">借來的刀手</text><text x="263" y="140" text-anchor="middle">對手</text></g>`));

/* 4 釜底抽薪 */
A('釜底抽薪','把灶裡的柴抽走，鍋裡的水就不再滾了',(P,f)=>frame(P,`
 <rect y="124" width="300" height="26" fill="${f('ground')}"/><path d="M0 124h300" stroke="#b89c6c" stroke-width="2"/>
 <rect x="70" y="78" width="140" height="48" rx="3" fill="${f('brick')}"/>
 <g stroke="rgba(90,40,20,.5)" stroke-width="1.5"><path d="M70 94h140M70 110h140M95 78v16M135 78v16M175 78v16M80 94v16M120 94v16M160 94v16M200 94v16M95 110v16M135 110v16M175 110v16"/></g>
 <path d="M110 126v-18a30 14 0 0 1 60 0v18z" fill="#2b1d16"/><path d="M132 126q4-10 8-6q3-8 7 0q3-5 5 6z" fill="${f('fire')}"/>
 <path d="M78 78q62 30 124 0z" fill="${f('iron')}"/><ellipse cx="140" cy="76" rx="66" ry="11" fill="${f('ironT')}"/><ellipse cx="140" cy="75" rx="58" ry="7.5" fill="${f('water')}"/>
 <path d="M98 75q10 2 20 0t20 0t20 0t20 0" stroke="rgba(255,255,255,.6)" stroke-width="1.5" fill="none"/>
 <path d="M70 72q-8 0-8 6t8 4M210 72q8 0 8 6t-8 4" stroke="#3f3f46" stroke-width="4" fill="none"/>
 <g transform="rotate(-10 238 112)"><rect x="186" y="106" width="78" height="11" rx="5" fill="${f('wood')}"/><path d="M196 108h20M222 114h24" stroke="rgba(60,30,10,.5)"/>
  <circle cx="264" cy="111.5" r="5.5" fill="#c4935e"/><circle cx="264" cy="111.5" r="3" fill="#a4733e"/>
  <path d="M186 111q-10-4-8-14q5 5 8 1q-1 8 6 7q-2 6-6 6z" fill="${f('fire')}"/></g>
 <g><path d="M250 98q10-6 22-4q6 2 6 10q0 10-10 12l-14 2q-8 0-8-6q0-4 4-6z" fill="${f('skin')}" stroke="#c99a70" stroke-width="1.2"/>
  <path d="M254 100q-2 6 2 10M262 98q-2 7 2 12M270 99q-1 6 2 10" stroke="#c99a70" stroke-width="1.2" fill="none"/>
  <rect x="276" y="96" width="24" height="22" rx="4" fill="${f('blue')}"/></g>
 <g fill="none" stroke="#cfd8dc" stroke-width="1.5" opacity=".8"><path d="M30 60q6-8 0-16q-6-8 0-16"/><path d="M42 64q6-8 0-16"/></g>`,'sky2'));

/* 5 調虎離山 */
A('調虎離山','拿肉把老虎引下山，山上的寶物就沒有人看守了',(P,f)=>frame(P,`
 <path d="M0 120l70-80l60 60l40-30l130 70v10h-300z" fill="${f('mtn')}"/><path d="M60 52l10-12l12 14z" fill="#eef3ea"/>
 <path d="M0 150v-26h300v26z" fill="${f('grass')}"/>
 <path d="M92 66q-10 10-6 20" stroke="#7d6a52" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
 <path d="M40 92a16 14 0 0 1 32 0z" fill="#3e3128"/><g transform="translate(56 88)"><rect x="-8" y="-6" width="16" height="10" rx="2" fill="${f('gold')}" stroke="#a07610"/><path d="M-8-2h16" stroke="#a07610"/></g>
 <g transform="translate(150 98)"><ellipse cx="0" cy="0" rx="30" ry="15" fill="${f('tiger')}"/>${[-16,-6,4,14].map(x=>`<path d="M${x}-14q3 8 0 16" stroke="#3e2a1a" stroke-width="3" fill="none"/>`).join('')}
  <circle cx="30" cy="-10" r="13" fill="${f('tiger')}"/><path d="M24-22l3 6l-7-1zM36-22l-3 6l7-1z" fill="#e67e22"/><circle cx="34" cy="-12" r="2" fill="#2a1a10"/><path d="M38-6q4 1 6-2" stroke="#2a1a10" fill="none"/>
  <path d="M26-18l4 3M28-6l-5 2" stroke="#3e2a1a" stroke-width="2"/><ellipse cx="40" cy="-6" rx="4" ry="3" fill="#fff3e0"/>
  ${[-20,-8,8,20].map(x=>`<rect x="${x}" y="10" width="7" height="12" rx="3" fill="url(#${P}tiger)"/>`).join('')}
  <path d="M-30 0q-14-6-10-20" stroke="url(#${P}tiger)" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 ${man(P,246,96,1,'green','cap',-1,`<g transform="translate(18 2)"><ellipse cx="6" cy="0" rx="9" ry="6" fill="url(#${P}red)"/><rect x="-2" y="-2" width="8" height="4" rx="2" fill="#fff8e1"/></g>`)}
 <path d="M190 86q20-14 32-6" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M219 77l6 4l-7 2z" fill="#7a5a3a"/>`));

/* 6 打草驚蛇 */
A('打草驚蛇','拿棍子一打草，躲在草裡的蛇就被嚇跑了',(P,f)=>frame(P,`
 <rect y="108" width="300" height="42" fill="${f('grass')}"/>
 ${Array.from({length:22},(_,i)=>{const x=90+i*7,h=30+((i*37)%22);return `<path d="M${x} 118q${(i%2?4:-4)}-${h/2} ${(i%2?-2:2)}-${h}" stroke="url(#${P}${i%3?'grass':'grass2'})" stroke-width="5" fill="none" stroke-linecap="round"/>`;}).join('')}
 ${man(P,52,90,1,'blue','cap',1,`<path d="M18 6l40-34" stroke="url(#${P}wood)" stroke-width="5" stroke-linecap="round"/>`)}
 <g stroke="#7a5a3a" stroke-width="2"><path d="M98 52l-6-6M106 48l-2-8M114 52l4-7"/></g>
 <g transform="translate(212 112)"><path d="M-40 6q20-14 34 0t30-10q14-8 18-26" stroke="url(#${P}snake)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M-40 6q20-14 34 0t30-10q14-8 18-26" stroke="#c5e1a5" stroke-width="2" stroke-dasharray="3 6" fill="none"/>
  <ellipse cx="44" cy="-32" rx="10" ry="7" fill="url(#${P}snake)"/><circle cx="47" cy="-35" r="2.2" fill="#fff"/><circle cx="47.5" cy="-35" r="1.1" fill="#222"/>
  <path d="M53-31l8 1l-4 2l4 2l-8-1" stroke="#d32f2f" stroke-width="1.6" fill="none"/></g>
 <g stroke="#d32f2f" stroke-width="2.5" stroke-linecap="round"><path d="M270 60l6-8M276 70l9-2M266 52l1-10"/></g>`));

/* 7 關門捉賊 */
A('關門捉賊','把門關起來，屋裡的小偷就跑不掉了',(P,f)=>frame(P,`
 <rect y="120" width="300" height="30" fill="${f('ground')}"/>
 <path d="M40 120v-62h150v62z" fill="${f('wall')}"/><path d="M30 60l85-38l85 38z" fill="${f('roof')}"/><path d="M30 60h170" stroke="#4a1a12" stroke-width="3"/>
 <rect x="60" y="72" width="34" height="26" fill="#3a2a20"/><path d="M77 72v26M60 85h34" stroke="${f('wood')}" stroke-width="3"/>
 ${man(P,78,96,.62,'ink','mask',1,`<ellipse cx="22" cy="6" rx="10" ry="12" fill="url(#${P}sack)"/>`)}
 <rect x="130" y="72" width="44" height="48" fill="#2b1d16"/><path d="M130 72h22v48h-22z" fill="${f('wood2')}"/><path d="M152 72h22v48h-22z" fill="${f('wood2')}"/>
 <path d="M138 84h8M138 100h8M160 84h8M160 100h8" stroke="rgba(60,30,10,.5)" stroke-width="2"/><rect x="146" y="92" width="12" height="7" rx="1" fill="${f('gold')}" stroke="#8a6410"/>
 ${man(P,212,96,.9,'blue','helm',-1,`<path d="M-24-40v64" stroke="#6b4020" stroke-width="2.5"/><path d="M-26-40l2-8l2 8z" fill="url(#${P}steel)"/>`)}
 ${man(P,258,96,.9,'blue','helm',-1)}`));

/* 8 順手牽羊 */
A('順手牽羊','路過羊圈，順手就把羊牽走了',(P,f)=>frame(P,`
 <rect y="104" width="300" height="46" fill="${f('grass2')}"/><path d="M0 128q80-10 150 0t150-2v24h-300z" fill="${f('dirt')}"/>
 ${[20,44,68,92].map(x=>`<rect x="${x}" y="80" width="6" height="34" rx="1" fill="url(#${P}wood)"/>`).join('')}<rect x="16" y="86" width="84" height="5" fill="${f('wood2')}"/><rect x="16" y="100" width="84" height="5" fill="${f('wood2')}"/>
 <g transform="translate(150 118)">${[[-14,-4,10],[0,-8,11],[14,-4,10],[-6,4,9],[8,4,9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${P}sheep)"/>`).join('')}
  <ellipse cx="-24" cy="-8" rx="8" ry="7" fill="#5d4f45"/><circle cx="-26" cy="-10" r="1.4" fill="#fff"/><path d="M-20-14l6-3" stroke="#5d4f45" stroke-width="3"/>
  ${[-12,-2,8,16].map(x=>`<rect x="${x}" y="8" width="4" height="12" fill="#5d4f45"/>`).join('')}</g>
 <path d="M126 108q30-24 76-22" stroke="#8d6e63" stroke-width="2" fill="none"/>
 ${man(P,222,96,1,'yellow','cap',1,`<path d="M-16 9q-10 0-16-4" stroke="#8d6e63" stroke-width="2" fill="none"/><path d="M-6 28l-6 4M6 28l8 2" stroke="#5a3d22" stroke-width="3"/>`)}
 <g stroke="#7a5a3a" stroke-width="1.5" fill="none" opacity=".7"><path d="M250 74q8-4 16 0M254 82q8-4 16 0"/></g>`));

/* 9 上屋抽梯 */
A('上屋抽梯','先把人引上樓，再把梯子抽走，他就下不來了',(P,f)=>frame(P,`
 <rect y="124" width="300" height="26" fill="${f('ground')}"/>
 <path d="M60 124v-50h110v50z" fill="${f('wall')}"/><path d="M50 76l65-30l65 30z" fill="${f('roof2')}"/>
 <path d="M70 70v-34h90v34z" fill="${f('wall')}"/><path d="M60 38l55-26l55 26z" fill="${f('roof')}"/><path d="M60 38h110" stroke="#4a1a12" stroke-width="3"/>
 <rect x="80" y="44" width="70" height="26" fill="#3a2a20"/>${[92,106,120,134].map(x=>`<path d="M${x} 44v26" stroke="url(#${P}pillar)" stroke-width="4"/>`).join('')}
 <rect x="74" y="68" width="82" height="5" fill="${f('wood')}"/>
 <path d="M100 116v-28M136 116v-28M100 96h36M100 106h36" stroke="${f('pillar')}" stroke-width="3"/>
 ${man(P,115,58,.62,'purple','cap',1,`<path d="M-30-30l-4-6M30-30l4-6" stroke="#d32f2f" stroke-width="2"/>`)}
 <g transform="translate(214 120) rotate(-24)"><path d="M0 0v-70M18 0v-70" stroke="${f('wood')}" stroke-width="5"/>${[-10,-24,-38,-52,-64].map(y=>`<path d="M0 ${y}h18" stroke="url(#${P}wood2)" stroke-width="4"/>`).join('')}</g>
 ${man(P,262,98,1,'green','cap',-1)}
 <path d="M200 76q-20-8-34-2" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M168 72l-6 4l7 2z" fill="#7a5a3a"/>`,'sky2'));

/* 10 美人計 */
A('美人計','君王只顧著看美人跳舞，把國家大事都忘了',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 ${[20,280].map(x=>`<rect x="${x-6}" y="0" width="12" height="118" fill="url(#${P}pillar)"/>`).join('')}
 <path d="M14 0h272v12h-272z" fill="${f('roof')}"/>${[60,110,160,210,250].map(x=>`<path d="M${x} 12q10 14 20 0" stroke="url(#${P}red)" stroke-width="3" fill="none"/>`).join('')}
 <g><rect x="40" y="74" width="70" height="44" rx="4" fill="${f('gold')}"/><rect x="46" y="80" width="58" height="10" fill="${f('red')}"/></g>
 ${man(P,74,86,1,'yellow','crown',1,`<path d="M-2-16q4 3 8 0" stroke="#c2185b" stroke-width="1.2" fill="none"/>`)}
 <g transform="translate(40 122) rotate(-6)"><rect x="0" y="-2" width="44" height="5" rx="2" fill="url(#${P}steel)"/><rect x="-10" y="-3" width="10" height="7" rx="2" fill="url(#${P}wood)"/></g>
 ${[[104,52,7],[116,40,5],[126,56,6]].map(([x,y,r])=>`<path d="M${x} ${y}c-${r} -${r} -${r*2} 0 0 ${r*1.4}c${r*2} -${r*1.4} ${r} -${r*2.4} 0 -${r*1.4}z" fill="url(#${P}pink)"/>`).join('')}
 <g transform="translate(200 92)"><path d="M-20 26q20-48 40 0z" fill="${f('pink')}"/><path d="M-20 26q20-12 40 0" fill="${f('purple')}" opacity=".5"/>
  <path d="M-8-6q-24-8-34 8" stroke="${f('pink')}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8-6q20-14 30-4" stroke="${f('pink')}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-42 2q-10 14 4 22M38-10q14 10 6 26" stroke="#fff" stroke-width="2.5" fill="none" opacity=".85"/>
  <circle cx="0" cy="-18" r="10" fill="${f('face')}"/><path d="M-11-20q1-12 11-12t11 12q-4-4-11-4t-11 4z" fill="${f('hair')}"/><circle cx="0" cy="-34" r="7" fill="${f('hair')}"/>
  <path d="M-8-36l16-2" stroke="#d4a017" stroke-width="2"/><circle cx="7" cy="-36" r="2" fill="#e91e63"/>
  <path d="M-5-19q2 1 3 0M3-19q2 1 3 0" stroke="#3a2a20" stroke-width="1.2" fill="none"/><path d="M-2-13q2 1 4 0" stroke="#d81b60" stroke-width="1.4" fill="none"/></g>`));

/* 11 反間計 */
A('反間計','讓敵人的探子帶假消息回去，敵人就自己吵起來',(P,f)=>frame(P,`
 <rect y="114" width="300" height="36" fill="${f('grass')}"/>
 <g><path d="M14 114l36-44l36 44z" fill="${f('blue')}"/><path d="M50 70v44" stroke="rgba(0,0,0,.2)" stroke-width="2"/><path d="M42 114l8-22l8 22z" fill="#1a2f6b"/><path d="M50 70v-14" stroke="#5a3d22" stroke-width="1.5"/><path d="M50 56h12l-3 4l3 4h-12z" fill="${f('blue')}"/></g>
 <g><path d="M214 114l36-44l36 44z" fill="${f('red')}"/><path d="M250 70v44" stroke="rgba(0,0,0,.2)" stroke-width="2"/><path d="M242 114l8-22l8 22z" fill="#5a0f0f"/><path d="M250 70v-14" stroke="#5a3d22" stroke-width="1.5"/><path d="M250 56h12l-3 4l3 4h-12z" fill="${f('red')}"/></g>
 ${man(P,140,98,.95,'ink','mask',1,`<g transform="translate(22 0) rotate(-10)"><rect x="-1" y="-8" width="16" height="12" rx="1" fill="url(#${P}paper)" stroke="#c9b07a"/><path d="M2-4h10M2 0h8" stroke="#8a6a3a"/><circle cx="12" cy="2" r="2.5" fill="#c62828"/></g>`)}
 <path d="M96 100q30-12 22-2" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M168 96q24-10 36 0" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M202 92l6 5l-7 2z" fill="#7a5a3a"/>
 ${man(P,218,104,.7,'red','helm',-1)}${man(P,282,104,.7,'red','helm',-1)}
 <g stroke="#d32f2f" stroke-width="2.5" stroke-linecap="round"><path d="M240 60l6-8M250 56v-10M260 60l-6-8"/></g>
 <text x="250" y="44" font-size="13" fill="#d32f2f" font-weight="900" text-anchor="middle">!?</text>`));

/* 12 金蟬脫殼 */
A('金蟬脫殼','蟬飛走了，只在樹上留下一個空殼',(P,f)=>frame(P,`
 <rect x="56" y="0" width="34" height="150" fill="${f('trunk')}"/>${[20,46,80,112,140].map((y,i)=>`<path d="M${60+i%2*6} ${y}q8 6 2 14" stroke="rgba(40,25,15,.45)" stroke-width="2" fill="none"/>`).join('')}
 <path d="M90 40q60-22 110-8" stroke="${f('trunk')}" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${[[140,24],[176,30],[206,28],[120,38]].map(([x,y],i)=>`<path d="M${x} ${y}q14-20 30-6q-14 18-30 6z" fill="url(#${P}leaf)" transform="rotate(${i*25-30} ${x} ${y})"/>`).join('')}
 <g transform="translate(94 92) rotate(-90)"><ellipse cx="0" cy="0" rx="18" ry="11" fill="${f('shell')}" stroke="#a88c4f" stroke-width="1.5"/>
  <path d="M-12-2h24M-10 4h20" stroke="#a88c4f" stroke-width="1.2"/><path d="M-4-11l4 6l4-6" fill="none" stroke="#8a6f36" stroke-width="1.5"/>
  ${[-10,-2,6].map(x=>`<path d="M${x} 10l-3 7M${x} -10l-3 -7" stroke="#a88c4f" stroke-width="1.5"/>`).join('')}<ellipse cx="12" cy="0" rx="5" ry="6" fill="${f('shell')}" stroke="#a88c4f"/></g>
 <g transform="translate(222 86) rotate(-20)"><ellipse cx="0" cy="0" rx="16" ry="9" fill="${f('cicada')}"/><ellipse cx="14" cy="0" rx="7" ry="7" fill="${f('cicada')}"/>
  <circle cx="17" cy="-4" r="2" fill="#7fbf3f"/><circle cx="17" cy="4" r="2" fill="#7fbf3f"/>
  <path d="M4-4q-14-22-34-14q8 12 34 14z" fill="rgba(210,235,250,.75)" stroke="#9cc9e0"/><path d="M4 4q-14 22-34 14q8-12 34-14z" fill="rgba(210,235,250,.75)" stroke="#9cc9e0"/>
  <path d="M-4-10l-18-4M-6 10l-18 4" stroke="#9cc9e0" stroke-width="1"/></g>
 <g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".6"><path d="M120 92q40 20 80 4" stroke-dasharray="4 3"/></g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="96" y="128" text-anchor="middle">空殼</text></g>`));


/* ---------- 共用：樹、房子、帳篷、火、桌子 ---------- */
const tree=(P,x,y,s,leaf,flowers)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0l2-34h6l2 34z" fill="url(#${P}trunk)"/><path d="M0-30l-12-10M0-24l12-12" stroke="url(#${P}trunk)" stroke-width="4" stroke-linecap="round"/>
  ${leaf?`<circle cx="0" cy="-48" r="20" fill="url(#${P+leaf})"/><circle cx="-16" cy="-38" r="13" fill="url(#${P+leaf})"/><circle cx="16" cy="-40" r="14" fill="url(#${P+leaf})"/>`:''}
  ${(flowers||[]).map(([fx,fy,c])=>`<g transform="translate(${fx} ${fy})"><circle r="3.2" fill="${c}"/><circle r="1.3" fill="#fff3b0"/></g>`).join('')}</g>`;
const house=(P,x,y,w,h,roof)=>`<path d="M${x} ${y}v-${h}h${w}v${h}z" fill="url(#${P}wall)"/><path d="M${x-8} ${y-h+2}l${w/2+8}-${h*.55}l${w/2+8} ${h*.55}z" fill="url(#${P+(roof||'roof')})"/><path d="M${x-8} ${y-h+2}h${w+16}" stroke="#4a1a12" stroke-width="2.5"/><rect x="${x+w/2-7}" y="${y-20}" width="14" height="20" fill="url(#${P}wood)"/>`;
const tent=(P,x,y,col)=>`<path d="M${x-30} ${y}l30-38l30 38z" fill="url(#${P+col})"/><path d="M${x} ${y-38}v38" stroke="rgba(0,0,0,.2)" stroke-width="2"/><path d="M${x-7} ${y}l7-18l7 18z" fill="rgba(0,0,0,.45)"/><path d="M${x} ${y-38}v-12" stroke="#5a3d22" stroke-width="1.5"/><path d="M${x} ${y-50}h11l-3 4l3 4h-11z" fill="url(#${P+col})"/>`;
const flame=(P,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q-14-10-6-28q4 8 8 4q-2-12 8-20q0 14 8 18q4-6 2-12q12 14 2 38z" fill="url(#${P}fire)"/><path d="M4 0q-6-6-2-14q3 4 5 2q0-6 4-9q1 8 4 10q-2 8-11 11z" fill="#fff3b0"/></g>`;
const table=(P,x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="6" rx="2" fill="url(#${P}wood2)"/><rect x="${x+4}" y="${y+6}" width="5" height="16" fill="url(#${P}wood)"/><rect x="${x+w-9}" y="${y+6}" width="5" height="16" fill="url(#${P}wood)"/>`;
const sweat=(x,y)=>`<path d="M${x} ${y}q-3 5 0 7q3-2 0-7z" fill="#7cc4dc"/>`;

/* 4 以逸待勞 */
A('以逸待勞','在營裡吃飽睡好，等對手走得筋疲力盡再出擊',(P,f)=>frame(P,`
 <rect y="112" width="300" height="38" fill="${f('grass')}"/>${tent(P,60,112,'blue')}
 ${man(P,104,100,.85,'blue','helm',1,`<g transform="translate(18 4)"><rect x="-4" y="-4" width="9" height="9" rx="2" fill="url(#${P}white)" stroke="#9aa"/><path d="M0-6q2-4 0-7M3-6q2-4 0-7" stroke="#bbb" fill="none"/></g>`)}
 <path d="M130 70q4-10 12-8" stroke="#7a5a3a" fill="none"/><text x="140" y="64" font-size="12" fill="#5a7a3a" font-weight="900">Zz</text>
 ${man(P,206,102,.85,'red','helm',-1)}${man(P,244,104,.85,'red','helm',-1)}${man(P,280,100,.85,'red','helm',-1)}
 ${sweat(196,62)}${sweat(236,66)}${sweat(272,60)}
 <g stroke="#a33" stroke-width="2" fill="none" opacity=".7"><path d="M200 132q20 6 40 0t40 0"/></g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="80" y="142" text-anchor="middle">養足精神</text><text x="244" y="142" text-anchor="middle">走得好累</text></g>`));

/* 5 趁火打劫 */
A('趁火打劫','趁對方家裡失火亂成一團，偷偷把寶物搬走',(P,f)=>frame(P,`
 <rect y="118" width="300" height="32" fill="${f('ground')}"/>${house(P,170,118,100,56)}
 ${flame(P,186,62,1.1)}${flame(P,226,56,1.3)}${flame(P,254,66,.9)}
 <g fill="#9e9e9e" opacity=".5"><circle cx="214" cy="20" r="12"/><circle cx="234" cy="14" r="9"/><circle cx="196" cy="26" r="8"/></g>
 ${man(P,90,98,1,'ink','mask',-1,`<g transform="translate(-20 -2)"><ellipse cx="0" cy="8" rx="12" ry="14" fill="url(#${P}sack)"/><path d="M-6-4q6-4 12 0" stroke="#8a6a3a" stroke-width="2" fill="none"/><circle cx="-2" cy="10" r="3" fill="url(#${P}gold)"/><text x="3" y="13" font-size="7" fill="#7a5a10" font-weight="900">$</text></g>`)}
 <g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".7"><path d="M120 120h20M124 128h14"/></g>`,'sky2'));

/* 6 聲東擊西 */
A('聲東擊西','在東邊大聲擊鼓，其實偷偷攻打西邊',(P,f)=>frame(P,`
 <rect y="114" width="300" height="36" fill="${f('grass')}"/>
 <g transform="translate(232 96)"><ellipse cx="0" cy="0" rx="20" ry="16" fill="${f('red')}"/><ellipse cx="0" cy="-12" rx="20" ry="5" fill="${f('cloth')}"/><path d="M-20 0h40" stroke="#7a1a1a" stroke-width="2"/><rect x="-14" y="14" width="4" height="12" fill="${f('wood')}"/><rect x="10" y="14" width="4" height="12" fill="${f('wood')}"/></g>
 ${man(P,276,96,.85,'red','helm',-1,`<path d="M-18 4l-12-16" stroke="url(#${P}wood)" stroke-width="3"/>`)}
 <g fill="#c62828" font-size="11" font-weight="900"><text x="212" y="58">咚！</text><text x="246" y="50">咚！</text></g>
 ${[200,216,262].map(x=>`<path d="M${x} 114v-40" stroke="#5a3d22" stroke-width="1.6"/><path d="M${x} 74h14l-3 5l3 5h-14z" fill="url(#${P}red)"/>`).join('')}
 ${castle(P,10,70,56,44,'城','green')}
 ${soldier(P,100,106,'blue',-1)}${soldier(P,116,110,'blue',-1)}${soldier(P,132,106,'blue',-1)}
 <path d="M150 112q-40 10-74-4" stroke="#1e4fb0" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/><path d="M80 104l-7 3l5 5z" fill="#1e4fb0"/>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="238" y="142" text-anchor="middle">東邊：熱鬧假象</text><text x="110" y="142" text-anchor="middle">西邊：真正的兵</text></g>`));

/* 7 無中生有 */
A('無中生有','先垂下稻草人騙敵人射箭，等他們鬆懈再派真兵',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="#1f2a44"/><circle cx="258" cy="26" r="12" fill="#fff6c4"/><circle cx="252" cy="22" r="12" fill="#1f2a44"/>
 ${[[30,20],[80,12],[140,30],[200,14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}
 <rect x="20" y="30" width="110" height="120" fill="${f('stone2')}"/>${[40,60,80,100,120].map(y=>`<path d="M20 ${y}h110" stroke="rgba(40,30,20,.4)"/>`).join('')}
 ${[20,34,48,62,76,90,104,118].map(x=>`<rect x="${x}" y="22" width="9" height="8" fill="url(#${P}stone2)"/>`).join('')}
 ${[52,92].map((x,i)=>`<path d="M${x} 30v${18+i*10}" stroke="#d8c7a0" stroke-width="1.2"/><g transform="translate(${x} ${52+i*10})"><ellipse cx="0" cy="8" rx="9" ry="13" fill="url(#${P}sack)"/><circle cx="0" cy="-8" r="6" fill="url(#${P}shell)"/><path d="M-10 4h20" stroke="url(#${P}shell)" stroke-width="3"/>${[-4,2,6].map((d,j)=>`<path d="M${d+14} ${-2+j*6}l-14 2" stroke="#ddd" stroke-width="1.2"/>`).join('')}</g>`).join('')}
 ${[[210,110],[240,118],[270,108]].map(([x,y])=>`<g transform="translate(${x} ${y})">${soldier(P,0,0,'red',-1)}</g>`).join('')}
 <g stroke="#e0e0e0" stroke-width="1.4">${[[200,96,110,70],[230,104,112,92],[262,92,104,72]].map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}"/>`).join('')}</g>`));

/* 8 暗渡陳倉 */
A('暗渡陳倉','表面上修棧道，大軍卻偷偷走小路去打陳倉',(P,f)=>frame(P,`
 <path d="M0 150v-110l60-30l50 40v100z" fill="${f('mtn')}"/><path d="M160 150l50-90l60 40l30-20v70z" fill="${f('mtn2')}"/>
 <path d="M20 86h70" stroke="${f('wood')}" stroke-width="6"/>${[24,40,56,72,88].map(x=>`<path d="M${x} 86v14" stroke="url(#${P}wood)" stroke-width="3"/>`).join('')}
 ${man(P,40,66,.6,'blue','helm',1,`<path d="M18 4l10-14" stroke="url(#${P}wood)" stroke-width="3"/>`)}${man(P,74,66,.6,'blue','helm',-1)}
 <path d="M90 140q40-30 80-8t80-40" stroke="#a37f4a" stroke-width="5" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>
 ${soldier(P,120,126,'blue')}${soldier(P,140,120,'blue')}${soldier(P,160,128,'blue')}
 ${castle(P,236,62,50,36,'陳倉','red')}
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="56" y="112" text-anchor="middle">明修棧道</text><text x="150" y="146" text-anchor="middle">暗走小路</text></g>`));

/* 9 隔岸觀火 */
A('隔岸觀火','站在河的對岸喝茶，看對手自己吵成一團',(P,f)=>frame(P,`
 <rect y="96" width="300" height="54" fill="${f('grass2')}"/><path d="M120 96q20 30 0 54h60q-20-24 0-54z" fill="${f('water')}"/>
 ${table(P,30,104,52)}${man(P,58,96,.85,'green','cap',1,`<g transform="translate(18 2)"><rect x="-4" y="-4" width="9" height="9" rx="2" fill="url(#${P}white)" stroke="#9aa"/></g>`)}
 ${man(P,214,104,.85,'red','helm',1,`<path d="M18 6l14-12" stroke="url(#${P}steel)" stroke-width="3"/>`)}${man(P,270,104,.85,'purple','helm',-1,`<path d="M18 6l14-12" stroke="url(#${P}steel)" stroke-width="3"/>`)}
 ${flame(P,236,104,.7)}<g stroke="#d32f2f" stroke-width="2"><path d="M240 54l4-8M248 56l6-6M232 56l-3-8"/></g>`));

/* 10 笑裡藏刀 */
A('笑裡藏刀','臉上笑嘻嘻地送禮，背後卻藏著一把刀',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/>
 <rect y="0" width="300" height="14" fill="${f('roof')}"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*32} 14q16 12 32 0" fill="url(#${P}red)"/><circle cx="${i*32+16}" cy="22" r="2.2" fill="url(#${P}gold)"/>`).join('')}
 <g transform="translate(150 36)"><rect x="-44" y="0" width="88" height="56" rx="3" fill="url(#${P}wood)"/><rect x="-40" y="4" width="80" height="48" fill="#fdf3df"/>
  <g stroke="url(#${P}wood2)" stroke-width="2.4" fill="none">${[-30,-10,10,30].map(x=>`<path d="M${x} 4v48"/>`).join('')}${[16,28,40].map(y=>`<path d="M-40 ${y}h80"/>`).join('')}<path d="M-40 4l80 48M40 4l-80 48" opacity=".35"/></g>
  <circle cx="0" cy="28" r="10" fill="url(#${P}glow)"/></g>
 ${[14,286].map(x=>`<rect x="${x-9}" y="14" width="18" height="104" fill="url(#${P}pillar)"/><rect x="${x-11}" y="110" width="22" height="8" rx="2" fill="url(#${P}stone)"/><path d="M${x-4} 26v80" stroke="rgba(255,220,180,.35)" stroke-width="3"/>`).join('')}
 ${[[44,40],[256,40]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0-18v8" stroke="#5a3d22" stroke-width="1.5"/><rect x="-4" y="-11" width="8" height="3" fill="url(#${P}gold)"/><ellipse cx="0" cy="2" rx="11" ry="13" fill="url(#${P}red)"/><path d="M-11 2h22M0-11v26" stroke="rgba(120,20,20,.4)"/><rect x="-4" y="14" width="8" height="3" fill="url(#${P}gold)"/><path d="M-2 17v8M2 17v8" stroke="#f0a500" stroke-width="1.2"/><ellipse cx="-3" cy="-2" rx="3" ry="5" fill="rgba(255,240,200,.45)"/></g>`).join('')}
 <path d="M24 14q40 40 6 96" fill="url(#${P}red)" opacity=".85"/><path d="M276 14q-40 40-6 96" fill="url(#${P}red)" opacity=".85"/>
 <rect y="118" width="300" height="32" fill="${f('wood2')}"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*50} 118l-14 32" stroke="rgba(90,50,20,.3)" stroke-width="1.5"/>`).join('')}
 <path d="M70 136h160" stroke="url(#${P}red)" stroke-width="10" opacity=".8"/><path d="M70 132h160M70 140h160" stroke="url(#${P}gold)" stroke-width="1.2"/>
 ${man(P,120,94,1.25,'yellow','cap',1,`<path d="M-4-15q4 4 8 0" stroke="#a03030" stroke-width="1.6" fill="none"/><g transform="translate(22 0)"><rect x="-2" y="-8" width="18" height="14" rx="2" fill="url(#${P}red)"/><path d="M7-8v14M-2-1h18" stroke="url(#${P}gold)" stroke-width="2"/></g><g transform="translate(-24 18) rotate(20)"><rect x="-26" y="-2" width="26" height="4" rx="2" fill="url(#${P}steel)"/><rect x="0" y="-3" width="8" height="6" rx="1" fill="url(#${P}wood)"/></g>`)}
 <path d="M84 96q-12 10-8 26" stroke="#d32f2f" stroke-width="2" stroke-dasharray="3 3" fill="none"/><text x="56" y="132" font-size="10" fill="#d32f2f" font-weight="900">藏刀</text>
 ${man(P,230,96,1.1,'blue','crown',-1)}
 <g fill="url(#${P}pink)">${[[170,56],[182,46]].map(([x,y])=>`<path d="M${x} ${y}c-5-5-10 0 0 7c10-7 5-12 0-7z"/>`).join('')}</g>`));

/* 11 李代桃僵 */
A('李代桃僵','蟲子都跑去咬李樹，旁邊的桃樹就保住了',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass')}"/>
 ${tree(P,90,118,1.5,'leaf',[[-10,-52,'#f48fb1'],[8,-58,'#f48fb1'],[16,-40,'#f8bbd0'],[-18,-36,'#f48fb1'],[0,-44,'#f8bbd0'],[-4,-62,'#f8bbd0']])}
 ${tree(P,210,118,1.4,'mtn',[])}
 ${[[196,52],[214,44],[226,62],[204,70]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="5" ry="3" fill="#6d4c41"/><circle cx="5" cy="0" r="2" fill="#4e342e"/></g>`).join('')}
 ${[[190,104],[226,108]].map(([x,y])=>`<path d="M${x} ${y}q4-4 8 0" stroke="#8d6e63" stroke-width="2" fill="none"/>`).join('')}
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="90" y="142" text-anchor="middle">桃樹・平安</text><text x="210" y="142" text-anchor="middle">李樹・被蟲咬</text></g>`));

/* 12 借屍還魂 */
A('借屍還魂','法師在廟裡施法，讓飄走的魂魄回到身體，重新站起來',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/>
 <rect y="0" width="300" height="16" fill="${f('roof')}"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*32} 16q16 10 32 0" fill="url(#${P}yellow)"/>`).join('')}
 <g transform="translate(150 22)"><rect x="-30" y="0" width="60" height="16" rx="2" fill="url(#${P}red)"/><rect x="-27" y="3" width="54" height="10" fill="none" stroke="url(#${P}gold)" stroke-width="1.2"/><text x="0" y="12" font-size="9" text-anchor="middle" fill="#ffe28a" font-weight="900">還魂廟</text></g>
 ${[16,284].map(x=>`<rect x="${x-9}" y="16" width="18" height="102" fill="url(#${P}pillar)"/><rect x="${x-11}" y="110" width="22" height="8" rx="2" fill="url(#${P}stone)"/><path d="M${x-4} 28v80" stroke="rgba(255,220,180,.35)" stroke-width="3"/>`).join('')}
 ${[[44,40],[256,40]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0-22v10" stroke="#5a3d22" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="10" ry="12" fill="url(#${P}red)"/><path d="M-10 0h20M0-12v24" stroke="rgba(120,20,20,.4)"/><circle r="15" fill="url(#${P}glow)" opacity=".55"/><path d="M-2 12v7M2 12v7" stroke="#f0a500" stroke-width="1.2"/></g>`).join('')}
 <g transform="translate(232 118)"><rect x="-34" y="-30" width="68" height="30" rx="2" fill="url(#${P}wood)"/><rect x="-38" y="-34" width="76" height="6" rx="2" fill="url(#${P}red)"/><path d="M-30-22h60" stroke="url(#${P}gold)" stroke-width="1.5"/>
  ${[-22,22].map(x=>`<g transform="translate(${x} -34)"><rect x="-2.5" y="-14" width="5" height="14" fill="#fff4dc"/><path d="M0-14q-4-6 0-11q4 5 0 11z" fill="url(#${P}fire)"/></g>`).join('')}
  <g transform="translate(0 -34)"><rect x="-8" y="-9" width="16" height="9" rx="2" fill="url(#${P}gold)"/>${[-4,0,4].map(x=>`<path d="M${x}-9v-10" stroke="#7a3b12"/><circle cx="${x}" cy="-19" r="1.2" fill="#ff7043"/>`).join('')}<path d="M0-21q6-8 0-14q-6-6 2-12" stroke="rgba(150,150,150,.5)" fill="none"/></g></g>
 <rect y="118" width="300" height="32" fill="${f('stone2')}"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*40} 118v32" stroke="rgba(40,30,20,.28)"/>`).join('')}<path d="M0 134h300" stroke="rgba(40,30,20,.28)"/>
 <g transform="translate(150 128)"><ellipse rx="56" ry="11" fill="none" stroke="#ffd54f" stroke-width="2.2"/><ellipse rx="44" ry="8" fill="none" stroke="#ffe082" stroke-width="1.2" stroke-dasharray="4 3"/><ellipse rx="56" ry="11" fill="url(#${P}glow)" opacity=".55"/>
  ${[0,60,120,180,240,300].map(a=>{const x=Math.cos(a*Math.PI/180)*50,y=Math.sin(a*Math.PI/180)*9;return `<text x="${x}" y="${y+3}" font-size="7" text-anchor="middle" fill="#c77700" font-weight="900">☯</text>`;}).join('')}</g>
 ${man(P,150,106,1,'green','none',1,`<path d="M-6-21q6 3 12 0" stroke="#3a2a20" stroke-width="1.3" fill="none"/><path d="M-3-22l-2 1M3-22l2 1" stroke="#3a2a20"/>`)}
 <g transform="translate(150 58)"><circle r="16" fill="url(#${P}glow)"/><path d="M-10 4q0-16 10-16q10 0 10 16q-3-3-5 0q-2-3-5 0q-3-3-5 0q-2-3-5 0z" fill="#fffef5"/><circle cx="-3.5" cy="-3" r="1.4" fill="#333"/><circle cx="3.5" cy="-3" r="1.4" fill="#333"/><path d="M-2 1q2 2 4 0" stroke="#333" stroke-width="1" fill="none"/><circle cx="-6" cy="0" r="1.6" fill="#f8bbd0"/><circle cx="6" cy="0" r="1.6" fill="#f8bbd0"/></g>
 <path d="M150 74v6" stroke="#ffe082" stroke-width="2"/><path d="M146 79l4 5l4-5z" fill="#ffd54f"/>
 ${man(P,82,104,1.05,'yellow','bun',1,`<g transform="translate(22 -4) rotate(-30)"><rect x="-2" y="-30" width="4" height="30" rx="1.5" fill="url(#${P}plank)"/><rect x="-5" y="-2" width="10" height="3" fill="url(#${P}wood)"/></g><g transform="translate(-22 -6) rotate(-12)"><rect x="-6" y="-12" width="12" height="24" fill="#ffe14d" stroke="#e0a800"/><path d="M-3-7h6M-3-2h6M0-9v16M-3 4l3 3l3-3" stroke="#c62828" stroke-width="1.2" fill="none"/></g>`)}
 <g fill="#ffe082">${[[110,40],[188,36],[124,24],[176,58],[100,64]].map(([x,y])=>`<path d="M${x} ${y-4}l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z"/>`).join('')}</g>
 <path d="M104 70q20-24 30-20" stroke="#ffd54f" stroke-width="1.6" fill="none" stroke-dasharray="2 3"/>`));

/* 13 欲擒故縱 */
A('欲擒故縱','抓到了又故意放走，最後讓他心服口服',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass')}"/>${tent(P,46,116,'blue')}
 ${man(P,110,98,1,'blue','cap',1,`<path d="M20 9q14 6 22 0" stroke="#c9a46c" stroke-width="2.5" fill="none"/>`)}
 ${man(P,186,98,1,'red','none',1,`<path d="M-20 4q-6 6-14 4" stroke="#c9a46c" stroke-width="2.5" fill="none"/>`)}
 <path d="M206 92q30-10 60 6" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M262 94l7 6l-9 1z" fill="#7a5a3a"/>
 <g font-size="11" fill="#7a3b12" font-weight="900"><text x="240" y="70">第 7 次放走</text></g>
 <g fill="url(#${P}pink)"><path d="M160 54c-5-5-10 0 0 7c10-7 5-12 0-7z"/></g>`));

/* 14 拋磚引玉 */
A('拋磚引玉','先丟出一塊普通的磚，引來別人拿出美玉',(P,f)=>frame(P,`
 <rect y="118" width="300" height="32" fill="${f('ground')}"/>
 ${man(P,70,98,1,'blue','cap',1)}
 <g transform="translate(140 70) rotate(-16)"><rect x="-12" y="-7" width="24" height="14" rx="2" fill="${f('brick')}"/><path d="M-12-1h24M-2-7v6M6-1v8" stroke="rgba(90,40,20,.5)"/></g>
 <path d="M92 86q30-30 40-18" stroke="#a37f4a" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
 ${man(P,230,98,1,'green','cap',-1,`<g transform="translate(20 4)"><circle r="9" fill="url(#${P}green)"/><circle r="3.5" fill="#fff8e1"/><circle cx="-3" cy="-4" r="2" fill="rgba(255,255,255,.7)"/></g>`)}
 <g fill="#ffe082">${[[196,80],[204,64],[188,66]].map(([x,y])=>`<path d="M${x} ${y-4}l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z"/>`).join('')}</g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="140" y="96" text-anchor="middle">磚</text><text x="212" y="140" text-anchor="middle">美玉</text></g>`,'sky2'));

/* 15 擒賊擒王 */
A('擒賊擒王','先抓住帶頭的首領，其他人就一哄而散',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass2')}"/>
 ${man(P,150,96,1.15,'purple','crown',1,`<path d="M-16 0q16 12 36 0" stroke="#c9a46c" stroke-width="3" fill="none"/><path d="M-16 14q16 10 36 0" stroke="#c9a46c" stroke-width="3" fill="none"/>`)}
 ${man(P,96,98,1,'blue','helm',1,`<path d="M20 9q14 0 18-8" stroke="#c9a46c" stroke-width="2.5" fill="none"/>`)}
 ${man(P,238,104,.75,'ink','mask',1)}${man(P,276,98,.75,'ink','mask',1)}
 <g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".7"><path d="M222 84h-12M224 94h-14M262 80h-12M262 90h-14"/></g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="150" y="142" text-anchor="middle">首領</text><text x="258" y="142" text-anchor="middle">手下逃走</text></g>`));

/* 16 渾水摸魚 */
A('渾水摸魚','把水攪混，魚看不清方向，就容易摸到了',(P,f)=>frame(P,`
 <rect y="76" width="300" height="74" fill="#a1866a"/><rect y="76" width="300" height="74" fill="url(#${P}dirt)" opacity=".6"/>
 ${[90,104,118,132].map((y,i)=>`<path d="M${i*6} ${y}${Array.from({length:16},()=>'q10-5 20 0').join('')}" stroke="rgba(255,240,210,.35)" stroke-width="2" fill="none"/>`).join('')}
 <g fill="#8d6e55" opacity=".7"><circle cx="70" cy="110" r="10"/><circle cx="210" cy="118" r="12"/><circle cx="160" cy="98" r="8"/></g>
 ${man(P,120,80,1.1,'blue','cap',1,`<path d="M20 9q10 14 6 30" stroke="url(#${P}skin)" stroke-width="4" fill="none"/>`)}
 <path d="M90 104q20 10 60 0" stroke="#5d4f45" stroke-width="2" fill="none" opacity=".6"/>
 ${[[180,118,1],[230,104,-1],[70,126,1]].map(([x,y,d])=>`<g transform="translate(${x} ${y}) scale(${d} 1)"><ellipse rx="12" ry="6" fill="url(#${P}yellow)"/><path d="M-12 0l-8-6v12z" fill="url(#${P}yellow)"/><circle cx="6" cy="-1.5" r="1.4" fill="#333"/><text x="14" y="-6" font-size="10" fill="#fff" font-weight="900">?</text></g>`).join('')}`));

/* 17 遠交近攻 */
A('遠交近攻','跟遠方的國家交朋友，先攻打旁邊的國家',(P,f)=>frame(P,`
 <path d="M0 150v-40q150-20 300 0v40z" fill="${f('ground')}"/>
 ${castle(P,10,74,52,40,'秦','red')}${castle(P,120,80,46,34,'近','purple')}${castle(P,240,64,50,40,'遠','green')}
 <path d="M64 96q30-6 52 0" stroke="#c62828" stroke-width="3" fill="none"/><path d="M112 92l8 5l-9 3z" fill="#c62828"/>
 ${soldier(P,80,108,'red')}${soldier(P,94,112,'red')}
 <path d="M50 52q100-50 200 4" stroke="#2e7d32" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
 <g transform="translate(150 24)"><path d="M-14 0q6-6 14 0q8-6 14 0q-6 10-14 12q-8-2-14-12z" fill="url(#${P}pink)"/></g>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="90" y="132" text-anchor="middle">打近的</text><text x="150" y="44" text-anchor="middle">和遠的交好</text></g>`,'sky2'));

/* 18 假道伐虢 */
A('假道伐虢','向虞國借路去打虢國，回來時順便把虞國也拿下',(P,f)=>frame(P,`
 <rect y="110" width="300" height="40" fill="${f('grass2')}"/><path d="M0 128q150-14 300 0" stroke="#c9a46c" stroke-width="10" fill="none"/>
 ${castle(P,16,72,50,38,'晉','blue')}${castle(P,126,78,46,32,'虞','yellow')}${castle(P,236,72,50,38,'虢','red')}
 ${soldier(P,88,122,'blue')}${soldier(P,104,124,'blue')}${soldier(P,194,124,'blue')}${soldier(P,210,122,'blue')}
 <path d="M80 104q70-30 150 0" stroke="#1e4fb0" stroke-width="2.5" fill="none"/><path d="M226 98l8 6l-10 2z" fill="#1e4fb0"/>
 <path d="M226 114q-40 14-60-6" stroke="#c62828" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/><path d="M170 104l-6 6l9 2z" fill="#c62828"/>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="150" y="146" text-anchor="middle">借路過去，回程順便拿下</text></g>`));

/* 19 偷梁換柱 */
A('偷梁換柱','趁人不注意，把房子的大梁偷偷換成細木棍',(P,f)=>frame(P,`
 <rect y="120" width="300" height="30" fill="${f('ground')}"/>
 <path d="M40 40l70-26l70 26z" fill="${f('roof')}"/><rect x="40" y="40" width="140" height="6" fill="#8a6a3a"/>
 ${[52,168].map(x=>`<rect x="${x-5}" y="46" width="10" height="74" fill="url(#${P}pillar)"/>`).join('')}
 <path d="M58 52h104" stroke="#c9a46c" stroke-width="2" stroke-dasharray="3 3"/><rect x="58" y="50" width="104" height="3" fill="#d8c29a"/>
 ${man(P,220,98,1,'ink','mask',1,`<g transform="translate(-8 -24) rotate(-8)"><rect x="-40" y="-5" width="80" height="10" rx="3" fill="url(#${P}pillar)"/><path d="M-36-2h72" stroke="rgba(255,255,255,.35)" stroke-width="2"/></g>`)}
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="110" y="64" text-anchor="middle">換成細木棍</text></g>`));

/* 20 指桑罵槐 */
A('指桑罵槐','指著桑樹罵，其實是在警告躲在槐樹下的人',(P,f)=>frame(P,`
 <rect y="118" width="300" height="32" fill="${f('grass')}"/>${tree(P,120,120,1.25,'leaf',[[-8,-50,'#6a1b9a'],[10,-44,'#6a1b9a'],[0,-58,'#6a1b9a']])}${tree(P,250,120,1.25,'grass2',[])}
 ${man(P,50,100,1,'red','cap',1,`<path d="M20 0l24-10" stroke="url(#${P}red)" stroke-width="7" stroke-linecap="round"/><path d="M-2-15l4 2" stroke="#a03030" stroke-width="2"/>`)}
 <g font-size="12" fill="#c62828" font-weight="900"><text x="66" y="44">哼！</text></g>
 ${man(P,250,106,.75,'blue','cap',-1,`<path d="M-26-32l-4-6M-20-36l0-8" stroke="#d32f2f" stroke-width="2"/>`)}
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="120" y="142" text-anchor="middle">桑樹</text><text x="250" y="142" text-anchor="middle">槐樹</text></g>`));

/* 21 假痴不癲 */
A('假痴不癲','假裝被雷聲嚇掉筷子，心裡其實什麼都清楚',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="#5c6b80"/><g fill="#7d8ca3"><ellipse cx="70" cy="22" rx="40" ry="14"/><ellipse cx="200" cy="18" rx="50" ry="14"/></g>
 <path d="M150 6l-10 22h10l-8 22l20-28h-11l8-16z" fill="${f('yellow')}"/>
 <rect y="118" width="300" height="32" fill="${f('wood2')}"/>${table(P,110,100,80)}
 <g transform="translate(150 96)"><path d="M-8 0h16l-2-8h-12z" fill="url(#${P}white)"/><path d="M-5-8q5-4 10 0" stroke="#9aa" fill="none"/></g>
 ${man(P,88,98,1,'green','cap',1,`<path d="M3-23l1 2M-4-23l1 2" stroke="#3a2a20" stroke-width="1.5"/><g transform="translate(26 26) rotate(30)"><path d="M0 0h18M2 3h18" stroke="#8b5a2b" stroke-width="1.8"/></g>`)}
 ${man(P,214,98,1,'purple','crown',-1)}
 <g font-size="10" fill="#fff" font-weight="900"><text x="66" y="54">（嚇！）</text></g>`));

/* 22 樹上開花 */
A('樹上開花','在光禿禿的樹上黏滿紙花，看起來花開滿樹',(P,f)=>frame(P,`
 <rect y="118" width="300" height="32" fill="${f('grass2')}"/>
 ${tree(P,150,120,1.8,null,[[-22,-40,'#f06292'],[-12,-52,'#ff8a65'],[4,-58,'#f06292'],[18,-48,'#ffd54f'],[24,-36,'#f48fb1'],[-28,-28,'#ffd54f'],[8,-42,'#ff8a65'],[-4,-36,'#f48fb1']])}
 <g transform="translate(206 120) rotate(-14)"><path d="M0 0v-62M16 0v-62" stroke="url(#${P}wood)" stroke-width="4"/>${[-12,-26,-40,-54].map(y=>`<path d="M0 ${y}h16" stroke="url(#${P}wood2)" stroke-width="3"/>`).join('')}</g>
 ${man(P,212,76,.75,'blue','cap',-1,`<g transform="translate(22 2)"><circle r="5" fill="#f06292"/><circle r="2" fill="#fff3b0"/></g>`)}
 <g transform="translate(60 112)"><rect x="-16" y="-14" width="32" height="14" rx="2" fill="url(#${P}paper)" stroke="#d8c29a"/>${[-8,0,8].map(x=>`<circle cx="${x}" cy="-7" r="3.5" fill="${['#f06292','#ffd54f','#ff8a65'][(x+8)/8]}"/>`).join('')}</g>`,'sky'));

/* 23 反客為主 */
A('反客為主','客人一步一步，最後坐上了主人的位子',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 <g><rect x="190" y="46" width="70" height="74" rx="6" fill="${f('red')}"/><rect x="198" y="54" width="54" height="40" rx="4" fill="${f('gold')}"/><rect x="186" y="96" width="78" height="10" rx="3" fill="${f('wood')}"/></g>
 <rect x="40" y="86" width="40" height="34" rx="4" fill="${f('wood')}"/><rect x="36" y="82" width="48" height="8" rx="3" fill="${f('wood2')}"/>
 ${man(P,224,92,1,'blue','cap',1,`<path d="M-4-15q4 3 8 0" stroke="#a03030" stroke-width="1.4" fill="none"/>`)}
 ${man(P,110,98,.9,'yellow','crown',1,`<path d="M-24-32l-4-6M-18-36l0-8" stroke="#d32f2f" stroke-width="2"/>`)}
 <path d="M70 70q60-40 130-10" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M196 56l8 5l-9 3z" fill="#7a5a3a"/>
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="60" y="140" text-anchor="middle">客人的座位</text><text x="225" y="140" text-anchor="middle">主人的座位</text></g>`));

/* 24 空城計 */
A('空城計','城門大開，在城樓上悠閒彈琴，敵人反而不敢進來',(P,f)=>frame(P,`
 <rect y="120" width="300" height="30" fill="${f('ground')}"/>
 <rect x="20" y="60" width="150" height="62" fill="${f('stone')}"/>${[72,84,96,108].map(y=>`<path d="M20 ${y}h150" stroke="rgba(90,60,30,.3)"/>`).join('')}
 <path d="M74 122v-34a21 21 0 0 1 42 0v34z" fill="#3a2a20"/><path d="M74 122v-34l-12 4v30zM116 122v-34l12 4v30z" fill="${f('wood2')}"/>
 <path d="M40 60h110l-12-18h-86z" fill="${f('roof')}"/><rect x="52" y="42" width="86" height="4" fill="#4a1a12"/>
 ${man(P,95,36,.6,'white','cap',1,`<g transform="translate(0 10)"><rect x="-22" y="-3" width="44" height="6" rx="3" fill="url(#${P}wood)"/>${[-14,-6,2,10].map(x=>`<path d="M${x}-3v6" stroke="#ffe082" stroke-width="1"/>`).join('')}</g>`)}
 <g fill="#7a5a3a" font-size="10"><text x="120" y="22">♪</text><text x="132" y="14">♫</text></g>
 ${man(P,40,108,.6,'ink','none',1,`<path d="M18 6l12-16" stroke="url(#${P}wood)" stroke-width="3"/>`)}
 ${[220,246,272].map((x,i)=>soldier(P,x,112+i%2*6,'red',-1)).join('')}${man(P,236,100,.7,'purple','helm',-1,`<path d="M-26-32l-4-6M-20-36v-8" stroke="#d32f2f" stroke-width="2"/>`)}
 <g font-size="11" fill="#c62828" font-weight="900"><text x="200" y="58">有埋伏？</text></g>`));

/* 25 苦肉計 */
A('苦肉計','故意讓自己受苦，讓敵人相信他真的投降',(P,f)=>frame(P,`
 <rect y="118" width="300" height="32" fill="${f('ground')}"/>${tent(P,250,118,'blue')}
 ${man(P,130,104,1,'blue','helm',1,`<rect x="-6" y="-26" width="12" height="4" rx="1" fill="#fff" opacity=".9"/><path d="M-10 4l8 4M8 0l6 6" stroke="#e57373" stroke-width="2"/><path d="M-4-16q4-2 8 0" stroke="#a03030" stroke-width="1.4" fill="none"/>`)}
 ${man(P,70,96,1,'purple','cap',1,`<path d="M20 6l22-22" stroke="url(#${P}wood)" stroke-width="4" stroke-linecap="round"/>`)}
 ${sweat(146,62)}<g fill="#ffcdd2">${[[150,90],[120,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
 ${man(P,206,108,.7,'red','helm',-1,`<path d="M-26-30q-6-4-4-10" stroke="#5a3d22" stroke-width="1.6" fill="none"/>`)}
 <g font-size="9" fill="#5a3d22" font-weight="700"><text x="206" y="142" text-anchor="middle">敵方探子看見了</text></g>`));

/* 26 連環計 */
A('連環計','把戰船一艘艘用鐵鍊鎖住，一把火就全燒了',(P,f)=>frame(P,`
 <rect y="90" width="300" height="60" fill="${f('sea')}"/>${[100,116,132].map((y,i)=>`<path d="M${i*8} ${y}${Array.from({length:16},()=>'q10-4 20 0').join('')}" stroke="rgba(255,255,255,.4)" stroke-width="1.5" fill="none"/>`).join('')}
 ${[30,110,190].map(x=>`<g><path d="M${x} 94h64l-10 16h-44z" fill="url(#${P}wood)"/><rect x="${x+30}" y="54" width="4" height="40" fill="url(#${P}wood)"/><path d="M${x+34} 58q22 14 0 32z" fill="url(#${P}cloth)"/></g>`).join('')}
 ${[94,174].map(x=>`<path d="M${x} 102h16" stroke="url(#${P}iron)" stroke-width="3" stroke-dasharray="4 2"/>`).join('')}
 ${flame(P,60,92,.9)}${flame(P,140,90,1.1)}${flame(P,220,92,1)}
 <g transform="translate(272 70)"><path d="M0 0l-10 18" stroke="#8b5a2b" stroke-width="2"/>${flame(P,-12,22,.5)}</g>
 <g fill="#9e9e9e" opacity=".45"><circle cx="130" cy="30" r="14"/><circle cx="160" cy="22" r="10"/><circle cx="220" cy="34" r="12"/></g>`,'sky2'));

/* 27 走為上計 */
A('走為上計','打不贏的時候先撤退，保住實力才能再來',(P,f)=>frame(P,`
 <rect y="112" width="300" height="38" fill="${f('grass2')}"/><path d="M0 134q150-10 300 4" stroke="#c9a46c" stroke-width="12" fill="none"/>
 <g opacity=".85">${castle(P,214,66,60,46,'敵','red')}</g>${soldier(P,200,106,'red',-1)}${soldier(P,186,110,'red',-1)}
 ${man(P,70,102,1,'blue','helm',-1,`<g transform="translate(-20 -8)"><ellipse rx="10" ry="8" fill="url(#${P}sack)"/></g><path d="M-6 28l-10 4M6 28l10-4" stroke="#5a3d22" stroke-width="3"/>`)}${man(P,114,104,.85,'blue','helm',-1)}
 <g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".6"><path d="M92 86h16M96 96h14M138 90h14M140 100h12"/></g>
 <g fill="#bfa57a" opacity=".6"><circle cx="150" cy="128" r="6"/><circle cx="162" cy="124" r="4"/></g>`));


/* ===================== 三國事件插圖 SGART ===================== */
const SGA={};
const B=(name,cap,fn)=>{SGA[name]={cap,svg:()=>{const P='s'+(++SEQ)+'_';return fn(P,k=>`url(#${P+k})`);}};};
const star=(x,y,c)=>`<path d="M${x} ${y-4}l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z" fill="${c||'#ffe082'}"/>`;
const peach=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><circle r="6" fill="#f8a5a5"/><circle cx="-2" cy="-2" r="2.5" fill="#ffd6d6"/><path d="M0-6q4-5 8-2q-4 3-8 2z" fill="#7cb342"/></g>`;
const cup=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-5 0h10l-2 7h-6z" fill="#d7c39a" stroke="#8a6a3a" stroke-width=".8"/></g>`;
const jar=(P,x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="10" ry="12" fill="url(#${P}shell)"/><rect x="-5" y="-15" width="10" height="5" rx="2" fill="url(#${P}red)"/><text x="0" y="4" font-size="8" text-anchor="middle" fill="#7a3b12" font-weight="900">酒</text></g>`;
const flag=(x,y,t,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0v-36" stroke="#5a3d22" stroke-width="2"/><path d="M0-36h18l-4 6l4 6h-18z" fill="${c}"/><text x="8" y="-26" font-size="8" text-anchor="middle" fill="#fff" font-weight="900">${t}</text></g>`;
const dice=(x,y,n)=>{const D={1:[[0,0]],2:[[-3,-3],[3,3]],3:[[-3,-3],[0,0],[3,3]],4:[[-3,-3],[3,-3],[-3,3],[3,3]],5:[[-3,-3],[3,-3],[0,0],[-3,3],[3,3]],6:[[-3,-3],[3,-3],[-3,0],[3,0],[-3,3],[3,3]]}[n];
  return `<g transform="translate(${x} ${y})"><rect x="-8" y="-8" width="16" height="16" rx="3" fill="#fff" stroke="#999"/>${D.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.6" fill="${n===1?'#c62828':'#333'}"/>`).join('')}</g>`;};
const boat2=(P,x,y,s,sail)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-34 0h68l-10 14h-48z" fill="url(#${P}wood)"/><rect x="-2" y="-40" width="4" height="40" fill="url(#${P}wood)"/><path d="M2-38q24 16 0 34z" fill="url(#${P}${sail||'cloth'})"/></g>`;
const horse=(P,x,y,s,col,dir)=>`<g transform="translate(${x} ${y}) scale(${(s||1)*(dir||1)} ${s||1})"><ellipse cx="0" cy="0" rx="20" ry="9" fill="url(#${P}${col||'wood2'})"/><path d="M14-4l10-14l6 2l-4 14z" fill="url(#${P}${col||'wood2'})"/><circle cx="28" cy="-14" r="1.3" fill="#222"/><path d="M16-14q6-6 8-2" stroke="#3a2a20" stroke-width="3" fill="none"/>
  ${[-14,-6,8,15].map(l=>`<path d="M${l} 6v14" stroke="url(#${P}${col||'wood2'})" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M-20-2q-10 4-8 14" stroke="#3a2a20" stroke-width="3" fill="none"/></g>`;

B('桃園結義','劉備、關羽、張飛在桃花樹下結拜為兄弟',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass')}"/>${tree(P,40,118,1.4,'leaf',[[-10,-50,'#f48fb1'],[8,-56,'#f8bbd0'],[16,-40,'#f48fb1'],[-18,-36,'#f8bbd0'],[0,-44,'#f48fb1']])}${tree(P,262,118,1.3,'leaf',[[-8,-48,'#f48fb1'],[10,-42,'#f8bbd0'],[0,-56,'#f48fb1']])}
 ${table(P,120,104,60)}${jar(P,136,96)}${cup(160,98)}${cup(170,98)}
 ${man(P,104,98,.95,'yellow','cap',1,`<path d="M20 9l14-16" stroke="#c9a46c" stroke-width="2"/>`)}${man(P,150,82,.95,'green','none',1,`<path d="M-4-12q4 10 8 0" fill="#3a2a20"/>`)}${man(P,198,98,.95,'ink','none',-1)}
 ${[[90,40],[150,30],[214,44]].map(([x,y])=>peach(x,y,.8)).join('')}${star(130,52,'#fff3b0')}${star(176,50,'#fff3b0')}`,'sky'));
B('煮酒論英雄','曹操和劉備一邊煮酒一邊談論天下英雄',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 ${[20,280].map(x=>`<rect x="${x-8}" y="0" width="16" height="118" fill="url(#${P}pillar)"/>`).join('')}
 <g transform="translate(150 70)"><circle r="22" fill="#9ccc65" opacity=".25"/>${[[-14,-6],[0,-14],[14,-4],[-6,8],[10,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#8bc34a"/>`).join('')}</g>
 ${table(P,110,104,80)}<g transform="translate(150 96)"><path d="M-12 0h24l-3 8h-18z" fill="url(#${P}iron)"/>${flame(P,-6,12,.35)}<path d="M-4-2q2-8 0-12M4-2q2-8 0-12" stroke="#ccc" fill="none"/></g>
 ${man(P,92,96,1.05,'purple','crown',1,`<path d="M20 9l6-6" stroke="#333"/>`)}${man(P,212,98,1,'yellow','cap',-1,`<g transform="translate(-26 24) rotate(40)"><path d="M0 0h18M2 3h18" stroke="#8b5a2b" stroke-width="1.8"/></g>`)}
 <text x="62" y="40" font-size="10" fill="#6a1b9a" font-weight="900">天下英雄…</text><path d="M222 54l3-6M230 56l5-5" stroke="#d32f2f" stroke-width="2"/>`));
B('空城計','諸葛亮大開城門在城樓彈琴，司馬懿起疑退兵',(P,f)=>frame(P,`
 <rect y="120" width="300" height="30" fill="${f('ground')}"/>
 <rect x="20" y="62" width="150" height="60" fill="${f('stone')}"/><path d="M74 122v-32a21 21 0 0 1 42 0v32z" fill="#3a2a20"/><path d="M74 122v-32l-12 4v28zM116 122v-32l12 4v28z" fill="${f('wood2')}"/>
 <path d="M38 62h114l-12-18h-90z" fill="${f('roof')}"/>${man(P,95,40,.6,'white','none',1,`<g transform="translate(0 10)"><rect x="-20" y="-3" width="40" height="6" rx="3" fill="url(#${P}wood)"/></g>`)}
 <g fill="#7a5a3a" font-size="11"><text x="120" y="24">♪</text><text x="134" y="16">♫</text></g>
 ${[205,232,260].map((x,i)=>soldier(P,x,112+i%2*5,'blue',-1)).join('')}${man(P,232,98,.75,'purple','cap',-1,`<path d="M-26-32l-4-6M-20-36v-8" stroke="#d32f2f" stroke-width="2"/>`)}
 <text x="200" y="56" font-size="11" fill="#c62828" font-weight="900">有埋伏？</text>`,'sky2'));
B('三顧茅廬','劉備第三次到隆中，終於請到諸葛亮',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('grass2')}"/>
 <path d="M160 116v-34h90v34z" fill="${f('wall')}"/><path d="M150 84l55-30l55 30z" fill="${f('sack')}"/><path d="M152 84q53-4 106 0" stroke="#a37f4a" stroke-width="3" fill="none"/><rect x="196" y="92" width="16" height="24" fill="${f('wood')}"/>
 ${tree(P,276,118,1,'leaf')}${[0,1,2].map(i=>`<path d="M${20+i*22} 132l10-8" stroke="#a37f4a" stroke-width="2" opacity="${.3+i*.25}"/>`).join('')}
 ${man(P,122,102,.95,'yellow','crown',1,`<path d="M20 4q8-2 10-8" stroke="url(#${P}skin)" stroke-width="3"/>`)}${man(P,96,104,.8,'green','none',1)}${man(P,74,104,.8,'ink','none',1)}
 ${man(P,206,98,.9,'white','none',-1,`<g transform="translate(22 -2)"><path d="M0 0c-8-4-8-14 0-16c8 2 8 12 0 16z" fill="#fff" stroke="#c5d4e8"/></g>`)}
 <g font-size="10" font-weight="900" fill="#7a3b12"><text x="40" y="48">第三次</text></g>`,'sky'));
B('鞠躬盡瘁','諸葛亮在五丈原挑燈批改公文，一心為國',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="#2b3150"/><circle cx="256" cy="28" r="12" fill="#fff6c4"/>${[[30,20],[90,14],[180,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join('')}
 ${tent(P,150,124,'cloth')}<path d="M90 124l60-76l60 76z" fill="${f('cloth')}"/><path d="M150 48v76" stroke="rgba(0,0,0,.15)"/>
 <circle cx="150" cy="96" r="40" fill="url(#${P}glow)"/>${table(P,118,104,64)}
 ${[0,1,2].map(i=>`<rect x="${124+i*6}" y="${96-i*4}" width="22" height="5" rx="1" fill="url(#${P}paper)" stroke="#d8c29a"/>`).join('')}
 <g transform="translate(176 92)"><rect x="-3" y="0" width="6" height="12" fill="#fff4dc"/><path d="M0 0q-4-6 0-10q4 4 0 10z" fill="url(#${P}fire)"/></g>
 ${man(P,150,100,.9,'white','none',1,`<path d="M-4-16q4-2 8 0" stroke="#3a2a20" stroke-width="1.2" fill="none"/>`)}
 <rect y="124" width="300" height="26" fill="${f('dirt')}"/><text x="40" y="140" font-size="10" fill="#fff3d6" font-weight="900">五丈原</text>`));
B('七步成詩','曹植在七步之內作出〈七步詩〉',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 ${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${40+i*30} 128)"><ellipse rx="7" ry="3" fill="#8a6a3a" opacity=".5"/><text y="12" font-size="7" text-anchor="middle" fill="#7a3b12" font-weight="900">${i+1}</text></g>`).join('')}
 ${man(P,240,100,1,'blue','cap',-1,`<g transform="translate(18 -4)"><rect x="-10" y="-4" width="20" height="14" rx="1" fill="url(#${P}paper)" stroke="#d8c29a"/></g>`)}${man(P,60,96,1.05,'purple','crown',1)}
 <g transform="translate(150 50)"><rect x="-56" y="-26" width="112" height="44" rx="6" fill="#fffaf0" stroke="#d8c29a"/><text x="0" y="-10" font-size="9" text-anchor="middle" fill="#5a3d22">煮豆燃豆萁</text><text x="0" y="3" font-size="9" text-anchor="middle" fill="#5a3d22">豆在釜中泣</text><text x="0" y="14" font-size="7" text-anchor="middle" fill="#a37f4a">……</text></g>
 <g transform="translate(150 100)"><path d="M-12 0h24l-3 10h-18z" fill="url(#${P}iron)"/>${[-6,0,6].map(x=>`<circle cx="${x}" cy="-2" r="2.5" fill="#c9a46c"/>`).join('')}${flame(P,-6,16,.32)}</g>`));
B('望梅止渴','曹操說前面有梅林，口渴的士兵想到酸梅就流口水',(P,f)=>frame(P,`
 <rect y="112" width="300" height="38" fill="${f('ground')}"/><circle cx="262" cy="26" r="14" fill="#ffd54f"/><path d="M0 124q150-8 300 0" stroke="#c9a46c" stroke-width="10" fill="none"/>
 ${man(P,60,96,1,'purple','helm',1,`<path d="M20 0l26-26" stroke="url(#${P}skin)" stroke-width="3"/>`)}
 ${soldier(P,120,108,'red')}${soldier(P,140,112,'red')}${soldier(P,160,108,'red')}${sweat(116,92)}${sweat(158,92)}
 <g transform="translate(230 52)"><circle r="34" fill="#fff" opacity=".8"/><circle r="34" fill="none" stroke="#e0d2b6" stroke-width="2"/>${tree(P,0,24,.7,'leaf')}${[[-12,-18],[6,-24],[14,-12],[-4,-10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#9ccc65" stroke="#5f8a2a"/>`).join('')}</g>
 ${[[186,86],[200,96],[194,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`).join('')}<path d="M124 84q2 6 0 8M162 84q2 6 0 8" stroke="#7cc4dc" stroke-width="1.5"/>`,'sky2'));
B('刮目相看','呂蒙努力讀書，魯肅再見到他時大吃一驚',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 <g transform="translate(40 50)">${[0,1,2,3].map(i=>`<rect x="${i*8}" y="${50-i*10}" width="34" height="9" rx="1" fill="url(#${P}${['blue','red','green','yellow'][i]})"/>`).join('')}</g>
 ${man(P,110,98,1,'red','helm',1,`<g transform="translate(20 4)"><rect x="-6" y="-8" width="16" height="12" rx="1" fill="url(#${P}paper)" stroke="#d8c29a"/><path d="M2-8v12" stroke="#d8c29a"/></g>`)}
 ${man(P,212,100,1,'blue','cap',-1,`<circle cx="4" cy="-20" r="3.4" fill="#fff" stroke="#3a2a20"/><circle cx="-3" cy="-20" r="3.4" fill="#fff" stroke="#3a2a20"/><circle cx="4" cy="-20" r="1.4" fill="#222"/><circle cx="-3" cy="-20" r="1.4" fill="#222"/>`)}
 <text x="226" y="46" font-size="16" fill="#c62828" font-weight="900">！</text>${star(150,40)}${star(166,58)}${star(138,62)}`));
B('舌戰群儒','諸葛亮一個人和東吳的謀士們辯論',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 <rect x="0" y="10" width="300" height="10" fill="${f('roof')}"/>${[40,260].map(x=>`<rect x="${x-7}" y="20" width="14" height="98" fill="url(#${P}pillar)"/>`).join('')}
 ${man(P,80,98,1.05,'white','none',1,`<g transform="translate(22 -2)"><path d="M0 0c-8-4-8-14 0-16c8 2 8 12 0 16z" fill="#fff" stroke="#c5d4e8"/></g>`)}
 ${[[170,100,'red'],[200,104,'green'],[230,100,'purple'],[256,106,'blue']].map(([x,y,c])=>man(P,x,y,.75,c,'cap',-1)).join('')}
 <g transform="translate(124 52)"><rect x="-22" y="-14" width="44" height="22" rx="8" fill="#fff" stroke="#c9a46c"/><path d="M-12 8l-6 8l12-8" fill="#fff" stroke="#c9a46c"/><text x="0" y="1" font-size="9" text-anchor="middle" fill="#5a3d22" font-weight="900">聯吳抗曹</text></g>
 ${[[176,58],[210,54],[240,60]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="12" fill="#c62828" font-weight="900">？</text>`).join('')}`));
B('樂不思蜀','劉禪在洛陽吃喝玩樂，忘了想念蜀國',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 ${table(P,80,104,140)}${[[100,96],[130,94],[170,96],[200,94]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="12" ry="4" fill="#fff"/>${i%2?`<circle cx="-4" cy="-3" r="3" fill="#f8a5a5"/><circle cx="3" cy="-3" r="3" fill="#ffd54f"/>`:`<path d="M-8-2q8-8 16 0z" fill="#c47c52"/>`}</g>`).join('')}
 ${man(P,150,92,1.05,'yellow','crown',1,`<path d="M-5-17q5 4 10 0" stroke="#a03030" stroke-width="1.6" fill="none"/><path d="M-6-22q2-2 4 0M2-22q2-2 4 0" stroke="#3a2a20" stroke-width="1.4" fill="none"/>`)}
 ${[[40,96,'pink'],[260,96,'red']].map(([x,y,c],i)=>man(P,x,y,.8,c,'bun',i?-1:1,`<path d="M18-2q8-8 14 0" stroke="url(#${P}gold)" stroke-width="2" fill="none"/>`)).join('')}
 <g font-size="11" fill="#c62828" font-weight="900"><text x="96" y="42">此間樂</text><text x="166" y="36">不思蜀～</text></g>${star(70,40)}${star(238,44)}`));
B('七擒孟獲','諸葛亮抓了孟獲七次又放了他七次',(P,f)=>frame(P,`
 <rect y="114" width="300" height="36" fill="${f('grass')}"/>${tree(P,24,116,1,'leaf')}${tree(P,282,116,.9,'leaf')}
 ${tent(P,70,114,'blue')}${man(P,130,98,1,'white','none',1,`<g transform="translate(22 -2)"><path d="M0 0c-8-4-8-14 0-16c8 2 8 12 0 16z" fill="#fff" stroke="#c5d4e8"/></g>`)}
 ${man(P,210,100,1,'leaf','none',-1,`<path d="M-11-30l-4-10l6 6l4-12l4 12l6-6l-4 10z" fill="url(#${P}red)"/><path d="M-18 4q-6 8-2 14" stroke="#c9a46c" stroke-width="2" fill="none"/>`)}
 <path d="M228 90q30-4 50 10" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><path d="M274 96l7 6l-9 1z" fill="#7a5a3a"/>
 <g transform="translate(150 40)"><rect x="-28" y="-14" width="56" height="22" rx="6" fill="#fff" stroke="#c9a46c"/><text x="0" y="1" font-size="11" text-anchor="middle" fill="#7a3b12" font-weight="900">第 7 次</text></g>`));
B('臥龍鳳雛','臥龍諸葛亮、鳳雛龐統，得一人可安天下',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('sky2')}"/><rect y="118" width="300" height="32" fill="${f('grass2')}"/>
 <g transform="translate(86 62)"><path d="M-50 10q20-30 50-10q20 14 46-6q-6 26-40 26q-30 2-56-10z" fill="url(#${P}green)"/><circle cx="40" cy="-4" r="9" fill="url(#${P}green)"/><circle cx="43" cy="-6" r="1.6" fill="#222"/><path d="M48-10l8-6M46-12l4-8" stroke="#2e7d32" stroke-width="2"/>${[-30,-14,2,18].map(x=>`<path d="M${x} 4l4-6l4 6" fill="#a5d6a7"/>`).join('')}</g>
 <g transform="translate(222 62)"><path d="M-20 0q10-26 34-14q10 6 6 18q-16 8-40-4z" fill="url(#${P}red)"/><circle cx="16" cy="-14" r="7" fill="url(#${P}red)"/><path d="M22-14l7 2l-7 3z" fill="#ffd54f"/><circle cx="17" cy="-15" r="1.4" fill="#222"/>
  <path d="M-20 0q-24 4-30 20q16-6 26-10M-20 2q-18 12-18 26q10-10 20-18" fill="url(#${P}gold)"/><path d="M8-20q-2-14 8-18" stroke="url(#${P}gold)" stroke-width="3" fill="none"/></g>
 ${man(P,86,108,.75,'white','none',1)}${man(P,222,108,.75,'ink','none',-1)}<g font-size="11" font-weight="900" fill="#5a3d22"><text x="70" y="142">臥龍</text><text x="206" y="142">鳳雛</text></g>${star(150,40)}${star(150,70,'#fff3b0')}`));
B('錦囊妙計','諸葛亮給趙雲三個錦囊，遇到困難時打開',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('ground')}"/>
 ${man(P,90,98,1,'white','none',1,`<g transform="translate(22 0)"><path d="M-6-4q6-6 12 0v10h-12z" fill="url(#${P}red)"/><path d="M-6-4h12" stroke="url(#${P}gold)" stroke-width="2"/></g>`)}
 ${man(P,200,98,1,'blue','helm',-1)}
 ${[0,1,2].map(i=>`<g transform="translate(${130+i*20} ${56-i*6})"><path d="M-8-8q8-8 16 0v14q-8 4-16 0z" fill="url(#${P}${['red','green','purple'][i]})"/><path d="M-8-6h16" stroke="url(#${P}gold)" stroke-width="2"/><text x="0" y="5" font-size="7" text-anchor="middle" fill="#fff" font-weight="900">${['一','二','三'][i]}</text></g>`).join('')}
 ${star(120,30)}${star(184,24)}<circle cx="150" cy="46" r="30" fill="url(#${P}glow)"/>`,'sky'));
B('一身是膽','趙雲大開營門，一個人擊退曹軍',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('ground')}"/>
 <path d="M30 116v-44h70v44" fill="${f('wood2')}"/><path d="M50 116v-30h30v30z" fill="#3a2a20"/>${flag(40,72,'漢','url(#'+P+'red)')}
 ${horse(P,140,100,1.1,'white')}${man(P,140,82,.85,'white','helm',1,`<path d="M16 2l30-24" stroke="url(#${P}steel)" stroke-width="3"/><path d="M44-24l6-6" stroke="#c62828" stroke-width="3"/>`)}
 ${[220,244,268].map((x,i)=>soldier(P,x,110+i%2*4,'blue',1)).join('')}<g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".6"><path d="M206 98h12M204 108h14"/></g>
 <g transform="translate(140 40)"><circle r="16" fill="url(#${P}glow)"/><text x="0" y="5" font-size="13" text-anchor="middle" fill="#c62828" font-weight="900">膽</text></g>`,'sky2'));
B('刮骨療毒','華佗替關羽刮骨去毒，關羽一邊下棋一邊談笑',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('wall')}"/><rect y="118" width="300" height="32" fill="${f('wood2')}"/>
 ${table(P,150,100,70)}<g transform="translate(185 96)"><rect x="-18" y="-4" width="36" height="6" fill="#e6c88a"/>${[[-10,-6,'#fff'],[0,-6,'#222'],[8,-6,'#fff'],[-4,-6,'#222']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="${c}" stroke="#555" stroke-width=".5"/>`).join('')}</g>
 ${man(P,120,96,1.1,'green','none',1,`<path d="M-4 -10q4 14 8 0" fill="#2a1e18"/><path d="M-4-16q4 3 8 0" stroke="#a03030" stroke-width="1.4" fill="none"/><path d="M-16 9l-14 6" stroke="url(#${P}skin)" stroke-width="5" stroke-linecap="round"/>`)}
 ${man(P,64,102,.9,'white','bun',1,`<path d="M20 9l10-8" stroke="url(#${P}steel)" stroke-width="2"/>`)}<path d="M96 112l-6 6M92 108l-6 4" stroke="#e57373" stroke-width="1.5"/>
 ${man(P,250,104,.85,'blue','helm',-1,`<path d="M-26-30l-4-6M-20-34v-8" stroke="#d32f2f" stroke-width="2"/>`)}<text x="226" y="42" font-size="10" fill="#c62828" font-weight="900">好痛…</text>`));
B('白帝託孤','劉備在白帝城把兒子託付給諸葛亮',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('sky2')}"/><path d="M0 120l40-60l40 40l50-70l60 80l50-50l60 60v30h-300z" fill="${f('mtn')}"/>
 ${castle(P,180,74,90,46,'白帝','red')}<rect y="120" width="300" height="30" fill="${f('water')}"/>
 <rect x="30" y="98" width="110" height="22" rx="4" fill="${f('wood2')}"/><rect x="28" y="94" width="114" height="6" rx="3" fill="url(#${P}cloth)"/>
 ${man(P,60,94,.8,'yellow','crown',1,`<path d="M18 6l16-6" stroke="url(#${P}skin)" stroke-width="3"/>`)}${man(P,118,96,.9,'white','none',-1)}${man(P,96,104,.55,'yellow','none',1)}
 <g transform="translate(100 46)"><circle r="20" fill="url(#${P}glow)"/></g>`));
B('說曹操曹操就到','才剛提到曹操，他就出現了',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('ground')}"/>
 ${man(P,70,98,.9,'green','cap',1)}${man(P,110,98,.9,'blue','cap',-1)}
 <g transform="translate(90 48)"><rect x="-36" y="-14" width="72" height="22" rx="8" fill="#fff" stroke="#c9a46c"/><text x="0" y="1" font-size="9" text-anchor="middle" fill="#5a3d22" font-weight="900">聽說曹操…</text></g>
 <g opacity=".85"><path d="M180 70q20-20 40 0q20-20 40 0" stroke="#c5b8e8" stroke-width="10" fill="none" stroke-linecap="round"/></g>
 ${man(P,230,98,1.1,'purple','crown',-1,`<path d="M-4-16q4 2 8 0" stroke="#a03030" stroke-width="1.4" fill="none"/>`)}${star(200,50)}${star(264,46)}${star(250,74,'#fff3b0')}
 <g font-size="18" font-weight="900" fill="#c62828"><text x="132" y="80">！</text></g>`,'sky'));
B('割鬚棄袍','曹操被馬超追趕，脫掉紅袍、割掉鬍子逃走',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('ground')}"/>
 ${horse(P,90,100,1,'wood2',-1)}${man(P,92,80,.8,'ink','crown',-1,`<path d="M-4-12l3 3l3-3" stroke="#fff" stroke-width="1"/>`)}
 <g transform="translate(150 106)"><path d="M-14 0q14-14 28 0l-4 10h-20z" fill="url(#${P}red)"/></g><path d="M168 96q4 2 6 8M172 92q4 4 4 10" stroke="#3a2a20" stroke-width="1.6"/>
 ${horse(P,232,100,1,'white',-1)}${man(P,232,80,.8,'leaf','helm',-1,`<path d="M-16 2l-26-22" stroke="url(#${P}steel)" stroke-width="3"/>`)}
 <g stroke="#7a5a3a" stroke-width="2" fill="none" opacity=".6"><path d="M120 92h14M118 102h18M260 92h12"/></g><text x="196" y="44" font-size="10" fill="#c62828" font-weight="900">穿紅袍的是曹操！</text>`,'sky2'));
B('既生瑜何生亮','周瑜嘆道：既生瑜，何生亮！',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('water')}"/>${boat2(P,90,112,1,'red')}${boat2(P,220,112,1,'cloth')}
 ${man(P,90,86,.85,'red','helm',1,`<path d="M-4-16q4-3 8 0" stroke="#a03030" stroke-width="1.4" fill="none"/>`)}${man(P,220,86,.85,'white','none',-1,`<g transform="translate(22 -2)"><path d="M0 0c-8-4-8-14 0-16c8 2 8 12 0 16z" fill="#fff" stroke="#c5d4e8"/></g>`)}
 ${dice(140,60,3)}${dice(170,56,6)}<text x="70" y="44" font-size="10" fill="#c62828" font-weight="900">既生瑜…</text><text x="196" y="40" font-size="10" fill="#2e7d32" font-weight="900">何生亮！</text>`,'sky'));
B('賠了夫人又折兵','周瑜的計策失敗，劉備娶了夫人平安回去',(P,f)=>frame(P,`
 <rect y="116" width="300" height="34" fill="${f('water')}"/>${boat2(P,230,110,1.1,'cloth')}
 ${man(P,214,88,.75,'yellow','crown',1)}${man(P,244,88,.75,'pink','bun',-1)}<path d="M236 70c-4-4-8 0 0 6c8-6 4-10 0-6z" fill="#f06292"/>
 <rect x="0" y="100" width="110" height="16" fill="${f('ground')}"/>${man(P,60,90,.9,'red','helm',1,`<path d="M-6-17q6-4 12 0" stroke="#3a2a20" stroke-width="1.4" fill="none"/>`)}${soldier(P,26,104,'red',1)}${soldier(P,92,106,'red',1)}${sweat(52,66)}
 <g stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"><path d="M140 126q10-4 20 0M180 132q10-4 20 0"/></g>`,'sky'));
B('失街亭','馬謖在山上紮營，街亭失守，諸葛亮揮淚斬馬謖',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="${f('sky2')}"/><path d="M120 120l70-80l70 80z" fill="${f('mtn')}"/>${tent(P,190,60,'red')}
 <rect y="116" width="300" height="34" fill="${f('ground')}"/>${[200,222,246,268].map((x,i)=>soldier(P,x,112+i%2*4,'blue',-1)).join('')}
 ${man(P,70,96,1,'white','none',1,`<path d="M-3-16l-1 5M3-16l1 5" stroke="#7cc4dc" stroke-width="1.5"/>`)}${man(P,118,104,.8,'red','none',1)}
 ${flag(150,116,'街亭','url(#'+P+'red)')}<path d="M152 82l12 8" stroke="#3a2a20" stroke-width="2"/>`));
B('走麥城','關羽大意失荊州，敗走麥城',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="#59607a"/><path d="M0 120l60-40l60 30l70-50l60 40l50-20v60h-300z" fill="#4a5068"/>
 <rect x="200" y="70" width="80" height="50" fill="${f('stone2')}"/><text x="240" y="100" font-size="11" text-anchor="middle" fill="#fff" font-weight="900">麥城</text>
 <rect y="120" width="300" height="30" fill="${f('dirt')}"/>${horse(P,110,104,1,'red',-1)}${man(P,110,84,.85,'green','none',-1,`<path d="M-4-10q4 12 8 0" fill="#2a1e18"/><path d="M-16 2l-18-26" stroke="url(#${P}steel)" stroke-width="3"/>`)}
 ${[30,52].map(x=>soldier(P,x,118,'blue',1)).join('')}${[[70,30],[150,24],[230,36]].map(([x,y])=>`<path d="M${x} ${y}l-2 6" stroke="#cfd8e6"/>`).join('')}`));
B('大意失荊州','關羽輕視東吳，被呂蒙白衣渡江偷襲',(P,f)=>frame(P,`
 <rect y="96" width="300" height="54" fill="${f('water')}"/>${castle(P,190,52,90,44,'荊州','green')}<rect x="180" y="96" width="120" height="8" fill="${f('ground')}"/>
 ${boat2(P,70,118,1,'white')}${boat2(P,140,126,.8,'white')}${man(P,64,100,.65,'white','cap',1)}${man(P,136,112,.55,'white','cap',1)}
 <g transform="translate(236 40)">${flame(P,0,10,.5)}</g><text x="20" y="40" font-size="10" fill="#5a3d22" font-weight="900">白衣渡江</text>
 <g stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"><path d="M20 140q10-4 20 0M200 136q10-4 20 0"/></g>`,'sky'));
B('赤壁之戰','孫劉聯軍用火攻，燒了曹操連在一起的戰船',(P,f)=>frame(P,`
 <rect width="300" height="150" fill="#3a2f4a"/><rect y="90" width="300" height="60" fill="${f('sea')}"/>
 ${[50,120,190,260].map(x=>`${boat2(P,x,100,.9,'cloth')}${flame(P,x-10,96,.9)}`).join('')}${[86,156,226].map(x=>`<path d="M${x} 104h16" stroke="url(#${P}iron)" stroke-width="3" stroke-dasharray="3 2"/>`).join('')}
 <g fill="#9e9e9e" opacity=".4"><circle cx="90" cy="30" r="16"/><circle cx="160" cy="22" r="12"/><circle cx="230" cy="34" r="14"/></g>
 <path d="M10 60q30-8 60 0" stroke="#cfe8f7" stroke-width="2" fill="none"/><text x="14" y="54" font-size="9" fill="#cfe8f7" font-weight="900">東風</text>
 <rect x="0" y="80" width="40" height="10" fill="#8a3b2e" opacity=".8"/><text x="20" y="88" font-size="8" text-anchor="middle" fill="#fff" font-weight="900">赤壁</text>`));
window.SGART=SGA;
window.JIART=ART;
})();
