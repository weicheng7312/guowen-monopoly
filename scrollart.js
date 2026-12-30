/* ================================================================
   國文大富翁・書卷插圖（全部用 SVG 自己畫）
   SCRART[卡號]() → 200×130 的插圖；背景邊角都有小細節（裂痕、草、石頭、花）
   ================================================================ */
(function(){
const PAL={
 sky:['#cfe9f8','#f3fafd',1],sky2:['#fde9c8','#fff6e6',1],skyN:['#1f2a55','#3d4b86',1],skyS:['#b9c8d8','#eef3f7',1],dusk:['#f7b267','#fde4c2',1],
 wall:['#f6ead2','#e2cca4',1],wall2:['#efe0c2','#d9c093',1],beam:['#c0392b','#8e2a1f',1],gold:['#ffe28a','#d49b16',1],
 wood:['#b07a4a','#7d4f2a',1],wood2:['#c99263','#93633a',1],floor:['#a3713f','#7a4f26',1],
 grass:['#a5d36b','#6fa63c',1],grassN:['#56724e','#2f4a35',1],grass2:['#c2e08f','#93bf5c',1],dirt:['#d9b98a','#b38f5f',1],sand:['#f3dfb0','#dcc28a',1],snow:['#ffffff','#e3edf5',1],
 water:['#8fcbe8','#4f9cc7',1],waterN:['#3c5a8c','#22365e',1],sea:['#6db9e0','#2f7fb5',1],
 mtn:['#a9bba0','#6f8264',1],mtn2:['#cfd8c4','#9fae92',1],mtnB:['#9fb3c8','#6c829c',1],mtnN:['#3a4775','#28325a',1],cliff:['#c98b5e','#8f5a36',1],rock:['#c9bca6','#968671',1],
 leaf:['#7cb342','#4b7a23',1],leaf2:['#9ccc65','#5e8f2f',1],pine:['#4f8a5b','#2e5c3a',1],trunk:['#8d6e63','#5d4037',0],peach:['#ffc4d6','#f48fb1',1],
 robeB:['#6d8fc7','#3f5f96',1],robeR:['#e0685a','#a83a2e',1],robeG:['#7fbf8a','#3f8a52',1],robeBr:['#c9a27a','#8f6a46',1],robeW:['#f7f3ea','#d8d0bf',1],
 robeP:['#a58bd6','#6a4fa3',1],robeK:['#5a5a66','#2e2e36',1],robeY:['#f5d07a','#d1a034',1],robeO:['#f3a35c','#c86a28',1],robeT:['#6fc3c0','#2f8a87',1],
 face:['#fde6d0','#e9b58c',1],hair:['#4a3a32','#1e1814',1],hairW:['#f4f4f6','#c9c9d1',1],
 paper:['#fffaf0','#efe2c6',1],ink:['#555','#1d1b22',1],red:['#ef5350','#b71c1c',1],fire:['#ffe082','#f4511e',1],coin:['#ffe8a0','#d9a21a',1],
 iron:['#9aa3ab','#5f6368',1],dragon:['#5fc48c','#23795a',0],belly:['#ffe9a8','#f2c45a',1],fur:['#ffb74d','#e07a18',1],white:['#ffffff','#e6e6ea',1],lotus:['#ffd1e0','#f06292',1],plum:['#b39ddb','#6a4fa3',1],orange:['#ffcc80','#f57c00',1]};
const LG=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
function defs(P){let s='';for(const k in PAL){const [a,b,v]=PAL[k];s+=LG(P+k,a,b,v);}
  s+=`<radialGradient id="${P}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(255,240,150,.95)"/><stop offset="1" stop-color="rgba(255,240,150,0)"/></radialGradient>`;
  s+=`<radialGradient id="${P}vig" cx=".5" cy=".45" r=".75"><stop offset=".62" stop-color="rgba(60,30,10,0)"/><stop offset="1" stop-color="rgba(60,30,10,.28)"/></radialGradient>`;
  s+=`<radialGradient id="${P}moon" cx=".4" cy=".4" r=".6"><stop offset="0" stop-color="#fffdf0"/><stop offset="1" stop-color="#f6e7a6"/></radialGradient>`;
  return s;}
/* 決定性的亂數（同一張卡每次畫都一樣） */
function rng(seed){let h=seed;return ()=>{h=(h*9301+49297)%233280;return h/233280;};}
/* ---------- 小零件 ---------- */
const U=P=>k=>`url(#${P}${k})`;
const tuft=(x,y,s=1,c='#6fa63c',c2='#8fc35a')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 q1 -9 3 -12 q0 7 1 12z M-2 0 q0 -11 2 -15 q1 9 1 15z M2 0 q2 -8 5 -11 q-2 6 -2 11z" fill="${c}"/><path d="M-4 0 q2 -6 4 -8 q-1 5 -1 8z" fill="${c2}"/></g>`;
const flower=(x,y,s=1,c='#f48fb1')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-6" stroke="#5e8f2f" stroke-width="1"/>${[0,72,144,216,288].map(a=>`<ellipse cx="${(2.2*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(-6+2.2*Math.sin(a*Math.PI/180)).toFixed(1)}" rx="1.8" ry="1.3" fill="${c}"/>`).join('')}<circle cx="0" cy="-6" r="1" fill="#ffd54f"/></g>`;
const stone=(x,y,s=1,c='#b9ab93')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0 q-1 -6 4 -7 q6 -2 9 3 q2 4 -1 4z" fill="${c}"/><path d="M-4 -5 q3 -2 6 0" stroke="rgba(255,255,255,.5)" stroke-width="1" fill="none"/><path d="M-7 0 h12" stroke="rgba(0,0,0,.15)" stroke-width="1"/></g>`;
const crack=(x,y,s=1,r=0,c='rgba(120,90,60,.55)')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="${c}" stroke-width="1" fill="none" stroke-linecap="round"><path d="M0 0 l5 4 l2 6 l6 3 M5 4 l6 -1 M7 10 l-2 5"/></g>`;
const cloud=(x,y,s=1,o=.95)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="4" rx="18" ry="5.5" fill="#fff"/><circle cx="-7" cy="0" r="6.5" fill="#fff"/><circle cx="3" cy="-2.5" r="8.5" fill="#fff"/><circle cx="12" cy="1.5" r="5.5" fill="#fff"/><ellipse cx="0" cy="7" rx="16" ry="2.4" fill="rgba(170,200,225,.45)"/></g>`;
const bird=(x,y,s=1,c='#4a4a5a')=>`<path d="M${x-4*s} ${y} q${2*s} ${-3*s} ${4*s} 0 q${2*s} ${-3*s} ${4*s} 0" stroke="${c}" stroke-width="${1.2*s}" fill="none" stroke-linecap="round"/>`;
const pine=(P,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-1.6" y="-4" width="3.2" height="8" fill="${U(P)('trunk')}"/><path d="M0 -30 l9 12 h-5 l8 10 h-6 l7 9 h-26 l7 -9 h-6 l8 -10 h-5z" fill="${U(P)('pine')}"/><path d="M0 -30 l-4 6 M-2 -16 l-5 6" stroke="rgba(255,255,255,.2)" stroke-width="1.2"/></g>`;
const tree=(P,x,y,s=1,col='leaf')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0 l1 -16 h2 l1 16z" fill="${U(P)('trunk')}"/><circle cx="0" cy="-22" r="10" fill="${U(P)(col)}"/><circle cx="-8" cy="-16" r="7" fill="${U(P)(col)}"/><circle cx="8" cy="-16" r="7" fill="${U(P)(col)}"/><circle cx="-3" cy="-26" r="4" fill="rgba(255,255,255,.18)"/></g>`;
const bamboo=(x,y,h=40,c='#6fa63c')=>`<g><path d="M${x} ${y} v${-h}" stroke="${c}" stroke-width="2.6"/>${Array.from({length:Math.floor(h/10)},(_,i)=>`<path d="M${x-1.6} ${y-8-i*10} h3.2" stroke="#4b7a23" stroke-width="1"/><path d="M${x} ${y-8-i*10} q6 -3 9 -1 q-5 1 -9 1z" fill="#7cb342"/>`).join('')}</g>`;
const reeds=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#8a7a3a" stroke-width="1.1" fill="none"><path d="M0 0 q1 -14 -2 -22 M3 0 q0 -12 3 -18 M-3 0 q-2 -10 -6 -14"/><ellipse cx="-2" cy="-23" rx="1.3" ry="3.5" fill="#7a5a2a" stroke="none"/><ellipse cx="6" cy="-19" rx="1.2" ry="3.2" fill="#7a5a2a" stroke="none"/></g>`;
const lantern=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -8 v4" stroke="#5a3d22" stroke-width="1"/><ellipse cx="0" cy="2" rx="5" ry="6" fill="#e53935"/><path d="M-5 2 h10 M0 -4 v12" stroke="#ffcc80" stroke-width=".6"/><rect x="-2.5" y="-5" width="5" height="2" fill="#d4a017"/><rect x="-2.5" y="7" width="5" height="2" fill="#d4a017"/><path d="M0 9 v4" stroke="#d4a017" stroke-width="1"/></g>`;
const coin=(P,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="5" fill="${U(P)('coin')}" stroke="#b8860b" stroke-width=".8"/><rect x="-1.6" y="-1.6" width="3.2" height="3.2" fill="#b8860b"/><circle r="3.6" fill="none" stroke="rgba(255,255,255,.5)" stroke-width=".6"/></g>`;
const sparkle=(x,y,s=1,c='#ffcf3a')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 l1.4 3.6 l3.6 1.4 l-3.6 1.4 l-1.4 3.6 l-1.4 -3.6 l-3.6 -1.4 l3.6 -1.4z" fill="${c}"/>`;
const moon=(P,x,y,r=9,crescent)=>crescent?`<g><circle cx="${x}" cy="${y}" r="${r}" fill="${U(P)('moon')}"/><circle cx="${x+r*.45}" cy="${y-r*.25}" r="${r*.85}" fill="${U(P)('skyN')}"/></g>`:`<g><circle cx="${x}" cy="${y}" r="${r*1.8}" fill="rgba(255,248,210,.18)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${U(P)('moon')}"/><circle cx="${x-r*.3}" cy="${y+r*.2}" r="${r*.18}" fill="rgba(200,180,110,.35)"/><circle cx="${x+r*.3}" cy="${y-r*.3}" r="${r*.12}" fill="rgba(200,180,110,.35)"/></g>`;
const stars=(R,n,yMax=60)=>Array.from({length:n},()=>`<circle cx="${(R()*200).toFixed(1)}" cy="${(R()*yMax).toFixed(1)}" r="${(0.4+R()*0.8).toFixed(2)}" fill="#fff" opacity="${(0.5+R()*0.5).toFixed(2)}"/>`).join('');
const ripple=(x,y,w=10,c='rgba(255,255,255,.55)')=>`<path d="M${x-w} ${y} q${w/2} -2 ${w} 0 q${w/2} 2 ${w} 0" stroke="${c}" stroke-width="1" fill="none"/>`;
/* ---------- 背景 ---------- */
function ridge(R,base,amp,n){let d=`M0 ${base}`;for(let i=0;i<=n;i++){const x=i*200/n;d+=` Q${(x-100/n).toFixed(1)} ${(base-amp*(0.4+R())).toFixed(1)} ${x.toFixed(1)} ${(base-amp*0.25*R()).toFixed(1)}`;}return d+' V130 H0z';}
/* 戶外：天空＋遠山＋地面，邊角有草、石頭、小花 */
function land(P,R,o={}){const u=U(P),sky=o.sky||'sky',gy=o.gy||100;let s=`<rect width="200" height="130" fill="${u(sky)}"/>`;
  if(o.sun)s+=`<circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="16" fill="rgba(255,236,150,.35)"/><circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="9" fill="#ffd54f"/>`;
  if(o.moon)s+=moon(P,o.moon[0],o.moon[1],o.moon[2]||9,o.moon[3]);
  if(sky==='skyN')s+=stars(R,26,o.moon?55:70);
  if(o.clouds!==false&&sky!=='skyN')for(let i=0;i<(o.clouds||2);i++)s+=cloud(20+R()*160,12+R()*22,.55+R()*.35,.9);
  if(o.far!==false)s+=`<path d="${ridge(R,gy-14,o.amp||26,4)}" fill="${u(o.farc||(sky==='skyN'?'mtnN':'mtn2'))}" opacity=".9"/>`;
  if(o.near!==false)s+=`<path d="${ridge(R,gy-2,o.amp2||12,6)}" fill="${u(o.nearc||(sky==='skyN'?'mtnN':'mtn'))}" opacity="${sky==='skyN'?.9:.75}"/>`;
  s+=`<path d="M0 ${gy} Q50 ${gy-4} 100 ${gy} T200 ${gy-2} V130 H0z" fill="${u(o.ground||(sky==='skyN'?'grassN':'grass'))}"/>`;
  s+=`<path d="M0 ${gy+6} Q60 ${gy+2} 120 ${gy+8} T200 ${gy+6}" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>`;
  return s;}
/* 邊角細節：左右下角草叢、石頭、小花；上角樹枝或裂痕 */
function corners(P,R,o={}){const g=o.ground==='snow';let s='';
  const gc=g?'#c9d6df':'#5e9a32',gc2=g?'#e6eef4':'#8fc35a';
  s+=tuft(6,128,1.2,gc,gc2)+tuft(14,129,.9,gc,gc2)+tuft(190,128,1.1,gc,gc2)+tuft(197,129,.8,gc,gc2);
  s+=stone(24,129,.9,g?'#cfd8df':'#b9ab93')+stone(178,129,.7,g?'#cfd8df':'#a89a82');
  if(!g&&o.flowers!==false)s+=flower(32,128,.9,o.fc||'#f48fb1')+flower(170,128,.8,'#ffd54f')+flower(186,126,.7,'#fff');
  if(o.branch)s+=`<g transform="translate(${o.branch==='r'?200:0} 0) scale(${o.branch==='r'?-1:1} 1)"><path d="M-2 6 q20 2 34 12" stroke="${U(P)('trunk')}" stroke-width="2.4" fill="none"/>${[[10,7],[18,9],[26,13],[33,17]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y+3}" rx="4" ry="2" transform="rotate(${20+i*8} ${x} ${y+3})" fill="${o.bc||'#7cb342'}"/>`).join('')}</g>`;
  return s;}
/* 室內／牆面：上方橫樑、下方地板，牆角有裂痕、青苔、小草 */
function wall(P,R,o={}){const u=U(P);let s=`<rect width="200" height="130" fill="${u(o.wc||'wall')}"/>`;
  s+=`<rect width="200" height="9" fill="${u(o.beam||'beam')}"/><rect y="9" width="200" height="2.5" fill="#d4a017"/>`;
  for(let i=0;i<8;i++)s+=`<circle cx="${(R()*200).toFixed(1)}" cy="${(16+R()*90).toFixed(1)}" r="${(0.6+R()*1.2).toFixed(1)}" fill="rgba(150,110,60,.18)"/>`;
  s+=crack(4,14,1.1,10)+crack(196,18,1,100)+crack(8,96,.9,-60);
  s+=`<path d="M0 104 q6 -3 12 0 q5 -4 10 1 V${o.fy||116} H0z" fill="rgba(110,150,70,.35)"/>`;
  s+=`<rect y="${o.fy||116}" width="200" height="${130-(o.fy||116)}" fill="${u('floor')}"/><rect y="${o.fy||116}" width="200" height="2" fill="#5a3818"/>`;
  for(let x=18;x<200;x+=34)s+=`<path d="M${x} ${(o.fy||116)+2} v${128-(o.fy||116)}" stroke="rgba(0,0,0,.15)" stroke-width="1"/>`;
  s+=tuft(5,(o.fy||116)+1,.9,'#6fa63c','#9ccc65')+tuft(195,(o.fy||116)+1,.8,'#6fa63c','#9ccc65');
  return s;}
/* 水面 */
function water(P,R,y,o={}){const u=U(P);let s=`<path d="M0 ${y} Q50 ${y-2} 100 ${y} T200 ${y} V130 H0z" fill="${u(o.c||'water')}"/>`;
  for(let i=0;i<9;i++)s+=ripple(10+R()*180,y+6+R()*(124-y),4+R()*6,o.c==='waterN'?'rgba(255,255,255,.3)':'rgba(255,255,255,.55)');
  return s;}
/* ---------- 人物 ---------- */
/* x,y＝腳底中心；o.robe 袍色、o.hat 帽、o.dir 方向、o.arm 手勢、o.hold 拿的東西 */
function man(P,x,y,s=1,o={}){const u=U(P),dir=o.dir||1,rb=u(o.robe||'robeB'),hc=o.old?u('hairW'):u('hair');let h='',ex='';
  const hat=o.hat||'cap';
  if(hat==='cap')h=`<path d="M-9 -61 q9 -10 18 0z" fill="#1d1b22"/><rect x="-3" y="-73" width="6" height="7" rx="2" fill="#1d1b22"/>`;
  else if(hat==='scholar')h=`<path d="M-11 -60 l2 -12 q9 -4 18 0 l2 12 q-11 -4 -22 0z" fill="#2a2a38"/><path d="M-11 -60 q-6 2 -8 8 M11 -60 q6 2 8 8" stroke="#2a2a38" stroke-width="2" fill="none"/>`;
  else if(hat==='bun')h=`<circle cx="0" cy="-63" r="5.5" fill="${hc}"/><path d="M-6 -63 l12 -3" stroke="#d4a017" stroke-width="1.6"/>`;
  else if(hat==='lady')h=`<ellipse cx="0" cy="-63" rx="9" ry="6" fill="${hc}"/><path d="M5 -65 l9 -5" stroke="#d4a017" stroke-width="1.4"/><circle cx="14" cy="-70" r="1.8" fill="#e91e63"/>${flower(-8,-58,.8,'#f06292')}`;
  else if(hat==='helm')h=`<path d="M-11 -59 q11 -16 22 0v4h-22z" fill="${u('iron')}"/><path d="M0 -60 v-7" stroke="#b71c1c" stroke-width="3"/><circle cx="0" cy="-68" r="2.5" fill="#b71c1c"/>`;
  else if(hat==='crown')h=`<path d="M-9 -60 l-2 -11 l6 5 l5 -8 l5 8 l6 -5 l-2 11z" fill="${u('gold')}" stroke="#a07610" stroke-width=".8"/>`;
  else if(hat==='straw')h=`<path d="M-17 -58 q17 -16 34 0 q-17 -4 -34 0z" fill="#d9b25c"/><path d="M-17 -58 q17 -3 34 0" stroke="#a87e2a" stroke-width="1" fill="none"/>`;
  else if(hat==='laurel')h=`<path d="M-11 -60 q11 -8 22 0" stroke="#5e8f2f" stroke-width="3" fill="none"/>${[-9,-5,0,5,9].map(a=>`<ellipse cx="${a}" cy="${-63+Math.abs(a)*.25}" rx="2" ry="1.2" fill="#7cb342"/>`).join('')}`;
  else if(hat==='hood')h=`<path d="M-12 -50 q-2 -22 12 -24 q14 2 12 24 q-4 -14 -12 -14 t-12 14z" fill="${o.hc||'#6d4c41'}"/>`;
  else if(hat==='feather')h=`<path d="M-10 -61 q10 -9 20 0z" fill="#f7f3ea"/><path d="M-10 -61 h20" stroke="#2a2a38" stroke-width="1.5"/>`;
  else if(hat==='topknot')h=`<circle cx="0" cy="-63" r="4.5" fill="${hc}"/>`;
  const bald=hat==='bald';
  /* 手勢 */
  const arm=o.arm||'down';let A='';
  const sl=(d,w=7)=>`<path d="${d}" stroke="${rb}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const hand=(hx,hy)=>`<circle cx="${hx}" cy="${hy}" r="3.4" fill="${u('face')}"/>`;
  const H={down:[[9,-36,'q8 6 10 18',19,-12],[-9,-36,'q-8 6 -9 18',-18,-12]],
    fwd:[[9,-36,'q12 2 18 6',27,-30],[-9,-36,'q-8 6 -9 18',-18,-12]],
    up:[[9,-36,'q8 -10 8 -22',17,-58],[-9,-36,'q-8 6 -9 18',-18,-12]],
    both:[[9,-36,'q8 -10 10 -22',19,-58],[-9,-36,'q-8 -10 -10 -22',-19,-58]],
    hold:[[9,-36,'q6 8 0 14',9,-22],[-9,-36,'q-6 8 0 14',-9,-22]],
    wave:[[9,-36,'q10 -6 14 -18',23,-54],[-9,-36,'q-8 6 -9 18',-18,-12]],
    runA:[[9,-36,'q11 3 12 -7',21,-43],[-9,-36,'q-8 4 -14 10',-23,-26]],
    runB:[[9,-36,'q9 5 14 10',23,-26],[-9,-36,'q-11 3 -12 -7',-21,-43]]}[arm]||[];
  H.forEach(([sx,sy,q,hx,hy])=>{A+=sl(`M${sx} ${sy} ${q}`)+hand(hx,hy);});
  const handPos=(H[0]||[0,0,0,0,0]).slice(3);
  /* 拿的東西（畫在右手） */
  let hold='';const [hx,hy]=handPos;
  if(o.hold==='brush')hold=`<path d="M${hx} ${hy} l7 -10" stroke="#6b4020" stroke-width="2" stroke-linecap="round"/><path d="M${hx+7} ${hy-10} l2 -4 l1 3z" fill="#1d1b22"/>`;
  else if(o.hold==='scroll')hold=`<g transform="translate(${hx+4} ${hy-4})"><rect x="-3" y="-9" width="8" height="16" rx="1" fill="${u('paper')}" stroke="#a07a4a" stroke-width=".8"/><rect x="-4" y="-10" width="10" height="2.4" rx="1" fill="#8d6e63"/><rect x="-4" y="6" width="10" height="2.4" rx="1" fill="#8d6e63"/><path d="M-1 -5 h4 M-1 -2 h4 M-1 1 h4" stroke="#555" stroke-width=".6"/></g>`;
  else if(o.hold==='cup')hold=`<g transform="translate(${hx+3} ${hy-2})"><path d="M-3 -3 h7 l-1 6 h-5z" fill="#e8e1cf" stroke="#9a8a6a" stroke-width=".6"/></g>`;
  else if(o.hold==='fan')hold=`<g transform="translate(${hx+3} ${hy-6})"><path d="M0 6 l-8 -14 q8 -6 16 0z" fill="#f7f3ea" stroke="#9a9a9a" stroke-width=".7"/><path d="M0 6 l-4 -13 M0 6 l0 -14 M0 6 l4 -13" stroke="#cfcfcf" stroke-width=".6"/></g>`;
  else if(o.hold==='staff')hold=`<path d="M${hx} ${hy-22} v44" stroke="#8d6e63" stroke-width="2.4" stroke-linecap="round"/>`;
  else if(o.hold==='sword')hold=`<path d="M${hx} ${hy} l12 -18" stroke="${u('iron')}" stroke-width="2.4" stroke-linecap="round"/><path d="M${hx-2} ${hy-2} l5 3" stroke="#d4a017" stroke-width="2"/>`;
  else if(o.hold==='hoe')hold=`<path d="M${hx} ${hy} l-6 30" stroke="#8d6e63" stroke-width="2.2"/><path d="M${hx-6} ${hy+30} l-7 -2 l1 4z" fill="${u('iron')}"/>`;
  else if(o.hold==='cup2')hold=`<g transform="translate(${hx+2} ${hy-3})"><ellipse cx="0" cy="0" rx="4" ry="2" fill="#d7a64a"/><path d="M-4 0 q4 6 8 0" fill="#c48a2a"/></g>`;
  const beard=o.beard?`<path d="M-4 -46 q4 ${o.beard==='long'?14:7} 8 0z" fill="${o.old?'#e8e8ee':'#4a4038'}"/>`:'';
  const LG={bow:[['M-4 -11 L-15 -1',-16,-1,0],['M4 -11 Q12 -9 14 -1',16,-1,0]],
    run:[['M-4 -11 Q-10 -5 -18 -7',-20,-7,-25],['M4 -11 Q15 -13 12 -4',14,-3,0]],
    run2:[['M-4 -11 Q-6 -3 -14 -9',-16,-10,-35],['M4 -11 Q12 -6 16 -1',18,-1,0]]}[o.legs];
  const legs=LG?LG.map(([d,fx,fy,r])=>`<path d="${d}" stroke="#4a3f4f" stroke-width="5.5" stroke-linecap="round" fill="none"/><ellipse cx="${fx}" cy="${fy}" rx="4" ry="2.2" fill="#2a2228" transform="rotate(${r} ${fx} ${fy})"/>`).join(''):'';
  const skirt=LG?`${legs}<path d="M-13 -9 l3 -29 q10 -6 20 0 l3 29z" fill="${rb}"/>`:o.lady?`<path d="M-16 0 l5 -38 q11 -7 22 0 l5 38z" fill="${rb}"/>`:`<path d="M-14 0 l4 -38 q10 -6 20 0 l4 38z" fill="${rb}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})">
   <ellipse cx="0" cy="1" rx="${LG?18:13}" ry="2.6" fill="rgba(0,0,0,.16)"/><g transform="rotate(${o.lean||0} 0 -6)">${skirt}${LG?'':'<path d="M-14 0 h28" stroke="rgba(0,0,0,.25)" stroke-width="2"/>'}
   <path d="M-3 -38 l3 10 l3 -10" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.8"/>${o.belt?`<rect x="-11" y="-24" width="22" height="3" fill="${o.belt}"/>`:''}
   ${A}${hold}
   <circle cx="0" cy="-50" r="11" fill="${u('face')}"/>
   ${bald?'':`<path d="M-11 -52 q2 -12 11 -12 q9 0 11 12 q-6 -6 -11 -6 t-11 6z" fill="${hc}"/>`}${o.lady?`<path d="M-11 -50 q-2 10 -1 14 M11 -50 q2 10 1 14" stroke="${hc}" stroke-width="3"/>`:''}
   <circle cx="4" cy="-50" r="1.4" fill="#3a2a20"/><circle cx="-3" cy="-50" r="1.4" fill="#3a2a20"/>
   ${o.mood==='sad'?'<path d="M-1 -43 q2 -1.5 4 0" stroke="#a05a3a" stroke-width="1.2" fill="none"/>':o.mood==='o'?'<ellipse cx="1" cy="-43" rx="1.6" ry="2" fill="#a05a3a"/>':'<path d="M-1 -44 q2 1.8 4 0" stroke="#a05a3a" stroke-width="1.2" fill="none"/>'}
   <circle cx="7" cy="-45" r="2" fill="rgba(240,120,120,.35)"/>${beard}${h}${o.extra||''}</g></g>`;}
const kid=(P,x,y,s=.75,o={})=>man(P,x,y,s,{hat:'topknot',...o});
/* ---------- 動物 ---------- */
function tiger(P,x,y,s=1,dir=1){const u=U(P);return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="0" cy="2" rx="20" ry="3" fill="rgba(0,0,0,.15)"/>
 <path d="M-20 -12 q-10 -4 -14 -14" stroke="${u('fur')}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse cx="-2" cy="-12" rx="20" ry="10" fill="${u('fur')}"/><path d="M-12 -20 l3 8 M-4 -22 l2 9 M4 -21 l1 8 M-16 -16 l4 5" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>
 <path d="M-16 -4 v6 M-8 -4 v6 M6 -4 v6 M12 -4 v6" stroke="${u('fur')}" stroke-width="5" stroke-linecap="round"/>
 <circle cx="18" cy="-18" r="10" fill="${u('fur')}"/><circle cx="12" cy="-27" r="3.2" fill="${u('fur')}"/><circle cx="23" cy="-27" r="3.2" fill="${u('fur')}"/>
 <ellipse cx="21" cy="-14" rx="5.5" ry="4" fill="#fff3e0"/><circle cx="15" cy="-20" r="1.3" fill="#222"/><circle cx="22" cy="-20" r="1.3" fill="#222"/><path d="M19 -15 l2 1.5 l2 -1.5" stroke="#222" stroke-width="1" fill="none"/>
 <path d="M14 -25 l2 3 M18 -27 v3" stroke="#3a2a20" stroke-width="1.3"/></g>`;}
function tigerS(P,x,y,s=1,dir=1){const u=U(P),dk='#3a2a20',far='#d9822b';return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="2" cy="1" rx="30" ry="3.2" fill="rgba(0,0,0,.15)"/>
 <path d="M-26 -20 q-12 -2 -15 -13 q-2 -7 3 -10" stroke="${u('fur')}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M-37 -26 l4 -2 M-39 -33 l4 -1 M-36 -41 l3 2" stroke="${dk}" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M-14 -14 L-8 -1 M16 -14 L22 -1" stroke="${far}" stroke-width="6.5" stroke-linecap="round"/><ellipse cx="-7" cy="-.5" rx="3.6" ry="2" fill="${far}"/><ellipse cx="23" cy="-.5" rx="3.6" ry="2" fill="${far}"/>
 <path d="M-27 -16 q-1 -14 18 -14 h18 q16 0 19 10 q2 9 -6 11 h-38 q-11 0 -11 -7z" fill="${u('fur')}"/>
 <path d="M-20 -7 q16 5 34 0" stroke="#fff3e0" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M-20 -14 q-6 6 -5 13 M8 -13 q-1 7 -3 13" stroke="${u('fur')}" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="-25" cy="-.5" rx="4" ry="2.2" fill="${u('fur')}"/><ellipse cx="5" cy="-.5" rx="4" ry="2.2" fill="${u('fur')}"/>
 <path d="M-20 -29 q3 6 0 11 M-11 -30 q3 7 0 13 M-2 -30 q3 7 0 13 M7 -30 q3 7 0 12 M-25 -24 q4 3 3 7" stroke="${dk}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
 <path d="M14 -26 q6 -6 12 -4 l2 12 q-8 3 -14 0z" fill="${u('fur')}"/>
 <circle cx="31" cy="-29" r="10.5" fill="${u('fur')}"/><circle cx="25" cy="-38" r="3.6" fill="${u('fur')}"/><circle cx="25" cy="-38" r="1.6" fill="#f2a9a0"/><circle cx="33" cy="-39" r="3.4" fill="${u('fur')}"/><circle cx="33" cy="-39" r="1.5" fill="#f2a9a0"/>
 <ellipse cx="38" cy="-24" rx="6.5" ry="4.6" fill="#fff3e0"/><path d="M42 -28 l3 1 l-1.5 2.4z" fill="#3a2a20"/><path d="M41 -23 q2 2 4 0" stroke="#3a2a20" stroke-width=".9" fill="none"/>
 <circle cx="34" cy="-31" r="2.1" fill="#2a2a20"/><circle cx="34.6" cy="-31.7" r=".7" fill="#fff"/>
 <path d="M27 -36 l5 0 M27 -33.5 l4 0 M28.5 -38 v4.5" stroke="${dk}" stroke-width="1.2" stroke-linecap="round"/><path d="M22 -28 l4 1 M22 -24 l4 0" stroke="${dk}" stroke-width="1.4" stroke-linecap="round"/>
 <path d="M38 -22 l7 1 M38 -21 l6 3" stroke="#fff" stroke-width=".6"/></g>`;}
function rabbit(P,x,y,s=1,dir=1,dazed){return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="0" cy="1" rx="9" ry="2" fill="rgba(0,0,0,.15)"/>
 <ellipse cx="0" cy="-6" rx="9" ry="7" fill="#fafafa"/><circle cx="-8" cy="-8" r="3" fill="#fff"/><circle cx="7" cy="-13" r="6" fill="#fafafa"/>
 <ellipse cx="5" cy="-24" rx="2" ry="7" fill="#fafafa"/><ellipse cx="9" cy="-23" rx="2" ry="7" transform="rotate(14 9 -23)" fill="#fafafa"/><ellipse cx="5" cy="-24" rx=".9" ry="5" fill="#f8bbd0"/>
 ${dazed?'<path d="M8 -15 l2 2 m0 -2 l-2 2" stroke="#333" stroke-width="1"/>':'<circle cx="9" cy="-14" r="1.1" fill="#333"/>'}<circle cx="12.5" cy="-12" r=".9" fill="#f48fb1"/></g>`;}
function sheep(P,x,y,s=1,dir=1){return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="0" cy="1" rx="11" ry="2" fill="rgba(0,0,0,.15)"/><path d="M-6 -4 v5 M6 -4 v5" stroke="#5a4a40" stroke-width="2.4"/>
 ${[[-7,-10],[-1,-13],[5,-11],[-4,-7],[3,-6],[8,-8]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5" fill="#fffaf0"/>`).join('')}<ellipse cx="12" cy="-12" rx="4.5" ry="5" fill="#5a4a40"/><circle cx="13.5" cy="-13" r=".9" fill="#fff"/><ellipse cx="9" cy="-15" rx="2.6" ry="1.4" fill="#5a4a40"/></g>`;}
function horse(P,x,y,s=1,dir=1,c='#8d5a3a',mane='#3a2a20'){return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="0" cy="1" rx="22" ry="3" fill="rgba(0,0,0,.15)"/>
 <path d="M-14 -14 l-3 15 M-8 -14 l1 15 M10 -14 l-2 15 M16 -14 l3 15" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="0" cy="-18" rx="20" ry="9" fill="${c}"/><path d="M-19 -20 q-10 2 -12 12" stroke="${mane}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path d="M14 -22 l8 -16 q6 -4 10 2 l2 8 q-2 3 -6 2 l-4 -3 l-4 9z" fill="${c}"/><path d="M15 -24 l7 -14" stroke="${mane}" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="-34" r="1.2" fill="#222"/><path d="M24 -40 l1 -4 l2 3" fill="${c}"/></g>`;}
