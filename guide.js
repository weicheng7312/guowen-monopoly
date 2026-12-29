/* ================================================================
   國文大富翁・📋 遊戲說明（操作說明／模式／地圖／道具／地形／小遊戲／檔案保存）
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
#ttGuide{background:#4f6b7a!important;box-shadow:0 5px 0 #33495a,0 8px 20px rgba(0,0,0,.18)!important}#ttStory{background:#a23a5a!important;box-shadow:0 5px 0 #6e2340,0 8px 20px rgba(0,0,0,.18)!important}#ttEncy{background:#5b4a9a!important;box-shadow:0 5px 0 #3c2f6e,0 8px 20px rgba(0,0,0,.18)!important}
.jiBox{margin-top:8px;text-align:left;font-size:14px;line-height:1.6;background:#fff6e3;border:2px solid #f0d39a;border-radius:12px;padding:6px 10px;color:#5a3d22}.jiBox b{color:#b5522e}.jiL{margin-top:6px;font-weight:800}.jiT{color:#8a4a12}.jiV{padding-left:4px}.jiQ{color:#2e7d32;font-weight:700}.jiP{color:#1d4ed8;font-weight:700}.jiHd{margin-bottom:-2px}.jiArt{margin-top:8px;border:2px solid #ecdcbb;border-radius:14px;overflow:hidden;background:#fff}.jiArt svg{max-height:230px;width:auto!important;max-width:100%;margin:0 auto}.jiCap{text-align:center;font-size:14px;font-weight:800;color:#2e7d32;padding:5px 6px 6px;background:#f5fbef}#efx.ji .ebox{width:min(760px,94vw);max-width:min(760px,94vw);box-sizing:border-box}#efx.ji .eic{font-size:60px}.jiNo{display:inline-block;font-size:12px;font-weight:800;background:#7a3b12;color:#fff;border-radius:99px;padding:0 8px;margin-right:2px}.jiS{margin-top:4px;font-size:13px;border-top:1px dashed #f0d39a;padding-top:4px}.jiS b{color:#7a3b12}
#efx .ebox{max-width:min(520px,90vw)}#efx.ji.on{animation-duration:7s!important}
#gdOv .gdfx{font-size:13.5px;background:#effaf1;border:1.5px solid #9fd8b6;border-radius:10px;padding:3px 9px;color:#1f6640}
#gdOv .sv{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:12px}
#gdOv .svc{background:#fff;border:2px solid #e8d7b4;border-radius:16px;padding:10px 14px;line-height:1.7;font-size:14px}#gdOv .svc .h{font-size:16px;font-weight:800;color:#7a3b12;margin-bottom:2px}#gdOv .svc .dim{opacity:.55}
#gdOv .acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:4px 0 14px}
#gdOv .act{font:inherit;cursor:pointer;border:0;border-radius:18px;padding:12px 14px;color:#fff;text-align:left;box-shadow:0 4px 0 rgba(0,0,0,.18);display:flex;gap:10px;align-items:center}#gdOv .act .ai{font-size:30px}#gdOv .act b{font-size:18px;display:block}#gdOv .act small{font-size:12.5px;opacity:.9}
#gdOv .act.ex{background:#2e8b57}#gdOv .act.im{background:#3a7bc8}#gdOv .act.rs{background:#9a7b5a}#gdOv .act:disabled{opacity:.45;cursor:not-allowed}
#gdOv .panel{background:#fff;border:2px solid #e8d7b4;border-radius:16px;padding:12px 14px;margin-bottom:12px;line-height:1.7;font-size:14.5px}
#gdOv .panel h4{margin:0 0 6px;font-size:17px;color:#7a3b12}
#gdOv .chk{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}#gdOv .chk label{display:flex;gap:6px;align-items:center;background:#fffdf7;border:2px solid #e2cfa6;border-radius:12px;padding:5px 10px;cursor:pointer}
#gdOv textarea{width:100%;box-sizing:border-box;min-height:110px;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;border:2px solid #c9a66b;border-radius:12px;padding:8px;background:#fffdf7;color:#4a2f18;resize:vertical;word-break:break-all}
#gdOv .btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#gdOv .btns button{font:inherit;font-size:15px;font-weight:800;border-radius:14px;padding:7px 14px;cursor:pointer;border:2px solid #c9a66b;background:#fff;color:#5a3d22}#gdOv .btns button.pri{background:#2e8b57;border-color:#2e8b57;color:#fff}#gdOv .btns button.blu{background:#3a7bc8;border-color:#3a7bc8;color:#fff}#gdOv .btns button.red{background:#d9534f;border-color:#d9534f;color:#fff}
#gdOv .msg{margin-top:8px;font-weight:800}#gdOv .msg.ok{color:#1f8a4c}#gdOv .msg.bad{color:#d9342b}
#gdOv .prev{background:#f6fbff;border:2px solid #b8d6f3;border-radius:12px;padding:8px 12px;margin-top:8px;line-height:1.8}
@media (max-width:520px){#gdOv .gdt button{font-size:13px;padding:5px 10px}#gdOv table.gdkt{font-size:13px}#gdOv table.gdkt td{padding:6px 8px}#gdOv .gdh h2{font-size:20px}}
`;
document.head.appendChild(css);

/* ---------- 三十六計：第幾計、意思、典故 ---------- */
const JI36={
'瞞天過海':[1,'把真正的意圖藏在大家習以為常的事情裡，讓人<b>不知不覺</b>。','唐太宗東征怕渡海，薛仁貴請他進入用彩幕圍起來的「房子」喝酒，其實那是一艘大船，大家不知不覺就渡過了海。'],
'圍魏救趙':[2,'不直接去救，改<b>攻打敵人的要害</b>，逼他回頭。','戰國時魏國圍攻趙國邯鄲，齊國孫臏不去邯鄲，反而攻打魏都大梁。魏軍趕回救援，在桂陵被齊軍打敗。（《史記》）'],
'借刀殺人':[3,'自己不出手，<b>借別人的力量</b>去打擊對手。','春秋時齊國要攻打魯國，孔子的學生子貢出使吳國，說服吳王出兵攻齊，借吳國的力量保住了魯國。（《史記・仲尼弟子列傳》）'],
'以逸待勞':[4,'先養足精神，<b>等對手累了再出擊</b>。','語出《孫子》「以近待遠，以佚待勞」。三國夷陵之戰，陸遜堅守不出，等劉備的軍隊疲憊了，才放火燒營大獲全勝。'],
'趁火打劫':[5,'趁別人家失火時去搶東西；比喻<b>趁對方危急時占便宜</b>。','春秋時吳王夫差帶兵北上爭霸，國內空虛，越王勾踐趁機攻入吳國，最後滅了吳國。'],
'聲東擊西':[6,'嘴上說要打東邊，其實<b>攻打西邊</b>，讓對方判斷錯誤。','東漢班超攻打莎車國，故意放出撤退的消息，引開來救援的龜茲軍隊，再連夜回頭攻下莎車。'],
'無中生有':[7,'從沒有變成有；比喻<b>用假象騙過對手</b>，再弄假成真。','唐朝張巡守雍丘城，夜裡放下草人，叛軍以為是偷襲拚命放箭，城裡因此得到幾十萬支箭；後來放下真人，叛軍以為又是草人，結果被打敗。'],
'暗渡陳倉':[8,'表面做一件事，<b>暗地裡走另一條路</b>達成目的。','楚漢相爭時，韓信表面派人修理棧道，暗中卻帶兵從陳倉小路出擊，打敗了章邯。成語「明修棧道，暗渡陳倉」就是這麼來的。'],
'隔岸觀火':[9,'站在對岸看火災；比喻<b>看對手自己內鬥</b>，等待時機。','東漢末袁紹死後，兒子袁尚、袁熙逃到遼東。曹操不追擊，等遼東的公孫康自己殺了他們，把首級送來。'],
'笑裡藏刀':[10,'表面笑嘻嘻，<b>心裡卻藏著壞主意</b>。','唐朝的李義府平時跟人說話總是帶著笑容，心裡卻很陰險，常常暗中害人，大家叫他「笑中刀」。（《舊唐書》）'],
'李代桃僵':[11,'李樹代替桃樹被蟲咬死；比喻<b>犧牲小的，保全大的</b>。','語出古樂府〈雞鳴〉：「蟲來齧桃根，李樹代桃僵。」戰國田忌賽馬，孫臏用下等馬對上等馬，輸一場、贏兩場，最後得勝。'],
'順手牽羊':[12,'趁著方便，<b>順手把別人的東西拿走</b>；比喻抓住小機會得到好處。','計文說：「微隙在所必乘，微利在所必得。」對手露出一點點空隙也要利用，一點點好處也要拿到。'],
'打草驚蛇':[13,'打草時驚動了躲在草裡的蛇；比喻<b>行事不小心，讓對方有了防備</b>。','南唐時，當塗縣令王魯很貪心。百姓告他的部下貪污，他在狀紙上寫：「汝雖打草，吾已驚蛇。」（宋・鄭文寶《南唐近事》）'],
'借屍還魂':[14,'借別人的身體復活；比喻<b>利用別的東西重新振作</b>。','秦朝末年，項梁起兵反秦，找到楚懷王的孫子立為楚王，借「楚王」的名號號召大家，聲勢一下子壯大起來。'],
'調虎離山':[15,'把老虎從山裡引出來；比喻<b>想辦法讓對手離開有利的地方</b>。','東漢末年，孫策想攻打廬江，故意送禮請太守劉勳出兵打別處。劉勳一離開，孫策就趁機攻下了廬江。'],
'欲擒故縱':[16,'想抓住他，<b>故意先放他走</b>，讓他心服或放鬆戒心。','三國時諸葛亮南征，抓到孟獲七次又放了七次，最後孟獲心服口服，不再反叛。（「七擒七縱」）'],
'拋磚引玉':[17,'丟出磚頭，引來美玉；比喻<b>先拿出普通的東西，引出更好的</b>。','相傳唐朝詩人常建知道趙嘏要來靈岩寺，先在牆上題了兩句詩，趙嘏看到後補上兩句，寫得比常建還好。'],
'擒賊擒王':[18,'抓強盜要先抓首領；比喻<b>做事要抓住關鍵</b>。','語出杜甫〈前出塞〉：「射人先射馬，擒賊先擒王。」'],
'釜底抽薪':[19,'把鍋子底下的柴抽掉，水就不會再滾；比喻<b>從根本解決問題</b>。','語出北齊魏收：「抽薪止沸，剪草除根。」官渡之戰時，曹操派兵燒掉袁紹在烏巢的糧草，袁軍因此大敗。'],
'渾水摸魚':[20,'把水攪混，魚看不清方向就容易摸到；比喻<b>趁混亂得到好處</b>。','赤壁之戰後，曹操、孫權忙著爭奪荊州，劉備趁著局勢混亂，取得了荊州大部分的地方。'],
'金蟬脫殼':[21,'蟬脫下外殼飛走，只留下空殼；比喻<b>用計脫身，讓對方察覺不到</b>。','《三國演義》裡，諸葛亮病逝後，姜維照遺計推出諸葛亮的木像，司馬懿以為他還活著，嚇得退兵，蜀軍才安全撤回。'],
'關門捉賊':[22,'把門關起來捉小偷；比喻<b>把對手圍起來，不讓他逃走</b>。','戰國長平之戰，秦將白起先假裝敗退，等趙括追出來，再派兵斷了他的退路，把趙軍團團圍住。'],
'遠交近攻':[23,'跟遠方的國家交好，<b>先攻打附近的國家</b>。','戰國時范雎向秦昭王提出「遠交近攻」，秦國和遠方的齊、楚交好，先攻打鄰近的韓、魏，後來統一了天下。（《史記》）'],
'假道伐虢':[24,'向人借路去攻打別人，<b>回程順便把借路的也拿下</b>。','春秋時晉國向虞國借路攻打虢國，滅了虢國後，回程順便滅了虞國。成語「唇亡齒寒」也出自這個故事。（《左傳》）'],
'偷梁換柱':[25,'偷換房子的梁柱；比喻<b>暗中把重要的東西掉包</b>。','秦始皇死後，趙高和李斯偷偷改了遺詔，讓胡亥當上皇帝，還逼死了原本要繼位的扶蘇。'],
'指桑罵槐':[26,'指著桑樹罵槐樹；比喻<b>表面罵這個，其實是警告那個</b>。','春秋時齊國大將司馬穰苴斬了遲到的監軍莊賈，全軍將士看了都不敢再違反軍令。'],
'假痴不癲':[27,'假裝糊塗，<b>心裡其實很清楚</b>，等待時機。','三國時司馬懿假裝病重、說話糊塗，騙過了曹爽，等曹爽放鬆戒心，再發動政變奪回大權。'],
'上屋抽梯':[28,'引人上樓後把梯子拿走；比喻<b>先引誘，再斷掉對方的退路</b>。','劉表的兒子劉琦想向諸葛亮請教，請他上樓後叫人拿走梯子，說：「現在話出你口、入我耳，可以說了吧！」（《三國志》）'],
'樹上開花':[29,'樹上本來沒有花，用彩紙做花黏上去；比喻<b>借力量讓自己看起來更強大</b>。','《三國演義》長坂坡之戰，張飛叫士兵在馬尾綁上樹枝來回奔跑，揚起漫天塵土，曹軍以為有伏兵，不敢追過來。'],
'反客為主':[30,'客人變成主人；比喻<b>從被動變成主動</b>。','東漢末年，袁紹原本只是韓馥的客人，後來設計讓韓馥把冀州讓給自己，反而成了冀州的主人。'],
'美人計':[31,'用美色迷惑對手，讓他<b>失去鬥志</b>。','春秋時，越王勾踐把美女西施獻給吳王夫差，夫差從此貪圖享樂，越國趁機強大，最後滅了吳國。'],
'空城計':[32,'兵力不足時<b>故意大開城門</b>，讓對方以為有埋伏。','《三國演義》裡，司馬懿大軍來到西城，諸葛亮大開城門，自己在城樓上悠閒彈琴，司馬懿懷疑有埋伏，帶兵退走。'],
'反間計':[33,'利用對方的間諜傳假消息；比喻<b>讓敵人自己起內鬨</b>。','《三國演義》赤壁之戰前，曹操派蔣幹去勸降周瑜。周瑜故意讓他偷走一封假信，曹操看了就殺了自己的水軍將領蔡瑁、張允。'],
'苦肉計':[34,'故意傷害自己，<b>讓對方相信</b>。','《三國演義》赤壁之戰，周瑜當眾打了老將黃蓋一頓，黃蓋再假裝投降曹操，曹操信以為真，最後被黃蓋火攻打敗。'],
'連環計':[35,'一計接著一計，<b>環環相扣</b>，讓對手越陷越深。','《三國演義》裡，龐統勸曹操把戰船用鐵鏈連在一起，船是不晃了，但周瑜一放火，整片戰船都燒了起來。'],
'走為上計':[36,'打不過的時候，<b>先撤退保存實力</b>才是好辦法。','語出《南齊書》：「檀公三十六策，走是上計。」鴻門宴上，劉邦藉口上廁所，趁機離開，逃過了一劫。'],
};
window.JI36=JI36;
const jiFind=s=>{s=String(s||'');for(const k in JI36)if(s.includes(k))return k;return null;};
const JINAMES=['官渡之戰','赤壁之戰','長平之戰','夷陵之戰','唐太宗','薛仁貴','司馬懿','諸葛亮','孔子','子貢','吳王','魏收','曹操','袁紹','烏巢','孫策','廬江','劉勳','王魯','南唐','白起','趙括','劉表','劉琦','勾踐','西施','夫差','蔣幹','周瑜','蔡瑁','張允','姜維','孫臏','邯鄲','大梁','桂陵','陸遜','劉備','班超','莎車','龜茲','齊國','魯國','吳國','越國','魏國','趙國','秦'];
const jiCol=s=>{s=String(s).replace(/「([^」]{1,60})」/g,'<span class="jiQ">「$1」</span>').replace(/《([^》]{1,24})》/g,'<span class="jiP">《$1》</span>');const re=new RegExp('('+JINAMES.join('|')+')(?![^<]*>)','g');return s.replace(re,'<span class="jiP">$1</span>');};
const jiHTML=(k,short)=>{const j=JI36[k];if(!j)return '';const art=!short&&window.JIART&&JIART[k];
  return `<div class="jiBox"><div class="jiHd"><span class="jiNo">第 ${j[0]} 計</span></div><div class="jiL">💡 <span class="jiT">意思</span></div><div class="jiV">${j[1]}</div>${short?'':`<div class="jiL">📜 <span class="jiT">典故</span></div><div class="jiV">${jiCol(j[2])}</div>`}${art?`<div class="jiArt">${art.svg()}<div class="jiCap">${art.cap}</div></div>`:''}</div>`;};

