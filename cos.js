/* ================= 👘 每位人物的朝代服裝＋結局背景 ================= */
(function(){
const sway=(cx,cy,a,dur)=>`<animateTransform attributeName="transform" type="rotate" values="${-a} ${cx} ${cy};${a} ${cx} ${cy};${-a} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#ffdcc0"/>`;
const shoes=c=>`<ellipse cx="108" cy="347" rx="15" ry="7" fill="${c||'#2b2320'}"/><ellipse cx="152" cy="347" rx="15" ry="7" fill="${c||'#2b2320'}"/>`;
/* ---------- 道具 ---------- */
const PROP={
  scroll:(x,y)=>`<g transform="translate(${x} ${y}) rotate(18)"><rect x="-7" y="-2" width="14" height="50" rx="3" fill="#fff8dc" stroke="#c9a66b" stroke-width="2"/><rect x="-9" y="-5" width="18" height="6" rx="3" fill="#8b4513"/><rect x="-9" y="45" width="18" height="6" rx="3" fill="#8b4513"/></g>`,
  brush:(x,y)=>`<g transform="translate(${x} ${y}) rotate(20)"><rect x="-3" y="-4" width="6" height="52" rx="2" fill="#6b4226"/><path d="M-5 48 Q0 66 5 48Z" fill="#222"/><rect x="-4" y="-6" width="8" height="5" rx="2" fill="#c9a66b"/></g>`,
  book:(x,y)=>`<g transform="translate(${x} ${y}) rotate(-8)"><rect x="-16" y="-2" width="30" height="38" rx="2" fill="#3b5998"/><rect x="-13" y="1" width="24" height="32" fill="#f5ecd2"/><path d="M-9 8 h16 M-9 14 h16 M-9 20 h12" stroke="#8a7a5a" stroke-width="1.5"/></g>`,
  fan:(x,y)=>`<g transform="translate(${x} ${y}) rotate(-10)"><rect x="-2" y="18" width="4" height="26" rx="2" fill="#8b5a2b"/><path d="M0 20 Q-26 0 -18 -30 Q0 -40 18 -30 Q26 0 0 20Z" fill="#f8f6f0" stroke="#bbb" stroke-width="1.5"/><path d="M0 18 L-12 -26 M0 18 L0 -34 M0 18 L12 -26" stroke="#ccc" stroke-width="1.2"/></g>`,
  chrys:(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-1.5" y="0" width="3" height="40" fill="#4f8a3a"/>${[0,1,2,3,4,5,6,7].map(i=>`<ellipse cx="0" cy="-8" rx="3.5" ry="8" fill="#f2b705" transform="rotate(${i*45})"/>`).join('')}<circle r="4" fill="#e08a00"/></g>`,
  pipa:(x,y)=>`<g transform="translate(${x} ${y}) rotate(25)"><ellipse cx="0" cy="22" rx="16" ry="22" fill="#b5651d" stroke="#7a3e12" stroke-width="2"/><rect x="-3" y="-26" width="6" height="34" fill="#7a3e12"/><path d="M-2 -24 V40 M2 -24 V40" stroke="#f5e6c8" stroke-width=".8"/></g>`,
  hoe:(x,y)=>`<g transform="translate(${x} ${y}) rotate(14)"><rect x="-2.5" y="-30" width="5" height="90" rx="2" fill="#8b5a2b"/><path d="M-3 -30 h18 v10 h-18z" fill="#777"/></g>`,
  map:(x,y)=>`<g transform="translate(${x} ${y}) rotate(14)"><rect x="-6" y="-2" width="12" height="48" rx="5" fill="#e8d5a8" stroke="#a0804a" stroke-width="2"/><path d="M-3 10 q3 4 0 8 q-3 4 0 8" stroke="#6a9ac0" stroke-width="1.5" fill="none"/></g>`,
  staff:(x,y)=>`<g transform="translate(${x} ${y}) rotate(6)"><rect x="-2.5" y="-50" width="5" height="130" rx="2" fill="#8b6b3a"/><circle cx="0" cy="-52" r="5" fill="#6b4a2a"/></g>`,
  chalk:(x,y)=>`<g transform="translate(${x} ${y}) rotate(-30)"><rect x="-2.5" y="-14" width="5" height="16" rx="2" fill="#fff" stroke="#ccc"/></g>`,
  bag:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-10 6 Q0 -10 10 6" stroke="#5a3a22" stroke-width="2.5" fill="none"/><rect x="-14" y="6" width="28" height="22" rx="4" fill="#c0392b"/><rect x="-14" y="6" width="28" height="6" rx="3" fill="#a02a20"/><circle cx="0" cy="15" r="2" fill="#f2c94c"/></g>`,
  map2:(x,y)=>`<g transform="translate(${x} ${y}) rotate(-6)"><path d="M-16 0 l11 4 l10 -4 l11 4 v30 l-11 -4 l-10 4 l-11 -4z" fill="#f5ecd2" stroke="#a0804a" stroke-width="1.5"/><path d="M-5 4 v30 M5 0 v30" stroke="#c9b08a"/><path d="M-12 14 q8 6 16 -2 t12 4" stroke="#c0392b" stroke-width="1.5" fill="none" stroke-dasharray="3 2"/></g>`,
  orchid:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 40 Q-4 10 -14 -14 M0 40 Q2 8 10 -18 M0 40 Q-1 14 0 -24" stroke="#3f8a4a" stroke-width="2.5" fill="none"/><circle cx="-14" cy="-14" r="4" fill="#c79ae0"/><circle cx="10" cy="-18" r="4" fill="#c79ae0"/><circle cx="0" cy="-24" r="4" fill="#b07fd0"/></g>`,
};
/* ---------- 前景（坐著、蹲著時擋住下半身） ---------- */
const FRONT={
  desk:c=>`<rect x="34" y="284" width="192" height="14" rx="4" fill="#8b5a2b"/><rect x="34" y="284" width="192" height="4" rx="2" fill="#b07a45"/><rect x="40" y="298" width="180" height="62" fill="#7a4a22"/><rect x="40" y="298" width="180" height="5" fill="#5e3818"/><path d="M60 318 h140 M60 340 h140" stroke="#6b3e1c" stroke-width="2"/>
    <rect x="70" y="274" width="62" height="12" fill="#fdf8ea" stroke="#d8c9a0"/><path d="M78 278 h40 M78 282 h30" stroke="#555" stroke-width="1.2"/><ellipse cx="160" cy="280" rx="14" ry="5" fill="#333"/><g transform="translate(186 266) rotate(60)"><rect x="-2" y="0" width="4" height="30" fill="#6b4226"/><path d="M-3 28 Q0 38 3 28Z" fill="#222"/></g>`,
  lectern:c=>`<rect x="50" y="286" width="160" height="12" rx="3" fill="#8b5a2b"/><rect x="56" y="298" width="148" height="62" fill="#6e4422"/><path d="M70 318 h120 M70 340 h120" stroke="#5a361a" stroke-width="2"/><g transform="translate(108 262)">${[0,1,2,3,4,5,6].map(k=>`<rect x="${k*7}" y="0" width="6" height="26" fill="#e0c07a" stroke="#8a6a3a" stroke-width=".8"/>`).join('')}</g>`,
  qin:c=>`<rect x="36" y="294" width="188" height="66" fill="#6b4226"/><rect x="36" y="294" width="188" height="5" fill="#4e2e16"/><path d="M50 316 h160 M50 338 h160" stroke="#5a361a" stroke-width="2"/><path d="M30 280 Q130 268 230 280 L228 296 Q130 288 32 296Z" fill="#5c3317"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M36 ${282+k*1.8} Q130 ${270+k*1.8} 224 ${282+k*1.8}" stroke="#f0e0b8" stroke-width=".7" fill="none"/>`).join('')}${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(k=>`<circle cx="${60+k*12}" cy="${276-Math.sin(k/12*3.14)*3}" r="1.2" fill="#f5e6c8"/>`).join('')}`,
  boat:c=>`<path d="M14 300 Q130 318 246 300 L230 346 Q130 362 30 346Z" fill="#7a4a24"/><path d="M14 300 Q130 318 246 300" fill="none" stroke="#a8743f" stroke-width="5"/>${[0,1,2].map(k=>`<path d="M${26+k*6} ${312+k*11} Q130 ${330+k*11} ${234-k*6} ${312+k*11}" stroke="#5e3818" stroke-width="2" fill="none"/>`).join('')}
    <g><path d="M0 352 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bde0f5" stroke-width="3" fill="none" opacity=".8"/><animateTransform attributeName="transform" type="translate" values="0 0;-20 0;0 0" dur="3s" repeatCount="indefinite"/></g>`,
  bush:c=>`${[[40,300],[78,318],[118,328],[160,320],[200,304],[226,326],[60,340],[140,346],[200,344]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="22" fill="${i%2?'#4f8a3a':'#5f9a45'}"/>${[0,1,2,3,4,5,6,7].map(k=>`<ellipse cx="${(i%3-1)*6}" cy="-14" rx="3" ry="7" fill="${i%2?'#f2b705':'#ffd54f'}" transform="rotate(${k*45} ${(i%3-1)*6} -8)"/>`).join('')}</g>`).join('')}`,
  bridge:c=>`<path d="M0 330 Q130 300 260 330 L260 360 L0 360Z" fill="#a0522d"/><path d="M0 312 Q130 282 260 312" stroke="#c0392b" stroke-width="6" fill="none"/>${[30,70,110,150,190,230].map(x=>`<rect x="${x-3}" y="${300-Math.sin((x/260)*3.14)*28+10}" width="6" height="34" fill="#c0392b"/>`).join('')}<rect x="22" y="250" width="58" height="30" rx="3" fill="#f5ecd2" stroke="#6b4a2a" stroke-width="2"/><text x="51" y="270" font-size="11" text-anchor="middle" fill="#5a3a22">此橋不能過</text><rect x="49" y="280" width="4" height="30" fill="#6b4a2a"/>`,
  ship:c=>`<path d="M0 298 L260 298 L250 360 L10 360Z" fill="#6b3e1c"/><rect x="0" y="288" width="260" height="12" fill="#8b5a2b"/>${[20,60,100,160,200,240].map(x=>`<rect x="${x-3}" y="268" width="6" height="22" fill="#8b5a2b"/>`).join('')}<rect x="0" y="266" width="260" height="6" fill="#a0703a"/><path d="M0 320 h260 M0 342 h260" stroke="#4e2c12" stroke-width="2"/><circle cx="40" cy="318" r="7" fill="#2b2b2b"/><circle cx="220" cy="318" r="7" fill="#2b2b2b"/>`,
  stage:c=>`<path d="M0 344 L260 344 L260 360 L0 360Z" fill="#8b5a2b"/><rect x="0" y="340" width="260" height="6" fill="#b07a45"/>`,
  rock:c=>`<path d="M26 318 Q50 292 100 298 Q130 286 170 296 Q220 290 236 322 L240 360 L22 360Z" fill="#8d8a80"/><path d="M60 312 Q90 304 120 310 M150 306 Q185 302 210 314" stroke="#6f6c63" stroke-width="3" fill="none"/>`,
};
/* ---------- 服裝樣式 ---------- */
function robeYuan(c){/* 唐宋 圓領袍：圓領、革帶、側開衩、窄袖 */
  return `<path fill="${c.robe}" stroke="${c.edge}" stroke-width="3"><animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M94 150 Q130 142 166 150 L184 336 Q130 348 76 336Z;M94 150 Q130 142 166 150 L187 334 Q132 350 78 338Z;M94 150 Q130 142 166 150 L184 336 Q130 348 76 336Z"/></path>
  ${c.patch?`<rect x="150" y="270" width="18" height="16" rx="2" fill="${c.patch}" transform="rotate(8 159 278)"/><rect x="92" y="296" width="16" height="14" rx="2" fill="${c.patch}" transform="rotate(-6 100 303)"/>`:''}
  <path d="M168 238 L178 334" stroke="${c.edge}" stroke-width="2"/><path d="M92 238 L82 334" stroke="${c.edge}" stroke-width="2"/>
  <path d="M106 150 Q130 172 154 150" fill="none" stroke="${c.edge}" stroke-width="5"/><path d="M130 165 L124 214" stroke="${c.edge}" stroke-width="2"/>
  <path d="M76 336 Q130 348 184 336 L186 343 Q130 356 74 343Z" fill="${c.edge}"/>${shoes(c.shoe)}
  <rect x="90" y="214" width="82" height="10" rx="4" fill="${c.belt}"/>${[100,116,132,148,162].map(x=>`<rect x="${x}" y="216" width="6" height="6" rx="1" fill="${c.plate||'#d4a017'}"/>`).join('')}`;}
function robeJiao(c){/* 交領右衽、寬袍大袖（先秦～魏晉） */
  return `<path fill="${c.robe}" stroke="${c.edge}" stroke-width="3"><animate attributeName="d" dur="3.4s" repeatCount="indefinite" values="M92 150 Q130 140 168 150 L192 338 Q130 352 68 338Z;M92 150 Q130 140 168 150 L196 336 Q132 354 70 340Z;M92 150 Q130 140 168 150 L192 338 Q130 352 68 338Z"/></path>
  <path d="M100 150 L156 228" stroke="${c.trim}" stroke-width="9"/><path d="M160 150 L132 186" stroke="${c.trim}" stroke-width="7"/>
  <path d="M68 338 Q130 352 192 338 L194 346 Q130 360 66 346Z" fill="${c.trim}"/>${shoes(c.shoe)}
  <path d="M88 212 Q130 222 172 212 L172 228 Q130 238 88 228Z" fill="${c.belt}"/>
  <g><path d="M150 230 l6 40 l-8 0z M140 230 l-2 36 l-7 -2z" fill="${c.belt}"/>${c.jade?`<circle cx="146" cy="276" r="6" fill="#7fd1a8" stroke="#3a8a6a" stroke-width="2"/>`:''}${sway(146,230,6,2.6)}</g>`;}
function sleevesWide(c,lp,rp){return `<g><path d="M96 156 Q56 172 40 230 Q52 252 80 236 Q84 200 106 182Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="3"/><path d="M40 230 Q52 252 80 236" fill="none" stroke="${c.trim}" stroke-width="7"/>${hand(58,222)}${lp||''}${sway(100,165,3,3.6)}</g>
  <g><path d="M164 156 Q204 174 216 232 Q204 252 178 236 Q176 200 154 182Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="3"/><path d="M216 232 Q204 252 178 236" fill="none" stroke="${c.trim}" stroke-width="7"/>${hand(200,222)}${rp||''}${sway(160,165,3,4)}</g>`;}
function sleevesNarrow(c,lp,rp){return `<g><path d="M96 158 Q58 170 46 214 Q60 226 76 214 Q84 188 104 180Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="3"/>${hand(54,210)}${lp||''}${sway(100,165,3,3.6)}</g>
  <g><path d="M164 158 Q200 172 206 216 Q192 226 178 216 Q172 190 156 180Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="3"/>${hand(199,214)}${rp||''}${sway(160,165,3,4)}</g>`;}
function beizi(c){/* 宋代女子：長褙子（對襟、滾邊）＋長裙 */
  return `<path fill="${c.skirt}"><animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M100 200 L160 200 L182 340 Q130 352 78 340Z;M100 200 L160 200 L185 338 Q132 354 80 342Z;M100 200 L160 200 L182 340 Q130 352 78 340Z"/></path>
  <path d="M94 150 Q130 142 166 150 L176 318 Q150 326 138 318 L130 170 L122 318 Q110 326 84 318Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="2.5"/>
  <path d="M130 160 L138 318 M130 160 L122 318" stroke="${c.trim}" stroke-width="6"/><path d="M84 318 Q100 326 122 318 M138 318 Q160 326 176 318" stroke="${c.trim}" stroke-width="5" fill="none"/>
  <path d="M112 152 Q130 166 148 152" fill="none" stroke="${c.inner}" stroke-width="6"/>${shoes(c.shoe)}
  <g><path d="M134 210 q4 30 -2 52" stroke="${c.ribbon}" stroke-width="3" fill="none"/>${sway(134,210,6,2.4)}</g>`;}
function robeMonk(c){/* 僧衣＋袈裟 */
  return robeJiao(Object.assign({},c,{trim:c.trim||c.edge}))+`<path d="M100 152 L178 300 L160 312 L88 172Z" fill="${c.kesa}" opacity=".95"/>${[0,1,2].map(k=>`<path d="M${108+k*16} ${168+k*28} l18 -8" stroke="${c.kesaL}" stroke-width="2"/>`).join('')}<circle cx="104" cy="170" r="5" fill="#d4a017"/>`;}
function robeChiton(c){/* 古希臘：白色長衫＋斜披外袍 */
  return `<path fill="${c.robe}" stroke="${c.edge}" stroke-width="3"><animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M94 150 Q130 142 166 150 L182 338 Q130 350 78 338Z;M94 150 Q130 142 166 150 L185 336 Q132 352 80 340Z;M94 150 Q130 142 166 150 L182 338 Q130 350 78 338Z"/></path>
  ${[110,130,150].map(x=>`<path d="M${x} 230 Q${x+2} 290 ${x-4} 338" stroke="${c.edge}" stroke-width="1.5" fill="none" opacity=".6"/>`).join('')}
  <path d="M78 330 Q130 342 182 330 L183 338 Q130 350 78 338Z" fill="${c.trim}"/>${Array.from({length:9},(_,i)=>`<rect x="${84+i*11}" y="331" width="6" height="4" fill="#fff"/>`).join('')}
  <path d="M96 150 Q120 150 170 230 L176 300 Q150 310 132 296 Q130 240 92 176Z" fill="${c.drape}" stroke="${c.drapeE}" stroke-width="2"/><path d="M110 170 Q140 220 150 290" stroke="${c.drapeE}" stroke-width="1.5" fill="none"/>
  <ellipse cx="108" cy="347" rx="15" ry="6" fill="#a0703a"/><ellipse cx="152" cy="347" rx="15" ry="6" fill="#a0703a"/><path d="M98 342 l20 -14 M142 342 l20 -14" stroke="#a0703a" stroke-width="2"/>`;}
function robeToga(c){/* 古羅馬：托加（紫邊） */
  return robeChiton(Object.assign({},c,{drape:c.robe,drapeE:c.edge}))+`<path d="M96 150 Q120 152 170 230" stroke="${c.trim}" stroke-width="8" fill="none"/><path d="M176 300 Q150 310 132 296" stroke="${c.trim}" stroke-width="6" fill="none"/>`;}
function doublet(c){/* 15 世紀歐洲：短上衣、披風、燈籠褲、長靴 */
  return `<path d="M88 152 L60 330 Q130 344 200 330 L172 152Z" fill="${c.cape}" opacity=".95"/>
  <path d="M106 262 L102 300 L116 300 L126 262Z M134 262 L144 300 L158 300 L154 262Z" fill="${c.hose}"/>
  <path d="M96 236 Q92 270 104 272 L156 272 Q168 270 164 236Z" fill="${c.pants}" stroke="${c.edge}" stroke-width="2"/>
  <path d="M96 296 h26 l2 46 h-30z M138 296 h26 l2 46 h-30z" fill="${c.boot}"/><ellipse cx="108" cy="345" rx="17" ry="6" fill="${c.boot}"/><ellipse cx="152" cy="345" rx="17" ry="6" fill="${c.boot}"/>
  <path d="M94 150 Q130 142 166 150 L170 244 Q130 252 90 244Z" fill="${c.robe}" stroke="${c.edge}" stroke-width="3"/>
  <path d="M112 150 Q130 160 148 150 L146 158 Q130 168 114 158Z" fill="#fff"/>${[172,188,204,220].map(y=>`<circle cx="130" cy="${y}" r="3" fill="#d4a017"/>`).join('')}
  <rect x="90" y="232" width="80" height="8" fill="#3a2a1a"/><rect x="124" y="231" width="12" height="10" fill="#d4a017"/>`;}
function modern(c){/* 現代老師：短上衣＋短裙／連身短裙 */
  const legs=`<path d="M110 266 L108 336 M150 266 L152 336" stroke="${c.leg}" stroke-width="13" stroke-linecap="round"/><path d="M98 340 q10 -10 20 0 v6 h-22z M142 340 q10 -10 20 0 v6 h-22z" fill="${c.shoe}"/>`;
  const skirt=`<path fill="${c.skirt}"><animate attributeName="d" dur="2.6s" repeatCount="indefinite" values="M96 222 L164 222 L178 272 Q130 282 82 272Z;M96 222 L164 222 L181 270 Q131 284 84 274Z;M96 222 L164 222 L178 272 Q130 282 82 272Z"/></path>`;
  const top=c.dress?`<path d="M98 150 Q130 142 162 150 L166 226 Q130 232 94 226Z" fill="${c.top}"/><rect x="94" y="218" width="72" height="7" fill="${c.belt}"/>`
    :`<path d="M98 150 Q130 142 162 150 L166 226 Q130 234 94 226Z" fill="${c.top}" stroke="${c.edge}" stroke-width="2"/><path d="M116 150 L130 170 L144 150" fill="none" stroke="${c.edge}" stroke-width="2.5"/>${[184,200].map(y=>`<circle cx="130" cy="${y}" r="2" fill="${c.edge}"/>`).join('')}`;
  return legs+skirt+top;}
function sleevesShort(c,lp,rp){const sl=c.dress?c.top:c.top;
  return `<g><path d="M100 152 Q80 158 74 180 L90 186 Q96 170 104 168Z" fill="${sl}" stroke="${c.edge}" stroke-width="2"/><path d="M80 184 Q66 200 60 214" stroke="${c.leg}" stroke-width="11" stroke-linecap="round"/>${hand(58,216)}${lp||''}${sway(100,165,3,3.6)}</g>
  <g><path d="M160 152 Q180 158 186 180 L170 186 Q164 170 156 168Z" fill="${sl}" stroke="${c.edge}" stroke-width="2"/><path d="M180 184 Q194 200 198 214" stroke="${c.leg}" stroke-width="11" stroke-linecap="round"/>${hand(199,216)}${rp||''}${sway(160,165,3,4)}</g>`;}
const STY={modern,yuan:robeYuan,jiao:robeJiao,beizi,monk:robeMonk,chiton:robeChiton,toga:robeToga,doublet};
const COS={
  dad:{sty:'yuan',robe:'#9c8a6e',edge:'#5e4f3a',belt:'#3a2e22',plate:'#8a7a5a',patch:'#b9a37f',shoe:'#3a2e22',sl:'n',r:'scroll'},          /* 杜甫：唐 圓領袍，舊衣補丁 */
  mom:{dy:40,front:'desk',sty:'beizi',robe:'#fce4ec',edge:'#d98ba5',trim:'#7fb59a',inner:'#fff',skirt:'#c8e6c9',ribbon:'#e57373',shoe:'#c2185b',sl:'n',r:'brush'}, /* 李清照：宋 褙子＋長裙，手拿菊花 */
  bro:{dy:44,front:'qin',sty:'yuan',robe:'#e8ecef',edge:'#8a9aa8',belt:'#4a5560',plate:'#b0bec5',shoe:'#37474f',sl:'n',r:''},          /* 王維：唐 素色圓領袍（詩佛） */
  gorilla:{dy:62,front:'bush',sty:'jiao',robe:'#c8b48a',edge:'#7a6440',trim:'#6b5232',belt:'#4f6b3a',shoe:'#4a3a28',sl:'w',r:'chrys',l:''},   /* 陶淵明：東晉 寬袍大袖（布衣），手拿菊花 */
  fish:{dy:34,front:'boat',sty:'yuan',robe:'#5f9ea0',edge:'#2f6b6e',belt:'#2b3a3a',plate:'#cfd8dc',shoe:'#263238',sl:'n',r:'scroll'},         /* 白居易：唐 青衫（江州司馬青衫濕） */
  pig:{dy:44,front:'lectern',sty:'jiao',robe:'#efe6d2',edge:'#6b5a40',trim:'#2b2320',belt:'#8b1e1e',shoe:'#2b2320',sl:'w',r:'',jade:1},  /* 孔子：春秋 深衣（黑邊、玉佩） */
  shrimp:{dy:40,front:'desk',sty:'jiao',robe:'#f7f5ef',edge:'#9aa0a6',trim:'#222',belt:'#3a5a8a',shoe:'#222',sl:'w',r:''},              /* 諸葛亮：三國 鶴氅（白衣黑邊）、羽扇 */
  lion:{dy:40,front:'desk',sty:'jiao',robe:'#dfe7ef',edge:'#7a8a9a',trim:'#4a6a8a',belt:'#4a6a8a',shoe:'#2b3a4a',sl:'w',r:''},  /* 王羲之：東晉 寬袍，在蘭亭寫字 */
  bro2:{sty:'jiao',robe:'#6a9a5a',edge:'#3e6a3a',trim:'#6a3f80',belt:'#8a5ab0',shoe:'#2e4a2a',sl:'w',r:'orchid',jade:1},     /* 屈原：楚服，佩香草（蘭） */
  kid2:{dy:40,front:'desk',sty:'yuan',robe:'#b33a3a',edge:'#7a1e1e',belt:'#2b1a1a',plate:'#d4a017',shoe:'#2b1a1a',sl:'n',r:''},   /* 韓愈：唐 緋色官袍，書齋寫文章 */
  shadow:{dy:22,front:'rock',sty:'jiao',robe:'#eef0ea',edge:'#8a948a',trim:'#7a8a7a',belt:'#a0a890',shoe:'#4a4a40',sl:'w',r:''},  /* 莊子：戰國 素色道袍，坐在石上夢蝶 */
  colum:{dy:24,front:'ship',sty:'doublet',robe:'#8b1e2e',edge:'#5a1020',cape:'#1f3a5f',pants:'#5a1020',hose:'#ddd',boot:'#3a2414',sl:'n',r:'map'},  /* 哥倫布：15 世紀航海家 */
  arist:{sty:'chiton',robe:'#f8f6f0',edge:'#b0a890',trim:'#2f5a8a',drape:'#5a7ab0',drapeE:'#2f4a7a',sl:'n',r:'scroll'},     /* 亞里斯多德：古希臘長衫＋外袍 */
  caesar:{sty:'toga',robe:'#f8f6f0',edge:'#b0a890',trim:'#6a1b6a',sl:'n',r:'scroll'},                                        /* 凱撒：古羅馬托加（紫邊） */
  ikkyu:{dy:20,front:'bridge',sty:'monk',robe:'#2b2b2b',edge:'#111',trim:'#111',belt:'#2b2b2b',kesa:'#8b5a2b',kesaL:'#6b3e1c',shoe:'#c8a878',sl:'w',r:''},  /* 一休：室町禪僧，走橋中間 */
  basho:{dy:22,front:'rock',sty:'monk',robe:'#5a5a52',edge:'#33332e',trim:'#33332e',belt:'#5a5a52',kesa:'#a08a5a',kesaL:'#7a6a40',shoe:'#c8a878',sl:'w',r:'staff'},  /* 松尾芭蕉：江戶俳人，僧形旅裝 */
  tli:{front:'stage',sty:'modern',top:'#ffffff',edge:'#c8c8c8',skirt:'#222',leg:'#ffdcc0',shoe:'#222',l:'chalk',r:'book'},     /* 李老師：白短上衣＋黑短裙，粉筆＋課本 */
  tchen:{sty:'modern',dress:1,top:'#2f3e6e',belt:'#d4a017',skirt:'#2f3e6e',edge:'#1e2a50',leg:'#ffdcc0',shoe:'#8b1e2e',l:'bag',r:'map2'},  /* 陳老師：連身短裙，包包＋地圖 */
  kid:{dy:30,front:'boat',sty:'jiao',robe:'#3e5c76',edge:'#22384a',trim:'#1b2a38',belt:'#c9a66b',shoe:'#1b2a38',sl:'w',r:'scroll'},           /* 蘇軾：宋 道袍（交領直裰） */
};
function body(cid,head){const c=COS[cid];if(!c)return null;const dy=c.dy||0,fr=c.front&&FRONT[c.front]?FRONT[c.front](c):'';
  const lp=c.l&&PROP[c.l]?PROP[c.l](c.sty==='modern'?56:52,c.sty==='modern'?212:214):'',rp=c.r&&PROP[c.r]?PROP[c.r](c.sl==='w'?198:196,c.sl==='w'?230:222):'';
  return `<svg viewBox="20 0 220 360" xmlns="http://www.w3.org/2000/svg">${fr?'':'<ellipse cx="130" cy="352" rx="58" ry="8" fill="rgba(0,0,0,.2)"/>'}<g transform="translate(0 ${dy})">${STY[c.sty](c)}${(c.sty==='modern'?sleevesShort:c.sl==='w'?sleevesWide:sleevesNarrow)(c,lp,rp)}
  <g transform="translate(62 34) scale(1.36)"><g>${head}<animateTransform attributeName="transform" type="rotate" values="-2 50 80;2 50 80;-2 50 80" dur="4s" repeatCount="indefinite"/></g></g></g>${fr}</svg>`;}
/* ---------- 結局背景（400×300） ---------- */
const moon=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*1.8}" fill="#fff8d0" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff4c2"/>`;
const stars=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*97)%400}" cy="${(i*53)%140}" r="${i%3?1:1.6}" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="${2+i%3}s" begin="-${i%5}s" repeatCount="indefinite"/></circle>`).join('');
const leaf=(c,n,seed)=>Array.from({length:n},(_,i)=>`<g><path d="M0 0 q6 -8 12 0 q-6 8 -12 0z" fill="${c}"/><animateTransform attributeName="transform" type="translate" from="${(i*83+seed)%400} -20" to="${(i*83+seed)%400-80} 320" dur="${7+i%4}s" begin="-${i*1.3}s" repeatCount="indefinite"/></g>`).join('');
const END={
  dad:['#c97b4a','#f3d2a2',()=>`<path d="M0 210 L120 170 L230 200 L400 160 L400 300 L0 300Z" fill="#8a5a3c" opacity=".6"/>
    <g transform="translate(260 150)"><path d="M-60 40 L0 -10 L60 40Z" fill="#c9a25a"/><path d="M-60 40 L0 -10 L60 40" fill="none" stroke="#8a6a3a" stroke-width="3"/><rect x="-46" y="40" width="92" height="50" fill="#a0784a"/><rect x="-12" y="58" width="24" height="32" fill="#5a3e2a"/>
      ${[0,1,2,3].map(i=>`<g><path d="M${-40+i*22} -2 l10 -4" stroke="#d9b56a" stroke-width="3"/><animateTransform attributeName="transform" type="translate" values="0 0;${-30-i*10} ${-20+i*6};-70 30" dur="${3+i*.6}s" repeatCount="indefinite"/></g>`).join('')}</g>`
    +leaf('#c0602a',10,30)+leaf('#e0a040',8,140)+`<path d="M0 250 Q100 240 200 252 T400 245 L400 300 L0 300Z" fill="#7a5a3a"/>`,'#7a5a3a','秋風破屋'],
  mom:['#f6c9d4','#fff6ea',()=>`<rect x="20" y="20" width="360" height="12" fill="#8b5a3c"/>${Array.from({length:24},(_,i)=>`<rect x="${26+i*15}" y="32" width="2" height="120" fill="#c9a06a" opacity=".7"/>`).join('')}
    <g><path d="M20 32 Q200 60 380 32 L380 150 Q200 170 20 150Z" fill="#fff" opacity=".12"/><animateTransform attributeName="transform" type="translate" values="0 0;10 0;0 0" dur="4s" repeatCount="indefinite"/></g>
    <rect x="0" y="200" width="400" height="100" fill="#d7b98f"/>${[40,90,320,365].map((x,i)=>`<g transform="translate(${x} 210)"><rect x="-2" y="0" width="4" height="34" fill="#4f8a3a"/>${[0,1,2,3,4,5,6,7].map(k=>`<ellipse cx="0" cy="-7" rx="3" ry="7" fill="${i%2?'#f2b705':'#ffd54f'}" transform="rotate(${k*45})"/>`).join('')}</g>`).join('')}
    ${Array.from({length:8},(_,i)=>`<g><circle r="3" fill="#f8a5c2"/><animateTransform attributeName="transform" type="translate" from="${(i*61)%400} -10" to="${(i*61)%400+60} 300" dur="${8+i%3}s" begin="-${i*1.5}s" repeatCount="indefinite"/></g>`).join('')}`,'#d7b98f','簾捲西風'],
  bro:['#1d2b4a','#3e5a7a',()=>moon(255,62,24)+stars(30)+`<path d="M0 220 L70 130 L130 200 L200 110 L280 210 L400 140 L400 300 L0 300Z" fill="#20354a"/>
    ${[40,90,330,370].map(x=>`<g transform="translate(${x} 200)"><rect x="-3" y="0" width="6" height="40" fill="#3a2a1a"/><path d="M0 -40 L-24 0 h48Z M0 -60 L-18 -24 h36Z" fill="#1e4a3a"/></g>`).join('')}
    <path d="M170 150 Q180 200 160 300 L200 300 Q205 210 190 150Z" fill="#9fd0ea" opacity=".75"><animate attributeName="opacity" values=".55;.85;.55" dur="3s" repeatCount="indefinite"/></path>
    <path d="M0 262 Q100 250 200 262 T400 258 L400 300 L0 300Z" fill="#5a6e5a"/>`,'#5a6e5a','明月松間照'],
  kid:['#1a2440','#4a5f86',()=>moon(160,58,22)+stars(20)+`<path d="M220 300 L240 120 L300 90 L330 150 L400 110 L400 300Z" fill="#7a3a2a"/><path d="M240 120 L300 90 L330 150" fill="none" stroke="#a0503a" stroke-width="4"/>
    <path d="M0 230 Q100 220 200 232 T400 226 L400 300 L0 300Z" fill="#2c4a6e"/>${[0,1,2].map(i=>`<path d="M${20+i*120} ${250+i*8} q20 -8 40 0 q20 -8 40 0" stroke="#9cc0e0" stroke-width="2" fill="none" opacity=".7"><animateTransform attributeName="transform" type="translate" values="0 0;-20 0;0 0" dur="${3+i}s" repeatCount="indefinite"/></path>`).join('')}`,'#2c4a6e','赤壁夜遊'],
};
Object.assign(END,{
  gorilla:['#bfe0f0','#fff4de',()=>`<path d="M0 200 L110 110 L190 170 L260 120 L400 200 L400 300 L0 300Z" fill="#7d9a8a" opacity=".7"/><text x="112" y="140" font-size="14" fill="#5a6e62" opacity=".8">南山</text>
    <g transform="translate(330 150)"><rect x="-5" y="0" width="10" height="90" fill="#6b4a2a"/>${Array.from({length:9},(_,i)=>`<g><path d="M${-30+i*8} ${-10+(i%3)*6} q4 40 ${-6+(i%2)*12} 80" stroke="#7fae5a" stroke-width="2.5" fill="none"/>${sway(-30+i*8,0,4,3+i%3)}</g>`).join('')}</g>
    <rect x="0" y="232" width="400" height="68" fill="#a88a5a"/>${Array.from({length:14},(_,i)=>`<rect x="${10+i*28}" y="200" width="6" height="40" fill="#8a6a3a"/>`).join('')}<rect x="0" y="210" width="400" height="5" fill="#8a6a3a"/>
    ${[30,70,110,290,250].map((x,i)=>`<g transform="translate(${x} 236)">${[0,1,2,3,4,5,6,7].map(k=>`<ellipse cx="0" cy="-6" rx="3" ry="6" fill="${i%2?'#f2b705':'#ffd54f'}" transform="rotate(${k*45})"/>`).join('')}<circle r="3" fill="#e08a00"/></g>`).join('')}`,'#a88a5a','采菊東籬下'],
  fish:['#1b2238','#3a4a6a',()=>moon(160,56,18)+stars(16)+`<path d="M0 230 Q100 220 200 232 T400 226 L400 300 L0 300Z" fill="#26375a"/>
    ${[20,60,340,375].map(x=>`<g transform="translate(${x} 228)"><path d="M0 0 q-6 -30 0 -60 M0 0 q8 -26 4 -52" stroke="#c9b38a" stroke-width="2" fill="none"/><ellipse cx="0" cy="-60" rx="4" ry="10" fill="#e8dcc0"/></g>`).join('')}
    ${leaf('#c0392b',8,60)}
    <g><path d="M240 238 h110 l-16 16 h-80z" fill="#5a3a22"/><path d="M260 238 v-34 h70 v34" fill="#7a5a3a"/><rect x="266" y="212" width="58" height="22" fill="#ffd27a" opacity=".85"/><text x="282" y="228" font-size="14">🪕</text><animateTransform attributeName="transform" type="translate" values="0 0;-5 2;0 0" dur="4s" repeatCount="indefinite"/></g>`,'#26375a','潯陽江頭夜送客'],
  pig:['#fbe3e8','#fff8ec',()=>`<path d="M0 230 L400 230 L400 300 L0 300Z" fill="#c9b08a"/><rect x="120" y="196" width="160" height="40" fill="#a07a50"/><rect x="110" y="190" width="180" height="10" fill="#8a6440"/>
    ${[60,340].map(x=>`<g transform="translate(${x} 130)"><rect x="-6" y="0" width="12" height="100" fill="#6b4a2a"/>${Array.from({length:14},(_,k)=>`<circle cx="${Math.cos(k)*34}" cy="${-10+Math.sin(k*1.7)*24}" r="12" fill="${k%2?'#f8bbd0':'#fce4ec'}"/>`).join('')}</g>`).join('')}
    ${Array.from({length:10},(_,i)=>`<g><circle r="3" fill="#f8a5c2"/><animateTransform attributeName="transform" type="translate" from="${(i*47)%400} -10" to="${(i*47)%400+50} 300" dur="${8+i%3}s" begin="-${i*1.2}s" repeatCount="indefinite"/></g>`).join('')}
    <g transform="translate(300 206)">${[0,1,2,3,4].map(k=>`<rect x="${k*6}" y="0" width="5" height="24" fill="#d9b56a" stroke="#8a6a3a" stroke-width=".8"/>`).join('')}</g><rect x="96" y="150" width="34" height="56" rx="3" fill="#8a1e1e"/><text x="113" y="172" font-size="14" fill="#ffe8a0" font-weight="bold" text-anchor="middle">杏</text><text x="113" y="194" font-size="14" fill="#ffe8a0" font-weight="bold" text-anchor="middle">壇</text>`,'#c9b08a','杏壇講學'],
  shrimp:['#7a5a3a','#a8845a',()=>`<rect width="400" height="300" fill="#b8925f"/>${Array.from({length:12},(_,i)=>`<rect x="${i*34}" y="0" width="3" height="300" fill="#9a764a" opacity=".6"/>`).join('')}<rect x="0" y="0" width="400" height="18" fill="#6b4a2a"/>
    <g transform="translate(200 104)"><circle r="62" fill="#0f1a33"/>${stars(0)}${[[-30,-30],[-14,-38],[2,-34],[16,-26],[30,-20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#ffe08a"><animate attributeName="opacity" values=".4;1;.4" dur="2s" repeatCount="indefinite"/></circle>`).join('')}${[-40,-20,0,20,40].map((x,k)=>`<g transform="translate(${x} 10)"><rect x="-1.5" y="0" width="3" height="${50}" fill="#2f5a3a"/><path d="M1 8 l10 -5 M-1 20 l-10 -5" stroke="#3f7a4a" stroke-width="2.5"/></g>`).join('')}<circle r="62" fill="none" stroke="#5a3a22" stroke-width="10"/><path d="M-62 0 H62 M0 -62 V62" stroke="#5a3a22" stroke-width="4"/></g>
    <g transform="translate(70 70)"><rect x="-26" y="0" width="52" height="70" fill="#efe2c0" stroke="#8a6a3a" stroke-width="2"/><path d="M-18 14 q10 -8 18 4 t18 -2 M-16 34 q14 10 30 -4 M-12 52 h24" stroke="#8a5a3a" stroke-width="2" fill="none"/><text x="0" y="-4" font-size="10" text-anchor="middle" fill="#5a3a22">天下三分</text></g>
    <g transform="translate(330 60)"><rect x="-8" y="0" width="16" height="90" fill="#6b4a2a"/>${[0,1,2,3].map(k=>`<rect x="-12" y="${10+k*20}" width="24" height="5" fill="#d9b56a"/>`).join('')}</g>
    <rect x="0" y="240" width="400" height="60" fill="#8a6a42"/>`,'#8a6a42','隆中草廬'],
});
Object.assign(END,{
  lion:['#d8eef0','#f4f8ec',()=>`${Array.from({length:12},(_,i)=>`<g transform="translate(${i*36+8} 0)"><rect x="-3" y="0" width="6" height="240" fill="${i%2?'#6aa36a':'#7fb57f'}"/>${[40,90,140].map(y=>`<path d="M3 ${y} l16 -8 M-3 ${y+20} l-16 -8" stroke="#4f8a4f" stroke-width="3"/>`).join('')}</g>`).join('')}
    <path d="M0 230 Q100 210 200 236 T400 222 L400 262 Q300 270 200 262 T0 268Z" fill="#9fd0ea"/>${[60,150,250,330].map((x,i)=>`<g><g transform="translate(${x} 244)"><ellipse rx="9" ry="4" fill="#c0392b"/><rect x="-4" y="-6" width="8" height="5" fill="#e8b04a"/></g><animateTransform attributeName="transform" type="translate" values="0 0;30 -4;60 0" dur="${8+i}s" repeatCount="indefinite"/></g>`).join('')}
    <g transform="translate(330 270)"><ellipse rx="16" ry="10" fill="#fff"/><circle cx="12" cy="-12" r="6" fill="#fff"/><path d="M16 -12 l8 2 l-8 2z" fill="#f39c12"/></g><rect x="0" y="262" width="400" height="38" fill="#a8b87a"/><text x="58" y="150" font-size="14" fill="#3a5a3a" font-weight="bold">蘭亭</text>`,'#a8b87a','蘭亭集序'],
  bro2:['#9cc4d4','#e6f0e0',()=>`<path d="M0 190 L120 140 L230 180 L400 130 L400 300 L0 300Z" fill="#6f8f8a" opacity=".6"/><path d="M0 222 Q100 210 200 224 T400 218 L400 300 L0 300Z" fill="#3e6f8a"/>
    ${[0,1].map(i=>`<g><g transform="translate(${i?300:60} ${232+i*14})"><path d="M-44 0 h88 l-10 10 h-68z" fill="#c0392b"/><path d="M44 0 q14 -14 6 -22 q-8 4 -6 14" fill="#f2b705"/><path d="M-44 0 q-8 -6 -4 -12" stroke="#f2b705" stroke-width="3" fill="none"/>${[-30,-14,2,18].map(x=>`<rect x="${x}" y="-8" width="4" height="8" fill="#2b2320"/>`).join('')}</g><animateTransform attributeName="transform" type="translate" values="0 0;${i?-40:40} 0;0 0" dur="${7+i*2}s" repeatCount="indefinite"/></g>`).join('')}
    ${[20,40,360,380].map((x,i)=>`<g transform="translate(${x} 268)">${[0,1,2].map(k=>`<path d="M${k*5} 0 q-4 -30 ${2+k*3} -54" stroke="#6a8a3a" stroke-width="2.5" fill="none"/>`).join('')}</g>`).join('')}<rect x="0" y="268" width="400" height="32" fill="#8aa86a"/>`,'#8aa86a','汨羅江畔'],
  kid2:['#8a6a48','#b08a5a',()=>`<rect width="400" height="300" fill="#c8a87a"/><rect x="0" y="0" width="400" height="16" fill="#6b4a2a"/>
    <g transform="translate(60 40)"><rect x="-40" y="0" width="80" height="170" fill="#7a5230"/>${[0,1,2,3].map(r=>`<rect x="-36" y="${8+r*40}" width="72" height="4" fill="#5a3a1a"/>${[0,1,2,3,4,5].map(k=>`<rect x="${-34+k*11}" y="${14+r*40}" width="9" height="26" fill="${['#8b1e1e','#2f5a8a','#3a7a4a','#c9a25a','#6a3f80','#a0522d'][(k+r)%6]}"/>`).join('')}`).join('')}</g>
    <g transform="translate(220 36)"><rect x="-46" y="0" width="92" height="70" fill="#efe2c0" stroke="#8a6a3a" stroke-width="3"/><path d="M-30 50 q10 -24 24 -20 q8 -16 20 -10 l6 -6 l4 10 q-2 18 -14 22 l-4 14 m-26 -10 l-4 14" stroke="#5a3a22" stroke-width="2.5" fill="none"/><text x="0" y="86" font-size="10" text-anchor="middle" fill="#5a3a22">千里馬</text></g>
    <g transform="translate(340 60)"><rect x="-6" y="0" width="12" height="110" fill="#f5ecd2" stroke="#a0804a"/><text x="0" y="24" font-size="11" text-anchor="middle" fill="#5a3a22">師</text><text x="0" y="44" font-size="11" text-anchor="middle" fill="#5a3a22">說</text></g>
    <rect x="0" y="240" width="400" height="60" fill="#8a6a42"/>`,'#8a6a42','書齋著〈師說〉'],
  shadow:['#d6ecf4','#f6f2dc',()=>`<path d="M0 200 Q100 170 200 196 T400 186 L400 300 L0 300Z" fill="#b8d8a8"/><path d="M0 230 Q120 214 240 232 T400 226 L400 300 L0 300Z" fill="#9cc48a"/>
    ${Array.from({length:6},(_,i)=>`<g opacity=".5"><ellipse cx="${(i*90)%400}" cy="${60+(i%3)*30}" rx="60" ry="10" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="0 0;30 0;0 0" dur="${10+i}s" repeatCount="indefinite"/></g>`).join('')}
    ${Array.from({length:7},(_,i)=>`<g><g transform="translate(${60+i*48} ${90+(i%3)*40})"><path d="M0 0 q-10 -12 -14 -2 q4 10 14 2 q10 -12 14 -2 q-4 10 -14 2" fill="${['#f39c12','#8e44ad','#3498db','#e74c3c'][i%4]}"/><animateTransform attributeName="transform" type="scale" values="1 1;.3 1;1 1" dur=".5s" repeatCount="indefinite" additive="sum"/></g><animateTransform attributeName="transform" type="translate" values="0 0;${10+i*3} ${-14-i*2};0 0" dur="${3+i%3}s" repeatCount="indefinite"/></g>`).join('')}
    <text x="200" y="74" font-size="11" text-anchor="middle" fill="#6a8a7a">不知周之夢為蝴蝶與？蝴蝶之夢為周與？</text>`,'#9cc48a','莊周夢蝶'],
  colum:['#7fc4e8','#d8f0fa',()=>`<path d="M0 220 Q100 212 200 222 T400 216 L400 300 L0 300Z" fill="#2f7ab0"/>${[0,1,2].map(i=>`<path d="M${i*140} ${240+i*12} q20 -8 40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="${3+i}s" repeatCount="indefinite"/></path>`).join('')}
    <rect x="196" y="20" width="6" height="210" fill="#5a3a22"/><path d="M202 30 Q260 70 202 120Z M202 130 Q270 170 202 210Z" fill="#f5ecd2" stroke="#c9b08a" stroke-width="2"/><path d="M196 40 Q150 80 196 120Z" fill="#f5ecd2" stroke="#c9b08a" stroke-width="2"/><path d="M226 66 l12 0 M232 60 v12 M226 168 l14 0 M233 161 v14" stroke="#c0392b" stroke-width="4"/>
    ${[0,1,2].map(i=>`<g><path d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#fff" stroke-width="2" fill="none" transform="translate(0 ${50+i*18})"/><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 -20" dur="${12+i*3}s" begin="-${i*4}s" repeatCount="indefinite"/></g>`).join('')}`,'#2f7ab0','1492 航向新大陸'],
  arist:['#9ccbe8','#f4f0e0',()=>`<rect x="0" y="230" width="400" height="70" fill="#d8c8a0"/><path d="M70 60 L200 20 L330 60Z" fill="#efe8d8" stroke="#b0a080" stroke-width="2"/><rect x="70" y="60" width="260" height="14" fill="#e6dcc4"/>
    ${[90,130,170,230,270,310].map(x=>`<rect x="${x-8}" y="74" width="16" height="150" fill="#f4eee0"/><path d="M${x-4} 78 v142 M${x+4} 78 v142" stroke="#d0c4a8" stroke-width="1.5"/>`).join('')}<rect x="66" y="222" width="268" height="10" fill="#e6dcc4"/>
    ${[30,370].map(x=>`<g transform="translate(${x} 170)"><rect x="-4" y="0" width="8" height="60" fill="#7a6a4a"/><ellipse cx="0" cy="-6" rx="26" ry="18" fill="#8aa06a"/>${[0,1,2,3,4].map(k=>`<circle cx="${-14+k*7}" cy="${-4+(k%2)*6}" r="2" fill="#4a5a3a"/>`).join('')}</g>`).join('')}`,'#d8c8a0','雅典・逍遙學派'],
  caesar:['#f4c48a','#fbe8cc',()=>`<rect x="0" y="230" width="400" height="70" fill="#d8b890"/><path d="M60 230 V110 Q60 60 110 60 Q160 60 160 110 V230 H140 V112 Q140 82 110 82 Q80 82 80 112 V230Z" fill="#e8d4b0" stroke="#b89a70" stroke-width="2"/>
    <path d="M240 230 V110 Q240 60 290 60 Q340 60 340 110 V230 H320 V112 Q320 82 290 82 Q260 82 260 112 V230Z" fill="#e8d4b0" stroke="#b89a70" stroke-width="2"/>
    ${[110,290].map(x=>`<g transform="translate(${x} 96)"><rect x="-1.5" y="-30" width="3" height="60" fill="#8a6a3a"/><rect x="0" y="-28" width="26" height="34" fill="#a01818"/><circle cx="13" cy="-11" r="7" fill="#f2b705"/></g>`).join('')}
    <text x="200" y="40" font-size="14" text-anchor="middle" fill="#8a3a1a" font-weight="bold">VENI・VIDI・VICI</text>`,'#d8b890','我來，我見，我征服'],
  ikkyu:['#cfe8d8','#f4f4e0',()=>`<path d="M0 190 Q100 160 200 186 T400 176 L400 300 L0 300Z" fill="#8ab88a" opacity=".7"/>
    <g transform="translate(330 120)"><path d="M-50 20 L0 -16 L50 20Z" fill="#3a3a3a"/><rect x="-40" y="20" width="80" height="60" fill="#c0392b"/><path d="M-56 24 L0 -12 L56 24" stroke="#2b2b2b" stroke-width="5" fill="none"/></g>
    ${Array.from({length:6},(_,i)=>`<g transform="translate(${10+i*26} 100)"><rect x="-2" y="0" width="4" height="150" fill="#5a9a5a"/><path d="M2 30 l14 -6 M-2 60 l-14 -6 M2 90 l14 -6" stroke="#4a8a4a" stroke-width="3"/></g>`).join('')}
    <path d="M0 270 Q200 250 400 270 L400 300 L0 300Z" fill="#7ab8d8"/>`,'#7ab8d8','此橋不能過'],
  basho:['#f0d8a8','#f6efe0',()=>`<path d="M0 200 Q100 176 200 196 T400 188 L400 300 L0 300Z" fill="#c8b07a"/>${leaf('#c0602a',8,20)}${leaf('#e0a040',6,200)}
    <ellipse cx="200" cy="246" rx="150" ry="26" fill="#6a9aa8"/><ellipse cx="200" cy="246" rx="150" ry="26" fill="none" stroke="#8a7a5a" stroke-width="6"/>
    <g><circle cx="270" cy="240" r="4" fill="none" stroke="#fff" stroke-width="2"><animate attributeName="r" values="2;24;2" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2.4s" repeatCount="indefinite"/></circle></g>
    <g><text x="300" y="232" font-size="18">🐸</text><animateTransform attributeName="transform" type="translate" values="0 0;-20 -20;-30 8;0 0" dur="2.4s" repeatCount="indefinite"/></g>
    <text x="200" y="74" font-size="11" text-anchor="middle" fill="#7a5a3a">古池や　蛙飛びこむ　水の音</text>`,'#c8b07a','古池蛙跳'],
});
Object.assign(END,{
  tli:['#d8ead8','#eef5e8',()=>`<rect width="400" height="300" fill="#e6efe0"/><rect y="0" width="400" height="10" fill="#d4dfcc"/>
    ${[[34,40],[366,40]].map(([x,y])=>`<g transform="translate(${x} ${y})"><rect x="-24" y="0" width="48" height="96" rx="3" fill="#bfe3f5" stroke="#8a6a4a" stroke-width="4"/><path d="M0 0 V96 M-24 48 H24" stroke="#8a6a4a" stroke-width="3"/><path d="M-18 10 L-6 22 M6 56 L16 66" stroke="#fff" stroke-width="3" opacity=".7"/></g>`).join('')}
    <rect x="76" y="86" width="248" height="82" rx="3" fill="#2f5a46" stroke="#a0784a" stroke-width="5"/>
    <text x="200" y="110" font-size="17" text-anchor="middle" fill="#f4f4ec" font-weight="bold" font-family="serif">國　文</text>
    <text x="262" y="104" font-size="8.5" fill="#f0f0e0" font-family="serif" writing-mode="tb">床前明月光</text><text x="251" y="104" font-size="8.5" fill="#f0f0e0" font-family="serif" writing-mode="tb">疑是地上霜</text><text x="150" y="104" font-size="8.5" fill="#f0f0e0" font-family="serif" writing-mode="tb">舉頭望明月</text><text x="139" y="104" font-size="8.5" fill="#f0f0e0" font-family="serif" writing-mode="tb">低頭思故鄉</text><text x="200" y="162" font-size="7" text-anchor="middle" fill="#ffd54f">★ 李白〈靜夜思〉五言絕句</text>
    <rect x="76" y="168" width="248" height="5" fill="#a0784a"/><rect x="96" y="169" width="12" height="3" fill="#fff"/><rect x="296" y="169" width="9" height="3" fill="#f9c"/>
    <g transform="translate(200 62)"><circle r="11" fill="#fff" stroke="#6b4a2a" stroke-width="2.5"/><path d="M0 0 V-6 M0 0 L5 2" stroke="#333" stroke-width="1.6"/></g>
    <rect x="300" y="44" width="40" height="30" rx="2" fill="#e8c890" stroke="#a0784a" stroke-width="2"/><rect x="305" y="49" width="13" height="9" fill="#fff"/><rect x="322" y="50" width="13" height="12" fill="#ffd6e0"/><rect x="306" y="61" width="12" height="9" fill="#d6ecff"/>
    <rect x="60" y="46" width="44" height="20" rx="2" fill="#b3261e"/><text x="82" y="60" font-size="9" text-anchor="middle" fill="#fff" font-weight="bold">敦品勵學</text>
    <rect x="0" y="196" width="400" height="6" fill="#b89a6a"/><rect x="0" y="202" width="400" height="98" fill="#c8a87a"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*57} 202 V300" stroke="#b8976a" stroke-width="1.5"/>`).join('')}`,'#c8a87a','國文課'],
  tchen:['#0f1a3a','#2a3a6a',()=>moon(252,52,18)+stars(24)+`${[0,1].map(i=>`<g opacity=".75"><ellipse cx="${120+i*160}" cy="${50+i*20}" rx="46" ry="12" fill="#c8d0e8"/><ellipse cx="${100+i*160}" cy="${44+i*20}" rx="24" ry="12" fill="#d8def0"/><animateTransform attributeName="transform" type="translate" values="0 0;24 0;0 0" dur="${14+i*4}s" repeatCount="indefinite"/></g>`).join('')}
    <path d="M0 90 L60 70 L60 260 L0 300Z" fill="#3a3550"/><path d="M60 110 L120 100 L120 232 L60 260Z" fill="#4a4262"/><path d="M400 90 L340 70 L340 260 L400 300Z" fill="#3a3550"/><path d="M340 110 L280 100 L280 232 L340 260Z" fill="#4a4262"/>
    ${[[12,120],[34,116],[12,170],[34,166],[76,130],[98,128],[76,180],[98,176],[366,120],[388,124],[366,170],[388,174],[302,128],[324,130],[302,178],[324,180]].map(([x,y])=>`<rect x="${x}" y="${y}" width="12" height="18" fill="#ffd27a" opacity=".85"/>`).join('')}
    <path d="M120 232 L280 232 L400 300 L0 300Z" fill="#5a5670"/>${Array.from({length:7},(_,r)=>`<path d="M${120-r*18} ${236+r*9} H${280+r*18}" stroke="#4a4660" stroke-width="1.5"/>`).join('')}<path d="M200 232 V300" stroke="#f0e0a0" stroke-width="2" stroke-dasharray="8 8" opacity=".6"/>
    ${[[136,206,.7],[264,206,.7],[86,236,1],[314,236,1]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-2" y="0" width="4" height="60" fill="#222"/><rect x="-7" y="-12" width="14" height="14" rx="2" fill="#222"/><circle cx="0" cy="-5" r="5" fill="#ffe9a8"/><circle cx="0" cy="-5" r="22" fill="#ffe9a8" opacity=".22"/></g>`).join('')}`,'#5a5670','異國街頭的夜晚'],
});

/* ---------- 結局背景加料：遠景＋浮動物件 ---------- */
const CL=(x,y,k,dur,op=.85,dx=40)=>`<g opacity="${op}"><g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="26" ry="10" fill="#fff"/><ellipse cx="-14" cy="2" rx="16" ry="8" fill="#fff"/><ellipse cx="12" cy="-6" rx="15" ry="10" fill="#fff"/><ellipse cx="18" cy="3" rx="14" ry="7" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" values="0 0;${dx} 0;0 0" dur="${dur}s" repeatCount="indefinite"/></g>`;
const CLS=(y,op=.85)=>CL(50,y,1,26,op)+CL(200,y-16,.8,32,op*.9,-50)+CL(340,y+6,1.1,28,op);
const BIRD=(n,y,c='#4a3a2a',dur=16)=>Array.from({length:n},(_,i)=>`<g><g transform="translate(0 ${y+(i%3)*10})"><path d="M0 0 q5 -5 10 0 q5 -5 10 0" stroke="${c}" stroke-width="1.8" fill="none"><animateTransform attributeName="transform" type="scale" values="1 1;1 .4;1 1" dur=".7s" begin="-${i*.2}s" repeatCount="indefinite"/></path></g><animateTransform attributeName="transform" type="translate" from="${-40-i*22} 0" to="${440-i*22} -24" dur="${dur}s" begin="-${i*2.4}s" repeatCount="indefinite"/></g>`).join('');
const MTN=(y,c,op=1)=>`<path d="M0 ${y} L60 ${y-50} L110 ${y-18} L170 ${y-70} L240 ${y-14} L300 ${y-58} L350 ${y-22} L400 ${y-46} L400 300 L0 300Z" fill="${c}" opacity="${op}"/>`;
const PINE=(x,y,k=1,c='#3f6a4a')=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="0" width="6" height="26" fill="#6b4a2a"/><path d="M0 -44 L-20 -8 h40Z M0 -28 L-24 6 h48Z" fill="${c}"/></g>`;
const TREE=(x,y,k=1,c='#6fae5a')=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-4" y="-6" width="8" height="40" fill="#7a5230"/><g><circle cx="0" cy="-22" r="20" fill="${c}"/><circle cx="-16" cy="-10" r="14" fill="${c}"/><circle cx="16" cy="-10" r="14" fill="${c}"/>${sway(0,30,2,5)}</g></g>`;
const FLY=(n,c='#fff6a0',r=1.8)=>Array.from({length:n},(_,i)=>`<circle cx="${30+(i*71)%340}" cy="${150+(i*37)%90}" r="${r}" fill="${c}"><animate attributeName="opacity" values="0;1;0" dur="${2+i%3}s" begin="-${i*.7}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${8-i%5*4} -14;0 0" dur="${4+i%3}s" repeatCount="indefinite"/></circle>`).join('');
const WIN=(x,y,w,h,inner)=>`<g transform="translate(${x} ${y})"><clipPath id="wc${x}${y}"><rect width="${w}" height="${h}"/></clipPath><rect width="${w}" height="${h}" fill="#bfe3f5"/><g clip-path="url(#wc${x}${y})">${inner}</g><rect width="${w}" height="${h}" fill="none" stroke="#7a5230" stroke-width="4"/><path d="M${w/2} 0 V${h} M0 ${h/2} H${w}" stroke="#7a5230" stroke-width="3"/></g>`;
const WLEAF=(w,h,c)=>Array.from({length:4},(_,i)=>`<g><path d="M0 0 q4 -6 8 0 q-4 6 -8 0z" fill="${c[i%c.length]}"/><animateTransform attributeName="transform" type="translate" from="${(i*23)%w} -10" to="${(i*23)%w-14} ${h+10}" dur="${5+i}s" begin="-${i*1.4}s" repeatCount="indefinite"/></g>`).join('');
const WCL=(w,h)=>`<g><ellipse cx="0" cy="${h*.3}" rx="14" ry="5" fill="#fff"/><ellipse cx="8" cy="${h*.3-3}" rx="9" ry="5" fill="#fff"/><animateTransform attributeName="transform" type="translate" from="-20 0" to="${w+20} 0" dur="14s" repeatCount="indefinite"/></g>`;
const FLAME=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-3" y="0" width="6" height="16" fill="#f5ecd2"/><ellipse cx="0" cy="-5" rx="3.5" ry="6" fill="#ffb347"><animate attributeName="ry" values="6;7.5;5;6" dur=".8s" repeatCount="indefinite"/></ellipse><circle cx="0" cy="-5" r="14" fill="#ffd27a" opacity=".18"><animate attributeName="r" values="12;16;12" dur="1.6s" repeatCount="indefinite"/></circle></g>`;
const SMOKE=(x,y)=>[0,1,2].map(i=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity="0"><animate attributeName="cy" values="${y};${y-40}" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="r" values="2;7" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle>`).join('');
const FALL=(n,c,seed=0,sz=3)=>Array.from({length:n},(_,i)=>`<g><ellipse rx="${sz}" ry="${sz*.6}" fill="${c}"/><animateTransform attributeName="transform" type="translate" from="${(i*67+seed)%400} -10" to="${(i*67+seed)%400+50} 310" dur="${8+i%4}s" begin="-${i*1.6}s" repeatCount="indefinite"/></g>`).join('');
const SUN=(x,y,r=20)=>`<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="#fff3b0" opacity=".35"><animate attributeName="r" values="${r*1.5};${r*1.9};${r*1.5}" dur="4s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd54f"/>`;
const XB={/* back：畫在原本背景前面（遠景） */
  dad:SUN(70,60,18)+CLS(70,.7)+BIRD(3,80,'#5a3a22'),
  bro:CL(120,70,1,30,.35,80)+CL(300,40,.8,24,.3,-60),
  kid:CL(80,90,1,28,.25,60),
  gorilla:SUN(60,50,18)+CLS(60)+BIRD(4,70,'#4a5a4a',18),
  fish:CL(260,70,.9,26,.25,-50),
  pig:MTN(230,'#e6c8c8',.6)+CLS(60,.9)+BIRD(3,70,'#8a5a5a'),
  lion:CLS(40,.9),
  bro2:CLS(50,.9)+BIRD(4,70,'#3a4a4a',20),
  shadow:MTN(206,'#a8c4b8',.7)+MTN(214,'#8fb59a',.5)+BIRD(3,60,'#5a6a5a',22),
  colum:SUN(330,50,18)+CLS(60)+`<g transform="translate(60 222)"><path d="M-30 0 Q-10 -18 10 -6 Q24 -16 36 0Z" fill="#6aa36a"/><path d="M-2 -10 v-16 M-2 -26 q-10 2 -14 8 M-2 -26 q10 0 14 8" stroke="#3a6a3a" stroke-width="2" fill="none"/></g>`,
  arist:CLS(40,.9)+BIRD(3,60,'#4a4a5a'),
  ikkyu:MTN(196,'#9ac4a8',.5)+CLS(50)+BIRD(3,64,'#3a5a3a'),
  basho:MTN(204,'#d8bf8a',.6)+CL(90,60,1,30,.8)+CL(300,44,.9,26,.8,-40),
};
const XT={/* top：疊在原本背景上（近景、浮動物件） */
  dad:TREE(30,200,1.2,'#c0602a'),
  mom:`<g transform="translate(200 36)"><path d="M0 0 v18" stroke="#8b5a3c" stroke-width="2"/><g><rect x="-10" y="18" width="20" height="26" rx="8" fill="#e74c3c"/><rect x="-6" y="44" width="12" height="4" fill="#f2b705"/><path d="M0 48 v10" stroke="#f2b705" stroke-width="2"/>${sway(0,0,6,3)}</g></g>`+[0,1,2].map(i=>`<g><g transform="translate(${80+i*120} ${150+i*20})"><path d="M0 0 q-8 -10 -11 -2 q3 8 11 2 q8 -10 11 -2 q-3 8 -11 2" fill="${['#f39c12','#e86fa0','#9b59b6'][i]}"><animateTransform attributeName="transform" type="scale" values="1 1;.3 1;1 1" dur=".5s" repeatCount="indefinite"/></path></g><animateTransform attributeName="transform" type="translate" values="0 0;${20-i*15} -18;0 0" dur="${4+i}s" repeatCount="indefinite"/></g>`).join(''),
  bro:FLY(10),
  kid:`<g><g transform="translate(80 236)"><path d="M-22 0 h44 l-8 8 h-28z" fill="#5a3a22"/><path d="M-2 0 v-22 l14 16z" fill="#f5ecd2"/><circle cx="-10" cy="-4" r="3" fill="#ffd27a"/></g><animateTransform attributeName="transform" type="translate" values="0 0;40 2;0 0" dur="12s" repeatCount="indefinite"/></g>`+FLY(5,'#ffe9a8',1.4),
  gorilla:FALL(5,'#ffd54f',40,2.5),
  fish:FLY(6,'#ffe9a8',1.4),
  pig:'',
  shrimp:FLAME(120,196)+SMOKE(280,196)+`<g transform="translate(280 200)"><rect x="-8" y="0" width="16" height="12" fill="#8a6a3a"/><rect x="-1" y="-10" width="2" height="10" fill="#c0392b"/></g><g transform="translate(118 212)"><rect x="-22" y="0" width="44" height="6" fill="#6b4a2a"/></g>`+FALL(4,'#e8d8b0',90,2),
  lion:FALL(6,'#7fb57f',30,3.5)+BIRD(3,60,'#3a5a3a',20),
  bro2:FALL(4,'#7aa05a',120,3),
  kid2:WIN(250,130,64,56,WCL(64,56)+WLEAF(64,56,['#e07a2a','#c0392b','#e0a040']))+FLAME(150,206)+`<rect x="120" y="222" width="80" height="6" fill="#6b4a2a"/>`+SMOKE(150,190),
  shadow:CL(60,70,1,30,.9)+CL(320,50,1.2,34,.9,-50)+PINE(30,236,1.1)+PINE(372,240,1.2)+TREE(345,236,.9,'#7fb57f')+TREE(60,240,.8,'#8fc06a'),
  colum:`<g><g transform="translate(320 250)"><path d="M0 0 q6 -12 12 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M2 -4 q4 -8 10 -4 q-2 6 -10 4z" fill="#5a8ac0"/></g><animateTransform attributeName="transform" type="translate" values="0 0;-10 -14;-20 0;0 0" dur="3s" repeatCount="indefinite"/></g>`,
  arist:TREE(30,232,.9,'#8aa06a')+FALL(4,'#9ab07a',60,2.5)+`<g><g transform="translate(200 220)"><rect x="-8" y="-5" width="16" height="10" fill="#f5ecd2"/></g><animateTransform attributeName="transform" type="translate" values="-140 -60;-100 -90;-60 -70;-140 -60" dur="9s" repeatCount="indefinite"/></g>`,
  ikkyu:`<g transform="translate(120 262)"><path d="M-60 0 Q0 -26 60 0" stroke="#b05a2a" stroke-width="7" fill="none"/>${[-40,-20,0,20,40].map(x=>`<path d="M${x} ${-Math.round(26*(1-(x/60)**2))+2} v12" stroke="#b05a2a" stroke-width="3"/>`).join('')}<g transform="translate(-60 -20)"><rect x="-2" y="0" width="4" height="22" fill="#6b4a2a"/><rect x="-14" y="-12" width="28" height="12" fill="#f5ecd2" stroke="#6b4a2a"/><text x="0" y="-3" font-size="6" text-anchor="middle" fill="#5a3a22">此橋不能過</text></g></g>`+FALL(8,'#f8bbd0',20,3),
  basho:'',
  tli:WIN(10,40,48,96,WCL(48,96)+WLEAF(48,96,['#7fb57f','#e0a040']))+WIN(342,40,48,96,WCL(48,96)+WLEAF(48,96,['#7fb57f','#e0a040']))+[20,330].map(x=>`<g transform="translate(${x} 250)"><rect x="0" y="0" width="50" height="8" fill="#d9b56a"/><rect x="4" y="8" width="4" height="40" fill="#8a6a3a"/><rect x="42" y="8" width="4" height="40" fill="#8a6a3a"/><rect x="14" y="-6" width="18" height="6" fill="#4a7ac0"/></g>`).join(''),
  tchen:`<g><path d="M0 0 l-40 16" stroke="#fff" stroke-width="2" stroke-linecap="round"/><animateTransform attributeName="transform" type="translate" values="360 20;200 84;200 84" keyTimes="0;.15;1" dur="6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;0" keyTimes="0;.15;1" dur="6s" repeatCount="indefinite"/></g>`,
};
/* 凱撒：改成羅馬城（遠方競技場、神殿柱廊、SPQR 旗、柏樹、飛鳥） */
END.caesar=['#f4b878','#fbe8cc',()=>SUN(330,56,20)+CLS(50,.8)+
  `<g transform="translate(200 150)" opacity=".9"><ellipse cx="0" cy="40" rx="110" ry="14" fill="#c8a070"/><path d="M-110 40 V-6 Q0 -30 110 -6 V40Z" fill="#e2c08e"/>${[0,1,2].map(r=>Array.from({length:11},(_,k)=>`<path d="M${-96+k*19} ${32-r*14} v-8 a5 5 0 0 1 10 0 v8" fill="#a8845a"/>`).join('')).join('')}<path d="M-110 -6 Q0 -30 110 -6" stroke="#c8a070" stroke-width="3" fill="none"/></g>`+
  BIRD(4,70,'#6a4a2a',18)+
  `<g transform="translate(70 120)"><path d="M-50 20 L0 -6 L50 20Z" fill="#efe2c8" stroke="#b89a70" stroke-width="2"/><rect x="-50" y="20" width="100" height="8" fill="#e6d4b0"/>${[-40,-20,0,20,40].map(x=>`<rect x="${x-4}" y="28" width="8" height="70" fill="#f4ead6" stroke="#d0bc98"/>`).join('')}<rect x="-54" y="98" width="108" height="10" fill="#e6d4b0"/></g>`+
  `<g transform="translate(330 120)"><path d="M-50 20 L0 -6 L50 20Z" fill="#efe2c8" stroke="#b89a70" stroke-width="2"/><rect x="-50" y="20" width="100" height="8" fill="#e6d4b0"/>${[-40,-20,0,20,40].map(x=>`<rect x="${x-4}" y="28" width="8" height="70" fill="#f4ead6" stroke="#d0bc98"/>`).join('')}<rect x="-54" y="98" width="108" height="10" fill="#e6d4b0"/></g>`+
  [150,250].map((x,i)=>`<g transform="translate(${x} 150)"><rect x="-1.5" y="0" width="3" height="80" fill="#8a6a3a"/><circle cx="0" cy="-2" r="4" fill="#f2b705"/><g><path d="M0 4 h30 v38 l-15 -8 l-15 8z" fill="#a01818"/><text x="15" y="26" font-size="8" text-anchor="middle" fill="#f2b705" font-weight="bold">SPQR</text>${sway(0,4,4,3+i)}</g></g>`).join('')+
  [14,386].map(x=>`<g transform="translate(${x} 232)"><rect x="-2" y="-10" width="4" height="12" fill="#6b4a2a"/><ellipse cx="0" cy="-40" rx="9" ry="34" fill="#3f6a3a"/></g>`).join('')+
  `<rect x="0" y="230" width="400" height="70" fill="#d8b890"/>${Array.from({length:10},(_,i)=>`<path d="M${i*44} 230 l-30 70" stroke="#c4a07a" stroke-width="1.5"/>`).join('')}<path d="M0 252 H400" stroke="#c4a07a" stroke-width="1.5"/>`+FALL(5,'#8aa86a',50,2.5),'#d8b890','羅馬・我來，我見，我征服'];
Object.keys(END).forEach(k=>{const f=END[k][2],b=XB[k]||'',t=XT[k]||'';if(b||t)END[k][2]=()=>b+f()+t;});
/* 司馬懿：三國魏 深紫官袍，五丈原軍營 */
COS.sima={dy:40,front:'desk',sty:'yuan',robe:'#4b3a72',edge:'#2a1f45',belt:'#1d1b22',plate:'#c9a227',shoe:'#1d1b22',sl:'n',r:''};
END.sima=['#d9b27a','#fbecd2',()=>MTN(210,'#b89668',.7)+CLS(56,.8)+BIRD(3,64,'#5a4030',20)+`<rect x="0" y="230" width="400" height="70" fill="#c9a26a"/>
  ${[70,330].map((x,i)=>`<g transform="translate(${x} 232)"><path d="M-46 0 L0 -54 L46 0Z" fill="${i?'#6a4a8a':'#4b3a72'}"/><path d="M-12 0 L0 -18 L12 0Z" fill="#2a1f45"/><path d="M0 -54 v-20" stroke="#5a3a22" stroke-width="2.5"/><path d="M0 -74 h22 l-5 6 l5 6 h-22z" fill="#2a3e8a"/><text x="10" y="-63" font-size="9" text-anchor="middle" fill="#fff" font-weight="bold">魏</text></g>`).join('')}
  ${[150,250].map(x=>`<g transform="translate(${x} 200)"><path d="M0 0 v30" stroke="#5a3a22" stroke-width="3"/><path d="M0 0 h26 l-6 7 l6 7 h-26z" fill="#a01818"/><animateTransform attributeName="transform" type="translate" values="${x} 200;${x+2} 199;${x} 200" dur="2s" repeatCount="indefinite"/></g>`).join('')}`,'#c9a26a','五丈原・沉住氣'];
window.COS_API={body,END,COS};
})();
