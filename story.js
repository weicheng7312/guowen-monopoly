/* ================= 📜 故事模式（單人） ================= */
(function(){
if(typeof CHARS==='undefined'||typeof modal!=='function')return;
const ST_KEY='gwStory1';
const ld=()=>{try{return JSON.parse(localStorage.getItem(ST_KEY)||'null')||{cur:null,done:{}};}catch(e){return {cur:null,done:{}};}};
const sv=d=>{try{localStorage.setItem(ST_KEY,JSON.stringify(d));}catch(e){}};
const H=s=>String(s);

/* ---------- 每位角色的劇本 ---------- */
const STORY={
 swallow:{ /* 李白 */
  song:'st_libai',
  intro:[
   {t:'詩仙・李白',x:'我是<b>李白</b>，字<b>太白</b>，號<b>青蓮居士</b>，是唐朝人。我在<b>蜀地</b>（今天的四川）長大，那裡山高水長，是我最早的詩意來源。'},
   {t:'愛讀書，也愛練劍',x:'我從小就喜歡讀各種書，也喜歡練劍。十幾歲就能寫出漂亮的文章，想像力像天馬一樣自由奔放。'},
   {t:'後人叫我「詩仙」',x:'我的詩豪邁又浪漫，後人稱我「<b>詩仙</b>」。你一定讀過我的〈<b>靜夜思</b>〉：「床前明月光，疑是地上霜。舉頭望明月，低頭思故鄉。」'},
   {t:'一起遊歷天下吧！',x:'這一趟，我要從家鄉巴蜀出發，走過揚州、長安、洛陽。每一站都要拿下<b>第一名</b>，才能繼續旅程。準備好了嗎？'}],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['bro'],title:'第一站・巴蜀',pre:[
     {t:'溪邊的老婆婆',x:'相傳小時候的李白讀書讀到一半，就想溜出去玩。有一天，他在溪邊看到一位老婆婆，拿著一根粗粗的<b>鐵棒</b>，在石頭上磨啊磨。'},
     {t:'鐵杵磨成針',x:'李白好奇地問：「婆婆，您在做什麼？」老婆婆說：「我要把它磨成一根<b>繡花針</b>。」李白聽了大吃一驚：「這要磨到什麼時候？」老婆婆笑著說：「只要每天磨，總有一天會磨成的。」'},
     {t:'下定決心',x:'李白深受感動，回家後用功讀書。這就是成語「<b>鐵杵磨成針</b>」，比喻只要有恆心，再難的事也做得到。<br>今天就在家鄉巴蜀，和同樣愛寫詩的<b>王維</b>比一比吧！'}]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['fish','lion'],title:'第二站・揚州',pre:[
     {t:'仗劍去國',x:'二十多歲時，李白帶著寶劍離開家鄉，坐船順著長江出了三峽，開始遊歷天下。他說這是「<b>仗劍去國，辭親遠遊</b>」。'},
     {t:'黃鶴樓送別',x:'旅途中，李白結交了好朋友、詩人<b>孟浩然</b>。孟浩然要坐船到繁華的揚州，李白在<b>黃鶴樓</b>為他送行，寫下：<br>「故人西辭黃鶴樓，煙花三月下揚州。孤帆遠影碧空盡，唯見長江天際流。」'},
     {t:'煙花三月下揚州',x:'李白望著遠去的帆影，心想：「揚州一定很熱鬧，我也要去看看！」<br>這一站在揚州，對手是<b>白居易</b>和<b>王羲之</b>。'}]},
   {map:'taipei',diff:'mid',rounds:10,opp:['bro','fish','lion'],title:'第三站・長安',pre:[
     {t:'來到京城長安',x:'李白來到唐朝的首都<b>長安</b>。城裡有寬闊的大街、熱鬧的市集，還有來自世界各地的商人。'},
     {t:'謫仙人',x:'老詩人<b>賀知章</b>讀了李白的〈<b>蜀道難</b>〉：「噫吁嚱，危乎高哉！蜀道之難，難於上青天！」驚訝地說：「你簡直是從天上被貶到人間的神仙——<b>謫仙人</b>啊！」'},
     {t:'名滿京城',x:'從此李白的名聲傳遍長安，連皇帝<b>唐玄宗</b>都請他到宮中寫詩。<br>這一站高手雲集：<b>王維</b>、<b>白居易</b>、<b>王羲之</b>都來了！'}]},
   {map:'taichung',diff:'hard',rounds:10,opp:['dad','kid'],title:'最終站・洛陽',pre:[
     {t:'洛陽的相遇',x:'後來李白來到<b>洛陽</b>，遇見了比他小十一歲的詩人<b>杜甫</b>。兩人一見如故，一起旅行、一起寫詩，成為一輩子的好朋友。'},
     {t:'白也詩無敵',x:'杜甫非常佩服李白，在詩裡稱讚他：「<b>白也詩無敵，飄然思不群</b>。」意思是：李白的詩天下無敵，想法超凡脫俗。'},
     {t:'最後的挑戰',x:'最後一站，好朋友<b>杜甫</b>和才子<b>蘇軾</b>都是最強的對手！拿下第一，完成這趟旅程吧！'}]}],
  ending:[
   {t:'旅程完成！',x:'李白從巴蜀出發，走過揚州、長安、洛陽，一路以詩會友，「詩仙」的名號傳遍天下。'},
   {t:'李杜',x:'他和好朋友杜甫，被後人合稱「<b>李杜</b>」，是唐詩裡最耀眼的兩顆星星。'}],
  late:{t:'李白的晚年',x:[
   '晚年的李白仍然熱愛山水，帶著詩和酒四處遊歷，寫下許多好作品。',
   '有一次他坐船順著長江而下，心情非常輕快，寫下〈<b>早發白帝城</b>〉：「朝辭白帝彩雲間，千里江陵一日還。兩岸猿聲啼不住，輕舟已過萬重山。」',
   '李白留下了近千首詩，一千多年來一直被傳誦。唐代文學家韓愈稱讚：「<b>李杜文章在，光焰萬丈長</b>。」他的詩到今天仍然照亮著每一位讀者。']}
 }
};