/* ---------- 共用小工具 ---------- */
const K=(...ks)=>ks.map(k=>`<kbd>${k}</kbd>`).join(' ');
const tbl=(rows)=>`<table class="gdkt"><tr><th>動作</th><th>⌨️ 鍵盤</th><th>🎮 手把</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;

/* ---------- 1. 操作說明 ---------- */
function pgKeys(){return `
<h3 id="gk-common">🎮 共通（標題、選單、大富翁、題庫搶答）</h3>
${tbl([['移動選擇',K('W','A','S','D')+' ／ 方向鍵','十字鍵／左搖桿'],['確定',K('G')+' ／ '+K('空白'),K('Ⓐ')],['取消、返回',K('H')+' ／ '+K('Esc'),K('Ⓑ')],['按鍵 1（大富翁＝道具）',K('T'),K('Ⓧ')],['按鍵 2（大富翁＝技能）',K('Y'),K('Ⓨ')],['翻頁、捲動',K('U')+' ／ '+K('J'),K('LB')+' ／ '+K('RB')],['開始、暫停',K('Enter'),K('START')],['選答案',K('1')+'～'+K('4'),'—']])}
<h3 id="gk-mono">🎲 大富翁</h3>
${tbl([['擲骰子',K('空白'),K('Ⓐ')+'（選到擲骰鈕）'],['看格子或人物詳情',K('I'),'—'],['進出看地圖模式',K('M'),K('SELECT')],['捲動地圖','—','右搖桿']])}
<h3 id="gk-map">🗺️ 看地圖模式</h3>
${tbl([['選格子',K('W','A','S','D')+' ／ 方向鍵','十字鍵'],['看格子說明',K('G'),K('Ⓐ')],['縮小／放大',K('T')+' ／ '+K('Y'),K('Ⓧ')+' ／ '+K('Ⓨ')],['全景圖',K('Enter'),K('START')],['離開',K('H')+' ／ '+K('M'),K('Ⓑ')+' ／ '+K('SELECT')]])}
<h3 id="gk-buzz">🎪 小遊戲搶答</h3>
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
${C('📜','單人故事模式','1 人','選一位文學家，依序闖 4 關大富翁，每關都要拿<b>總資產第一名</b>。',['四關：易 2 人、普 3 人、普 4 人、難 3 人','失敗重來有加成（資金、道具、技能）','每過一關選一個錦囊','全破得文星印章，解鎖人物圖鑑的晚年介紹與劇情回顧','選人畫面可開關「📝 問答」：擲骰前答一題，答對國一 +1000・國二 +1500・國三 +2000 兩，答錯不扣；問答格變多','選人畫面可開關「🎪 小遊戲」：擂臺格、百戲場、每 3 回合一次小遊戲'])}
${C('🎲','大富翁模式','2～4 人','擲骰走地圖，買地、蓋房、用道具和技能，回合結束時<b>總資產最多</b>的人獲勝。',['可以混電腦玩家','設定：地圖、大小、回合、難度','擲骰前答題：開關、頻率、獎金、答錯扣不扣','小遊戲、野生動物與叢林都能開關'])}
${C('🧠','題庫搶答','1～4 人','輪流回答國文題目，答對得分，最後分數最高的人獲勝。',['題目依年級、冊別出題'])}
${C('🎪','小遊戲搶答','2～4 人','大家同時看題目，先按對的人得分。',['每位玩家用自己的按鍵','可以用技能、也能穿插小遊戲闖關'])}
${C('📖','單人自修','1 人','不計輸贏，照年級、冊別練習題庫，答錯會顯示解析。',[])}
${C('📚','圖鑑','—','「人物」：人物介紹、常考作品、小趣聞；「卡片」：收集暗號卡片。',['故事模式全破的角色會亮起來，可看晚年介紹與劇情回顧','卡片要完成各種任務才會解鎖，解鎖後看得到暗號和效果'])}
${C('🌐','多人連線','網站版','房主開房，朋友掃 QR Code 就能加入，不用登入。',['只有網站版能用','連線中不能存檔'])}
</div>
<div class="gdn">🃏 完成任務收集「📚 圖鑑 → 卡片」，勾選後就能使用隱藏角色、隱藏地圖和秘技。<br>🔐 在人物選單、地圖選單左上角輸入 <b>4 位數暗號</b>，可以臨時開啟（用到暗號內容的那一局不列入紀錄）。<br>🎮 鍵盤、手把怎麼按，請看「⌨️ 操作說明」分頁。</div>`;}

/* ---------- 3. 地圖 ---------- */
const MICON={taipei:'🏯',taichung:'🌺',kaohsiung:'⛵',penghu:'🏝️',nantou:'⛰️',hsinchu:'🌉',lin:'🪷',jin:'🏮',dun:'🐫',su:'🛶',heian:'⛩️',roma:'🏛️',aztec:'🗿',sanguo:'⚔️',fucheng:'🏯',chuzhou:'🍶',huangzhou:'🌙',taishan:'🗻'};
function pgMaps(){let M={};try{M=MAPS;}catch(e){}const DN={easy:'易',mid:'中',hard:'難'};
return `<h3>🗺️ 地圖</h3><div class="gdl">每張地圖的形狀和特色都不一樣，名勝格子會介紹當地的名勝古蹟。</div><div class="gdg">${Object.keys(M).filter(k=>{const m=M[k];return !m.hidden||(typeof UNLOCK==='object'&&UNLOCK[m.hidden]);}).map(k=>{const m=M[k];
  return `<div class="gdc"><div class="gdct"><span class="gdic">${MICON[k]||'🏯'}</span>${esc(m.name)}<span class="gdtag">${esc(m.shape||'')}</span></div>
  <div class="gdcd">✨ ${esc(m.feat||'')}${m.diff?`<br>⭐ 建議難度：${DN[m.diff]||m.diff}`:''}${m.night?`<br>🏮 夜市：${esc(m.night)}`:''}</div>
  ${m.spots&&m.spots.length?`<div class="gdcd" style="font-size:13px;opacity:.85">🏞️ 名勝：${m.spots.slice(0,8).map(esc).join('、')}${m.spots.length>8?'…':''}</div>`:''}</div>`;}).join('')}</div>