function crane(x,y,s=1,dir=1){return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><path d="M-12 0 q4 -8 12 -6 q8 -6 16 -2 l6 -6 l1 2 l-6 6 q-2 6 -10 8 q-10 2 -19 -2z" fill="#fff" stroke="#9aa" stroke-width=".5"/><path d="M-2 -4 q8 -12 22 -10 q-10 4 -14 12z" fill="#fafafa"/><path d="M22 -14 l4 -1" stroke="#222" stroke-width="1.2"/><circle cx="21" cy="-15" r="1.6" fill="#e53935"/><path d="M-12 0 l-4 2" stroke="#222" stroke-width="2"/></g>`;}
function fish(x,y,s=1,c='#ff8a65',dir=1){return `<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><path d="M-8 0 q8 -8 16 0 q-8 8 -16 0z" fill="${c}"/><path d="M-8 0 l-6 -5 v10z" fill="${c}"/><circle cx="4" cy="-1" r="1" fill="#222"/></g>`;}
function boat(P,x,y,s=1,o={}){const u=U(P);return `<g transform="translate(${x} ${y}) scale(${s*(o.dir||1)} ${s})"><path d="M-28 -6 q28 14 56 0 l-4 6 q-24 8 -48 0z" fill="${u('wood')}"/><path d="M-28 -6 q28 10 56 0" stroke="#5a3818" stroke-width="1.2" fill="none"/>${o.roof?`<path d="M-10 -8 q10 -12 20 0z" fill="#8d6e63"/><path d="M-10 -8 h20" stroke="#5d4037" stroke-width="1.5"/>`:''}${o.oar?`<path d="M18 -4 l14 14" stroke="#8d6e63" stroke-width="2"/>`:''}</g>`;}
function house(P,x,y,s=1,o={}){const u=U(P);return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-18" width="32" height="18" fill="${u(o.wall||'wall')}" stroke="#a08060" stroke-width=".6"/><path d="M-21 -17 l21 -12 l21 12z" fill="${o.thatch?'#c9a25a':'#5d4037'}"/>${o.thatch?'<path d="M-18 -17 l18 -10 M18 -17 l-18 -10" stroke="#a07a2a" stroke-width=".7"/>':'<path d="M-21 -17 h42" stroke="#3e2723" stroke-width="1.4"/>'}<rect x="-4" y="-11" width="8" height="11" fill="${u('wood')}"/><rect x="-13" y="-13" width="6" height="5" fill="#fff3c4" stroke="#8d6e63" stroke-width=".6"/><rect x="7" y="-13" width="6" height="5" fill="#fff3c4" stroke="#8d6e63" stroke-width=".6"/></g>`;}
function pavilion(P,x,y,s=1){const u=U(P);return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-3" width="40" height="3" fill="#b0a08a"/><path d="M-15 -3 v-18 M15 -3 v-18 M-6 -3 v-18 M6 -3 v-18" stroke="${u('beam')}" stroke-width="2.6"/><path d="M-26 -21 q26 -6 52 0 q-4 -4 -8 -5 l-18 -9 l-18 9 q-4 1 -8 5z" fill="#4e5a63"/><path d="M-26 -21 q-3 -3 -4 -6 M26 -21 q3 -3 4 -6" stroke="#4e5a63" stroke-width="2" fill="none"/><circle cx="0" cy="-36" r="2" fill="#d4a017"/><path d="M-18 -10 h36" stroke="#8e2a1f" stroke-width="1.2"/></g>`;}
function willow(P,x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 q-2 -20 2 -36" stroke="#6d4c41" stroke-width="3.5" fill="none"/>${Array.from({length:9},(_,i)=>{const a=-24+i*6;return `<path d="M${a*.4} -36 q${a*.6} 6 ${a*.7} 30" stroke="#8bc34a" stroke-width="1.4" fill="none"/>`;}).join('')}<ellipse cx="0" cy="-38" rx="14" ry="6" fill="#9ccc65"/></g>`;}
function vig(P){return `<rect width="200" height="130" fill="url(#${P}vig)" pointer-events="none"/>`;}
function svg(id,body){return `<svg viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"><defs>${defs('a'+id)}</defs>${body}${vig('a'+id)}</svg>`;}
/* 標籤小牌 */
const tag=(x,y,t,c='#8e2a1f',fs=7)=>`<g transform="translate(${x} ${y})"><rect x="${-t.length*fs*.55-3}" y="-${fs+2}" width="${t.length*fs*1.1+6}" height="${fs+5}" rx="2" fill="#fff8e6" stroke="${c}" stroke-width=".8"/><text x="0" y="0" font-size="${fs}" text-anchor="middle" fill="${c}" font-weight="900" font-family="serif">${t}</text></g>`;

const A={};
window.__SAH={PAL,U,tuft,flower,stone,crack,cloud,bird,pine,tree,bamboo,reeds,lantern,coin,sparkle,moon,stars,ripple,land,corners,wall,water,man,kid,tiger,tigerS,rabbit,sheep,horse,crane,fish,boat,house,pavilion,willow,svg,rng,tag,A};
window.SCRART=A;
})();
(function(){const {PAL,U,tuft,flower,stone,crack,cloud,bird,pine,tree,bamboo,reeds,lantern,coin,sparkle,moon,stars,ripple,land,corners,wall,water,man,kid,tiger,tigerS,rabbit,sheep,horse,crane,fish,boat,house,pavilion,willow,svg,rng,tag,A}=window.__SAH;
/* ---------- 01～15 成語卡 ---------- */
A['01']=()=>{const P='a01',u=U(P),R=rng(11);return svg('01',land(P,R,{clouds:0,gy:102})
 +`<path d="M0 0 h110 v44 q-40 10 -110 0z" fill="rgba(90,100,130,.55)"/><g fill="#7d8aa8"><ellipse cx="30" cy="18" rx="26" ry="10"/><ellipse cx="62" cy="14" rx="22" ry="10"/><ellipse cx="92" cy="20" rx="20" ry="8"/></g>`
 +`<path d="M58 26 l-6 12 h5 l-5 12" stroke="#ffd54f" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`
 +Array.from({length:10},(_,i)=>`<path d="M${10+i*10} ${30+(i%3)*4} l-3 7" stroke="#9fb8d8" stroke-width="1"/>`).join('')
 +`<circle cx="168" cy="26" r="13" fill="#ffd54f"/><circle cx="168" cy="26" r="20" fill="rgba(255,213,79,.25)"/>`
 +`<g fill="none" stroke-width="3" opacity=".75"><path d="M100 98 q50 -80 100 -10" stroke="#ef5350"/><path d="M104 98 q46 -74 96 -6" stroke="#ffb74d"/><path d="M108 98 q42 -68 92 -2" stroke="#fff176"/><path d="M112 98 q38 -62 88 2" stroke="#81c784"/><path d="M116 98 q34 -56 84 6" stroke="#64b5f6"/></g>`
 +`<g transform="translate(78 108)"><path d="M-14 0 q-2 -18 14 -20 q16 2 14 20z" fill="#c78a5a"/><path d="M-14 -4 l6 -8 l4 6 l6 -10 l5 9" stroke="#7a4a2a" stroke-width="1.2" fill="none"/><path d="M-6 -20 l-4 -6 M4 -20 l5 -5" stroke="#7a4a2a" stroke-width="1.2"/></g>`
 +[[66,110],[72,114],[86,113],[93,109],[60,115],[99,114],[80,117]].map(([x,y],i)=>coin(P,x,y,.85)).join('')+sparkle(64,96,.8)+sparkle(96,94,.7)
 +man(P,128,116,.78,{robe:'robeG',arm:'both',hat:'cap',mood:'o'})+corners(P,R,{}));};
A['02']=()=>{const P='a02',u=U(P),R=rng(22);return svg('02',land(P,R,{sky:'skyS',clouds:1,ground:'snow',farc:'white',nearc:'snow',gy:100})
 +Array.from({length:40},()=>`<circle cx="${(R()*200).toFixed(1)}" cy="${(R()*100).toFixed(1)}" r="${(0.6+R()*1.1).toFixed(1)}" fill="#fff"/>`).join('')
 +`<g transform="translate(150 104)">${house(P,0,0,1.25,{thatch:1})}</g><path d="M124 82 q26 -16 52 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`
 +man(P,156,114,.66,{robe:'robeBr',old:1,hat:'none',arm:'hold',mood:'sad',beard:1})
 +man(P,96,116,.78,{robe:'robeR',hat:'straw',arm:'fwd'})
 +`<g transform="translate(122 92)"><path d="M-9 -2 h18 l-3 12 h-12z" fill="#8d6e63"/><path d="M-9 -2 q9 -8 18 0" stroke="#6d4c41" stroke-width="1.5" fill="none"/>${[[-4,-4],[1,-5],[5,-3],[-1,-2]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.6" fill="#3a2a20"/><circle cx="${a}" cy="${b}" r="1.3" fill="#ff7043"/>`).join('')}</g><circle cx="122" cy="88" r="11" fill="url(#${P}glow)"/>`
 +`<path d="M110 80 q2 -5 -1 -9 M118 78 q3 -6 0 -10" stroke="rgba(255,255,255,.7)" stroke-width="1.2" fill="none"/>`+corners(P,R,{ground:'snow'}));};
A['03']=()=>{const P='a03',u=U(P),R=rng(33);return svg('03',wall(P,R,{wc:'wall2'})
 +`<rect x="44" y="20" width="112" height="76" rx="3" fill="${u('wood')}"/><rect x="50" y="26" width="100" height="64" fill="#c62f45"/>`
 +`<g opacity=".55" stroke="#ffcc80" stroke-width=".8" fill="none">${Array.from({length:7},(_,i)=>`<path d="M50 ${32+i*9} q25 -6 50 0 t50 0"/>`).join('')}</g>`
 +[[78,52,1.4,'#ffd54f'],[110,64,1.6,'#fff'],[130,44,1.2,'#f8bbd0'],[64,76,1.1,'#ffe082']].map(([x,y,s,c])=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,60,120,180,240,300].map(a=>`<ellipse cx="${(5*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(5*Math.sin(a*Math.PI/180)).toFixed(1)}" rx="4" ry="2.4" transform="rotate(${a} ${(5*Math.cos(a*Math.PI/180)).toFixed(1)} ${(5*Math.sin(a*Math.PI/180)).toFixed(1)})" fill="${c}"/>`).join('')}<circle r="2.4" fill="#ff8f00"/></g>`).join('')
 +sparkle(110,52,.9)+sparkle(144,78,.7)+sparkle(92,40,.6)
 +`<path d="M44 96 v16 M156 96 v16" stroke="${u('wood')}" stroke-width="4"/>`
 +man(P,178,116,.72,{robe:'robeP',hat:'lady',lady:1,arm:'fwd',hold:'brush',dir:-1})+`<path d="M150 74 q8 -2 12 6" stroke="#e91e63" stroke-width=".8" fill="none"/>`);};
