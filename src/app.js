(()=>{
'use strict';
const skillLabels={"审题定向":"读懂题目","立意建构":"写出自己的想法","结构搭建":"安排叙述顺序","细节刻画":"写好细节","选材加工":"挑选材料","文采提升":"把话写生动","立意升格":"再想深一层","谋篇布局":"让前后连起来"};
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
const marks=v=>node('chips',label(v.essay_id==='FW-0119'?'自然观察':name(v.material.primary)),...(v.teaching?[label(v.teaching.label,'guideLabel')]:[]),label(idea(v),'green'),...v.secondary_intents.map(x=>label('也能读出 · '+name(x.intent_id),'soft')),label(v.actual_methods[0].student_name,'purple'));
const unique=v=>[...new Set(v.filter(Boolean))],focus=(n)=>{n.setAttribute('tabindex','-1');n.focus({preventScroll:true});n.scrollIntoView({block:'start'})};
const say=t=>{$('status').textContent=t;clearTimeout(say.id);say.id=setTimeout(()=>$('status').textContent='',2900)};
let mode='home',active=null,previous=null,results=null,focusIntent='',all=false,saved=[],stars=[],sessionOnly=false,reading='',noteDraft=null;
try{const db=JSON.parse(localStorage.getItem('ls.essay.2')||'{}');if(Array.isArray(db.stars))stars=db.stars.filter(k=>ps.has(k));if(Array.isArray(db.saved))saved=db.saved}catch{sessionOnly=true}
function totalClips(n){const total=n+saved.length+stars.length;$('saveCount').textContent=total?' · '+total:''}
function persist(){
 totalClips(express.favorites().length);
 try{localStorage.setItem('ls.essay.2',JSON.stringify({saved,stars}));sessionOnly=false}catch{sessionOnly=true}
 say(sessionOnly?'此浏览器只保留本次内容，请及时导出。':'已保存在此浏览器')
}
const offsets=new Map();
let startScroll=0;
function manual(id,show,typing=false){
 const panel=$(id),trigger=document.querySelector('[aria-controls="'+id+'"]');
 if(show&&id==='ask')manual('materialSearch',false);
 if(show&&id==='materialSearch')manual('ask',false);
 if(!show&&id==='materialSearch'&&$('materialKey').value)materials.search('');
 trigger.setAttribute('aria-expanded',String(show));
 panel.hidden=!show;
 if(show&&typing)panel.querySelector('textarea,input')?.focus();
}
for(const trigger of document.querySelectorAll('.manual')){
 const id=trigger.getAttribute('aria-controls');
 trigger.onclick=()=>manual(id,$(id).hidden,true);
}

function view(k,scroll=true,restore=false){
 if($('reader').open)$('reader').close();
 $('status').textContent='';
 offsets.set(mode,window.scrollY);
 mode=k;

 for(const m of ['home','express','read','notes'])$(m==='home'?'smartPanel':m).hidden=m!==k;
 for(const b of document.querySelectorAll('header [data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===k));
 if(k==='home'&&!restore)home();
 if(k==='read'){if($('query').value)manual('searchShelf',true);filters();if(F.method||F.group)$('moreFilters').open=true}
 if(k==='notes')notebook();

 if(scroll)window.scrollTo(0,restore?(offsets.get(k)||0):0);
}
for(const b of document.querySelectorAll('header [data-view]'))b.onclick=()=>{
 if(mode==='express'&&b.dataset.view==='express'&&$('expressionDetail').open){express.overview();return}
 const target=b.dataset.view;
 view(target,true,target!==mode);
};
document.querySelector('.brand').onclick=e=>{e.preventDefault();view('home')};


function home(){if(manualDraft){fillTopic(...manualDraft);manualDraft=null} $('start').hidden=false;$('results').hidden=true}
function workshop(id,stage=0,angleIndex=-1){
 if(reader.open)reader.close();
 ESSAY_WORKSHOP.open(id,stage,{angleIndex,refresh:()=>{if(mode==='notes')notebook()}});
}
function resumeCourse(){
 const resume=ESSAY_WORKSHOP.resume(),door=$('courseDoor');
 door.hidden=!resume;
 if(resume)door.replaceChildren(node('doorInfo',make('small','上次精读'),sub('《'+ps.get(resume.id).title+'》')),button('接着读 →',()=>workshop(resume.id,resume.step)));
}
resumeCourse();window.addEventListener('studyexit',resumeCourse);

$('more').onclick=()=>{const show=$('limits').hidden;$('limits').hidden=!show;$('more').textContent=show?'－ 收起限制':$('extra').value?'＋ 已有限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',show);if(show)$('extra').focus()};
$('ask').onreset=()=>{active=previous=null;setTimeout(()=>{$('more').textContent='＋ 补充限制';$('limits').hidden=true;$('more').setAttribute('aria-expanded','false');$('prompt').focus()})};
$('ask').onsubmit=e=>{e.preventDefault();run($('prompt').value,$('extra').value)};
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
const studyHeadings=new Map(Object.entries(ESSAY_COURSE).flatMap(([id,z])=>z.angles.slice(1).map((a,i)=>[normalizedTitle(a.title),{id,a,index:i+1}])));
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
 if(srcText!==title||g.extra){const orig=fold('查看完整题面和要求');orig.append(make('p',srcText+(g.extra?'\n补充要求　'+g.extra:''),'raw'));box.append(orig)}
 if(q.promptType==='choice'){
  box.append(sub('先选一道，再来补题'),node('actions',...q.titleOptions.map(t=>button(t,()=>run(t,q.extra,q),'go'))));focus(box);return
 }
 const needs=unique(g.clauses.filter(x=>!x.label.startsWith('核对')&&!x.label.startsWith('写到')).map(x=>x.label).concat([g.genre,g.coreMatter,...sys.intents.slice(0,2).map(x=>x.clue)]));
 const summary=node('brief',make('strong',g.mode==='craft'?'先选一种写法':g.mode==='inspire'?'从熟悉的生活找起':'审题笔记'),needs.length?node('chips',...needs.map(x=>label(x))):null,p(notes[0]),hint(notes[1]));
 if(g.extra)summary.append(p('题目的要求　'+g.extra));
 if(/校名|人名|真实姓名|真实地名|个人信息/.test(srcText+g.extra))summary.append(hint('交卷前检查一遍，按题目要求隐去真实姓名、校名等信息。'));
 if(g.short)summary.append(hint('这是短练习，下面只看局部写法。'));
 if(sys.intents.length&&g.mode==='match'){
  const choose=fold('可以表达什么？　'+sys.intents.map(x=>x.name).join('、'),!!focusIntent);
  const select=k=>{focusIntent=k;all=false;display()};
  choose.append(hint('选一个方向，只看原文写出了这层意思的文章。'),toggle('全部方向',()=>select(''),!focusIntent));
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
  box.append(heading(g.exact?'找到同名原文':q.titleStructure.incomplete?'先看这些选材':'可以参考的范文',hint('先比经历，再选写法')));

  for(const r of results.all.slice(0,count))box.append(card(ps.get(r.essayId),r));
  if(results.all.length>3&&!all)box.append(button('再看 '+(Math.min(5,results.all.length)-3)+' 篇 ↓',()=>{all=true;display()},'more'));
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
  c.append(node('entryActions',reference(id,r),button('读全文 ↗',()=>openRead(id,'full')),button('深度精读',()=>workshop(id))));
 }else{
  c.append(marks(v));
  if(mode==='read'&&filtersState.transfer)c.append(hint('还可以写　'+v.migration_intents.map(t=>name(t.intent_id)).join('、')));
  if(mode==='read'&&filtersState.practice)c.append(hint('练一练　'+v.transfer_methods.map(t=>t.student_name).join('、')));
  c.append(node('actions',button('读全文 ↗',()=>openRead(id,'full')),button('深度精读',()=>workshop(id),'studylink'),button('读写法',()=>openRead(id)),button(stars.includes(id)?'已收藏':'收藏',e=>{star(id);e.currentTarget.textContent=stars.includes(id)?'已收藏':'收藏';if(mode==='notes')notebook()})))
 }return c
}

const filtersState={domain:'',group:'',direction:'',stage:'',method:'',transfer:false,practice:false,samples:false,count:10};
const F=filtersState;
const defaultFilters={...F};
function filters(){
 const box=$('filters');box.replaceChildren();
 const chips=[{id:'',name:'全部'},...T.materials,{id:'nature',name:'自然观察'}];
 $('readTopics').replaceChildren(...chips.map(g=>toggle(g.name,()=>{
  clearFilters();F.domain=g.id;filters();
  $('readTopics').scrollIntoView({block:'nearest'});
 },g.id===F.domain)));
 const row=(t,arr,css)=>box.append(node('facet '+css,make('strong',t),node('choices',...arr)));
 function opt(k,v,n,fn){return toggle(n,()=>{F[k]=v;F.count=10;fn?.();filters()},F[k]===v)}

 if(F.domain){
  const g=shelves.find(t=>t.domain===F.domain.replace('material-',''));
  const row=node('gRelated',make('span','还可以找'));
  for(const t of g.topics)row.append(button(t.name,()=>{clearFilters();$('query').value=t.name;filters();focus($('counts'))}));
  box.append(row)
 }
 row('想表达什么',[opt('group','','全部',()=>F.direction=''),...T.groups.map(g=>opt('group',g.id,g.name,()=>F.direction='')),toggle('只看改写方向',()=>{F.transfer=!F.transfer;filters()},F.transfer)],'green');
 if(F.group){
  const g=T.groups.find(t=>t.id===F.group);
  row('想表达什么',[opt('direction','','本组全部'),...g.items.map(v=>opt('direction',v.id,v.name))],'green inset');
  if(F.direction)box.append(hint(L.directions[A.ideas.findIndex(k=>k.id===F.direction)]))
 }
 row('想学的写法',[opt('stage','','全部',()=>F.method=''),...['基础层','进阶层'].map(x=>opt('stage',x,x==='基础层'?'基础四法':'进阶四法',()=>F.method='')),toggle('只看可借写法',()=>{F.practice=!F.practice;filters()},F.practice)],'purple');
 if(F.stage)row('具体方法',[opt('method','','本层全部'),...T.methods.filter(x=>x.level===F.stage).map(x=>opt('method',x.id,skillLabels[x.name]||x.name))],'purple inset');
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
  const method=scope!=='content'&&(wordsFor(b.id,'technique').some(x=>x===term)||m.some(x=>A.canonical(x.method_name+x.student_name+x.analysis+x.advice).includes(term)));
  const raw=scope!=='technique'&&A.canonical(b.body).includes(term);
  ranks.set(b.id,direct?-1000:exact?-200:method?-80:(score.get(b.id)??100));
  return direct||exact||method||raw||score.has(b.id)
 }).sort((a,b)=>(ranks.get(a.essay_id)||0)-(ranks.get(b.essay_id)||0));
  $('readingPick').hidden=!!(val||F.domain||F.group||F.method||F.stage||F.samples||F.transfer||F.practice);
 $('counts').replaceChildren(make('h2','找到 '+filtered.length+' 篇'),toggle('只看示范篇',()=>{F.samples=!F.samples;list()},F.samples));
 $('library').replaceChildren(...filtered.slice(0,F.count).map(v=>{
  const entry=card(v);
  if(val&&scope!=='technique'){
   const hit=books.get(v.essay_id).paragraphs.find(k=>A.canonical(k.text).includes(term));
   if(hit)entry.append(button('在第 '+hit.id.slice(1)+' 段看上下文 →',()=>openRead(v.essay_id,hit.id)));
  }
  return entry
 }));
 if(!filtered.length)$('library').append(node('brief',p('这组条件暂时没有对应的范文。可以换个词，或从自己熟悉的生活找起。'),button('按分类找素材 →',()=>view('home'))));
 $('load').hidden=filtered.length<=F.count
}
function clearFilters(){Object.assign(F,defaultFilters);$('query').value='';$('scope').value='all'}
$('query').oninput=()=>{F.count=10;list()};$('scope').onchange=list;
$('reset').onclick=()=>{clearFilters();filters()};
$('load').onclick=()=>{F.count+=10;list()};