${Object.values(M).some(m=>m.hidden&&!(typeof UNLOCK==='object'&&UNLOCK[m.hidden]))?'<div class="gdn">❓ 還有隱藏地圖，收集到地圖卡並勾選就會出現。</div>':''}<div class="gdn">🗺️ 地圖大小可以選「小・中・大」；遊戲中按 ${K('M')}／${K('SELECT')} 可以進入看地圖模式，逐格看說明。</div>`;}

/* ---------- 4. 道具 ---------- */
function jumpBar(list){return `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 12px">${list.map(([t,n])=>`<button data-gtab="${t}" style="background:#2d2a35;color:#ffd98a;border:2px solid #4a4455;border-radius:12px;padding:6px 14px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit">${n} →</button>`).join('')}</div>`;}
function pgItems(){let I={};try{I=ITEMS;}catch(e){}const G0=[['food','🍗 食物','補血或讓別人扣血'],['goods','🧰 物品','各種實用的工具'],['book','📚 書籍','文人的法寶'],['fun','🎐 娛樂','好玩又有用'],['charm','🧧 符咒','跟神明有關，寺廟可以拿到']];
try{if(ITEMS.steal)ITEMS.steal.cat='goods';}catch(e){}
return `<h3>🎒 大富翁道具</h3><div class="gdl">在市集、雜貨鋪、米糧行、書肆、兵書閣購買，寺廟求得符咒；遊戲中按 ${K('T')}／${K('Ⓧ')} 打開道具。</div>`+jumpBar([['ji36','⚔️ 三十六計'],['terr','🧱 地形']])+G0.map(([c,t,d])=>{const ks=Object.keys(I).filter(k=>I[k].cat===c);if(!ks.length)return '';
  return `<h3>${t} <small style="font-size:13px;opacity:.65;font-weight:400">${d}</small></h3><div class="gdg">${ks.map(k=>{const it=I[k];return `<div class="gdc"><div class="gdct"><span class="gdic">${it.icon}</span>${esc(it.name)}<span class="gdtag">${c==='charm'?'寺廟':`💰 ${Number(it.price).toLocaleString()}`}</span></div><div class="gdcd">${esc(it.desc)}${it.target?`<br><small style="opacity:.65">🎯 ${it.target===2?'可以對自己或別人用':'要選一位對手'}</small>`:''}</div>${c==='plan'&&JI36[it.name]?jiHTML(it.name):''}</div>`;}).join('')}</div>`;}).join('')
  +`<h3>🗡️ 三十六計</h3><div class="gdl">三十六計是另外一組計策道具，價格高、效果強，每一計都有意思和典故，全部整理在「⚔️ 36計」那一頁。</div>${jumpBar([['ji36','⚔️ 去看 36 計']])}`;}