A['04']=()=>{const P='a04',u=U(P),R=rng(44);return svg('04',land(P,R,{gy:96})
 +`<path d="M0 108 q100 -8 200 0 v22 h-200z" fill="${u('dirt')}"/><path d="M0 108 q100 -8 200 0" stroke="#a07a4a" stroke-width="1" fill="none"/>`
 +`<ellipse cx="96" cy="116" rx="16" ry="5" fill="#5d4037"/><ellipse cx="96" cy="115" rx="13" ry="3.5" fill="#3e2723"/>`
 +`<path d="M80 116 q-6 -3 -8 -1 M112 116 q6 -3 9 -1" stroke="#8d6e63" stroke-width="1"/>`
 +`<g transform="translate(118 106)"><path d="M0 0 q6 -10 16 -6 q4 6 -4 10z" fill="#c4a072"/><circle cx="4" cy="-6" r="1.5" fill="#a07a4a"/><circle cx="9" cy="-3" r="1.2" fill="#a07a4a"/></g>`
 +man(P,138,116,.78,{robe:'robeBr',hat:'bald',arm:'fwd',extra:`<path d="M27 -30 l-30 22" stroke="#8d6e63" stroke-width="2.4"/><path d="M-3 -8 l-8 3 l3 5 l8 -3z" fill="${u('iron')}"/>`,dir:-1,beard:1})
 +`<g transform="translate(60 92)"><rect x="-1" y="0" width="2" height="22" fill="#8d6e63"/><rect x="-16" y="-9" width="32" height="11" rx="1" fill="${u('paper')}" stroke="#a07a4a"/><text x="0" y="-1" font-size="6.5" text-anchor="middle" fill="#b71c1c" font-weight="900" font-family="serif">小心坑洞</text></g>`
 +sparkle(96,104,.8)+corners(P,R,{}));};
A['05']=()=>{const P='a05',u=U(P),R=rng(55);return svg('05',land(P,R,{clouds:0,gy:102})
 +`<g><ellipse cx="100" cy="18" rx="44" ry="12" fill="#fff"/><circle cx="74" cy="14" r="11" fill="#fff"/><circle cx="100" cy="8" r="14" fill="#fff"/><circle cx="124" cy="13" r="11" fill="#fff"/><ellipse cx="100" cy="26" rx="40" ry="4" fill="rgba(200,215,230,.6)"/></g>`
 +Array.from({length:16},()=>coin(P,(56+R()*90).toFixed(1),(32+R()*56).toFixed(1),.7+R()*.4)).join('')
 +`<g transform="translate(100 104)"><path d="M-14 0 q-4 -16 6 -22 l-3 -5 h22 l-3 5 q10 6 6 22z" fill="#c9a25a"/><path d="M-5 -27 q5 4 10 0" stroke="#8d6e63" stroke-width="1.5" fill="none"/><text x="0" y="-6" font-size="10" text-anchor="middle" fill="#8e2a1f" font-weight="900">財</text></g>`
 +man(P,138,116,.76,{robe:'robeY',arm:'both',hat:'cap',mood:'o'})+sparkle(60,40)+sparkle(150,50,.8)+sparkle(84,70,.6)+corners(P,R,{}));};
A['06']=()=>{const P='a06',u=U(P),R=rng(66);const post=x=>`<rect x="${x-2}" y="93" width="4" height="27" rx="1" fill="#8b5a2b"/><path d="M${x-2} 93 l2 -3 l2 3z" fill="#8b5a2b"/>`;const rail=(x1,x2,y)=>`<rect x="${x1}" y="${y}" width="${x2-x1}" height="3.2" rx="1" fill="#a9763f" stroke="#7a4f24" stroke-width=".5"/>`;
 return svg('06',land(P,R,{gy:98})
 +`<path d="M14 104 L22 86 H152 L150 104z" fill="#cbb98f" opacity=".45"/>`+[22,46,70,94,124,148].map(x=>`<path d="M${x} 86 v-8" stroke="#8b5a2b" stroke-width="2.4"/>`).join('')+`<path d="M22 80 H148" stroke="#a9763f" stroke-width="2"/>`
 +sheep(P,176,99,.5,1)+sheep(P,190,94,.42,1)+`<path d="M164 96 h-8 M166 100 h-10 M180 90 h-7" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".9"/><path d="M158 104 q4 -3 8 -1" stroke="#8a7a5a" stroke-width=".8" fill="none" stroke-dasharray="1.5 2"/>`
 +sheep(P,42,104,.68,1)+sheep(P,66,102,.6,-1)+sheep(P,86,104,.55,1)
 +[16,34,52,70,88,124,142].map(post).join('')+rail(14,92,98)+rail(14,92,108)+rail(122,146,98)+rail(122,146,108)
 +`<g transform="rotate(-24 92 108)"><rect x="92" y="108" width="16" height="3.2" rx="1" fill="#a9763f" stroke="#7a4f24" stroke-width=".5"/></g><path d="M105 117 l3 -3 l2 2 M110 118 l-2 -2" stroke="#7a4f24" stroke-width="1"/><rect x="98" y="115" width="16" height="4" rx="1.4" fill="#8b5a2b" transform="rotate(8 106 117)"/>`
 +`<rect x="90" y="97" width="34" height="3.6" rx="1" fill="#e0b47a" stroke="#a07040" stroke-width=".6" transform="rotate(-3 107 99)"/><circle cx="93" cy="98.6" r=".9" fill="#555"/><circle cx="121" cy="97" r=".9" fill="#555"/>`
 +`<g transform="translate(150 120)"><rect x="-10" y="-4" width="22" height="3" rx="1" fill="#e0b47a" stroke="#a07040" stroke-width=".5"/><rect x="-8" y="-7" width="20" height="3" rx="1" fill="#d9a86a" stroke="#a07040" stroke-width=".5"/></g>`
 +man(P,136,120,.72,{robe:'robeBr',hat:'straw',arm:'fwd',dir:-1,extra:`<path d="M27 -30 l6 -8" stroke="#8d6e63" stroke-width="2.2" stroke-linecap="round"/><rect x="28" y="-43" width="10" height="5" rx="1" fill="#6e7780" transform="rotate(-36 33 -40)"/>`})
 +sparkle(106,94,.6)+`<path d="M101 92 l-3 -3 M104 90 l0 -4 M108 92 l3 -3" stroke="#ffcf3a" stroke-width="1.1" stroke-linecap="round"/>`+corners(P,R,{}));};
A['07']=()=>{const P='a07',u=U(P),R=rng(77);return svg('07',land(P,R,{gy:104,clouds:2})
 +`<path d="M84 72 L176 23" stroke="#8d6e63" stroke-width="1.3" stroke-dasharray="2 3"/><path d="M176 23 l8 -4 l-3 6z" fill="#795548"/><path d="M168 27 l-3 -4 M170 26 l-2 -4" stroke="#c62828" stroke-width="1.2"/>`
 +`<g transform="translate(140 42) rotate(-20)"><path d="M-10 0 q5 -8 10 0 q5 -8 10 0" stroke="#5d4037" stroke-width="3" fill="none"/><circle cx="0" cy="1" r="2.6" fill="#5d4037"/></g><g transform="translate(161 31) rotate(-20)"><path d="M-9 0 q4 -7 9 0 q5 -7 9 0" stroke="#4e342e" stroke-width="3" fill="none"/><circle cx="0" cy="1" r="2.4" fill="#4e342e"/></g>`
 +sparkle(150,36,.9)+sparkle(170,22,.7)
 +man(P,58,116,.82,{robe:'robeR',hat:'helm',arm:'none',legs:'bow',belt:'#7a1f1f',extra:`<path d="M9 -37 L28 -52" stroke="url(#${P}robeR)" stroke-width="7" stroke-linecap="round"/><path d="M38 -39 Q47 -66 16 -66" stroke="#6d4c41" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M38 -39 L16 -66" stroke="#eee" stroke-width=".7"/><circle cx="28" cy="-52" r="3.6" fill="url(#${P}face)"/><path d="M-9 -36 Q-21 -37 -12 -45" stroke="url(#${P}robeR)" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="-12" cy="-45" r="3.4" fill="url(#${P}face)"/>`})
 +bird(40,30,1.2)+bird(108,22,.9)+corners(P,R,{}));};
A['08']=()=>{const P='a08',u=U(P),R=rng(88);return svg('08',land(P,R,{gy:96})
 +`<g opacity=".9">${[20,40,60].map((x,i)=>`<path d="M${x} 98 h12 v-2 h-12z" fill="#8bc34a"/>`).join('')}</g>`
 +man(P,40,104,.42,{robe:'robeBr',hat:'straw',arm:'hold',hold:'hoe'})+man(P,70,102,.4,{robe:'robeBr',hat:'straw',arm:'hold',hold:'hoe',dir:-1})
 +tree(P,150,110,1.6,'leaf2')
 +`<g transform="translate(130 116)"><path d="M-18 0 l4 -14 h24 l4 14" stroke="${u('wood')}" stroke-width="2.4" fill="none"/><path d="M-16 -14 l-6 -16 h6 l4 14" fill="${u('wood2')}"/><rect x="-16" y="-15" width="28" height="3" fill="${u('wood2')}"/></g>`
 +man(P,126,110,.7,{robe:'robeY',hat:'cap',arm:'fwd',hold:'cup',beard:1,extra:''}).replace('rotate','rotate')
 +`<g transform="translate(160 118)"><rect x="-8" y="-6" width="16" height="6" fill="${u('wood')}"/>${[[-4,-9],[0,-11],[4,-9],[-2,-13],[2,-14]].map(([a,b])=>coin(P,a,b,.55)).join('')}</g>`+corners(P,R,{}));};
