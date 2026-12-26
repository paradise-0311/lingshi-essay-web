'use strict';
window.ESSAY_IDS=["FW-0002","FW-0003","FW-0011","FW-0015","FW-0027","FW-0033","FW-0047","FW-0048","FW-0049","FW-0050","FW-0058","FW-0073","FW-0074","FW-0075","FW-0076","FW-0077","FW-0005","FW-0008","FW-0012","FW-0019","FW-0020","FW-0021","FW-0025","FW-0040","FW-0043","FW-0060","FW-0061","FW-0079","FW-0082","FW-0032","FW-0087","FW-0089","FW-0093","FW-0006","FW-0007","FW-0010","FW-0037","FW-0062","FW-0063","FW-0067","FW-0068","FW-0069","FW-0071","FW-0095","FW-0100","FW-0101","FW-0102","FW-0103","FW-0013","FW-0072","FW-0105","FW-0106","FW-0110","FW-0046","FW-0051","FW-0052","FW-0053","FW-0119","FW-0121","FW-0123","FW-0124"];
window.essayConnectParent=function(){
/* Bridge only: the supplied corpus and matching engine are unchanged. */
(() => {
  'use strict';
  const embedded = window.parent !== window;
  const $ = id => document.getElementById(id);
  const workbook = $('sourceWorkbook');
  if (workbook) {workbook.target = '_blank';workbook.rel = 'noopener';}
  if (!embedded) return;
  let lastCommand = 0;
  function report() {
    window.parent.postMessage({
      type:'kq:essay:status', essayCount:window.ESSAY_SMART_APP?.getStatus().essayCount ?? window.ESSAY_CORPUS?.essays?.length ?? 0,
      mode:$('smartPanel')?.hidden ? 'search' : 'match'
    }, '*');
  }
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data || event.data.type !== 'kq:essay:command') return;
    const command = event.data;
    if (!Number.isSafeInteger(command.id) || command.id <= lastCommand) return;
    lastCommand = command.id;
    const match = command.mode === 'match';
    $(match ? 'modeMatch' : 'modeClassic')?.click();
    if (typeof command.query === 'string') {
      const query = command.query.slice(0, match ? 6000 : 1000);
      if (match) window.ESSAY_SMART_APP.search(query);
      else window.ESSAY_APP.search(query);
    }
    report();
  });
  $('modeClassic')?.addEventListener('click', report);
  $('modeMatch')?.addEventListener('click', report);
  if (window.ESSAY_APP && window.ESSAY_SMART_APP) {
    window.parent.postMessage({type:'kq:essay:ready',essayCount:window.ESSAY_SMART_APP.getStatus().essayCount}, '*');
    report();
  }
})();

};
/* src/discover.js */
'use strict';
window.BASIC_EXAMPLES=[
  ['写动作',[
   [8,'我拿着一张报名表。',['用指尖拿','我捏着报名表的一角。','捏'],['用力握紧','我把报名表攥得皱巴巴的。','攥']],
   [29,'我朝车站门口看。',['在人群里找','我踮起脚，朝门口张望。','张望'],['仔细看清楚','我细细端详姐姐的脸。','端详']],
   [0,'他慢慢走到窗前。',['边走边想','他背着手，踱到窗前。','踱'],['走得很费力','他扶着墙，一步步挪到窗前。','挪']],
   [50,'我说：“妈妈，再坐一会儿吧。”',['怕别人听见','我凑到妈妈耳边，小声说：“再坐一会儿吧。”','小声说'],['想让她留下','我拉着妈妈的衣角，央求她再坐一会儿。','央求']],
   [31,'她笑了。',['忍着笑','她抿着嘴，嘴角却翘了起来。','抿着嘴'],['没忍住','她扑哧一声笑了出来。','扑哧']],
   [2,'她沿着跑道跑。',['不着急','她沿着跑道慢跑了两圈。','慢跑'],['快到终点','她朝终点那条白线飞奔过去。','飞奔']],
   [32,'她哭了。',['忍着眼泪','她仰起脸，眼泪在眼眶里打转。','打转'],['眼泪落下来','一颗泪珠滚下来，落在作业本上。','滚下来']],
   [10,'他把书包放在桌上。',['怕吵醒人','他托着书包底，轻轻搁在桌上。','搁'],['正在生气','他把书包往桌上一撂，铅笔滚到了地上。','撂']],
   [21,'他坐在凳子上。',['坐得笔直','他端坐在凳子上，两手放在膝头。','端坐'],['累坏了','刚跑完两圈，他就瘫坐在长凳上。','瘫坐']],
   [52,'我问爷爷为什么。',['接着往下问','爷爷刚说完，我又追问了一句。','追问'],['没听清','我凑近了些，又问了一遍。','又问了一遍']]
  ]],
  ['写心情',[
   [61,'比赛前，我很紧张。',['看手脚','我的脚尖微微发颤。','发颤'],['听声音','四周一静，我就听见了自己的心跳。','心跳']],
   [62,'妹妹很高兴。',['一下子','妹妹拍着手跳了起来。','跳了起来'],['坐不住','妹妹刚坐下，又笑着站了起来。','又笑着站了起来']],
   [63,'想起外婆，我很难过。',['说不出话','一提到外婆，我的嗓子就哽住了。','哽住'],['忍住眼泪','我低下头，悄悄眨了好几下眼睛。','眨']],
   [64,'我很害怕。',['躲起来','老师朝这边一看，我就把脸藏进书后。','藏'],['往后退','轮到我了，我却往后退了半步。','退了半步']],
   [66,'我很着急。',['赶时间','鞋跟还没提好，我就冲去开门。','冲'],['等不到人','我在门口来回踱步，不时看一眼表。','来回踱步']],
   [68,'爸爸很生气。',['不出声','爸爸脸色一沉，放下了筷子。','一沉'],['提高声音','爸爸连名带姓地叫了我一声。','连名带姓']],
   [69,'我犹豫了。',['手上','我把报名表递出去，又缩回了手。','缩回'],['脚下','我在办公室门口来回走了三趟。','来回走']],
   [71,'妈妈很担心我。',['看动作','妈妈一遍遍拨着我的号码。','一遍遍'],['听说话','我刚接通电话，她就连声问我在哪儿。','连声问']],
   [72,'我很感动。',['眼睛','我鼻子一酸，眼眶也热了。','眼眶也热了'],['声音','那句“谢谢”一出口就带了哭腔。','哭腔']],
   [67,'我盼望着放假。',['数日子','我每天睡前都要数一遍还剩几天。','数一遍'],['看时间','最后一节课，我总忍不住抬头看钟。','看钟']]
  ]],
  ['写景物',[
   [74,'起风了。',['风小','花丛轻轻起伏。','起伏'],['风大','风兜住了我的外套，把我往后拽。','拽']],
   [75,'窗外下着雨。',['看屋檐','檐下的水珠连成了一条线。','连成'],['听窗户','雨点噼里啪啦地敲着玻璃。','敲']],
   [78,'阳光照进教室。',['看位置','一小块阳光落在我的书角上。','落在'],['看变化','下课时，阳光已经爬到了桌边。','爬到']],
   [79,'月光照下来。',['看地面','月光铺满了石板路。','铺满'],['隔着树叶','月光从叶缝里漏下来。','漏下来']],
   [81,'夜里下雪了。',['刚开始','几片雪花飘到窗前。','飘'],['一夜过去','早晨推开门，雪已经没过了鞋面。','没过']],
   [82,'院子里的花开了。',['刚开','花苞裂开了一道小缝。','裂开'],['开满枝头','一朵挨着一朵，枝条都压弯了。','挨着']],
   [90,'教室里很安静。',['听细小声响','我听见笔尖在纸上沙沙地响。','沙沙'],['看同学','全班都低着头，好一会儿才有人翻页。','好一会儿']],
   [87,'走廊里很热闹。',['看人','一下课，走廊里就挤满了人。','挤满'],['听声音','笑声从走廊这头一直传到那头。','传到']],
   [94,'天真冷。',['写手','我把手往袖子里又缩了缩。','缩了缩'],['写呼气','一张口，眼前就冒出一团白气。','白气']],
   [95,'天真热。',['写人','汗珠顺着下巴往下滴。','滴'],['写物','刚买的冰棍已经开始往手上淌水了。','淌水']]
  ]]
 ];

window.ESSAY_DISCOVER = function({openRead}){
 const $=id=>document.getElementById(id);
 function el(tag,txt='',cls=''){
  const e=document.createElement(tag);e.textContent=txt;e.className=cls;return e;
 }
 function btn(txt,fn,cls=''){
  const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b;
 }
 const bookId=n=>'FW-'+String(n).padStart(4,'0');
 const order=[25,93,2,79,15,75,49,19,77,7,89,71].map(bookId);
 const library=[...new Set([...order,...STUDY.essays.keys()])];
 let index=0;
 function feature(){
  const id=library[index],book=STUDY.essays.get(id),sample=ESSAY_COURSE[id].detail;
  const hero=el('section','','readingHero');
  hero.setAttribute('aria-label','范文选段');
  const actions=el('div','','pickActions');
  const read=()=>openRead(id,sample.pid,sample.word);
  const quote=btn(sample.quote,read,'readQuote');
  const swap=btn('换一段',()=>{
   index=(index+1)%library.length;feature();
   $('readingPick').querySelector('.swapQuote').focus({preventScroll:true});
  },'swapQuote');
  actions.append(btn('读《'+book.title+'》第 '+sample.pid.slice(1)+' 段',read,'jumpText'),swap);
  hero.append(quote,actions);
  $('readingPick').replaceChildren(hero);
 }
 feature();
};

