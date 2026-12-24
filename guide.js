/* ================================================================
   國文大富翁・📖 遊戲說明（操作說明／模式／地圖／道具／地形／小遊戲／檔案保存）
   入口：標題畫面最下方、大富翁暫停頁、小遊戲暫停頁
   ================================================================ */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 樣式 ---------- */
const css=document.createElement('style');
css.textContent=`
#gdOv{position:fixed;inset:0;z-index:99990;background:rgba(40,26,12,.72);display:none;align-items:center;justify-content:center;padding:10px;backdrop-filter:blur(3px)}
#gdOv.on{display:flex}
#gdOv .gdp{width:min(1040px,100%);height:100%;max-height:100%;background:#fffaf0;border:5px solid #c9a66b;border-radius:24px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.35);color:#4a2f18}
#gdOv .gdh{display:flex;align-items:center;gap:10px;padding:10px 16px 6px;background:#f6e6c4}
#gdOv .gdh h2{margin:0;font-size:24px;flex:1;letter-spacing:2px;font-family:'LXGW WenKai TC','Kaiti TC','BiauKai','DFKai-SB',serif}
#gdOv .gdx{font:inherit;font-size:16px;font-weight:800;border:2px solid #c9a66b;background:#fff;border-radius:14px;padding:6px 14px;cursor:pointer;color:#5a3d22}
#gdOv .gdt{display:flex;gap:6px;flex-wrap:wrap;padding:6px 14px 10px;background:#f6e6c4;border-bottom:3px solid #e2cfa6}
#gdOv .gdt button{font:inherit;font-size:15px;font-weight:800;border:2px solid #e2cfa6;background:#fff;border-radius:99px;padding:6px 14px;cursor:pointer;color:#6a4526}
#gdOv .gdt button.on{background:#b5522e;border-color:#b5522e;color:#fff}
#gdOv .gdt small{align-self:center;font-size:12px;opacity:.6;margin-left:auto}
#gdOv .gdb{flex:1;min-height:0;overflow:auto;padding:14px 18px 22px;scroll-behavior:smooth}
#gdOv h3{font-size:19px;margin:16px 0 8px;color:#7a3b12;display:flex;align-items:center;gap:6px}
#gdOv h3:first-child{margin-top:2px}
#gdOv .gdl{font-size:14px;opacity:.75;margin:-2px 0 10px}
#gdOv table.gdkt{width:100%;border-collapse:separate;border-spacing:0;background:#fff;border:2px solid #e8d7b4;border-radius:14px;overflow:hidden;font-size:15px;margin-bottom:6px}
#gdOv table.gdkt th{background:#fbefd6;text-align:left;padding:7px 12px;font-size:14px;color:#7a3b12}
#gdOv table.gdkt td{padding:7px 12px;border-top:1px solid #f1e4c8;vertical-align:top}
#gdOv table.gdkt td:first-child{font-weight:700;width:34%}
#gdOv table.gdkt td:nth-child(2),#gdOv table.gdkt td:nth-child(3){width:33%}
#gdOv kbd{display:inline-block;min-width:1.4em;text-align:center;font:inherit;font-size:13px;font-weight:800;background:#fffdf7;border:1.5px solid #c9a66b;border-bottom-width:3px;border-radius:7px;padding:0 6px;margin:1px 1px;color:#5a3d22}
#gdOv .gdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
#gdOv .gdc{background:#fff;border:2px solid #e8d7b4;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;text-align:left;font:inherit;color:inherit}
#gdOv button.gdc{cursor:pointer}
#gdOv .gdc .gdct{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:800;color:#5a3d22}
#gdOv .gdc .gdct .gdic{font-size:26px;line-height:1}
#gdOv .gdc .gdct .gdtag{margin-left:auto;font-size:12px;font-weight:800;border-radius:99px;padding:1px 8px;background:#f3e7cc;color:#7a3b12;white-space:nowrap}
#gdOv .gdc .gdcd{font-size:14px;line-height:1.6}
#gdOv .gdc ul{margin:2px 0 0;padding-left:18px;font-size:14px;line-height:1.6}
#gdOv .gdc .gdsw{width:14px;height:14px;border-radius:4px;display:inline-block;border:1px solid rgba(0,0,0,.15);flex:none}
#gdOv .gdr{display:flex;gap:10px;align-items:flex-start;background:#fff;border:2px solid #e8d7b4;border-radius:14px;padding:8px 12px;margin-bottom:8px;font-size:14px;line-height:1.7}
#gdOv .gdr .gdic{font-size:26px;line-height:1.2}
#gdOv .gdn{background:#fff3d6;border:2px dashed #e8c27a;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.7;margin-top:10px}
#gdOv .gdkf{outline:4px solid #ff8f00!important;outline-offset:2px;box-shadow:0 0 0 8px rgba(255,143,0,.25)!important}
#gdOv .gds{display:flex;gap:8px;justify-content:center;margin:8px 0}
#gdOv .gds figure{margin:0;width:32%;max-width:200px;text-align:center}
#gdOv .gds img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;border-radius:10px;border:3px solid #e2cfa6;background:#f3e7cc}
#gdOv .gds figcaption{font-size:13px;font-weight:800;color:#7a3b12}
#gdOv .gdd{background:#fff;border:2px solid #e8d7b4;border-radius:16px;padding:12px 14px;line-height:1.75;font-size:15px}
#gdOv .gdbk{font:inherit;font-size:15px;font-weight:800;border:2px solid #c9a66b;background:#fff;border-radius:14px;padding:5px 12px;cursor:pointer;color:#5a3d22;margin-bottom:8px}
#gdOv .gdf{padding:5px 12px;font-size:12px;text-align:center;color:#7a5a3a;background:#f6e6c4;border-top:2px solid #e2cfa6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ttGuide{font-size:clamp(16px,4vw,20px)!important;padding:8px 22px!important;background:#5b7a3a!important;box-shadow:0 4px 0 #3c5424,0 6px 14px rgba(0,0,0,.15)!important;animation:none!important}
@media (max-width:520px){#gdOv .gdt button{font-size:13px;padding:5px 10px}#gdOv table.gdkt{font-size:13px}#gdOv table.gdkt td{padding:6px 8px}#gdOv .gdh h2{font-size:20px}}
`;
document.head.appendChild(css);