/* ---------- 5. 地形 ---------- */
function pgTerrain(){let C={},GD={},SP={};try{C=CT;}catch(e){}try{GD=GODS;}catch(e){}try{SP=SPD;}catch(e){}
  const UL=m=>{try{return !MAPS[m].hidden||UNLOCK[MAPS[m].hidden];}catch(e){return false;}};
  const all=Object.keys(C).filter(k=>k!=='road'&&(!C[k].only||UL(C[k].only)));
  const gen=all.filter(k=>!C[k].sg),sg=all.filter(k=>C[k].sg);
  const card=t=>`<div class="gdc"><div class="gdct"><span class="gdic">${t.i||'⬜'}</span>${esc(t.n)}<span class="gdsw" style="background:${t.c||'#eee'};margin-left:auto"></span></div><div class="gdcd">${esc(t.d)}</div></div>`;
  let sgOK=false;try{sgOK=!!(UNLOCK.sanguo||UNLOCK.sgev);}catch(e){}
  return `<h3>🧱 格子（地形）</h3><div class="gdl">停在格子上就會發生效果；有些格子「路過也可以進去」。</div>`
  +jumpBar([['items','🎒 道具'],['maps','🗺️ 地圖']])
  +`<h3>⬜ 一般地形 <small style="font-size:13px;opacity:.65;font-weight:400">每張地圖都看得到</small></h3><div class="gdg">${gen.map(k=>card(C[k])).join('')}</div>`
  +`<h3>🌟 特殊空地 <small style="font-size:13px;opacity:.65;font-weight:400">每張地圖固定幾塊，買下來每回合有產出</small></h3>
    <div class="gdl">特殊空地跟一般空地一樣可以買、可以蓋房子，但是買下來之後<b>每回合都會有產出</b>。佔到同一組的<b>一半以上</b>，自己所有土地價格 ×1.2；<b>買齊整組</b> ×1.5；買齊而且<b>保到結算</b>沒被搶走 ×2。</div>
    <div class="gdg">${Object.keys(SP).map(k=>{const t=SP[k];return `<div class="gdc"><div class="gdct"><span class="gdic">${t.i}</span>${esc(t.n)}</div><div class="gdcd">${esc(t.t)}</div></div>`;}).join('')}</div>`
  +(sg.length?`<h3>📖 三國限定地形 <small style="font-size:13px;opacity:.65;font-weight:400">只有三國地圖，或事件設定打開「三國事件」才會出現</small></h3>`
      +(sgOK?`<div class="gdg">${sg.map(k=>card(C[k])).join('')}</div>${jumpBar([['sanguo','📖 三國那一頁']])}`
            :`<div class="gdl">🔒 還沒解鎖，先在大富翁模式玩到三國地圖就會出現。</div>`):'');}

/* ---------- 5b. 事件 ---------- */
/* ⚔️ 36計：事件＋道具，照計數排列 */
function pg36(){let EV=[],IT={};try{EV=EVENTS;}catch(e){}try{IT=ITEMS;}catch(e){}
  const evN=new Set(EV.filter(e=>/三十六計/.test(e.d)).map(e=>e.t)),itN={};Object.keys(IT).forEach(k=>{if(IT[k].cat==='plan')itN[IT[k].name]=IT[k];});
  const names=Object.keys(JI36).sort((a,b)=>JI36[a][0]-JI36[b][0]);
  return `<h3>⚔️ 三十六計</h3><div class="gdl">中國古代的兵法謀略，一共三十六條。遊戲裡有的是算命攤、園林抽到的<b>事件</b>，有的是可以在兵書閣買的<b>道具</b>；點進去看插圖和典故。</div>
  <div class="gdg">${names.map(n=>{const tags=[evN.has(n)?'🔮 事件':'',itN[n]?'🎒 道具':''].filter(Boolean).join('・');const it=itN[n];
    return `<div class="gdc"><div class="gdct"><span class="gdic">${it?it.icon:'🗡️'}</span>第 ${JI36[n][0]} 計・${esc(n)}${tags?`<span class="gdtag">${tags}</span>`:''}</div>${it?`<div class="gdcd">道具效果：${esc(String(it.desc).replace('【三十六計】',''))}</div>`:''}${jiHTML(n)}</div>`;}).join('')}</div>`;}
/* 📖 三國：解鎖三國地圖，且在大富翁模式玩完 3 局三國地圖才打開 */
function sgCount(){try{const d=JSON.parse(localStorage.getItem('gwCards1')||'{}');return ((d.st||{}).mapn||{}).sanguo||0;}catch(e){return 0;}}
function sgHave(){try{if(typeof UNLOCK==='object'&&UNLOCK.sanguo)return true;const d=JSON.parse(localStorage.getItem('gwCards1')||'{}');return !!(d.got&&d.got.m0220);}catch(e){return false;}}
function sgOpen(){return sgHave()&&sgCount()>=3;}
function pgSanguo(){
  if(!sgOpen()){const un=sgHave();
    return `<div style="text-align:center;padding:40px 10px;background:#1d1b22;color:#ddd;border-radius:16px;line-height:2"><div style="font-size:54px">🔒</div><b style="font-size:20px;color:#fff">三國（尚未開放）</b><br>
    ${un?`已解鎖三國地圖！在大富翁模式玩完 <b style="color:#ffd27a">3 局</b>三國地圖就能打開（目前 ${Math.min(3,sgCount())} / 3 局）`:'先解鎖隱藏地圖「三國」，再到大富翁模式玩完 3 局三國地圖，就能在這裡看三國事件和典故。'}</div>`;}
  const E=window.SGEV||[],X=(window.MAPX||{}).sanguo||{cells:[],ev:[]};let CTX={};try{CTX=CT;}catch(e){}
  const art=e=>window.SGART&&SGART[e.t]?`<div class="jiArt">${SGART[e.t].svg()}<div class="jiCap">${esc(SGART[e.t].cap)}</div></div>`:'';
  return `<h3>📖 三國</h3><div class="gdl">天下三分：北邊是魏、西南是蜀、東南是吳，荊州在正中間。</div>
  <h3>🗺️ 地圖特色</h3><div class="gdg">${X.ev.map(([i,t,d])=>`<div class="gdc"><div class="gdct"><span class="gdic">${i}</span>${esc(t)}</div><div class="gdcd">${esc(d)}</div></div>`).join('')}</div>
  <h3>🧱 三國限定地形</h3><div class="gdg">${X.cells.filter(k=>CTX[k]).map(k=>`<div class="gdc"><div class="gdct"><span class="gdic">${CTX[k].i}</span>${esc(CTX[k].n)}</div><div class="gdcd">${esc(String(CTX[k].d).replace('【三國限定】',''))}</div></div>`).join('')}</div>
  <h3>📜 三國事件 <small style="font-size:13px;opacity:.6;font-weight:400">共 ${E.length} 個，停在說書亭會抽到</small></h3><div class="gdg">${E.map(e=>`<div class="gdc"><div class="gdct"><span class="gdic">${e.i}</span>${esc(e.t)}<span class="gdtag">${e.g?'😊 好事':'😣 壞事'}</span></div>${art(e)}<div class="gdcd"><b>效果：</b>${esc(e.eff)}</div><div class="gdcd"><b>典故：</b>${esc(e.st)}</div><div class="gdcd" style="color:#1f6f43">📚 ${esc(e.kw)}</div></div>`).join('')}</div>`;}