;
/* src/expression.js */
/* 查询只用当前页输入。收藏只记示范出处编号，旧素材沿用原来的存储格式。 */
'use strict';
window.ESSAY_EXPRESSION = function ({openRead,say,totalClips,bookmarks,onSave,onRemove}) {
 const {scenes,categories,basealias,sources,readings}=EXPRESSION_DATA;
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
 const index=scenes.map(v=>{
  const terms=[],literature=[];
  for(const o of v.options){
   const r=sources[o.source];
   entries.set(o.ref,{v,o:{...o,ink:unique([o.name,variants[o.name],...o.ink])},r});
   terms.push(o.name,...o.ink);
   if(r)literature.push(r.title,r.author,r.quote);
  }
  return {v,terms:unique(terms.concat(v.aliases).map(norm)),refs:literature.map(norm),
   aliases:unique((basealias[v.base]||[]).map(norm)),plain:norm(v.plain),title:norm(v.title)};
 });
 const citations=Object.values(sources);
 const words=WORD_USES.map(v=>({...v,options:v.options.map((o,i)=>({
  ...o,ink:unique([o.name,...o.ink]),ref:'word.'+v.id+'.'+i
 }))}));
 for(const v of words)for(const o of v.options)entries.set(o.ref,{v,o});
 // 来自初版《改我的句子》的发言示范。借鉴只连接精选库中对应的原句。
 const stage={id:'speech',cat:4,base:'紧张',title:'上台发言',plain:'轮到我上台发言了，我很紧张。',
  options:[
   ['写开口前的停顿','清了清嗓子。第一句话到了嘴边，迟了半拍才说出来','把“紧张”落在开口前的半拍。适合马上要说话的时候。'],
   ['让讲稿留下痕迹','把讲稿攥得太紧，松开手，纸角已皱成一团','“攥”比“拿”多写了力度。有纸质讲稿时才这样写。',null,'攥'],
   ['写自己听见的声音','还没开口，就怕话筒把心跳声传到最后一排','用自己听见的声音写紧张。没有话筒时，试试写台下的声音。','S12','心跳']
  ].map(([name,line,why,source,word],i)=>({ref:'speech.'+i,name,lines:['轮到我上台发言了，我'+line+'。'],why,source,ink:unique([line,word])}))};
 for(const o of stage.options)entries.set(o.ref,{v:stage,o,r:sources[o.source]});
 // 对读、范文跳转和单句收藏共用同一份入选原摘。旧示范独立保留编号。
 const relatedUses=new Map(),relatedScenes=new Map();
 function link(map,id,item){
  if(!map.has(id))map.set(id,[]);
  map.get(id).push(item);
 }
 for(const v of words){
  if(!v.reading)continue;
  for(const id of v.reading.ids)link(relatedUses,id,v);
 }
 // Reviewed context + expression → essay number, paragraph, optional contrasting word.
 // Preview paragraphs are copied from the corresponding published source at build time.
 const paragraphs={
  '0.缓步':[8,4],'1.快步':[52,8],'3.蹒跚':[13,5],'3.踉跄':[15,3],
  '16.腾空':[82,2],'40.端详':[75,2],'40.打量':[87,4],'43.凝望':[74,5],
  '44.荡开':[32,5],'44.微笑':[3,4],'46.抿嘴':[47,3],'50.哽咽':[5,2],
  '52.花白':[48,6],'56.老茧':[20,7],'58.微微发颤':[75,2],'58.哆嗦':[123,6],
  '60.低语':[103,4],'60.喃喃':[87,3],'62.叮咛':[33,1],'62.叮嘱':[2,9],
  '62.唠叨':[33,5],'64.呼唤':[51,2],'66.惊呼':[60,2],'67.吆喝':[68,5],
  '78.愧疚':[40,2],'81.卷起':[119,4],'85.淅淅沥沥':[72,2],'88.幽香':[87,3],
  '90.弥漫':[47,6],'94.静谧':[15,6],'97.吞没':[73,7],'98.转眼间':[21,1],
  '99.短暂':[48,4],'101.珍藏':[20,7],'111.张望':[19,7],'114.回眸':[73,7],
  '116.品尝':[68,7],'118.大快朵颐':[49,6],'123.回锋':[7,5],'126.伫立':[74,5],
  '127.起身':[73,6],'130.端坐':[73,2],'155.一亮':[63,4],'159.怔住':[3,10],
  '162.俯身':[8,4],'181.拉长':[2,3],'182.漾开':[3,12],'188.应声':[51,2],
  '191.叮咛':[33,1],'201.点头':[77,8],'202.欲言又止':[20,2],'221.懊恼':[33,4,'懊悔'],
  '222.内疚':[50,3],'222.自责':[50,3],'224.牵挂':[76,8],'227.湿润':[15,7],
  '251.新绿':[121,6],'252.碧绿':[73,3],'252.墨绿':[46,3],'254.倒映':[73,5],
  '267.震耳':[20,1],'267.刺耳':[93,2],'270.咔嚓':[101,3],'273.冻僵':[13,3],
  '276.渗出':[27,2],'285.酸痛':[40,4],'299.并肩':[2,4],'307.探路':[15,6],
  '313.记得':[15,2],'323.一遍遍':[43,3],'323.反复':[33,6],'330.接过':[49,3],
  '333.历历在目':[123,6],'335.读懂':[32,5],'335.恍然':[58,5],'336.体会':[6,7],
 };
 function matchedScene(v,o){
  // A flushed face after exercise and a blush of embarrassment have different causes.
  if(v.title==='运动过后'&&o.name==='通红')return null;
  const match=scenes.find(s=>s.base===v.base&&s.options.some(k=>k.name===o.name));
  return match?entries.get(match.options.find(k=>k.name===o.name).ref):null;
 }
 function bestOption(v,r){
  return v.options.find(o=>r.ink.includes(o.name))
   ||v.options.find(o=>r.ink.some(t=>t.includes(o.name)))||v.options[0];
 }
 for(const e of entries.values())if(e.r)link(relatedScenes,e.r.id,e);
 const lookup=new Map(citations.map(r=>[r.id,unique([
  r.id,r.title,r.author,r.quote,r.focus,r.tier,r.group,categories[r.cat],...r.bases,
  r.handout?'讲义选文':'',...(relatedUses.get(r.id)||[]).flatMap(v=>[v.base,v.title,v.plain]),
  ...(relatedScenes.get(r.id)||[]).flatMap(({v,o})=>[v.title,v.base,o.name,...o.ink])
 ]).map(norm)]));
 const clipKey=r=>'quote.'+r.id;
 const levels=['换个说法','写得更具体','放进情境'];
 // 旧收藏保留完整示范，单句收藏另存其层次。
 for(const [ref,{v,o,r}] of [...entries]){
  if(o.lines.length===1)continue;
  o.lines.forEach((line,i)=>entries.set(ref+'.line'+i,{v,r,o:{...o,ref:ref+'.line'+i,lines:[line]},level:i}));
 }
 for(const r of citations)entries.set(clipKey(r),{excerpt:r});
 const idKey='ls.essay.expression.stars.v1';
 let saved=[];
 try{
  const old=JSON.parse(localStorage.getItem(idKey)||'[]');
  if(Array.isArray(old))saved=unique(old.filter(s=>typeof s==='string'));
 }catch{}
 const favorites=()=>saved.map(k=>entries.get(k)).filter(Boolean);
 const toText=({v,o,r,excerpt:t})=>t?
  [t.title+(t.pid?'　第'+t.pid.slice(1)+'段':''),t.quote,t.teaching].join('\n'):
  [v.title+' · '+o.name,v.plain,...o.lines,o.why,r&&'对读　'+r.title+'　'+r.quote].filter(Boolean).join('\n');
 let groupRefs=[];
 const storage=bookmarks(saved,next=>localStorage.setItem(idKey,JSON.stringify(next)),updateSaves);
 const notice=host=>storage.notice(host,saved);
 function updateSaves(){
  totalClips(countGroups());
  document.querySelectorAll('[data-keep-ref]').forEach(setStar);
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
  part.append(head(v.title+' · '+o.name,o.ref,null,archive),el('p','练习句　'+v.plain,'wordPlain'));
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
   const key=e.excerpt?e:e.level==null?e.v:'steps.'+e.v.id+'.'+e.v.base+'.'+(e.o.ref.startsWith('word.')?'word':'sentence');
   if(!sets.has(key))sets.set(key,[]);
   sets.get(key).push(e);
  }
  const order=e=>e.v.options.findIndex(o=>o.ref===e.o.ref.replace(/\.line\d+$/,''));
  return [...sets.values()].map(group=>group.sort((a,b)=>order(a)-order(b)||(a.level??0)-(b.level??0)));
 }
 function countGroups(){return bundles(favorites()).length}
 function collectionTitle(group){
  const {v,o,level}=group[0];
  return v.title+(level!=null&&group.every(e=>e.o.name===o.name)?' · '+o.name:'');
 }
 function caption(group,e){
  if(e.level==null)return e.o.name;
  return (group.some(x=>x.o.name!==e.o.name)?e.o.name+' · ':'')+levels[e.level];
 }
 function groupText(group){
  if(group.length===1)return toText(group[0]);
  const lines=[collectionTitle(group),group[0].v.plain];
  for(const [i,e] of group.entries()){
   lines.push(caption(group,e),...e.o.lines);
   if(group[i+1]?.o.name!==e.o.name)lines.push(e.o.why,e.r&&'对读　'+e.r.title+'　'+e.r.quote);
  }
  return lines.filter(Boolean).join('\n');
 }
 function collections(groups){
  return groups.map(group=>{
   if(group.length===1)return card(group[0],true);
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
   return box;
  })
 }
 function original(v){
  const line=el('div','','originalLine');
  line.append(el('span','练习句'),el('p',v.plain,'wordPlain'));return line;
 }
 function steps(entry,expanded=false){
  const {v,o,r}=entry;
  const panel=el('div','','wordSteps');
  groupRefs=o.lines.map((_,i)=>o.ref+'.line'+i);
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
  74:'风小|风大',75:'近看屋檐|远看柳树',77:'看落日|看灯光',79:'看院子|看屋脊',82:'藏在叶间|挤满枝头',
  84:'看波光|看水泡',85:'贴水掠过|突然飞起',86:'看掉漆处|看提手',88:'闻到香味|被香味叫醒',
  90:'人声渐小|听见笔声',93:'声音从哪来|和什么交织',94:'缩手缩脖|呼出白气',101:'快睡着了|已经睡熟',
  102:'时间溜走|意犹未尽',103:'多走一遍|留住蝉声',104:'写眼神|写双手',109:'闻到熟悉的香味|看到旧物',112:'并肩走|挨着坐'
 };
 const angles=v=>directions[v.id]?.split('|')||[v.title];
 const extras=new Map((window.BASIC_EXAMPLES||[]).flatMap(([,rows])=>rows.map(([id,...pair])=>[id,pair])));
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
  if(extras.has(v.id)){
   const [plain,...variants]=extras.get(v.id),extra=el('details','','moreExamples');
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
  if(!detail.open)detail.showModal();
  else $('backToSamples').focus({preventScroll:true});
  detail.scrollTop=0;updateSaves();
 }
 function readingCard(r,archive=false,solo=false){
  const part=el('section','','wordChoice excerptCard');
  part.dataset.excerpt=r.id;
  if(solo)part.append(el('h3',r.title,'excerptTitle'));
  else part.append(head(r.title,clipKey(r),null,archive));
  part.append(example(r.quote,r.ink));
  part.append(el('p',r.teaching,'wordWhy'));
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
  const w=readings[base],box=el('article','','wordScene');
  groupRefs=w.ids.map(id=>clipKey(sources[id]));
  for(const id of w.ids)box.append(readingCard(sources[id]));
  box.append(el('h3','练一练','readingTitle'),el('p',w.exercise,'wordWhy'));
  present(b,'“'+base+'”的原文选读',box,'看“'+base+'”的句子 →',()=>{select('sentence');search(base)});
 }
 function openExcerpt(b,r){
  const box=el('article','','wordScene singleExcerpt');
  groupRefs=[clipKey(r)];
  box.append(readingCard(r,false,true));
  if(r.compare){
   box.append(el('h3','一起读','readingTitle'));
   for(const id of r.compare)box.append(readingCard(sources[id]));
  }
  const uses=relatedUses.get(r.id)||[],models=relatedScenes.get(r.id)||[];
  const bases=unique([...r.bases,...uses.map(v=>v.base),...models.map(e=>e.v.base)]).filter(k=>readings[k]);
  const choices=el('div','','readingRoutes');
  for(const v of uses){
   const option=bestOption(v,r);
   const jump=button('',()=>openWord(b,v,option));
   jump.append(el('span',v.base+' · '+v.title),arrow());choices.append(jump);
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
 function examplePassage(v,o){
  if(!openRead)return;
  const link=paragraphs[v.id+'.'+o.name];
  if(!link)return;
  const [n,p,word=o.name]=link,id='FW-'+String(n).padStart(4,'0'),pid='P'+p;
  const book=window.ESSAY_PREVIEW[id],line=book?.lines[pid];
  if(!line?.includes(word))return;
  const at=line.indexOf(word),before=line.slice(0,at),after=line.slice(at+word.length);
  let left=before.split(/[。！？]/).slice(-1)[0],right=after.match(/^[^。！？]*[。！？]?/)[0];
  if(left.length>42)left='…'+left.slice(-36);
  if(right.length>60)right=right.slice(0,54)+'…';
  const section=el('section','','readingSet passage'),title=word===o.name?'范文中的“'+word+'”':'近义词对读 · '+word;
  const buttonText='读《'+book.title+'》第 '+p+' 段 →';
  section.append(el('h3',title,'readingTitle'),example(left+word+right,[word]),
   button(buttonText,()=>openRead(id,pid,word),'link'));
  return section;
 }
 function pairedReadings(box,v,chosen){
  const passage=examplePassage(v,chosen);
  if(passage)box.append(passage);
  const ids=(v.reading?.ids||[]).filter(id=>!box.querySelector('[data-keep-ref="'+clipKey(sources[id])+'"]'));
  const score=id=>sources[id].ink.some(t=>t.includes(chosen.name))?1:0;
  ids.sort((a,b)=>score(b)-score(a));
  if(!passage||!ids.length)addReadings(box,{ids});
  else{
   const extra=el('details','','moreExamples');
   extra.append(el('summary','更多原文选读'));
   for(const id of ids)extra.append(readingCard(sources[id]));
   box.append(extra);
  }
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
 function compareSentences(b,v,chosen){
  const box=el('article','','wordScene comparison');
  box.append(original(v));
  const options=[chosen,...v.options.filter(o=>o!==chosen)];
  groupRefs=options.map(o=>o.ref+'.line2');
  options.forEach((o,i)=>{
   const row=el('section','','wordChoice tint'+(i%3));
   row.append(head(o.name,groupRefs[i],i),example(o.lines[2],o.ink),el('p',o.why,'wordWhy'));
   box.append(row);
  });
  if(v.compareTip)box.append(el('p',v.compareTip,'compareWords'));
  pairedReadings(box,v,chosen);
  presentComparison(b,v.title+'　/　对照写法',box);
 }
 function openWord(b,v,chosen){
  const box=el('article','','wordScene wordLesson');
  const choices=el('div','','wordKeys detailKeys'),sample=el('div');
  const readingsBox=el('div');
  function destination(o){
   const entry=matchedScene(v,o);
   if(!entry)return {link:'对照这几种写法 →',target:()=>compareSentences(b,v,o)};
   return {link:'看“'+o.name+'”的句子 →',target:()=>openSentence(b,entry.v,entry,{v,o})};
  }
  function choose(o){
   [...choices.children].forEach((c,i)=>c.setAttribute('aria-pressed',String(v.options[i]===o)));
   const entry=entries.get(o.ref);
   sample.replaceChildren(el('p',o.why,'wordWhy'),original(v),steps(entry));
   readingsBox.replaceChildren();pairedReadings(readingsBox,v,o);
   if(currentSheet?.content===box){
    Object.assign(currentSheet,destination(o));
    related.textContent=currentSheet.link;related.onclick=currentSheet.target;
   }
  }
  for(const o of v.options)choices.append(button(o.name,()=>choose(o)));
  choose(chosen);box.append(choices,sample);
  if(v.compareTip){
   const tip=el('section','','wordCompare');
   tip.append(el('h3','辨一辨','readingTitle'),el('p',v.compareTip,'readingNote'));
   box.append(tip);
  }
  box.append(readingsBox);
  const {link,target}=destination(chosen);
  present(b,v.base+'　/　'+v.title,box,link,target);
 }
 function openSentence(b,v,ref=null,from=null){
  const index=ref?v.options.findIndex(o=>o.ref===ref.o.ref):-1;
  const title=index>=0?angles(v)[index]||v.title:v.title;
  const box=scene(v,ref);
  if(from){
   pairedReadings(box,from.v,from.o);
   presentComparison(b,v.base+'　/　'+title,box);return;
  }
  const choice=ref?.o||(v.options.length===1?v.options[0]:null);
  const use=choice&&words.find(w=>w.base===v.base&&w.options.some(o=>o.name===choice.name&&matchedScene(w,o)?.v===v));
  if(use)present(b,v.base+'　/　'+title,box,'看“'+choice.name+'”的用法 →',()=>openWord(b,use,use.options.find(o=>o.name===choice.name)));
  else present(b,v.base+'　/　'+title,box,'看“'+v.base+'”的用法 →',()=>{select('word');showBase(v.base)});
 }
 function wordRow(v,multi){
  const row=el('div','','useRow');
  const open=e=>openWord(e.currentTarget,v,v.options[0]);
  const terms=el('div','','useTerms');
  terms.style.setProperty('--columns',v.options.length);
  if(v.options.length>3||v.options.some(o=>o.name.length>3))row.classList.add('wideTerms');
  for(const o of v.options){
   const b=button('',e=>openWord(e.currentTarget,v,o));
   b.append(el('span',o.name));
   if(o.name===state.query)b.className='hit';
   terms.append(b);
  }
  const context=button((multi?v.base+' · ':'')+v.title,open,'useContext');
  context.append(arrow());
  row.append(context,terms);return row;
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
  if(reset)head.append(button('返回分类',reset));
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
  if(!rows.length)table.append(el('p','暂时没找到，可以换个分类看看。','emptyMessage'));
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
  if(state.cat===-1&&!q){
   keys.hidden=true;
   heading('全部基础词');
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
   const options=v=>[v.title,...v.aliases,...v.options.map(o=>o.name)].map(norm);
   rows=words.filter(v=>options(v).includes(q));
   if(!rows.length)rows=words.filter(v=>[...options(v),norm(v.plain),norm(v.sub)].some(s=>s.includes(q)));
   if(!rows.length&&q.length>1){
    const bases=unique(resultList(q).map(v=>v.base));
    rows=words.filter(v=>bases.includes(v.base));
   }
   heading('“'+state.query+'”的用法',()=>search(''));
  }else{
   const base=state.base,w=readings[base];
   const h=heading(theme[base]||'“'+base+'”可以怎样写？');
   if(w)h.append(button('原文选读 · '+w.ids.length,e=>openReadings(e.currentTarget,base),'readBase'));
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
  const h=heading(rows.length+' 条例句');
  h.querySelector('h2').setAttribute('aria-live','polite');
  if(q||state.group||state.cat>=0)h.append(button('重置',resetQuotes,'readBase'));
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
 function select(which){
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
  $('toggleCategories').textContent=state.cat<0||q&&mode!=='quote'?'全部分类':categories[state.cat];
  rail.replaceChildren(...['全部分类',...categories].map((label,i)=>toggle(label,()=>category(i-1),
   state.cat===i-1&&(!q||mode==='quote'),i?'':'allCategories')));
  input.placeholder=state.hint;input.setAttribute('aria-label',state.hint);
  $('searchUses').textContent=state.action;
  input.value=state.query;keys.classList.toggle('actionWords',mode==='word'&&state.cat===0);keys.replaceChildren();keys.hidden=false;
  keys.setAttribute('aria-label','基础词');
  $('showEvery').textContent=mode==='word'?'全部 100 个基础词':'全部分类';
  $('browseQuotes').hidden=mode==='quote';
  list.replaceChildren();
  if(mode==='word')showWords(q);
  else if(mode==='sentence')showSentences(q);
  else showQuotes(q);
  if(wasButton){
   const next=host===list&&trigger.classList.contains('baseWord')?keys:host;
   next.querySelector('button[aria-pressed="true"]')?.focus({preventScroll:true});
  }
 }
 function search(raw){
  input.blur();
  const q=norm(raw);
  if(mode==='word'&&words.some(v=>v.base===q))return showBase(q);
  if(mode==='word'&&q&&categories.includes(q))return category(categories.indexOf(q));
  state.query=q?raw.trim():'';
  render();
 }
 form.onsubmit=e=>{e.preventDefault();search(input.value)};
 input.oninput=()=>{if(!input.value&&state.query){state.query='';render()}};
 for(const b of document.querySelectorAll('[data-upgrade]'))b.onclick=()=>select(b.dataset.upgrade);
 $('showEvery').onclick=()=>{if(mode==='quote')resetQuotes();else category(-1);window.scrollTo(0,0)};
 $('browseQuotes').onclick=()=>select('quote');
 render();
 // Retain the open lesson, including expanded readings and the chosen comparison.
 function snapshot(){
  const tab=mode,options={...state},pages=Math.ceil(list.querySelectorAll('.useTable > *').length/12);
  const sheet=currentSheet,refs=groupRefs,y=detail.scrollTop,top=returnTop;
  const row=[...list.querySelectorAll('button')].indexOf(returnButton);
  return {tab,sheet:sheet&&sheet.content.className+'|'+sheet.title,restore(){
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
 return {search,select,start,collections,bundles,countGroups,favorites,groupText,overview,snapshot,notice,get pending(){return storage.pending}};
};

;
/* src/app.js */
(()=>{
'use strict';
const boot=window.essayBoot;
const hasWords=!!(window.ESSAY_EXPRESSION&&window.EXPRESSION_DATA&&window.WORD_USES);
const $=id=>document.getElementById(id);
const make=(tag,txt='',cls='')=>{const e=document.createElement(tag);e.className=cls;if(txt!=null)e.textContent=txt;return e};
const node=(cls,...els)=>{const d=make('div','',cls);d.append(...els.filter(x=>x!=null));return d};
const button=(txt,fn,cls='link')=>{const b=make('button',txt,cls);b.type='button';b.onclick=fn;return b};
const toggle=(t,fn,on)=>{const b=button(t,fn,'opt');b.setAttribute('aria-pressed',String(!!on));return b};
const heading=(s,...x)=>node('sectionTitle',make('h2',s),...x);
const fold=(t,open=false)=>{const d=make('details');d.open=open;d.append(make('summary',t));return d};
const label=(t,cls='')=>make('span',t,'label '+cls);
const h=t=>make('h1',t),p=t=>make('p',t),hint=t=>make('p',t,'muted'),sub=t=>make('h3',t);
// Hydrate the shared reading model once, without recreating expression controls or browser history.
let canRead=false,canStudy=false,A,L,T,ps,books,ids,studyHeadings,shelves,topics,subjectById,natural,categoryByName,materials;
function activateReading(){
 if(canRead)return;
 if(!window.ESSAY_READING_READY)throw new Error('Reading data unavailable');
 A=STUDY;L=LESSONS;T=A.dictionary;ps=A.entries;books=A.essays;
 canStudy=!!window.ESSAY_WORKSHOP;
 ids=[...A.ideas,...categories,...T.methods];
 studyHeadings=new Map(Object.entries(ESSAY_COURSE).flatMap(([id,z])=>z.angles.slice(1).map((a,i)=>[normalizedTitle(a.title),{id,a,index:i+1}])));
 shelves=A.shelves;topics=shelves.flatMap(g=>g.topics);
 subjectById=new Map(A.items.map(p=>[p.essay_id,topics.filter(t=>t.ids.includes(p.essay_id))]));
 natural=shelves.find(g=>g.domain==='nature');
 categoryByName=new Map(categories.map(c=>[c.name,{...c,ids:A.items.filter(v=>inCategory(v,c.id)).map(v=>v.essay_id)}]));
 categoryByName.set('文化体验',categoryByName.get('传统文化'));
 materials=ESSAY_MATERIALS({openRead,readActions,queryGuide,categories,run,editNote});
 window.ESSAY_DISCOVER?.({openRead});
 resumeCourse();
 canRead=true;
}
const waiting=$('readingWait');
let requestNumber=0;
function cancelReading(){
 ++requestNumber;
 if(waiting.open)waiting.close();
}
waiting.oncancel=e=>{e.preventDefault();cancelReading()};
$('cancelWait').onclick=cancelReading;
window.addEventListener('popstate',cancelReading);
async function requestReading(action){
 if(canRead){action();return}
 const ticket=++requestNumber;
 const message=$('waitMessage'),retry=$('retryWait');
 message.textContent='正在加载范文和选材…';
 retry.hidden=true;
 // Avoid flashing a dialog on a warm cache.
 const show=setTimeout(()=>{if(ticket===requestNumber&&!waiting.open)waiting.showModal()},180);
 const slow=setTimeout(()=>{if(ticket===requestNumber)message.textContent='加载时间较长，可先返回，稍后再试。'},9000);
 const ok=await boot.loadReading();
 clearTimeout(show);clearTimeout(slow);
 if(ticket!==requestNumber)return;
 if(!ok){
  if(!waiting.open)waiting.showModal();
  message.textContent='范文和选材暂未加载。可直接重试，当前内容会保留。';
  retry.hidden=false;
  retry.onclick=()=>requestReading(action);
  return;
 }
 cancelReading();
 activateReading();
 action();
 document.dispatchEvent(new Event('essayresults'));
}
// A later tap must not be overwritten by a delayed jump.
document.addEventListener('click',e=>{if(!waiting.contains(e.target))cancelReading()},true);
// The two catalogues share labels and order. Keep the original corpus identifiers.
const categories=[
 ['material-family','家庭生活'],['material-school','校园生活'],['material-interest','兴趣特长'],
 ['material-social','社会生活'],['material-culture','传统文化'],['material-reading','阅读经历'],['nature','自然观察']
].map(([id,name])=>({id,name}));
const name=k=>ids.find(x=>x.id===k)?.name||'可以有几种读法';
const idea=p=>name(p.primary_intent?.intent_id),directions=v=>[v.primary_intent,...v.secondary_intents].filter(Boolean);
function secondaryIdea(x){
 const text=name(x.intent_id),tag=label(text,'soft');
 tag.title='也能读出 · '+text;
 tag.prepend(make('span','也能读出　','hidden'));
 return tag;
}
const marks=v=>node('chips',label(v.essay_id==='FW-0119'?'自然观察':name(v.material.primary)),...(v.teaching?[label(v.teaching.label,'guideLabel')]:[]),label(idea(v),'green'),...v.secondary_intents.map(secondaryIdea),label(v.actual_methods[0].student_name,'purple'));
const unique=v=>[...new Set(v.filter(Boolean))],focus=(n)=>{n.setAttribute('tabindex','-1');n.focus({preventScroll:true});n.scrollIntoView({block:'start'})};
const say=t=>{$('status').textContent=t;clearTimeout(say.id);say.id=setTimeout(()=>$('status').textContent='',2900)};
let mode='home',active=null,previous=null,results=null,focusIntent='',all=false,saved=[],stars=[],sessionOnly=false,reading='',noteDraft=null;
try{const db=JSON.parse(localStorage.getItem('ls.essay.2')||'{}');if(Array.isArray(db.stars))stars=db.stars.filter(k=>window.ESSAY_IDS.includes(k));if(Array.isArray(db.saved))saved=db.saved}catch{sessionOnly=true}
function totalClips(n){const total=n+saved.length+stars.length;$('saveCount').textContent=total?' · '+total:''}
// Separate durable bookmarks from additions that can only be exported in this tab.
function bookmarks(initial,write,render){
 let committed=new Set(initial),pending=false,removeFailed=false;
 const temporary=k=>!committed.has(k);
 function save(next){
  removeFailed=false;
  try{write(next);committed=new Set(next);pending=false;return true}
  catch{
   removeFailed=[...committed].some(k=>!next.includes(k));
   if(!removeFailed)pending=next.some(temporary);
   return false;
  }
 }
 function notice(host,items){
  host.replaceChildren();host.hidden=!pending&&!removeFailed;
  if(host.hidden)return;
  host.setAttribute('role','alert');
  const group=host.id==='bookAlert'?'范文':host.id==='wordAlert'?'表达':'';
  host.append(make('span',group+(removeFailed?'取消失败，原收藏已保留。请再点一次。':'收藏仅本页有效，刷新将丢失。')));
  if(pending)host.append(button('重试保存',()=>{
   const ok=save(items);
   render();
   if(!ok)host.querySelector('span').textContent=group?group+'仍未保存，请先导出。':'仍未保存，请到「我的素材库」导出。';
   else if(!host.closest('dialog'))say('已保存在此浏览器');
  }));
 }
 return {save,notice,temporary,get pending(){return pending},get removeFailed(){return removeFailed}};
}
const booksSaved=bookmarks(stars,next=>{
 localStorage.setItem('ls.essay.2',JSON.stringify({saved,stars:next}));sessionOnly=false;
},syncStars);
function persist(){
 sessionOnly=!booksSaved.save(stars);
 syncStars();
 if(!sessionOnly)say('已保存在此浏览器');
}
const offsets=new Map();
let startScroll=0;
// The keyboard can shrink just the visual viewport, or the whole window.
function watchEditing(){
 const viewport=window.visualViewport,nav=document.querySelector('header nav');
 let frame=0;
 function keepVisible(){
  frame=0;
  const field=document.activeElement;
  if(!field?.matches('input:not([readonly]),textarea:not([readonly])'))return;
  if(innerWidth>860){field.style.removeProperty('max-height');return}
  const top=viewport?.offsetTop||0;
  let start=top+12,end=top+(viewport?.height||innerHeight)-12;
  if(nav.offsetHeight)end=Math.min(end,nav.getBoundingClientRect().top-12);
  if(field.id==='phrase')start+=document.querySelector('.upgradeModes').offsetHeight;
  const available=Math.max(68,Math.floor(end-start));
  if(field.tagName==='TEXTAREA'){
   // Keep room for the save row when there is a short keyboard viewport.
   const reserve=field.id==='noteText'&&available<275?56:0;
   field.style.maxHeight=Math.max(72,available-reserve)+'px';
   // Some WebKit hosts leave a pasted caret below the text area's own scrollport.
   if(field.selectionStart===field.value.length)field.scrollTop=field.scrollHeight;
  }
  const r=field.getBoundingClientRect();
  if(field.id==='noteText'&&available<275)end-=56;
  if(r.bottom>end||r.top<start){
   const delta=Math.round(r.top-start-Math.max(0,(end-start-r.height)/2));
   if(delta)window.scrollBy(0,delta);
  }
 }
 function schedule(){
  if(!frame)frame=requestAnimationFrame(keepVisible);
 }
 document.addEventListener('focusin',schedule);
 document.addEventListener('input',e=>{
  if(e.target.tagName==='TEXTAREA'&&!e.isComposing)schedule();
 });
 document.addEventListener('compositionend',schedule);
 // Don't move the save button between a touch's pointerdown and click.
 document.addEventListener('focusout',e=>{
  const field=e.target;
  if(field.tagName==='TEXTAREA')setTimeout(()=>{
   if(field!==document.activeElement)field.style.removeProperty('max-height');
  },250);
 });
 window.addEventListener('resize',schedule);
 viewport?.addEventListener('resize',schedule);
}
watchEditing();
function manual(id,show,typing=false){
 const panel=$(id),trigger=document.querySelector('[aria-controls="'+id+'"]');
 if(show&&id==='ask')manual('materialSearch',false);
 if(show&&id==='materialSearch')manual('ask',false);
 if(!show&&id==='materialSearch'&&$('materialKey').value)materials.search('');
 trigger.setAttribute('aria-expanded',String(show));
 panel.hidden=!show;
 if(id==='searchShelf')showActiveFilters();
 if(show&&typing)panel.querySelector('textarea,input')?.focus();
}
for(const trigger of document.querySelectorAll('.manual')){
 const id=trigger.getAttribute('aria-controls');
 trigger.onclick=()=>manual(id,$(id).hidden,true);
}

function view(k,scroll=true,restore=false){
 if(k==='express'&&!hasWords)k='read';
 if(k!=='express'&&!canRead)return requestReading(()=>view(k,scroll,restore));
 if($('reader').open)$('reader').close();
 $('status').textContent='';
 offsets.set(mode,window.scrollY);
 mode=k;

 for(const m of ['home','express','read','notes'])$(m==='home'?'smartPanel':m).hidden=m!==k;
 for(const b of document.querySelectorAll('header [data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===k));
 if(k==='home'&&!restore)home();
 if(k==='read')filters();
 if(k==='notes')notebook();

 if(scroll)window.scrollTo(0,restore?(offsets.get(k)||0):0);
}
for(const b of document.querySelectorAll('header [data-view]'))b.onclick=()=>{
 if(mode==='express'&&b.dataset.view==='express'&&$('expressionDetail').open){express.overview();return}
 const target=b.dataset.view;
 if(target===mode&&mode==='home'&&!$('results').hidden){returnToMaterials();return}
 view(target,true,target!==mode);
};
document.querySelector('.brand').onclick=e=>{e.preventDefault();view('express');express.start()};


function home(){if(manualDraft){fillTopic(...manualDraft);manualDraft=null} $('start').hidden=false;$('results').hidden=true}
function workshop(id,stage=0,angleIndex=-1){
 if(!canStudy){openRead(id,'full');return}
 ESSAY_WORKSHOP.open(id,stage,{angleIndex,refresh:()=>{if(mode==='notes')notebook()}});
}
function resumeCourse(){
 const resume=window.ESSAY_WORKSHOP?.resume(),door=$('courseDoor');
 door.hidden=!resume;
 if(resume)door.replaceChildren(node('doorInfo',make('small','上次精读'),sub('《'+ps.get(resume.id).title+'》')),button('接着读 →',()=>workshop(resume.id,resume.step)));
}
window.addEventListener('studyexit',resumeCourse);

$('more').onclick=()=>{const show=$('limits').hidden;$('limits').hidden=!show;$('more').textContent=show?'－ 收起限制':$('extra').value?'＋ 已有限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',show);if(show)$('extra').focus()};
$('ask').onreset=()=>{active=previous=null;setTimeout(()=>{$('more').textContent='＋ 补充限制';$('limits').hidden=true;$('more').setAttribute('aria-expanded','false');$('prompt').focus()})};
let matching=false;
$('ask').onsubmit=e=>{
 e.preventDefault();
 const form=$('ask'),submit=$('submit'),input=$('prompt').value,extra=$('extra').value;
 if(matching)return;
 if(!input.trim()){say('先写下题目或想写的事。');$('prompt').focus();return}
 matching=true;
 form.setAttribute('aria-busy','true');submit.disabled=true;submit.textContent='正在审题…';
 $('prompt').blur();$('extra').blur();
 // Paint feedback before the synchronous matching step. Do not replace a newer view.
 requestAnimationFrame(()=>setTimeout(()=>{
  try{
   if(mode!=='home'||form.hidden||$('start').hidden||input!==$('prompt').value||extra!==$('extra').value)return;
   run(input,extra);
   document.dispatchEvent(new Event('essayresults'));
  }catch(error){
   home();manual('ask',true);say('这次没有完成审题。题目已保留，请重试。');console.error(error);
  }finally{
   matching=false;form.removeAttribute('aria-busy');submit.disabled=false;submit.textContent='开始审题';
  }
 },0));
};
let pickedTip='',manualDraft=null;
function fillTopic(input,extra){
 $('prompt').value=input;$('extra').value=extra;$('limits').hidden=!extra;$('more').textContent=extra?'－ 收起限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',String(!!extra));
}
function returnToMaterials(){
 home();window.scrollTo(0,startScroll);
}
function run(input,extra='',back=null,tip=''){
 if(!String(input||'').trim()){say('先写下题目或想写的事。');return}
 if(mode==='home'&&!$('start').hidden)startScroll=window.scrollY;
 if(mode!=='home'){startScroll=0;view('home',false)}
 $('prompt').blur();$('extra').blur();
 if(tip)manualDraft=[$('prompt').value,$('extra').value];else if(!$('start').hidden)manualDraft=null;
 fillTopic(input,extra);
 pickedTip=tip;previous=back;active=A.parse(input,extra);focusIntent='';all=false;display();
}
function insight(g,q){
 const source=g.body+'。'+g.pos;
 const rules=[
 [/凡人微光|普通人的力量|平凡的人也有光/,'一个普通人做了什么，让你停下脚步？试着写出那个微小的动作和你的变化。','把亲眼见到的细节和你猜测的经历分开。'],
 [/托物言志/,'你看到它经历了什么？哪一个动作让你佩服？','让事物的特点照见自己的志向。题目若要求写一次亲身受挫，还要有自己的经历。'],
 [/义卖|筹款/,'准备卖什么？怎样招徕第一位顾客？哪一笔交易让你记到现在？','写出你亲自参与的那个环节。'],
 [/钱包|失物/,'你在哪里发现东西不见了？谁把它送还给你？你还记得对方的话吗？','把捡到东西和归还东西的过程写具体。'],
 [/穿针/,'谁先拿起针？后来是谁接过它？留心两个人手上的动作。','台灯亮着无法证明当时是晚上。时间要按你真实的记忆写。'],
 [/饺子/,'和谁一起包？你哪一步没做好？对方做了什么，你再试时有什么不同？','只写外婆的关心会漏掉包饺子的过程。'],
 [/和好|误会|吵架|矛盾/,'什么事情让你们僵住了？谁先开口，哪句话改变了关系？','同学在场还不够，要写两个人之间的变化。'],
 [/扶起|搀扶|救人/,'遇到了什么情况？你做了什么？对方怎样回应？','写清谁帮助谁，别把自己得到的帮助写成帮助别人。'],
 [/诚实|诚信|认错/,'你面临什么选择？说出实话要付出什么代价？','勇敢参加活动与勇于承认错误有不同的关键行动。'],
 [/停电/,'灯熄灭前后发生了什么？黑暗中谁的动作让你记住了这一夜？','普通的夜晚经历不能替代停电。'],
 [/留灯/,'试写门刚打开的一刻。灯照在哪儿？桌上什么东西已经凉了？','把“妈妈很爱我”留到最后再决定是否需要写。'],
 [/学会|拿手好戏|本领/,'你卡在哪一个动作？改了哪里？后来怎么知道自己进步了？','写清练习的过程，光写会做以后的情景还不够。'],
 [/初一|初二|初三|年级/,'先确认是哪一学年的事。你当时在哪里，后来做出了什么选择？','别把不同学年的经历拼成同一件事。'],
 [/片段|短文|感想/,'只选一个能说明你想法的细节。它让你想到了什么？','按要求控制篇幅，不必照搬完整故事。'],
 [/成长|改变|努力|失败/,'先写“从前我会……”，再写“这一次我却……”。是什么改变了你？','把变化写在行动里，别只在结尾说自己长大了。'],
 [/亲情|陪伴|温暖|母亲|外婆|奶奶/,'想一想，有没有一个动作，过了很久你才看懂？','先找真实的相处细节，写出一个具体的时刻。']];
 const match=rules.find(a=>a[0].test(source));
 return match?match.slice(1):['最想写的是哪一刻？当时你做了什么，前后有什么不同？','看看题目要求写谁、什么时候、做了什么，再决定哪件事合适。']
}

function nearby(rows,g){
 const signals=g.clauses.filter(x=>x.signal),ranked=rows.map(r=>{
  const v=ps.get(r.essayId),hits=signals.filter(x=>x.test(v));
  const parts=v.actual_methods.flatMap(m=>m.evidence.map(e=>{
   const text=A.canonical(e.quote);
    const matches=hits.filter(t=>t.label.length>=2&&text.includes(A.canonical(t.label)));
    return {m,e,value:matches.length*5+Number(/细节刻画|谋篇布局/.test(m.method_name))+Number(/^[“「]/.test(e.quote))};
  })).sort((a,b)=>b.value-a.value);
  const score=hits.length*100+hits.filter(x=>v.event.terms.includes(x.label)).length*10+hits.filter(t=>t.kind==='情节').length*20+parts[0].value;
  return {v,r,score,...parts[0]}
 }).sort((a,b)=>b.score-a.score);
 return ranked.filter(x=>x.value>=5).slice(0,2)
}

const normalizedTitle=s=>String(s||'').normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,'');
function display(){
 $('status').textContent='';
 const q=active,src=q.parent||q,g=src.student,sys=src.system,box=$('results');
 $('start').hidden=true;box.hidden=false;box.replaceChildren();
 results=A.rank(q,{intent:focusIntent});
 const srcText=src.sourceText,notes=insight(g,src);
 const controls=node('actions',button('← 返回选材',returnToMaterials),button('修改题目',()=>{manualDraft=null;view('home');manual('ask',true,true)}),q.parent||previous?button('恢复原题',()=>{if(q.parent){active=q.parent;focusIntent='';display()}else run(previous.sourceText,previous.extra)}):null);
 box.append(controls);
 const title=q.promptType==='material'?'材料作文 · 自拟题目':q.title.replaceAll(',','，');
 box.append(h(title));
 if(normalizedTitle(srcText)!==normalizedTitle(title)){const orig=fold('查看完整题面');orig.append(make('p',srcText,'raw'));box.append(orig)}
 if(q.promptType==='choice'){
  if(g.extra)box.append(p('题目的要求　'+g.extra));
  box.append(sub('先选一道，再来补题'),node('actions',...q.titleOptions.map(t=>button(t,()=>run(t,q.extra,q),'go'))));focus(box);return
 }
 const needs=unique(g.clauses.filter(x=>!x.label.startsWith('核对')&&!x.label.startsWith('写到')).map(x=>x.label).concat([g.genre,g.coreMatter,...sys.intents.slice(0,2).map(x=>x.clue)]));
 const summary=node('brief',make('strong',g.mode==='craft'?'先选一种写法':g.mode==='inspire'?'从熟悉的生活找起':'审题笔记'),needs.length?node('chips',...needs.map(x=>label(x))):null,p(notes[0]),hint(notes[1]));
 if(g.extra)summary.append(p('题目的要求　'+g.extra));
 if(/校名|人名|真实姓名|真实地名|个人信息/.test(srcText+g.extra))summary.append(hint('交卷前检查一遍，按题目要求隐去真实姓名、校名等信息。'));
 if(g.short)summary.append(hint('这是短练习，下面只看局部写法。'));
 if(sys.intents.length&&g.mode==='match'){
  const selected=sys.intents.find(x=>x.id===focusIntent);
  const choose=fold(selected?'表达方向 · '+selected.name:'可以表达什么？',!!selected);
  const select=k=>{focusIntent=k;all=false;display()};
  choose.append(toggle('全部方向',()=>select(''),!focusIntent));
  for(const v of sys.intents)choose.append(node('choice',toggle(v.name,()=>select(v.id),focusIntent===v.id),p(L.directions[A.ideas.findIndex(i=>i.id===v.id)]||v.why)));
  summary.append(choose)
 }
 if(pickedTip&&!q.parent){
  const details=fold('看审题笔记');details.append(summary);
  const {id,angle}=pickedTip;
  box.append(node('brief',make('strong','可以从这里写起'),p(angle.focus),
   button('读《'+books.get(id).title+'》第 '+angle.pid.slice(1)+' 段 →',()=>openRead(id,angle.pid)),details));
 }else box.append(summary);
 const exercise=!pickedTip&&!g.extra&&!q.parent&&g.mode==='match'&&studyHeadings.get(normalizedTitle(src.sourceText));
 if(exercise){
  const {id,a,index}=exercise,from=ps.get(id);
  if(a.kind===2||results.all.some(x=>x.essayId===id&&x.lessonLink)){
   box.append(node('topicGuide',make('strong',a.kind===2?'容易用错的素材':'精读里的换题练习'),p('《'+from.title+'》　'+a.focus),button('回到这一题，看看怎样取舍 →',()=>workshop(id,3,index))));
  }
 }
 if(g.mode==='craft'||g.mode==='inspire'){
  if(g.mode==='craft'){
   const ix=/照应|开头/.test(g.t)?6:/结尾/.test(g.t)?5:3;
   const method=T.methods[ix],skill=L.skills[ix];
   box.append(node('brief',sub(skillLabels[skill[1]]||skill[1]),p(skill[2]),hint(skill[4]),button('去范文库看这种写法 →',()=>{clearFilters();F.stage=method.level;F.method=method.id;view('read')})));
  }else box.append(button('从一件小事找起 →',()=>view('home'),'go'));
 }else if(results.all.length){
  const count=all?Math.min(5,results.all.length):Math.min(3,results.all.length);
  box.append(heading(g.exact?'找到同名原文':q.titleStructure.incomplete?'先看这些选材':'可以参考的范文'));

  for(const r of results.all.slice(0,count))box.append(card(ps.get(r.essayId),r));
  if(results.all.length>3&&!all)box.append(button('再看 '+(Math.min(5,results.all.length)-3)+' 篇 ↓',e=>{
   const more=e.currentTarget;
   const added=results.all.slice(3,5).map(r=>card(ps.get(r.essayId),r));
   all=true;more.replaceWith(...added);
   added[0].querySelector('.title').focus({preventScroll:true});
   added[0].scrollIntoView({block:'nearest'});
  },'more'));
 }else{
  box.append(heading('先从自己的经历写起'),p('想想自己遇到过的事。哪一次最符合题目里的人物、时间和动作？先把那一刻写下来。'),button('按分类找素材 →',()=>view('home'),'go'));
 }
 const relatedClips=g.mode==='inspire'?[]:nearby(results.localReferences,g);
 if(relatedClips.length){
  const local=fold('学学这几句的写法，事情要按题目来选',!results.all.length);local.className='local';
  for(const {v,r:z,m,e} of relatedClips){
   const clip=node('clip',sub('《'+v.title+'》 · '+m.student_name),p(m.analysis),make('blockquote',e.quote),button('看第 '+e.paragraph_id.slice(1)+' 段上下文',()=>openRead(z.essayId,e.paragraph_id)));
   local.append(clip)
  } box.append(local)
 }
 if(results.all.length)box.append(node('actions',button('按分类找素材 →',()=>view('home')),button('记下我自己的经历 →',()=>editNote({title:g.material?'':title}))));
 focus(box)
}
function reference(id,r){
 const related=r.evidence.slice(0,2);
 const d=fold('从哪儿看出来？');
 d.append(marks(ps.get(id)),hint(r.topic?'可以从“'+r.topic+'”入手。':'看一看作者怎样选取动作。'));
 const aligned=r.basis?.filter(x=>!/^核对|^写到|^不写/.test(x));
 if(aligned?.length)d.append(hint('对应的要求　'+aligned.join('、')));
 if(r.adjust)d.append(p(r.adjust.replaceAll('先定题名。','先把题目补完整。').replaceAll('只取年级有据的片段，勿挪用其他学年的结果。','先想清是哪一年发生的事，别把不同年级的经历写到一起。').replaceAll('将结尾落在','结尾可以写写').replaceAll('提取“','从“').replaceAll('”中与“','”中选一段与“').replaceAll('”相关的亲历片段','”有关的亲身经历').replaceAll('劝勉的措辞','劝人的话')));
 for(const v of related)d.append(cite(id,v));
 if(r.boundary)d.append(hint(r.boundary));return d
}
function card(v,r=null){
 const id=v.essay_id,skill=v.actual_methods[0];
 const c=make('section','','entry');
 const info=node('cardHead',button(v.title,()=>openRead(id,'full'),'title'),r?label(r.exact?'同名原文':r.lessonLink?'精读改写题':r.level,r.grade==='A'?'green':''):L.samples[id]?label('示范篇','green'):null);
 c.append(info,p(v.event.scene));
 if(r){
  c.append(node('lesson',label(skill.student_name,'purple'),make('span',skill.analysis)));
  const tip=A.suggest(active,r)[0];
  if(tip)c.append(button('试用题目《'+tip.title+'》→',()=>{active=A.apply(active,tip);all=false;focusIntent='';display()},'suggest'));
  c.append(node('entryActions',reference(id,r)));
 }else{
  c.append(marks(v));
  if(mode==='read'&&filtersState.transfer)c.append(hint('还可以写　'+v.migration_intents.map(t=>name(t.intent_id)).join('、')));
  if(mode==='read'&&filtersState.practice)c.append(hint('练一练　'+v.transfer_methods.map(t=>t.student_name).join('、')));
 }
 c.append(readActions(id));
 return c
}
function readActions(id){
 const save=button(starText(id),()=>{
  star(id);
  if(mode==='notes')notebook();
 });
 save.dataset.star=id;save.setAttribute('aria-pressed',stars.includes(id));
 const actions=node('actions readActions',button('读全文',()=>openRead(id,'full')),button('学写法',()=>openRead(id),'studylink'),save);
 actions.setAttribute('role','group');actions.setAttribute('aria-label','《'+ps.get(id).title+'》');
 return actions
}

const filtersState={domain:'',group:'',direction:'',stage:'',method:'',transfer:false,practice:false,samples:false,count:10};
const F=filtersState;
const defaultFilters={...F};
function filters(){
 const trigger=document.activeElement;
 const triggerGroup=[$('readTopics'),$('filters')].find(n=>n.contains(trigger));
 const facet=trigger.closest('.facet')?.querySelector('strong')?.textContent;
 const box=$('filters');box.replaceChildren();
 const chips=[{id:'',name:'全部'},...categories];
 $('readTopics').replaceChildren(...chips.map(g=>toggle(g.name,()=>{
  F.domain=g.id;F.count=10;filters();
  const top=$('readTopics').closest('.catalogGrid');
  if(top.getBoundingClientRect().top<0)top.scrollIntoView({block:'start'});
 },g.id===F.domain)));
 const row=(t,arr,css)=>box.append(node('facet '+css,make('strong',t),node('choices',...arr)));
 function opt(k,v,n,fn){return toggle(n,()=>{F[k]=v;F.count=10;fn?.();filters()},F[k]===v)}

 if(F.domain){
  const g=shelves.find(t=>t.domain===F.domain.replace('material-',''));
  const row=node('gRelated',make('span','还可以找'));
  for(const t of g.topics)row.append(button(t.name,()=>{F.count=10;$('query').value=t.name;$('scope').value='all';filters();focus($('counts'))}));
  box.append(row)
 }
 row('想表达什么',[opt('group','','全部',()=>F.direction=''),...T.groups.map(g=>opt('group',g.id,g.name,()=>F.direction='')),toggle('只看改写方向',()=>{F.transfer=!F.transfer;filters()},F.transfer)],'green');
 if(F.group){
  const g=T.groups.find(t=>t.id===F.group);
  row('具体立意',[opt('direction','','本组全部'),...g.items.map(v=>opt('direction',v.id,v.name))],'green inset');
  if(F.direction)box.append(hint(L.directions[A.ideas.findIndex(k=>k.id===F.direction)]))
 }
 row('想学的写法',[opt('stage','','全部',()=>F.method=''),...['基础层','进阶层'].map(x=>opt('stage',x,x==='基础层'?'基础四法':'进阶四法',()=>F.method='')),toggle('只看可借写法',()=>{F.practice=!F.practice;filters()},F.practice)],'purple');
 if(F.stage)row('具体方法',[opt('method','','本层全部'),...T.methods.filter(x=>x.level===F.stage).map(x=>opt('method',x.id,skillLabels[x.name]||x.name))],'purple inset');
 list();
 if(triggerGroup){
  const next=[...triggerGroup.querySelectorAll('button')].find(b=>b.textContent===trigger.textContent&&
   b.closest('.facet')?.querySelector('strong')?.textContent===facet);
  next?.focus({preventScroll:true});
 }
}
// When a panel folds away, leave its active criteria one tap away.
function showActiveFilters(){
 const bar=$('activeFilters'),query=$('query'),scope=$('scope'),folded=!$('moreFilters').open;
 const tags=[];
 function add(s,remove){
  const chip=button(s,()=>{
   remove();F.count=10;filters();
   (bar.querySelector('button')||$('moreFilters').querySelector('summary')).focus({preventScroll:true});
  },'clearCriterion');
  chip.setAttribute('aria-label','取消筛选：'+s);chip.title=s;
  const close=make('span','×');close.setAttribute('aria-hidden','true');chip.append(close);
  tags.push(chip);
 }
 if($('searchShelf').hidden){
  if(query.value.trim())add('“'+query.value.trim()+'”',()=>query.value='');
  if(scope.value!=='all')add(scope.selectedOptions[0].text,()=>scope.value='all');
 }
 if(folded){
  if(F.group)add(T.groups.find(g=>g.id===F.group).name,()=>{F.group='';F.direction=''});
  if(F.direction)add(name(F.direction),()=>F.direction='');
  if(F.transfer)add('只看改写方向',()=>F.transfer=false);
  if(F.stage)add(F.stage==='基础层'?'基础四法':'进阶四法',()=>{F.stage='';F.method=''});
  if(F.method)add(skillLabels[name(F.method)]||name(F.method),()=>F.method='');
  if(F.practice)add('只看可借写法',()=>F.practice=false);
 }
 if($('searchShelf').hidden&&(tags.length||F.domain||F.group||F.stage||F.transfer||F.practice||F.samples)){
  tags.push(button('清除筛选',()=>{clearFilters();filters();$('moreFilters').querySelector('summary').focus({preventScroll:true})},'clearAll'));
 }
 bar.hidden=!tags.length;bar.replaceChildren(...tags);
}
$('moreFilters').addEventListener('toggle',showActiveFilters);
function list(){
 showActiveFilters();
 const val=$('query').value.trim(),scope=$('scope').value,term=findKey(val).replace(/细节描写/g,'细节刻画'),group=T.groups.find(t=>t.id===F.group);
 const alternatives=unique([term,term.replace(/母亲/g,'妈妈').replace(/父亲/g,'爸爸').replace(/细节刻画/g,'细节描写'),term.replace(/外婆/g,'姥姥').replace(/外公/g,'姥爷')]);
 const score=new Map(alternatives.flatMap(x=>A.search.search(x,{scope}).results.map((v,i)=>[v.essay.id,i])));
 const ranks=new Map(),topic=lookup(val),terms=scope==='all'&&/\s/.test(val)?new Set(queryGuide(val).ids):null;
 const filtered=A.items.filter(v=>{
  const a=F.transfer?v.migration_intents:directions(v),m=F.practice?v.transfer_methods:v.actual_methods,b=books.get(v.essay_id);
  if(F.samples&&!L.samples[v.essay_id])return false;
  if(F.domain&&!inCategory(v,F.domain))return false;
  if(F.transfer&&!a.length||group&&!a.some(x=>F.direction?x.intent_id===F.direction:group.items.some(t=>t.id===x.intent_id)))return false;
  if(F.stage&&!m.some(x=>F.method?x.method_id===F.method:x.method_level===F.stage))return false;
  if(!val)return true;
  if(topic&&((scope==='all')||(scope==='technique'&&isCraft(topic))||(scope==='content'&&!isCraft(topic)))){ranks.set(b.id,topic.ids.indexOf(b.id));return topic.ids.includes(b.id)}
  if(terms)return terms.has(b.id);
  const direct=scope!=='technique'&&A.canonical(v.title)===term,fields=[v.title,...v.event.terms,v.event.scene,...studentDomains(v).map(k=>k==='nature'?'自然观察':name(k)),...a.map(x=>name(x.intent_id)),v.narrative_focus,...wordsFor(b.id,scope)].join(' ');
  const exact=scope!=='technique'&&findKey(fields).includes(term);
  const method=scope!=='content'&&(wordsFor(b.id,'technique').some(x=>x===term)||m.some(x=>A.canonical(x.method_name+x.student_name+x.analysis+x.advice).includes(term)));
  const raw=scope!=='technique'&&A.canonical(b.body).includes(term);
  ranks.set(b.id,direct?-1000:exact?-200:method?-80:(score.get(b.id)??100));
  return direct||exact||method||raw||score.has(b.id)
 }).sort((a,b)=>(ranks.get(a.essay_id)||0)-(ranks.get(b.essay_id)||0));
  $('readingPick').hidden=!!(val||F.domain||F.group||F.method||F.stage||F.samples||F.transfer||F.practice);
  $('counts').replaceChildren(make('h2','找到 '+filtered.length+' 篇'),toggle('只看示范篇',()=>{F.samples=!F.samples;F.count=10;list();$('counts').querySelector('button').focus({preventScroll:true})},F.samples));
 $('library').replaceChildren(...filtered.slice(0,F.count).map(v=>{
  const entry=card(v);
  if(val&&scope!=='technique'){
   const hit=books.get(v.essay_id).paragraphs.find(k=>A.canonical(k.text).includes(term));
   if(hit)entry.querySelector('.readActions').before(button('第 '+hit.id.slice(1)+' 段含“'+val+'” ↗',()=>openRead(v.essay_id,hit.id),'paragraphHit'));
  }
  return entry
 }));
 if(!filtered.length)$('library').append(node('brief',p('这组条件暂时没有对应的范文。可以换个词，或从自己熟悉的生活找起。'),button('按分类找素材 →',()=>view('home'))));
 $('load').hidden=filtered.length<=F.count
}
function clearFilters(){Object.assign(F,defaultFilters);$('query').value='';$('scope').value='all'}
$('query').oninput=$('scope').onchange=()=>{F.count=10;list()};
$('reset').onclick=()=>{clearFilters();filters()};
$('load').onclick=()=>{
 const n=F.count;F.count+=10;list();
 const first=$('library').children[n];
 if(first){first.querySelector('.title').focus({preventScroll:true});first.scrollIntoView({block:'nearest'})}
};

// Search ordinary words and retain the source of the match so students can judge it at a glance.
const topicParent=t=>shelves.find(g=>g===t||g.topics.includes(t));
const isCraft=t=>topicParent(t)?.domain==='craft'||t.name==='托物言志';
const wordsFor=(id,scope)=>subjectById.get(id).filter(t=>!t.duplicate).filter(t=>scope==='all'||isCraft(t)===(scope==='technique')).flatMap(t=>[t.name,...t.aliases]);
const studentDomains=v=>v.essay_id==='FW-0119'?['nature']:A.domains(v);
const inCategory=(v,id)=>id==='nature'?natural.ids.includes(v.essay_id):studentDomains(v).includes(id);
const findKey=q=>A.canonical(q).replace(/街头画家|街头画者/g,'街头画师').replace(/牵牛花的韧性/g,'牵牛花');
const lookup=q=>categoryByName.get(q.trim())||A.guideFor(q)||(/^(非遗)$/.test(q)?shelves.find(g=>g.domain==='culture'):/^(亲情|家人)$/.test(q)?shelves[0]:null);
function queryGuide(val){
 const q=val.trim(),tag=lookup(q);
 if(tag)return {ids:tag.ids,tag};
 const pieces=findKey(q).split(/[\s、，,＋+]+/).filter(Boolean);
 const hits=[];
 for(const p of A.items){
  const id=p.essay_id,b=books.get(id),tags=wordsFor(id,'all');
  const main=findKey([b.title,p.event.scene,...p.event.terms,...p.material.people,...tags,...directions(p).map(d=>name(d.intent_id))].join(' '));
  const secondary=A.canonical(b.body+' '+b.techniques.map(x=>x.name).join(' '));
  const ranks=pieces.map(t=>A.canonical(b.title)===t?0:main.includes(t)?1:secondary.includes(t)?2:10);
  if(ranks.length&&ranks.every(n=>n<10))hits.push([id,Math.max(...ranks)])
 }
 return {ids:hits.sort((a,b)=>a[1]-b[1]).map(r=>r[0])}
}
function saveNote(x){
 x.id=x.id||Date.now()+'-'+Math.random().toString(36).slice(2,7);x.date=new Date().toLocaleDateString('zh-CN');
 const before=saved;
 saved=[x,...saved.filter(y=>y.id!==x.id)];persist();
 if(sessionOnly){
  saved=before;totalClips(express.countGroups());
  say('没有保存成功。请重试，或导出草稿。');
 }
}
// A draft belongs to this tab. Never replace a saved record before an explicit save.
const draftKey='ls.essay.draft.v1';
const hasDraft=()=>!!noteDraft&&['text','title'].some(k=>
 (noteDraft[k]||'')!==(saved.find(n=>n.id===noteDraft.id)?.[k]||''));
try{
 const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
 if(draft&&typeof draft==='object'&&typeof draft.text==='string'&&typeof draft.title==='string'){
  noteDraft={text:draft.text,title:draft.title};
  if(draft.id&&saved.some(n=>n.id===draft.id))noteDraft.id=draft.id;
 }
}catch{}
let storedDraft=false;
function rememberDraft(){
 storedDraft=false;
 try{
  if(hasDraft()){
   sessionStorage.setItem(draftKey,JSON.stringify({id:noteDraft.id,title:noteDraft.title||'',text:noteDraft.text||''}));
   storedDraft=true;
  }else sessionStorage.removeItem(draftKey);
 }catch{}
 const warning=$('draftWarning');
 if(warning)warning.hidden=!hasDraft()||storedDraft;
}
if(noteDraft)rememberDraft();
window.addEventListener('beforeunload',e=>{
 if(hasDraft()&&!storedDraft){e.preventDefault();e.returnValue=true}
});
function discardDraft(){
 if(hasDraft()&&!confirm('这段内容还没保存，确定要放弃吗？'))return false;
 noteDraft=null;rememberDraft();return true;
}
function editNote(n={}){
 if(!noteDraft||n.id!==noteDraft.id||n.title&&n.title!==noteDraft.title&&!n.id){
  if(noteDraft&&!discardDraft())return;
  noteDraft={...n};rememberDraft();
 }
 view('notes');$('noteText').focus()
}
const collectionKey='ls.essay.collection.v1';
let collection='';
try{collection=localStorage.getItem(collectionKey)||''}catch{}
function recentCollection(key){
 collection=key;
 try{localStorage.setItem(collectionKey,key)}catch{}
}
function notebook(){
 const temporary=express.pending||booksSaved.pending;
 const guidance=temporary?'请先重试保存，或在离开前复制素材。':noteDraft?'草稿只在当前标签页暂存，关闭前请保存。共用设备上请勿写真实姓名或联系方式。':'仅保存在此浏览器，换设备前请导出。';
 const box=node('catalogMain'),aside=node('notebookTools');
 $('notes').replaceChildren(node('catalogTop',h('我的素材库')),node('catalogGrid',aside,box));
 if(sessionOnly)box.append(p('当前无法保存到此浏览器。关闭页面前请导出。'));
 const bookAlert=node('saveNotice'),wordAlert=node('saveNotice');
 bookAlert.id='bookAlert';wordAlert.id='wordAlert';box.append(bookAlert,wordAlert);
 booksSaved.notice(bookAlert,stars);express.notice(wordAlert);
 const tools=node('actions');
 if(!noteDraft)tools.append(button('＋ 记一件事',()=>editNote(),'go'));
 const archive=window.ESSAY_WORKSHOP?.legacy()||[],clips=express.bundles(express.favorites());
 if(!hasWords)box.append(hint('表达收藏未加载，本次导出不含这部分内容。'));
 if(!canStudy)box.append(hint('旧版精读记录未加载，本次导出不含这部分内容。'));
 if(noteDraft||saved.length||stars.length||archive.length||clips.length){
  const panel=node('brief exportPanel'),output=make('textarea'),feedback=hint('');
  panel.hidden=true;panel.id='exportPanel';
  output.readOnly=true;output.rows=7;output.setAttribute('aria-label','可复制的素材全文');
  feedback.setAttribute('role','status');
  function text(){
   const draft=hasDraft()?['草稿 · '+(noteDraft.title||'我的片段')+'\n'+(noteDraft.text||'')]:[];
   const articles=stars.length?['收藏的范文\n'+stars.map(id=>'《'+ps.get(id).title+'》').join('\n')]:[];
   return [...draft,...saved.map(n=>n.title+'\n'+n.text),...articles,...express.bundles(express.favorites()).map(express.groupText),...archive.map(n=>n.title+'\n'+n.text)].join('\n\n');
  }
  function selectAll(){output.focus({preventScroll:true});output.select();output.setSelectionRange(0,output.value.length)}
  async function copy(){
   selectAll();
   try{await navigator.clipboard.writeText(output.value);feedback.textContent='已复制，可以粘贴到备忘录。'}
   catch{feedback.textContent='请长按选中的文字，选择「复制」。';selectAll()}
  }
  function showText(download){
   const value=text();
   if(!value.trim())return say('先记下一点内容。');
   output.value=value;panel.hidden=false;
   feedback.textContent='如未收到文件，请复制下方文字。';
   if(download){
    try{
     const a=make('a');a.download='我的作文素材.txt';
     a.href=URL.createObjectURL(new Blob(['\ufeff'+value],{type:'text/plain;charset=utf-8'}));
     setTimeout(()=>URL.revokeObjectURL(a.href),30000);a.click();
    }catch{feedback.textContent='此处无法下载，请复制下方文字。'}
   }else copy();
   panel.scrollIntoView({block:'start'});
  }
  const download=button('导出为文本 ↓',()=>showText(true)),copyText=button('复制文本',()=>showText(false));
  tools.append(download,copyText);
  panel.append(node('sectionTitle',sub('素材全文'),button('收起',()=>{panel.hidden=true;output.value='';copyText.focus()})),feedback,output,
   node('actions',button('复制全文',copy,'go'),button('全选',selectAll)));
  box.append(panel);
  box.addEventListener('input',()=>{panel.hidden=true;output.value=''});
 }
 aside.append(tools,hint(guidance));
 if(noteDraft){
  const title=make('input'),body=make('textarea');title.placeholder='给这件事起个名字';title.value=noteDraft.title||'';title.maxLength=110;title.setAttribute('aria-label','素材标题');body.rows=7;body.maxLength=6500;body.placeholder='那时发生了什么？记下一个细节，再写出你想说的话。';body.value=noteDraft.text||'';body.id='noteText';body.setAttribute('aria-label','素材内容');
  title.oninput=()=>{noteDraft.title=title.value;rememberDraft()};
  body.oninput=()=>{noteDraft.text=body.value;rememberDraft()};
  const warning=hint('暂时无法保留草稿，离开前请先保存。');
  warning.id='draftWarning';warning.hidden=!hasDraft()||storedDraft;
  const outline=fold('需要帮忙？先理一理顺序');
  const three=['开头　我在哪里，当时想做什么？','经过　哪一刻有了变化？放慢一点，写出动作或原话。','结尾　后来我做了什么，和原来有什么不同？'];
  outline.append(...three.map(t=>p(t)),button('把提纲加在后面',()=>{
   if(body.value.includes('开头　我在哪里'))return;
   body.value=[body.value.trim(),...three].filter(Boolean).join('\n\n');noteDraft.text=body.value;rememberDraft();body.focus()
  }));
  box.append(node('brief',title,outline,body,warning,node('actions',button('保存',()=>{
   if(!body.value.trim()){body.focus();return say('先记下一点内容。')}
   const item={...noteDraft,title:title.value.trim()||'我的片段',text:body.value};
   saveNote(item);
   if(sessionOnly){rememberDraft();notebook();$('noteText').focus();return}
   noteDraft=null;rememberDraft();recentCollection('stories');notebook()
  },'go'),button('取消',()=>{if(discardDraft())notebook()}))))
 }
 const available=[
  ['expressions','表达','收藏的表达',clips.length],
  ['articles','范文','收藏的范文',stars.length],
  ['stories','记录','我记的事',saved.length+archive.length]
 ].filter(item=>item[3]);
 if(!available.some(item=>item[0]===collection))collection=available[0]?.[0]||'';
 if(available.length>1){
  const tabs=node('collectionTabs');
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','素材类型');
  for(const [key,label,title,n] of available){
   const tab=toggle(label+' '+n,()=>{
    $('status').textContent='';recentCollection(key);notebook();
    $('notes').querySelector('.collectionTabs [aria-pressed=true]').focus({preventScroll:true});
   },collection===key);
   tab.setAttribute('aria-label',title+' '+n);tabs.append(tab);
  }
  box.append(tabs);
 }else if(available.length)box.append(heading(available[0][2]+' · '+available[0][3]));
 if(collection==='expressions'){
  for(const entry of express.collections(clips))box.append(entry);
  return;
 }
 if(collection==='articles'){
  for(const id of stars)box.append(card(ps.get(id)));
  return;
 }
 if(!available.length&&!noteDraft)box.append(hint('还没有记录。可以先从放学路上、一次练习或一顿饭写起。'),button('帮我回忆 →',()=>view('home')));
 for(const n of saved){
  const d=fold(n.title);d.append(hint(n.date),make('p',n.text,'raw'),node('actions',button('继续写',()=>editNote(n)),button('删除这条',()=>{
   if(noteDraft?.id===n.id)return say('请先保存或取消正在编辑的内容。');
   if(confirm('确定删除这条记录吗？')){
    const before=saved;saved=saved.filter(x=>x.id!==n.id);persist();
    if(sessionOnly){saved=before;totalClips(express.countGroups());say('删除失败，原记录已保留。')}
    notebook()
   }
  })));box.append(d)
 }
 if(!stars.length&&!clips.length&&!saved.length&&!noteDraft){
  if(hasWords)box.append(button('浏览例句 →',()=>{view('express');express.select('quote')}));
  box.append(button('浏览范文 →',()=>view('read')));
 }
 if(archive.length){
  const records=fold('旧版记录 · '+archive.length);
  for(const entry of archive)records.append(sub(entry.title),make('p',entry.text,'raw'));
  box.append(records);
 }
}
function starText(id){
 return !stars.includes(id)?'收藏':booksSaved.temporary(id)?'仅本页':'已收藏';
}
function syncStars(){
 totalClips(express.countGroups());
 for(const b of document.querySelectorAll('button[data-star]')){
  b.textContent=starText(b.dataset.star);b.setAttribute('aria-pressed',stars.includes(b.dataset.star));
 }
 refreshKeep();
 if($('bookAlert'))booksSaved.notice($('bookAlert'),stars);
}
function star(id){
 const next=stars.includes(id)?stars.filter(x=>x!==id):[id,...stars];
 const ok=booksSaved.save(next);
 if(!booksSaved.removeFailed)stars=next;
 syncStars();
 if(!reader.open)say(booksSaved.removeFailed?'取消失败，原收藏已保留。':ok?'已保存在此浏览器':booksSaved.pending?'新收藏仅在本页，请到「我的素材库」重试保存。':'已取消本页收藏');
 if(stars.includes(id))recentCollection('articles');
}

const reader=$('reader'),readingRoom=$('article'),article=make('section');
let origin=null,fullY=0;
function readingView(full){
 article.hidden=full;$('full').hidden=!full;
 $('analysis').setAttribute('aria-pressed',String(!full));
 $('bodyBtn').setAttribute('aria-pressed',String(full));
 reader.setAttribute('aria-labelledby',full?'fullTitle':'readingTitle');
}
function cite(id,v){
 const k=v.paragraphId||v.paragraph_id;
 const b=button('“'+v.quote+'”',()=>reader.open&&reading===id?jump(k):openRead(id,k),'citation');
 b.append(make('small','第 '+k.slice(1)+' 段　查看原文 ↗'));return b
}
function jump(k){
 const line=k==='full'?$('full'):$('line-'+k);
 if(!line)return;
 if(!article.hidden)origin={scroll:reader.scrollTop,trigger:document.activeElement};
 readingView(true);
 for(const x of readingRoom.querySelectorAll('.target'))x.classList.remove('target');
 if(k!=='full')line.classList.add('target');
 focus(line)
}
function expandStory(v){
 const id=v.essay_id,d=fold('文章怎样一步步展开？');
 const m=v.material;
 d.append(hint([m.people.join('、'),m.objects.join('、'),m.time].filter(Boolean).join('　·　')));
 for(const stage of ESSAY_COURSE[id].stages){
  d.append(node('step',sub(stage.label),p(stage.text),node('actions',...stage.ids.map(k=>button('第 '+k.slice(1)+' 段 ↗',()=>jump(k))))));
 }
 return d
}
function openRead(id,spot,word){
 if(!canRead)return requestReading(()=>openRead(id,spot,word));
 const v=ps.get(id);if(!v)return;
 const b=books.get(id),s=L.samples[id];reading=id;origin=null;fullY=0;
 const headingText=h(b.title);headingText.id='readingTitle';
 article.replaceChildren(headingText,marks(v),p(v.event.scene),canStudy?node('actions',button('五步精读 →',()=>workshop(id),'go')):hint('精读未加载。请先返回，再点「重新加载」。'));
 if(v.teaching)article.append(node('brief',sub(v.teaching.label),p(v.teaching.tips)));
 if(s){
  const selected=b.paragraphs.find(z=>z.id==='P'+s[0]);
  const sample=node('brief sample',make('strong','精读一段'),make('h2',s[1]),cite(id,{paragraphId:selected.id,quote:selected.text}),p(s[2]),sub('写作提示'),p(s[3]),hint(s[4]));
  article.append(sample)
 }else{
  const detail=ESSAY_COURSE[id].detail;
  article.append(node('brief sample',make('strong','细读“'+detail.word+'”'),cite(id,{paragraphId:detail.pid,quote:detail.quote}),p(detail.effect)))
 }
 article.append(expandStory(v),heading('从这件事能读出什么？'));
 if(!v.primary_intent)article.append(hint(v.reason||'这篇文章可以有几种读法。你从哪一处读出了自己的理解？'));
 for(const a of directions(v)){
  const isMain=v.primary_intent===a,ix=A.ideas.findIndex(i=>i.id===a.intent_id);
  const d=fold((isMain?(v.tentative?'一种读法　':'主要想法　'):'也能读出　')+name(a.intent_id),isMain);
  d.append(hint(L.directions[ix]),p(a.reason||ESSAY_COURSE[id].reading),...a.evidence.map(x=>cite(id,x)));article.append(d)
 }
 article.append(heading('作者是怎样写的？'));
 for(const [idx,m] of v.actual_methods.entries()){
  const d=fold(m.student_name+'　·　'+m.method_level,idx===0);
  d.append(p(m.analysis||ESSAY_COURSE[id].reading),...m.evidence.map(x=>cite(id,x)),hint(m.teaching_value));article.append(d)
 }
 article.append(heading('可以借到自己的作文里吗？'),hint('以下是练习建议。写你的亲身经历时，人物、动作、结果都要符合事实。'));
 for(const a of v.migration_intents){
  const d=fold('换个角度写　'+name(a.intent_id));
  d.append(sub('想一想，哪一处值得多写？'),p(a.refocus||a.structure_change),...a.evidence.map(x=>cite(id,x)));article.append(d)
 }
 for(const m of v.transfer_methods){
  const d=fold('试一试　'+m.student_name);d.append(p(m.advice),sub('回到文中看看'),p(m.analysis),...m.evidence.map(x=>cite(id,x)));article.append(d)
 }
 const full=make('section'),fullTitle=make('h2',b.title);
 full.id='full';fullTitle.id='fullTitle';full.append(fullTitle);
 for(const x of b.paragraphs){
  const line=p(x.text);line.id='line-'+x.id;line.dataset.n=x.id.slice(1);
  if(x.id===spot&&word&&x.text.includes(word)){
   const at=x.text.indexOf(word);
   line.replaceChildren(x.text.slice(0,at),make('mark',word,'readingWord'),x.text.slice(at+word.length));
  }
  full.append(line);
 }
 full.append(button('学写法 →',()=>{$('analysis').click()}));
 readingRoom.replaceChildren(article,full);
 readingView(!!spot);refreshKeep();
 if(!reader.open)reader.showModal();reader.scrollTop=0;
 if(spot)jump(spot);
 const term=full.querySelector('.readingWord');
 if(term)term.scrollIntoView({block:'center'});
}
function refreshKeep(){
 $('keep').textContent=starText(reading);$('keep').setAttribute('aria-pressed',stars.includes(reading));
 booksSaved.notice($('readerAlert'),stars);
}
$('keep').onclick=()=>star(reading);
$('close').onclick=()=>reader.close();
reader.onclose=()=>{
 if(mode==='notes'&&!noteDraft)notebook();
 syncStars();
 if($('status').textContent==='已保存在此浏览器')$('status').textContent='';
};
$('bodyBtn').onclick=()=>{
 if(article.hidden){reader.scrollTop=0;return}
 origin={scroll:reader.scrollTop,trigger:document.activeElement};
 readingView(true);reader.scrollTop=fullY;
};
$('font').onclick=()=>{$('font').textContent=readingRoom.classList.toggle('large')?'标准字':'字号＋'};
$('analysis').onclick=()=>{
 if(!article.hidden){reader.scrollTop=0;return}
 fullY=reader.scrollTop;readingView(false);
 const loc=origin;origin=null;
 reader.scrollTop=loc?.scroll||0;
 if(loc?.trigger&&article.contains(loc.trigger))loc.trigger.focus({preventScroll:true});else $('analysis').focus({preventScroll:true})
};
$('modeExpress').disabled=!hasWords;
const express=hasWords?ESSAY_EXPRESSION({openRead,say,totalClips,bookmarks,onSave:()=>recentCollection('expressions'),onRemove:()=>{if(mode==='notes')notebook()}}):{
 start(){},select(){},search(){},countGroups:()=>0,favorites:()=>[],bundles:()=>[],notice(el){el.hidden=true}
};
const help=node('brief',sub('怎样找到想看的内容？'),p('在审题选材里选一类素材，再点人物或事情。展开一件事，就能看到适用的题目、写作重点和原文。已有题目时点“输入作文题”。'),p('在表达升级里，选基础词比较不同情境下的用法，或选一句平常话，看它怎样写具体。例句库可以按作者、篇名和原句查找。点开摘句，学写法、看范文原段，或收藏到我的素材库。'),p('范文库里，点篇名读全文，点「学写法」查看讲解或进入五步精读。收藏和个人素材只在当前浏览器保存，换设备前可以导出。'));
help.hidden=true;$('how').closest('footer').after(help);$('how').onclick=()=>{help.hidden=!help.hidden;if(!help.hidden)focus(help)};
window.ESSAY_APP={open:openRead,close:()=>reader.close(),search:q=>requestReading(()=>{clearFilters();$('query').value=q||'';view('read')})};
window.ESSAY_SMART_APP={search:(...a)=>canRead?run(...a):requestReading(()=>run(...a)),getStatus:()=>({essayCount:window.ESSAY_IDS.length,mode}),getResults:()=>results};
const params=boot.params;
const lastSection='ls.essay.section.v1';
let lastVisit=boot.last,entered=false;
function enter(reading){
 if(entered)return;
 entered=true;
 if(reading)activateReading();
 if(!reading||!boot.direct){
  view('express',false);
  if(hasWords){
   express.select(['word','sentence','quote'].includes(lastVisit)?lastVisit:document.body.dataset.start);
   if(params.has('quotes')){
    express.select('quote');
    if(params.get('quotes'))express.search(params.get('quotes').slice(0,300));
   }
   if(params.has('express')||params.has('sentence')){
    const tab=params.has('sentence')?'sentence':'word';
    express.select(tab);
    const q=params.get(tab==='word'?'express':'sentence').slice(0,300);
    if(q)express.search(q);
   }
  }
 }else{
  view(lastVisit==='read'?'read':'home',false);
  if(params.has('find')){manual('materialSearch',true);materials.search(params.get('find').slice(0,160))}
  if(params.get('q'))run(params.get('q').slice(0,6000));
  if(ps.has(params.get('study'))||ps.has(params.get('id')))view('read',false);
  if(ps.has(params.get('study')))workshop(params.get('study'),Math.min(4,Math.max(0,parseInt(params.get('step'),10)||0)));
  else if(ps.has(params.get('id'))){
   const id=params.get('id'),pid=params.get('para');
   const spot=pid&&books.get(id).paragraphs.some(p=>p.id===pid)?pid:params.get('view')==='full'?'full':null;
   openRead(id,spot);
  }
 }
 connectHistory();
 boot.ready(!hasWords?'表达升级未加载，可先阅读范文。':!reading?'':!canStudy?'五步精读未加载，可先读全文和讲解。':'');
 if(window!==window.top)window.essayConnectParent?.();
}
async function initialReading(){
 const skip=hasWords&&window===window.top?()=>{lastVisit='';enter(false)}:null;
 boot.wait('正在加载范文和选材…',skip);
 const ok=await boot.takeReading();
 if(entered)return;
 if(ok)enter(true);
 else boot.notice('范文和选材未能加载，请检查网络后重试。',initialReading,skip);
}

// Browser history contains only a visit identifier and an index, never student text.
// Keep the in-memory page state for Back/Forward. Filters and favourite toggles stay
// within a page, so a long search does not require many presses to leave.
function connectHistory(){
 if(window!==window.top)return;
 const visit=Date.now(),stack=[];
 let at=0,returning=false;
 const popups=['categorySheet','expressionDetail','reader','studio'];
 function capture(){
  const exp=mode==='express'?express.snapshot():null;
  const answer=mode==='home'&&!$('results').hidden?active:null;
  const overlays=popups.filter(id=>$(id)?.open);
  const last=window.ESSAY_WORKSHOP?.snapshot();
  const key=[mode,answer?'results':'',exp?.tab,exp?.sheet,...overlays,last?.origin?'annotation':''].join('|');
  const currentLine=reader.open&&article.hidden&&readingRoom.querySelector('#full .target');
  return {key,mode,exp,answer,overlays,y:scrollY,focus:document.activeElement,
   readSpot:currentLine?currentLine.id.slice(5):article.hidden?'full':null,readWord:currentLine?currentLine.querySelector('.readingWord')?.textContent:null,
   resultState:{focusIntent,all,previous,manualDraft,pickedTip},readId:reading,readY:reader.scrollTop,
   studio:last,studioY:$('studio')?.querySelector('.studyBody').scrollTop};
 }
 function restore(s){
  const has=id=>s.overlays.includes(id);
  for(const id of [...popups].reverse()){
   if(!has(id)&&$(id)?.open){
    if(id==='expressionDetail')express.overview();else $(id).close();
   }
  }
  if(mode!==s.mode)view(s.mode,false,true);
  if(mode==='home'){
   if(!s.answer)home();
   else if($('results').hidden||active!==s.answer){
    active=s.answer;({focusIntent,all,previous,manualDraft,pickedTip}=s.resultState);
    display();
   }
  }
  s.exp?.restore();
  if(has('categorySheet')&&!$('categorySheet').open)$('categorySheet').showModal();
  if(has('reader')&&!reader.open){openRead(s.readId,s.readSpot,s.readWord);reader.scrollTop=s.readY}
  if(has('studio')&&s.studio){
   if(!$('studio').open)workshop(s.studio.id,s.studio.step);
   s.studio.restore();
   $('studio').querySelector('.studyBody').scrollTop=s.studioY;
  }
  window.scrollTo(0,s.y);
  if(s.focus?.isConnected&&s.focus!==document.body)s.focus.focus({preventScroll:true});
 }
 // A shared URL describes published material only. Local drafts, search
 // phrases and personalized prompt results stay out of both the URL and state.
 function address(s){
  const url=new URL(location.href);
  for(const key of ['study','id','step','view','para','find','q','express','sentence','quotes'])url.searchParams.delete(key);
  if(s.studio){
   url.searchParams.set('study',s.studio.id);
   url.searchParams.set('step',s.studio.step);
  }else if(s.overlays.includes('reader')){
   url.searchParams.set('id',s.readId);
   if(s.readSpot)url.searchParams.set('view','full');
   if(s.readSpot&&s.readSpot!=='full')url.searchParams.set('para',s.readSpot);
  }
  return url.href;
 }
 function writeState(method,s,force=false){
  const dest=address(s);
  if(method==='replaceState'&&!force&&location.href===dest)return;
  const state={essayVisit:visit,at};
  try{history[method](state,'',dest)}
  catch{history[method](state,'')}
 }
 stack.push(capture());
 try{writeState('replaceState',stack[0],true);history.scrollRestoration='manual'}catch{return}
 function remember(){
  if(returning)return;
  const s=capture();
  if(s.key===stack[at].key)stack[at]=s;
 }
 function commit(){
  if(returning)return;
  const s=capture();
  rememberSection(s);
  if(s.key===stack[at].key){stack[at]=s;try{writeState('replaceState',s)}catch{}return}
  // A visible close/return button already performed this transition.
  const closing=s.overlays.length<stack[at].overlays.length||(!s.answer&&stack[at].answer&&mode==='home')||
   (stack[at].studio?.origin&&!s.studio?.origin);
  if(closing&&at>0&&s.key===stack[at-1].key){
   returning=true;stack[at-1]=s;history.back();return;
  }
  at++;stack.length=at;stack.push(s);
  try{writeState('pushState',s)}catch{stack[--at]=s;stack.length=at+1}
 }
 document.addEventListener('essayresults',commit);
 for(const event of ['click','submit']){
  document.addEventListener(event,remember,true);
  document.addEventListener(event,commit);
 }
 document.addEventListener('click',e=>{
  if(e.target.closest?.('#backToSamples')&&at>0&&stack[at-1].exp?.sheet){
   e.preventDefault();e.stopPropagation();history.back();
  }
 },true);
 document.addEventListener('cancel',e=>{
  if(at>0&&stack[at].overlays.includes(e.target.id)){
   e.preventDefault();e.stopPropagation();history.back();
  }
 },true);
 // Remember only a public section key. Never restore search text, prompts or personal notes.
 function rememberSection(s){
  const section=s.exp?.tab||s.mode;
  if(section==='notes'||section===lastVisit)return;
  try{localStorage.setItem(lastSection,section);lastVisit=section}catch{}
 }
 window.addEventListener('popstate',e=>{
  const state=e.state;
  if(state?.essayVisit!==visit||!stack[state.at]){returning=false;return}
  const handled=returning&&state.at===at-1;
  remember();at=state.at;returning=false;
  if(!handled)restore(stack[at]);
  remember();rememberSection(stack[at]);
  try{writeState('replaceState',stack[at])}catch{}
 });
}
function failedStart(error){
 console.error(error);
 boot.notice('学习页面未能启动，请重新加载。',()=>location.reload());
}
boot.routing=true;
if(boot.direct||!hasWords)initialReading().catch(failedStart);
else try{enter(false)}catch(error){failedStart(error)}
})();

;