/* ---------- 共用小工具 ---------- */
const K=(...ks)=>ks.map(k=>`<kbd>${k}</kbd>`).join(' ');
const tbl=(rows)=>`<table class="gdkt"><tr><th>動作</th><th>⌨️ 鍵盤</th><th>🎮 手把</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;

/* ---------- 1. 操作說明 ---------- */
function pgKeys(){return `
<h3 id="gk-common">🎮 共通（標題、選單、大富翁、機智問答）</h3>
${tbl([['移動選擇',K('W','A','S','D')+' ／ 方向鍵','十字鍵／左搖桿'],['確定',K('G')+' ／ '+K('空白'),K('Ⓐ')],['取消、返回',K('H')+' ／ '+K('Esc'),K('Ⓑ')],['按鍵 1（大富翁＝道具）',K('T'),K('Ⓧ')],['按鍵 2（大富翁＝技能）',K('Y'),K('Ⓨ')],['翻頁、捲動',K('U')+' ／ '+K('J'),K('LB')+' ／ '+K('RB')],['開始、暫停',K('Enter'),K('START')],['選答案',K('1')+'～'+K('4'),'—']])}
<h3 id="gk-mono">🎲 大富翁</h3>
${tbl([['擲骰子',K('空白'),K('Ⓐ')+'（選到擲骰鈕）'],['看格子或人物詳情',K('I'),'—'],['進出看地圖模式',K('M'),K('SELECT')],['捲動地圖','—','右搖桿']])}
<h3 id="gk-map">🗺️ 看地圖模式</h3>
${tbl([['選格子',K('W','A','S','D')+' ／ 方向鍵','十字鍵'],['看格子說明',K('G'),K('Ⓐ')],['縮小／放大',K('T')+' ／ '+K('Y'),K('Ⓧ')+' ／ '+K('Ⓨ')],['全景圖',K('Enter'),K('START')],['離開',K('H')+' ／ '+K('M'),K('Ⓑ')+' ／ '+K('SELECT')]])}
<h3 id="gk-buzz">🎪 競賽搶答</h3>
<div class="gdr"><span class="gdic">🙋</span><div>每位玩家用自己的按鍵（按鍵會標在答案上）。手把 1～4 號各自用 ${K('Ⓐ','Ⓑ','Ⓧ','Ⓨ')} 作答、${K('LB')} 用技能。</div></div>
<h3 id="gk-mg">🕹️ 小遊戲：說明頁、暫停頁、確認視窗</h3>
${tbl([['選擇按鈕或圖解',K('W','A','S','D')+' ／ 方向鍵','十字鍵'],['確定、放大圖解',K('G'),K('Ⓐ')],['取消、繼續遊戲',K('H'),K('Ⓑ')],['往上捲／往下捲',K('T')+' ／ '+K('Y'),K('Ⓧ')+' ／ '+K('Ⓨ')],['開始、暫停、繼續',K('Enter')+' ／ '+K('Esc'),K('START')]])}
<h3 id="gk-cur">👆 小遊戲：游標模式（點擊、拖曳類遊戲）</h3>
${tbl([['移動游標',K('W','A','S','D')+' ／ 方向鍵','十字鍵'],['加速移動','按住 '+K('T')+' 或 '+K('Y'),'按住 '+K('Ⓧ')+' 或 '+K('Ⓨ')],['點一下',K('G'),K('Ⓐ')],['拖曳','按住 '+K('G')+' 移動','按住 '+K('Ⓐ')+' 移動'],['取消拖曳',K('H'),K('Ⓑ')]])}
<h3 id="gk-sp">⭐ 小遊戲：特殊按鍵</h3>
${tbl([['🥁 一觸即發','方向鍵＝鼓面上下左右、中心 '+K('G')+'、外圍 '+K('H'),'十字鍵、'+K('Ⓐ')+'、'+K('Ⓑ')],['🥁 一鼓作氣','🔴 方向鍵、🔵 '+K('G')+'、🟡 '+K('H')+'（數字＝連打次數）','🔴 十字鍵、🔵 '+K('Ⓐ')+'、🟡 '+K('Ⓑ')],['🪕 高山流水','宮 '+K('⬅️')+'、商 '+K('➡️')+'、角 '+K('G')+'、徵 '+K('H'),K('⬅️','➡️','Ⓐ','Ⓑ')],['🏹 一箭雙鵰',K('W')+'／'+K('⬆️')+' 放箭、按住 '+K('G')+' 加速','十字鍵上 放箭、按住 '+K('Ⓐ')+' 加速'],['🪜 步步高升',K('G')+' 小跳、'+K('H')+'／'+K('⬆️')+' 大跳',K('Ⓐ')+' 小跳、'+K('Ⓑ')+'／十字鍵上 大跳'],['其他小遊戲','方向鍵移動、'+K('G')+' 動作（看各遊戲說明）','十字鍵、'+K('Ⓐ')]])}
<h3 id="gk-story">📜 故事劇情</h3>
${tbl([['下一頁',K('G')+' ／ '+K('空白')+' ／ '+K('➡️'),K('Ⓐ')],['上一頁',K('H')+' ／ '+K('⬅️'),K('Ⓑ')],['略過',K('Enter'),K('START')]])}
<h3 id="gk-code">🔐 暗號輸入</h3>
${tbl([['開始輸入','選到暗號框按 '+K('G'),K('Ⓐ')],['換數字（0～9、?）',K('⬆️')+' '+K('⬇️'),'十字鍵上下'],['換位置',K('⬅️')+' '+K('➡️'),'十字鍵左右'],['確定送出',K('G'),K('Ⓐ')],['跳出',K('H'),K('Ⓑ')],['直接輸入','數字鍵','—']])}`;}

/* ---------- 2. 模式 ---------- */
function pgModes(){const C=(ic,n,tag,d,li)=>`<div class="gdc"><div class="gdct"><span class="gdic">${ic}</span>${n}<span class="gdtag">${tag}</span></div><div class="gdcd">${d}</div>${li&&li.length?`<ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`;
return `<h3>🎮 遊戲模式</h3><div class="gdl">標題畫面可以選的玩法。</div><div class="gdg">
${C('📜','單人故事模式','1 人','選一位文學家，依序闖 4 關大富翁，每關都要拿<b>總資產第一名</b>。',['四關：易 2 人、普 3 人、普 4 人、難 3 人','失敗重來有加成（資金、道具、技能）','每過一關選一個錦囊','全破得文星印章，解鎖人物圖鑑的晚年介紹與劇情回顧'])}
${C('🎲','大富翁模式','2～4 人','擲骰走地圖，買地、蓋房、用道具和技能，回合結束時<b>總資產最多</b>的人獲勝。',['可以混電腦玩家','設定：地圖、大小、回合、難度','擲骰前答題：開關、頻率、獎金、答錯扣不扣','小遊戲、野生動物與叢林都能開關'])}
${C('🧠','機智問答','1～4 人','輪流回答國文題目，答對得分，最後分數最高的人獲勝。',['題目依年級、冊別出題'])}
${C('🎪','競賽搶答','2～4 人','大家同時看題目，先按對的人得分。',['每位玩家用自己的按鍵','可以用技能、也能穿插小遊戲闖關'])}
${C('📖','單人自修','1 人','不計輸贏，照年級、冊別練習題庫，答錯會顯示解析。',[])}
${C('📚','人物圖鑑','—','20 位人物的介紹、常考作品、小趣聞。',['故事模式全破的角色會亮起來','可看晚年介紹與劇情回顧'])}
${C('🌐','多人連線','網站版','房主開房，朋友掃 QR Code 就能加入，不用登入。',['只有網站版能用','連線中不能存檔'])}
</div>
<div class="gdn">🔐 在人物選單輸入 <b>4 位數暗號</b>，可以解鎖隱藏角色和隱藏內容。<br>🎮 鍵盤、手把怎麼按，請看「⌨️ 操作說明」分頁。</div>`;}

