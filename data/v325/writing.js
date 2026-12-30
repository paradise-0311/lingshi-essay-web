window.essayBoot.put("writing",function(){
'use strict';
function createWriting({materials,library,wordScenes,endings},markup){
 // 两种入口共用同一条写法、同一个收藏编号，目录只保存指向原库的索引。
 const refs=new WeakMap(),records=new Map(),scenes=new Map();
 const displayOrder={"69":"312","70":"213","5":"312","102":"21","20":"213","105":"312"};
 for(const scene of library){
  scenes.set(scene.key,scene);
  const v={id:'s.'+scene.key,title:scene.title,plain:scene.original,options:[],writing:true,prompt:false};
  scene.variants.forEach((m,i)=>{
   const ref=m.direct?.share?'quote.'+m.direct.share:'writing.'+v.id+'.'+(m.slot??i);
   const o={ref,name:m.method||(m.direct?.student?"初中习作":"名家原文"),lines:[m.model.replace(/[【】]/g,'')],
    ink:[...m.model.matchAll(/【(.*?)】/g)].map(x=>x[1])};
   v.options.push(o);refs.set(m,ref);records.set(ref,{v,o});
  });
  const seq=displayOrder[scene.key] || (scene.key==='76'?'4123':'');
  if(seq){
   scene.ordered=[...seq].map(k=>scene.variants[k-1]);
   v.options=scene.ordered.map(m=>records.get(refs.get(m)).o);
  }
 }
 // 词语库的完整示范直接共用“放进情境”收藏。只挂接已入选的写法，不额外加载整册词条。
 const wordRecords=new Map();
 for(const scene of wordScenes){
  scenes.set(scene.key,scene);
  const v={id:Number(scene.key.slice(1)),base:scene.base,title:scene.title,plain:scene.original,options:[]};
  scene.variants.forEach((m,i)=>{
   if(!m)return;
   const o={name:m.method,lines:[m.model.replace(/[【】]/g,'')],ref:m.ref,
    ink:[...m.model.matchAll(/【(.*?)】/g)].map(x=>x[1])};
   v.options.push({ref:m.ref.replace(/\.line2$/,'')});
   refs.set(m,m.ref);
   wordRecords.set(m.ref,{v,o,level:2});
  });
 }
 for(const material of materials){
  material.stages=material.stages.map(([title,...rows])=>({
   title,
   lines:rows.map(([key,order,plain])=>{
    const scene=scenes.get(key);
    const methods=[...order].map(n=>scene.variants[Number(n)-1]);
    return {id:material.id+'-'+key+'-'+order,scene,methods,text:plain??scene.previousOriginal??scene.original};
   })
  }));
 }
// 立意目录、素材末尾和原句检索复用同一个收藏键。
const endGroups=endings.groups;
const endRef=x=>'writing.end.'+x.id;
for(const group of endGroups){
 const pairs=new Map();
 for (const item of group.items){
  if(!pairs.has(item.plain))pairs.set(item.plain,{id:'end.'+item.id,title:group.focus,plain:item.plain,ending:true,options:[]});
  const v=pairs.get(item.plain),o={ref:endRef(item),name:'升级表达',lines:[item.line],ink:[]};
  v.options.push(o);
  records.set(o.ref,{v,o});
 }
}

 function register(entries){
  for(const [ref,record] of records)if(!ref.startsWith('quote.')||!entries.has(ref))entries.set(ref,record);
  for(const [ref,record] of wordRecords)if(!entries.has(ref))entries.set(ref,record);
 }
 function mount(host,{favorite}){
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=markup;
 const alignedStyle=document.createElement('style');alignedStyle.textContent="/* 句子升级的三个电脑入口共用对照表。窄屏继续使用站内原位展开。 */\n@media (min-width:861px) {\n #sentences:not(.noResults) .workspace{display:block}\n #side #list:has(.topicJumps){max-height:calc(100dvh - 42px);scrollbar-gutter:auto;padding-right:14px}\n #list [aria-expanded=true][aria-pressed=true]:after{transform:rotate(135deg);margin-top:-5px}\n #list .topicJumps{margin-left:10px;padding:0 0 0 6px;border-inline-start:1px solid var(--line)}\n #side #list .topicJumps button{position:relative;min-height:44px;justify-content:flex-start;width:100%;padding:6px 8px 6px 12px;line-height:1.5;color:var(--note);font-size:14px;font-weight:450}\n #side #list .topicJumps button[aria-current]{background:var(--pale);color:var(--green);font-weight:650}\n #side #list .topicJumps button[aria-current]:before{content:\"\";position:absolute;left:-10px;top:calc(50% - 3px);width:7px;height:7px;border-radius:50%;background:var(--green)}\n #side #list .topicJumps button:hover{background:var(--tint);color:var(--green)}\n @media(max-width:1080px){\n #side #list:has(.topicJumps){padding-right:6px}\n #list .topicJumps{margin-left:4px}\n #side #list .topicJumps button{padding-inline:6px}\n }\n #sentences .workspace>#detail{display:none}\n #sentences #stageArea{--pair-cols:minmax(0,35fr) minmax(0,65fr);--cell:clamp(16px,1.75vw,26px);isolation:isolate}\n #sentences .pairHead,#sentences .pairLine{display:grid;grid-template-columns:var(--pair-cols)}\n #sentences .pairHead{position:sticky;top:0;z-index:2;align-items:center;color:var(--accent);background:#e6efe8;box-shadow:0 1px 0 var(--line);font:600 15px/1.6 var(--font);letter-spacing:.04em}\n .pairHead>span{padding:13px var(--cell)}\n #sentences .pairHead>span:first-child,#sentences .pairBase{padding-inline:clamp(14px,1.4vw,18px)}\n .pairHead>span+span{border-inline-start:1px solid #c8d9ce}\n #sentences .pairLine{scroll-margin-top:58px}\n #sentences .pairLine>div{min-width:0}\n .pairBase{background:rgba(240,244,237,.43);padding:20px var(--cell) 16px;display:flex;align-items:start;flex-direction:column;gap:9px}\n .pairLine:last-child .pairBase{border-bottom-left-radius:inherit}\n .pairBase h3{font:600 16px/1.6 var(--font);color:var(--green);margin:0}\n .pairBase p{color:#405650;font:400 18px/1.7 var(--book);margin:0;line-break:strict;text-wrap:pretty;overflow-wrap:anywhere}\n .pairResult{border-inline-start:1px solid var(--line)}\n .pairResult .upgradeBlock{padding:16px var(--cell) 10px}\n .pairResult .upgradeTitle{display:none}\n .pairLine .pairResult .modelText{margin:0;font:600 var(--example-size)/1.8 var(--book);color:var(--ink);line-break:strict;text-wrap:pretty}\n .pairResult .actions.clipTools{margin:6px 0 0;display:flex;align-items:center;gap:4px 8px;padding:0;border:0}\n .pairLine .pairResult .methodOptions{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;align-items:center}\n .pairLine .pairBase:has(+ .pairResult .methodOptions) h3{display:flex;align-items:center;min-height:40px}\n .pairLine .pairBase:has(+ .pairResult .methodOptions):not(:has(h3)){padding-top:71px}\n .pairLine .pairResult .methodOptions button{white-space:nowrap}\n #sentences .pairLine .endBack{font-size:14px;padding:6px 0;margin:0;text-align:left}\n .pairLine .endRelated{margin-right:auto;padding-top:0}\n .pairLine .endRelated button{padding:5px 0;line-height:1.45}\n .pairLine .endRelated button:hover,.pairLine .endBack:hover{text-decoration:underline;text-underline-offset:4px}\n .pairLine .lineNote{display:block;margin-top:4px;color:var(--note);font:500 14px/1.5 var(--font)}\n .pairLine .pairBase .plainLine{width:100%}\n #sentences #stageArea>.relatedHeading{scroll-margin-top:56px}\n .pairLine .pairBase .plainLine,.pairLine .modelText{overflow-wrap:anywhere}\n #side #list:has(.topicJumps) button[data-material]{scroll-margin-block:10px}\n .pairLine .methodOptions button{padding:6px 11px;min-height:44px;line-height:1.5;font-size:14px}\n .pairLine .methodOptions button[aria-pressed=false]{background:var(--wash);color:var(--tone)}\n .pairLine .keepPhrase>.phrase{white-space:nowrap}\n .pairLine .keepPhrase{text-wrap:balance}\n .pairLine .modelText mark:empty{display:none}\n .pairLine:focus-visible{outline:2px solid var(--green);outline-offset:-2px}\n .pairLine .actions.clipTools .copy,.pairLine .actions.clipTools .saveExample{color:var(--tone);font-size:14px;font-weight:500;min-height:44px}\n .pairLine .actions.clipTools .saveExample[aria-pressed=false]{background:transparent}\n .pairLine .actions.clipTools .saveExample[aria-pressed=true]{color:var(--tone);background:var(--wash)}\n .pairLine button{scroll-margin-block:58px 16px}\n .pairLine button:focus-visible{outline:2px solid var(--tone);outline-offset:2px}\n .pairLine:focus-within .pairBase{background:#eaf3eb}\n @media(hover:hover){\n .pairLine:hover .pairBase{background:#edf5ee}\n .pairLine .actions.clipTools .saveExample[aria-pressed=false]:hover,\n .pairLine .pairResult .methodOptions button[aria-pressed=false]:hover{background:var(--wash);color:var(--tone);box-shadow:inset 0 0 0 1px var(--tone)}\n }\n @container upgrade (max-width:458px){\n  .pairLine .pairResult .methodOptions{gap:6px}\n  .pairLine .methodOptions button{padding-inline:8px}\n  .pairLine .actions.clipTools{gap:6px 3px}\n  .pairLine .pairResult .methodOptions:has(button:nth-child(4)){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));max-width:340px}\n }\n @container upgrade (max-width:370px){\n  .pairLine .endRelated{flex-basis:100%;justify-content:flex-start}\n }\n}";root.append(alignedStyle);
 // 直接复用学生站的目录、搜索框、写法与收藏样式，局部规则仅负责句子排版。
 const shared=document.getElementById('essayCatalogCss').cloneNode(true);
 shared.removeAttribute('id');
 root.prepend(shared);
 const $=id=>root.getElementById(id);
const drawer = $('drawer');
const detail = $('detail');
const workspace = root.querySelector('.workspace');
const media = matchMedia('(max-width: 860px)');
let expandedRow = null;
const categories = [...new Set(library.map(s=>s.category))];
const state = {openSection:null,outlineClosed:false,route:'material', area:'全部立意', material:materials[0].id, category:categories[0], q:'', selected:null, method:0};
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
const icon = name => `<svg class="ic" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const byMaterial = () => state.route === 'material';
const searchText = fields => fields.map(norm).join(' ');
const searchIndex = new Map();
for (const material of materials) {
  searchIndex.set(material, searchText([material.title,material.keys]));
  for (const stage of material.stages) {
    for (const line of stage.lines) {
      searchIndex.set(line,searchText([stage.title,line.text,line.scene.title,line.scene.previousOriginal??line.scene.original,line.scene.practice?line.scene.tags:'']));
    }
  }
}
for (const scene of scenes.values()) {
  searchIndex.set(scene, searchText([scene.category,scene.title,scene.original,scene.previousOriginal,scene.tags]));
  for (const v of scene.variants) if(v)searchIndex.set(v, searchText([v.method,v.methodAlias,v.model,v.model.replace(/[【】]/g,''),v.direct?(v.direct.student?'初中习作 精选':'名家原文 精选'):'']));
}
const matches = item => !state.q || searchIndex.get(item).includes(state.q) || (!!item.group && norm(item.group)===state.q);
const originalOnly = item => !!item.variants?.some(v=>v?.direct);
const options = item => {
  if(item.methods)return item.methods;
  if(!originalOnly(item))return item.ordered||item.variants;
  const direct=item.variants.filter(v=>v.direct);
  if(['名家原文','初中习作'].includes(state.category)&&!byMaterial())return direct.filter(v=>!!v.direct.student===(state.category==='初中习作'));
  return [...direct,...item.variants.filter(v=>!v.direct)];
};
const hasMatch = item => matches(item) || (item.methods||item.variants).some(v=>v&&matches(v));
const idOf = item => item.id ?? item.key;
let rows = [];


const endingMode=()=>state.route==='ending';
const endMatches=(s,q)=>norm(s).includes(q);
const endingWords=['结尾','结尾升华','抒情结尾','作文结尾','抒情','升华','写好结尾','抒情升华','结尾抒情','结尾升级','结尾升华句'];
const groupKey=g=>searchText([g.block,g.topic,g.focus,g.keys]);
const endAreas=[...new Set(endGroups.map(g=>g.block))];
const endWords=new Map();
// 素材的泛用别名会误把“学骑车”带进“爸爸”的查询。这里仅保留与素材直接相关的词。
const broadTerms=new Set('爸爸 妈妈 亲情 母爱 家人 家人们 过年 童年 成长 亲人 团圆 失利 懂事 紧张 长高 加油 口才'.split(' '));
const relatedTerms=m=>[m.title,...m.keys.split(' ').filter(t=>!broadTerms.has(t))];
const spoken=s=>norm(s).replace(/^(?:那一刻|这一次|从那以后|现在|我|终于|真的|很|非常|感到|觉得|特别)+/u,'').replace(/(?:了|啊|呀|吧)$/u,'');
const closePlain=(s,term)=>spoken(term).length>=2&&spoken(s)===spoken(term);
for(const g of endGroups)for(const v of g.items){
 const related=materials.filter(m=>endings.materials[m.id]?.includes(v.id));
 endWords.set(v,searchText([v.plain,v.line,v.tags,...related.flatMap(relatedTerms)]));
}
function closingRows(q='',include=null){
 const all=!q||endingWords.includes(q);
 const term=all?'':q.replace(/(?:的)?(?:作文)?(?:抒情)?结尾(?:升华)?(?:句)?$/,'')||q;
 const materialHit=include||!term?null:materials.find(m=>relatedTerms(m).some(s=>norm(s)===term)&&endings.materials[m.id]);
 const list=[];
 for(const g of endGroups){
  let picks=g.items;
  if(include)picks=picks.filter(t=>include.includes(t.id)).sort((a,b)=>include.indexOf(a.id)-include.indexOf(b.id));
  if(!picks.length)continue;
  let text=g.plain,rank=0,onlyTopic=false;
  if(materialHit){
   const allowed=endings.materials[materialHit.id];
   picks=picks.filter(t=>allowed.includes(t.id)).sort((a,b)=>allowed.indexOf(a.id)-allowed.indexOf(b.id));
   if(!picks.length)continue;
   rank=100-allowed.indexOf(picks[0].id);
  }else if(!all){
   const exact=picks.filter(t=>norm(t.plain)===term||norm(t.line)===term);
   const direct=picks.filter(t=>endWords.get(t).includes(term));
   if(exact.length){picks=exact;rank=4}
   else if(groupKey(g).includes(term)||norm(g.plain)===term){rank=3}
   else if(direct.length){picks=direct;rank=2}
   else if(endMatches(g.plain,term)||closePlain(g.plain,term)||g.aliases.some(t=>endMatches(t,term)||closePlain(t,term))){
    if(/同学|爸爸|奶奶|外婆|老师|叔叔|妈妈|读完这本书/.test(term))continue;
    rank=1;onlyTopic=true
   }
   else continue;
  }
  if(materialHit||include||picks.length<g.items.length||rank===4)text=picks[0].plain;
  if(!include&&!materialHit&&picks.length>1&&picks.some(x=>x.plain===text)){
   picks=picks.filter(x=>x.plain===text).concat(picks.filter(x=>x.plain!==text));
  }
  text=picks[0].plain;
  if(include)rank=-include.indexOf(picks[0].id);
  list.push({id:g.id,ending:true,focus:g.focus,block:g.block,topic:g.topic,text,picks,rank,onlyTopic});
 }
 return list.sort((a,b)=>b.rank-a.rank||endAreas.indexOf(a.block)-endAreas.indexOf(b.block));
}
// 一个目录项代表一个原表达。使用原立意下的固定标识，不因搜索结果的先后而重排。
const pairByRef=new Map();
for(const topic of endGroups){
 const keyed=new Map();
 for(const entry of topic.items){
  let pair=keyed.get(entry.plain);
  if(!pair){
   pair={id:keyed.size?topic.id+'-'+entry.id:topic.id,topicId:topic.id,ending:true,focus:topic.focus,block:topic.block,text:entry.plain,picks:[]};
   keyed.set(entry.plain,pair);
  }
  pair.picks.push(entry);pairByRef.set(entry.id,pair);
 }
}
function splitEndings(groups,q=''){
 const result=[];
 for(const group of groups){
  const seen=new Set();
  for(const pick of group.picks){
   const pair=pairByRef.get(pick.id);
   if(!pair||seen.has(pair.id))continue;
   seen.add(pair.id);
   const hit=q?pair.picks.findIndex(x=>norm(x.line).includes(q)):-1;
   result.push({...pair,preferred:hit<0?pair.picks.indexOf(pick):hit});
  }
 }
 return result;
}
function closingList(list){
 const sections=new Map();
 for(const item of list){
  if(!sections.has(item.topicId))sections.set(item.topicId,[]);
  sections.get(item.topicId).push(item);
 }
 return [...sections.values()].map(group=>{
  const {focus,topicId}=group[0];
  return '<section class="stage endStage" data-focus="'+topicId+'"><h3>'+esc(focus)+'</h3>'+group.map(row).join('')+'</section>';
 }).join('');
}
const areasBar=document.createElement('div');
areasBar.className='endAreas';areasBar.hidden=true;
areasBar.setAttribute('role','group');areasBar.setAttribute('aria-label','立意分类');
$('pageTitle').parentElement.before(areasBar);

// 宽屏每个原句独立切换。目录、查找结果、写法顺序和收藏编号与窄屏共用。
const pairVersions=new Map(), pairLinks=new Map();
let pairData=new Map();
let watchPairs,syncOutline;
function showOutline(items){
 const list=$('list');
 if(rows.length<2||list.querySelectorAll('button').length===0)return;
 const seen=new Set(),nav=document.createElement('div');
 nav.className='topicJumps';
 for(const r of items){
   if(!r.topicId||!r.focus||seen.has(r.topicId))continue;
   seen.add(r.topicId);
   const jump=document.createElement('button');
   jump.type='button';jump.dataset.jump=r.topicId;jump.textContent=r.focus;
   nav.append(jump);
 }
 if(nav.children.length<2)return;
 const owner=list.querySelector('[aria-pressed=true]');
 if(!owner)return;
 nav.id='writingOutline';
 owner.setAttribute('aria-controls',nav.id);
 if(byMaterial()){
   // 环节多时只滚动这一段，避免把其余大类推到首屏以外。
   const frame=document.createElement('div');
   frame.className='outlineWindow';
   frame.style.height=44*nav.children.length+'px';
   frame.append(nav);
   owner.after(frame);
 }else owner.after(nav);
 const setClosed=closed=>{
   state.outlineClosed=closed;
   nav.hidden=closed;
   owner.setAttribute('aria-expanded',String(!closed));
 };
 setClosed(state.outlineClosed);
 owner.addEventListener('click',event=>{
   event.stopPropagation();
   setClosed(!nav.hidden);
   if(!nav.hidden)update();
 });
 const lines=Array.from($('stageArea').querySelectorAll('[data-pair][data-focus]'));
 let destination=null;
 const update=()=>{
   if(!nav.isConnected||host.hidden||!nav.getClientRects().length)return;
   const pos=lines.find(n=>n.getBoundingClientRect().bottom>74);
   const atBottom=innerHeight+scrollY>=document.documentElement.scrollHeight-2;
   if(!atBottom)destination=null;
   const chosen=destination||pos?.dataset.focus;
   for(const el of nav.children){
     if(el.dataset.jump===chosen){
    el.setAttribute('aria-current','location');
    if(byMaterial()&&nav.scrollHeight>nav.clientHeight){
     const top=el.offsetTop,bottom=top+el.offsetHeight;
     if(top<nav.scrollTop)nav.scrollTop=top;
     if(bottom>nav.scrollTop+nav.clientHeight)nav.scrollTop=bottom-nav.clientHeight;
    }
   }
     else el.removeAttribute('aria-current');
   }
 };
 syncOutline=update;
 if('IntersectionObserver' in window){
   watchPairs=new IntersectionObserver(update,{rootMargin:'-74px 0px 0px 0px'});
   for(const n of lines)watchPairs.observe(n);
 }
 nav.addEventListener('click',ev=>{
  const jump=ev.target.closest('[data-jump]');
  if(!jump)return;
  const target=lines.find(n=>n.dataset.focus===jump.dataset.jump);
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
  destination=jump.dataset.jump;
  update();
 });
 update();
}

// 恰好两行时优先在标点处换行。只包裹文字，复制内容和收藏数据不变。
const phraseObserver=typeof ResizeObserver!=='function'?null:new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries){
  if(!target.isConnected)continue;
  const size=parseFloat(getComputedStyle(target).fontSize);
  const max=Number(target.dataset.phraseSize);
  target.classList.toggle('keepPhrase',max*size<=contentRect.width);
 }
});
const sentenceWords=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'word'}):null;
function groupClauses(el){
 if(!phraseObserver||el.querySelector('.lineNote,.phrase'))return;
 const raw=el.textContent;
 const marks=[...raw.matchAll(/[，、。！？；：](?:”|’)?/gu)].map(m=>m.index+m[0].length)
  .filter(i=>i>=raw.length*0.28&&i<=raw.length*0.72);
 if(!marks.length)return;
 const byDistance=(a,b)=>Math.abs(raw.length-2*a)-Math.abs(raw.length-2*b)||b-a;
 let cut=marks.sort((a,b)=>Math.abs(raw.length-2*a)-Math.abs(raw.length-2*b))[0];
 if(el.classList.contains('plainLine')&&cut<raw.length*0.4&&sentenceWords){
  const boundaries=Array.from(sentenceWords.segment(raw),part=>part.index)
   .filter(i=>i>=raw.length*0.4&&i<=raw.length*0.6&&i-cut>=2)
   .filter(i=>/[一-鿿]/u.test(raw[i-1])&&/[一-鿿]/u.test(raw[i]))
   .filter(i=>!/[的了着过]/u.test(raw[i])&&!/[这那每第]/u.test(raw[i-1]));
  cut=boundaries.sort(byDistance)[0]??cut;
 }
 el.dataset.phraseSize=Math.max(cut,raw.length-cut);
 // 用原有节点分段，保留高亮的文字和样式。
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
 let n=walker.nextNode(),pos=cut;
 while(n&&pos>n.length){pos-=n.length;n=walker.nextNode()}
 if(!n)return;
 const range=document.createRange();
 range.selectNodeContents(el);
 range.setEnd(n,pos);
 const left=document.createElement('span'),right=document.createElement('span');
 left.className=right.className='phrase';
 left.append(range.extractContents());
 right.append(...el.childNodes);
 el.append(left,right);
 phraseObserver.observe(el);
}

function versionFor(r){
 const i=pairVersions.get(idOf(r));
 const versions=r.ending?r.picks:options(r);
 return versions[i]?i:initialVersion(r);
}
function asComparison(r,heading,topicId){
 const id=idOf(r);
 const related=!byMaterial()&&!r.ending&&endings.scenes[r.key];
 const link=related?splitEndings(closingRows('',related))[0]:null;
 return {r,id,focus:heading,topicId,link};
}
function pairHTML(pair){
 const {r,id,focus,link}=pair;
 const linked=!!link&&pairLinks.has(id);
 const item=linked?link:r;
 const i=linked?pairLinks.get(id):versionFor(item);
 const methods=item.ending?item.picks.map((_,k)=>({method:'表达'+('一二三四五六'[k]||String(k+1))})):options(item);
 const choice=item.ending?item.picks[i]:methods[i];
 const model=item.ending?choice.line:choice.model;
 const reference=item.ending?endRef(choice):refs.get(choice);
 const example=upgrade({model,reference,methods,index:i,count:methods.length,endId:item.ending?choice.id:undefined});
 const plain=item.text??item.original;
 const idiom=choice.direct?.idiom;
 const title=idiom&&byMaterial()?'描写情境':focus;
 const back=linked?'<button type="button" class="endBack" data-end-back>← 返回原句</button>':'';
 const heading=back||(title?'<h3>'+esc(title)+'</h3>':'');
 const note=idiom&&['成语','成语原句','名篇补选'].includes(state.q)?'<span class="lineNote">'+esc(idiom)+'</span>':'';
 const more=link&&!linked?'<div class="endRelated"><button type="button" data-related-end="'+esc(link.id)+'">用在结尾 · '+esc(link.focus)+'　→</button></div>':'';
 return '<div class="pairBase">'+heading+'<p class="plainLine">'+esc(plain)+note+'</p></div>'+
   '<div class="pairResult" aria-live="polite">'+example.replace('<span class="copyNotice',more+'<span class="copyNotice')+'</div>';
}
function preparePair(scope){
 for(const el of scope.querySelectorAll('.modelText,.pairBase p'))groupClauses(el);
 attachSaves(scope);
}
// 同一组只在第一条显示组名。跨类浏览时，保留上级类名供定位。
function sceneHeading(s){
  return state.category===s.category?s.group:s.category+' / '+s.group;
}
function renderPairs(stages){
 const area=$('stageArea');
 detail.replaceChildren();
 area.setAttribute('aria-label','原表达与升级表达对照');
 const stageIndex=new Map();
 stages?.forEach((stage,k)=>stage.lines.forEach(r=>stageIndex.set(r,{title:stage.title,key:'stage-'+k})));
 const items=rows.map(r=>{
   if(r.ending)return asComparison(r,r.focus,r.topicId);
   if(byMaterial()){
     const part=stageIndex.get(r);
     return asComparison(r,part.title,part.key);
   }
   return asComparison(r,sceneHeading(r),'scene-'+r.category+'-'+r.group);
 });
 pairData=new Map(items.map(item=>[item.id,item]));
 const showEndings=!endingMode()&&items.some(p=>!p.r.ending);
 const header='<div class="pairHead"><span>原表达</span><span>升级表达</span></div>';
 area.innerHTML=header+items.map((pair,k)=>{
   const prev=items[k-1];
   const split=showEndings&&pair.r.ending&&!prev?.r.ending;
   const divider=split?'<h2 class="relatedHeading">'+(state.q?'相关结尾':'这篇作文怎么收尾')+'</h2>':'';
   const marker=pair.topicId?' data-focus="'+esc(pair.topicId)+'"':'';
   const label=(pair.focus?pair.focus+' · ':'')+(pair.r.text??pair.r.original);
   if(pair.topicId&&(prev?.topicId===pair.topicId||(!pair.r.ending&&!byMaterial()&&pair.focus===state.category)))pair.focus='';
   return divider+'<section class="pairLine" role="group" aria-label="'+esc(label)+'" data-pair="'+esc(pair.id)+'"'+marker+'>'+pairHTML(pair)+'</section>';
 }).join('');
 preparePair(area);
 if(endingMode()||byMaterial()||categories.includes(state.category)){
   showOutline(endingMode()||byMaterial()?items:items.filter(p=>!p.r.ending));
   revealSelected();
 }
}
function refreshPair(el,pair,target){
 const pos=el.getBoundingClientRect().top;
 for(const elText of el.querySelectorAll('[data-phrase-size]'))phraseObserver?.unobserve(elText);
 el.innerHTML=pairHTML(pair);
 preparePair(el);
 if(!target)return;
 const next=el.querySelector(target);
 if(!next)return;
 next.focus({preventScroll:true});
 const rect=next.getBoundingClientRect();
 if(rect.top<52||rect.bottom>innerHeight-8)next.scrollIntoView({block:'nearest'});
 else if(pos>=52&&el.getBoundingClientRect().top<52)el.scrollIntoView({block:'start'});
}
$('stageArea').addEventListener('click',event=>{
 const el=event.target.closest('.pairLine'),btn=event.target.closest('button');
 if(!el||!btn)return;
 const pair=pairData.get(el.dataset.pair);
 if(!pair)return;
 const {id,r,link}=pair;
 state.selected=r;
 state.method=versionFor(r);
 state.linked=pairLinks.has(id);
 state.linkedMethod=pairLinks.get(id);
 if(btn.hasAttribute('data-copy')){copy(btn);return}
 if(btn.hasAttribute('data-related-end')&&link){
   state.linked=true;state.linkedMethod=link.preferred;
   pairLinks.set(id,link.preferred);
   refreshPair(el,pair,'[data-end-back]');return;
 }
 if(btn.hasAttribute('data-end-back')){
   state.linked=false;delete state.linkedMethod;
   pairLinks.delete(id);
   refreshPair(el,pair,'[data-related-end]');return;
 }
 if(!btn.hasAttribute('data-method')||btn.getAttribute('aria-pressed')==='true')return;
 const i=Number(btn.dataset.method);
 if(state.linked){state.linkedMethod=i;pairLinks.set(id,i)}
 else{state.method=i;pairVersions.set(id,i)}
 refreshPair(el,pair,'[data-method][aria-pressed=true]');
});

function closingMenu(reset){
 const found=closingRows(state.q);
 const areas=endAreas.filter(a=>found.some(r=>r.block===a));
 const searching=!!state.q&&!endingWords.includes(state.q);
 if(reset||!areas.includes(state.area))state.area=searching?'全部立意':(areas[0]||'全部立意');
 const list=found.filter(r=>state.area==='全部立意'||r.block===state.area);
 rows=splitEndings(list,state.q);
 const choices=(searching&&areas.length>1?['全部立意',...areas]:areas);
 if(areas.length===1)state.area=areas[0];
 const menu=choices.map(a=>menuButton('category',a,a,a===state.area)).join('');
 $('menuTitle').textContent='选择立意';
 $('mobileLabel').textContent='找立意';
 $('mobile').setAttribute('aria-label','按立意定位');
 $('mobile').hidden=found.length<2;
 $('list').setAttribute('aria-label',media.matches?'选择立意':'立意分类');
 if(media.matches){
  $('list').innerHTML=areas.map(a=>'<h3 class="materialGroup">'+esc(a)+'</h3>'+found.filter(f=>f.block===a).map(f=>menuButton('topic',f.id,f.focus,state.selected?.topicId===f.id)).join('')).join('');
 }else $('list').innerHTML=menu;
 if(reset)$('list').scrollTop=0;
 areasBar.innerHTML=menu;areasBar.hidden=choices.length<2;
 $('query').placeholder='搜原句、素材或立意';
 $('query').setAttribute('aria-label',$('query').placeholder);
 $('pageTitle').textContent=rows.length?(searching?'相关结尾':state.area):'没找到相关结尾';
 $('sentences').classList.toggle('noResults',!rows.length);
 choose(rows[0]);
 if(!media.matches&&rows.length){renderPairs();return}
 $('stageArea').innerHTML=rows.length?closingList(rows):'<button class="clear" type="button" data-clear>清空搜索</button>';
 window.essayFlow($('stageArea'));
 renderDetail();
}
areasBar.addEventListener('click',event=>{
 const b=event.target.closest('[data-category]');if(!b)return;
 state.outlineClosed=false;state.area=b.dataset.category;updateResults();returnToList();
 areasBar.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
});
function appendEndings(materialMode){
 const list=splitEndings(state.q?closingRows(state.q):materialMode?closingRows('',endings.materials[state.material]||[]):[],state.q);
 if(!list.length)return;
 if(!rows.length){
  $('sentences').classList.remove('noResults');
  $('pageTitle').textContent='结尾升华';
  $('stageArea').replaceChildren();choose(list[0]);
 }
 const head=state.q?'结尾升华':'这篇作文怎么收尾';
 if(media.matches)$('stageArea').insertAdjacentHTML('beforeend',(rows.length?'<h2 class="relatedHeading">'+head+'</h2>':'')+closingList(list));
 rows.push(...list);
}

function singlePair(plain,example,label){
  // 原句就是展开按钮。只有关联结尾换了原句，才需要再列出它。
  if(media.matches&&!state.linked)return example;
  return '<section class="comparePair singlePair" aria-label="'+esc(plain)+'">'+
   '<div class="originalBlock"><h2 class="originalLabel">'+label+'</h2><p>'+esc(plain)+'</p></div>'+
   example+'</section>';
}
function methodSelect(methods,index){
  if(!methods||methods.length<2)return '';
  return '<div class="methodOptions" role="group" aria-label="切换升级表达">'+methods.map((v,i)=>
     '<button class="tint'+i+'" type="button" data-method="'+i+'" aria-pressed="'+(i===index)+'">'+esc(v.method)+'</button>').join('')+'</div>';
}
function upgrade({model,reference,methods,index=state.method,count=1,endId}){
  const raw=model.replace(/[【】]/g,'');
  const line=model.split(/【(.*?)】/g).map((part,i)=>i%2
    ? '<mark>'+esc(part)+'</mark>'
    : esc(part)).join('');
  const order=count>1?' '+('①②③④⑤⑥'[index]||String(index+1)):'';
  const slot=endId?' data-end-star="'+esc(endId)+'"':'';
  return '<section class="upgradeBlock tint'+index+(endId?' endPick':'')+'">'+
    (methodSelect(methods,index)||'<div class="upgradeTitle"><h3>升级表达</h3></div>')+
    '<blockquote class="modelText">'+line+'</blockquote>'+
    '<div class="actions clipTools"><span class="copyNotice endStatus" role="status"></span>'+
    '<button class="copy" data-copy="'+esc(raw)+'" aria-label="复制升级表达'+order+'" title="复制升级表达" type="button">'+icon('Copy')+'<span>复制</span></button>'+
    '<span data-save-slot="'+esc(reference)+'"'+slot+'></span></div></section>';
}
function attachSaves(detail){
  window.essayFlow(detail);
  for(const slot of detail.querySelectorAll('[data-save-slot]'))slot.replaceWith(favorite(slot.dataset.saveSlot));
}
function showEnding(item){
 const linked=!!state.linked;
 const i=linked?(state.linkedMethod??item.preferred):state.method;
 const index=item.picks[i]?i:0,x=item.picks[index];
 const methods=item.picks.map((entry,k)=>({method:'表达'+('一二三四五六'[k]||String(k+1))}));
 const example=upgrade({model:x.line,reference:endRef(x),methods,index,count:item.picks.length,endId:x.id});
 detail.innerHTML=singlePair(item.text,example,'原表达');
 attachSaves(detail);
}
function sceneEndings(item){
 if(byMaterial()||item.ending||!endings.scenes[item.key])return;
 const related=closingRows('',endings.scenes[item.key]);
 if(related.length)$('detail').insertAdjacentHTML('beforeend','<div class="endRelated"><button type="button" data-related-end="'+related[0].id+'">用在结尾 · '+esc(related[0].focus)+'　→</button></div>');
}

// 选大类只开合目录，选具体素材才切换正文。空字符串表示用户手动收起了全部大类。
function materialMenu(list,selected,reset){
 const sections=new Map();
 for(const m of list){
  if(!sections.has(m.section))sections.set(m.section,[]);
  sections.get(m.section).push(m);
 }
 if(reset||state.openSection==null||(state.openSection&&!sections.has(state.openSection)))
   state.openSection=selected?.section;
 return Array.from(sections,([section,items],i)=>{
  const open=state.openSection===section;
  const active=selected?.section===section;
  const name='materialGroup'+i, body='materialChoices'+i;
  return '<h3 class="sectionTitle"><button type="button" id="'+name+'" data-section="'+esc(section)+'" aria-expanded="'+open+'" aria-controls="'+body+'"'+(active?' class="hasCurrent"':'')+'>'+
    '<span>'+esc(section)+'</span></button></h3>'+
    '<div class="materialChoices" id="'+body+'" role="group" aria-labelledby="'+name+'"'+(open?'':' hidden')+'>'+
    items.map(m=>menuButton('material',m.id,m.title,m===selected)).join('')+'</div>';
 }).join('');
}
function toggleSection(owner){
 const opening=owner.getAttribute('aria-expanded')!=='true';
 state.openSection=opening?owner.dataset.section:'';
 for(const btn of $('list').querySelectorAll('[data-section]')){
   const open=opening&&btn===owner;
   btn.setAttribute('aria-expanded',String(open));
   $(btn.getAttribute('aria-controls')).hidden=!open;
 }
 // 只滚动目录内部，保持正文位置与写法。
 const menu=$('list'), box=menu.getBoundingClientRect(), rect=owner.getBoundingClientRect();
 if(rect.top<box.top)menu.scrollTop+=rect.top-box.top;
 else if(rect.bottom>box.bottom)menu.scrollTop+=rect.bottom-box.bottom;
 if(opening)syncOutline?.();
}

function menuButton(type,id,text,active) {
  return `<button type="button" data-${type}="${esc(id)}" aria-pressed="${active}"><span>${esc(text)}</span></button>`;
}
function row(item) {
  const type = item.methods || item.ending ? 'line' : 'scene';
  const status = media.matches ? 'aria-expanded="false"' : 'aria-pressed="'+(state.selected===item)+'"';
  const idiom=item.variants?.[0]?.direct?.idiom;
  const note=idiom&&['成语','成语原句','名篇补选'].includes(state.q)
    ? '<span class="lineNote" style="display:block;margin-top:3px">'+esc(idiom)+'</span>' : '';
  return '<button type="button" class="sentence-row'+(item.ending?' endRow':'')+'" data-'+type+'="'+esc(idOf(item))+'" '+status+'>'+
    '<span class="plainLine">'+esc(item.text ?? item.original)+note+'</span><span class="lineArrow" aria-hidden="true"></span></button>';
}
function initialVersion(item){
  return item?.ending ? item.preferred : item && state.q && !matches(item) ? Math.max(0,options(item).findIndex(matches)) : 0;
}
function choose(item) {
  state.selected=item;
  state.method=item&&!media.matches?versionFor(item):initialVersion(item);
}
function updateResults(reset=false) {
  $('stageArea').setAttribute('aria-label','基础句');
  watchPairs?.disconnect();syncOutline=null;
  phraseObserver?.disconnect();
  pairData.clear();
  if(reset){state.outlineClosed=false;pairVersions.clear();pairLinks.clear()}
  resetDetail();
  state.linked=false;
  delete state.linkedMethod;
  $('sentences').classList.toggle('endingView',endingMode());
  areasBar.hidden=true;
  if(endingMode())return closingMenu(reset);
  const materialMode = byMaterial();
  const menuName = materialMode ? '选择素材' : '选择描写方向';
  $('menuTitle').textContent = menuName;
  $('mobileLabel').textContent = materialMode ? '换素材' : '换分类';
  $('mobile').setAttribute('aria-label',menuName);
  const search = materialMode ? '搜素材、句子或写法' : '搜情境、句子或关键词';
  $('query').placeholder = search;
  $('query').setAttribute('aria-label',search);
  let title, menu, stages, focusKey;
  if (materialMode) {
    const list = materials.filter(m=>matches(m) || m.stages.some(s=>s.lines.some(hasMatch)));
    const material = (!reset && list.find(x=>x.id===state.material)) || list.find(m=>norm(m.title)===state.q) || list[0];
    if (material) {
      state.material = material.id;
      if(matches(material))focusKey=material.focus;
    }
    menu=materialMenu(list,material,reset);
    title = material?.title;
    stages = material?.stages.map(s=>({title:s.title, lines:matches(material) ? s.lines : s.lines.filter(hasMatch)})).filter(s=>s.lines.length);
    rows = stages?.flatMap(s=>s.lines) || [];
  } else {
    const found = library.filter(hasMatch);
    const available = categories.filter(c=>found.some(s=>s.category===c));
    const fromGroup=(s,c)=>s.variants.some(v=>v.direct&&!!v.direct.student===(c==='初中习作')&&(!state.q||matches(s)||matches(v)));
    for(const group of ['初中习作','名家原文'])if(found.some(s=>fromGroup(s,group)))available.unshift(group);
    if (reset || !available.includes(state.category)) state.category = '全部';
    if(reset&&available.includes(state.q))state.category=state.q;
    menu = found.length ? ['全部',...available].map(c=>menuButton('category',c,c==='全部'?'全部情境':c,c===state.category)).join('') : '';
    title = state.category==='全部' ? '全部情境' : state.category;
    rows = found.filter(s=>['名家原文','初中习作'].includes(state.category)?fromGroup(s,state.category):state.category==='全部'||s.category===state.category);
    // 描写目录的筛选只取子集，始终保留同类动作、情境的相邻顺序。
  }
  $('list').innerHTML=menu;
  $('list').setAttribute('aria-label',menuName);
  if(reset)$('list').scrollTop=0;
  if(!media.matches)revealSelected();
  $('mobile').hidden=!rows.length;
  $('pageTitle').textContent = rows.length ? title : '没找到相关句子';
  $('sentences').classList.toggle('noResults',!rows.length);
  choose((focusKey && rows.find(line=>line.scene.key===focusKey)) || rows[0]);
  if(!media.matches){
    appendEndings(materialMode);
    if(rows.length){renderPairs(stages);return}
  }
  if (!rows.length) {
    $('stageArea').innerHTML = '<button class="clear" type="button" data-clear>清空搜索</button>';
  } else if (materialMode) {
    $('stageArea').innerHTML = stages.map(s=>`<section class="stage"><h3>${esc(s.title)}</h3>${s.lines.map(row).join('')}</section>`).join('');
  } else {
    $('stageArea').innerHTML = rows.map((s,i)=>{
      const prev=rows[i-1];
      const heading=prev?.category===s.category&&prev.group===s.group?'':'<h3 class="sceneHeading">'+esc(sceneHeading(s))+'</h3>';
      return '<div class="sceneItem">'+heading+row(s)+'</div>';
    }).join('');
  }
  if(media.matches)appendEndings(materialMode);
  window.essayFlow($('stageArea'));
  renderDetail();
}

function renderDetail(){
  const item=state.selected;
  if(media.matches&&!expandedRow)return;
  detail.scrollTop=0;
  if(!item){detail.replaceChildren();return;}
  const connected=state.linked&&endings.scenes[item.key];
  detail.setAttribute('aria-label','原表达与升级表达');
  if(media.matches&&!connected)detail.setAttribute('aria-label','升级表达');
  if(item.ending)return showEnding(item);
  if(connected){
    const entry=splitEndings(closingRows('',connected))[0];
    state.linkedMethod??=entry.preferred;
    showEnding(entry);
    detail.insertAdjacentHTML('afterbegin','<button type="button" class="endBack" data-end-back>← 返回原句</button>');
    return;
  }
  const methods=options(item);
  if(!methods[state.method])state.method=0;
  const current=methods[state.method];
  const example=upgrade({model:current.model,reference:refs.get(current),methods});
  const label=byMaterial()&&current.direct?.idiom?'描写情境':'原表达';
  detail.setAttribute('aria-label',media.matches?'升级表达':label+'与升级表达');
  if(expandedRow)expandedRow.classList.toggle('prompt',byMaterial()&&!!current.direct?.idiom);
  detail.innerHTML=singlePair(item.text??item.original,example,label);
  attachSaves(detail);
  sceneEndings(item);
}
async function copy(button){
  const status=button.closest('.actions').querySelector('.copyNotice');
  const text=button.dataset.copy;
  let ok=false;
  try {await navigator.clipboard.writeText(text);ok=true;}
  catch {
    const field=document.createElement('textarea');
    field.value=text;
    field.className='copyField';
    (button.closest('.upgradeBlock')||$('detail')).append(field);
    field.select();
    try{ok=document.execCommand('copy');}catch{ok=false;}
    field.remove();
    button.focus({preventScroll:true});
  }
  if(!button.isConnected)return;
  clearTimeout(button._reset);
  button.innerHTML=icon(ok?'Check':'Copy')+'<span>'+(ok?'已复制':'复制')+'</span>';
  status.classList.toggle('failed',!ok);
  status.textContent=ok?'已复制':'请长按文字复制';
  button._reset=setTimeout(()=>{
    button.innerHTML=icon('Copy')+'<span>复制</span>';
    status.textContent='';
    status.classList.remove('failed');
  },1800);
}

function setQuery(value) {
  const wasExpanded=!!expandedRow;
  state.q = norm(value);
  updateResults(true);
  if(wasExpanded)document.dispatchEvent(new Event('essayresults'));
}
function returnToList() {
  if (drawer.open) drawer.close();
  window.scrollTo(0,0);
}
root.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>{
  if (state.route === button.dataset.route) return;
  state.outlineClosed=false;
  state.openSection=null;
  state.route = button.dataset.route;
  state.q = $('query').value = '';
  root.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  updateResults();
  returnToList();
}));
$('form').addEventListener('submit', e=>{
  e.preventDefault();
  $('query').blur();
  setQuery($('query').value);
  returnToList();
  document.dispatchEvent(new Event('essayresults'));
});
$('query').addEventListener('input', e=>{
  if (e.isComposing) return;
  setQuery(e.target.value);
  if (!drawer.open) window.scrollTo(0,0);
});
$('query').addEventListener('compositionend', e=>setQuery(e.target.value));
$('list').addEventListener('click', e=>{
  const section=e.target.closest('[data-section]');
  if(section){toggleSection(section);return}
  const topic=e.target.closest('[data-topic]');
  if(topic){
   const id=topic.dataset.topic;
   state.area=endGroups.find(g=>g.id===id).block;
   updateResults();drawer.close();
   const section=$('stageArea').querySelector('[data-focus="'+id+'"]');
   if(section){
    const first=section.querySelector('[data-line]');
    selectRow(rows.find(r=>r.id===first.dataset.line));
    section.scrollIntoView({block:'start'});
    first.focus({preventScroll:true});
   }
   return;
  }
  const button = e.target.closest('[data-material],[data-category]');
  if (!button) return;
  state.outlineClosed=false;
  if (byMaterial()){
    state.material=button.dataset.material;
    state.openSection=materials.find(m=>m.id===state.material).section;
  }
  else if(endingMode())state.area=button.dataset.category;
  else{
    if(state.category!==button.dataset.category){pairVersions.clear();pairLinks.clear()}
    state.category=button.dataset.category;
  }
  updateResults();
  returnToList();
  if (!media.matches) $('list').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
});
// 在目录重绘、切屏和收起时把同一份对照移出列表，保留事件监听。
function resetDetail(){
  state.inlineVisit=false;
  if(expandedRow){
    expandedRow.setAttribute('aria-expanded','false');
    expandedRow.removeAttribute('aria-controls');
    expandedRow.classList.remove('prompt');
    expandedRow=null;
    workspace.append(detail);
  }
  detail.hidden=media.matches;
  if(detail.hidden)detail.replaceChildren();
}
function placeDetail(button){
  if(media.matches){
    resetDetail();
    state.inlineVisit=true;
    expandedRow=button;
    button.setAttribute('aria-expanded','true');
    button.setAttribute('aria-controls','detail');
    button.after(detail);
    detail.hidden=false;
  }else{
    $('stageArea').querySelector('.sentence-row[aria-pressed=true]')?.setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
  }
  renderDetail();
}
function revealDetail(anchor){
  if(!expandedRow)return;
  // 上一项收起时尽量稳住刚点的原句。只在结果会被底栏挡住时向上让位。
  const top=expandedRow.getBoundingClientRect().top;
  const bottom=detail.getBoundingClientRect().bottom;
  const limit=(document.querySelector('#mast nav')?.getBoundingClientRect().top || innerHeight)-10;
  const target=Math.max(58,Math.min(anchor,limit-(bottom-top)));
  if(Math.abs(top-target)>1)window.scrollBy(0,top-target);
}
$('stageArea').addEventListener('click', e=>{
  if (e.target.closest('[data-clear]')) {
    $('query').value='';
    setQuery('');
    $('query').focus();
    return;
  }
  const button = e.target.closest('.sentence-row');
  if (!button) return;
  if(button===expandedRow){resetDetail();return}
  const anchor=button.getBoundingClientRect().top;
  state.linked=false;delete state.linkedMethod;
  choose(rows.find(r=>idOf(r)===(button.dataset.line ?? button.dataset.scene)));
  placeDetail(button);
  if(media.matches)button.focus({preventScroll:true});
  revealDetail(anchor);
});
root.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!expandedRow||drawer.open)return;
  const trigger=expandedRow;
  resetDetail();
  trigger.focus({preventScroll:true});
  trigger.scrollIntoView({block:'nearest'});
  document.dispatchEvent(new Event('essayresults'));
});
detail.addEventListener('click', e=>{
  if(e.target.closest('[data-related-end],[data-end-back]')){
    state.linked=!!e.target.closest('[data-related-end]');
    renderDetail();
    detail.querySelector('[data-end-back],[data-related-end]')?.focus({preventScroll:true});
    if(expandedRow)revealDetail(expandedRow.getBoundingClientRect().top);
    return;
  }
  const method = e.target.closest('[data-method]');
  const copyControl = e.target.closest('[data-copy]');
  if (method && Number(method.dataset.method)!==(state.linked?state.linkedMethod:state.method)) {
    const wasKeyboard=method.matches(':focus-visible');
    if(state.linked)state.linkedMethod=Number(method.dataset.method);
    else state.method=Number(method.dataset.method);
    renderDetail();
    const target=detail.querySelector('[data-method][aria-pressed="true"]');
    target.focus({preventScroll:true});
    if(expandedRow)revealDetail(expandedRow.getBoundingClientRect().top);
    if(wasKeyboard)target.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  if (copyControl) copy(copyControl);
});
function revealSelected(){
  const box=$('list'),selected=box.querySelector('[aria-pressed=true]');
 if(selected?.closest('[hidden]'))return;
  if(!selected||!box.clientHeight)return;
  const rect=selected.getBoundingClientRect(),area=box.getBoundingClientRect();
  if(rect.top<area.top||rect.bottom>area.bottom)box.scrollTop+=rect.top-area.top-(area.height-rect.height)/2;
}
$('mobile').addEventListener('click',()=>{
 if(endingMode()){
  const visible=[...$('stageArea').querySelectorAll('.endStage')].find(x=>x.getBoundingClientRect().bottom>85);
  const chosen=visible?.dataset.focus||state.selected?.topicId;
  for(const b of $('list').querySelectorAll('[data-topic]'))b.setAttribute('aria-pressed',String(b.dataset.topic===chosen));
 }
 drawer.showModal(); $('close').focus({preventScroll:true});revealSelected(); });
$('close').addEventListener('click',()=>drawer.close());
drawer.addEventListener('click', e=>{ if (e.target === drawer) drawer.close(); });
function layout() {
  $('list').className=media.matches?'categoryOptions':'catalogRail';
  if (drawer.open) drawer.close();
  (media.matches ? drawer : $('side')).append($('menu'));
  const previous={...state};
  updateResults();
  if(previous.selected)restoreSelection(previous,true);
  if(!media.matches)revealSelected();
}
const lock=new MutationObserver(()=>host.toggleAttribute('data-open',drawer.open));
lock.observe(drawer,{attributes:true,attributeFilter:['open']});
function close(){
  if(drawer.open)drawer.close();
  if(state.inlineVisit)resetDetail();
}
drawer.addEventListener('cancel',event=>{
  event.preventDefault();
  drawer.close();
  document.dispatchEvent(new Event('essayresults'));
});
function showRoute(route){
  state.route=route;
  root.querySelectorAll('[data-route]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.route===route)));
}
function selectRow(item,i=0,expand=false){
  if(!item||!rows.includes(item))return;
  state.selected=item;
  state.method=i;
  if(!media.matches){
    const id=idOf(item),pair=pairData.get(id);
    const el=Array.from($('stageArea').querySelectorAll('[data-pair]')).find(b=>b.dataset.pair===id);
    if(!pair||!el)return;
    const linked=state.linked&&pair.link;
    const index=(item.ending?item.picks:options(item))[i]?i:initialVersion(item);
    const previous=versionFor(item),wasLinked=pairLinks.get(id);
    state.method=index;pairVersions.set(id,index);
    if(linked)pairLinks.set(id,state.linkedMethod??pair.link.preferred);
    else pairLinks.delete(id);
    if(previous!==index||wasLinked!==pairLinks.get(id))refreshPair(el,pair);
    return;
  }
  if(!expand)return;
  const button=[...$('stageArea').querySelectorAll('.sentence-row')].find(b=>(b.dataset.line??b.dataset.scene)===idOf(item));
  if(button)placeDetail(button);
}
function restoreSelection(data,expand){
  if(!data.selected)return;
  // 切换为宽屏后保留这一层返回记录，避免旋转屏幕时触发浏览器后退。
  state.inlineVisit=data.inlineVisit;
  state.linked=data.linked;state.linkedMethod=data.linkedMethod;
  selectRow(rows.find(r=>idOf(r)===idOf(data.selected)),data.method,expand);
}
function search(raw){
  close();
  $('query').value=raw.trim();
  state.q=norm(raw);
  if(state.q==='按素材找'||state.q==='按描写找'){
    showRoute(state.q==='按素材找'?'material':'scene');
    $('query').value=state.q='';updateResults(true);return;
  }
  if(endingWords.includes(state.q)){
    $('query').value=state.q='';
    showRoute('ending');updateResults(true);return;
  }
  const scene=library.find(s=>[s.title,s.original,s.previousOriginal,s.category,s.group].some(t=>norm(t)===state.q));
  const material=materials.find(m=>norm(m.title)===state.q);
  const hasScene=scene||library.some(hasMatch);
  showRoute(!material&&!scene&&closingRows(state.q).length&&state.q?'ending':!material&&hasScene?'scene':'material');
  updateResults(true);
  if(scene&&!byMaterial())selectRow(scene);
}
function snapshot(){
  const data={...state},versions=[...pairVersions],links=[...pairLinks],value=$('query').value;
  // 沿用站内返回栈的一层。切换写法或换原句不会叠加历史记录。
  const modal=drawer.open?'menu':state.inlineVisit?'inline':'';
  const menuY=$('list').scrollTop;
  return {sheet:state.route,modal,restore(){
    // 同一目录里连续换句共用一层历史。返回时收起最后一条，保留它的阅读位置。
    if(!modal&&expandedRow&&state.route===data.route&&state.q===data.q&&!drawer.open){
      const row=expandedRow,top=row.getBoundingClientRect().top;
      resetDetail();
      // 外层会先恢复第一次展开时的页面坐标，再以当前原句校准。
      queueMicrotask(()=>{
        if(!row.isConnected||expandedRow||host.hidden)return;
        row.focus({preventScroll:true});
        const box=row.getBoundingClientRect();
        const target=Math.max(58,Math.min(top,innerHeight-80-box.height));
        window.scrollBy(0,box.top-target);
      });
      return;
    }
    close();
    Object.assign(state,data);
    pairVersions.clear();pairLinks.clear();
    for(const [id,v] of versions)pairVersions.set(id,v);
    for(const [id,v] of links)pairLinks.set(id,v);
    showRoute(data.route);
    $('query').value=value;
    updateResults();
    restoreSelection(data,data.inlineVisit);
    if(media.matches&&modal==='menu')drawer.showModal();
    $('list').scrollTop=menuY;
  }};
}
media.addEventListener('change',()=>{layout();document.dispatchEvent(new Event('essayresults'))});
layout();
return {snapshot,search,close};
 }
 return {register,mount};
}
window.ESSAY_WRITING = createWriting({"endings":{"groups":[{"id":"end01","block":"个人成长","topic":"热爱与理想","focus":"理想与追求","plain":"我一定会朝着自己的梦想不断前进。","aliases":["我暗暗下定决心。"],"keys":"梦想 追梦 目标 追求理想 志向","items":[{"id":"l15","plain":"我一定会朝着自己的梦想不断前进。","line":"在追逐星辰的路上，我的双脚沾满泥泞，但眼睛始终映着银河。","tags":""},{"id":"j64","plain":"我一定会朝着自己的梦想不断前进。","line":"既然选择了远方，便只顾风雨兼程。","tags":""},{"id":"l16","plain":"我一定会朝着自己的梦想不断前进。","line":"理想未必遥不可及，它也可能藏在某个普通的黄昏，藏在我始终不肯放下的笔尖。","tags":"写作 书法 画画 笔尖"}]},{"id":"end02","block":"个人成长","topic":"热爱与理想","focus":"榜样的感召","plain":"我希望长大以后也能成为像他那样的人。","aliases":["他是我学习的榜样。"],"keys":"榜样 敬仰 向往 仰慕 学习的榜样","items":[{"id":"j37","plain":"他是我学习的榜样。","line":"“高山仰止，景行行止”，虽不能至，然心向往之。","tags":""},{"id":"j65","plain":"我希望长大以后也能成为像他那样的人。","line":"今天我明白了，萤火虽小，聚在一起就能照亮夜空。我也想成为那样的一束光。","tags":""}]},{"id":"end03","block":"个人成长","topic":"坚持与沉潜","focus":"持之以恒","plain":"虽然很累，但我还是坚持了下来。","aliases":["我也曾无数次想过放弃。","我明白了坚持的重要性。","我在心里不断给自己加油。"],"keys":"放弃 不放弃 坚持 毅力 持续 练习 坚持不懈","items":[{"id":"l19","plain":"虽然很累，但我还是坚持了下来。","line":"原来所谓热爱，不是永远兴致高昂，而是在倦意袭来时，依旧愿意为它留一盏灯。","tags":""},{"id":"p35","plain":"虽然很累，但我还是坚持了下来。","line":"那些在黎明与黄昏中丈量过的坚持，终将在生命里长成不惧风雨的年轮。","tags":""},{"id":"t06","plain":"虽然很累，但我还是坚持了下来。","line":"我学会容忍尚未开花的日子，也学会相信根须正向更深处延伸。","tags":"沉潜 开花 坚持练习"}]},{"id":"end04","block":"个人成长","topic":"坚持与沉潜","focus":"积累与进步","plain":"通过这件事，我懂得了只要付出就会有收获。","aliases":["只要坚持就一定能成功。","现在我终于能弹好了。"],"keys":"付出 收获 积少成多 厚积薄发 日积月累","items":[{"id":"l22","plain":"通过这件事，我懂得了只要付出就会有收获。","line":"向来枉费推移力，此日中流自在行。","tags":""},{"id":"l21","plain":"通过这件事，我懂得了只要付出就会有收获。","line":"我把一横一竖写了又写，仿佛毫无波澜的日子，也在笔锋里慢慢积蓄力量。","tags":"书法 练字 我坚持练字"},{"id":"j74","plain":"现在我终于能弹好了。","line":"那些一遍遍弹奏的旋律看似留在过去，实则早已沉淀在指尖，支撑我挑战更复杂的乐章。","tags":"钢琴 练习弹琴 弹琴 琴声 弹钢琴 练琴"},{"id":"t05","plain":"通过这件事，我懂得了只要付出就会有收获。","line":"那些没有名字的清晨和黄昏，最终都成了我向前迈步时脚下坚实的土地。","tags":""}]},{"id":"end05","block":"个人成长","topic":"挫折与韧性","focus":"失意中的自我调适","plain":"听到结果，我失望极了。","aliases":["看到成绩，我很难过。","那一刻，我心如刀割。","我心里很不是滋味。","每当想起这件事，我都很难过。","我恨不得找个地缝钻进去。"],"keys":"挫折 失败 失落 失望 考砸 调整心态 低谷","items":[{"id":"l24","plain":"听到结果，我失望极了。","line":"我终于懂得，风雨未必会让脚步更轻，却能让脚步更稳。","tags":""},{"id":"p32","plain":"看到成绩，我很难过。","line":"成长很难一直热烈耀眼，失意沉寂的时候放缓脚步，静静蓄力，便是往前走的力量。","tags":"成绩 考试没考好"}]},{"id":"end06","block":"个人成长","topic":"挫折与韧性","focus":"受挫后的重新出发","plain":"我决定再给自己一次机会。","aliases":["我不甘心就这样认输。","从那以后，我再也没有向困难低头。","这次经历让我学会了勇敢面对困难。","不管遇到什么困难，我都不会再轻易放弃。","我相信，风雨过后一定会有彩虹。","以后我一定会更加努力。","我下次一定要做得更好。"],"keys":"重来 重新开始 挫折 再试一次 逆境 失败 不认输","items":[{"id":"l26","plain":"我决定再给自己一次机会。","line":"海压竹枝低复举，风吹山角晦还明。","tags":""},{"id":"s05","plain":"我不甘心就这样认输。","line":"跑道上风声呼啸，阳光铺满前路，每一次呼吸与迈步，都藏着不服输的力量。","tags":"一千米 1000米 800米 八百米 跑步 运动会 不服输 跑步比赛 我不服输"},{"id":"s07","plain":"我决定再给自己一次机会。","line":"正因为跑道是一个圆，所以一切都可以停止，一切又都可以重新开始。","tags":"跑步 跑道 体育中考 跌倒后重新开始 跑步比赛"}]},{"id":"end09","block":"个人成长","topic":"认识自我与超越自我","focus":"自我接纳","plain":"我终于接纳了不完美的自己。","aliases":["我真羡慕那些比我优秀的人。"],"keys":"不完美 接受自己 做自己 平凡 羡慕 独特 接纳自己","items":[{"id":"l27","plain":"我终于接纳了不完美的自己。","line":"未必只有在山顶才能被看见；未必只有成为牡丹，才算春天。","tags":""},{"id":"l28","plain":"我终于接纳了不完美的自己。","line":"与其把自己修剪成别人喜欢的模样，不如先看清枝叶原本伸展的方向。","tags":""},{"id":"s03","plain":"我真羡慕那些比我优秀的人。","line":"就算是一根小草，也不必羡慕大树伟岸参天，我依然可以长成一片碧绿。","tags":""}]},{"id":"end10","block":"个人成长","topic":"认识自我与超越自我","focus":"自我肯定与超越","plain":"我一定要努力，突破自己。","aliases":["从那以后，我变得自信了。","我一定要证明给大家看。","我终于突破了以前的纪录。","我为自己感到骄傲。"],"keys":"自信 突破自己 挑战自己 战胜自己 超越自己","items":[{"id":"l18","plain":"我一定要努力，突破自己。","line":"真正的超越，不必有观众作证，只需我回头时，认得出自己走过的路。","tags":""},{"id":"p34","plain":"我一定要努力，突破自己。","line":"怕什么路途遥远，走一步有一步的成长；怕什么时光匆匆，进一寸有一寸的欢喜。","tags":""},{"id":"s08","plain":"我一定要证明给大家看。","line":"我要开花，我要以花证明我的存在。","tags":""}]},{"id":"end11","block":"个人成长","topic":"认识自我与超越自我","focus":"成长的尺度","plain":"那一刻，我觉得自己长大了。","aliases":["我终于学会了独立。","这一天，我收获了很多，也成长了很多。"],"keys":"长大了 我长大了 我真的长大了 成长的意义 成长的标志","items":[{"id":"t14","plain":"那一刻，我觉得自己长大了。","line":"与别人较量，我看见了名次；与过去的自己比较，我才真正看见了成长。","tags":"比赛 比名次 成绩 比较 过去的自己 成长 与过去的自己比较 超越过去的自己"},{"id":"t15","plain":"那一刻，我觉得自己长大了。","line":"曾经那个不敢开口的我，如今能站起来表达；这细小的改变，是我给自己的回答。","tags":"上台 发言 讲台 开口 说话 演讲 演讲比赛 第一次演讲 我敢举手了 我的变化"}]},{"id":"end12","block":"个人成长","topic":"行动探索与突破","focus":"主动尝试的勇气","plain":"我犹豫了很久，终于鼓起勇气。","aliases":["现在的我，再也不是以前那个胆小的我了。"],"keys":"勇敢 克服恐惧 第一步 敢于尝试 尝试","items":[{"id":"j55","plain":"现在的我，再也不是以前那个胆小的我了。","line":"竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。","tags":""},{"id":"s06","plain":"我犹豫了很久，终于鼓起勇气。","line":"原来成长，就是把“我不敢”变成“我试试”的勇气。","tags":"不敢 胆小 第一次 我试试"},{"id":"l30","plain":"我犹豫了很久，终于鼓起勇气。","line":"原来，比山更辽阔的不是风景，而是不再畏惧的心。","tags":""}]},{"id":"end13","block":"个人成长","topic":"过程与结果","focus":"成功的喜悦","plain":"我尝到了成功的喜悦。","aliases":["最后，我们赢得了比赛。","那一刻，我真的很开心。","我从来没有这么高兴过。","我的心里比吃了蜜还甜。"],"keys":"开心 快乐 成功 获奖 喜悦 高兴 兴奋","items":[{"id":"l01","plain":"我尝到了成功的喜悦。","line":"舞毕，掌声雷鸣，我为自己舞出了一个春天。","tags":"跳舞 舞蹈 表演 我很开心"},{"id":"l02","plain":"我尝到了成功的喜悦。","line":"春风得意马蹄疾，一日看尽长安花。","tags":"我很开心 我很高兴"}]},{"id":"end14","block":"个人成长","topic":"过程与结果","focus":"过程的价值","plain":"输赢并不重要，重要的是过程。","aliases":["这件事将成为我人生中一笔宝贵的财富。","那次经历给了我前进的力量。"],"keys":"输赢 结果 付出 努力 比赛胜负 享受过程 重在过程","items":[{"id":"l09","plain":"输赢并不重要，重要的是过程。","line":"掌声可能只响起片刻，但那些与自己较劲的日夜，会长久地留在生命里。","tags":"舞台 掌声 比赛 领奖 奖牌"},{"id":"l10","plain":"输赢并不重要，重要的是过程。","line":"原来努力的馈赠，不只藏在抵达的那一刻，也藏在向目标靠近的每一步。","tags":""},{"id":"t20","plain":"输赢并不重要，重要的是过程。","line":"我没有抵达最初期待的终点，却在路途中遇见了一个更加清醒的自己。","tags":""},{"id":"t38","plain":"输赢并不重要，重要的是过程。","line":"花开固然令人欣喜，那些在寂静中抽枝、展叶的日子，也有着属于生命自己的美。","tags":""}]},{"id":"end15","block":"情感联结","topic":"理解与共情","focus":"换位思考与体谅","plain":"我终于理解了妈妈。","aliases":["我这才明白爸爸的良苦用心。","原来，妈妈所做的一切都是为了我。","想到奶奶这么辛苦，我真的很心疼她。","直到今天，我才读懂了老师的那番话。"],"keys":"理解他人 体谅 理解 换位思考 读懂 良苦用心","items":[{"id":"l11","plain":"我终于理解了妈妈。","line":"曾经以为的絮叨，如今听来，字字珠玑，句句深情。","tags":"妈妈 母亲 母爱 唠叨 叮咛 理解妈妈 我明白了妈妈的话 妈妈的唠叨 我终于听懂了妈妈的话 读懂妈妈 妈妈的叮嘱"},{"id":"l12","plain":"我终于理解了妈妈。","line":"母爱像本书，儿时总读不懂那些欲言又止的篇章；母爱又不像书，书页终会泛黄，而这份爱永远崭新如初。","tags":"母亲 母爱 妈妈 理解妈妈"},{"id":"w04","plain":"我终于懂得了老师的良苦用心。","line":"愿我们都能在岁月的沉淀中，看懂那些藏在严厉与唠叨背后的深沉温柔。","tags":"老师 班主任 师生 师恩 严厉 唠叨 责备 批评 教诲 理解老师 老师的良苦用心 老师的话 我终于理解了老师 我读懂了老师 我明白了老师的话 老师的批评 读懂老师 语文老师 老师的严厉 良苦用心"}]},{"id":"end16","block":"情感联结","topic":"理解与共情","focus":"平凡中的人格力量","plain":"我打心底里佩服他。","aliases":["他虽然很平凡，却做出了不平凡的事。","我不禁对这位老人肃然起敬。","这就是我最敬佩的人。"],"keys":"佩服 敬佩 普通人 肃然起敬 平凡的人 了不起","items":[{"id":"l03","plain":"我打心底里佩服他。","line":"那些在风雨中未曾熄灭的微光，原来都是普通人以凡躯捧出的太阳。","tags":""},{"id":"l04","plain":"我打心底里佩服他。","line":"而这世上，还有许多平凡者，以其萤烛末光，为漫长岁月增辉。","tags":""},{"id":"j82","plain":"这就是我最敬佩的人。","line":"而他这个人本身，何尝不是春天里的一道风景呢？","tags":""}]},{"id":"end17","block":"情感联结","topic":"关爱与陪伴","focus":"细微处的关爱","plain":"我心里感到特别温暖。","aliases":["我很感动。","那一刻，我感动得说不出话来。","同学对我的帮助让我感到温暖。","虽然只是一件小事，却让我感受到了人间的温暖。","原来一直有人懂我。","母爱是世界上最伟大的爱。"],"keys":"温暖 我很感动 感动 暖流 温情 牵挂 心里暖暖的 细节里的爱 家人的爱 被惦记","items":[{"id":"j01","plain":"我很感动。","line":"一把旧伞，撑起的是一片从不漏雨的天空。","tags":"送伞 雨伞 下雨 雨天 遮雨 撑伞 雨中送伞 妈妈送伞 雨中撑伞 亲情 送我一把伞"},{"id":"w11","plain":"每次看到家人为我留的灯，我都觉得很温暖。","line":"那盏灯，照亮的不只是回家的路，更是我心里最柔软的地方。","tags":"留灯 晚归 等门 灯火 灯光 家里留灯 为我留灯 回家 等我回家 家人留灯 亮灯 晚归留灯 有人为我留灯 家人等我回家 家里那盏灯 晚上回家 亲情 温暖的灯"}]},{"id":"end18","block":"情感联结","topic":"关爱与陪伴","focus":"感恩与回报","plain":"没有你的帮助，就没有今天的我。","aliases":["我很感谢妈妈。","谢谢您，老师！","我从心底里感谢那位陌生的叔叔。","我一定要好好学习，报答父母对我的爱。","我们每个人都应该学会感恩。"],"keys":"感激 感谢 报答 感恩 谢谢","items":[{"id":"j27","plain":"谢谢您，老师！","line":"我原想收获一缕春风，你却给了我整个春天。","tags":"感恩老师 感谢老师 谢谢老师 恩情 感谢老师的帮助 谢谢老师"},{"id":"j30","plain":"我一定要好好学习，报答父母对我的爱。","line":"我愿以成长作答，不辜负这沉默而滚烫的亲情。","tags":"父母 爸爸 妈妈 感谢父母 感恩父母 父爱 父亲 父母的爱 感谢爸爸 感恩妈妈"},{"id":"l32","plain":"我们每个人都应该学会感恩。","line":"可在我心中那束微光永远鲜活如初——外婆，这次换我来牵您的手，慢慢走。","tags":"外婆 牵手 感谢外婆"}]},{"id":"end19","block":"情感联结","topic":"关爱与陪伴","focus":"亲情与思念","plain":"我常常想起和外婆在一起的日子。","aliases":["我很想念奶奶。"],"keys":"想念 思念 思亲 想家 亲人 怀念亲人","items":[{"id":"l05","plain":"我常常想起和外婆在一起的日子。","line":"一个人静下来的时候，思念会像萌动的枝蔓一样伸展。","tags":"思念外婆 想念亲人"},{"id":"l06","plain":"我常常想起和外婆在一起的日子。","line":"这一刻，团聚的期盼是加在思念中的半勺糖，婉转芬芳，余韵悠扬。","tags":"团圆 团聚"},{"id":"j16","plain":"我很想念奶奶。","line":"不论时光如何流逝，只要想起奶奶，月亮就总是明亮的、圆满的。","tags":"奶奶 想念奶奶 月亮 中秋"},{"id":"j18","plain":"我常常想起和外婆在一起的日子。","line":"终于明白外祖母的存在，才是我生命中永不消逝的白夜。","tags":"外婆 想念外婆"}]},{"id":"end20","block":"情感联结","topic":"信任与支持","focus":"鼓励与信任的力量","plain":"听到加油声，我又有了力量。","aliases":["每当我想放弃，就会想起那句话。","老师的话，我会一直记在心里。","老师的话就像一盏明灯，照亮了我前进的道路。"],"keys":"被鼓励 信任 支持 受到鼓励 给我力量 鼓舞","items":[{"id":"l33","plain":"老师的话，我会一直记在心里。","line":"就这样，你用一笔一画，在我成长路上点亮了一盏灯。","tags":"老师的鼓励 老师 写字 书法老师 练字"},{"id":"s10","plain":"听到加油声，我又有了力量。","line":"我拼尽全力冲向终点，耳边的加油声渐渐化成一股无形的力量，把我推向前方。","tags":"加油 同学的鼓励 朋友加油 运动会 终点 长跑冲刺"},{"id":"j87","plain":"老师的话就像一盏明灯，照亮了我前进的道路。","line":"但是我始终挺起身子向前迈步，因为我看见了一点豆大的灯光。","tags":"灯光 豆大的灯光 明灯 鼓励的话"},{"id":"p12","plain":"每当我想放弃，就会想起那句话。","line":"我愿做那朵在寒风中绽放的梅花。","tags":"梅花 鼓励的话 梅花香自苦寒来"}]},{"id":"end21","block":"情感联结","topic":"信任与支持","focus":"合作与相互成就","plain":"我终于明白了团结就是力量。","aliases":[],"keys":"团结 合作 集体 团队 同伴 齐心协力 携手 并肩","items":[{"id":"j48","plain":"我终于明白了团结就是力量。","line":"人生逆旅，独行如孤苇难抵风雨，并肩成林可共御时代风霜。","tags":""},{"id":"l34","plain":"我终于明白了团结就是力量。","line":"众力并则万钧举，人心齐则泰山移。","tags":""}]},{"id":"end22","block":"生活感悟","topic":"观察与发现","focus":"平凡生活中的幸福","plain":"原来，幸福就在我们身边。","aliases":["这就是我眼中的幸福。"],"keys":"生活中的美 平凡的幸福 幸福 美好 小确幸","items":[{"id":"j50","plain":"原来，幸福就在我们身边。","line":"幸福不喜欢喧嚣浮华，它常常在暗淡中降临。","tags":""},{"id":"j84","plain":"这就是我眼中的幸福。","line":"四方食事，不过一碗人间烟火。","tags":"家常菜 人间烟火 饭菜 美食"},{"id":"t37","plain":"原来，幸福就在我们身边。","line":"美未必总是盛大而耀眼，有时只是一束穿过窗棂的光，恰好照亮了一个被忽略的下午。","tags":"阳光 窗户 发现美"}]},{"id":"end23","block":"生活感悟","topic":"体验与认识","focus":"实践与真知","plain":"这件事让我懂得了很多。","aliases":["这次活动真有意义！","这次经历让我受益匪浅。","读完这本书，我感触很深。"],"keys":"体验 收获 感悟 动手 实践 亲身经历","items":[{"id":"l37","plain":"这件事让我懂得了很多。","line":"“纸上得来终觉浅，绝知此事要躬行”","tags":""},{"id":"l38","plain":"这次经历让我受益匪浅。","line":"知之愈明，则行之愈笃；行之愈笃，则知之益明。","tags":""},{"id":"j76","plain":"这次活动真有意义！","line":"有喜有忧，有笑有泪，有花有实，有香有色，既须劳动，又长见识，这就是养花的乐趣。","tags":"养花 种花"},{"id":"j77","plain":"这件事让我懂得了很多。","line":"糖果的甜令人发腻，而中药苦涩背后的清香，才更让人回味无穷。","tags":"中药 苦尽甘来 吃药"}]},{"id":"end25","block":"生活感悟","topic":"审美与珍惜","focus":"追忆往昔与珍惜当下","plain":"这段时光将成为我最美好的回忆。","aliases":["我真怀念以前的时光。","我真舍不得离开这里。","这段经历为我的青春画上了浓墨重彩的一笔。","我们要珍惜当下，做好每一件事。"],"keys":"怀念 珍惜时光 怀旧 回忆 难忘 童年 记忆 珍惜时间","items":[{"id":"j21","plain":"我真舍不得离开这里。","line":"故乡纵能回去，时光不可倒流。","tags":"故乡 家乡 老家"},{"id":"j45","plain":"这段时光将成为我最美好的回忆。","line":"让自己幼时的时光与记忆散落在这宽广的江面上，荡漾出层层涟漪。","tags":"童年 江面 童年回忆"},{"id":"l36","plain":"我们要珍惜当下，做好每一件事。","line":"假若人生不过是长街上的一个短梦，我也愿意把这短梦做得生意盎然。","tags":"珍惜当下 活在当下"}]},{"id":"end28","block":"价值追求","topic":"传承与创新","focus":"文化认同与传承","plain":"我们要把优秀的传统文化传承下去。","aliases":["这次经历让我感受到了传统文化的魅力。"],"keys":"传统文化 文脉 文化传承 非遗 中华文化","items":[{"id":"l42","plain":"我们要把优秀的传统文化传承下去。","line":"文脉绵延，熠熠重光；承古拓今，生生不息。","tags":""},{"id":"l41","plain":"我们要把优秀的传统文化传承下去。","line":"这小小的剪纸，承载着祖辈的智慧，也因一代又一代的探索永葆鲜活的青春。","tags":"剪纸 窗花"},{"id":"j60","plain":"这次经历让我感受到了传统文化的魅力。","line":"诗词穿越千年岁月，记录沧海桑田。悲喜收于绝句，花月寄于诗篇。","tags":"古诗 诗词 古诗词"},{"id":"t46","plain":"我们要把优秀的传统文化传承下去。","line":"当我亲手触碰那些从前只在书本上见过的事物，传统便不再是遥远的历史，而成为了可以参与的生活。","tags":"非遗 手艺 体验传统文化"}]}],"materials":{"speech":["t15","s06","l09"],"exam":["p32","l24","t14","t20"],"running":["s07","s05","t14","s10"],"basketball":["j48","l34","t20"],"relay":["j48","l34","s10"],"bicycle":["s06","l10"],"hill":["l30","l10"],"calligraphy":["l21","t05","l33"],"piano":["j74","t05","l10"],"show":["l01","l09","s06"],"paper":["l41","l42","t46"],"art":["l16","t05"],"school":["j30"],"umbrella":["j01"],"cooking":["j84","j50"],"sick":["j30"],"grandma":["l05","j18","l06"],"growth":["t14","t15","l32"]},"scenes":{"102":["l09"],"109":["j45"],"113":["p35"],"114":["t05"],"115":["t14","t15"],"117":["l11","l12"]}},"materials":[{"id":"speech","title":"演讲比赛","keys":"演讲 口才 报名 发言 比赛 讲台 紧张","stages":[["报名时",["69","312"],["8","23"]],["赛前准备",["0","1"]],["写稿进度",["r327s03","1"]],["候场时",["w69","1"]],["拿着讲稿",["w58","1"]],["走到话筒前",["w165","2"]],["站上讲台",["speech","12"]],["演讲收尾",["w393","1"]]],"section":"校园生活"},{"id":"exam","focus":"70","title":"考试失利","keys":"考试 考砸 没考好 试卷 失分 失利 错题 成绩","stages":[["考场选题",["w395","1"]],["交完卷",["w225","2"]],["等成绩",["w68","1"]],["公布成绩",["90","1"]],["看见错题",["70","213"]],["发现漏题",["w221","1"]],["收试卷",["w37","2"],["w409","1"]],["回家后",["30","1"]],["递成绩单",["w165","1"]]],"section":"校园生活"},{"id":"running","title":"长跑比赛","keys":"运动会 体育中考 跑步 长跑 赛跑 八百米 一千米 800米 1000米","stages":[["训练时",["113","2"],["114","2","我和前一名的差距缩短了。"]],["暂停训练",["w411","1"]],["陪跑",["w198","1"]],["起跑前",["61","123"]],["跑道上",["2","12"],["95","1"]],["紧追对手",["w141","2"]],["超过对手",["w11","3"]],["最后半圈",["r327s04","1"],["2","3","她沿着跑道飞奔。"]],["冲过终点",["91","1","看台上炸开一片加油声。"],["97","12"],["28","2","他没能刹住脚，险些摔倒。"]],["收好号码布",["w324","2"]]],"section":"运动与比赛"},{"id":"basketball","focus":"5","title":"篮球比赛","keys":"运动会 篮球 打篮球 球赛 比赛 校队","stages":[["上场前",["43","3"]],["场上",["5","312"]],["接球与救球",["w16","12"]],["传球",["w25","2","他在操场上给队友传球。"]],["场边",["59","23"],["w390","1"],["w401","1"]],["赛后",["72","123"]]],"section":"运动与比赛"},{"id":"relay","title":"接力比赛","keys":"运动会 体育 接力跑 接力棒 最后一棒 交接棒 加油","stages":[["交代任务",["43","1"],["w400","1"]],["接棒时",["w65","1"]],["看台上的人",["w203","1"]]],"section":"运动与比赛"},{"id":"bicycle","title":"学骑车","keys":"学自行车 骑单车 学骑自行车 骑车 学车 爸爸","stages":[["刚上车",["57","1","爸爸说他会跟在我后面。"]],["骑稳了",["57","3","爸爸让我往前看。"],["57","2","爸爸说我多骑了一段。"]],["拐弯",["w75","1"]],["又想骑一次",["w394","1"]]],"section":"运动与比赛"},{"id":"hill","title":"爬山","keys":"登山 上山 爬坡 山顶 石阶 山色 远足","stages":[["上山",["w144","12"],["w410","1"]],["沿途山色",["w253","2"],["w397","1"],["w402","1"]],["下山时的灯火",["r328g02","1"]]],"section":"运动与比赛"},{"id":"calligraphy","title":"练习书法","keys":"练字 书法 习字 写字 毛笔字 写毛笔字","stages":[["老师示范",["w122","13"]],["铺开纸时",["w405","1"]],["落笔",["19","1","他蘸墨，落笔。"]],["运笔",["19","3","他用毛笔写下一横。"],["19","2","他写下最后一捺。"]],["写竖钩",["w123","2"]],["重看旧作",["w333","2"]]],"section":"兴趣与特长"},{"id":"piano","focus":"w323","title":"练琴","keys":"钢琴 学琴 练琴 弹琴 弹钢琴 琴谱","stages":[["反复弹错",["w323","2"]],["老师示范",["w57","1"]],["再弹一遍",["39","2","她含着笑点了点头。"]],["琴声传开",["w407","1"]],["合上琴盖",["111","3","我误以为爸爸嫌我练琴吵。"]]],"section":"兴趣与特长"},{"id":"show","title":"文艺汇演","keys":"演出 舞台 文艺汇演 表演 晚会 校园艺术节","stages":[["排练时",["113","1","我一遍遍地练习报幕。"]],["排练水袖",["w323","1"]],["换演出服",["117","1"]],["演出时",["4","123"],["7","123"],["w392","1"]],["舞台腾跃",["w20","4","她在台上腾跃而起。"]],["听众入神",["cy186","1"]],["散场后",["102","21"],["111","2","我以为爸爸没来。"]]],"section":"兴趣与特长"},{"id":"paper","title":"剪窗花","keys":"传统文化 非遗 剪纸 窗花 手艺 手工 剪刀","stages":[["分红纸",["w399","1"]],["赶着剪完",["65","12"]],["听剪刀声",["w270","12"]]],"section":"兴趣与特长"},{"id":"art","title":"学画画","keys":"画画 绘画 学画 美术 素描 作画 画纸","stages":[["练基本功",["cy087","1"]],["画坏了",["w196","12"]],["画光和影",["r328g03","1"]],["体会留白",["w336","2"]]],"section":"兴趣与特长"},{"id":"book","title":"一本旧书","keys":"读书 阅读 旧书店 书店 找书 藏书 珍藏","stages":[["找书",["15","12"]],["看旧痕",["w260","12"]],["翻到夹页",["w404","1"]],["留在身边",["w101","1"]]],"section":"兴趣与特长"},{"id":"school","focus":"104","title":"放学接送","keys":"放学 接送 放学路上 家人 亲情 接我 接孩子 等我","stages":[["校门口",["20","213"],["104","123"]],["雨中等候",["w296","2"]],["迎上来",["w298","2"],["w408","1"]],["奔向家人",["w14","1"]],["回家路上",["105","312"],["w403","1"]],["换我来接",["117","2"]]],"section":"日常生活"},{"id":"umbrella","title":"雨中撑伞","keys":"下雨 雨天 打伞 共伞 雨伞 挡雨 母爱 亲情 雨中","stages":[["下起大雨",["cy249","1"]],["走在伞下",["w27","214"]],["经过树下",["r327s02","1"],["w406","1"]],["到家以后",["w302","2"]],["雨停以后",["w396","1"]]],"section":"日常生活"},{"id":"cooking","title":"家人做饭","keys":"厨房 炒菜 做菜 做饭 家常菜 包饺子 饭香 亲情 美食 饭菜","stages":[["奶奶下厨",["18","123"]],["肉片下锅",["w119","2"]],["爸爸颠锅",["w120","2"]],["闻到香味",["88","13"]]],"section":"日常生活"},{"id":"sick","title":"生病陪护","keys":"生病 发烧 发热 陪床 母爱 亲情 护理 照顾 医院 病床","focus":"71","stages":[["想留妈妈",["50","1"]],["夜里醒来",["71","123"]],["安慰家人",["r327s06","1"]],["姐姐陪护",["w300","2"]]],"section":"日常生活"},{"id":"grandma","title":"想念外婆","keys":"思念 怀念 回忆 童年 外婆 姥姥 除夕 春节 过年 亲情 团圆","stages":[["回想童年",["109","123"]],["除夕吃饺子",["63","123"]]],"section":"日常生活"},{"id":"growth","title":"我长大了","keys":"成长 懂事 那一刻我长大了 长高 亲情 照顾家人","focus":"115","stages":[["和妈妈比身高",["47","23"]],["看见发根的变化",["w391","1"]],["轮到我照顾家人",["115","23"]]],"section":"日常生活"}],"library":[{"key":"0","title":"走到窗前","original":"他慢慢走到窗前。","category":"写动作","tags":"走 走得慢 踱 一步步挪 迈着细碎的步 摸索着 踱 挪 细碎的步子 走到窗前","variants":[{"method":"用词准确","model":"他【背着手踱到窗前】，嘴里还在念叨着明天上台要说的第一句话。"},{"method":"含蓄表达","model":"搬家那天，他【一步步挪到窗前】，想再看一眼树杈上那个空鸟窝。"},{"method":"分解动作","model":"他迈着细碎的步子，一只手【在墙上摸索着】，碰到窗台才停下。"}],"group":"走、跑与移动"},{"key":"1","title":"外婆出门","original":"外婆慢慢走出门。","category":"写动作","tags":"走 老人出门费力 一步一步挪出门 挪出门 外婆出门","variants":[{"method":"对比衬托","model":"外婆扶着门框，一步一步挪出门。等她站稳，迎亲的车队【只剩最后一辆】了。"},{"method":"分解动作","model":"外婆扶住门框，把左脚挪过门槛。【等鞋底踩实了】，她才慢慢抬起右脚。"},{"method":"调动感官","model":"笃。过了一会儿，才听见鞋底【轻轻擦过地砖】。一声笃，一声沙，外婆总算走出了门。"}],"group":"走、跑与移动"},{"key":"cy034","title":"鸟飞 · 小樵夫的梦","original":"我走近时，鸟儿飞了起来。","category":"写动作","tags":"成语 成语原句 鸟飞 轻手轻脚 王跃文","variants":[{"model":"可不管我怎么【轻手轻脚】，它们见人就一飞而起，又在不远处落下。","slot":0,"direct":{"idiom":"轻手轻脚"}}],"group":"走、跑与移动","previousOriginal":"鸟飞 · 飞了，却没飞远"},{"key":"2","title":"操场上的快慢","original":"她沿着跑道跑。","category":"写动作","tags":"跑 在操场上跑 慢跑 调整呼吸 飞奔 慢跑 飞奔 操场上跑步","variants":[{"method":"放大细节","model":"她沿着跑道慢跑，调整呼吸。两步一吸，两步一呼，马尾辫在脑后【一下一下地摆】。"},{"method":"调动感官","model":"她沿着跑道匀速跑，水壶扣敲着腰包，【当当，当当，一拍不差】。"},{"method":"用词准确","model":"最后一个弯道，她【朝终点的白线飞奔】过去。发带松了，她也没腾出手去扶。"}],"group":"走、跑与移动"},{"key":"26","title":"追上妈妈","original":"我追上了妈妈。","category":"写动作","tags":"追 赶上前面的人 紧跑几步追上 追赶 追上 紧跑几步 追上妈妈","variants":[{"method":"用词准确","model":"妈妈已经走到楼梯拐角了。我【紧跑几步】追上她，把那截拖在地上的围巾搭回她肩上。"},{"method":"放大细节","model":"人群里，我先看见一角蓝花布。我挤过去，伸长胳膊，【先够到她的袖口，才握住她的手】。"},{"method":"调动感官","model":"空荡荡的楼道里，妈妈的高跟鞋嗒，嗒，嗒。我一路咚咚咚地追。到了二楼，【两串脚步声并在了一起】。"}],"group":"走、跑与移动"},{"key":"28","title":"差点摔倒","original":"他差点摔倒。","category":"写动作","tags":"摔倒 没站稳 打了个踉跄 没能刹住脚 跌倒 摔跤 摔 踉跄 没能刹住脚 差点摔倒","variants":[{"method":"用词准确","model":"他脚尖绊住门槛，【打了个踉跄】，一把扶住门框。盆里的水倒先泼了出去。"},{"method":"分解动作","model":"他冲过终点，没能刹住脚，身子直往前栽。好在队友张开胳膊，【一把兜住了他】。"},{"method":"放大细节","model":"他踩上湿泥，猛地抓住栏杆。回头一看，身后那枚鞋印【拖出了一条长尾巴】。"}],"group":"走、跑与移动"},{"key":"27","title":"翻上墙头","original":"他爬上了墙头。","category":"写动作","tags":"爬 爬上高处 攀着 向上缩 爬上 爬山 攀 爬上墙头","variants":[{"method":"分解动作","model":"他两手攀着墙沿，两脚向上缩，【鞋尖在砖缝里蹭了几下】，终于踩稳，探出半个脑袋。"},{"method":"放大细节","model":"我在院里等着。墙头先搭上【十根沾灰的手指】，接着冒出一撮乱发，最后才是他那张笑嘻嘻的脸。"}],"group":"走、跑与移动"},{"key":"8","title":"拿着报名表","original":"我拿着一张报名表。","category":"写动作","tags":"拿 手里拿着纸 捏着 攥着 皱巴巴 拿着 拿起 取 捏 攥 拿着报名表","variants":[{"method":"用词准确","model":"我【捏着报名表的一角】，小心地把它从墨水瓶底下抽出来。还好，只蓝了一个角。"},{"method":"含蓄表达","model":"我攥着报名表，在办公室门口站了好一会儿。等老师伸手来接，【纸已经皱巴巴的了】。"},{"method":"分解动作","model":"墨水没干。我【托住纸的两端，低头吹了吹】，就这么平平地端着它走到讲台前。"}],"group":"手上动作"},{"key":"9","title":"妈妈拿行李","original":"妈妈拿着一堆行李。","category":"写动作","tags":"拿 一个人拿了好几件 挎 拎 拿着 拿起 取 挎和拎 提着行李","variants":[{"method":"用词准确","model":"妈妈【左肩挎着电脑包】，【右手拎着两袋衣服】，空出来的左手还牵着妹妹。"},{"method":"放大细节","model":"妈妈把行李从右手换到左手。松开的四根手指上，【各有一道深深的红印】。"},{"method":"调动感官","model":"妈妈挎着包，拖着箱子走在前头。轮子轧过一道砖缝，包里的两罐酱就【叮当碰一下】。"}],"group":"手上动作"},{"key":"cy030","title":"拿 · 生生之土","original":"母亲拿着一本小册子。","category":"写动作","tags":"成语 成语原句 拿 小心翼翼 叶浅韵","variants":[{"model":"母亲拿着个本本，像拿着自己一生的家当，【小心翼翼】地捧在手里。","slot":0,"direct":{"idiom":"小心翼翼"}}],"group":"手上动作","previousOriginal":"拿 · 一本薄册子，为什么要捧着"},{"key":"10","title":"放下书包","original":"他把书包放在桌上。","category":"写动作","tags":"放 把东西放到桌上 轻轻搁下 一撂 放下 放好 放进 搁 撂 放下书包","variants":[{"method":"放大细节","model":"同桌还趴着睡。他托住书包底，【连金属拉链头都捏在手里】，这才把书包轻轻搁下。"},{"method":"含蓄表达","model":"他把书包往桌上一撂，桌角的几支笔噼里啪啦滚了一地，【他一支也没捡】。"},{"method":"调动感官","model":"他侧过身，把沉甸甸的书包卸在桌上。两条背带一松，【肩膀像是自己往上提了一下】。"}],"group":"手上动作"},{"key":"12","title":"一杯热茶","original":"爷爷递给我一杯茶。","category":"写动作","tags":"给 把东西交给别人 双手递 双手接 交给 递给 给他 递 递来一杯茶","variants":[{"method":"分解动作","model":"爷爷双手递过茶杯。我赶紧【放下手机，腾出双手】接了过来。"},{"method":"放大细节","model":"爷爷把热茶递过来，快到我手边时又【把杯子转了半圈】，瓷把正好送进我掌心。"},{"method":"调动感官","model":"爷爷把茶杯塞进我冻僵的两手间。最先暖起来的是指尖，接着【连掌心也热乎乎的了】。"}],"group":"手上动作","previousOriginal":"爷爷把一杯茶给我。"},{"key":"mp017","title":"接住 · 群山之巅","original":"她接住了掉下来的勺子。","category":"写动作","tags":"成语 成语原句 名篇补选 接住 眼疾手快 迟子建","variants":[{"model":"当勺子从公公颤抖的手中滑落的一瞬，她【眼疾手快】地上前接住","slot":0,"direct":{"idiom":"眼疾手快"}}],"group":"手上动作","previousOriginal":"接住 · 东西刚脱手，人已经接住"},{"key":"22","title":"拉开抽屉","original":"他拉开抽屉，拿出钱来。","category":"写动作","tags":"拉 拉开抽屉 抽开 一把抓起 拉着 拉住 抽开 拉开抽屉","variants":[{"method":"分解动作","model":"楼下车铃一响，他【抽开抽屉，一把抓起零钱】，跑到楼梯口才想起来数。"},{"method":"调动感官","model":"爷爷睡在里屋。他把抽屉拉开一条缝。【吱的一声】，他屏住气，等里屋又响起鼾声，才伸手拿钱。"},{"method":"放大细节","model":"他连头都没低，抽屉只开了【两指宽】，食指一勾，就从左上角那只铁盒里取出一枚硬币。"}],"group":"手上动作","previousOriginal":"他拉开抽屉拿钱。"},{"key":"14","title":"扇面上的画","original":"她打开了折扇。","category":"写动作","tags":"打开 打开折扇 缓缓捻开 打开了 开 启 捻开 展开折扇","variants":[{"method":"用词准确","model":"她【用拇指将折扇缓缓捻开】。先露出半座桥，再露出桥下一叶小舟。"},{"method":"调动感官","model":"她把折扇展开，【一股墨香扑来】，扇面上的远山仿佛还没有干透。","slot":2}],"group":"手上动作","previousOriginal":"她打开折扇。"},{"key":"24","title":"同桌的暗号","original":"同桌推了我一下。","category":"写动作","tags":"推 轻轻提醒同桌 胳膊肘碰了碰 推开 推着 碰了碰 同桌的暗号","variants":[{"method":"含蓄表达","model":"同桌用胳膊肘碰了碰我，眼睛还看着黑板。我【赶紧合上了摊在膝头的漫画书】。"},{"method":"放大细节","model":"我正拿尺子画线，同桌从旁边轻轻推了推我。那道直线到末尾【忽然翘起一个小钩】。","slot":2}],"group":"手上动作"},{"key":"25","title":"两人抬长凳","original":"我们把长凳抬走了。","category":"写动作","tags":"抬 两人一起搬东西 一人一头 抬起 举起 提起 一人一头 两人抬长凳","variants":[{"method":"放大细节","model":"我们一人一头，抬着长凳往门外走。【他倒着走，看不见门槛】，我忙喊他抬脚。"},{"method":"分解动作","model":"到了楼梯拐角，他【收住脚，把凳头往里让】，我抬着另一头绕了半圈。长凳刚好擦着墙角过去。"},{"method":"调动感官","model":"“一，二，起！”我们同时挺腰。四条凳腿离了地，刚才那阵【刺耳的刮地声也停了】。"}],"group":"手上动作"},{"key":"20","title":"门口等人","original":"她站在校门口等我。","category":"写动作","tags":"站 在门口等人 早早地站到 站着 站起来 站立 早早地站 站在门口等人","variants":[{"method":"对比衬托","model":"【离放学还有半个钟头】，她就拄着拐杖，早早地站到了校门口。保安搬来一把椅子，她没坐。"},{"method":"借景传情","model":"她站在校门口等我。起初，墙角的阴影只盖住她的鞋尖。等我跑来，【半条裙子都在阴影里了】。"},{"method":"放大细节","model":"校门口，她把身子往左一偏，右脚尖松松地点着地。又走过一队学生，【这回换左脚歇着了】。"}],"group":"姿态与视线","previousOriginal":"她站在门口等我。"},{"key":"21","title":"同一张凳子","original":"他坐在凳子上。","category":"写动作","tags":"坐 坐在凳子上 端坐 瘫坐 坐下 坐着 端坐 瘫坐 坐在凳子上","variants":[{"method":"用词准确","model":"拍合照时，他端坐在小凳上，【腰背挺得笔直】。摄影师放下相机，他才松了松肩。"},{"method":"含蓄表达","model":"他瘫坐在长凳上，两条腿直直地伸出去。水瓶就搁在脚边，他【弯了两次腰才捡起来】。"},{"method":"放大细节","model":"头一回到老师家，他只坐了【凳子最外边的一小条】，两手按着膝盖，像是随时要站起来。"}],"group":"姿态与视线"},{"key":"13","title":"腾出空位","original":"我把座位让给了他。","category":"写动作","tags":"给 给人让座 让座 起身 座位 腾出空位","variants":[{"method":"用词准确","model":"看见他拄着拐杖上车，我【一骨碌站起来】，书包差点从膝头滑下去。“您坐这儿！”","slot":1},{"method":"含蓄表达","model":"“您坐。”我起身往旁边让了让。他还说着“不碍事”，身子一挨着椅背，【肩膀就松了下来】。","slot":2}],"group":"姿态与视线"},{"key":"16","title":"再看一眼老师","original":"我回头看老师。","category":"写动作","tags":"回头 回头发现有人还在 回首望去 竟还在 回头看 回过头 回首 回头看老师","variants":[{"method":"对比衬托","model":"走到桥那头，我回首望去，【老师竟还在原地】。一见我转身，她又把手举了起来。"},{"method":"借景传情","model":"我走到巷口，回头望了望。老师还站在路灯下，她的影子【一直铺到我脚边】。","slot":2}],"group":"姿态与视线"},{"key":"15","title":"一本旧书","original":"我到处找那本书。","category":"写动作","tags":"找 到处找书 钻旧书店 寻找 找东西 钻 四处找书","variants":[{"method":"含蓄表达","model":"为了那本书，我一放学就钻旧书店。后来我刚一推门，【老板就朝我摇头】。"},{"method":"用词准确","model":"为找那本绝版的小说，我【钻旧书铺，跑周末集市】，连桥洞下的书摊也没落下。"}],"group":"姿态与视线"},{"key":"19","title":"提笔写字","original":"他在纸上写字。","category":"写动作","tags":"写字 毛笔字怎么写 蘸墨 落笔 写 写作业 落笔 蘸墨 提笔写字","variants":[{"method":"分解动作","model":"他提起毛笔，蘸墨，【在砚边轻轻一刮】才落笔。一道墨痕从粗到细，收在纸的正中央。"},{"method":"放大细节","model":"写到最后一捺，他将笔锋轻轻一按，再慢慢提起。那一捺【先宽后窄，末了收成一个尖】。"},{"method":"调动感官","model":"屋里没人说话。他写下长长的一横，我听见【一声细细的沙响】，一直拖到笔尖离开纸面。"}],"group":"日常生活与劳动"},{"key":"11","title":"爸爸打字","original":"爸爸在电脑上打字。","category":"写动作","tags":"打 输入一行字 一一敲下 一一敲下 对着电脑打字","variants":[{"method":"放大细节","model":"爸爸把纸条压在键盘旁，照着上面的号码，把十个数字一一敲下。【光标在最后一位后面闪了好几下】，他才按下回车键。"},{"method":"调动感官","model":"我端着水走进书房。爸爸的键盘声【噼里啪啦响成一片】，直到我把杯子放下，才空出一句“谢谢”。"},{"method":"含蓄表达","model":"爸爸给爷爷写回信。屏幕上的字【长到一行，又退回两个字】。来来回回，只有那声“爸爸”还在。"}],"group":"日常生活与劳动"},{"key":"17","title":"刚出锅的饼","original":"我吃着刚出锅的饼。","category":"写动作","tags":"吃 吃得香 咬一口 萦绕 这边一口 那边一口 吃饭 吃东西 萦绕 这边一口 吃刚出锅的饼","variants":[{"method":"调动感官","model":"我咬一口热饼，炒芝麻的香气在齿间萦绕。走出去好远，【轻轻一抿嘴，还有那么一点香】。"},{"method":"分解动作","model":"我一手拿着葱油饼，一手拿着糖饼，【这边一口，那边一口】。奶奶问哪块好吃，我两只手都举了起来。"},{"method":"放大细节","model":"刚咬破饼边，一片酥皮打着转落到掌心。我赶紧【用舌尖把它卷了回去】。"}],"group":"日常生活与劳动"},{"key":"18","title":"奶奶的厨房","original":"奶奶在厨房里做饭。","category":"写动作","tags":"做饭 厨房里有了声响 刺啦 咕嘟咕嘟 做菜 炒菜 烧饭 刺啦 咕嘟咕嘟 厨房里做饭","variants":[{"method":"调动感官","model":"厨房里【“刺啦”一声】。我探头一看，白汽散开，奶奶正把一锅青菜翻了个面。"},{"method":"放大细节","model":"奶奶把火拧小。砂锅里咕嘟咕嘟，【锅盖一起一落】，边上冒出一圈小白泡。"},{"method":"分解动作","model":"奶奶把面皮往掌心一铺，【舀馅，对折，两手一挤】，一只胖饺子便稳稳地坐在了案板上。"}],"group":"日常生活与劳动"},{"key":"mp018","title":"做针线 · 侯银匠","original":"她忙着做针线活。","category":"写动作","tags":"成语 成语原句 名篇补选 做针线 飞针走线 汪曾祺","variants":[{"model":"侯菊动手改装花轿，买了大红缎子、各色丝绒，【飞针走线】，一天忙到晚。","slot":0,"direct":{"idiom":"飞针走线"}}],"group":"日常生活与劳动","previousOriginal":"做针线 · 针走得快，时间过得久"},{"key":"mp019","title":"刷墙 · 俗世奇人·刷子李","original":"他把墙刷白了。","category":"写动作","tags":"成语 成语原句 名篇补选 刷墙 天衣无缝 冯骥才","variants":[{"model":"啪啪声里，一道道浆，衔接得【天衣无缝】，刷过去的墙面，真好比平平整整打开一面雪白的屏障。","slot":0,"direct":{"idiom":"天衣无缝"}}],"group":"日常生活与劳动","previousOriginal":"刷墙 · 一道一道刷，最后看不出接缝"},{"key":"5","title":"打篮球","original":"他在操场上打篮球。","category":"写动作","tags":"打 打篮球 三步上篮 定身 三步上篮 定身 打篮球","variants":[{"method":"分解动作","model":"他从右侧切进去，来了个三步上篮。【右手轻轻一托】，球擦过篮板，落进了筐。"},{"method":"对比衬托","model":"他运球到罚球线，突然一定身。【对手还往后退】，他已经跳起，手腕一压，把球投了出去。"},{"method":"放大细节","model":"他弯下腰，球在右手下弹了两下，又【从身前换到左手】。防守的同学扑了个空。"}],"group":"运动与表演"},{"key":"6","title":"回击羽毛球","original":"她把羽毛球打了回去。","category":"写动作","tags":"打 打羽毛球 吊球 刚过网 吊球 回击羽毛球","variants":[{"method":"对比衬托","model":"她在后场高高举拍，手腕却轻轻一收，回了个【刚过网的吊球】。对手从底线赶来，晚了一步。"},{"method":"调动感官","model":"她跃起挥拍，【啪的一声脆响】。我刚举起拍子，球已落在脚边。","slot":2}],"group":"运动与表演"},{"key":"4","title":"舞台上的旋转","original":"她在台上跳舞。","category":"写动作","tags":"跳 舞台上的脚步 慢移 疾转 疾转 舞台上的旋转","variants":[{"method":"对比衬托","model":"她踮着脚尖向台前慢移。鼓点一紧，她【忽然疾转】，垂着的裙摆一下子铺成了圆。"},{"method":"分解动作","model":"她踏着鼓点起舞，【一抬腕，一甩袖，一回身】，长袖便绕到了身后。"},{"method":"巧用修辞","model":"鼓点忽然变得急促繁碎，她踮起脚尖飞快地旋转，裙子【撑成了一把伞】。"}],"group":"运动与表演"},{"key":"7","title":"台上打鼓","original":"他在台上打鼓。","category":"写动作","tags":"打 打鼓 重擂 轻掠 时疏时密 重擂轻掠 时疏时密 台上打鼓","variants":[{"method":"用词准确","model":"他双槌齐下，【重擂一声】，震得我胸口一颤。紧接着，【槌头轻掠鼓面】，像有一阵小雨落了下来。"},{"method":"对比衬托","model":"他敲出的鼓点时疏时密。刚才【两声之间还容得下我拍一下手】，这会儿两只手都跟不上了。"},{"method":"调动感官","model":"鼓槌在鼓心连击三下，又敲向鼓边。【咚咚咚，当当】，台下的脚尖也跟着打起拍子。"}],"group":"运动与表演"},{"key":"3","title":"小猫上窗台","original":"小猫跳上了窗台。","category":"写动作","tags":"跳 身子一下离地 一纵 一纵 小猫上窗台","variants":[{"method":"分解动作","model":"小猫伏低身子，【后腿一蹬，往上一纵】。窗帘晃了晃，它已经蹲在窗台上了。"},{"method":"巧用修辞","model":"白猫从我脚边弹起，像【一团雪球】飞上窗台。落稳了，才从那团白里竖起两只粉耳朵。"},{"method":"调动感官","model":"窗台上【扑的一声轻响】。我从书里抬起头，小猫已经在舔爪子了。"}],"group":"动物动作"},{"key":"cy062","title":"站 · 天鹅","original":"一只鸟站在岩石上。","category":"写动作","tags":"成语 成语原句 站 纹丝不动 贾志红","variants":[{"model":"这小精灵站在岩石上就像一只石鸟【纹丝不动】，只间或一转的眼珠显示它是活着的生命","slot":0,"direct":{"idiom":"纹丝不动"}}],"group":"动物动作","previousOriginal":"站 · 一只鸟站得有多稳"},{"key":"mp030","title":"鸟飞 · 红鱼歌","original":"两只麻雀落在横杆上，四处张望。","category":"写动作","tags":"成语 成语原句 名篇补选 鸟飞 探头探脑 葛安荣","variants":[{"model":"两只麻雀从我头顶上扑楞楞飞过，尖声惊叫一串，捉住廊顶杉木横条【探头探脑】，蹦蹦跳跳。","slot":0,"direct":{"idiom":"探头探脑"}}],"group":"动物动作","previousOriginal":"鸟飞 · 跟着麻雀多看一眼"},{"key":"cy124","title":"摇头 · 我与地坛","original":"蚂蚁摇了摇头，动了动触须。","category":"写动作","tags":"成语 成语原句 摇头 摇头晃脑 史铁生","variants":[{"model":"蚂蚁【摇头晃脑】捋着触须，猛然间想透了什么，转身疾行而去","slot":0,"direct":{"share":"M01","idiom":"摇头晃脑"}}],"group":"动物动作","previousOriginal":"摇头 · 蚂蚁像是想通了什么"},{"key":"cy003","title":"忙碌 · 在乡下","original":"水牛一直在忙。","category":"写动作","tags":"成语 成语原句 忙碌 慢条斯理 老舍","variants":[{"model":"水牛忙极了，却一点不慌，还是那么【慢条斯理】的，像有成竹在胸的样子。","slot":0,"direct":{"idiom":"慢条斯理"}}],"group":"动物动作","previousOriginal":"忙碌 · 忙，怎么还能慢条斯理"},{"key":"47","title":"和妈妈比个头","original":"我比妈妈高了。","category":"写外貌与神态","tags":"高 比一比个头 高出 半个头 高个子 长高 个子高 高出 和妈妈比个头","variants":[{"method":"对比衬托","model":"我和妈妈在镜子前并肩一站，竟比她【高出半个头】。她踮了踮脚，又把我脚上的拖鞋踢掉了。"},{"method":"放大细节","model":"照全家福，我照旧站到妈妈前面。摄影师探出头来，【“后面那位妈妈，只看得见头顶了！”】"},{"method":"含蓄表达","model":"妈妈又要替我扎马尾。梳子伸过头顶，她先踮了踮脚，我赶紧【屈了屈膝，蹲下半截身子】。"}],"group":"身形与衣着"},{"key":"46","title":"奶奶瘦了","original":"奶奶瘦了。","category":"写外貌与神态","tags":"瘦 用衣服写胖瘦 衣服空荡荡的 很瘦 瘦了 空荡荡 奶奶瘦了","variants":[{"method":"对比衬托","model":"还是去年那件褂子。奶奶一抬胳膊，衣服空荡荡的，【腰边竟能捏起一大把布】。"},{"method":"放大细节","model":"奶奶的两颊微微凹了下去，【镜腿和脸之间多了道空隙】。"},{"method":"调动感官","model":"过马路时我去牵奶奶的手。以前握在掌心里软绵绵的，如今【一节一节的指骨都摸得清】。"}],"group":"身形与衣着"},{"key":"45","title":"穿旧的外套","original":"爸爸的外套旧了。","category":"写外貌与神态","tags":"穿着 一件衣服穿了很久 袖口 磨洗得发白 衣服 穿 衣着 磨洗 穿旧的外套","variants":[{"method":"对比衬托","model":"爸爸抬手去够行李架，露出两只磨洗得【发白的袖口】。袖子往上一缩，里头还藏着【一圈深蓝】。"},{"method":"放大细节","model":"爸爸一屈胳膊，我看见肘部的补丁上【又摞了一小块补丁】，两圈针脚，一圈新，一圈旧。"},{"method":"调动感官","model":"我又把小手伸进爸爸的大衣兜。兜口那道布边【磨得软软的，起了一层细毛】，早已不扎手了。"}],"group":"身形与衣着"},{"key":"41","title":"妹妹低头时","original":"妹妹的头发垂了下来。","category":"写外貌与神态","tags":"头发 头发落下来 卷发 滚落下来 发型 白发 头发白 头发乱 滚落 垂下来的头发","variants":[{"method":"用词准确","model":"妹妹一低头，一绺卷发就【从帽檐下滚落下来】，在她鼻尖上弹了两弹。"},{"method":"调动感官","model":"妹妹凑过来看我画画，长发从肩头滑下来。我手背上【痒酥酥的】，一条直线画成了波浪。"},{"method":"巧用修辞","model":"妹妹低下头，两边的直发【像两幅小黑帘子】垂了下来。她从中间拨开一道缝，朝我扮了个鬼脸。"}],"group":"头发与面容"},{"key":"42","title":"妈妈扎头发","original":"妈妈把头发扎好了。","category":"写外貌与神态","tags":"头发 把头发扎起来 松松地挽 发型 白发 头发白 头发乱 挽 妈妈扎头发","variants":[{"method":"放大细节","model":"妈妈用花手帕把头发松松地挽在脑后。才包了几个饺子，【耳边就又垂下来一绺】。"},{"method":"分解动作","model":"妈妈仰起脸，十指从额前一路往后梳。【左手攥住发束，右手绕了三圈皮筋】，一条高马尾立了起来。"}],"group":"头发与面容"},{"key":"pick32","title":"头发 · 祝福","original":"五年没见，祥林嫂的头发全白了。","category":"写外貌与神态","tags":"头发 鲁迅","variants":[{"model":"五年前的【花白的头发，即今已经全白】，全不像四十上下的人","slot":0,"direct":{}}],"group":"头发与面容"},{"key":"49","title":"爷爷笑起来","original":"爷爷的皱纹很多。","category":"写外貌与神态","tags":"皱纹 笑起来的皱纹 眼角的皱纹 堆叠 长皱纹 苍老 老了 堆叠 笑起来的皱纹","variants":[{"method":"放大细节","model":"我说还想吃一碗，爷爷眼角的皱纹【一下子堆叠起来】，笑得眼睛只剩两条缝。"},{"method":"巧用修辞","model":"爷爷眼角的细纹随着笑意漾开，【像水面一圈圈小小的波纹】。"},{"method":"调动感官","model":"爷爷的手背爬满皱纹，我用指尖【沿着那些细密的纹路往前走】，走着走着，就被他一把握住了。"}],"group":"头发与面容"},{"key":"44","title":"一双好看的手","original":"他的手很好看。","category":"写外貌与神态","tags":"手 手指的样子 修长 骨节分明 手掌 双手 手指 手很粗 骨节分明 一双好看的手","variants":[{"method":"放大细节","model":"他把白棋子放在棋盘上。我看见他的指甲【沿着指尖修出五道干净的圆弧】，像刚刚描过。","slot":1},{"method":"调动感官","model":"他抬手试了试风。隔着白纱帘，我看见【五根修长的手指在晨光里张开】，指缝间透着一点金色。","slot":2}],"group":"手的样子"},{"key":"pick33","title":"手 · 故乡","original":"闰土的手比小时候粗糙多了。","category":"写外貌与神态","tags":"手 鲁迅","variants":[{"model":"那手也不是我所记得的红活圆实的手，却又粗又笨而且开裂，【像是松树皮了】。","slot":0,"direct":{}}],"group":"手的样子"},{"key":"43","title":"老师的手","original":"老师把手放在我的肩上。","category":"写外貌与神态","tags":"手 老师的手 纤细的手 沉甸甸地搁 手掌 双手 手指 手很粗 搁 落在肩上的手","variants":[{"method":"对比衬托","model":"“最后一棒，交给你了。”老师那只【纤细的手】，【沉甸甸地搁在我肩上】。"},{"method":"放大细节","model":"老师俯身看我的解法，手搭在我肩上。等他走开，深蓝的校服上【留下了几枚白白的指印】。"},{"method":"调动感官","model":"轮到我上场了。老师的手在我肩头轻轻按了按，【一股暖意透过薄薄的队服】。我慢慢松开了拳头。"}],"group":"手的样子"},{"key":"36","title":"眼睛一亮","original":"弟弟的眼睛亮了。","category":"写外貌与神态","tags":"眼睛亮 忽然认出什么 眼睛一亮 立刻 眼睛发亮 眼前一亮 眼睛一亮 忽然认出来","variants":[{"method":"分解动作","model":"一截红围巾刚从车门里露出来，弟弟【眼睛一亮，立刻扔下手里的玩具车】。“妈妈！”"},{"method":"放大细节","model":"小火车从黑洞里钻出来了。弟弟把脸凑到玻璃上，【两只瞳仁里各亮起一盏小车灯】。"}],"group":"眼神"},{"key":"30","title":"妈妈的一眼","original":"妈妈看了我一眼。","category":"写外貌与神态","tags":"看 责备的一眼 戳了一下 移开 看着 看见 看了 目光 眼神 望 戳 妈妈的一眼","variants":[{"method":"巧用修辞","model":"我忙把试卷往身后一藏。妈妈的目光【在我脸上戳了一下】，随即移开了。我却连耳根都热了。"},{"method":"放大细节","model":"“再看五分钟。”妈妈瞥了我一眼，目光【从我脸上移到墙上的钟】，又移回我脸上。我伸手关了电视。"},{"method":"含蓄表达","model":"隔着玻璃，我举起刚捡来的小猫。妈妈朝我看了一眼，【眼角弯了弯，伸手开了门】。"}],"group":"眼神"},{"key":"29","title":"车站找姐姐","original":"站台上，我望着姐姐坐的那节车厢。","category":"写外貌与神态","tags":"看 往人群里看 踮脚张望 细细端详 看着 看见 看了 目光 眼神 望 张望 端详 车站找姐姐","variants":[{"method":"用词准确","model":"我踮脚张望。车门口【每冒出一顶红帽子】，我就伸长脖子去看底下那张脸。"},{"method":"放大细节","model":"隔着车窗，我细细端详姐姐的脸。她剪短了头发，笑起来【左边还是有个浅浅的酒窝】。"},{"method":"对比衬托","model":"站台上的人一拨拨从我眼前过去。隔着晃动的人影，那节车厢的第三扇窗里，【姐姐一直冲我笑着】。"}],"group":"眼神","previousOriginal":"车站里，我朝姐姐所在的那节车厢看。"},{"key":"48","title":"看着他走远","original":"我看着他走远。","category":"写外貌与神态","tags":"背影 看着人走远 身影 缓缓消失在 身影 背 缓缓消失 背影渐远","variants":[{"method":"调动感官","model":"他推着车越走越远，身影缓缓消失在街角。过了好一会儿，【车轮的吱呀声才停】。"}],"group":"眼神"},{"key":"pick37","title":"背影 · 色盲","original":"他望着赵筠秋走远，直到看不见她。","category":"写外貌与神态","tags":"背影 茅盾","variants":[{"model":"他望着赵筠秋的苗条的背影在一家大商店的玻璃窗前移过，【终于隐没入】那比较暗些的街角","slot":0,"direct":{}}],"group":"眼神"},{"key":"37","title":"上课走神","original":"我上课发呆了。","category":"写外貌与神态","tags":"发呆 上课走神 回过神 发现 愣住 出神 发愣 回过神 上课走神","variants":[{"method":"含蓄表达","model":"我回过神来，发现全班都在看我。同桌悄悄把书推过来，【指尖在第三段开头点了两下】。"},{"method":"巧用修辞","model":"我听着听着就走了神，黑板上的【分数线变成了操场上的白线】。"},{"method":"放大细节","model":"我托着腮，盯着窗外那根晃动的树枝。等我低下头，笔尖底下的句号【已经长成了一颗黑豆】。"}],"group":"眼神"},{"key":"31","title":"忍不住的笑","original":"她笑了。","category":"写外貌与神态","tags":"笑 忍不住笑 抿不住 上扬的嘴角 一想起来 又笑了 笑了 微笑 笑容 笑起来 抿不住 又笑了 忍不住的笑","variants":[{"method":"放大细节","model":"老师念到她的名字。她低头假装找笔，怎么也【抿不住上扬的嘴角】。"},{"method":"分解动作","model":"她好容易才止住笑，端起水杯。一想起来，又笑了，【只好把杯子放回桌上】。"},{"method":"巧用修辞","model":"她一眼就认出了画上的我，会心的微笑【从嘴角一直漾到眉梢】。"}],"group":"笑与泪"},{"key":"cy098","title":"笑 · 童年的秘密","original":"妈妈笑着笑着就哭了。","category":"写外貌与神态","tags":"成语 成语原句 笑 前仰后合 张明舟","variants":[{"model":"妈妈笑得【前仰后合】，但笑着笑着就流出了眼泪，愧疚于当年没能煮个鸡蛋给孩子们吃。","slot":0,"direct":{"idiom":"前仰后合"}}],"group":"笑与泪","previousOriginal":"笑 · 母亲从大笑到落泪"},{"key":"32","title":"眼泪落下来","original":"她哭了。","category":"写外貌与神态","tags":"哭 眼泪落下来 眼泪在眼眶里打转 滚了出来 洇到 哭了 哭泣 眼泪 流泪 打转 洇 眼泪落下来","variants":[{"method":"放大细节","model":"她仰着脸，【眼泪在眼眶里打转】。她使劲眨了两下，硬是把那句“没事”说完了。"},{"method":"用词准确","model":"她低着头，把袖口抵在眼下。两滴眼泪滚了出来，【洇到浅蓝的袖口上】，那一小块蓝慢慢深了。"},{"method":"调动感官","model":"她还想说“我没哭”，一声不争气的哽咽却【把最后一个字截住了】。"}],"group":"笑与泪"},{"key":"pick24","title":"哭 · 天龙八部","original":"钟夫人低着头哭了。","category":"写外貌与神态","tags":"哭 金庸","variants":[{"model":"钟夫人垂头不语，泪珠儿扑簌簌地【掉在衣襟上】。","slot":0,"direct":{}}],"group":"笑与泪"},{"key":"33","title":"不好意思时","original":"我的脸红了。","category":"写外貌与神态","tags":"脸红 不好意思 通红的脸 红了脸 脸发热 通红 脸一下子红了","variants":[{"method":"放大细节","model":"我刚把陌生人喊成了爸爸。电梯门一合，正好【映出我通红的脸】。"},{"method":"调动感官","model":"老师当着全班夸我字写得好。我低下头，【脸上一阵发烫】，笔尖在纸上点出了一个小黑点。"},{"method":"含蓄表达","model":"“你脸怎么跟红领巾一个颜色了？”同桌小声问。我赶忙【把两只手贴在脸上】。"}],"group":"表情与反应"},{"key":"34","title":"遇到难题","original":"她皱起了眉头。","category":"写外貌与神态","tags":"皱眉 遇到难题 眉毛 皱起眉头 眉头 负号 算式","variants":[{"method":"分解动作","model":"她的两道眉毛挤到了一处。笔尖忽然停在一个负号上。【添了一竖，眉头也跟着舒展开了】。","slot":2}],"group":"表情与反应"},{"key":"35","title":"无声的反对","original":"妈妈不太同意。","category":"写外貌与神态","tags":"皱眉 没说出口的反对 皱了皱眉 已经 眉毛 皱起眉头 皱了皱眉 无声的反对","variants":[{"method":"含蓄表达","model":"我把第三罐可乐摆上柜台。妈妈皱了皱眉，我已经乖乖把它【放回了冷柜】。"},{"method":"放大细节","model":"“周末再加两门课吧。”妈妈的眉心微微一紧。那支笔【在家长签名栏里点了个点】，迟迟没往下写。"},{"method":"对比衬托","model":"我刚举起新球鞋，妈妈还笑着点头。翻过价签，她【眉梢一挑，把鞋盒轻轻合上了】。"}],"group":"表情与反应"},{"key":"39","title":"答应请求","original":"她点了点头。","category":"写外貌与神态","tags":"点头 答应了请求 点点头 便去 点头 嘴角浮现 答应 点点头 便去 嘴角浮现 点头答应","variants":[{"method":"分解动作","model":"“去车站接爸爸吧？”她点点头，便去拿伞。走到门口，【又折回来多拿了一把】。"},{"method":"放大细节","model":"我小声问能不能再弹一遍。她微微点头，【嘴角浮现出笑意】，手还搭在翻开的琴谱上。"}],"group":"表情与反应"},{"key":"40","title":"拒绝或阻止","original":"她摇了摇头。","category":"写外貌与神态","tags":"摇头 着急地阻止 连连摇头 摇了摇头 连连摇头 摇头阻止","variants":[{"method":"用词准确","model":"“别动！”她【连连摇头】，伸出胳膊挡住我，“台阶上那层亮的，是冰。”"},{"method":"放大细节","model":"我以为她准会答应。她却摇了摇头，轻得【耳边的碎发只晃了一下】。"},{"method":"分解动作","model":"她摇着头【摆了摆手】，【把递来的钱又推了回去】。"}],"group":"表情与反应"},{"key":"38","title":"做错事以后","original":"我低下了头。","category":"写外貌与神态","tags":"低头 做错了事 垂下头 指尖 低下头 垂下头 做错事以后","variants":[{"method":"放大细节","model":"我垂下头，指尖还沾着蓝墨水。白桌布上，从大到小，整整齐齐印着【五个蓝指印】。"},{"method":"调动感官","model":"“谁把球踢出操场的？”我把头低了下去。谁也没说话，只有我的鞋尖【一下一下蹭着地上的白线】。","slot":2}],"group":"表情与反应","previousOriginal":"我低下头。"},{"key":"mp022","title":"沉着 · 我的家乡","original":"大家都很激动，打鱼人却很平静。","category":"写外貌与神态","tags":"成语 成语原句 名篇补选 沉着 不动声色 汪曾祺","variants":[{"model":"看打鱼的、看鱼鹰的，都很兴奋激动，倒是打鱼人显得十分冷静，【不动声色】。","slot":0,"direct":{"idiom":"不动声色"}}],"group":"表情与反应","previousOriginal":"沉着 · 看热闹的人和打鱼的人"},{"key":"51","title":"隔着人群喊人","original":"我大声喊他。","category":"写人物交流","tags":"喊 隔着人群喊 扯起嗓子 叫 大喊 喊叫 大声喊 扯起嗓子 隔着人群喊人","variants":[{"method":"分解动作","model":"我把双手拢在嘴边，扯起嗓子喊他的名字。隔着半个操场，【连他前排的同学都回了头】。"},{"method":"调动感官","model":"“王小川！”一辆大巴轰隆隆开过去，前两个字都淹没了。只剩我【拖长的那声“川”】，倒真把他叫住了。"}],"group":"呼喊与请求"},{"key":"50","title":"想留妈妈一会儿","original":"我想让妈妈再坐一会儿。","category":"写人物交流","tags":"说 想把人留下 央求着 嗫嚅半天 说话 说了 讲 告诉 说道 央求 嗫嚅 想留妈妈一会儿","variants":[{"method":"放大细节","model":"“再坐一会儿吧。【等这瓶水滴完，就一小会儿】。”我拉住妈妈的衣角，小声央求着。"},{"method":"用词准确","model":"妈妈明早还要上班。“妈，【你能不能……再坐一会儿】？”我嗫嚅半天，总算问出了口。"},{"method":"含蓄表达","model":"妈妈刚合上书，我就按住书角。“妈，这只小狐狸后来呢？”【那一页我早就能背了】。"}],"group":"呼喊与请求","previousOriginal":"我说想让妈妈再坐一会儿。"},{"key":"53","title":"受伤以后","original":"妈妈问我疼不疼。","category":"写人物交流","tags":"问 受伤后急着问 连声问 不疼吧 问道 提问 询问 连声问 受伤后的问话","variants":[{"method":"放大细节","model":"“【不疼吧？不疼吧？】”妈妈托起我擦破皮的手，连声问。我还没开口，她先轻轻吹了起来。"},{"method":"对比衬托","model":"“就擦破一点皮，疼不疼呀？”妈妈冲我笑笑。她手里的棉签【在瓶口碰了两下才伸进去】。"},{"method":"分解动作","model":"妈妈蹲到我面前，先指了指膝盖。“这里疼吗？”我摇摇头。她又【把手移到脚踝旁边】。“那这儿呢？”"}],"group":"提问与回答"},{"key":"52","title":"还想知道缘由","original":"我又问了爷爷一个问题。","category":"写人物交流","tags":"问 还想弄清原因 又追问 为什么 问道 提问 询问 追问 追问缘由","variants":[{"method":"用词准确","model":"“这几棵白菜得留着。”爷爷把锄头挪开了。“【为什么偏偏留这几棵】？”我又追问。他拨开菜叶，露出中间一小簇花苞。"},{"method":"对比衬托","model":"“给树穿件棉衣，过冬呀。”我跑到另一棵树下，摸摸光溜溜的树干。“爷爷，【那这棵怎么不怕冷呢】？”"},{"method":"放大细节","model":"“它们要回家喽。”爷爷仰头看着那群燕子。“【回家？】”我指指屋檐下的泥窝，“那这儿算什么呢？”"}],"group":"提问与回答","previousOriginal":"我又问了爷爷。"},{"key":"54","title":"爷爷的办法","original":"爷爷让我自己找答案。","category":"写人物交流","tags":"回答 不直接说答案 没直接回答 弯下腰 答 回应 答道 没直接回答 爷爷怎样回答","variants":[{"method":"含蓄表达","model":"“蚂蚁搬到哪儿去了？”爷爷没直接回答，弯下腰拨开落叶。【一粒白米正一摇一摆地往树根底下走】。"},{"method":"巧用修辞","model":"“好好的苗，为什么要拔掉几棵？”爷爷往我这条小板凳上一挤。“【咱俩再加上你弟弟，还坐得下吗】？”"},{"method":"分解动作","model":"“风往哪儿吹？”爷爷挑了片干叶，放到我掌心。“【举高点。好，松手。】”叶子打着旋儿，朝东边的菜地飞去。"}],"group":"提问与回答","previousOriginal":"爷爷回答了我的问题。"},{"key":"55","title":"悄悄给个暗号","original":"我悄悄提醒了同桌。","category":"写人物交流","tags":"提醒 不方便出声 立刻会意 使了个眼色 提示 叮嘱 会意 使眼色 悄悄提醒同桌","variants":[{"method":"分解动作","model":"生日歌唱到最后一句，我轻轻【碰了碰同桌】。他立刻会意，悄悄走到门边，【按灭了教室里的灯】。烛光一下子亮了起来。"},{"method":"放大细节","model":"隔着两排人，我【朝门口努努嘴】，给同桌使了个眼色。他马上把藏在背后的花束捧了出来。"},{"method":"含蓄表达","model":"同桌正要把报名表交上去。我在便签上写下【“看背面”】，顺着桌沿推过去。他一翻，赶忙又拔开笔帽。"}],"group":"提醒与关心","previousOriginal":"我提醒了同桌。"},{"key":"56","title":"奶奶哄我","original":"奶奶安慰我。","category":"写人物交流","tags":"安慰 有人哭了 反复念叨 不怕，不怕 搂住 肩 安抚 劝我 念叨 搂住 奶奶安慰我","variants":[{"method":"对比衬托","model":"“不怕，不怕。”奶奶把我搂在怀里，嘴里反复念叨着。【我早就不哭了，她还在轻轻拍我的背】。"},{"method":"分解动作","model":"奶奶搂住我的肩，把干净手帕塞到我手里，又转过身去，【替我挡住过道上来来往往的人】。"},{"method":"调动感官","model":"奶奶坐在我身旁，【一下一下轻抚】我的头，直到我的呼吸也跟着慢下来。"}],"group":"提醒与关心"},{"key":"57","title":"学骑自行车","original":"爸爸鼓励我学骑车。","category":"写人物交流","tags":"鼓励 陪人迈出第一步 我就跟在你后面 加油 鼓舞 跟在后面 学骑车时的鼓励","variants":[{"method":"调动感官","model":"“往前看，我就跟在你后面。”我蹬了两下，车子歪歪扭扭的。身后的脚步也跟着我，【忽左忽右】。"},{"method":"放大细节","model":"“上回到第一棵树，这回呢？”爸爸朝身后一指。我回头一数，【有五棵了】。“再往前试一棵？”"},{"method":"对比衬托","model":"“别盯着车轮。”爸爸赶上来，指着前方。“【看见那扇红门了吗？咱们去敲敲门。】”我一抬头，车把竟稳了。"}],"group":"提醒与关心"},{"key":"r327s06","title":"病床边的安慰","original":"他嘴上埋怨，心里却惦记着她。","category":"写人物交流","tags":"话到了嘴边 生病陪护 父母 埋怨 关心 纸巾 语言 动作 对比  安慰 病床边的安慰 韩银梅","variants":[{"model":"往她手里【塞纸巾】：【没事干了你这是】……看看你那点出息","direct":{"share":"R327S06","student":false}}],"group":"提醒与关心"},{"key":"59","title":"喊哑了嗓子","original":"他的声音哑了。","category":"写人物交流","tags":"声音哑 嗓子喊哑了 声音沙哑 字字清晰 沙哑 嗓子哑 沙哑 喊哑了嗓子","variants":[{"method":"对比衬托","model":"点到最后一排，他的【声音沙哑，却仍然字字清晰】。念到我的姓，他还特意停了停。"},{"method":"放大细节","model":"他在场边喊得嗓音嘶哑，最后一声“加油”【只喊出了个“加”字】。"},{"method":"巧用修辞","model":"喊了一下午，他凑过来问我比分。几个字从嗓子眼儿里磨出来，【像砂纸蹭过木板】，又干又涩。"}],"group":"声音与沉默"},{"key":"60","title":"刚醒时的问候","original":"爸爸刚醒，嗓子有点哑。","category":"写人物交流","tags":"声音哑 刚睡醒的第一声 刚睡醒 沙哑 沙哑 嗓子哑 沙哑 刚醒时的问候","variants":[{"method":"对比衬托","model":"爸爸刚睡醒，第一声“喂”还有些沙哑。他清了清嗓子，换了只手接电话，【第二声就亮起来了】。"},{"method":"放大细节","model":"“爸，起床了！”枕头里传来低哑的一声“嗯……”，那个尾音【越拖越轻，竟又接上了鼾声】。","slot":2}],"group":"声音与沉默"},{"key":"58","title":"话到了嘴边","original":"她没说话。","category":"写人物交流","tags":"没说话 话到了嘴边 嘴唇颤动着 却未发一言 不说话 沉默 没理我 颤动 话到了嘴边","variants":[{"method":"放大细节","model":"轮到她给毕业照背面签名。她【嘴唇颤动着】，却未发一言，只在我的名字旁边画了个笑脸。"},{"method":"含蓄表达","model":"“明天你还来吗？”她低头削着铅笔。【笔尖已经够细了，刀片还在往下刮】。"}],"group":"声音与沉默"},{"key":"69","title":"交报名表","original":"我犹豫了。","category":"写心情","tags":"报名 迟疑 选择 犹豫 不敢 决定 拿不定主意 纠结 犹豫 迟迟拿不定主意","variants":[{"method":"分解动作","model":"老师已经接住了报名表的那一头，【我这头还捏着】。纸在我们中间微微拱了起来。"},{"method":"用词准确","model":"我拿着报名表，在办公室门口【徘徊】。第三次经过那扇小窗时，老师从里面替我把门打开了。"},{"method":"对比衬托","model":"报名表上只差一个签名了。【万一上台忘词呢？】我扣上了笔帽。【可要是连试都没试呢？】我又把笔帽拔了下来。"}],"group":"犹豫与紧张"},{"key":"64","title":"怕被点到","original":"我不敢上台。","category":"写心情","tags":"举手 上课 提问 上台 胆小 被叫 逃避 害怕 怕被点到","variants":[{"method":"对比衬托","model":"“谁愿意上台讲这道题？”前排的手【一只比一只举得高】，我的脑袋却【越埋越低】。"},{"method":"分解动作","model":"老师的目光从窗边一路移过来。我【竖起课本，往下缩了缩】，从书边偷偷露出一只眼睛。"},{"method":"含蓄表达","model":"又要叫人上台了。老师的手指在点名册上慢慢往下移。往下，再往下一格，【下一格就不是我了】。"}],"group":"犹豫与紧张"},{"key":"speech","title":"上台发言","original":"轮到我上台发言了，我很紧张。","category":"写心情","tags":"上台 演讲 讲话 演说 讲稿 发言 怯场 紧张 ","variants":[{"method":"放大细节","model":"我在讲台上摊开稿子，才发现右下角【被我攥成了一小团】。"},{"method":"调动感官","model":"我凑近话筒，又退了半步。心跳这么响，会不会【连最后一排都听得见】？"}],"group":"犹豫与紧张"},{"key":"61","title":"等待发令","original":"比赛前，我很紧张。","category":"写心情","tags":"运动会 跑步 赛跑 起跑 比赛 发令 枪声 紧张 等待比赛开始","variants":[{"method":"放大细节","model":"我低头盯着起跑线。鞋带明明系紧了，垂下来的【那一小截却还在微微发颤】。"},{"method":"调动感官","model":"“各就各位！”看台上静了。我这才听见自己【喘得又急又响】。奇怪，我还一步都没跑呢。"},{"method":"含蓄表达","model":"我蹲下身，指尖撑在白线后面。等枪响，等枪响。旁边有人咳了一声，【我差点就冲了出去】。"}],"group":"犹豫与紧张"},{"key":"mp020","title":"紧张 · 百合花","original":"他很紧张，不知该站还是该坐。","category":"写心情","tags":"成语 成语原句 名篇补选 紧张 局促不安 茹志鹃","variants":[{"model":"【局促不安】，掉过脸去不好，不掉过去又不行，想站起来又不好意思。","slot":0,"direct":{"idiom":"局促不安"}}],"group":"犹豫与紧张","previousOriginal":"紧张 · 把几个都不合适的动作排在一起"},{"key":"r327s03","title":"演讲前的倒计时","original":"比赛快到了，演讲稿却还没写完。","category":"写心情","tags":"演讲比赛 上台发言 备稿 拖延 倒计时 对比衬托 紧迫 赛前准备  紧张 演讲前的倒计时 初一习作","variants":[{"model":"直到赛前【第七天】，我的演讲稿还停留在文档【第三行】。","direct":{"share":"R327S03","student":true}}],"group":"着急与盼望"},{"key":"65","title":"赶着剪窗花","original":"我急着把窗花剪好。","category":"写心情","tags":"手工 剪纸 剪窗花 赶时间 下课 失误 慌 着急 越急越出错","variants":[{"method":"放大细节","model":"离下课只剩两分钟了。我接连剪断了两张窗花的花梗。剪到第三张，剪刀尖【又冲着那根细细的花梗去了】。"},{"method":"调动感官","model":"同桌已经把窗花贴上了玻璃。我赶紧转动手里的红纸，纸却【黏在了汗湿的指肚上】，怎么也转不动。"},{"method":"对比衬托","model":"身旁的剪刀咔嚓咔嚓，忽然停了。“老师，我剪完了！”我低头一看，自己的窗花【才剪出半个花瓣】。"}],"group":"着急与盼望"},{"key":"66","title":"起身开门","original":"我急忙去开门。","category":"写心情","tags":"开门 回家 等爸爸 急切 匆忙 赶忙 着急 急着去开门","variants":[{"method":"用词准确","model":"门外传来爸爸熟悉的咳嗽声。我从椅子上【蹿】起来，两步就到了门口。"},{"method":"含蓄表达","model":"门响了。我猛地起身，带翻了椅子，顾不上扶就冲去开门。爸爸第二下还没敲，手【正举在半空】。"},{"method":"分解动作","model":"“是我。”我【扔下笔，推开椅子】，趿拉着一只拖鞋跑去开门。另一只还在书桌底下。"}],"group":"着急与盼望"},{"key":"67","title":"等着放假","original":"我天天盼着放假。","category":"写心情","tags":"期待 放假 等待 过年 倒计时 假期 盼望 等着放假","variants":[{"method":"放大细节","model":"离放假还有几个星期？还剩几天？到了最后一个星期五，我掰着指头，开始数【还剩几节课】。"},{"method":"含蓄表达","model":"每天放学，我都要在日历上划去一天。离放假还有三天，我没忍住，【把明天也划掉了】。"},{"method":"巧用修辞","model":"再上一节课就放假了。我抬头看了三回，墙上那根分针【像背着全班的书包】，才挪了那么一小格。"}],"group":"着急与盼望"},{"key":"71","title":"守在病床边","original":"妈妈很担心我。","category":"写心情","tags":"生病 发烧 母亲 牵挂 担忧 照顾 担心 担心 守着生病的人","variants":[{"method":"放大细节","model":"夜里我醒了三回。每回刚翻个身，妈妈的手背【就贴上了我的额头】，凉凉的。"},{"method":"对比衬托","model":"“我也睡了，你安心睡吧。”我闭上眼睛。过了好久，我把眼睛悄悄睁开一条缝，【她还坐在原处】，手里捏着那支体温计。"},{"method":"调动感官","model":"我发着烧，迷迷糊糊听见走廊的地板又吱呀一声。到了我门口，脚步就轻了。刚过一会儿，【那块地板又响了】。"}],"group":"担心与放松"},{"key":"73","title":"等到我回家","original":"妈妈松了口气。","category":"写心情","tags":"放心 释然 松口气 放下心 回家 母亲 松了口气 终于放心了","variants":[{"method":"调动感官","model":"“妈，是我。”隔着那扇薄薄的纱门，我先听见她【长长地呼出一口气】，接着才是门闩滑开的声音。"},{"method":"放大细节","model":"“回来就好。”妈妈低头解开鞋带，把左脚上的运动鞋换回拖鞋。我这才看见，【她右脚上一直穿着拖鞋】。"},{"method":"对比衬托","model":"电话里，妈妈一口气问了三遍“到哪儿了”。等我推开家门，她把手机搁下，【慢悠悠地说了句“洗手，吃饭”】。"}],"group":"担心与放松"},{"key":"89","title":"人群中听琴","original":"四周很吵，我却静下来了。","category":"写心情","tags":"平静 安静 静下来 听入迷 听琴 琴声 车站 嘈杂 入神 安静 人群里听入了神","variants":[{"method":"调动感官","model":"广播还在报站，身旁的小孩还在哭。姐姐把一只耳机递给我。过了一会儿，我耳朵里【只剩下她在家录的那支钢琴曲】。"},{"method":"放大细节","model":"车又晚点了，我的手指在箱子上敲个不停。耳机里响起姐姐弹的曲子。不知从哪一小节起，我也【跟着琴声，慢慢地敲，一下，一下】。"},{"method":"巧用修辞","model":"耳机里的琴声响了起来。候车厅里，行李车照样来来往往，广播声却像【隔着一扇慢慢合上的窗】，一点点远了。"}],"group":"担心与放松"},{"key":"62","title":"听到好消息","original":"妹妹听了很高兴。","category":"写心情","tags":"开心 高兴 喜悦 兴奋 快乐 惊喜 爸爸回家 高兴 听到一个好消息","variants":[{"method":"分解动作","model":"“爸爸今晚就回来。”妹妹【愣了愣，掰着指头数了数】，忽然拍着手跳起来。“比说好的早了三天！”"},{"method":"对比衬托","model":"一听说爸爸就要到家，妹妹一会儿坐下，一会儿又跑到窗边。刚才还舍不得放下的漫画书，【半天没翻过一页】。"},{"method":"含蓄表达","model":"“爸爸今晚回来吃饭！”妹妹踮起脚，多拿了一副碗筷。“爸爸坐这儿。”她指指身旁，又把小板凳【往自己这边挪了挪】。"}],"group":"高兴与感动"},{"key":"cy188","title":"高兴 · 秋天的怀念","original":"母亲听了我的回答，特别高兴。","category":"写心情","tags":"成语 成语原句 高兴 喜出望外 史铁生","variants":[{"model":"我的回答已经让她【喜出望外】了。“好吧，就明天。”我说。她高兴得一会儿坐下，一会儿站起","slot":0,"direct":{"idiom":"喜出望外"}}],"group":"高兴与感动","previousOriginal":"高兴 · 还没答应，母亲就先高兴了"},{"key":"pick49","title":"高兴 · 羊舍一夕","original":"过路的人看了，心里也很高兴。","category":"写心情","tags":"高兴 汪曾祺","variants":[{"model":"眼睛里也不由得漾出笑意，【觉得天色也明朗，风吹得也舒服】。","slot":0,"direct":{}}],"group":"高兴与感动"},{"key":"72","title":"接过队服","original":"我感动得快哭了。","category":"写心情","tags":"感动 教练 比赛 受伤 队服 鼓励 想哭 落泪 感动 听到鼓励","variants":[{"method":"对比衬托","model":"我扭伤了脚，没能上场。决赛结束，教练把队服递给我。“明年，咱们接着练。”我【冲他笑了笑】，眼前的号码【却模糊了】。"},{"method":"调动感官","model":"“明年还给你留着这个号。”教练把队服塞进我手里。我张了张嘴，【嗓子眼儿一阵发紧】，只好连着点了好几下头。"},{"method":"含蓄表达","model":"“明年，你还是咱们的七号。”我赶紧把队服往头上套。脑袋钻进去了，【却在里面多待了几秒】，直到把眼角蹭干。"}],"group":"高兴与感动"},{"key":"68","title":"饭桌上的一句话","original":"爸爸很生气。","category":"写心情","tags":"生气 愤怒 恼火 父亲 饭桌 顶嘴 发火 生气 爸爸生气了","variants":[{"method":"放大细节","model":"“不用你管！”我话音刚落，爸爸的筷子在我碗边停了停。那块已经挑净了刺的鱼，【又落回他自己的碗里】。"},{"method":"用词准确","model":"“不用你管！”爸爸的脸色一下子【沉】了下来。他搁下筷子，盯着我。“把刚才的话再说一遍。”"},{"method":"借景传情","model":"“不用你管！”爸爸啪地撂下筷子。刚才还在说笑的一桌人，谁也没再出声。【只有那锅汤还在咕嘟咕嘟地冒泡】。"}],"group":"生气、后悔与难过"},{"key":"70","title":"看见错题","original":"我很后悔。","category":"写心情","tags":"后悔 懊悔 考试 检查 错题 成绩 粗心 自责 遗憾 后悔 认出自己犯过的错","variants":[{"method":"对比衬托","model":"一行算式，我竟抄错了两个数。“检查多浪费时间啊。”耳边又响起我昨晚的声音，连那个【拖得长长的“啊”字】都听得清清楚楚。"},{"method":"放大细节","model":"我把试卷凑到眼前。少了一个负号。我用指甲在本该写负号的地方【轻轻划了一道，又划了一道】。交卷前，多看一眼就好了。"},{"method":"含蓄表达","model":"要是能回到收卷前的那一分钟，我一定把伸出去的卷子抽回来。【不用一分钟，十秒就够了】。我只想再看一眼第二行。"}],"group":"生气、后悔与难过"},{"key":"63","title":"除夕想外婆","original":"我很想念外婆，心里很难过。","category":"写心情","tags":"难过 伤心 想念 外婆 除夕 年夜饭 失落 怀念 思念 难过 热闹里少了一个人","variants":[{"method":"对比衬托","model":"除夕，厨房里挤得转不开身。我端着一盘饺子，侧着身子往外挪。灶台旁边，【外婆那张小竹凳却空着】。"},{"method":"含蓄表达","model":"头一盘饺子出了锅。“外婆，趁热……”我端着盘子转过身，【把后半句话咽了回去】。这是外婆走后的第一个除夕。"},{"method":"调动感官","model":"热腾腾的饺子一端上桌，醋碟里的蒜香就扑了过来。我照旧把碟子往左边外婆常坐的位置推了推，【这回没人伸筷子来蘸了】。"}],"group":"生气、后悔与难过"},{"key":"76","title":"天刚蒙蒙亮","original":"天亮了。","category":"写景物与场面","tags":"天亮 天刚蒙蒙亮 泛起了鱼肚白 天刚亮 清晨 早晨 日出 鱼肚白 清晨天色 鲁迅","variants":[{"method":"用词准确","model":"东边的【屋脊上方泛起了鱼肚白】。我终于能分清电线上那一排小黑点，原来是麻雀。"},{"method":"放大细节","model":"天色渐白，窗帘后隐隐地透进清光，书架上【那排烫金的小字最先亮了】。"},{"method":"调动感官","model":"一声鸡鸣报晓，【由前院传到后院】，又从后院传到河对岸。"},{"method":"由远及近","model":"东方已经发白；不一会，【窗缝里透进】了银白色的曙光。","slot":3,"direct":{},"methodAlias":"从天边写到窗缝"}],"group":"天色与阳光"},{"key":"78","title":"从后窗照进来","original":"阳光照在我身上。","category":"写景物与场面","tags":"阳光 阳光照进教室 笼罩了我的上半身 太阳 光 晒 夕阳 笼罩 后窗的阳光","variants":[{"method":"对比衬托","model":"阳光从后窗照进来，笼罩了我的上半身。【后背晒得暖烘烘的】，课桌底下，【两只脚却还在偷偷互相取暖】。"},{"method":"放大细节","model":"阳光穿过树叶落在我的手背上，我一握拳，【那小块光也皱了】。"},{"method":"借景传情","model":"教室里只剩我一个人。后窗漏进来的一条阳光，从我的袖口挪到手背，【陪我写完了最后一行】。"}],"group":"天色与阳光"},{"key":"pick64","title":"阳光 · 根鸟","original":"阳光照在鹰的背上。","category":"写景物与场面","tags":"阳光 曹文轩","variants":[{"model":"阳光洒在它的背上，使它【镶了一道耀眼而高贵的金边】。","slot":0,"direct":{}}],"group":"天色与阳光"},{"key":"r328g03","title":"光和影捉迷藏","original":"阳光移过来，阴影也挪了地方。","tags":"阴影 光影 影子 暗处 阳光 冬日 写生 画画 树影 树干 拟人 捉迷藏 光影对读 画光和影 学画画  冯骥才","variants":[{"model":"阳光【照到哪里】，它就【立刻躲到】光的背后。","direct":{"share":"R328G03","student":false}}],"practice":true,"category":"写景物与场面","group":"天色与阳光"},{"key":"77","title":"操场的傍晚","original":"天渐渐黑了。","category":"写景物与场面","tags":"天黑 傍晚的操场 一寸一寸地沉 暮色漫过 次第亮起 天黑了 傍晚 黄昏 日落 沉 次第亮起 操场的傍晚","variants":[{"method":"放大细节","model":"太阳一寸一寸地沉到看台后面。跑道上的影子越拖越长，【先盖住了第一道】，接着是第二道、第三道。"},{"method":"用词准确","model":"暮色漫过操场，跑道边的灯【次第亮起】。从跳远的沙坑到校门，像有人一路走过去，挨个儿按了开关。"},{"method":"对比衬托","model":"开球时，我还看得清守门员脸上的汗。踢到最后，【只剩一团白色】在球门前移来移去。"}],"group":"天色与阳光"},{"key":"79","title":"照进院子里","original":"月光照下来。","category":"写景物与场面","tags":"月光 月光落下 静静地泻在 镶上一道银边 月亮 月色 夜晚 泻 镶 月光落下来","variants":[{"method":"巧用修辞","model":"月光静静地【泻在院子里，漫过青石板】，漫上台阶，一直铺到我的脚边。"},{"method":"用词准确","model":"月光给对面的屋脊【镶上一道银边】。一只猫走过去，那道银边就缺了一小截。"},{"method":"放大细节","model":"月光从窗帘的针脚里微微地渗进来，在枕上缀了【一排细小的亮点】。"}],"group":"月色与灯火"},{"key":"pick73","title":"香 · 社戏","original":"月色朦胧，船上能闻到豆麦和水草的清香。","category":"写景物与场面","tags":"香 鲁迅","variants":[{"model":"两岸的豆麦和河底的水草所发散出来的清香，夹杂在【水气】中扑面的吹来；月色便朦胧在这【水气】里。","slot":0,"direct":{}}],"group":"月色与灯火","previousOriginal":"坐在船上，能闻到豆麦和水草的清香，月色有些朦胧。"},{"key":"mp034","title":"星空 · 谁能让我带走星空","original":"家乡的夜空中有很多星星。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 星空 花团锦簇 迟子建","variants":[{"model":"故乡的星空显得很低，星星仿佛枝头的花朵，唾手可得。这样的星空，也就给人【花团锦簇】的感觉。","slot":0,"direct":{"share":"M44","idiom":"花团锦簇"}}],"group":"月色与灯火","previousOriginal":"星空 · 先让星星像花，再写满天繁星"},{"key":"80","title":"夜灯一闪","original":"夜里，灯亮了一下。","category":"写景物与场面","tags":"天黑 暗处亮起一点光 夜色 颤动了一下 天黑了 傍晚 黄昏 日落 颤动 夜灯一闪","variants":[{"method":"对比衬托","model":"一辆车从巷口转过去，树下的夜色颤动了一下。墙上那些细碎的叶影【刚露面，又不见了】。"},{"method":"放大细节","model":"巷口车灯一闪，蓝底白字的路牌亮了。我【才读出一个“柳”字】，后面两个字又落回黑里。"},{"method":"借景传情","model":"对楼三层的窗子亮了一下。我刚把手举到窗前，灯又熄了。【玻璃上只剩我举着的手】。"}],"group":"月色与灯火"},{"key":"r328g02","title":"山脚的两簇灯火","original":"夜里，山脚下有两处灯光。","tags":"灯火 灯光 夜景 天黑 夜晚 雪山 山脚 夜色 万家灯火 爬山 比喻 想象 大小 远景 远眺 光影对读 下山时的灯火  迟子建","variants":[{"model":"【白象般的雪山】脚下挂着的【金色铃铛】","direct":{"share":"R328G02","student":false}}],"practice":true,"category":"写景物与场面","group":"月色与灯火"},{"key":"74","title":"花丛与衣角","original":"起风了。","category":"写景物与场面","tags":"风 风吹起来了 微风过处 起伏 兜 满满的风 往后拽 吹 风吹 风大 刮风 微风 起伏 兜 风吹起来了","variants":[{"method":"放大细节","model":"微风过处，花丛轻轻起伏。刚才还藏在花底下的那只【白蝴蝶，一下子露了出来】。"},{"method":"用词准确","model":"下桥时，敞开的校服【兜着满满的风】，一个劲儿把我往后拽。我赶紧把拉链拉到了下巴。"},{"method":"巧用修辞","model":"夜里，窗前的树叶沙沙作响，【像有人举着一本书】，一页一页翻给我听。"}],"group":"天气变化"},{"key":"75","title":"从窗边看雨","original":"窗外下着雨。","category":"写景物与场面","tags":"雨 从窗边看雨 水珠 影影绰绰 下雨 雨点 雨大 小雨 雨停了 大雨 影影绰绰 从窗边看雨","variants":[{"method":"对比衬托","model":"对岸的柳树影影绰绰，【枝条已经分不清了】。偶尔一把红伞从树下经过，【倒看得分外清楚】。","slot":1},{"method":"调动感官","model":"窗外【淅淅沥沥】的小雨下了整夜，清早，【檐下的瓦盆已经满了】。","slot":2}],"group":"天气变化"},{"key":"r327s02","title":"树下听雨","original":"秋雨顺着树叶落了下来。","category":"写景物与场面","tags":"从窗边看雨 雨中撑伞 叶片 连续动作 落雨 放大细节 伞面  雨 树下听雨 刘庆邦","variants":[{"model":"雨水【积得多了】，叶片【托不住】，就【一层一层】传递下来","direct":{"share":"R327S02","student":false}}],"group":"天气变化","previousOriginal":"秋雨怎样穿过树叶落到伞上？"},{"key":"cy249","title":"雨 · 暴雨下的马群","original":"雨下得很大。","category":"写景物与场面","tags":"成语 成语原句 雨 倾盆大雨 周涛","variants":[{"model":"说【倾盆大雨】，盆太小了。说倾缸呢，也太小。","slot":0,"direct":{"idiom":"倾盆大雨"}}],"group":"天气变化","previousOriginal":"雨 · 连缸都嫌小"},{"key":"mp032","title":"大雾 · 你在大雾里得意忘形","original":"早晨雾很大，路灯还亮着。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 大雾 不知所措 铁凝","variants":[{"model":"路灯【不知所措】起来，天早该大亮了，灯还大开着","slot":0,"direct":{"idiom":"不知所措"}}],"group":"天气变化","previousOriginal":"大雾 · 从一盏没关的路灯写雾浓"},{"key":"mp033","title":"天热 · 我的遥远的清平湾","original":"天气很热，山上一点生气也没有。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 天热 无精打采 史铁生","variants":[{"model":"群山也显得疲乏，【无精打采】地互相挨靠着。","slot":0,"direct":{"idiom":"无精打采"}}],"group":"天气变化","previousOriginal":"天热 · 给山找一个疲倦的姿势"},{"key":"mp035","title":"下雪 · 北方的盐","original":"我们正晒着太阳，忽然下起雪来。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 下雪 不期而遇 迟子建","variants":[{"model":"雪花会与还没有享受够暖阳的我们【不期而遇】。","slot":0,"direct":{"idiom":"不期而遇"}}],"group":"天气变化","previousOriginal":"下雪 · 让雪和还在晒太阳的人相遇"},{"key":"81","title":"夜里下雪","original":"夜里下雪了。","category":"写景物与场面","tags":"下雪 听雪 听到雪细细地下着 雪 雪花 积雪 细细地下 夜里下雪","variants":[{"method":"调动感官","model":"收音机一关，我才听到雪细细地下着。窗外那把忘了收的【布伞，沙沙地响】。"},{"method":"对比衬托","model":"半夜醒来，墙上竟映着淡淡的白光。我拉开窗帘，【院里没开灯，地上却白了一层】。"},{"method":"放大细节","model":"大雪悄无声息地覆盖了整条小路。清早，【第一串脚印直到我家门口才拐弯】。"}],"group":"天气变化"},{"key":"83","title":"枝头的嫩芽","original":"树绿了。","category":"写景物与场面","tags":"绿 新长出来的一点绿 米粒般大 星星点点 很绿 绿色 新叶 发芽 米粒般大 枝头的新绿","variants":[{"method":"对比衬托","model":"凑近看，枝头的嫩芽才【米粒般大】。退回教室往外望，灰褐的树冠上已经有了【星星点点的绿】。"},{"method":"放大细节","model":"我把一片新叶托在掌心。太阳一照，【细细的叶脉是浅绿的，贴着手指的那一块却深了】。"},{"method":"巧用修辞","model":"前几天还是一根根光秃秃的细枝。一场雨过后，枝梢【像刚蘸过绿颜料的笔尖】，每一支都亮了。"}],"group":"草木与湖景"},{"key":"82","title":"院子里的花","original":"院子里的花开了。","category":"写景物与场面","tags":"花开 院里的花开了 一朵一朵 藏在叶间 挤着开 花开了 开花 花朵 藏 挤着开 花开满院","variants":[{"method":"调动感官","model":"我先闻见香味，【踮起脚才看见】，一朵一朵白色的栀子花，竟全藏在叶间。"},{"method":"巧用修辞","model":"【一树杏花挤着开】。麻雀落上去，往左挪挪，往右挪挪，总算找着一小截空树枝。"},{"method":"放大细节","model":"迎着第一缕阳光，花瓣一层层舒展开来，【最里头那片皱巴巴的】，也奋力地向外伸展。"}],"group":"草木与湖景"},{"key":"cy099","title":"花开 · 紫藤萝瀑布","original":"紫藤萝的花苞快开了。","category":"写景物与场面","tags":"成语 成语原句 花开 忍俊不禁 宗璞","variants":[{"model":"又像一个【忍俊不禁】的笑容，就要绽开似的。","slot":0,"direct":{"idiom":"忍俊不禁"}}],"group":"草木与湖景","previousOriginal":"花开 · 一个“绽”字，两幅画面"},{"key":"mp029","title":"花开 · 蝉时花","original":"花瓣边上的细丝慢慢伸直了。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 花开 张牙舞爪 沈书枝","variants":[{"model":"这微卷的丝边很俏皮，到七点四十，卷丝逐渐伸直，有一点【张牙舞爪】的样子。","slot":0,"direct":{"idiom":"张牙舞爪"}}],"group":"草木与湖景","previousOriginal":"花开 · 看花瓣边的一圈细丝"},{"key":"84","title":"波光与倒影","original":"湖水很美。","category":"写景物与场面","tags":"水 阳光下的水面 潋滟的波光 一串水泡 河水 湖水 水滴 水面 溪水 潋滟 一串水泡 湖面上的光","variants":[{"method":"用词准确","model":"风从桥洞里钻出来，湖面【泛着潋滟的波光】。桥栏的倒影断成一节一节，又慢慢接上了。"},{"method":"放大细节","model":"荷叶底下冒出一串水泡。最前面那颗刚破，最后一颗【还托着一点亮光】，在叶边打转。"}],"group":"草木与湖景"},{"key":"85","title":"岸边的鸟突然飞起","original":"鸟飞了起来。","category":"写景物与场面","tags":"鸟飞 鸟儿 飞起 扑的一声 腾起来了 小鸟飞 飞鸟 麻雀 岸边","variants":[{"method":"巧用修辞","model":"石子落进河里。扑的一声，岸边【那一片褐色的“落叶”全腾起来了】，叽叽喳喳飞向对岸。","slot":1}],"group":"草木与湖景"},{"key":"cy109","title":"写房子 · 两个大都市","original":"那些洋房看起来很气派。","category":"写景物与场面","tags":"成语 成语原句 写房子 眉飞色舞 王安忆","variants":[{"model":"豪富们的洋房，是【眉飞色舞】，极尽张扬的，富字挂在脸上","slot":0,"direct":{"idiom":"眉飞色舞"}}],"group":"房屋与物件","previousOriginal":"写房子 · 洋房也长了一张脸"},{"key":"86","title":"爷爷的工具箱","original":"爷爷的工具箱很旧。","category":"写景物与场面","tags":"旧 老物件用久了 片片剥落 露出 磨亮 很旧 破旧 旧了 老物件 剥落 磨亮 旧工具箱","variants":[{"method":"对比衬托","model":"爷爷把工具箱推到灯下。箱盖上的【蓝漆片片剥落】，露出【一块块红锈】，只有贴着我名字的那块胶布还牢牢的。"},{"method":"调动感官","model":"工具箱的木提手被爷爷磨亮了。我伸手一握，四根手指恰好落进【四个浅浅的凹槽】。"},{"method":"含蓄表达","model":"我和那只搭扣较了半天劲。爷爷接过箱子，【左膝往箱底一顶，手掌往下一按】，咔哒，合上了。"}],"group":"房屋与物件"},{"key":"92","title":"树上的蝉声","original":"蝉叫得很响。","category":"写景物与场面","tags":"声音 树上的蝉声 蝉声 密集如雨 听见 响 很响 有节奏 密集如雨 树上的蝉声","variants":[{"method":"巧用修辞","model":"远处还是一声接一声，走进林子，蝉声已经【密集如雨】。我仰起头，竟找不出是哪一棵树先叫起来的。"},{"method":"对比衬托","model":"树上的蝉忽然齐齐住了口。我这才听见桥下的水声。【还没听满两秒】，那阵响亮的蝉鸣又把小溪盖住了。"},{"method":"调动感官","model":"车沿着林荫道开。我把窗玻璃一直升到顶，【蝉声细了一层，却一刻也没断】。"}],"group":"身边的声音"},{"key":"mp031","title":"声音 · 猫","original":"猫的叫声有很多变化。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 声音 变化多端 老舍","variants":[{"model":"它还会丰富多腔地叫唤，长短不同，粗细各异，【变化多端】，力避单调。","slot":0,"direct":{"idiom":"变化多端"}}],"group":"身边的声音","previousOriginal":"声音 · 把叫声拆成长短和粗细"},{"key":"cy147","title":"声音 · 听涛","original":"海水轻轻拍着礁石，声音很小。","category":"写景物与场面","tags":"成语 成语原句 声音 窃窃私语 赵德发","variants":[{"model":"如果无风，海晏波平，浪头不带白花，只是轻轻荡漾，能听见水石相偎的【窃窃私语】。","slot":0,"direct":{"idiom":"窃窃私语"}}],"group":"身边的声音","previousOriginal":"声音 · 谁在礁石旁说悄悄话"},{"key":"93","title":"傍晚听钟","original":"我听见了晚钟。","category":"写景物与场面","tags":"声音 远处传来声音 穿过 交织在一起 听见 响 很响 有节奏 穿过 交织 傍晚听钟","variants":[{"method":"用词准确","model":"钟声从河那头传来，【穿过岸边的白杨林】，钻进我半开的窗子。"},{"method":"对比衬托","model":"晚钟和船桨拨水的声音交织在一起。一声钟响还没散，【船桨已经划了三个来回】。"},{"method":"借景传情","model":"晚钟从山那边悠悠传来。坡下亮起几盏灯，我在里头认出了自家那扇窗，【脚下的石阶便两级两级地过了】。"}],"group":"身边的声音"},{"key":"87","title":"下课的走廊","original":"走廊里很热闹。","category":"写景物与场面","tags":"热闹 下课的走廊 脚步 夹着笑和嚷 人多 拥挤 好热闹 夹着 下课的走廊","variants":[{"method":"调动感官","model":"铃声刚落，走廊里的脚步声夹着笑和嚷，一阵近，一阵远。【最后一声“等等我”】从楼梯口追了下去。"},{"method":"放大细节","model":"走廊那头围了三层人。最外面的小个子【踮起脚，顺着肩膀缝往里瞧】。圈里一阵笑，他也跟着笑了。"},{"method":"对比衬托","model":"铃响前，值日生一把拖把横着推过去。铃响后，他只好【把拖把竖在怀里】，侧着身子在人缝里挪。"}],"group":"人群的动静"},{"key":"91","title":"操场上的呐喊","original":"操场上很吵。","category":"写景物与场面","tags":"吵 给运动员加油 炸开的加油声 嗡嗡作响 很吵 嘈杂 吵闹 炸开 操场上的呐喊","variants":[{"method":"调动感官","model":"两个人几乎同时撞线。看台上炸开的加油声震得我耳朵嗡嗡作响，身旁的同桌张着嘴，我【只看见他的口形】。"},{"method":"对比衬托","model":"教室门一开，操场上的哨声、锣声和加油声全挤了进来。门一关，【我才听清老师念到第几题】。","slot":2}],"group":"人群的动静"},{"key":"90","title":"教室静下来","original":"教室里很安静。","category":"写景物与场面","tags":"安静 教室突然安静了 私语声 退潮般 笔依然沙沙响着 很安静 静 寂静 鸦雀无声 退潮 沙沙 教室静下来","variants":[{"method":"巧用修辞","model":"老师展开成绩单，【私语声像退潮般渐渐消散】。前排静了，中间静了，最后一张桌子旁也没人说话了。"},{"method":"调动感官","model":"晚自习，走廊上最后一串脚步声远了。同桌的笔依然【沙沙响着，写一阵，停一阵】。"},{"method":"放大细节","model":"老师读到信的最后一行，声音忽然低了下去。前桌捏着书页一角，【那一页半天没翻过去】。"}],"group":"人群的动静"},{"key":"cy186","title":"安静 · 老残游记","original":"歌声越来越轻，台下的人都安静了。","category":"写景物与场面","tags":"成语 成语原句 安静 屏气凝神 刘鹗","variants":[{"model":"从此以后，愈唱愈低，愈低愈细，那声音渐渐的就听不见了。满园子的人都【屏气凝神】，不敢少动。","slot":0,"direct":{"idiom":"屏气凝神"}}],"group":"人群的动静","previousOriginal":"安静 · 歌声一低，看台下的人"},{"key":"mp015","title":"散开 · 带外婆出去玩","original":"小店门口的孩子们一下子散了。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 散开 一哄而散 李娟","variants":[{"model":"小店门口簇拥的孩子们【一哄而散】，剩一地的果核糖纸。","slot":0,"direct":{"idiom":"一哄而散"}}],"group":"人群的动静","previousOriginal":"散开 · 人走光了，地上剩下什么"},{"key":"mp027","title":"乘凉 · 夏天","original":"大家躺在院子里的竹床上乘凉。","category":"写景物与场面","tags":"成语 成语原句 名篇补选 乘凉 横七竖八 汪曾祺","variants":[{"model":"搬一张大竹床放在天井里，【横七竖八】一躺，浑身爽利，暑气全消。","slot":0,"direct":{"idiom":"横七竖八"}}],"group":"人群的动静","previousOriginal":"乘凉 · 人躺下去，句子也松快了"},{"key":"94","title":"冬天出门","original":"天真冷。","category":"写身体感受","tags":"冷 走在冬天的路上 缩着脖子 插进衣袋 呼出的气 一团一团的白 很冷 寒冷 冻 缩 一团一团 冬天出门","variants":[{"method":"含蓄表达","model":"我缩着脖子，把手插进衣袋。到了楼下，【隔着布捏了半天钥匙】，跺了两回脚，才肯把手掏出来。"},{"method":"放大细节","model":"跑操时，前排同学呼出的气，成了一团一团的白雾。我正好【一头撞进还没散的那一团里】。"},{"method":"用词准确","model":"我用冻僵的手指握着车钥匙，【试了两回】，才把钥匙尖对准锁孔。"}],"group":"冷与热"},{"key":"mp025","title":"冷 · 我所能带给你们的事物","original":"我穿着大衣，还是觉得冷。","category":"写身体感受","tags":"成语 成语原句 名篇补选 冷 一丝不苟 李娟","variants":[{"model":"身上还穿着大衣，扣子扣得【一丝不苟】，还是冷。","slot":0,"direct":{"idiom":"一丝不苟"}}],"group":"冷与热","previousOriginal":"冷 · 连扣子都扣好了，还是冷"},{"key":"mp026","title":"冷 · 寒风吹彻","original":"一出门，身上那点暖意就没了。","category":"写身体感受","tags":"成语 成语原句 名篇补选 冷 一干二净 刘亮程","variants":[{"model":"寒冷便从四面八方拥围而来，把你从家里带出的那点温暖搜刮得【一干二净】","slot":0,"direct":{"idiom":"一干二净"}}],"group":"冷与热","previousOriginal":"冷 · 把暖意写成会被夺走的东西"},{"key":"95","title":"跑完操出汗","original":"我热得直冒汗。","category":"写身体感受","tags":"热 跑完操浑身热 汗珠 滑进 领口 很热 天热 暖和 滑进 跑完操出汗","variants":[{"method":"调动感官","model":"一颗汗珠【从耳后滑进领口】，顺着脊背往下走。我伸手去够，隔着校服只摸到湿漉漉的一片。"},{"method":"对比衬托","model":"跑完操，我把毛巾按在脸上。拿下来照照镜子，额头倒是干了，【鼻尖上又齐齐冒出一排小水珠】。","slot":2}],"group":"冷与热"},{"key":"96","title":"雨后的泥地","original":"雨后的泥土很软。","category":"写身体感受","tags":"软 脚下的泥土 松软 陷下 很软 柔软 陷 踩上雨后的泥地","variants":[{"method":"放大细节","model":"雨把菜地里的土泡得松软。我一脚踩上去，【鞋跟就陷下去半截】，拔出来还带着一团泥。"},{"method":"巧用修辞","model":"雨后的田埂上，脚底【像踩着一团刚发好的面】。我才把分量压到左脚，左脚就矮了一截。"},{"method":"分解动作","model":"我蹲下去，挖起一小块湿土，【拢在掌心，轻轻一握】。再松手，泥团上整整齐齐印着四道指痕。"}],"group":"触感与疼痛","previousOriginal":"泥土很软。"},{"key":"98","title":"手指受伤","original":"我的手指很疼。","category":"写身体感受","tags":"疼 手指受了伤 一阵刺痛 停下了手 痛 很疼 酸痛 刺痛 手指受伤","variants":[{"method":"用词准确","model":"指尖突然传来【一阵刺痛】，我停下了手。翻过绣布，才发现针尖正从我捏着的那一角探出来。"},{"method":"含蓄表达","model":"洗手时我把右手食指翘得老高。水龙头都关了，【我还举着那根手指】，不敢往毛巾上按。","slot":2}],"group":"触感与疼痛"},{"key":"r327s04","title":"长跑时听见身后的对手","original":"我感觉身后的同学快追上来了。","category":"写身体感受","tags":"长跑到终点 追赶 最后半圈 长跑比赛 跑道 喘气 调动感官 逼近  跑 长跑时听见身后的对手 初三习作","variants":[{"model":"我能够感受到【后面同学的喘息声】【越来越近】","direct":{"share":"R327S04","student":true}}],"group":"奔跑与疲劳","previousOriginal":"身后的同学快追上我了。"},{"key":"97","title":"长跑到终点","original":"我跑得很累。","category":"写身体感受","tags":"累 跑完长跑 撑着膝盖 大口喘息 很累 疲惫 喘不过气 喘息 长跑到终点","variants":[{"method":"含蓄表达","model":"跑过终点，我撑着膝盖大口喘息。同桌问我跑了第几，我摆摆手，【缓了好一会儿才比出一个三】。"},{"method":"对比衬托","model":"去检录时，三级台阶我一步就蹿了上去。跑完一千米再回来，我扶着栏杆，【每上一级，得把两只脚并齐了再走】。","slot":2}],"group":"奔跑与疲劳"},{"key":"101","title":"读书时犯困","original":"弟弟看书看困了。","category":"写身体感受","tags":"困 看书时犯困 头一点一点 读着读着犯困 打哈欠","variants":[{"method":"分解动作","model":"弟弟的头一点一点，【鼻尖一碰到书页就猛地抬起来】。没读完一行，鼻尖又挨上去了。"},{"method":"调动感官","model":"“从前，有一只……”弟弟打了个哈欠。“从前，有一只……”【听到第三遍“从前”】，我还不知道那是一只什么。","slot":2}],"group":"困倦与失眠"},{"key":"cy332","title":"困 · 农事风景","original":"我等得快睡着了。","category":"写身体感受","tags":"成语 成语原句 困 昏昏欲睡 陈家恬","variants":[{"model":"迟迟没有等来，【昏昏欲睡】，不时拧一拧大腿，强打精神","slot":0,"direct":{"idiom":"昏昏欲睡"}}],"group":"困倦与失眠","previousOriginal":"困 · 想睡，又舍不得睡"},{"key":"mp024","title":"睡不着 · 两个门卫","original":"她腰疼，夜里一直睡不着。","category":"写身体感受","tags":"成语 成语原句 名篇补选 睡不着 辗转反侧 张青","variants":[{"model":"这天夜里，柳芸被腰疼折磨得【辗转反侧】，熬到东方渐白才勉强睡着。","slot":0,"direct":{"idiom":"辗转反侧"}}],"group":"困倦与失眠","previousOriginal":"睡不着 · 翻身翻到天快亮"},{"key":"88","title":"饭菜出锅","original":"饭菜很香。","category":"写身体感受","tags":"香 清早闻到饭香 香气 扑进 米香 拽起 很香 香味 花香 气味 香气 扑进 拽起 闻见饭香","variants":[{"method":"用词准确","model":"锅盖刚掀开一道缝，腊肠焖饭的香气【就扑进了鼻子】。我举着碗，站到了电饭锅旁边。"},{"method":"巧用修辞","model":"闹钟响了三遍，我都没动。一股锅巴的焦米香从门缝里钻进来，倒把我从被窝里【拽起来了】。"},{"method":"调动感官","model":"还没进厨房，我就闻见蒜末下油锅的香味。舌头底下【慢慢汪起一小口水】，我赶紧咽了下去。"}],"group":"气味与滋味"},{"key":"99","title":"尝一颗糖","original":"糖很甜。","category":"写身体感受","tags":"甜 甜味的变化 在舌尖化开 很甜 甜味 回味 化开 尝一颗糖","variants":[{"method":"调动感官","model":"橘子糖在舌尖化开。先是一点酸，酸得我眯起了眼，过一会儿，【那股甜味才从两腮漫上来】。"},{"method":"用词准确","model":"奶糖黏在上牙膛，越嚼越【甜腻】。我把剩下的半块包回糖纸里，端起杯子喝了两大口白水。"},{"method":"含蓄表达","model":"水果糖早就化完了。我端起水杯，想了想，【又把它放回去】，好让舌尖那一点甜多留一会儿。"}],"group":"气味与滋味"},{"key":"100","title":"刚出锅的包子","original":"包子很好吃。","category":"写身体感受","tags":"好吃 刚出锅的包子 就冒出来了 味道好 美味 香脆 冒 刚出锅的包子","variants":[{"method":"放大细节","model":"筷子尖往薄皮上一点，金黄的汤汁就冒出来了。我忙把勺子垫到底下，【没舍得漏掉一滴】。"},{"method":"调动感官","model":"牙齿碰上松软的包子皮，轻轻一压就陷了进去。再往里一口，【脆生生的荸荠丁咔嚓一响】。"},{"method":"含蓄表达","model":"笼里只剩一只了。我和妹妹的筷子同时停在半空。妹妹把包子掰开，【很认真地比了比两半的大小】。"}],"group":"气味与滋味"},{"key":"mp023","title":"吃 · 去远方唱歌","original":"她吃得很饱。","category":"写身体感受","tags":"成语 成语原句 名篇补选 吃 心满意足 许玲","variants":[{"model":"她已经吃得【心满意足】，拍了拍自己青蛙一样的肚子，打了一个饱嗝","slot":0,"direct":{"idiom":"心满意足"}}],"group":"气味与滋味","previousOriginal":"吃 · 吃饱以后，再写两个动作"},{"key":"104","title":"外婆来接我","original":"外婆在校门口等我。","category":"写经历与情意","tags":"等 在校门口等人 眼巴巴地 张望 搓着 再等等 等我 等待 在等 张望 再等等 校门口等我","variants":[{"method":"放大细节","model":"外婆眼巴巴地朝校门里张望。每出来一队穿蓝校服的孩子，她就【把手里那把花伞举高一点】。"},{"method":"对比衬托","model":"门卫请外婆进屋暖和暖和。“我再等等，他个子小，出来找不着我。”她边说边【搓着冻红的手】。"},{"method":"分解动作","model":"隔着校门，我刚一招手，外婆就【站起身，快步迎过来】。膝上那本书啪地掉在地上，她这才转回去捡。"}],"group":"陪伴与帮助"},{"key":"105","title":"放学路上","original":"爸爸陪我回家。","category":"写经历与情意","tags":"陪 放学路上有伴 一前一后 相互应和 陪着我 陪伴 一起 应和 放学路上的陪伴","variants":[{"method":"调动感官","model":"巷子里，两串脚步声一前一后，相互应和。我故意停下来，【身后那串脚步声也停了】。"},{"method":"用词准确","model":"路宽起来，我和爸爸便【并肩向前】。两辆车的铃铛一声接一声，响了一路。"},{"method":"含蓄表达","model":"我扭了脚，回家的路走得格外慢。一路上，爸爸一会儿停下来读招牌，一会儿又去看报栏。【我一赶上，他就看完了】。"}],"group":"陪伴与帮助"},{"key":"106","title":"小店里的暖意","original":"店主很关心我。","category":"写经历与情意","tags":"关心 陌生人替我留灯 走出老远 才 熄灭 关心我 照顾 爱我 才熄灭 小店里的关心","variants":[{"method":"借景传情","model":"店主早把椅子倒扣在桌上了。我出了门，沿着那片灯光走出老远。等我拐上有路灯的大街，【身后那盏灯才熄灭】。"},{"method":"放大细节","model":"我才接过烧饼就换了只手。店主忙叫住我，取来纸袋又套了一层，【还把袋口折成厚厚的一道边】，让我捏在那里。"},{"method":"含蓄表达","model":"放学路上下起大雨。我在小店门口缩了缩脚，怕踩脏地板。店主把小凳子往里一挪。【“进来坐，正好替我看会儿猫。”】"}],"group":"陪伴与帮助"},{"key":"107","title":"扶爷爷起身","original":"我帮爷爷站起来。","category":"写经历与情意","tags":"帮忙 帮爷爷起身 帮助 扶爷爷起身 扶住 站起来","variants":[{"method":"调动感官","model":"爷爷的手搭在我小臂上。起身那一下，我的胳膊猛地一沉。等到他在长凳前站直了，【那只手才渐渐轻下来】。","slot":1},{"method":"放大细节","model":"我扶住爷爷的胳膊，没急着拉。他把双脚往凳子底下收了收，【抬眼朝我点了一下头】，我俩才一块儿使劲。","slot":2}],"group":"陪伴与帮助"},{"key":"mp016","title":"帮忙 · 俗世奇人·苏七块","original":"他帮完忙，又回去打牌了。","category":"写经历与情意","tags":"成语 成语原句 名篇补选 帮忙 若无其事 冯骥才","variants":[{"model":"不等张四感激，转身打原道返回，进屋坐回牌桌，【若无其事】地接着打牌。","slot":0,"direct":{"idiom":"若无其事"}}],"group":"陪伴与帮助","previousOriginal":"帮忙 · 帮完忙，接着做原来的事"},{"key":"103","title":"毕业离校","original":"我舍不得离开学校。","category":"写经历与情意","tags":"舍不得 不想告别 走了又走 空瓶 装起来 不舍 留恋 依依不舍 惜别 不想走 走了又走 装起来 毕业离校","variants":[{"method":"含蓄表达","model":"领完毕业证，我把教室到校门这条路走了又走。第三回走到车棚，我已经【想不出还有什么东西忘了拿】。"},{"method":"巧用修辞","model":"毕业那天，我真想【用一个空瓶把那棵老槐树上的蝉声装起来】。到了冬天，拧开盖子，就能再上一回初中的最后一节课。"}],"group":"离别与想家"},{"key":"110","title":"车站道别","original":"朋友来车站送我。","category":"写经历与情意","tags":"送别 车开动的时候 挥手 眼睛发酸 告别 分别 离开 挥手 车站送别","variants":[{"method":"对比衬托","model":"车开了，他沿着站台走了几步，笑着冲我挥手。车窗外一根根柱子闪过去，我看着他【一会儿出现、一会儿消失】，眼睛发酸。"},{"method":"放大细节","model":"我把手贴上车窗。站台上的他看见了，退了小半步，抬起右手。【隔着玻璃，两只手掌正好合在一起】。"},{"method":"含蓄表达","model":"车拐出站台，我刚把手放下，手机亮了。他发来一行字，【“刚才最后那一下，你看见没？”】"}],"group":"离别与想家"},{"key":"cy378","title":"送别 · 新年吉利","original":"两个人分别时都舍不得对方。","category":"写经历与情意","tags":"成语 成语原句 送别 难舍难分 老舍","variants":[{"model":"他们【难舍难分】，泪下如雨。男的走远了，女的上到屋顶去望着他的背影！","slot":0,"direct":{"idiom":"难舍难分"}}],"group":"离别与想家","previousOriginal":"送别 · 一个越走越远，一个越站越高"},{"key":"108","title":"住校的傍晚","original":"晚饭后，我特别想家。","category":"写经历与情意","tags":"想家 住校后的傍晚 一人牵着 一人拎着 思念 想念 家乡 故乡 一人一边 晚饭后想家","variants":[{"method":"对比衬托","model":"在家时，一吃完饭，爸妈就一人牵着我，一人拎着我的滑板车下楼。今天从食堂出来，【我往左看了看，又往右看了看】。"},{"method":"调动感官","model":"吃过晚饭，我把餐盘送回窗口。里面有人拖着长音喊“小宝”。我答了声“哎”，才想起，【妈妈在家也这么喊我】。"},{"method":"含蓄表达","model":"从食堂出来，我拨了家里的电话。妈妈问我有事吗。我把话筒贴紧了一点，【“没事。咱家今晚炒的什么菜呀？”】"}],"group":"离别与想家"},{"key":"cy255","title":"想家 · 灯火","original":"看着满城的灯光，我想家了。","category":"写经历与情意","tags":"成语 成语原句 想家 万家灯火 萧萧","variants":[{"model":"有一次，我从华冈上望向台北，【万家灯火】里哪一盏是为我而开的？","slot":0,"direct":{"idiom":"万家灯火"}}],"group":"离别与想家","previousOriginal":"想家 · 从满城的灯写到自家那一盏"},{"key":"mp036","title":"想家 · 端午的吃食","original":"在外地吃绿豆糕，我想起了家乡的味道。","category":"写经历与情意","tags":"成语 成语原句 名篇补选 想家 怅然若失 沈书枝","variants":[{"model":"离乡后我吃外地所谓少糖少油的“健康绿豆糕”，总觉得【怅然若失】，这样的绿豆糕有什么好吃呢？","slot":0,"direct":{"idiom":"怅然若失"}}],"group":"离别与想家","previousOriginal":"想家 · 从一口吃食里尝出失落"},{"key":"mp028","title":"晒被子 · 棉被里的日子","original":"我喜欢看晒在太阳下的花被子。","category":"写经历与情意","tags":"成语 成语原句 名篇补选 晒被子 欢天喜地 丁立梅","variants":[{"model":"被面上大团的花，就在阳光下盛开了，开得【欢天喜地】。","slot":0,"direct":{"idiom":"欢天喜地"}}],"group":"难忘的片段","previousOriginal":"晒被子 · 把人的欢喜写到花纹上"},{"key":"cy048","title":"吃 · 团圆的味道","original":"小时候的味道，我到现在还记得。","category":"写经历与情意","tags":"成语 成语原句 吃 细嚼慢咽 谭鑫","variants":[{"model":"从儿时的狼吞虎咽到如今的【细嚼慢咽】，那滋味穿过悠长岁月，至今仍让我回味。","slot":0,"direct":{"idiom":"细嚼慢咽"}}],"group":"难忘的片段","previousOriginal":"吃 · 同一种吃食，小时候和现在"},{"key":"109","title":"忽然想起童年","original":"我想起了小时候。","category":"写经历与情意","tags":"回忆 忽然想起小时候 拉回 灶边 打捞出一个细节 想起 想起以前 怀念 以前 拉回 打捞 忽然想起童年","variants":[{"method":"调动感官","model":"路边有人炒米。【那一阵焦香忽然把我拉回外婆的灶边】，我又踮起脚，等着接她铲子边上最焦的那一小撮。"},{"method":"放大细节","model":"擦着饭盒底的凹痕，我从记忆里打捞出一个细节。小时候，每回打不开盒盖，外婆总要【用勺背在这儿敲两下】。"},{"method":"用词准确","model":"小区的舞曲把我带回童年。我清晰地记得，每次【最后一个音符落下】，外婆就牵起我的手，踩着余音往家走。"}],"group":"难忘的片段"},{"key":"116","title":"忘不了的清晨","original":"我忘不了那个清晨。","category":"写经历与情意","tags":"难忘 经常想起的那一幕 每当我走过 都会想起 想起他 忘不了 记得 印象深刻 每当走过 忘不了的清晨","variants":[{"method":"巧用修辞","model":"每当我走过车站，都会想起那个清晨，【想起他喊我】“慢点儿”的声音，【想起他蹲在雨里】，替我把卷进车链的裤脚一点点拽出来。"},{"method":"对比衬托","model":"那个清晨是星期几，我早忘了。可校门口递来的那杯豆浆，【杯盖上有三颗小水珠，连成一个歪歪的三角形】，我还记得。"},{"method":"调动感官","model":"小巷里又响起一长两短的车铃。我一下子回到那个清晨，爷爷骑着旧自行车站在雾里，【按一声，停一停，再按两声】。"}],"group":"难忘的片段"},{"key":"102","title":"一场演出","original":"演出很快就结束了。","category":"写经历与情意","tags":"时间快 美好的时间太短 从我手中溜去 时间过得快 时光 转眼 排练 演出","variants":[{"method":"放大细节","model":"两个钟头的演出，就这么从我手中溜去了。散场灯亮时，我手里还捏着那颗【开场前没来得及剥的糖】。"},{"method":"对比衬托","model":"【排练了两个月】，演出却短暂得很。第一句台词仿佛还在耳边，我们就该鞠躬谢幕了。","slot":2}],"group":"难忘的片段"},{"key":"111","title":"以为爸爸不在乎","original":"我误会了爸爸。","category":"写经历与情意","tags":"误会 以为对方不在意 终于懂了 沉默 不在乎 误解 冤枉 读懂沉默 误会了爸爸","variants":[{"method":"对比衬托","model":"爸爸一路没问我的名次。到家才看见，他在电脑上把我跳远的录像【一帧一帧地放】。我终于懂了，他的沉默里哪有半点不在乎。"},{"method":"放大细节","model":"那天演出，第一排给爸爸留的座位一直空着。直到洗衣服，我从他兜里掏出一截票根。【最后一排，十七座，票角撕掉了一半】。"},{"method":"含蓄表达","model":"“还练多久？”爸爸又问。我赌气合上琴盖。厨房里传来他压低的声音，【“等她弹完再下面，早了要坨的。”】"}],"group":"误会与理解"},{"key":"117","title":"听懂一句叮嘱","original":"我明白了妈妈的话。","category":"写经历与情意","tags":"明白 听懂一句叮嘱 学着妈妈的样子 我明白了 领悟 懂了 道理 学着做 听懂一句叮嘱","variants":[{"method":"分解动作","model":"“上台前，扣子都得扯一遍。”轮到我给妹妹换演出服，我学着妈妈的样子，挨个儿扯过去。【第三颗扣子落在我手心里】。"},{"method":"对比衬托","model":"【轮到我在雨里等妹妹放学】，我才恍然明白，妈妈常说的“不着急”，原来是怕我跑得太快，摔着了。","slot":2}],"group":"误会与理解"},{"key":"113","title":"一次次练习","original":"我一直坚持练习。","category":"写经历与情意","tags":"坚持 反复练习 一遍遍 努力 不放弃 认真 一遍遍 一次次练习","variants":[{"method":"巧用修辞","model":"我【一遍遍念】那两个总咬不准的字，【一遍遍练习】从幕布后走上台，【一遍遍提醒】自己，鞠完躬再抬头。"},{"method":"放大细节","model":"整整一个冬天，我每天绕操场跑五圈。【鞋底的花纹磨平了】，一磕，磨损的胶底便簌簌地掉渣。"}],"group":"练习与成长"},{"key":"114","title":"练习后的变化","original":"我进步了。","category":"写经历与情意","tags":"进步 从练习里看变化 红叉越来越少 越来越好 学会了 终于会了 越来越少 看得见的进步","variants":[{"method":"对比衬托","model":"听写本上的红叉越来越少。开学时，【光一个“赢”字就占了半页订正】。今天，老师拿我的本子去给同桌看这个字怎么写。"},{"method":"用词准确","model":"我和前一名的差距一天天缩短，【从半条直道，渐渐缩到一个身位】。"},{"method":"放大细节","model":"最后一次起跳，我终于越过了横杆，【落到垫上才敢回头看它还在不在】。"}],"group":"练习与成长"},{"key":"cy087","title":"进步 · 何处高楼雁一声","original":"练了一段时间，盆里的水不再洒出来了。","category":"写经历与情意","tags":"成语 成语原句 进步 人仰马翻 陈先发","variants":[{"model":"开始练功时，盆倾水撒，【人仰马翻】。渐渐地，盆中水，平如镜","slot":0,"direct":{"idiom":"人仰马翻"}}],"group":"练习与成长","previousOriginal":"进步 · 只看一盆水，就知道功夫练到了哪儿"},{"key":"115","title":"几年后再回来","original":"几年过去，我长大了。","category":"写经历与情意","tags":"长大 回到老地方 花枝 敲到 我长大了 成长 懂事 敲到 几年后再回来","variants":[{"method":"对比衬托","model":"小时候，我站在石凳上才够得着那根花枝。今年回去，风一吹，【它竟轻轻敲到了我的额头】。"},{"method":"含蓄表达","model":"我接过爷爷手里的电筒：“这回让我来探路吧。”从前一直落在我脚边的光，【今晚照在了爷爷脚下】。"},{"method":"放大细节","model":"我【朝车流那边挪了半步】，护在妈妈身旁，她愣了一下，什么也没说。"}],"group":"练习与成长"}],"wordScenes":[{"key":"w69","title":"紧张时身体的反应","base":"紧张","original":"上台前，我很紧张。","variants":[{"model":"上台前，我紧张得【手心冒汗】，想把讲稿翻到第一页，【却接连】翻过了头。","method":"手心冒汗","ref":"word.69.0.line2"}]},{"key":"w58","title":"手在发抖","base":"手","original":"我的手在抖。","variants":[{"model":"我捏着讲稿，手指【微微发颤】，纸上的字也跟着跳了起来。","method":"微微发颤","ref":"word.58.0.line2"}]},{"key":"w165","title":"点头鼓励别人","base":"点头","original":"妈妈对我点点头。","variants":[{"model":"妈妈【含笑伸出手】，朝我点了点头。我这才把攥了半天的成绩单递过去。","method":"含笑","ref":"word.165.0.line2"},{"model":"妈妈隔着几排座椅向我点头【示意】，我这才敢走到话筒前。","method":"示意","ref":"word.165.1.line2"}]},{"key":"w225","title":"怕事情出岔子","base":"担心","original":"我怕这次考不好。","variants":[null,{"model":"想起那道没做完的题，我【忧心】忡忡，试卷早已交了，脑子里还在演算。","method":"忧心","ref":"word.225.1.line2"}]},{"key":"w68","title":"不安地等结果","base":"紧张","original":"等成绩时，我很紧张。","variants":[{"model":"等成绩时，我【心中忐忑】。手机一亮，我的手就伸过去，快碰到屏幕又缩了回来。","method":"忐忑","ref":"word.68.0.line2"}]},{"key":"w221","title":"后悔做错了事","base":"后悔","original":"我后悔极了。","variants":[{"model":"翻到背面，那道空着的送分题还在。【懊恼】一阵阵【漫上心头】，我把刚要交给妈妈的试卷又收了回来。","method":"懊恼","ref":"word.221.0.line2"}]},{"key":"w37","title":"把东西放进去","base":"放","original":"他把试卷放进书包。","variants":[null,{"model":"他静悄悄地把试卷【夹】进课本，连同书一起塞进书包最里层。","method":"夹","ref":"word.37.1.line2"}]},{"key":"w198","title":"陪着他坚持下去","base":"鼓励","original":"爸爸给我加油。","variants":[{"model":"“照你的步子跑，【我就跟在你后面】。”爸爸换上跑鞋，给我【陪跑】了整整一圈。","method":"陪跑","ref":"word.198.0.line2"}]},{"key":"w141","title":"追着前面的人或车","base":"追","original":"我追前面的同学。","variants":[null,{"model":"转过弯道，我仍【紧咬】住对手不放，两人之间只差半步。","method":"紧咬","ref":"word.141.1.line2"}]},{"key":"w11","title":"赛跑时争先","base":"跑","original":"最后一圈，我向前跑。","variants":[null,null,{"model":"最后一圈，教练的声音【裹着晚风】【追上来】。我加快摆臂，接连【赶超】了两名队员。","method":"赶超","ref":"word.11.2.line2"}]},{"key":"w324","title":"坚持下来的痕迹","base":"坚持","original":"我一直坚持跑步。","variants":[null,{"model":"我用整整一年【攒下】了一叠号码布，最底下那张的别针已经生锈。","method":"攒下","ref":"word.324.1.line2"}]},{"key":"w16","title":"向上跳","base":"跳","original":"他跳起来接球。","variants":[{"model":"他屈膝，蹬地，【腾空】。球在他指尖转了半圈，稳稳落进掌心。","method":"腾空","ref":"word.16.0.line2"},{"model":"他连跑几步，屈膝【跃起】，赶在球出界前一把将它捞了回来。","method":"跃起","ref":"word.16.1.line2"}]},{"key":"w25","title":"打篮球","base":"打","original":"他在操场上打篮球。","variants":[null,{"model":"他运着球连跑几步，绕过防守队员，抬手【把球传了出去】。","method":"传球","ref":"word.25.1.line2"}]},{"key":"w65","title":"替人加油","base":"喊","original":"看台上的人都在喊。","variants":[{"model":"最后一棒交到我手里，【呐喊声】便【从四面八方涌来】，推着我往前跑。","method":"呐喊","ref":"word.65.0.line2"}]},{"key":"w203","title":"嗓子喊哑了","base":"声音哑","original":"他的嗓子哑了。","variants":[{"model":"接力棒交到我手上时，他还在看台上喊我的名字。嗓音已经【沙哑】，三个字却喊得【清清楚楚】。","method":"沙哑","ref":"word.203.0.line2"}]},{"key":"w75","title":"高兴极了","base":"高兴","original":"我终于学会了，很高兴。","variants":[{"model":"自行车稳稳当当地拐过第一个弯，我【欣喜若狂】，恨不得把车铃按响一路。","method":"欣喜","ref":"word.75.0.line2"},null]},{"key":"w144","title":"往山上爬","base":"爬","original":"我爬上山。","variants":[{"model":"我【攀着】铁索往山顶爬。越往上【攀登】，脚下的石阶就越窄。","method":"攀登","ref":"word.144.0.line2"},{"model":"我扶着栏杆【拾级而上】，山门上的字渐渐看清了。","method":"拾级而上","ref":"word.144.1.line2"}]},{"key":"w253","title":"有深有浅的绿","base":"绿","original":"山上很绿。","variants":[null,{"model":"山上的绿从坡脚到山顶【深浅不一】，茶园浅，松林深。","method":"深浅不一","ref":"word.253.1.line2"}]},{"key":"w122","title":"笔尖怎样落下","base":"写字","original":"老师开始写字。","variants":[{"model":"老师【俯身悬腕】，笔尖在纸上一点，一按，一道浓墨便稳稳地铺开了。","method":"悬腕","ref":"word.122.0.line2"},null,{"model":"老师提腕，【蘸墨】，【落笔】。笔尖刚挨上宣纸，一点墨便洇开了。","method":"落笔","ref":"word.122.2.line2"}]},{"key":"w123","title":"准备下笔","base":"写字","original":"他在写一个钩。","variants":[null,{"model":"他【提笔】在纸上写了个“水”字。到了竖钩的末尾，笔尖一挑，留下一道锋利的小钩。","method":"提笔","ref":"word.123.1.line2"}]},{"key":"w333","title":"忘不了那一幕","base":"难忘","original":"我忘不了那一天。","variants":[null,{"model":"在那摞泛黄的练习纸上，我找到了第一行歪斜的墨迹。纸上的字淡了，那一天却还【刻在心里】。","method":"刻在心里","ref":"word.333.1.line2"}]},{"key":"w323","title":"一次次练习","base":"坚持","original":"我一直努力练习。","variants":[{"model":"我【一遍遍】看老师的手势，【一遍遍】对着镜子抬腕，【一遍遍】把那截水袖从地上捡起来。","method":"一遍遍","ref":"word.323.0.line2"},{"model":"我【反复练习】最后一小节，【却总是】在同一个地方弹错。索性放慢一半，从那两个音开始练。","method":"反复","ref":"word.323.1.line2"}]},{"key":"w57","title":"手指的样子","base":"手","original":"我注意到老师的手。","variants":[{"model":"老师【修长】的手指在琴键间轻巧地跳动，最后稳稳落在两个黑键上。","method":"修长","ref":"word.57.0.line2"}]},{"key":"w20","title":"跟着音乐跳舞","base":"跳","original":"她在台上跳舞。","variants":[null,null,null,{"model":"她连迈两步，前脚一蹬，整个人向舞台中央【跃去】。长长的水袖在半空划出一道弧线。","method":"腾跃","ref":"word.20.3.line2"}]},{"key":"w270","title":"声音一响一停","base":"声音","original":"剪刀响着。","variants":[{"model":"剪刀【咔嚓】、【咔嚓】地响着，【清脆有序】。声音一停，一双纸燕子便落在奶奶的掌心。","method":"咔嚓","ref":"word.270.0.line2"},{"model":"剪刀声沿着花纹【时断时续】，每到转角处就歇一歇。","method":"时断时续","ref":"word.270.1.line2"}]},{"key":"w196","title":"安慰伤心的人","base":"安慰","original":"老师安慰了我。","variants":[{"model":"老师【默默捡起】地上那半张画，【陪着】我把一道道裂缝拼成了树枝。","method":"陪着","ref":"word.196.0.line2"},{"model":"老师捡起画纸，轻声【劝慰】我，先挑画得最圆的那个罐口看一看。","method":"劝慰","ref":"word.196.1.line2"}]},{"key":"w336","title":"慢慢懂了","base":"明白","original":"我明白了老师的意思。","variants":[null,{"model":"我又画坏了三张纸才【体会】到老师的用意，画面空出的地方，恰好给远山留了雾。","method":"体会","ref":"word.336.1.line2"}]},{"key":"w260","title":"书翻旧了","base":"旧","original":"书很旧。","variants":[{"model":"书脊上的胶带【又翘起了边角】。我刚用指甲把它刮平，一翻书，那小角又立了起来。","method":"翘起","ref":"word.260.0.line2"},{"model":"书角已经【磨得发白】，纸页边缘起了一层细毛。","method":"磨得发白","ref":"word.260.1.line2"}]},{"key":"w101","title":"舍不得一件旧东西","base":"舍不得","original":"我舍不得扔掉那本旧书。","variants":[{"model":"我的书柜里一直【珍藏着】一本缺了角的旧书。换了三次书柜，它都在离我最近的那一格。","method":"珍藏","ref":"word.101.0.line2"}]},{"key":"w296","title":"在原地等人","base":"等","original":"外婆在等我。","variants":[null,{"model":"外婆撑着那把蓝伞【守在】校门边，伞沿的水已经滴出一圈湿痕。","method":"守在","ref":"word.296.1.line2"}]},{"key":"w298","title":"等的人终于来了","base":"等","original":"爸爸看见我了。","variants":[null,{"model":"爸爸远远认出了我，【撑着伞】【迎上来】。人还隔着两步，伞沿已经遮到了我的头顶。","method":"迎上来","ref":"word.298.1.line2"}]},{"key":"w14","title":"高兴地跑过去","base":"跑","original":"看见妈妈，我跑了过去。","variants":[{"model":"我【飞奔向】妈妈，没来得及停步，连人带书包扑进了她怀里。","method":"奔向","ref":"word.14.0.line2"}]},{"key":"w27","title":"打伞","base":"打","original":"下雨了，妈妈给我打伞。","variants":[{"model":"妈妈把伞往我这边【倾侧】，雨水顺着另一边的伞骨，流进了她的袖口。","method":"倾侧","ref":"word.27.0.line2"},{"model":"妈妈替我【撑】起伞，伞沿的雨滴连成银线，离我的肩膀只有一指宽。","method":"撑","ref":"word.27.1.line2"},null,{"model":"伞骨碰了一下我的发梢。妈妈愣了愣，笑着把胳膊又往上【举】了一截。","method":"举","ref":"word.27.3.line2"}]},{"key":"w302","title":"替人遮阳挡雨","base":"关心","original":"妈妈很关心我。","variants":[null,{"model":"妈妈把伞悄悄【偏向】我，到家时，她的左肩已经湿透了。","method":"偏向","ref":"word.302.1.line2"}]},{"key":"w119","title":"把菜放进锅里","base":"做饭","original":"妈妈把肉放进锅里。","variants":[null,{"model":"肉片顺着盘沿【滑入】热锅，边缘立刻卷起了一圈小花边。","method":"滑入","ref":"word.119.1.line2"}]},{"key":"w120","title":"在锅里翻动菜","base":"做饭","original":"爸爸在炒菜。","variants":[null,{"model":"爸爸手腕一送，【颠了下锅】，几片青椒打了个滚又落回去。","method":"颠锅","ref":"word.120.1.line2"}]},{"key":"w300","title":"一直陪在身边","base":"陪","original":"姐姐在旁边陪我。","variants":[null,{"model":"姐姐整晚【守在我床边】，我翻一个身，她就把滑落的被角掖回去。","method":"守着","ref":"word.300.1.line2"}]},{"key":"w390","base":"看","title":"一直看着","original":"我一直看着教练。","tags":"盯 盯住 眼睛 篮球 上场 看着 等待 替补 在替补席上等教练示意 目光像被固定住，生怕错过 篮球·替补等上场","variants":[{"method":"钉在","model":"第四节还剩两分钟。看台上的人都盯着球，我的目光却【钉在】教练身上。他刚一抬手，我就从板凳上弹了起来。那只手却越过我，指向了身旁的队友。","ref":"word.390.0.line2"}],"practice":true},{"key":"w391","base":"头发","title":"头发变白了","original":"头发又白了。","tags":"白发 发根 一茬雪白 染发 头发变白 染过的头发又露出了白根 发根又齐齐长出一截白发 家人·给妈妈梳头","variants":[{"method":"一茬","model":"妈妈坐在镜子前，让我帮她扎个马尾。我用木梳把她耳边的头发往上一拢，底下竟藏着【一茬】短短的白发，细细密密的。我的手停了停。镜子里，妈妈笑着问：“怎么，打结了？”","ref":"word.391.0.line2"}],"practice":true},{"key":"w392","base":"手","title":"手指和手心的姿势","original":"妈妈的手很好看。","tags":"指尖 手掌 手指 轻垂 微含 舞蹈 跳舞 老照片 文艺汇演 从一双手认出舞姿 指尖微微下垂，掌心稍稍内收 家人·翻看妈妈的旧舞台照","variants":[{"method":"轻垂、微含","model":"我照着演出照，学妈妈年轻时的手势。手腕倒是抬起来了，五指却绷得笔直。妈妈从我身后轻轻一托，我的指尖便随之【轻垂】，掌心【微含】，恰好拢得住一瓣花。","ref":"word.392.0.line2"}],"practice":true},{"key":"w393","base":"说","title":"说得断断续续","original":"这几句我背得不流利。","tags":"演讲 说话 卡壳 结尾 忘词 背稿 说不顺 背诵 演讲时没能一口气背完 话说得不顺，断了又接上 演讲·背稿卡壳","variants":[{"method":"磕绊","model":"“我想感谢……感谢……”临上台前明明背得很熟，开了口却【磕磕绊绊】。我抬眼望去，第一排的妈妈正朝我点头。“我想感谢我的母亲。”这回，我一口气说完了。","ref":"word.393.0.line2"}],"practice":true},{"key":"w394","base":"盼望","title":"等不及想试试","original":"我还想骑一次。","tags":"试一试 想试 自行车 学骑车 车铃 迫切 心痒 刚学会就想再试一次 心里兴奋，很想亲自试试 成长·学骑自行车","variants":[{"method":"跃跃欲试","model":"昨天我才歪歪扭扭地骑完一小圈。今早，爸爸刚把车推出院门，我就【跃跃欲试】，一脚已经踩上踏板，回头还叮嘱他：“这回您可别扶啊！”","ref":"word.394.0.line2"}],"practice":true},{"key":"w395","base":"犹豫","title":"拿不定主意","original":"我迟迟选不定作文题。","tags":"两件事难选择 选题 选择 考试失利 试卷 下笔 两难 犹豫不决 考场上两个题目选哪一个 两个题目，不知选哪一个 考场·二选一作文","variants":[{"method":"踌躇","model":"第一题可以写那场接力赛，第二题正好写外婆。我捏着笔【踌躇】了好一阵，旁边已经响起沙沙的落笔声，我的草稿纸上还并排站着两个题号。","ref":"word.395.0.line2"}],"practice":true},{"key":"w396","base":"雨","title":"雨停了还在滴水","original":"雨停了，还有滴水声。","tags":"雨停了 檐下 雨后 水滴 滴答 屋檐 瓦沟 雨声 雨停了，屋檐还在滴水 雨停后留下来、还没流尽的水 雨后·屋檐听雨","variants":[{"method":"残水","model":"窗外还在滴答作响。我撑开伞走出楼门，却迎面撞上一片阳光。回头一看，是屋檐上的【残水】，隔一会儿就在铁皮棚顶敲一下。","ref":"word.396.0.line2"}],"practice":true},{"key":"w397","base":"雾","title":"雾里看不清远处","original":"山路看不清了。","tags":"雾里 大雾 起雾 山路 石阶 爬山 模糊 远近 山门外的石阶看不清了 景物被雾遮住，隐约看得见 登山·山路起雾","variants":[{"method":"隐在","model":"我站在半山亭往下望。刚才走过的那段山路已【隐在】雾里，只有一顶红帽子时隐时现，从两棵松树之间慢慢移了过去。","ref":"word.397.0.line2"}],"practice":true},{"key":"w399","title":"分一点给别人","original":"我把自己的红纸分给了同桌。","tags":"同桌互助 帮助同学 分享 剪纸 红纸 分出 分给 让出 匀给 腾出 一张纸 一半 地方 时间 分红纸 剪窗花 匀出 给 日常用词 从自己那一份里分给别人 从已有的一份中分出一些 手工·剪窗花分红纸","variants":[{"method":"匀出","model":"同桌把剪破的窗花摊在膝头，一点点往回拼。我数了数手里的红纸，正好还剩两张，便【匀出】一张，轻轻推过两张课桌间的那道缝。“一人一张，这回咱俩可都得悠着点儿。”","ref":"word.399.0.line2"}],"practice":true,"base":"给"},{"key":"w400","title":"脸上露出笑容","original":"她笑着答应了。","tags":"笑容 明朗 灿烂 笑得灿烂 粲然 一笑 微笑 爽快 接力赛 最后一棒 队友 同学 答应 放心 交代任务 接力比赛 粲然一笑 笑 日常用词 笑容明朗，答应得爽快 笑得明朗灿烂 运动会·临时接棒","variants":[{"method":"粲然一笑","model":"“最后一棒，敢不敢接？”大家都看着她。她【粲然一笑】，把外套往我怀里一塞：“替我拿着，终点见！”","ref":"word.400.0.line2"}],"practice":true,"base":"笑"},{"key":"w401","title":"没能如愿，心里难受","original":"我失望地走回了座位。","tags":"失望 失落 扫兴 怏怏 不高兴 闷闷不乐 悻悻 愿望落空 沮丧 走回去 篮球 替补 没能上场 没被选中 场边 篮球比赛 怏怏地 难过 日常用词 没能如愿，扫兴地走开 不高兴、没兴致地做下一件事 篮球·没能上场","variants":[{"method":"怏怏地","model":"我早把鞋带重新系了一遍，连外套都脱了。教练却朝我身后喊了声“小林”。我【怏怏地】坐回替补席，把刚脱下的外套慢吞吞地穿了回去。","ref":"word.401.0.line2"}],"practice":true,"base":"难过"},{"key":"w402","title":"云从天边慢慢升起","original":"山那边出现了一大片云。","tags":"看云 云朵 白云 天空 火烧云 晚霞 云彩 远山 山顶 山脊 冒出来 飘来 生长 长出来 爬山 登山 远足 云出现了 云变大了 云层 沿途山色 生长出来 云 日常用词 云从远处一点点长高 像植物一样，从天边越长越高 登山·山顶看云","variants":[{"method":"生长出来","model":"我们坐在石阶上分吃一个橘子。刚剥开皮，山脊那边才露出一点白。等最后一瓣送进嘴里，一大团云已从那里【生长出来】，把山顶的铁塔吞去了一半。","ref":"word.402.0.line2"}],"practice":true,"base":"云"},{"key":"w403","title":"地上、墙上的阳光","original":"夕阳照在操场上。","tags":"日落 太阳 落日 放学 黄昏 傍晚 余晖 夕阳 晚霞 斜阳 阳光洒下 铺开 光辉 操场 跑道 光照着 回家路上 放学接送 平铺 阳光 日常用词 夕阳铺满地面 光贴着地面铺得很开 放学·傍晚操场","variants":[{"method":"平铺","model":"训练结束，操场空了。橘红的阳光【平铺】在跑道上，一直铺到远处的沙坑边。体育老师推着一车篮球走过，长长的影子也跟着从这片金红里滑了过去。","ref":"word.403.0.line2"}],"practice":true,"base":"阳光"},{"key":"w404","title":"在一堆东西里寻宝","original":"我又翻了翻旧书，想看看里面还藏着什么。","tags":"寻找 翻找 再找 惊喜 发现 寻宝 意外收获 旧书 翻书 旧物 书页 书签 纸条 翻箱子 回忆 翻到夹页 一本旧书 打捞 找 日常用词 翻找时有了意外收获 像从水里捞一样，找到意外的收获 旧物·整理旧书","variants":[{"method":"打捞","model":"旧课本里飘出一枚压得薄薄的枫叶。我索性盘腿坐下，一页页翻过去，想再从这箱书里【打捞】点什么。翻到最后，还真捞出一张借条：“今借同桌半块橡皮，明天还。”","ref":"word.404.0.line2"}],"practice":true,"base":"找"},{"key":"w405","title":"地上、墙上的阳光","original":"一片阳光照在书桌上。","tags":"一片光 一片阳光 一方光 一方阳光 窗户 窗光 书桌 桌面 阳光照在 窗边 教室 练字 光斑 量词 阳光照进来 阳光照到桌上 铺开纸时 练习书法 一方 阳光 日常用词 窗光照出一方亮处 有边有角的一小块亮光 书法·午后练字","variants":[{"method":"一方","model":"午后，窗格把【一方】阳光投在我的宣纸上。我蘸饱了墨，借着这现成的格子写了个“永”字。写到最后一捺，那方格子已经悄悄挪开了一点。","ref":"word.405.0.line2"}],"practice":true,"base":"阳光"},{"key":"w406","title":"被雨淋湿了","original":"雨把叶子打湿了。","tags":"打湿 弄湿 沾湿 湿了 淋湿 树叶 叶子 落叶 雨天 下雨 雨中 伞 声音 干叶 沙沙声 声音消失 经过树下 雨中撑伞 濡湿 雨 日常用词 干叶子被雨淋湿了 沾了水，变湿了，偏书面 雨天·校园小路","variants":[{"method":"濡湿","model":"昨天放学，我还专挑梧桐叶踩，听它们在鞋底咔嚓作响。一夜细雨【濡湿】了落叶。今天再踩上去，脚下悄无声息，鞋底倒带起了一片。","ref":"word.406.0.line2"}],"practice":true,"base":"雨"},{"key":"w407","title":"声音在四周传开","original":"琴声传了出来。","tags":"传来 声音传来 传出 飘来 响起 琴声 乐声 音乐 歌声 钢琴 练琴 回荡 弥漫开来 走廊 琴房 琴声传开 弥漫 声音 日常用词 乐声慢慢传开，四周都听得见 声音慢慢散开，四周都听得见 校园·放学后的琴房","variants":[{"method":"弥漫","model":"放学后，最后一间琴房的门还留着一道缝。琴声从那道缝里漏出来，渐渐【弥漫】在空荡荡的走廊里。我走到楼梯口，脚下的步子不知什么时候也合上了拍子。","ref":"word.407.0.line2"}],"practice":true,"base":"声音"},{"key":"w408","title":"眼里露出喜悦","original":"她看见我，眼里满是惊喜。","tags":"眼睛 眼神 眼里 眼中 眼前一亮 眼睛一亮 惊喜 重逢 突然认出 高兴 惊喜地 见面 好久不见 接我 放学接送 校门口 眼里有惊喜 眼睛里 迎上来 跳出惊喜 眼睛亮 日常用词 忽然认出熟悉的人 刚认出来，眼里立刻有了惊喜 放学·校门口重逢","variants":[{"method":"跳出惊喜","model":"一片蓝白校服涌出校门。外婆眯着眼，一张脸一张脸地认过去。我踮起脚，朝她挥了挥手。她的眼睛忽地睁大，眼里【跳出惊喜】来，手里的围巾也跟着高高扬起。","ref":"word.408.0.line2"}],"practice":true,"base":"眼睛亮"},{"key":"w409","title":"伸出手又收回","original":"我伸手去拿试卷，又一下子把手收了回来。","tags":"手 收回 把手收回 缩 缩回 缩回手 抽回 伸手拿 手缩了回来 迟疑 害怕 受惊 吓了一跳 考试 卷子 成绩单 缩手 伸手去拿 收手 把手缩回去 收试卷 考试失利 伸手 日常用词 伸手去拿，忽然又收回来 手一下子往回收 考试·发还试卷","variants":[{"method":"缩手","model":"折起的卷角下露出一个鲜红的“6”。我一【缩手】，试卷又滑回了同桌面前。他把卷角捋平，笑着推了过来：“看全了，九十六！”","ref":"word.409.0.line2"}],"practice":true,"base":"伸手"},{"key":"w410","title":"走得吃力","original":"鞋底沾满了泥，走起来很费劲。","tags":"拖着 沾泥 黏泥 粘泥 泥巴 泥泞 山路 雨后 雨中 远足 走路 爬山 沉重 脚步沉重 抬脚 走得艰难 鞋底 拖着泥走 鞋底沾了泥 一步一步 上山 拖 走 日常用词 鞋底沾满了泥，越走越沉 鞋底带着重物往前挪 远足·雨后上山","variants":[{"method":"拖","model":"刚上山时，我还绕开水洼，生怕弄脏新鞋。走到半山腰，两只鞋底已各【拖】着一大团黏泥。我扶着树干，把鞋底往石头上磕了好几下。才轻快了两步，泥巴又黏了上来。","ref":"word.410.0.line2"}],"practice":true,"base":"走"},{"key":"w411","title":"心里不服输","original":"受了伤，不能跟着练，我心里很不甘心。","tags":"不服输 想赢 不甘心 憋着 憋着一口气 一股劲 咬牙 坚持 练习 受伤 养伤 暂停训练 复训 运动会 长跑 跑步 不肯服输 输了 复赛 长跑比赛 憋着一股劲 日常用词 暂时做不了，心里却不服输 一时使不上力，心里却很想做到 训练·受伤后等待归队","variants":[{"method":"憋着一股劲","model":"养伤的日子里，我替队友掐表，心里却一直【憋着一股劲】。获准归队那天，我第一个到了操场。走过看台，我把秒表递给队长：“今天，换你给我计时。”","ref":"word.411.0.line2"}],"practice":true,"base":"坚持"}]},"<style>/* 颜色、字号和控件继承自学生站 catalog.css。基础样式置于低优先级图层。 */\n@layer base {\n  :host{display:block;color:var(--ink);font:16px/1.65 var(--font);overflow-wrap:anywhere}\n  *,*::before,*::after{box-sizing:border-box}\n  h2,h3,p,figure,blockquote,ol{margin:0}\n  button,input{color:inherit;font:inherit}\n  button{border:0;background:none;color:var(--green);font-size:15px;line-height:1.5;min-height:var(--control);padding:7px 6px;cursor:pointer;touch-action:manipulation}\n  input{border:1px solid var(--field);width:100%;min-width:0;line-height:1.7}\n  .go{font-weight:bold;color:white;padding:11px 22px}\n  .ic{pointer-events:none;display:block;width:18px;height:18px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round;flex:none}\n}\n:host([hidden]),[hidden],#side .sheetHead,.noResults #detail{display:none!important}\n#list,#detail,dialog{scrollbar-width:thin;scrollbar-color:#9aafa5 var(--paper);overscroll-behavior:contain}\n#side{min-width:0}\n#list button{overflow-wrap:anywhere}\n#list [aria-pressed=true]::after{flex:none}\n#list .materialGroup{grid-column:1/-1;color:var(--note);font:600 14px/1.55 var(--font);padding:16px 12px 3px}\n#list .materialGroup:first-child{padding-top:0}\n#side .catalogRail{max-height:max(220px,calc(100vh - 186px));max-height:max(220px,calc(100dvh - 186px));overflow:auto;overscroll-behavior:auto;scrollbar-gutter:stable}\n#side .catalogRail button{padding-inline:12px}\n#drawer #list{max-height:calc(86vh - 62px);max-height:calc(86dvh - 62px);overflow:auto;padding-bottom:calc(17px + env(safe-area-inset-bottom,0px))}\n#drawer .materialGroup{padding:10px 6px 4px;text-align:left;border-bottom:1px solid var(--line)}\n#drawer .materialGroup:first-child{padding-top:0}\n#drawer .categoryOptions button{background:var(--page);border:1px solid var(--line)}\n#drawer .categoryOptions button[aria-pressed=true]{background:var(--green);border-color:var(--green);color:white}\n\n#menuTitle{color:var(--ink)}\n#form input:focus-visible{outline:2px solid var(--green);outline-offset:1px}\n.findOptions{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.findOptions .wordKeys button{padding-inline:14px;font:500 16px/1.4 var(--font)}\n.findOptions .wordKeys [aria-pressed=true]{font-weight:650}\n#mobile{display:flex;align-items:center;gap:5px;color:var(--green)}\n#mobile .ic{width:15px;height:15px}\n#pageTitle{overflow-wrap:anywhere}\n.workspace{display:grid;align-items:start;grid-template-columns:minmax(0,1fr) minmax(0,1.11fr);gap:clamp(16px,1.8vw,26px)}\n#stageArea{overflow:clip;min-width:0}\n.stage{padding:17px 22px 12px}\n.stage>h3{font:600 16px/1.5 var(--font);color:var(--note);margin:0 0 6px}\n.sentence-row{display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;width:100%;color:var(--ink);min-height:54px;padding:10px 12px}\n.sentence-row .lineArrow{flex:none;margin-right:4px}\n.sentence-row .plainLine{font-weight:550}\n.sentence-row:focus-visible,.sentence-row[aria-pressed=true]:focus-visible{outline-offset:-3px}\n.stage .sentence-row{margin-inline:-10px;width:calc(100% + 20px)}\n.sceneItem{content-visibility:auto;contain-intrinsic-size:auto 66px}\n.sceneItem .sentence-row{border-radius:0;min-height:66px;padding:14px 22px}\n.sentence-row[aria-pressed=true]{background:var(--pale);color:var(--green)}\n.sentence-row[aria-pressed=true] .plainLine{color:var(--green);font-weight:650}\n.sentence-row[aria-pressed=true] .lineArrow{color:currentColor}\n.noResults .workspace{display:block}\n.noResults #stageArea{border:0;border-radius:0;background:none}\n.noResults #stageArea .clear{padding:0;text-align:left;font-size:16px}\n@media(hover:hover){\n  .findOptions .wordKeys button:not([aria-pressed=true]):hover,.categoryOptions button[aria-pressed=false]:hover,.sentence-row[aria-pressed=false]:hover{background:#edf4ee}\n}\n@media(min-width:861px) and (min-height:570px){\n  #side{position:sticky;top:24px}\n}\n@media(min-width:861px) and (max-width:1080px){\n  #side .catalogRail{padding-right:7px;gap:4px}\n  #side .catalogRail button{padding-inline:8px}\n  .workspace{grid-template-columns:minmax(0,1fr) minmax(0,1.18fr);gap:14px}\n  .stage,.sceneItem .sentence-row{padding-inline:16px}\n}\n@media(max-width:860px){\n  #side{display:none}\n  .workspace{display:block}\n  .findOptions{margin-top:12px}\n  .findOptions .mobileMenuBar{margin:0}\n  .findOptions .wordKeys button{font-size:15px;padding-inline:11px}\n  #stageArea button,.findOptions button{scroll-margin-block:60px calc(76px + env(safe-area-inset-bottom))}\n  .stage{padding:14px 16px 5px}\n  .stage>h3{font-size:15px;margin-bottom:3px}\n  .stage .sentence-row{padding:10px 10px;min-height:52px}\n  .stage .sentence-row+.sentence-row,.stage #detail+.sentence-row{border-top:1px solid #dfe6df;border-radius:0}\n  .sceneItem .sentence-row{padding:14px 16px;min-height:60px}\n  #drawer .sheetHead{min-height:58px;padding:6px 15px}\n  #drawer .sheetHead h2{font-size:17px}\n}\n@media(max-width:375px){\n  #drawer #list{gap:6px;padding-inline:10px}\n  .findOptions .wordKeys button{padding-inline:9px;font-size:14px}\n}\n@media(max-width:355px){\n  .findOptions .wordKeys button{padding-inline:7px}\n}\n/* 结尾对照沿用目录和正文的两种字形。 */\n.findOptions .wordKeys{flex-wrap:nowrap}\n.findOptions .wordKeys button{white-space:nowrap;min-height:44px}\n.endStage h3{color:var(--green);font-size:16px}\n.endCaption{display:grid;min-width:0;gap:3px}\n.endFocus{color:var(--note);font:500 13px/1.5 var(--font)}\n.endRow[aria-pressed=true] .endFocus{color:var(--green)}\n.endStage .endRow{min-height:78px;padding-block:12px}\n.endStage .endRow+.endRow{border-top:1px solid var(--line)}\n.endStage+.endStage,.stage+.endStage,.sceneItem+.endStage{border-top:1px solid var(--line)}\n@media(max-width:860px){\n\n .findOptions .wordKeys{gap:5px}\n .findOptions .wordKeys button{padding-inline:9px}\n .findOptions .mobileMenuBar button{padding-inline:7px;gap:4px;min-height:44px}\n}\n@media(max-width:430px){\n .findOptions{gap:3px}\n .findOptions .wordKeys{gap:3px}\n .findOptions .wordKeys button{font-size:14px;padding-inline:7px}\n .findOptions .mobileMenuBar button{font-size:14px;padding-inline:6px}\n .findOptions .mobileMenuBar svg:first-child{display:none}\n}\n@media(max-width:375px){\n .findOptions .wordKeys button{font-size:14px;padding-inline:4px}\n .findOptions .mobileMenuBar button{padding-inline:4px}\n .findOptions .mobileMenuBar svg{display:none}\n}\n@media(max-width:340px){\n .findOptions .wordKeys button{font-size:13px;padding-inline:4px}\n .findOptions .mobileMenuBar button{font-size:13px;padding-inline:3px}\n}\n\n.endStage .endRow:not([aria-pressed=true]){border-radius:0}\n@media(max-width:860px){.endStage .endRow{border-radius:0}.endStage{padding-block:9px 7px}.endStage>h3{margin-top:6px}}\n\n/* 句子升级的对照卡。复用目录的三色、按钮和重点标记。 */\n#detail{--inset:16px;position:sticky;top:24px;min-width:0}\n\n.comparePair{border:1px solid var(--line);border-radius:var(--panel);background:var(--page);overflow:clip}\n\n.originalBlock{padding:15px var(--inset);border-bottom:1px solid var(--line)}\n.originalLabel{display:flex;align-items:baseline;justify-content:space-between;gap:8px;color:var(--note);font:500 14px/1.6 var(--font)}\n\n.originalBlock p,.sentence-row .plainLine{font:400 18px/1.65 var(--book);color:var(--ink);line-break:strict}\n.originalBlock p{margin:4px 0 0}\n.upgradeBlock{padding:15px var(--inset) 13px;container:upgrade / inline-size}\n\n.upgradeTitle h3{font:600 14px/1.6 var(--font);color:var(--tone);margin:0}\n.methodOptions{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 13px}\n.methodOptions button{font:500 15px/1.45 var(--font);min-height:var(--control);min-width:var(--control);padding:7px 12px;border-radius:var(--radius);background:var(--wash);color:var(--tone);position:relative}\n.methodOptions button[aria-pressed=true]{background:var(--tone);color:white;font-weight:700}\n.methodOptions:has([data-method=\"3\"]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n@container upgrade (min-width:444px){\n .methodOptions:has([data-method=\"3\"]){display:flex}\n}\n@container upgrade (max-width:310px){\n .methodOptions{gap:6px}\n .methodOptions button{font-size:14px;padding:6px 8px}\n}\n@container upgrade (max-width:235px){\n .methodOptions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n .methodOptions button{padding:4px 3px}\n}\n.upgradeBlock .modelText{font:600 var(--example-size)/1.8 var(--book);letter-spacing:0;margin:5px 0 10px;color:var(--ink);white-space:normal;overflow-wrap:break-word;line-break:strict}\n.upgradeBlock .modelText mark{color:var(--tone);background:linear-gradient(transparent 76%,var(--wash) 76%)}\n.upgradeBlock .modelText,.sentence-row .plainLine,.originalBlock p{word-break:normal;text-wrap:wrap;line-break:strict}\n.plainLine{min-width:0;flex:1}\n.sentence-row{-webkit-tap-highlight-color:transparent}\n.sentence-row:active{background:var(--pale)}\n#detail .singlePair .originalBlock p,.endOriginal p{font-weight:400;color:#3e5650}\n#detail .singlePair .originalBlock h2{font:500 14px/1.6 var(--font);color:var(--note)}\n.endOriginal .originalLabel{color:var(--note)}\n.methodOptions button{scroll-margin-block:10px}\n#detail .clipTools button{scroll-margin-block:14px}\n#detail .clipTools{margin:9px 0 0}\n.copyField{position:fixed;left:0;top:0;opacity:0}\n.endRelated{display:flex;justify-content:flex-end;padding-top:6px}\n.endRelated button,.endBack{font:500 14px/1.5 var(--font);color:var(--green);min-height:var(--control)}\n.endBack{margin-bottom:5px}\n\n\n\n.sentence-row[aria-pressed=true] .plainLine{font-weight:600}\n\n@media(hover:hover){\n .methodOptions button:hover{box-shadow:inset 0 0 0 1px var(--tone)}\n}\n@media(min-width:861px) and (max-width:1080px){#detail{--inset:12px}}\n/* 左侧选范围，中间选具体原句，右侧只有这一句的改写。 */\n#sentences.endingView:not(.noResults)>.listHeading{display:none}\n#sentences.endingView:not(.noResults) .workspace{margin-top:20px;grid-template-columns:minmax(0,.93fr) minmax(0,1.17fr)}\n#sentences .endAreas{display:none}\n#stageArea .endStage{padding:19px 21px 14px;scroll-margin-top:20px}\n#stageArea .endStage>h3{font:600 16px/1.55 var(--font);margin:0 0 7px;color:var(--green)}\n#stageArea .endStage .endRow{min-height:52px;padding:10px 10px;gap:10px}\n#stageArea .endStage .endRow:not([aria-pressed=true]){border-radius:0}\n#stageArea .endStage .endRow[aria-pressed=true]{border-radius:var(--radius)}\n#stageArea .endStage .endRow+.endRow{border-top-color:var(--tint)}\n#stageArea .endStage .endRow[aria-pressed=true],#stageArea .endStage .endRow[aria-pressed=true]+.endRow{border-top-color:transparent}\n#stageArea .plainLine{font:400 18px/1.67 var(--book);color:#344c45}\n#stageArea button[aria-pressed=true] .plainLine{font-weight:550;color:var(--green)}\n#stageArea .relatedHeading{font:600 17px/1.55 var(--font);margin:0;background:var(--paper);padding:17px 20px;border-block:1px solid var(--line)}\n#detail .originalBlock{padding-block:16px 17px}\n#detail .singlePair .originalBlock h2{font-size:14px;line-height:1.5;font-weight:400;color:var(--note)}\n#detail .singlePair .originalBlock p{font:400 18px/1.65 var(--book);color:#4c605a;margin-top:4px}\n#detail .upgradeBlock{padding-top:18px;padding-bottom:14px}\n#detail .methodOptions{margin-bottom:14px}\n#detail .upgradeTitle h3{font-weight:500;letter-spacing:.02em}\n#detail .upgradeBlock .modelText{font:600 var(--example-size)/1.82 var(--book);color:var(--ink);margin:7px 0 0}\n#detail .actions.clipTools{margin:14px 0 0;padding:0;gap:6px;border:0}\n#detail .clipTools button{font-weight:500}\n#detail .clipTools .copy{font-weight:400}\n#detail .upgradeBlock.endPick .methodOptions:has([data-method=\"3\"]){display:flex}\n@container upgrade (max-width:316px){\n #detail .upgradeBlock.endPick .methodOptions:has([data-method=\"3\"]){display:grid;grid-template-columns:1fr 1fr}\n}\n@media(min-width:861px){\n #detail{max-height:none;overflow:visible}\n #detail .endBack{padding-left:0}\n #detail .singlePair .originalBlock p{font-size:18px}\n .methodOptions button{border:0}\n}\n@media(min-width:861px) and (max-height:585px){\n #detail{position:static}\n}\n@media(max-width:860px){\n #sentences.endingView:not(.noResults) .workspace{margin-top:12px}\n #sentences.endingView .endAreas:not([hidden]){display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;padding-top:11px;margin-top:12px;border-top:1px solid var(--line)}\n #sentences .endAreas button{font:500 14px/1.5 var(--font);min-width:0;min-height:44px;flex:1;padding:6px 3px;white-space:nowrap;background:var(--tint);color:var(--ink)}\n #sentences .endAreas button[aria-pressed=true]{color:var(--green);font-weight:650;box-shadow:inset 0 0 0 1px var(--green);background:var(--pale)}\n #sentences .endAreas:has(button:nth-child(5)) button{font-size:13px}\n #stageArea .stage{padding-inline:12px}\n #stageArea .endStage{padding:15px 12px 10px;scroll-margin-top:64px}\n #stageArea .endStage>h3{font-size:15px;margin-bottom:4px}\n #stageArea .endStage .endRow+.endRow{border-top:1px solid var(--tint)}\n /* 原句与当前表达共用目录的左右边距，结果随页面一起滚动。 */\n #stageArea .sentence-row .lineArrow{transform:rotate(135deg);margin-bottom:4px;color:var(--note)}\n #stageArea .sentence-row[aria-expanded=true] .lineArrow{transform:rotate(-45deg);margin-block:4px 0;color:var(--green)}\n #stageArea .sentence-row[aria-expanded=true] .plainLine{color:var(--green)}\n .sentence-row.prompt .plainLine::before{content:\"描写情境\";display:block;font:400 14px/1.5 var(--font);color:var(--note)}\n #detail{--inset:0px;position:static;padding:1px 0 12px;overflow:visible;overscroll-behavior:auto}\n .sceneItem #detail{margin-inline:12px}\n .sceneItem .sentence-row{padding-inline:12px}\n #detail .singlePair{border:0;border-radius:0}\n #detail .singlePair .originalBlock{padding-block:4px 10px;border:0}\n #detail .upgradeBlock{padding:0}\n #detail .methodOptions{margin-bottom:10px}\n #detail .upgradeTitle h3{font:500 14px/1.55 var(--font);color:var(--green);margin:0}\n #detail .upgradeBlock .modelText{margin-top:4px}\n #detail .endRelated{padding-top:3px}\n #detail .actions.clipTools{margin-top:11px}\n #detail .endBack{padding:4px;min-height:44px}\n #list .materialGroup{padding-top:15px}\n #list:has([data-topic]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n #list button[data-topic]{font:500 15px/1.5 var(--font);text-align:center;white-space:normal;min-width:0}\n}\n@media(max-width:375px){\n #sentences.endingView .endAreas:not([hidden]):has(button:nth-child(5)){display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}\n #sentences .endAreas button{font-size:13px;padding-inline:1px}\n}\n@media(max-width:480px){\n #sentences .workspace{margin-inline:calc(8px - var(--gutter))}\n}\n@media(max-width:383px){\n #stageArea .stage{padding-inline:10px}\n .sceneItem #detail{margin-inline:10px}\n .sceneItem .sentence-row{padding-inline:10px}\n}\n[data-flow] .flow-tail,:is([data-flow=word],[data-flow=compact]) .flow-word,\n[data-flow]:not([data-flow=tail]) .flow-quote{white-space:nowrap}\n/* 仅当保词会多换一行时尝试微调，每字最多收紧约半像素。 */\n.modelText[data-flow=compact],[data-flow=compact]{letter-spacing:-.03em}\n\n /* 句子升级：一级是素材大类，二级是具体素材，三级定位到写作环节。 */\n#list:has([data-section]){--branch-offset:14px;--leaf-offset:31px;--title-pad:12px}\n#list .sectionTitle{margin:0;min-width:0;font:inherit}\n#list .sectionTitle:not(:first-child){border-top:1px solid var(--line);padding-top:5px}\n#list .sectionTitle:has(+ .materialChoices:not([hidden])){margin-bottom:2px}\n#list .sectionTitle button[data-section]{\n width:100%;min-height:50px;display:flex;gap:8px;align-items:center;justify-content:space-between;\n font:700 18px/1.45 var(--font);letter-spacing:.015em;text-align:left;white-space:nowrap;\n background:transparent;color:var(--accent);border:0;border-radius:var(--radius);padding:9px var(--title-pad);\n scroll-margin-block:0\n}\n#list .sectionTitle [data-section]::after,\n#side #list .materialChoices [data-material][aria-expanded]::after{\n content:\"\";display:block;flex:none;width:8px;height:8px;border:solid currentColor;border-width:0 1.7px 1.7px 0;\n transform:rotate(-45deg);margin:0 4px 0 auto\n}\n#list .sectionTitle [data-section][aria-expanded=true]::after,\n#side #list .materialChoices [data-material][aria-expanded=true]::after{transform:rotate(45deg);margin-top:-4px}\n#list .sectionTitle [data-section][aria-expanded=true]{background:var(--tint)}\n#list .sectionTitle [data-section].hasCurrent{background:var(--accent);color:white}\n#list .materialChoices[hidden]{display:none!important}\n#list .materialChoices [data-material]{\n min-height:44px;line-height:1.5;font-size:16px;letter-spacing:0;font-weight:500;\n border-radius:var(--radius);color:#304d45;scroll-margin-block:0\n}\n#list .materialChoices [data-material][aria-pressed=true]{background:#deeee5;color:#105f4d;font-weight:650}\n#list :is([data-section],[data-material],[data-jump]):focus-visible{outline:2px solid var(--green);outline-offset:-2px}\n@media (hover:hover){\n #list .sectionTitle [data-section]:not(.hasCurrent):hover,#list .materialChoices [data-material][aria-pressed=false]:hover{background:#e8f1eb;color:var(--accent)}\n #list .sectionTitle [data-section].hasCurrent:hover{background:#175445}\n}\n@media(min-width:861px){\n .catalogGrid:has([data-section]){--rail:202px;--gap:clamp(24px,2.2vw,34px)}\n /* 为四个大类留出固定空间，长环节列表在组内滚动。 */\n #side #list.catalogRail:has([data-section]){\n  display:flex;flex-direction:column;align-items:stretch;gap:4px;padding-right:14px;\n  max-height:max(500px,calc(100dvh - 182px));scrollbar-gutter:auto;overflow-anchor:none\n }\n #side #list .sectionTitle{flex:none}\n #side #list .materialChoices{display:contents}\n #side #list .materialChoices [data-material]{\n  margin-left:var(--branch-offset);width:calc(100% - var(--branch-offset));padding:7px var(--title-pad);\n  flex:none;gap:4px;justify-content:space-between\n }\n #side #list .materialChoices [data-material]:not([aria-expanded])::after{content:none}\n #side #list .materialChoices [data-material][aria-expanded]::after{width:7px;height:7px;border-width:0 1.5px 1.5px 0}\n #side #list .outlineWindow{container-type:size;flex:0 1 auto;min-height:88px}\n #side #list .outlineWindow:has(>.topicJumps[hidden]){display:none}\n #side #list .materialChoices .topicJumps{\n  position:relative;height:100%;height:round(down,100cqh,44px);overflow-y:auto;scroll-snap-type:y mandatory;\n  overflow-x:hidden;overscroll-behavior-y:auto;margin:0 0 0 var(--leaf-offset);padding:0 4px 0 7px;\n  border-inline-start:0;scrollbar-color:#9bb9ad transparent;scrollbar-width:thin;\n  background:linear-gradient(var(--line),var(--line)) 4px 0 / 1px 100% no-repeat;\n }\n @supports selector(::-webkit-scrollbar){\n  #side #list .materialChoices .topicJumps{scrollbar-width:auto;scrollbar-color:auto}\n  #side #list .materialChoices .topicJumps::-webkit-scrollbar{width:5px}\n  #side #list .materialChoices .topicJumps::-webkit-scrollbar-track{background:#e9efe9;border-radius:4px}\n  #side #list .materialChoices .topicJumps::-webkit-scrollbar-thumb{background:#a6c0b5;border-radius:4px}\n  #side #list .materialChoices .topicJumps::-webkit-scrollbar-thumb:hover{background:#638d7f}\n }\n #side #list .materialChoices .topicJumps button[data-jump]{\n  scroll-snap-align:start;\n  color:var(--note);background:transparent;min-height:44px;padding:7px 3px 7px 13px;\n  font:400 14px/1.5 var(--font);scroll-margin-block:0\n }\n #side #list .materialChoices .topicJumps button[aria-current]{color:var(--green);font-weight:650}\n #side #list .materialChoices .topicJumps button[aria-current]::before{\n  left:-6px;width:7px;height:7px;top:calc(50% - 3.5px);background:var(--green)\n }\n #side #list .materialChoices .topicJumps button:hover{color:var(--green);background:var(--tint)}\n #side #list.catalogRail:not(:has([data-section])) button[data-category]{font-size:17px;font-weight:600}\n #side #list.catalogRail:not(:has([data-section])) .topicJumps{margin-left:15px}\n #side #list.catalogRail:not(:has([data-section])) .topicJumps button{font-size:15px}\n}\n@media(min-width:861px) and (max-width:1080px){\n .catalogGrid:has([data-section]){--rail:165px;--gap:16px}\n #side #list.catalogRail:has([data-section]){--branch-offset:10px;--leaf-offset:20px;--title-pad:8px;padding-right:7px}\n #side #list .materialChoices .topicJumps{padding-right:0}\n #side #list .materialChoices .topicJumps button[data-jump]{padding-inline:10px 1px}\n #side #list.catalogRail:not(:has([data-section])) button[data-category]{font-size:16px}\n #side #list.catalogRail:not(:has([data-section])) .topicJumps{margin-left:8px}\n #side #list.catalogRail:not(:has([data-section])) .topicJumps button{font-size:14px}\n}\n@media(max-width:860px){\n #drawer #list.categoryOptions:has([data-section]){display:flex;flex-direction:column;gap:5px;padding-top:10px;overflow-anchor:none}\n #drawer #list .materialChoices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:2px 5px 8px 14px}\n #drawer #list .materialChoices [data-material]{background:var(--page);border:1px solid var(--line);padding:8px 5px;min-width:0}\n #drawer #list .materialChoices [data-material][aria-pressed=true]{background:#deeee5;color:#105f4d;border-color:#92bead}\n #drawer #list .materialChoices [data-material][aria-pressed=true]::before{\n  content:\"\";display:inline-block;width:6px;height:11px;margin-right:9px;border:solid var(--green);border-width:0 2px 2px 0;transform:rotate(45deg) translateY(-2px)\n }\n #drawer #list .sectionTitle button[data-section]{min-height:48px}\n #drawer #list .materialGroup{font-size:18px;color:var(--accent);font-weight:700}\n}\n\n\n /* 侧栏已固定在可见范围内，聚焦时无需留出正文按钮的滚动边距。 */\n @media (min-width:861px){#side #list [aria-controls=\"writingOutline\"]{scroll-margin-block:0}}\n @media (max-width:860px){\n  #stageArea .sceneHeading{padding:14px 12px 0;margin:0;color:var(--green);font:600 15px/1.55 var(--font)}\n  #stageArea .sceneHeading+.sentence-row{padding-top:8px;min-height:54px}\n  #stageArea .sceneItem:has(.sceneHeading){contain-intrinsic-size:auto 92px}\n  @media(max-width:379px){#stageArea .sceneHeading{padding-inline:10px}}\n }\n</style><svg style=\"position:absolute;width:0;height:0;overflow:hidden\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><!--\nISC License\n\nCopyright (c) 2026 Lucide Icons and Contributors\n\nPermission to use, copy, modify, and/or distribute this software for any\npurpose with or without fee is hereby granted, provided that the above\ncopyright notice and this permission notice appear in all copies.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES\nWITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF\nMERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR\nANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\nWHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\nACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF\nOR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n\n- --\n\nThe following Lucide icons are derived from the Feather project:\n\nairplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out\n\nThe MIT License (MIT) (for the icons listed above)\n\nCopyright (c) 2013-present Cole Bemis\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n-->\n<symbol viewBox=\"0 0 24 24\" id=\"i-Search\"><path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ArrowRight\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ArrowLeft\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ChevronLeft\"><path d=\"m15 18-6-6 6-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ChevronRight\"><path d=\"m9 18 6-6-6-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ChevronDown\"><path d=\"m6 9 6 6 6-6\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Bookmark\"><path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-PenLine\"><path d=\"M13 21h8\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-BookOpen\"><path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-NotebookPen\"><path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Menu\"><path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-List\"><path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-X\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Copy\"><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Check\"><path d=\"M20 6 9 17l-5-5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Download\"><path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Printer\"><path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-Lightbulb\"><path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-PencilLine\"><path d=\"M13 21h8\"/><path d=\"m15 5 4 4\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/></symbol><symbol viewBox=\"0 0 24 24\" id=\"i-ListFilter\"><path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/></symbol></svg>\n<div class=\"catalogGrid\">\n <aside id=\"side\">\n  <section id=\"menu\" aria-labelledby=\"menuTitle\">\n   <div class=\"sheetHead\"><h2 id=\"menuTitle\">选择素材</h2><button type=\"button\" id=\"close\">关闭 <span aria-hidden=\"true\">×</span></button></div>\n   <div id=\"list\" class=\"catalogRail\"></div>\n  </section>\n </aside>\n <section id=\"sentences\" class=\"catalogMain\" aria-labelledby=\"pageTitle\">\n  <form class=\"catalogSearch\" id=\"form\" role=\"search\">\n   <input type=\"search\" id=\"query\" name=\"q\" enterkeyhint=\"search\" aria-label=\"搜素材、句子或写法\" placeholder=\"搜素材、句子或写法\" autocomplete=\"off\" maxlength=\"100\">\n   <button type=\"submit\" class=\"go\">查找</button>\n  </form>\n  <div class=\"findOptions\">\n   <nav class=\"wordKeys\" aria-label=\"查找方式\">\n    <button type=\"button\" data-route=\"material\" aria-pressed=\"true\">按素材找</button>\n    <button type=\"button\" data-route=\"scene\" aria-pressed=\"false\">按描写找</button>\n    <button type=\"button\" data-route=\"ending\" aria-pressed=\"false\">结尾升华</button>\n   </nav>\n   <div class=\"mobileMenuBar\">\n    <button type=\"button\" id=\"mobile\" aria-controls=\"drawer\" aria-haspopup=\"dialog\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-List\"/></svg><span id=\"mobileLabel\">换素材</span><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-ChevronDown\"/></svg></button>\n   </div>\n  </div>\n  <div class=\"listHeading\"><h2 id=\"pageTitle\">演讲比赛</h2></div>\n  <div class=\"workspace\">\n   <section id=\"stageArea\" class=\"useTable\" aria-label=\"基础句\"></section>\n   <aside id=\"detail\" aria-label=\"原表达与升级表达\" aria-live=\"polite\"></aside>\n  </div>\n </section>\n</div>\n<dialog class=\"categorySheet\" id=\"drawer\" aria-labelledby=\"menuTitle\"></dialog>\n");
});