function pgEvents(){let EV=[],GD={},BAD=new Set();try{EV=EVENTS;}catch(e){}try{GD=GODS;}catch(e){}try{BAD=BAD_EV;}catch(e){}
  const ji=EV.filter(e=>/三十六計/.test(e.d)),rest=EV.filter(e=>!/三十六計/.test(e.d)),good=rest.filter(e=>!BAD.has(e.t)),bad=rest.filter(e=>BAD.has(e.t));
  const card=(e,tag)=>`<div class="gdc"><div class="gdct"><span class="gdic">${e.i}</span>${esc(e.t)}${tag?`<span class="gdtag">${tag}</span>`:''}</div><div class="gdcd">${esc(String(e.d).replace('【三十六計】',''))}</div>${JI36[e.t]?jiHTML(e.t):''}</div>`;
  const C=(ic,n,d,tag)=>`<div class="gdc"><div class="gdct"><span class="gdic">${ic}</span>${n}${tag?`<span class="gdtag">${tag}</span>`:''}</div><div class="gdcd">${d}</div></div>`;
  return `<h3>🎲 事件</h3><div class="gdl">大富翁裡會發生的各種事件和效果。</div>
  <h3>📌 固定會發生的事</h3><div class="gdg">
   ${C('🏁','繞回起點','第一個繞地圖一圈回到起點的人，可以得到 5000 兩。')}
   ${C('🧠','擲骰前答題','設定開啟時，擲骰子前要先答一題國文題；答對有獎金，答錯扣不扣錢看設定。')}
   ${C('🕹️','小遊戲','踩到擂臺或隨機觸發，大家一起玩小遊戲，名次越前面獎勵越多。')}
   ${C('🔮','算命攤・🌸 園林','停在這兩種格子，會從下面的隨機事件裡抽一個。')}</div>
  <h3>👍 好事 <small style="font-size:13px;opacity:.6;font-weight:400">算命攤、園林可能抽到</small></h3><div class="gdg">${good.map(e=>card(e)).join('')}</div>
  <h3>👎 壞事 <small style="font-size:13px;opacity:.6;font-weight:400">算命攤、園林可能抽到</small></h3><div class="gdg">${bad.map(e=>card(e)).join('')}</div>
  <h3>🗡️ 三十六計</h3><div class="gdl">三十六計（算命攤、園林可能抽到 ${ji.length} 計，另有三十六計道具）都整理在「⚔️ 36計」分頁，有插圖和典故。</div>
  <h3>🙏 神明附身</h3><div class="gdl">神明會出現在地圖上，碰到就會附身幾回合；寺廟或送神符可以請祂離開。</div><div class="gdg">${Object.keys(GD).map(k=>{const g=GD[k];return C(g.i&&g.i.length<5?g.i:'🙏',esc(g.n),esc(g.d),g.good?'好神':'壞神');}).join('')}</div>
  <h3>🐾 野生動物</h3><div class="gdg">
   ${C('🐕','野狗','停在牠的格子：生命值 -1。')}${C('🐍','毒蛇','停在牠的格子：生命值 -2。')}${C('🐻','黑熊','停在牠的格子：生命值 -3，還要就醫休養 1 回合。')}
   ${C('🌲','叢林','走進叢林可能遇到野生動物；難度越高越常出現。')}${C('🏏','哨棒','使用後，下一次遇到野生動物不會受傷，還會把牠趕走（只擋一次）。')}</div>
  ${(()=>{const X=window.MAPX||{},SP=window.MAPX_SPR||{};return Object.keys(X).filter(m=>{try{return MAPS[m]&&(!MAPS[m].hidden||UNLOCK[MAPS[m].hidden]);}catch(e){return false;}}).map(m=>`<h3>🌏 ${esc(MAPS[m].name)}的特色 <small style="font-size:13px;opacity:.6;font-weight:400">只在這張地圖出現</small></h3><div class="gdg">${X[m].ev.map(e=>C(e[0],e[1],e[2])).join('')}${Object.keys(SP).filter(k=>SP[k].m===m).map(k=>C(SP[k].i,esc(SP[k].n),esc(SP[k].d),SP[k].good?'好':'小麻煩')).join('')}</div>`).join('');})()}
  <h3>🌊 地圖事件</h3><div class="gdg">
   ${C('🌊','洪水','部分路段淹水，幾回合後退去。')}${C('💥','坍塌','走到坍塌的路段會扭到腳，生命值 -1。')}${C('⛔','禁行令','有人擺了拒馬，碰到的人要停下來；牛車可以清除。')}</div>`;}

/* ---------- 7b. 檔案保存（含匯出／匯入） ---------- */
const SK={game:['guowenSave1','guowenSaveMeta1','guowenSaveS1','guowenSaveMetaS1','guowenSaveS2','guowenSaveMetaS2','guowenSaveS3','guowenSaveMetaS3'],story:['gwStory1','gwCards1'],set:['guowenSnd','gwMg2','gwChatNick','gwSeenQ']};
const SKN={game:'🎲 大富翁存檔',story:'📜 故事進度',set:'🔊 設定'};
const LS={get:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},set:(k,v)=>{try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);return true;}catch(e){return false;}}};
let SVV='main',SVOUT='',SVIN=null,SVMSG='',SVARM='';
function sumOf(D){/* D: {key:value} → 文字摘要 */const o={};
  try{const m=D.guowenSaveMeta1?JSON.parse(D.guowenSaveMeta1):null;if(m)o.game=`${m.st?`📜 ${esc(m.st.name)} 第 ${m.st.stage+1} 關・`:''}${esc(m.map)}・第 ${m.round}/${m.rounds} 回合・輪到 ${esc(m.cur)}`+(m.ts?`<span class="dim">（${fmtT(m.ts)}）</span>`:'');}catch(e){}
  try{const s=D.gwStory1?JSON.parse(D.gwStory1):null;if(s){const dn=Object.keys(s.done||{}).length;let cur='';if(s.cur&&s.cur.cid){const c=(typeof CHARS!=='undefined'&&CHARS.find(x=>x.id===s.cur.cid))||{};cur=`進行中：${esc(c.name||s.cur.cid)} 第 ${s.cur.stage+1} 關`;}o.story=[cur,`已破關 ${dn} 人`].filter(Boolean).join('・');}}catch(e){}
  try{const c=D.gwCards1?JSON.parse(D.gwCards1):null;if(c){const n=Object.keys(c.got||{}).length;o.story=(o.story?o.story+'・':'')+`暗號卡片 ${n} 張`;}}catch(e){}
  if(D.guowenSnd||D.gwMg2)o.set='音效、音樂、小遊戲設定';return o;}