/* ---------- 其他人物的劇本 ---------- */
const P=(t,x)=>({t,x});
const SG=(id,s)=>{try{if(typeof SONGS==='object'&&!SONGS[id])SONGS[id]=s;}catch(e){}};
SG('st_calm',{bpm:84,lead:['sine','triangle'],pad:'hold',dv:.4,bv:.55,ch:'C Am F G C Em F C',dr:'k.......',mel:'G4 . A4 . C5 - D5 C5 | A4 . G4 . E4 - - . | G4 A4 C5 . D5 . E5 D5 | C5 - - - . . G4 . | E5 . D5 . C5 - A4 G4 | A4 . C5 . D5 - - . | E5 D5 C5 A4 G4 . A4 . | C5 - - - . . . .'});
SG('st_bright',{bpm:118,lead:['triangle','square'],ch:'D Bm G A D Bm G A',dr:'k.h.s.h.',mel:'F#5 . A5 . B5 A5 F#5 . | E5 . D5 . E5 - - . | F#5 A5 B5 . D6 . B5 A5 | F#5 - - - . . A4 . | B4 . D5 . E5 - D5 B4 | A4 . B4 . D5 - - . | E5 F#5 A5 F#5 E5 . D5 . | D5 - - - . . . .'});
SG('st_noble',{bpm:96,lead:['sawtooth','triangle'],pad:'hold',dv:.35,bv:.6,ch:'Dm Bb C Dm Dm Bb A Dm',dr:'k...s...',mel:'D5 . F5 . A5 - G5 F5 | E5 . D5 . C5 - - . | D5 F5 G5 . A5 . C6 A5 | G5 - - - . . D5 . | F5 . G5 . A5 - F5 E5 | D5 . E5 . F5 - - . | A5 G5 F5 E5 D5 . E5 . | D5 - - - . . . .'});
SG('st_west',{bpm:110,lead:['square','triangle'],ch:'G C D G Em C D G',dr:'k.s.k.s.',mel:'D5 . G5 . B5 - A5 G5 | E5 . C5 . D5 - - . | G5 . A5 . B5 . D6 B5 | A5 - - - . . D5 . | E5 . G5 . A5 - G5 E5 | D5 . E5 . G5 - - . | B5 A5 G5 E5 D5 . E5 . | G5 - - - . . . .'});
SG('st_zen',{bpm:76,lead:['sine','sine'],pad:'hold',dv:.3,bv:.5,ch:'Am Am Dm Em Am F Em Am',dr:'k.......',mel:'A4 . . C5 E5 - - . | D5 . C5 . A4 - - . | E5 . . G5 A5 - G5 E5 | D5 - - - . . . . | C5 . D5 . E5 - - . | G5 . E5 . D5 - C5 . | A4 . C5 . D5 . E5 . | A4 - - - . . . .'});
Object.assign(STORY,{
 dad:{song:'st_calm',
  intro:[P('詩聖・杜甫','我是<b>杜甫</b>，字<b>子美</b>，自號<b>少陵野老</b>，是唐朝的詩人。'),P('關心大家的詩人','我最關心的是百姓的生活，常把看到的人間故事寫進詩裡，後人說我的詩是「<b>詩史</b>」。'),P('一起出發吧！','從小時候寫第一首詩開始，陪我走過各地，每一站都要拿下<b>第一名</b>喔！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['bro'],title:'第一站・七歲詠鳳凰',pre:[P('小小詩人','杜甫小時候就很愛讀書，他回憶說自己「<b>七齡思即壯，開口詠鳳凰</b>」——七歲就能寫詩讚美鳳凰了！'),P('出發！','第一關，和同樣多才多藝的<b>王維</b>比一比！')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['swallow','fish'],title:'第二站・會當凌絕頂',pre:[P('壯遊天下','年輕的杜甫到各地漫遊，看遍大好山河。'),P('望嶽','經過泰山時，他寫下〈<b>望嶽</b>〉：「<b>會當凌絕頂，一覽眾山小</b>。」立志要登上最高峰！<br>這一站的對手是<b>李白</b>和<b>白居易</b>。')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['bro','lion','kid'],title:'第三站・長安獻賦',pre:[P('來到長安','杜甫在長安住了好多年，努力讀書寫作。'),P('皇帝的讚賞','他寫了〈三大禮賦〉獻給唐玄宗，皇帝讀了非常欣賞，讓他名聲大增。<br>這一站高手雲集：王維、王羲之、蘇軾！')]},
   {map:'nantou',diff:'hard',rounds:10,opp:['swallow','mom'],title:'最終站・成都草堂',pre:[P('浣花溪畔','後來杜甫來到成都，在浣花溪邊蓋了一間草堂，種花種竹，生活終於安穩下來。'),P('好雨知時節','春天的夜裡下起小雨，他寫下〈<b>春夜喜雨</b>〉：「<b>好雨知時節，當春乃發生</b>。」<br>最後一站，對手是老朋友<b>李白</b>和才女<b>李清照</b>！')]}],
  ending:[P('旅程完成！','杜甫一路寫下看見的山河與人情，成為人人敬重的「<b>詩聖</b>」。'),P('李杜','他和李白並稱「<b>李杜</b>」，一個浪漫、一個寫實，是唐詩最亮的雙星。')],
  late:{t:'杜甫的晚年',x:['晚年的杜甫住在長江邊的夔州，兩年內寫了四百多首詩，創作力非常驚人。','他在那裡寫下〈<b>登高</b>〉：「<b>無邊落木蕭蕭下，不盡長江滾滾來</b>」，被後人譽為古今七言律詩的第一名。','聽到戰亂平定的好消息時，他高興得寫下「<b>白日放歌須縱酒，青春作伴好還鄉</b>」。杜甫留下一千四百多首詩，至今仍被大家傳誦。']}},
 mom:{song:'st_calm',
  intro:[P('千古才女・李清照','我是<b>李清照</b>，號<b>易安居士</b>，是宋朝的女詞人，家鄉在濟南。'),P('書香世家','我的父親<b>李格非</b>是有名的文學家，家裡到處都是書，我從小就愛讀書寫字。'),P('一起出發吧！','跟著我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'hsinchu',diff:'easy',rounds:8,opp:['bro'],title:'第一站・溪亭日暮',pre:[P('划船迷路','少女時代的李清照和朋友去划船，玩到太陽下山，喝得微醺，船竟然划進了荷花深處。'),P('驚起一灘鷗鷺','她寫下〈<b>如夢令</b>〉：「常記溪亭日暮，沉醉不知歸路……<b>爭渡，爭渡，驚起一灘鷗鷺</b>。」<br>第一關的對手是<b>王維</b>！')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['kid','fish'],title:'第二站・賭書潑茶',pre:[P('志同道合','李清照嫁給了喜歡收藏古物的<b>趙明誠</b>，兩人一起收集碑帖、整理古書。'),P('賭書潑茶','喝茶時，他們比賽誰記得某句話在哪本書的第幾頁，贏的人先喝，常常笑到把茶潑了一身。<br>這一站對手是<b>蘇軾</b>和<b>白居易</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['swallow','bro','lion'],title:'第三站・人比黃花瘦',pre:[P('重陽寄詞','重陽節時，李清照寫了〈<b>醉花陰</b>〉寄給丈夫：「<b>簾捲西風，人比黃花瘦</b>。」'),P('五十首比不上','相傳趙明誠很想贏過她，關起門寫了五十首詞，混進她的句子給朋友評，朋友卻說最好的就是那三句！<br>這一站有<b>李白、王維、王羲之</b>。')]},
   {map:'taipei',diff:'hard',rounds:10,opp:['kid','dad'],title:'最終站・生當作人傑',pre:[P('女詞人的豪氣','李清照不只會寫溫柔的詞，也有豪氣的詩。'),P('夏日絕句','她寫下：「<b>生當作人傑，死亦為鬼雄</b>。」意思是活著就要做人中豪傑！<br>最後一站，對手是<b>蘇軾</b>和<b>杜甫</b>！')]}],
  ending:[P('旅程完成！','李清照用細膩的文字寫出生活與心情，成為宋詞「<b>婉約派</b>」的代表。'),P('千古第一才女','後人稱她為「<b>千古第一才女</b>」，她的作品被收在《<b>漱玉詞</b>》裡。')],
  late:{t:'李清照的晚年',x:['晚年的李清照把和丈夫一起收藏、研究的成果整理成《<b>金石錄</b>》，還親自寫了一篇〈後序〉。','她一生熱愛讀書和寫作，作品流傳至今，影響了後來許多詞人。','現在她的家鄉濟南有「李清照紀念堂」，讓大家認識這位了不起的女詞人。']}},
 bro:{song:'st_zen',
  intro:[P('詩佛・王維','我是<b>王維</b>，字<b>摩詰</b>，是唐朝的詩人，也是畫家和音樂家。'),P('詩中有畫','我的詩常寫山水田園，安靜又優美，蘇軾說我「<b>詩中有畫，畫中有詩</b>」。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['fish'],title:'第一站・每逢佳節倍思親',pre:[P('少年離家','王維十幾歲就離開家鄉到京城求學。'),P('思念兄弟','重陽節時他想念家鄉的兄弟，寫下：「<b>獨在異鄉為異客，每逢佳節倍思親</b>。」據說那時他才十七歲！<br>第一關對手是<b>白居易</b>。')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['swallow','dad'],title:'第二站・琵琶與功名',pre:[P('多才多藝','王維精通音樂，琵琶彈得非常好，在京城很受歡迎。'),P('考上進士','他二十歲出頭就考上進士，名聲傳遍長安。<br>這一站對手是<b>李白</b>和<b>杜甫</b>。')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['kid','lion','mom'],title:'第三站・勸君更盡一杯酒',pre:[P('送別好友','好朋友元二要出使遙遠的安西，王維在渭城為他送行。'),P('西出陽關','他寫下：「<b>勸君更盡一杯酒，西出陽關無故人</b>。」這首詩後來被譜成〈陽關三疊〉，成為送別名曲。<br>這一站有<b>蘇軾、王羲之、李清照</b>。')]},
   {map:'nantou',diff:'hard',rounds:10,opp:['gorilla','swallow'],title:'最終站・明月松間照',pre:[P('輞川山居','王維在山裡的輞川有一座別墅，那裡有山有水，他常和朋友在山林裡散步寫詩。'),P('山居秋暝','他寫下：「<b>明月松間照，清泉石上流</b>。」<br>最後一站，對手是田園詩人<b>陶淵明</b>和詩仙<b>李白</b>！')]}],
  ending:[P('旅程完成！','王維用詩畫出山水的寧靜，成為山水田園詩的代表。'),P('詩佛','因為他的詩充滿禪意，後人稱他為「<b>詩佛</b>」。')],
  late:{t:'王維的晚年',x:['晚年的王維住在輞川，和好友裴迪一起寫詩，把山居的景色寫成《<b>輞川集</b>》。','他的〈<b>鹿柴</b>〉「空山不見人，但聞人語響」、〈<b>竹里館</b>〉「獨坐幽篁裡，彈琴復長嘯」都是那時的作品。','他的山水畫也被後人推崇為文人畫的始祖，詩和畫都影響了千年。']}},
 kid:{song:'st_bright',
  intro:[P('東坡居士・蘇軾','我是<b>蘇軾</b>，字<b>子瞻</b>，號<b>東坡居士</b>，是宋朝的文學家。'),P('樣樣精通','詩、詞、散文、書法、繪畫我都喜歡，還是個愛吃美食的人！'),P('一起出發吧！','跟著我樂觀地走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['dad'],title:'第一站・眉山少年',pre:[P('三蘇','蘇軾在四川眉山長大，和弟弟<b>蘇轍</b>一起跟著父親<b>蘇洵</b>讀書，父子三人後來被稱為「<b>三蘇</b>」。'),P('出發！','第一關，對手是<b>杜甫</b>！')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['kid2','fish'],title:'第二站・出人頭地',pre:[P('京城考試','二十出頭的蘇軾到京城考進士，文章寫得非常精彩。'),P('出人頭地','主考官<b>歐陽脩</b>讀了讚嘆說：「我應該讓路，讓他高出眾人一頭！」成語「<b>出人頭地</b>」就是這麼來的。<br>這一站對手是<b>韓愈</b>和<b>白居易</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['fish','mom','bro'],title:'第三站・西湖蘇堤',pre:[P('江南做官','蘇軾到杭州當官，發現西湖淤塞，就帶著百姓清理湖泥。'),P('蘇堤春曉','挖出來的泥堆成一條長堤，種上楊柳，就是今天的「<b>蘇堤</b>」。<br>這一站有<b>白居易、李清照、王維</b>。')]},
   {map:'penghu',diff:'hard',rounds:10,opp:['swallow','dad'],title:'最終站・東坡與赤壁',pre:[P('東坡居士','蘇軾在黃州時，開墾了一片山坡地種田，叫它「東坡」，從此自號<b>東坡居士</b>。'),P('赤壁賦','他和朋友夜遊赤壁，寫下〈<b>赤壁賦</b>〉和「<b>大江東去</b>」；還在承天寺賞月，寫了〈<b>記承天夜遊</b>〉。<br>最後一站，對手是<b>李白</b>和<b>杜甫</b>！')]}],
  ending:[P('旅程完成！','不管到哪裡，蘇軾都能樂觀面對，「<b>一蓑煙雨任平生</b>」。'),P('唐宋八大家','他是「<b>唐宋古文八大家</b>」之一，也是豪放派詞人的代表。')],
  late:{t:'蘇軾的晚年',x:['晚年的蘇軾去了遙遠的海南島，他依然樂觀，和當地人交朋友，還教大家讀書。','他教過的學生姜唐佐，後來成為海南的第一位舉人。','蘇軾留下了大量的詩詞文章，連「東坡肉」都讓人想起他。他的豁達，到今天仍鼓勵著每一個人。']}},
 gorilla:{song:'st_zen',
  intro:[P('五柳先生・陶淵明','我是<b>陶淵明</b>，東晉人，自號<b>五柳先生</b>，因為我家門前有五棵柳樹。'),P('愛讀書的人','我「<b>好讀書，不求甚解</b>」，讀到有心得的地方，就開心得忘了吃飯。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['bro'],title:'第一站・好讀書',pre:[P('簡單的快樂','陶淵明家境不富裕，但他最愛讀書、彈琴、寫文章。'),P('出發！','第一關，對手是同樣愛山水的<b>王維</b>！')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['fish','kid'],title:'第二站・不為五斗米折腰',pre:[P('彭澤縣令','陶淵明當過彭澤縣令。有一天上級派人來視察，要他穿戴整齊去迎接。'),P('回家去','他說：「<b>我不能為了五斗米的薪水向人彎腰！</b>」於是辭官回家，寫下〈歸去來辭〉。<br>這一站對手是<b>白居易</b>和<b>蘇軾</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['bro','swallow','dad'],title:'第三站・采菊東籬下',pre:[P('歸園田居','回到家鄉，他自己種豆種菜，過著簡單的田園生活。'),P('悠然見南山','他寫下：「<b>采菊東籬下，悠然見南山</b>。」<br>這一站有<b>王維、李白、杜甫</b>。')]},
   {map:'taichung',diff:'hard',rounds:10,opp:['kid','shadow'],title:'最終站・桃花源記',pre:[P('世外桃源','陶淵明寫了一篇故事：一個漁人沿著溪流划船，穿過山洞，發現一個人人和樂的村莊。'),P('桃花源記','這就是〈<b>桃花源記</b>〉，成語「<b>世外桃源</b>」就是從這裡來的。<br>最後一站，對手是<b>蘇軾</b>和<b>莊子</b>！')]}],
  ending:[P('旅程完成！','陶淵明選擇了自己喜歡的生活，把田園寫成最美的詩。'),P('田園詩人之宗','後人尊他為「<b>田園詩人之宗</b>」。')],
  late:{t:'陶淵明的晚年',x:['晚年的陶淵明過著簡樸的生活，常和鄰居農夫聊天、和朋友喝酒寫詩。','他的作品真誠自然，到了唐宋時越來越受喜愛。','蘇軾非常崇拜他，一口氣寫了一百多首「和陶詩」向他致敬。']}},
 fish:{song:'st_calm',
  intro:[P('香山居士・白居易','我是<b>白居易</b>，字<b>樂天</b>，晚年號<b>香山居士</b>，是唐朝的詩人。'),P('人人看得懂的詩','我寫詩希望人人都看得懂，相傳寫完會念給老婆婆聽，她聽懂了我才定稿。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taipei',diff:'easy',rounds:8,opp:['bro'],title:'第一站・長安米貴',pre:[P('拜見顧況','年輕的白居易帶著詩去拜見名詩人<b>顧況</b>。顧況看到「居易」兩個字，開玩笑說：「長安米貴，居大不易！」'),P('野火燒不盡','讀到「<b>野火燒不盡，春風吹又生</b>」，顧況立刻改口：「能寫出這樣的詩，住在長安也容易啦！」<br>第一關對手是<b>王維</b>。')]},
   {map:'taichung',diff:'mid',rounds:10,opp:['dad','kid2'],title:'第二站・新樂府',pre:[P('為百姓寫詩','白居易提倡「<b>文章合為時而著，歌詩合為事而作</b>」，用詩寫出社會上真實的事。'),P('賣炭翁','他寫〈<b>賣炭翁</b>〉，寫出賣炭老人的辛苦。<br>這一站對手是<b>杜甫</b>和<b>韓愈</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['kid','mom','swallow'],title:'第三站・白沙堤',pre:[P('杭州刺史','白居易到杭州當官，修築湖堤、整治水利，照顧百姓的農田。'),P('錢塘湖春行','他寫下：「<b>最愛湖東行不足，綠楊陰裡白沙堤</b>。」後人把西湖的白堤和他連在一起。<br>這一站有<b>蘇軾、李清照、李白</b>。')]},
   {map:'penghu',diff:'hard',rounds:10,opp:['dad','bro'],title:'最終站・琵琶行',pre:[P('江邊的琵琶聲','某個秋夜，白居易在江邊送客，聽到一位女子彈琵琶，琴聲動人。'),P('同是天涯淪落人','他寫下長詩〈<b>琵琶行</b>〉：「<b>同是天涯淪落人，相逢何必曾相識</b>。」<br>最後一站，對手是<b>杜甫</b>和<b>王維</b>！')]}],
  ending:[P('旅程完成！','白居易用淺白的文字寫出真實的人生，詩作流傳最廣。'),P('元白','他和好友元稹並稱「<b>元白</b>」。')],
  late:{t:'白居易的晚年',x:['晚年的白居易住在洛陽龍門的香山，自號「<b>香山居士</b>」，和朋友們吟詩聚會。','他還出錢請人開鑿龍門附近危險的河灘，讓來往的船隻更安全。','白居易留下近三千首詩，生前就流傳到日本、朝鮮，是當時最有名的詩人之一。']}},
 pig:{song:'st_noble',
  intro:[P('至聖先師・孔子','我是<b>孔子</b>，名<b>丘</b>，字<b>仲尼</b>，是春秋時代魯國人。'),P('愛學習的人','我說：「<b>吾十有五而志於學</b>。」十五歲就立志要好好學習。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'hsinchu',diff:'easy',rounds:8,opp:['kid2'],title:'第一站・志於學',pre:[P('什麼都學','孔子年輕時做過很多工作，但一有空就讀書，遇到不懂的就問別人。'),P('不恥下問','他認為向任何人請教都不丟臉，這就是「<b>不恥下問</b>」。<br>第一關對手是<b>韓愈</b>。')]},
   {map:'taichung',diff:'mid',rounds:10,opp:['shadow','bro2'],title:'第二站・問禮老子',pre:[P('到洛陽','孔子聽說周朝的都城洛陽有很多古代典籍，就千里迢迢去學習。'),P('拜見老子','相傳他在那裡向<b>老子</b>請教「禮」，回來後非常佩服。<br>這一站對手是<b>莊子</b>和<b>屈原</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['kid2','fish','arist'],title:'第三站・有教無類',pre:[P('開辦學堂','孔子開始收學生，不管窮人富人，只要想學他都教，這叫「<b>有教無類</b>」。'),P('因材施教','他會依照每個學生的個性給不同的建議，這叫「<b>因材施教</b>」。相傳他有弟子三千人。<br>這一站有<b>韓愈、白居易、亞里斯多德</b>。')]},
   {map:'taipei',diff:'hard',rounds:10,opp:['shrimp','shadow'],title:'最終站・周遊列國',pre:[P('帶著學生出發','孔子帶著學生到各國去，希望把仁愛和禮的理想分享給更多人。'),P('三人行','他說：「<b>三人行，必有我師焉</b>。」路上的每個人都值得學習。<br>最後一站，對手是<b>諸葛亮</b>和<b>莊子</b>！')]}],
  ending:[P('旅程完成！','孔子一生熱愛學習、熱愛教學，是儒家的創始人。'),P('至聖先師','後人尊他為「<b>至聖先師</b>」，他的生日 9 月 28 日就是台灣的教師節。')],
  late:{t:'孔子的晚年',x:['晚年的孔子回到魯國，專心教導學生，並整理《詩》《書》等古代典籍。','他的學生把他說過的話整理成《<b>論語</b>》，成為兩千多年來最重要的書之一。','直到今天，「學而時習之」「溫故而知新」等名言，仍是每個學生都讀過的智慧。']}},
 shrimp:{song:'st_noble',
  intro:[P('臥龍・諸葛亮','我是<b>諸葛亮</b>，字<b>孔明</b>，號<b>臥龍</b>，是三國時代蜀漢的丞相。'),P('足智多謀','我喜歡讀書、研究天文地理，也很會出主意。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'hsinchu',diff:'easy',rounds:8,opp:['gorilla'],title:'第一站・隆中躬耕',pre:[P('臥龍先生','年輕的諸葛亮住在隆中，一邊種田、一邊讀書，常把自己比作古代的名臣管仲和樂毅。'),P('出發！','第一關對手是愛田園的<b>陶淵明</b>！')]},
   {map:'taichung',diff:'mid',rounds:10,opp:['pig','caesar'],title:'第二站・三顧茅廬',pre:[P('劉備來訪','劉備聽說諸葛亮很有才華，親自到隆中拜訪，前兩次都沒見到。'),P('隆中對','第三次終於見面，諸葛亮為他分析天下大勢，這就是「<b>三顧茅廬</b>」和「<b>隆中對</b>」。<br>這一站對手是<b>孔子</b>和<b>凱撒大帝</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['kid','colum','swallow'],title:'第三站・赤壁',pre:[P('聯合東吳','諸葛亮到東吳，說服孫權和劉備聯手，一起對抗曹操。'),P('草船借箭','小說《三國演義》裡，他在大霧中用草船「借」到十萬支箭，是最精彩的故事之一！<br>這一站有<b>蘇軾、哥倫布、李白</b>。')]},
   {map:'nantou',diff:'hard',rounds:10,opp:['caesar','pig'],title:'最終站・出師表',pre:[P('治理蜀漢','諸葛亮擔任丞相，公正又認真，把蜀地治理得很好。'),P('出師表','他寫下〈<b>出師表</b>〉，表達「<b>鞠躬盡瘁</b>」報效國家的心意。<br>最後一站，對手是<b>凱撒大帝</b>和<b>孔子</b>！')]}],
  ending:[P('旅程完成！','諸葛亮用智慧和忠誠，成為千古敬仰的賢相。'),P('智慧的化身','直到今天，大家說到「聰明有謀略」，第一個想到的常常就是孔明。')],
  late:{t:'諸葛亮的晚年',x:['諸葛亮一生勤儉，他寫〈<b>誡子書</b>〉教導兒子：「<b>非淡泊無以明志，非寧靜無以致遠</b>。」','後人在成都蓋了「武侯祠」紀念他，杜甫還寫了〈蜀相〉讚美他。','他的忠誠和智慧，成為中國人心目中賢臣的典範。']}},
 lion:{song:'st_zen',
  intro:[P('書聖・王羲之','我是<b>王羲之</b>，是東晉的書法家，大家叫我「<b>書聖</b>」。'),P('最愛寫字和鵝','我每天練字，還特別喜歡鵝，覺得鵝的脖子轉動很像寫字的筆法。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['bro'],title:'第一站・衛夫人的學生',pre:[P('拜師學藝','王羲之小時候跟著書法家<b>衛夫人</b>學寫字，每天勤練不停。'),P('出發！','第一關對手是會畫畫的<b>王維</b>！')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['mom','gorilla'],title:'第二站・東床快婿',pre:[P('挑女婿','大官郗鑒派人到王家挑女婿，王家的年輕人都打扮得整整齊齊。'),P('坦腹東床','只有王羲之袒著肚子躺在東邊的床上吃東西，郗鑒卻說：「就是他了！」成語「<b>東床快婿</b>」就是這麼來的。<br>這一站對手是<b>李清照</b>和<b>陶淵明</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['swallow','kid','bro'],title:'第三站・蘭亭集序',pre:[P('蘭亭聚會','春天，王羲之和朋友們在蘭亭聚會，把酒杯放在小溪上漂流，漂到誰面前誰就作詩。'),P('天下第一行書','他為大家的詩寫了序文〈<b>蘭亭集序</b>〉，被稱為「<b>天下第一行書</b>」。<br>這一站有<b>李白、蘇軾、王維</b>。')]},
   {map:'penghu',diff:'hard',rounds:10,opp:['kid','basho'],title:'最終站・寫字換鵝',pre:[P('道士的鵝','王羲之看到一位道士養的鵝非常漂亮，想買下來。'),P('一本字換一群鵝','道士說：「請您幫我寫一本《道德經》，鵝就送給您！」王羲之開心地寫完，帶著鵝回家了。<br>最後一站，對手是<b>蘇軾</b>和<b>松尾芭蕉</b>！')]}],
  ending:[P('旅程完成！','王羲之的字自然流暢，被後人尊為「<b>書聖</b>」。'),P('入木三分','他寫字筆力深厚，成語「<b>入木三分</b>」就是形容他的字。')],
  late:{t:'王羲之的晚年',x:['晚年的王羲之住在會稽，遊山玩水、種樹養鵝，過得很自在。','他的兒子<b>王獻之</b>也是大書法家，父子合稱「<b>二王</b>」。','唐太宗非常喜愛他的字，他的書法影響了一千多年來每一位練字的人。']}},
 bro2:{song:'st_noble',
  intro:[P('愛國詩人・屈原','我是<b>屈原</b>，戰國時代楚國人，是中國最早的大詩人之一。'),P('香草美人','我喜歡用香草和美麗的事物，比喻高尚的品德。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['gorilla'],title:'第一站・橘頌',pre:[P('年輕的才子','屈原年輕時就才華出眾，學問淵博。'),P('讚美橘樹','他寫了〈<b>橘頌</b>〉，讚美橘樹「深固難徙」，表達自己堅定的志向。<br>第一關對手是<b>陶淵明</b>！')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['pig','shrimp'],title:'第二站・三閭大夫',pre:[P('為國效力','屈原受到楚王重用，擔任<b>三閭大夫</b>，認真為國家出主意。'),P('出發！','這一站對手是<b>孔子</b>和<b>諸葛亮</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['shadow','bro','mom'],title:'第三站・九歌',pre:[P('楚地的歌','屈原聽到楚地民間祭神的歌謠，覺得非常美。'),P('改寫成九歌','他把這些歌改寫成〈<b>九歌</b>〉，充滿想像力。<br>這一站有<b>莊子、王維、李清照</b>。')]},
   {map:'taichung',diff:'hard',rounds:10,opp:['swallow','arist'],title:'最終站・天問',pre:[P('一百多個問題','屈原對天地萬物充滿好奇，一口氣問了一百七十多個問題，寫成〈<b>天問</b>〉。'),P('上下求索','他說：「<b>路漫漫其修遠兮，吾將上下而求索</b>。」<br>最後一站，對手是<b>李白</b>和<b>亞里斯多德</b>！')]}],
  ending:[P('旅程完成！','屈原的作品想像力豐富，是浪漫文學的源頭。'),P('楚辭','他的作品被後人編進《<b>楚辭</b>》，和《詩經》並稱中國詩歌的兩大源頭。')],
  late:{t:'屈原留下的影響',x:['屈原的〈離騷〉〈九歌〉等作品，被漢代人編成《<b>楚辭</b>》，一直流傳到今天。','每年端午節，人們划龍舟、吃粽子，就是為了紀念他。','他「上下而求索」的精神，鼓勵了一代又一代追求理想的人。']}},
 kid2:{song:'st_noble',
  intro:[P('文起八代之衰・韓愈','我是<b>韓愈</b>，字<b>退之</b>，是唐朝的文學家。'),P('刻苦讀書','我小時候由哥哥嫂嫂照顧長大，每天非常用功讀書。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['fish'],title:'第一站・用功的少年',pre:[P('自學成才','韓愈從小就勤奮好學，七歲開始讀書，每天背誦很多文章。'),P('出發！','第一關對手是<b>白居易</b>！')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['bro','dad'],title:'第二站・推敲',pre:[P('騎驢的詩人','詩人賈島騎著驢想詩句，在「僧推月下門」和「僧敲月下門」之間猶豫，一不小心撞上了韓愈的隊伍。'),P('還是「敲」好','韓愈不但沒生氣，還幫他想了想：「用『敲』字比較好！」這就是「<b>推敲</b>」的由來。<br>這一站對手是<b>王維</b>和<b>杜甫</b>。')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['pig','kid','fish'],title:'第三站・師說',pre:[P('尊師重道','當時很多人不好意思向老師請教，韓愈覺得很可惜。'),P('師說','他寫下〈<b>師說</b>〉：「<b>師者，所以傳道、受業、解惑也</b>。」<br>這一站有<b>孔子、蘇軾、白居易</b>。')]},
   {map:'kaohsiung',diff:'hard',rounds:10,opp:['kid','arist'],title:'最終站・古文運動',pre:[P('寫好文章','韓愈和好友柳宗元提倡寫內容充實、自然流暢的「古文」，並稱「<b>韓柳</b>」。'),P('千里馬','他在〈雜說〉寫：「<b>世有伯樂，然後有千里馬</b>。」<br>最後一站，對手是<b>蘇軾</b>和<b>亞里斯多德</b>！')]}],
  ending:[P('旅程完成！','韓愈是「<b>唐宋古文八大家</b>」之首，蘇軾稱讚他「文起八代之衰」。'),P('好老師','他一生重視教育，提拔了很多年輕人。')],
  late:{t:'韓愈的晚年',x:['晚年的韓愈擔任國子監祭酒，也就是國家最高學府的校長，專心推動教育。','他在潮州做官時興辦學校，潮州人把當地的江和山改名「韓江」「韓山」來紀念他。','他的文章影響了宋代的歐陽脩、蘇軾，直到今天仍是課本裡的經典。']}},
 tli:{song:'st_bright',
  intro:[P('神祕的李老師','大家好，我是<b>李老師</b>！今天要帶著同學們展開一趟「國文穿越之旅」。'),P('穿越時空','只要翻開課本，就能穿越到古代，親眼看看那些文學家！'),P('一起出發吧！','跟著老師走過四站，每一站都要拿下<b>第一名</b>喔！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['swallow'],title:'第一站・遇見李白',pre:[P('第一站：巴蜀','老師和同學們一穿越，就看到一個少年在溪邊看老婆婆磨鐵棒——是<b>李白</b>！'),P('鐵杵磨成針','「同學們，這就是『鐵杵磨成針』的故事！」第一關，和李白比一比吧！')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['kid','mom'],title:'第二站・宋朝的京城',pre:[P('熱鬧的汴京','第二站來到宋朝的汴京，街上好多小吃攤！'),P('遇見大文豪','「看！那是<b>蘇軾</b>和<b>李清照</b>！」這一站和兩位宋代大文學家比試。')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['dad','bro','fish'],title:'第三站・唐詩的長安',pre:[P('詩人聚集的長安','第三站是唐朝的長安，滿城都是詩人。'),P('三位大詩人','<b>杜甫、王維、白居易</b>都來了！同學們準備好了嗎？')]},
   {map:'taichung',diff:'hard',rounds:10,opp:['pig','tchen'],title:'最終站・至聖先師',pre:[P('拜見孔子','最後一站，老師帶大家去拜見「至聖先師」<b>孔子</b>。'),P('老師也要考試','沒想到<b>陳老師</b>也穿越來了！最後一站，老師們也要拿出真本事！')]}],
  ending:[P('旅程完成！','同學們跟著李老師，認識了好多文學家，課本裡的名字都活起來了！'),P('下課囉','「記得回家複習喔！學而時習之，不亦說乎？」')],
  late:{t:'李老師的心願',x:['李老師最大的心願，就是讓每個同學都喜歡上國文。','她相信，每一首詩、每一篇文章背後，都有一個精彩的人和故事。','「下次，換你當小老師，帶朋友一起穿越吧！」']}},
 tchen:{song:'st_bright',
  intro:[P('溫柔的陳老師','大家好，我是<b>陳老師</b>！今天老師要帶大家去拜訪古代的文學家。'),P('穿越時空','準備好你的課本，我們出發吧！'),P('一起出發吧！','每一站都要拿下<b>第一名</b>，才能繼續旅程喔！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['gorilla'],title:'第一站・五柳先生的家',pre:[P('五棵柳樹','第一站，一座房子前面有五棵柳樹——是<b>陶淵明</b>的家！'),P('采菊東籬下','陶淵明正在籬笆旁採菊花。第一關，和他比一比！')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['lion','bro'],title:'第二站・蘭亭的春天',pre:[P('曲水流觴','第二站，大家在小溪邊看酒杯漂流，原來是<b>王羲之</b>的蘭亭聚會！'),P('出發！','這一站對手是<b>王羲之</b>和<b>王維</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['kid','fish','shrimp'],title:'第三站・江上的故事',pre:[P('大江東去','第三站來到長江邊，聽說<b>蘇軾</b>在這裡寫了〈赤壁賦〉。'),P('高手雲集','<b>蘇軾、白居易、諸葛亮</b>都在這裡等著大家！')]},
   {map:'taichung',diff:'hard',rounds:10,opp:['kid2','tli'],title:'最終站・師說',pre:[P('拜訪韓愈','最後一站，老師帶大家拜訪寫〈師說〉的<b>韓愈</b>。'),P('老師的老師','「師者，所以傳道、受業、解惑也。」沒想到<b>李老師</b>也來挑戰了！')]}],
  ending:[P('旅程完成！','同學們跟著陳老師走完旅程，認識了好多古人的故事。'),P('下課囉','「溫故而知新，可以為師矣。下次換你們教老師！」')],
  late:{t:'陳老師的心願',x:['陳老師希望每個同學都能在國文裡找到自己喜歡的一首詩。','她常說：「古人跟我們一樣，會開心、會想家、也會努力追夢。」','「國文不只是考試，而是陪你一輩子的好朋友。」']}},
 colum:{song:'st_west',
  intro:[P('航海家・哥倫布','我是<b>哥倫布</b>，出生在義大利的熱那亞，是一位航海家。'),P('嚮往東方','我從小就愛讀《<b>馬可波羅遊記</b>》，夢想航向遙遠的東方。'),P('穿越的航行（遊戲故事）','在這個遊戲故事裡，我的船竟然開到了古代中國！每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'kaohsiung',diff:'easy',rounds:8,opp:['shrimp'],title:'第一站・馬可波羅的揚州',pre:[P('遊記裡的城市','馬可波羅在遊記裡說，他曾經在中國的揚州待過。'),P('來到揚州','哥倫布興奮地說：「我終於看到書裡寫的城市了！」第一關對手是<b>諸葛亮</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['caesar','arist'],title:'第二站・說服國王',pre:[P('需要支持','要航海需要很多錢，哥倫布到處請求國王支持。'),P('女王點頭','最後西班牙的國王和女王答應幫助他。<br>這一站對手是<b>凱撒大帝</b>和<b>亞里斯多德</b>。')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['swallow','kid','basho'],title:'第三站・三艘帆船',pre:[P('1492 年出航','1492 年，哥倫布帶著三艘帆船，包括旗艦<b>聖瑪利亞號</b>，從西班牙出發。'),P('一直往西','他相信一直往西航行，就能到達亞洲。<br>這一站有<b>李白、蘇軾、松尾芭蕉</b>。')]},
   {map:'taipei',diff:'hard',rounds:10,opp:['caesar','shrimp'],title:'最終站・看見陸地',pre:[P('陸地！','航行了兩個多月，船員終於大喊：「看到陸地了！」'),P('新的世界','他們抵達了美洲附近的島嶼，開啟了歐洲和美洲的交流。<br>最後一站，對手是<b>凱撒大帝</b>和<b>諸葛亮</b>！')]}],
  ending:[P('旅程完成！','哥倫布的勇氣，讓世界地圖從此不一樣了。'),P('大航海時代','他的航行開啟了「<b>大航海時代</b>」。')],
  late:{t:'哥倫布的晚年',x:['哥倫布一生一共四次橫越大西洋，不斷探索新的海域。','他的航行讓歐洲和美洲開始交流，世界從此連在一起。','南美洲的國家「哥倫比亞」，就是用他的名字命名的。']}},
 arist:{song:'st_west',
  intro:[P('哲學家・亞里斯多德','我是<b>亞里斯多德</b>，古希臘的哲學家。'),P('什麼都想研究','我研究哲學、政治、詩歌、動物、天文……什麼都好奇！'),P('穿越的旅程（遊戲故事）','在這個遊戲故事裡，我來到古代中國，想和這裡的學者交流！每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['pig'],title:'第一站・柏拉圖學院',pre:[P('拜師柏拉圖','十七歲的亞里斯多德到雅典，進入<b>柏拉圖</b>的學院讀書，一待就是二十年。'),P('東方的老師','來到中國，第一關對手是東方的大老師——<b>孔子</b>！')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['caesar','colum'],title:'第二站・亞歷山大的老師',pre:[P('王子的家教','馬其頓國王請他當王子的老師，這位王子就是後來的<b>亞歷山大大帝</b>。'),P('出發！','這一站對手是<b>凱撒大帝</b>和<b>哥倫布</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['shadow','pig','kid2'],title:'第三站・逍遙學派',pre:[P('邊走邊上課','亞里斯多德創辦了自己的學校，喜歡一邊散步一邊和學生討論。'),P('逍遙學派','所以他的學派被稱為「<b>逍遙學派</b>」。<br>這一站有<b>莊子、孔子、韓愈</b>。')]},
   {map:'hsinchu',diff:'hard',rounds:10,opp:['shadow','bro2'],title:'最終站・萬物皆學問',pre:[P('百科全書式的學者','他研究了幾百種動物，還寫了《詩學》《倫理學》《政治學》。'),P('吾愛吾師','據說他說過：「<b>吾愛吾師，吾更愛真理</b>。」<br>最後一站，對手是<b>莊子</b>和<b>屈原</b>！')]}],
  ending:[P('旅程完成！','亞里斯多德對知識的熱愛，讓他成為最偉大的學者之一。'),P('西方的大老師','他和蘇格拉底、柏拉圖並稱「<b>古希臘三哲</b>」。')],
  late:{t:'亞里斯多德的影響',x:['亞里斯多德的著作在後世被大量翻譯和研究，影響了一千多年。','他整理出的邏輯推理方法，到今天仍是學習思考的基礎。','他被稱為西方許多學問的開創者，從哲學到生物學都有他的足跡。']}},
 caesar:{song:'st_west',
  intro:[P('凱撒大帝','我是<b>凱撒</b>，古羅馬的政治家和將軍。'),P('勇敢又有計謀','我打過很多勝仗，也很會寫文章。'),P('穿越的旅程（遊戲故事）','在這個遊戲故事裡，我來到了古代中國！每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'penghu',diff:'easy',rounds:8,opp:['colum'],title:'第一站・海盜的贖金',pre:[P('被海盜抓住','年輕的凱撒在海上被海盜抓住，海盜要二十塔蘭特的贖金。'),P('我值更多！','凱撒笑著說：「我可不只值這麼少，要五十才對！」連海盜都嚇了一跳。<br>第一關對手是<b>哥倫布</b>。')]},
   {map:'nantou',diff:'mid',rounds:10,opp:['shrimp','arist'],title:'第二站・高盧戰記',pre:[P('征戰高盧','凱撒帶兵在高盧（今天的法國一帶）打了好幾年仗。'),P('親自寫書','他把經歷寫成《<b>高盧戰記</b>》，文字簡潔，到今天還是拉丁文的經典。<br>這一站對手是<b>諸葛亮</b>和<b>亞里斯多德</b>。')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['pig','swallow','colum'],title:'第三站・骰子已經擲下',pre:[P('盧比孔河','凱撒帶著軍隊來到盧比孔河邊，要做一個重大的決定。'),P('擲骰子！','他說：「<b>骰子已經擲下了！</b>」然後渡過了河——就像大富翁擲出骰子一樣，勇往直前！<br>這一站有<b>孔子、李白、哥倫布</b>。')]},
   {map:'taipei',diff:'hard',rounds:10,opp:['shrimp','arist'],title:'最終站・我來，我見，我征服',pre:[P('快速的勝利','凱撒打了一場非常快的勝仗，寫信回羅馬只用了三個字。'),P('Veni, vidi, vici','「<b>我來，我見，我征服</b>」！<br>最後一站，對手是<b>諸葛亮</b>和<b>亞里斯多德</b>！')]}],
  ending:[P('旅程完成！','凱撒以勇氣和決斷力聞名，是歷史上最有名的羅馬人之一。'),P('名字流傳','後來「凱撒」這個名字，甚至變成了皇帝的稱號。')],
  late:{t:'凱撒留下的影響',x:['凱撒推行了新的曆法「<b>儒略曆</b>」，一年 365 天、四年一閏，是今天曆法的前身。','英文的七月 <b>July</b>，就是用他的名字命名的。','德文的「Kaiser」和俄文的「沙皇」，都是從「凱撒」這個名字演變來的。']}},
 ikkyu:{song:'st_zen',
  intro:[P('聰明的一休','我是<b>一休</b>，日本室町時代的和尚，本名一休宗純。'),P('機智小和尚','我小時候在寺廟修行，最喜歡用頭腦解決難題！'),P('穿越的旅程（遊戲故事）','在這個遊戲故事裡，我來到了古代中國！每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['basho'],title:'第一站・安國寺的小和尚',pre:[P('六歲出家','一休六歲就到京都的安國寺當小和尚，每天打掃、讀經。'),P('出發！','第一關對手是日本的俳句詩人<b>松尾芭蕉</b>！')]},
   {map:'hsinchu',diff:'mid',rounds:10,opp:['shadow','kid'],title:'第二站・此橋不能過',pre:[P('奇怪的告示','一休到一戶人家，看到橋頭立著牌子：「此橋不能過」。'),P('走中間！','一休大搖大擺地從橋的正中間走過去：「牌子說不能走『橋端』，所以我走中間呀！」<br>這一站對手是<b>莊子</b>和<b>蘇軾</b>。')]},
   {map:'taipei',diff:'mid',rounds:10,opp:['pig','basho','swallow'],title:'第三站・屏風裡的老虎',pre:[P('將軍的考題','將軍指著屏風上畫的老虎說：「一休，把老虎抓起來！」'),P('請先趕出來','一休拿起繩子說：「好的！請將軍先把老虎從屏風裡趕出來吧！」將軍哈哈大笑。<br>這一站有<b>孔子、松尾芭蕉、李白</b>。')]},
   {map:'kaohsiung',diff:'hard',rounds:10,opp:['shadow','lion'],title:'最終站・詩與書法',pre:[P('長大的一休','長大後的一休成為有名的禪師，也很會寫詩和書法。'),P('出發！','最後一站，對手是<b>莊子</b>和<b>王羲之</b>！')]}],
  ending:[P('旅程完成！','一休用機智和幽默，解決了一個又一個難題。'),P('聰明的一休','他的故事後來被做成卡通《<b>聰明的一休</b>》，大家都很喜歡。')],
  late:{t:'一休的晚年',x:['晚年的一休擔任京都大德寺的住持，努力幫助寺院重建。','他留下了詩集《<b>狂雲集</b>》和許多書法作品。','他機智又親切的形象，到今天仍深受大人小孩喜愛。']}},
 basho:{song:'st_zen',
  intro:[P('俳聖・松尾芭蕉','我是<b>松尾芭蕉</b>，日本江戶時代的俳句詩人。'),P('最短的詩','俳句只有十七個音，卻能寫出四季和心情。'),P('穿越的旅程（遊戲故事）','在這個遊戲故事裡，我來到了古代中國！每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'taichung',diff:'easy',rounds:8,opp:['ikkyu'],title:'第一站・學俳諧',pre:[P('少年的朋友','年輕時，芭蕉侍奉一位喜歡俳諧的主人，兩人一起學寫句子。'),P('出發！','第一關對手是機智的<b>一休</b>！')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['bro','gorilla'],title:'第二站・芭蕉庵',pre:[P('門前的芭蕉樹','他搬到江戶的深川，學生送他一棵芭蕉樹種在門前。'),P('名字由來','他很喜歡這棵樹，住處被稱為「芭蕉庵」，他也從此改號「<b>芭蕉</b>」。<br>這一站對手是<b>王維</b>和<b>陶淵明</b>。')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['swallow','mom','lion'],title:'第三站・古池',pre:[P('安靜的池塘','某個春天，芭蕉聽見青蛙跳進古池的聲音。'),P('古池や','他寫下：「古池や　蛙飛びこむ　水の音」——<b>古老的池塘，青蛙跳進水裡的聲音</b>。<br>這一站有<b>李白、李清照、王羲之</b>。')]},
   {map:'nantou',diff:'hard',rounds:10,opp:['dad','ikkyu'],title:'最終站・奧之細道',pre:[P('長途旅行','芭蕉和弟子一起出發，走了兩千多公里，一路寫下俳句。'),P('奧之細道','這趟旅程寫成了《<b>奧之細道</b>》。<br>最後一站，對手是<b>杜甫</b>和<b>一休</b>！')]}],
  ending:[P('旅程完成！','芭蕉用短短的俳句，寫出大自然最動人的一刻。'),P('俳聖','後人尊他為「<b>俳聖</b>」。')],
  late:{t:'松尾芭蕉的影響',x:['芭蕉一生熱愛旅行，在旅途中寫下許多名句。','他讓俳句從遊戲般的文字，變成真正的藝術。','現在世界上很多國家的人都會寫俳句，連小學生也會用十七個音寫下四季。']}},
 shadow:{song:'st_zen',
  intro:[P('逍遙的莊子','我是<b>莊子</b>，名<b>周</b>，戰國時代宋國人，是道家的代表人物。'),P('愛說故事的哲學家','我喜歡用寓言故事說道理，想像力天馬行空。'),P('一起出發吧！','陪我走過四站，每一站都要拿下<b>第一名</b>！')],
  stages:[
   {map:'nantou',diff:'easy',rounds:8,opp:['gorilla'],title:'第一站・漆園小吏',pre:[P('自在的生活','莊子年輕時當過管理漆樹園的小官，生活簡單卻很快樂。'),P('出發！','第一關對手是同樣愛自在生活的<b>陶淵明</b>！')]},
   {map:'penghu',diff:'mid',rounds:10,opp:['pig','bro2'],title:'第二站・泥巴裡的烏龜',pre:[P('楚王的邀請','楚王派人帶著大禮，請莊子去當宰相。'),P('寧願搖尾巴','莊子說：「我寧願當一隻在泥巴裡自由搖尾巴的烏龜！」<br>這一站對手是<b>孔子</b>和<b>屈原</b>。')]},
   {map:'kaohsiung',diff:'mid',rounds:10,opp:['arist','kid2','ikkyu'],title:'第三站・濠梁之辯',pre:[P('橋上看魚','莊子和好朋友惠施在橋上看魚，莊子說：「魚游得好快樂啊！」'),P('子非魚','惠施說：「<b>子非魚，安知魚之樂？</b>」兩人辯論了起來。<br>這一站有<b>亞里斯多德、韓愈、一休</b>。')]},
   {map:'taichung',diff:'hard',rounds:10,opp:['pig','swallow'],title:'最終站・莊周夢蝶',pre:[P('變成蝴蝶','莊子夢見自己變成一隻蝴蝶，開心地飛來飛去。'),P('誰夢見誰？','醒來後他想：「是我夢見蝴蝶，還是蝴蝶夢見我？」<br>最後一站，對手是<b>孔子</b>和<b>李白</b>！')]}],
  ending:[P('旅程完成！','莊子用故事說道理，教人用更開闊的心看世界。'),P('老莊','他和老子並稱「<b>老莊</b>」。')],
  late:{t:'莊子留下的智慧',x:['莊子的書在唐代被尊稱為《<b>南華經</b>》。','「庖丁解牛」「井底之蛙」「朝三暮四」「鵬程萬里」等成語，都出自《莊子》。','他自由逍遙的精神，影響了李白、蘇軾等許多文學家。']}}
});

/* 李白主題曲：五聲音階、悠遠的古風 */
try{if(typeof SONGS==='object'&&!SONGS.st_libai)SONGS.st_libai={bpm:92,lead:['triangle','sine'],pad:'hold',dv:.4,bv:.6,ch:'Am Am F G Am Em F E',dr:'k...h.h.',
  mel:'E5 . A5 . C6 - B5 A5 | G5 . E5 . D5 - - . | E5 G5 A5 . C6 . D6 C6 | A5 - - - . . E5 . | D5 . E5 . G5 - E5 D5 | C5 . D5 . E5 - - . | A4 C5 D5 E5 G5 . A5 . | E5 - - - . . . .'};}catch(e){}

/* ---------- 場景背景（自己畫的 SVG，雲會飄、星星會閃） ---------- */
const cloud=(x,y,s,dur,op=.9)=>`<g opacity="${op}"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="11" fill="#fff"/><ellipse cx="16" cy="-6" rx="16" ry="11" fill="#fff"/><ellipse cx="-14" cy="-3" rx="13" ry="9" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" from="-460 0" to="460 0" dur="${dur}s" begin="-${(dur*((x+60)/520)).toFixed(1)}s" repeatCount="indefinite"/></g>`;
const stars=n=>{let o='';for(let i=0;i<n;i++){const x=100+(i*73+17)%200,y=(i*41+9)%150,r=(i%3)*.5+.8;o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"><animate attributeName="opacity" values=".2;1;.2" dur="${2+(i%4)}s" begin="${(i%5)*.4}s" repeatCount="indefinite"/></circle>`;}return o;};
const house=(x,y,s,c='#8b5a3c',roof='#4a3226',lit=false)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-16" width="28" height="16" fill="${c}"/><path d="M-19 -15 L0 -29 L19 -15Z" fill="${roof}"/><rect x="-4" y="-9" width="8" height="9" fill="#3a2418"/><rect x="-11" y="-12" width="5" height="5" fill="${lit?'#ffd86b':'#e8d2a8'}"/><rect x="6" y="-12" width="5" height="5" fill="${lit?'#ffd86b':'#e8d2a8'}"/></g>`;
const boat=(y,dur)=>`<g><g transform="translate(0 ${y})"><path d="M-18 0 l36 0 l-6 8 l-24 0z" fill="#6b4226"/><path d="M0 0 l0 -24 l14 20z" fill="#fff"/></g><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 0" dur="${dur}s" repeatCount="indefinite"/></g>`;
const petals=()=>{let o='';for(let i=0;i<10;i++){const x=(i*47)%400;o+=`<circle cx="${x}" cy="-10" r="3" fill="#ff9ec4"><animate attributeName="cy" from="-10" to="310" dur="${6+i%4}s" begin="-${i*.7}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+20};${x}" dur="4s" repeatCount="indefinite"/></circle>`;}return o;};
const SC={
 open:['#101c38','#34507a',()=>stars(40)+`<circle cx="250" cy="62" r="26" fill="#fdf3c4"/><circle cx="260" cy="56" r="24" fill="#1d2c4e" opacity=".25"/>`+cloud(60,90,.9,70,.35)+cloud(260,120,.7,90,.3)+`<path d="M0 225 L70 150 L130 200 L200 120 L280 210 L360 140 L400 180 L400 300 L0 300Z" fill="#26344f"/>`+house(150,262,1.1,'#5a3d2e','#2b1c14',true)+house(186,268,.9,'#5a3d2e','#2b1c14',true)+house(255,265,1,'#5a3d2e','#2b1c14',true)+`<path d="M0 268 Q100 255 200 270 T400 266 L400 300 L0 300Z" fill="#40597a"/>`],
 nantou:['#8fc3ea','#eef6fb',()=>`<circle cx="250" cy="55" r="20" fill="#fff6c8"/>`+cloud(40,60,1,60)+cloud(200,40,.8,80)+cloud(330,95,.6,70,.8)+`<path d="M0 220 L60 110 L110 170 L170 70 L230 180 L290 100 L350 190 L400 130 L400 300 L0 300Z" fill="#6f8f7a"/><path d="M0 250 L80 185 L150 232 L230 172 L320 240 L400 205 L400 300 L0 300Z" fill="#4e6e5a"/>`+house(160,262,1,'#a0724e','#5a3b26')+house(250,258,.8,'#a0724e','#5a3b26')+`<path d="M0 275 Q120 258 220 278 T400 270 L400 300 L0 300Z" fill="#7fb3d5"/>`],
 kaohsiung:['#ffc98f','#fff3e0',()=>`<circle cx="160" cy="85" r="28" fill="#ff9a4a" opacity=".85"/>`+cloud(150,60,.9,70,.8)+cloud(320,40,.7,85,.7)+`<path d="M0 218 L400 218 L400 300 L0 300Z" fill="#8fc1d9"/>`+house(140,218,1,'#b07a52','#5a3b26')+house(175,218,.9,'#b07a52','#5a3b26')+`<path d="M222 218 L234 150 L246 218Z" fill="#a0522d"/><rect x="218" y="140" width="32" height="8" fill="#8b4513"/><path d="M262 118 q-20 60 -6 100 M276 118 q-10 60 4 100 M290 120 q-6 60 8 98" stroke="#6b8e23" stroke-width="3" fill="none"/>`+boat(250,26)+boat(275,34)],
 taipei:['#f8d7a6','#fff4e0',()=>cloud(60,50,1,70)+cloud(250,35,.8,90)+cloud(360,80,.6,60,.8)+`<rect x="60" y="170" width="280" height="70" fill="#b3412e"/><path d="M40 172 L200 118 L360 172Z" fill="#5a3a22"/><rect x="170" y="190" width="60" height="50" fill="#5a3a22"/><path d="M0 240 L400 240 L400 300 L0 300Z" fill="#c9a66b"/>`+[130,165,235,270].map(x=>`<g><line x1="${x}" y1="172" x2="${x}" y2="186" stroke="#5a3a22"/><ellipse cx="${x}" cy="194" rx="8" ry="10" fill="#ff5a36"><animate attributeName="opacity" values="1;.7;1" dur="2s" repeatCount="indefinite"/></ellipse></g>`).join('')],
 taichung:['#f6cfdc','#fff5f8',()=>cloud(80,60,.9,75)+cloud(300,45,.7,95)+`<path d="M0 230 L400 230 L400 300 L0 300Z" fill="#a7c58a"/>`+house(132,230,.9,'#9a6a4a','#4a3226')+house(268,230,.9,'#9a6a4a','#4a3226')+`<rect x="150" y="150" width="100" height="80" fill="#8b5a3c"/><path d="M130 152 L200 112 L270 152Z" fill="#4a3226"/><rect x="185" y="190" width="30" height="40" fill="#3a2418"/><g fill="#e75480"><circle cx="140" cy="262" r="10"/><circle cx="165" cy="272" r="8"/><circle cx="240" cy="262" r="10"/><circle cx="262" cy="274" r="8"/></g>`+petals()],
 penghu:['#a9d6f0','#eef8fd',()=>`<circle cx="240" cy="60" r="20" fill="#fff6c8"/>`+cloud(80,55,.9,70)+cloud(280,40,.7,90)+`<path d="M0 200 L120 170 L200 190 L300 160 L400 190 L400 300 L0 300Z" fill="#8fb3a0" opacity=".7"/><path d="M0 215 L400 215 L400 300 L0 300Z" fill="#7fb8d8"/><g transform="translate(200 214)"><rect x="-22" y="-44" width="44" height="44" fill="#b3412e"/><path d="M-32 -42 L0 -62 L32 -42Z" fill="#5a3a22"/><path d="M-26 -22 L0 -36 L26 -22Z" fill="#5a3a22"/><rect x="-6" y="-14" width="12" height="14" fill="#3a2418"/></g>`+[130,150,260,280].map(x=>`<path d="M${x} 230 q2 -18 0 -30 M${x+5} 232 q4 -16 2 -26" stroke="#6b8e23" stroke-width="2" fill="none"/>`).join('')+boat(250,28)+boat(272,40)],
 hsinchu:['#f6dcb0','#fff6e6',()=>cloud(70,50,1,70)+cloud(290,40,.8,85)+house(130,215,1.1,'#b3412e','#4a3226')+house(165,215,.95,'#a0724e','#4a3226')+house(245,215,1.1,'#b3412e','#4a3226')+house(280,215,.95,'#a0724e','#4a3226')+`<path d="M0 225 L400 225 L400 300 L0 300Z" fill="#8fc1d9"/><path d="M120 236 Q200 170 280 236" stroke="#8b5a3c" stroke-width="8" fill="none"/><path d="M120 236 Q200 182 280 236" stroke="#c9a66b" stroke-width="3" fill="none"/>`+[150,175,225,250].map(x=>`<line x1="${x}" y1="${236-((x-200)**2<900?52:38)}" x2="${x}" y2="236" stroke="#6b4226" stroke-width="2"/>`).join('')+boat(262,30)+[140,260].map(x=>`<ellipse cx="${x}" cy="186" rx="6" ry="8" fill="#ff5a36"><animate attributeName="opacity" values="1;.7;1" dur="2s" repeatCount="indefinite"/></ellipse>`).join('')],
 end:['#ffbf73','#fff6e5',()=>`<circle cx="200" cy="205" r="72" fill="#ffb347"/>`+cloud(60,70,1,60,.85)+cloud(280,50,.8,80,.8)+[0,1,2].map(i=>`<g><path d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#5a3a22" stroke-width="2" fill="none" transform="translate(0 ${60+i*18})"/><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 -30" dur="${14+i*3}s" begin="-${i*4}s" repeatCount="indefinite"/></g>`).join('')+`<path d="M0 222 L80 172 L150 212 L230 162 L310 217 L400 182 L400 300 L0 300Z" fill="#7a5c3c" opacity=".75"/>`+house(145,262,1,'#8b5a3c','#4a3226')+house(258,265,.9,'#8b5a3c','#4a3226')+`<path d="M0 262 Q100 248 200 265 T400 258 L400 300 L0 300Z" fill="#6b8fbf"/>`]};
const GR={open:'#40597a',nantou:'#7fb3d5',kaohsiung:'#8fc1d9',taipei:'#c9a66b',taichung:'#a7c58a',penghu:'#7fb8d8',hsinchu:'#8fc1d9',end:'#6b8fbf'};
const scSVG=k=>{const [a,b,body]=SC[k]||SC.open;return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="stg_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#stg_${k})"/>${body()}</svg>`;};

/* ---------- 結局：全身圖（衣角、腰帶會飄）＋會動的夕陽背景 ---------- */
function fullBody(cid){const head=avatar(cid).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<g transform="translate\(84 80\)">[\s\S]*?<\/text><\/g>/,'');
  const lb=cid==='swallow';
  const sway=(cx,cy,a,dur)=>`<animateTransform attributeName="transform" type="rotate" values="${-a} ${cx} ${cy};${a} ${cx} ${cy};${-a} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
  return `<svg viewBox="20 0 220 360" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="130" cy="352" rx="58" ry="8" fill="rgba(0,0,0,.2)"/>
  ${lb?`<g transform="rotate(-22 170 250)"><rect x="166" y="190" width="7" height="120" rx="2" fill="#4a3226"/><rect x="158" y="188" width="23" height="6" rx="2" fill="#d4a017"/><rect x="167" y="168" width="5" height="22" rx="2" fill="#6b4226"/></g>`:''}
  <path fill="#fff" stroke="#9fb6d6" stroke-width="3"><animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M92 150 Q130 140 168 150 L188 335 Q130 350 72 335Z;M92 150 Q130 140 168 150 L192 333 Q132 352 74 338Z;M92 150 Q130 140 168 150 L188 335 Q130 350 72 335Z"/></path>
  <path d="M130 150 L118 335" stroke="#9fb6d6" stroke-width="2.5"/>
  <path d="M108 150 L130 196 L152 150" fill="none" stroke="#3cb371" stroke-width="5"/>
  <path fill="#9fb6d6"><animate attributeName="d" dur="3.2s" repeatCount="indefinite" values="M72 335 Q130 350 188 335 L190 342 Q130 358 70 342Z;M74 338 Q132 352 192 333 L195 340 Q133 360 73 345Z;M72 335 Q130 350 188 335 L190 342 Q130 358 70 342Z"/></path>
  <ellipse cx="108" cy="347" rx="15" ry="7" fill="#2b2320"/><ellipse cx="152" cy="347" rx="15" ry="7" fill="#2b2320"/>
  <rect x="88" y="214" width="96" height="14" rx="5" fill="#3cb371"/>
  <g><path d="M150 226 l10 34 l-16 -4z" fill="#3cb371"/><path d="M142 226 l-4 30 l-10 -6z" fill="#2e9e5e"/>${sway(146,226,7,2.2)}</g><circle cx="138" cy="221" r="5" fill="#d4a017"/>
  <g><path d="M96 158 Q58 170 46 214 Q60 226 76 214 Q84 188 104 180Z" fill="#fff" stroke="#9fb6d6" stroke-width="3"/><circle cx="54" cy="210" r="9" fill="#ffdcc0"/>
   ${lb?`<g transform="translate(46 172)"><ellipse cx="0" cy="22" rx="16" ry="18" fill="#f0a640"/><circle r="10" fill="#f0a640"/><rect x="-3" y="-15" width="6" height="7" rx="2" fill="#8b4513"/><path d="M-9 8 Q0 13 9 8" stroke="#c0392b" stroke-width="3" fill="none"/><text x="0" y="29" font-size="14" text-anchor="middle" fill="#8b4513" font-weight="bold">酒</text></g>`:''}${sway(100,165,3,3.6)}</g>
  <g><path d="M164 158 Q200 172 206 216 Q192 226 178 216 Q172 190 156 180Z" fill="#fff" stroke="#9fb6d6" stroke-width="3"/><circle cx="199" cy="214" r="9" fill="#ffdcc0"/>
   <g transform="translate(196 222) rotate(18)"><rect x="-7" y="-2" width="14" height="50" rx="3" fill="#fff8dc" stroke="#c9a66b" stroke-width="2"/><rect x="-9" y="-5" width="18" height="6" rx="3" fill="#8b4513"/><rect x="-9" y="45" width="18" height="6" rx="3" fill="#8b4513"/></g>${sway(160,165,3,4)}</g>
  <g transform="translate(62 34) scale(1.36)"><g>${head}<animateTransform attributeName="transform" type="rotate" values="-2 50 80;2 50 80;-2 50 80" dur="4s" repeatCount="indefinite"/></g></g></svg>`;}
SC.end2=['#ff9e6b','#fff3dc',()=>`<defs><radialGradient id="stsun"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="170" r="90" fill="url(#stsun)"/><circle cx="200" cy="175" r="40" fill="#ffe08a"/>`
  +cloud(130,60,1,70,.85)+cloud(270,40,.8,90,.8)+cloud(240,95,.6,60,.7)
  +[0,1,2].map(i=>`<g><path d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#6b3d22" stroke-width="2" fill="none" transform="translate(0 ${70+i*14})"/><animateTransform attributeName="transform" type="translate" from="-40 0" to="440 -30" dur="${16+i*3}s" begin="-${i*5}s" repeatCount="indefinite"/></g>`).join('')
  +`<path d="M0 200 L90 150 L150 190 L210 140 L270 185 L330 150 L400 190 L400 300 L0 300Z" fill="#b06e4f" opacity=".55"/><path d="M0 228 L80 196 L160 226 L240 190 L320 226 L400 205 L400 300 L0 300Z" fill="#8a5a3c" opacity=".75"/>`
  +[130,170,230,268].map((x,i)=>`<g><g transform="translate(${x} 0)"><ellipse rx="5" ry="6.5" fill="#ff6a3d"/><rect x="-3" y="-8" width="6" height="2" fill="#7a3b12"/><circle r="10" fill="#ffb347" opacity=".25"/></g><animateTransform attributeName="transform" type="translate" from="0 240" to="${(i%2?6:-6)} -20" dur="${12+i*2}s" begin="-${i*3}s" repeatCount="indefinite"/></g>`).join('')
  +petals()+`<path d="M0 250 Q100 235 200 252 T400 245 L400 300 L0 300Z" fill="#6b8fbf"/>`
  +[[150,258,16],[210,266,22],[250,256,12]].map(([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="2" rx="1" fill="#fff"><animate attributeName="opacity" values=".1;.8;.1" dur="${2+i}s" repeatCount="indefinite"/></rect>`).join('')+boat(268,30)];
GR.end2='#6b8fbf';
/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.textContent=`
#stOv{position:fixed;inset:0;z-index:99990;display:none;background:#000;font-family:inherit}
#stOv.on{display:block}#stOv .bg{position:absolute;left:0;right:0;top:0;bottom:16vh;overflow:hidden}
#stOv .dlg{position:absolute;left:0;right:0;bottom:3vh;display:flex;flex-direction:column;align-items:center}
#stOv .box{position:relative;width:min(560px,94vw);background:rgba(255,250,238,.95);border:4px solid #c9a66b;border-radius:20px;padding:16px 16px 12px;box-shadow:0 8px 30px rgba(0,0,0,.35);animation:stIn .35s}
#stOv .pt{align-self:center;width:min(560px,94vw);display:flex;align-items:flex-end;gap:8px;margin-bottom:-8px;position:relative;z-index:2}
#stOv .pt .face{width:min(92px,24vw);filter:drop-shadow(0 4px 8px rgba(0,0,0,.35));animation:stBob 2.4s ease-in-out infinite}
#stOv .pt .face svg{width:100%;height:auto;display:block}
#stOv .pt .nm{background:#7a3b12;color:#fff;font-weight:900;border-radius:12px;padding:4px 14px;font-size:17px;margin-bottom:16px;box-shadow:0 2px 6px rgba(0,0,0,.25)}
#stOv .tx{font-size:18px;line-height:1.75;color:#4a2a10;min-height:5.2em}
#stOv .tx b{color:#b3261e}
#stOv .nx{text-align:right;font-size:13px;opacity:.7;margin-top:4px}
#stOv .pg{position:absolute;top:8px;right:14px;font-size:13px;opacity:.6}
#stOv .skip{position:absolute;top:12px;right:12px;z-index:3;background:rgba(255,255,255,.85);border:2px solid #c9a66b;border-radius:12px;padding:4px 12px;font-weight:800;color:#5a3d22}
#stOv .fb{position:absolute;left:0;right:0;margin:0 auto;bottom:calc(3vh + 168px);width:min(160px,38vw);animation:stBob 3s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}#stOv .fb svg{width:100%;height:auto;display:block}
#stOv .ttl{position:absolute;top:8vh;left:0;right:0;text-align:center;font-size:30px;font-weight:900;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.6);animation:stIn .5s}
@keyframes stIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes stBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}

#story .char.has{border-color:#d9a441}
#story .char.lock{filter:grayscale(.85);opacity:.55;cursor:default}
#story .char .stbadge{display:block;margin-top:4px;font-size:12.5px;font-weight:800;border-radius:10px;padding:2px 6px;background:#fff3dc;color:#7a3b12}
#story .char.has .stbadge{background:#e7f6ea;color:#1d6b3f}
#story .char .trophy{position:absolute;top:6px;left:8px;font-size:22px}
#story .book .char:not(.clr){filter:grayscale(1);opacity:.4}
#story .stinfo{list-style:none;padding:0;margin:0;font-size:18px;line-height:1.6}
#story .stinfo li{display:flex;gap:10px;align-items:center;padding:10px 12px;border-bottom:2px dashed #e2cfa6}
#story .stinfo li b.k{min-width:86px;color:#7a3b12}
#story .stinfo .opp{display:flex;gap:8px;flex-wrap:wrap}#story .stinfo .opp span{display:flex;flex-direction:column;align-items:center;font-size:14px;font-weight:800}
#story .stinfo .opp svg{width:52px;height:52px}
#story .stbanner{position:relative;height:150px;border-radius:18px;overflow:hidden;border:4px solid #c9a66b;margin-bottom:10px}
#story .stbanner .t{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:28px;font-weight:900;color:#fff;text-shadow:0 3px 8px rgba(0,0,0,.6)}
.stmp{display:inline-flex;gap:4px;font-size:22px}
.stbag{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.stbag button{border:3px solid #e2cfa6;border-radius:14px;background:#fffaf0;padding:8px;font:inherit;font-weight:800;color:#5a3d22;cursor:pointer;line-height:1.4}
.stbag button.on{border-color:#2e8b57;background:#e7f6ea}
.stbag button small{display:block;font-weight:600;font-size:12.5px;opacity:.8}
.stlate{background:#fffaf0;border:3px solid #e2c98f;border-radius:16px;padding:12px;line-height:1.8;font-size:16px;color:#4a2a10}
.stlate b{color:#b3261e}`;document.head.appendChild(css);
const ov=document.createElement('div');ov.id='stOv';document.body.appendChild(ov);
/* 故事模式用的整頁畫面 */
const pg=document.createElement('section');pg.id='story';pg.className='screen';(document.querySelector('#title')||document.body).parentNode.appendChild(pg);

/* 播放一段劇情：pages=[{t,x}]，點一下換下一頁 */
function scene(pages,{bg='open',cid=null,title='',song=null,full=false}={}){return new Promise(res=>{
  if(song)try{musicPlay(song);}catch(e){}
  let i=0;ov.classList.add('on');ov.style.background=GR[bg]||'#40597a';ov.innerHTML=`<div class="bg">${scSVG(bg)}</div>${title?`<div class="ttl">${title}</div>`:''}${full&&cid?`<div class="fb">${fullBody(cid)}</div>`:''}<button class="skip">略過 ⏭</button><div class="dlg"></div>`;
  const dlg=ov.querySelector('.dlg');
  const draw=()=>{const p=pages[i];dlg.innerHTML=`<div class="pt">${cid&&!full?`<div class="face">${avatar(cid)}</div>`:''}<span class="nm">${p.t}</span></div><div class="box"><span class="pg">${i+1} / ${pages.length}</span><div class="tx">${p.x}</div><div class="nx">${i<pages.length-1?'點一下繼續 ▶':'點一下開始 ▶'}</div></div>`;};
  ov.querySelector('.skip').onclick=e=>{e.stopPropagation();done();};
  const done=()=>{ov.classList.remove('on');ov.onclick=null;document.removeEventListener('keydown',kd,true);res();};
  const nxt=()=>{try{sfx.click&&sfx.click();}catch(e){}if(++i>=pages.length)done();else draw();};
  const kd=e=>{if(['Enter',' ','g','G','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();nxt();}};
  ov.onclick=nxt;document.addEventListener('keydown',kd,true);draw();});}

/* ---------- 加成與錦囊 ---------- */
const RETRY=[null,{m:5000,it:1,sk:0},{m:7000,it:2,sk:0},{m:9000,it:3,sk:1}];
const retryB=n=>RETRY[Math.min(3,n)]||null;
const BAG={money:['💰 盤纏','下一關開場多 3,000 兩'],items:['🎒 行囊','下一關開場多 2 個好道具'],skill:['✨ 才氣','下一關技能次數 +1'],hp:['❤️ 養生','下一關生命值 +5'],luck:['🎲 好運','下一關前 3 回合，每次多走 1 步']};
const goodItems=()=>{const pref=['remote','guwen','milk','shrimp','mushroom'].filter(k=>ITEMS[k]);const rest=Object.keys(ITEMS).filter(k=>!ITEMS[k].target&&!pref.includes(k)&&ITEMS[k].price);return pref.concat(rest).slice(0,10);};
function bonusText(st){const b=retryB(st.retry),a=[];if(b)a.push(`🔁 重來加成：+${b.m.toLocaleString()} 兩、多 ${b.it} 個道具${b.sk?'、技能 +1':''}`);(st.picks||[]).forEach(k=>a.push(BAG[k][0]+'：'+BAG[k][1].replace('下一關','')));return a;}

/* ---------- 開始某一關 ---------- */
function startStage(){const d=ld(),st=d.cur;if(!st)return;const S=STORY[st.cid],g=S.stages[st.stage];
  MODE='mono';QZ=null;try{abortGame&&G&&abortGame();}catch(e){}
  lineup=[{id:st.cid,cpu:false},...g.opp.map(id=>({id,cpu:true}))];
  Object.assign(setup,{map:g.map,size:'s',rounds:g.rounds,diff:g.diff,teams:[0,0,0,0]});
  setup.pq=Object.assign(typeof pqDefault==='function'?pqDefault():{on:1,freq:1,gain:100,lose:0},{on:1});
  startGame();
  const me=G.players.find(p=>!p.cpu);G.story={cid:st.cid,stage:st.stage};
  if(me){const b=retryB(st.retry),gi=goodItems(),give=n=>{for(let k=0;k<n;k++){const it=pick(gi);me.items[it]=Math.min(ITEM_MAX,(me.items[it]||0)+1);}};
    if(b){me.money+=b.m;give(b.it);if(b.sk)me.skill+=1;}
    (st.picks||[]).forEach(k=>{if(k==='money')me.money+=3000;if(k==='items')give(2);if(k==='skill')me.skill+=1;if(k==='hp'){me.hp+=5;me.base.hp+=5;}if(k==='luck')me.luck=3;});
    const bt=bonusText(st);if(bt.length)log('📜 故事加成：'+bt.join('、'));renderAll();}
}
/* 好運：前 3 回合多走 1 步 */
try{const _cs=computeSteps;computeSteps=async function(p){let s=await _cs.apply(this,arguments);if(G&&G.story&&p.luck&&!p.cpu&&G.round<=3&&s>0){s+=1;toast('🎲 好運錦囊：多走 1 步！',1200);}return s;};}catch(e){}

/* ---------- 關卡前：劇情＋整頁關卡資訊 ---------- */
const stName=id=>CHARS.find(c=>c.id===id).name;
function stageIntro(){return new Promise(async res=>{const d=ld(),st=d.cur,S=STORY[st.cid],g=S.stages[st.stage];
  if(!st.seen){await scene(g.pre,{bg:g.map,cid:st.cid,title:g.title,song:S.song});st.seen=1;sv(d);}
  const bt=bonusText(st);
  pg.innerHTML=`<div class="wrap">
   <div class="stbanner">${scSVG(g.map)}<div class="t">📜 ${g.title}</div></div>
   <div style="text-align:center;margin-bottom:6px"><span class="stmp">${[0,1,2,3].map(i=>stampIc(st,i)).join('')}</span></div>
   <div class="sect"><ul class="stinfo">
    <li><b class="k">⭐ 難度</b><span>${DIFFN[g.diff]}</span></li>
    <li><b class="k">⏳ 回合</b><span>${g.rounds} 回合</span></li>
    <li><b class="k">🗺️ 地圖</b><span>${MAPS[g.map].name}</span></li>
    <li><b class="k">👥 對手</b><span class="opp">${g.opp.map(id=>`<span>${avatar(id)}${stName(id)}</span>`).join('')}</span><span style="font-size:14px;opacity:.7">（共 ${g.opp.length+1} 人）</span></li>
    <li><b class="k">🏆 過關</b><span style="color:#b3261e;font-weight:900">總資產第一名</span></li>
    ${bt.length?`<li style="align-items:flex-start"><b class="k">🎒 錦囊</b><span>${bt.join('<br>')}</span></li>`:''}
   </ul></div>
   <div class="bar-btns"><button class="btn big" id="stGo">${st.retry?`🔁 再挑戰（第 ${st.retry+1} 次）`:'▶ 出發！'}</button><button class="btn sec" id="stHome">⏮ 返回標題</button></div></div>`;
  show('story');try{musicPlay(S.song);}catch(e){}
  pg.querySelector('#stGo').onclick=()=>{try{sfx.confirm();}catch(e){}startStage();res();};
  pg.querySelector('#stHome').onclick=()=>{show('title');res();};});}
const stampIc=(st,i)=>{const s=(st.stamps||[])[i];return s==='gold'?'🌟':s==='silver'?'⭐':i===st.stage?'📍':'⚪';};
/* ---------- 一局結束後 ---------- */
async function afterGame(){const d=ld(),st=d.cur;if(!st||!G||!G.story)return;const S=STORY[st.cid];
  const r=G.players.slice().sort((a,b)=>total(b)-total(a)),me=G.players.find(p=>!p.cpu);const win=me&&total(me)>=total(r[0]);
  await new Promise(r=>setTimeout(r,1400));
  if(win){st.stamps=st.stamps||[];st.stamps[st.stage]=st.retry?'silver':'gold';st.retry=0;st.picks=[];st.seen=0;st.stage++;sv(d);
    if(st.stage>=S.stages.length){await finish();return;}
    const n=st.stage===S.stages.length-1?2:1,opts=shuffle(Object.keys(BAG)).slice(0,3);
    const chosen=await pickBag(opts,n,st.stamps[st.stage-1]);st.picks=chosen;sv(d);
    await stageIntro();}
  else{st.retry=(st.retry||0)+1;sv(d);const b=retryB(st.retry);
    const v=await modal({local:true,title:'💪 再接再厲！',html:`<div style="text-align:center;line-height:1.8">這一關要拿<b>第一名</b>才能過關。<br>${me?`你這局是第 ${r.indexOf(me)+1} 名`:''}<div style="background:#fff3dc;border-radius:12px;padding:8px;margin-top:8px">重來加成（第 ${st.retry} 次）：<br><b>+${b.m.toLocaleString()} 兩</b>、多 <b>${b.it}</b> 個道具${b.sk?'、技能 <b>+1</b>':''}${st.retry>=3?'<br><small>（已經是最高加成）</small>':''}</div></div>`,
      buttons:[{t:'🔁 再挑戰',v:'go'},{t:'🏠 先回標題',v:'home',cls:'sec'}]});
    if(v==='go'){closeModal();startStage();}else{closeModal();show('title');}}}
function pickBag(opts,n,stamp){return new Promise(async res=>{const sel=new Set();
  const html=()=>`<div style="text-align:center;margin-bottom:8px">🎉 過關！得到 ${stamp==='gold'?'🌟 金色文星印章（一次就過關）':'⭐ 文星印章'}<br>從錦囊裡選 <b>${n}</b> 個，帶進下一關：</div><div class="stbag">${opts.map(k=>`<button data-b="${k}" class="${sel.has(k)?'on':''}">${BAG[k][0]}<small>${BAG[k][1]}</small></button>`).join('')}</div>`;
  const p=modal({local:true,title:'🎁 選一個錦囊',html:html(),buttons:[{t:'✅ 決定',v:'ok'}]});
  const box=document.querySelector('#mbox');const h=e=>{const b=e.target.closest('[data-b]');if(!b)return;e.stopPropagation();const k=b.dataset.b;if(sel.has(k))sel.delete(k);else{if(sel.size>=n)sel.delete([...sel][0]);sel.add(k);}box.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('on',sel.has(x.dataset.b)));};
  box&&box.addEventListener('click',h,true);
  await p;box&&box.removeEventListener('click',h,true);if(!sel.size)opts.slice(0,n).forEach(k=>sel.add(k));res([...sel]);});}
async function finish(){const d=ld(),st=d.cur,S=STORY[st.cid];closeModal();
  await scene(S.ending,{bg:'end2',cid:st.cid,title:`🏆 結局<div style="margin-top:6px"><span style="background:rgba(255,255,255,.85);border-radius:12px;padding:2px 12px;font-size:20px;text-shadow:none">${(st.stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')}</span></div>`,song:'champ',full:true});
  d.done=d.done||{};d.done[st.cid]={stamps:st.stamps,ts:Date.now()};d.cur=null;sv(d);
  await lateCard(st.cid,st.stamps);book();}
function lateCard(cid,stamps){const S=STORY[cid],c=CHARS.find(x=>x.id===cid);
  return modal({local:true,cls:'wide',title:`🌟 ${S.late.t}`,html:`<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div style="width:84px;flex:none">${avatar(cid)}</div><div><div style="font-size:20px;font-weight:900;color:#7a3b12">${c.name}・${c.ttl}</div><div class="stmp">${(stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')}</div></div></div><div class="stlate">${S.late.x.map(p=>`<p style="margin:4px 0">${p}</p>`).join('')}</div>`,buttons:[{t:'📜 收進人物圖鑑',v:1}]});}

/* ---------- 選角色（整頁）、圖鑑（整頁） ---------- */
const storyChars=()=>CHARS.filter(c=>!c.hidden||(typeof UNLOCK==='object'&&UNLOCK[c.hidden]));
const stCard=(c,extra,cls)=>`<div class="char ${cls}" data-sc="${c.id}">${extra||''}${avatar(c.id)}<div class="cname">${c.name}</div><div class="cttl">${c.ttl||''}</div><div class="cst">🎲1-${c.move}<br>❤️${c.hp} ✨${c.skill}<br>💰${fmt(c.money)}</div><span class="csk">${SKILLS[c.sk].icon} ${SKILLS[c.sk].name}</span>`;
function openStory(){const d=ld();MODE='mono';
  pg.innerHTML=`<div class="wrap"><div class="logo"><h1 style="font-size:36px">📜 單人故事模式</h1><div class="sub">選一位文學家，走完四站旅程（易 2 人 → 普 3 人 → 普 4 人 → 難 3 人），每站都要拿<b>第一名</b>才能前進</div></div>
   <div class="sect"><h2>👤 選擇人物 <small>金框＝有故事可以玩</small></h2><div class="chargrid">${storyChars().map(c=>{const has=!!STORY[c.id],dn=d.done&&d.done[c.id],cur=d.cur&&d.cur.cid===c.id;
     return stCard(c,dn?'<span class="trophy">🏆</span>':'',has?'has':'lock')+`<span class="stbadge">${has?(cur?`📍 進行到第 ${d.cur.stage+1} 站`:dn?'🏆 已全破・可重玩':'▶ 可以開始'):'🔒 故事製作中'}</span></div>`;}).join('')}</div></div>
   <div class="sect"><h2>🔐 暗號</h2><div class="code"><input id="stCode" maxlength="4" inputmode="text" placeholder="____"><button class="btn sec" id="stCodeBtn">輸入</button><span class="hint">輸入 4 位數字暗號，也許會有驚喜…</span></div></div>
   <div class="bar-btns"><button class="btn" id="stBook">📖 人物圖鑑</button><button class="btn sec" id="stBack">⏮ 返回標題</button></div></div>`;
  show('story');
  pg.querySelectorAll('.char.has').forEach(el=>el.onclick=()=>{try{sfx.click();}catch(e){}beginStory(el.dataset.sc);});
  pg.querySelectorAll('.char.lock').forEach(el=>el.onclick=()=>toast('🔒 這位人物的故事還在製作中'));
  const cd=()=>{const v=pg.querySelector('#stCode').value;const ci=document.querySelector('#codeChar');if(!ci)return;ci.value=v;try{codeChar();}catch(e){}openStory();};
  pg.querySelector('#stCodeBtn').onclick=cd;pg.querySelector('#stCode').addEventListener('keydown',e=>{if(e.key==='Enter')cd();});
  pg.querySelector('#stBook').onclick=book;pg.querySelector('#stBack').onclick=()=>show('title');}
function book(){const d=ld();
  pg.innerHTML=`<div class="wrap book"><div class="logo"><h1 style="font-size:36px">📖 人物圖鑑</h1><div class="sub">完成故事模式的人物會亮起來，點一下看他的晚年介紹</div></div>
   <div class="sect"><div class="chargrid">${storyChars().map(c=>{const dn=d.done&&d.done[c.id]&&STORY[c.id];return stCard(c,dn?'<span class="trophy">🏆</span>':'',dn?'clr has':'')+`<span class="stbadge">${dn?(d.done[c.id].stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join(''):'尚未完成'}</span></div>`;}).join('')}</div></div>
   <div class="bar-btns"><button class="btn sec" id="stBack2">⏮ 返回故事模式</button></div></div>`;
  show('story');
  pg.querySelectorAll('.char').forEach(el=>el.onclick=()=>{const k=el.dataset.sc;if(d.done&&d.done[k]&&STORY[k])lateCard(k,d.done[k].stamps);else encyCard(k);});
  pg.querySelector('#stBack2').onclick=openStory;}
async function beginStory(cid){const d=ld();
  if(d.cur&&d.cur.cid===cid){const v=await modal({local:true,title:'📜 繼續故事？',html:`<div style="text-align:center">${stName(cid)}的旅程進行到第 ${d.cur.stage+1} 站。</div>`,buttons:[{t:'▶ 繼續',v:'c'},{t:'🔄 從頭開始',v:'n',cls:'sec'}]});
    if(v==='c'){closeModal();return stageIntro();}}
  else if(d.cur){const v=await modal({local:true,title:'📜 換角色？',html:`<div style="text-align:center">目前 ${stName(d.cur.cid)} 的故事還沒走完，換角色會從頭開始新的故事。</div>`,buttons:[{t:'換成新角色',v:'y'},{t:'取消',v:'n',cls:'sec'}]});if(v!=='y')return;}
  closeModal();d.cur={cid,stage:0,retry:0,picks:[],stamps:[],seen:0};sv(d);const S=STORY[cid];
  await scene(S.intro,{bg:'open',cid,title:'📜 '+stName(cid),song:S.song});
  await stageIntro();}

/* ---------- 📚 人物圖鑑（獨立模式）：介紹、著名作品（常考）、小趣聞 ---------- */
const ENCY={
 dad:{w:[['〈春望〉','「國破山河在，城春草木深」，寫安史之亂後長安的殘破'],['〈月夜憶舍弟〉','「露從今夜白，月是故鄉明」，思念弟弟'],['〈茅屋為秋風所破歌〉','「安得廣廈千萬間，大庇天下寒士俱歡顏」'],['〈聞官軍收河南河北〉','聽到勝利消息，歡喜得「漫卷詩書喜欲狂」']],k:['詩聖','詩史','現實主義','沉鬱頓挫'],f:['和李白是好朋友，寫了十多首詩想念李白。','「讀書破萬卷，下筆如有神」就是他說的。','他在成都住過的草堂，現在是有名的「杜甫草堂」。']},
 mom:{w:[['〈如夢令〉','「昨夜雨疏風驟」「知否？知否？應是綠肥紅瘦」'],['〈聲聲慢〉','開頭「尋尋覓覓，冷冷清清」連用疊字'],['〈醉花陰〉','「莫道不消魂，簾捲西風，人比黃花瘦」'],['〈夏日絕句〉','「生當作人傑，死亦為鬼雄」，女詞人也有豪氣']],k:['婉約派','易安居士','《漱玉詞》'],f:['和丈夫趙明誠一起收藏古物、碑帖，是一對愛讀書的夫妻。','兩人喝茶時比賽誰記得哪句話在哪本書第幾頁，留下「賭書潑茶」的趣事。','父親李格非也是有名的文學家。']},
 bro:{w:[['〈山居秋暝〉','「明月松間照，清泉石上流」'],['〈九月九日憶山東兄弟〉','「獨在異鄉為異客，每逢佳節倍思親」'],['〈送元二使安西〉','「勸君更盡一杯酒，西出陽關無故人」'],['〈鹿柴〉〈竹里館〉','短短二十字，寫出山林的寧靜']],k:['詩佛','山水田園詩','詩中有畫，畫中有詩（蘇軾評）'],f:['不只會寫詩，還精通音樂和繪畫。','他信佛，字「摩詰」就是從佛經裡的維摩詰居士來的。','他的山水畫影響很大，被後人推為文人畫的始祖。']},
 kid:{w:[['〈記承天夜遊〉','國中課文，「何夜無月？何處無竹柏？但少閒人如吾兩人者耳」'],['〈水調歌頭〉','「但願人長久，千里共嬋娟」，中秋想念弟弟蘇轍'],['〈念奴嬌・赤壁懷古〉','「大江東去，浪淘盡，千古風流人物」'],['〈題西林壁〉','「不識廬山真面目，只緣身在此山中」']],k:['唐宋古文八大家','豪放派','三蘇（父蘇洵、弟蘇轍）'],f:['超級美食家，「東坡肉」據說跟他有關。','和弟弟蘇轍感情非常好，常常寫詩給對方。','在杭州當官時修築了湖上的長堤，就是今天西湖的「蘇堤」。']},
 swallow:{w:[['〈靜夜思〉','「舉頭望明月，低頭思故鄉」'],['〈早發白帝城〉','「朝辭白帝彩雲間，千里江陵一日還」'],['〈黃鶴樓送孟浩然之廣陵〉','「故人西辭黃鶴樓，煙花三月下揚州」'],['〈贈汪倫〉','「桃花潭水深千尺，不及汪倫送我情」']],k:['詩仙','浪漫主義','與杜甫並稱「李杜」'],f:['相傳小時候看到老婆婆把鐵棒磨成針，從此用功讀書。','賀知章讀了他的詩，稱讚他是「謫仙人」。','非常愛喝酒，很多名作都是喝酒時寫的。']},
 gorilla:{w:[['〈桃花源記〉','漁人誤入與世隔絕的桃花源，成語「世外桃源」由此而來'],['〈五柳先生傳〉','替自己寫的傳記，「好讀書，不求甚解」'],['〈飲酒〉','「采菊東籬下，悠然見南山」'],['〈歸去來辭〉','辭官回鄉的心情']],k:['田園詩人之宗','不為五斗米折腰','五柳先生'],f:['家門前種了五棵柳樹，所以自號「五柳先生」。','非常喜歡菊花，後人常說菊花是陶淵明的花。','「不求甚解」原本是說讀書重在會意，不是不認真喔！']},
 fish:{w:[['〈賦得古原草送別〉','「野火燒不盡，春風吹又生」'],['〈琵琶行〉','「同是天涯淪落人，相逢何必曾相識」'],['〈賣炭翁〉','寫賣炭老人的辛苦，關心百姓'],['〈憶江南〉','「江南好，風景舊曾諳」']],k:['新樂府運動','「文章合為時而著，歌詩合為事而作」','與元稹並稱「元白」'],f:['相傳寫完詩會念給老婆婆聽，聽得懂才定稿。','年輕時去長安拜見顧況，顧況開玩笑說「長安米貴，居大不易」，讀了他的詩又改口稱讚。','杭州西湖的「白堤」跟他的名字連在一起。']},
 pig:{w:[['《論語》','弟子記錄孔子言行的書，四書之一'],['「學而時習之，不亦說乎」','學了常常複習，是件快樂的事'],['「溫故而知新，可以為師矣」','複習舊知識能得到新體會'],['「己所不欲，勿施於人」','自己不想要的，不要加在別人身上']],k:['儒家創始人','至聖先師','有教無類、因材施教','仁、禮'],f:['相傳弟子三千人，其中特別傑出的有七十二位。','曾經帶著學生周遊列國十幾年。','聽到好音樂〈韶〉，陶醉得「三月不知肉味」。','台灣的教師節（9 月 28 日）就是孔子的生日。']},
 shrimp:{w:[['〈出師表〉','「鞠躬盡瘁，死而後已」，表達對國家的忠心'],['〈誡子書〉','「非淡泊無以明志，非寧靜無以致遠」']],k:['三顧茅廬','隆中對','臥龍'],f:['劉備親自拜訪三次才請到他，就是「三顧茅廬」。','「草船借箭」「空城計」是小說《三國演義》裡的精彩故事。','傳說「木牛流馬」是他設計來運糧食的工具。']},
 lion:{w:[['〈蘭亭集序〉','「天下第一行書」，記錄朋友在蘭亭聚會'],['〈快雪時晴帖〉','珍藏在臺北國立故宮博物院']],k:['書聖','行書','入木三分'],f:['非常愛鵝，曾經寫字跟人換鵝。','寫字筆力很深，字跡滲進木頭三分，成語「入木三分」就是這樣來的。','成語「東床快婿」說的就是他。']},
 bro2:{w:[['〈離騷〉','中國最長的抒情詩之一，「路漫漫其修遠兮，吾將上下而求索」'],['〈橘頌〉','借讚美橘樹表達堅定的志向'],['〈九歌〉','祭神的樂歌，想像力豐富']],k:['《楚辭》','浪漫主義','愛國詩人'],f:['端午節划龍舟、吃粽子的習俗，就是為了紀念他。','他用很多香草美人來比喻品德高尚的人。','〈天問〉一口氣問了一百七十多個問題，問天地、問歷史。']},
 kid2:{w:[['〈師說〉','「師者，所以傳道、受業、解惑也」'],['〈雜說四〉','「世有伯樂，然後有千里馬」'],['〈祭十二郎文〉','懷念姪子，被稱為祭文中的千古絕調']],k:['唐宋古文八大家之首','古文運動','與柳宗元並稱「韓柳」'],f:['成語「推敲」的故事裡，賈島騎驢撞上的大官就是韓愈。','蘇軾稱讚他「文起八代之衰」。','他一生大力提倡讀書和尊師重道。']},
 tli:{w:[],k:['隱藏角色'],f:['在人物選單輸入暗號才會出現的神祕老師。','戴著眼鏡、側分長髮，是很現代的造型。']},
 tchen:{w:[],k:['隱藏角色'],f:['在人物選單輸入暗號才會出現的神祕老師。','留著一頭長髮，不戴眼鏡。']},
 colum:{w:[['1492 年的航行','橫越大西洋，抵達美洲附近的島嶼']],k:['航海家','大航海時代'],f:['他一直以為自己到了亞洲的印度，所以把當地人叫做「印第安人」。','相傳有人說航海很容易，他就請大家把雞蛋立起來，自己輕輕敲破蛋殼一端立好——「哥倫布立蛋」。']},
 arist:{w:[['《詩學》','討論詩和戲劇的經典'],['《倫理學》《政治學》','談怎樣做一個好人、怎樣治理國家']],k:['古希臘哲學家','柏拉圖的學生','亞歷山大大帝的老師'],f:['喜歡一邊散步一邊上課，他的學派被稱為「逍遙學派」。','據說說過「吾愛吾師，吾更愛真理」。']},
 caesar:{w:[['《高盧戰記》','親自記錄自己的征戰經過']],k:['古羅馬政治家、軍事家','「我來，我見，我征服」'],f:['英文的七月 July，就是用他的名字命名的。','他推行的曆法叫「儒略曆」，是今天曆法的前身。']},
 ikkyu:{w:[['詩和書法','留下許多詩作與墨寶']],k:['日本室町時代禪僧','一休宗純'],f:['卡通《聰明的一休》就是以他為主角。','有名的機智故事：看到「此橋不能過」，他就從橋的正中間走過去——因為不走「橋端（橋邊）」。']},
 basho:{w:[['「古池や　蛙飛びこむ　水の音」','古老的池塘，青蛙跳進水裡的聲音'],['《奧之細道》','一邊旅行一邊寫的俳句遊記']],k:['日本江戶時代','俳聖','俳句'],f:['俳句只有 5、7、5 三句十七個音，是世界上最短的詩之一。','筆名「芭蕉」，來自他住處門前種的芭蕉樹。']},
 shadow:{w:[['〈逍遙遊〉','大鵬鳥「水擊三千里，摶扶搖而上者九萬里」'],['〈秋水〉','「井底之蛙」的寓言出自這裡'],['〈養生主〉','「庖丁解牛」，熟能生巧、順其自然']],k:['道家','與老子並稱「老莊」','寓言'],f:['「莊周夢蝶」：夢見自己變成蝴蝶，醒來分不清是自己夢到蝴蝶，還是蝴蝶夢到自己。','和好朋友惠施在橋上辯論：「子非魚，安知魚之樂？」','他的文章充滿想像力，很多成語都出自《莊子》。']}};
async function replay(cid,v){const S=STORY[cid],nm=stName(cid);
  if(v==='rp_open')await scene(S.intro,{bg:'open',cid,title:'📜 '+nm,song:S.song});
  else if(v==='rp_end')await scene(S.ending,{bg:'end2',cid,title:'🏆 結局',song:'champ',full:true});
  else{const g=S.stages[+v.slice(2)];await scene(g.pre,{bg:g.map,cid,title:g.title,song:S.song});}
  try{musicPlay('home');}catch(e){}}
async function encyCard(cid){for(;;){const v=await encyModal(cid);if(v&&String(v).startsWith('rp')){await replay(cid,String(v));continue;}return v;}}
function encyModal(cid){const c=CHARS.find(x=>x.id===cid),E=ENCY[cid]||{w:[],k:[],f:[]},d=ld(),dn=d.done&&d.done[cid]&&STORY[cid];
  const rbtn=(v,t)=>`<button class="btn sec" data-v="${v}" style="width:100%;text-align:left;font-size:15px;padding:8px 14px;margin:0">${t}<span style="float:right;opacity:.6">▶</span></button>`;
  const NUM=['一','二','三','四'];
  return modal({local:true,cls:'wide',title:`📚 ${c.name}`,html:`<div style="display:flex;gap:12px;align-items:center;margin-bottom:8px"><div style="width:86px;flex:none">${avatar(cid)}</div><div><div style="font-size:21px;font-weight:900;color:#7a3b12">${c.name}<small style="font-size:14px;margin-left:6px">${c.ttl||''}</small></div><div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${E.k.map(k=>`<span style="background:#fff3dc;border:2px solid #e2c27a;border-radius:10px;padding:0 8px;font-size:13px;font-weight:800;color:#7a3b12">${k}</span>`).join('')}</div></div></div>
   <div class="stlate" style="max-height:56vh;overflow:auto">
    <div style="font-weight:900;color:#7a3b12">👤 人物介紹</div><p style="margin:2px 0 8px">${c.intro||''}</p>
    ${E.w.length?`<div style="font-weight:900;color:#7a3b12">📜 著名作品 <small style="color:#b3261e">（常考）</small></div><ul style="margin:2px 0 8px;padding-left:20px">${E.w.map(([t,x])=>`<li><b>${t}</b>：${x}</li>`).join('')}</ul>`:''}
    <div style="font-weight:900;color:#7a3b12">💡 小趣聞</div><ul style="margin:2px 0 8px;padding-left:20px">${E.f.map(x=>`<li>${x}</li>`).join('')}</ul>
    ${dn?`<div style="font-weight:900;color:#7a3b12">🌟 ${STORY[cid].late.t} <small>（故事模式全破解鎖）</small></div>${STORY[cid].late.x.map(p=>`<p style="margin:2px 0">${p}</p>`).join('')}
     <div style="font-weight:900;color:#7a3b12;margin-top:10px">🎬 回顧劇情 <small style="font-weight:600">（點一下重看）</small></div>
     <div style="display:flex;flex-direction:column;gap:6px;margin-top:4px">${rbtn('rp_open','🎬 開場・人物介紹')}${STORY[cid].stages.map((g,i)=>rbtn('rp'+i,`📖 故事${NUM[i]}・${MAPS[g.map].name}`)).join('')}${rbtn('rp_end','🏆 結局')}</div>`:STORY[cid]?`<div style="opacity:.6;font-size:14px">🔒 完成故事模式，就能看到「晚年介紹」和劇情回顧</div>`:''}
   </div>`,buttons:[{t:'關閉',v:1}]});}
function encyPage(){const d=ld();MODE='mono';
  pg.innerHTML=`<div class="wrap"><div class="logo"><h1 style="font-size:36px">📚 人物圖鑑</h1><div class="sub">點人物看介紹、著名作品（常考）和小趣聞；故事模式全破的人物會掛上 🏆，還能看晚年介紹</div></div>
   <div class="sect"><div class="chargrid">${storyChars().map(c=>{const dn=d.done&&d.done[c.id]&&STORY[c.id];return stCard(c,dn?'<span class="trophy">🏆</span>':'','has')+`<span class="stbadge">${dn?(d.done[c.id].stamps||[]).map(s=>s==='gold'?'🌟':'⭐').join('')+' 已全破':'📖 點我看介紹'}</span></div>`;}).join('')}</div>
   ${CHARS.some(c=>c.hidden&&!(typeof UNLOCK==='object'&&UNLOCK[c.hidden]))?'<div style="text-align:center;font-size:13px;opacity:.65;margin-top:6px">還有隱藏人物，在人物選單輸入暗號就會出現…</div>':''}</div>
   <div class="bar-btns"><button class="btn sec" id="stBack3">⏮ 返回標題</button></div></div>`;
  show('story');pg.querySelectorAll('.char').forEach(el=>el.onclick=()=>{try{sfx.click();}catch(e){}encyCard(el.dataset.sc);});
  pg.querySelector('#stBack3').onclick=()=>show('title');}
/* ---------- 接上遊戲 ---------- */
try{const _sr=showResults;showResults=function(){const r=_sr.apply(this,arguments);if(G&&G.story)setTimeout(afterGame,50);return r;};}catch(e){}
/* 標題畫面：故事模式放第一個；單人模式加註「單人」 */
function addBtn(){const mo=document.querySelector('#title .tt-mode[data-mode="mono"]');if(!mo)return;const P=mo.parentNode;let b=document.querySelector('#ttStory');
  if(!b){b=document.createElement('button');b.className='tt-mode';b.id='ttStory';b.innerHTML='<span class="tt-ic">📜</span> 單人<span class="tt-j">故</span>事模式';
    b.onclick=e=>{e.stopPropagation();try{if(NET&&NET.role){toast('故事模式是單人遊玩，請先離開連線');return;}}catch(_){}try{sfx.confirm();}catch(_){}openStory();};}
  if(P.firstElementChild!==b)P.insertBefore(b,P.firstElementChild);
  let e2=document.querySelector('#ttEncy');if(!e2){e2=document.createElement('button');e2.className='tt-mode';e2.id='ttEncy';e2.innerHTML='<span class="tt-ic">📚</span> 人物<span class="tt-j">圖</span>鑑';e2.onclick=e=>{e.stopPropagation();try{sfx.confirm();}catch(_){}encyPage();};}
  const cont=[...P.children].find(x=>/繼續/.test(x.textContent));if(e2.nextElementSibling!==cont||e2.parentNode!==P){if(cont)P.insertBefore(e2,cont);else P.appendChild(e2);}
  P.querySelectorAll('.tt-mode').forEach(x=>{if(x.id!=='ttStory'&&/修/.test(x.textContent)&&!/單人/.test(x.textContent)){const ic=x.querySelector('.tt-ic');if(ic){ic.insertAdjacentText('afterend',' 單人');const n=ic.nextSibling&&ic.nextSibling.nextSibling;if(n&&n.nodeType===3)n.textContent=n.textContent.replace(/^\s+/,'');}else x.textContent=x.textContent.replace('自修','單人自修');}});}
addBtn();[300,800,2000,4000].forEach(t=>setTimeout(addBtn,t));
window.STORYMODE={open:openStory,data:STORY};
})();
