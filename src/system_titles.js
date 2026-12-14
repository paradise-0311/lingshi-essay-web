(function(root){
 const v1=root.ESSAY_TITLE_SUGGESTIONS;
 root.ESSAY_TITLE_SUGGESTIONS={create(config){
  const {engine,ideaData}=config,old=v1.create(config),issued=new WeakSet();
  const byId=new Map(ideaData.essays.map(v=>[v.essayId,v]));
  const profiles=new Map(root.ESSAY_SYSTEM.profiles.map(v=>[v.essay_id,v]));
  const essays=new Map(config.corpus.essays.map(v=>[v.id,v]));
  const nouns=['热爱','坚持','重新出发的勇气','改变的力量','自己的价值','迈出第一步的勇气','过程的意义','理解','陪伴','信任','生活的美','实践的意义','寻常日子的美','担当','坚守','传承'];
  const verbs=['追寻热爱','坚持','重新出发','反思','欣赏自己','勇敢尝试','享受过程','换位思考','关心家人','相信自己','留心观察','在实践中思考','珍惜','承担责任','坚守原则','传承'];
  const ids=root.ESSAY_TAXONOMY.groups.flatMap(g=>g.items.map(v=>v.id));
  function suggest(q,r,options={}){
   if(!r||r.grade==='C'||r.grade==='D'||!q.titleStructure.incomplete||q.titleSuggestion||q.promptType==='choice')return [];
   const ideas=old.suggest(q,r,options);
   if(ideas.length)return ideas;
   const source=byId.get(r.essayId),obj=source.objects[0],word=obj?.value;
   const p=profiles.get(r.essayId),article=essays.get(r.essayId);
   const index=ids.indexOf(p.primary_intent?.intent_id),noun=nouns[index],verb=verbs[index];
   const thing=p.material.objects.find(v=>v.length>=2&&article.body.includes(v))||p.material.objects.find(v=>article.body.includes(v));
   const person=obj?.role==='person',family=p.material.primary==='material-family';
   const objectWord=person?thing:word||thing;
   const titleShape=q.title.replace(/[，, ]/g,'');
   const image=['背影','针脚','笔墨','光束','歌声','叮咛','灯光','琴声'].find(s=>article.body.includes(s));
   const rules=[
    [/触动心灵的_+$/,obj?.role==='activity'?'一幕':objectWord],
    [/^_+触动了我$/,source.ideas[0]?.title||objectWord],
    [/学会了_+$/,obj?.role==='activity'&&/剪纸|割稻|刺绣|国画|书法/.test(word)?word:verb],
    [/那个_+的人$/,index===13?'默默担当':index===14?'坚守原则':'让我难忘'],
    [/生活在_+之中$/,family?'亲情':noun],
    [/^_+就在细微处$/,index===10?'美':noun],
    [/你是我最_+的人$/,family?'想感谢':'敬佩'],
    [/与_+相遇$/,family?'温暖':p.material.objects.find(t=>/蒲公英|茑萝|牵牛花/.test(t))||person&&word||thing],
    [/读懂了_+$/,family&&p.material.people[1]?p.material.people[1]+'的心意':noun],
    [/把_+写在青春里$/,noun],
    [/把_+写成诗$/,objectWord],
    [/^_+是我的那座山$/,person?word:family?p.material.people[1]:null],
    [/^莫辜负_*$/,family?'亲情':noun],
    [/^那_+满是回忆$/,objectWord?.length>1?objectWord:null],
    [/^_+似一缕春风$/,person?word+'的关怀':objectWord],
    [/^走出_+$/, /胆怯|退缩|害怕|不敢/.test(article.body)?'胆怯':null],
    [/^走进_+$/,objectWord&&objectWord+'的世界'],
    [/_+里/,person&&image||objectWord],
    [/_+的味道/,person?thing:word],
    [/_+是我的启明星/,person?word:null],
    [/^我真_+你$/,person?'感谢':null]
   ];
   const isOpen=q.promptType==='topic'||q.promptType==='material';
   const object=q.title.match(/有_+相伴|藏在_+里|被_+点亮|我与_+的故事|_+就在身边|_+的味道|遇见_+|_+里的温暖|难忘的_+|_+是我的启明星|_+的智慧|_+让我增长了见识/);
   if(r.basis?.includes('劝勉的话改变了当事人的认识'))rules.unshift([/学问藏在_+里/,'一句话']);
   const rule=rules.find(([re])=>re.test(titleShape));
   const fill=rule?rule[1]:/值得_+(的时刻)?$/.test(q.title)?'珍藏':/那一瞬[,，]我_+/.test(q.title)?'懂了':/这样的人让我_+/.test(q.title)?'感动':/声音特别_+/.test(q.title)?'难忘':/我真_+你/.test(q.title)?'感谢':object?word:'';
   const title=isOpen?source.ideas[0]?.title:fill&&/_+/.test(q.title)?q.title.replace(/_+/,fill):fill&&titleShape==='莫辜负'?q.title+fill:'';
   const line=fill&&article.paragraphs.find(v=>v.text.includes(fill));
   const proof=isOpen?source.ideas[0]?.evidence:line?[{paragraphId:line.id,quote:fill},r.evidence[0]]:r.evidence.slice(0,2);
   if(!title||title===q.title||title.includes('_'))return [];
   const tip={title,sourceId:r.essayId,fill,reason:isOpen?source.ideas[0].reason:'从“'+p.narrative_focus+'”入手，写清题眼“'+fill+'”。',kind:isOpen?'topic':'completion',evidence:proof,original:q};
   issued.add(tip);return [tip];
  }
  function apply(original,tip){
   if(!issued.has(tip))return {...old.apply(original,tip),fromPrompt:original};
   if(tip.original!==original)throw Error('题名建议与当前题目不符');
   const q=engine.parse(tip.title,original.extra);
   q.conditions=[...new Map([...original.conditions,...q.conditions].map(c=>[c.code,c])).values()];
   q.title=tip.title;q.fromPrompt=original;q.raw=original.raw;q.parts.required=[...original.parts.required,...q.parts.required];
   q.titleSuggestion={sourceId:tip.sourceId,title:tip.title,kind:tip.kind};
   return q;
  }
  return {...old,suggest,apply};
 }};
})(window);
