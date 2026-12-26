/* V1.2 · all prompt entry points and title refinements share the same checks. */
(function(W){
'use strict';
const corpus=W.ESSAY_CORPUS, profiles=W.ESSAY_PROFILES, evidence=W.ESSAY_TASK_EVIDENCE;
if(W.essayBoot?.misses.has('src/title_suggestions.js')||!W.ESSAY_SEARCH)return;
if(!corpus||!profiles||!W.ESSAY_TAXONOMY||!W.ESSAY_SYSTEM||!W.ESSAY_PROMPT_MATCHER||!W.ESSAY_TITLE_SUGGESTIONS)return;
const legacy=W.ESSAY_PROMPT_MATCHER.create(corpus,profiles,evidence);
const originalTips=W.ESSAY_TITLE_SUGGESTIONS.create({corpus,profiles,evidence,ideaData:W.ESSAY_TITLE_IDEAS,engine:legacy});
const items=W.ESSAY_SYSTEM.profiles, dictionary=W.ESSAY_TAXONOMY;
const entries=new Map(items.map(p=>[p.essay_id,p])), essays=new Map(corpus.essays.map(b=>[b.id,b]));
const ideas=dictionary.groups.flatMap(g=>g.items);
const compact=t=>String(t||'').normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,'');
const canonical=s=>s.normalize('NFKC').replace(/\s/g,'').replace(/妈妈|妈咪|老妈/g,'母亲').replace(/爸爸|老爸/g,'父亲').replace(/姥爷/g,'外公').replace(/姥姥/g,'外婆').replace(/祖母/g,'奶奶').replace(/祖父/g,'爷爷').replace(/先生/g,'老师').replace(/校运会/g,'运动会').replace(/骑单车|骑自行车/g,'骑车').replace(/单车/g,'自行车').replace(/好朋友|好友|好伙伴/g,'朋友').replace(/照应开头|首尾呼应/g,'首尾照应');
const words=s=>s.split(' ');
const unique=a=>Array.from(new Set(a.filter(Boolean)));
const domains=p=>[p.material.primary,...p.material.related];
// Topic names connect several scenes. They never supply a missing event in the prompt.
const shelves=W.ESSAY_GUIDE||[],topicMap=new Map();
for(const group of shelves){
 for(const word of [group.title,group.name])topicMap.set(canonical(word),group);
 for(const tag of group.topics)if(!tag.duplicate)for(const word of [tag.name,...tag.aliases])topicMap.set(canonical(word),tag)
}
const guideFor=t=>topicMap.get(canonical(compact(t)).replace(/^(?:我想写一篇关于|我想写|我想找|想找|想写|写一篇关于|关于)/,'').replace(/(?:的作文|的素材|的范文)$/,''));
const personGroup=words('母亲 父亲 奶奶 爷爷 外公 外婆 大伯 妹妹 弟弟 姐姐 哥哥 叔叔 阿姨 老师 班主任 教练 同桌 同学 朋友 邻居 陌生人 志愿者 医生 清洁工 交警 老人 司机 小孩 父母 亲人 长辈 亲情 家人 家庭');
const familyTerms=/亲人|亲情|长辈|家庭|家人|父母|母亲|父亲|爷爷|奶奶|外婆|外公|大伯|妹妹|哥哥|姐姐|弟弟/;
const role=(p,w)=>{
 const family=domains(p).includes('material-family'), people=canonical(p.material.people.join(' '));
 if(/^(亲人|家人|家庭|亲情|长辈)$/.test(w))return family&&(w!=='亲情'||familyTerms.test(people)||p.secondary_intents.some(i=>i.intent_id==='intent-connection-2'));
 if(w==='父母')return /父母|母亲|父亲/.test(people);
 if(/^(母亲|父亲|外婆|外公|爷爷|奶奶|大伯|哥哥|姐姐|弟弟|妹妹)$/.test(w))return p.event.terms.includes(w)||canonical(p.event.scene).includes(w);
 if(w==='陌生人')return has(p,'陌生');
 if(w==='同学')return /同学/.test(people)&&/同学/.test(p.narrative_focus+p.event.scene);
 if(w==='朋友')return /朋友/.test(people)&&/朋友/.test(p.narrative_focus+p.event.scene);
 return people.includes(w)||p.event.terms.includes(w);
};
const has=(p,k)=>p.task_anchors.some(v=>v.task===k);
const skillWords=words('跳高 跳远 短跑 跑步 马拉松 绘画 画画 素描 京剧 书法 剪纸 写春联 弹琴 练琴 二胡 古琴 钢琴 吉他 竹笛 演讲 朗诵 刺绣 布艺 国画 滑雪');
const keys=unique(items.flatMap(p=>p.event.terms).concat(skillWords,words('骑行 劳动 拔河 接力赛 乒乓球 游泳 书信 放风筝 下棋 象棋 围棋 烘焙 科技馆 博物馆 校车 公交车 图书馆 地铁 高铁 公园 宠物 羽毛球 篮球 足球 小提琴 打球 采摘 运动会 社团 开学典礼 校园艺术节 露营 登山 地震 乡村 暴雪 植树 植物园 敬老院 养老院 公益活动 包饺子 比赛 冠军 考级上台'))).filter(k=>!personGroup.includes(k)&&!words('失败 学习 鼓励 提醒 记录 劳动 礼物 观察 过程 分享 保护 音乐 舞台 压力 坚持 责任 善意 改变 生长 选择 阅读 回忆 失误 童年 传统文化 校园 家乡 故乡 乡愁 成长 见识 自信 独自 练习 回报 宣传 传播 聚会 比赛 雨中 再试 发现 青春 积累 亮光 祝福 等待 名字 春节 端午 中秋 声音 关怀 关爱 时间 方法 七年 初一 初二 初三 未赢 创新 开花 书信 生病').includes(k)).sort((a,b)=>b.length-a.length);
const generic=/成长|失败|感受|努力|自信|自强|一束光|坚持|改变|自我|体会|亲情|慢慢|那一刻|点亮|普通|时光|自己的|关爱|影响|最美|陪伴|相伴|美好|遇见|遇到|温暖|暖心|幸福|智慧|过程|结果|值得|青春|力量|心灵|惦念|突破|感激|感动|回忆|难忘|记忆|生活|不平凡|挫折|选择|勇敢|勇气|沉潜|闪光|深情|热爱|收获|体验|明白|理想|欣赏|珍惜|感恩|责任|担当|坚守|珍藏|发现|经历|学会|品味|我与|我和|那次|那一次|我终于|第一[次回]|这一次|那个|这样|小时候|家乡|故乡|滋味|带来|教会|话题|一件事|的故事|那些年|放学后|风雨|路上|一个人|真正|梦想|尝试|反思|背影|日子|不一样|遇见|留在|深处|解开|读懂|同伴|喜欢|总是|给了|要求|一篇|写出|写一|必须|限定|只能|只写|写作|自己|亲身|发生在|亲自|活动|具体|学校|初中|阶段|真实|抒发|描写|记叙文|记叙|故事|一段|一场|一次|一个|一位|一件|一个|一名|那年|那天|一起|终于|帮忙|之后|的事|有关|写下|面对|理解|支持|那场|时刻|时候|校园|平凡|印象|学问|四季|岁月|长大|我想|情感|比起|行为|场景|过程中|身边|结果|为题|来自|究竟|仍然|经过|得到|才能|关于|下的|只许|到了|最初|让我|写清|写人|学期|经历|真正|学年|今年|真情|生活中|参加|展示|说明|中心|素材|亲历|事件/g;
const titleNoise=/[这那我的和与个年去时了一有到在给也让中来只起小完到你之不很他她真里里初后吧写得后再曾能过就仍着最向使更好还而要感会成及让由啊呢]+/g;
const special=[
 [/(?:毫无准备|没有准备|没准备|临时|即兴|没有排练).{0,5}(?:发言|演讲|演出|表演|上台)|(?:演讲|表演).{0,5}即兴/,'现场即兴发挥',/即兴|临时上台/],
 [/(?:一次练习|练了?一次|一周|七天|一天|几天|一个星期|三天|一个晚上|两天).{0,6}(?:学会|掌握|练会|学好)/,'在指定的短时间内学会',/一天学会|一周学会|一次练会/],
 [/(?:跳过|跃过|越过|跨过|翻过|跳过了).{0,6}横杆|过杆成功|成功过杆/,'实际跳过横杆',/成功过杆|成功跳过横杆/],
 [/金奖|银奖|金牌|银牌|比赛.{0,3}(?:拿奖|获奖|领奖)|大赛.{0,3}(?:夺得|得奖)/,'明确的获奖结果',/金奖|银奖|金牌|银牌|拿奖|夺奖/],
 [/决赛|总决赛/,'参加决赛',/决赛/],
 [/(?:再一次|下次|下一次|第二次|后来).{0,3}考级.{0,5}(?:如愿|成功|过关|通过|考过)/,'再次考级并达成目标',/再次考级成功|第二次考级通过/],
 [/第[一1]次.{0,3}(?:登台|上台|演出).{0,5}(?:成功|获奖|夺冠)/,'首次登台就成功',/初次登台成功|第一次登台成功/],
 [/(?:画展|展览).{0,4}(?:落选|失败|失利)/,'确实参加展览并落选',/画展落选|展览失利/],
 [/(?:亲自|独自|亲手|我).{0,4}(?:烧制|烧成|烧出).{0,5}(?:陶|瓷)/,'本人完成烧制',/我亲自烧制|我烧成/],
 [/(?:学|学做|制作|动手|亲手|自己做|画了|学画).{0,4}糖画/,'本人学做糖画',/我学做糖画|我制作糖画/],
 [/(?:自己|独自|一个人|亲手|我).{0,3}包.{0,8}粽(?:子|香|叶)?/,'本人亲手包粽子',/我包粽|亲手包粽/],
 [/(?:开了?|经营|开办).{0,7}(?:店铺|饼店|商店|餐馆|作坊)|我.{0,5}开店/,'自己开店经营',/自己开店|我开店/],
 [/(?:我|亲自|亲眼).{0,8}(?:采菊|见过阿长|见到阿长|认识了阿长|遇到阿长|到南山)/,'本人的实地见闻',/我亲自采菊|我亲眼见到阿长/],
 [/(?:培育|亲手种|栽培|栽种|我种|自己养).{0,5}(?:花|盆栽|植物)/,'本人栽培的过程',/我种下|我亲手栽|我培育/],
 [/生长实验|发芽实验|发芽日期|观察实验|植物实验|实验记录|种子实验/,'实际做实验并记录',/实验记录|我做实验|记录发芽/],
 [/捡到|拾金|钱包|失物|归还财物/,'捡到或归还失物',/捡到|拾金|归还财物|钱包|失物招领/],
 [/义卖|募捐|筹款|捐款|义演/,'参加义卖或公益筹款',/义卖|义演|募捐|筹款|捐款/],
 [/和好(?!朋友|友|伙伴|的朋友)|重归于好|化解.{0,4}(?:矛盾|误会)|吵架|争吵|和解|闹别扭|重修旧好|冰释前嫌|道歉|矛盾.{0,4}化解/,'冲突与和解',/和好|道歉|和解|重归于好/],
 [/友谊|友情|同桌|同学之间|朋友之间/,'同伴之间的经历',/同桌|朋友之间|同学之间|同伴/],
 [/研学|夏令营|游学|旅行|社会实践旅行|春游|秋游/,'外出研学或旅行',/研学|旅行|游学|夏令营|春游|秋游/],
 [/停电|断电|停水|留灯|照明中断/,'停电或留灯的情节',/停电|断电|停水|留灯/],
 [/扶(?:起|着|了)|搀扶|摔倒|跌倒/,'摔倒与搀扶',/摔倒|扶起|搀扶/],
 [/拖延|磨蹭/,'克服拖延',/拖延|磨蹭/],
 [/独自(?:一人)?在家|一个人在家/,'独自在家',/独自在家|一个人在家/],
 [/诚实|诚信|说谎|撒谎|偷改|承认错误|勇于认错|勇敢认错/,'诚信或承认错误',/诚信|诚实|承认错误|说谎|撒谎|认错/],
 [/珍惜时间|争分夺秒|管理时间/,'珍惜时间的行动',/安排时间|节省时间|珍惜时间|时间管理/],
 [/夺冠|赢得.{0,8}冠军|(?:第[一1]名|一等奖)|获胜|拿冠军|得冠军|获得冠军/,'获胜的结果',/第一名|夺冠|冠军|一等奖/],
 [/合作|协作|分工|集体荣誉|班级做|为班|全班一起|我们班一起|班里做/,'集体协作或服务班级',/合作|一起策划|班级服务|班级做/],
 [/我(?:帮助|帮了|主动帮助|救了|援助|搀扶)|帮助了|帮扶|我为.{0,5}让座/,'我主动帮助别人',/我为|我也折|我从爷爷|我来帮|保护她/],
 [/学校里|校园里|发生在校园|校园生活|在学校|校内/,'校内发生的事',/校园|班会|课间|讲台|学校/],
 [/写景|景物描写为主/,'以景物为主体',/四季|苇荡|看藤|昙花/],
 [/现场互动|当面互动/,'有当面互动',/互动|对话|问价|撑伞|送来/],
 [/主动救|救命|营救|救出|救援|救了|救我|救人|获救|施救|救助/,'实际救助的过程',/救援|获救|施救/]
];
const noDirect=/没(?:有|能)|未|不强求|不要求|没有必要|不必/;
const skillTopic=/拿手好戏|我的特长|我的爱好|擅长的事|我的兴趣|一技之长/;
const broad=words('成长 坚持 反思 热爱 勇气 突破 学习 改变 自信 感动 亲情 责任 陪伴 发现 力量 经历 失败 挫折 挑战 过程 努力 主动 自我 成绩 课堂 爱好 学问 困难 温暖 美好 传统文化').concat(['初中阶段','第一人称','身体力行','人物','动作','心理','情节','细节','真实','一件小事','写一件事','要有','对比','合作','校园','艺术','不写','不要写','发生','个人','难忘','难关','劳动']);
const cleanReq=s=>s.replace(/(?:①|②|③|④|⑤|⑥|⑦|⑧|⑨|⑩)/g,'。').split(/[。；;\n]/).map(x=>x.replace(/^[\d.、()（）\s]+/,'').trim()).filter(x=>x&&!/不得套|不得抄|不得泄|不出现|真实的?.{0,4}(?:校名|人名|姓名)|不透露|泄露|书写|字迹|卷面|文体不限|字数.{0,6}[3-9]\d\d|表达真情|内容健康|内容积极|不要套|字以内的题|补充完整|不得出现/.test(x)).join('。');
function normalInput(raw,extra){
 raw=raw.trim().slice(0,6000);extra=(extra||'').trim().slice(0,1200);
 // Pull directives into the same field for pasted exam sheets and separate limits.
 let text=raw;
 const directive=raw.match(/^(?:请你?|请大家)?以\s*[《“"]([^》”"]+)[》”"]\s*为题(?:目)?[，,。]?\s*(?:写一篇(?:不少于\d+字的)?(?:作文|文章|记叙文))?[，,。]?\s*(?:写作)?要求[：:]\s*([\s\S]+)$/);
 if(directive&&!/补充完整|补全|横线/.test(raw)){
  text=directive[1];extra=[cleanReq(directive[2]),extra].filter(Boolean).join('。')
 }else if(raw.length<110&&!/材料|为话题|请以/.test(raw)){
  const m=raw.match(/^(.+?)[，,。\n]\s*((?:要求[:：]|必须|只写|只能|禁止|不写|不能写|不要写|限定|务必|不得写).+)$/s);
  if(m){text=m[1];extra=[m[2].replace(/^要求[:：]/,''),extra].filter(Boolean).join('。')}
 }
 return {text,extra,raw};
}
function inspect(q,raw,extra){
 const exact=items.find(p=>compact(p.title)===compact(raw)&&!extra);
 const material=q.promptType==='material';
 const {promptParts}=W.ESSAY_PROMPT_MATCHER;
 const t=canonical(q.title),body=promptParts(canonical(raw)).positive;
 const inline=cleanReq(raw.split(/(?:写作)?要求[:：]/).slice(1).join('。'));
 const req=canonical([extra,inline,...q.parts.required.filter(v=>/必须|只能|只写|不得写|限定|要写|禁止|不要写|不能写|不写/.test(v))].filter(Boolean).join('。'));
 const coreMatter=material?(body.match(/(?:请)?(?:围绕|主题是|以)[“"《]?([^。，,；;"”》]{2,20})(?:[”"》]|为主|写一篇|，|,)/)?.[1]||''):'';
 const text=canonical([material?coreMatter:t,req].join('。')).replace(/不强求[^，,。]*/g,'');
 const {excluded,positive:pos}=promptParts(text);
 const negs=unique(excluded.flatMap(x=>/^(?:母亲|父亲)(?:和|或)?(?:父亲|母亲)$/.test(x)?['父亲','母亲']:[x]));
 const clauses=[],seen=new Set();
 function need(label,test,kind='事件',signal=false){
  if(!seen.has(label)){clauses.push({label,test,kind,signal});seen.add(label)}
 }
 const fact=(p)=>p.event.scene+p.narrative_focus+p.event.terms.join(' ');
 const term=(p,k)=>p.event.terms.includes(k)||canonical(p.narrative_focus+p.event.scene).includes(k);
 const open=/任选|例如|可以是|比如|或者|也可以写/.test(pos);
 const guide=guideFor(t);
 const guided=guide&&/^(凡人微光|托物言志|读书感悟|祖孙亲情|生命的韧性|受挫后重新振作|花草给我的启发|手艺怎样传下去|发现传统之美|梦想与坚持|陌生人的善意|自然观察)$/.test(guide.name)||guide?.domain==='nature';
 if(guided&&!material&&!exact)need(guide.name,p=>guide.ids.includes(p.essay_id),'情节',true);
 if(!open)for(const k of ['陶师傅','甘草','药典','药柜','禾稻','二胡'])if(pos.includes(k))need('原文写到'+k,p=>essays.get(p.essay_id).body.includes(k),'情节');
 if(!open&&/凡人微光|平凡人的微光/.test(pos)&&!guided)need('身边普通人的具体言行',p=>guideFor('凡人微光').ids.includes(p.essay_id),'情节',true);
 if(!open&&/托物言志/.test(pos)&&!guided)need('借物表达自己的志向',p=>guideFor('托物言志').ids.includes(p.essay_id),'写法',true);
 const personalSetback=/(?:战胜|克服|走出).{0,4}(?:挫折|困难|困境|逆境|失败|低谷)|(?:我的|自己的|我所|我曾|亲身|亲历|一次|那次|这次|那回|一回|一场|那场|这场).{0,8}(?:受挫|挫折|失败|困境|低谷)|(?:挫折|困难|失败).{0,5}(?:让我|教会我|使我|以后我|后我)|我在.{0,4}(?:挫折|失败|困境)|(?:我|亲身|自己|一次|一回).{0,12}(?:战胜|克服|走出|面对|经历|遇到|经受|遭遇|跨过).{0,6}(?:挫折|困难|困境|失败|逆境|难关|低谷|挑战)|(?:我|亲身|自己).{0,8}(?:受挫|失败后|受挫后|挫折中|战胜困难)|(?:挫折|困难|失败).{0,6}(?:亲身经历|我怎样|我如何)/.test(pos);
 if(!open&&personalSetback){
  need('写出自己受挫和应对的经历',p=>p.responseToSetback===true&&(!/战胜|克服|解决|成功跨过/.test(pos)||p.tookAction),'情节',true)
 }
 const skipFamily=/母亲或父亲|父亲或母亲/.test(pos);
 for(const n of negs){
  // Anonymising a place or person's name does not exclude the underlying experience.
  if(/校名|人名|姓名|真实姓名|真实地名|真实信息|个人信息/.test(n)&&!/故事|题材|为主|作为素材/.test(n))continue;
  const omit=n.replace(/为主|为题|相关|有关|题材|经历|类|故事|的事|生活|素材/g,'');
  if(!omit)continue;
  need('不写'+omit,p=>{
   if(/亲情|家人|家庭|亲人/.test(n))return !domains(p).includes('material-family')&&!familyTerms.test(p.material.people.join(''));
   if(/艺术/.test(omit))return !skillWords.slice(4,21).some(k=>term(p,k));
   if(/校园|学校/.test(omit))return !domains(p).includes('material-school');
   if(/比赛/.test(omit))return !/参赛|比赛|赛场|考级/.test(fact(p));
   if(personGroup.includes(omit))return !role(p,omit)&&!canonical(essays.get(p.essay_id).body).includes(omit);
   return !canonical(fact(p)+essays.get(p.essay_id).body).includes(omit)
  },'禁写')
 }
 if(skipFamily)need('父母中的一位',p=>role(p,'父母'),'人物');
 if(!open){
  let names=pos.replace(/亲爱的同学|同学们|各位同学|亲爱的老师|尊敬的老师/g,'');
  for(const k of personGroup){
   if(!names.includes(k)||skipFamily&&/父亲|母亲/.test(k))continue;
   need(k,p=>role(p,k),'人物',true);
  }
 }
 let remain=pos.replace(/没(?:有|能)获胜|未获胜|没有赢|不要求获奖|不强求获奖/g,'');
 const matched=[];
 if(!open)for(const k of keys){
  if(!remain.includes(k))continue;
  if(k==='星星'&&/启明星/.test(pos))continue;
  if(k==='演讲'&&/演讲稿/.test(pos)&&!/演讲比赛/.test(pos))continue;
  const alt={弹琴:['练琴'],绘画:['画画'],骑行:['骑车'],琴声:['钢琴','古琴','二胡','吉他'],演讲:['演讲比赛'],爷爷:['外公'],跑步:['短跑'],传统乐器:['古琴','二胡','竹笛']};
  need(k,p=>[k,...(alt[k]||[])].some(v=>term(p,v)),'情节',true);
  matched.push(k);remain=remain.replaceAll(k,' ')
 }
 for(const [trigger,label,ev] of special){
  if(!trigger.test(pos)||label==='获胜的结果'&&noDirect.test(pos))continue;
  if(label==='实际跳过横杆'&&/(没有|没能|未能|没|不曾|未|没能成功)(?:跳过|跃过|越过|跨过|过杆)/.test(pos))continue;
  if(label==='明确的获奖结果'&&/(?:没有|没能|未|没有拿到|不要求|不必|没|不强求).{0,5}(?:获奖|金奖|金牌|银奖|拿奖|领奖)/.test(pos))continue;
  need(label,p=>ev.test(fact(p)), '事件');
 }
 if(/陌生人/.test(pos)&&/我(?:向|给|帮|为|主动|扶|搀|照顾|帮助|救)|帮(?:助)?了.{0,5}陌生人/.test(pos))need('出手帮助陌生人的是我',p=>/我为.*撑伞|我向.*赠|我给.*送/.test(p.event.scene),'行动人');
 if(/同学|同桌|朋友/.test(pos)&&/帮助|鼓励|陪伴|感动|照顾|关心|支持|和解|温暖|只写|只能/.test(pos))need('由同伴推动主要情节',p=>/同学|朋友|同桌/.test(p.event.scene+p.narrative_focus),'行动人');
 if(/学会|学着|我(?:第一次|亲手|亲自|自己|跟.+)?(?:做饭|炒菜|包粽子|剪纸)|我跟|亲手|我做了/.test(pos)){
  if(/骑车|骑行|自行车|做饭|炒菜|包粽子|剪纸|剪出|手艺|学会游泳/.test(pos))need('有本人动手学习的过程',p=>has(p,'学习')||/跟着外婆学|我静下|我一遍遍/.test(fact(p)),'行动人');
 }
 if(/我帮|我给|我为|教会|教我|帮我/.test(pos)&&/母亲|爷爷|奶奶|外婆/.test(pos)&&/回报|反哺|照顾|帮助|我为|我给|我帮/.test(pos))need('由我主动回馈长辈',p=>has(p,'回馈'),'行动人');
 if(/初一|初二|初三|七年级|八年级|九年级/.test(pos))for(const [pat,k] of [[/初一|七年级/,'初一'],[/初二|八年级/,'初二'],[/初三|九年级/,'初三']])if(pat.test(pos))need(k,p=>has(p,k),'时间');
 if(/晚上|夜里|夜晚/.test(pos)&&!open)need('明确发生在晚上',p=>/夜晚|夜里|晚上|夜幕|深夜|夜色|入夜|夜深|夜间|晚自习/.test(p.material.time+fact(p)+essays.get(p.essay_id).body),'时间');
 for(const period of ['暑假','寒假','周末','课间','春天','夏天','秋天','冬天','清晨','傍晚','中秋','春节','端午','去年','昨天','上学期','四季']){
  if(pos.includes(period)&&!open)need(period,p=>p.material.time.includes(period)||term(p,period)||essays.get(p.essay_id).body.includes(period),'时间')
 }
 if(/我.{0,3}第一次|第一次(?:学|独|上|坐|参加|乘)/.test(pos))need('第一次经历有依据',p=>/初学|初次|第一次|初遇|首次|从未/.test(fact(p)+p.material.time+essays.get(p.essay_id).body),'时间');
 const exemplar=skillTopic.test(pos);
 if(exemplar)need('练习自己擅长的本领',p=>domains(p).includes('material-interest')&&p.material.primary!=='material-family'&&skillWords.some(k=>term(p,k)),'事件',true);
 if(/写景散文|以写景为主/.test(body))need('以景物为主体',p=>/四季|苇荡|看藤|昙花/.test(fact(p)));
 if(/一天/.test(t)&&/我和.+的一天/.test(t)&&!/_/.test(t))need('从早到晚的经历',p=>/一天|晨曦至黄昏|清晨到晚上/.test(p.material.time),'时间');
 const genre=((pos+'。'+promptParts(q.parts.required.join('。')).positive).match(/读后感|观后感|倡议书|演讲稿|书信|一封信|议论文|说明文|写景散文|散文|记叙文|日记|发言稿|新闻稿|诗歌体/)||[])[0]||q.system.genre||(/记叙文/.test(body)?'记叙文':'');
 const short=/(?:写|完成|描写)(?:一段|一个)?.{0,7}片段|一段.{0,10}感想|(?:^|[^\d])(?:\d{2}|[12]\d\d)字|小作文/.test(body+extra);
 if(short)need('只写短文或片段',()=>false,'篇幅');
 if(genre&&/书信|一封信|日记|发言稿|新闻稿|说明文|议论文|倡议书|观后感|诗歌体/.test(genre))need('需要'+genre,()=>false,'文体');
 if(genre==='读后感')need('读后感',p=>term(p,'读后感'),'文体');
 if(genre==='记叙文')need('记叙文',p=>!term(p,'读后感'),'文体');
 if(genre==='演讲稿')need('有可改编的亲历场景',p=>matched.some(k=>term(p,k))&&domains(p).includes('material-school'),'文体');
 if(/诚实|诚信|承认错误|认错/.test(coreMatter))need('诚实或认错有具体行动',p=>/诚实|认错|诚信/.test(fact(p)));
 if(/保护|守护/.test(pos)&&/妹妹|亲人|弟弟|家人/.test(pos))need('主动保护亲人',p=>term(p,'保护'),'情节',true);
 if(/写景/.test(body)&&!open&&/校园|学校/.test(pos))need('以校园景色为主',p=>/校园景色|校园四季/.test(fact(p)));
 const widening=/小人物|普通劳动者|普通人/.test(t)?'portrait':/藏在_+里的爱/.test(t)?'love':/那一次,?我_+$/.test(t)?'time':/我和_+的一天/.test(t)?'day':/原来,?我也可以/.test(t)?'overcome':/眼中的春天/.test(t)?'spring':'';
 if(widening)need(({portrait:'有人物的具体言行',love:'藏在细节里的关爱',time:'发生在一次经历中',day:'当天发生的主要事件',overcome:'从退缩到尝试',spring:'观察春日景物'})[widening],p=>({
 portrait:has(p,'人物')&&has(p,'陌生'),love:domains(p).includes('material-family')&&p.material.objects.length>0,
 time:/一次集中|一个集中|单一核心|一次与/.test(p.material.scope),day:/一天|晨曦至黄昏|清晨到晚上/.test(p.material.time)&&p.material.people.length>1,
 overcome:/主动报名|独自滑|重新练|重返|主动|自信|谢绝/.test(fact(p)),spring:/春天|春日|早春|春笋|春季/.test(essays.get(p.essay_id).body)&&/观察|春笋/.test(fact(p))
 })[widening],'事件',true);
 const mode=/有什么.{0,8}写|没什么.{0,8}经历|不知道写|没.{0,2}素材|可以写什么|能写什么/.test(t)?'inspire':/怎么写|怎样写|写得好|如何写|写法|不俗套|互相照应|首尾照应|动作描写|写出细节/.test(t)?'craft':'match';
 if(mode!=='match')need('先学习写法或整理自己的经历',()=>false,'学习');
 return {guide:guided&&!material&&!exact?guide:null,exact,material,t,body,extra,req,pos,negs,coreMatter,widening,matched,clauses,need,fact,term,mode,genre,short,exemplar,open};
}


function protect(g,q){
 if(g.exact)return g;
 const {need,pos,matched}=g;
 // Do not treat illustrative material, optional examples or standard exam boilerplate as hard requirements.
 const hints=[...g.req.split(/[，,。；;]/).filter(s=>/(?:必须|只能|务必|只写|写自己|限定|写我|亲身参加|请写|要求写|需要写|写一次)/.test(s)&&!/不写|不得|不能写|不要|不出现|校名|真情|立意自定|补全|补充完整|字数|人名|正能量|题目补|为题|积极|明确中心|不得抄袭|真实感受/.test(s))];
 const specific=/目睹|那次|陪|带我|一起|我和|我与|送给|我给|帮我|独自|教我|我教|我学|我替|我家|我为|我做|我去|我在|第一次|我喜欢|我爱|学会|渡过|战胜|克服|我把|我的|我让|那场|我终于|教会|帮助|我帮|我想写|我想找|同学|外婆|爷爷|奶奶|母亲|父亲|比赛|登上|成功了|做了|第一次|制作|练习|那天|我想说|给我|我想对|他的|得到|尝试|一场|难忘的/;
 const shortTitle=!g.material&&q.promptType!=='choice'&&g.t.length<=48&&(!q.titleStructure.incomplete||/_/.test(g.t));
 const t=g.t.replace(/不要写|禁止写/,'');
 const topic=shortTitle&&specific.test(g.t)&&!g.exemplar&&!g.open&&!g.negs.length;
 if(!g.guide&&topic&&!q.titleStructure.incomplete&&!g.widening)hints.push(t);
 const recognized=unique([...matched,...personGroup,...broad,...keys.filter(k=>pos.includes(k)),...words('温暖 给我力量 对你说 启明星 改变了 变得 眼中 身影 闪光 成长 自己的光 阳光 你是 尝试 芬芳 味道 礼物 牵挂 美丽 花季 身边 我们 一直 初一 初二 初三 七年级 八年级 九年级 春风 风景 时光 细微处 启示 感受 勇敢 回忆 珍惜 父母 读书 成功 总有 分享 想念 滋味 陪着 支持 感谢 点亮 奋斗 压力 青春 经历的事 想对你说 我想对你说 失败 难关 事情 帮助 改正 做事 勇敢 勇气 信任 事情 机会 友谊 友情 和好 吵架 陌生人 普通人 反哺 懂得 认识 新收获 满是 收获 向上 长大 触动 成长中 温暖的 最好 成长中的 记忆 时间 那座山 这样的 原来 在一起 勇敢了 勇敢地 鼓励 试一试 向前 感恩 感悟 生活的美 最好 生活中的 变成 长辈 爱的 表扬 温柔 你真好 回馈 报名 苦难 反思 练琴 来说 人物 班级 高兴 照顾 明白 阅读经历 行动 过程 体验 真情实感 自己的感受 诗歌除外 心情 细节描写 细节刻画 具体 第一人称 结尾 开头 真实经历 题目 练习 静下心 静下心来 相遇 关怀 感情 每天 演讲 责任心 作文 我可以 自信 心声 发言 我的努力 独自 前进 教导 才能 做好 理解关怀 让座 晚上 夜里 夜晚')]).sort((a,b)=>b.length-a.length);
 g.unknown=[];
 for(let h of unique(hints)){
  if(/不强求|比如|例如|任选|可以写|不要求/.test(h))continue;
  let left=canonical(h).replace(/(?:不少于|不低于)?\d+字(?:以上|左右)?|___+|题目自拟|自拟题目|请以|只能写|必须写|务必写|写自己|只写|亲身经历|就这样|那一次|这一次|叙述者|说明原因|我真|没获胜|没有获胜|不要求|不强求|或者|一次|一件|写出|我想写|想写|想要写|亲身参加|支撑|发生在|以我为|真实的|同一次|我是|我也有|我终于|终于|最好的|我想对你说|触动心灵|我学会了|我也可以/g,' ');
  left=left.replace(/托物言志|凡人微光|我亲自|亲自|怎样|如何|克服了?|战胜了?|如何面对|怎样面对|如何克服|怎样克服|亲历/g,' ');
  for(const k of recognized)if(k.length>=2)left=left.replaceAll(k,' ');
  left=left.replace(generic,' ').replace(/[^\u4e00-\u9fff]+/g,' ').replace(titleNoise,' ');
  const rest=left.split(/\s+/).filter(v=>v.length>=2&&!/时候|次第|校内|自拟|怎么|要有|成长|至少|发生|关于|有过|三年|付出|记事|相处|前行|有关|变化|鼓励|命题|有人|身边|写法|详细|实际|影响|什么|样子|感想|描写|方法|写清|心理|成长|限制|完整|印象|调整|表现|新意|战胜|感情|才明白|真情|感到|如何|触动|学到|看见|明白|某种|收获|点亮|朋友|主动|真的|信心|感动/.test(v));
  for(const v of rest){
   if(v.length<2||g.unknown.includes(v))continue;
   g.unknown.push(v);
   need('核对“'+v+'”',p=>canonical(g.fact(p)).includes(v),'情节')
  }
 }
 // A concrete object/action with no supporting task is never verified by sentiment alone.
 for(const x of pos.matchAll(/(?:学习|我想学|我会|帮忙|比赛|参加|看见|遇见|喜欢|那个|温暖的|难忘的|美丽的|陪伴我的|那一场|我眼中的|在)([\u4e00-\u9fff]{2,9})(?:时|的时候|上|中|里|之后|给我|让我|带给|$)/g)){
  let word=x[1];
  if(g.open||g.material||matched.length||/生活|家庭|校园|成长|青春|亲情|妈妈|母亲|家人|时光|回忆|温暖|经历|改变|知识|自己|光芒|风景|热爱|身边|地方|挫折|责任|春风|阳光|你|眼中|熟悉|星星|陪伴|礼物|人|伙伴|时刻|一刻|记忆|故事|瞬间|感动|味道|光|心灵|努力|鼓励|生活|学问|当下|困境|话语|声音|爱|深情/.test(word))continue;
  if(q.titleStructure.incomplete||!g.t.includes(word))continue;
  need('写到“'+word+'”',p=>canonical(g.fact(p)).includes(word),'情节')
 }
 return g;
}
function parse(input,extra=''){
 const {text,raw,extra:more}=normalInput(input,extra);
 const q=legacy.parse(text,more);
 q.student=protect(inspect(q,raw,more),q);q.sourceText=raw;
 return q
}
const proof=(p,pid=p.event.ref)=>{
 const paragraph=essays.get(p.essay_id).paragraphs.find(v=>v.id===pid);
 const ss=paragraph.text.match(/[^。！？]+[。！？]?[”’]?/g)||[paragraph.text];
 const best=ss.map((s,i)=>[s,p.event.terms.reduce((n,k)=>n+(s.includes(k)?3:0),0)+(s.length>=14&&s.length<=90?2:0)+(s.includes('我')?1:0)-i*.01]).sort((a,b)=>b[1]-a[1])[0][0];
 return {paragraphId:pid,quote:best,verbatim:best}
};
const combined=new WeakMap(),titlesUsed=new WeakMap();
const states={A:'重点学习',B:'换个重点来写',C:'只学这一处',D:'不适合'};
function gradeLabel(r,grade){return {...r,grade,level:states[grade],hardFailed:grade==='D',verified:grade!=='D',hardUnknown:grade!=='A'}}
function formatList(all,q,opt,old={}){
 const rows=all.filter(r=>r.grade==='A'||r.grade==='B'),local=all.filter(r=>r.grade==='C');
 return {...old,all:rows,allScores:all,results:rows.slice(0,opt.maxResults||5),localReferences:local,gradeCounts:Object.fromEntries([...'ABCD'].map(k=>[k,all.filter(r=>r.grade===k).length])),directions:(old.directions||[]).filter(x=>x.candidates.some(r=>rows.some(z=>z.essayId===r.essayId))),totalCandidates:rows.length,provisional:q.titleStructure.incomplete};
}
function rank(q,opt={}){
 if(q.chosen){
  const prev=rank(q.parent,{...opt,maxResults:items.length});
  const fact=q.chosen.sourceId;
  // A completion is a refinement of the original. Keep every original condition, including constraints from a choice.
  return formatList(prev.allScores.map(r=>{
    const p=entries.get(r.essayId);
    if(!'AB'.includes(r.grade))return r;
    const conflict=q.student.clauses.filter(v=>!v.test(p));
    if(conflict.length)return gradeLabel({...r,reason:conflict.map(v=>v.label)},'D');
    if(r.essayId!==fact&&!q.student.clauses.some(v=>v.signal)&&!p.event.terms.some(k=>q.title.includes(k)))return gradeLabel(r,'D');
    return gradeLabel({...r,adjust:'用“'+q.title+'”检验这件事。'+r.adjust.replace('先定题名。',''),score:r.score+(r.essayId===fact?200:0)},'B')
  }).sort(sortGrade),q,opt)
 }
 let table=combined.get(q);
 if(!table){table=new Map();combined.set(q,table)}
 const key=[opt.direction||'',opt.intent||'',opt.maxResults||5].join('|');
 if(table.has(key))return table.get(key);
 const base=legacy.rank(q,opt),g=q.student,plain=g.exact;
 // A lesson heading can retrieve its own source as an adaptation only for a bare title.
 // Full prompts, constraints, generated completions and optional directions still use the regular checks.
 const lessonTitle=!plain&&!g.extra&&!g.req&&!g.material&&!q.chosen&&!opt.direction&&!opt.intent&&compact(q.sourceText)===compact(q.title)?compact(q.title):'';
 const scored=base.allScores.map(r=>{
  const id=r.essayId,p=entries.get(id),anchor=p.event;
  const same=plain?.essay_id===id;
  const angle=lessonTitle&&W.ESSAY_COURSE?.[id]?.angles.find(a=>a.kind===1&&compact(a.title)===lessonTitle);
  const wrong=g.clauses.filter(t=>!t.test(p)),ok=g.clauses.filter(t=>t.test(p));
  const blocked=wrong.length>0;
  const hits=ok.filter(t=>t.signal);
  const context=hits.length>0||r.topic||r.method&&q.system.methods.length&&p.actual_methods.some(x=>q.system.methods.includes(x.method_id));
  const intentOK=!opt.intent||[p.primary_intent,...p.secondary_intents].some(z=>z?.intent_id===opt.intent);
  const dirOK=!opt.direction||legacy.byId.get(id).tasks[opt.direction]?.status==='yes';
  const named=hits.some(t=>t.kind==='情节');
  const denied=wrong.some(t=>t.kind==='禁写');
  let grade=r.grade;
  const strong=named&&(!g.material||!!r.topic)&&(!r.reason.length||r.reason.every(s=>/核心素材|具体人物|题意条件|补充要求|未证实人物含|对象|特殊要求|亲手学习|读后感|尚无|核对|不明确/.test(s)));
  if(!intentOK||!dirOK||denied)grade='D';
  else if(same)grade=p.tentative||!p.primary_intent?'B':'A';
  else if(blocked){
   grade=context||r.grade!=='D'&&r.evidence.length?'C':'D';
   if(g.mode!=='match'&&g.mode!=='craft')grade='D'
  }else if(g.guide||g.exemplar||g.widening)grade='B';
  else if(strong&&grade!=='A')grade='B';
  else if(grade==='A'&&!r.topic&&!named)grade='B';
  if(!same&&!g.material&&grade==='A'&&(g.unknown?.length||g.exemplar||g.extra||!named&&!r.topic))grade='B';
  if(!same&&grade==='A'&&(!p.primary_intent||p.tentative))grade='B';
  if(!same&&grade==='B'&&g.t.includes('我想写')&&!context)grade='C';
  const linked=angle&&!denied&&intentOK&&dirOK&&wrong.every(t=>t.kind==='情节');
  if(linked)grade='B';
  const direct=proof(p,linked?angle.pid:p.event.ref),ef=[direct,...r.evidence].filter((v,i,a)=>a.findIndex(w=>w.paragraphId===v.paragraphId)===i);
  let focus=r.topic||ideas.find(z=>z.id===p.primary_intent?.intent_id)?.name||'这件事给你的启发';
  let adjust=grade==='B'?((r.adjust&&!/题名相同|人物含|核对题目|“校园事件”|围绕“.*?”收束|有明确的|原文主立意|缺少依据|素材|核对|“一次/.test(r.adjust))?r.adjust:'抓住“'+p.narrative_focus+'”里的转折，写清前后想法的变化，落到“'+focus+'”。'):'';
  if(g.exemplar&&grade==='B')adjust='先写遇到的一个难点，再放慢动作写怎样练习，最后让读者看出你熟练在哪里。';
  if(g.guide&&grade==='B')adjust=p.teaching?.tips||'围绕“'+g.guide.name+'”，选出这件事中最能表现主题的一处动作，换成自己的经历。';
  if(linked)adjust=angle.focus;
  const lesson=p.actual_methods[0];
  const score=(g.guide&&g.guide.ids.includes(id)?500-g.guide.ids.indexOf(id)*45:0)+r.score+(same?2000:linked?1000:0)+hits.length*6+(named?35:0)+(g.exemplar&&p.event.terms.some(v=>skillWords.includes(v))?20:0);
  return gradeLabel({...r,score,adjust,lessonLink:!!linked,evidence:ef.slice(0,3),reason:unique([...(linked?[]:wrong).map(v=>'缺少依据或不符合要求：'+v.label),...(grade==='C'?r.reason:[])]),basis:ok.map(x=>x.label),boundary:lesson.boundary||'保留原来的事实和结果，只借写法。',actual:anchor.scene,scene:anchor.ref,exact:same},grade)
 }).sort(sortGrade);
 const result=formatList(scored,q,opt,base);table.set(key,result);return result
}
function sortGrade(a,b){return Number(!!b.exact)-Number(!!a.exact)||Number(!!b.lessonLink)-Number(!!a.lessonLink)||a.grade.localeCompare(b.grade)||b.score-a.score||a.essayId.localeCompare(b.essayId)}
const verbs=['为热爱付出','坚持','重新站起来','调整方法','欣赏自己','迈出第一步','看重过程','换位思考','关心他人','信任','仔细观察','从生活中找答案','珍惜','承担责任','坚守原则','传承手艺'];
function suggest(q,r){
 if(!r||q.chosen||q.promptType==='choice'||!q.titleStructure.incomplete||!['A','B'].includes(r.grade))return [];
 const p=entries.get(r.essayId),s=p.event,material=q.promptType==='material'||q.promptType==='topic';
 const words=s.terms,idx=ideas.findIndex(k=>k.id===p.primary_intent?.intent_id);
 let fill='',topic=q.title.replace(/[,]/g,'，');
 const verb=verbs[idx];
 if(/学会了_*|我终于学会/.test(topic)){
  const skill=words.find(k=>['剪纸','吹笛','割稻','滑雪','画画','刺绣','写春联','素描'].includes(k));
  fill=has(p,'传播')?'欣赏手艺人的用心':skill||(/平静/.test(s.scene)?'静下心来':verb||'观察生活')
 }else if(/品尝_+的滋味/.test(topic))fill=words.find(k=>/春笋|米粥|月饼|麦仁|粽子/.test(k))||(/失败|失误|受挫|失败|没过杆/.test(s.scene)?'失败':idx===1?'坚持':idx===3?'改变':'探索');
 else if(/^难忘的_+/.test(topic))fill=s.seed.replace(/^.*?的/,'')||words[0];
 else if(/_+让我成长|_+改变了我/.test(topic))fill=words.find(w=>skillWords.includes(w))||s.seed;
 else if(/_+触动了我|^那_+，满是回忆/.test(topic))fill=s.seed;
 else if(/我和_+的一天/.test(topic))fill=p.material.people[1]||'';
 else if(/藏在_+里|_+里的爱|_+里的温暖/.test(topic))fill=words.includes('骑车')?'背影':p.material.objects[0]||s.seed;
 else if(/那一次，?我_+$/.test(topic))fill='懂得了'+(verb||'珍惜');
 const proposed=material?(/播种/.test(topic)?'播种希望的日子':s.seed):fill?topic.replace(/_+/,fill):'';
 const old=originalTips.suggest(q,r,{max:2});
 const attempts=unique([proposed,...old.map(t=>t.title)]);
 for(const title of attempts){
  if(!title||title===topic||/_|…/.test(title)||/母亲里|外婆里|大伯里|奶奶里|理解关怀|我真感谢你/.test(title))continue;
  const trusted=title===s.seed||title===proposed;
  if(!trusted&&/难忘|相遇|写进|有你|力量/.test(title)&&!words.some(w=>title.includes(w))&&!r.topic)continue;
  const token={sourceId:r.essayId,title,kind:material?'topic':'completion',evidence:r.evidence,reason:'结合“'+p.narrative_focus+'”来写，先想一件你亲历的事。'};
  const next=parse(title);
  next.chosen=token;next.parent=q;next.title=title;next.extra=q.extra;
  next.system={...next.system,intents:q.system.intents,domains:q.system.domains,form:'命题'};
  if(!next.student.clauses.every(c=>c.test(p)))continue;
  titlesUsed.set(token,next);return [token]
 }
 return []
}
function apply(q,tip){
 const next=titlesUsed.get(tip);
 if(!next||next.parent!==q)throw Error('请使用当前题目给出的建议');return next
}
W.STUDY={guideFor,shelves,parse,rank,apply,suggest,items,entries,essays,domains,dictionary,ideas,proof,canonical,search:W.ESSAY_SEARCH.create(corpus),version:'1.2'};
})(window);

