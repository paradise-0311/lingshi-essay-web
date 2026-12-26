/*
 * 六类范文离线命题匹配 V1 — readable, dependency-free, UMD.
 * The underlying teacher profiles are first drafts, NOT verified truth.
 * Do not use benchmark expected essay ids or query strings in any ranking logic.
 * Runs in Node or browser file:// without any network requests.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ESSAY_PROMPT_MATCHER = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const THEMES=['亲情体验','校园成长','凡人微光','传统文化','读书感悟','托物言志'];
  // Share repeated normalization across the 61 candidates of a single ranking.
  // Discard the cache after each call, including queries that fail.
  let normalized;
  function norm(x){
    const raw=String(x||'');
    const hit=normalized?.get(raw);
    if(hit!==undefined)return hit;
    const result=raw.normalize('NFKC').toLocaleLowerCase('zh-CN').replace(/[\s\p{P}\p{S}]/gu,'');
    normalized?.set(raw,result);
    return result;
  }
  const uniq=a=>Array.from(new Set(a.filter(Boolean)));
  const str=x=>String(x==null?'':x);
  const intersects=(a,b)=>a.some(x=>b.includes(x));
  const includesOne=(text,words)=>words.some(x=>text.includes(norm(x)));
  const labels={hard:'必须满足',soft:'优先考虑',off:'忽略'};
  const THEME_TERMS={
    '亲情体验':[['亲情',3],['母亲',3],['妈妈',3],['父母',3],['父亲',3],['爸爸',3],['亲人',3],['家人',2],['亲子',3],['祖孙',3],['奶奶',3],['外婆',3],['外公',3],['爷爷',3],['长辈',2],['陪伴',1],['家人的爱',3],['童年味道',1],['亲情体验',5],['父母的爱',4],['家乡的味道',2],['家乡味',2],['家乡',1]],
    '校园成长':[['成长',2],['校园成长',5],['学校',1],['考试',1],['比赛',2],['竞赛',2],['考级',2],['挫折',1],['方法',1],['训练',2],['胆怯',1],['自信',1],['演讲',3],['集体活动',3],['运动会',3],['学会',1],['克服困难',2],['初中生活',3],['老师',1],['劳动活动',2]],
    '凡人微光':[['平凡',2],['普通人',3],['小人物',3],['陌生人',3],['劳动者',4],['职业',2],['敬业',3],['微光',3],['凡人',4],['温暖',1],['善意',2],['好心人',3],['热心人',3],['无偿',2],['普通劳动者',5]],
    '传统文化':[['传统文化',5],['文化传承',4],['匠人',3],['技艺',2],['手艺',3],['工艺',2],['民乐',3],['书法',3],['京剧',4],['剪纸',4],['文化遗产',4],['古街',2],['传统乐器',5],['节日习俗',4],['乡愁',2],['家乡的味道',3],['节令习俗',3],['地方习俗',3],['榄雕',4],['中秋',2],['端午',2],['国画',3],['篆刻',4],['扇面画',4],['古琴',3],['创新',1]],
    '读书感悟':[['读书感悟',5],['读书',2],['阅读',3],['名著',3],['书籍',1],['书中',3],['读后',3],['诗集',4],['古诗词',2],['作品',1],['重读',4],['苏轼',3],['陶渊明',3],['诗词',2],['书中的人物',5],['一本书',4],['书里',3],['诗集',4],['书中的',4]],
    '托物言志':[['托物言志',6],['由物',3],['借物',3],['物我',3],['自然物',4],['植物',2],['花朵',2],['稻穗',3],['根须',3],['牵牛花',4],['蒲公英',3],['芦苇',4],['四季变化',3],['生长的力量',3],['柔弱',1],['风雨',1],['坚韧',1],['生长',1]]
  };
  /* Concept language, shared by prompt text and essay profiles: not tied to particular essays or benchmark inputs. */
  const CONCEPTS=[
    ['silent_care','无声陪伴',['无声陪伴','默默陪伴','默默等待','不言而喻','一直都在','陪伴','守候','一直守护']],
    ['misunderstanding','由误解到理解',['误解','误会','不理解','理解','读懂','终于懂了','原来','重新认识','发现爱','发现关怀','由厌烦到理解']],
    ['love','亲情温暖',['亲情','温暖','母爱','父爱','关爱','爱意','牵挂','家人的爱','心意']],
    ['gift','礼物与回报',['礼物','回报','回赠','接过','接过那束光','折痕','折纸','千纸鹤','给予','付出']],
    ['speech','一句话的影响',['叮咛','一句话','一个字','语言','话语','那句话','一字','忠告','鼓励','劝诫','谈话']],
    ['flavor','味道与乡愁',['味道','香气','乡愁','离乡','家乡味','故乡','家常菜','粽子','麦仁','春笋','米粥','食物']],
    ['growth','认识改变',['成长','改变','突破','蜕变','重新认识','懂得','不一样的我','收获','感悟','认识变化']],
    ['calm','从浮躁到沉静',['浮躁','毛躁','急躁','静心','沉静','专注','耐心','从容','静下心','心浮气躁']],
    ['persistence','坚持与热爱',['坚持','努力','全力以赴','坚持不懈','热爱','持之以恒','不放弃','精进','坚守']],
    ['setback','面对挫折',['失败','受挫','失利','困境','挫折','挑战','跌倒','遇挫','艰难','困难']],
    ['no_win','失败但有收获',['没有获胜','未获胜','失败也有收获','输赢','结果不重要','过程重于结果','不必获奖']],
    ['method','方法调整',['方法','调整','改进','改善','技巧','观察','重新尝试','找到方法','练习方法','改变方法','针对性训练']],
    ['bravery','勇敢克服胆怯',['勇敢','勇气','胆怯','害怕','恐惧','尝试','自信','敢于','登台']],
    ['success','取得进步',['进步','提高','获胜','一等奖','第一名','成功','成绩','突破自己']],
    ['team','同伴合作',['集体','合作','伙伴','团队','共同完成','互助','一起','班级']],
    ['teacher','师长影响',['老师','教师','教练','师傅','指点','讲解','指导','教导']],
    ['ordinary','普通人的责任',['平凡','普通人','陌生人','坚守','工作','职业','奉献','敬业','微光','责任']],
    ['kindness','陌生人的善意',['陌生人','善意','温暖','无偿','帮助','赠送','扶助','关心','安慰']],
    ['culture','传统文化传承',['传统文化','传承','中华文化','技艺','民俗','非遗','文化认同','古老工艺']],
    ['craft','亲手学习技艺',['刻刀','工具','技艺','学习','练习','技艺','手艺','步骤','制作','临摹','剪纸','篆刻','榄雕','国画','书法']],
    ['craftsmanship','匠人精神',['工匠','匠心','匠人','精益求精','手工艺','传统手艺','坚守','专注']],
    ['innovation','传承与创新',['创新','新表达','新方法','融合','改变','传统与现代','传承与创新']],
    ['observation','观察与重新发现',['观察','看见','发现','重新认识','欣赏','景物','审美','感受生活']],
    ['reading_life','阅读联系现实',['读书','阅读','重读','名著','诗词','书中','诗集','知识','生活','人生经历','文学作品']],
    ['reflections','平和与释然',['豁达','平和','释然','平复','安慰','心灵风波','不急','慢下来','从容','乐观','沉静','静心']],
    ['nature','物性映照精神',['生长','植物','自然','物性','根须','花朵','藤蔓','芦苇','稻穗','竹','顽强','坚韧']],
    ['self_value','平凡也有价值',['平凡','不争','无名','无人欣赏','生命价值','独特价值','认同自己','不攀比']],
    ['support','借力与支点',['借力','支点','依靠','攀缘','柔弱','向上','依附']],
    ['season','季节变化',['四季','春夏秋冬','季节','春季','夏季','秋季','冬季','枯荣']],
    ['environment','环境映照情感',['环境描写','环境衬托','雨','阳光','晚风','季节','花','光线']],
    ['dual','双线与对照',['双线结构','双线','两条线索','物我对照','今昔对比','并行','双线叙事']],
    ['role_swap','关系中的角色互换',['角色互换','你帮我','我帮你','小时候','长大后','今昔','反过来','照顾','扶助']],
    ['long_term','长期积累',['多年','长期','坚持多年','长久','积累','日复一日','反复训练','从未放弃']],
    ['physical_activity','体育运动',['跳高','短跑','运动会','比赛','体育','锻炼','滑雪','滑冰','实心球','训练']],
    ['speech_event','演讲展示',['演讲','上台','讲台','发言','主持','辩论','展示','公开活动']],
    ['real_work','实践与劳动',['劳动','参与','亲手','亲自','实践','割稻','农田','耕作','做事']],
  ].map(([id,label,aliases])=>({id,label,aliases:uniq([label,...aliases])}));

  // Hard/soft conditions are generated from explicit wording, NOT from arbitrary metaphors in a supplied material.
  const CONDITIONS=[
    ['state_change','原先状态发生明显改变',/(?:不再|再也不|不愿再|不想再|从.+?变成|从.+?转向)/],
    ['one_event','围绕一次关键经历',/(?:那一次|那次|一次具体经历|一件事|单次经历|一次关键经历|围绕一次|一次亲身经历)/],
    ['one_day','事件严格限定在同一天',/(?:同一天|一天内|不得跨年|当天发生|只写一天)/],
    ['first_person','以“我”的亲身经历为主',/(?:亲身经历|亲身参加|第一人称|写自己|我的经历|结合自身|写我一次)/],
    ['one_person','突出一个具体人物',/(?:一个人|一名.+?(?:陌生人|老人|老师|劳动者)|那个人|一位.+?(?:长辈|老人|老师|陌生人)) /],
    ['family','写亲人／长辈关系',/(?:亲人|长辈|父母|母亲|妈妈|爸爸|父亲|奶奶|爷爷|外公|外婆|家人)/],
    ['stranger','写陌生人',/(?:陌生人|素昧平生)/],
    ['ordinary_worker','写普通劳动者的职业行为',/(?:普通劳动者|劳动者|普通人.+?(?:工作|敬业|职业)|工作中的普通人|雨中的普通劳动者)/],
    ['interact','写“我”与人物的现场互动',/(?:与.+?互动|和他.+?(?:交流|互动)|当面互动|一场对话|实际接触|我和他的互动)/],
    ['kind_help','陌生人直接关怀／帮助“我”',/(?:主动.{0,5}(?:救助|帮助|安慰)我|无偿救助我|救我|救援我|给我.+?安慰|我生病时.+?安慰)/],
    ['rescue','明确写救命／事故救援行为',/(?:救命|从事故中救|主动.+?救.+?(?:事故|灾难)|救援行为)/],
    ['school_group','以校园集体合作为核心',/(?:学校.+?(?:合作|集体|共同完成|活动)|班级.+?(?:合作|集体)|校园集体|一次学校合作|学校组织.+?活动|伙伴完成.+?学校)/],
    ['hands_on_culture','亲自实践传统手艺／技艺',/(?:(?!不会|没有|不曾)(?:亲手|亲自|自己动手|动手|自己学习|写自己学习)).{0,18}(?:传统|技艺|手艺|手工|剪纸|雕刻|榄雕|文化|工艺|国画)|学习一种传统手艺/],
    ['traditional_instrument','亲身学习中国传统乐器',/(?:传统乐器|中国传统乐器|民乐|二胡|古琴|琵琶|笛子|竹笛)/],
    ['culture_promotion','自己记录、推广传统文化',/(?:拍摄|记录|宣传|推广|向社会传播|公众推广|让更多人认识).{0,15}(?:传统|手艺|技艺|文化|民间|工艺)|(?:传统|文化|手艺|技艺).{0,12}(?:拍摄|宣传|推广|传播)/],
    ['hands_on_work','本人亲身参加劳动',/(?:亲身|亲自|自己|实际).{0,12}(?:参加劳动|劳动|割稻|劳动活动|耕作)|(?:我参与|我参加).{0,8}劳动/],
    ['need_method','实际调整方法并取得进步',/(?:改变方法|调整方法|改进方法|新方法|具体方法|找出新方法|方法调整|找对方法|方法比盲目努力重要|改进.+?练习方法)/],
    ['post_action','顿悟后有具体行动',/(?:改变行为|付诸行动|落实行动|后续行动|实际行动|采取行动|用行动|重新行动|作出选择和后续行动|后续实践)/],
    ['must_win','明确写成功／获得名次',/(?:夺冠|获奖|获得(?:一等奖|冠军|第一名)|拿下第一名|最后获胜|获得胜利|最终胜出|得到奖杯|赢得比赛)/],
    ['no_win','最终未获胜仍有收获',/(?:没有获胜|未获胜|未能获胜|没有成功|没有拿奖|没获奖|未获奖|即使没有获胜|失败也有收获)/],
    ['nature_object','具体自然物贯穿观察与立意',/(?:以同一(?:植物|自然物)|(?:自然物|植物|物的特点|事物特点).{0,12}(?:感悟|精神)|(?:花朵|树木|草|芦苇|根须|稻穗|牵牛花|蒲公英).{0,12}(?:感悟|教会我|领悟)|物性|观察自然物)/],
    ['reading_to_life','阅读作品与现实经历关联',/(?:阅读|读书|书中|诗集|读.+?作品|名著|一本书).{0,26}(?:现实|生活|经历|改变|选择|困境|挫折|面对挫折)|(?:现实|生活|经历).{0,26}(?:阅读|书中|诗词)|读后.+?生活/],
    ['book_only','只介绍作品、不写个人经历',/(?:不写个人经历|只写书|只写作品|只介绍书|纯作品内容介绍|只写章节|纯书评|不写自身|仅介绍情节和人物)/],
    ['dual_line','要求双线／两条线索',/(?:双线结构|双线叙事|两条线索|物我两线|双线交织)/],
    ['environment','强调环境描写与情绪映照',/(?:环境描写|环境衬托|景物烘托|景物描写|环境前后照应)/],
    ['dialogue','一句话、叮咛或劝诫推动情节',/(?:一句话|一段话|一个字|一句叮咛|那句叮咛|一句劝诫|一字劝诫|一字影响|那句话)/],
    ['central_object','一个物件贯穿前后变化',/(?:一样的.+?不一样的我|同样的.+?不一样|同一(?:件事物|物件|物品|事物)|一件旧物|物件贯穿)/],
    ['food','以食物／味觉承载情感',/(?:香气|味道|家乡味|故乡的味|粽香|家常饭|家常菜|食物|麦仁|月饼|腊肉|米香)/],
    ['seasons','同一自然物在四季中的变化',/(?:四季变化|春夏秋冬|四季枯荣|四季观察)/],
    ['street','写古街／街巷见闻',/(?:古街|古镇|老街|街巷|平江路)/],
    ['classroom','事情发生于课堂／教室',/(?:只写课堂|课堂内发生|必须在课堂|那节课|一堂课|教室里发生)/],
    ['reading_choice','阅读导致现实选择',/(?:书中.+?(?:敢于|选择|改变)|阅读推动.+?选择|读.+?才敢|一本书.+?(?:选择|勇气))/],
  ].map(([id,label,re])=>({id,label,re}));
  const EXPLICIT_WORDS=/(必须|不得|只能|只写|只许|不能|要求|应当|写出|具体写|请写|亲身|亲自|本人|以.+?为主题|以.+?为题|不少于|应写|事件范围)/;
  const TITLE_HARD=new Set(['one_event','one_day','stranger','must_win','no_win','hands_on_culture','traditional_instrument','school_group','rescue','central_object','reading_choice','book_only']);
  const SITUATION_WORDS=['那一次','原来','终于','我','一件事'];
  // Open encounter prompts have many valid completions. These are *navigation examples*,
  // not editorial judgments that every article fully satisfies the completed title.
  const ENCOUNTER_PATHS=[
    {id:'childhood',label:'童年与回忆',theme:'亲情体验',example:'遇见童年',description:'通过旧物、场景或亲人回到过去；可以写回忆中的再认识。'},
    {id:'self',label:'遇见成长后的自己',theme:'校园成长',example:'遇见更好的自己',description:'选择一段真实的受挫、调整和改变，不把“成长”等同于最终获奖。'},
    {id:'kindness',label:'遇见善意与普通人',theme:'凡人微光',example:'遇见善意',description:'从一次人与人的接触，观察具体行为及其给“我”的触动。'},
    {id:'culture',label:'遇见一门文化',theme:'传统文化',example:'遇见传统文化',description:'从亲身体验、观摩或理解出发，不强行要求写文化传承。'},
    {id:'literature',label:'遇见书中的人物与思想',theme:'读书感悟',example:'遇见苏轼',description:'可以是阅读中的精神相遇，不必虚构现实中的见面。'},
    {id:'nature',label:'遇见自然的启示',theme:'托物言志',example:'遇见生命的力量',description:'由观察到的自然物特点通向具体人生认识。'}
  ];
  const ENCOUNTER_NAMES=['苏轼','陶渊明','鲁迅','保尔','李白','杜甫','王守仁','史铁生','老舍','法布尔','汪曾祺','孔子'];
  const SLOT_RE=/(?:…{1,}|\.{3,}|[_＿﹏□]{2,}|[—－]{3,}|（\s*）|\(\s*\))/u;
  function encounterGroup(target){
    const t=norm(target);
    if(!t)return '';
    if(ENCOUNTER_NAMES.some(x=>t.includes(norm(x)))||/(?:诗人|作家|书中|文学|诗词|名著|诗歌)/.test(t))return 'literature';
    if(/(?:更好|全新|不同|新的|勇敢|自信|成长|努力|超越|蜕变|突破|从容).{0,5}自己|自己/.test(t))return 'self';
    if(/童年|儿时|旧时|回忆|记忆|过去|从前|儿年|故乡/.test(t))return 'childhood';
    if(/善意|微光|温暖|陌生|平凡|普通人|劳动者|好心|善良|真诚|邻居/.test(t))return 'kindness';
    if(/传统|文化|技艺|艺术|戏曲|京剧|昆曲|书法|古琴|剪纸|木雕|国画|手艺/.test(t))return 'culture';
    if(/自然|生命|植物|春天|花|树|草|力量|成长的启示|风雨|芦苇|牵牛/.test(t))return 'nature';
    return '';
  }
  const HARD_CAP='仅作局部借鉴';
  // Half-titles like “这一次，我不再……” specify a change, not the missing theme or new behavior.
  // An unfilled ending must yield broad *provisional* directions, never a fabricated completion.
  function detectTitleStructure(title){
    const raw=str(title).trim(), t=norm(raw);
    const hasSingleExperience=/(?:这一次|那一次|这回|那回)/.test(raw);
    const negativeChange=/(?:我.{0,4})?(?:不再|再也不|不愿再|不想再)/.test(raw);
    const isFirstPerson=/(?:我|自己|自身)/.test(raw);
    const tail=raw.match(/(?:不再|再也不|不愿再|不想再)(.*)$/s)?.[1]||'';
    const openEnding=negativeChange&&norm(tail)===''&&(tail===''||/[.…＿_—\-]/.test(tail));
    const clean=raw.replace(/^[《“‘]+|[》”’]+$/g,'').trim();
    const encounterMatch=clean.match(/^(?:我与.{0,24})?(遇见|邂逅|相遇|遇到|遇上)(.*)$/s);
    const encounter=!!encounterMatch;
    const encounterTail=encounterMatch?.[2]||'';
    const encounterOpen=encounter && (!norm(encounterTail)||SLOT_RE.test(encounterTail))
      && (!norm(encounterTail.replace(SLOT_RE,''))||!encounterTail.replace(SLOT_RE,'').trim());
    const encounterTarget=encounter&&!encounterOpen?encounterTail.replace(/[《》“”]/g,'').trim():'';
    const hasOpenSlot=SLOT_RE.test(clean);
    return {hasSingleExperience,negativeChange,isFirstPerson,openEnding,changeTarget:openEnding?'':norm(tail),
      encounter,encounterOpen,encounterTarget,encounterGroup:encounterGroup(encounterTarget),hasOpenSlot,
      incomplete:openEnding||encounterOpen||hasOpenSlot};
  }

  function extractTitle(original) {
    const s=str(original).trim();
    const m=s.match(/(?:请以|以)\s*[“"《]?([^“”《》"\n]{2,70})[”"》]?\s*为题/);
    if(m)return m[1].trim();
    if(s.length<70 && !/(?:材料[:：]|要求[:：]|请阅读|阅读下面)/.test(s))return s.replace(/^[《“]|[》”]$/g,'');
    const explicit=s.match(/(?:题目|标题)\s*[:：]\s*[《“"]?([^《》“”"\n]{2,60})/);
    if(explicit)return explicit[1].trim();
    return s.split(/[。！？\n]/).find(x=>x.trim())?.slice(0,60)||s.slice(0,60);
  }
  function extractMaterialTerms(input, corpus) {
    const inputNorm=norm(input); const hits=[];
    for(const essay of corpus.essays){
      const values=[essay.primaryKeyword,...(essay.auxiliaryKeywords||[])];
      for(const raw of values){const t=norm(raw);if(t.length>=2&&inputNorm.includes(t))hits.push({term:raw,essayId:essay.id,primary:norm(essay.primaryKeyword)===t});}
    }
    return hits;
  }
  function parse(raw,extra='',corpus=null) {
    const original=str(raw).trim();const extras=str(extra).trim(); const full=original+(extras?'\n要求：'+extras:'');
    const fullNorm=norm(full);
    const title=extractTitle(original);
    const isLong=original.length>85||/(材料[:：]|请阅读|阅读下面|根据材料|写作要求)/.test(original);
    const kind=isLong?'材料／完整题干':'短题目';
    const titleStructure=detectTitleStructure(title);
    const themeScores={};for(const k of THEMES)themeScores[k]=0;
    const conceptHits=[];
    for(const concept of CONCEPTS){
      const terms=concept.aliases.filter(term=>norm(term).length>=2 && fullNorm.includes(norm(term)));
      if(terms.length)conceptHits.push({id:concept.id,label:concept.label,matched:uniq(terms).sort((a,b)=>b.length-a.length).slice(0,3)});
    }
    for(const [theme,patterns] of Object.entries(THEME_TERMS)) {
      let score=0;
      for(const [term,w] of patterns){if(fullNorm.includes(norm(term)))score+=w;}
      themeScores[theme]=score;
    }
    const orderedThemes=Object.entries(themeScores).filter(([_,v])=>v>0).sort((a,b)=>b[1]-a[1]);
    // Guess themes conservatively. Multiple directions are supported, especially for generic titles.
    const top=orderedThemes[0]?.[1]||0;
    let themeCandidates=orderedThemes.filter(([_,v],i)=>i<3&&(v>=Math.max(2,top*.38))).map(([name,weight])=>({name,weight}));
    if(titleStructure.encounterGroup&&!titleStructure.encounterOpen){
      const path=ENCOUNTER_PATHS.find(p=>p.id===titleStructure.encounterGroup);
      if(path){
        themeCandidates=[{name:path.theme,weight:Math.max(8,themeScores[path.theme]||0)},...themeCandidates.filter(x=>x.name!==path.theme)].slice(0,3);
      }
    }
    // A title like “遇见……” is not evidence for any one of the six themes.
    if(titleStructure.encounterOpen)themeCandidates=[];
    if(titleStructure.encounterGroup==='self'&&!conceptHits.some(x=>x.id==='growth'))
      conceptHits.push({id:'growth',label:'认识改变',matched:['更好的自己']});
    const clauses=full.split(/[。！？；;\n]/).map(x=>x.trim()).filter(Boolean);
    const conds=[];
    for(const c of CONDITIONS) {
      let idx=-1,phrase='';
      clauses.forEach((part,i)=>{if(idx<0&&c.re.test(part)){idx=i;phrase=part;}});
      if(idx<0)continue;
      if(c.id==='hands_on_culture'&&/(?:不会|没有|不曾|无需|不是).{0,4}(?:亲手|亲自|动手)/.test(phrase))continue;
      let hard=false;
      if(extras&&c.re.test(extras)) hard=true;
      else if(c.re.test(title)&&TITLE_HARD.has(c.id))hard=true;
      else if(EXPLICIT_WORDS.test(phrase)&&!(/^材料[:：]/.test(phrase)&&!/(?:请|必须|要求|以.+为题)/.test(phrase)))hard=true;
      // Do not conflate a reading example embedded in material with a mandatory literal topic.
      if(c.id==='nature_object'&&/(?:比如|例如|如同|像|材料中的)/.test(phrase) && !/(?:必须|以.+?为题|描写)/.test(phrase))hard=false;
      if(c.id==='kind_help'&&/(?:救助我|帮助我|安慰我|无偿救助)/.test(title))hard=true;
      if(c.id==='family'&&themeScores['亲情体验']>2&&(/(?:父母|长辈|母亲|爷爷|奶奶|外婆|外公|家人)/.test(title)||extras.includes('长辈')))hard=true;
      const source=extras&&c.re.test(extras)?'补充要求':c.re.test(title)?'题目文字':'材料／题干';
      conds.push({code:c.id,label:c.label,level:hard?'hard':'soft',source,rawCue:phrase.slice(0,82)});
    }
    // Recover semantic obligations from title grammar even when an open slot supplies no content noun.
    // In particular “这一次” is distinct from the previously supported “那一次”.
    const addTitleRequirement=(code,level)=>{
      const existing=conds.find(x=>x.code===code);
      if(existing){if(level==='hard')existing.level='hard';return;}
      const c=CONDITIONS.find(x=>x.id===code);
      if(c)conds.push({code,label:c.label,level,source:'题目结构',rawCue:title.slice(0,82)});
    };
    if(titleStructure.hasSingleExperience)addTitleRequirement('one_event','hard');
    if(titleStructure.negativeChange&&titleStructure.isFirstPerson){
      addTitleRequirement('first_person','hard');
      addTitleRequirement('state_change','hard');
    }
    if(titleStructure.encounterGroup==='self'&&!titleStructure.encounterOpen){
      addTitleRequirement('first_person','hard');
      addTitleRequirement('state_change','hard');
    }
    const warnings=[];
    if(!original)warnings.push('尚未输入作文题目或材料。');
    if(!themeCandidates.length&&!titleStructure.incomplete)warnings.push('未识别可靠的主题方向；可以手动选择或只按写法与素材检索。');
    if(titleStructure.openEnding)warnings.push('“不再……”后的内容尚未补全；已按一次经历中的状态变化进行跨主题宽匹配，当前仅提供补题选材方向，不判定整篇高度匹配。');
    if(titleStructure.encounterOpen)warnings.push('“遇见……”是开放式半命题。请先从人物、记忆、自我成长、文学、文化、自然等方向选一个补题对象；未补全前不判定整篇高度匹配。');
    if(titleStructure.encounter&&titleStructure.encounterGroup==='')warnings.push('“遇见”可以是现实相识，也可以是阅读、回忆或认识上的相遇。尚未可靠确定对象类别，请核对建议是否吻合。');
    if(titleStructure.hasOpenSlot&&!titleStructure.openEnding&&!titleStructure.encounterOpen)warnings.push('检测到未补全的标题空位。补全前只能给出参考方向，不应认定整篇高度匹配。');
    if(isLong&&!/(?:要求|不得|必须|请以|为题|结合自身)/.test(full))warnings.push('长材料中没有识别到明确写作限制；请检查材料后的正式写作要求是否已经粘贴。');
    if(conds.length===0)warnings.push('没有提取到明确命题限制；本轮推荐更依赖立意与关键词。');
    const materialHits=corpus?extractMaterialTerms(full,corpus):[];
    return {raw:original,extra:extras,title,kind,themeCandidates,themeScores,conceptHits,materialHits,conditions:conds,warnings,titleStructure};
  }

  function evalCondition(condition, essay, p) {
    const feat=p.matchFeatures||{};
    const codes=feat.participantRoleCodes||[];const scenes=feat.sceneCodes||[];const event=feat.eventScopeEnum||'';
    const word=norm([p.title,p.material?.main,...(p.material?.related||[]),p.centralClaim,...(p.intentTags||[]),...(p.stages||[]).map(x=>x.summary)].join(' '));
    const has=(...w)=>w.some(v=>word.includes(norm(v)));
    const yes=(reason)=>({status:'yes',reason});const no=reason=>({status:'no',reason});const part=reason=>({status:'partial',reason});const unknown=reason=>({status:'unknown',reason});
    switch(condition.code){
      case 'first_person':return codes.includes('self')?yes('正文存在第一人称经历'):no('未确认第一人称为叙事中心');
      case 'state_change':{
        if(!codes.includes('self'))return no('没有明确由“我”承担的认识或状态变化');
        const stageTags=(p.stages||[]).map(x=>x.stage).join('／');
        const hasEarlier=/(?:起因|冲突|矛盾|误解|初读|初学|初识|失利|受挫|初见|赛前|往昔|背景|问题|开场|现状)/.test(stageTags);
        const hasLater=/(?:转折|认识|理解|变化|行动|结果|进步|重读|发现|回访|收束|反馈|调整|重新|领悟)/.test(stageTags);
        const direction=str(p.centralClaim)+' '+(p.intentTags||[]).join(' ')+' '+(p.intentPriority?.primary||[]).join(' ');
        const conscious=/(?:从.{1,32}(?:到|转向|变为|走向)|由.{1,32}(?:到|转向|变为)|改变|认识|领悟|理解|懂得|发现|释然|明白|克服|战胜|不再|重新|接纳|正视|学会|勇敢|成长|突破|放下|自信|醒悟|由误解到理解)/.test(direction);
        if(hasEarlier&&hasLater&&conscious)return yes('原文有前后状态、关键转折及“我”的认识变化');
        if(hasLater&&conscious)return part('有认识或态度变化，但单次经历的前后对照需要核查');
        return no('缺少“我”从旧状态走向新状态的可信叙事证据');
      }
      case 'one_event': return ['one_occasion','one_focused_practice','single_focus_with_flashback'].includes(event)?yes('围绕相对集中的一次经历'):event==='parallel_dual_line'?part('涉及双线，需要根据题目限定调整'):part('跨多个时间阶段，需要整合为单次经历');
      case 'one_day':return ['one_occasion','one_focused_practice'].includes(event)?part('事件较集中，但未核实全部发生在同一天'):no('跨多个时间阶段，不能直接认定同一天');
      case 'one_person':return feat.hasCentralHumanNarrative?yes('以可辨识人物为中心'):no('以物象或抽象感悟为主');
      case 'family':return codes.includes('family_member')||codes.includes('grandparent')||p.primaryTheme==='亲情体验'?yes('有亲人关系及互动'):no('正文未将亲人关系作为核心');
      case 'stranger':return feat.hasStrangerInteraction===true||codes.includes('stranger')?yes('有与陌生人的接触'):no('未确认以陌生人为核心对象');
      case 'ordinary_worker':return (p.primaryTheme==='凡人微光'&&has('画师','井盖','劳动者','敬业','工人','职业','工作'))||has('清理井盖','送货员','工人','普通劳动者')?yes('具备普通劳动者的具体行为'):no('未发现以普通劳动者的职业行为为中心');
      case 'interact':return feat.hasStrangerInteraction===true||has('互动','交谈','对话','帮','递给','指点')?yes('有人物现场互动'):part('人物相关，但现场互动证据不足');
      case 'kind_help':return has('赠糖','糖果','安慰','无偿救助','帮助我','送我','向我','关心我')?yes('有人物对“我”的直接关怀'):no('未确认陌生人主动直接帮助“我”');
      case 'rescue':return has('救援','救命','救出','营救','事故救人')?part('涉及救援，仍需核对救援对象'):no('没有具体救命／事故救援情节');
      case 'school_group':return has('集体合作','班级合作','团队共同完成','学校合作任务')?yes('以合作任务为核心'):no('没有学校集体合作任务的中心情节');
      case 'hands_on_culture':return feat.hasHandsOnCultureLearningWithReflection===true?yes('有亲手实践传统技艺的证据'):no('未确认作者亲手学习相应传统技艺');
      case 'traditional_instrument':{
        const instruments=['二胡','古琴','竹笛','笛子','琵琶','古筝','扬琴','笙','唢呐'];
        return instruments.some(x=>norm(p.material?.main).includes(norm(x)))&&has('学习','练习','多年','训练','练琴','民乐')?yes('亲身学习传统乐器'):no('写作对象不是亲身学习的中国传统乐器');
      }
      case 'culture_promotion':return has('宣传','传播','推广','拍摄','记录','向社会','义写')?yes('文章有记录或推广文化的具体行为'):no('主要是学习、欣赏或了解，未核实对公众传播行为');
      case 'hands_on_work':return has('割稻','亲自劳动','劳动体验','劳动实践','亲手')?yes('有亲自参与劳动行为'):no('未确认作者亲自参与劳动过程');
      case 'need_method':return feat.hasVerifiedSkillMethodAdjustment===true?yes('已有具体方法调整证据'):has('反复检查','认真审题','检查试卷','纠正粗心','改进学习习惯')?part('写出检查或习惯调整，但并非具体技能方法训练'):no('未确认具体改变方法并见到进步');
      case 'post_action':return ['具体持续行动','具体即时行动'].includes(feat.postInsightActionEvidenceLevel)?yes('认识后发生了具体行动'):feat.postInsightActionEvidenceLevel==='概括性行动'?part('仅概述行动，缺少具体场景'):no('只有态度或认识变化，未写具体后续行动');
      case 'must_win':return has('获得一等奖','第一名','冠军','拿到了奖','得到最高票','得了一等奖')?yes('有明确获胜结果'):has('未成功','未过杆','没有获胜','失败','错失')?no('叙事并无相应获胜结局'):unknown('未核实获得指定名次或冠军');
      case 'no_win':return has('未过杆','没有获胜','比赛失意','最终没','没赢','未获胜','失败中的成长')?yes('明示未获胜，仍形成认识'):has('一等奖','冠军','赢得比赛','最高票数','获得胜利')?no('正文存在获得名次或成功结果'):unknown('未明确记述比赛最终是否落败');
      case 'nature_object':return feat.hasCentralObservedNatureObject||p.primaryTheme==='托物言志'&&has('植物','禾稻','花朵','昙花','茑萝','牵牛花','芦苇','冻土','苔花')?yes('自然物特点是理解与立意的主要依据'):no('没有以自然物为主要观察与言志对象');
      case 'reading_to_life':return feat.hasReadingThenLifeReflection===true?yes('作品与现实经历或选择有关联'):no('未核实“阅读→现实认识”链条');
      case 'book_only':return p.primaryTheme==='读书感悟'&&feat.hasReadingThenLifeReflection!==true?part('文章涉及书，但仍需删改个人经历'):no('范文以个人经历为重要部分，不符合纯作品介绍');
      case 'dual_line':return event==='parallel_dual_line'||(p.structures||[]).some(x=>/双线/.test(x.tag))?yes('已标注为双线或物人并行'):no('未确认以两条并行线索组织叙事');
      case 'environment':return (p.structures||[]).some(x=>/环境|景物|景情/.test(x.tag))|| (essay.techniques||[]).some(x=>/环境描写|环境衬托/.test(x.name))?yes('明确标注环境描写及其功能'):part('可能有景物描写，但并非已验证主要写法');
      case 'dialogue':return has('叮咛','一句话','劝诫','提醒','话语','一字','老师的影响')?yes('重要话语推动情节或认识'):no('没有确认一句话是主要转折');
      case 'central_object':return /一样的|同一/.test(p.title) ||(p.structures||[]).some(x=>/物件|线索|物象串联|贯穿/.test(x.tag))?yes('同一物件或线索连接认识变化'):part('可能有物件，但贯穿作用尚未核实');
      case 'food':return has('食物','腊肉','粽子','麦仁','米粥','香气','奶奶的菜','味道','饭菜','粥')?yes('食物和味道承载叙事情感'):no('核心素材不是食物或味觉');
      case 'seasons':return has('四季','春夏秋冬','季节','枯荣')?yes('描述一个自然物多个季节状态'):no('没有同一物四季观察的结构');
      case 'street':return has('古街','古镇','平江路','老街','街巷','巷子')?yes('以街巷见闻为重要场景'):no('不是古街文化见闻');
      case 'classroom':return has('课堂','教室','老师上课','校园教室')&&['one_occasion','one_focused_practice'].includes(event)?part('有课堂情节，但未确认全文只在教室发生'):no('主要事件不限于某节课堂');
      case 'reading_choice':return has('读书促行动','书中的人物','选择','征文','敢于作出选择')&&feat.hasReadingThenLifeReflection===true?yes('阅读对现实选择产生影响'):part('可能受到作品启发，但选择情节并不突出');
      default:return unknown('尚无对应验证规则');
    }
  }

  // Scoring deliberately favors verified profile text, not full-body token frequency.
  function countMatches(query,fields){
    const q=norm(query);if(!q)return 0;
    let score=0;
    for(const [text,weight] of fields){const t=norm(text);if(!t)continue;if(q.includes(t)&&t.length>=2)score=Math.max(score,weight);
      if(t.includes(q)&&q.length>=3)score=Math.max(score,weight*.68);
    }
    return score;
  }
  function termSimilarity(query,target){
    const q=norm(query),t=norm(target);if(q.length<2||t.length<2)return 0;
    if(t===q)return 1;
    if(q.length>=3&&t.includes(q))return .85;
    if(t.length>=3&&q.includes(t))return .95;
    if(q.length<3)return 0;
    const grams=s=>{let out=new Set();for(let i=0;i<s.length-1;i++)out.add(s.slice(i,i+2));return out;};
    const a=grams(q),b=grams(t);let overlap=0;for(const v of a)if(b.has(v))overlap++;
    return overlap/Math.max(a.size,b.size,1);
  }
  function essenceWords(text){
    const raw=str(text);return uniq(raw.replace(/[，。；：、？！,.!?\n\r（）()《》“”]/g,' ').split(/\s+/).filter(x=>norm(x).length>=2&&norm(x).length<=50)).slice(0,32);
  }
  function essayConcepts(p,essay){
    const priority=[p.centralClaim,...p.intentTags||[],...(p.intentPriority?.primary||[]),...(p.structures||[]).map(x=>x.tag+' '+x.function),...(p.transferUnits||[]).map(x=>x.suitableTasks+' '+x.name)];
    const text=norm(priority.join(' '));
    return CONCEPTS.filter(concept=>concept.aliases.some(a=>norm(a).length>=2&&text.includes(norm(a)))).map(c=>c.id);
  }
  function makeRows(corpus,profileData){
    if(!corpus||!profileData||!Array.isArray(corpus.essays)||!Array.isArray(profileData.essays))throw Error('缺少范文正文或命题画像');
    const pp=new Map(profileData.essays.map(p=>[p.essayId,p]));
    const rows=corpus.essays.map(e=>({essay:e,profile:pp.get(e.id)}));
    if(!rows.length||rows.length!==pp.size||pp.size!==profileData.essays.length||new Set(rows.map(r=>r.essay.id)).size!==rows.length||rows.some(x=>!x.profile))throw Error('V7正文与V2画像ID不一致');
    return rows;
  }
  function scoreItem(q,row,opts={}){
    const essay=row.essay,p=row.profile;
    const conditions=(opts.conditions||q.conditions).filter(x=>x.level!=='off');
    const qtext=norm(q.raw+' '+q.extra);
    const effectiveThemes=opts.manualTheme?[opts.manualTheme]:q.themeCandidates.map(x=>x.name);
    const hits=[],failures=[],partial=[],unknown=[];
    const cons=conditions.map(c=>{const evaled=evalCondition(c,essay,p);const obj={...c,...evaled};
      if(c.level==='hard'&&evaled.status==='no')failures.push(obj);
      else if(c.level==='hard'&&evaled.status==='partial')partial.push(obj);
      else if(c.level==='hard'&&evaled.status==='unknown')unknown.push(obj);
      return obj;});
    // Search intent concepts in published semantic profile (not raw full text).
    const candidateConcepts=essayConcepts(p,essay);
    const matchedConcepts=q.conceptHits.filter(c=>candidateConcepts.includes(c.id));
    let intentVal=q.conceptHits.length?matchedConcepts.length/q.conceptHits.length:0;
    // Longer named intent phrases are more informative than incidental common words.
    let intentScore=Math.min(28,matchedConcepts.reduce((sum,x)=>sum+Math.min(5,2.5+x.matched[0].length*.32),0));
    if(matchedConcepts.length)hits.push('立意与题眼：'+matchedConcepts.slice(0,2).map(c=>'“'+c.label+'”').join('、'));
    const pfields=[p.centralClaim,...(p.intentTags||[]),...(p.intentPriority?.primary||[]),...(p.transferUnits||[]).map(x=>x.suitableTasks),...(p.structures||[]).map(x=>x.tag)];
    const sourceWords=uniq(essenceWords(q.title+' '+q.extra));
    const coreWords=['坚持','热爱','成长','勇敢','改变','努力','成功','进步','失败','理解','传统','文化','生活','那个','一次','自己','我','一直','不仅','那一','需要','我们','必须','然后','如何','最终'];
    let semanticHit=0,semanticDetail=[];
    for(const queryWord of sourceWords){if(norm(queryWord).length<3||coreWords.includes(queryWord))continue;
      const max=pfields.map(x=>termSimilarity(queryWord,x)).reduce((a,b)=>Math.max(a,b),0);
      if(max>=.58){semanticHit+=max;semanticDetail.push(queryWord);}
    }
    intentScore+=Math.min(9,semanticHit*3.6);
    // Lexically distinctive phrases (e.g. “乡愁” versus generic “味道”) matter.
    const exactIdeaHits=uniq(q.conceptHits.flatMap(c=>c.matched)).filter(t=>norm(t).length>=2);
    const profileSemantic=norm(pfields.join(' '));
    const exactSpecificity=exactIdeaHits.reduce((sum,t)=>sum+(profileSemantic.includes(norm(t))?Math.min(5,norm(t).length*1.3):0),0);
    intentScore+=Math.min(11,exactSpecificity);
    const conceptPenalty=q.conceptHits.length>1&&matchedConcepts.length===0?3:0;
    intentScore=Math.max(0,intentScore-conceptPenalty);
    const namedHits=q.materialHits.filter(h=>h.essayId===essay.id);
    const directMaterials=[p.material?.main,...p.material?.related||[]].filter(Boolean);
    const qMaterialHits=directMaterials.filter(s=>norm(s).length>=2 && qtext.includes(norm(s)));
    const explicitNamed=uniq([...namedHits.map(h=>h.term),...qMaterialHits]);
    let materialScore=0;
    if(explicitNamed.length){materialScore+=Math.min(19,10+explicitNamed.length*3);hits.push('具体素材对应：'+explicitNamed.slice(0,2).join('、'));}
    const culinaryMain=/(粥|麦仁|月饼|腊肉|粽子|米香|面条|饺子|饭|菜|馍|糕|食物|火锅|桂花糕|春笋|糖画)/.test(p.material?.main||'');
    if((/味道|家乡的味|乡愁|故乡的味/.test(q.raw))&&culinaryMain){
      materialScore+=6;hits.push('以具体食物和味觉承载记忆');
      if(/乡愁|家乡|故乡/.test(q.raw)&&norm([p.centralClaim,...p.intentTags].join(' ')).match(/乡愁|故乡|家乡|离乡/))materialScore+=5;
    }
    if(qtext.includes('工具')&&p.matchFeatures?.hasVerifiedSkillMethodAdjustment&&/一样的.+不一样的我/.test(essay.title)){
      materialScore+=7;hits.push('同一工具的操作变化与人物成长相呼应');
    }
    if(q.title && norm(q.title).length>=4){
      const sim=termSimilarity(q.title,essay.title);
      if(sim>=.97){materialScore=Math.max(materialScore,24);hits.push('题目与现有篇名高度一致');}
      else if(sim>=.45){materialScore=Math.max(materialScore,Math.round(sim*15));}
    }
    // Hidden full-text frequency never directly determines rank.
    let themeScore=0;
    if(opts.manualTheme){themeScore=essay.primaryTheme===opts.manualTheme?10:-10;}
    else if(effectiveThemes.length){
      const direct=q.themeCandidates.find(x=>x.name===essay.primaryTheme);if(direct){
        themeScore=10*(direct.weight/Math.max(1,q.themeCandidates[0].weight));
        if(q.themeCandidates[0].weight>=2)hits.push('主题方向：'+essay.primaryTheme);
      } else themeScore=-3;
    }
    let reqScore=0;
    const yesCounts=cons.filter(c=>c.status==='yes').length;
    const matchedHard=cons.filter(c=>c.level==='hard'&&c.status==='yes').length;
    reqScore=Math.min(20,yesCounts*3.8 + matchedHard*3);
    if(yesCounts>0)hits.push('题目条件：'+cons.filter(c=>c.status==='yes').slice(0,2).map(c=>c.label).join('、'));
    const structures=(p.structures||[]).map(x=>x.tag);
    let structScore=0;
    if(conditions.some(c=>c.code==='dual_line')&&cons.some(c=>c.code==='dual_line'&&c.status==='yes'))structScore+=8;
    if(conditions.some(c=>c.code==='environment')&&cons.some(c=>c.code==='environment'&&c.status==='yes'))structScore+=5;
    if(conditions.some(c=>c.code==='central_object')&&cons.some(c=>c.code==='central_object'&&c.status==='yes'))structScore+=5;
    if(structScore===0&&q.conceptHits.some(c=>c.id==='dual') && structures.some(x=>/双线|今昔|对照/.test(x)))structScore=5;
    if(structScore===0&&q.conceptHits.some(c=>c.id==='method')&&row.profile.matchFeatures?.hasVerifiedSkillMethodAdjustment)structScore=3;
    let transferScore=0;
    const units=(p.transferUnits||[]);
    const bestUnits=units.map(unit=>{
      let s=0;const target=unit.suitableTasks+' '+unit.name+' '+unit.mechanism;
      for(const c of q.conceptHits){if(CONCEPTS.find(x=>x.id===c.id).aliases.some(term=>norm(term).length>=2&&norm(target).includes(norm(term))))s+=2.5;}
      const overlap=essenceWords(q.title).map(w=>termSimilarity(w,target)).reduce((a,b)=>Math.max(a,b),0);
      s+=overlap*4;
      return {unit,score:s};
    }).sort((a,b)=>b.score-a.score);
    if(bestUnits[0]?.score>0){transferScore=Math.min(12,bestUnits[0].score*1.6);if(bestUnits[0].score>=2)hits.push('可迁移：'+bestUnits[0].unit.name);}
    // Profile text and a few objective fields form a separate weak relevance signal.
    const recallScore=Math.min(11,materialScore*.15+matchedConcepts.length*1.1+semanticHit*1.7);
    // For open-ended negative-change prompts, a verified change trajectory is the main relevance signal.
    // Do not force the six themes to a single category and do not reward unknown implied outcomes.
    const changeCondition=cons.find(c=>c.code==='state_change');
    let transitionScore=0;
    if(q.titleStructure?.negativeChange){
      if(q.titleStructure.openEnding){
        if(changeCondition?.status==='yes'){
          transitionScore=13;
          hits.push('可供补题的变化方向：'+str(p.centralClaim).slice(0,66));
        }else if(changeCondition?.status==='partial') transitionScore=4;
      }else if(changeCondition?.status==='yes'){
        transitionScore=8;
        const target=q.titleStructure.changeTarget;
        const antonymSides={
          '胆怯':['胆怯','胆小','畏惧','害怕','退缩','不敢'],
          '害怕':['害怕','胆怯','恐惧','畏惧','退缩','不敢'],
          '浮躁':['浮躁','急躁','毛躁','心浮气躁','沉静','耐心'],
          '急躁':['急躁','毛躁','浮躁','焦躁','耐心','沉静'],
          '粗心':['粗心','马虎','不仔细','检查','细心'],
          '冲动':['冲动','莽撞','盲目','冲动行事','冷静'],
          '误解':['误解','抵触','叛逆','不理解','重新理解'],
          '自卑':['自卑','不自信','不敢','缺乏自信'],
          '逃避':['逃避','退缩','躲避','放弃','回避'],
          '懒惰':['懒惰','懒散','拖延','自律'],
        };
        const targetTerms=antonymSides[target]||[target];
        const profileText=norm([p.centralClaim,...(p.intentTags||[]),...(p.stages||[]).map(x=>x.summary)].join(' '));
        if(target.length>=2 && profileText.includes(target)){
          transitionScore+=13;
          hits.push('原先状态与题目相同：'+target);
        }else if(target.length>=2&&targetTerms.some(t=>profileText.includes(norm(t)))){
          transitionScore+=6;
          hits.push('相关的旧状态与改变方向：'+target);
        }
      }
    }
    // Specific encounter completions get graded by the *meaning* of the encounter, not
    // literal appearances of “遇见” in the essay. A named person must be central, not
    // merely mentioned once in an unrelated body paragraph.
    let encounterScore=0,encounterTargetMiss=false;
    if(q.titleStructure?.encounter&&!q.titleStructure.encounterOpen){
      const g=q.titleStructure.encounterGroup;
      const target=norm(q.titleStructure.encounterTarget);
      const relevant=norm([p.material?.main,...(p.material?.related||[]),p.centralClaim,...(p.intentTags||[]),...(p.stages||[]).map(x=>x.summary),...(p.transferUnits||[]).map(x=>x.name+' '+x.suitableTasks)].join(' '));
      const focused=norm([p.material?.main,...(p.material?.related||[]),p.centralClaim,p.title].join(' '));
      const expected=ENCOUNTER_PATHS.find(x=>x.id===g);
      if(expected&&essay.primaryTheme===expected.theme){encounterScore+=10;hits.push('补题方向：'+expected.label);}
      if(g==='childhood'){
        if(/童年|儿时|小时候|年幼|回忆|记忆|过去|外婆|奶奶/.test(relevant)&&['亲情体验','传统文化'].includes(essay.primaryTheme))encounterScore+=11;
      } else if(g==='self'){
        if((p.matchFeatures?.participantRoleCodes||[]).includes('self'))encounterScore+=5;
        if(cons.some(x=>x.code==='state_change'&&x.status==='yes'))encounterScore+=9;
        if(p.matchFeatures?.hasVerifiedSkillMethodAdjustment)encounterScore+=5;
      } else if(g==='kindness'){
        if(essay.primaryTheme==='凡人微光'&&/(善意|关怀|温暖|帮助|送|赠|鼓励|安慰|责任)/.test(relevant))encounterScore+=9;
      } else if(g==='culture'){
        if(essay.primaryTheme==='传统文化'&&/(了解|认识|体会|传承|体验|学习|理解|发现)/.test(relevant))encounterScore+=9;
      } else if(g==='literature'){
        if(essay.primaryTheme==='读书感悟'&&p.matchFeatures?.hasReadingThenLifeReflection)encounterScore+=9;
      } else if(g==='nature'){
        if(essay.primaryTheme==='托物言志'&&p.matchFeatures?.hasCentralObservedNatureObject)encounterScore+=9;
      }
      if(target.length>=2){
        if(focused.includes(target)){
          encounterScore+=23;hits.push('补题对象在原文中有明确核心内容：'+q.titleStructure.encounterTarget);
        }else if(g==='literature'&&ENCOUNTER_NAMES.some(name=>target===norm(name))){
          encounterTargetMiss=true;
        }else if(relevant.includes(target))encounterScore+=8;
        // A generic abstraction like “童年” can be related to several different essays.
      }
    }
    const rawScore=Math.round(Math.max(0,Math.min(100,intentScore+materialScore+themeScore+reqScore+structScore+transferScore+recallScore+transitionScore+encounterScore)));
    const explicitReq=cons.some(c=>c.level==='hard');
    // Hard constraints cannot be outweighed. Unknown mandatory facts never become "高度匹配".
    let level;
    if(failures.length)level=HARD_CAP;
    else if(unknown.length||partial.length)level='调整后可用';
    else if(rawScore>=32&&(matchedConcepts.length>=2||materialScore>=15||matchedHard>=2||matchedConcepts.length===1&&reqScore>=9))level='高度匹配';
    else if(rawScore>=20&&(matchedConcepts.length||materialScore>=8||yesCounts>=1))level='调整后可用';
    else level='仅作局部借鉴';
    // A specific task cue (e.g. “站上讲台”) cannot be outweighed by a generic state-change match.
    // A fully written negative-change prompt with multiple distinct concepts needs more than one
    // actual concept match or a strong direct material match before it can be '高度匹配'.
    if(q.titleStructure?.negativeChange&&!q.titleStructure.openEnding&&q.conceptHits.length>=2&&matchedConcepts.length<2&&materialScore<15&&level==='高度匹配')level='调整后可用';
    if(!explicitReq&&level==='高度匹配'&&rawScore<39)level='调整后可用';
    if(q.titleStructure?.incomplete&&level==='高度匹配')level='调整后可用'; // A blank cannot establish full-title fit.
    if(encounterTargetMiss)level='仅作局部借鉴'; // Mentioning another author does not meet “遇见苏轼”.
    else if(q.titleStructure?.encounter&&!q.titleStructure.encounterOpen && encounterScore>=18 && level==='仅作局部借鉴')
      level='调整后可用'; // Semantically grounded encounters are useful even without title-word overlap.
    // Use stage-verified / original-verbatim evidence only, never fabricate supporting quotes.
    const evidence=(p.evidence||[]).map(x=>({paragraphId:x.paragraphId,verbatim:x.verbatim,usedFor:x.usedFor}));
    const important=uniq([...matchedConcepts.flatMap(c=>c.matched),...explicitNamed]);
    const scored=evidence.map(x=>({e:x,score:Math.max(0,...important.map(t=>termSimilarity(t,x.verbatim)),...sourceWords.map(t=>termSimilarity(t,x.verbatim))) })).sort((a,b)=>b.score-a.score);
    const selected=scored.slice(0,2).map(x=>x.e);
    const explanation=hits.slice(0,4);
    if(!explanation.length)explanation.push('存在局部结构或主题参考价值，但尚未找到充分的整篇适配依据');
    const mismatch=failures.map(x=>x.label+'：'+x.reason);
    const cautions=partial.map(x=>x.label+'：'+x.reason).concat(unknown.map(x=>x.label+'：'+x.reason));
    const genuine=(!encounterTargetMiss)&&rawScore>=12&&(explicitNamed.length>0||matchedConcepts.length>0||themeScore>0||yesCounts>0||encounterScore>0||(q.titleStructure?.openEnding&&changeCondition?.status==='yes'));
    return {essayId:essay.id,title:essay.title,theme:essay.primaryTheme,score:rawScore,level,evidence:selected,reasons:explanation,mismatches:mismatch,cautions,conditions:cons,transfer:bestUnits[0]?.unit||null,verified:genuine,hardFailed:failures.length>0,hardUnknown:unknown.length>0,details:{intentScore,materialScore,themeScore,reqScore,structScore,transferScore,recallScore,transitionScore,encounterScore,intentMatches:matchedConcepts.map(x=>x.label),materialHits:explicitNamed}};
  }
  function create(corpus,profiles){
    const rows=makeRows(corpus,profiles);const byId=new Map(rows.map(r=>[r.essay.id,r]));
    const priority={'高度匹配':2,'调整后可用':1,'仅作局部借鉴':0};
    function normalRank(parsed,options={}){
      const list=rows.map(r=>scoreItem(parsed,r,options));
      const current=list.filter(x=>x.verified).sort((a,b)=>priority[b.level]-priority[a.level]||b.score-a.score||a.essayId.localeCompare(b.essayId));
      const max=options.maxResults||6;
      return {query:parsed.raw,results:current.slice(0,max),totalCandidates:current.length,all:current,levelCounts:current.reduce((m,x)=>(m[x.level]=(m[x.level]||0)+1,m),{}),unresolved:parsed.warnings};
    }
    function openDirections(parsed,options={}){
      if(!parsed.titleStructure?.encounterOpen)return [];
      return ENCOUNTER_PATHS.map(d=>{
        const example=parse(d.example,parsed.extra,corpus);
        const list=rows.filter(r=>r.essay.primaryTheme===d.theme)
          .map(row=>scoreItem(example,row,{...options,manualTheme:d.theme}))
          .filter(x=>x.verified&&!x.hardFailed)
          .sort((a,b)=>priority[b.level]-priority[a.level]||b.score-a.score);
        return {...d,candidates:list.slice(0,2).map(c=>({...c,level:'调整后可用'}))};
      });
    }
    function rank(parsed,options={}){
      const previous=normalized;
      normalized=new Map();
      try{return rankOnce(parsed,options)}finally{normalized=previous}
    }
    function rankOnce(parsed,options){
      if(parsed.titleStructure?.encounterOpen){
        const directions=openDirections(parsed,options);
        const seen=new Set(),all=[];
        for(const d of directions)for(const c of d.candidates)if(!seen.has(c.essayId)){
          seen.add(c.essayId);all.push({...c,reasons:['可探索的补题方向：'+d.example,...c.reasons.slice(0,3)]});
        }
        return {query:parsed.raw,results:all.slice(0,options.maxResults||6),totalCandidates:all.length,all,
          levelCounts:{'调整后可用':all.length},unresolved:parsed.warnings,directions,provisional:true};
      }
      return normalRank(parsed,options);
    }
    return {
      parse:(raw,extra='')=>parse(raw,extra,corpus),rank,openDirections,
      byId,themeCategories:[...THEMES],conceptDefinitions:CONCEPTS.map(({id,label})=>({id,label})),
      diagnostic:(parsed,id,options={})=>{const r=byId.get(id);return r?scoreItem(parsed,r,options):null;},
      version:'1.2-open-encounter'
    };
  }
  return {create,parse,labels,norm,CONDITIONS:CONDITIONS.map(({id,label})=>({id,label})),THEMES};
});

window.ESSAY_LEGACY_MATCHER=window.ESSAY_PROMPT_MATCHER;
