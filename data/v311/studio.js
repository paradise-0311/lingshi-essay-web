window.essayBoot.put("studio",function(){
/* src/studio.js */
/* 领世文学 · 逐篇精读。注释按原文位置渲染，学生输入只存本机。 */
(()=>{
'use strict';
if(!window.STUDY||!window.ESSAY_COURSE)return;
const A=STUDY, C=ESSAY_COURSE;
const el=(tag,text='',cls='')=>{const x=document.createElement(tag);x.className=cls;x.textContent=text;return x};
const box=(cls,...kids)=>{const x=el('div','',cls);x.append(...kids.filter(Boolean));return x};
const txt=t=>el('p',t),muted=t=>el('p',t,'muted'),h2=t=>el('h2',t),h3=t=>el('h3',t),eyebrow=t=>el('strong',t,'eyebrow');
const btn=(t,fn,cls='inkbutton')=>{const b=el('button',t,cls);b.type='button';b.onclick=fn;return b};
const select=(t,fn,on)=>{const b=btn(t,fn,'selector');b.setAttribute('aria-pressed',String(on));return b};
const lineNumber=k=>'第 '+k.slice(1)+' 段';
const tabNames=['读一读','想一想','拆一拆','学一学','写作提示'],lenses=['','结构标注','精彩细节','立意分析','写法赏析','一文多用'];
const levels=['基础 · 写一句','提升 · 写一段','综合 · 列提纲'];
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
const back=btn('← 返回',()=>origin?leaveAnnotation():root.close(),'exitStudy'),title=el('h2');title.id='studyTitle';
const font=btn('字号＋',()=>font.textContent=root.classList.toggle('bigtype')?'标准字':'字号＋','fontStudy');
const nav=box('learnNav');nav.setAttribute('aria-label','精读步骤');
const content=box('studyBody');content.tabIndex=-1;
const body=box('sheet');content.append(body);
root.append(box('studyTop',back,title,font),nav,content);document.body.append(root);
let id,p,book,lesson,config,step=0,lens=0,level=0,origin=null,currentKey=null,notePane,targets,choice,done,activeMark;
let place=0;
function remember(){put('resume',{id,step,level,place:origin?.place??place,topic:lesson.angles.indexOf(currentKey),choice})}
function resume(){const r=read('resume');return r&&C[r.id]&&Number.isInteger(r.step)&&tabNames[r.step]?r:null}
const bounded=(n,max)=>Number.isInteger(n)&&n>=0&&n<max?n:0;
const themes=()=>[p.primary_intent,...p.secondary_intents].filter(Boolean);
const titleFor=a=>A.ideas.find(x=>x.id===a.intent_id)?.name||'另一种理解';
function open(k,start,callbacks){
 if(!A.entries.has(k))return;
 const last=resume();id=k;p=A.entries.get(id);book=A.essays.get(id);lesson=C[id];config=callbacks;
 const continued=last?.id===k&&last.step===start;
 lens=0;level=continued?bounded(last.level,3):0;
 choice=continued?bounded(last.choice,lesson.angles.length):0;
 if(lesson.angles[callbacks.angleIndex])choice=callbacks.angleIndex;done=false;origin=null;currentKey=continued&&lesson.angles[last.topic]?.kind===1?lesson.angles[last.topic]:null;activeMark=null;place=0;
 title.textContent=book.title;
 if(!root.open)root.showModal();go(bounded(start,5),continued&&!lesson.angles[callbacks.angleIndex]?last.place:0);
 if(step===3&&lesson.angles[callbacks.angleIndex])body.querySelector('.transferTask').scrollIntoView({block:'start'})
}
content.onscroll=()=>{place=content.scrollTop};
root.onclose=()=>{remember();config.refresh();window.dispatchEvent(new Event('studyexit'))};
window.addEventListener('pagehide',()=>{if(root.open)remember()});
function go(to,y=0){
 step=to;nav.replaceChildren();body.replaceChildren();body.dataset.step=step;place=0;
 lens=origin?.mode||0;
 body.classList.toggle('readingText',step===0||!!origin);
 back.textContent=origin?'← '+tabNames[step]:'← 返回';
 for(const [idx,t] of tabNames.entries()){
  const b=select(t,()=>{
   if(idx===step&&origin)return leaveAnnotation();
   origin=null;currentKey=null;go(idx);
  },idx===step);
  if(idx===step)b.setAttribute('aria-current','step');
  b.prepend(el('small','0'+(idx+1)));nav.append(b)
 }
 if(origin)reader();else [reader,think,structure,transfer,practice][step]();
 if(!origin&&step!==4)body.append(box('forward',btn('下一步　'+tabNames[step+1]+' →',()=>go(step+1),'go')));
 content.scrollTop=Number.isFinite(y)?y:0;place=content.scrollTop;content.focus({preventScroll:true});remember()
}
function jump(mode,pid,code){
 showAnnotation({step,mode,pid,code,place:content.scrollTop,
  focus:[...body.querySelectorAll('button')].indexOf(document.activeElement),
  expanded:[...body.querySelectorAll('details')].map(d=>d.open)});
}
function showAnnotation(from){
 origin=from;
 const {pid,code}=from;
 go(from.step);const row=body.querySelector('#study-'+pid);
 if(row){const mark=[...row.querySelectorAll('mark')].find(s=>s.dataset.keys.split(',').includes(code))||row.querySelector('mark');
  if(mark)showNote(mark,code,false);
  (mark||row).scrollIntoView({block:'start'});place=content.scrollTop}
}
function leaveAnnotation(){
 const a=origin;if(!a)return;
 origin=null;go(a.step);
 body.querySelectorAll('details').forEach((d,i)=>d.open=!!a.expanded[i]);
 content.scrollTop=a.place;place=content.scrollTop;
 body.querySelectorAll('button')[a.focus]?.focus({preventScroll:true});
}
function snapshot(){
 if(!root.open)return null;
 const saved={id,step,origin,done,choice,level,currentKey};
 return {...saved,restore(){
  ({done,choice,level,currentKey}=saved);
  if(saved.origin)showAnnotation(saved.origin);
  else if(origin)leaveAnnotation();
  else go(saved.step);
 }};
}
function source(e,mode,code){
 const a=btn('',()=>jump(mode,e.paragraph_id,code),'sourceQuote');
 const quote=el('span',e.quote),word=lesson.detail.word;
 if(mode===2&&word&&e.quote.includes(word)){
  const at=e.quote.indexOf(word);quote.replaceChildren(e.quote.slice(0,at),el('mark',word),e.quote.slice(at+word.length));
 }
 a.append(quote,el('small',lineNumber(e.paragraph_id)+'　回原文 ↗'));return a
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
 if(lens===3)themes().forEach((v,i)=>v.evidence.forEach(e=>add(all,e.paragraph_id,e.quote,'i'+i,titleFor(v),[['从哪里读出来',v.reason||lesson.reading],['再想一步',lesson.question],['换你来写',lesson.tasks[1]]],1)));
 if(lens===4)p.actual_methods.forEach((v,i)=>v.evidence.forEach(e=>add(all,e.paragraph_id,e.quote,'m'+i,v.student_name,[['怎么写',methodText(v)],['读一读，想一想',v.teaching_value],['怎样模仿',i===0?lesson.tasks[0]:v.advice]],i===0?0:1)));
 if(lens===5){
  const angle=lesson.angles[choice],paragraph=book.paragraphs.find(v=>v.id===angle.pid);
  add(all,angle.pid,paragraph.text,'a'+choice,'《'+angle.title+'》',[
   ['怎样取舍',angle.focus],['原文写了什么',p.event.scene]
  ],angle.kind===1?2:0);
 }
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
 notePane.append(btn('看写作提示 →',()=>startTask(hit.task,lens===5&&hit.task===2?lesson.angles[choice]:null),'go'));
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
 targets=collect();activeMark=null;
 if(lens)body.append(box('readerRail',eyebrow(lenses[lens]),btn('回到第 '+origin.pid.slice(1)+' 段',()=>showAnnotation(origin),'backStep')));
 const paper=el('section','','cleanText');paper.append(h2(book.title));
 for(const v of book.paragraphs){
  const row=el('p','','annotLine');row.id='study-'+v.id;row.dataset.no=v.id.slice(1);decorate(row,v);paper.append(row)
 }
 notePane=box('annotation',eyebrow('读到这里'),h3(lesson.question),muted('点正文中的有色文字，查看讲解。'));
 if(lens===0||matchMedia('(max-width:760px)').matches)notePane.hidden=true;
 const layout=box(lens?'paperLayout marked':'paperLayout',paper,notePane);layout.dataset.mode=lens;body.append(layout)
}
function think(){
  body.append(h2(lesson.question));

 themes().forEach((v,i)=>{
  const d=el('details','','ideaFold');d.append(el('summary',(i?'另一种想法　':'一种读法　')+titleFor(v)),txt(v.reason||lesson.reading));
  for(const e of v.evidence)d.append(source(e,3,'i'+i));body.append(d)
 });
 if(!p.primary_intent)body.append(muted(p.reason))
}
function structure(){
 body.append(h2('故事从哪里开始，又在哪里转折？'));
 const flow=el('ol','','storyFlow');
 for(const [i,s]of lesson.stages.entries()){
  const li=el('li');const jumpBtn=btn('',()=>jump(1,s.ids[0],'s'+i),'flowStep');
  jumpBtn.append(el('span',String(i+1).padStart(2,'0'),'flowIndex'),box('flowDesc',el('b',s.label),txt(s.text)),el('small',lineNumber(s.ids[0])+' ↗'));
  li.append(jumpBtn);flow.append(li)
 }
 body.append(flow,box('brief',eyebrow('选材时想一想'),txt(lesson.tasks[2]),btn('看提纲提示 →',()=>startTask(2))))
}

function transfer(){
 const d=lesson.detail;
 body.append(h2('“'+d.word+'”用得好在哪里？'),
  source({paragraph_id:d.pid,quote:d.quote},2,'d'),txt(d.effect));
 const methods=el('section','','methodList');
 methods.append(h3('写法赏析'));
 for(const [i,m]of p.actual_methods.entries()){
  const fold=el('details','','ideaFold');
  fold.append(el('summary',m.student_name+'　·　'+m.method_level),txt(methodText(m)));
  for(const e of m.evidence)fold.append(source(e,4,'m'+i));
  fold.append(txt(m.teaching_value),muted('动笔试试　'+(i===0?lesson.tasks[0]:m.advice)));methods.append(fold);
 }
 body.append(methods);
 if(p.teaching)body.append(box('brief',h3(p.teaching.label),txt(p.teaching.tips)));
 const task=el('section','','transferTask');
 body.append(task);
 task.append(h2('换一道题，这件事还能写吗？'),txt(p.event.scene));
 const labels=['保留原重点','调整重点','换件事写'],options=lesson.angles;
 const picker=box('topicList'),activity=box('angleBox');task.append(picker,activity);
 function render(){
  picker.replaceChildren();activity.replaceChildren();
  options.forEach((t,i)=>picker.append(select('《'+t.title+'》',()=>{
   choice=i;done=false;remember();render();picker.children[i].focus({preventScroll:true});
   activity.scrollIntoView({block:'nearest'});
  },i===choice)));
  const z=options[choice];
  const controls=box('selectors'),outcome=box('verdict');outcome.setAttribute('aria-live','polite');
  controls.setAttribute('role','group');controls.setAttribute('aria-label','《'+z.title+'》选材判断');
  activity.append(h3('《'+z.title+'》'),controls,outcome);
  function answer(i){
   done=i;outcome.replaceChildren();[...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   outcome.append(eyebrow((i===z.kind?'你抓住了题眼':'再对照题目读一遍')+'　·　'+labels[z.kind]),txt(z.focus));
   if(z.kind===2)outcome.append(muted('可以这样读　'+methodText(p.actual_methods[0])));
   outcome.append(btn('回看'+lineNumber(z.pid)+' ↗',()=>jump(5,z.pid,'a'+choice)));
   if(z.kind===1)outcome.append(btn('看提纲提示 →',()=>startTask(2,z)));
   if(z.kind===2)outcome.append(btn('看细节提示 →',()=>startTask(0)));
  }
  labels.forEach((s,i)=>controls.append(select(s,()=>answer(i),false)));
  if(done!==false)answer(done);
 }
 render();
}
matchMedia('(max-width:760px)').addEventListener('change',()=>{if(root.open&&origin)showAnnotation(origin)});
function startTask(n,z=null){origin=null;level=n;currentKey=z;go(4)}
function practice(){
 const switcher=box('selectors difficulty');
 levels.forEach((s,i)=>switcher.append(select(s,()=>{level=i;currentKey=null;go(4)},level===i)));
 const target=level===2?(currentKey||lesson.angles[1]):null;

 const task=target&&target!==lesson.angles[1]?target.focus:lesson.tasks[level];
 const prompt=target?'《'+target.title+'》':['写一个看得见的细节','写一段自己的经历'][level];
 const checks=[
 ['有没有写出一个具体的动作、声音或形状？','删掉直接说感受的词，读者还能看懂吗？'],
 ['这一段能让读者看见一个完整的场面吗？','写的是自己经历过的事吗？','哪一句最能让人看出变化？'],
 ['三处材料都在回答题目吗？','准备详写哪一步？能否删掉一处离题的背景？','结尾能从前文的动作和选择里读出来吗？']
 ][level];
  body.append(switcher,h2(prompt),txt(task),box('brief',h3('对照自己的作文看一看'),...checks.map(txt)));
}
// Read earlier local drafts without migrating, deleting or recording any new input.
function legacy(){
 const out=[];
 try{
  for(const name of Object.keys(localStorage)){
   if(!name.startsWith(storage))continue;
   const key=name.slice(storage.length),[kind,k,n,topic]=key.split('.');
   if(!['draft','thought'].includes(kind)||!A.essays.has(k))continue;
   const record=read(key);
   const text=kind==='thought'?record:record?.lines?.filter(Boolean).join('\n');
   if(typeof text!=='string'||!text.trim())continue;
   const detail=kind==='thought'?'读后想法':C[k].angles[topic]?.title||levels[n]||'旧版记录';
   out.push({title:'《'+A.essays.get(k).title+'》 · '+detail,text});
  }
 }catch{/* Unavailable storage should not block the reading view. */}
 return out
}
window.ESSAY_WORKSHOP={open,resume,legacy,snapshot};

})();

;
});
