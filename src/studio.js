/* 领世文学 · 逐篇精读。注释按原文位置渲染，学生输入只存本机。 */
(()=>{
'use strict';
const A=STUDY, C=ESSAY_COURSE;
const el=(tag,text='',cls='')=>{const x=document.createElement(tag);x.className=cls;x.textContent=text;return x};
const box=(cls,...kids)=>{const x=el('div','',cls);x.append(...kids.filter(Boolean));return x};
const txt=t=>el('p',t),muted=t=>el('p',t,'muted'),h2=t=>el('h2',t),h3=t=>el('h3',t),eyebrow=t=>el('strong',t,'eyebrow');
const btn=(t,fn,cls='inkbutton')=>{const b=el('button',t,cls);b.type='button';b.onclick=fn;return b};
const select=(t,fn,on)=>{const b=btn(t,fn,'selector');b.setAttribute('aria-pressed',String(on));return b};
const lineNumber=k=>'第 '+k.slice(1)+' 段';
const tabNames=['读一读','想一想','拆一拆','学一学','练一练'],lenses=['纯净阅读','结构标注','精彩细节','立意分析','写法赏析'];
const levels=['基础 · 写一句','提升 · 写一段','综合 · 列提纲'];
const modeHints=['按原文顺序，慢慢读一遍。','点有色段落，看看它在文章里起什么作用。','点标出的原句，看看一个词怎样写出人物或景物。','点有颜色的句子，找出支持这层意思的证据。','点有颜色的句子，看看作者怎么写、你可以怎么学。'];
const storage='ls.essay.21.',cache=new Map();
function read(k){
 if(cache.has(k))return cache.get(k);
 try{return JSON.parse(localStorage.getItem(storage+k))}catch{return null}
}
function put(k,v){
 cache.set(k,v);
 try{if(v===null)localStorage.removeItem(storage+k);else localStorage.setItem(storage+k,JSON.stringify(v));return true}catch{return false}
}
const root=el('dialog','','studio');root.id='studio';root.setAttribute('aria-labelledby','studyTitle');
const back=btn('← 返回',()=>root.close(),'exitStudy'),title=el('h2');title.id='studyTitle';
const font=btn('字号＋',()=>font.textContent=root.classList.toggle('bigtype')?'标准字':'字号＋','fontStudy');
const nav=box('learnNav');nav.setAttribute('aria-label','精读步骤');
const content=box('studyBody');content.tabIndex=-1;
const body=box('sheet');content.append(body);
root.append(box('studyTop',back,title,font),nav,content);document.body.append(root);
let id,p,book,lesson,config,step=0,lens=0,level=0,origin=null,currentKey=null,notePane,targets,choice,done,activeMark;
let place=0;
function remember(){put('resume',{id,step,lens,level,place,topic:lesson.angles.indexOf(currentKey),choice})}
function resume(){const r=read('resume');return r&&C[r.id]&&Number.isInteger(r.step)&&tabNames[r.step]?r:null}
const bounded=(n,max)=>Number.isInteger(n)&&n>=0&&n<max?n:0;
const themes=()=>[p.primary_intent,...p.secondary_intents].filter(Boolean);
const titleFor=a=>A.ideas.find(x=>x.id===a.intent_id)?.name||'另一种理解';
function open(k,start,callbacks){
 if(!A.entries.has(k))return;
 const last=resume();id=k;p=A.entries.get(id);book=A.essays.get(id);lesson=C[id];config=callbacks;
 const continued=last?.id===k&&last.step===start;
 lens=continued?bounded(last.lens,5):0;level=continued?bounded(last.level,3):0;
 choice=continued?bounded(last.choice,lesson.angles.length):0;
 if(lesson.angles[callbacks.angleIndex])choice=callbacks.angleIndex;done=false;origin=null;currentKey=continued&&lesson.angles[last.topic]?.kind===1?lesson.angles[last.topic]:null;activeMark=null;place=0;
 title.textContent=book.title;
 if(!root.open)root.showModal();go(bounded(start,5),continued&&!lesson.angles[callbacks.angleIndex]?last.place:0)
}
content.onscroll=()=>{place=content.scrollTop};
root.onclose=()=>{remember();config.refresh();window.dispatchEvent(new Event('studyexit'))};
window.addEventListener('pagehide',()=>{if(root.open)remember()});
function go(to,y=0){
 step=to;nav.replaceChildren();body.replaceChildren();body.dataset.step=step;place=0;
 for(const [idx,t] of tabNames.entries()){
  const b=select(t,()=>{origin=null;currentKey=null;go(idx)},idx===step);
  if(idx===step)b.setAttribute('aria-current','step');
  b.prepend(el('small','0'+(idx+1)));nav.append(b)
 }
 [reader,think,structure,transfer,practice][step]();
 if(step!==4)body.append(box('forward',btn('下一步　'+tabNames[step+1]+' →',()=>{origin=null;go(step+1)},'go')));
 content.scrollTop=Number.isFinite(y)?y:0;place=content.scrollTop;content.focus({preventScroll:true});remember()
}
function jump(mode,pid,code){
 origin={step,place:content.scrollTop,code,expanded:[...body.querySelectorAll('details')].map(d=>d.open)};lens=mode;
 go(0);const row=body.querySelector('#study-'+pid);
 if(row){const mark=[...row.querySelectorAll('mark')].find(s=>s.dataset.keys.split(',').includes(code))||row.querySelector('mark');
  if(mark)showNote(mark,code,false);
  row.scrollIntoView({block:'start'});place=content.scrollTop}
}
function source(e,mode,code){
 const a=btn('',()=>jump(mode,e.paragraph_id,code),'sourceQuote');
 a.append(el('span',e.quote),el('small',lineNumber(e.paragraph_id)+'　回原文 ↗'));return a
}
function add(targets,pid,q,key,headline,pairs,task=0){
 const text=book.paragraphs.find(x=>x.id===pid).text;
 const start=text.indexOf(q);
 if(start<0||!q)throw new Error(id+' '+pid+' 引文不符');
 targets.push({pid,key,start,end:start+q.length,headline,pairs,task})
}
const methodText=m=>m.analysis||'先写实心球测试的意外，再写花开，把两次低估放在一起，才有了重新认识自己的理由。';
function collect(){
 const all=[];
 if(lens===1)for(const [i,s] of lesson.stages.entries()){
  for(const pid of s.ids){
   const q=book.paragraphs.find(r=>r.id===pid).text;
   add(all,pid,q,'s'+i,s.label,[['这一段写什么',s.text],['接着看',lesson.stages[i+1]?.text||'回头看看开篇提出的问题有了怎样的回答。'],['试着安排',lesson.tasks[2]]],2)
  }
 }
 if(lens===2){
  const d=lesson.detail;add(all,d.pid,d.quote,'d','细读“'+d.word+'”',[['抓住这一笔',d.effect],['为什么落在这里',lesson.reading],['换成自己',lesson.tasks[0]]])
 }
 if(lens===3)themes().forEach((v,i)=>v.evidence.forEach(e=>add(all,e.paragraph_id,e.quote,'i'+i,titleFor(v),[['从哪里读出来',v.reason||lesson.reading],['再想一步',lesson.question],['试着迁移',lesson.tasks[1]]],1)));
 if(lens===4)p.actual_methods.forEach((v,i)=>v.evidence.forEach(e=>add(all,e.paragraph_id,e.quote,'m'+i,v.method_name,[['怎么写',methodText(v)],['起什么作用',v.teaching_value],['怎样模仿',i===0?lesson.tasks[0]:v.advice]],i===0?0:1)));
 return all
}
function showNote(mark,prefer,scroll=true){
 if(activeMark)activeMark.classList.remove('active');
 activeMark=mark;mark.classList.add('active');
 const keys=mark.dataset.keys.split(',');
 const selection=prefer&&keys.includes(prefer)?prefer:keys[0];
 const hit=targets.find(t=>t.key===selection&&t.pid===mark.dataset.pid);
 const picks=box('selectors');
 if(keys.length>1)for(const k of keys)picks.append(select(targets.find(t=>t.key===k).headline,()=>showNote(mark,k),k===selection));
 notePane.replaceChildren(box('noteHeader',eyebrow(lineNumber(hit.pid)),btn('收起 ×',()=>{notePane.hidden=true;activeMark.classList.remove('active');mark.focus({preventScroll:true})})),picks,h3(hit.headline));
 for(const [tag,v] of hit.pairs)notePane.append(el('b',tag),txt(v));
 notePane.append(btn('我也试一试 →',()=>startTask(hit.task),'go'));
 notePane.hidden=false;notePane.scrollTop=0;
 if(matchMedia('(max-width:760px)').matches){
  mark.closest('.annotLine').after(notePane);
  if(scroll)notePane.scrollIntoView({block:'nearest'})
 }
}
function decorate(row,v){
 const hits=targets.filter(t=>t.pid===v.id);
 if(!hits.length){row.textContent=v.text;return}
 const limits=[...new Set([0,v.text.length,...hits.flatMap(t=>[t.start,t.end])])].sort((a,b)=>a-b);
 let previous=null;
 for(let i=0;i<limits.length-1;i++){
  const x=limits[i],y=limits[i+1],s=v.text.slice(x,y);
  const keys=[...new Set(hits.filter(a=>x>=a.start&&y<=a.end).map(a=>a.key))].join(',');
  if(!keys){row.append(s);previous=null;continue}
  if(previous&&previous.dataset.keys===keys){previous.append(s);continue}
  const mark=el('mark',s);mark.tabIndex=0;mark.setAttribute('role','button');mark.dataset.pid=v.id;mark.dataset.keys=keys;
  mark.onclick=()=>showNote(mark);mark.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showNote(mark)}};
  row.append(mark);previous=mark
 }
}
function reader(){
 const rail=box('readerRail');
 if(origin){
  const b=btn('← 返回「'+tabNames[origin.step]+'」',()=>{
   const a=origin;origin=null;go(a.step);
   body.querySelectorAll('details').forEach((d,i)=>d.open=!!a.expanded[i]);
   content.scrollTop=a.place;place=content.scrollTop
  },'backStep');rail.append(b)
 }
 const picks=box('lenses');
 for(const [i,m]of lenses.entries())picks.append(select(m,()=>{lens=i;go(0)},lens===i));
 rail.append(picks);body.append(rail);
 targets=collect();activeMark=null;
 const help=box('legend',muted(modeHints[lens]));
 if(lens)help.append(btn('定位第一处 ↓',()=>{const m=body.querySelector('mark');if(m){m.scrollIntoView({block:'center'});showNote(m)}}));
 body.append(help);
 const paper=el('section','','cleanText');paper.append(h2(book.title));
 for(const v of book.paragraphs){
  const row=el('p','','annotLine');row.id='study-'+v.id;row.dataset.no=v.id.slice(1);decorate(row,v);paper.append(row)
 }
 notePane=box('annotation',eyebrow('读到这里'),h3(lesson.question),muted('点正文中的有色文字，查看讲解。'));
 if(lens===0||matchMedia('(max-width:760px)').matches)notePane.hidden=true;
 const layout=box(lens?'paperLayout marked':'paperLayout',paper,notePane);layout.dataset.mode=lens;body.append(layout)
}
function think(){
 const field=el('textarea');field.rows=3;field.maxLength=1400;field.placeholder='从第几段、哪个词读出了什么？';field.setAttribute('aria-label','我读出的意思');
 const key='thought.'+id,stored=read(key);
 field.value=typeof stored==='string'?stored:'';
 const status=muted('先说自己的理解，再展开下面的读法。想法暂存在当前浏览器。');
 field.oninput=()=>{status.textContent=put(key,field.value||null)?'想法已在当前浏览器暂存。':'只能在本次页面保留，请及时复制。'};
 const save=btn('记下我的理解',()=>{if(!field.value.trim()){field.focus();return}
  const ok=config.save({title:'读《'+book.title+'》的想法',text:field.value.trim(),sourceId:id});
  status.textContent=ok?'已存入我的素材库。':'已保留在本页，请及时导出文本。';put(key,null);field.value=''
 });
 body.append(eyebrow('先想一想'),h2(lesson.question),field,status,save);
 themes().forEach((v,i)=>{
  const d=el('details','','ideaFold');d.append(el('summary',(i?'另一种想法　':'一种读法　')+titleFor(v)),txt(v.reason||lesson.reading));
  for(const e of v.evidence)d.append(source(e,3,'i'+i));body.append(d)
 });
 if(!p.primary_intent)body.append(muted(p.reason))
}
function structure(){
 body.append(eyebrow('结构图'),h2('哪些事值得写，在哪里转弯？'),muted('按文章的思路往下读，点一个环节回到原段。'));
 const flow=el('ol','','storyFlow');
 for(const [i,s]of lesson.stages.entries()){
  const li=el('li');const jumpBtn=btn('',()=>jump(1,s.ids[0],'s'+i),'flowStep');
  jumpBtn.append(el('span',String(i+1).padStart(2,'0'),'flowIndex'),box('flowDesc',el('b',s.label),txt(s.text)),el('small',lineNumber(s.ids[0])+' ↗'));
  li.append(jumpBtn);flow.append(li)
 }
 body.append(flow,box('brief',eyebrow('选材时想一想'),txt(lesson.tasks[2]),btn('列我自己的提纲 →',()=>startTask(2))))
}


