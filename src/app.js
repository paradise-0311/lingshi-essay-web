(()=>{
'use strict';
const A=STUDY,L=LESSONS,T=A.dictionary,ps=A.entries,books=A.essays;
const $=id=>document.getElementById(id);
const make=(tag,txt='',cls='')=>{const e=document.createElement(tag);e.className=cls;if(txt!=null)e.textContent=txt;return e};
const node=(cls,...els)=>{const d=make('div','',cls);d.append(...els.filter(x=>x!=null));return d};
const button=(txt,fn,cls='link')=>{const b=make('button',txt,cls);b.type='button';b.onclick=fn;return b};
const toggle=(t,fn,on)=>{const b=button(t,fn,'opt');b.setAttribute('aria-pressed',String(!!on));return b};
const heading=(s,...x)=>node('sectionTitle',make('h2',s),...x);
const fold=(t,open=false)=>{const d=make('details');d.open=open;d.append(make('summary',t));return d};
const label=(t,cls='')=>make('span',t,'label '+cls);
const h=t=>make('h1',t),p=t=>make('p',t),hint=t=>make('p',t,'muted'),sub=t=>make('h3',t);
const ids=[...A.ideas,...T.materials,...T.methods],name=k=>ids.find(x=>x.id===k)?.name||'可以有几种读法';
const idea=p=>name(p.primary_intent?.intent_id),directions=v=>[v.primary_intent,...v.secondary_intents].filter(Boolean);
const marks=v=>node('chips',label(v.essay_id==='FW-0119'?'自然观察':name(v.material.primary)),...(v.teaching?[label(v.teaching.label,'guideLabel')]:[]),label(idea(v),'green'),...v.secondary_intents.map(x=>label('也能读出 · '+name(x.intent_id),'soft')),label(v.actual_methods[0].method_name,'purple'));
const unique=v=>[...new Set(v.filter(Boolean))],focus=(n)=>{n.setAttribute('tabindex','-1');n.focus({preventScroll:true});n.scrollIntoView({block:'start'})};
const say=t=>{$('status').textContent=t;clearTimeout(say.id);say.id=setTimeout(()=>$('status').textContent='',2900)};
let mode='home',active=null,previous=null,results=null,focusIntent='',all=false,saved=[],stars=[],sessionOnly=false,reading='',noteDraft=null;
try{const db=JSON.parse(localStorage.getItem('ls.essay.2')||'{}');if(Array.isArray(db.stars))stars=db.stars.filter(k=>ps.has(k));if(Array.isArray(db.saved))saved=db.saved}catch{sessionOnly=true}
function persist(){
 try{localStorage.setItem('ls.essay.2',JSON.stringify({saved,stars}));sessionOnly=false}catch{sessionOnly=true}
 say(sessionOnly?'此浏览器只保留本次内容，请及时导出。':'已保存在此浏览器')
}
function view(k,scroll=true){
 if($('reader').open)$('reader').close();
 if(k!=='notes'&&$('status').textContent==='已保存在此浏览器')$('status').textContent='';
 mode=k;
 for(const m of ['home','find','skills','read','notes'])$(m==='home'?'smartPanel':m).hidden=m!==k;
 for(const b of document.querySelectorAll('nav button')){b.setAttribute('aria-pressed',String(b.dataset.view===k))}
 if(k==='home'){home();if(scroll)$('prompt').focus({preventScroll:true})}
 if(k==='read')filters();if(k==='notes')notebook();if(k==='skills')learn();if(k==='find')inspire();
 if(scroll)window.scrollTo(0,0)
}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>view(b.dataset.view);
document.querySelector('.brand').onclick=e=>{e.preventDefault();view('home')};
function home(){$('start').hidden=false;$('results').hidden=true}
function workshop(id,stage=0,angleIndex=-1){
 if(reader.open)reader.close();
 ESSAY_WORKSHOP.open(id,stage,{angleIndex,save:x=>{saveNote(x);$('status').textContent='';return !sessionOnly},notes:()=>{noteDraft=null;view('notes')},refresh:()=>{if(mode==='notes')notebook()}});
}
const daily=$('daily'),first=A.items[0],key=first.essay_id;
const excerpt=books.get(key).paragraphs[3].text.match(/两辆自行车[^。]+。/)[0];
daily.append(make('strong','今天读一段'),make('blockquote',excerpt),button('《'+first.title+'》　读原文 ↗',()=>openRead(key,'P4')));
const resumeCourse=()=>{
 const resume=ESSAY_WORKSHOP.resume();
 const id=resume?.id||key;
 $('courseDoor').replaceChildren(node('doorInfo',make('small',resume?'上次精读':'范文精读　·　'+ps.size+' 篇'),sub('《'+ps.get(id).title+'》'),p(ESSAY_COURSE[id].question)),button(resume?'接着学 →':'开始精读 →',()=>workshop(id,resume?.step??0),'go'));
};
resumeCourse();window.addEventListener('studyexit',resumeCourse);
$('more').onclick=()=>{const show=$('limits').hidden;$('limits').hidden=!show;$('more').textContent=show?'－ 收起限制':$('extra').value?'＋ 已有限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',show);if(show)$('extra').focus()};
$('ask').onreset=()=>{active=previous=null;setTimeout(()=>{$('more').textContent='＋ 补充限制';$('limits').hidden=true;$('more').setAttribute('aria-expanded','false');$('prompt').focus()})};
$('ask').onsubmit=e=>{e.preventDefault();run($('prompt').value,$('extra').value)};
for(const b of document.querySelectorAll('.examples button'))b.onclick=()=>run(b.textContent.includes('材料')?'阅读下面材料，按要求作文。练琴时，最难的是每天都坐回琴凳。日积月累，生涩的音符慢慢连成曲子。请围绕坚持的意义，自拟题目，写一篇记叙文。':b.textContent);
function run(input,extra='',back=null){
 if(!String(input||'').trim()){say('先写下题目或想写的事。');return}
 if(mode!=='home')view('home',false);
 $('prompt').value=input;$('extra').value=extra;$('limits').hidden=!extra;$('more').textContent=extra?'－ 收起限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',!!extra);
 previous=back;active=A.parse(input,extra);focusIntent='';all=false;display();
}
function insight(g,q){
 const source=g.body+g.extra;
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
 return match?match.slice(1):['最想写的是哪一刻？当时你做了什么，前后有什么不同？','先核对人物、时间和关键行动，再决定能借哪一处。']
}
function compare(rows){
 const d=fold('两篇对读　·　比较不同写法');
 d.className='compare';
 const columns=node('duo'),pick=[0,1];
 function show(){
  columns.replaceChildren();
  for(const i of [0,1]){
   const select=make('select');select.setAttribute('aria-label',i?'第二篇':'第一篇');
   for(const [index,r] of rows.entries()){
    const opt=make('option',r.title);opt.value=index;opt.selected=pick[i]===index;select.append(opt)
   }
   select.onchange=()=>{const k=Number(select.value);if(pick[1-i]===k)pick[1-i]=pick[i];pick[i]=k;show();columns.children[i].querySelector('select').focus({preventScroll:true})};
   const r=rows[pick[i]],id=r.essayId,v=ps.get(id),m=v.actual_methods[0];
   columns.append(node('side',select,p(v.event.scene),label(m.method_name,'purple'),p(m.analysis),cite(id,m.evidence[0]),hint('写自己的事时　'+m.boundary)))
  }
 }
 d.ontoggle=()=>{if(d.open&&!columns.childElementCount)show()};
 d.append(columns,sub('合上原文，换成你的经历'),p('哪种写法更适合你记得的那一刻？试着只借一种写法，把动作和感受换成自己的。'),button('写三五句 →',()=>editNote({title:active.title,task:'用“'+ps.get(rows[pick[0]].essayId).actual_methods[0].method_name+'”或“'+ps.get(rows[pick[1]].essayId).actual_methods[0].method_name+'”写自己的事。',check:'人物和经过都来自你的真实经历吗？哪一处细节让人读出了你的感受？'}),'go'));
 return d
}
function nearby(rows,g){
 const signals=g.clauses.filter(x=>x.signal),ranked=rows.map(r=>{
  const v=ps.get(r.essayId),hits=signals.filter(x=>x.test(v));
  const parts=v.actual_methods.flatMap(m=>m.evidence.map(e=>{
   const text=m.analysis+e.quote;
   return {m,e,value:hits.filter(t=>A.canonical(text).includes(t.label)).length*5+Number(/细节刻画|谋篇布局/.test(m.method_name))+Number(/^[“「]/.test(e.quote))};
  })).sort((a,b)=>b.value-a.value);
  const score=hits.length*100+hits.filter(x=>v.event.terms.includes(x.label)).length*10+hits.filter(t=>t.kind==='情节').length*20+parts[0].value;
  return {v,r,score,...parts[0]}
 }).sort((a,b)=>b.score-a.score);
 return ranked.filter(x=>ranked[0].score<100||x.score>=100).slice(0,2)
}