A['09']=()=>{const P='a09',u=U(P),R=rng(99);return svg('09',land(P,R,{gy:100,farc:'mtnB',amp:40})
 +pine(P,150,100,1.2)+pine(P,170,104,1)+pine(P,186,98,1.3)+pine(P,132,102,.8)
 +`<g transform="translate(46 114)"><rect x="-18" y="-26" width="36" height="26" fill="none" stroke="${u('wood')}" stroke-width="2.4"/>${[-10,-2,6,14].map(x=>`<path d="M${x} -26 v26" stroke="${u('wood')}" stroke-width="2"/>`).join('')}<path d="M18 -26 l14 -8 v26 l-14 8" fill="none" stroke="${u('wood')}" stroke-width="2"/></g>`
 +tigerS(P,114,114,1,1)+`<path d="M78 98 l-8 -1 M80 104 l-10 0 M78 110 l-8 1" stroke="#a07a4a" stroke-width="1.2" stroke-linecap="round"/>`
 +man(P,22,116,.66,{robe:'robeG',hat:'cap',arm:'wave'})+bird(150,30)+bird(160,24,.8)+corners(P,R,{}));};
A['11']=()=>{const P='a11',u=U(P),R=rng(111);return svg('11',land(P,R,{gy:98})
 +`<g opacity=".8">${Array.from({length:12},(_,i)=>`<path d="M${120+i*7} 112 l2 -10 l2 10" fill="#7cb342"/>`).join('')}</g>`
 +`<g transform="translate(98 114)"><path d="M-12 0 l2 -14 h20 l2 14z" fill="${u('trunk')}"/><ellipse cx="0" cy="-14" rx="10" ry="3" fill="#d7b58a"/><ellipse cx="0" cy="-14" rx="6" ry="1.8" fill="none" stroke="#a1887f" stroke-width=".7"/><path d="M8 -6 q8 -4 10 -12" stroke="#7cb342" stroke-width="1.4" fill="none"/></g>`
 +rabbit(P,118,116,1,-1,1)+`<g transform="translate(112 92)">${sparkle(0,0,.6,'#ffd54f')}${sparkle(8,-4,.5,'#ffd54f')}</g>`
 +man(P,54,116,.78,{robe:'robeBr',hat:'straw',arm:'hold',mood:'o'})+`<path d="M26 118 l26 -18" stroke="#8d6e63" stroke-width="2.2"/><path d="M26 118 l-6 0 l2 4z" fill="${u('iron')}"/>`
 +tree(P,176,100,1.1)+corners(P,R,{}));};
