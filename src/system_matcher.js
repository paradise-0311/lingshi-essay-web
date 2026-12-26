/* Extend V2 with the curriculum. Test questions and grading matrices stay outside site/. */
(function(root){
'use strict';
const base=root.ESSAY_PROMPT_MATCHER, tax=root.ESSAY_TAXONOMY;
if(!tax)return;
const defs=tax.groups.flatMap(g=>g.items), ids=defs.map(d=>d.id);
const intentWords=[
 /热爱|梦想|理想|追梦|志向|向往|兴趣/,/坚持|沉潜|积累|持之以恒|恒心|有恒|持则|锲而不舍|磨砺|长期主义|日复一日|努力|奋斗|全力以赴/,
 /挫折|困难|难关|困境|受挫|逆境|重新站|失败|低谷|韧性|坚韧|困境|风雨之后|向上生长|希望|不甘|不服输|淡定/,
 /反思|改变|改正|调整|纠正|浮躁|静下心|沉稳|淡定|不一样的我|我不再/,
 /自我|自信|自己的光|接纳|超越|独特的我|自身价值|为自己|平凡的我|自己的价值/,
 /勇气|行动|尝试|勇敢|出发|迈出|未知|突破|选择|敢于|走出|走进|探索/,
 /成败|结果|输赢|过程|没有获胜|遗憾|收获/,/理解|体谅|换位|共情|读懂|误会|误解|懂你|懂得|懂了/,
 /陪伴|家庭生活|相伴|亲情|感恩|感激|关怀|关爱|温暖|反哺|回馈|母爱|父爱|深情|一缕春风|孝亲|情义|善意|善心|善良|感动|牵挂|惦念|记忆|幸福|真好/,
 /支持|信任|鼓励|表扬|启明星|给我力量|指引|成长中的阳光|影响了我|点亮|前行的力量|帮助/,
 /发现|观察|看见|细微|细节里|忽略|不普通|慢下来|风景|原来/,/体验|学问|领悟|认识|智慧|启示|感悟|懂得|学会|见识|滋味|品味|道理|收获|探索/,
 /美好|珍惜|珍藏|珍贵|美丽|难忘|回忆|风物|故乡|乡愁|趣味|美景|清欢|时光|绽放|欣赏|芬芳|里的美/,
 /担当|责任|尽职|奉献|平凡的英雄|挺身|回报社会/,/坚守|规则|原则|底线|守信|诚信|守望|匠心/,/传承|延续|弘扬|非遗|创新|传播文化|传统文化/
];
const domains=[/亲情|家庭|家人|父母|妈妈|母亲|爸爸|父亲|奶奶|外婆|爷爷|长辈|反哺|家里的/,/校园|学校|班级|课间|同学|运动会|操场|课堂|考试/,/兴趣|爱好|特长|乐器|练习|比赛|绘画|弹琴|舞台|艺术/,/阅读经历|读书|书中|阅读一本|一本书|名著|诗集|古诗|诗词|阅读感悟|读后感/,/社会|陌生|街头|志愿|公共|劳动者|普通人|平凡人/,/文化|民俗|节日|非遗|传统|技艺|工艺|风物|手艺|家乡/];
const methodWords=[/审题定向/,/立意建构|提炼中心/,/结构搭建|时间顺序|小标题|倒叙/,/细节刻画|细节描写|动作描写|描写细节/,/选材加工|详略/,/立意升格|升华|深化主题/,/谋篇布局|线索|照应|双线|伏笔/,/文采提升|比喻|拟人|排比/];
const slot=/_+|﹏+|□+|…+|\.{3,}|—{3,}|\(\s*\)/gu;
const norm=s=>String(s||'').normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,'');
const distinct=xs=>[...new Set(xs.filter(Boolean))];
const intersection=(a,b)=>a.filter(x=>b.includes(x));
const level={A:'直接适用',B:'调整后适用',C:'局部借鉴',D:'不适用'};
const compact=s=>s.normalize('NFKC').replace(/[ \t]+/g,' ');
function repair(raw){
 let s=compact(raw);
 s=s.replace(/围绕[“"]([^”"]+)[”"]这一主题/, '以“$1”为话题');
 s=s.replace(/(?:请(?:你)?(?:以|将|把)|题目[:：]\s*)\s*[《“"]([^》”"\n]{1,88})[》”"](?=\s*(?:为|作为)?(?:题|横线|补|写))/g,(whole,t)=>{
   let title=t.replace(/^(被|藏在|品尝) +(?=点亮|里|的滋味)/,'$1____').replace(/\s/g,'').replace(slot,'____');
   if(/^(触动心灵的|这件事真让我|我懂得了|发现)$/.test(title)&&/补|横线/.test(s))title+='____';
   return '请以“'+title+'”'+(/请(?:将|把)/.test(whole)?'为题。':'');
 });
 s=s.replace(/(?:^|\n)题目[:：]\s*([^“《"\n]{1,64})(?=\n|$)/,'\n请以“$1”为题。');
 if(s.length<70&&!/[“"《\n]/.test(s))s=s.replace(/^(被|藏在|品尝) +(?=点亮|里|的滋味)/,'$1____').replace(/让\s+我/g,'让我').replace(slot,'____');
 return s;
}
// Separate prohibitions before extracting teaching cues. Keep the full prompt for display.
function promptParts(raw){
 const excluded=[];
 const positive=String(raw||'').replace(/(?:不强求|不要求|不必写|不需要写)[^，,。；;！？\n]*/g,' ')
  .replace(/(?:禁止|不许|不可以|不可|不得|不准|不想|不能|不允许|不要|避免|不)(?:出现|涉及|描写|以|写|用|选|讲)(?:到|关于)?([^。；;，,！？\n]+?)(?=(?:而要写|而是写|但要写|改为写)|[。；;，,！？\n]|$)/g,
    (_,s)=>{excluded.push(...s.split(/、|或者|或是/).map(x=>x.trim()).filter(Boolean));return ' '});
 return {positive,excluded};
}
function interpret(q){
 const material=q.promptType==='material', title=material?'':promptParts(q.title).positive;
 const raw=promptParts(q.raw).positive;
 const text=(material?raw.split(/写作要求|要求[:：]/)[0]:title)+' '+promptParts(q.extra).positive;
 let intents=[],hints=text.replace(/\s/g,'');
 const set=(n,clue)=>{if(!intents.some(x=>x.id===ids[n-1]))intents.push({id:ids[n-1],name:defs[n-1].name,clue,why:defs[n-1].core_question})};
 if(material){
  // Prefer repeated, explanatory or concluding propositions over names and examples.
  const centers=[
   [/无声的关怀|无言的爱|安静的行动|行动非说教/,[9,8]],
   [/长期主义|锲而不舍|持之以恒|有恒|坚持不懈|日积月累/,[2]],
   [/勇敢(?:出发|行动)|探索.{0,6}未知|迈出第一步|踏上未知/,[6]],
   [/反思和奋发|遇到挫折|向上生长|不畏惧困境|以坚韧成长|走出低谷|困境中/,[3,4]],
   [/平常.{0,14}点滴|平凡.{0,8}美好|生活的美好/,[11,13,10]],
   [/感动无处不在|深度触动|心灵以巨大冲击/,[9,8,13,10]]
  ];
  for(const [re,ns] of centers){const match=hints.match(re);if(match){ns.forEach(n=>set(n,match[0]));break}}
 }
 if(!intents.length)intentWords.forEach((re,i)=>{const m=hints.match(re);if(m)set(i+1,m[0])});
 if(!intents.length&&/成长|青春|改变了我|蜕变|进步|长大/.test(hints))for(const n of [4,5,6,3,2])set(n,'成长经历');
 if(!intents.length&&/这样的人|闪光如你|身影|最.+的人|那个.+人|遇见你|我真_+你/.test(hints))for(const n of [9,10,14,8])set(n,'人物的言行与影响');
 if(!intents.length){
  const open=[
    [/相遇|遇见|邂逅|偶遇/,[10,3,11,9]], [/礼物|就在身边|故事|生活在|那座山|辜负|成为光/,[10,9,13]],
    [/味道|滋味|芬芳/,[13,9]], [/值得|那一瞬|真让我|我真|写成诗|回望/,[13,9,5,3]],
    [/^路$|少年|青春|征程/,[2,6,1]], [/播种/,[2,9]], [/声音/,[10,13,9]]
  ].find(([r])=>r.test(hints));
  if(open)for(const n of open[1])set(n,hints.match(open[0])[0]);
 }
 if(material&&/前行的力量/.test(hints))for(const n of [3,12,8])set(n,'获得前行力量的经历');
 if(/智慧|学问/.test(title)){
  if(/解决问题|做事|办法/.test(raw))set(4,'从解决问题的方法理解道理');
  if(/话语|一言一行/.test(raw))set(10,'话语带来的启发');
  if(/草木|一棵树|一丛花|自然/.test(raw))set(11,'由观察自然发现道理');
 }
 if(/走进_+/.test(title))for(const n of [11,12,13,9,6])set(n,'走进一种生活或体验');
 if(/走出_+/.test(title))for(const n of [3,4,5,6])set(n,'走出困境或旧有的自我');
 const task=[title,q.extra,...q.parts.required].join('；').replace(/\s/g,'');
 const instruction=material&&q.raw.length<100?q.raw:'';
 const required=[task,instruction,...(q.raw.match(/(?:请联系你初中阶段|七年级这一年|这一学年你在初二|初三这一年|进入初中已经|中学的新校园)/g)||[])].join('；');
 const subject=promptParts(required).positive;
 const d=domains.flatMap((r,i)=>r.test(subject)?[tax.materials[i].id]:[]);
 const methods=methodWords.flatMap((r,i)=>r.test(subject)?[tax.methods[i].id]:[]);
 const tests=[];
 function need(label,test,cue=label){tests.push({label,test,cue})}
 const has=(x,s)=>x.anchors.has(s);
 for(const [re,k] of [[/初一|七年级/,'初一'],[/初二|八年级/,'初二'],[/初三|九年级/,'初三']])if(re.test(subject))need(k+'的真实经历',x=>has(x,k),k);
 if(/初中阶段|初中三年|初中生活|进入初中已经|中学的新校园/.test(subject))need('明确初中阶段',x=>/初中|初[一二三]|[七八九]年级/.test(x.b.body),'初中');
 if(/(?:低谷|迷茫|困惑)/.test(q.raw)&&!/也许|例如/.test(q.raw)&&/相遇|不期而遇/.test(title))need('困惑时遇到转机',x=>has(x,'转机'),'转机');
 if(/压力考验|面对.*压力/.test(q.raw)&&/相伴/.test(title))need('陪伴带来前行的力量',x=>has(x,'支撑'),'支撑');
 if(/淡定|临危不乱|沉着应对/.test(subject))need('面对压力或波折时的心态调整',x=>has(x,'再试')||has(x,'久练')||has(x,'未赢')||/沉着|从容|焦虑|平复|平静下来|冷静下来|调整心态|沉下心|沉住气|静下心/.test(x.b.body+x.p.reason));
 if(material&&/反思和奋发|向上生长|以坚韧成长/.test(hints))need('确有逆境和应对行动',x=>has(x,'再试')||has(x,'未赢')||/受挫|失败|失利|挣扎|遇阻|退缩|失分|困难|受阻|挫折|逆境|畏惧|暴雨|风雨过后/.test(x.p.reason+x.c.centralClaim+x.b.summary));
 if(/借力|寻找.*支点/.test(subject))need('借助支点',x=>/支点|借力/.test(x.b.body+x.p.reason));
 if(/今昔对照|今昔变化/.test(subject)&&/匠人|手工艺|手艺/.test(subject))need('手艺今昔对照',x=>has(x,'重访'),'重访');
 if(/改变方法|新方法|方法调整|调整方法/.test(subject))need('具体方法调整',x=>x.c.matchFeatures.hasVerifiedSkillMethodAdjustment||x.p.primary_intent?.intent_id===ids[3]&&/检查|纠正|调整/.test(x.p.reason));
 if(/误解到发现|从误会到理解/.test(subject))need('前后态度变化',x=>/抗拒|嫌|烦|误解|误会|埋怨|不耐烦|不理解/.test(x.b.body+x.p.reason)&&[x.p.primary_intent,...x.p.secondary_intents].some(z=>z?.intent_id===ids[7]));
 if(/长辈|家人|亲人|亲情/.test(subject))need('家人或长辈',x=>x.domains.includes('material-family'));
 if(/(?:安静的行动|行动非说教|无声的关怀)/.test(subject))need('有无言的照料',x=>/无声|沉默|默默|悄悄|无言|什么也没说/.test(x.p.reason+x.c.centralClaim+x.b.body)&&x.domains.includes('material-family')&&[ids[8],ids[7]].includes(x.p.primary_intent?.intent_id));
 if(/(?:我生病|生病时|住院|病房)/.test(subject))need('病中相处',x=>/病房|住院|卧病|病榻/.test(x.b.body));
 if(/稻穗|禾稻|牵牛花|芦苇|蒲公英|昙花|青苔|茑萝|银杏|艾草/.test(subject)){const obj=subject.match(/稻穗|禾稻|牵牛花|芦苇|蒲公英|昙花|青苔|茑萝|银杏|艾草/)[0];need(obj,x=>x.b.body.includes(obj))}
 if(/重读|重温旧书/.test(subject))need('重读同一作品',x=>x.domains.includes('material-reading')&&/重读|再读|两次阅读|再次读/.test(x.p.reason+x.p.narrative_focus+x.b.summary));
 if(/多年|数年/.test(subject))need('跨越多年',x=>/多年|数年|\d+年|[三四五六七八九十]年|小时候|儿时|童年|几年/.test(x.p.material.time+x.b.body));
 if(/诗集/.test(subject))need('诗词阅读',x=>/词选|诗集|诗句|词人/.test(x.b.body)&&x.domains.includes('material-reading'));
 if(/一幅作品|一幅画/.test(subject))need('围绕画作',x=>/图画|画作|水墨|画梅|绘画|素描|扇面/.test(x.p.narrative_focus+x.b.summary));
 if(/叮咛|提醒/.test(subject))need('有具体提醒',x=>/叮咛|叮嘱|叮嘱|劝诫|提醒|低头看清/.test(x.b.body));
 if(/(?:通过|用)一个字|一字劝诫/.test(subject))need('一个字带来的影响',x=>/“.”字/.test(x.b.body));
 if(/传播传统|拍摄记录|公众互动|公开展示/.test(subject))need('本人展示或传播',x=>has(x,'传播'),'传播');
 if(/四季变化|四季观察/.test(subject))need('完整四季',x=>/四季/.test(x.p.material.time));
 if(/初一|七年级/.test(subject)&&/新收获|新体验|初体验/.test(subject))need('入学后的新收获',x=>x.p.task_anchors.some(a=>a.task==='初一'&&a.evidence.some(v=>/班会|发言|结识|认识|适应|明白|懂得|收获|同学/.test(x.row.paragraphs.get(v.paragraph_id)))));
 if(/走出校园参与社会实践/.test(q.raw))need('校外亲身实践',x=>has(x,'劳动')||has(x,'传播')||x.yes('social_practice'));
 if(/成为光/.test(subject))need('主动把关怀传给他人',x=>has(x,'回馈')||x.yes('giving'));
 if(/声音|声响/.test(subject)&&/自然|大自然/.test(subject))need('自然声音',x=>x.p.task_anchors.some(a=>a.task==='声音'&&a.evidence.some(e=>/雨打|风声|鸟鸣|虫鸣/.test(e.quote))));
 if(/反哺|回馈|孝敬|回报(?:亲人|父母|母亲|长辈)|角色互换|接过了那束光/.test(subject))need('晚辈有实际回馈动作',x=>has(x,'回馈'),'回馈');
 if(/这样的人|那个.*人|一位.{0,3}人|你是我最.*人|闪光如你|那身影|写人/.test(subject))need('人物言行可展开',x=>has(x,'人物')||x.yes('person_portrait'),'人物');
 if(/陌生人|素不相识/.test(subject))need('与陌生人的相遇',x=>has(x,'陌生'),'陌生');
 if(/声音|声响|歌声|琴声|叮咛|回响/.test(subject))need('声音影响情节或贯穿记忆',x=>has(x,'声音'),'声音');
 if(/课堂|上课/.test(subject))need('课堂场景',x=>/课堂|上课|课上|语文课|画室/.test(x.b.body));
 if(/校园|校内|学校里|操场上|课间|班级活动/.test(subject))need('校园事件',x=>has(x,'校园')||/校园|班会|同学|操场|课间/.test(x.b.body),'校园');
 if(/获得冠军|夺冠|拿下第一|最终获胜|必须获奖|(?:最后|拿了|取得|获得|拿到).{0,4}第一名|获得一等奖/.test(subject))need('有明确获胜结果',x=>/冠军|第一名|夺冠/.test(subject)?/(?:获得|拿下|拿到)了?(?:冠军|第一名)/.test(x.b.body):/获得了?一等奖|得了一等奖|获得了?冠军|得到了.{0,10}最高票数/.test(x.b.body),'获胜');
 if(/没有获胜|未(?:获胜|赢)|没能获奖/.test(subject))need('明确未胜',x=>has(x,'未赢'),'未赢');
 if(/(?:社团|班级|班里|伙伴|同学).{0,12}(?:组织|举办|策划|合作|合办|一起办|共同完成)|团队合作/.test(subject))need('有明确的组织或协作经历',x=>x.yes('school_group')||/一起组织|共同策划|齐心协力|分工合作/.test(x.b.body));
 if(/生病时|感冒时/.test(subject))need('病中发生的事',x=>/生病|病房|发烧|头晕|感冒|生了病|病榻/.test(x.b.body));
 if(/救了我|救我|救人|救下|救出|救助|营救|获救|救援|主动.{0,6}救(?:助|援)|救命|事故中救/.test(subject))need('对本人实施救助',x=>x.yes('rescue'));
 if(/组织.{0,12}(公益|推广|志愿)/.test(subject))need('本人组织活动',x=>/我.{0,4}(组织|发起).{0,8}(公益|推广|志愿)/.test(x.b.body));
 if(/亲手.{0,5}(制作|实践|剪纸)|自己动手/.test(subject)&&!/不会亲手/.test(subject))need('本人动手实践',x=>!!x.c.matchFeatures.hasHandsOnCultureLearningWithReflection||has(x,'学习'));
 if(/(?:必须|需要|要求|我|自己).{0,4}(?:劳动|参加劳动)/.test(subject))need('亲自劳动',x=>has(x,'劳动')||x.yes('hands_on_work'),'劳动');
 for(const k of ['寒假','暑假','春节','端午','中秋','课间','运动会','毕业前','今年','去年','周末','昨天','今天','上学期','下学期','清晨','雨中','雨天','秋天','春天','冬天','夏天'])if(subject.includes(k)&&(!/春天|秋天|冬天|夏天/.test(k)||/发生在|必须|限定/.test(subject)))need(k,x=>x.b.body.includes(k)||x.p.material.time.includes(k)||(/^雨/.test(k)&&/雨/.test(x.p.material.time+x.p.narrative_focus)));
 for(const group of ['母亲|妈妈','父亲|爸爸','外公|姥爷','外婆|姥姥','奶奶','爷爷','妹妹','哥哥','老师|先生','教练','朋友|伙伴','同桌','班主任','邻居','姐姐','弟弟','同学','叔叔','阿姨','医生','清洁工','志愿者']){
  const re=new RegExp(group);
  if(re.test(subject)&&!/亲友|或是|或者|可以是|任选|父亲或母亲|父母|亲爱的同学|同学们/.test(subject))need('人物含'+group.split('|')[0],x=>re.test(x.p.material.people.join(''))||re.test(x.p.narrative_focus));
 }
 for(const k of ['跳高','短跑','滑雪','篮球','足球','游泳','跑步','乒乓球','拔河','接力赛','长跑','马拉松','羽毛球','自行车','实心球','乐器','古琴','钢琴','吉他','二胡','竹笛','京剧','剪纸','书法','素描','糖画','国画','演讲比赛','朗诵','合唱','写信','博物馆','图书馆','公交车','志愿服务','支教','植树','种树','旅行','旅行社','社区','医院','古街','做饭','炒菜','读后感','家乡','故乡']){
  if(!subject.includes(k)||/任选|可以写|也可以|例如/.test(subject))continue;
  const synonyms={跳高:'横杆|跳高',短跑:'跑道|短跑',跑步:'晨跑|跑道|跑步',乐器:'二胡|古琴|竹笛|吉他|钢琴',医院:'病房|医院',家乡:'家乡|故乡|老家',故乡:'家乡|故乡|老家',国画:'水墨|国画',读后感:'读后感|有感',书法:'书法|练字',做饭:'做饭|煮粥|炒菜'};
  need(k,x=>new RegExp(synonyms[k]||k).test([x.b.title,x.b.primaryKeyword,x.p.narrative_focus,x.p.material.objects,x.c.centralClaim,x.b.summary,k==='古街'?x.b.body:''].join(' ')));
 }
 for(const [pat,re] of [[/家庭|亲情/,/家庭/],[/读书|阅读/,/阅读/],[/比赛/,/比赛|参赛|考级|运动会/],[/校园/,/校园/],[/母亲|妈妈/,/母亲|妈妈/],[/父亲|爸爸/,/父亲|爸爸/]]){
  if(task.split(/[。；，,;]/).some(s=>/不写|不可写|不能写|禁止|不得写|不能涉及|不要写|不允许|没有/.test(s)&&pat.test(s)))need('排除'+pat.source.split('|')[0],x=>!re.test(x.labels+x.b.summary+x.b.title));
 }
 const genre=(subject.match(/演讲稿|书信|一封信|日记|诗歌体|议论文|倡议书|说明文|发言稿|新闻稿|读后感|记叙文|散文/)||[])[0]||'';
 for(const exclusion of promptParts(q.extra).excluded){
   if(/姓名|人名|校名|真实地名|个人信息/.test(exclusion))continue;
   const token=exclusion.replace(/的事|经历|题材|类$/g,'');
   if(token.length>1)need('排除'+token,x=>!x.b.body.includes(token)&&!x.b.title.includes(token));
 }
 // Explicit extra requirements must be verified even when the title already matches.
 for(const clause of q.extra.split(/[，,。；;、\n]/)){
  const stated=clause.match(/(?:必须|只能|限定|务必|一定要)(.+)/)?.[1];
  if(!stated||/不写|不得|不要|不能/.test(stated))continue;
  const fact=stated.replace(/^(?:是|在|要写|写出|写|围绕|发生在|写到|有|出现|关于)+/,'').replace(/(亲身|真实|发生|亲历|具体|一次|一件|一名|一位|亲自|经过|经历|故事|的事|这个|自己|我们|的|我|了|\s)/g,'');
  if(fact.length<2||/^\d+字|真情实感|内容健康|文体不限|题目补充|题目自拟/.test(fact))continue;
  const known=/初[一二三中]|[七八九]年级|陌生人|亲人|爷爷|爸爸|妈妈|母亲|父亲|奶奶|长辈|老师|校园|学校|课堂|班级|同学|课间|实际|参与|参加|劳动|反哺|回馈|团队合作|伙伴|夺冠|最终获胜|第一名|获奖|冠军|跳高|比赛|运动会|合作|读后感|记叙文|演讲稿|书信|细节描写|写人|亲手|制作|实践|动作描写|细节刻画|心理描写|第一人称|帮助|支持|挫折|改变|成长|场景|体现|完成|时代|阶段|发生过|回报|坚持|组织|阅读|生活|互助|给|和|与|学|做|去|在/g;
  const rest=fact.replace(/校内|校园里|学校里|以后/g,'').replace(known,'').replace(/^(?:骑|打|弹|吹|踢|写|画)(?=..)/,'');
  if(rest.length<2||presentWord(rest)||tests.some(t=>t.label===fact||t.label===rest))continue;
  need('补充要求「'+rest+'」',x=>x.b.body.includes(rest)||x.p.narrative_focus.includes(rest));
  function presentWord(v){return [...domains,...intentWords,...methodWords].some(r=>r.exec(v)?.[0]===v)}
 }
 if(/课间/.test(subject))need('课间的具体活动',x=>/课间.{0,20}(?:活动|练习|踢|打|玩|跑|学|找到我|音乐教室)/.test(x.b.body)&&!/课间不/.test(x.b.body));
 
 const form=q.promptType==='material'?'材料':q.promptType==='topic'?'话题':q.titleStructure.incomplete?'半命题':'命题';
 return {form,intents,domains:d,methods,tests,genre,task:promptParts(task).positive,material,eyes:distinct([...intents.map(x=>x.clue),...tests.map(x=>x.cue),...q.conditions.map(c=>c.label)]),short:/不少于(?:[1-9]\d|1\d\d)字/.test(raw)};
}
function create(corpus,profiles,evidence){
 const old=base.create(corpus,profiles,evidence);
 const dir=new Map(root.ESSAY_SYSTEM.profiles.map(p=>[p.essay_id,p]));
 const rows=corpus.essays.map(b=>{
  const p=dir.get(b.id), row=old.byId.get(b.id), c=row.profile;
  const anchors=new Map(p.task_anchors.map(v=>[v.task,v.evidence]));
  const domains=[p.material.primary,...p.material.related];
  return {b,p,c,anchors,domains,row,labels:tax.materials.filter(m=>domains.includes(m.id)).map(m=>m.name).join(' '),yes:k=>row.tasks[k]?.status==='yes'&&row.tasks[k]?.scope!=='background'};
 });
 function parse(input,extra=''){
  const raw=input.trim().slice(0,6000),s=repair(raw);
  const q=old.parse(s,extra);
  q.raw=raw;
  if(/^(?:材料(?:作文)?[:：]|阅读下面材料)/.test(s)&&q.promptType==='title'&&!/为题|题目[:：]/.test(s)){
   q.promptType='material';q.title='自选角度／自拟题目';q.titleStructure.incomplete=true;
  }
  if(/这样的人让\s*我/.test(q.title)&&!q.conditions.some(c=>c.code==='person_portrait'))q.conditions.push({code:'person_portrait',label:'用人物言行写出我的感受',source:'题名',level:'hard',rawCue:'这样的人'});
  q.system=interpret(q);return q;
 }
 const normalizeEvidence=v=>({paragraphId:v.paragraphId||v.paragraph_id,verbatim:v.verbatim||v.quote,quote:v.quote||v.verbatim});
 function assess(q,x,sys,options){
  const {b,p,c,domains,yes,anchors}=x;
  const r=old.diagnostic(q,b.id,options);
  const wanted=sys.intents.map(t=>t.id),id=p.primary_intent?.intent_id;
  const primary=wanted.includes(id),secondary=p.secondary_intents.find(v=>wanted.includes(v.intent_id)),migration=p.migration_intents.find(v=>wanted.includes(v.intent_id));
  const relevant=primary?p.primary_intent:secondary||migration,move=!!migration&&!primary&&!secondary;
  const topic=relevant?defs.find(d=>d.id===relevant.intent_id).name:'';
  const linked=intersection(domains,sys.domains),method=p.actual_methods.find(m=>sys.methods.includes(m.method_id));
  const exact=norm(q.title)===norm(b.title);
  const missing=sys.tests.filter(t=>!t.test(x)),present=sys.tests.filter(t=>t.test(x));
  const matched=r.conditions.filter(t=>t.status==='yes'),unresolved=r.conditions.filter(t=>t.status!=='yes');
  const blocker=unresolved.filter(t=>{
   const k=t.code;
   if(k==='seasonal_object')return !/四季/.test(p.material.time);
   if(k==='need_method'&&/提醒|改掉|检查/.test(sys.task)&&id===ids[3])return false;
   if(k==='interact')return !anchors.has('陌生');
   if(k==='central_object')return !p.material.objects.length||!/(线索|对照|呼应|物件|对比|双线|象征)/.test(c.structures.map(v=>v.tag).join(''));
   if(k==='reading_choice')return !(domains.includes('material-reading')&&/选择|决定|勇气/.test(p.reason+c.centralClaim));
   if(k==='no_hands_on_culture')return !anchors.has('传播')||!/我不会/.test(b.body);
   if(k==='junior_one')return !anchors.has('初一');
   if(k==='return_care')return !anchors.has('回馈');
   if(k==='stranger')return !anchors.has('陌生');
   if(k==='sound')return !anchors.has('声音')&&/声音|歌声|琴声/.test(sys.task);
   if(k==='person_portrait'&&/参与劳动|参加.*劳动/.test(sys.task)&&anchors.has('劳动'))return false;
   if(k==='person_portrait')return !anchors.has('人物')&&/人|身影|劳动者/.test(sys.task);
   if(k==='no_win')return !anchors.has('未赢');
   if(k==='family')return !domains.includes('material-family');
   if(k==='reading')return !domains.includes('material-reading');
   if(k==='must_win')return !present.some(v=>v.cue==='获胜');
   if(k==='hands_on_work')return !anchors.has('劳动');
   if(k==='hands_on_culture')return !anchors.has('学习')&&!c.matchFeatures.hasHandsOnCultureLearningWithReflection;
   if(k.startsWith('object:'))return !present.some(t=>t.label.includes(k.slice(7)))&&!p.material.people.join('').includes(k.slice(7));
   if(k.startsWith('exclude:'))return t.status==='no';
   if(k.startsWith('unresolved:')&&/不要透露|隐私|个人.*信息/.test(t.rawCue))return false;
   if(k.startsWith('unresolved:'))return !sys.tests.length&&k!=='unresolved:suggested_title_focus';
   if(t.status==='no')return true;
   return /^(?:change_target:|experience_scope:|genre:|active_attempt|first_encounter|social_practice|one_day|traditional_instrument|school_group|rescue|kind_help|book_only|unexpected|new_experience|direct_experience|childhood_experience|nature_object|nature_sowing|sowing|seasonal_object|reading_life|post_action|reading_choice|central_object|no_hands_on_culture|need_method|culture_promotion|interact|local_culture|place_connection|self_value)/.test(k);
  });
  const speechScene=present.find(t=>!t.label.startsWith('排除')&&t.label.length>=2&&b.paragraphs.some(v=>v.text.includes(t.label)&&/我/.test(v.text))&&p.narrative_focus.includes(t.label));
  const speech=sys.genre==='演讲稿'&&!missing.length&&speechScene&&domains.includes('material-school');
  if(speech)for(let i=blocker.length-1;i>=0;i--)if(blocker[i].code==='genre:演讲稿'||blocker[i].code==='object:'+speechScene.label)blocker.splice(i,1);
  const genreMismatch=sys.short||(!speech&&(sys.genre&&(!/记叙文|散文|读后感/.test(sys.genre)||sys.genre==='读后感'&&!/读后感|有感/.test(b.title+b.genre)||sys.genre==='记叙文'&&/有感/.test(b.title))));
  const specific=present.filter(t=>!t.label.startsWith('排除'));
  const oldBasis=r.verified&&!r.bodyWordOnly&&(!r.lexicalOnly||r.directSourceFocus);
  const direct=matched.some(v=>!['first_person','direct_experience','one_event','junior_one'].includes(v.code));
  const unit=c.transferUnits.find(u=>sys.intents.some(h=>u.suitableTasks.includes(h.clue)));
  const adviceLesson=/学问/.test(q.title)&&/一言一行|与人相处|劝勉|沟通|鼓励|表扬/.test(q.raw)&&anchors.has('劝勉');
  const address=/我真_+你/.test(q.title)&&p.material.people.length>1&&['gratitude','admiration','remembrance','support','person_portrait'].some(yes);
  const practice=move&&migration.intent_id===ids[1]&&anchors.has('久练');
  const anchorsUsed=[...(adviceLesson?anchors.get('劝勉'):[]),...(practice?anchors.get('久练'):[]),...specific.flatMap(t=>anchors.get(t.cue)||[])];
  const relevantFacts=matched.flatMap(t=>t.evidence||[]);
  const allEvidence=[...anchorsUsed,...relevantFacts,...(relevant?.evidence||[]),...r.evidence,...p.evidence].map(normalizeEvidence);
  const proof=allEvidence.filter((e,i,a)=>e.quote&&x.row.paragraphs.get(e.paragraphId)?.includes(e.quote)&&a.findIndex(y=>y.paragraphId===e.paragraphId)===i).slice(0,3);
  const conflict=missing.length||blocker.length||genreMismatch;
  const direction=options.direction||options.manualDirection;
  let signal=address||adviceLesson||speech||exact||oldBasis||direct||relevant||method||specific.length;
  if(sys.material&&wanted.length)signal=!!relevant||specific.length&&direct||specific.length&&!missing.length&&/劳动|拍摄|长辈/.test(sys.task);
  if(sys.material&&!wanted.length&&!specific.length&&!direct&&!method)signal=false;
  if(/反哺|回馈/.test(sys.task))signal=anchors.has('回馈');
  if(/声音|歌声|琴声/.test(sys.task))signal=anchors.has('声音');
  if(/这样的人|那身影|闪光如你/.test(sys.task))signal=anchors.has('人物')||yes('person_portrait');
  if(sys.methods.length&&!method)signal=false;
  if(direction&&!yes(direction))signal=false;
  if(options.intent&&!([id,...p.secondary_intents.map(v=>v.intent_id)].includes(options.intent)))signal=false;
  const strong=address||adviceLesson||practice||speech||exact||primary||secondary||direct||specific.length||method;
  const qualified=signal&&!conflict&&strong&&(!sys.material||wanted.length||specific.length||direct);
  let grade='D';
  if(qualified){
   const canDirect=!adviceLesson&&(exact||primary&&(!r.lexicalOnly||direct||namedIntent(q.title))||direct&&!wanted.length&&r.verified&&!r.lexicalOnly);
   grade=canDirect&&!move&&!q.titleStructure.incomplete&&!unresolved.length&&!q.unsupportedRequirements.length&&!p.tentative&&!q.titleSuggestion?'A':'B';
  }else if(signal&&(oldBasis||direct||relevant||method||r.bodyWordOnly||specific.length)&&proof.length&&(!conflict||!missing.length||missing.length<=1&&(direct||primary||specific.length)))grade='C';
  if(!proof.length)grade='D';
  if(grade==='A'&&(q.extra&&unresolved.length||q.conditions.some(t=>t.code==='place_connection')||sys.tests.some(t=>/初[一二三]/.test(t.cue))&&/初一|初二/.test(p.material.time)&&/初一.*初二/.test(p.material.time)))grade='B';
  if(grade==='C'&&missing.length&&!specific.length&&!method)grade='D';
  if(grade==='C'&&sys.tests.some(t=>t.cue==='回馈'||t.cue==='陌生')&&!anchors.has('陌生')&&!anchors.has('回馈'))grade='D';
  if(grade==='C'&&missing.length&&!direct&&!specific.length)grade='D';
  if(grade==='C'&&genreMismatch&&!sys.short&&!specific.length)grade='D';
  if(grade==='C'&&/课间/.test(sys.task)&&!b.body.includes('课间'))grade='D';
  if(speech&&grade!=='D'&&!conflict)grade='B';
  const reason=distinct([...(missing.map(t=>'未证实'+t.label)),...blocker.map(t=>t.label+'缺少依据'),genreMismatch?'原文与指定文体或篇幅不符':'']);
  const via=primary?'原文主立意':secondary?'辅助立意':move?'可迁移方向':'';
  const basis=distinct([address?'有可直接倾诉的对象和具体言行':'',adviceLesson?'劝勉的话改变了当事人的认识':'',practice?'有逐周练习的事实':'',exact?'题名相同':'',topic?via+' · '+topic:'',...specific.map(v=>v.label),...matched.map(v=>v.label),method?.method_name,unit?.name]);
  const detail=method||p.actual_methods[0];
  const adjust=address?'让“你”指向'+p.material.people[1]+'，详写“'+p.narrative_focus+'”中的言行，再用第二人称说清自己的感受。':adviceLesson?'详写第'+proof[0]?.paragraphId.slice(1)+'段中劝勉的措辞，比较说话前后的心情和行动，点出话语为何能让人听进去。':speech?'提取“'+p.narrative_focus+'”中与“'+speechScene.label+'”相关的亲历片段。改写成演讲稿时，先向同学问好，说明这段经历的意义，再提出具体倡议。':move?migration.structure_change:sys.tests.some(t=>t.cue==='声音')?'以声音为线索，详写第'+proof[0]?.paragraphId.slice(1)+'段听到的声音，再对照听前与听后的心情。':
    sys.tests.some(t=>t.cue==='回馈')?'略写长辈怎样付出，详写第'+proof[0]?.paragraphId.slice(1)+'段中晚辈主动回应的动作和感受。':
    (q.titleStructure.incomplete?'先定题名。':'')+(sys.tests.some(t=>/初[一二三]/.test(t.cue))?'只取年级有据的片段，勿挪用其他学年的结果。':'')+'详写'+p.narrative_focus+'，'+(secondary&&!primary?'将结尾落在“'+secondary.reason+'”。':topic?'让读者从中看出“'+topic+'”。':'围绕“'+(basis[0]||q.title)+'”收束，删减旁枝。');
  const preferred=(primary?46:secondary?30:move?11:0)+(primary&&wanted[0]===id&&/学问|智慧/.test(q.title)?17:0);
  const focusBonus=(/相遇/.test(sys.task)&&yes('first_encounter')?22:0)+(/相遇/.test(sys.task)&&/相遇|偶遇|遇见|路遇|等候|碰见|闯入/.test(p.narrative_focus+b.summary)?30:0)+(/安静的行动|行动非说教/.test(sys.task)&&/无声|沉默/.test(c.centralClaim)?52:0)+(/声音|歌声|琴声/.test(sys.task)&&/声音|长歌|琴声|歌声|旋律|叮咛|音乐|音色/.test(c.structures[0].tag+p.reason+p.narrative_focus)?32:0)+(/味道|芬芳/.test(sys.task)&&yes('taste_literal')?45:0)+(/相遇|遇见/.test(sys.task)&&yes('unexpected')?18:0)+(/礼物/.test(sys.task)&&/礼物|赠送|送给/.test(b.body)?30:0)+(/相伴/.test(sys.task)&&yes('positive_influence')?22:0);
  const score=Math.round(focusBonus+(exact?180:0)+Math.min(72,r.score)*.64+preferred+linked.length*11+(method?14:0)+(unit?6:0)+specific.length*11+(r.verified?10:0)+(direct?6:0)-(unresolved.length*3)+(p.primary_intent?3:0)+(q.titleSuggestion?.sourceId===b.id?90:0));
  if(grade==='C'&&missing.some(t=>/救助|明确获胜/.test(t.label))&&!specific.length)grade='D';
  return {...r,grade,level:level[grade],score,topic,via,basis,method:detail.method_name,reason,adjust:grade==='B'?adjust:'',boundary:detail.boundary,
   evidence:proof,reasons:distinct([adviceLesson?'题干允许从人际相处入手。'+p.reason:'',relevant?.reason,...matched.map(t=>t.reason),p.reason]).slice(0,3),hardFailed:grade==='D',hardUnknown:grade!=='A',mismatches:grade==='D'?reason:[],verified:grade!=='D',transfer:unit||c.transferUnits[0],originalLevel:r.level};
 }
 function namedIntent(s){return defs.some(v=>s.includes(v.name))}
 function rank(q,opt={}){
  const sys=interpret(q);
  if(q.fromPrompt){
   const prior=interpret(q.fromPrompt);
   sys.tests=[...new Map([...prior.tests,...sys.tests].map(v=>[v.label,v])).values()];
   sys.domains=distinct([...prior.domains,...sys.domains]);sys.genre=prior.genre||sys.genre;
   sys.intents=[...new Map([...prior.intents,...sys.intents].map(v=>[v.id,v])).values()];
   sys.task=prior.task+'；'+sys.task;sys.short=prior.short||sys.short;
  }
  q.system=sys;
  const allScores=rows.map(x=>assess(q,x,sys,opt)).sort((a,b)=>a.grade.localeCompare(b.grade)||b.score-a.score||a.essayId.localeCompare(b.essayId));
  const all=allScores.filter(x=>'AB'.includes(x.grade)),localReferences=allScores.filter(x=>x.grade==='C');
  const gradeCounts=Object.fromEntries([...'ABCD'].map(g=>[g,allScores.filter(r=>r.grade===g).length]));
  const directions=q.directionCodes.map(id=>({id,label:old.conceptDefinitions.find(t=>t.id===id)?.label,candidates:all.filter(r=>old.byId.get(r.essayId).tasks[id]?.status==='yes').slice(0,2)})).filter(d=>d.label&&d.candidates.length);
  return {all,results:all.slice(0,opt.maxResults||5),localReferences,gradeCounts,totalCandidates:all.length,directions,allScores,provisional:q.titleStructure.incomplete,teacherReviewed:false};
 }
 return {...old,version:'3.0-draft',parse,rank,openDirections:q=>rank(q).directions,diagnostic:(q,id,opt={})=>{const x=rows.find(v=>v.b.id===id);return x&&assess(q,x,interpret(q),opt)}};
}
root.ESSAY_PROMPT_MATCHER={...base,create,promptParts,version:'3.0-draft'};
})(window);