const normalizedTitle=s=>String(s||'').normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,'');
const studyHeadings=new Map(Object.entries(ESSAY_COURSE).flatMap(([id,z])=>z.angles.slice(1).map((a,i)=>[normalizedTitle(a.title),{id,a,index:i+1}])));
function display(){
 $('status').textContent='';
 const q=active,src=q.parent||q,g=src.student,sys=src.system,box=$('results');
 $('start').hidden=true;box.hidden=false;box.replaceChildren();
 results=A.rank(q,{intent:focusIntent});
 const srcText=src.sourceText,notes=insight(g,src);
 const controls=node('actions',button('← 修改题目',()=>view('home')),q.parent||previous?button('恢复原题',()=>{if(q.parent){active=q.parent;focusIntent='';display()}else run(previous.sourceText,previous.extra)}):null,button('换一道题',()=>{$('ask').reset();view('home')}));
 box.append(controls);
 const title=q.promptType==='material'?'材料作文 · 自拟题目':q.title;
 box.append(h(title));
 if(srcText!==title||g.extra){const orig=fold('查看完整题面和要求');orig.append(make('p',srcText+(g.extra?'\n补充要求　'+g.extra:''),'raw'));box.append(orig)}
 if(q.promptType==='choice'){
  box.append(sub('先选一道，再来补题'),node('actions',...q.titleOptions.map(t=>button(t,()=>run(t,q.extra,q),'go'))));focus(box);return
 }
 const needs=unique(g.clauses.filter(x=>!x.label.startsWith('核对')&&!x.label.startsWith('写到')).map(x=>x.label).concat([g.genre,g.coreMatter,...sys.intents.slice(0,2).map(x=>x.clue)]));
 const summary=node('brief',make('strong',g.mode==='craft'?'先选一种写法':g.mode==='inspire'?'从熟悉的生活找起':'审题笔记'),needs.length?node('chips',...needs.map(x=>label(x))):null,p(notes[0]),hint(notes[1]));
 if(g.extra)summary.append(p('你的限制　'+g.extra));
 if(/校名|人名|真实姓名|真实地名|个人信息/.test(srcText+g.extra))summary.append(hint('交卷前检查一遍，按题目要求隐去真实姓名、校名等信息。'));
 if(g.short)summary.append(hint('这是短练习，下面只看局部写法。'));
 if(sys.intents.length&&g.mode==='match'){
  const choose=fold('可以表达什么？　'+sys.intents.map(x=>x.name).join('、'),!!focusIntent);
  const select=k=>{focusIntent=k;all=false;display()};
  choose.append(hint('选一个方向，只看原文写出了这层意思的文章。'),toggle('全部方向',()=>select(''),!focusIntent));
  for(const v of sys.intents)choose.append(node('choice',toggle(v.name,()=>select(v.id),focusIntent===v.id),p(L.directions[A.ideas.findIndex(i=>i.id===v.id)]||v.why)));
  summary.append(choose)
 }
 box.append(summary);
 const exercise=!g.extra&&!q.parent&&g.mode==='match'&&studyHeadings.get(normalizedTitle(src.sourceText));
 if(exercise){
  const {id,a,index}=exercise,from=ps.get(id);
  if(a.kind===2||results.all.some(x=>x.essayId===id&&x.lessonLink)){
   box.append(node('topicGuide',make('strong',a.kind===2?'容易用错的素材':'精读里的换题练习'),p('《'+from.title+'》　'+a.focus),button('回到这一题，看看怎样取舍 →',()=>workshop(id,3,index))));
  }
 }
 if(g.mode==='craft'||g.mode==='inspire'){
  if(g.mode==='craft'){
   const ix=/照应|开头/.test(g.t)?6:/结尾/.test(g.t)?5:3;box.append(button('学一招　'+L.skills[ix][1]+' →',()=>{skillChoice=ix;view('skills')},'go'));
  }else box.append(button('从一件小事找起 →',()=>view('find'),'go'));
 }else if(results.all.length){
  const count=all?Math.min(5,results.all.length):Math.min(3,results.all.length);
  box.append(heading(g.exact?'找到同名原文':q.titleStructure.incomplete?'先看这些选材':'可以参考的范文',hint('先比经历，再选写法')));
  if(count>=2)box.append(compare(results.all.slice(0,count)));
  for(const r of results.all.slice(0,count))box.append(card(ps.get(r.essayId),r));
  if(results.all.length>3&&!all)box.append(button('再看 '+(Math.min(5,results.all.length)-3)+' 篇 ↓',()=>{all=true;display()},'more'));
 }else{
  const incomplete=g.clauses.filter(c=>!A.items.some(c.test)&&!['禁写','学习'].includes(c.kind)&&!/^核对|^写到/.test(c.label)).map(c=>c.label);
  const missing=incomplete.length?'缺少符合“'+incomplete.slice(0,2).join('、')+'”的完整经历。':'现有范文未能同时满足这些条件。';
  box.append(heading('先从自己的经历写起'),p(missing+'你可以先用上面的问题写三句话。'),node('actions',button('帮我找素材 →',()=>view('find'),'go'),button('试着写三句话',()=>editNote({title:src.title,text:'',task:notes[0],check:notes[1]}))))
 }
 if(results.localReferences.length&&g.mode!=='inspire'){
  const local=fold('只学片段　·　不能替换题目要求的事件',!results.all.length);local.className='local';
  for(const {v,r:z,m,e} of nearby(results.localReferences,g)){
   const why=g.clauses.find(t=>!t.test(v)&&!['学习'].includes(t.kind)&&!/^核对|^写到/.test(t.label));
   const clip=node('clip',sub('《'+v.title+'》 · '+m.method_name),p(v.event.scene),why?hint('这篇未能确认的条件　'+why.label):null,p(m.analysis),make('blockquote',e.quote),button('看第 '+e.paragraph_id.slice(1)+' 段上下文',()=>openRead(z.essayId,e.paragraph_id)));
   local.append(clip)
  } box.append(local)
 }
 if(results.all.length)box.append(button('记下我自己的经历 →',()=>editNote({title:g.material?'':title,task:notes[0],check:notes[1]}),'go end'));
 focus(box)
}
function reference(id,r){
 const related=r.evidence.slice(0,2);
 const d=fold('看依据和写法');
 d.append(marks(ps.get(id)),hint(r.topic?'可以从“'+r.topic+'”入手。':'看一看作者怎样选取动作。'));
 const aligned=r.basis?.filter(x=>!/^核对|^写到|^不写/.test(x));
 if(aligned?.length)d.append(hint('对应的要求　'+aligned.join('、')));
 if(r.adjust)d.append(p(r.adjust));
 for(const v of related)d.append(cite(id,v));
 d.append(hint('注意　'+r.boundary));return d
}
function card(v,r=null){
 const id=v.essay_id,skill=v.actual_methods[0];
 const c=make('section','','entry');
 const info=node('cardHead',button(v.title,()=>openRead(id),'title'),r?label(r.exact?'同名原文':r.lessonLink?'精读改写题':r.level,r.grade==='A'?'green':''):L.samples[id]?label('示范篇','green'):null);
 c.append(info,p(v.event.scene));
 if(r){
  c.append(node('lesson',label(skill.method_name,'purple'),make('span',skill.analysis)));
  const tip=A.suggest(active,r)[0];
  if(tip)c.append(button('试用题目《'+tip.title+'》→',()=>{active=A.apply(active,tip);all=false;focusIntent='';display()},'suggest'));
  c.append(node('entryActions',reference(id,r),button('读全文 ↗',()=>openRead(id,'full')),button('精读与练习',()=>workshop(id))));
 }else{
  c.append(marks(v));
  if(mode==='read'&&filtersState.transfer)c.append(hint('还可以写　'+v.migration_intents.map(t=>name(t.intent_id)).join('、')));
  if(mode==='read'&&filtersState.practice)c.append(hint('练一练　'+v.transfer_methods.map(t=>t.method_name).join('、')));
  c.append(node('actions',button('读全文 ↗',()=>openRead(id,'full')),button('精读与练习',()=>workshop(id),'studylink'),button('看拆解',()=>openRead(id)),button(stars.includes(id)?'已收藏':'收藏',e=>{star(id);e.currentTarget.textContent=stars.includes(id)?'已收藏':'收藏';if(mode==='notes')notebook()})))
 }return c
}