const fmtT=ts=>{const t=new Date(ts);return `${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`;};
const curData=()=>{const D={};Object.values(SK).flat().forEach(k=>{const v=LS.get(k);if(v!=null)D[k]=v;});return D;};
function ck(str){let h=2166136261>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return ('00000000'+h.toString(16)).slice(-8);}
const b64e=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s);};
const b64d=b=>{const s=atob(b);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
async function zip(u8,inv){try{if(typeof CompressionStream==='undefined')return null;const cs=inv?new DecompressionStream('deflate-raw'):new CompressionStream('deflate-raw');const r=new Response(new Blob([u8]).stream().pipeThrough(cs));return new Uint8Array(await r.arrayBuffer());}catch(e){return null;}}
async function makeCode(groups){const D=curData(),out={};groups.forEach(g=>SK[g].forEach(k=>{if(D[k]!=null)out[k]=D[k];}));
  const json=JSON.stringify({app:'guowen',v:1,ts:Date.now(),groups,data:out});const u8=new TextEncoder().encode(json);const z=await zip(u8);
  const body=z?'Z'+b64e(z):'J'+b64e(u8);return `GWSAVE1:${body}:${ck(body)}`;}
async function readCode(code){code=String(code||'').replace(/\s+/g,'');const m=code.match(/^GWSAVE1:([ZJ][A-Za-z0-9+/=]+):([0-9a-f]{8})$/);if(!m)throw new Error('格式不對');if(ck(m[1])!==m[2])throw new Error('存檔碼不完整或被改過');
  let u8=b64d(m[1].slice(1));if(m[1][0]==='Z'){u8=await zip(u8,true);if(!u8)throw new Error('這個瀏覽器不能解壓縮，請換新版瀏覽器');}
  const o=JSON.parse(new TextDecoder().decode(u8));if(!o||o.app!=='guowen'||!o.data)throw new Error('這不是國文大富翁的存檔');return o;}
function backupNow(){const D=curData();LS.set('gwBackup1',JSON.stringify({ts:Date.now(),data:D}));}
function applyData(o,mode){backupNow();const D=o.data,cur=curData();
  const has=g=>SK[g].some(k=>D[k]!=null);
  if(has('game')){SK.game.forEach(k=>LS.set(k,D[k]!=null?D[k]:null));}
  if(D.gwCards1!=null){if(mode==='merge'&&cur.gwCards1){try{const a=JSON.parse(cur.gwCards1),b=JSON.parse(D.gwCards1);const st={...(a.st||{})},bs=b.st||{};
      Object.keys(bs).forEach(k=>{const x=st[k],y=bs[k];if(typeof y==='number')st[k]=Math.max(+x||0,y);else if(y&&typeof y==='object'){const o={...(x&&typeof x==='object'?x:{})};Object.keys(y).forEach(j=>{o[j]=typeof y[j]==='number'&&typeof o[j]==='number'?Math.max(o[j],y[j]):(o[j]||y[j]);});st[k]=o;}else if(x==null)st[k]=y;});
      const nd={...b,...a,got:{...(a.got||{}),...(b.got||{})},st};nd.ok={...(a.ok||{}),...(b.ok||{})};if(!a.okInit||!b.okInit){delete nd.okInit;}nd.on={...(b.on||{}),...(a.on||{})};LS.set('gwCards1',JSON.stringify(nd));}catch(e){LS.set('gwCards1',D.gwCards1);}}
    else LS.set('gwCards1',D.gwCards1);}
  if(D.gwStory1!=null&&has('story')){if(mode==='merge'&&cur.gwStory1){try{const a=JSON.parse(cur.gwStory1),b=JSON.parse(D.gwStory1);const done={...(a.done||{})};
      Object.keys(b.done||{}).forEach(c=>{const x=done[c],y=b.done[c];const n=z=>(z&&z.stamps||[]).filter(Boolean).length;if(!x||n(y)>n(x)||(n(y)===n(x)&&(y.ts||0)>(x.ts||0)))done[c]=y;});
      LS.set('gwStory1',JSON.stringify({...a,cur:a.cur&&a.cur.cid?a.cur:b.cur,done}));}catch(e){LS.set('gwStory1',D.gwStory1);}}
    else LS.set('gwStory1',D.gwStory1);}
  if(has('set')&&(mode==='replace'))SK.set.forEach(k=>{if(D[k]!=null)LS.set(k,D[k]);});
  if(has('set')&&mode==='merge')SK.set.forEach(k=>{if(D[k]!=null&&cur[k]==null)LS.set(k,D[k]);});
  try{typeof ttLoadUI==='function'&&ttLoadUI();}catch(e){}}
function pgSave(){const D=curData(),S=sumOf(D),bk=(()=>{try{return JSON.parse(LS.get('gwBackup1')||'null');}catch(e){return null;}})();
  if(SVV==='export')return `<button class="gdbk" data-gact="svmain">⬅️ 回檔案保存</button>
   <div class="panel"><h4>📤 匯出紀錄</h4>勾選要帶走的內容，按「產生存檔」後，可以<b>下載存檔檔案</b>或<b>複製存檔碼</b>，到另一台電腦、手機或另一個版本再匯入。
   <div class="chk">${Object.keys(SK).map(g=>`<label><input type="checkbox" data-svg="${g}" ${S[g]?'checked':'disabled'}> ${SKN[g]}${S[g]?'':'<span style="opacity:.5">（沒有）</span>'}</label>`).join('')}</div>
   <div class="btns"><button class="pri" data-gact="svmake">✨ 產生存檔</button></div>
   ${SVOUT?`<div class="prev">✅ 存檔產生好了（${SVOUT.length.toLocaleString()} 字）</div><textarea readonly id="svOut">${SVOUT}</textarea>
   <div class="btns"><button class="pri" data-gact="svdl">💾 下載存檔檔案</button><button class="blu" data-gact="svcopy">📋 複製存檔碼</button></div>`:''}
   <div class="msg ${/✅/.test(SVMSG)?'ok':'bad'}">${SVMSG}</div></div>`;
  if(SVV==='import')return `<button class="gdbk" data-gact="svmain">⬅️ 回檔案保存</button>
   <div class="panel"><h4>📥 匯入紀錄</h4>選擇存檔檔案（.gwsave），或把存檔碼貼在下面。
   <div class="btns"><button class="blu" data-gact="svfile">📂 選擇存檔檔案</button><input type="file" id="svFile" accept=".gwsave,.txt,text/plain" style="display:none"></div>
   <textarea id="svIn" placeholder="把 GWSAVE1: 開頭的存檔碼貼在這裡…"></textarea>
   <div class="btns"><button class="pri" data-gact="svcheck">🔍 檢查存檔</button></div>
   ${SVIN?(()=>{const s2=sumOf(SVIN.data);return `<div class="prev">📦 這份存檔（${fmtT(SVIN.ts)} 匯出）裡有：<br>${Object.keys(SKN).filter(g=>s2[g]).map(g=>`${SKN[g]}：${s2[g]}`).join('<br>')||'（空的）'}</div>
     <div class="btns"><button class="pri" data-gact="svmerge">🔀 合併（推薦）</button><button class="red" data-gact="svreplace">♻️ 全部覆蓋</button></div>
     <div style="font-size:13px;opacity:.75;margin-top:4px">🔀 合併：故事進度和圖鑑取兩邊比較好的，不會蓋掉已經破關的角色；大富翁存檔換成這一份。<br>♻️ 覆蓋：全部換成這一份。匯入前會自動備份，可以按「還原上一次」救回來。</div>`;})():''}
   <div class="msg ${/✅/.test(SVMSG)?'ok':'bad'}">${SVMSG}</div></div>`;
  const R=(ic,t,d)=>`<div class="gdr"><span class="gdic">${ic}</span><div><b>${t}</b><br>${d}</div></div>`;
  return `<h3>💾 檔案保存</h3><div class="gdl">所有紀錄都只存在你正在用的這個瀏覽器裡。想換裝置、或在網站版和 Claude 版之間搬家，用「匯出」和「匯入」。</div>
  <div class="sv">${Object.keys(SKN).map(g=>`<div class="svc"><div class="h">${SKN[g]}</div>${S[g]||'<span class="dim">目前沒有</span>'}</div>`).join('')}</div>
  <div class="acts"><button class="act ex" data-gact="svexport"><span class="ai">📤</span><span><b>匯出紀錄</b><small>下載存檔檔案或複製存檔碼</small></span></button>
   <button class="act im" data-gact="svimport"><span class="ai">📥</span><span><b>匯入紀錄</b><small>讀取存檔檔案或貼上存檔碼</small></span></button>
   <button class="act rs" data-gact="svrestore" ${bk?'':'disabled'}><span class="ai">↩️</span><span><b>還原上一次</b><small>${bk?`回到匯入前（${fmtT(bk.ts)}）`:'還沒有匯入過'}</small></span></button></div>
  <div class="msg ${/✅/.test(SVMSG)?'ok':'bad'}">${SVMSG}</div>
  <h3>📁 會存下來的東西</h3>
  ${R('🎲','大富翁存檔','按「💾 存檔」，或每輪到一位玩家時自動存檔。<b>只會留一份</b>，新的存檔會蓋掉舊的。標題畫面的「📂 繼續遊戲」可以接著玩或刪除存檔。')}
  ${R('📜','故事模式進度','目前的角色、第幾關、重來次數、錦囊、文星印章、人物圖鑑亮起來的角色、收集到的暗號卡片，都會自動記住。')}
  ${R('🔊','設定','音效、音樂、小遊戲的設定。')}
  <h3>⚠️ 要注意</h3>
  ${R('🔀','網站版和 Claude 版分開存','兩邊互相看不到，可以用匯出、匯入搬過去。')}
  ${R('📱','換裝置、換瀏覽器','紀錄跟著這個瀏覽器走；換電腦、手機或瀏覽器前，記得先匯出。')}
  ${R('🕶️','無痕模式、清除瀏覽器資料','用無痕／私密瀏覽，或清除瀏覽器資料，紀錄會消失。')}
  ${R('🌐','多人連線不能存檔','連線對戰中按存檔沒有作用。')}
  ${R('🔐','暗號','存檔只記錄那一局已經解鎖的內容；開新局要再輸入一次暗號。')}`;}
async function svAct(a){const armed=SVARM===a;SVARM='';SVMSG='';
  if(a==='svmain'){SVV='main';SVOUT='';SVIN=null;}
  else if(a==='svexport'){SVV='export';SVOUT='';}
  else if(a==='svimport'){SVV='import';SVIN=null;}
  else if(a==='svmake'){const gs=[...ov.querySelectorAll('[data-svg]:checked')].map(x=>x.dataset.svg);if(!gs.length){SVMSG='請至少勾選一項';}else{SVOUT=await makeCode(gs);SVMSG='';try{localStorage.setItem('gwExpTs',String(Date.now()));localStorage.removeItem('gwDirty');const r=document.getElementById('expRem');if(r)r.remove();}catch(e){}let ok=false;try{await navigator.clipboard.writeText(SVOUT);ok=true;}catch(e){}SVMSG=ok?'✅ 已自動複製存檔碼！可以貼到 LINE 或記事本保存':'';}}
  else if(a==='svdl'){try{const t=new Date(),n=`國文大富翁存檔_${t.getMonth()+1}${String(t.getDate()).padStart(2,'0')}_${String(t.getHours()).padStart(2,'0')}${String(t.getMinutes()).padStart(2,'0')}.gwsave`;
      const u=URL.createObjectURL(new Blob([SVOUT],{type:'text/plain'}));const l=document.createElement('a');l.href=u;l.download=n;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);SVMSG='✅ 已下載：'+n+'（如果沒有跳出下載，請改用「複製存檔碼」）';}catch(e){SVMSG='這裡不能下載檔案，請改用「複製存檔碼」';}}
  else if(a==='svcopy'){let ok=false;try{await navigator.clipboard.writeText(SVOUT);ok=true;}catch(e){}if(!ok){try{const t=document.getElementById('svOut');t.select();ok=document.execCommand('copy');}catch(e){}}SVMSG=ok?'✅ 已複製存檔碼，可以貼到記事本、LINE 或另一台裝置':'不能自動複製，請手動全選上面的文字再複製';}
  else if(a==='svfile'){const f=document.getElementById('svFile');if(f){f.onchange=async()=>{const file=f.files&&f.files[0];if(!file)return;const txt=await file.text();const ta=document.getElementById('svIn');if(ta)ta.value=txt.trim();await svAct('svcheck');};f.click();}return;}
  else if(a==='svcheck'){const ta=document.getElementById('svIn');try{SVIN=await readCode(ta?ta.value:'');SVMSG='';}catch(e){SVIN=null;SVMSG='😢 '+e.message;}}
  else if(a==='svmerge'||a==='svreplace'){if(!SVIN)return;const curG=LS.get('guowenSave1'),hasG=SVIN.data.guowenSave1!=null;
    if(curG&&hasG&&!armed){SVARM=a;SVMSG='⚠️ 這台裝置已經有一份大富翁存檔，匯入會換成新的這一份（原本的會先備份）。確定的話，請再按一次同一個按鈕。';render();setKF(ov.querySelector(`[data-gact="${a}"]`));return;}
    applyData(SVIN,a==='svmerge'?'merge':'replace');SVV='main';SVIN=null;SVMSG='✅ 匯入完成！';try{sfx.coin&&sfx.coin();}catch(e){}}
  else if(a==='svrestore'){let bk=null;try{bk=JSON.parse(LS.get('gwBackup1')||'null');}catch(e){}if(!bk)return;if(!armed){SVARM=a;SVMSG=`⚠️ 要還原到 ${fmtT(bk.ts)} 匯入前的紀錄嗎？確定的話，請再按一次「還原上一次」。`;render();setKF(ov.querySelector('[data-gact="svrestore"]'));return;}
    Object.values(SK).flat().forEach(k=>LS.set(k,bk.data[k]!=null?bk.data[k]:null));LS.set('gwBackup1',null);try{typeof ttLoadUI==='function'&&ttLoadUI();}catch(e){}SVMSG='✅ 已還原';}
  render();const fx=ov.querySelector('[data-gact]');setKF(SVV==='main'?ov.querySelector(`[data-gact="${a==='svrestore'?'svrestore':'svexport'}"]`):(ov.querySelector('[data-gact="svdl"],[data-gact="svmerge"],[data-gact="svmake"],[data-gact="svcheck"]')||fx));}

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