/* ---------- 3. 地圖 ---------- */
function pgMaps(){let M={};try{M=MAPS;}catch(e){}const DN={easy:'易',mid:'中',hard:'難'};
return `<h3>🗺️ 地圖</h3><div class="gdl">每張地圖的形狀和特色都不一樣，名勝格子會介紹當地的名勝古蹟。</div><div class="gdg">${Object.keys(M).map(k=>{const m=M[k];
  return `<div class="gdc"><div class="gdct"><span class="gdic">🏯</span>${esc(m.name)}<span class="gdtag">${esc(m.shape||'')}</span></div>
  <div class="gdcd">✨ ${esc(m.feat||'')}${m.diff?`<br>⭐ 建議難度：${DN[m.diff]||m.diff}`:''}${m.night?`<br>🏮 夜市：${esc(m.night)}`:''}</div>
  ${m.spots&&m.spots.length?`<div class="gdcd" style="font-size:13px;opacity:.85">🏞️ 名勝：${m.spots.slice(0,8).map(esc).join('、')}${m.spots.length>8?'…':''}</div>`:''}</div>`;}).join('')}</div>
<div class="gdn">🗺️ 地圖大小可以選「小・中・大」；遊戲中按 ${K('M')}／${K('SELECT')} 可以進入看地圖模式，逐格看說明。</div>`;}