const filtersState={domain:'',group:'',direction:'',stage:'',method:'',transfer:false,practice:false,samples:false,count:10};
const F=filtersState;
const defaultFilters={...F};
function filters(){
 const box=$('filters');box.replaceChildren();
 const row=(t,arr,css)=>box.append(node('facet '+css,make('strong',t),node('choices',...arr)));
 function opt(k,v,n,fn){return toggle(n,()=>{F[k]=v;F.count=10;fn?.();filters()},F[k]===v)}
 row('写什么事',[opt('domain','','全部'),...T.materials.map(x=>opt('domain',x.id,x.name)),opt('domain','nature','自然观察')],'blue');
 if(F.domain){
  const g=shelves.find(t=>t.domain===F.domain.replace('material-',''));
  const row=node('gRelated',make('span','还可以找'));
  for(const t of g.topics)row.append(button(t.name,()=>{clearFilters();$('query').value=t.name;filters();focus($('counts'))}));
  box.append(row)
 }
 row('想表达什么',[opt('group','','全部',()=>F.direction=''),...T.groups.map(g=>opt('group',g.id,g.name,()=>F.direction='')),toggle('只看改写方向',()=>{F.transfer=!F.transfer;filters()},F.transfer)],'green');
 if(F.group){
  const g=T.groups.find(t=>t.id===F.group);
  row('具体立意',[opt('direction','','本组全部'),...g.items.map(v=>opt('direction',v.id,v.name))],'green inset');
  if(F.direction)box.append(hint(L.directions[A.ideas.findIndex(k=>k.id===F.direction)]))
 }
 row('想学的写法',[opt('stage','','全部',()=>F.method=''),...['基础层','进阶层'].map(x=>opt('stage',x,x==='基础层'?'基础四法':'进阶四法',()=>F.method='')),toggle('只看迁移练习',()=>{F.practice=!F.practice;filters()},F.practice)],'purple');
 if(F.stage)row('具体方法',[opt('method','','本层全部'),...T.methods.filter(x=>x.level===F.stage).map(x=>opt('method',x.id,x.name))],'purple inset');
 list()
}
function list(){
 const val=$('query').value.trim(),scope=$('scope').value,term=findKey(val).replace(/细节描写/g,'细节刻画'),group=T.groups.find(t=>t.id===F.group);
 const alternatives=unique([term,term.replace(/母亲/g,'妈妈').replace(/父亲/g,'爸爸').replace(/细节刻画/g,'细节描写'),term.replace(/外婆/g,'姥姥').replace(/外公/g,'姥爷')]);
 const score=new Map(alternatives.flatMap(x=>A.search.search(x,{scope}).results.map((v,i)=>[v.essay.id,i])));
 const ranks=new Map(),topic=lookup(val),terms=scope==='all'&&/\s/.test(val)?new Set(queryGuide(val).ids):null;
 const filtered=A.items.filter(v=>{
  const a=F.transfer?v.migration_intents:directions(v),m=F.practice?v.transfer_methods:v.actual_methods,b=books.get(v.essay_id);
  if(F.samples&&!L.samples[v.essay_id])return false;
  if(F.domain&&(F.domain==='nature'?!natural.ids.includes(v.essay_id):!studentDomains(v).includes(F.domain)))return false;
  if(F.transfer&&!a.length||group&&!a.some(x=>F.direction?x.intent_id===F.direction:group.items.some(t=>t.id===x.intent_id)))return false;
  if(F.stage&&!m.some(x=>F.method?x.method_id===F.method:x.method_level===F.stage))return false;
  if(!val)return true;
  if(topic&&((scope==='all')||(scope==='technique'&&isCraft(topic))||(scope==='content'&&!isCraft(topic)))){ranks.set(b.id,topic.ids.indexOf(b.id));return topic.ids.includes(b.id)}
  if(terms)return terms.has(b.id);
  const direct=scope!=='technique'&&A.canonical(v.title)===term,fields=[v.title,...v.event.terms,v.event.scene,...studentDomains(v).map(k=>k==='nature'?'自然观察':name(k)),...a.map(x=>name(x.intent_id)),v.narrative_focus,...wordsFor(b.id,scope)].join(' ');
  const exact=scope!=='technique'&&findKey(fields).includes(term);
  const method=scope!=='content'&&(wordsFor(b.id,'technique').some(x=>x===term)||m.some(x=>A.canonical(x.method_name+x.analysis+x.advice).includes(term)));
  const raw=scope!=='technique'&&A.canonical(b.body).includes(term);
  ranks.set(b.id,direct?-1000:exact?-200:method?-80:(score.get(b.id)??100));
  return direct||exact||method||raw||score.has(b.id)
 }).sort((a,b)=>(ranks.get(a.essay_id)||0)-(ranks.get(b.essay_id)||0));
 $('counts').replaceChildren(make('h2','找到 '+filtered.length+' 篇'),toggle('首批示范 · 10 篇',()=>{F.samples=!F.samples;list()},F.samples),hint((F.transfer?'改写方向':'原文主旨和其他想法')+' · '+(F.practice?'迁移练习':'原文写法')));
 $('library').replaceChildren(...filtered.slice(0,F.count).map(v=>{
  const entry=card(v);
  if(val&&scope!=='technique'){
   const hit=books.get(v.essay_id).paragraphs.find(k=>A.canonical(k.text).includes(term));
   if(hit)entry.append(button('在第 '+hit.id.slice(1)+' 段看上下文 →',()=>openRead(v.essay_id,hit.id)));
  }
  return entry
 }));
 if(!filtered.length)$('library').append(node('brief',p(F.method==='method-orientation'?'原文没有保留写作前的读题记录，可以用题目自己练一次。':'这组条件暂时没有对应的范文。可以换一个词，或保留自己的故事，只学文章的写法。'),button(F.method==='method-orientation'?'练习审题 →':'找一件自己的事 →',()=>{if(F.method==='method-orientation'){skillChoice=0;view('skills')}else view('find')})));
 $('load').hidden=filtered.length<=F.count
}
function clearFilters(){Object.assign(F,defaultFilters);$('query').value='';$('scope').value='all'}
$('query').oninput=()=>{F.count=10;list()};$('scope').onchange=list;
$('reset').onclick=()=>{clearFilters();filters()};
$('load').onclick=()=>{F.count+=10;list()};
let domain=0,scene='',answers=[],skillChoice=3,practiceText={};
// Search ordinary words and retain the source of the match so students can judge it at a glance.
const shelves=A.shelves,topics=shelves.flatMap(g=>g.topics);
const subjectById=new Map(A.items.map(p=>[p.essay_id,topics.filter(t=>t.ids.includes(p.essay_id))]));
const topicParent=t=>shelves.find(g=>g===t||g.topics.includes(t));
const isCraft=t=>topicParent(t)?.domain==='craft'||t.name==='托物言志';
const wordsFor=(id,scope)=>subjectById.get(id).filter(t=>!t.duplicate).filter(t=>scope==='all'||isCraft(t)===(scope==='technique')).flatMap(t=>[t.name,...t.aliases]);
const natural=shelves.find(g=>g.domain==='nature');
const studentDomains=v=>v.essay_id==='FW-0119'?['nature']:A.domains(v);
const findKey=q=>A.canonical(q).replace(/街头画家|街头画者/g,'街头画师').replace(/牵牛花的韧性/g,'牵牛花');
const quick=['凡人微光','祖孙亲情','受挫后重新振作','读书感悟','托物言志'];
const lookup=q=>A.guideFor(q)||(/^(传统文化|非遗)$/.test(q)?shelves.find(g=>g.domain==='culture'):/^(亲情|家人)$/.test(q)?shelves[0]:null);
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
let shelfChoice=shelves[2],topicChoice=shelfChoice.topics[0],findText='';
function guidePage(wrap){
 const mast=node('gMast',h('你想写什么？'));
 const form=make('form','','gSearch'),input=make('input'),submit=make('button','查找','go');
 input.type='search';input.placeholder='搜街头画家、奶奶 剪纸、牵牛花';input.value=findText;input.setAttribute('aria-label','找人物、经历或写法');
 form.append(input,submit);mast.append(form);
 const hot=node('gHot',make('span','常用'));
 const panes=node('gPanes'),index=node('gIndex'),detail=node('gDetail');
 const headline=node('gHeadline'),nav=node('gTabs'),list=node('gList');
 const top=make('div','','gTop');top.append(headline,nav);detail.append(top,list);panes.append(index,detail);
 list.setAttribute('aria-live','polite');list.setAttribute('aria-atomic','false');
 const jumpToDetails=()=>{if(matchMedia('(max-width:720px)').matches)focus(detail)};
 function choose(t,move=true){
  shelfChoice=topicParent(t);topicChoice=t;input.value=findText='';render();
  if(move)jumpToDetails()
 }
 function tab(t,container){
  const b=toggle(t.name,()=>{choose(t,false);const n=[...container.querySelectorAll('button')].find(z=>z.dataset.topic===t.name);n?.focus({preventScroll:true});if(container===hot)jumpToDetails()},false);
  b.dataset.topic=t.name;container.append(b)
 }
 for(const q of quick)tab(lookup(q),hot);
 const recallBtn=button('记一件自己的事 ↓',()=>focus($('ownStory')),'gWrite');hot.append(recallBtn);
 for(const [i,g] of shelves.entries()){
  const b=button('',()=>choose(g.topics[0]),'gShelf');
  const examples=make('span','','gExamples');
  g.preview.split('、').forEach((s,j,a)=>examples.append(make('span',s+(j<a.length-1?'、':''))));
  b.append(make('i',String(i+1).padStart(2,'0')),node('gCaption',make('strong',g.title),examples),make('b','›'));
  b.dataset.group=g.domain;b.setAttribute('aria-controls','guidePreview');index.append(b)
 }
 detail.id='guidePreview';
 function render(){
  const q=findText.trim(),hit=q?queryGuide(q):{tag:topicChoice,ids:topicChoice.ids};
  const current=hit.tag,group=topicParent(current),{ids:matches}=hit;
  Array.from(index.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(shelves[i]===group)));
  hot.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===current?.name)));
  panes.classList.toggle('isSearching',!!q);
  headline.replaceChildren(make('h2',group?.name||'查找结果'));
  if(q)headline.append(button('清空搜索',()=>{input.value=findText='';render();input.focus();input.scrollIntoView({block:'center'})}));
  else headline.append(button('返回目录 ↑',()=>focus(index),'gBack'));
  nav.replaceChildren();
  if(group)for(const t of [...group.topics,group]){
   tab(t,nav);if(t===group)nav.lastChild.textContent='本栏合看 · '+t.ids.length+' 篇';nav.lastChild.setAttribute('aria-pressed',String(t===current))
  }
  const subject=(current?.topics?current.title:current?.name)||'“'+q+'”';
  const excerpt=current?.preview;
  list.replaceChildren(node('gResultHead',make('h3',subject),make('span',matches.length+' 篇')));
  if(excerpt)list.append(make('p',excerpt,'gPreview'));
  if(!matches.length){
   list.append(p('暂时没找到这样的经历。试试只搜一个人或一件事，也可以写下自己的故事。'),button('从自己的经历开始 ↓',()=>focus($('ownStory'))));
   return
  }
  let shown=0;
  function more(){
   list.querySelector('.gMore')?.remove();
   const next=matches.slice(shown,shown+5);shown+=next.length;
   for(const id of next){
    const v=ps.get(id),item=node('gItem'),open=button(v.title,()=>openRead(id),'gTitle');
    const text=node('gTitleRow',open,button('精读 ↗',()=>workshop(id),'gStudy'));
    const why=v.event.scene;
    item.append(text,p(why));
    if(q&&!current){
     const needle=A.canonical(q).split(/[\s、，,＋+]+/).find(t=>t&&!A.canonical(why+v.title).includes(t)&&t.length>=2);
     const line=needle&&books.get(id).paragraphs.find(z=>A.canonical(z.text).includes(needle));
     if(line)item.append(button('回看第 '+line.id.slice(1)+' 段的“'+needle+'” →',()=>openRead(id,line.id),'gHit'));
    }
    list.append(item)
   }
   if(shown<matches.length)list.append(button('再看 '+Math.min(5,matches.length-shown)+' 篇 ↓',more,'gMore'))
  }
  more()
 }
 input.oninput=()=>{findText=input.value;render()};
 form.onsubmit=e=>{e.preventDefault();findText=input.value;render();focus(detail)};
 wrap.append(mast,hot,panes);
 render()
}
function inspire(){
 const box=$('find');box.replaceChildren();guidePage(box);
 const own=node('gOwn',make('h2','记一件自己的事'),button('回到素材目录 ↑',()=>focus($('find'))));
 own.id='ownStory';box.append(own,hint('选一个场景，试着回答三个问题。'));

 const domains=node('choices blue');
 L.plans.forEach((row,i)=>domains.append(toggle(row[0],()=>{domain=i;scene='';inspire();focus($('ownStory'))},domain===i)));
 const plan=L.plans[domain],topics=plan[1].split(','),choices=node('choices green');
 for(const t of topics)choices.append(toggle(t,()=>{scene=t;inspire();focus($('recall'))},t===scene));
 box.append(domains,heading('你想起了哪一件事？'),choices);
 const words=scene||topics[0],index=topics.indexOf(words);
 const questions=L.prompts[words]||plan.slice(2,6),directions=questions[3].split(',');
 const recall=node('brief');recall.id='recall';recall.append(sub((scene?'':'举个例子　')+words));
 const form=make('form');
 answers[words]??=['','',''];
 for(let i=0;i<3;i++){
  const l=make('label',questions[i]),field=make('textarea');field.rows=2;field.placeholder='先记几个词也可以';field.maxLength=1200;field.value=answers[words][i];field.oninput=()=>answers[words][i]=field.value;l.append(field);form.append(l);
 }
 const save=make('button','保存为我的素材','go');save.type='submit';
 form.onsubmit=e=>{e.preventDefault();if(!answers[words].some(t=>t.trim()))return say('先写下一件你记得的事。');const text=answers[words].map((x,i)=>x?questions[i]+'\n'+x:'').filter(Boolean).join('\n\n');saveNote({title:words,text,topic:plan[0]});answers[words]=['','',''];view('notes')};
 form.append(node('actions',save,button('用这个场景找范文 →',()=>run(plan[6].split(',')[index]))));recall.append(form);box.append(recall,heading('同一件事，也能有不同的想法'));
 for(const d of directions){
  const i=A.ideas.findIndex(x=>x.name===d);if(i<0)continue;
  box.append(node('choice',button(d,()=>{clearFilters();F.direction=A.ideas[i].id;F.group=T.groups.find(t=>t.items.some(z=>z.id===F.direction)).id;view('read')}),p(L.directions[i])))
 }
}
function learn(){
 const box=$('skills'),i=skillChoice,k=L.skills[i],m=T.methods[i];
 box.replaceChildren(h('今天想练哪一笔？'),hint('选一个写作时遇到的困难，读一段，再试着写一段。'));
 const toc=node('toc purple');for(let j=0;j<8;j++){
  if(j%4===0)toc.append(sub(j?'进阶四法':'基础四法'));
  const b=toggle(L.skills[j][0],()=>{skillChoice=j;learn();focus($('example'))},j===i);b.append(make('small',L.skills[j][1]));toc.append(b)
 }
 const example=node('exercise',label(m.name,'purple'),make('h2',k[0]),p(k[2]),hint(k[3]));example.id='example';
 const selected=A.items.find(v=>L.samples[v.essay_id]&&v.actual_methods[0].method_id===m.id)||A.items.find(v=>v.actual_methods[0].method_id===m.id)||A.items.find(v=>v.actual_methods.some(a=>a.method_id===m.id));
 if(selected){
  const a=selected.actual_methods.find(x=>x.method_id===m.id);
  const z=a.evidence[0];example.append(sub(selected.title),cite(selected.essay_id,z),p(a.analysis),button('再找几篇学“'+m.name+'” →',()=>{clearFilters();F.stage=m.level;F.method=m.id;view('read')}))
 }else example.append(node('brief',sub('试读这个题目'),p('和外婆一起包饺子'),p('外婆和你都要出现，还要写出两个人怎样一起包。只写外婆做饭，读者看不到“一起”。'),button('换成我的题目 →',()=>view('home'))));
 const draft=make('textarea');draft.rows=4;draft.maxLength=2000;draft.placeholder='写几个句子试一试…';draft.setAttribute('aria-label','我的练习');draft.value=practiceText[i]||'';draft.oninput=()=>practiceText[i]=draft.value;
 example.append(sub('现在轮到你'),p(k[4]),draft,button('保存练习',()=>{if(!draft.value.trim())return say('写几句再保存吧。');saveNote({title:m.name+'练习',text:draft.value});practiceText[i]='';view('notes')},'go'));
 box.append(node('lessons',toc,example))
}
function saveNote(x){
 x.id=x.id||Date.now()+'-'+Math.random().toString(36).slice(2,7);x.date=new Date().toLocaleDateString('zh-CN');
 saved=[x,...saved.filter(y=>y.id!==x.id)];persist()
}
function editNote(n={}){
 noteDraft={...n};view('notes');$('noteText').focus()
}
function notebook(){
 const box=$('notes');box.replaceChildren(h('我的素材库'),hint('只保存在当前设备的这个浏览器里。共用设备上请勿写真实姓名或联系方式，重要内容记得导出。'));
 if(sessionOnly)box.append(p('当前浏览器不支持持久保存，关闭页面前请导出。'));
 const tools=node('actions',button('＋ 记一件事',()=>editNote(),'go'));
 if(saved.length||stars.length)tools.append(button('导出为文本 ↓',()=>{
  const text=[...saved.map(n=>n.title+'\n'+n.text),'收藏的范文\n'+stars.map(id=>'《'+ps.get(id).title+'》').join('\n')].join('\n\n');
  const a=make('a');a.download='我的作文素材.txt';a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }));
 box.append(tools);
 if(noteDraft){
  const title=make('input'),body=make('textarea');title.placeholder='给这件事起个名字';title.value=noteDraft.title||'';title.maxLength=110;title.setAttribute('aria-label','素材标题');body.rows=7;body.maxLength=6500;body.placeholder='那时发生了什么？记下一个细节，再写出你想说的话。';body.value=noteDraft.text||'';body.id='noteText';body.setAttribute('aria-label','素材内容');
  title.oninput=()=>noteDraft.title=title.value;body.oninput=()=>noteDraft.text=body.value;
  const outline=fold('需要帮忙？先理一理顺序');
  const three=['开头　我在哪里，当时想做什么？','经过　哪一刻有了变化？放慢一点，写出动作或原话。','结尾　后来我做了什么，和原来有什么不同？'];
  outline.append(...three.map(t=>p(t)),button('把提纲加在后面',()=>{
   if(body.value.includes('开头　我在哪里'))return;
   body.value=[body.value.trim(),...three].filter(Boolean).join('\n\n');noteDraft.text=body.value;body.focus()
  }));
  box.append(node('brief',noteDraft.task?p(noteDraft.task):null,noteDraft.check?hint('写完看看　'+noteDraft.check):null,title,outline,body,node('actions',button('保存',()=>{if(!body.value.trim())return say('先记下一点内容。');saveNote({...noteDraft,title:title.value.trim()||'我的片段',text:body.value});noteDraft=null;notebook()},'go'),button('取消',()=>{noteDraft=null;notebook()}))))
 }
 box.append(heading('我的记录 · '+saved.length));
 if(!saved.length&&!noteDraft)box.append(hint('还没有记录。可以先从放学路上、一次练习或一顿饭写起。'),button('帮我回忆 →',()=>view('find')));
 for(const n of saved){
  const d=fold(n.title);d.append(hint(n.date),make('p',n.text,'raw'),node('actions',button('继续写',()=>editNote(n)),button('删除这条',()=>{if(confirm('确定删除这条记录吗？')){saved=saved.filter(x=>x.id!==n.id);persist();notebook()}})));box.append(d)
 }
 box.append(heading('收藏的范文 · '+stars.length));if(!stars.length)box.append(hint('在范文阅读页点“收藏”，下次就能从这里接着读。'),button('浏览范文 →',()=>view('read')));
 for(const id of stars)box.append(card(ps.get(id)))
}
function star(id){stars=stars.includes(id)?stars.filter(x=>x!==id):[id,...stars];persist()}