function transfer(){
 body.append(eyebrow('一文多用'),h2('换一道题，这件事还能写吗？'),txt(p.event.scene));
 const labels=['保留原重点','调整重点','只借写法'],options=lesson.angles;
 const picker=box('topicList'),activity=box('angleBox');body.append(picker,activity);
 function render(){
  picker.replaceChildren();activity.replaceChildren();
  options.forEach((t,i)=>picker.append(select('《'+t.title+'》',()=>{choice=i;done=false;remember();render()},i===choice)));
  const z=options[choice];
  const controls=box('selectors'),outcome=box('verdict');outcome.setAttribute('aria-live','polite');
  activity.append(h3('《'+z.title+'》'),muted('先判断素材能怎么用，再看理由。'),controls,outcome);
  function answer(i){
   done=i;outcome.replaceChildren();[...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   outcome.append(eyebrow((i===z.kind?'你抓住了题眼':'再对照题目读一遍')+'　·　'+labels[z.kind]),txt(z.focus));
   if(z.kind===2)outcome.append(muted('能借的写法　'+methodText(p.actual_methods[0])));
   outcome.append(btn('回看'+lineNumber(z.pid)+' ↗',()=>jump(1,z.pid,null)));
   if(z.kind===1)outcome.append(btn('试列提纲 →',()=>startTask(2,z)));
   if(z.kind===2)outcome.append(btn('练习这一笔 →',()=>startTask(0)));
  }
  labels.forEach((s,i)=>controls.append(select(s,()=>answer(i),false)));
  if(done!==false)answer(done);
 }
 render();
 if(p.teaching)body.append(box('brief',h3(p.teaching.label),txt(p.teaching.tips)));
 body.append(eyebrow('写法赏析'),h2('挑一处，看看作者怎么写'));
 for(const [i,m]of p.actual_methods.entries()){
  const d=el('details','','ideaFold');d.open=i===0;
  d.append(el('summary',m.method_name+'　·　'+m.method_level),txt(methodText(m)),source(m.evidence[0],4,'m'+i),txt(m.teaching_value),muted('试着写　'+(i===0?lesson.tasks[0]:m.advice)),muted(m.boundary));body.append(d)
 }
}
matchMedia('(max-width:760px)').addEventListener('change',()=>{if(root.open&&step===0)go(0,place)});
function startTask(n,z=null){origin=null;level=n;currentKey=z;go(4)}
function practice(){
 const switcher=box('selectors difficulty');
 levels.forEach((s,i)=>switcher.append(select(s,()=>{level=i;currentKey=null;go(4)},level===i)));
 const target=level===2?(currentKey||lesson.angles[1]):null;
 const key='draft.'+id+'.'+level+(target?'.'+lesson.angles.indexOf(target):'');
 const task=target&&target!==lesson.angles[1]?target.focus:lesson.tasks[level];
 const prompt=target?'《'+target.title+'》':['写一个看得见的细节','写一段自己的经历'][level];
 const checks=[
 ['有没有写出一个具体的动作、声音或形状？','删掉直接说感受的词，读者还能看懂吗？'],
 ['这一段能让读者看见一个完整的场面吗？','写的是自己经历过的事吗？','哪一句最能让人看出变化？'],
 ['三处材料都在回答题目吗？','准备详写哪一步？能否删掉一处离题的背景？','结尾能从前文的动作和选择里读出来吗？']
 ][level];
 body.append(switcher,eyebrow(level===2?'参考题目　·　可以改成自己的题名':'合上原文，换自己的生活来写'),h2(prompt),txt(task));
 const old=read(key),stored=Array.isArray(old?.lines)?old.lines:[];
 const fields=box('draftFields'),counter=muted(''),hint=muted('练习草稿仅在当前浏览器暂存。共用设备上请勿填写真实姓名或联系方式。');
 const labels=level===2?['开头　从哪个画面写起？','经过　重点写哪个变化？','收束　最后留下什么？']:['我的练习'];
 const lengths=[600,2400,1800];
 const areas=labels.map((s,i)=>{
  const label=el('label',s),field=el('textarea');field.rows=level===2?2:level===1?6:3;
  field.value=typeof stored[i]==='string'?stored[i]:'';field.placeholder=level===1?'建议 100—200 字，先写出你记得最清楚的那一刻。':'从几个关键词写起…';field.maxLength=lengths[level];
  label.append(field);fields.append(label);return field
 });
 const checksBox=box('selfCheck',h3('写完，自己读一遍'));
 const inputs=checks.map((s,i)=>{
  const label=el('label'),input=el('input');input.type='checkbox';input.checked=old?.checks?.[i]===true;label.append(input,el('span',s));checksBox.append(label);return input
 });
 const readState=()=>({lines:areas.map(f=>f.value),checks:inputs.map(x=>x.checked)});
 const update=saveIt=>{
  const data=readState(),n=Array.from(data.lines.join('').replace(/\s+/g,'')).length;
  counter.textContent=level===2?'提纲已写 '+data.lines.filter(x=>x.trim()).length+' / 3 处':n+' 字'+(level===1?(n<100?'　·　建议 100—200 字':n>200?'　·　试着删去一句重复的话':'　·　篇幅合适'):'');
  if(saveIt)hint.textContent=put(key,n||data.checks.some(Boolean)?data:null)?n?'草稿已暂存在当前浏览器。':'写下自己的内容后再保存。':'浏览器无法暂存，请在关闭前复制文字。'
 };
 areas.forEach(f=>f.oninput=()=>update(true));inputs.forEach(f=>f.onchange=()=>update(true));update(false);
 const saved=box('saveFeedback');saved.setAttribute('role','status');
 const save=btn('存入我的素材库',()=>{
  const lines=readState().lines.map(s=>s.trim());
  if(lines.every(t=>!t)){hint.textContent='先写一点你自己的内容。';areas[0].focus();return}
  const text=lines.map((s,i)=>s&&((level===2?['开头　','经过　','收束　'][i]:'')+s)).filter(Boolean).join('\n\n');
  const ok=config.save({title:(target?prompt:'读《'+book.title+'》')+' · '+levels[level],text,task,sourceId:id,level,check:checks.join(' ')});
  put(key,null);areas.forEach(a=>a.value='');inputs.forEach(a=>a.checked=false);update(false);
  hint.textContent=ok?'已保存。换设备前请在素材库导出文本。':'当前仅在本页保留，请到素材库导出文本。';
  saved.replaceChildren(btn('查看我的素材库 →',()=>{root.close();config.notes()}),...(level<2?[btn('继续下一项 →',()=>startTask(level+1))]:[]))
 },'go');
 
 body.append(fields,counter,hint,checksBox,box('actions',save,btn('清空本项草稿',()=>{if((areas.some(x=>x.value)||inputs.some(x=>x.checked))&&!confirm('清空这项尚未存入素材库的练习？'))return;areas.forEach(a=>a.value='');inputs.forEach(a=>a.checked=false);update(true)})),saved)
}
window.ESSAY_WORKSHOP={open,resume};
})();