/* ---------- 4. 道具 ---------- */
function pgItems(){let I={};try{I=ITEMS;}catch(e){}const G0=[['food','🍗 食物','補血或讓別人扣血'],['goods','🧰 物品','各種實用的工具'],['book','📚 書籍','文人的法寶'],['fun','🎐 娛樂','好玩又有用'],['plan','🗡️ 三十六計','高價的計策，效果強'],['charm','🧧 符咒','跟神明有關，寺廟可以拿到']];
return `<h3>🎒 大富翁道具</h3><div class="gdl">在市集、雜貨鋪、書肆、米糧行、瓦舍、寺廟等地方取得；遊戲中按 ${K('T')}／${K('Ⓧ')} 打開道具。</div>`+G0.map(([c,t,d])=>{const ks=Object.keys(I).filter(k=>I[k].cat===c);if(!ks.length)return '';
  return `<h3>${t} <small style="font-size:13px;opacity:.65;font-weight:400">${d}</small></h3><div class="gdg">${ks.map(k=>{const it=I[k];return `<div class="gdc"><div class="gdct"><span class="gdic">${it.icon}</span>${esc(it.name)}<span class="gdtag">${c==='charm'?'寺廟':`💰 ${Number(it.price).toLocaleString()}`}</span></div><div class="gdcd">${esc(it.desc)}${it.target?`<br><small style="opacity:.65">🎯 ${it.target===2?'可以對自己或別人用':'要選一位對手'}</small>`:''}</div></div>`;}).join('')}</div>`;}).join('');}

