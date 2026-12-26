window.essayBoot.put("materials",function(){
/* src/materials.js */
'use strict';
// 编号沿用 61 篇范文的稳定篇号。一件事可以从好几个生活场景进入。
window.ESSAY_MATERIALS=function({openRead,readActions,categories,run,queryGuide,editNote,needBook,needSearch}){
 const $=id=>document.getElementById(id);
 const el=(tag,txt='',cls='')=>{const e=document.createElement(tag);e.textContent=txt;e.className=cls;return e};
 const btn=(s,f,cls='')=>{const e=el('button',s,cls);e.type='button';e.onclick=f;return e};
 const subjects={
  'material-family':{
   '妈妈':[2,75,11,33,27,49,58,77,76],'爸爸':[102,103,77],'爷爷奶奶':[3,15,71,76,101,110,124,60],
   '外公外婆':[48,49,62,67,73,74,123],'兄弟姐妹':[50],'照顾家人':[3,15,75,50],'老物件':[58,15,123,62],'家的味道':[49,76,47,102,103]
  },
  'material-school':{
   '老师':[8,19,40,79,20],'同学':[25,77,19,82],'考试失利':[33,13,32],'运动会':[19,82],
   '上台发言':[25,77],'参加比赛':[11,19,12,25,61,72,46],'遇到挫折':[5,21,82,11,19,72,53,6],'接纳自己':[46,19,53,82,77]
  },
  'material-interest':{
   '体育训练':[19,82,52],'学乐器':[5,12,40,20],'画画':[79,63,27,95,37,32,105],'练字':[7,8,123,11],
   '舞台表演':[6,20,12,46],'滑雪':[43],'换个练法':[40,101,69,43,79,95]
  },
  'material-social':{
   '陌生人':[93,87,89],'街头见闻':[32,68,100,93],'雨中相遇':[93],'田间劳动':[60],
   '手艺人':[68,32,37,100],'帮助别人':[93,50,15]
  },
  'material-culture':{
   '剪纸刺绣':[101,10,67,58],'书画雕刻':[7,69,95,37,63,123],'手艺传承':[10,62,67,68,69,101],
   '节日习俗':[71,103,87,7],'家乡美食':[102,76,103,71,49,47],'戏曲':[100,6,46]
  },
  'material-reading':{
   '读名著':[110,13,105],'读古诗词':[72,106],'重读旧书':[13,110],'书中的人':[61,110,13],
   '读书解惑':[105,106,72,61]
  },
  'nature':{
   '花草树木':[119,46,51,52,21,5,53,63],'四季变化':[121,74,124,105,47],
   '风雨之后':[53,119],'顽强生长':[124,53,119,51,21],'借物写我':[46,119,52,53,5]
  }
 };
 const groups=categories.map(c=>[c.name,subjects[c.id]]);
 const themes={
  2:'陪伴',3:'长大',5:'坚持',6:'克服困难',7:'耐心',8:'榜样',10:'传承',11:'鼓励',12:'积累',13:'重新发现',15:'照顾家人',
  19:'超越自己',20:'勇气',21:'希望',25:'敢于尝试',27:'脚踏实地',32:'梦想',33:'读懂叮嘱',37:'文化交流',40:'改变方法',
  43:'自信',46:'接纳自己',47:'亲情',48:'陪伴',49:'理解',50:'分享',51:'默默努力',52:'突破',53:'坚韧',58:'理解母亲',
  60:'劳动',61:'选择',62:'思念',63:'发现美',67:'传承',68:'匠心',69:'面对失误',71:'家乡味道',72:'面对失利',73:'思念',
  74:'珍惜',75:'回应关爱',76:'怀念',77:'接纳自己',79:'换个角度',82:'进步',87:'善意',89:'安慰',93:'互相帮助',95:'专注',
  100:'传承',101:'探索',102:'父爱',103:'思乡',105:'慢下来',106:'寻找平静',110:'牵挂',119:'坚韧',121:'发现',123:'静心',124:'希望'
 };
 const idOf=n=>'FW-'+String(n).padStart(4,'0');
 const rail=$('materialGroups'),tabs=$('materialSubjects'),list=$('materialList'),key=$('materialKey');
 let group=0,topic='妈妈',searchText='';
 const allIds=[...STUDY.essays.keys()];
 function material(id){
  const b=STUDY.essays.get(id),c=ESSAY_COURSE[id],n=Number(id.slice(3));
  const block=el('details','','eventItem'),summary=el('summary');
  summary.append(el('span',themes[n]||b.primaryTheme,'eventTheme'),el('span',b.summary,'eventLead'),el('span','','lineArrow'));
  block.append(summary);block.dataset.essay=id;
  block.ontoggle=()=>{
   if(!block.open)return;
   for(const s of list.querySelectorAll('details.eventItem[open]'))if(s!==block)s.open=false;
   if(!c.stages){needBook(id,()=>{if(block.isConnected&&block.open)block.ontoggle()});return}
   if(!block.querySelector('.eventInside')){
    const panel=el('div','','eventInside');
    const ex=c.detail;
    const quote=btn('',()=>openRead(id,ex.pid,ex.word),'eventQuote');
    const pos=ex.quote.indexOf(ex.word);
    quote.append(ex.quote.slice(0,pos),el('mark',ex.word),ex.quote.slice(pos+ex.word.length));
    panel.append(el('h3','把这一处写细'),quote,el('p',ex.effect));
    const prompts=el('details','','eventTopics');
    prompts.append(el('summary','这件事可以写什么题目？'));
    panel.append(btn('读《'+b.title+'》第 '+ex.pid.slice(1)+' 段 →',()=>openRead(id,ex.pid,ex.word),'link'),prompts);
    for(const [i,a] of c.angles.filter(t=>t.kind<2).entries()){
     const row=el('div','','eventPrompt tint'+(i%3));
     row.append(btn('《'+a.title+'》',()=>run(a.title,'',null,{id,angle:a}),'eventTitle'),el('p',a.focus));
     prompts.append(row);
    }
    panel.append(readActions(id));block.append(panel);
   }
   const pos=summary.getBoundingClientRect();
   if(pos.top<0||pos.bottom>window.innerHeight-290)summary.scrollIntoView({block:'start'});
  };
  return block;
 }
 function choose(i,k){
  const host=rail.contains(document.activeElement)?rail:tabs;
  group=i;topic=k;searchText='';key.value='';render();
  host.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 }
 let rendered=false;
 function render(){
  rendered=true;
  const all=group===-1;
  const buttons=[...groups.map(g=>g[0]),'全部素材'];
  rail.replaceChildren(...buttons.map((label,i)=>{
   const n=i===groups.length?-1:i;
   const b=btn(label,()=>choose(n,n<0?'':Object.keys(groups[n][1])[0]));
   b.setAttribute('aria-pressed',String(!searchText&&group===n));return b;
  }));
  const bank=all?{}:groups[group][1];
  tabs.hidden=!!searchText||all;
  tabs.replaceChildren(...Object.keys(bank).map(k=>{
   const b=btn(k,()=>choose(group,k));b.setAttribute('aria-pressed',String(topic===k));return b;
  }));
  let ids=all?allIds:bank[topic].map(idOf);
  const heading=el('div','','listHeading');
  if(searchText){
   const known=categories.some(c=>c.name===searchText)?[]:groups.flatMap(([label,items])=>Object.entries(items).filter(([k])=>k.includes(searchText)||label===searchText).flatMap(([,ns])=>ns.map(idOf)));
   ids=[...new Set([...known,...queryGuide(searchText).ids])];
   heading.append(el('h2','与“'+searchText+'”有关的事'),btn('返回分类',()=>choose(group,topic)));
  }else heading.append(el('h2',all?'可以写哪些事？':'写“'+topic+'”，可以选哪些事？'));
  const choices=el('div','','eventList');
  list.replaceChildren(heading,choices);
  let count=0;
  const more=btn('再看一些素材 ↓',append,'more');
  function append(event){
   const first=count;
   more.remove();
   for(const id of ids.slice(count,count+10))choices.append(material(id));
   count+=10;if(count<ids.length)choices.after(more);
   if(event){
    const target=choices.children[first].querySelector('summary');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest'});
   }
  }
  append();
  if(!ids.length)choices.append(el('p','暂时没找到这样的经历。可以换个人物，或选上面的分类。','emptyMessage'));
  list.append(btn('记一件自己的事',()=>editNote({}),'recordStory'));
 }
 function search(s){
  if(s.trim()&&!STUDY.search)return needSearch(()=>search(s));
  key.value=s.trim();searchText=key.value;
  render();
 }
 $('materialSearch').onsubmit=e=>{e.preventDefault();key.blur();search(key.value)};
 key.addEventListener('input',()=>{if(!key.value)search('')});
 return {search,show(){if(!rendered)render()}};
};

;
});