// Search ordinary words and retain the source of the match so students can judge it at a glance.
const shelves=A.shelves,topics=shelves.flatMap(g=>g.topics);
const subjectById=new Map(A.items.map(p=>[p.essay_id,topics.filter(t=>t.ids.includes(p.essay_id))]));
const topicParent=t=>shelves.find(g=>g===t||g.topics.includes(t));
const isCraft=t=>topicParent(t)?.domain==='craft'||t.name==='托物言志';
const wordsFor=(id,scope)=>subjectById.get(id).filter(t=>!t.duplicate).filter(t=>scope==='all'||isCraft(t)===(scope==='technique')).flatMap(t=>[t.name,...t.aliases]);
const natural=shelves.find(g=>g.domain==='nature');
const studentDomains=v=>v.essay_id==='FW-0119'?['nature']:A.domains(v);
const findKey=q=>A.canonical(q).replace(/街头画家|街头画者/g,'街头画师').replace(/牵牛花的韧性/g,'牵牛花');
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
 const archive=ESSAY_WORKSHOP.legacy(),clips=express.favorites();
 if(saved.length||stars.length||archive.length||clips.length)tools.append(button('导出为文本 ↓',()=>{
  const text=[...saved.map(n=>n.title+'\n'+n.text),'收藏的范文\n'+stars.map(id=>'《'+ps.get(id).title+'》').join('\n'),...clips.map(express.toText),...archive.map(n=>n.title+'\n'+n.text)].join('\n\n');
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
  box.append(node('brief',title,outline,body,node('actions',button('保存',()=>{if(!body.value.trim())return say('先记下一点内容。');saveNote({...noteDraft,title:title.value.trim()||'我的片段',text:body.value});noteDraft=null;notebook()},'go'),button('取消',()=>{noteDraft=null;notebook()}))))
 }
 box.append(heading('我记的事 · '+saved.length));
 if(!saved.length&&!noteDraft)box.append(hint('还没有记录。可以先从放学路上、一次练习或一顿饭写起。'),button('帮我回忆 →',()=>view('home')));
 for(const n of saved){
  const d=fold(n.title);d.append(hint(n.date),make('p',n.text,'raw'),node('actions',button('继续写',()=>editNote(n)),button('删除这条',()=>{if(confirm('确定删除这条记录吗？')){saved=saved.filter(x=>x.id!==n.id);persist();notebook()}})));box.append(d)
 }
 box.append(heading('收藏的范文 · '+stars.length));if(!stars.length)box.append(hint('在范文阅读页点“收藏”，下次就能从这里接着读。'),button('浏览范文 →',()=>view('read')));
 for(const id of stars)box.append(card(ps.get(id)));
 if(clips.length){
  box.append(heading('收藏的表达 · '+clips.length));
  for(const entry of clips)box.append(express.card(entry,true));
 }
 if(archive.length){
  const records=fold('旧版记录 · '+archive.length);
  for(const entry of archive)records.append(sub(entry.title),make('p',entry.text,'raw'));
  box.append(records);
 }
}
function star(id){stars=stars.includes(id)?stars.filter(x=>x!==id):[id,...stars];persist()}

const reader=$('reader'),article=$('article');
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
 d.append(hint([m.people.join('、'),m.objects.join('、'),m.time].filter(Boolean).join('　·　')));
 for(const stage of ESSAY_COURSE[id].stages){
  d.append(node('step',sub(stage.label),p(stage.text),node('actions',...stage.ids.map(k=>button('第 '+k.slice(1)+' 段 ↗',()=>jump(k))))));
 }
 return d
}
function openRead(id,spot){
 const v=ps.get(id);if(!v)return;
 const b=books.get(id),s=L.samples[id];reading=id;origin=null;
 const headingText=h(b.title);headingText.id='readingTitle';
 article.replaceChildren(headingText,marks(v),p(v.event.scene),node('actions',button('进入全文精读 →',()=>workshop(id),'go'),button('一文多用',()=>workshop(id,3)),button('写作提示',()=>workshop(id,4))));
 if(v.teaching)article.append(node('brief',sub(v.teaching.label),p(v.teaching.tips)));
 if(s){
  const selected=b.paragraphs.find(z=>z.id==='P'+s[0]);
  const sample=node('brief sample',make('strong','精读一段'),make('h2',s[1]),cite(id,{paragraphId:selected.id,quote:selected.text}),p(s[2]),sub('写作提示'),p(s[3]),hint(s[4]));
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
const express=ESSAY_EXPRESSION({openRead,say,totalClips,onRemove:()=>{if(mode==='notes')notebook()}});
const materials=ESSAY_MATERIALS({openRead,queryGuide,workshop,run,editNote});
ESSAY_DISCOVER({openRead});
const help=node('brief',sub('怎样找到想看的内容？'),p('在审题选材里选一类素材，再点人物或事情。展开一件事，就能看到适用的题目、写作重点和原文。已有题目时点“输入作文题”。'),p('在表达升级里，选基础词比较不同情境下的用法，或选一句平常话，看它怎样写具体。例句库可以按作者、篇名和原句查找。点开摘句，读写法、看范文原段，或收藏到我的素材库。'),p('范文库里，点篇名读全文，点引句回到所在段落。收藏和个人素材只在当前浏览器保存，换设备前可以导出。'));
help.hidden=true;$('how').closest('footer').after(help);$('how').onclick=()=>{help.hidden=!help.hidden;if(!help.hidden)focus(help)};
window.ESSAY_APP={open:openRead,close:()=>reader.close(),search:q=>{clearFilters();$('query').value=q||'';view('read')}};
window.ESSAY_SMART_APP={search:run,getStatus:()=>({essayCount:ps.size,mode}),getResults:()=>results};
view('home',false);
const params=new URLSearchParams(location.search);
if(params.has('quotes')||(!location.search&&document.body.dataset.start==='quotes')){
 view('express',false);express.select('quote');
 if(params.get('quotes'))express.search(params.get('quotes').slice(0,300));
}
if(params.has('find')){manual('materialSearch',true);materials.search(params.get('find').slice(0,160))}
if(params.get('q'))run(params.get('q').slice(0,6000));
if(params.has('express')||params.has('sentence')){view('express',false);const mode=params.has('sentence')?'sentence':'word';express.select(mode);const q=params.get(mode==='word'?'express':'sentence').slice(0,300);if(q)express.search(q)}
if(ps.has(params.get('study')))workshop(params.get('study'),Math.min(4,Math.max(0,parseInt(params.get('step'),10)||0)));
else if(ps.has(params.get('id')))openRead(params.get('id'));
})();
