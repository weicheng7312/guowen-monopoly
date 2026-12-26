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
const frame=(P,inner,bg)=>`<svg viewBox="0 0 300 150" width="100%" role="img" style="display:block;border-radius:12px">${defs(P)}<rect width="300" height="150" fill="url(#${P+(bg||'sky')})"/>${inner}</svg>`;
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

window.JIART=ART;
})();