/* ---------- 📜 書卷 ---------- */
function pgScroll(){const S=window.SCR;if(!S)return '<div class="gdl">載入中…</div>';
  const RA=S.RAR,TY=S.TY,C=S.C;let d={got:{},draws:0};try{d=S.ld();}catch(e){}
  const grp=(t,f)=>{const L=C.filter(f);return `<h3>${t}</h3><div class="gdg">${L.map(c=>{const u=S.unlocked(c,d)||+c.id<=15;return `<div class="gdc"><div class="gdct"><span class="gdic">${u?c.ic:'🔒'}</span>No.${c.id} ${u?esc(S.dispName(c)):'？？？'}<span class="gdtag" style="background:${RA[c.r].c};color:#fff">${c.r}</span></div><div class="gdcd">${u?`${TY[c.ty].i}${TY[c.ty].n}｜${esc(c.e)}${c.fb?`（條件不符：擲骰 ×${c.fb}）`:''}`:'🔓 '+esc(S.unlockOf(c).t)}</div></div>`;}).join('')}</div>`;};
  return `<h3>📜 書卷</h3><div class="gdl">停在 <b>📚 文庫</b> 就能抽一張書卷（經過不算）。每張地圖有 1～2 格文庫。抽到的書卷都會收進「📚 圖鑑 → 書卷集」，點卡片可以看出處和典故。</div>`
  +jumpBar([['terr','🧱 地形'],['items','🎒 道具']])
  +`<div class="gdg">
   <div class="gdc"><div class="gdct"><span class="gdic">⚡</span>立即</div><div class="gdcd">抽到馬上生效。</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🪝</span>掛著</div><div class="gdcd">抽到後變成狀態，顯示在角色卡上；條件到了自動發動。同一張再抽到不會疊加。不佔留存欄。</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🗃️</span>留存</div><div class="gdcd">放進留存欄，自己挑時機用：面板上的「📜 書卷」按鈕。最多 2 張，第 3 張要選一張丟掉或馬上使用；丟掉的不能再用，遊戲結束沒用就作廢。</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🎲</span>條件不符</div><div class="gdcd">例如沒有土地卻抽到要升級房子的卡：改成擲 1～6，點數 ×100／200／300 兩（每張卡標示）。</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">💎</span>稀有度</div><div class="gdcd">抽中機率：<b style="color:${RA.N.c}">N</b> 6、<b style="color:${RA.R.c}">R</b> 4、<b style="color:${RA.SR.c}">SR</b> 2、<b style="color:${RA.SSR.c}">SSR</b> 1。只會抽到已經解鎖的書卷。</div></div>
   <div class="gdc"><div class="gdct"><span class="gdic">🛡️</span>保護</div><div class="gdcd">會影響別人的書卷，碰到有平安符或媽祖保護的人沒有效果。</div></div>
  </div>
  <h3>🔓 解鎖</h3><div class="gdl">01～15 成語卡：開局就有。<br>16～36、57 角色代表作：用那位角色贏 1 場大富翁（3 人以上，故事模式不算）。<br>37～56 經典名篇：自修累積答題 30、60、90……600 題，每 30 題開一張。<br>👻 隱藏角色「李賀」：在文庫抽 20 次，或收集 20 種書卷。目前抽過 <b>${d.draws||0}</b> 次。</div>`
  +grp('🀄 成語卡（01～15）',c=>+c.id<=15)+grp('🎭 角色代表作（16～36、57）',c=>(+c.id>=16&&+c.id<=36)||c.id==='57')+grp('📖 經典名篇（37～56）',c=>+c.id>=37&&+c.id<=56);}
/* ---------- 視窗與分頁 ---------- */
const TABS=[['modes','🎮 模式',pgModes],['maps','🗺️ 地圖',pgMaps],['items','🎒 道具',pgItems],['terr','🧱 地形',pgTerrain],['events','🎲 事件',pgEvents],['ji36','⚔️ 36計',pg36],['sanguo','📖 三國',pgSanguo],['scroll','📜 書卷',pgScroll],['mini','🕹️ 小遊戲',pgMini],['keys','⌨️ 操作說明',pgKeys],['save','💾 檔案保存',pgSave]];
const ov=document.createElement('div');ov.id='gdOv';
ov.innerHTML=`<div class="gdp"><div class="gdh"><h2>📋 遊戲說明</h2><button class="gdx" data-gclose="1">✖ 關閉（H）</button></div><div class="gdt">${TABS.map(t=>`<button data-gtab="${t[0]}">${t[1]}</button>`).join('')}<small>U／J・LB／RB 換分頁</small></div><div class="gdb"></div><div class="gdf">⬆️⬇️⬅️➡️ 選擇 · G／Ⓐ 打開 · H／Ⓑ 返回 · T／Y 捲動 · U／J・LB／RB 換分頁</div></div>`;
document.body.appendChild(ov);
{const st=document.createElement('style');st.textContent='.gdt button.lock{background:#1d1b22!important;color:#9a9a9a!important;border-color:#1d1b22!important}';document.head.appendChild(st);}
const body=ov.querySelector('.gdb');let TAB='keys',KF=null,onClose=null,prevPad={mg:false,st:false};
function render(scrollTo){const t=TABS.find(x=>x[0]===TAB)||TABS[0];ov.querySelectorAll('[data-gtab]').forEach(b=>b.classList.toggle('on',b.dataset.gtab===TAB));{const sb=ov.querySelector('[data-gtab="sanguo"]');if(sb){const o=sgOpen();sb.classList.toggle('lock',!o);sb.textContent=o?'📖 三國':'🔒 三國';}}
  body.innerHTML=t[2]();body.scrollTop=0;if(scrollTo){const e=body.querySelector('#'+scrollTo);if(e)setTimeout(()=>{body.scrollTop=e.offsetTop-8;},30);}
  setKF(null);}
