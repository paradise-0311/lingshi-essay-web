window.essayBoot.put("express",function(){
// 只给正在阅读的原句和示范提供断词提示。原文、检索和复制均不含排版字符。
window.essayFlow = (()=>{
 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'word'}):null;
 const observed=new WeakMap();
 const prose='.plainLine,.originalBlock p,.modelText,.wordPlain,.wordHint>span:last-child,.lessonNote,.distinction>span,.readingNote,.wordWhy:not(.wordHint)';
 function prepare(el){
  const text=el.textContent;
  const parts=[];
  function add(start,end,kind){
   if(parts.some(p=>p.start<end&&p.end>start))return;
   parts.push({start,end,kind});
  }
  const close=text.match(/(?:“[^“”\n]{1,4}”|‘[^‘’\n]{1,4}’)[一-鿿][。！？]*$/u);
  if(close)add(close.index,text.length,'tail');
  for(const m of text.matchAll(/“[^“”\n]{1,4}”|‘[^‘’\n]{1,4}’|……|——/gu))add(m.index,m.index+m[0].length,'quote');
  // 只保护最后两个实字。长句尾不能当成一个不可分割的词组。
  const end=text.match(/[\u3400-\u9fff]{2}[。？！…；”’」）】》]*$/u);
  if(end)add(end.index,text.length,'tail');
  if(segmenter)for(const {index,segment} of segmenter.segment(text)){
   if(!/^[\u3400-\u9fff]{2}$/u.test(segment))continue;
   const next=index+2;
   add(index,text[next]==='的'?next+1:next,'word');
  }
  // 逐段保留原有的 mark 高亮。倒序操作使左侧的文本位置不变。
  const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
  let pos=0;
  while(walk.nextNode()){
   const node=walk.currentNode;
   if(node.length)nodes.push({node,start:pos,end:pos+node.length});
   pos+=node.length;
  }
  for(const part of parts.sort((a,b)=>b.start-a.start)){
   const a=nodes.find(n=>n.end>part.start),b=nodes.find(n=>n.end>=part.end);
   const range=document.createRange();
   range.setStart(a.node,part.start-a.start);range.setEnd(b.node,part.end-b.start);
   const group=document.createElement('span');
   group.className='flow-'+part.kind;
   group.append(range.extractContents());range.insertNode(group);
  }
 }
 // 每批先测浏览器自然行数，只有在不多占一行的前提下才尝试保词。
 // 容器宽度变化后重新评估，窄屏优先保证句尾和短引语。
 function fit(items){
  for(const el of items)el.removeAttribute('data-flow');
  let pending=[];
  for(const el of items){
   const height=el.getBoundingClientRect().height;
   const line=parseFloat(getComputedStyle(el).lineHeight);
   if(height>line*1.5)pending.push({el,height,line});
  }
  for(const {el} of pending)if(!el.querySelector('.flow-word,.flow-tail,.flow-quote'))prepare(el);
  for(const level of ['word','compact','quote','tail']){
   if(!pending.length)return;
   for(const {el} of pending)el.dataset.flow=level;
   pending=pending.filter(({el,height,line})=>el.getBoundingClientRect().height>height+line*.5||el.scrollWidth>el.clientWidth+1);
  }
  for(const {el} of pending){
   el.removeAttribute('data-flow');
   // 某些字体下，内联标签本身也会影响标点挤压。无合适方案时彻底恢复原排版。
   for(const group of el.querySelectorAll('.flow-word,.flow-quote,.flow-tail'))group.replaceWith(...group.childNodes);
   el.normalize();
  }
 }
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
  const batch=[];
  for(const {target,contentRect} of entries){
   const width=contentRect.width;
   if(!target.isConnected||!width||observed.get(target)===width)continue;
   observed.set(target,width);batch.push(target);
  }
  if(batch.length)requestAnimationFrame(()=>fit(batch.filter(el=>el.isConnected)));
 }):null;
 return function flow(root){
  if(!resize)return;
  for(const el of root.querySelectorAll(prose)){
   if(observed.has(el)||el.querySelector('.lineNote'))continue;
   observed.set(el,0);resize.observe(el);
  }
 };
})();

