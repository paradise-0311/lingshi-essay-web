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
 // Quote the bundled text at display time so a passage never diverges from its source.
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
    part.append(head(caption(group,e),e.o.ref,null,true),example(e.o.lines.at(-1),e.o.ink));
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
    part.append(head(caption,o.ref,n),example(o.lines.at(-1),entry.o.ink),el('p',o.why,'wordWhy'));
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
  const book=STUDY.essays.get(id),line=book?.paragraphs.find(line=>line.id===pid)?.text;
  if(!line?.includes(word))return;
  const at=line.indexOf(word),before=line.slice(0,at),after=line.slice(at+word.length);
  let left=before.split(/[。！？]/).at(-1),right=after.match(/^[^。！？]*[。！？]?/)[0];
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