A['12']=()=>{const P='a12',u=U(P),R=rng(121);return svg('12',`<rect width="200" height="130" fill="${u('sky')}"/><path d="M0 0 h86 q-14 60 6 130 h-92z" fill="#8994ab"/>`
 +Array.from({length:12},(_,i)=>`<path d="M${6+i*7} ${16+(i%3)*14} l-3 8" stroke="#c5d0e6" stroke-width="1"/>`).join('')
 +`<g fill="#6f7a92"><ellipse cx="26" cy="12" rx="26" ry="9"/><ellipse cx="62" cy="8" rx="22" ry="8"/></g>`
 +`<circle cx="164" cy="24" r="11" fill="#ffd54f"/><circle cx="164" cy="24" r="18" fill="rgba(255,213,79,.25)"/>`
 +`<path d="M0 104 q60 -6 100 0 t100 -2 v28 h-200z" fill="${u('grass')}"/><path d="M0 104 q40 -4 86 0 v26 h-86z" fill="#6c8a5a"/>`
 +`<g transform="translate(30 104)"><path d="M0 0 v-26 M0 -18 l-8 -8 M0 -12 l7 -7" stroke="#5d4037" stroke-width="2" fill="none"/></g>`
 +tree(P,160,106,1.3,'leaf2')+[[150,80],[166,78],[158,90],[172,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffb74d"/>`).join('')
 +`<path d="M40 118 q50 -8 110 -6" stroke="#d9b98a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`
 +man(P,100,116,.74,{robe:'robeT',hat:'straw',arm:'fwd',extra:`<g transform="translate(29 -34)"><circle r="5" fill="#ff7043"/><path d="M-5 0 l-4 -3 v6z M5 0 l4 -3 v6z" fill="#ffca28"/></g>`})
 +flower(140,110,1,'#f48fb1')+flower(184,112,1.1,'#ffd54f')+tuft(8,128,1.1,'#4e6a3e','#6c8a5a')+tuft(194,128,1.1)+stone(20,129,.9,'#8f8f9a')+flower(176,128,.8,'#fff'));};
A['13']=()=>{const P='a13',u=U(P),R=rng(131);return svg('13',land(P,R,{gy:96,clouds:2})
 +`<path d="M0 106 h200 v14 h-200z" fill="#e57d50"/><path d="M0 106 h200 M0 113 h200 M0 120 h200" stroke="#fff" stroke-width=".8" opacity=".7"/>`
 +`<g transform="translate(178 96)"><rect x="-1" y="0" width="2" height="24" fill="#fff"/><rect x="0" y="0" width="16" height="9" fill="#fff"/>${[0,4,8,12].map(x=>`<rect x="${x}" y="0" width="2" height="4.5" fill="#222"/><rect x="${x+2}" y="4.5" width="2" height="4.5" fill="#222"/>`).join('')}</g>`
 +man(P,104,117,.7,{robe:'robeB',hat:'topknot',arm:'runB',legs:'run2',lean:7,mood:'o'})+`<path d="M98 76 q2 -4 5 -2 M106 74 l1 -5" stroke="#555" stroke-width="1" fill="none" stroke-linecap="round"/>`
 +`<path d="M134 86 h-12 M132 94 h-14 M134 102 h-10" stroke="#fff" stroke-width="1.8" opacity=".95" stroke-linecap="round"/><g fill="#e9d9c4" opacity=".8"><circle cx="131" cy="116" r="3"/><circle cx="126" cy="114" r="2.2"/><circle cx="122" cy="117" r="1.6"/></g>`
 +man(P,146,117,.74,{robe:'robeR',hat:'topknot',arm:'runA',legs:'run',lean:11})
 +`<g transform="translate(40 120)">${[0,1,2,3].map(i=>`<rect x="${-14+i*2}" y="${-6-i*6}" width="${28-i*4}" height="5" rx="2.5" fill="${u('wood2')}" stroke="#7d4f2a" stroke-width=".6"/>`).join('')}<rect x="-4" y="-34" width="18" height="5" rx="2.5" fill="#d7a86e" stroke="#7d4f2a" stroke-width=".6" transform="rotate(-8 5 -32)"/></g>`
 +sparkle(46,22,.7)+corners(P,R,{}));};
A['14']=()=>{const P='a14',u=U(P),R=rng(141);return svg('14',land(P,R,{clouds:0,gy:100,sun:[150,30]})
 +`<g fill="#7d8aa8" opacity=".85"><ellipse cx="36" cy="12" rx="40" ry="12"/><ellipse cx="80" cy="6" rx="26" ry="8"/></g><path d="M64 8 q20 18 50 22" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`
 +`<g fill="none" stroke-width="3.2" opacity=".8"><path d="M20 100 q80 -110 170 0" stroke="#ef5350"/><path d="M25 100 q75 -102 160 0" stroke="#ffb74d"/><path d="M30 100 q70 -94 150 0" stroke="#fff176"/><path d="M35 100 q65 -86 140 0" stroke="#81c784"/><path d="M40 100 q60 -78 130 0" stroke="#64b5f6"/><path d="M45 100 q55 -70 120 0" stroke="#9575cd"/></g>`
 +`<g>${Array.from({length:14},(_,i)=>`<path d="M${20+i*12} 112 q2 -12 0 -18 q4 4 2 18z" fill="#c0ca33"/><circle cx="${21+i*12}" cy="93" r="2" fill="#fbc02d"/>`).join('')}</g>`
 +man(P,102,118,.8,{robe:'robeG',hat:'straw',arm:'both'})+bird(140,50)+bird(152,44,.8)+corners(P,R,{}));};
A['15']=()=>{const P='a15',u=U(P),R=rng(151);return svg('15',land(P,R,{gy:100})
 +tree(P,30,106,1.5,'leaf')+[[22,76],[36,72],[30,84],[42,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#f8bbd0" stroke="#f06292" stroke-width=".6"/>`).join('')
 +tree(P,172,106,1.5,'leaf2')+[[164,76],[178,72],[170,86],[182,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${u('plum')}"/>`).join('')
 +man(P,74,116,.78,{robe:'robeR',hat:'cap',arm:'fwd',extra:`<g transform="translate(30 -34)"><circle r="5" fill="#f8bbd0" stroke="#f06292" stroke-width=".8"/><path d="M0 -5 q2 -3 5 -3" stroke="#7cb342" stroke-width="1.5" fill="none"/></g>`})
 +man(P,128,116,.78,{robe:'robeT',hat:'bun',arm:'fwd',dir:-1,extra:`<g transform="translate(30 -34)"><circle r="4.6" fill="${u('plum')}"/><path d="M0 -4.6 v-3" stroke="#5d4037" stroke-width="1"/></g>`})
 +`<path d="M96 70 q4 -6 8 0 q4 -6 8 0 q0 6 -8 12 q-8 -6 -8 -12z" fill="#f06292" opacity=".85"/>`+corners(P,R,{}));};
A['10']=()=>{const P='a10',u=U(P),R=rng(101);const body='M150 40 C120 30 120 74 92 70 C64 66 70 104 40 98 C26 95 18 86 14 78';return svg('10',wall(P,R,{})
 +`<path d="M150 18 L166 15 L176 24 L190 20 L196 34 L192 50 L182 58 L170 54 L158 60 L150 46 L146 32 Z" fill="${u('sky')}"/><path d="M150 18 L166 15 L176 24 L190 20 L196 34 L192 50 L182 58 L170 54 L158 60 L150 46 L146 32 Z" fill="none" stroke="#b99a6a" stroke-width="2" stroke-linejoin="round"/>`
 +`<path d="M146 32 l-10 -6 l-4 3 M150 46 l-12 6 l-3 -3 M158 60 l-4 10 M182 58 l6 9 M192 50 l7 2" stroke="#b99a6a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
 +`<g fill="#d9c4a0"><path d="M140 64 l4 -2 l3 3 l-4 2z"/><path d="M186 66 l3 -1 l2 3 l-3 1z"/><path d="M132 30 l3 -2 l2 2 l-3 2z"/></g>`
 +cloud(178,44,.5,1)+`<path d="M163 40 q8 -14 20 -12 q10 2 12 -8" fill="none" stroke="${u('dragon')}" stroke-width="7" stroke-linecap="round"/><path d="M193 22 l5 -6 l-1 8 z" fill="#23795a"/>`
 +`<path d="${body}" fill="none" stroke="${u('dragon')}" stroke-width="15" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${u('belly')}" stroke-width="5" stroke-linecap="round" transform="translate(0 4)" opacity=".9"/><path d="${body}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-dasharray="3 5" transform="translate(0 -4)"/>`
 +`<g fill="#e8553f"><path d="M132 40 l4 -9 l4 8z"/><path d="M112 58 l3 -9 l5 8z"/><path d="M84 66 l2 -9 l6 7z"/><path d="M62 84 l1 -9 l6 7z"/><path d="M40 92 l0 -9 l6 6z"/></g>`
 +`<g stroke="#23795a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M100 76 l-4 8 m4 -8 l2 8 m-2 -8 l6 6"/><path d="M50 102 l-4 8 m4 -8 l2 8 m-2 -8 l6 5"/></g><path d="M14 78 q-8 -6 -6 -14 q4 6 10 6z" fill="#e8553f"/>`
 +`<g transform="translate(66 34)"><path d="M0 6 q-2 -14 14 -16 q14 -2 22 6 q6 6 2 14 q-8 8 -22 8 q-14 0 -16 -12z" fill="${u('dragon')}"/><path d="M2 10 q-8 2 -14 -2 q4 8 14 8z" fill="${u('dragon')}"/><path d="M-12 8 q6 6 16 6" stroke="#8e2a1f" stroke-width="1.8" fill="none"/><path d="M30 -6 q6 -12 16 -12 q-8 4 -10 14z" fill="#f2c45a"/><path d="M22 -8 q2 -12 10 -16 q-4 6 -4 16z" fill="#f2c45a"/><path d="M-6 4 q-14 -8 -22 0" stroke="#f2c45a" stroke-width="1.6" fill="none"/><path d="M-4 12 q-12 6 -18 14" stroke="#f2c45a" stroke-width="1.6" fill="none"/><path d="M24 16 q8 6 16 2" stroke="#e8553f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="12" cy="2" r="12" fill="url(#${P}glow)"/><circle cx="12" cy="2" r="5" fill="#fff"/><circle cx="11" cy="2.5" r="2.8" fill="#1d1b22"/><circle cx="10" cy="1.4" r="1" fill="#fff"/></g>`
 +`<g stroke="#ffcf3a" stroke-width="2" stroke-linecap="round"><path d="M78 18 v-5 M90 22 l5 -4 M66 22 l-5 -4"/></g>`+sparkle(100,26)+sparkle(56,20,.7)
 +man(P,112,116,.95,{robe:'robeB',hat:'cap',arm:'none',beard:1,dir:-1,extra:`<path d="M-8 -36 q-8 6 -6 16" stroke="url(#${P}robeB)" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="-14" cy="-19" r="3.2" fill="url(#${P}face)"/><rect x="-19" y="-20" width="9" height="7" rx="2" fill="#5a3d22"/><ellipse cx="-14.5" cy="-19.5" rx="4" ry="1.5" fill="#1d1b22"/><path d="M8 -37 Q21 -44 20 -56 Q20 -64 23 -70" stroke="url(#${P}robeB)" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M23 -70 L32 -82" stroke="#6b4020" stroke-width="2.2" stroke-linecap="round"/><path d="M32 -82 l2.5 -4 l-4.2 1.6z" fill="#1d1b22"/><circle cx="23" cy="-70" r="3.6" fill="url(#${P}face)"/>`}));};
/* ---------- 16～36 角色代表作 ---------- */
A['16']=()=>{const P='a16',u=U(P),R=rng(161);return svg('16',`<rect width="200" height="130" fill="${u('dusk')}"/>`+cloud(150,20,.6,.8)
 +`<path d="${'M0 80 Q40 50 80 74 T160 62 T200 70 V130 H0z'}" fill="#c9a98a" opacity=".55"/>`
 +`<path d="M90 104 Q140 96 200 100 V130 H90z" fill="${u('water')}"/>`+[0,1,2,3,4].map(i=>`<path d="M${96+i*20} ${108+(i%2)*6} q6 -4 12 0 q6 4 12 0" stroke="#fff" stroke-width="1.4" fill="none"/>`).join('')
 +`<path d="M0 130 V70 q20 -6 40 -4 q16 2 24 10 q10 20 18 54z" fill="${u('cliff')}"/><path d="M8 78 l10 8 M30 82 l6 14 M50 90 l4 10" stroke="rgba(0,0,0,.18)" stroke-width="1.4"/>`
 +`<g transform="translate(60 72)"><path d="M0 0 q-4 -14 8 -22 q6 -4 14 -2" stroke="${u('trunk')}" stroke-width="3" fill="none"/><path d="M20 -26 q8 -2 14 4 q-6 2 -14 0z M6 -22 q4 -8 12 -6 q-4 4 -12 6z" fill="#c75b2a"/></g>`
 +man(P,34,74,.58,{robe:'robeBr',hat:'scholar',old:1,beard:'long',arm:'hold',hold:'staff',mood:'sad'})
 +Array.from({length:14},()=>{const x=(70+R()*126).toFixed(0),y=(10+R()*80).toFixed(0),c=['#e07a2a','#c75b2a','#d9a21a','#a0522d'][Math.floor(R()*4)];return `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" transform="rotate(${(R()*180).toFixed(0)} ${x} ${y})" fill="${c}"/>`;}).join('')
 +bird(130,40)+bird(142,34,.8)+tuft(190,128,1)+stone(176,129,.8,'#9f8f78'));};
A['17']=()=>{const P='a17',u=U(P),R=rng(171);return svg('17',land(P,R,{gy:64,far:true,amp:16,clouds:2,sun:[170,22]})+water(P,R,64)
 +Array.from({length:9},()=>{const x=(R()*200).toFixed(0),y=(80+R()*44).toFixed(0);return `<ellipse cx="${x}" cy="${y}" rx="11" ry="4" fill="#5e9a32"/><path d="M${x} ${y} l7 -2" stroke="#3e6b20" stroke-width=".8"/>`;}).join('')
 +[[30,82],[150,92],[176,114],[20,112]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 0 v-10" stroke="#3e6b20" stroke-width="1"/><path d="M0 -10 q-5 -4 -3 -10 q3 3 3 10 q0 -7 3 -10 q2 6 -3 10z" fill="${u('lotus')}"/></g>`).join('')
 +boat(P,96,106,1)+man(P,98,102,.58,{robe:'robeP',hat:'lady',lady:1,arm:'fwd',extra:`<path d="M26 -32 l18 30" stroke="#8d6e63" stroke-width="2.4"/>`})
 +[[60,40],[78,30],[126,34],[140,46],[110,24]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-7 0 q3 -6 7 -1 q4 -5 7 1 q-4 2 -7 1 q-3 1 -7 -1z" fill="#fff" stroke="#b0bec5" stroke-width=".5"/><path d="M0 0 l2 2" stroke="#ffb300" stroke-width="1"/></g>`).join('')
 +reeds(6,128,1)+reeds(194,128,.9));};
A['18']=()=>{const P='a18',u=U(P),R=rng(181);return svg('18',land(P,R,{sky:'skyN',gy:96,moon:[150,26,10]})
 +pine(P,170,104,1.6)+pine(P,186,108,1.1)
 +`<path d="M40 130 q20 -20 40 -24 q30 -6 50 -2 q20 4 30 26z" fill="${u('waterN')}"/>`+[[70,112],[96,108],[120,114],[88,120]].map(([x,y])=>stone(x,y,1,'#8a90a8')).join('')
 +[[66,108],[92,104],[116,110],[86,116],[130,118]].map(([x,y])=>`<path d="M${x} ${y} q4 2 8 0" stroke="#e3f2fd" stroke-width="1.2" fill="none"/>`).join('')
 +bamboo(14,124,56,'#5e8f6a')+bamboo(24,126,44,'#5e8f6a')
 +`<g transform="translate(60 96)">${house(P,0,0,.8,{thatch:1}).replace(/fill="#fff3c4"/g,'fill="#ffe082"')}</g><circle cx="56" cy="86" r="10" fill="rgba(255,224,130,.25)"/>`
 +tuft(6,128,1.1,'#3f5a4a','#5e7a6a')+tuft(194,128,1,'#3f5a4a','#5e7a6a'));};
A['19']=()=>{const P='a19',u=U(P),R=rng(191);return svg('19',`<rect width="200" height="130" fill="${u('skyN')}"/>`+stars(R,28,60)+moon(P,52,24,10)
 +`<path d="M200 0 V112 q-30 -6 -40 -30 q-6 -30 6 -60 q8 -16 34 -22z" fill="#8f4a2e"/><path d="M200 10 q-22 4 -30 24 M200 40 q-16 0 -26 20 M200 70 q-14 4 -20 22" stroke="#6e3420" stroke-width="2" fill="none"/>`
 +`<path d="M186 30 q-6 -6 -14 -4 M192 56 q-8 -4 -14 2" stroke="#3e6b3e" stroke-width="3" fill="none"/>`
 +water(P,R,86,{c:'waterN'})+[0,1,2,3].map(i=>`<path d="M${44+i*2} ${92+i*8} h${16-i*3}" stroke="rgba(255,248,200,.5)" stroke-width="1.6"/>`).join('')
 +boat(P,92,108,1.05,{roof:1})+man(P,80,104,.48,{robe:'robeW',hat:'scholar',beard:1,arm:'down'})+man(P,104,104,.46,{robe:'robeBr',hat:'cap',arm:'fwd',dir:-1,extra:`<path d="M26 -32 l-18 0" stroke="#d7a86e" stroke-width="2.2"/>`})
 +`<g fill="#ffe082" font-size="7" opacity=".85"><text x="122" y="80">♪</text><text x="130" y="72">♫</text></g>`+reeds(6,130,1.1)+reeds(14,130,.8));};
A['20']=()=>{const P='a20',u=U(P),R=rng(201);return svg('20',`<rect width="200" height="130" fill="${u('sky')}"/>`
 +`<path d="M70 130 L96 10 L112 40 L126 2 L150 130z" fill="${u('mtnB')}" opacity=".7"/>`
 +cloud(110,96,1.2,.95)+cloud(70,108,1,.9)+cloud(150,110,1.1,.9)
 +`<path d="M0 0 H62 L70 40 L58 70 L66 130 H0z" fill="${u('cliff')}"/><path d="M200 0 H150 L140 36 L156 66 L144 130 H200z" fill="${u('cliff')}"/>`
 +`<path d="M10 20 l8 6 M20 90 l12 8 M170 30 l10 4 M176 92 l-10 8" stroke="rgba(0,0,0,.2)" stroke-width="1.4"/>`
 +`<path d="M64 52 L62 78" stroke="#5a3818" stroke-width="0"/><g>${[0,1,2,3,4,5].map(i=>`<rect x="${40+i*5}" y="${66-i*1}" width="6" height="2.4" fill="${u('wood2')}"/><path d="M${43+i*5} ${68-i} v8" stroke="#6d4c41" stroke-width="1"/>`).join('')}</g>`
 +`<path d="M40 64 h32" stroke="#8d6e63" stroke-width="1"/>`
 +man(P,56,64,.42,{robe:'robeR',hat:'cap',arm:'fwd',hold:'sword'})
 +pine(P,148,40,.6)+pine(P,60,22,.5)+bird(110,26,1.1)+bird(122,20,.8)
 +`<path d="M2 128 q6 -10 14 -8 M188 128 q-4 -12 -12 -10" stroke="#5e8f2f" stroke-width="2" fill="none"/>`+tuft(8,128,1,'#4e7a2a')+tuft(192,128,1,'#4e7a2a'));};
A['21']=()=>{const P='a21',u=U(P),R=rng(211);return svg('21',land(P,R,{gy:92,farc:'mtnB',amp:30})
 +`<path d="M140 92 q10 -40 40 -46 q20 0 20 20 v26z" fill="${u('mtn')}"/><path d="M160 92 q0 -16 10 -18 q10 2 10 18z" fill="#3e2723"/><path d="M164 92 q2 -10 6 -12 q6 2 6 12z" fill="rgba(255,240,170,.9)"/><circle cx="170" cy="86" r="12" fill="url(#${P}glow)"/>`
 +`<path d="M0 104 q60 -6 100 2 t100 -6 v10 q-50 6 -100 2 t-100 0z" fill="${u('water')}"/>`
 +[[24,92],[58,90],[96,94],[124,90]].map(([x,y])=>tree(P,x,y,1.2,'peach')).join('')
 +Array.from({length:16},()=>{const x=(R()*200).toFixed(0),y=(20+R()*100).toFixed(0);return `<ellipse cx="${x}" cy="${y}" rx="1.8" ry="1.1" fill="#f48fb1" transform="rotate(${(R()*180).toFixed(0)} ${x} ${y})"/>`;}).join('')
 +boat(P,46,108,.7)+man(P,82,118,.6,{robe:'robeBr',hat:'straw',arm:'fwd',dir:1,mood:'o'})+corners(P,R,{fc:'#f48fb1'}));};
A['22']=()=>{const P='a22',u=U(P),R=rng(221);return svg('22',`<rect width="200" height="130" fill="${u('skyN')}"/>`+stars(R,24,60)+moon(P,160,26,11)
 +`<g transform="translate(70 104)">${'<rect x="-60" y="0" width="120" height="6" fill="#b0a08a"/>'}<path d="M-50 0 v-34 M-24 0 v-34 M24 0 v-34 M50 0 v-34" stroke="${u('beam')}" stroke-width="4"/><path d="M-64 -34 q64 -10 128 0 q-8 -6 -16 -8 l-48 -20 l-48 20 q-8 2 -16 8z" fill="#3d4a5c"/><path d="M-64 -34 q-6 -4 -8 -10 M64 -34 q6 -4 8 -10" stroke="#3d4a5c" stroke-width="3" fill="none"/><path d="M-46 -18 h92" stroke="#d4a017" stroke-width="1.4"/>${lantern(-38,-28,.8)}${lantern(38,-28,.8)}</g>`
 +`<rect x="0" y="110" width="200" height="20" fill="#2b334f"/>`
 +man(P,140,118,.78,{robe:'robeP',hat:'lady',lady:1,arm:'hold',mood:'sad',belt:'#d4a017'})
 +Array.from({length:12},()=>{const x=(100+R()*100).toFixed(0),y=(40+R()*76).toFixed(0);return `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.3" fill="#f8bbd0" transform="rotate(${(R()*180).toFixed(0)} ${x} ${y})"/>`;}).join('')
 +`<path d="M170 92 q10 6 4 14 q-6 8 4 14" stroke="#e53935" stroke-width="1.2" fill="none"/>`+tuft(6,128,1,'#3f5a4a','#5e7a6a')+tuft(194,128,1,'#3f5a4a','#5e7a6a'));};
A['23']=()=>{const P='a23',u=U(P),R=rng(231);return svg('23',land(P,R,{gy:98})
 +tree(P,150,104,2,'peach')+Array.from({length:10},()=>`<circle cx="${(120+R()*60).toFixed(0)}" cy="${(50+R()*30).toFixed(0)}" r="2" fill="#fff"/>`).join('')
 +`<rect x="40" y="108" width="80" height="6" fill="${u('wood')}"/><path d="M44 114 v8 M116 114 v8" stroke="#5d4037" stroke-width="3"/>`
 +`<g transform="translate(80 106)"><rect x="-14" y="-4" width="28" height="4" fill="#d7b58a"/>${[-12,-8,-4,0,4,8,12].map(x=>`<path d="M${x} -4 v4" stroke="#8d6e63" stroke-width=".6"/>`).join('')}<path d="M-14 -2 h28" stroke="#5d4037" stroke-width=".6"/></g>`
 +man(P,138,118,.86,{robe:'robeW',hat:'scholar',old:1,beard:'long',arm:'fwd',dir:-1})
 +kid(P,48,118,.62,{robe:'robeB',arm:'fwd'})+kid(P,70,120,.58,{robe:'robeG',arm:'hold'})
 +`<g transform="translate(26 92)"><path d="M-4 0 h8 l-1 8 h-6z" fill="#8d6e63"/><path d="M0 0 v-6" stroke="#5d4037"/><path d="M-2 -6 q2 -6 4 0" fill="#ffca28"/><circle cx="0" cy="-8" r="6" fill="url(#${P}glow)"/></g>`+corners(P,R,{}));};
A['24']=()=>{const P='a24',u=U(P),R=rng(241);return svg('24',`<rect width="200" height="130" fill="#f0e3c6"/><path d="M0 0 L100 -10 L200 0 V14 Q100 4 0 14z" fill="#c9a36a"/>`
 +`<path d="M0 0 v130 M200 0 v130" stroke="#a07a4a" stroke-width="6"/>${[30,70,110,150].map(x=>`<path d="M${x} 12 v104" stroke="rgba(160,120,70,.25)" stroke-width="1"/>`).join('')}`
 +`<path d="M146 20 h40 v52 h-40z" fill="${u('sky')}"/><path d="M146 20 h40 v52 h-40z" fill="none" stroke="#a07a4a" stroke-width="2"/>${[[156,58],[172,52]].map(([x,y])=>`<path d="M${x} 72 v-${72-y+10}" stroke="#5d4037" stroke-width="1"/><path d="M${x} ${y-10} h10 v6 h-10z" fill="#c62828"/><text x="${x+5}" y="${y-5}" font-size="5" fill="#fff" text-anchor="middle" font-weight="900">漢</text>`).join('')}`
 +crack(190,30,1,120,'rgba(120,90,60,.35)')
 +`<rect x="0" y="112" width="200" height="18" fill="${u('floor')}"/><rect x="30" y="94" width="86" height="8" rx="1" fill="${u('wood')}"/><path d="M36 102 v12 M110 102 v12" stroke="#5d4037" stroke-width="3"/>`
 +`<g transform="translate(56 94)"><rect x="-12" y="-2" width="24" height="2.4" fill="${u('paper')}"/><path d="M-10 -1 h20" stroke="#555" stroke-width=".4" stroke-dasharray="1 1"/></g>`
 +`<g transform="translate(100 92)"><rect x="-2" y="-12" width="4" height="12" fill="#fff8e1"/><path d="M0 -12 q-3 -6 0 -9 q3 3 0 9z" fill="#ff7043"/><circle cx="0" cy="-16" r="10" fill="url(#${P}glow)"/><rect x="-5" y="-1" width="10" height="2" fill="#8d6e63"/></g>`
 +man(P,78,118,.8,{robe:'robeW',hat:'feather',beard:1,arm:'fwd',hold:'fan'})+tuft(6,112,.9)+tuft(194,112,.8));};
A['25']=()=>{const P='a25',u=U(P),R=rng(251);return svg('25',land(P,R,{gy:84,amp:20})
 +`<path d="M0 108 C40 96 60 120 100 106 S160 92 200 104 V116 C160 104 140 126 100 118 S40 106 0 120z" fill="${u('water')}"/>`
 +[[36,108],[94,111],[150,102]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="5" ry="2" fill="#8d6e63"/><ellipse cy="-1" rx="4" ry="1.4" fill="#d7a64a"/><path d="M-6 2 q6 2 12 0" stroke="#fff" stroke-width=".6" fill="none"/></g>`).join('')
 +bamboo(170,90,50)+bamboo(180,92,40)+bamboo(16,86,40)
 +pavilion(P,140,84,1)
 +man(P,54,100,.56,{robe:'robeW',hat:'scholar',beard:1,arm:'fwd',hold:'cup'})+man(P,118,98,.56,{robe:'robeT',hat:'cap',arm:'fwd',hold:'brush',dir:-1})+man(P,80,126,.52,{robe:'robeB',hat:'scholar',arm:'hold'})
 +corners(P,R,{flowers:true,fc:'#b39ddb'}));};
A['26']=()=>{const P='a26',u=U(P),R=rng(261);return svg('26',land(P,R,{gy:78,amp:18,clouds:2})+water(P,R,82)
 +`<path d="M0 130 V96 q30 -8 60 4 q10 6 14 30z" fill="${u('grass')}"/>`+reeds(66,108,1)+reeds(74,110,.8)+reeds(186,100,1)+reeds(194,102,.8)
 +man(P,34,108,.72,{robe:'robeG',hat:'scholar',beard:1,arm:'hold',mood:'sad',belt:'#7e57c2'})+`<g transform="translate(20 64)">${flower(0,0,1,'#b39ddb')}</g>`
 +boat(P,140,104,1,{oar:1})+man(P,140,100,.56,{robe:'robeBr',hat:'straw',arm:'fwd',dir:-1,old:1,beard:'long',mood:'o'})
 +bird(110,30)+bird(122,24,.8)+tuft(8,129,1)+stone(26,129,.8));};
A['27']=()=>{const P='a27',u=U(P),R=rng(271);return svg('27',wall(P,R,{})
 +`<g transform="translate(100 46)"><rect x="-22" y="-30" width="44" height="58" fill="${u('paper')}" stroke="#a07a4a"/><rect x="-24" y="-32" width="48" height="4" rx="2" fill="#8d6e63"/><rect x="-24" y="28" width="48" height="4" rx="2" fill="#8d6e63"/><text x="0" y="12" font-size="34" text-anchor="middle" fill="#3a2a20" font-family="serif" font-weight="900">師</text></g>`
 +`<rect x="134" y="90" width="26" height="26" fill="${u('wood')}"/>`
 +man(P,148,116,.8,{robe:'robeR',hat:'scholar',beard:1,arm:'fwd',hold:'scroll',dir:-1})
 +kid(P,52,116,.6,{robe:'robeB',arm:'up',mood:'o'})+kid(P,78,116,.56,{robe:'robeG',arm:'hold'})+kid(P,28,116,.54,{robe:'robeY',arm:'hold'}));};
A['28']=()=>{const P='a28',u=U(P),R=rng(281);return svg('28',`<rect width="200" height="130" fill="${u('sky')}"/>`+cloud(30,20,.8)+cloud(170,30,.7)+water(P,R,96,{c:'sea'})
 +`<g transform="translate(104 54)"><path d="M-6 0 Q-50 -30 -96 -8 Q-60 -8 -40 6 Q-60 4 -76 16 Q-40 14 -10 10z" fill="#5c6bc0"/><path d="M6 0 Q50 -34 98 -14 Q62 -10 42 6 Q62 4 78 14 Q40 14 10 10z" fill="#5c6bc0"/>
 <path d="M-40 -8 q-20 -6 -40 -2 M40 -10 q20 -6 40 -2" stroke="#9fa8da" stroke-width="2" fill="none"/>
 <ellipse cx="0" cy="4" rx="14" ry="9" fill="#3949ab"/><circle cx="12" cy="-4" r="7" fill="#3949ab"/><path d="M18 -4 l8 2 l-8 2z" fill="#ffb300"/><circle cx="14" cy="-6" r="1.4" fill="#fff"/><path d="M-12 8 l-14 10 l10 -2 l-4 8 l12 -10z" fill="#283593"/></g>`
 +cloud(60,80,.9)+cloud(150,74,1)+[[30,110],[90,116],[150,108],[180,118]].map(([x,y])=>`<path d="M${x-8} ${y} q8 -10 16 0" stroke="#fff" stroke-width="1.6" fill="none"/>`).join('')
 +`<path d="M150 130 q10 -14 30 -14 q14 0 20 6 v8z" fill="${u('rock')}"/>`+man(P,172,118,.38,{robe:'robeW',hat:'bun',arm:'wave'})+stone(10,129,1,'#9f8f78'));};
A['29']=()=>{const P='a29',u=U(P),R=rng(291);return svg('29',wall(P,R,{})
 +`<g transform="translate(66 104)"><rect x="-44" y="-78" width="88" height="80" fill="${u('wood')}"/><rect x="-40" y="-74" width="80" height="34" fill="#6d4c32"/><rect x="-40" y="-36" width="80" height="34" fill="#6d4c32"/>
 ${[['經','#c62828'],['史','#1565c0'],['子','#2e7d32'],['集','#6a1b9a']].map(([t,c],i)=>`<rect x="${-36+i*19}" y="-70" width="16" height="30" fill="${c}"/><rect x="${-34+i*19}" y="-66" width="12" height="14" fill="#fff8e1"/><text x="${-28+i*19}" y="-55" font-size="10" text-anchor="middle" fill="${c}" font-weight="900" font-family="serif">${t}</text>`).join('')}
 ${Array.from({length:8},(_,i)=>`<rect x="${-36+i*9.5}" y="${-32+(i%2)}" width="8" height="${28-(i%3)*3}" fill="${['#8d6e63','#a1887f','#bcaaa4','#795548'][i%4]}"/>`).join('')}</g>`
 +man(P,150,116,.84,{robe:'robeP',hat:'lady',lady:1,arm:'fwd',dir:-1,extra:`<path d="M26 -32 l14 -16" stroke="#8d6e63" stroke-width="1.6"/><g transform="translate(-4 -52)"><circle cx="-3" cy="0" r="3.4" fill="none" stroke="#333" stroke-width="1"/><circle cx="5" cy="0" r="3.4" fill="none" stroke="#333" stroke-width="1"/><path d="M0.4 0 h1.2" stroke="#333"/></g>`})
 +sparkle(118,34,.8)+sparkle(30,20,.6));};
A['30']=()=>{const P='a30',u=U(P),R=rng(301);return svg('30',`<rect width="200" height="130" fill="#3a1f2e"/><path d="M60 0 L140 0 L180 104 L20 104z" fill="rgba(255,240,180,.22)"/>`
 +`<path d="M0 0 h56 q-10 50 -30 104 h-26z" fill="#b71c1c"/><path d="M200 0 h-56 q10 50 30 104 h26z" fill="#b71c1c"/>${[12,28,44].map(x=>`<path d="M${x} 0 q-4 50 -${x/2} 104" stroke="#7f0000" stroke-width="2" fill="none"/>`).join('')}${[188,172,156].map(x=>`<path d="M${x} 0 q4 50 ${(200-x)/2} 104" stroke="#7f0000" stroke-width="2" fill="none"/>`).join('')}`
 +`<path d="M0 0 h200 v12 q-100 10 -200 0z" fill="#d32f2f"/><path d="M0 12 q100 10 200 0" stroke="#ffca28" stroke-width="2" fill="none"/>`
 +`<rect x="0" y="104" width="200" height="26" fill="${u('floor')}"/><rect x="0" y="104" width="200" height="3" fill="#ffca28"/>`
 +man(P,100,108,.9,{robe:'robeT',hat:'none',hair:1,arm:'both',lady:1,extra:''})
 +`<g transform="translate(100 24)"><rect x="-38" y="-8" width="76" height="14" rx="3" fill="#fff8e1" stroke="#ffca28" stroke-width="1.4"/><text x="0" y="3" font-size="10" text-anchor="middle" fill="#b71c1c" font-weight="900" font-family="sans-serif">Break a leg!</text></g>`
 +[[60,100],[140,96],[150,102],[52,94]].map(([x,y])=>flower(x,y,1.2,['#f48fb1','#ffd54f','#fff','#ce93d8'][Math.floor(R()*4)])).join('')+sparkle(70,50)+sparkle(132,44,.8)+sparkle(160,70,.6));};
A['31']=()=>{const P='a31',u=U(P),R=rng(311);return svg('31',`<rect width="200" height="130" fill="${u('sky')}"/>`+cloud(150,20,.8)+cloud(60,30,.6)+water(P,R,78,{c:'sea'})
 +`<g transform="translate(120 84)"><path d="M-40 0 h80 l-10 14 h-60z" fill="${u('wood')}"/><path d="M-40 0 h80" stroke="#5d4037" stroke-width="2"/>${[[-20,52],[0,62],[20,48]].map(([x,h])=>`<path d="M${x} 0 v-${h}" stroke="#5d4037" stroke-width="2"/><path d="M${x-12} -${h-6} q12 4 24 0 v${h*0.45} q-12 4 -24 0z" fill="#fffaf0" stroke="#c9b48a" stroke-width=".6"/><path d="M${x} -${h} l8 3 l-8 3z" fill="#c62828"/>`).join('')}<path d="M-30 6 h60" stroke="#8d6e63" stroke-width="1" stroke-dasharray="3 3"/></g>`
 +`<g transform="translate(26 26)"><circle r="16" fill="#fff8e1" stroke="#8d6e63" stroke-width="1.5"/><path d="M0 -14 l3 14 l-3 14 l-3 -14z" fill="#c62828"/><path d="M-14 0 l14 3 l14 -3 l-14 -3z" fill="#455a64"/><text y="-17" font-size="6" text-anchor="middle" fill="#5d4037" font-weight="900">N</text></g>`
 +`<g transform="translate(46 116)"><path d="M-36 0 l36 -6 l36 6 v12 l-36 -6 l-36 6z" fill="${u('paper')}" stroke="#a07a4a"/><path d="M0 -6 v12" stroke="#a07a4a"/>${[-28,-20,-12].map(x=>`<path d="M${x} -1 h20" stroke="#8d8d8d" stroke-width=".6"/>`).join('')}<path d="M20 -4 q6 -2 10 4" stroke="#1565c0" stroke-width=".8" fill="none"/><path d="M30 -14 l-10 12" stroke="#5d4037" stroke-width="1.2"/><path d="M30 -14 q6 -6 10 -16 q-8 6 -10 16z" fill="#fff"/></g>`);};
A['32']=()=>{const P='a32',u=U(P),R=rng(321);return svg('32',land(P,R,{gy:104,amp:16,sky:'sky2'})
 +`<path d="M20 104 h160 v-6 h-160z" fill="#e8dcc0"/><path d="M14 98 h172 v-5 h-172z" fill="#f5ecd7"/>`
 +[30,64,136,170].map(x=>`<rect x="${x-6}" y="30" width="12" height="63" fill="#f3ead6"/>${[-3,0,3].map(d=>`<path d="M${x+d} 30 v63" stroke="#d8cbb0" stroke-width="1"/>`).join('')}<rect x="${x-9}" y="26" width="18" height="5" fill="#e8dcc0"/>`).join('')
 +`<path d="M14 26 h172 l-86 -18z" fill="#f5ecd7" stroke="#d8cbb0"/>`+crack(40,40,1,20,'rgba(140,120,90,.5)')+crack(166,60,.9,140,'rgba(140,120,90,.5)')
 +`<g transform="translate(86 52)"><path d="M-10 -10 q10 -6 20 0 v10 q-2 12 -10 14 q-8 -2 -10 -14z" fill="#ffd54f"/><path d="M-6 -3 q2 -2 4 0 M2 -3 q2 -2 4 0" stroke="#5d4037" stroke-width="1.2" fill="none"/><path d="M-5 4 q5 5 10 0" stroke="#5d4037" stroke-width="1.4" fill="none"/></g>`
 +`<g transform="translate(114 52)"><path d="M-10 -10 q10 -6 20 0 v10 q-2 12 -10 14 q-8 -2 -10 -14z" fill="#90caf9"/><path d="M-6 -1 q2 -2 4 0 M2 -1 q2 -2 4 0" stroke="#37474f" stroke-width="1.2" fill="none" transform="rotate(180 0 -2)"/><path d="M-5 7 q5 -5 10 0" stroke="#37474f" stroke-width="1.4" fill="none"/></g><path d="M86 38 q14 -8 28 0" stroke="#8d6e63" stroke-width=".8" fill="none"/>`
 +man(P,100,118,.62,{robe:'robeW',hat:'none',old:1,beard:'long',arm:'fwd',hold:'scroll'})+corners(P,R,{}));};
A['33']=()=>{const P='a33',u=U(P),R=rng(331);return svg('33',land(P,R,{gy:96,amp:20})
 +`<g>${Array.from({length:22},(_,i)=>`<path d="M${i*9.5} 96 v-26 l3 -4 l3 4 v26z" fill="${u('wood2')}" stroke="#7d4f2a" stroke-width=".5"/>`).join('')}<path d="M0 78 h200 M0 88 h200" stroke="#7d4f2a" stroke-width="1.6"/></g>`
 +`<g transform="translate(150 116)"><path d="M0 0 v-70" stroke="#8d6e63" stroke-width="2.4"/><rect x="-10" y="-60" width="20" height="16" fill="#b71c1c"/><text x="0" y="-49" font-size="6.5" text-anchor="middle" fill="#ffd54f" font-weight="900">SPQR</text><g transform="translate(0 -70)"><path d="M-12 -4 q6 -6 12 0 q6 -6 12 0 l-12 6z" fill="#d4a017"/><circle cx="0" cy="-4" r="3" fill="#d4a017"/></g></g>`
 +man(P,96,118,.86,{robe:'robeR',hat:'laurel',arm:'fwd',belt:'#d4a017',extra:`<path d="M-12 -38 q-10 20 -6 38 h8z" fill="#8e2a1f"/>`})
 +[[30,118],[50,120]].map(([x,y])=>man(P,x,y,.5,{robe:'robeR',hat:'helm',arm:'hold',hold:'staff'})).join('')+corners(P,R,{}));};
A['34']=()=>{const P='a34',u=U(P),R=rng(341);return svg('34',land(P,R,{gy:98,amp:22,farc:'mtnB'})
 +pine(P,150,104,1.9)+`<path d="M130 58 q-16 -2 -26 8" stroke="${u('trunk')}" stroke-width="3" fill="none"/>`
 +`<g transform="translate(110 64)"><path d="M-6 0 q0 -10 6 -12 q8 0 8 10 q-2 8 -8 8z" fill="#6d4c41"/><path d="M-2 -6 q-10 6 -12 14 q8 -4 12 -6z" fill="#5d4037"/><circle cx="4" cy="-8" r="4" fill="#8d6e63"/><path d="M7 -8 l4 1 l-3 2z" fill="#ffb300"/><circle cx="5" cy="-9" r="1" fill="#222"/><path d="M-4 0 l-2 6 M2 0 l1 6" stroke="#ffb300" stroke-width="1"/></g>`
 +`<g transform="translate(70 110)"><rect x="-20" y="-6" width="40" height="6" fill="${u('wood')}"/><rect x="-16" y="-10" width="22" height="4" fill="#e8d2a6" stroke="#8d6e63" stroke-width=".4"/>${[[-12,-8,'#222'],[-6,-8,'#fff'],[-9,-11,'#fff'],[0,-9,'#222'],[-3,-11,'#222']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="1.6" fill="${c}" stroke="#777" stroke-width=".3"/>`).join('')}<path d="M12 -10 h6 l-1 4 h-4z" fill="#e8e1cf"/><path d="M14 -12 q1 -3 0 -6" stroke="#fff" stroke-width=".8" fill="none"/></g>`
 +man(P,40,118,.74,{robe:'robeP',hat:'cap',beard:'long',arm:'hold',mood:'',extra:''})+corners(P,R,{}));};
A['35']=()=>{const P='a35',u=U(P),R=rng(351);return svg('35',land(P,R,{gy:94,amp:24,farc:'mtnB'})
 +pine(P,20,100,1.4)+pine(P,36,104,1)+pine(P,180,100,1.5)+pine(P,164,104,1.1)
 +`<g transform="translate(110 96)">${house(P,0,0,1.2,{thatch:1})}</g>`
 +`<ellipse cx="60" cy="116" rx="22" ry="6" fill="${u('water')}"/><g transform="translate(62 112)"><ellipse cx="0" cy="0" rx="4" ry="3" fill="#7cb342"/><circle cx="-2" cy="-3" r="1.4" fill="#7cb342"/><circle cx="2" cy="-3" r="1.4" fill="#7cb342"/></g>`+ripple(52,118,5)
 +man(P,150,118,.66,{robe:'robeK',hat:'straw',arm:'hold',hold:'staff'})+corners(P,R,{}));};
A['36']=()=>{const P='a36',u=U(P),R=rng(361);return svg('36',land(P,R,{gy:100,clouds:0,amp:18})
 +[[40,28,1.1],[100,20,1.3],[160,32,1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 4 q-6 -10 4 -14 q2 -12 16 -8 q10 -8 18 2 q10 2 6 14 q-4 6 -14 4 q-6 8 -16 2 q-10 4 -14 0z" fill="#fff" stroke="#cfd8dc" stroke-width=".8"/><path d="M-6 0 q0 -6 6 -6 q6 0 6 6 q0 4 -4 4 q-3 0 -3 -3" stroke="#b0bec5" stroke-width="1.2" fill="none"/></g>`).join('')
 +bamboo(170,110,56)+bamboo(182,112,44)+bamboo(12,110,48)
 +man(P,96,118,.86,{robe:'robeK',hat:'bald',arm:'both',mood:'o',extra:`<path d="M24 -58 l10 -26" stroke="#8d6e63" stroke-width="2.4"/><path d="M34 -84 l2 -6 l-5 3z" fill="#5d4037"/>`})
 +`<g stroke="#90a4ae" stroke-width="1.2" fill="none" opacity=".8"><path d="M60 70 q-10 -6 -4 -14 q6 -4 10 2"/><path d="M136 66 q10 -8 4 -16 q-6 -4 -10 2"/></g>`+corners(P,R,{}));};
/* ---------- 37～57 經典名篇・李賀 ---------- */
A['37']=()=>{const P='a37',u=U(P),R=rng(371);return svg('37',land(P,R,{gy:70,amp:16})+water(P,R,72)
 +`<path d="M0 118 q50 -6 100 0 t100 0 v12 h-200z" fill="#6d5236"/>`
 +Array.from({length:7},()=>{const x=(20+R()*160).toFixed(0),y=(86+R()*26).toFixed(0);return `<ellipse cx="${x}" cy="${y}" rx="12" ry="4.4" fill="#5e9a32"/><path d="M${x} ${y} l8 -2" stroke="#3e6b20" stroke-width=".8"/>`;}).join('')
 +[[40,90,1.3],[120,84,1.6],[168,96,1.2],[80,104,1.1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 22 q2 -12 0 -22" stroke="#3e6b20" stroke-width="1.2" fill="none"/><path d="M0 0 q-7 -4 -5 -12 q4 3 5 12 q-1 -9 0 -14 q1 5 0 14 q1 -9 5 -12 q2 8 -5 12z" fill="${u('lotus')}"/><circle cx="0" cy="-3" r="1.6" fill="#ffd54f"/></g>`).join('')+sparkle(120,66,.7)
 +`<path d="M140 74 q30 -8 60 -4 v8 h-60z" fill="${u('wood2')}"/>${[146,160,174,188].map(x=>`<path d="M${x} 74 v10" stroke="#7d4f2a" stroke-width="1.4"/>`).join('')}`
 +man(P,174,74,.5,{robe:'robeW',hat:'scholar',beard:1,arm:'fwd',dir:-1})+reeds(6,120,1)+reeds(194,120,.9));};
A['38']=()=>{const P='a38',u=U(P),R=rng(381);return svg('38',land(P,R,{gy:96,ground:'dirt'})
 +`<g transform="translate(174 92)"><circle r="12" fill="#fff" stroke="#c62828" stroke-width="3"/><circle r="6" fill="#fff" stroke="#c62828" stroke-width="3"/><circle r="1.6" fill="#c62828"/><path d="M0 12 v22" stroke="#8d6e63" stroke-width="2"/><path d="M-1 -2 l-10 -4" stroke="#5d4037" stroke-width="1.2"/></g>`
 +man(P,40,118,.72,{robe:'robeR',hat:'cap',arm:'hold',extra:`<path d="M-20 -44 q-10 18 0 34" stroke="#6d4c41" stroke-width="2" fill="none"/>`})
 +`<g transform="translate(102 118)"><path d="M-8 0 q-6 -8 0 -14 q-4 -6 4 -8 h8 q8 2 4 8 q6 6 0 14z" fill="#c9a25a"/><rect x="-3" y="-25" width="6" height="3" fill="#8d6e63"/><circle cx="0" cy="-27" r="3.2" fill="${u('coin')}" stroke="#b8860b" stroke-width=".6"/><rect x="-1" y="-28" width="2" height="2" fill="#7a5a10"/><path d="M0 -60 v32" stroke="#f9a825" stroke-width="1.4"/></g>`
 +man(P,128,116,.76,{robe:'robeBr',hat:'straw',old:1,beard:1,arm:'up',dir:-1,extra:`<g transform="translate(17 -58)"><path d="M0 0 l8 4" stroke="#8d6e63" stroke-width="1.6"/><path d="M8 0 q4 4 8 0 q0 6 -4 6 q-4 0 -4 -6z" fill="#8d6e63"/></g>`})
 +`<g transform="translate(150 118)"><path d="M-6 0 l2 -10 h8 l2 10z" fill="#8d6e63"/><ellipse cx="0" cy="-10" rx="5" ry="1.4" fill="#5d4037"/></g>`+corners(P,R,{}));};
A['39']=()=>{const P='a39',u=U(P),R=rng(391);return svg('39',wall(P,R,{wc:'wall2'})
 +`<g transform="translate(100 22)"><rect x="-34" y="-8" width="68" height="14" fill="#3e2723"/><text x="0" y="3" font-size="9" text-anchor="middle" fill="#ffd54f" font-weight="900" font-family="serif">咸亨酒店</text></g>`
 +`<rect x="10" y="80" width="130" height="36" fill="${u('wood')}"/><rect x="6" y="76" width="138" height="6" fill="${u('wood2')}"/>`
 +[[30,76],[50,76]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-8 0 q-4 -12 0 -18 h16 q4 6 0 18z" fill="#795548"/><rect x="-6" y="-22" width="12" height="4" fill="#c62828"/><text x="0" y="-7" font-size="6" fill="#fff" text-anchor="middle" font-weight="900">酒</text></g>`).join('')
 +`<g transform="translate(96 76)"><ellipse rx="10" ry="2.6" fill="#fff" stroke="#bdbdbd" stroke-width=".6"/>${[[-4,-1],[0,-2],[4,-1],[-2,-3],[2,-3]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="1.6" ry="1.1" fill="#8d6e63"/>`).join('')}</g>`
 +[[116,74],[122,75],[128,74]].map(([x,y])=>coin(P,x,y,.55)).join('')
 +man(P,160,116,.86,{robe:'robeK',hat:'none',arm:'fwd',dir:-1,beard:1,extra:`<path d="M-11 -52 q2 -10 11 -10 q9 0 11 10" stroke="#555" stroke-width="1" fill="none"/>`}));};
A['40']=()=>{const P='a40',u=U(P),R=rng(401);return svg('40',`<rect width="200" height="130" fill="${u('skyS')}"/><path d="M0 50 h200 v6 h-200z" fill="#8d9aa8"/>${[20,60,100,140,180].map(x=>`<path d="M${x} 56 v-20 l-12 -6" stroke="#6d7a88" stroke-width="2" fill="none"/>`).join('')}`
 +`<rect x="0" y="80" width="200" height="50" fill="#9e9e9e"/>${Array.from({length:12},(_,i)=>`<rect x="${i*18}" y="96" width="12" height="4" fill="#6d4c41"/>`).join('')}<path d="M0 94 h200 M0 102 h200" stroke="#616161" stroke-width="2"/>`
 +`<rect x="96" y="66" width="104" height="18" fill="#bdbdbd"/><rect x="96" y="66" width="104" height="3" fill="#e0e0e0"/><rect x="0" y="108" width="80" height="22" fill="#bdbdbd"/><rect x="0" y="108" width="80" height="3" fill="#e0e0e0"/>`
 +`<g transform="translate(110 92)"><path d="M-10 -2 q-2 -24 10 -26 q12 2 10 26z" fill="#263238"/><path d="M-8 -26 q-4 -6 0 -12 M8 -26 q4 -8 2 -14" stroke="#263238" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="0" cy="-34" r="7" fill="#263238"/><path d="M-9 -38 q9 -7 18 0 v-2 q-9 -6 -18 0z" fill="#111"/><path d="M-6 -2 v8 M6 -2 l4 6" stroke="#263238" stroke-width="4" stroke-linecap="round"/></g>`
 +`<g transform="translate(116 58)">${[[-6,0],[0,-2],[6,0],[-3,-5],[3,-5]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3" fill="${u('orange')}"/>`).join('')}<path d="M-8 2 q8 6 16 0" stroke="#5d4037" stroke-width=".8" fill="none"/></g>`
 +man(P,40,126,.62,{robe:'robeB',hat:'none',arm:'hold',mood:'sad',extra:`<path d="M6 -50 l1 3" stroke="#64b5f6" stroke-width="1.2"/>`})+tuft(194,130,1)+tuft(8,108,.9)+crack(150,74,.7,0,'rgba(80,80,80,.4)'));};
A['41']=()=>{const P='a41',u=U(P),R=rng(411);return svg('41',land(P,R,{gy:78,amp:14,sky:'dusk',clouds:1,sun:[150,40]})+water(P,R,80)
 +`<g transform="translate(120 80)"><path d="M-30 0 q30 -34 60 0" stroke="#cfc4ae" stroke-width="7" fill="none"/><path d="M-36 0 h72" stroke="#b9ab93" stroke-width="3"/><path d="M-30 0 q30 -34 60 0" stroke="rgba(0,0,0,.15)" stroke-width="1" fill="none"/></g><path d="M90 84 q30 26 60 0" stroke="rgba(207,196,174,.4)" stroke-width="5" fill="none"/>`
 +willow(P,28,84,1.6)+willow(P,186,82,1.2)
 +`<g transform="translate(76 108)"><path d="M-30 -2 h60 l-4 6 h-52z" fill="${u('wood')}"/></g>`+man(P,82,106,.56,{robe:'robeK',hat:'none',arm:'wave'})+`<path d="M60 70 l2 40" stroke="#8d6e63" stroke-width="1.6"/>`
 +[[30,118],[160,112],[110,124]].map(([x,y])=>ripple(x,y,8)).join('')+reeds(194,128,.9)+tuft(6,128,1));};
A['42']=()=>{const P='a42',u=U(P),R=rng(421);return svg('42',`<rect width="200" height="130" fill="${u('sky2')}"/>`+cloud(40,20,.7)+cloud(160,26,.6)
 +`<path d="${'M0 96 Q30 86 60 94 T120 90 T200 96 V130 H0z'}" fill="${u('mtn2')}"/><path d="M0 108 Q40 100 80 106 T160 102 T200 108 V130 H0z" fill="${u('mtn')}" opacity=".8"/>`
 +cloud(30,100,.9,.8)+cloud(170,104,1,.8)
 +`<path d="M60 130 Q80 60 110 56 Q140 60 160 130z" fill="${u('grass2')}"/><path d="M60 130 Q80 60 110 56" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none"/>`
 +man(P,104,70,.56,{robe:'robeB',hat:'scholar',beard:1,arm:'fwd',hold:'cup2'})+`<g transform="translate(124 66)"><path d="M-5 0 q-3 -8 0 -10 h10 q3 2 0 10z" fill="#795548"/></g>`
 +pine(P,146,92,.8)+bird(60,40)+bird(70,34,.8)+tuft(70,128,1)+tuft(150,128,1)+stone(84,129,.8));};
A['43']=()=>{const P='a43',u=U(P),R=rng(431);return svg('43',land(P,R,{gy:96,ground:'sand',amp:20,sky:'sky2'})
 +`<g>${Array.from({length:8},(_,i)=>`<rect x="${i*14}" y="62" width="14" height="22" fill="#c8b48e" stroke="#9e8a64" stroke-width=".6"/><rect x="${i*14}" y="56" width="6" height="6" fill="#c8b48e"/>`).join('')}<rect x="40" y="44" width="24" height="18" fill="#bfa97f"/><path d="M36 44 l16 -10 l16 10z" fill="#8e2a1f"/></g>`
 +horse(P,132,110,.7,-1,'#8d5a3a')+horse(P,166,114,.66,-1,'#e0e0e0','#9e9e9e')
 +man(P,70,118,.74,{robe:'robeBr',hat:'cap',old:1,beard:'long',arm:'hold',hold:'staff',mood:''})+`<path d="M150 98 h20 M146 104 h18" stroke="#c9b48a" stroke-width="1.4" stroke-linecap="round"/>`+corners(P,R,{flowers:false}));};
A['44']=()=>{const P='a44',u=U(P),R=rng(441);return svg('44',land(P,R,{gy:100,amp:22})
 +horse(P,92,114,1.05,1,'#6d4c41')+man(P,88,94,.6,{robe:'robeR',hat:'helm',lady:0,arm:'fwd',hold:'sword',belt:'#d4a017',extra:`<path d="M-10 -36 l-10 18 h10z" fill="#b71c1c"/>`})
 +rabbit(P,150,118,.8,1)+rabbit(P,170,116,.78,-1)+`<path d="M140 110 q4 -2 8 0" stroke="#c9b48a" stroke-width="1"/>`
 +`<path d="M24 60 v40" stroke="#8d6e63" stroke-width="1.6"/><path d="M24 62 h16 l-4 6 l4 6 h-16z" fill="#c62828"/><text x="31" y="71" font-size="6.5" fill="#fff" text-anchor="middle" font-weight="900">花</text>`+corners(P,R,{}));};
A['45']=()=>{const P='a45',u=U(P),R=rng(451);return svg('45',land(P,R,{gy:98})
 +`<rect x="70" y="104" width="60" height="6" fill="${u('wood')}"/><path d="M74 110 v8 M126 110 v8" stroke="#5d4037" stroke-width="3"/><rect x="82" y="98" width="30" height="6" fill="${u('paper')}" stroke="#bfa46a" stroke-width=".6"/><path d="M86 100 h20 M86 102 h14" stroke="#555" stroke-width=".6"/>`
 +kid(P,100,116,.6,{robe:'robeY',arm:'fwd',hold:'brush'})
 +man(P,48,118,.66,{robe:'robeBr',hat:'cap',beard:1,arm:'both',mood:'o'})+man(P,152,118,.66,{robe:'robeG',hat:'bun',arm:'both',dir:-1})+man(P,26,120,.56,{robe:'robeT',hat:'lady',lady:1,arm:'hold'})
 +[[70,62],[130,58],[100,50]].map(([x,y])=>coin(P,x,y,.8)).join('')+sparkle(100,66,.8)+corners(P,R,{}));};
A['46']=()=>{const P='a46',u=U(P),R=rng(461);return svg('46',land(P,R,{gy:104,amp:40,farc:'mtn',nearc:'leaf2'})
 +pine(P,30,80,1.1)+pine(P,170,76,1.2)+tree(P,150,92,1,'leaf')+`<path d="M60 104 q20 -30 60 -30 q30 0 40 30z" fill="${u('grass2')}"/>`
 +pavilion(P,104,82,1)
 +man(P,104,104,.52,{robe:'robeB',hat:'scholar',old:1,beard:'long',arm:'fwd',hold:'cup2'})+man(P,70,112,.46,{robe:'robeBr',hat:'straw',arm:'fwd',dir:1})+man(P,138,112,.46,{robe:'robeG',hat:'cap',arm:'fwd',dir:-1,hold:'cup'})
 +`<path d="M20 110 q40 10 70 4" stroke="${u('water')}" stroke-width="4" fill="none"/>`+bird(60,30)+bird(72,24,.8)+bird(150,20,.9)+corners(P,R,{}));};
A['47']=()=>{const P='a47',u=U(P),R=rng(471);return svg('47',land(P,R,{gy:110,amp:14,clouds:2})
 +`<path d="M24 34 h152 l-76 -22z" fill="#5d4037"/><rect x="20" y="34" width="160" height="8" fill="${u('beam')}"/>`
 +['禮','義','廉','恥'].map((t,i)=>{const x=40+i*40;return `<rect x="${x-6}" y="42" width="12" height="64" fill="${u('beam')}"/><rect x="${x-9}" y="104" width="18" height="6" fill="#b0a08a"/><rect x="${x-7}" y="56" width="14" height="16" fill="#fff8e1"/><text x="${x}" y="68" font-size="11" text-anchor="middle" fill="#8e2a1f" font-weight="900" font-family="serif">${t}</text>`;}).join('')
 +man(P,100,126,.52,{robe:'robeW',hat:'scholar',beard:1,arm:'up'})+sparkle(30,24,.6)+sparkle(176,22,.6)+corners(P,R,{}));};
A['48']=()=>{const P='a48',u=U(P),R=rng(481);return svg('48',land(P,R,{gy:104,clouds:0,amp:10})
 +`<g fill="#90a4ae"><ellipse cx="66" cy="20" rx="28" ry="9"/><circle cx="54" cy="16" r="8"/><circle cx="74" cy="13" r="10"/></g>`+Array.from({length:8},(_,i)=>`<path d="M${46+i*6} ${30+(i%2)*4} l-2 7" stroke="#64b5f6" stroke-width="1.2"/>`).join('')
 +`<path d="M24 104 L66 40 L110 104z" fill="#a1887f"/><path d="M36 104 L66 58 L96 104z" fill="#8d6e63"/><path d="M50 72 l16 -32 l10 16" stroke="#7cb342" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 98 h76" stroke="rgba(0,0,0,.15)" stroke-width="1.4"/>`+pine(P,66,46,.4)
 +`<g transform="translate(156 112)"><path d="M-14 0 q-2 -14 2 -16 h24 q4 2 2 16z" fill="#6d4c41"/><ellipse cx="0" cy="-16" rx="13" ry="3" fill="#1565c0"/><path d="M-6 -24 l2 8 M4 -26 l-2 10" stroke="#5c6bc0" stroke-width="1.2"/><path d="M-6 -24 q-2 -6 2 -8 M4 -26 q2 -6 -2 -8" stroke="#3949ab" stroke-width="2" fill="none"/></g>`
 +man(P,128,118,.7,{robe:'robeT',hat:'scholar',arm:'fwd',hold:'scroll'})+corners(P,R,{}));};
A['49']=()=>{const P='a49',u=U(P),R=rng(491);return svg('49',land(P,R,{gy:72,amp:12,sky:'sky2',sun:[160,24]})+water(P,R,76)
 +`<g transform="translate(60 92)"><rect x="-26" y="-6" width="52" height="8" fill="#b0a08a"/>${[0,1,2].map(i=>{const w=50-i*12,y=-6-i*18;return `<rect x="${-w/2+4}" y="${y-14}" width="${w-8}" height="14" fill="${u('beam')}"/><path d="M${-w/2-6} ${y-14} q${w/2+6} -8 ${w+12} 0 l-6 -6 h${-w} z" fill="#d4a017"/>`;}).join('')}<path d="M-20 -14 h40 M-14 -32 h28" stroke="#8e2a1f" stroke-width="1.2"/></g>`
 +boat(P,140,96,.6)+boat(P,176,110,.5)+`<path d="M140 84 v-12 l8 8z" fill="#fff"/>`
 +man(P,110,96,.5,{robe:'robeB',hat:'scholar',beard:1,arm:'hold',mood:'sad'})+bird(120,40)+bird(132,34,.8)+reeds(194,128,1)+reeds(186,128,.8)+tuft(6,128,1));};
A['50']=()=>{const P='a50',u=U(P),R=rng(501);return svg('50',wall(P,R,{wc:'wall2'})
 +`<rect x="16" y="20" width="54" height="40" fill="${u('sky')}" stroke="${u('wood')}" stroke-width="3"/><path d="M43 20 v40 M16 40 h54" stroke="#8d6e63" stroke-width="1.4"/>`
 +`<path d="M16 50 q20 -6 54 -2" stroke="#6d4c41" stroke-width="2" fill="none"/><g transform="translate(36 46)"><ellipse rx="5" ry="3.4" fill="#263238"/><circle cx="4" cy="-2" r="2.4" fill="#263238"/><path d="M6 -2 l3 1 l-3 1z" fill="#555"/></g><g transform="translate(52 46)"><ellipse rx="4" ry="3" fill="#37474f"/><circle cx="-3" cy="-2" r="2" fill="#37474f"/><path d="M-5 -2 l-3 1 l3 1z" fill="#555"/></g><path d="M44 44 h2" stroke="#8bc34a" stroke-width="2"/>`
 +`<g transform="translate(130 104)"><rect x="-40" y="-6" width="80" height="12" fill="${u('wood')}"/><rect x="-40" y="-14" width="80" height="8" fill="#f5ecd7"/><circle cx="-26" cy="-18" r="7" fill="${u('face')}"/><path d="M-33 -20 q7 -8 14 0" fill="#e0e0e0"/><path d="M-20 -16 h50" stroke="#c9a25a" stroke-width="6"/></g>`
 +man(P,96,118,.7,{robe:'robeB',hat:'scholar',arm:'fwd',hold:'scroll',dir:1,mood:'sad'}));};
A['51']=()=>{const P='a51',u=U(P),R=rng(511);return svg('51',land(P,R,{gy:96,amp:28,sky:'skyS',clouds:2})
 +Array.from({length:22},()=>{const x=(R()*200).toFixed(0),y=(R()*90).toFixed(0);return `<path d="M${x} ${y} l-2 6" stroke="#9fb8d8" stroke-width="1"/>`;}).join('')
 +`<g transform="translate(100 108)"><rect x="-34" y="-30" width="68" height="30" fill="#d7c4a0" stroke="#8d6e63"/><path d="M-42 -28 l42 -20 l42 20z" fill="#9e8a64"/><path d="M-30 -36 l8 0 M10 -42 l8 4" stroke="#6d5a3a" stroke-width="1"/><rect x="-24" y="-24" width="24" height="16" fill="#fff3c4" stroke="#8d6e63"/><rect x="8" y="-18" width="12" height="18" fill="${u('wood')}"/></g>`
 +man(P,92,104,.34,{robe:'robeK',hat:'none',arm:'hold',hold:'scroll'})+`<g transform="translate(120 106)"><path d="M-4 0 h8 l-1 -6 h-6z" fill="#90a4ae"/><path d="M0 -14 v6" stroke="#64b5f6" stroke-width="1" stroke-dasharray="1 1.5"/></g>`
 +bamboo(170,100,50)+bamboo(180,102,38)+tree(P,26,100,1.1)+corners(P,R,{}));};
A['52']=()=>{const P='a52',u=U(P),R=rng(521);return svg('52',wall(P,R,{})
 +`<rect x="20" y="88" width="160" height="8" fill="${u('wood')}"/><path d="M28 96 v20 M172 96 v20" stroke="#5d4037" stroke-width="4"/>`
 +`<g transform="translate(60 84)"><ellipse rx="22" ry="5" fill="#fff" stroke="#90a4ae" stroke-width="1"/>${fish(0,-3,1.6,'#ff8a65')}</g>`
 +`<g transform="translate(140 84)"><ellipse rx="22" ry="5" fill="#fff" stroke="#90a4ae" stroke-width="1"/><g transform="translate(0 -5)"><ellipse rx="9" ry="6" fill="#6d4c41"/>${[-7,-2.5,2.5,7].map(x=>`<circle cx="${x}" cy="-6" r="2.4" fill="#5d4037"/>`).join('')}<ellipse cx="0" cy="1" rx="4" ry="3" fill="#8d6e63"/></g></g>`
 +man(P,100,80,.62,{robe:'robeG',hat:'scholar',beard:1,arm:'fwd',mood:'o'})+`<g fill="#8e2a1f" font-size="12" font-weight="900"><text x="86" y="34">?</text><text x="108" y="30">?</text></g>`);};
A['53']=()=>{const P='a53',u=U(P),R=rng(531);return svg('53',`<rect width="200" height="130" fill="#e9d2a4"/><path d="M0 0 h200 v16 q-100 -10 -200 0z" fill="#8e2a1f"/><path d="M0 16 q100 -10 200 0" stroke="#d4a017" stroke-width="2" fill="none"/>`
 +`<path d="M0 0 v130 M200 0 v130" stroke="#7d4f2a" stroke-width="6"/>${[40,80,120,160].map(x=>`<path d="M${x} 16 v96" stroke="rgba(140,100,50,.2)"/>`).join('')}`
 +`<rect y="110" width="200" height="20" fill="${u('floor')}"/>`
 +[[30,'robeR','crown'],[170,'robeG','cap']].map(([x,r,h],i)=>`<rect x="${x-18}" y="96" width="36" height="6" fill="${u('wood')}"/><g transform="translate(${x+(i?-12:12)} 94)"><path d="M-3 0 h6 l-1 -4 h-4z" fill="#d4a017"/></g>`+man(P,x,112,.66,{robe:r,hat:h,beard:1,arm:'hold',dir:i?-1:1,mood:'o'})).join('')
 +man(P,100,114,.74,{robe:'robeK',hat:'helm',arm:'up',hold:'',extra:`<path d="M17 -58 l14 -26" stroke="${'#cfd8dc'}" stroke-width="2.6" stroke-linecap="round"/><path d="M15 -56 l5 3" stroke="#d4a017" stroke-width="2"/>`})
 +`<path d="M126 34 q10 -8 20 2 M70 38 q-10 -8 -20 2" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>`+sparkle(132,26,.7,'#fff'));};
A['54']=()=>{const P='a54',u=U(P),R=rng(541);return svg('54',land(P,R,{gy:100,ground:'dirt',amp:14})
 +`<g transform="translate(150 70)"><path d="M-24 6 h48 l-4 -14 h-40z" fill="#c62828"/><path d="M-24 6 v30 M24 6 v30" stroke="#5d4037" stroke-width="2"/><path d="M-28 -8 q28 -10 56 0" fill="none" stroke="#ef9a9a" stroke-width="4"/></g>`
 +`<g transform="translate(82 64)"><path d="M-40 0 h80" stroke="#8d6e63" stroke-width="2.6" stroke-linecap="round"/>${Array.from({length:12},(_,i)=>`<path d="M${-32+i*6} -1.5 v3" stroke="#d4a017" stroke-width="1"/>`).join('')}<path d="M-6 0 v-10" stroke="#555" stroke-width="1"/><path d="M-30 0 l-6 16 h16 z" fill="none" stroke="#555" stroke-width=".8"/><g transform="translate(-28 18)"><path d="M-10 0 h20 l-3 8 h-14z" fill="#a1887f"/>${[[-5,-2],[0,-3],[5,-2]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="3" ry="4" fill="#7cb342"/>`).join('')}</g><path d="M26 0 v10" stroke="#555"/><path d="M22 10 h8 v8 h-8z" fill="#616161"/></g>`
 +man(P,82,118,.72,{robe:'robeBr',hat:'straw',arm:'up',dir:1,extra:''}).replace('<circle cx="17" cy="-58"','<circle cx="17" cy="-58"')
 +`<g transform="translate(40 118)"><path d="M-12 0 h24 l-3 -12 h-18z" fill="#a1887f"/>${[[-6,-14],[0,-16],[6,-14]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="4" ry="5" fill="#8bc34a"/>`).join('')}</g>`+corners(P,R,{}));};
A['55']=()=>{const P='a55',u=U(P),R=rng(551);return svg('55',land(P,R,{gy:96,amp:44,farc:'mtnB',nearc:'pine'})
 +bamboo(20,110,60)+bamboo(30,112,48)+bamboo(184,108,56)+tree(P,160,100,1.3,'leaf')+tree(P,140,104,1,'leaf2')
 +`<path d="M40 130 q30 -20 100 -24" stroke="${u('dirt')}" stroke-width="16" fill="none" stroke-linecap="round"/>`
 +`<g transform="translate(100 112)"><path d="M-22 -4 h34 l4 -10 h-36z" fill="${u('wood2')}"/><circle cx="-14" cy="-2" r="6" fill="none" stroke="#5d4037" stroke-width="2"/><circle cx="8" cy="-2" r="6" fill="none" stroke="#5d4037" stroke-width="2"/><path d="M-20 -14 l-12 -6" stroke="#8d6e63" stroke-width="2"/></g>`
 +man(P,70,118,.64,{robe:'robeBr',hat:'straw',arm:'fwd',extra:`<path d="M-6 -20 l4 4 M4 -14 l-3 5" stroke="#5d4037" stroke-width="1"/>`})+man(P,128,116,.6,{robe:'robeT',hat:'none',arm:'hold',hold:'hoe',dir:-1})
 +corners(P,R,{}));};
A['56']=()=>{const P='a56',u=U(P),R=rng(561);return svg('56',land(P,R,{gy:98,amp:26})
 +`<g transform="translate(104 104)"><rect x="-38" y="-34" width="76" height="34" fill="#e8d6b0" stroke="#8d6e63"/><path d="M-46 -32 l46 -20 l46 20z" fill="#c9a25a"/><path d="M-40 -34 l40 -16 M40 -34 l-40 -16" stroke="#a07a2a" stroke-width=".7"/><path d="M-30 -28 h28 v20 h-28z" fill="#fffaf0" stroke="#8d6e63"/>${[-26,-20,-14,-8].map(x=>`<path d="M${x} -28 v20" stroke="#8bc34a" stroke-width="1.2"/>`).join('')}<rect x="8" y="-22" width="22" height="22" fill="${u('wood')}"/>
 <path d="M-40 0 h80 v4 h-80z" fill="#9e9e9e"/><path d="M-38 0 q8 -3 16 0 M10 0 q10 -3 20 0" stroke="#7cb342" stroke-width="2.4"/><path d="M-38 4 q20 2 76 0" stroke="#6fa63c" stroke-width="1.4" opacity=".8"/></g>`
 +`<rect x="138" y="100" width="40" height="5" fill="${u('wood')}"/><path d="M142 105 v8 M174 105 v8" stroke="#5d4037" stroke-width="2.4"/><rect x="140" y="97" width="36" height="3" rx="1.5" fill="#6d4c41"/>${[0,1,2,3,4].map(i=>`<path d="M142 ${97.5+i*.5} h32" stroke="#e0d6c0" stroke-width=".3"/>`).join('')}`
 +man(P,158,118,.56,{robe:'robeW',hat:'scholar',beard:'long',arm:'hold'})+`<g fill="#5d4037" font-size="7"><text x="176" y="84">♪</text></g>`+crane(40,86,.9,1)+corners(P,R,{}));};
A['57']=()=>{const P='a57',u=U(P),R=rng(571);return svg('57',`<rect width="200" height="130" fill="${u('skyN')}"/>`+stars(R,30,70)+moon(P,160,26,11,1)
 +`<path d="M0 84 L30 60 L54 78 L80 50 L104 74 L130 56 L160 76 L200 62 V100 H0z" fill="#2b3560"/>`
 +`<path d="M0 98 Q50 90 100 96 T200 94 V130 H0z" fill="#e9e4d6"/><path d="M0 110 Q60 104 120 110 T200 108" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`
 +horse(P,100,118,1.25,1,'#a1887f','#4e342e').replace('</g>',`<g fill="none" stroke="#f2c14e" stroke-width="1.1" stroke-linecap="round"><path d="M23.5 -38.5 L28 -31"/><path d="M28.5 -31.5 Q31.5 -33 34 -30.5"/><path d="M28 -31 Q30 -28.6 32.8 -28.8"/><path d="M22.5 -39.2 Q25 -41 27.5 -40.2"/><path d="M28.6 -30.4 Q22 -27 16.5 -24.5" stroke="#c99a2e" stroke-width=".9"/></g><g fill="#ffd54f" stroke="#b8860b" stroke-width=".3"><circle cx="28.2" cy="-31.2" r="1.15"/><circle cx="23.4" cy="-38.8" r=".9"/><circle cx="31.4" cy="-32.6" r=".7"/></g></g>`)
 +`<path d="M60 112 h-20 M58 104 h-24 M62 96 h-14" stroke="#fff" stroke-width="1.4" opacity=".7" stroke-linecap="round"/>`
 +Array.from({length:6},()=>`<circle cx="${(30+R()*60).toFixed(0)}" cy="${(110+R()*14).toFixed(0)}" r="${(1+R()*1.6).toFixed(1)}" fill="#fff" opacity=".7"/>`).join('')
 +tuft(8,128,1,'#8a8a6a','#aaa98a')+tuft(194,128,1,'#8a8a6a','#aaa98a')+stone(180,129,.8,'#bdb3a0'));};

/* ---------- 58～61 晚清四位 ---------- */
const fox=(x,y,s=1,dir=1)=>`<g transform="translate(${x} ${y}) scale(${s*dir} ${s})"><ellipse cx="-2" cy="1" rx="15" ry="2.4" fill="rgba(0,0,0,.22)"/><path d="M-6 0 q-16 -1 -18 -15 q7 7 16 4z" fill="#e8822a"/><path d="M-22 -13 q-4 -5 0 -7 q4 3 0 7z" fill="#fff"/><path d="M-8 0 q-2 -17 6 -21 q9 2 9 21z" fill="#f0923a"/><path d="M-1 -4 q2 -9 6 -11 q2 9 -1 15z" fill="#fff3e0"/><circle cx="4" cy="-24" r="6.8" fill="#f0923a"/><path d="M-1 -28 l-1 -9 l6 5z M6 -29 l3 -8 l2 8z" fill="#e07a20"/><path d="M0 -30 l0 -4 l2 3z M7 -31 l1 -3 l1 3z" fill="#3a2a20"/><path d="M9 -23 l7 2.5 l-7 2.5z" fill="#f0923a"/><circle cx="16" cy="-20.5" r="1.1" fill="#222"/><path d="M4 -23 q1.5 1.2 3 0" stroke="#222" stroke-width=".9" fill="none"/><circle cx="7" cy="-25.5" r="1.4" fill="#7fffd4"/><circle cx="7" cy="-25.5" r="3" fill="rgba(127,255,212,.25)"/></g>`;
const wisp=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="rgba(80,240,210,.18)"/><path d="M0 4 q-5 -3 -2 -9 q1 3 3 2 q-1 -4 2 -7 q4 6 1 14z" fill="#8ff5e0"/><circle cy="1" r="2" fill="#e8fffa"/></g>`;
const ghost=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 6 q0 -18 8 -18 q8 0 8 18 l-2.6 -3 l-2.7 3 l-2.7 -3 l-2.7 3 l-2.7 -3z" fill="#f4f7ff" stroke="#c9d3ea" stroke-width=".7"/><circle cx="-2.6" cy="-4" r="1.3" fill="#3a3a5a"/><circle cx="2.6" cy="-4" r="1.3" fill="#3a3a5a"/><ellipse cx="0" cy="0" rx="1.2" ry="1.6" fill="#3a3a5a"/><path d="M8 0 q5 -1 6 -4" stroke="#f4f7ff" stroke-width="2.4" stroke-linecap="round" fill="none"/></g>`;
const ingot=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0 q0 -6 4 -6 q2 3 5 3 q3 0 5 -3 q4 0 4 6z" fill="#ffd54f" stroke="#b8860b" stroke-width=".8"/><ellipse cx="0" cy="-3.5" rx="3.6" ry="2.4" fill="#ffe28a" stroke="#b8860b" stroke-width=".6"/></g>`;
const book=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="4" rx=".8" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width=".5"/><rect x="${x+1}" y="${y+1}" width="${w-2}" height="1" fill="rgba(255,255,255,.5)"/>`;
A['58']=()=>{const P='a58',u=U(P),R=rng(581);return svg('58',`<rect width="200" height="130" fill="${u('skyN')}"/>`+stars(R,30,60)+moon(P,150,24,12)
 +`<circle cx="150" cy="24" r="24" fill="rgba(255,240,190,.12)"/>`
 +`<path d="${'M0 86 Q40 70 80 84 T160 78 T200 84 V100 H0z'}" fill="#2a3462"/>`
 +`<path d="M0 98 Q50 92 100 98 T200 96 V130 H0z" fill="${u('grassN')}"/>`
 +willow(P,26,104,1.05)
 +`<g transform="translate(166 100)"><path d="M-22 0 v-20 h44 v20z" fill="#5a4636"/><path d="M-27 -20 l27 -15 l27 15z" fill="#3e2f26"/><rect x="-7" y="-15" width="14" height="10" fill="#ffd27a"/><rect x="-7" y="-15" width="14" height="10" fill="rgba(255,210,120,.5)" filter="blur(2px)"/><path d="M0 -15 v10 M-7 -10 h14" stroke="#5a4636" stroke-width="1"/></g>`
 +`<g transform="translate(118 112)"><rect x="-18" y="-10" width="36" height="3" rx="1" fill="#8d6e63"/><path d="M-15 -7 v10 M15 -7 v10" stroke="#6d4c41" stroke-width="2"/><path d="M-10 -10 q2 -7 7 -7 q5 0 6 7z" fill="#c9b79c"/><path d="M3 -15 q4 -2 5 2" stroke="#c9b79c" stroke-width="1.4" fill="none"/><rect x="6" y="-14" width="7" height="4" rx="1" fill="#e8e1cf"/></g>`
 +man(P,88,118,.9,{robe:'robeBr',hat:'scholar',arm:'fwd',hold:'brush',beard:'short'})
 +`<g transform="translate(97 84)"><rect x="-1" y="-8" width="12" height="15" rx="1" fill="${u('paper')}" stroke="#a07a4a" stroke-width=".6"/><path d="M2 -5 h6 M2 -2 h6 M2 1 h5" stroke="#555" stroke-width=".5"/></g>`
 +fox(150,121,.95,-1)+wisp(60,70,.9)+wisp(132,62,.75)+wisp(184,70,.6)
 +tuft(8,128,1,'#3f5a46','#56724e')+tuft(194,128,1,'#3f5a46','#56724e'));};
A['59']=()=>{const P='a59',u=U(P),R=rng(591);return svg('59',land(P,R,{sky:'dusk',gy:100,clouds:1,amp:14,sun:[34,40]})
 +`<g transform="translate(150 104)"><path d="M-30 0 v-26 h60 v26z" fill="#c9a77a"/><path d="M-38 -24 q38 -26 76 0 q-38 -8 -76 0z" fill="#a8864a"/><path d="M-38 -24 q38 -30 76 0" stroke="#7a5a2a" stroke-width="1.2" fill="none"/>${Array.from({length:12},(_,i)=>`<path d="M${-34+i*6} -24 l-2 5" stroke="#7a5a2a" stroke-width=".8"/>`).join('')}<rect x="-8" y="-20" width="16" height="20" fill="#5d4037"/><rect x="-24" y="-20" width="12" height="9" fill="#ffd27a"/>${tag(0,-30,'閱微草堂','#6a3a1a',6)}</g>`
 +ghost(186,86,.9)
 +`<g transform="translate(64 112)"><rect x="-22" y="-12" width="44" height="3" rx="1" fill="#8d6e63"/><path d="M-19 -9 v11 M19 -9 v11" stroke="#6d4c41" stroke-width="2"/>${book(-18,-16,16,'#3f5f96')+book(-17,-20,14,'#a83a2e')+book(-18,-24,15,'#3f8a52')+book(-16,-28,12,'#d1a034')}<path d="M6 -12 q0 -6 5 -6 q5 0 5 6z" fill="#e8e1cf"/><path d="M11 -18 q-3 -4 0 -7 q3 3 0 7z" fill="#ffb74d"/><circle cx="11" cy="-21" r="4" fill="rgba(255,200,90,.35)"/></g>`
 +man(P,104,120,.95,{robe:'robeT',hat:'cap',old:1,beard:'long',arm:'hold',extra:`<path d="M3 -43 L28 -30" stroke="#5d4037" stroke-width="1.8" stroke-linecap="round"/><path d="M25 -32 q1 6 6 3 l-1 -5z" fill="#3e2723"/><path d="M30 -34 q3 -5 0 -9 q-3 -4 1 -8" stroke="rgba(255,255,255,.75)" stroke-width="1.4" fill="none"/>`})
 +corners(P,R,{flowers:false}));};
A['60']=()=>{const P='a60',u=U(P),R=rng(601);return svg('60',land(P,R,{gy:66,amp:30,amp2:10,clouds:2})
 +`<g transform="translate(150 44)"><path d="M-8 0 v-6 h16 v6z" fill="#b71c1c"/><path d="M-11 -6 l11 -6 l11 6z" fill="#5d4037"/></g>`
 +water(P,R,70)
 +[[30,100],[52,108],[142,104],[168,112],[118,96]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><ellipse rx="9" ry="3" fill="#5e9a32"/><path d="M0 -2 v-6" stroke="#4b7a23" stroke-width="1"/>${i%2?'':`<path d="M0 -8 q-4 -5 0 -10 q4 5 0 10z" fill="${u('lotus')}"/><path d="M0 -8 q-6 -2 -6 -7 q4 1 6 7z M0 -8 q6 -2 6 -7 q-4 1 -6 7z" fill="#f8bbd0"/>`}</g>`).join('')
 +boat(P,150,86,.55)+willow(P,184,76,.9)
 +`<path d="M60 130 q20 -14 60 -16 q40 2 60 16z" fill="${u('dirt')}"/>`
 +man(P,96,124,.95,{robe:'robeBr',hat:'straw',arm:'up',hold:'staff',legs:'run2',extra:`<g transform="translate(17 -82)"><circle r="5.5" fill="none" stroke="#d4a017" stroke-width="2"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(5.5*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(5.5*Math.sin(a*Math.PI/180)).toFixed(1)}" r="1.4" fill="#ffd54f" stroke="#a07610" stroke-width=".4"/>`).join('')}</g><g transform="translate(-16 -40)"><rect x="-7" y="-9" width="11" height="15" rx="1.5" fill="#8d5a3a" stroke="#5d3a22" stroke-width=".8"/><path d="M-7 -3 h11" stroke="#5d3a22" stroke-width=".8"/><path d="M-3 -1 h3 M-1.5 -2.5 v3" stroke="#ffcdd2" stroke-width="1.2"/></g><path d="M22 -78 q4 -3 6 0 M24 -84 q5 -2 7 1" stroke="#ffd54f" stroke-width="1" fill="none"/>`})
 +tuft(8,128,1)+tuft(192,128,1)+stone(176,129,.8));};
A['61']=()=>{const P='a61',u=U(P),R=rng(611);return svg('61',wall(P,R,{fy:112})
 +`<rect x="64" y="18" width="72" height="20" rx="2" fill="#1d1b22" stroke="#d4a017" stroke-width="2"/><text x="100" y="33" font-size="12" text-anchor="middle" fill="#ffd54f" font-family="serif" font-weight="900">明鏡高懸</text>`
 +lantern(26,24,1.3)+lantern(174,24,1.3)
 +`<rect x="70" y="84" width="60" height="28" fill="#a83a2e"/><rect x="66" y="80" width="68" height="5" fill="#7a2418"/><path d="M76 92 h48 M76 102 h48" stroke="rgba(255,213,79,.5)" stroke-width="1"/>`
 +man(P,100,84,.78,{robe:'robeB',hat:'cap',arm:'fwd',beard:'short',extra:`<circle cx="0" cy="-73.5" r="3.2" fill="#e53935" stroke="#7a1010" stroke-width=".6"/><path d="M5 -64 q12 2 18 12" stroke="#2e7d32" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="23" cy="-52" r="2.2" fill="#1565c0" stroke="#ffd54f" stroke-width=".8"/><rect x="-7" y="-32" width="14" height="12" fill="#f5d07a" stroke="#a07610" stroke-width=".6"/><path d="M-4 -26 q4 -4 8 0" stroke="#3f5f96" stroke-width="1" fill="none"/>`})
 +ingot(124,82,1.1)+ingot(134,80,.9)+`<rect x="113" y="74" width="7" height="10" rx="1" fill="#e53935" stroke="#ffd54f" stroke-width=".6"/><text x="116.5" y="81.5" font-size="5" text-anchor="middle" fill="#ffd54f" font-weight="900">賀</text>`
 +man(P,154,120,.82,{robe:'robeY',hat:'cap',arm:'fwd',lean:-22,mood:'o',dir:-1,extra:`<g transform="translate(26 -32)">${ingot(0,0,1.1)}</g>`})
 +coin(P,40,118,1)+coin(P,50,121,.8)+coin(P,184,120,.9)+sparkle(126,70,1)+sparkle(144,66,.8));};
})();