window.EXPRESSION_DATA={"categories":["动作描写","神态描写","外貌描写","语言描写","心理描写","景物描写","感官描写","叙事抒情"],"basealias":{"拿":["拿着","拿起","取"],"放":["放下","放好","放进"],"看":["看着","看见","看了","目光","眼神","望"],"笑":["笑了","微笑","笑容","笑起来"],"哭":["哭了","哭泣","眼泪","流泪"],"头发":["发型","白发","头发白","头发乱"],"手":["手掌","双手","手指","手很粗"],"说":["说话","说了","讲","告诉","说道"],"喊":["叫","大喊","喊叫","大声喊"],"紧张":["很紧张","忐忑","不安","慌张","心慌"],"高兴":["开心","快乐","很高兴","很开心","喜悦","激动"],"难过":["伤心","悲伤","很难过","很伤心","失落","委屈"],"风":["吹","风吹","风大","刮风","微风"],"雨":["下雨","雨点","雨大","小雨","雨停了","大雨"],"香":["很香","香味","花香","气味","香气"],"安静":["很安静","静","寂静","鸦雀无声"],"时间快":["时间过得快","时间过得很快","时光","很快","转眼","时间"],"舍不得":["不舍","留恋","依依不舍","惜别","不想走"],"给":["交给","递给","给他"],"打开":["打开了","开","启"],"找":["寻找","找东西"],"回头":["回头看","回过头"],"吃":["吃饭","吃东西"],"做饭":["做菜","炒菜","烧饭"],"写字":["写","写作业","落笔"],"站":["站着","站起来","站立"],"坐":["坐下","坐着"],"拉":["拉着","拉住"],"推":["推开","推着"],"抬":["抬起","举起","提起"],"追":["追赶","追上"],"爬":["爬上","爬山"],"摔倒":["跌倒","摔跤","摔"],"脸红":["红了脸","脸发热"],"皱眉":["眉毛","皱起眉头"],"眼睛亮":["眼睛发亮","眼前一亮"],"发呆":["愣住","出神","发愣"],"低头":["低下头"],"点头":["答应","点点头"],"摇头":["摇了摇头"],"穿着":["衣服","穿","衣着"],"瘦":["很瘦","瘦了"],"高":["高个子","长高","个子高"],"背影":["身影","背"],"皱纹":["长皱纹","苍老","老了"],"问":["问道","提问","询问"],"回答":["答","回应","答道"],"提醒":["提示","叮嘱"],"安慰":["安抚","劝我"],"鼓励":["加油","鼓舞"],"没说话":["不说话","沉默","没理我"],"声音哑":["沙哑","嗓子哑"],"害怕":["很害怕","不敢","怕","后怕"],"着急":["焦急","急","急忙"],"盼望":["盼着","期待","盼"],"生气":["愤怒","火大","发火"],"犹豫":["拿不定主意","纠结","踌躇"],"后悔":["懊悔","自责"],"担心":["担忧","牵挂","担心我"],"感动":["很感动","感激","谢谢"],"松了口气":["放心","轻松","如释重负"],"天亮":["天刚亮","清晨","早晨","日出"],"天黑":["天黑了","傍晚","黄昏","日落"],"阳光":["太阳","光","晒","夕阳"],"月光":["月亮","月色","夜晚"],"下雪":["雪","雪花","积雪"],"花开":["花开了","开花","花朵"],"绿":["很绿","绿色","新叶","发芽"],"水":["河水","湖水","水滴","水面","溪水"],"鸟飞":["飞","小鸟飞","鸟儿"],"旧":["很旧","破旧","旧了","老物件"],"热闹":["人多","拥挤","好热闹"],"吵":["很吵","嘈杂","吵闹"],"声音":["听见","响","很响","有节奏"],"冷":["很冷","寒冷","冻"],"热":["很热","天热","暖和"],"软":["很软","柔软"],"累":["很累","疲惫","喘不过气"],"疼":["痛","很疼","酸痛"],"甜":["很甜","甜味","回味"],"好吃":["味道好","美味","香脆"],"困":["很困","想睡觉","睡着了"],"等":["等我","等待","在等"],"陪":["陪着我","陪伴","一起"],"关心":["关心我","照顾","爱我"],"帮忙":["帮助","帮我"],"想家":["思念","想念","家乡","故乡"],"回忆":["想起","想起以前","怀念","以前"],"送别":["告别","分别","离开"],"误会":["误解","冤枉"],"和好":["原谅","道歉"],"坚持":["努力","不放弃","认真"],"进步":["越来越好","学会了","终于会了"],"长大":["我长大了","成长","懂事"],"难忘":["忘不了","记得","印象深刻"],"明白":["我明白了","领悟","懂了","道理"],"雾":["有雾","起雾","大雾","山雾","雾里","雾中"],"云":["云朵","云彩","白云","云层","天上的云"],"伸手":["收手","收回手","缩回手","把手收回来","伸出手","伸手去拿"]},"readings":{"走":{"ids":["Y31","N089","M15","T009","V0000","JX01","MP008","R328W25"],"exercise":"同样是走得慢，一个人在想心事，一个人腿脚不便。试试分别用“踱”和“挪”写一句。","note":""},"跑":{"ids":["A1","V0080","S14","JX02","R327S04"],"exercise":"写一个人慢跑和冲刺时的样子。只写脚步和呼吸，能让人听出区别吗？","note":""},"跳":{"ids":["N101","JX03"],"exercise":"同样是跳起来，接到好消息和去够高处的球，手上各有什么动作？","note":""},"打":{"ids":["A6","J5","A7","A4","A3","A9","JX04","JX04b"],"exercise":"先用两句话写打鼓，一句让人听出轻重，一句让人听出快慢。再试试写打球时的手腕。","note":""},"拿":{"ids":["T022","J9","N105","M47","S06","JX05"],"exercise":"一手提着书包，一手拿着薄薄的纸。两只手分别怎样用力？","note":""},"放":{"ids":["Y35","A11","A10","JX06","JX07"],"exercise":"同一本作业本，得了满分和挨了批评之后，你会怎样把它放到桌上？","note":""},"给":{"ids":["A13","T006","A12","U87","R328W01"],"exercise":"选一件小东西，写清一个人怎样递出去，另一个人怎样接过来。","note":""},"打开":{"ids":["N051","F6","JX08"],"exercise":"瓶盖拧了好几下才松开。手和瓶子接下来各有什么动静？","note":""},"找":{"ids":["N063","JX09","CY043","R328W09"],"exercise":"弄丢了钥匙，你会先翻哪里，再去哪里？用两个不同的动词写出寻找的过程。","note":""},"回头":{"ids":["J25","F43","JX10"],"exercise":"先留住一个疑问，等人物回头时，再让读者跟着他看见答案。","note":""},"吃":{"ids":["N100","N104","V2140","JX11"],"exercise":"选一种特别想尝的食物，写筷子先碰到哪里，接着嘴里尝到了什么。","note":""},"做饭":{"ids":["N084","N058","N044","F47","F76","JX12"],"exercise":"用三个动作写一道家常菜，留住一种能听出火候的声音。","note":""},"写字":{"ids":["F8","V1220"],"exercise":"从手腕悬起写到笔尖碰纸，哪一步最能看出你当时的心情？","note":""},"站":{"ids":["JX14"],"exercise":"同样站在门口，一个人等朋友，一个人躲冷风。他们的肩膀和脚尖分别是什么样的？","note":""},"坐":{"ids":["U68","N068","S04"],"exercise":"写一个人安安稳稳坐着，再写他听到好消息后忽然坐不住的样子。","note":""},"拉":{"ids":["M61","A19","JX16"],"exercise":"写一次拉绳子。先看绳子绷得怎样，再看脚往哪边挪。","note":""},"推":{"ids":["U93"],"exercise":"写一次上坡推车。手扶在哪里？坡越陡，身子会怎么变？","note":""},"抬":{"ids":["A22","M04","JX18"],"exercise":"两个人合抬一张桌子。各站在哪一头？谁先喊一声，谁跟着用力？","note":""},"追":{"ids":["A24","JX19"],"exercise":"写两个人由相隔十几步到只差半步。跑在前面的人能听见什么？","note":""},"爬":{"ids":["N017","T003","T037","JX20"],"exercise":"写爬上一处高台，给手和脚各选一个动词。删掉“吃力”，还能读出吃力吗？","note":""},"摔倒":{"ids":["V0031","A79"],"exercise":"写一次险些摔倒的经历。脚下怎么了？最后靠什么站稳？","note":""},"看":{"ids":["M50","A26","J1","M75","N048","JX22","CY090","MP002","MP003","R327W04"],"exercise":"想在人群中找一位老人，找到后还要认清他的脸。试用“张望”和“端详”写出这两步。","note":""},"笑":{"ids":["A28","J7","S09","CY100","MP001","R328W02"],"exercise":"一个人使劲忍笑，最后还是笑出了声。先露出笑意的是眼睛，还是嘴角？","note":""},"哭":{"ids":["T058","N050","Y37","M62","J13","JX24","CY103","MP013"],"exercise":"只选一个瞬间写，比如眼圈刚红，或第一滴泪落在了什么地方。","note":""},"脸红":{"ids":["V1511","JX25"],"exercise":"被点名时，你先觉得哪里发热？试从自己的感受写到别人看到的样子。","note":""},"皱眉":{"ids":["A32","A31","A46","JX26"],"exercise":"只写一个人皱眉和另一个人的反应，让读者猜出他同不同意。","note":""},"眼睛亮":{"ids":["A33","JX27","R328W20"],"exercise":"听到好消息时，眼神和嘴角哪个先变？试着一步步写出来。","note":""},"发呆":{"ids":["A36","JX28"],"exercise":"从一声呼唤写起。回过神来，你才发现身边有什么变化？","note":""},"低头":{"ids":["U79","V1620","JX29"],"exercise":"一个人低头是为了看清手里的活，另一个人低头是怕被看见。选一个细节写出区别。","note":""},"点头":{"ids":["A37","F68b","JX30"],"exercise":"写一个人点头答应后马上做的事。删去“他答应了”，意思还清楚吗？","note":""},"摇头":{"ids":["A39"],"exercise":"把摇头的动作放在两句劝阻的话中间，读读看，哪儿停顿最能听出着急？","note":""},"头发":{"ids":["N009","M71","M23","JX32","R327W07"],"exercise":"找一样身边的东西来比头发的颜色，再写发梢被风吹动时的样子。","note":""},"手":{"ids":["J6","A41","F93","JX33","R327W08"],"exercise":"选一双熟悉的手。手指或掌心哪里有茧？这双手平常最常做什么？","note":""},"穿着":{"ids":["N015","M77","A42","A43","JX34"],"exercise":"两个人迎面走来，试着只写他们的领口和袖口，让人看出不同。","note":""},"瘦":{"ids":["A44","J12","JX35"],"exercise":"写同一个人前后两次穿同一件衣服，哪儿变得空荡荡了？","note":""},"高":{"ids":["N002","V1760","F74","JX36"],"exercise":"选门框或树枝当尺子，写同一个人去年和今年从它旁边经过的样子。","note":""},"背影":{"ids":["U3","U93","JX37"],"exercise":"写一个人转身离开。先写看得清的姿势，再写他快要消失时还能看清的地方。","note":""},"皱纹":{"ids":["S27","V1840","JX38"],"exercise":"选眼角或手背，写一写人笑起来或握住东西时，纹路怎样挤在一起。","note":""},"说":{"ids":["J11","M21","M51","Y30","JX39","CY300","R327W12"],"exercise":"同一句请求，分别说给熟人和陌生人听。你会怎样称呼对方？开口前会做什么？","note":""},"喊":{"ids":["N079","T088","N088"],"exercise":"隔着操场喊同学的名字。哪一个字拖得最长？他听见后有什么反应？","note":""},"问":{"ids":["A48","T082","A52","JX41"],"exercise":"挑一个真想弄懂的细节写下第一问。听完回答，你还想追问哪一句？","note":""},"回答":{"ids":["F124","V1880","JX42","MP004","MP005","MP006"],"exercise":"给同一个问题写两种回答，一次开口说，一次只用动作让对方明白。","note":""},"提醒":{"ids":["A80","A53","S21","JX43","B1"],"exercise":"坐在同桌身旁和隔着一排座位时，你怎样悄悄提醒他？他怎么表示知道了？","note":""},"安慰":{"ids":["B1","F79","S23","R327S06"],"exercise":"朋友比赛输了。你会先说什么，或先为他做什么？写出他接下来的反应。","note":""},"鼓励":{"ids":["S23","F37","V3150"],"exercise":"写一句让同伴敢迈出第一步的话。想想他最担心的是什么，你能帮他做什么。","note":""},"没说话":{"ids":["T008","B5","S20","S17","JX46","CY178"],"exercise":"两个人都没有开口。给他们各写一个动作，让读者自己体会当时的气氛。","note":""},"声音哑":{"ids":["A55","Y19","JX47"],"exercise":"试着写一个人嗓音沙哑，却仍把每个字都念得很清楚。","note":""},"紧张":{"ids":["A58","A57","Y11","B4","JX48","R327S03"],"exercise":"老师突然叫到你，你正在做的事怎样停了下来？再写一个自己能听见的声音。","note":""},"高兴":{"ids":["A34","N101","S14","JX49","MP010"],"exercise":"听到好消息后，你手上原来那件事做到了哪一步？接着发生了什么？","note":""},"难过":{"ids":["M49","T058","J18","JX50","R328W03"],"exercise":"从眼前忽然变模糊的一样东西写起，试着不说“我很难过”。","note":""},"害怕":{"ids":["T061","JX51","MP012"],"exercise":"想往前走又有点怕时，你的脚停在哪里，眼睛却在看哪里？","note":""},"着急":{"ids":["J10","T063","M19","V0691"],"exercise":"写一件因为着急而弄错的小事，让读者从结果看出你当时有多慌。","note":""},"盼望":{"ids":["A62","A63","A61","JX53","R327W14"],"exercise":"把“我很盼望”换成一个每天都会重复的小动作。","note":""},"生气":{"ids":["A65","S24","JX54"],"exercise":"写一个人生气时，手里的纸或身旁的门发生了什么变化。","note":""},"犹豫":{"ids":["J2","Y12","JX55","R327W15"],"exercise":"让一个动作停在半路。写清你刚才想做什么，又为什么停住了。","note":""},"担心":{"ids":["F75b_224","T002","MP011"],"exercise":"写等消息的一小段时间。你看了几次钟？又做了几次同样的事？","note":""},"感动":{"ids":["F77b"],"exercise":"先写对方做的一件小事，再写你身体的一点变化。试着不用“感动”两个字。","note":""},"松了口气":{"ids":["N097","S16","JX59"],"exercise":"听到哪一句话，你才把一直攥着的手松开了？写清等待和放松的先后。","note":""},"风":{"ids":["A67","A66","M55","T071","JX60"],"exercise":"闭上眼睛，写风碰到皮肤的感觉。再睁开眼睛，写一样东西被吹向哪边。","note":""},"雨":{"ids":["N065","T091","F100","JX61","R327W16","R327S02","R328W12"],"exercise":"站在屋里写雨来和雨停，每次只选一种声音或一束光。","note":""},"天亮":{"ids":["F73","N036","JX62"],"exercise":"用天边的一点颜色写天快亮了，再用街上的一种声音写清晨到了。","note":""},"天黑":{"ids":["N001","M31","J19","V2380","JX63","R328G02"],"exercise":"选太阳、窗户或路灯，写出从傍晚到天黑的两次变化。","note":""},"阳光":{"ids":["M07","N054","JX64","R328W07","R328W10","R328G03"],"exercise":"写阳光落到课桌的哪一角。过了一节课，它移到哪儿去了？","note":""},"月光":{"ids":["N019","N007","N067","JX65"],"exercise":"写月光从哪里来，照过什么，最后停在哪儿。","note":""},"下雪":{"ids":["T075","M34","Y39","Y40","JX66"],"exercise":"远处的树还看得清吗？再走近些，写下树枝上积雪的形状。","note":""},"花开":{"ids":["M24","J20","T035"],"exercise":"一朵花藏在哪里？一树花又怎样挤在一起？各选一个动词。","note":""},"绿":{"ids":["N018","N028","M56","J21","JX68"],"exercise":"走近一株嫩芽，再退远看整片草地。你会怎样写这两种绿？","note":""},"水":{"ids":["N029","N034","T054","N093","JX69"],"exercise":"选水面上的一个小变化，写出它的方向、形状或节奏。","note":""},"鸟飞":{"ids":["N085","T065","M09","A70","JX70"],"exercise":"一只鸟从哪里飞起，离水面有多高，最后往哪里去？试着连成一句。","note":""},"旧":{"ids":["M74","N011","F13","V2611","V2620","JX71"],"exercise":"观察一件常用的物品。哪儿磨亮了，哪儿露了底，哪儿还留着修补的痕迹？","note":""},"热闹":{"ids":["N074","N057","M65","JX72","CY284"],"exercise":"先写人们聚在哪几处，再让两处不同的声音接起来。","note":""},"香":{"ids":["N081","N031","M54","Y06","JX73"],"exercise":"一种香味从哪里飘来？你走出多远还能闻到？试着写到你停下脚步的那一刻。","note":""},"安静":{"ids":["T094","N030","V0921","JX74"],"exercise":"房间静下来以后，你能听见什么平时听不到的细微声音？","note":""},"吵":{"ids":["N040","N013","T084","V2681","JX75"],"exercise":"两种声音混在一起，哪种盖过了另一种？身边人说话，你还能听清几个字？","note":""},"声音":{"ids":["M10","J17","N006","T078","CY179","R328W17"],"exercise":"写一个声音从近到远的过程。它最初怎样响起，后来又怎样消失？","note":""},"冷":{"ids":["N053","J14","Y28","JX77"],"exercise":"风吹来时，你怎样护住手、耳朵或脖子？为什么还留在风里？","note":""},"热":{"ids":["T056","T090","F19b","R327W21"],"exercise":"写一件衣服怎样被汗水浸湿，让读者看出天气有多热。","note":""},"软":{"ids":["M18","N046","Y26","JX79"],"exercise":"试写手按沙发和脚踩泥地，两处凹痕后来有什么不同？","note":""},"累":{"ids":["T009","Y13"],"exercise":"写清你刚做完什么，再写脚步慢下来的样子和停下时的姿势。","note":""},"疼":{"ids":["A73"],"exercise":"写一个突然停下的动作，让人看出疼的是哪儿。","note":""},"甜":{"ids":["F103"],"exercise":"选一口喜欢的点心。刚咬开时和馅料化开后，甜味有什么变化？","note":""},"好吃":{"ids":["N080","N021","JX83"],"exercise":"从筷子碰到食物写到第一口咬下去，选一个声音或一种口感细写。","note":""},"困":{"ids":["Y04","JX84"],"exercise":"写一个人快要睡着时，头、眼皮或手里的书怎样动了几下。","note":""},"时间快":{"ids":["T085","N020","JX85"],"exercise":"用一件东西前后两次的变化写几年过去了，试着不说“时间过得真快”。","note":""},"舍不得":{"ids":["M03","N016","JX86"],"exercise":"该扔掉一件旧东西了，手却又把它收了回来。哪一个动作最能说明你的心情？","note":""},"等":{"ids":["T002","J14","JX87"],"exercise":"从等候前的准备、等候时的目光和终于等到的动作中，挑两处写。","note":""},"陪":{"ids":["N068","N096","M79","J17","CY353"],"exercise":"试着不用“陪”字，只写两个人之间的距离、挨着的衣袖或脚步声。","note":""},"关心":{"ids":["M02","M04","J25","N060"],"exercise":"先写一个人遇到了什么难处，再写另一个人悄悄做了一件什么事。","note":""},"帮忙":{"ids":["A79","Y32","A14","F15","MP014"],"exercise":"把人扶起来之后，你还做了什么，才知道他已经站稳了？","note":""},"想家":{"ids":["U76","U103","JX91"],"exercise":"写身边的一种味道或窗外的一轮月亮，再写它让你想起家里的哪一幕。","note":""},"回忆":{"ids":["T017","T106","JX92"],"exercise":"从今天的一件小事写回过去。用哪个词能把两个时刻连起来？","note":""},"送别":{"ids":["N066","J15"],"exercise":"两个人离得越来越远，最后还能看清对方的哪个动作？","note":""},"误会":{"ids":["CY382"],"exercise":"写清自己起初看到了什么，又是从哪一刻起发现自己想错了。","note":""},"和好":{"ids":["F2"],"exercise":"两个人原来一前一后，什么时候又走到了一起？写出这中间的一个小动作。","note":""},"坚持":{"ids":["M67","T095","U6","S28","JX96","R328W30"],"exercise":"同一件事做了很多次。挑两次来写，每次添一个不同的动作或痕迹。","note":""},"进步":{"ids":["U13"],"exercise":"把最初和现在的作业放在一起。哪里能看出你有了进步？","note":""},"长大":{"ids":["V1760","M28"],"exercise":"写一件从前由大人做、今天换你来做的事。两次都写到同一样东西。","note":""},"难忘":{"ids":["T045","B3","JX99"],"exercise":"写你为什么留着一件小东西，再写看见它时最先想起的那个人或那件事。","note":""},"明白":{"ids":["M14","CY415"],"exercise":"先不说“我懂了”，只写下一次遇到相同的事时，你做出了怎样不同的选择。","note":""},"雾":{"ids":["R327W17"],"exercise":"把山路换成桥或河岸。先确定自己站在哪儿，再想视线到哪里就断了。","note":""},"云":{"ids":["R328W05"],"exercise":"爬山时，先认准一段山脊。隔一会儿再看，云是越过了山头，还是贴着原处越长越高？","note":""},"伸手":{"ids":["R328W23"],"exercise":"伸手接试卷时，听见哪句话，看见哪个分数，手会突然缩回？日常的小惊讶，学这个动作就够了。“受了炮烙”的比喻有祥林嫂的遭遇作背景。","note":""},"视野":{"ids":["CY041"],"exercise":"写一段登高远望的经历。登顶前，什么挡住了你的视线？","note":""},"传下去":{"ids":["Y05"],"exercise":"想想长辈教给你的一件事。如今你也在做的，是其中哪一个动作？","note":""}},"scenes":[],"sources":{}};
window.WORD_USES=[];window.ESSAY_PREVIEW={};
/* src/expression.js */
/* 查询只用当前页输入。收藏只记示范出处编号，旧素材沿用原来的存储格式。 */
'use strict';
window.ESSAY_EXPRESSION = function ({openRead,say,totalClips,bookmarks,onSave,onRemove}) {
 const boot=window.essayBoot,{categories,basealias,readings}=EXPRESSION_DATA;
 let scenes,sources,index,citations,words,lookup,lastShape='';
 const $=id=>document.getElementById(id);
 const el=(tag,s='',cls='')=>{
  const e=document.createElement(tag);
  e.textContent=s;e.className=cls;return e;
 };
 function button(t,fn,cls=''){
  const b=el('button',t,cls);b.type='button';b.onclick=fn;return b;
 }
 const form=$('useSearch'),input=$('phrase'),out=$('expressionResults');
 const unique=xs=>[...new Set(xs.filter(Boolean))];
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
 const entries=new Map();
 const variants={收紧:'眉间一紧',跟在后面:'跟在我后面',拍手跳起:'跳了起来',坐立不定:'坐不住了',手犹豫了:'停了停',扑进:'直扑鼻子',便只有:'只剩',一团一团:'一团白气',溜去:'溜走了',挨坐:'挨着她坐下'};
 // 来自初版《改我的句子》的发言示范。借鉴只连接精选库中对应的原句。
 const stage={id:'speech',cat:4,base:'紧张',title:'上台发言',plain:'轮到我上台发言了，我很紧张。',
  options:[
   ['写开口前的停顿','清了清嗓子。第一句话到了嘴边，迟了半拍才说出来','把“紧张”落在开口前的半拍。适合马上要说话的时候。'],
   ['让讲稿留下痕迹','把讲稿攥得太紧，松开手，纸角已皱成一团','“攥”比“拿”多写了力度。有纸质讲稿时才这样写。',null,'攥'],
   ['写自己听见的声音','还没开口，就怕话筒把心跳声传到最后一排','用自己听见的声音写紧张。没有话筒时，试试写台下的声音。','S12','心跳']
  ].map(([name,line,why,source,word],i)=>({ref:'speech.'+i,name,lines:['轮到我上台发言了，我'+line+'。'],why,source,ink:unique([line,word])}))};
 // 对读、范文跳转和单句收藏共用同一份入选原摘。旧示范独立保留编号。
 const relatedUses=new Map(),relatedScenes=new Map();
 function link(map,id,item){
  if(!map.has(id))map.set(id,[]);
  map.get(id).push(item);
 }
 // Reviewed context + expression → essay number, paragraph, optional contrasting word.
 // Preview paragraphs are copied from the corresponding published source at build time.
 const paragraphs={
  '0.缓步':[8,4],'1.快步':[52,8],'3.蹒跚':[13,5],
  '16.腾空':[82,2],'40.端详':[75,2],'40.打量':[87,4],'43.凝望':[74,5],
  '44.荡开':[32,5],'44.微笑':[3,4],'46.抿嘴':[47,3],'50.哽咽':[5,2],
  '56.老茧':[20,7],'58.微微发颤':[75,2],'58.哆嗦':[123,6],
  '60.低语':[103,4],'60.喃喃':[87,3],'62.叮咛':[33,1],'62.叮嘱':[2,9],
  '62.唠叨':[33,5],'64.呼唤':[51,2],'66.惊呼':[60,2],'67.吆喝':[68,5],
  '78.愧疚':[40,2],'81.卷起':[119,4],'85.淅淅沥沥':[72,2],'88.幽香':[87,3],
  '90.弥漫':[47,6],'94.静谧':[15,6],'97.吞没':[73,7],'98.转眼间':[21,1],
  '101.珍藏':[20,7],'111.张望':[19,7],'114.回眸':[73,7],
  '116.品尝':[68,7],'118.大快朵颐':[49,6],'126.伫立':[74,5],
  '127.起身':[73,6],'130.端坐':[73,2],'159.怔住':[3,10],
  '162.俯身':[8,4],'181.拉长':[2,3],'182.漾开':[3,12],'188.应声':[51,2],
  '191.叮咛':[33,1],'202.欲言又止':[20,2],'221.懊恼':[33,4,'懊悔'],
  '222.内疚':[50,3],'222.自责':[50,3],'224.牵挂':[76,8],'227.湿润':[15,7],
  '251.新绿':[121,6],'252.碧绿':[73,3],'252.墨绿':[46,3],'254.倒映':[73,5],
  '267.震耳':[20,1],'267.刺耳':[93,2],'270.咔嚓':[101,3],'273.冻僵':[13,3],
  '276.渗出':[27,2],'285.酸痛':[40,4],'299.并肩':[2,4],'307.探路':[15,6],
  '323.一遍遍':[43,3],'323.反复':[33,6],
  '333.历历在目':[123,6],'335.读懂':[32,5],'335.恍然':[58,5],'336.体会':[6,7],
 };
 function matchedScene(v,o){
  // A flushed face after exercise and a blush of embarrassment have different causes.
  if(o.src===151&&o.name==='通红')return null;
  const match=scenes.find(s=>s.base===v.base&&s.options.some(k=>k.name===o.name));
  return match?entries.get(match.options.find(k=>k.name===o.name).ref):null;
 }
 function bestOption(v,r){
  return v.options.find(o=>r.ink.includes(o.name))
   ||v.options.find(o=>r.ink.some(t=>t.includes(o.name)))||v.options[0];
 }
 const clipKey=r=>'quote.'+r.id;
 const levels=['换个说法','写得更具体','放进情境'];
 const lineAddress=(o,i)=>o.ref+'.line'+(o.lineIds?.[i]??i);
 const sharedWritingWords=new Set(["word.69.0.line2","word.58.0.line2","word.165.1.line2","word.225.1.line2","word.68.0.line2","word.221.0.line2","word.37.1.line2","word.165.0.line2","word.198.0.line2","word.141.1.line2","word.11.2.line2","word.324.1.line2","word.16.0.line2","word.16.1.line2","word.25.1.line2","word.65.0.line2","word.203.0.line2","word.75.0.line2","word.144.0.line2","word.144.1.line2","word.253.1.line2","word.122.0.line2","word.122.2.line2","word.123.1.line2","word.333.1.line2","word.323.1.line2","word.57.0.line2","word.323.0.line2","word.20.3.line2","word.270.0.line2","word.270.1.line2","word.196.0.line2","word.196.1.line2","word.336.1.line2","word.260.0.line2","word.260.1.line2","word.101.0.line2","word.296.1.line2","word.298.1.line2","word.14.0.line2","word.27.1.line2","word.27.0.line2","word.27.3.line2","word.302.1.line2","word.119.1.line2","word.120.1.line2","word.300.1.line2"]);
 function sync(){
  const shape=['word','sentence','writing','oldclips','quote','terms','related',...categories.map((_,i)=>'group'+i)].filter(boot.has).join('|');
  if(shape===lastShape&&words)return;
  lastShape=shape;
  ({scenes,sources}=EXPRESSION_DATA);
  entries.clear();relatedUses.clear();relatedScenes.clear();
  index=scenes.map(v=>{
   const terms=[],literature=[];
   for(const o of v.options){
    const r=sources[o.source];
    entries.set(o.ref,{v,o:{...o,ink:unique([o.name,variants[o.name],...(o.ink||[])])},r});
    terms.push(o.name,...(o.ink||[]));
    if(r)literature.push(r.title,r.author,r.quote);
   }
   return {v,terms:unique(terms.concat(v.aliases).map(norm)),refs:literature.map(norm),
    aliases:unique((basealias[v.base]||[]).map(norm)),plain:norm(v.plain),title:norm(v.title)};
  });
  citations=Object.values(sources);
  words=WORD_USES.map(v=>({...v,options:v.options.map(o=>({...o,ink:unique([o.name,...o.name.split('、'),...(o.ink||[])])}))}));
  for(const v of words)for(const o of v.options){
   const exercise={...v,plain:o.plain||v.plain||''};
   entries.set(o.ref,{v:exercise,o});
  }
  for(const o of stage.options)entries.set(o.ref,{v:stage,o,r:sources[o.source]});
  for(const v of words)for(const id of v.reading?.ids||[])link(relatedUses,id,v);
  for(const e of entries.values())if(e.r)link(relatedScenes,e.r.id,e);
  lookup=new Map(citations.map(r=>[r.id,unique([
   r.id,r.title,r.author,r.quote,r.focus,r.phrase?'成语原句':'',r.tier,r.group,categories[r.cat],...r.bases,...(r.topics||[]),
   r.handout?'讲义选文':'',...(relatedUses.get(r.id)||[]).flatMap(v=>[v.base,v.title,...v.options.filter(o=>o.readIds?.includes(r.id)).flatMap(o=>[o.name,o.scene,o.plain])]),
   ...(relatedScenes.get(r.id)||[]).flatMap(({v,o})=>[v.title,v.base,o.name,...(o.ink||[])])
  ]).map(norm)]));
  // A migrated example keeps its original bookmark key and its current teaching level.
  for(const {v,o} of window.ESSAY_WORD_ARCHIVE||[]){
   const oldV={...v,options:[o]};
   entries.set(o.ref,{v:oldV,o:{...o,ink:unique([o.name,...(o.ink||[])])}});
  }
  for(const [ref,{v,o,r}] of [...entries]){
   if(!o.lines||o.lines.length===1)continue;
   const register=(key,level,line)=>entries.set(key,{v,r,o:{...o,ref:key,lines:[line]},level});
   o.lines.forEach((line,i)=>register(lineAddress(o,i),i,line));
   // Keep a saved line's own practice sentence and teaching note after revision.
   for(const x of o.retired||[]){
    const key=ref+'.line'+x.key;
    entries.set(key,{v:x.plain?{...v,plain:x.plain}:v,r,o:{...o,ref:key,lines:[x.text],why:x.why??o.why},level:x.level??2});
   }
  }
  for(const r of citations)entries.set(clipKey(r),{excerpt:r});
  if(boot.has('writing'))window.ESSAY_WRITING.register(entries);
  if(boot.has('oldclips'))window.ESSAY_OLD_CLIPS(entries);
  // 直接进入素材库和从句子升级进入时都显示原词条，沿用词语模块的单句收藏。
  for(const ref of sharedWritingWords){
   const e=entries.get(ref);
   if(!e)continue;
   const {v,o}=e;
   const source='词语升级「'+v.base+' · '+v.title+'」 · '+o.name;
   entries.set(ref,{...e,o:{...o,why:[o.why,source].filter(Boolean).join('\n')}});
  }

 }
 sync();
 function requireParts(keys,run,title){
  if(keys.every(boot.has))return false;
  boot.ensure(keys,()=>{sync();run();document.dispatchEvent(new Event('essayresults'))},title);
  return true;
 }
 const idKey='ls.essay.expression.stars.v1';
 let saved=[];
 try{
  const old=JSON.parse(localStorage.getItem(idKey)||'[]');
  if(Array.isArray(old))saved=unique(old.filter(s=>typeof s==='string'));
 }catch{}
 const favorites=()=>saved.map(k=>entries.get(k)).filter(Boolean);
 const lessonTitle=(v,o)=>v.title+' · '+o.name+(o.ref.startsWith('word.')?' · 写法示范':'');
 const toText=({v,o,r,level,excerpt:t})=>t?
  [t.title+(t.pid?'　第'+t.pid.slice(1)+'段':''),t.quote,t.teaching,t.usage].filter(Boolean).join('\n'):
  [lessonTitle(v,o),v.plain,level!=null&&o.ref.startsWith('word.')?levels[level]:'',...o.lines,o.why,r&&'对读　'+r.title+'　'+r.quote].filter(Boolean).join('\n');
 let groupRefs=[];
 const storage=bookmarks(saved,next=>localStorage.setItem(idKey,JSON.stringify(next)),updateSaves);
 const notice=host=>storage.notice(host,saved);
 function updateSaves(){
  totalClips(countGroups());
  document.querySelectorAll('[data-keep-ref]').forEach(setStar);
  $('writingHost').shadowRoot?.querySelectorAll('[data-keep-ref]').forEach(setStar);
  const all=groupRefs.length&&groupRefs.every(k=>saved.includes(k));
  const single=groupRefs.length===1&&groupRefs[0].startsWith('quote.');
  notice($('sheetAlert'));
  if($('wordAlert'))notice($('wordAlert'));
  $('keepGroup').textContent=all&&groupRefs.some(storage.temporary)?'仅本页':single?(all?'已收藏':'收藏原句'):(all?'已收藏整组':'收藏整组');
  $('keepGroup').setAttribute('aria-pressed',String(!!all));
 }
 function changeStars(keys,archive=false){
  const remove=keys.every(k=>saved.includes(k));
  const rest=saved.filter(k=>!keys.includes(k));
  const next=remove?rest:[...keys,...rest];
  const ok=storage.save(next);
  if(!storage.removeFailed)saved=next;
  if(ok&&!$('expressionDetail').open)say(remove?'已取消收藏':'已收藏到我的素材库');
  updateSaves();
  if(storage.removeFailed)return;
  if(!remove)onSave();
  if(archive&&remove)onRemove();
 }
 function setStar(b){
  const on=saved.includes(b.dataset.keepRef);
  b.setAttribute('aria-pressed',String(on));b.textContent=!on?'收藏':storage.temporary(b.dataset.keepRef)?'仅本页':'已收藏';
 }
 function favorite(k,archive){
  const b=button('',()=>changeStars([k],archive),'saveExample');
  b.dataset.keepRef=k;setStar(b);return b;
 }
 $('keepGroup').onclick=()=>changeStars(groupRefs);
 updateSaves();
 // 先认完整的词和例句。长句里优先匹配具体搭配，再用场景中的物件和动作区分同一个词。
 function rank(q,item){
  const {v,terms,refs,aliases,plain,title}=item;
  if(q===v.base||q===plain||q===title)return 160;
  if(v.base==='打'){
   if(/打字|敲键盘/.test(q))return title.includes('输入')?150:0;
   if(q.includes('打球'))return title.includes('球')?145:0;
  }
  if(terms.includes(q))return 149;
  if(aliases.includes(q))return 145;
  if(q===categories[v.cat])return 135;
  if(q.length===1&&terms.some(s=>s.length===2&&s[0]===q&&s[1]==='着'))return 108;
  if(refs.some(s=>s===q))return 130;
  if(q.length>1&&refs.some(s=>s.includes(q)))return 110;
  if(q.length>1&&[title,plain,...terms,...aliases].some(s=>s.includes(q)))return 106;
  if(q.length===1)return 0;
  let score=0;
  if(q.includes(v.base))score=v.base.length===1?21:60;
  for(const s of [...aliases,...terms,title]){
   if(s.length>=2&&q.includes(s))score=Math.max(score,42+Math.min(8,s.length)*5);
  }
  if(!score)return 0;
  if(v.base==='看'&&/成绩单|考卷|试卷|责备|生气/.test(q))score+=title.includes('责备')?24:-15;
  if(v.base==='看'&&/人群|车站|寻找/.test(q))score+=title.includes('人群')?24:-15;
  if(v.base==='拿' && /稿|纸|表格|表单|准考证|试卷|照片|信封/.test(q))score+=v.title.includes('纸')?25:-12;
  if(v.base==='拿' && /行李|行囊|袋子|大包小包|提包/.test(q))score+=v.title.includes('好几件')?25:-12;
  if(v.base==='站' && /车站|站台|网站/.test(q)&&!q.includes('站在'))return 0;
  if(v.base==='手' && /手里|手上|分手|手机|选手|对手/.test(q)&&score<40)return 0;
  if(v.base==='热' && q.includes('热闹'))return 0;
  if(v.base==='打' && /打算|打开|打断|打扫|打听/.test(q))return 0;
  if(v.base==='看' && /好看|难看/.test(q))return 0;
  for(let j=0;j<q.length-1;j++){
   const pair=q.slice(j,j+2);
   if(title.includes(pair)||plain.includes(pair))score+=3;
  }
  if(v.base.length>1&&v.cat===4)score+=8;
  return score;
 }
 function resultList(q){
  const exact=index.filter(x=>x.v.base===q);
  if(exact.length)return exact.map(x=>x.v);
  const ranked=index.map(x=>({v:x.v,score:rank(q,x)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
  if(!ranked.length)return [];
  const best=ranked[0].score;
  return ranked.filter(x=>x.score>=Math.max(best-25,best*.65)).map(x=>x.v);
 }
 function example(text,ink){
  const row=el('p','','modelText');
  let pos=0;
  const words=unique(ink).sort((a,b)=>b.length-a.length);
  for(let i=0;i<text.length;i++){
   const word=words.find(s=>text.startsWith(s,i));
   if(!word)continue;
   row.append(text.slice(pos,i),el('mark',word));
   pos=i+word.length;i=pos-1;
  }
  row.append(text.slice(pos));return row;
 }
 function readLink(r){
  return button('读第 '+r.pid.slice(1)+' 段原文 →',()=>openRead(r.essay,r.pid),'link');
 }
 function quote({o,r},expanded=false){
  const detail=el('details','','quoteRef');
  detail.append(el('summary','原文对读　'+r.title),example(r.quote,r.ink),el('p',r.teaching,'wordWhy'));
  const links=el('div','','excerptActions');
  if(r.essay&&openRead)links.append(readLink(r));
  links.append(favorite(clipKey(r)));detail.append(links);
  detail.open=expanded;return detail;
 }
 function head(title,k,i,archive=false){
  const row=el('div','','wordHead'),label=el('h3');
  if(i!=null)label.append(el('span',String(i+1).padStart(2,'0'),'numberTag'));
  label.append(title);
  row.append(label,favorite(k,archive));return row;
 }
 function card({v,o,r,level,excerpt},archive){
  if(excerpt)return readingCard(excerpt,archive);
  const part=el('section','','wordChoice tint'+(level||0));
  part.append(head(lessonTitle(v,o),o.ref,null,archive),el('p',(/^s\.(?:mp|cy)/.test(String(v.id))?'情境　':'练习句　')+v.plain,'wordPlain'));
  o.lines.forEach((line,i)=>{
   const step=el('div','','wordStep tint'+(level??i));
   if(level!=null||o.lines.length>1)step.append(el('span',levels[level??i]));
   step.append(example(line,o.ink));part.append(step);
  });
  part.append(el('p',o.why,'wordWhy'));
  if(r)part.append(quote({v,o,r}));
  return part;
 }
 function bundles(clips){
  // Preserve individual references so older collections and exports remain readable.
  const sets=new Map();
  for(const e of clips){
   const key=e.excerpt?e:e.level==null?e.v:'steps.'+e.v.id+'.'+e.v.base+'.'+(e.o.ref.startsWith('word.')?'word.'+e.v.plain:'sentence');
   if(!sets.has(key))sets.set(key,[]);
   sets.get(key).push(e);
  }
  const order=e=>e.v.options.findIndex(o=>o.ref===e.o.ref.replace(/\.line\d+$/,''));
  return [...sets.values()].map(group=>group.sort((a,b)=>order(a)-order(b)||(a.level??0)-(b.level??0)));
 }
 function countGroups(){
  const groups=bundles(favorites()).map(g=>g.map(e=>e.excerpt?clipKey(e.excerpt):e.o.ref));
  const indexed=new Set(groups.flat());
  const missing=new Set(saved.filter(k=>!indexed.has(k)));
  if(missing.size){
   // 接续刚才已加载过的其他栏目。无法确认某组的归属时，等素材库完成加载再显示数字。
   for(const group of boot.knownGroups()){
    if(!group.some(k=>missing.has(k)))continue;
    if(group.some(k=>indexed.has(k)))return null;
    const active=group.filter(k=>missing.delete(k));
    if(active.length)groups.push(active);
   }
   if(missing.size)return null;
  }
  boot.rememberGroups(groups);
  return groups.length;
 }
 function collectionTitle(group){
  const {v,o,level}=group[0];
  return v.title+(level!=null&&group.every(e=>e.o.name===o.name)?' · '+o.name:'')+(o.ref.startsWith('word.')?' · 写法示范':'');
 }
 function caption(group,e){
  if(e.level==null)return e.o.name;
  return (group.some(x=>x.o.name!==e.o.name)?e.o.name+' · ':'')+levels[e.level];
 }
 const place=e=>Math.max(0,e.v.options.findIndex(v=>v.ref===e.o.ref));
 function writingTitle(e){
  if(e.v.ending)return '升级表达'+(e.v.options.length>1?' '+('①②③④⑤⑥'[place(e)]||String(place(e)+1)):'');
  return '升级表达'+(e.v.options.length>1?' · '+e.o.name:'');
 }
 const plainLabel=v=>v.prompt?'描写情境':'原表达';
 function writingCard(group){
  const v=group[0].v,box=el('section','','wordChoice collectedGroup writingGroup');
  if(v.ending)box.append(el('h3',v.title,'savedTopic'));
  box.append(el('div',plainLabel(v),'savedLabel'),el('p',v.plain,'wordPlain'));
  const tabs=el('div','','savedChoices'),panels=[];
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','切换已收藏的表达');
  function selectSaved(i){
   panels.forEach((part,pos)=>{
    part.hidden=i!==pos;
    tabs.children[pos].setAttribute('aria-pressed',String(pos===i));
   });
  }
  if(group.length>1)box.append(tabs);
  for(const [i,e] of group.entries()){
   const part=el('div','','wordStep tint'+place(e)),line=example(e.o.lines[0],e.o.ink||[]);
   const tools=el('div','','clipTools'),status=el('span','','copyNotice');
   status.setAttribute('role','status');
   const copy=button('',async()=>{
    let ok=false;
    try{await navigator.clipboard.writeText(line.textContent);ok=true}catch{
     const range=document.createRange();range.selectNodeContents(line);
     const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
     try{ok=document.execCommand('copy')}catch{}
     if(ok)sel.removeAllRanges();
    }
    status.classList.toggle('failed',!ok);
    status.textContent=ok?'已复制':'已选中文字，请长按或用快捷键复制';
    copy.querySelector('span').textContent=ok?'已复制':'复制';
    clearTimeout(copy.timer);
    copy.timer=setTimeout(()=>{copy.querySelector('span').textContent='复制';status.textContent='';status.classList.remove('failed')},2100);
   },'copy');
   copy.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></svg><span>复制</span>';
   copy.setAttribute('aria-label','复制'+writingTitle(e));
   tools.append(status,copy,favorite(e.o.ref,true));
   if(group.length>1){
    const title=v.ending?'表达'+('一二三四五六'[place(e)]||String(place(e)+1)):e.o.name;
    const pick=button(title,()=>selectSaved(i),'tint'+place(e));
    pick.setAttribute('aria-pressed',String(i===0));
    tabs.append(pick);
    part.hidden=i!==0;
    panels.push(part);
   }else part.append(el('div',writingTitle(e),'savedChoice'));
   part.append(line,tools);
   box.append(part);
  }
  return box;
 }
 function groupText(group){
  if(group[0].v?.ending||group[0].v?.writing){
   const v=group[0].v;
   return [v.ending?v.title:'',plainLabel(v),v.plain,...group.flatMap(e=>[writingTitle(e),...e.o.lines])].filter(Boolean).join('\n');
  }
  if(group.length===1)return toText(group[0]);
  const lines=[collectionTitle(group),group[0].v.plain];
  for(const [i,e] of group.entries()){
   lines.push(caption(group,e),...e.o.lines);
   if(group[i+1]?.o.name!==e.o.name)lines.push(e.o.why,e.r&&'对读　'+e.r.title+'　'+e.r.quote);
  }
  return lines.filter(Boolean).join('\n');
 }
 function collections(groups){
  function register(box){window.essayFlow(box);return box}
  return groups.map(group=>{
   if(group[0].v?.ending||group[0].v?.writing)return register(writingCard(group));
   if(group.length===1)return register(card(group[0],true));
   const {v}=group[0],box=el('section','','wordChoice collectedGroup');
   box.append(el('h3',collectionTitle(group)),original(v));
   const compare=group.some(e=>e.o.name!==group[0].o.name);
   for(const [i,e] of group.entries()){
    const part=el('div','','wordStep tint'+((compare?i:e.level??i)%3));
    part.append(head(caption(group,e),e.o.ref,null,true),example(e.o.lines.slice(-1)[0],e.o.ink));
    if(e.level==null){
     if(e.o.lines.length>1){
      const short=el('details','','shorter');
      short.append(el('summary','看两种简写'),...e.o.lines.slice(0,-1).map(t=>example(t,e.o.ink)));part.append(short);
     }
    }
    if(group[i+1]?.o.name!==e.o.name){
     part.append(el('p',e.o.why,'wordWhy'));
     if(e.r)part.append(quote(e));
    }
    box.append(part);
   }
   return register(box);
  })
 }
 function original(v){
  const line=el('div','','originalLine');
  line.append(el('span','练习句'),el('p',v.plain,'wordPlain'));return line;
 }
 function steps(entry,expanded=false){
  const {v,o,r}=entry;
  const panel=el('div','','wordSteps');
  groupRefs=o.lines.map((_,i)=>lineAddress(o,i));
  o.lines.forEach((text,i)=>{
   const part=el('section','','wordChoice wordStep tint'+i);
   part.append(head(levels[i],groupRefs[i],i),example(text,o.ink));
   panel.append(part);
  });
  if(r)panel.append(quote(entry,expanded));
  updateSaves();
  return panel;
 }
 // 每个角度与该句示范的顺序一一对应。
 const directions={
  0:'边走边想|走得费力|脚步细碎',2:'慢跑时|冲刺时',5:'三步上篮|定身投篮',7:'轻重变化|快慢变化',
  8:'轻轻捏住|用力攥紧',10:'轻轻放下|生气地放',17:'写余味|写吃相',18:'大火炒菜|小火炖汤',
  21:'坐得端正|累得瘫坐',28:'脚下被绊|刹不住脚',29:'远远找人|仔细看人',31:'忍着笑|破涕为笑',
  32:'忍住眼泪|眼泪落下',39:'接着做什么|脸上的表情',50:'拉住衣角|说话迟疑',55:'碰一碰|使眼色',
  56:'反复说的话|递来的手帕',61:'看鞋尖|听心跳',62:'跳起来|坐不住',69:'手上动作|脚下动作',
  74:'风小|风大',75:'远看柳树',77:'看落日|看灯光',79:'看院子|看屋脊',82:'藏在叶间|挤满枝头',
  84:'看波光|看水泡',85:'贴水掠过|突然飞起',86:'看掉漆处|看提手',88:'闻到香味|被香味叫醒',
  90:'人声渐小|听见笔声',93:'声音从哪来|和什么交织',94:'缩手缩脖|呼出白气',101:'快睡着了|已经睡熟',
  102:'时间溜走|意犹未尽',103:'多走一遍|留住蝉声',104:'写眼神|写双手',109:'闻到熟悉的香味|看到旧物'
 };
 const angles=v=>directions[v.id]?.split('|')||[v.title];
 let extraIndex;
 const extras=()=>extraIndex||(extraIndex=new Map((window.BASIC_EXAMPLES||[]).flatMap(([,rows])=>rows.map(([id,...pair])=>[id,pair]))));
 function scene(v,ref){
  const box=el('article','','wordScene');
  box.append(original(v));
  if(v.options.length===1){
   const o=v.options[0];
   box.append(el('p',o.why,'wordWhy'),steps(entries.get(o.ref),!!ref));
  }else{
  const rows=v.options.map((o,i)=>({o,i})).sort((a,b)=>Number(b.o.ref===ref?.o.ref)-Number(a.o.ref===ref?.o.ref));
   groupRefs=rows.map(({o})=>o.ref);
   for(const [n,{o,i}] of rows.entries()){
    const entry=entries.get(o.ref),part=el('section','','wordChoice tint'+n);
    const caption=v===stage?o.name:angles(v)[i]+' · '+o.name;
    part.append(head(caption,o.ref,n),example(o.lines.slice(-1)[0],entry.o.ink),el('p',o.why,'wordWhy'));
    if(o.lines.length>1){
     const short=el('details','','shorter');
     short.append(el('summary','看两种简写'),...o.lines.slice(0,-1).map(t=>example(t,entry.o.ink)));
     part.append(short);
    }
    if(entry.r)part.append(quote(entry,entry===ref));
    box.append(part);
   }
   if(v.compare)box.append(el('p',v.compare,'compareWords'));
   updateSaves();
  }
  if(extras().has(v.id)){
   const [plain,...variants]=extras().get(v.id),extra=el('details','','moreExamples');
   extra.append(el('summary','再看一组例句'));
   if(plain!==v.plain)extra.append(el('p',plain,'wordPlain'));
   for(const [label,text,term] of variants)extra.append(el('strong',label),example(text,[term]));
   box.append(extra);
  }
  return box;
 }
 const detail=$('expressionDetail'),related=$('goRelated');
 const rail=$('writingCategories'),keys=$('wordKeys'),list=$('useList');
 const modes={
  word:{label:'词语升级',cat:0,base:'跑',query:'',hint:'搜基础词或情境',action:'查词'},
  sentence:{label:'句子升级',cat:4,query:'',hint:'搜普通句子或情境',action:'查句'},
  quote:{label:'例句库',cat:-1,query:'',group:'',hint:'搜原句、作者、篇名或词语',action:'查找'}
 };
 let mode='word',state=modes.word,returnTop=0,returnButton=null,currentSheet=null;
 const baseKeys=i=>unique(words.filter(v=>v.cat===i).map(v=>v.base));
 const arrow=()=>el('span','','lineArrow');
 const toggle=(text,func,active,cls='')=>{
  const b=button(text,func,cls);b.setAttribute('aria-pressed',String(active));return b;
 };
 function overview(){
  if(!detail.open)return;
  detail.close();
  window.scrollTo(0,returnTop);
  if(returnButton?.isConnected)returnButton.focus({preventScroll:true});
  out.replaceChildren();groupRefs=[];currentSheet=null;
 }
 const menu=$('categorySheet');
 for(const sheet of [menu,detail]){
  const close=sheet===detail?overview:()=>menu.close();
  sheet.oncancel=e=>{e.preventDefault();close()};
  sheet.onclick=e=>{
   if(e.target!==sheet)return;
   const r=sheet.getBoundingClientRect();
   if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)close();
  };
 }
 $('closeCategories').onclick=()=>menu.close();
 $('toggleCategories').onclick=()=>{
  $('mobileCategories').replaceChildren(...['全部分类',...categories].map((name,i)=>toggle(name,()=>{
   menu.close();category(i-1);
  },state.cat===i-1&&(!state.query||mode==='quote'))));
  menu.showModal();
 };
 $('backToSamples').onclick=overview;
 function present(b,title,content,link,target,backLabel){
  if(backLabel===undefined)backLabel=detail.open&&window===window.top?
    (currentSheet?.content.classList.contains('singleExcerpt')?'返回原句':
     currentSheet?.content.classList.contains('wordLesson')?'返回用词':'返回句子'):'';
  currentSheet={b,title,content,link,target,backLabel};
  if(!detail.open){returnTop=window.scrollY;returnButton=b}
  $('backToSamples').firstChild.textContent=(backLabel||'关闭')+' ';
  $('backToSamples').lastElementChild.hidden=!!backLabel;
  $('sheetTitle').textContent=title;
  related.hidden=!link;related.textContent=link;related.onclick=target;
  out.replaceChildren(content);
  window.essayFlow(content);
  if(!detail.open)detail.showModal();
  else $('backToSamples').focus({preventScroll:true});
  detail.scrollTop=0;updateSaves();
 }
 function excerptCard(r){
  const part=el('section','','wordChoice excerptCard');
  part.dataset.excerpt=r.id;
  return part;
 }
 function readingCard(r,archive=false,solo=false){
  const part=excerptCard(r);
  if(solo)part.append(el('h3',r.title,'excerptTitle'));
  else part.append(head(r.title,clipKey(r),null,archive));
  if(r.background&&solo)part.append(el('p','情境　'+r.background,'readingNote'));
  part.append(example(r.quote,r.ink));
  part.append(el('p',r.teaching,'wordWhy'));
  if(r.usage&&(solo||archive))part.append(el('p',r.usage,'wordWhy'));
  if(!solo&&!archive&&(r.background||r.usage)){
   const more=el('details','','shorter sourceMore');
   more.append(el('summary',r.background?'原文背景':'用法提示'));
   if(r.background)more.append(el('p',r.background,'wordWhy'));
   if(r.usage)more.append(el('p',r.usage,'wordWhy'));
   part.append(more);
  }
  if(r.essay&&openRead)part.append(readLink(r));
  return part;
 }
 function addReadings(box,reading){
  if(!reading?.ids?.length)return;
  const group=el('section','','readingSet');
  group.append(el('h3','原文选读','readingTitle'));
  for(const id of reading.ids)group.append(readingCard(sources[id]));
  box.append(group);
 }
 function openReadings(b,base){
  if(requireParts(['quote'],()=>openReadings(b,base),'原文选读'))return;
  const w=readings[base],box=el('article','','wordScene');
  groupRefs=w.ids.map(id=>clipKey(sources[id]));
  for(const id of w.ids)box.append(readingCard(sources[id]));
  if(w.exercise)box.append(el('h3','练一练','readingTitle'),el('p',w.exercise,'wordWhy'));
  present(b,'“'+base+'”的原文选读',box,'看“'+base+'”的句子 →',()=>{const show=()=>{select('sentence');search(base)};if(!requireParts(['writing'],show,'句子升级'))show()});
 }
 function openExcerpt(b,r){
  if(requireParts(['word','sentence'],()=>openExcerpt(b,r),'相关练习'))return;
  const box=el('article','','wordScene singleExcerpt');
  groupRefs=[clipKey(r)];
  box.append(readingCard(r,false,true));
  if(r.compare){
   box.append(el('h3','一起读','readingTitle'));
   for(const id of r.compare)box.append(readingCard(sources[id]));
  }
  const uses=relatedUses.get(r.id)||[],models=relatedScenes.get(r.id)||[];
  const bases=unique([...uses.map(v=>v.base),...r.bases,...models.map(e=>e.v.base)]).filter(k=>words.some(w=>w.base===k));
  const choices=el('div','','readingRoutes');
  for(const v of uses){
   const candidates=v.options.filter(o=>o.readIds.includes(r.id));
   const option=candidates.find(o=>o.originQuote===r.id)||candidates.find(o=>!o.extra&&r.ink.some(t=>t.includes(o.name)))||candidates.find(o=>!o.extra)||candidates[0]||bestOption(v,r);
   const jump=button('看“'+option.name+'”的三步示范 →',()=>openWord(b,v,option),'link');
   jump.dataset.practice=option.ref;choices.append(jump);
  }
  for(const entry of models){
   const jump=button('',()=>openSentence(b,entry.v,entry));
   jump.append(el('span','改写练习 · '+entry.v.plain),arrow());choices.append(jump);
  }
  if(choices.childElementCount)box.append(el('h3','相关练习','readingTitle'),choices);
  if(bases.length>1){
   const relatedWords=el('div','','wordKeys');
   for(const base of bases)relatedWords.append(button(base,()=>{select('word');showBase(base)}));
   box.append(el('h3','相关词语','readingTitle'),relatedWords);
  }
  const base=bases[0];
  const label=base?'看“'+base+'”的用法 →':'看同类例句 →';
  present(b,categories[r.cat]+'　/　'+r.focus,box,label,()=>{
   if(base){select('word');showBase(base)}
   else{state.group='';state.query='';overview();category(r.cat);window.scrollTo(0,0)}
  });
 }
 function pairedReadings(box,chosen){
  const terms=chosen.name.split('、');
  const ids=(chosen.readIds||[]).filter(id=>sources[id]?.group==='名家选读' && terms.every(t=>sources[id].quote.includes(t)));
  if(!ids.length)return;
  const group=el('section','','readingSet');
  group.append(el('h3','名家原句','readingTitle'));
  // 同一句可能对应不同升级词。这里只标当前词，解读留在例句库。
  for(const id of ids){
   const r=sources[id],part=excerptCard(r);
   part.append(head(r.title.replace(/》节选$/,'》'),clipKey(r)),example(r.quote,terms));
   group.append(part);
  }
  box.append(group);
 }
 function presentComparison(b,title,box){
  const target=box.querySelector('.readingSet')||box.querySelector('.quoteRef');
  const label=target?.querySelector('.readingTitle')?.textContent||'原文对读';
  present(b,title,box,target?label+' ↓':'',target?()=>{
   if(target.tagName==='DETAILS')target.open=true;
   const heading=target.querySelector('summary,.readingTitle');
   if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
   target.scrollIntoView({block:'start'});
  }:null);
 }
 function termSet(v){
  const seen=new Set();
  return v.options.filter(o=>!seen.has(o.name)&&seen.add(o.name));
 }
 function compareSentences(b,v,chosen){
  const box=el('article','','wordScene comparison');
  const options=[chosen,...termSet(v).filter(o=>o.name!==chosen.name)];
  const one=unique(options.map(o=>o.plain)).length===1;
  if(one)box.append(original(chosen));
  groupRefs=options.map(o=>lineAddress(o,2));
  options.forEach((o,i)=>{
   const row=el('section','','wordChoice tint'+(i%3));
   row.append(head(o.name,groupRefs[i],i));
   if(!one)row.append(el('p','练习句　'+o.plain,'wordPlain comparePlain'));
   row.append(example(o.lines[2],o.ink),el('p',o.hint,'wordWhy'));
   box.append(row);
  });
  if(v.compareTip)box.append(el('p',v.compareTip,'compareWords'));
  pairedReadings(box,chosen);
  presentComparison(b,v.base+'　/　'+v.title+' · 对照写法',box);
 }
 function pickRow({v,featured}){
  const b=button('',()=>openWord(b,v,featured),'sentenceRow');
  b.dataset.pick=featured.number;b.dataset.group=v.id;b.dataset.word=featured.name;
  const scenes=v.options.filter(o=>o.name===featured.name&&o.featured&&o.scene).map(o=>o.scene);
  b.append(el('span',v.base+' → '+featured.name,'plainLine'),el('span',[v.title,scenes.join('、')].filter(Boolean).join(' · '),'lineNote'),arrow());
  return b;
 }
 // Resolve the match again after the full lesson has loaded. The directory only
 // includes short labels, so a search for a practice sentence needs this second pass.
 function matchOption(options,q){
  if(!q)return;
  const exact=t=>t&&norm(t)===q;
  return options.find(o=>o.name.split('、').some(exact)||exact(o.name))
   ||options.find(o=>exact(o.scene))
   ||options.find(o=>[o.plain,o.hint,...(o.lines||[]),...(o.material||'').split('·')].some(exact))
   ||(q.length>=2&&options.find(o=>[o.scene,o.material,o.hint,o.plain,...(o.lines||[])].some(s=>s&&norm(s).includes(q))));
 }
 function openWord(b,v,chosen,query='',restrictTerm=false){
  const ref=chosen.ref;
  if(requireParts(['word','group'+v.cat],()=>{
   const fresh=words.find(x=>x.id===v.id);
   openWord(b,fresh,fresh.options.find(o=>o.ref===ref),query,restrictTerm);
  },v.title))return;
  v=words.find(x=>x.id===v.id);
  chosen=matchOption(restrictTerm?v.options.filter(o=>o.name===chosen.name):v.options,query)||v.options.find(o=>o.ref===ref);
  const box=el('article','','wordScene wordLesson');
  const choices=el('div','','wordKeys detailKeys'),sample=el('div','','wordSample');
  const extra=el('section','','wordCompare'),tail=el('div','','practiceTail');
  const readingsBox=el('div'),shown=termSet(v);
  box.dataset.group=v.id;
  box.dataset.base=v.base;
  choices.setAttribute('role','group');choices.setAttribute('aria-label','选择用词');
  sample.setAttribute('aria-live','polite');
  function destination(o){
   if(shown.length===1&&!o.sentenceRef&&!matchedScene(v,o)){
    return {link:'看“'+v.base+'”的其他用法 →',target:()=>{overview();if(mode!=='word')select('word');showBase(v.base)}};
   }
   if(o.sentenceRef&&!boot.has('sentence')&&!(o.src===151&&o.name==='通红')){
    return {link:'看“'+o.name+'”的句子 →',target:()=>{
     const follow=()=>{const e=entries.get(o.sentenceRef);if(e)openSentence(b,e.v,e,o);else compareSentences(b,v,o)};
     if(!requireParts(boot.has('quote')?['sentence']:['sentence','related'],follow,'句子升级'))follow();
    }};
   }
   const entry=matchedScene(v,o);
   if(!entry){
    if(shown.length===1)return {link:'看“'+v.base+'”的其他用法 →',target:()=>{overview();if(mode!=='word')select('word');showBase(v.base)}};
    return {link:'对照这几种写法 →',target:()=>compareSentences(b,v,o)};
   }
   return {link:'看“'+o.name+'”的句子 →',target:()=>openSentence(b,entry.v,entry,o)};
  }
  function choose(o){
   box.dataset.term=o.name;box.dataset.example=o.ref;
   [...choices.children].forEach((c,i)=>c.setAttribute('aria-pressed',String(shown[i].name===o.name)));
   const entry=entries.get(o.ref);
   const hint=el('p','','wordWhy wordHint');
   hint.append(el('span','写法示范','lessonLabel'),el('span',o.hint));
   sample.replaceChildren(hint,original(o),steps(entry));
   tail.replaceChildren();
   if(o.why&&norm(o.why)!==norm(o.hint))tail.append(el('p',o.why,'wordWhy lessonNote'));
   extra.replaceChildren();extra.hidden=shown.length<2;
   if(!extra.hidden){
    extra.append(el('h3','辨一辨','readingTitle'));
    if(v.compareTip&&o.plain===v.plain)extra.append(el('p',v.compareTip,'readingNote'));
    else{
     for(const z of shown){
      const m=z.name===o.name?o:z;
      const line=el('p','','distinction');
      line.append(el('b',m.name),el('span',m.hint));extra.append(line);
     }
    }
   }
   readingsBox.replaceChildren();pairedReadings(readingsBox,o);
   if(currentSheet?.content===box){
    window.essayFlow(box);
    Object.assign(currentSheet,destination(o));
    related.textContent=currentSheet.link;related.onclick=currentSheet.target;
    updateSaves();
    detail.scrollTop=0;
   }
  }
  for(const o of shown){
   const buttonEl=button(o.name,()=>{if(box.dataset.term!==o.name)choose(o)});
   buttonEl.dataset.word=o.name;choices.append(buttonEl);
  }
  box.append(choices,sample,tail,extra,readingsBox);
  choose(chosen);
  const {link,target}=destination(chosen);
  present(b,v.base+'　/　'+v.title,box,link,target);
 }
 function openSentence(b,v,ref=null,from=null){
  if(requireParts(boot.has('quote')?['word','sentence']:['word','sentence','related'],()=>openSentence(b,v,ref?entries.get(ref.o.ref):null,from),v.title))return;
  const index=ref?v.options.findIndex(o=>o.ref===ref.o.ref):-1;
  const title=index>=0?angles(v)[index]||v.title:v.title;
  const box=scene(v,ref);
  if(from){
   pairedReadings(box,from);
   presentComparison(b,v.base+'　/　'+title,box);return;
  }
  const choice=ref?.o||(v.options.length===1?v.options[0]:null);
  const use=choice&&words.find(w=>w.base===v.base&&w.options.some(o=>o.name===choice.name&&matchedScene(w,o)?.v===v));
  if(use)present(b,v.base+'　/　'+title,box,'看“'+choice.name+'”的用法 →',()=>openWord(b,use,use.options.find(o=>o.name===choice.name)));
  else present(b,v.base+'　/　'+title,box,'看“'+v.base+'”的用法 →',()=>{select('word');showBase(v.base)});
 }
 function wordRow(v,multi){
  const row=el('div','','useRow'),visible=termSet(v);
  row.dataset.group=v.id;
  const q=norm(state.query);
  const matches=o=>q&&(norm(o.name)===q||o.name.split('、').some(w=>norm(w)===q));
  const matched=matchOption(v.options,q),best=matched||visible[0];
  const terms=el('div','','useTerms');
  terms.style.setProperty('--columns',visible.length);
  if(visible.length>3||visible.some(o=>o.name.length>3))row.classList.add('wideTerms');
  for(const o of visible){
   const b=button('',()=>openWord(b,v,o,q,true));
   b.dataset.word=o.name;
   b.append(el('span',o.name));
   if(matches(o)||matched?.name===o.name)b.className='hit';
   terms.append(b);
  }
  const context=button((multi?v.base+' · ':'')+v.title,e=>openWord(e.currentTarget,v,best,q),'useContext');
  context.append(arrow());row.append(context,terms);return row;
 }
 function openExample(key){
  key=({"word.0.0.pick":"word.0.0","word.410.0":"word.133.1","word.7.0":"word.133.1","word.8.0.pick":"word.8.0","word.13.2":"word.133.1","word.12.0":"word.259.1","word.14.1":"word.353.0","word.16.0.pick":"word.16.0","word.23.2":"word.24.0","word.24.1":"word.22.0","word.24.2":"word.23.0","word.32.0.pick":"word.32.0","word.36.0.pick":"word.36.0","word.37.0":"word.104.0","word.108.0.pick":"word.108.0","word.110.1":"word.110.1.pick","word.111.0":"word.296.0","word.114.0.pick":"word.114.0","word.118.0":"word.118.0.pick","word.121.1":"word.297.0","word.125.0.pick":"word.125.0","word.131.0.pick":"word.131.0","word.137.1":"word.53.2","word.143.0":"word.143.0.pick","word.143.1":"word.27.1","word.40.0.pick":"word.40.0","word.42.0":"word.296.0","word.48.1":"word.149.1","word.50.0":"word.228.1","word.149.0":"word.149.0.pick","word.150.1":"word.149.0.pick","word.155.0.pick":"word.155.0","word.157.0":"word.269.0","word.161.0.pick":"word.161.0","word.164.1":"word.163.0","word.164.1.pick":"word.163.0","word.55.0":"word.260.0","word.170.1":"word.170.1.pick","word.178.0":"word.176.1","word.182.0.pick":"word.182.0","word.184.1":"word.253.1","word.61.1":"word.228.1","word.186.0":"word.186.0.pick","word.188.1":"word.187.1","word.189.0":"word.61.0","word.189.1":"word.218.1","word.189.2":"word.189.2.pick","word.62.0":"word.191.0.pick","word.191.0":"word.191.0.pick","word.193.1":"word.165.1","word.202.0":"word.202.0.pick","word.203.0.pick":"word.203.0","word.70.1":"word.133.0","word.206.0":"word.206.0.pick","word.209.1":"word.68.1","word.214.0":"word.73.0","word.216.0":"word.59.1","word.4.1":"word.352.0","word.395.0":"word.352.0","word.218.0":"word.4.0","word.78.1":"word.221.0","word.230.1":"word.230.1.pick","word.231.1":"word.249.0","word.81.0":"word.131.0","word.84.0":"word.245.1","word.85.0.pick":"word.85.0","word.86.1":"word.355.0","word.234.0":"word.276.0","word.243.0":"word.306.1","word.252.0":"word.252.0.pick","word.254.0":"word.254.0.pick","word.257.0.pick":"word.257.0","word.261.0":"word.261.0.pick","word.90.1":"word.407.0","word.91.0":"word.334.0","word.92.0":"word.356.0","word.92.2":"word.82.1","word.272.0.pick":"word.272.0","word.278.0":"word.278.0.pick","word.292.0":"word.292.0.pick","word.295.0":"word.166.0","word.102.0":"word.224.1","word.103.1":"word.101.0","word.296.0.pick":"word.296.0","word.300.0":"word.128.0","word.311.0":"word.311.0.pick","word.334.0.pick":"word.334.0"})[key]||key;
  const v=words.find(w=>w.options.some(o=>o.ref===key));
  if(!v)return;
  if(mode!=='word')select('word');
  if(state.base!==v.base||state.query)showBase(v.base);
  const o=v.options.find(o=>o.ref===key),row=Array.from(list.querySelectorAll('.useRow')).find(e=>e.dataset.group===v.id);
  const b=row&&[...row.querySelectorAll('.useTerms button')].find(x=>x.dataset.word===o.name);
  if(b){b.scrollIntoView({block:'nearest'});openWord(b,v,o)}
 }
 function sentenceRow(v){
  const b=button('',()=>openSentence(b,v),'sentenceRow');
  const main=el('span',v.plain,'plainLine');
  b.append(el('span',v.title,'lineNote'),main,arrow());return b;
 }
 function quoteRow(r){
  const b=button('',()=>openExcerpt(b,r),'quoteRow');
  b.dataset.excerpt=r.id;
  const text=example(r.quote,r.ink);
  const line=el('span','','lineNote');
  line.append(el('span',r.title),el('span',r.focus,'excerptFocus'));
  b.append(text,line,arrow());return b;
 }
 function heading(title,reset){
  const head=el('div','','listHeading');
  head.append(el('h2',title));
  if(reset)head.append(button(state.query&&state.query!=='精选用例'?'清空搜索':'返回分类',reset,'readBase'));
  list.append(head);return head;
 }
 let appendPage=null;
 function renderRows(rows,build){
  const table=el('div','','useTable');
  list.append(table);
  let n=0;
  const more=button('再看一些 ↓',append,'more');
  function append(event){
   const first=n;
   more.remove();
   for(const v of rows.slice(n,n+12))table.append(build(v));
   n+=12;if(n<rows.length)table.after(more);
   if(event){
    const row=table.children[first];
    const target=row.matches('button')?row:row.querySelector('button');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest'});
   }
  }
  appendPage=()=>{if(n<rows.length)append()};
  append();
  if(!rows.length)table.append(el('p',state.query?'换个关键词试试。':'这个分类下暂时没有结果。','emptyMessage'));
 }
 function showBase(base){
  const v=words.find(x=>x.base===base);
  if(!v)return;
  state.cat=v.cat;state.base=base;state.query='';render();
 }
 function baseButton(base){
  return toggle(base,()=>{
   const all=state.cat<0;
   showBase(base);
   if(all)window.scrollTo(0,0);
  },base===state.base&&!state.query&&state.cat>=0,'baseWord');
 }
 function showWords(q){
  if(q==='精选'||q==='精选用例'){
   keys.hidden=true;
   heading('精选用例',()=>search(''));
   const selected=words.flatMap(v=>termSet(v).map(o=>({v,o,featured:v.options.find(x=>x.name===o.name&&x.featured)})).filter(z=>z.featured));
   selected.sort((a,b)=>Number(!!b.featured.originQuote)-Number(!!a.featured.originQuote)||Number(a.featured.number)-Number(b.featured.number));
   renderRows(selected,pickRow);
   return;
  }
  if(state.cat===-1&&!q){
   keys.hidden=true;
   heading('全部基础词').append(button('精选用例',()=>search('精选用例'),'readBase'));
   categories.forEach((c,i)=>{
    const group=el('div','','wordKeys');
    group.append(...baseKeys(i).map(baseButton));
    list.append(el('h3',c,'groupName'),group);
   });
   return;
  }
  let rows=words.filter(v=>v.base===state.base);
  const theme={走:'想写怎样的“走”？',跑:'想写怎样的“跑”？',跳:'想写怎样的“跳”？',打:'这里的“打”是什么意思？',拿:'拿的是什么？',放:'东西是怎么放的？',时间快:'怎样写出时间过得快？',舍不得:'舍不得什么？',看:'你是怎样看的？',说:'这句话是怎样说的？'};
  if(q){
   const options=v=>[v.title,...(v.aliases||[]),...v.options.map(o=>o.name)].map(norm);
   rows=words.filter(v=>v.options.some(o=>norm(o.name)===q));
   if(!rows.length)rows=words.filter(v=>options(v).includes(q));
   const hit=v=>v.options.some(o=>norm(o.name)===q)?3:norm(v.title)===q?2:1;
   rows.sort((x,y)=>hit(y)-hit(x));
   if(!rows.length)rows=words.filter(v=>[...options(v),norm(v.plain),norm(v.sub)].some(s=>s.includes(q)));
   if(!rows.length&&q.length>1){
    const bases=unique(resultList(q).map(v=>v.base));
    rows=words.filter(v=>bases.includes(v.base));
   }
   heading(rows.length?'“'+state.query+'”的用法':'没找到相关词语',()=>{search('');input.focus()});
  }else{
   const base=state.base,w=readings[base];
   const h=heading(theme[base]||'“'+base+'”可以怎样写？');
   const row=rows.find(r=>r.options.some(o=>o.featured));
   if(row){
    const pick=row.options.find(o=>o.featured);
    h.append(button('精选 · '+pick.name,e=>openWord(e.currentTarget,row,pick),'readBase'));
   }
   if(w)h.append(button('原文选读 · '+w.ids.length,e=>openReadings(e.currentTarget,base),'readBase'));
   const links=[...h.querySelectorAll('.readBase')];
   if(links.length){
    const actions=el('div','','wordExtras');
    actions.append(...links);h.append(actions);h.classList.add('wordHeading');
   }
  }
  const multi=unique(rows.map(v=>v.base)).length>1;
  keys.hidden=state.cat<0||!!q;

  if(!keys.hidden)keys.append(...baseKeys(state.cat).map(baseButton));
  renderRows(rows,v=>wordRow(v,multi));
  if(q)moreQuotes(q);
 }
 function showSentences(q){
  keys.hidden=true;
  const rows=q?resultList(q):scenes.filter(v=>state.cat<0||v.cat===state.cat)
   .sort((a,b)=>Number(!!b.compare)-Number(!!a.compare));
  if((!q&&[4,-1].includes(state.cat))||(q.length>=2&&[stage.plain,'上台发言','演讲','发言','紧张','讲话','讲稿'].some(k=>norm(k).includes(q)||q.includes(k))))rows.unshift(stage);
  heading(q?'和“'+state.query+'”有关的句子':'想把哪一句写具体？',q?()=>search(''):null);
  renderRows(rows,sentenceRow);
  if(q)moreQuotes(q);
 }
 function matchQuote(r,q){
  return !q||lookup.get(r.id).some(t=>t.includes(q));
 }
 function moreQuotes(q){
  const n=citations.filter(r=>matchQuote(r,q)).length;
  if(!n)return;
  const query=state.query;
  list.append(button('在例句库查看 '+n+' 条原句 →',()=>{
   Object.assign(modes.quote,{cat:-1,group:'',query});select('quote');
  },'crossRead'));
 }
 function showQuotes(q){
  keys.setAttribute('aria-label','例句来源');
  for(const group of ['','名家选读','其他选文','站内范文']){
   keys.append(toggle(group||'全部来源',()=>{state.group=group;render()},group===state.group));
  }
  const rows=citations.filter(r=>(state.cat<0||state.cat===r.cat)&&(!state.group||r.group===state.group)&&matchQuote(r,q));
  if(q){
   const score=r=>norm(r.quote)===q||norm(r.id)===q?6:
    norm(r.author)===q||r.focus===q?5:r.bases.includes(q)?4:norm(r.quote).includes(q)?3:2;
   rows.sort((a,b)=>score(b)-score(a));
  }
  const h=heading(rows.length?rows.length+' 条例句':'没找到相关例句');
  h.querySelector('h2').setAttribute('aria-live','polite');
  if(q)h.append(button('清空搜索',()=>{search('');input.focus()},'readBase'));
  else if(state.group||state.cat>=0)h.append(button('清除筛选',resetQuotes,'readBase'));
  renderRows(rows,quoteRow);
 }
 function category(i){
  state.cat=i;if(mode!=='quote')state.query='';
  if(mode==='word'&&i>=0)state.base=baseKeys(i)[0];
  render();
 }
 function resetQuotes(){
  Object.assign(modes.quote,{group:'',query:''});category(-1);
 }
 function start(){
  Object.assign(modes.word,{cat:0,base:'跑',query:''});select('word');
 }
 let writing;
 function select(which){
  if(requireParts([which==='sentence'?'writing':which],()=>select(which),modes[which].label))return;
  overview();
  mode=which;state=modes[which];
  render();window.scrollTo(0,0);
 }
 function render(){
  const trigger=document.activeElement;
  const host=[keys,rail,list].find(n=>n.contains(trigger));
  const wasButton=host&&trigger.tagName==='BUTTON'&&trigger.getAttribute('aria-pressed')!=null;
  appendPage=null;
  const q=norm(state.query);
  for(const b of document.querySelectorAll('[data-upgrade]'))b.setAttribute('aria-pressed',String(b.dataset.upgrade===mode));
  const showWriting=mode==='sentence';
  $('writingHost').hidden=!showWriting;
  $('legacyExpressions').hidden=showWriting;
  if(showWriting){
   writing ||= window.ESSAY_WRITING.mount($('writingHost'),{favorite,openRead});
   return;
  }
  writing?.close();
  $('toggleCategories').textContent=state.cat<0||q&&mode!=='quote'?'全部分类':categories[state.cat];
  rail.replaceChildren(...['全部分类',...categories].map((label,i)=>toggle(label,()=>category(i-1),
   state.cat===i-1&&(!q||mode==='quote'),i?'':'allCategories')));
  input.placeholder=state.hint;input.setAttribute('aria-label',state.hint);
  $('searchUses').textContent=state.action;
  input.value=state.query;keys.classList.toggle('actionWords',mode==='word'&&state.cat===0);keys.replaceChildren();keys.hidden=false;
  keys.setAttribute('aria-label','基础词');
  $('showEvery').textContent=mode==='word'?'全部 '+new Set(words.map(w=>w.base)).size+' 个基础词':'全部分类';
  let picked=$('pickedWords');
  if(!picked){
   picked=button('精选用例',()=>{search('精选用例');window.scrollTo(0,0)},'readBase');
   picked.id='pickedWords';$('showEvery').after(picked);
  }
  picked.hidden=mode!=='word'||(state.cat===-1&&!q);picked.setAttribute('aria-pressed',String(q==='精选'||q==='精选用例'));
  $('browseQuotes').hidden=mode==='quote';
  list.replaceChildren();
  if(mode==='word')showWords(q);
  else showQuotes(q);
  if(wasButton){
   const next=host===list&&trigger.classList.contains('baseWord')?keys:host;
   next.querySelector('button[aria-pressed="true"]')?.focus({preventScroll:true});
  }
 }
 function search(raw){
  if(mode==='sentence')return writing.search(raw);
  input.blur();
  const q=norm(raw);
  if(mode==='word'&&words.some(v=>v.base===q))return showBase(q);
  if(mode==='word'&&(q==='精选用例'||q==='精选')){state.query=q;render();return}
  if(mode==='word'&&q&&categories.includes(q))return category(categories.indexOf(q));
  if(q&&requireParts(['word','terms','sentence','quote'],()=>search(raw),'查找相关表达'))return;
  state.query=q?raw.trim():'';
  render();
 }
 form.onsubmit=e=>{e.preventDefault();search(input.value)};
 input.oninput=()=>{if(!input.value&&state.query){state.query='';render()}};
 for(const b of document.querySelectorAll('[data-upgrade]'))b.onclick=()=>select(b.dataset.upgrade);
 $('showEvery').onclick=()=>{if(mode==='quote')resetQuotes();else category(-1);window.scrollTo(0,0)};
 $('browseQuotes').onclick=()=>select('quote');
 if(boot.has('word'))render();
 // Retain the open lesson, including expanded readings and the chosen comparison.
 function snapshot(){
  if(mode==='sentence'&&writing){
   const saved=writing.snapshot();
   return {tab:mode,sheet:saved.sheet,modal:saved.modal,restore(){
    if(mode!=='sentence'){overview();mode='sentence';state=modes.sentence;render()}
    saved.restore();
   }};
  }
  const tab=mode,options={...state},pages=Math.ceil(list.querySelectorAll('.useTable > *').length/12);
  const sheet=currentSheet,refs=groupRefs,y=detail.scrollTop,top=returnTop;
  const row=[...list.querySelectorAll('button')].indexOf(returnButton);
  const lesson=sheet?.content.dataset.example,base=sheet?.content.dataset.base;
  return {tab,lesson,base,sheet:sheet&&sheet.content.className+'|'+sheet.title,restore(){
   if(mode!==tab||Object.keys(options).some(k=>state[k]!==options[k])){
    if(detail.open)overview();
    mode=tab;state=modes[mode];Object.assign(state,options);render();
    for(let n=1;n<pages;n++)appendPage?.();
   }
   if(!sheet){overview();return}
   if(currentSheet?.content!==sheet.content||!detail.open){
    const b=list.querySelectorAll('button')[row]||sheet.b;
    groupRefs=refs;present(b,sheet.title,sheet.content,sheet.link,sheet.target,sheet.backLabel);
    returnTop=top;returnButton=b;
   }
   detail.scrollTop=y;
  }};
 }
 return {sync,openExample,hideWriting:()=>writing?.close(),get tab(){return mode},search,select,start,collections,bundles,countGroups,favorites,groupText,overview,snapshot,notice,get pending(){return storage.pending}};
};

;
});