const reader=$('reader'),article=$('article'),profiles=new Map(ESSAY_PROFILES.essays.map(x=>[x.essayId,x]));
let origin=null;
function cite(id,v){
 const k=v.paragraphId||v.paragraph_id;
 const b=button('“'+v.quote+'”',()=>reader.open&&reading===id?jump(k):openRead(id,k),'citation');
 b.append(make('small','第 '+k.slice(1)+' 段　查看原文 ↗'));return b
}
function jump(k){
 const line=k==='full'?$('full'):$('line-'+k);
 if(!line)return;
 if(!origin)origin={scroll:reader.scrollTop,trigger:document.activeElement};
 for(const x of article.querySelectorAll('.target'))x.classList.remove('target');
 if(k!=='full')line.classList.add('target');
 $('analysis').textContent='回讲解';focus(line)
}
function expandStory(v){
 const id=v.essay_id,d=fold('文章怎样一步步展开？');
 const m=v.material;
 d.append(hint([m.people.join('、'),m.objects.join('、'),m.time,m.scope].filter(Boolean).join('　·　')));
 for(const stage of (v.teaching?.steps.map(z=>({stage:z.label,summary:z.text,paragraphs:z.ids}))||profiles.get(id).stages)){
  d.append(node('step',sub(stage.stage),p(stage.summary),node('actions',...stage.paragraphs.map(k=>button('第 '+k.slice(1)+' 段 ↗',()=>jump(k))))));
 }
 return d
}
function openRead(id,spot){
 const v=ps.get(id);if(!v)return;
 const b=books.get(id),s=L.samples[id];reading=id;origin=null;
 const headingText=h(b.title);headingText.id='readingTitle';
 article.replaceChildren(headingText,marks(v),p(v.event.scene),node('actions',button('进入全文精读 →',()=>workshop(id),'go'),button('一文多用',()=>workshop(id,3)),button('分层练习',()=>workshop(id,4))));
 if(v.teaching)article.append(node('brief',sub(v.teaching.label),p(v.teaching.tips)));
 if(s){
  const selected=b.paragraphs.find(z=>z.id==='P'+s[0]);
  const sample=node('brief sample',make('strong','精读一段'),make('h2',s[1]),cite(id,{paragraphId:selected.id,quote:selected.text}),p(s[2]),sub('换成你来写'),p(s[3]),hint('写完读一读　'+s[4]),button('写下我的片段 →',()=>editNote({title:'读《'+v.title+'》后的小练习',task:s[3],check:s[4]}),'go'));
  article.append(sample)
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
  const d=fold(m.method_name+'　·　'+m.method_level,idx===0);
  d.append(p(m.analysis||ESSAY_COURSE[id].reading),...m.evidence.map(x=>cite(id,x)),p(m.teaching_value),hint('注意　'+m.boundary));article.append(d)
 }
 article.append(heading('可以借到自己的作文里吗？'),hint('以下是练习建议。写你的亲身经历时，人物、动作、结果都要符合事实。'));
 for(const a of v.migration_intents){
  const d=fold('换个角度写　'+name(a.intent_id));
  d.append(sub('可以保留'),p(a.available_facts),sub('怎样调整详略'),p(a.refocus||a.structure_change),hint(a.missing_facts),hint(a.boundary),...a.evidence.map(x=>cite(id,x)));article.append(d)
 }
 for(const m of v.transfer_methods){
  const d=fold('练一练　'+m.method_name);d.append(p(m.analysis),hint('适用情境　'+m.scenario),p(m.advice),hint(m.boundary),...m.evidence.map(x=>cite(id,x)),button('试写几句 →',()=>editNote({title:m.method_name+' · '+v.title,task:m.advice,check:m.boundary})));article.append(d)
 }
 const full=make('section');full.id='full';full.append(make('h2',b.title));
 for(const x of b.paragraphs){const line=p(x.text);line.id='line-'+x.id;line.dataset.n=x.id.slice(1);full.append(line)}
 article.append(full,button('回到读写讲解 ↑',()=>{$('analysis').click()}));
 $('analysis').textContent='读写法';refreshKeep();
 if(!reader.open)reader.showModal();reader.scrollTop=0;
 if(spot)jump(spot)
}
function refreshKeep(){$('keep').textContent=stars.includes(reading)?'已收藏':'收藏';$('keep').setAttribute('aria-pressed',stars.includes(reading))}
$('keep').onclick=()=>{star(reading);refreshKeep()};
$('close').onclick=()=>reader.close();
reader.onclose=()=>{if(mode==='notes'&&!noteDraft)notebook();if(mode==='read')list();if($('status').textContent==='已保存在此浏览器')$('status').textContent=''};
$('bodyBtn').onclick=()=>jump('full');
$('font').onclick=()=>{$('font').textContent=article.classList.toggle('large')?'标准字':'字号＋'};
$('analysis').onclick=()=>{
 const loc=origin;origin=null;$('analysis').textContent='读写法';
 reader.scrollTop=loc?.scroll||0;
 if(loc?.trigger&&article.contains(loc.trigger))loc.trigger.focus({preventScroll:true});else $('close').focus({preventScroll:true})
};
const help=node('brief',sub('怎样使用这个学习中心？'),p('先把完整题目和要求放进审题框。检查审题笔记里的人物、时间、事件，再点开“看依据和写法”。如果程序漏读了要求，请以老师的原题为准。'),p('在“找素材”里可以直接搜“凡人微光”，也可以把“奶奶 剪纸”一起输入。点篇名看拆解，点“精读”读全文。'),p('读到喜欢的句子，点引文回到所在的段落。读懂写法，再换成自己的经历写几句。每篇都能切换五种阅读模式，并有三项练习。草稿在本机暂存，点“存入我的素材库”后可导出文本。'),p('点击保存后，片段和收藏会留在当前浏览器。更换设备、移动网页或清理浏览数据前，请在“我的素材库”导出文本备份。'));
help.hidden=true;$('how').closest('footer').after(help);$('how').onclick=()=>{help.hidden=!help.hidden;if(!help.hidden)focus(help)};
window.ESSAY_APP={open:openRead,close:()=>reader.close(),search:q=>{clearFilters();$('query').value=q||'';view('read')}};
window.ESSAY_SMART_APP={search:run,getStatus:()=>({essayCount:ps.size,mode}),getResults:()=>results};
view('home',false);
const params=new URLSearchParams(location.search);
if(params.has('find')){findText=params.get('find').slice(0,160);view('find',false)}
if(params.get('q'))run(params.get('q').slice(0,6000));
if(ps.has(params.get('study')))workshop(params.get('study'),Math.min(4,Math.max(0,parseInt(params.get('step'),10)||0)));
else if(ps.has(params.get('id')))openRead(params.get('id'));
})();