/* ---------- 5. 地形 ---------- */
function pgTerrain(){let C={},GD={};try{C=CT;}catch(e){}try{GD=GODS;}catch(e){}
  const ks=Object.keys(C).filter(k=>k!=='road');
  return `<h3>🧱 格子（地形）</h3><div class="gdl">停在格子上就會發生效果；有些格子「路過也可以進去」。</div><div class="gdg">${ks.map(k=>{const t=C[k];return `<div class="gdc"><div class="gdct"><span class="gdic">${t.i||'⬜'}</span>${esc(t.n)}<span class="gdsw" style="background:${t.c||'#eee'};margin-left:auto"></span></div><div class="gdcd">${esc(t.d)}</div></div>`;}).join('')}</div>
  <h3>🙏 神明</h3><div class="gdl">神明會出現在地圖上，碰到就會附身幾回合；寺廟或送神符可以請祂離開。</div><div class="gdg">${Object.keys(GD).map(k=>{const g=GD[k];return `<div class="gdc"><div class="gdct"><span class="gdic">${g.i&&g.i.length<5?g.i:'🙏'}</span>${esc(g.n)}<span class="gdtag">${g.good?'好神':'壞神'}</span></div><div class="gdcd">${esc(g.d)}</div></div>`;}).join('')}</div>
  <h3>🐾 野生動物與地圖事件</h3><div class="gdg">
   <div class="gdc"><div class="gdct"><span class="gdic">🐕</span>野狗</div><div class="gdcd">停在牠的格子：生命值 -1</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🐍</span>毒蛇</div><div class="gdcd">停在牠的格子：生命值 -2</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🐻</span>黑熊</div><div class="gdcd">停在牠的格子：生命值 -3，還要就醫休養 1 回合</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🌲</span>叢林</div><div class="gdcd">走進叢林可能遇到野生動物；難度越高越常出現</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🏏</span>哨棒</div><div class="gdcd">使用後，下一次遇到野生動物不會受傷，還會把牠趕走（只擋一次）</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🌊</span>洪水・💥 坍塌</div><div class="gdcd">地圖事件：部分路段會淹水或坍塌，走到會受影響，幾回合後恢復</div></div>
  </div>`;}