function open(tab,anchor,cb,sub){TAB=tab||'modes';MGSEL=null;SVV=sub||'main';SVOUT='';SVIN=null;SVMSG='';onClose=cb||null;prevPad={mg:!!window.MG_PAD};window.GD_PAD=true;ov.classList.add('on');render(anchor);
  setTimeout(()=>{const b=ov.querySelector(`[data-gtab="${TAB}"]`);setKF(b);},30);try{sfx.click&&sfx.click();}catch(e){}}
function close(){if(!ov.classList.contains('on'))return;ov.classList.remove('on');setKF(null);const cb=onClose;onClose=null;
  /* 等按鍵放開再把控制交回去，避免同一下按鍵被後面的畫面接到 */
  const t0=Date.now();const f=()=>{const any=(navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[]).some(g=>g.buttons.some(b=>b&&(b.pressed||b.value>.5)));if(any&&Date.now()-t0<3000){requestAnimationFrame(f);return;}setTimeout(()=>{window.GD_PAD=false;},60);};f();
  try{cb&&cb();}catch(e){}}
window.openGuide=open;window.GW_SAVE={makeCode,readCode};window.closeGuide=close;
ov.addEventListener('click',e=>{const t=e.target.closest('[data-gtab],[data-gclose],[data-gmg],[data-gback],[data-gact]');if(!t)return;
  if(t.dataset.gact){if(!t.disabled)svAct(t.dataset.gact);return;}
  if(t.dataset.gclose){close();return;}
  if(t.dataset.gtab){TAB=t.dataset.gtab;MGSEL=null;SVV='main';SVOUT='';SVIN=null;SVMSG='';render();setKF(ov.querySelector(`[data-gtab="${TAB}"]`));return;}
  if(t.dataset.gmg){MGSEL=t.dataset.gmg;render();setTimeout(()=>setKF(body.querySelector('[data-gback]')),30);return;}
  if(t.dataset.gback){const id=MGSEL;MGSEL=null;render();setTimeout(()=>{const c=body.querySelector(`[data-gmg="${id}"]`);if(c){setKF(c);c.scrollIntoView({block:'center'});}},30);return;}});

/* ---------- 鍵盤／手把 ---------- */
function items(){return [...ov.querySelectorAll('[data-gtab],[data-gclose],[data-gmg],[data-gback],[data-gact],#gdOv textarea,#gdOv .chk input')].filter(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});}
function setKF(e){ov.querySelectorAll('.gdkf').forEach(x=>x.classList.remove('gdkf'));KF=e;if(e){e.classList.add('gdkf');try{e.scrollIntoView({block:'nearest',inline:'nearest'});window.kfBottom&&window.kfBottom(e,[...ov.querySelectorAll('[data-gmg],[data-gtab],[data-gback],button,.gdc')].filter(x=>x.offsetParent));}catch(_){}}}
function mv(dx,dy){const L=items();if(!L.includes(KF)){setKF(ov.querySelector(`[data-gtab="${TAB}"]`));return;}
  const r0=KF.getBoundingClientRect(),x0=r0.left+r0.width/2,y0=r0.top+r0.height/2;let best=null,bs=1e9;
  for(const e of L){if(e===KF)continue;const r=e.getBoundingClientRect(),vx=r.left+r.width/2-x0,vy=r.top+r.height/2-y0,main=dx?vx*dx:vy*dy,side=dx?Math.abs(vy):Math.abs(vx);if(main<=4||side>main*3+40)continue;const s=main+side*2.2;if(s<bs){bs=s;best=e;}}
  if(best)setKF(best);else if(dy)body.scrollBy({top:dy*body.clientHeight*.45});}
function tab(d){const i=TABS.findIndex(t=>t[0]===TAB);TAB=TABS[(i+d+TABS.length)%TABS.length][0];MGSEL=null;SVV='main';SVOUT='';SVIN=null;SVMSG='';render();setKF(ov.querySelector(`[data-gtab="${TAB}"]`));}
function act(k){if(!ov.classList.contains('on'))return false;
  if(k==='up')mv(0,-1);else if(k==='down')mv(0,1);else if(k==='left')mv(-1,0);else if(k==='right')mv(1,0);
  else if(k==='a'){if(KF&&document.body.contains(KF)){if(KF.tagName==='TEXTAREA')KF.focus();else KF.click();}}
  else if(k==='b'){if(MGSEL){const b=body.querySelector('[data-gback]');if(b)b.click();}else if(TAB==='save'&&SVV!=='main')svAct('svmain');else close();}
  else if(k==='x')body.scrollBy({top:-body.clientHeight*.6});else if(k==='y')body.scrollBy({top:body.clientHeight*.6});
  else if(k==='pl')tab(-1);else if(k==='pr')tab(1);else if(k==='start')close();
  return true;}
window.addEventListener('keydown',e=>{if(!ov.classList.contains('on'))return;const k=e.key.length===1?e.key.toLowerCase():e.key;
  const ae=document.activeElement;if(ae&&ov.contains(ae)&&ae.tagName==='TEXTAREA'){if(k==='Escape'){e.preventDefault();ae.blur();}e.stopImmediatePropagation();return;}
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
  const b=document.createElement('button');b.className='tt-mode';b.id='ttGuide';b.innerHTML='<span class="tt-ic">📋</span> 遊戲說明';b.onclick=e=>{e.stopPropagation();open('modes');};box.appendChild(b);}
function addKPause(){const pb=document.querySelector('#kpause .pbox');if(!pb||document.getElementById('pzGuide'))return;
  const b=document.createElement('button');b.className='btn sec';b.id='pzGuide';b.textContent='📋 遊戲說明';b.onclick=e=>{e.stopPropagation();open('keys','gk-mono',()=>{try{const g=document.getElementById('pzGo');if(g&&window.KN)KN.el=null;}catch(_){}});};
  const lv=document.getElementById('pzLeave');pb.insertBefore(b,lv||null);}
/* 小遊戲暫停頁：每次打開暫停都會重畫，所以用監看的方式補上按鈕 */
function addMgPause(){const pz=document.querySelector('#mgOv .mgpz.on:not(.mghelp) .pzcol');if(!pz||pz.querySelector('[data-pzguide]'))return;
  const b=document.createElement('button');b.className='mgbtn sec pzb';b.dataset.pzguide='1';b.textContent='📋 遊戲說明（操作按鍵）';b.onclick=e=>{e.stopPropagation();open('keys','gk-mg');};
  const go=pz.querySelector('[data-pz="go"]');if(go&&go.nextSibling)pz.insertBefore(b,go.nextSibling);else pz.appendChild(b);}
setInterval(()=>{try{addTitle();addKPause();addMgPause();}catch(e){}},500);
/* ---------- 遊戲中：三十六計加註意思和典故 ---------- */
try{const _nt=notify;notify=function(p,icon,title,text,extra,...r){try{const k=jiFind(title);if(k&&/三十六計/.test(String(text||'')))extra=(extra?extra+'<br>':'')+jiHTML(k);}catch(e){}return _nt.call(this,p,icon,title,text,extra,...r);};}catch(e){}
try{const _se=showEffect;showEffect=function(o,...r){let ji=false;try{if(o&&o.kind==='道具'){const m=String(o.title||'').match(/「([^」]+)」/);const k=m&&JI36[m[1]]?m[1]:null;if(k){o={...o,text:(o.text||'')+jiHTML(k)};ji=true;}}else if(o&&/三十六計/.test(String(o.text||''))&&jiFind(o.title)){ji=true;}}catch(e){}
  const e=document.getElementById('efx');if(e)e.classList.toggle('ji',ji);return _se.call(this,o,...r);};}catch(e){}
addTitle();addKPause();
})();
