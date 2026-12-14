/* Editorial title suggestions derived from this essay's existing source evidence.
 * Suggestions never edit a source title/body or replace the original task rules. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.ESSAY_TITLE_SUGGESTIONS=api;
})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  const str=x=>String(x??'');
  const norm=x=>str(x).normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  const clone=x=>JSON.parse(JSON.stringify(x));
  const unique=x=>[...new Set(x.filter(Boolean))];
  const SLOT=/(?:_+|＿+|﹏+|□+|…+|\.{3,}|—{3,}|（\s*）|\(\s*\))/gu;
  const TOPICS=[
    ['gratitude',/感激|感恩|感谢/],['remembrance',/惦念|思念|怀念|想念|牵挂/],
    ['admiration',/敬佩|佩服|赞许|榜样/],['emotional_response',/感动|触动/],
    ['growth',/成长|长大|收获|蜕变|进步/],['effort_growth',/坚持|努力|付出|积累|奋斗/],
    ['knowledge',/学问|知识|探索|求知/],['discovery',/发现|重新认识/],
    ['understanding',/懂得|领悟|理解|读懂/],['support',/陪伴|温暖|关怀|鼓励|力量/],
    ['self_value',/自己的价值|接纳自己|悦纳|为自己喝彩/],['local_culture',/传统文化|非遗|风俗|乡土/],
    ['nature_object',/自然物|托物言志/],['home_connection',/故乡|家乡|乡愁/],
    ['return_care',/反哺|孝亲|孝敬|回报长辈/],['sound',/声音|回响|叮咛/]
  ];
  const STOP=new Set(['话题','作文','故事','中国','生活','自己','这样的','最能','讲好','篇文章','关于','有关']);
  const segmenter=typeof Intl?.Segmenter==='function'?new Intl.Segmenter('zh-CN',{granularity:'word'}):null;
  function frame(parsed){
    const title=str(parsed.title).normalize('NFKC');
    const slots=[...title.matchAll(SLOT)];
    if(slots.length>1)return null;
    if(slots.length===1)return {title,template:title.replace(SLOT,'{slot}'),explicit:true};
    if(/^品尝\s+的滋味$/.test(title))return {title,template:title.replace(/\s+/,'{slot}'),explicit:true};
    if(/^(?:我懂得了|我明白了|我学会了|我不再|惦念|思念|怀念|遇见|邂逅|发现|忍不住|触动心灵的|这件事真让我)$/.test(title))return {title,template:title+'{slot}',explicit:false};
    return null;
  }
  function create({corpus,profiles,evidence,ideaData,engine}){
    if(!corpus?.essays||!ideaData?.essays||!engine)throw Error('建议题名数据未载入');
    const sources=new Map(corpus.essays.map(e=>[e.id,e]));
    const facts=new Map((evidence?.essays||[]).map(e=>[e.essayId,e.tasks||{}]));
    const profileMap=new Map((profiles?.essays||[]).map(e=>[e.essayId,e]));
    const rows=new Map(),warnings=[];const issued=new Set();
    function checkedEvidence(id,items){
      const source=sources.get(id);
      return (items||[]).filter(e=>source?.paragraphs.some(p=>p.id===e.paragraphId&&str(e.quote||e.verbatim).length>=4&&p.text.includes(e.quote||e.verbatim))).map(e=>({paragraphId:e.paragraphId,quote:e.quote||e.verbatim}));
    }
    function fact(id,code){
      const f=facts.get(id)?.[code];
      return f?.status==='yes'&&(f.scope||'central')==='central'&&checkedEvidence(id,f.evidence).length?f:null;
    }
    for(const row of ideaData.essays){
      if(!sources.has(row.essayId)||sources.get(row.essayId).title!==row.originalTitle){warnings.push(row.essayId+'：来源身份不一致');continue;}
      const objects=(row.objects||[]).filter(o=>o.value&&checkedEvidence(row.essayId,o.evidence).length).map(o=>({...o,evidence:checkedEvidence(row.essayId,o.evidence)}));
      const ideas=(row.ideas||[]).filter(i=>i.title&&i.taskCodes?.length&&i.taskCodes.every(c=>fact(row.essayId,c))&&checkedEvidence(row.essayId,i.evidence).length).map(i=>({...i,evidence:checkedEvidence(row.essayId,i.evidence)}));
      rows.set(row.essayId,{...row,objects,ideas});
    }
    const key=(p,s)=>JSON.stringify([p.raw,p.extra,p.title,p.topic,s.sourceId,s.kind,s.title,s.fill]);
    function suggest(parsed,result,{max=2,direction=''}={}){
      if(!parsed||!result||result.hardFailed||result.mismatches?.length||parsed.titleSuggestion)return [];
      const id=result.essayId,row=rows.get(id);if(!row)return [];
      if(parsed.promptType==='choice'||parsed.promptType==='material')return [];
      if(parsed.promptType!=='topic'&&!parsed.titleStructure?.incomplete)return [];
      const out=[];
      function add(title,fill,codes,ev,reason,focusNote='',kind='completion'){
        if(!title||[...title.matchAll(SLOT)].length||codes.some(c=>!fact(id,c)))return;
        const quote=checkedEvidence(id,ev);if(!quote.length||out.some(x=>norm(x.title)===norm(title)))return;
        const suggestion={title,fill,kind,reason,evidence:quote.slice(0,3),sourceId:id,taskCodes:codes,focusNote,warning:result.hardUnknown?'原题仍有要求需要核对；补题不会解除这些限制。':''};
        out.push(suggestion);issued.add(key(parsed,suggestion));
      }
      const f=code=>fact(id,code),ev=code=>f(code)?.evidence||[];
      const objectList=role=>row.objects.filter(o=>!role||role.includes(o.role));
      const fill=(value,codes,evidence,reason,note='')=>{
        const fr=frame(parsed);if(fr)add(fr.template.replace('{slot}',value),value,codes,evidence,reason,note);
      };
      if(parsed.promptType==='topic'){
        const topic=str(parsed.topic||parsed.title),codes=TOPICS.filter(([,re])=>re.test(topic)).map(([code])=>code);
        if(/播种|种下|耕种/.test(topic))codes.push(...['nature_sowing','giving','effort_growth'].filter(c=>f(c)));
        const source=sources.get(id),profile=profileMap.get(id)||{};
        if(/亲情|亲人|家人/.test(topic)&&source.primaryTheme==='亲情体验')codes.push('person_portrait','support','gratitude');
        if(/青春|校园/.test(topic)&&source.primaryTheme==='校园成长')codes.push('growth','effort_growth','self_value');
        if(/传统文化|非遗/.test(topic)&&source.primaryTheme==='传统文化')codes.push('effort_growth','person_portrait','discovery');
        if(/读书|阅读/.test(topic)&&source.primaryTheme==='读书感悟')codes.push('growth','understanding','positive_influence');
        const supported=unique(codes).filter(c=>f(c));
        if(direction&&f(direction)&&supported.includes(direction))supported.splice(0,supported.length,direction);
        const tokens=segmenter?[...segmenter.segment(topic)].filter(x=>x.isWordLike).map(x=>x.segment):[topic];
        const terms=unique(tokens.filter(t=>norm(t).length>=2&&!STOP.has(t)));
        const orderedIdeas=[...row.ideas].sort((a,b)=>b.taskCodes.filter(c=>supported.includes(c)).length-a.taskCodes.filter(c=>supported.includes(c)).length);
        for(const idea of orderedIdeas){
          const sourceText=idea.evidence.map(e=>e.quote).join(' '),objects=row.objects.map(o=>o.value).join(' ');
          const shared=supported.filter(c=>idea.taskCodes.includes(c));
          // The task evidence can support a topic even when the new short title
          // uses another wording; concrete named topics also need literal scope.
          const concreteTerms=unique(topic.match(/春节|端午|中秋|课间|颜色|色彩/g)||[]);
          const contextEvidence=[];
          const scopeTerms=concreteTerms.length?concreteTerms:terms;
          const literal=scopeTerms.some(t=>{
            if(norm(sourceText+' '+objects).includes(norm(t)))return true;
            if(!norm(profile.centralClaim+' '+(profile.material?.main||'')).includes(norm(t)))return false;
            const p=source.paragraphs.find(p=>p.text.includes(t));
            if(!p)return false;
            const at=p.text.indexOf(t);contextEvidence.push({paragraphId:p.id,quote:p.text.slice(Math.max(0,at-35),at+130)});return true;
          });
          if(concreteTerms.length&&!literal)continue;
          if(!supported.length&&!literal)continue;
          if(/反哺|孝亲|孝敬/.test(topic)&&!idea.taskCodes.some(c=>c==='return_care'||c==='giving'))continue;
          const used=shared.length?shared:supported.length?supported.slice(0,1):idea.taskCodes;
          let title=idea.title,note=idea.focusNote||'';
          if(/播种|种下|耕种/.test(topic)&&!/播|种/.test(title)){
            title='播种：'+title;note=['围绕付出与收获组织原有经历，不补写原文没有的情节。',note].filter(Boolean).join('');
          }
          if(/反哺|孝亲|孝敬/.test(topic)&&!f('return_care'))continue;
          add(title,'',used,[...idea.evidence,...contextEvidence,...(!shared.length&&supported.length?ev(used[0]):[])],idea.reason,note,'topic');
        }
        return out.slice(0,Math.min(2,max));
      }
      const fr=frame(parsed);if(!fr)return [];
      const shape=fr.template.replace(/[\s，,。！!？?《》“”]/g,'');
      if(/^我真\{slot\}你$/.test(shape)){
        if(objectList(['person']).length)for(const [code,word]of [['gratitude','感谢'],['admiration','敬佩'],['remembrance','想念']])if(f(code))fill(word,[code],ev(code),'可将“你”指向'+objectList(['person'])[0].value+'，借鉴原文对应的情感与经历。');
      }else if(/^学问藏在\{slot\}里$/.test(shape)){
        if(f('knowledge'))for(const o of objectList(['object','activity','place']))fill(o.value,['knowledge'],[...o.evidence,...ev('knowledge')],'原文围绕'+o.value+'写出了探索或认识，可据此补入具体对象。');
      }else if(/^\{slot\}就在身边$/.test(shape)){
        for(const [code,word]of [['support','温暖'],['knowledge','学问'],['emotional_response','感动'],['giving','善意']])if(f(code))fill(word,[code],ev(code),'原文有对应的具体经历与认识，建议围绕“'+word+'”选材。');
      }else if(/^有\{slot\}真好$/.test(shape)){
        const code=f('positive_influence')?'positive_influence':f('support')?'support':'';
        if(code)for(const o of row.objects){
          if(o.role==='activity'&&!f('direct_experience'))continue;
          const value=o.role==='activity'?o.value+'的经历':o.value;
          const codes=o.role==='activity'?[code,'direct_experience']:[code];
          fill(value,codes,[...o.evidence,...ev(code),...(o.role==='activity'?ev('direct_experience'):[])],'原文有'+o.value+'带来积极影响的内容，仍需核对“真好”的具体原因。');
        }
      }else if(/^(?:遇见|邂逅|惦念|思念|怀念|发现)\{slot\}$/.test(shape)){
        const remembering=/^(?:惦念|思念|怀念)/.test(shape),discovering=/^发现/.test(shape);
        const code=remembering?'remembrance':discovering?'discovery':f('first_encounter')?'first_encounter':'positive_influence';
        if(f(code))for(const o of row.objects){
          if(!remembering&&!discovering&&/^(?:名字|价值|成长|情感|自信)$/.test(o.value))continue;
          fill(o.value,[code],[...o.evidence,...ev(code)],'可围绕原文的'+o.value+'及相关经历组织题名。',sources.get(id).primaryTheme==='读书感悟'?'这里的相遇或发现来自阅读，不能改成与书中人物现实见面。':'');
        }
      }else if(/^(?:我懂得了|我明白了|我学会了)\{slot\}$/.test(shape)){
        const learn=/^我学会了/.test(shape);
        for(const [code,noun,verb]of [['gratitude','感恩','感恩'],['effort_growth','坚持的意义','坚持'],['self_value','自己的价值','肯定自己'],['support','关怀的力量','理解关怀']])if(f(code))fill(learn?verb:noun,[code],ev(code),'原文中有对应的经历与认识，可从这一点完成题目。');
      }else if(/^忍不住\{slot\}$/.test(shape)){
        for(const [code,word]of [['emotion_tears','流泪'],['emotion_laugh','笑'],['emotion_applause','喝彩']])if(f(code))fill(word,[code],ev(code),'原文有对应的情绪触发与外显反应，可据此补入“'+word+'”。','请核对反应的主体与触发过程，不能把旁人的反应直接写成自己的。');
      }else if(/^(?:那一次我真|这一次我真|这件事真让我|触动心灵的)\{slot\}$/.test(shape)){
        if(/^触动心灵的/.test(shape)){
          if(f('emotional_response'))for(const o of row.objects)fill(o.value,['emotional_response'],[...o.evidence,...ev('emotional_response')],'原文有'+o.value+'带来的触动，仍需围绕题目规定的具体事件写。');
        }else for(const [code,word]of [['emotional_response','感动'],['gratitude','感激']])if(f(code))fill(word,[code],ev(code),'原文有明确的情感触发与经历，可据此补入“'+word+'”。');
      }else if(/^我不再\{slot\}$/.test(shape)){
        const state=f('state_change');
        if(state)for(const [word,re]of [['胆怯',/我[^。！？]{0,16}(?:胆怯|害怕|畏惧|不敢)|(?:胆怯|害怕|畏惧)的我/],['粗心',/我[^。！？]{0,16}(?:粗心|大意|马虎)/],['急躁',/我[^。！？]{0,16}(?:急躁|浮躁|心急)/],['自卑',/我[^。！？]{0,16}(?:自卑|不自信)/]]){
          const quotes=checkedEvidence(id,state.evidence).filter(e=>re.test(e.quote));if(quotes.length)fill(word,['state_change'],quotes,'原文写出了“我”从这一状态发生变化的过程。');
        }
      }else if(/^(?:品尝|品尝到)\{slot\}的滋味$/.test(shape)){
        if(f('taste_literal'))for(const o of objectList(['object']))fill(o.value,['taste_literal'],[...o.evidence,...ev('taste_literal')],'原文有真实的食物与味觉体验，可参考具体滋味和相关情感。');
        if(f('taste_experience')&&f('effort_growth'))fill('坚持',['taste_experience','effort_growth'],[...ev('taste_experience'),...ev('effort_growth')],'把坚持过程中的得失作为“滋味”，需要核对原文的具体体验。');
      }
      return out.slice(0,Math.min(2,max));
    }
    function apply(original,suggestion){
      if(!issued.has(key(original,suggestion)))throw Error('请使用当前结果卡提供的建议题名');
      const proposed=engine.parse(suggestion.title,'');
      if(proposed.titleStructure?.incomplete||proposed.promptType!=='title')throw Error('建议题名仍未完整');
      const completed=clone(original),conditions=new Map((completed.conditions||[]).map(c=>[c.code,c]));
      for(const c of proposed.conditions||[])if(!conditions.has(c.code))conditions.set(c.code,c);
      if(suggestion.kind==='topic'||suggestion.focusNote)conditions.set('unresolved:suggested_title_focus',{code:'unresolved:suggested_title_focus',label:'原文与建议题名的叙述重心仍需核对',level:'hard',source:'建议题名',rawCue:suggestion.title});
      completed.title=suggestion.title;completed.promptType='title';completed.originalPromptType=original.promptType;
      completed.titleStructure=clone(proposed.titleStructure);completed.incomplete=false;
      completed.conditions=[...conditions.values()];completed.directionCodes=[];
      const intents=new Map((original.intents||[]).filter(t=>!t.provisional).map(t=>[t.code,t]));
      for(const t of proposed.intents||[])intents.set(t.code,t);
      completed.intents=[...intents.values()];completed.conceptHits=completed.intents;
      completed.searchFocus=[suggestion.title,original.searchFocus].filter(Boolean).join(' ');
      completed.semanticText=[proposed.semanticText,original.semanticText].filter(Boolean).join(' ');
      completed.warnings=(original.warnings||[]).filter(t=>!/尚未补全|先选定方向|先选一个题目|先从备选题目|先确定立意|补全题目/.test(t));
      completed.titleSuggestion={title:suggestion.title,kind:suggestion.kind,sourceId:suggestion.sourceId,originalTitle:original.title,focusNote:suggestion.focusNote||''};
      return completed;
    }
    return {suggest,apply,sourceWarnings:warnings,version:'1.0-source-titles'};
  }
  return {create,version:'1.0-source-titles'};
});