/* ---------- 6. 小遊戲 ---------- */
const CATN={react:['⚡','反應類'],eye:['👀','眼力類'],mem:['🧠','記憶類'],puzzle:['🧩','益智類'],ctrl:['🎮','操作類']};
let MGSEL=null;
function pgMini(){const GS=(window.MG&&MG.GAMES)||[];
  if(MGSEL){const g=GS.find(x=>x.id===MGSEL);if(g){let how='';try{how=g.how?g.how(1):'';}catch(e){}let lg=[];try{lg=g.legend?g.legend(1):[];}catch(e){}
    return `<button class="gdbk" data-gback="1">⬅️ 回小遊戲列表（${K('H')}）</button>
    <div class="gdd"><div style="font-size:22px;font-weight:900;color:#7a3b12">${g.icon} ${esc(g.name)} <small style="font-size:14px;opacity:.7">${(CATN[g.cat]||['',''])[1]}・${g.kind==='time'?'限時闖關':'限時拿分'}</small></div>
    ${g.mean?`<div style="background:#fff3dc;border-radius:10px;padding:4px 10px;margin:6px 0">📜 <b>${esc(g.name)}</b>：${g.mean}</div>`:''}
    <div>${g.desc||''}</div>${how?`<div style="margin-top:6px">🎮 ${how}</div>`:''}
    ${lg.length?`<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:5px">${lg.map(([a,b])=>`<span style="background:#fffdf7;border:2px solid #e2cfa6;border-radius:10px;padding:1px 8px;font-size:13px">${a} <b>${b}</b></span>`).join('')}</div>`:''}
    <div class="gds">${[1,2,3].map(i=>`<figure><img loading="lazy" src="mgimg/${g.id}_${i}.webp?v=5" alt="" onerror="this.closest('figure').remove()"><figcaption>${['① 畫面','② 怎麼玩','③ 加扣分'][i-1]}</figcaption></figure>`).join('')}</div></div>`;}MGSEL=null;}
  const by={};GS.forEach(g=>{(by[g.cat]=by[g.cat]||[]).push(g);});
  return `<h3>🕹️ 小遊戲</h3><div class="gdl">大富翁裡踩到特定格子或隨機觸發；也可以在小遊戲模式單獨玩。點一下看詳細說明和圖解。</div>`+
   Object.keys(CATN).filter(c=>by[c]).map(c=>`<h3>${CATN[c][0]} ${CATN[c][1]} <small style="font-size:13px;opacity:.6;font-weight:400">${by[c].length} 款</small></h3><div class="gdg">${by[c].map(g=>`<button class="gdc" data-gmg="${g.id}"><div class="gdct"><span class="gdic">${g.icon}</span>${esc(g.name)}<span class="gdtag">${g.kind==='time'?'闖關':'拿分'}</span></div><div class="gdcd">${g.desc||''}</div></button>`).join('')}</div>`).join('');}

/* ---------- 7. 檔案保存 ---------- */
function pgSave(){const R=(ic,t,d)=>`<div class="gdr"><span class="gdic">${ic}</span><div><b>${t}</b><br>${d}</div></div>`;
return `<h3>💾 檔案保存</h3><div class="gdl">所有紀錄都只存在你正在用的這個瀏覽器裡，不會上傳到網路。</div>
${R('🎲','大富翁存檔','按「💾 存檔」，或每輪到一位玩家時自動存檔。<b>只會留一份</b>，新的存檔會蓋掉舊的。標題畫面的「📂 繼續遊戲」可以接著玩或刪除存檔。')}
${R('📜','故事模式進度','目前的角色、第幾關、重來次數、錦囊、文星印章、人物圖鑑亮起來的角色，都會自動記住。')}
${R('🔊','設定','音效、音樂的開關。')}
<h3>⚠️ 要注意</h3>
${R('🔀','網站版和 Claude 版分開存','兩邊的存檔互相看不到。')}
${R('📱','換裝置、換瀏覽器就看不到','紀錄跟著這個瀏覽器走，換電腦、換手機或改用別的瀏覽器都要重新開始。')}
${R('🕶️','無痕模式、清除瀏覽器資料','用無痕／私密瀏覽，或清除瀏覽器資料，紀錄會消失。')}
${R('🌐','多人連線不能存檔','連線對戰中按存檔沒有作用。')}
${R('🔐','暗號','輸入的暗號不會一直記住；存檔只記錄那一局已經解鎖的內容，重新開新局要再輸入一次。')}`;}

/* ---------- 視窗與分頁 ---------- */
const TABS=[['keys','⌨️ 操作說明',pgKeys],['modes','🎮 模式',pgModes],['maps','🗺️ 地圖',pgMaps],['items','🎒 道具',pgItems],['terr','🧱 地形',pgTerrain],['mini','🕹️ 小遊戲',pgMini],['save','💾 檔案保存',pgSave]];
const ov=document.createElement('div');ov.id='gdOv';
ov.innerHTML=`<div class="gdp"><div class="gdh"><h2>📖 遊戲說明</h2><button class="gdx" data-gclose="1">✖ 關閉（H）</button></div><div class="gdt">${TABS.map(t=>`<button data-gtab="${t[0]}">${t[1]}</button>`).join('')}<small>U／J・LB／RB 換分頁</small></div><div class="gdb"></div><div class="gdf">⬆️⬇️⬅️➡️ 選擇 · G／Ⓐ 打開 · H／Ⓑ 返回 · T／Y 捲動 · U／J・LB／RB 換分頁</div></div>`;
document.body.appendChild(ov);
const body=ov.querySelector('.gdb');let TAB='keys',KF=null,onClose=null,prevPad={mg:false,st:false};
function render(scrollTo){const t=TABS.find(x=>x[0]===TAB)||TABS[0];ov.querySelectorAll('[data-gtab]').forEach(b=>b.classList.toggle('on',b.dataset.gtab===TAB));
  body.innerHTML=t[2]();body.scrollTop=0;if(scrollTo){const e=body.querySelector('#'+scrollTo);if(e)setTimeout(()=>{body.scrollTop=e.offsetTop-8;},30);}
  setKF(null);}
function open(tab,anchor,cb){TAB=tab||'keys';MGSEL=null;onClose=cb||null;prevPad={mg:!!window.MG_PAD};window.GD_PAD=true;ov.classList.add('on');render(anchor);
  setTimeout(()=>{const b=ov.querySelector(`[data-gtab="${TAB}"]`);setKF(b);},30);try{sfx.click&&sfx.click();}catch(e){}}
function close(){if(!ov.classList.contains('on'))return;ov.classList.remove('on');setKF(null);const cb=onClose;onClose=null;
  /* 等按鍵放開再把控制交回去，避免同一下按鍵被後面的畫面接到 */
  const t0=Date.now();const f=()=>{const any=(navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[]).some(g=>g.buttons.some(b=>b&&(b.pressed||b.value>.5)));if(any&&Date.now()-t0<3000){requestAnimationFrame(f);return;}setTimeout(()=>{window.GD_PAD=false;},60);};f();
  try{cb&&cb();}catch(e){}}
window.openGuide=open;window.closeGuide=close;
ov.addEventListener('click',e=>{const t=e.target.closest('[data-gtab],[data-gclose],[data-gmg],[data-gback]');if(!t)return;
  if(t.dataset.gclose){close();return;}
  if(t.dataset.gtab){TAB=t.dataset.gtab;MGSEL=null;render();setKF(t);return;}
  if(t.dataset.gmg){MGSEL=t.dataset.gmg;render();setTimeout(()=>setKF(body.querySelector('[data-gback]')),30);return;}
  if(t.dataset.gback){const id=MGSEL;MGSEL=null;render();setTimeout(()=>{const c=body.querySelector(`[data-gmg="${id}"]`);if(c){setKF(c);c.scrollIntoView({block:'center'});}},30);return;}});

/* ---------- 鍵盤／手把 ---------- */
function items(){return [...ov.querySelectorAll('[data-gtab],[data-gclose],[data-gmg],[data-gback]')].filter(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});}
function setKF(e){ov.querySelectorAll('.gdkf').forEach(x=>x.classList.remove('gdkf'));KF=e;if(e){e.classList.add('gdkf');try{e.scrollIntoView({block:'nearest',inline:'nearest'});}catch(_){}}}
function mv(dx,dy){const L=items();if(!L.includes(KF)){setKF(ov.querySelector(`[data-gtab="${TAB}"]`));return;}
  const r0=KF.getBoundingClientRect(),x0=r0.left+r0.width/2,y0=r0.top+r0.height/2;let best=null,bs=1e9;
  for(const e of L){if(e===KF)continue;const r=e.getBoundingClientRect(),vx=r.left+r.width/2-x0,vy=r.top+r.height/2-y0,main=dx?vx*dx:vy*dy,side=dx?Math.abs(vy):Math.abs(vx);if(main<=4||side>main*3+40)continue;const s=main+side*2.2;if(s<bs){bs=s;best=e;}}
  if(best)setKF(best);else if(dy)body.scrollBy({top:dy*body.clientHeight*.45});}
function tab(d){const i=TABS.findIndex(t=>t[0]===TAB);TAB=TABS[(i+d+TABS.length)%TABS.length][0];MGSEL=null;render();setKF(ov.querySelector(`[data-gtab="${TAB}"]`));}
function act(k){if(!ov.classList.contains('on'))return false;
  if(k==='up')mv(0,-1);else if(k==='down')mv(0,1);else if(k==='left')mv(-1,0);else if(k==='right')mv(1,0);
  else if(k==='a'){if(KF&&document.body.contains(KF))KF.click();}
  else if(k==='b'){if(MGSEL){const b=body.querySelector('[data-gback]');if(b)b.click();}else close();}
  else if(k==='x')body.scrollBy({top:-body.clientHeight*.6});else if(k==='y')body.scrollBy({top:body.clientHeight*.6});
  else if(k==='pl')tab(-1);else if(k==='pr')tab(1);else if(k==='start')close();
  return true;}
window.addEventListener('keydown',e=>{if(!ov.classList.contains('on'))return;const k=e.key.length===1?e.key.toLowerCase():e.key;
  const m={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',g:'a',' ':'a',h:'b',Escape:'b',Backspace:'b',t:'x',y:'y',u:'pl',j:'pr',Enter:'a',PageUp:'x',PageDown:'y'}[k];
  e.preventDefault();e.stopImmediatePropagation();if(m)act(m);},true);
window.addEventListener('keyup',e=>{if(ov.classList.contains('on')){e.stopImmediatePropagation();}},true);
const GP={},RP={};
(function poll(){if(ov.classList.contains('on')&&navigator.getGamepads){const now=performance.now();
  [...navigator.getGamepads()].filter(Boolean).forEach((g,gi)=>{const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5));const ax=g.axes[0]||0,ay=g.axes[1]||0,ry=g.axes[3]||0;
    const press=(n,v,k)=>{const key=gi+n,was=GP[key];GP[key]=v;if(v&&was===false)act(k);};
    const rep=(n,v,k)=>{const key=gi+n;if(!v){delete RP[key];return;}if(!RP[key]){RP[key]=now+380;act(k);}else if(now>=RP[key]){RP[key]=now+140;act(k);}};
    rep('u',B(12)||ay<-.6,'up');rep('d',B(13)||ay>.6,'down');rep('l',B(14)||ax<-.6,'left');rep('r',B(15)||ax>.6,'right');
    press('a',B(0),'a');press('b',B(1),'b');press('x',B(2),'x');press('y',B(3),'y');press('L',B(4),'pl');press('R',B(5),'pr');press('S',B(9),'start');press('E',B(8),'b');
    if(Math.abs(ry)>.25)body.scrollBy(0,ry*18);});}
  else{/* 關著的時候先記住目前按住的鍵，打開後放開再按才算 */
    if(navigator.getGamepads)[...navigator.getGamepads()].filter(Boolean).forEach((g,gi)=>{['a','b','x','y','L','R','S','E'].forEach(n=>GP[gi+n]=true);});}
  requestAnimationFrame(poll);})();

/* ---------- 入口 ---------- */
function addTitle(){const box=document.querySelector('#title .tt-modes');if(!box)return;{const g=document.getElementById('ttGuide');if(g){if(box.lastElementChild!==g)box.appendChild(g);return;}}
  const b=document.createElement('button');b.className='tt-mode';b.id='ttGuide';b.innerHTML='<span class="tt-ic">📖</span> 遊戲說明';b.onclick=e=>{e.stopPropagation();open('keys');};box.appendChild(b);}
function addKPause(){const pb=document.querySelector('#kpause .pbox');if(!pb||document.getElementById('pzGuide'))return;
  const b=document.createElement('button');b.className='btn sec';b.id='pzGuide';b.textContent='📖 遊戲說明';b.onclick=e=>{e.stopPropagation();open('keys','gk-mono',()=>{try{const g=document.getElementById('pzGo');if(g&&window.KN)KN.el=null;}catch(_){}});};
  const lv=document.getElementById('pzLeave');pb.insertBefore(b,lv||null);}
/* 小遊戲暫停頁：每次打開暫停都會重畫，所以用監看的方式補上按鈕 */
function addMgPause(){const pz=document.querySelector('#mgOv .mgpz.on:not(.mghelp) .pzcol');if(!pz||pz.querySelector('[data-pzguide]'))return;
  const b=document.createElement('button');b.className='mgbtn sec pzb';b.dataset.pzguide='1';b.textContent='📖 遊戲說明（操作按鍵）';b.onclick=e=>{e.stopPropagation();open('keys','gk-mg');};
  const go=pz.querySelector('[data-pz="go"]');if(go&&go.nextSibling)pz.insertBefore(b,go.nextSibling);else pz.appendChild(b);}
setInterval(()=>{try{addTitle();addKPause();addMgPause();}catch(e){}},500);
addTitle();addKPause();
})();
