/* Offline task matching. Source bodies and frozen exam facts are never edited.
 * Task evidence is an AI-assisted, source-checked derivative, not teacher gold.
 * No exam IDs, schools, expected essay IDs or test answers belong in this module.
 */
(function(root,factory){
  'use strict';
  const legacy=typeof module==='object'&&module.exports?require('./essay_prompt_matcher.js'):root?.ESSAY_LEGACY_MATCHER;
  const api=factory(legacy);
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.ESSAY_PROMPT_MATCHER=api;
})(typeof window!=='undefined'?window:globalThis,function(legacyAPI){
  'use strict';
  const THEMES=['亲情体验','校园成长','凡人微光','传统文化','读书感悟','托物言志'];
  const str=x=>String(x??'');
  const norm=x=>str(x).normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  const unique=a=>[...new Set(a.filter(Boolean))];
  const TASKS=[
    ['gratitude','感激与感谢',/感激|感恩|感谢|报答/],
    ['remembrance','惦念与持续回想',/惦念|思念|怀念|想念|牵挂|常常想起/],
    ['admiration','敬佩与赞许',/敬佩|佩服|敬仰|钦佩|赞美|喝彩|叫好|榜样|心中的英雄/],
    ['emotional_response','触动与感动',/感动|触动|心灵的震撼|拨动心弦|打动/],
    ['discovery','发现对象与新的认识',/发现|新认识|重新认识|重新发现/],
    ['knowledge','探寻学问与方法',/学问|知识|诀窍|门道|奥秘|探索|探究|方法|求知/],
    ['growth','经历中的成长与收获',/成长|长大|收获|蜕变|突破|进步|更好的自己/],
    ['active_attempt','我主动尝试并经历过程',/尝试|试一试|第一次挑战|主动挑战|勇于尝试|敢于挑战/],
    ['first_encounter','有明确的初次接触',/初遇|初识|初次相遇|第一次见|首次接触|第一次接触|第一次遇见/],
    ['social_practice','亲身参与校外实践',/走出校园.{0,14}社会实践|校外(?:社会)?实践|社会实践|志愿服务|公益活动/],
    ['junior_one','核心经历发生在初一',/初一|七年级|初中第一学期/],
    ['one_event','围绕一次具体事件',/这一次|那一次|这一刻|那一刻|这件事|那件事|那次|这次|一件事|一次具体|一次经历|一次关键/],
    ['state_change','前后状态发生变化',/不再|再也不|从此|由.{1,12}到|从.{1,12}变|改变|不一样的我/],
    ['support','获得关怀、鼓励或力量',/鼓励|支持|力量|给我信心|给予信心|陪伴|关怀|温暖|成长.{0,6}阳光/],
    ['taste_literal','食物与真实味觉',/食物|味觉|家乡的味道|家常菜|粽香|米香|饭菜|美食/],
    ['taste_experience','经历中的情感滋味',/滋味|酸甜苦辣|苦涩|苦尽甘来/],
    ['understanding','经历之后懂得与领悟',/懂得|读懂|明白|领悟|理解|悟出了|原来/],
    ['positive_influence','对象带来积极影响',/真好|影响了我|改变了我|给我启迪|给我力量|让我受益/],
    ['emotion_laugh','触发了真切的笑',/欢笑|忍不住笑|笑出|笑了/],
    ['emotion_tears','触发了泪水',/哭泣|流泪|泪水|忍不住哭|热泪|落泪/],
    ['emotion_applause','触发了鼓掌或喝彩',/鼓掌|拍手|喝彩声|掌声|忍不住(?:为.{0,12})?(?:喝彩|叫好)/],
    ['person_portrait','人物的事迹与品质是叙述中心',/那个.{0,14}的人|一个.{0,14}的人|平凡的人|普通人|劳动者|身影|人物的品质|人物形象/],
    ['sound','声音或话语构成重要线索',/声音|回响|叮咛|嘱咐|教诲|呐喊声|歌声|掌声|鸟鸣|那(?:句|些)话|一句话|琴声|回声/],
    ['self_value','通过经历认识自己的价值与长处',/(?:我|自己).{0,12}(?:光芒|光彩|闪光|价值|长处|独特)|为自己.{0,4}(?:点赞|喝彩)|我的精彩/],
    ['local_culture','地方风俗、景物或物产与情感',/风物|风土人情|乡土|地方.{0,8}(?:风俗|景物|物产)|故乡.{0,8}(?:风俗|景物|物产)/],
    ['unexpected','有明确的不期而遇或意外转折',/不期而遇|不约而至|意想不到|出乎意料|未曾预料|意外的/],
    ['new_experience','亲身开启体验并获得认识',/打开|开启.{0,10}(?:体验|生活|世界)|新的体验|全新体验/],
    ['direct_experience','亲身在场经历核心故事',/亲历|亲身.{0,10}(?:经历|参与|参加|体验)|亲自.{0,10}(?:经历|参加)|自己的经历|自身经历/],
    ['childhood_experience','有明确的童年经历',/童年|小时候|儿时|幼时/],
    ['nature_object','同一自然物贯穿观察与立意',/自然物|托物言志|同一植物/],
    ['nature_sowing','亲手种植或照料植物',/(?:亲手|亲自|自己).{0,8}(?:种植|栽种|种花|种树|照料植物)/],
    ['giving','本人给予帮助或关爱',/赠人玫瑰|我.{0,6}帮助别人|我.{0,6}帮助他人|给予他人|伸出援手/],
    ['effort_growth','具体努力与积累带来变化',/努力|积累|耕耘|付出|坚持|奋斗|勤奋|磨炼/],
    ['sowing','播种、付出与收获的过程',/播种|种下|耕种/],
    ['return_care','本人以实际行动回报长辈',/反哺|孝亲|孝敬|回报长辈|回报父母|奉养/],
    ['place_connection','真实场所承载亲身经历与情感',/地方|场所|故居|老屋|家园|家乡|故乡/],
    ['home_connection','场所与本人的故乡身份有明确联系',/家乡|故乡|老家/]
  ].map(([code,label,re])=>({code,label,re}));
  const labels={hard:'题目要求',soft:'参考方向',off:'未启用'};
  const taskMap=new Map(TASKS.map(x=>[x.code,x]));
  const SLOT=/(?:_{1,}|＿+|﹏+|□+|…+|\.{3,}|—{3,}|（\s*）|\(\s*\))/u;
  const EXAMPLE=/(?:例如|比如|譬如|或许|也许|可以(?:是|写|选择)|也可以|有的|有人说|当.{0,50}时[，,]|(?:或[^，。；]{1,14}[，,]){2})/;
  const FORMAT=/字数|\d+\s*字(?:左右)?|不少\s*于|不低于|不超过|不得.*(?:姓名|学校|人名|校名|地名|个人信息|抄袭|套作)|不要.*(?:姓名|学校|人名|校名|地名)|书写|卷面|字迹|泄露|泄漏|(?:除|除了|禁止|不得写|不要写|不写)诗歌|诗歌[^，,。；;\n]{0,8}(?:除外|之外)|文体不限|文体自选|记叙文|记叙性文章|真情实感|感情真挚|健康积极|积极健康|套写|套作|抄袭|自拟题目|自选角度|补全题目|题目补充完整/;
  const FORCE=/必须|务必|限定|只写|只能|不得|不能|要求|请写|请你写|请根据|请结合|请回忆|讲述|叙述|书写属于|结合.{0,8}经历|记录.{0,10}过程|事件范围|以.{0,20}为(?:核心|主题|中心)/;
  const SPECIFIC_NAMES=['苏轼','陶渊明','鲁迅','李白','杜甫','保尔','孔子','史铁生','卡尔维诺','马可瓦尔多','西游记','昆虫记','骆驼祥子'];
  const WORK_NAMES=new Set(['马可瓦尔多','西游记','昆虫记','骆驼祥子']);
  const SPECIAL_GENRE='演讲稿|发言稿|书信|倡议书|新闻稿|说明文|议论文';
  const NEGATIVE_OUTCOME=/(?:未|没|不)(?:有|能|曾|得以)?(?:(?:最终|成功地?|能够|得以|再次)|(?:在|于)[^，,。；;]{0,8}(?:中|上|里)){0,2}(?:获胜|获奖|夺冠|获得(?:一等奖|冠军|第一名)|夺得(?:冠军|第一名)|拿(?:下|到)(?:一等奖|冠军|第一名|奖杯|奖)|赢得(?:比赛|胜利)|胜出|得到奖杯)/;
  const FIXED_MATERIALS=['剪纸','书法','篆刻','国画','榄雕','古琴','二胡','琵琶','京剧','昆曲','滑雪','滑冰','跳高','短跑','演讲','架子鼓','篮球','实心球'];
  const OBJECT_ALIASES={母亲:['母亲','妈妈'],父亲:['父亲','爸爸'],奶奶:['奶奶','祖母'],外婆:['外婆','姥姥','外祖母'],爷爷:['爷爷','祖父'],外公:['外公','姥爷','外祖父'],老师:['老师','教师','师长'],同学:['同学','同桌'],朋友:['朋友','好友','伙伴'],童年:['童年','小时候','儿时','幼时']};
  const genericOpen=/^(?:我懂得了|我明白了|我学会了|惦念|思念|怀念|忍不住|触动心灵的|这件事真让我|那件事真让我|那一次[，,]?我真|这一次[，,]?我真|遇见|邂逅|我真)$/;
  const DIRECTION_LABELS={gratitude:'感谢与关怀',remembrance:'惦念与回忆',admiration:'敬佩与赞许',emotional_response:'触动与感动',discovery:'发现与新认识',knowledge:'学问与探索',growth:'成长与挑战',active_attempt:'亲身尝试',support:'陪伴与力量',taste_literal:'食物的真实滋味',taste_experience:'得失与经历的滋味',understanding:'懂得与领悟',positive_influence:'人与事物的积极影响',emotion_laugh:'欢笑的瞬间',emotion_tears:'感动或难过的泪水',emotion_applause:'鼓掌与喝彩',state_change:'前后状态的改变',first_encounter:'初次相遇'};
  // General language aliases are retrieval hints, never evidence that an essay
  // meets a requirement. They only match existing source labels or source words.
  const SEARCH_FAMILIES=[
    ['趣味','乐趣','兴趣','有趣','童趣','快乐','热爱','喜悦'],
    ['少年','青春','朝气','意气风发','春风得意','自信','奋斗'],
    ['路','道路','征途','追寻','方向','抉择','选择','坚守','理想','前行'],
    ['珍惜','珍藏','值得','莫辜负','不辜负','守护','珍贵'],
    ['反哺','孝亲','孝敬','回报长辈','由接受到回报','照顾长辈'],
    ['身影','人物','动作','背影','专注','坚守'],
    ['地方','场所','家园','故乡','家乡','古街','菜园','老家'],
    ['诗意','写成诗','美好','生活之美','清欢','欣赏'],
    ['勇气','勇敢','胆怯','挑战','克服恐惧'],
    ['陪伴','关怀','温暖','关爱','支持','鼓励'],
    ['探索','求知','发现','学问','观察','认识'],
    ['努力','坚持','积累','磨炼','奋斗','成长'],
    ['感恩','感谢','感激','回报'],
    ['文化','传统','非遗','传承','手艺','技艺'],
    ['味道','滋味','味觉','食物','美食','饭菜']
  ];
  SEARCH_FAMILIES.push(['淡定','平静','从容','坦然','豁达','平常心'],['定心丸','安定','安心','信任','承诺','鼓励','陪伴'],['接纳','接纳自己','悦纳','包容','不完美','和解'],['长期主义','持之以恒','长期积累','积累','笨功夫'],['振','振作','奋起','拼搏','迎难而上','不退缩'],['伏笔','铺垫','照应','前后呼应']);
  const SEARCH_STOP=new Set(['作文','文章','题目','材料','要求','内容','生活','经历','自己','我们','他们','你们','这样','这个','那个','什么','一篇','一次','一个','一种','一些','时候','可以','应该','请以','为题','写作','写成','之中','题材','你的','我的','起来','值得','莫辜负','不辜负','真实','具体','亲身','表达','故事','根据','结合','实际','有关','下面','文字','不会','没有','不是','而是','不得','不少于','真情实感']);
  for(const word of ['那么','于是','因此','所以','然而','虽然','但是','仍然','或者','或许','也许','如果','假如','只要','只有','不仅','而且','因为','已经','正在','开始','后来','终于','一直','出现','属于','成为','进行','得到','带来','感受','触动','时候','之间','其中','一种','之中','孩子','每个','每次','一份','许多','还有','以及','同时','这些','那些','总有','的话','地说','的是','为了','能够','怎么','怎样','何时','如何','未知','关于','最高','最好'])SEARCH_STOP.add(word);
  for(const word of ['一首','一则','多则','引发','真正','知道','道出','反映','说明','人们','怎样的','新时代','不同','相同','模样','统一'])SEARCH_STOP.add(word);
  const segmenter=typeof Intl?.Segmenter==='function'?new Intl.Segmenter('zh-CN',{granularity:'word'}):null;
  function searchTerms(text,expand=false){
    text=str(text).normalize('NFKC').replace(/(?:也|还)?可以(?:讲述故事|发表看法|抒\s*发感想)|(?:结合|联系)(?:现实|实际)?生活(?:实际)?|自选角度|自拟题目|表达(?:你的)?(?:观点|感受|看法)/g,' ');
    const tokens=segmenter?[...segmenter.segment(text)].filter(x=>x.isWordLike).map(x=>x.segment):text.match(/[\p{L}\p{N}]{2,}/gu)||[];
    const terms=unique(tokens.map(norm).filter(x=>x.length>=2&&!SEARCH_STOP.has(x)&&!/^\d+$/.test(x)&&!/^(?:[我你他她它][把将为与和给]|.{1,3}的|(?:有一|一|这|那|某|几|每|同|当|今|昨|明)?(?:天|年|月|日|周|次|回|刻)|一天|某天|看法|观点|感想|联想|感悟|体会|联系|现实|来自|属于|之间|其中|当中|之处|一切|所有|这种|那种|那些|这些|总有|每次|多么)$/.test(x)));
    if(expand)for(const family of SEARCH_FAMILIES)if(family.some(x=>x.length===1?tokens.some(t=>norm(t)===x):norm(text).includes(norm(x))))for(const term of family)if(!SEARCH_STOP.has(term)&&term.length>1)terms.push(term);
    return unique(terms);
  }

  function extractPrompt(raw){
    const s=str(raw).normalize('NFKC').trim().replace(/^(?:命题|半命题)作文\s*[:：]?\s*/,'');
    const choice=s.match(/请从(?:下列)?题目([\s\S]{1,200}?)(?:中)?(?:任选|选择)(?:一|1)个/);
    if(choice||(/二选一|任选一/.test(s)&&s.length<160)){
      const options=[...(choice?.[1]||s).matchAll(/[“"《]([^”"》\n]{1,80})[”"》]/g)].map(m=>m[1]);
      if(options.length>1)return {title:options.join(' / '),promptType:'choice',titleOptions:unique(options),topic:''};
    }
    const topic=s.match(/(?:请(?:你)?以|以)\s*[“"《]([^”"》\n]{1,80})[”"》]\s*为话题|^话题(?:作文)?\s*[“"《]([^”"》\n]{1,80})[”"》]|(?:请)?围绕\s*[“"《]([^”"》\n]{1,80})[”"》]\s*(?:这一|这个)?话题/);
    if(topic)return {title:topic[1]||topic[2]||topic[3],topic:topic[1]||topic[2]||topic[3],promptType:'topic',titleOptions:[]};
    const plainTopic=s.match(/(?:请(?:你)?以|以)\s*([^\n。；，,]{1,40}?)\s*为话题/);
    if(plainTopic)return {title:plainTopic[1],topic:plainTopic[1],promptType:'topic',titleOptions:[]};
    const shortTopic=s.match(/^话题(?:作文)?\s*[:：]\s*[“"《]?([^”"》\n]{1,40})[”"》]?$/);
    if(shortTopic)return {title:shortTopic[1].trim(),topic:shortTopic[1].trim(),promptType:'topic',titleOptions:[]};
    const patterns=[
      /(?:请(?:你)?以|以)\s*[“"《]([^”"》\n]{1,100})[”"》]\s*(?:为|作为)?(?:题目|题)/,
      /(?:题目|标题)\s*[:：]\s*[“"《]([^”"》\n]{1,100})[”"》]/,
      /(?:请(?:你)?以|以)\s*([^\n。；]{2,70}?)\s*为题/
    ];
    for(const re of patterns){const m=s.match(re);if(m)return {title:m[1].trim(),promptType:'title',titleOptions:[],topic:''};}
    if(s.length<=85&&!/阅读下面|根据要求|按要求|材料作文|自拟题目|写作要求|^(?:请|要求|写自己|写一个|亲身参加|我虽然)/.test(s))return {title:s.replace(/^[《“"]|[》”"]$/g,'').trim(),promptType:'title',titleOptions:[],topic:''};
    return {title:'',promptType:'material',titleOptions:[],topic:''};
  }
  function partition(raw,extra,prompt){
    const {title}=prompt;
    let writingSection=Boolean(prompt.instructionOnly);
    const chunks=str(raw).replace(/[①②③④⑤⑥⑦⑧⑨⑩]/g,'\n').normalize('NFKC')
      .replace(/(?=请(?:你|同学们)?(?:以|根据|结合|回忆|自选|自拟|用))/g,'\n')
      .replace(/[，,](?=(?:(?:但|同时|并且|且)?(?:必须|务必|只能|限定|只写)|例如|比如|譬如|(?:也|还)?可以(?:是|写|选择)|请(?:你)?(?:写|以|根据|结合|回忆)))/g,'\n')
      .split(/[。！？!?；;\n]/).map(x=>x.trim()).filter(Boolean);
    const out={title,required:[],guidance:[],examples:[],format:[],extra:str(extra).trim()};
    for(let chunk of chunks){
      chunk=chunk.replace(/^[（(]\d+[）)]\s*/,'').replace(/^\d+[.．、]\s*(?:[（(]\d+\s*分[）)])?\s*/,'').replace(/阅读(?:下面|下列|以下|下边)(?:的)?(?:文字|材料|语段)[，,]?\s*(?:(?:根据|按)要求(?:写作|作文))?[。.]?/g,'').trim();
      if(!chunk||/^20\d{2}\s*[-—]\s*20\d{2}\s*学年/.test(chunk))continue;
      if(/^(?:请(?:你|同学们)?(?:以|从|围绕|根据|结合|联系|回忆|自选|自拟|写|记录|完成)|以.{1,100}为(?:题|话题)|(?:题目|标题|(?:写作|作文)?要求)\s*[:：])/.test(chunk))writingSection=true;
      if(prompt.promptType==='choice'&&/请从.*题目/.test(chunk)&&/任选|选择/.test(chunk)){
        const directive=chunk.match(/请从(?:下列)?题目[\s\S]*?(?:中)?(?:任选|选择)(?:一|1)个(?:补全)?/);
        if(directive){out.format.push(directive[0]);chunk=chunk.replace(directive[0],'').replace(/^[，,并且\s]+/,'').trim();if(!chunk)continue;}
      }
      if(title&&chunk.includes(title)&&/(?:为题|为话题|这一话题|这个话题|题目|以《|以“)/.test(chunk)){
        const escaped=title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
        chunk=chunk.replace(new RegExp('(?:请(?:你)?以|以)\\s*[“"《]?'+escaped+'\\s*[”"》]?\\s*(?:为|作为)?(?:话题|题目|题)[，,]?'),'').trim();
        if(prompt.promptType==='topic')chunk=chunk.replace(new RegExp('(?:请)?围绕\\s*[“"《]?'+escaped+'\\s*[”"》]?\\s*(?:这一|这个)?话题[，,]?'),'').trim();
        if(!chunk)continue;
      }
      // Quoted completions and parallel alternatives are optional illustrations.
      const definition=/就是|是指|所谓|的统称|定义为/.test(chunk);
      const hasExamples=!definition&&(EXAMPLE.test(chunk)||/(?:或.{1,25}[，,]){2}|、.{1,15}、/.test(chunk)&&!FORCE.test(chunk));
      if(hasExamples&&!FORCE.test(chunk)){
        const marker=chunk.search(/例如|比如|譬如|或许|也许|可以是|可以写/);
        if(marker>3)out.guidance.push(chunk.slice(0,marker));
        out.examples.push(chunk);continue;
      }
      // Formatting and content can share a sentence. Drop formatting fragments,
      // not a later “讲述亲历故事” merely because the same sentence says 记叙文.
      const wasRequired=FORCE.test(chunk)||/^(?:并且|并)?(?:写|记录|完成|撰写|描写|描述)/.test(chunk)||new RegExp('(?:写|撰写|完成|写成)(?:一[篇封份则])?(?:'+SPECIAL_GENRE+')|文体\\s*[:：]\\s*(?:'+SPECIAL_GENRE+')').test(chunk);
      const semantic=chunk.split(/[，,]/).filter(piece=>!FORMAT.test(piece)||TASKS.some(t=>t.re.test(piece))||/亲历|亲身|讲述|叙述|书写属于/.test(piece)).join('，')
        .replace(/(?:写|完成)(?:一篇)?(?:不少\s*于\s*\d+\s*字的)?(?:记叙文|文章|作文|记叙性文章)/g,'')
        .replace(/自选角度|自拟题目|(?:将|把)?题目补(?:充)?完整|补全题目|补充完整后/g,'')
        .replace(/^\s*(?:要求|写作提示)\s*[:：]?\s*/,'').trim();
      if(FORMAT.test(chunk))out.format.push(chunk);
      if(writingSection&&(wasRequired||FORCE.test(semantic))){
        if(semantic&&!/^\s*(?:要求[:：]?)?\s*$/.test(semantic))out.required.push(semantic);
      }else if(semantic&&(!FORMAT.test(semantic)||TASKS.some(t=>t.re.test(semantic))))out.guidance.push(semantic);
    }
    return out;
  }
  function structure(title,raw){
    const clean=str(title).replace(/^[《“"]|[》”"]$/g,'').trim();
    const hasSlot=SLOT.test(clean)||/\S\s+的滋味|品尝\s+|\S\s{2,}\S/.test(clean);
    const visible=clean.replace(SLOT,'').replace(/\s+/g,'');
    const semanticOpen=genericOpen.test(visible)||/(?:不再|再也不|不愿再|不想再)$/.test(visible);
    const promptSaysOpen=/补全题目|题目补(?:充)?完整|把题目补|补充完整后|横线上|先将题目补/.test(raw);
    const incomplete=hasSlot||semanticOpen||promptSaysOpen;
    const encounter=/遇见|邂逅|相遇|遇到|遇上/.test(visible);
    const target=encounter?visible.replace(/^(?:我与.{0,20})?(?:遇见|邂逅|相遇|遇到|遇上)/,'').replace(/真好$/,''):'';
    return {incomplete,hasOpenSlot:hasSlot,openEnding:/(?:不再|再也不)$/.test(visible),negativeChange:/不再|再也不/.test(visible),hasSingleExperience:/这一次|那一次|那次|这件事/.test(clean),encounter,encounterOpen:encounter&&(!target||SLOT.test(target)),encounterTarget:target,slotRole:/我真/.test(visible)?'情感':/滋味|品尝/.test(visible)?'体验对象':/有.*真好|遇见|惦念|发现/.test(visible)?'人物、事物或经历':'情绪、认识或补题对象'};
  }
  function makeDirectionCodes(title,st,intents,prompt){
    const t=norm(title);
    if(!st.incomplete)return [];
    if(prompt.promptType==='topic'&&/播种|种下|耕种/.test(t))return ['nature_sowing','giving','effort_growth'];
    if(prompt.promptType==='topic'&&/风物|乡土|风土人情/.test(t))return ['local_culture'];
    if(prompt.promptType==='topic'&&/或/.test(title))return TASKS.filter(x=>x.re.test(title)).map(x=>x.code);
    if(prompt.promptType==='choice'&&/走进|走出/.test(t))return ['new_experience','state_change'];
    if(/那个.*的人|一个.*的人/.test(t))return ['person_portrait'];
    if(/声音|回响|叮咛/.test(t))return ['sound'];
    if(/我真.*你/.test(t))return ['gratitude','admiration','remembrance','positive_influence'];
    if(/忍不住/.test(t))return ['emotion_laugh','emotion_tears','emotion_applause','emotional_response'];
    if(/品尝|滋味/.test(t))return ['taste_literal','taste_experience'];
    if(/不再|再也不/.test(t))return ['growth','understanding','knowledge','gratitude'];
    if(/学问/.test(t))return ['knowledge','discovery'];
    if(/惦念|怀念/.test(t))return ['remembrance'];
    if(/我懂得|我明白/.test(t))return ['gratitude','knowledge','growth','understanding'];
    if(st.encounterOpen)return ['remembrance','growth','positive_influence','knowledge','discovery','emotional_response'];
    if(/这件事|那一次|这一次/.test(t))return ['emotional_response','growth','gratitude','admiration'];
    if(/发现/.test(t))return ['discovery','knowledge','understanding'];
    if(/就在身边|有.*真好/.test(t))return ['support','positive_influence','knowledge','discovery'];
    return unique(intents.filter(x=>!x.soft).map(x=>x.code)).slice(0,5);
  }
  function parse(raw,extra='',corpus){
    raw=str(raw).trim().slice(0,6000);extra=str(extra).trim().slice(0,1000);
    const prompt=extractPrompt(raw),{title}=prompt;
    prompt.instructionOnly=raw.length<160&&!/阅读(?:下面|下列|以下|下边)|材料\s*[:：]|[“”"‘’]/.test(raw)&&/^(?:写|请写|要求|亲身参加|本人|我虽然|必须|只能|限定)/.test(raw);
    const parts=partition(raw,extra,prompt),st=structure(title,raw);
    if(['topic','choice','material'].includes(prompt.promptType))st.incomplete=true;
    // Mutually exclusive titles are navigation choices, not simultaneous demands.
    const contentTitle=prompt.promptType==='choice'?'':title.replace(SLOT,'');
    const rawRequirements=[...parts.required,...(prompt.instructionOnly?parts.guidance:[]),extra].join('；');
    const positiveRequirement=s=>str(s).split(/[，,。；;\n]/).filter(x=>!/(?:不要求|不强求|不强制|不必|无需|可以(?:写|选择|是)|也可以|例如|比如|不会亲手|不亲手)/.test(x)).filter(x=>!/(?:不得|不能|不要(?!求)|不允许|禁止|不写)/.test(x)).join('；');
    const requiredText=positiveRequirement(rawRequirements)
      .replace(/(?:请)?(?:根据|结合)(?:你对|自己对|对)?(?:上述|以上|下面|下列|其中)[^，,；;]{0,35}?(?:理解与感悟|理解和感悟|理解|体会|感悟)/g,'')
      .replace(/(?:请)?(?:根据|结合)[^，,；;]{0,18}(?:材料|小诗|诗句|这两句诗)[^，,；;]{0,10}(?:理解|体会|感受|联想|思考|感悟)/g,'');
    const contentRequirements=requiredText.replace(new RegExp('(?:写|撰写|完成|写成)(?:一[篇封份则])?(?:'+SPECIAL_GENRE+')|文体\\s*[:：]\\s*(?:'+SPECIAL_GENRE+')|以(?:'+SPECIAL_GENRE+')(?:的)?形式','g'),'');
    // Theme and literal objects come from the title and actual instructions, never example frequency.
    const focus=[positiveRequirement(contentTitle),contentRequirements].join(' ');
    const positiveOutcomeText=focus.split(/[，,。；;\n]/).filter(s=>!NEGATIVE_OUTCOME.test(s)).join('；');
    const materialFocus=title?'':parts.guidance.join(' ').replace(/阅读(?:下面|材料|文字|语段)/g,'');
    // Explicit descriptions of what a supplied text is about can guide recall.
    // Its carrier and the act of interpreting it do not become a personal task.
    const materialSubject=prompt.promptType==='material'?(raw.match(/(?:有关|关于)\s*[“"《]?([^”"》，,。；;\n]{2,12}?)[”"》]?\s*的(?:对联|诗句|材料|文字|故事)/)||[])[1]||'':'';
    const materialCenters=prompt.promptType==='material'?unique([...parts.guidance,...parts.examples].flatMap(s=>{
      const explanation=s.match(/(?:反映(?:的)?是|说明(?:了)?|道出(?:了)?)([^。！？\n]{2,140})/);
      return explanation?[explanation[1]]:/所谓|是指|定义为|真正的|^[^，,。；;]{2,12}(?:是|意味着|具有)/.test(s)?[s]:[];
    })):[];
    const centralMaterialText=[materialSubject,...materialCenters].join(' ');
    const intentText=focus;
    let intents=TASKS.filter(t=>t.re.test(intentText)).map(t=>({code:t.code,id:t.code,label:t.label,matched:[(intentText.match(t.re)||[])[0]]}));
    const ownEffort=/我|自己|本人|自身|亲自|亲身/.test(focus)&&!/普通人|劳动者|自然物|植物|隐蔽生长/.test(focus);
    if(!ownEffort)intents=intents.filter(x=>x.code!=='effort_growth');
    const selfCheer=/为(?:我)?自己.{0,4}(?:喝彩|点赞|叫好)/.test(focus);
    if(selfCheer)intents=intents.filter(x=>x.code!=='admiration');
    if(/成长.{0,8}阳光|心灵.{0,8}阳光/.test(focus)&&!intents.some(x=>x.code==='support'))intents.push({code:'support',id:'support',label:taskMap.get('support').label,matched:['阳光的支持与力量']});
    if(st.encounter&&/童年|回忆|记忆/.test(st.encounterTarget)&&!intents.some(x=>x.code==='remembrance'))intents.push({code:'remembrance',id:'remembrance',label:taskMap.get('remembrance').label,matched:['回忆中的相遇']});
    const conditions=[];
    function add(code,source,cue,label){if(conditions.some(x=>x.code===code))return;conditions.push({code,label:label||taskMap.get(code)?.label||code,level:'hard',source,rawCue:str(cue).slice(0,130)});}
    const coreTaskCodes=['gratitude','remembrance','admiration','emotional_response','knowledge','discovery','understanding','growth','support','emotion_laugh','emotion_tears','emotion_applause','person_portrait','sound','self_value','local_culture','unexpected','new_experience','direct_experience','childhood_experience','nature_object','nature_sowing','giving','effort_growth','sowing','return_care','place_connection','home_connection'];
    for(const code of coreTaskCodes){
      const t=taskMap.get(code);
      if(code==='effort_growth'&&!ownEffort)continue;
      if(code==='admiration'&&selfCheer)continue;
      if(t.re.test(contentTitle))add(code,'题目文字',title);
      if(t.re.test(requiredText))add(code,'写作要求',requiredText);
    }
    if(/读书|阅读|重读|名著|读后感|读诗|诗歌.{0,8}(?:力量|启迪|启发)|我与诗歌/.test(focus))add('reading','题目或写作要求',focus,'阅读经历或作品是核心内容');
    if(/读书|阅读|名著/.test(materialSubject))add('reading','材料明确的共同对象',materialSubject,'围绕读书材料选择立意，需核对原文阅读对象与观点');
    const genreCue=requiredText.match(new RegExp('(?:写|撰写|完成|写成)(?:一[篇封份则])?('+SPECIAL_GENRE+')|文体\\s*[:：]\\s*('+SPECIAL_GENRE+')|以('+SPECIAL_GENRE+')(?:的)?形式'));
    if(genreCue)add('genre:'+(genreCue[1]||genreCue[2]||genreCue[3]),'明确文体要求',genreCue[0],'文体须为'+(genreCue[1]||genreCue[2]||genreCue[3]));
    for(const object of ['课间','春节'])if(contentTitle.includes(object))add('object:'+object,'题目中心对象',object,'核心内容须围绕“'+object+'”');
    if(/颜色|色彩/.test(contentTitle))add('focus:color','题目中心对象',title,'围绕喜爱的颜色及其含义展开');
    if(/读书|阅读|名著|书中/.test(focus)&&/现实|对照|家人的模样|生活.{0,8}(?:联系|映照)|联系.{0,8}生活/.test(focus))add('reading_life','题目或写作要求',focus,'把阅读内容与本人生活相互联系');
    if(/不会亲手|不亲手/.test(rawRequirements))add('no_hands_on_culture','选材方式要求',rawRequirements,'以观察、记录或传播为主，不以本人学会制作技艺为主线');
    if(/(?:闪光|光彩|光芒).{0,5}(?:如你|的你)|你的(?:闪光|光彩|光芒)/.test(contentTitle)){
      add('admiration','题目文字',title);
      if(!intents.some(x=>x.code==='admiration'))intents.push({code:'admiration',id:'admiration',label:taskMap.get('admiration').label,matched:['对象的闪光处']});
    }
    // Positive feeling in “真好” needs actual benefit, not an arbitrary theme match.
    if(/真好|影响了我/.test(contentTitle))add('positive_influence','题目文字',title);
    if(/品尝|滋味/.test(contentTitle))add('taste','题目文字',title,'有具体的味觉或经历体验');
    if(/忍不住/.test(contentTitle))add('emotional_outburst','题目文字',title,'有触发情绪和外显反应');
    if(/不再|再也不|从此/.test(contentTitle))add('state_change','题目结构',title);
    const changeTarget=contentTitle.match(/(?:不再|再也不)(.+)$/)?.[1]?.trim();
    if(changeTarget&&!st.incomplete)add('change_target:'+norm(changeTarget),'题目文字',changeTarget,'改变的原先状态是“'+changeTarget+'”');
    if(st.encounter&&/更好的自己|成长后的自己|新的自己/.test(st.encounterTarget)){add('state_change','题目文字',title);add('first_person','题目文字',title,'以本人的变化为主');}
    if(st.encounter&&/童年|儿时|回忆|记忆/.test(st.encounterTarget))add('remembrance','题目文字',title);
    if(/那次|这次|那一次|这一次|这一刻|那一刻|这件事|那件事/.test(contentTitle))add('one_event','题目结构',title);
    if(/初遇|初识|首次|初次|第一次接触|第一次见/.test(contentTitle))add('first_encounter','题目文字',title);
    if(/尝试|试一试|主动挑战/.test(contentTitle))add('active_attempt','题目文字',title);
    if(/初一|七年级|初中第一学期/.test(contentTitle))add('junior_one','题目文字',title);
    const contextText=parts.guidance.join(' ');
    for(const c of ['active_attempt','first_encounter','social_practice','junior_one','one_event','state_change']){
      const t=taskMap.get(c);
      if(t.re.test(requiredText))add(c,extra&&t.re.test(extra)?'补充要求':'写作要求',requiredText);
    }
    if(/走出校园.{0,16}社会实践|校外(?:社会)?实践/.test(contextText))add('social_practice','材料规定的经历范围',(contextText.match(/[^。！？\n]{0,60}(?:社会实践|校外实践)[^。！？\n]{0,60}/)||[])[0]);
    if(/(?:七年级|初一)(?:的)?(?:这一年|这学期|阶段|生活中)|初中第一学期.{0,12}(?:你|经历|生活)/.test(contextText))add('junior_one','材料规定的经历时段',contextText);
    if(/亲历|亲身.{0,10}(?:经历|参与|参加|体验)|亲自.{0,10}(?:经历|参加)|自己的经历|自身经历|第一人称|属于你(?:们)?的故事|(?:结合|联系)你(?:们)?的(?:生活)?经历|你与.{0,10}之间的故事/.test(requiredText))add('first_person','写作要求',requiredText,'以本人的亲身经历为主');
    for(const match of requiredText.matchAll(/亲(?:身|自)([^，,。；;\s]{1,12}?)(?:经历|体验)/g)){
      const target=match[1].replace(/^(?:参与|参加|进行|经历|体验|的一次|一次)+/,'').replace(/的$/,'');
      if(target.length>=2&&!/自己|自身|真实|实际/.test(target))add('experience_scope:'+target,'写作要求',match[0],'核心经历的范围是“'+target+'”');
    }
    const extraDefs=[
      ['must_win',/必须.{0,12}(?:获胜|获奖|冠军)|最终.{0,5}(?:获胜|夺冠)|获得一等奖/,'有明确获胜或获奖结局'],
      ['no_win',new RegExp(NEGATIVE_OUTCOME.source+'|失败也有收获'),'未获胜仍有收获'],
      ['one_day',/同一天|一天内|只写一天|不得跨年/,'事件限定同一天'],
      ['hands_on_culture',/(?:亲手|亲自|自己动手|学习一种).{0,18}(?:传统|技艺|手艺|剪纸|国画|篆刻|榄雕)/,'亲手学习或实践传统技艺'],
      ['school_group',/(?:校园|学校|班级).{0,16}(?:集体合作|合作任务|共同完成|合作活动)/,'本人参与校园集体合作'],
      ['nature_object',/自然物.{0,16}(?:贯穿|精神|感悟)|托物言志|同一植物/,'自然物贯穿观察与立意'],
      ['family',/亲情|亲人|家人|(?:必须|只写|描写|以).{0,10}(?:母亲|父亲|长辈)/,'亲人关系是核心对象'],
      ['stranger',/陌生人/,'以陌生人为主要对象'],
      ['traditional_instrument',/(?:亲自|亲身|自己|必须).{0,16}(?:传统乐器|二胡|古琴|琵琶|古筝)/,'亲身学习中国传统乐器'],
      ['post_action',/付诸行动|后续行动|具体行动|付诸实践/,'认识后有具体行动'],
      ['need_method',/改变方法|改进方法|调整方法|方法调整|调整.{0,6}(?:方法|动作)|改进.{0,6}(?:方法|动作)|方法比盲目努力重要/,'有具体的方法调整过程'],
      ['seasonal_object',/四季|春夏秋冬/,'围绕同一对象观察四季变化']
    ];
    for(const [code,re,label]of extraDefs){const text=code==='must_win'?positiveOutcomeText:focus;if(re.test(text))add(code,'题目或写作要求',(text.match(re)||[])[0],label);}
    const named=unique([...SPECIFIC_NAMES,...FIXED_MATERIALS].filter(x=>norm(focus).includes(norm(x))&&!(!WORK_NAMES.has(x)&&new RegExp('读.{0,8}'+x+'(?:的)?[《〈「]').test(focus))));
    for(const [name,aliases]of Object.entries(OBJECT_ALIASES))if(aliases.some(x=>norm(focus).includes(norm(x)))){
      const clauses=focus.split(/[，,。；;：:]/).filter(x=>aliases.some(a=>x.includes(a)));
      const auxiliary=clauses.length&&clauses.every(x=>aliases.some(a=>new RegExp('(?:观察|请教|模仿|跟随|跟着|听取|借助).{0,3}'+a+'|'+a+'.{0,4}(?:指导|指点|带领)').test(x)));
      if(!auxiliary)named.push(name);
    }
    for(const name of named)add('object:'+name,'题目或写作要求',name,'核心素材是“'+name+'”');
    const prohibitions=rawRequirements.split(/[，,。；;\n]/).filter(x=>/(?:不得|不能|不要(?!求)|不允许|禁止|不写)/.test(x)&&!FORMAT.test(x));
    for(const clause of prohibitions){
      const targets=[['reading',/读书|阅读|书籍|读后感/,'不以读书经历为核心'],['family',/亲情|家人|母亲|父亲|父母/,'不以亲情经历为核心']];
      let recognized=false;
      for(const [code,re,label]of targets)if(re.test(clause)){add('exclude:'+code,'禁止选材要求',clause,label);recognized=true;}
      if(!recognized)add('unresolved:'+conditions.length,'其他明确限制',clause,'需核对：'+clause.slice(0,55));
    }
    // Keep the established explicit requirement vocabulary, using only semantic
    // title/instructions here. Example passages never enter this compatibility layer.
    const semanticText=[focus,...(!title?[materialFocus]:[])].filter(Boolean).join(' ');
    if(legacyAPI?.parse){
      for(const c of legacyAPI.parse(focus,'',corpus).conditions||[]){
        if(c.code==='must_win'&&!(legacyAPI.parse(positiveOutcomeText,'',corpus).conditions||[]).some(x=>x.code==='must_win'))continue;
        if(c.level==='hard'&&!conditions.some(n=>n.code===c.code))add(c.code,c.source,c.rawCue,c.label);
      }
    }
    if(/或(?:者)?/.test(contentTitle)){
      const alternatives=unique(contentTitle.split(/或(?:者)?/).flatMap(branch=>TASKS.filter(t=>t.re.test(branch)&&coreTaskCodes.includes(t.code)).map(t=>t.code)));
      if(alternatives.length>1){
        for(let i=conditions.length-1;i>=0;i--)if(alternatives.includes(conditions[i].code)&&conditions[i].source==='题目文字'&&!taskMap.get(conditions[i].code).re.test(requiredText))conditions.splice(i,1);
        add('any:'+alternatives.join(','),'题目中的可选方向',title,'任选一个方向：'+alternatives.map(c=>taskMap.get(c).label).join('／'));
      }
    }
    const themeNames=THEMES.filter(t=>focus.includes(t));
    const explicitThemes={亲情体验:/亲情|母亲|父亲|父母|家人|外婆|奶奶/,校园成长:/校园|学校|同学|运动会/,凡人微光:/普通劳动者|陌生人|凡人微光/,传统文化:/传统文化|文化传承|非遗/,读书感悟:/读书|重读|书中|一本书|诗词|苏轼|文学作品/,托物言志:/托物言志|自然物/};
    for(const [theme,re]of Object.entries(explicitThemes))if(re.test(focus)&&!themeNames.includes(theme))themeNames.push(theme);
    const directionCodes=makeDirectionCodes(title,st,intents,prompt);
    if(st.incomplete)for(const code of directionCodes)if(!intents.some(t=>t.code===code))intents.push({code,id:code,label:taskMap.get(code)?.label||code,matched:[],provisional:true});
    const softText=[...parts.guidance,...parts.examples].join('；');
    for(const t of TASKS)if(t.re.test(softText)&&!intents.some(x=>x.code===t.code))intents.push({code:t.code,id:t.code,label:t.label,soft:true,matched:[]});
    const warnings=[];
    if(st.incomplete)warnings.push(prompt.promptType==='material'?'材料作文先确定立意并自拟题目；当前只提供选材参考，需要结合全文核对。':prompt.promptType==='topic'?'这是话题作文，先选定方向并自拟题目，再核对完整文章。':prompt.promptType==='choice'?'先从备选题目中选一个并补全；当前按不同选材方向提供参考。':'题目尚未补全，先按不同方向选材；当前不判定完整题目适配。');
    if(!title)warnings.push('当前按材料共同表达的写作任务推荐，请结合正式要求核对。');
    if(/不少\s*于\s*00\s*字/.test(raw))warnings.push('题面字数“00字”不完整，请以原卷为准；未把它用于匹配。');
    const unsupported=parts.required.filter(x=>/必须|只能|只写|限定/.test(x)&&!conditions.some(c=>x.includes(c.rawCue)||taskMap.get(c.code)?.re.test(x))&&!FORMAT.test(x));
    if(unsupported.length)warnings.push('另有特殊要求需要结合全文核对：'+unsupported.join('；').slice(0,180));
    const firstLine=raw.split(/\n/).map(x=>x.trim()).find(Boolean)||'';
    const materialHeading=prompt.promptType==='material'&&firstLine.length<=12&&!/我|你|他|她|给|阅读|材料|作文|[。！？?!]/.test(firstLine)?firstLine:'';
    return {raw,extra,title:title||'自选角度／自拟题目',promptType:prompt.promptType,topic:prompt.topic,titleOptions:prompt.titleOptions,kind:raw.length>85||parts.required.length?'材料／完整题干':'短题目',parts,titleStructure:st,conditions,conceptHits:intents,intents,directionCodes,themeCandidates:themeNames.map(name=>({name,weight:1})),warnings,unsupportedRequirements:unsupported,materialHits:named.map(term=>({term})),semanticText,searchFocus:[contentTitle,materialHeading,contentRequirements,centralMaterialText].join(' '),softSearchGroups:[...parts.guidance,...parts.examples],materialCarrier:prompt.promptType==='material'&&/摘自|选自|歌词|歌曲《/.test(raw)};
  }

  function create(corpus,profiles,evidenceData){
    if(!Array.isArray(corpus?.essays)||!Array.isArray(profiles?.essays))throw Error('范文正文或画像未加载');
    evidenceData=evidenceData||(typeof window!=='undefined'?window.ESSAY_TASK_EVIDENCE:null)||{essays:[]};
    const evidenceMap=new Map((evidenceData.essays||[]).map(x=>[x.essayId,x]));
    const profileMap=new Map(profiles.essays.map(x=>[x.essayId,x]));
    const dataWarnings=[];
    const rows=corpus.essays.map(essay=>{
      const profile=profileMap.get(essay.id)||{},raw=evidenceMap.get(essay.id)||{},tasks={};
      const paragraphs=new Map((essay.paragraphs||[]).map(p=>[p.id,p.text]));
      for(const [code,fact]of Object.entries(raw.tasks||{})){
        const ev=(fact.evidence||[]).filter(e=>paragraphs.get(e.paragraphId)?.includes(e.quote)&&str(e.quote).length>=4);
        if(ev.length&&['yes','no','unknown'].includes(fact.status))tasks[code]={...fact,evidence:ev.map(e=>({paragraphId:e.paragraphId,verbatim:e.quote,usedFor:taskMap.get(code)?.label||code}))};
        else dataWarnings.push(essay.id+' '+code+'：证据缺失或不匹配，按未知处理');
      }
      const blocks=[
        [essay.title,6],[essay.primaryTheme,6],[essay.primaryKeyword,6],[(essay.auxiliaryKeywords||[]).join(' '),5],
        [profile.material?.main,6],[(profile.material?.related||[]).join(' '),4],
        [(profile.intentPriority?.primary||profile.intentTags||[]).join(' '),5],
        [(profile.intentPriority?.secondary||[]).join(' '),3],[profile.selectionRole,3],[profile.centralClaim,3],
        [(profile.structures||[]).map(x=>x.tag).join(' '),2],
        [(profile.transferUnits||[]).map(x=>x.suitableTasks).join(' '),1]
      ].filter(([text])=>text).map(([text,weight])=>({text:norm(text),weight}));
      return {essay,profile,tasks,paragraphs,blocks,body:(essay.paragraphs||[]).map(p=>p.text).join('\n')};
    });
    const byId=new Map(rows.map(r=>[r.essay.id,r]));
    const legacyEngine=legacyAPI?.create&&corpus.essays.length===profiles.essays.length?legacyAPI.create(corpus,profiles):null;
    let legacyKey='',legacyRows=new Map();
    let retrievalKey='',retrievalRows=new Map();
    function retrieve(q){
      const key=JSON.stringify([q.searchFocus,q.softSearchGroups,q.materialCarrier]);
      if(key===retrievalKey)return retrievalRows;
      retrievalKey=key;retrievalRows=new Map();
      const canonical=new Map();
      for(const group of q.softSearchGroups||[])for(const clause of group.split(/[，,。；;：:!?！？\n]/))if(norm(clause))canonical.set(norm(clause),clause);
      const carrierWords=new Set(q.materialCarrier?['歌曲','歌词','网络','热词','首歌','这首歌','一首歌','那首歌']:[]);
      const focus=searchTerms(q.searchFocus,true).filter(t=>!carrierWords.has(t)),literal=searchTerms(q.searchFocus).filter(t=>!carrierWords.has(t)),groups=[...canonical.values()].map(s=>searchTerms(s,true).filter(t=>!carrierWords.has(t)));
      const df=new Map(unique([...focus,...groups.flat()]).map(t=>[t,rows.filter(r=>r.blocks.some(b=>b.text.includes(t))).length]));
      function lookup(row,terms){
        const hits=terms.map(term=>({term,weight:Math.max(0,...row.blocks.filter(b=>b.text.includes(term)).map(b=>b.weight))})).filter(x=>x.weight);
        for(const h of hits)h.value=h.weight*(1+Math.log((rows.length+1)/((df.get(h.term)||0)+1)));
        hits.sort((a,b)=>b.value-a.value);
        return {score:hits.slice(0,4).reduce((s,h)=>s+h.value,0),terms:hits.slice(0,4).map(x=>x.term)};
      }
      for(const row of rows){
        const main=lookup(row,focus),direct=lookup(row,literal),soft=groups.map(g=>lookup(row,g)).sort((a,b)=>b.score-a.score)[0]||{score:0,terms:[]};
        const exactTitle=q.title&&norm(q.title)===norm(row.essay.title);
        if(exactTitle){main.score=110;main.terms=[row.essay.title];}
        const actual=literal.filter(t=>row.body.includes(t));
        const usableBody=actual.filter(t=>t.length>=3||rows.filter(r=>r.body.includes(t)).length<=Math.max(3,Math.floor(rows.length*.12)));
        const bodyOnly=main.score<8&&usableBody.length>0&&literal.length>0&&actual.length===literal.length;
        const qualified=main.score>=8||soft.score>=12||bodyOnly;
        const hitTerms=unique([...main.terms,...soft.terms,...actual]).slice(0,6);
        const para=(row.essay.paragraphs||[]).find(p=>hitTerms.some(t=>p.text.includes(t)));
        let evidence=[];
        if(para){const term=hitTerms.find(t=>para.text.includes(t)),at=para.text.indexOf(term);evidence=[{paragraphId:para.id,verbatim:para.text.slice(Math.max(0,at-40),at+140),usedFor:'题词或已有选材标注的相关片段，需结合全文核对'}];}
        const metadata=main.score>=8||soft.score>=12;
        retrievalRows.set(row.essay.id,{qualified,metadata,exactTitle,directFocus:exactTitle||direct.score>=8,score:Math.round((exactTitle?110:Math.min(58,main.score))+Math.min(14,soft.score*.28)+(bodyOnly?3:0)),terms:hitTerms,evidence,bodyOnly:bodyOnly&&!metadata,recallBasis:[...(main.score>=8?[{type:exactTitle?'exact_title':'source_labels',origin:'title_or_requirements',terms:main.terms}]:[]),...(soft.score>=12?[{type:'source_labels',origin:'guidance_or_optional',terms:soft.terms}]:[]),...(bodyOnly?[{type:'verbatim_word',origin:'title_or_requirements',terms:actual,evidence}]:[])]});
      }
      return retrievalRows;
    }
    function legacyMatches(q){
      const clean=q.semanticText;
      if(clean===legacyKey)return legacyRows;
      legacyKey=clean;legacyRows=new Map();
      if(legacyEngine){
        const legacyQuery=legacyEngine.parse(clean);
        for(const r of legacyEngine.rank(legacyQuery,{maxResults:rows.length}).all||[])legacyRows.set(r.essayId,r);
      }
      return legacyRows;
    }
    const statusUnknown=reason=>({status:'unknown',reason:reason||'现有原文证据尚不足以确认',evidence:[]});
    function fact(row,code){
      const f=row.tasks[code];
      if(f?.status==='yes'&&code==='first_encounter'&&f.scope!=='central')return {status:'unknown',reason:'已找到初识片段，但尚未核实它是否构成全文核心经历',evidence:f.evidence,scope:f.scope||'unreviewed'};
      if(f?.scope==='background'&&['first_encounter','active_attempt','one_event','junior_one','person_portrait','sound','self_value','local_culture','unexpected','new_experience','direct_experience','childhood_experience','nature_object','nature_sowing','giving','effort_growth','return_care','place_connection','home_connection'].includes(code))return {status:'unknown',reason:'相关情节仅见于回忆或前情，尚不能确认是全文核心经历',evidence:f.evidence,scope:'background'};
      if(code==='sowing')return anyFact(row,['nature_sowing','giving','effort_growth']);
      return f?{status:f.status,reason:f.note||taskMap.get(code)?.label||code,evidence:f.evidence,scope:f.scope||'central'}:statusUnknown();
    }
    function anyFact(row,codes){
      const yes=codes.map(c=>fact(row,c)).find(x=>x.status==='yes');
      if(yes)return yes;
      const list=codes.map(c=>fact(row,c));return list.every(x=>x.status==='no')?list[0]:statusUnknown();
    }
    function profileEvidence(row,predicate){
      return (row.profile.evidence||[]).filter(e=>row.paragraphs.get(e.paragraphId)?.includes(e.verbatim)&&(!predicate||predicate(e.verbatim))).map(e=>({paragraphId:e.paragraphId,verbatim:e.verbatim,usedFor:e.usedFor}));
    }
    function evaluate(row,c){
      const feat=row.profile.matchFeatures||{};
      if(c.code.startsWith('genre:'))return statusUnknown('题目要求'+c.code.slice(6)+'；现有文体标注未核实适合该形式，只能借鉴素材，不能直接作为'+c.code.slice(6)+'使用');
      if(c.code==='focus:color')return statusUnknown('颜色须承担全文的主要含义；有色彩片段不等于符合，需要围绕颜色调整叙述重心');
      if(c.code.startsWith('any:'))return anyFact(row,c.code.slice(4).split(','));
      if(c.code.startsWith('experience_scope:')){
        const target=c.code.slice(17),core=[row.profile.material?.main,row.profile.centralClaim].join(' ');
        const ev=profileEvidence(row,x=>x.includes(target));
        if(core.includes(target)&&ev.length&&(feat.participantRoleCodes||[]).includes('self'))return {status:'yes',reason:'原文核心经历与指定范围一致',evidence:ev.slice(0,2)};
        return statusUnknown('尚未核实原文核心经历是否属于“'+target+'”');
      }
      if(c.code==='taste')return anyFact(row,['taste_literal','taste_experience']);
      if(c.code==='food')return fact(row,'taste_literal');
      if(c.code==='emotional_outburst')return anyFact(row,['emotion_laugh','emotion_tears','emotion_applause']);
      if(c.code.startsWith('object:')){
        const target=c.code.slice(7),aliases=OBJECT_ALIASES[target]||[target],focus=[row.essay.primaryKeyword,row.profile.material?.main,row.profile.centralClaim].join(' ');
        const hits=(row.essay.paragraphs||[]).filter(p=>aliases.some(x=>p.text.includes(x)));
        if(aliases.some(x=>norm(focus).includes(norm(x)))&&hits.length)return {status:'yes',reason:'核心对象与题目一致',evidence:hits.slice(0,2).map(p=>{const alias=aliases.find(x=>p.text.includes(x)),at=p.text.indexOf(alias);return {paragraphId:p.id,verbatim:p.text.slice(Math.max(0,at-35),at+alias.length+75),usedFor:c.label};})};
        // A different explicit proper name is a real mismatch; absence of a word alone is unknown.
        const other=SPECIFIC_NAMES.find(n=>n!==target&&WORK_NAMES.has(n)===WORK_NAMES.has(target)&&norm(row.profile.material?.main).includes(norm(n)));
        if(SPECIFIC_NAMES.includes(target)&&other){
          const p=(row.essay.paragraphs||[]).find(p=>p.text.includes(other));
          if(p){const at=p.text.indexOf(other);return {status:'no',reason:'原文核心'+(WORK_NAMES.has(target)?'作品':'人物')+'与指定对象不同',evidence:[{paragraphId:p.id,verbatim:p.text.slice(Math.max(0,at-35),at+110),usedFor:c.label}]};}
        }
        return statusUnknown('尚未确认“'+target+'”是原文的核心对象');
      }
      if(c.code.startsWith('change_target:')){
        const target=c.code.slice(14);
        const aliases={胆怯:/胆怯|胆小|畏惧|怯懦|害怕|不敢|退缩|畏缩/,害怕:/害怕|畏惧|恐惧|胆怯|不敢/,浮躁:/浮躁|急躁|毛躁|焦躁|心浮气躁/,急躁:/急躁|毛躁|浮躁|焦躁/,粗心:/粗心|马虎|不仔细|疏忽/,误解:/误解|误会|不理解|抵触/,自卑:/自卑|不自信|缺乏自信/,逃避:/逃避|回避|躲避|退缩|放弃/,懒惰:/懒惰|懒散|拖延/};
        const changed=fact(row,'state_change'),test=aliases[target];
        const ev=changed.evidence.filter(e=>test?test.test(e.verbatim):norm(e.verbatim).includes(target));
        if(changed.status==='yes'&&ev.length)return {status:'yes',reason:'原文的前后变化与指定状态相符',evidence:ev};
        return statusUnknown('有变化过程，仍需核对原先状态是否为“'+target+'”');
      }
      if(c.code.startsWith('exclude:')){
        const reading=c.code==='exclude:reading',violates=reading?row.essay.primaryTheme==='读书感悟':row.essay.primaryTheme==='亲情体验';
        const ev=profileEvidence(row,reading?x=>/读|书|诗|词/.test(x):x=>/母亲|父亲|妈妈|爸爸|外婆|奶奶|爷爷/.test(x));
        if(violates&&ev.length)return {status:'no',reason:'原文核心经历属于题面排除的选材范围',evidence:ev.slice(0,2)};
        return statusUnknown('需要结合全文核对是否避开题面排除的选材');
      }
      if(taskMap.has(c.code))return fact(row,c.code);
      if(c.code==='first_person'){
        const ev=Object.values(row.tasks).flatMap(x=>x.status==='yes'?x.evidence:[]).find(x=>/我/.test(x.verbatim));
        if((feat.participantRoleCodes||[]).includes('self')&&ev)return {status:'yes',reason:'原文有“我”的实际经历或感受',evidence:[ev]};
        return statusUnknown('需要核对“我”是否为实际经历的叙事中心');
      }
      const source=profileEvidence(row),yes=(reason,ev=source)=>ev.length?{status:'yes',reason,evidence:ev.slice(0,2)}:statusUnknown();
      const paraMatch=re=>(row.essay.paragraphs||[]).filter(p=>re.test(p.text)).slice(0,2).map(p=>{const at=p.text.search(re);return {paragraphId:p.id,verbatim:p.text.slice(Math.max(0,at-45),at+180),usedFor:c.label};});
      const constraintEvidence=code=>(row.profile.constraintChecks||[]).filter(x=>x.constraintCode===code&&x.sourceFit==='直接符合').flatMap(x=>(x.paragraphs||[]).map(id=>({paragraphId:id,verbatim:row.paragraphs.get(id),usedFor:c.label}))).filter(e=>e.verbatim);
      if(c.code==='reading'){
        const ev=profileEvidence(row,x=>/读|书|诗|词|作品|文学/.test(x));
        return row.essay.primaryTheme==='读书感悟'?yes('原文以阅读作品与感悟为核心',ev):statusUnknown('尚未核实原文是否以阅读作品为核心');
      }
      if(c.code==='reading_life')return feat.hasReadingThenLifeReflection===true?yes('原文有阅读内容与本人生活的联系',source):statusUnknown('尚未核实作品与现实经历之间的具体对照');
      if(c.code==='seasonal_object'){
        const seasons=[/春天|春日|春季|春风|春雨|早春|初春|春芽/,/夏天|夏日|夏季|盛夏|夏阳/,/秋天|秋日|秋季|金秋|深秋|秋风|秋雨/,/冬天|冬日|冬季|严冬|寒冬|冬雪/];
        if(fact(row,'nature_object').status==='yes'&&seasons.every(re=>re.test(row.body)))return yes('同一核心自然物的描写覆盖四季',seasons.flatMap(paraMatch));
        return statusUnknown('尚未核实同一对象是否有完整的四季观察');
      }
      if(c.code==='no_hands_on_culture'){
        if(feat.hasHandsOnCultureLearningWithReflection===true&&fact(row,'active_attempt').status==='yes')return {status:'no',reason:'原文以本人动手学习技艺为主线',evidence:fact(row,'active_attempt').evidence};
        const ev=paraMatch(/我.{0,8}(?:不会|未会|不懂).{0,10}(?:剪纸|制作|技艺)|我.{0,10}(?:拿出相机|拍照|宣传|传播)/);
        if(feat.hasHandsOnCultureLearningWithReflection===false&&ev.length)return yes('原文以本人观察、记录或传播为主要行动',ev);
        return statusUnknown('需核对原文是否以动手制作之外的参与方式为主');
      }
      if(c.code==='family'&&(feat.participantRoleCodes||[]).some(x=>['family_member','grandparent'].includes(x)))return yes('原文以亲人关系为核心',paraMatch(/母亲|父亲|妈妈|爸爸|外婆|奶奶|爷爷/));
      if(c.code==='stranger'&&feat.hasStrangerInteraction===true)return yes('原文有陌生人及现场接触',paraMatch(/陌生|老人|画师|清洁|师傅/));
      if(c.code==='hands_on_culture'&&feat.hasHandsOnCultureLearningWithReflection===true&&fact(row,'active_attempt').status==='yes')return yes('原文有本人学习技艺的行动',fact(row,'active_attempt').evidence);
      // A supplied "object" flag also covers crafted objects such as brushes.
      // A few plant words in that object cannot establish a central natural object.
      if(c.code==='nature_object')return fact(row,'nature_object');
      if(c.code==='need_method'&&feat.hasVerifiedSkillMethodAdjustment===true&&fact(row,'active_attempt').status==='yes')return yes('本人尝试中有具体的方法调整',fact(row,'active_attempt').evidence);
      if(c.code==='post_action'&&['具体持续行动','具体即时行动'].includes(feat.postInsightActionEvidenceLevel))return yes('原文包含认识后的实际行动',constraintEvidence('action_after_insight'));
      if(c.code==='traditional_instrument'&&/二胡|古琴|琵琶|古筝|竹笛/.test(row.profile.material?.main||'')&&fact(row,'active_attempt').status==='yes')return yes('本人有学习传统乐器的行动',fact(row,'active_attempt').evidence);
      if(c.code==='must_win'||c.code==='no_win'){
        const target=/一等奖/.test(c.rawCue)?'一等奖':/冠军/.test(c.rawCue)?'冠军':/第一名/.test(c.rawCue)?'第一名':'(?:一等奖|冠军|第一名|奖杯|胜利)';
        const won=paraMatch(new RegExp('我(?:终于|最终|成功地|成功)?(?:获得|荣获|拿到|夺得|赢得|拿下).{0,8}'+target));
        const lost=paraMatch(/我[^。！？]{0,15}(?:没能|没有|未能|并未)[^。！？]{0,8}(?:获胜|获奖|过杆|拿到.{0,6}(?:一等奖|冠军|第一名)|赢得.{0,6}(?:胜利|冠军))|我.{0,4}失败了/);
        if(won.length&&lost.length)return statusUnknown('原文有不同阶段的成败，需要核对题目要求的最终结果');
        if(c.code==='must_win'&&lost.length)return {status:'no',reason:'原文明示“我”未获胜或未得到相应结果',evidence:lost};
        if(c.code==='no_win'&&won.length)return {status:'no',reason:'原文明示“我”获得相应奖项或胜利',evidence:won};
        if(c.code==='must_win'&&won.length&&fact(row,'one_event').status==='yes')return yes('核心单次经历中明确记述“我”获得相应结果',won);
        if(c.code==='no_win'&&lost.length&&fact(row,'one_event').status==='yes')return yes('核心单次经历中明确记述“我”未获胜',lost);
      }
      return statusUnknown('尚无足够原文证据确认“'+c.label+'”');
    }
    function score(q,row,options={}){
      // Explicit requirements remain mandatory even if a UI filter is changed.
      const conditions=q.conditions.map(c=>({...c,...evaluate(row,c)}));
      const failures=conditions.filter(c=>c.status==='no'),unknown=conditions.filter(c=>c.status==='unknown');
      const direction=options.direction||options.manualDirection||'';
      const intents=direction?[{code:direction,label:taskMap.get(direction)?.label||direction}]:q.intents;
      const matches=intents.map(t=>({...t,...fact(row,t.code)})).filter(t=>t.status==='yes');
      const legacyResult=legacyMatches(q).get(row.essay.id);
      const retrieval=retrieve(q).get(row.essay.id);
      const materialConditions=conditions.filter(c=>c.code.startsWith('object:'));
      const namedYes=materialConditions.filter(c=>c.status==='yes');
      const matched=conditions.filter(c=>c.status==='yes');
      const structural=['first_person','direct_experience','one_event','junior_one'];
      const meaningfulMatched=matched.filter(c=>!structural.includes(c.code));
      const primaryMatches=matches.filter(t=>!t.soft&&!structural.includes(t.code));
      const mainMatched=primaryMatches.length||namedYes.length||meaningfulMatched.length;
      let score=matches.reduce((s,m)=>s+(m.soft?3:(['active_attempt','first_encounter','remembrance','gratitude','knowledge'].includes(m.code)?22:15)),0)+namedYes.length*26;
      score+=Math.min(26,matched.length*7);score-=unknown.length*5;
      score+=retrieval?.score||0;
      score+=retrieval?.qualified?Math.min(6,(legacyResult?.score||0)*.08):0;
      const explicitTheme=options.manualTheme||q.themeCandidates[0]?.name;
      if(explicitTheme===row.essay.primaryTheme)score+=3;
      // Use lexical overlap only as a small tie-breaker after evidence-based recall.
      const lexical=(q.materialHits||[]).filter(x=>norm([row.essay.primaryKeyword,...row.essay.auxiliaryKeywords||[]].join(' ')).includes(norm(x.term))).length;
      score+=Math.min(5,lexical*2);
      const anchors=conditions.filter(c=>['person_portrait','sound','self_value','local_culture','new_experience','sowing','nature_object','nature_sowing','direct_experience','reading','return_care','place_connection','home_connection'].includes(c.code));
      const verified=!!(mainMatched||retrieval?.qualified)&&(direction?fact(row,direction).status==='yes':true)&&anchors.every(c=>c.status==='yes');
      const lexicalOnly=!mainMatched;
      const referenceOnly=conditions.some(c=>c.code.startsWith('genre:')&&c.status!=='yes')||(q.promptType==='material'&&lexicalOnly);
      let level='调整后可用';
      if(failures.length||referenceOnly)level='仅作局部借鉴';
      else if(unknown.length||q.titleStructure.incomplete||q.unsupportedRequirements.length)level='调整后可用';
      else if(verified&&!lexicalOnly&&conditions.length&&matched.length===conditions.length)level='高度匹配';
      const placeFocus=conditions.some(c=>c.code==='place_connection')&&/地方|场所|家园|故居|老屋/.test(q.searchFocus||'');
      if(placeFocus&&level==='高度匹配')level='调整后可用';
      const reasons=unique(primaryMatches.slice(0,2).map(m=>m.reason||m.label).concat(namedYes.map(c=>c.reason),meaningfulMatched.slice(0,2).map(c=>c.reason)));
      if(retrieval?.qualified&&retrieval.terms.length)reasons.push((retrieval.bodyOnly?'原文有相关题词片段：':'已有题名或选材标注涉及：')+retrieval.terms.slice(0,3).join('、'));
      const cautions=unknown.map(c=>c.label+'：'+c.reason);
      if(q.titleStructure.incomplete)cautions.unshift(q.promptType==='material'?'当前是材料立意与选材参考；请确定立意并自拟题目后核对全文。':q.promptType==='topic'?'当前是话题的选材方向；请自拟题目后核对全文。':q.promptType==='choice'?'先选定其中一个题目并补全，再核对全文。':'题目尚未补全；当前是选材方向，需按补题后的完整要求重新核对。');
      if(q.unsupportedRequirements.length)cautions.push('题面另有特殊要求尚待核对。');
      if(lexicalOnly)cautions.push('当前按题词或原有选材标注找到参考，尚未确认整篇符合题意，请结合全文核对。');
      if(q.promptType==='material'&&lexicalOnly)cautions.push('当前仅为材料词句对应的局部参考，尚未确认原文主旨符合材料的共同意思。');
      if(placeFocus)cautions.push('原文可参考场所与情感的联系；仍需核对叙述重心是否围绕这个地方。');
      const evidence=unique([...matches,...matched].flatMap(m=>(m.evidence||[]).map(e=>JSON.stringify(e)))).map(x=>JSON.parse(x)).slice(0,4);
      if(!evidence.length&&retrieval?.qualified)evidence.push(...retrieval.evidence);
      const specific=c=>/^(?:object:|change_target:|exclude:|unresolved:|experience_scope:)/.test(c.code)||['active_attempt','first_encounter','social_practice','junior_one','one_day','must_win','no_win','traditional_instrument','school_group','rescue','kind_help','book_only','unexpected','person_portrait','sound','self_value','local_culture','new_experience','direct_experience','childhood_experience','nature_object','sowing','seasonal_object','reading_life'].includes(c.code);
      const missingSpecific=unknown.filter(specific).length;
      const recallBasis=[...primaryMatches.map(x=>({type:'source_task',code:x.code,evidence:x.evidence})),...meaningfulMatched.map(x=>({type:'confirmed_requirement',code:x.code,evidence:x.evidence})),...(retrieval?.qualified?retrieval.recallBasis:[])];
      return {essayId:row.essay.id,title:row.essay.title,theme:row.essay.primaryTheme,score:Math.round(Math.max(0,score)),level,conditions,verified,hardFailed:!!failures.length,hardUnknown:!!unknown.length,missingSpecific,evidence,reasons:reasons.length?reasons:['请阅读相关原文片段核对题意'],mismatches:failures.map(c=>c.label+'：'+c.reason),cautions,taskMatches:matches.map(x=>x.code),recallBasis,lexicalOnly,referenceOnly,directSourceFocus:Boolean(retrieval?.directFocus),primaryRecall:Boolean(retrieval?.directFocus||primaryMatches.length||meaningfulMatched.length),exactTitleLookup:retrieval?.exactTitle&&!q.extra&&norm(q.raw)===norm(q.title),bodyWordOnly:lexicalOnly&&retrieval?.bodyOnly,transfer:null,teacherReviewed:false};
    }
    function diverse(list,max){
      const picked=list.slice(0,Math.min(2,max)),used=new Set(picked.map(r=>r.theme));
      if(picked.length>=max)return picked;
      // Keep the leading source matches before offering a comparable direction.
      for(const r of list)if(!used.has(r.theme)&&r.score>=(list[0]?.score||0)*.75){picked.push(r);used.add(r.theme);if(picked.length>=Math.min(3,max))break;}
      for(const r of list)if(!picked.includes(r)){picked.push(r);if(picked.length>=max)break;}
      return picked;
    }
    function rank(q,options={}){
      const scored=rows.map(row=>score(q,row,options));
      const priority={'高度匹配':2,'调整后可用':1,'仅作局部借鉴':0};
      const order=(a,b)=>Number(b.exactTitleLookup)-Number(a.exactTitleLookup)||priority[b.level]-priority[a.level]||a.missingSpecific-b.missingSpecific||Number(b.primaryRecall)-Number(a.primaryRecall)||b.score-a.score||a.essayId.localeCompare(b.essayId);
      const all=scored.filter(x=>x.verified&&!x.hardFailed&&!x.referenceOnly).sort(order);
      const localReferences=scored.filter(x=>x.verified&&(x.hardFailed||x.referenceOnly)).sort(order);
      const max=Math.max(1,Math.min(rows.length,options.maxResults||5));
      const hasSpecific=all.some(r=>r.conditions.some(c=>/^(?:object:|change_target:)/.test(c.code)||['active_attempt','first_encounter','social_practice','junior_one','one_day','must_win','no_win'].includes(c.code)));
      const specificSupported=all.filter(r=>r.missingSpecific===0);
      const pendingDirectObjects=all.filter(r=>r.directSourceFocus&&r.hardUnknown&&r.conditions.filter(c=>c.status==='unknown').every(c=>c.code.startsWith('object:')));
      const supportedPool=hasSpecific&&specificSupported.length?[...new Set([...specificSupported,...pendingDirectObjects])].sort(order):all;
      const primaryPool=supportedPool.filter(r=>r.primaryRecall);
      const relevantPool=primaryPool.length?primaryPool:supportedPool;
      const strongPool=relevantPool.filter(r=>!r.bodyWordOnly);
      const visiblePool=strongPool.length?strongPool:relevantPool;
      const selected=q.titleStructure.incomplete&&!options.direction&&!options.manualDirection?diverse(visiblePool,max):visiblePool.slice(0,max);
      const directions=q.directionCodes.map(code=>({id:code,code,label:DIRECTION_LABELS[code]||taskMap.get(code)?.label,candidates:rows.map(row=>score(q,row,{...options,direction:code})).filter(r=>r.verified&&!r.hardFailed).sort(order).slice(0,2)})).filter(d=>d.candidates.length);
      return {query:q.raw,results:selected,all,totalCandidates:all.length,localReferences,levelCounts:all.reduce((acc,r)=>(acc[r.level]=(acc[r.level]||0)+1,acc),{}),directions,provisional:q.titleStructure.incomplete,unresolved:q.warnings,teacherReviewed:false,version:'2.0-task-evidence'};
    }
    return {parse:(raw,extra='')=>parse(raw,extra,corpus),rank,diagnostic:(q,id,options={})=>byId.has(id)?score(q,byId.get(id),options):null,openDirections:(q,options={})=>rank(q,options).directions,themeCategories:THEMES,conceptDefinitions:TASKS.map(({code,label})=>({id:code,label})),byId,dataWarnings,version:'2.0-task-evidence'};
  }
  return {create,parse,labels,taskDefinitions:TASKS.map(({code,label})=>({code,label})),version:'2.0-task-evidence'};
});
