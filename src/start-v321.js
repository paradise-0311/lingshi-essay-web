window.essayBoot.put("ui",function(){
'use strict';
if(!document.getElementById('workspace')){
 const style=document.createElement('style');
 style.textContent="*{box-sizing:border-box}\n\n[hidden]{display:none!important}\n.hidden{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\nbody{margin:0;color:var(--body);background:var(--paper);font:16px/1.76 var(--font);overflow-wrap:anywhere}\n:focus-visible{outline:3px solid #a66718;outline-offset:3px}\n[tabindex=\"-1\"]:focus{outline:none}\na,button,summary{color:var(--green);cursor:pointer;text-decoration:none;touch-action:manipulation}\nbutton,input,textarea,select{font:inherit;color:inherit}\nbutton{color:var(--green);font-size:15px;min-height:var(--control);line-height:1.5;border:none;background:none;padding:7px 6px}\nbutton:hover,summary:hover{color:#893c20}\ninput,select,textarea{border:1px solid var(--field);border-radius:var(--radius);min-width:0;background:var(--page);width:100%;padding:10px 13px;font-size:16px;line-height:1.7}\ntextarea{display:block;resize:vertical}\ntextarea::placeholder,input::placeholder{color:var(--note);opacity:1}\n.go{border-radius:var(--radius);background:var(--green);padding:11px 22px;color:#fff;font-weight:bold}\n.go:hover{color:white;background:#104c3d}\np,blockquote,h1,h2,h3{margin:0}\nh1,h2,h3,.title,blockquote,.brand,#full p,.citation{font-family:var(--book);color:var(--ink);line-height:1.5}\nh1{font-size:clamp(29px,3vw,38px);letter-spacing:.03em;margin-bottom:20px}\nh2{font-size:24px}h3{font-size:20px}\np{margin:8px 0}\n.muted{color:var(--note);font-size:14px}\n.raw{white-space:pre-wrap}\n.wrap{width:min(1080px,91%);margin:auto}\nheader{border-bottom:1px solid var(--trim)}\n.head,.brand,nav,.tools,.sectionTitle,.examples,.choices,.chips,.actions,.cardHead,.entryActions,footer,.lesson,.bar,.choice,.searchline{display:flex;align-items:center}\n.head,.sectionTitle,footer,.cardHead,.bar{justify-content:space-between}\n.head{min-height:86px;gap:12px}\n.brand{gap:13px;font-size:22px;letter-spacing:.1em;font-weight:bold;line-height:1.25}\n.brand small{display:block;font:12px/1.5 var(--font);letter-spacing:.1em;margin-top:3px;color:var(--note)}\nnav{gap:clamp(12px,2.3vw,36px)}\nnav button{position:relative;color:var(--body);font-size:16px;min-height:54px}\nnav button[aria-pressed=true]{font-weight:bold;color:var(--green)}\nnav button[aria-pressed=true]:after{position:absolute;content:\"\";height:3px;background:var(--green);border-radius:3px;bottom:0;left:20%;right:20%}\nmain.wrap{padding:44px 0 26px}\n:is(#ask,#expressForm){background:white;border:1px solid #b8c9bf;border-radius:var(--panel);padding:16px 19px}\n:is(#ask,#expressForm):focus-within{border-color:var(--green);outline:2px solid var(--green);outline-offset:2px}\n:is(#ask,#expressForm) textarea{border:none;padding:5px;outline:none;font-size:17px}\n#limits{background:var(--paper);padding:10px 12px;border-radius:var(--radius);margin:8px 0}\n#limits label{font-size:14px;color:var(--note)}\n#limits textarea{font-size:16px;margin-top:6px}\n.tools{gap:12px;border-top:1px solid #e4e9e3;padding-top:13px;margin-top:9px}\n#submit,#expressForm .go{margin-left:auto}\n.examples{margin-top:13px;gap:8px 15px;flex-wrap:wrap}\n.examples span{font-size:14px;color:var(--note)}\n.examples button{padding:5px 0;font-size:14px}\n.examples button:hover,.link:hover{text-decoration:underline;text-underline-offset:5px}\n.brief>strong{font-size:16px;letter-spacing:0;color:var(--green)}\nblockquote{font-size:21px;line-height:1.8;margin:13px 0 3px}\n.sectionTitle{margin:30px 0 12px;gap:8px;flex-wrap:wrap}\n.sectionTitle .muted{margin:0}\nfooter{font-size:13px;color:var(--note);border-top:1px solid var(--trim);padding-top:14px;margin-top:42px}\nfooter button{font-size:14px}\n#results,#find,#notes{max-width:828px;margin:auto}\n#results>h1{margin:15px 0 18px}\n.brief,.exercise{background:var(--pale);padding:21px 25px;border-radius:12px;margin:16px 0}\n.brief>p{font-size:17px}\n.brief>p.muted{font-size:15px}\n.brief h2,.brief h3{margin:10px 0}\n.brief details{border-color:#cbd8ce}\n.actions,.choices,.chips,.entryActions,.lesson{gap:6px 15px;flex-wrap:wrap}\n.choices,.chips{gap:8px;margin:10px 0}\n.actions{margin:7px 0}\n.label{font:500 14px/1.5 var(--font);border-radius:5px;display:inline-block;background:var(--tint);color:#3a534d;padding:3px 8px}\n.label.green{color:var(--green);background:var(--pale)}\n.entry{border-top:1px solid var(--trim);padding:20px 0 11px}\n.cardHead{gap:8px}\n.cardHead .label,.lesson .label{flex-shrink:0}\n.title{font-size:23px;text-align:left;font-weight:bold;padding:0}\n.entry p{margin:5px 0}\n.lesson{font-size:15px;align-items:flex-start;gap:8px}\n.lesson span:last-child{flex:1;min-width:170px}\n.entryActions{margin-top:7px}\n.entryActions details{border:none}\n.entryActions details[open]{flex:0 0 100%}\ndetails{border-top:1px solid var(--trim);padding:0}\nsummary{font-size:15px;padding:10px 0;min-height:44px}\ndetails[open] summary{font-weight:bold}\ndetails[open]{padding-bottom:10px}\n.suggest{display:block;padding:6px 12px;background:#edece0;color:#725127;border-radius:6px;margin-top:10px;text-align:left}\n.more,#load{display:block;margin:16px auto;width:100%;background:var(--tint);border-radius:var(--radius)}\n.local{margin-top:20px}\n.clip{padding:15px 0}\n.clip blockquote{font-size:18px;padding-block:12px;border-block:1px solid var(--line)}\n.end{margin:20px 0}\n.opt{padding:7px 13px;border-radius:var(--radius);border:1px solid transparent}\n.blue .opt{color:var(--blue)}.purple .opt{color:var(--violet)}\n.opt:hover{border-color:#8ba998}\n.opt[aria-pressed=true]{background:var(--green);color:white}\n.purple .opt[aria-pressed=true]{background:var(--violet)}\n.blue .opt[aria-pressed=true]{background:var(--blue)}\n.choice{gap:18px;border-top:1px solid var(--trim);padding:7px 0}\n.choice button{flex-shrink:0}\n#recall label{display:block;margin:14px 0}\n#recall textarea,.brief textarea{margin-top:6px}\n.searchline{display:grid;grid-template-columns:1fr 160px 90px;gap:10px;margin-bottom:20px}\n.facet{display:grid;grid-template-columns:110px 1fr;align-items:baseline;border-top:1px solid var(--trim)}\n.facet strong{font-size:15px}\n.inset{background:#f2f4ee}\n#filters>p{padding-left:110px}\n.toc .opt{display:flex;align-items:center;justify-content:space-between;text-align:left;width:100%;gap:6px}\n.toc h3{margin:15px 0 8px}\n.toc small{font-size:13px}\n.exercise{background:#f3f0f3;margin:0;padding:28px}\n.exercise h2,.exercise h3{margin:17px 0 10px}\n.exercise .go{margin-top:14px}\n.citation{font-size:18px;line-height:1.8;display:block;text-align:left;width:100%;border-radius:var(--radius);padding:12px 16px;margin:12px 0;background:var(--page)}\n.citation small{display:block;font:14px/1.6 var(--font);color:var(--green);margin:5px 0 0}\nbody:has(dialog[open],#writingHost[data-open]){overflow:hidden}\ndialog{padding:0;border:0;background:var(--paper);border-radius:14px;color:var(--body);width:min(860px,94vw);max-height:92dvh;overscroll-behavior:contain}\ndialog::backdrop{background:#172c2ba1}\n.bar{position:sticky;top:0;z-index:2;background:var(--paper);border-bottom:1px solid var(--trim);padding:8px 4%}\n#keep[aria-pressed=true]{background:#e0ecdf;border-radius:8px}\narticle{padding:28px clamp(20px,6vw,68px) 56px}\narticle p,.citation{font-size:17px}\narticle h1{margin-bottom:12px}\narticle summary{font-size:17px;padding:14px 0}\n.step{margin:12px 0}\n.step .actions{margin:0}\n#full{border-top:1px solid var(--trim);margin-top:30px;padding-top:40px}\n#full h2{font-size:27px;text-align:center;margin-bottom:25px}\n#full p{position:relative;font-size:20px;white-space:pre-wrap;line-height:1.95;margin:15px 0 15px 14px;text-indent:2em}\n#full p:before{content:attr(data-n);position:absolute;left:-25px;top:10px;color:var(--note);font:14px/1.4 var(--font);text-indent:0}\n#full .target{background:#fff0cc;border-radius:4px}\n.large p,.large .citation{font-size:21px}\n.large #full p{font-size:24px}\n#full,#full p{scroll-margin-top:80px}\n#status:not(:empty){position:fixed;z-index:3;bottom:24px;left:50%;transform:translateX(-50%);color:white;background:var(--ink);border-radius:10px;padding:11px 16px;width:max-content;max-width:min(90%,480px);text-align:center;font-size:15px}\n\n\n@media(max-width:860px){\n.head{flex-wrap:wrap;gap:0;min-height:0}\nnav{justify-content:space-between;gap:0;width:100%}\n.brand{padding:13px 0 5px}\n.brand span{display:flex;align-items:baseline;gap:10px}\n.brand small{letter-spacing:.06em}\n.toc{display:grid;grid-template-columns:1fr 1fr;gap:4px}\n.toc h3{grid-column:1/-1}\n}\n@media(max-width:700px){\n.wrap{width:91%}\nmain.wrap{padding-top:23px}\nh1{font-size:clamp(21px,6vw,29px);margin-bottom:15px}\nh2{font-size:21px}h3{font-size:18px}\nnav button{font-size:clamp(13px,3.75vw,16px);padding:6px 1px;min-height:47px}\n.brand{font-size:20px;gap:8px}\n.brand img{width:29px;height:29px}\n:is(#ask,#expressForm){padding:12px}\n:is(#ask,#expressForm) textarea{font-size:16px}\n.tools{gap:3px;padding-top:10px;margin-top:3px}\n.tools button{font-size:14px}\n.go{padding:10px 16px}\n.examples{gap:0 13px;margin-top:4px}\n.examples span{display:none}\n.examples button{font-size:clamp(12px,3.5vw,15px)}\n.sectionTitle{margin:21px 0 10px;gap:4px}\nfooter{margin-top:20px;font-size:12px}\nfooter button{font-size:14px}\n.brief,.exercise{padding:15px 16px}\n.brief>p,.brief>p.muted{font-size:15px}\n.entry{padding:13px 0 7px}\n.entry p{font-size:15px}\n.title{font-size:20px}\n.lesson{font-size:14px}\n.actions,.entryActions{gap:2px 10px}\n.entryActions button,.entryActions summary,.actions button{font-size:14px}\n.label{font-size:13px;padding:3px 7px}\n.choices,.chips{gap:5px}\n.opt{padding:7px 9px;font-size:14px}\n.choice{flex-wrap:wrap;gap:0}\n.choice p{margin:0 0 5px;font-size:15px}\n.searchline{grid-template-columns:1fr auto;gap:5px 10px}\n#query{grid-column:1/-1}\n.facet{display:block;padding-top:10px}\n.facet .choices{margin:3px 0 8px}\n#filters>p{padding-left:0}\n.toc .opt{display:block;padding:8px}\n.toc small{display:block}\ndialog{width:100%;max-width:100%;height:100dvh;max-height:100dvh;border-radius:0;margin:0}\narticle{padding:18px 18px 50px}\n.bar{padding:5px 8px}\n.bar button{font-size:14px;padding:3px;min-height:44px}\narticle p,.citation{font-size:16px}\narticle summary{font-size:16px}\n#full p{font-size:18px;margin-left:12px}\n#full p:before{font-size:13px;left:-22px}\n#full h2{font-size:23px}\n#full,#full p{scroll-margin-top:64px}\n}\n@media(max-width:370px){\n.wrap{width:92%}\n.tools .go{padding:9px 11px}\n.tools button{font-size:13px}\n.examples{gap:0 9px}\n.entryActions{gap:0 6px}\n.bar button{font-size:13px}\n}\n\n\n.label.soft{color:#55605c;background:#edefeb}\n#notes input+details{margin-top:13px;padding-left:2px}\n#status{pointer-events:none}\n\n/* Student topic directory */\n#find{max-width:1080px}\n.gMast,.gOwn,.gTitleRow,.gHeadline,.gResultHead,.gSearch,.gHot,.gTabs,.gRelated{display:flex;align-items:center;gap:12px;justify-content:space-between}\n.gMast h1,.gOwn h2,.gHeadline h2,.gResultHead h3{margin:0}\n.gSearch{width:min(51%,510px);gap:8px}\n.gSearch .go{white-space:nowrap;padding:11px 20px}\n.gHot,.gTabs,.gRelated{justify-content:flex-start;flex-wrap:wrap;gap:3px 7px}\n.gHot{padding:16px 0 23px}\n.gHot span,.gRelated span,.gResultHead span{font-size:14px;color:var(--note)}\n.gHot .gWrite{margin-left:auto}\n.gHot .opt,.gTabs .opt{font-size:15px;padding:7px 12px}\n.gPanes{display:grid;grid-template-columns:minmax(240px,31%) minmax(0,1fr);gap:clamp(26px,5vw,68px);border-top:1px solid #92aa9e}\n.gShelf{display:grid;grid-template-columns:26px 1fr 12px;align-items:center;text-align:left;padding:15px 11px 15px 12px;width:100%;border-bottom:1px solid var(--trim);gap:5px;min-height:82px}\n.gShelf i{align-self:start;line-height:1.8;font-family:Georgia,serif;color:#678174}\n.gShelf b{font-size:23px;font-weight:400}\n.gShelf strong{display:block;font:700 19px/1.5 var(--book);color:var(--ink)}\n.gCaption span{display:block;margin-top:3px;font-size:14px;color:#50655f;line-height:1.6}\n.gShelf:hover,.gShelf[aria-pressed=true]{background:#e8efe7}\n.gShelf[aria-pressed=true] strong,.gTitle:hover{color:var(--green)}\n.gDetail{padding:23px 0 0;scroll-margin:12px;min-width:0}\n.gTabs{margin:13px 0 18px;gap:4px 9px}\n.gTabs .opt{background:#edf1ec}\n.gTabs .opt[aria-pressed=true]{background:var(--green)}\n.gResultHead{justify-content:flex-start;margin:16px 0 4px;align-items:baseline}\n.gResultHead span{flex-shrink:0}\n.gResultHead h3{font-weight:bold;color:#81532f;font-size:19px}\n.gPreview{margin:2px 0 15px;font-size:15px;color:var(--note)}\n.gItem{padding:11px 0 15px;border-top:1px solid var(--trim)}\n.gItem p{margin:0;color:var(--body);line-height:1.7}\n.gTitle{font:700 21px/1.55 var(--book);color:var(--ink);text-align:left;padding-left:0}\n.gStudy,.gHit{white-space:nowrap;font-size:14px;padding:4px 0}\n.gHit{white-space:normal;text-align:left}\n.gItem .gTitle:hover,.gRelated button:hover{text-decoration:underline;text-underline-offset:5px}\n.gRelated{padding-left:110px;font-size:14px;margin:-5px 0 10px}\n.gRelated button{font-size:14px;text-decoration:underline;text-decoration-color:#9dbab0;text-underline-offset:4px}\n.gOwn{padding-top:28px;border-top:1px solid #92aa9e;margin-top:32px}\n.gOwn button{flex-shrink:0}\n.guideLabel{background:#f5eddf;color:#704921}\n@media(max-width:850px){.gHot .gWrite{margin-left:0}.gHot{gap:4px}.gHot .opt{padding:6px 9px}}\n@media(max-width:720px){\n.gMast,.gPanes{display:block}.gSearch{width:100%;margin-top:12px}.gSearch input{padding:9px 10px;line-height:1.5}.gSearch .go{padding:10px 14px}\n.gHot{padding:10px 0 13px;gap:2px 3px}.gHot span{display:none}\n.gHot .opt,.gTabs .opt,.gHot button{padding:7px 8px;font-size:14px}\n.gIndex{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n.gShelf{display:block;min-height:85px;padding:10px 9px;text-align:left;align-self:stretch}\n.gShelf:nth-child(odd){border-right:1px solid var(--trim)}\n.gShelf i,.gShelf b{display:none}\n.gCaption strong{font-size:17px}\n.gCaption span{font-size:13px;line-height:1.55}\n.gResultHead,.gHeadline{margin:0 0 4px}\n.gPreview{font-size:14px;margin-bottom:10px}\n.gTabs{gap:5px;margin:9px 0 17px}\n.gItem{padding:8px 0 11px}.gTitle{font-size:18px}.gItem p{font-size:15px}\n.gRelated{padding-left:0;gap:3px}.gRelated button{font-size:14px}\n.gOwn h2{font-size:19px}.gOwn button{font-size:14px}\n}\n@media(max-width:365px){.gHot .opt,.gHot button,.gTabs .opt{padding:7px 5px}.gCaption strong{font-size:16px}.gShelf{padding:9px 7px}.gOwn{gap:3px}.gOwn h2{font-size:17px}}\n.gBack{display:none}\n.gCaption .gExamples span{display:inline-block;white-space:nowrap;margin-top:0}\n.gTabs button:last-child:not([aria-pressed=true]){background:transparent;text-decoration:underline;text-underline-offset:4px}\n@media(max-width:720px){\n.gBack{display:block;font-size:14px}\n.gIndex{scroll-margin:10px}\n.gPanes.isSearching .gIndex{display:none}\n.gCaption .gExamples{display:flex;flex-wrap:wrap}\n.gPanes.isSearching .gDetail{padding-top:12px}\n.gHeadline h2{font-size:20px}\n.gHeadline button{flex-shrink:0}\n.gShelf{min-height:88px}\n.gTabs .opt{min-height:42px}\n}\n@media(max-width:345px){.gCaption .gExamples span{font-size:12px}.gSearch input{font-size:15px}}\n/* One task at a time, with the same controls across the three views. */\nbody{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column}\nbody>header{background:#fffefa}\n.head{display:grid;grid-template-columns:1fr auto 1fr;gap:18px;align-items:center}\n.head nav{gap:40px}\n.head nav button{min-height:58px;font-size:17px;letter-spacing:.05em}\n.saves{justify-self:end;padding:8px 0 8px 12px;font-weight:600}\n.saves[aria-pressed=true]{text-decoration:underline;text-underline-offset:6px}\nmain.wrap{flex:1;display:flex;flex-direction:column;margin:0 auto;padding:0 0 18px}\nmain.wrap>section{margin:36px auto 60px;width:100%}\nmain.wrap>#smartPanel,main.wrap>#express,main.wrap>#notes{max-width:860px}\nmain.wrap>footer{margin-top:auto}\n:is(#ask,#expressForm){position:relative;border-radius:var(--panel);border-color:var(--field);padding:17px 20px}\n:is(#ask,#expressForm) textarea{line-height:1.85}\n:is(#prompt,#phrase){min-height:145px}\n:is(#ask,#expressForm) .tools{margin-top:8px}\n:is(#ask,#expressForm) .go{min-width:140px}\n.topicLink,#byCategory{border-top:1px solid var(--trim);margin-top:22px;padding-top:10px;color:var(--note);font-size:15px}\n.examples{gap:5px 18px}\n.examples button{text-align:left}\n#read .searchline{margin-top:0}\n#read #courseDoor{margin:0 0 16px;padding:12px 18px}\n#byCategory summary,#moreFilters summary{font-weight:bold}\n#categories,#baseWords{display:flex;flex-wrap:wrap;gap:3px 12px}\n#categories button{font-size:14px;color:var(--note);padding:7px 9px}\n#categories button[aria-pressed=true]{color:var(--green);background:#dcece2;border-radius:6px;font-weight:bold}\n#baseWords{margin-top:9px}\n#baseWords button{padding:5px 8px;font-size:16px}\n#baseWords button:hover{text-decoration:underline}\n#expressionResults{scroll-margin-top:14px}\n.resultLead,.sceneHeading,.wordHead{display:flex;align-items:center;justify-content:space-between;gap:6px 14px;flex-wrap:wrap}\n.resultLead{padding:15px 0 12px;color:var(--green)}\n.wordScene{padding:24px 0 12px;border-top:1px solid var(--trim)}\n.sceneHeading span{font-size:14px;color:var(--note)}\n.wordPlain{font-family:var(--book);font-size:19px;margin:10px 0}\n.compareWords{font-size:15px;color:var(--green);margin-bottom:14px}\n.wordOptions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:14px;align-items:start}\n.wordChoice{background:white;border:1px solid var(--trim);padding:9px 20px 3px;border-radius:10px;min-width:0}\n.wordHead h3{color:var(--green);font-size:23px}\n.saveExample{font-size:14px}\n.saveExample[aria-pressed=true]{color:#8c561f}\n.wordSteps{display:grid;gap:9px;padding:10px 0}\n.wordStep{display:grid;grid-template-columns:5em minmax(0,1fr);gap:8px}\n.wordStep>span{font-size:14px;color:var(--note);padding-top:4px}\n.modelText,.contextExample p{font:18px/1.7 var(--book);margin:0}\n.modelText mark{background:#e2f0e5;font-weight:bold;color:var(--green)}\n.wordWhy{font-size:15px;line-height:1.75;padding:10px 12px;background:#faf7ef;color:#594b38;margin:5px 0 12px}\n.quoteRef summary{font:14px/1.65 var(--font);padding:12px 0}\n.quoteRef .modelText{padding-left:14px;border-inline-start:none}\n.contextExample p{margin:5px 0}\n#notes .wordChoice{margin-top:12px}\n@media(max-width:860px){\n .head{grid-template-columns:1fr auto;gap:0}\n .head nav{grid-column:1/-1;grid-row:2;justify-content:space-around;gap:0}\n .head nav button{font-size:16px;min-height:50px}\n .head .brand span{display:block}\n .saves{padding:5px 0;font-size:14px}\n main.wrap>section{margin:18px auto 38px}\n}\n@media(max-width:640px){\n :is(#ask,#expressForm){padding:11px}\n :is(#ask,#expressForm) .go{padding:10px 13px;min-width:0}\n .tools button{padding-left:4px;padding-right:4px}\n .topicLink,#byCategory{font-size:14px;margin-top:12px}\n .examples{gap:0 13px;margin-top:7px}\n .examples button{font-size:14px;min-height:40px}\n #categories,#baseWords{gap:4px}\n .wordScene{padding-top:17px}\n .wordChoice{padding:8px 14px 2px}\n .wordStep{gap:3px}\n .wordStep>span{font-size:14px}\n .modelText{font-size:17px}\n .wordPlain{font-size:17px}\n .wordHead h3{font-size:21px}\n .sceneHeading h2{font-size:22px}\n}\n@media(max-width:370px){\n .head .brand small{font-size:10px}\n .examples,.topicLink{gap:0 9px}\n .examples button,.tools button{font-size:13px}\n}\n@media(prefers-reduced-motion:reduce){.head nav button:after{transition:none}}\n\n.sceneLinks{display:flex;flex-wrap:wrap;gap:0 16px;margin:-4px 0 8px}\n.sceneLinks button{font-size:14px;padding-left:0}\n.sceneLinks button:hover{text-decoration:underline}\n.wordScene{scroll-margin-top:14px}\n.queryAgain{display:block;margin:12px auto}\n\n/* 手机端先读先选，输入区只在主动请求时出现。 */\nmain.wrap>#read{max-width:860px}\n.pageTitle,.quickHeading,.detailTools,.gMast{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.pageTitle{margin-bottom:21px}\n.pageTitle h1{font-size:clamp(25px,3vw,34px);margin:0}\n.manual{border:1px solid var(--line);padding:8px 15px;border-radius:var(--radius);color:var(--green);font-weight:500}\n.manual[aria-expanded=true]{background:var(--pale);border-color:var(--green)}\n#ask,#expressForm,#searchShelf{margin-bottom:24px}\n:is(#prompt,#phrase){min-height:88px}\n#stories,.sentenceHero,.readingHero,.basicDeck{background:#fffefa;border:1px solid var(--trim);border-radius:15px;overflow:hidden}\n.story+.story{border-top:1px solid var(--trim)}\n.story{position:relative;isolation:isolate;scroll-margin-block:14px}\n.story:has([aria-expanded=true]){background:#e8f1ea}\n.storyTitle,.promptPick{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;text-align:left;padding:12px 23px;font:600 19px/1.55 var(--book);color:var(--ink)}\n.storyTitle[aria-expanded=true]{font-size:24px;padding-top:20px;padding-bottom:4px;color:#114937}\n.storyTitle[aria-expanded=false]:after,.promptPick:after{content:\"\";width:7px;height:7px;transform:rotate(45deg);border-right:1.6px solid #476e62;border-top:1.6px solid #476e62;flex-shrink:0;margin-right:4px}\n.storyBody{padding:0 24px 15px}\n.storyBody:before{content:\"\";position:absolute;z-index:-1;inset:auto 0 0 auto;width:32%;aspect-ratio:400/210;background:url(\"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgNDAwIDIxMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iaW5rIiB4MT0iMCIgeTE9IjAiIHgyPSIuNzYiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjN2NhYTljIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMmM1YjVjIi8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJtaXN0IiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzdlYTA5OCIgc3RvcC1vcGFjaXR5PSIuNjUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmM2Y0ZWMiIHN0b3Atb3BhY2l0eT0iLjE4Ii8+PC9saW5lYXJHcmFkaWVudD4KPGcgaWQ9ImxlYWYiPjxwYXRoIGQ9Ik0wIDAgUTE4IC0xOCA3MSAtOCBRMjkgOSAwIDAiIGZpbGw9InVybCgjaW5rKSIvPjxwYXRoIGQ9Ik0wIDAgUTM0IC04IDYzIC04IiBmaWxsPSJub25lIiBzdHJva2U9IiNiZGQxYmEiIHN0cm9rZS13aWR0aD0iLjY1Ii8+PC9nPgo8ZyBpZD0ic3ByaWciPjx1c2UgaHJlZj0iI2xlYWYiIHRyYW5zZm9ybT0icm90YXRlKC0yMykiLz48dXNlIGhyZWY9IiNsZWFmIiB0cmFuc2Zvcm09InJvdGF0ZSgxNykgc2NhbGUoLjgxKSIvPjx1c2UgaHJlZj0iI2xlYWYiIHRyYW5zZm9ybT0icm90YXRlKDUzKSBzY2FsZSguODIpIi8+PC9nPjwvZGVmcz4KPGNpcmNsZSBjeD0iMjUwIiBjeT0iMTIxIiByPSIzOSIgZmlsbD0iI2U1Yjc4NiIgb3BhY2l0eT0iLjgzIi8+CjxwYXRoIGZpbGw9InVybCgjbWlzdCkiIGQ9Ik0wIDEwNyBRMzAgMTE1IDU2IDEwNUwxMjUgMTUxTDE4OSAxMTdMMjEwIDEyNEwyODEgOTNMMzIzIDEyM0wzNzYgMTA4TDQwMCAxNDBWMjA1SDBaIi8+CjxwYXRoIGZpbGw9InVybCgjbWlzdCkiIGQ9Ik0wIDEzNEw0NiAxMTdMOTkgMTUxTDEyNiAxMzNMMTk0IDE1OUwyOTIgMTE3TDMzNCAxNTBMNDAwIDExOFYyMTNIMFoiLz4KPHBhdGggZmlsbD0iIzZjOTM4YyIgb3BhY2l0eT0iLjM3IiBkPSJNMCAxNTZMMjIgMTU0UTc4IDEzOCAxNDIgMTY2TDE5NSAxNzhMMjU5IDE1MkwyOTQgMTYyTDM0NyAxMzZMNDAwIDEwN1YyMTFIMFoiLz4KPHBhdGggZmlsbD0iIzM0NWU1YiIgb3BhY2l0eT0iLjY1IiBkPSJNMCAxODlRNjUgMTUwIDE0NiAxOTFMMjMzIDIwM0wzMTcgMTcyTDM1MyAxNjlMNDAwIDEzNVYyMTFIMFoiLz4KPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2Q2OTVmIiBzdHJva2UtbGluZWNhcD0icm91bmQiPgo8cGF0aCBkPSJNNDE0IDFRMzcxIDI0IDMyNyA4MFQyOTAgMTk3TTM5MCAxN1EzNjEgNTMgMzcxIDEwN00zNTEgNTBRMzExIDYzIDI4NiA1NCIgc3Ryb2tlLXdpZHRoPSIyLjYiLz4KPHBhdGggZD0iTTM0MCA2NVEzNDkgMTExIDMzNyAxMzhNMzg0IDE3TDMxNSAzMEwyNzMgMjEiIHN0cm9rZS13aWR0aD0iMS42Ii8+CjwvZz48ZyBvcGFjaXR5PSIuOSI+PHVzZSBocmVmPSIjc3ByaWciIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMxNyAzMCkgcm90YXRlKC0xNTcpIHNjYWxlKC44KSIvPjx1c2UgaHJlZj0iI3NwcmlnIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTAgNTUpIHJvdGF0ZSgxNTUpIi8+PHVzZSBocmVmPSIjc3ByaWciIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyNiA3OSkgcm90YXRlKDEzNSkgc2NhbGUoLjc3KSIvPjx1c2UgaHJlZj0iI3NwcmlnIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNzAgODIpIHJvdGF0ZSg2Mykgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjc3ByaWciIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM0MSAxMTUpIHJvdGF0ZSg3NCkgc2NhbGUoLjY0KSIvPjx1c2UgaHJlZj0iI2xlYWYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMxMSAxMDUpIHJvdGF0ZSg5NSkgc2NhbGUoLjkxKSIvPjx1c2UgaHJlZj0iI2xlYWYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM2NyA0NCkgcm90YXRlKC0xMykgc2NhbGUoLjY1KSIvPjwvZz4KPHBhdGggZD0iTTE0MiA5NnE4IC0xIDEyIDRxNiAtOSAxNiAtOW0tNDMgMjJxNSAwIDkgM3E1IC03IDEyIC03IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MTY0NjUiIHN0cm9rZS13aWR0aD0iMS40Ii8+PC9zdmc+Cg==\") right bottom/contain no-repeat;mask-image:linear-gradient(90deg,transparent,black 58%)}\n.starterText{margin:6px 0;color:var(--ink);font:19px/1.7 var(--book)}\n.storyIdea{font-size:16px;margin:6px 0 10px;max-width:73%;line-height:1.75}\n.jumpText{font-size:15px;min-height:44px;color:var(--green);font-weight:bold;padding:8px 0;text-align:left;max-width:100%}\n.jumpText:after{content:' →';white-space:nowrap}\n.topicLink{border:0;padding:0;display:flex;justify-content:space-between;align-items:center;margin:5px 0 0}\n.topicLink button,.quickHeading button{margin:0;padding:6px 0;font-weight:500;min-height:44px}\n.topicLink button:first-child{font-weight:bold}\n.quickTopics{margin-top:16px}\n.quickHeading h2,#byCategory h2{font-size:22px}\n#promptPicks{display:block;margin-top:5px}\n#promptPicks .promptPick,#sentencePicks>.promptPick{border-bottom:1px solid var(--trim);min-height:55px;padding:10px 6px 10px 0;font:17px/1.55 var(--font);color:var(--body)}\n#sentencePicks>.promptPick{margin-top:3px}\n#basicTabs{display:flex;justify-content:stretch;border-bottom:1px solid var(--trim)}\n#basicTabs button{flex:1;min-height:49px;font-size:16px;color:var(--note)}\n#basicTabs button[aria-pressed=true]{font-weight:bold;background:#e7f0e9;color:#145742;box-shadow:inset 0 -3px var(--green)}\n.wordShelf{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;padding:20px 22px}\n.wordShelf button{font-size:17px;border-radius:var(--radius);min-height:44px;background:#f2f3ee;color:var(--ink);padding:6px 0}\n.wordShelf button[aria-pressed=true]{background:var(--green);color:white;font-weight:bold}\n#basicUse{margin:0 23px;padding-bottom:7px}\n.basicOriginal,.basicLine{display:grid;grid-template-columns:6.4em minmax(0,1fr);align-items:baseline;gap:4px;padding:8px 0}\n.basicOriginal{border-block:1px solid var(--trim);margin-bottom:6px}\n.basicLine span,.basicOriginal span,.miniLabel{font:15px/1.6 var(--font);color:var(--note)}\n.basicLine p,.basicOriginal p,.beforeLine,.afterLine{font:19px/1.65 var(--book);margin:0;color:var(--ink)}\n.basicLine mark{color:#0b5740;font-weight:bold;background:#e3efe1;padding:1px}\n.basicOriginal p{color:var(--note)}\n#basicUse .jumpText{margin-top:4px}\n.sentenceHero,.readingHero{padding:15px 23px 9px;background:#edf4ee;border-color:#d6e2d8;margin-top:6px}\n.beforeLine{margin:2px 0 10px}\n.afterLine{margin:4px 0 6px}\n#byCategory{scroll-margin-top:16px}\n#categories{margin-top:14px}\n.readingHero{margin:0 0 14px}\n.readQuote{font:20px/1.75 var(--book);text-align:left;color:var(--ink);width:100%;padding:8px 0}\n#read #courseDoor:not([hidden]) + #readingPick{margin-top:5px}\n#moreFilters>summary{font-size:15px}\n#read #counts{margin-top:10px}\n#read #counts h2{font:650 18px/1.5 var(--font)}\n.gMast{flex-wrap:wrap}\n.gMast h1{order:-1}\n.gMast form{flex-basis:100%}\n#expressionResults .wordScene:first-child{border:0;padding-top:12px}\n#expressionResults .resultLead:has(>span:empty){padding:6px 0}\n#expressionResults .resultLead span:empty{display:none}\n@media(max-width:860px){\n html{scroll-padding-bottom:calc(76px + env(safe-area-inset-bottom))}\n .head{min-height:63px}\n .head .brand{padding:9px 0}\n .head nav{position:fixed;z-index:8;bottom:0;left:0;width:100%;padding:0 7px env(safe-area-inset-bottom);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fffefa;border-top:1px solid #cad9d0;box-shadow:0 -3px 14px #15322108}\n .head nav button{min-height:58px;font-size:16px;letter-spacing:.02em}\n .head nav button[aria-pressed=true]:after{top:-1px;bottom:auto;left:21%;right:21%;height:3px}\n main.wrap{padding-bottom:calc(76px + env(safe-area-inset-bottom))}\n #status:not(:empty){bottom:calc(72px + env(safe-area-inset-bottom));z-index:10;max-width:95%}\n .wordShelf{grid-template-columns:repeat(5,minmax(0,1fr))}\n .storyTitle[aria-expanded=true]{font-size:22px}\n .storyIdea{max-width:83%}\n .storyBody:before{width:30%}\n .storyBody .jumpText{max-width:81%}\n .gMast{display:flex}\n .pageTitle{margin-bottom:14px}\n}\n@media(max-width:600px){\n .pageTitle h1{font-size:25px}\n .manual{font-size:14px;padding:8px 13px}\n .storyTitle{padding:10px 15px;font-size:17px;min-height:55px}\n .storyTitle[aria-expanded=true]{font-size:20px;padding:16px 15px 0;min-height:0}\n .storyBody{padding:0 15px 7px}\n .storyBody:before{width:114px;opacity:.77}\n .starterText{font-size:17px;line-height:1.6}\n .storyIdea{font-size:15px;max-width:none;line-height:1.65;margin:5px 0 3px}\n .storyBody .jumpText{max-width:81%}\n .quickHeading h2,#byCategory h2{font-size:20px}\n .quickTopics{margin-top:10px}\n #promptPicks .promptPick,#sentencePicks>.promptPick{min-height:51px;font-size:16px}\n .wordShelf{padding:13px;gap:7px}\n .wordShelf button{font-size:16px}\n #basicUse{margin:0 14px;padding-bottom:4px}\n .basicOriginal,.basicLine{grid-template-columns:5.2em minmax(0,1fr);padding:6px 0;gap:6px}\n .basicLine span,.basicOriginal span,.miniLabel{font-size:14px}\n .basicLine p,.basicOriginal p,.beforeLine,.afterLine{font-size:17px;line-height:1.6}\n #basicUse .jumpText,.jumpText{font-size:14px}\n .sentenceHero,.readingHero{padding:12px 15px 6px}\n .readQuote{font-size:18px;padding:3px 0}\n #read .entry .actions{gap:3px 11px}\n #read .entry .actions button{min-height:44px}\n .topicLink button,.quickHeading button{font-size:15px}\n}\n@media(max-width:360px){\n .pageTitle h1{font-size:22px}\n .basicLine,.basicOriginal{grid-template-columns:4.6em minmax(0,1fr)}\n .storyTitle[aria-expanded=true]{font-size:18px}\n .wordShelf button{font-size:15px}\n}\n\n@media(max-width:860px){\n main.wrap>footer span{display:none}\n main.wrap>footer{border:0;justify-content:center;padding-top:0}\n main.wrap>section{margin-bottom:28px}\n .head .saves{min-height:44px}\n #read .quickHeading button,#start .quickHeading button,#express .quickHeading button{min-width:64px;text-align:right}\n #reader .bar button{min-height:44px}\n .gSearch{margin-top:0}\n #guideSearch{width:100%}\n}\n@media(max-width:365px){\n .wordShelf button{font-size:14px}\n .wordShelf{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;padding:12px 9px}\n .storyBody .jumpText{max-width:80%}\n}\n\n/* The reading room shares the original paper palette. */\n#courseDoor,.studyTop,.learnNav,.selectors,.noteHeader,.forward,.flowStep,.topicList{display:flex;align-items:center}\n#courseDoor{padding:20px 23px;gap:24px;margin:30px auto 0;background:var(--pale);border-radius:var(--panel);justify-content:space-between}\n#courseDoor button{flex-shrink:0}\n.doorInfo small,.eyebrow{font:600 14px/1.6 var(--font);color:#346751;letter-spacing:.06em}\n.doorInfo h3{display:inline;margin-left:14px;font-size:21px}\n.doorInfo p{margin:5px 0 0}\n.studylink{font-weight:600}\n.shelfHint{margin:-6px 0 20px;color:var(--note)}\n#studio{width:min(1140px,96vw);max-width:100vw;height:94dvh;max-height:100dvh;margin:auto;overflow:hidden;background:#fbfaf6;border:1px solid #dee6df}\n#studio[open]{display:flex;flex-direction:column}\n.studyTop{padding:6px 22px;gap:8px;justify-content:space-between;background:#f1f5ee}\n.studyTop button{flex-shrink:0}\n.studyTop h2{font-size:20px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.learnNav{justify-content:center;gap:clamp(10px,4vw,46px);border-bottom:1px solid var(--trim);padding:4px 10px 0}\n.learnNav .selector{font-size:17px;padding:10px 8px 12px;border-bottom:3px solid transparent;color:#536961;min-height:50px}\n.learnNav .selector[aria-pressed=true]{border-color:var(--green);color:var(--green);font-weight:bold}\n.learnNav small{font:italic 14px Georgia,serif;margin-right:7px}\n.studyBody{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable both-edges;padding:0 28px}\n.studyBody:focus{outline:none}\n.sheet{max-width:745px;margin:auto;padding:30px 0 60px}\n.sheet.readingText{max-width:1040px;padding-top:0}\n.sheet>h2,.transferTask>h2{font-size:27px;line-height:1.6;margin:8px 0 16px}\n.sheet .eyebrow{display:block;margin-bottom:5px}\n.sheet textarea{margin-top:8px}\n.selectors,.topicList{gap:6px;flex-wrap:wrap}\n.selectors .selector,.topicList .selector{padding:8px 15px;font-size:15px;border-radius:var(--radius);color:#365c54}\n.selectors .selector[aria-pressed=true],.topicList .selector[aria-pressed=true]{background:#275d50;color:white}\n.inkbutton{padding:6px 0}\n.backStep{text-align:left;padding:5px;margin:4px 0}\n.paperLayout{max-width:730px;margin:0 auto;display:block}\n.paperLayout.marked{max-width:none;display:grid;gap:4%;grid-template-columns:minmax(0,1fr) minmax(245px,31%)}\n.cleanText{padding:2px 8px 5px 24px}\n.cleanText h2{font-size:29px;line-height:1.55;text-align:center;letter-spacing:.03em;margin:12px 0 22px}\n.cleanText .annotLine{position:relative;white-space:pre-wrap;text-indent:2em;margin:16px 0;color:#203c40;font:20px/1.95 var(--book);scroll-margin-block:90px}\n.marked .annotLine:before{content:attr(data-no);position:absolute;left:-26px;top:10px;color:var(--note);font:14px/1.4 var(--font);text-indent:0}\n.cleanText mark{color:inherit;background:var(--wash);border-block-end:1px solid var(--underline);cursor:pointer;border-radius:2px;padding:2px 0}\n.cleanText mark.active,.cleanText mark:hover{background:var(--deep);box-shadow:inset 0 -2px var(--underline)}\n[data-mode=\"1\"]{--wash:#e8eff4;--deep:#cfe2ef;--underline:#7695a6}\n[data-mode=\"2\"]{--wash:#f8e9c9;--deep:#f4daa2;--underline:#ba8739}\n[data-mode=\"3\"],[data-mode=\"5\"]{--wash:#e4f0df;--deep:#c8e4c1;--underline:#648758}\n[data-mode=\"4\"]{--wash:#eee8f4;--deep:#e2d3ef;--underline:#9778ab}\n.annotation{align-self:start;position:sticky;top:80px;max-height:calc(94dvh - 210px);overflow:auto;background:white;border-top:3px solid var(--underline);padding:15px 20px 22px;scroll-margin-block:85px 12px}\n.annotation .selectors .selector{font-size:13px;padding:4px 8px}\n.annotation b{display:block;font-size:14px;margin-top:14px;color:var(--note)}\n.annotation h3{font-size:22px}\n.annotation p{font-size:15px;margin:4px 0 10px}\n.annotation .go{margin-top:6px}\n.noteHeader,.forward{justify-content:space-between;gap:12px}\n.noteHeader .inkbutton{font-size:14px}\n.forward{border-top:1px solid var(--trim);margin:25px auto 0;max-width:745px;justify-content:flex-end;padding-top:18px}\n.ideaFold{margin-top:15px;padding:5px 0}\n.ideaFold summary{font-size:17px}\n.sourceQuote{background:var(--tint);border-radius:var(--radius);margin:8px 0;padding:14px 18px;display:block;width:100%;text-align:left}\n.sourceQuote span{font:18px/1.85 var(--book);color:var(--ink)}\n.sourceQuote small{display:block;font-size:14px;margin-top:6px}\n.storyFlow{margin:20px 0 26px;list-style:none;padding:0}\n.storyFlow li{position:relative}\n.storyFlow li+li:before{content:\"↓\";display:block;color:#729683;margin:0 0 0 23px;line-height:1.55;font:22px Georgia,serif}\n.flowStep{width:100%;text-align:left;gap:20px;background:white;border-radius:var(--panel);padding:13px 18px;border:1px solid #dde5db}\n.flowStep:hover,.sourceQuote:hover{background:var(--pale)}\n.flowStep small{flex-shrink:0;font-size:14px}\n.flowIndex{font:italic 20px Georgia,serif;color:#456b5d}\n.flowDesc{flex:1}\n.flowDesc p{margin:3px 0;font-size:16px;color:var(--body)}\n.angleBox{background:#edf1e8;padding:24px 26px;margin:14px 0 32px;border-radius:var(--panel)}\n.angleBox h3{font-size:23px}\n.angleBox .selectors{gap:8px;margin:15px 0}\n.angleBox .selector{background:#fff}\n.verdict:not(:empty){border-top:1px solid #c2d1c3;margin-top:16px;padding-top:15px}\n.verdict .inkbutton+.inkbutton{margin-left:16px}\n.topicList .selector{padding:8px}\n.difficulty{margin-bottom:22px}\n.bigtype .annotLine{font-size:24px}.bigtype p,.bigtype .sourceQuote span{font-size:20px}\n@media(max-width:760px){\n #courseDoor{order:2;display:flex;gap:12px;margin:16px 0;padding:14px 12px}\n .doorInfo small{font-size:14px}\n .doorInfo h3{display:block;font-size:18px;margin:4px 0 0 -7px}\n .doorInfo p{font-size:14px;margin:3px 0}\n #courseDoor button{font-size:14px;padding:9px}\n .paths{order:3}#daily{order:4}\n #studio{width:100vw;height:100dvh;border:0;margin:0;border-radius:0}\n .studyTop{padding:3px 10px}\n .studyTop button{font-size:14px}\n .studyTop h2{font-size:17px}\n .learnNav{padding:0 9px;gap:0;justify-content:space-around}\n .learnNav .selector{font-size:15px;min-height:45px;padding:8px 3px}\n .learnNav small{display:none}\n .studyBody{padding:0 15px;scrollbar-gutter:auto}\n .sheet{padding:22px 0 42px}\n .sheet>h2,.transferTask>h2{font-size:23px}\n .paperLayout.marked{display:block}\n .cleanText{padding:0 2px}\n .marked .cleanText{padding-left:14px}\n .marked .annotLine:before{left:-24px}\n .cleanText h2{font-size:24px;margin:14px 0}\n .cleanText .annotLine{font-size:18px;scroll-margin-block:62px}\n .bigtype .annotLine{font-size:22px}\n .annotation{position:static;max-height:none;overflow:visible;margin:10px 0 15px -10px;padding:10px 14px 15px}\n .annotation h3{font-size:20px}\n .flowStep{gap:10px;padding:11px 10px}.flowStep small{font-size:14px}\n .flowDesc p{font-size:15px}\n .flowIndex{font-size:18px}\n .storyFlow li+li:before{margin-left:13px}\n .selectors .selector,.topicList .selector{font-size:14px;padding:7px 9px}\n .difficulty{gap:3px;justify-content:space-between}\n .difficulty .selector{font-size:clamp(13px,3.6vw,15px);padding:7px 3px}\n .angleBox{padding:14px}\n .angleBox h3{font-size:20px}\n .angleBox .selector{font-size:14px;padding:7px}\n .sourceQuote span{font-size:17px}\n}\n@media(max-width:350px){.studyBody{padding:0 10px}.angleBox .selectors{gap:4px}.angleBox .selector{padding:6px}}\n\n.readerRail{display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:5;background:#fbfaf6;border-bottom:1px solid var(--trim)}\n.readerRail .backStep{min-height:38px;margin:0;padding:4px 0}\n.readerRail .eyebrow{margin:0}\n.readingText mark{scroll-margin-block:65px 32px}\n.methodList,.transferTask{padding-top:22px;margin-top:22px;border-top:1px solid var(--trim)}\n.methodList h3{font:650 18px/1.5 var(--font);margin-bottom:12px}\n.methodList .ideaFold{margin-top:0}\n.methodList .ideaFold summary,.readerRail .backStep{min-height:44px}\n.sourceQuote mark{color:var(--green);background:linear-gradient(transparent 73%,var(--pale) 73%);font-weight:700}\n\n.topicGuide{border-radius:var(--panel);padding:14px 16px;margin:16px 0;background:var(--apricot)}\n.topicGuide strong{color:#795822;font-size:14px}\n.topicGuide p{margin-bottom:0}\n.topicGuide button{padding:4px 0;text-align:left}\n";
 document.head.insertBefore(style,document.getElementById('entryCss'));
 const catalog=document.createElement('style');
 catalog.id='essayCatalogCss';
 catalog.textContent="/* 沿用离线《作文表达素材库》的纸色、字形和三种批注色。 */\n:root{\n --frame:1140px;--gutter:30px;--space-top:24px;\n --rail:184px;--gap:clamp(28px,3vw,44px);\n accent-color:var(--green);scrollbar-color:#9aafa5 var(--paper);scrollbar-width:thin;\n}\n::selection{color:var(--ink);background:#c5e4d4}\nbody{line-height:1.65;background:var(--paper)}\ninput,textarea{caret-color:var(--green)}\nbutton{min-width:var(--control);border-radius:var(--radius)}\nbutton:hover,summary:hover{color:var(--green)}\n:focus-visible{outline:3px solid var(--green);outline-offset:2px}\nbutton:active:not(:disabled,[aria-pressed=true],.go),summary:active{background-color:var(--pale);color:var(--accent)}\nbutton.go:active,.catalogSearch .go:active{color:var(--page);background-color:var(--accent)}\nbutton[aria-pressed=true]:active{box-shadow:inset 0 0 0 2px currentColor}\nbutton:disabled{cursor:default;color:var(--note);background:var(--tint)}\nbutton,summary,input,textarea,select{scroll-margin-block:12px;font-variant-numeric:tabular-nums}\nbutton[aria-pressed=true]:focus-visible,.go:focus-visible{outline-offset:2px}\nh1,h2,h3{ text-wrap:balance }\n@media(hover:hover){\n button:is(.manual,.more,.opt,.baseWord,.selector):not([aria-pressed=true]):hover,#load:hover{background-color:var(--pale);color:var(--accent)}\n .go:hover,.catalogSearch .go:hover,#keepGroup:not([aria-pressed=true]):hover{background:var(--accent);color:var(--page)}\n .readActions button:hover,.sheetFoot .link:hover,.useContext:hover,.readBase:hover,.readQuote:hover,.swapQuote:hover,.jumpText:hover{text-decoration:underline;text-underline-offset:4px}\n}\n#activeFilters:not([hidden]){display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;margin:8px 0}\n#activeFilters .clearCriterion{display:flex;align-items:center;gap:10px;min-height:var(--control);max-width:100%;text-align:left;overflow-wrap:anywhere;font-size:15px;background:var(--pale);border-radius:var(--radius);padding:6px 12px}\n#activeFilters .clearCriterion span{font-size:19px;line-height:1}\n#activeFilters .clearAll{margin-left:auto;color:var(--green);min-height:44px}\n#activeFilters button:hover{text-decoration:underline;text-underline-offset:4px}\n#results .entry,#library .entry{scroll-margin-block:12px 76px}\n.head,main.wrap{width:min(100% - 2 * var(--gutter),var(--frame))}\n.head{display:flex;min-height:68px;gap:clamp(26px,4.4vw,62px)}\n.head .brand{display:flex;align-items:center;min-height:var(--control);gap:9px;letter-spacing:1px;font:bold 23px/1.4 var(--book);color:var(--green)}\n.head .brand span{font:14px/1.2 var(--font);color:var(--note);border-left:1px solid var(--line);margin-left:4px;padding-left:13px;letter-spacing:0}\n.head .saves{margin-left:auto;display:flex;align-items:center;color:var(--green);white-space:nowrap;font-weight:400;padding-left:0}\n.head .saves svg{margin-right:6px}\n#saveCount:not(:empty){margin-left:4px}\n.head nav{align-self:stretch}\n.head nav button{font-size:16px;letter-spacing:0;min-height:100%;color:var(--note);padding-inline:4px;border-radius:0}\n.head nav button[aria-pressed=true]{color:var(--green)}\n.head nav button[aria-pressed=true]:after{left:0;right:0;border-radius:0}\nmain.wrap>section{margin-top:var(--space-top)}\n.manual{background:var(--page)}\n.label.purple{color:var(--blue);background:var(--mist)}\n.label.soft{background:var(--apricot);color:var(--brown)}\n#read .readingHero{border-radius:var(--panel);border-color:var(--line);background:var(--page);padding:14px 22px 8px}\n#read .readQuote{font:600 20px/1.75 var(--book);padding:4px 0}\n.pickActions{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.swapQuote{flex:none;color:var(--note);padding-inline:4px}\n.pickActions .jumpText{font:500 15px/1.5 var(--font)}\n#notes .notebookTools{border-right:1px solid var(--line);padding-right:20px}\n#notes .notebookTools .actions{display:grid;gap:8px;margin:0}\n#notes .notebookTools .actions button{white-space:nowrap}\n#notes .exportPanel{margin:0 0 16px;scroll-margin-block:16px 80px}\n#notes .exportPanel .sectionTitle{justify-content:space-between;margin:0}\n#notes .exportPanel textarea{margin:4px 0 10px;user-select:text;-webkit-user-select:text;max-height:40dvh}\n#notes .exportPanel .actions{margin:0}\n.saveNotice{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:1 0 100%;min-width:0;padding:3px 10px;background:var(--apricot);color:#79401e;border-radius:8px;font-size:14px;line-height:1.55}\n.saveNotice button{flex:none;min-height:44px;color:inherit;font-size:14px;text-decoration:underline;text-underline-offset:4px}\n.saveNotice span{padding-block:4px}\n#notes .saveNotice{margin-bottom:12px}\n.sheetFoot:has(.saveNotice:not([hidden])),#reader .bar:has(.saveNotice:not([hidden])){flex-wrap:wrap;row-gap:5px}\n#reader .bar .saveNotice{flex-basis:100%}\n#notes .notebookTools button{padding:8px;min-height:var(--control)}\n#notes .notebookTools .muted{line-height:1.75;margin:16px 0}\n#notes .catalogMain>:first-child{margin-top:0}\n#notes .sectionTitle h2,#read .sectionTitle h2,.sectionTitle h2{font:650 20px/1.5 var(--font)}\n#notes .catalogMain>:first-child.sectionTitle{min-height:var(--control);margin:0}\n#notes .catalogMain>details{padding-inline:4px}\n#notes .catalogMain>details summary{font:600 18px/1.6 var(--book);padding:14px 0;color:var(--ink)}\n#notes .catalogMain>details .raw{font:18px/1.85 var(--book)}\n/* 选材与表达共用分类、关键词和可展开的内容列表。 */\nmain.wrap>:is(#smartPanel,#express,#read,#notes){max-width:var(--frame);--teal:var(--green);margin-block:var(--space-top) 48px}\n#results{max-width:860px;margin-inline:auto}\n.catalogTop,.catalogTools,.upgradeModes,.catalogFoot,.listHeading{display:flex;align-items:center}\n.catalogTop,.catalogFoot,.listHeading{justify-content:space-between;gap:12px}\n.catalogTop{margin-bottom:20px;min-height:48px}\n.catalogTop h1{font:650 25px/1.4 var(--font);margin:0;letter-spacing:.02em}\n#expressionStart .catalogTop{position:relative}\n#expressionStart .catalogTop:after{content:\"\";height:1px;position:absolute;bottom:0;left:0;right:0;background:var(--line)}\n.upgradeModes{gap:40px}\n.upgradeModes button{position:relative;color:var(--note);font-size:17px;min-height:48px;padding-inline:4px;border-radius:0}\n.upgradeModes [aria-pressed=true]{font-weight:650;color:var(--green)}\n.upgradeModes [aria-pressed=true]:after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:var(--green);z-index:1}\n.mobileMenuBar{display:none}\n.catalogTools{gap:10px}\n.catalogGrid{display:grid;grid-template-columns:var(--rail) minmax(0,1fr);gap:var(--gap);align-items:start}\n.catalogRail{display:grid;gap:6px;padding:0 20px 12px 0;border-right:1px solid var(--line)}\n.catalogRail button{display:flex;align-items:center;gap:9px;text-align:left;font-size:16px;min-height:46px;color:#344e47;padding:8px 16px;border:0;border-radius:var(--radius)}\n.catalogRail [aria-pressed=true]{background:var(--accent);color:white;font-weight:600}\n@media(min-width:861px) and (min-height:570px){\n .catalogRail,#notes .notebookTools{position:sticky;top:24px}\n}\n.lineArrow,.catalogRail [aria-pressed=true]:after{content:\"\";display:block;width:8px;height:8px;border:solid currentColor;border-width:1.6px 1.6px 0 0;transform:rotate(45deg);color:#799a8d;justify-self:center}\n.catalogRail [aria-pressed=true]:after{color:inherit;margin-left:auto}\n.catalogMain{min-width:0}\n.catalogSearch{display:flex;gap:12px;align-items:stretch;margin:0 0 18px}\n#useSearch #phrase{min-height:44px}\n.catalogSearch .go{height:52px;min-width:105px;font-size:16px;white-space:nowrap;border-radius:var(--radius);background:var(--green);letter-spacing:2px}\n.catalogSearch input{height:52px;font-size:17px;border-radius:var(--radius);padding:12px 14px 12px 50px;background:var(--page) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='%23627e75' fill='none' stroke-width='2'%3E%3Ccircle cx='10' cy='10' r='7.5'/%3E%3Cpath d='m16 16 6 6'/%3E%3C/svg%3E\") no-repeat 17px center / 21px}\n.catalogSearch input::placeholder{font-size:16px;color:var(--note)}\n.wordKeys{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.wordKeys button{min-width:48px;font:600 18px/1.4 var(--book);border:1px solid var(--line);background:var(--page);border-radius:var(--radius);min-height:var(--control);padding:6px 12px;color:var(--teal)}\n#wordKeys.actionWords{display:grid;grid-template-columns:repeat(11,minmax(0,1fr))}\n.wordKeys .baseWord{font:500 16px/1.4 var(--font);color:#37534b;background:var(--tint);border-color:transparent}\n#wordKeys.actionWords .baseWord{min-width:0;padding-inline:0}\n.wordKeys .baseWord:focus-visible{outline-offset:1px}\n#materialSubjects button,#wordKeys[aria-label=\"例句来源\"] button{font:500 16px/1.4 var(--font);padding-inline:14px}\n.wordKeys button[aria-pressed=true],#materialSubjects [aria-pressed=true],#wordKeys[aria-label=\"例句来源\"] [aria-pressed=true]{background:var(--teal);color:white;border-color:var(--teal);font-weight:650}\n.listHeading{margin:22px 0 12px}\n.listHeading h2,.groupName{font:650 22px/1.45 var(--font);letter-spacing:.005em}\n.groupName{font-size:17px;margin:19px 0 10px}\n.listHeading button{font-weight:500;flex-shrink:0}\n.catalogFoot{margin-top:12px}\n.catalogFoot button,.recordStory{padding-inline:0;font-size:16px}\n.eventList,.useTable{border:1px solid var(--line);border-radius:var(--panel);background:var(--page)}\n.eventList>details,.useTable>button,.useRow{width:100%;margin:0;padding:0;border:0;border-radius:0;background:none}\n.eventList>:first-child,.useTable>:first-child{border-top-left-radius:inherit;border-top-right-radius:inherit}\n.eventList>:last-child,.useTable>:last-child{border-bottom-left-radius:inherit;border-bottom-right-radius:inherit}\n.eventList>:not(:first-child),.useTable>:not(:first-child){border-top:1px solid #dfe6df}\n.emptyMessage{padding:8px 16px}\n.useRow{position:relative;display:grid;--context:34%;grid-template-columns:var(--context) minmax(0,1fr) var(--control);align-items:stretch}\n.useContext,.useTerms button{min-height:66px;padding:10px 4px;text-align:left}\n.useContext{grid-row:1;grid-column:1;display:flex;align-items:center;justify-content:space-between;gap:8px;font:500 16px/1.5 var(--font);color:var(--note);padding-inline:24px 8px}\n.useContext .lineArrow{flex:none}\n@media(min-width:861px){\n .useContext .lineArrow{position:absolute;right:24px;top:calc(50% - 4px)}\n .useContext::after{content:'';position:absolute;inset:0 0 0 auto;width:var(--control)}\n .useContext:focus-visible::after{outline:inherit;outline-offset:-3px}\n}\n.useTerms{grid-column:2;grid-row:1;display:grid;grid-template-columns:repeat(var(--columns),minmax(0,1fr))}\n.useTerms button{font:600 20px/1.55 var(--book);color:var(--teal);padding-left:10px}\n.useTerms button:focus-visible,.useContext:focus-visible{outline-offset:-3px}\n.useTerms span{padding-bottom:2px}\n.useTerms .hit span{background:#fae5b3}\n.sentenceRow,.quoteRow,.eventItem>summary{display:grid;grid-template-columns:minmax(0,1fr) auto 18px;align-items:center;gap:18px;text-align:left}\n.useTable .sentenceRow,.useTable .quoteRow,.eventItem>summary{padding:17px 18px 17px 24px;min-height:72px}\n.useTable .sentenceRow{grid-template-columns:minmax(132px,23%) minmax(0,1fr) 18px;gap:22px}\n.plainLine{font:19px/1.65 var(--book);color:var(--ink)}\n.lineNote,.eventTheme{font:500 16px/1.6 var(--font);color:var(--note)}\n.useTable .quoteRow{grid-template-columns:minmax(0,1fr) 18px;gap:6px 18px}\n.quoteRow .lineArrow{grid-row:1/3;grid-column:2}\n.quoteRow .modelText{color:var(--ink);font-size:19px}\n.quoteRow .lineNote{font-size:15px}\n.moreExamples{margin-top:14px}\n.moreExamples strong{display:block;font-size:14px;margin-top:8px}\n.wordHead .saveExample{flex-shrink:0}\n.eventItem>summary{list-style:none;border-radius:inherit}\n.eventItem>summary::-webkit-details-marker{display:none}\n.eventItem>summary{grid-template-columns:minmax(100px,19%) minmax(0,1fr) 18px}\n.eventLead{font:19px/1.7 var(--book);color:var(--ink)}\n.eventTheme{font-weight:500}\n.eventItem[open]>summary{background:#edf4ee}\n.eventItem[open] .lineArrow{transform:rotate(135deg)}\n.eventInside{padding:0 24px 16px}\n.eventInside h3{color:var(--green);font:600 17px/1.6 var(--font);margin:23px 0 5px}\n.eventPrompt{display:grid;grid-template-columns:31% minmax(0,1fr);align-items:baseline;border-bottom:1px dashed var(--line);padding:6px 0;gap:10px}\n.eventPrompt p{margin:0}\n.eventInside h3:nth-of-type(2){color:var(--ink)}\n.eventTitle{color:var(--tone)}\n.eventTitle{text-align:left;font-weight:600;font-size:17px;padding-inline:0;margin-left:-.4em}\n.eventQuote{width:100%;display:block;padding:3px 0;text-align:left;font:600 20px/1.8 var(--book);color:var(--ink);margin:10px 0}\n.eventQuote mark{color:var(--green);background:linear-gradient(transparent 78%,var(--pale) 78%)}\n.eventInside p{color:#415d54}\n.eventInside>.link{min-height:44px;text-align:left;padding-inline:0}\n.eventTopics{border-block:1px solid var(--line);margin:10px 0 4px}\n.eventTopics summary{color:var(--ink);font-size:16px;font-weight:600;min-height:48px}\n.recordStory{margin-top:15px}\n@media(hover:hover){\n .useRow:hover,.useTable>button:hover,.eventItem>summary:hover,.catalogRail button[aria-pressed=false]:hover{background:#f1f6f2}\n .useTerms button:hover span{background:linear-gradient(transparent 72%,#c7e4d4 72%);color:var(--accent)}\n .eventTitle:hover,.catalogFoot button:hover,.eventQuote:hover{text-decoration:underline;text-underline-offset:5px}\n}\n/* 离线版的右侧阅读栏，原句常驻文首，颜色与句中标记一致。 */\n#expressionDetail,.readingSheet,:is(#categorySheet,.categorySheet){background:var(--paper);border:1px solid var(--line);color:var(--ink);padding:0;overflow:auto}\n#expressionDetail::backdrop,.readingSheet::backdrop,:is(#categorySheet,.categorySheet)::backdrop{background:#203c3440}\n:is(#categorySheet,.categorySheet){max-width:440px;width:calc(100% - 24px);border-radius:var(--panel);height:fit-content;margin:auto;max-height:86dvh}\n:is(#mobileCategories,.categoryOptions){display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:13px}\n:is(#mobileCategories,.categoryOptions) button{font-size:16px;min-height:46px;color:var(--ink);border-radius:var(--radius)}\n:is(#mobileCategories,.categoryOptions) button[aria-pressed=true]{color:white;background:#224f44;font-weight:600}\n#expressionDetail{position:fixed;inset:0 0 0 auto;margin:0;width:min(612px,97vw);max-width:100%;height:100dvh;max-height:100dvh;border-radius:0;border-width:0 0 0 1px;scroll-padding:75px 0}\n#expressionDetail[open]{display:flex;flex-direction:column}\n.sheetHead,.sheetFoot{display:flex;justify-content:space-between;align-items:center;gap:12px;position:sticky;z-index:3;flex:none}\n.sheetHead{top:0;min-height:70px;background:var(--page);border-bottom:1px solid var(--line);padding:9px 26px}\n.sheetHead h2{font:650 19px/1.5 var(--font)}\n.sheetHead button{display:flex;align-items:center;gap:6px;padding:0;color:var(--note);font-size:14px;flex:none}\n.sheetHead button span{font:22px/1 var(--font)}\n.sheetFoot{bottom:0;margin:0 26px;padding:13px 0 calc(13px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--paper)}\n.sheetFoot button{font-size:15px;padding:0}\n#keepGroup{margin-left:auto;color:white;background:var(--green);border-radius:var(--radius);padding-inline:14px;font-weight:600;flex-shrink:0}\n#keepGroup[aria-pressed=true]{background:var(--pale);color:var(--green)}\n#expressionResults{padding:24px 26px 0;flex:none}\n#expressionResults .wordScene:first-child{border:0;padding:0}\n.detailKeys{margin:0 0 9px;gap:10px}\n.detailKeys button{min-width:78px;min-height:46px;padding:8px 15px;font-size:20px}\n.originalLine{display:flex;align-items:baseline;gap:14px;padding:13px 0;border-top:1px solid var(--line);margin-top:13px}\n.originalLine:first-child{margin-top:0;border:0;padding-top:0}\n.originalLine span{color:var(--note);flex:none;font-size:14px}\n.wordPlain{font:600 20px/1.6 var(--book);margin:0}\n.wordWhy,.compareWords{font:400 16px/1.75 var(--font);color:#415d54;padding:0;margin:0 0 12px;background:none}\n.wordSteps{display:block;padding:0}\n.wordChoice,.tint0{--tone:var(--green);--wash:var(--pale)}\n.tint1{--tone:var(--brown);--wash:var(--apricot)}\n.tint2{--tone:var(--blue);--wash:var(--mist)}\n.wordChoice{display:block;padding:16px 20px;margin-bottom:12px;border:1px solid var(--line);border-radius:var(--panel);background:var(--page)}\n.wordHead{display:flex;align-items:center;flex-wrap:nowrap;gap:9px;color:var(--tone)}\n.wordHead h3,#expressionResults .wordHead h3{display:flex;gap:11px;align-items:center;color:var(--tone);font:600 16px/1.55 var(--font)}\n.numberTag,.saveExample{background:var(--wash);color:var(--tone);border-radius:var(--radius)}\n.numberTag{display:grid;place-items:center;min-width:30px;height:29px;font:italic bold 16px/1 Georgia,serif}\n.saveExample{padding:5px 10px;min-height:var(--control);font-size:14px;white-space:nowrap;font-weight:600;display:flex;align-items:center;gap:5px}\n.saveExample:before,.readActions [data-star]:before,#reader .bar #keep:before{content:\"\";width:14px;height:16px;display:inline-block;background:currentColor;mask:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M5 4q0-2 2-2h10q2 0 2 2v17l-7-4-7 4z' stroke='black' stroke-width='1.8' fill='none' stroke-linejoin='round'/%3E%3C/svg%3E\") center / contain no-repeat}\n.saveExample:hover{color:var(--tone)}\n.saveExample[aria-pressed=true]{background:var(--tone);color:white}\n.saveExample[aria-pressed=true]:before,.readActions [data-star][aria-pressed=true]:before,#reader .bar #keep[aria-pressed=true]:before{mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12l5 5L20 6'/%3E%3C/svg%3E\") center / contain no-repeat}\n.wordChoice .modelText,.quoteRef .modelText{font:600 20px/1.8 var(--book);margin:7px 0 0;text-wrap:pretty}\n.wordChoice .wordWhy{margin:8px 0 0}\n.modelText mark{color:var(--tone,var(--green));background:linear-gradient(transparent 78%,var(--wash,var(--pale)) 78%);box-decoration-break:clone;-webkit-box-decoration-break:clone}\n.shorter,.quoteRef{margin-top:12px;padding:0;border-top:1px dashed var(--line)}\n.shorter+.quoteRef{margin-top:0}\n.wordSteps>.quoteRef{border-top-style:solid}\n.wordScene summary,.wordChoice summary{font:400 15px/1.55 var(--font);color:var(--tone,var(--green));min-height:var(--control);padding:10px 0 5px;list-style:none}\n.wordScene summary::-webkit-details-marker,.wordChoice summary::-webkit-details-marker{display:none}\n.wordScene summary:after,.wordChoice summary:after,#toggleCategories:after{content:'';display:inline-block;width:7px;height:7px;margin:0 0 3px 12px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}\n.wordScene [open]>summary:after,.wordChoice [open]>summary:after{transform:rotate(225deg);margin-bottom:0}\n.quoteRef .modelText,.shorter .modelText{font-size:18px;border-left:none;padding:0;margin:4px 0}\n#notes .wordPlain{margin:10px 0;font-size:17px;font-weight:400}\n#notes .wordStep>span{color:var(--tone)}\n#notes .wordStep{align-items:baseline;margin:5px 0}\n#notes .wordStep .modelText{font-size:18px;margin:0}\n#notes .collectedGroup .wordStep{display:block;padding:9px 0;margin:0;border-top:1px solid var(--line)}\n#notes .collectedGroup .modelText{margin-top:5px}\n#notes .collectedGroup .wordHead h3{font-family:var(--font);font-size:15px}\n#notes .collectedGroup>h3{font-size:20px}\n#notes .collectedGroup .wordWhy{border-top:1px solid var(--line);padding-top:12px}\n#notes .wordStep .wordWhy{border:0;padding:0}\n#notes .collectionTabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}\n#notes .collectionTabs button{min-width:112px;min-height:var(--control);padding:6px 12px;font:500 15px/1.5 var(--font);background:var(--tint);color:var(--ink)}\n#notes .collectionTabs button[aria-pressed=true]{color:var(--page);background:var(--green)}\n.readActions{display:flex;align-items:center;gap:10px 16px}\n.readActions button{padding-inline:4px;min-height:44px}\n.readActions button:first-child{padding-left:0}\n.readActions [data-star]{margin-left:auto;font-weight:500}\n.readActions [data-star][aria-pressed=true]{text-decoration:underline;text-underline-offset:5px}\n.entry .paragraphHit{color:var(--note);padding-left:0;text-align:left;overflow-wrap:anywhere;max-width:100%;font-size:14px}\n#notes .wordChoice .wordWhy{font-size:15px}\n@media(prefers-reduced-motion:no-preference){\n #expressionDetail[open]{animation:appearSheet .15s ease-out}\n @keyframes appearSheet{from{transform:translateX(12px)}to{transform:translateX(0)}}\n}\n@media(min-width:861px) and (max-width:1080px){\n :root{--rail:152px;--gap:24px;--gutter:24px}\n .catalogRail{padding-right:14px}\n .catalogRail button{padding:9px 12px}\n .useRow{--context:32%}\n .useContext{padding-left:17px}\n .useTerms button{font-size:18px;padding-inline:3px}\n .wideTerms .useTerms{display:flex;flex-wrap:wrap}\n .wideTerms .useTerms button{flex:1 0 auto;min-height:var(--control)}\n}\n@media(max-width:860px){\n :root{--gutter:16px;--space-top:16px}\n .head{min-height:52px;flex-wrap:nowrap;gap:0}\n .head .brand{font-size:20px;gap:6px}\n .brand svg{width:21px}\n .head .brand span{display:none}\n .head .saves{font-size:14px}\n .head nav button{min-height:54px}\n .head nav button[aria-pressed=true]:after{left:20%;right:20%}\n main.wrap>:is(#smartPanel,#express,#read,#notes){margin-bottom:24px}\n #expressionStart .catalogTop{background:var(--page);margin:calc(-1 * var(--space-top)) calc(-1 * var(--gutter)) 16px;position:sticky;top:0;z-index:4;padding-inline:var(--gutter)}\n .upgradeModes{display:grid;width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:0}\n .upgradeModes button{min-height:46px;font-size:16px}\n .upgradeModes [aria-pressed=true]:after{left:8%;right:8%}\n .catalogTop{margin-bottom:16px;min-height:var(--control)}\n .catalogTop h1{font-size:22px}\n .catalogGrid{display:block}\n #notes .notebookTools{padding:0;border:0}\n #notes .notebookTools .actions{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px}\n #notes .notebookTools .actions button{padding-inline:5px}\n #notes .notebookTools .actions .go{padding-inline:10px}\n .sheetFoot .saveNotice,#reader .saveNotice{font-size:13px}\n #notes .notebookTools .go{padding-inline:14px}\n #notes .notebookTools .muted{margin:8px 0 16px}\n #notes .collectionTabs button{flex:1 0 auto;min-width:0;padding-inline:8px}\n #read .readingHero{padding:10px 14px 4px}\n #read .readQuote{font-size:18px}\n .pickActions :is(.jumpText,.swapQuote){font-size:14px}\n :is(#express,#read,#start) :is(button,summary,select,input,textarea){scroll-margin-block:58px 72px}\n .head nav button:focus-visible,.upgradeModes button:focus-visible{outline-offset:-3px}\n #writingCategories{display:none}\n :is(#materialGroups,#readTopics){grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;border:0;border-bottom:1px solid var(--line);padding:0 0 14px;margin-bottom:14px}\n :is(#materialGroups,#readTopics) button{justify-content:center;padding:5px 1px;font-size:clamp(14px,3.9vw,16px);min-height:var(--control);border-radius:var(--radius)}\n :is(#materialGroups,#readTopics) [aria-pressed=false]{background:var(--tint);color:var(--ink)}\n :is(#materialGroups,#readTopics) button:after{display:none}\n .mobileMenuBar{display:flex;align-items:center;justify-content:space-between;margin:5px 0 6px}\n .mobileMenuBar button{font-size:14px;padding:5px 0;min-height:var(--control)}\n #toggleCategories:before,#showEvery:before{content:\"\";background:currentColor;display:inline-block;margin:0 6px 0 0;width:13px;height:10px;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 1h2m2 0h10M0 5h2m2 0h10M0 9h2m2 0h10' stroke='black'/%3E%3C/svg%3E\") center / contain no-repeat}\n #toggleCategories:after{margin-left:8px;width:6px;height:6px}\n #shortQuotes[aria-pressed=true]{font-weight:600}\n .catalogSearch{gap:8px;margin-bottom:0}\n #materialSearch{margin-bottom:13px}\n .catalogSearch input{height:48px;font-size:16px;padding:8px 8px 8px 36px;background-size:17px;background-position:12px center}\n .catalogSearch input::placeholder{font-size:14px}\n .catalogSearch .go{min-width:72px;height:48px;letter-spacing:0;padding:0 10px;font-size:15px}\n .wordKeys{gap:6px}\n .wordKeys button{min-width:var(--control);padding:6px 10px;font-size:17px}\n .listHeading{margin:16px 0 11px}\n .listHeading h2{font-size:20px}\n .useRow{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto;padding:2px 16px 6px}\n .useContext{padding:6px 2px 0 0;font-size:15px;min-height:var(--control)}\n .useTerms{grid-column:1/-1;grid-row:2;gap:8px}\n .useTerms button{min-height:var(--control);font-size:19px;padding:0 0 4px}\n .wideTerms .useTerms{display:flex;flex-wrap:wrap}\n .wideTerms .useTerms button{flex:1 0 auto;min-height:44px}\n .useTerms span{white-space:normal;word-break:normal}\n #wordKeys[aria-label=\"例句来源\"] button{white-space:nowrap}\n .eventItem>summary{padding:15px;gap:8px}\n .catalogFoot button{font-size:14px}\n .eventItem{scroll-margin-top:12px}\n .eventInside{padding:0 16px 12px}\n .eventPrompt{display:block;padding:3px 0 12px}\n .eventItem>summary,.useRow,.eventTitle,.sentenceRow,.quoteRow,.wordKeys button{scroll-margin-bottom:calc(70px + env(safe-area-inset-bottom))}\n}\n@media(max-width:600px){\n .detailKeys button{min-height:45px;min-width:53px;padding:7px 12px;font-size:18px}\n #wordKeys{gap:6px}\n #wordKeys button{min-width:var(--control);padding:5px 9px}\n #wordKeys.actionWords{grid-template-columns:repeat(7,minmax(0,1fr))}\n .useTable .sentenceRow,.useTable .quoteRow,.eventItem>summary{grid-template-columns:minmax(0,1fr) 12px;gap:4px 8px;padding:13px 14px}\n :is(.sentenceRow,.quoteRow,.eventItem>summary) .lineArrow{grid-column:2;grid-row:1/3}\n .lineNote{font-size:15px;font-weight:500}\n .eventLead{font-size:18px;line-height:1.65;text-wrap:pretty}\n .eventTheme,.quoteRow .lineNote{text-align:left;font-size:14px}\n .plainLine{font-size:18px}\n .listHeading h2{font-size:19px}\n #expressionDetail{scroll-padding:60px 0;width:calc(100vw - 12px)}\n #expressionResults{padding:17px 15px 0}\n .sheetHead{min-height:58px;padding:6px 15px}\n .sheetHead h2{font-size:17px}\n .sheetFoot{margin:0 15px;padding:10px 0 calc(10px + env(safe-area-inset-bottom))}\n .sheetFoot button{font-size:14px}\n .wordChoice{padding:12px 14px}\n .wordHead h3{gap:8px}\n .wordWhy,.compareWords{font-size:15px}\n .wordPlain,.wordChoice .modelText{font-size:18px}\n .originalLine{margin-top:11px;padding:12px 0}\n .numberTag{min-width:27px;height:27px;font-size:15px}\n .saveExample{padding:5px 8px;font-size:14px}\n #materialSubjects{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n #materialSubjects.wordKeys button{padding-inline:1px;font-size:clamp(14px,4vw,16px)}\n .eventItem>summary{scroll-margin-top:12px}\n .catalogTools{gap:7px}\n .catalogTools button{font-size:14px;padding:6px 11px;min-height:var(--control)}\n #materialSubjects button,#wordKeys[aria-label=\"例句来源\"] button{font-size:15px;min-width:0;padding:6px 11px}\n #wordKeys[aria-label=\"例句来源\"]{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}\n #wordKeys[aria-label=\"例句来源\"] button{padding:6px 1px;font-size:14px}\n .lineArrow{width:7px;height:7px}\n .eventInside{padding:0 13px 12px}\n .eventInside h3{font-size:17px;margin-top:17px}\n .eventTitle{font-size:16px}\n .eventQuote,.quoteRow .modelText{font-size:18px}\n .eventInside .actions{gap:0 12px;justify-content:flex-start}\n .eventInside .actions button{padding-left:0}\n .eventInside p{font-size:15px}\n\n}\n@media(max-width:379px){\n :root{--gutter:12px}\n .catalogTop h1{font-size:20px}\n .useRow{padding-inline:12px}\n .useTerms button{font-size:18px}\n #wordKeys.actionWords{gap:4px}\n .wordPlain{text-wrap:pretty}\n .wordHead h3,#expressionResults .wordHead h3{font-size:15px}\n .saveExample:before{display:inline-block}\n .catalogTools button{font-size:13px;padding:5px 9px}\n #materialSubjects button{padding-inline:9px;font-size:14px}\n}\n@media(max-width:355px){\n #wordKeys.actionWords{grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}\n}\n/* 入选摘句与原文对读 */\n.quoteRow .lineNote{display:flex;align-items:baseline;flex-wrap:wrap;gap:1px 0}\n.excerptFocus{display:inline-flex;align-items:center;white-space:nowrap;font-weight:400;color:var(--note)}\n.excerptFocus:before{content:\"\";width:3px;height:3px;margin:0 11px;border-radius:50%;background:#87a397}\n.excerptActions{display:flex;gap:12px;align-items:center}\n.readBase,.crossRead{padding-inline:0}\n.excerptTitle,.readingTitle,#expressionResults .readingTitle,#expressionResults .excerptTitle{font:600 17px/1.6 var(--font);color:var(--green)}\n.readingTitle{margin:18px 0 10px}\n.readingNote{color:var(--ink);line-height:1.75;margin-bottom:14px}\n.readingNote strong{color:var(--green)}\n.readingSet{border-top:1px solid var(--line);margin-top:20px}\n.passage .modelText{font:600 19px/1.8 var(--book)}\n.passage .link{padding-left:0;min-height:44px;text-align:left}\n#reader #full{margin-top:0;padding-top:0;border:0}\n#reader .bar button[aria-pressed=true]{font-weight:700;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}\n#full .target:has(.readingWord){background:var(--page);box-shadow:0 0 0 4px var(--page)}\n#reader .readingWord{background:var(--green);color:var(--page);font-weight:700;border-radius:3px;box-shadow:0 0 0 2px var(--green)}\n.excerptCard .link,.excerptActions .link{padding-left:0;text-align:left}\n.excerptActions .saveExample{margin-left:auto}\n.excerptActions{padding-top:8px}\n.singleExcerpt>.excerptCard:first-child{background:transparent;border:0;padding:0}\n.singleExcerpt>.excerptCard:first-child .modelText{font-size:23px;margin:17px 0;color:var(--ink)}\n.singleExcerpt>.excerptCard:first-child .wordWhy{padding-top:15px;border-top:1px solid var(--line)}\n.wordScene .quoteRef>summary,.wordChoice .quoteRef>summary{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.wordScene .quoteRef>summary:after,.wordChoice .quoteRef>summary:after{flex:none;margin-right:3px}\n.readingRoutes{border-top:1px solid var(--line)}\n.readingRoutes button{width:100%;display:grid;text-align:left;grid-template-columns:minmax(0,1fr) 16px;gap:10px;padding:13px 0;align-items:center;border-bottom:1px solid var(--line);font-size:16px}\n.singleExcerpt .wordKeys{padding-bottom:16px}\n#expressionDetail .sheetFoot{margin-top:auto}\n.singleExcerpt .excerptCard .modelText,.excerptCard .wordHead h3{overflow-wrap:anywhere}\n@media(max-width:600px){\n .listHeading .readBase{padding-inline:0;font-size:14px}\n .excerptTitle,#expressionResults .excerptTitle,#expressionResults .readingTitle{font-size:16px}\n .singleExcerpt>.excerptCard:first-child .modelText{font-size:20px;margin:13px 0}\n .readingNote{font-size:15px}\n .readingRoutes button{font-size:15px}\n .listHeading{gap:7px}\n .excerptFocus:before{margin:0 8px}\n}\n@media(max-width:365px){\n #useSearch #phrase::placeholder{font-size:13px}\n}\n\n.wordCompare{margin-top:18px;padding-top:14px;border-top:1px solid var(--line,#d9e0dc)}\n.wordCompare .readingNote{margin:6px 0 0}\n@media(max-width:860px){\n .sheetHead button,.sheetFoot button{min-height:44px}\n #wordKeys.actionWords button{font-family:var(--font);font-size:16px;font-weight:500}\n #wordKeys.actionWords button[aria-pressed=true]{font-weight:700}\n}\n\n/* 目录、阅读、素材库与句子面板共用。基础变量在首页加载，进入栏目无需重新定义。 */\n.tint3{--tone:var(--ink);--wash:var(--tint)}\n:focus-visible{outline:3px solid var(--green);outline-offset:2px}\nbutton:focus-visible[aria-pressed=true],button.go:focus-visible{outline-offset:2px}\nbutton,input,textarea,select,summary{scroll-margin-block:64px 98px}\n:is(#phrase,#query,#scope,#quickText,#titleInput):focus-visible{outline-color:var(--green)}\n:is(.catalogSearch,.searchline) :is(input,select){min-width:0;min-height:var(--control);border-radius:var(--radius);font:16px/1.55 var(--font);color:var(--ink)}\n:is(.catalogSearch,.searchline) button,.readActions button,.actions button,.sheetHead button,.sheetFoot button,.bar button{min-height:var(--control)}\n:is(.catalogTop,.listHeading,.catalogFoot) button:not(.go):not([aria-pressed=true]){color:var(--green)}\n.listHeading button.readBase,.listHeading .clearAll,#reset,.clearAll,[data-clear]{min-height:var(--control);font:500 15px/1.55 var(--font);color:var(--green)}\n.listHeading>button,.listHeading>.readBase{flex-shrink:0}\n.emptyMessage,.emptyResult{font:16px/1.7 var(--font);color:var(--note);padding:18px 0}\n#read .emptyResult{border-top:1px solid var(--line)}\n.emptyResult p{margin:0}\n#notes .wordPlain,.originalLine .wordPlain,.wordLesson .originalLine .wordPlain{color:var(--ink);font:400 18px/1.65 var(--book)}\n:is(.originalLine,.wordLesson .originalLine)>span{font:500 14px/1.6 var(--font);color:var(--note);flex:none}\n.saveExample,.readActions [data-star],#reader .bar #keep{display:inline-flex;align-items:center;justify-content:center;gap:5px;color:var(--tone,var(--green));background:var(--wash,var(--pale));border-radius:var(--radius);font:600 14px/1.45 var(--font);min-height:var(--control);white-space:nowrap;padding:6px 11px;text-decoration:none}\n.saveExample:before{display:inline-block;flex:none}\n.saveExample[aria-pressed=true],.readActions [data-star][aria-pressed=true],#reader .bar #keep[aria-pressed=true]{color:white;background:var(--tone,var(--green));text-decoration:none}\n.saveExample[aria-pressed=true]:before{display:inline-block}\n#reader .bar #keep{padding:5px 8px;flex-shrink:0}\n#reader .bar button:is(#bodyBtn,#analysis)[aria-pressed=true]{color:var(--green);font-weight:700}\n#notes .collectedGroup .wordStep{padding-block:13px 14px}\n#notes .collectedGroup .wordStep:first-child{border-top:0}\n#notes .writingGroup{padding:15px 18px 3px}\n#notes .writingGroup .savedTopic{margin:0 0 12px;font:650 17px/1.5 var(--font);color:var(--ink)}\n#notes .writingGroup .savedLabel{font:500 14px/1.6 var(--font);color:var(--note);margin:0 0 3px}\n#notes .writingGroup .wordPlain{margin:0 0 13px}\n#notes .writingGroup .wordStep{border-top:1px solid var(--line)}\n#notes .writingGroup .savedChoice{font:600 14px/1.6 var(--font);color:var(--tone);margin:0 0 4px}\n#notes .writingGroup .modelText{color:var(--ink);font:600 var(--example-size)/1.8 var(--book);margin:0;overflow-wrap:anywhere}\n#notes .writingGroup .wordStep+.wordStep{border-top-style:dashed}\n.clipTools{display:flex;align-items:center;position:relative;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin:10px 0 0;padding-top:8px;border-top:1px solid var(--line)}\n.clipTools button.copy{display:inline-flex;align-items:center;justify-content:center;gap:5px;color:var(--tone,var(--green));font:500 14px/1.55 var(--font);border-radius:var(--radius);padding:6px 10px;min-height:var(--control);min-width:62px}\n.clipTools .copy svg{width:17px;height:17px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}\n.clipTools .copyNotice:not(.failed){position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.clipTools .copyNotice.failed{font-size:14px;color:var(--ink);flex-basis:100%;padding:6px 9px;background:var(--pale)}\n.clipTools [data-save-slot]{display:inline-flex}\n#notes .writingGroup .clipTools{border:0;margin:5px 0 0;padding:0}\n#notes .collectedGroup .wordStep:last-child{padding-bottom:11px}\n@media(hover:hover){\n .clipTools button.copy:hover{background:var(--wash);color:var(--tone)}\n .saveExample:hover,.readActions [data-star]:hover,#reader .bar #keep:hover{box-shadow:inset 0 0 0 1px var(--tone,var(--green));text-decoration:none}\n}\n@media(max-width:860px){\n #notes .writingGroup{padding:14px 16px 2px}\n .catalogTop h1{font:650 22px/1.45 var(--font)}\n #reader .bar #keep{font-size:14px}\n #notes .writingGroup .wordStep{padding-block:11px}\n}\n@media(max-width:475px){\n #reader .bar #keep{padding:5px 6px}\n \n .readActions{gap:4px 9px}\n #notes .writingGroup{padding-inline:14px}\n .readActions [data-star],.saveExample{padding-inline:8px}\n}\n@media(max-width:374px){\n #reader .bar #keep{font-size:13px;padding-inline:5px;min-width:44px}\n #reader .bar{column-gap:2px}\n #reader .bar button:not(#keep){padding-inline:2px;font-size:14px}\n #notes .writingGroup{padding-inline:12px}\n .clipTools{gap:4px}\n .readActions button{padding-inline:2px}\n}\n@media(forced-colors:active){\n .saveExample[aria-pressed=true],button[data-method][aria-pressed=true],.readActions [aria-pressed=true],#keep[aria-pressed=true]{outline:2px solid Highlight;outline-offset:-3px}\n .modelText mark{text-decoration:underline}\n}\n\n#notes .writingGroup .modelText{text-wrap:balance}\n#notes .writingGroup .wordPlain{color:#3e5650}\n#expressionResults .wordStep .modelText{text-wrap:pretty}\n#reader .bar #keep[aria-pressed=true]:before{display:inline-block}\n@media(max-width:374px){#reader .bar #keep:before,#reader .bar #keep[aria-pressed=true]:before{display:none}}\n\n/* 标题负责定位，内容负责阅读。操作与附加信息保持次级字重。 */\n.catalogTop h1,#materialGroups .listHeading h2,.listHeading h2,#counts h2,.sectionTitle h2{letter-spacing:0}\n#materialGroups .listHeading,.listHeading{row-gap:8px}\n.catalogTools button.manual,#read .catalogTop .manual{font-weight:500;border-color:var(--line);color:var(--green);background:var(--page)}\n#materialGroups .useContext,#materialGroups .lineNote,.useRow .useContext,.quoteRow .lineNote{font:500 14px/1.6 var(--font);color:var(--note)}\n#materialGroups .plainLine{font:500 18px/1.7 var(--book);text-wrap:pretty}\n#read .entry,#notes .entry,#results .entry{padding-top:20px;padding-bottom:16px}\n.entry .cardHead{align-items:baseline}\n.entry .cardHead .title{font:650 21px/1.5 var(--book);padding-block:6px;min-height:44px}\n.entry .cardHead .label{font:500 13px/1.55 var(--font);background:transparent;color:var(--note);padding:0;max-width:45%;text-align:right}\n.entry .cardHead .label.green{color:var(--green)}\n.entry .cardHead+p{margin:4px 0 9px;font:400 16px/1.75 var(--font);color:#354c45}\n.entry .chips.entryMeta{gap:5px 0;margin:7px 0 10px;align-items:center}\n.entry .entryMeta .label{display:inline-flex;align-items:center;min-height:21px;background:transparent;padding:0;border-radius:0;font:400 14px/1.5 var(--font);color:var(--note)}\n.entry .entryMeta .label+.label:before{content:\"·\";margin-inline:8px;color:#69837a}\n.entry .entryMeta .label.green{color:var(--green)}\n.entry .entryMeta .label.purple{color:var(--blue)}\n.entry .readActions{margin:7px 0 0;gap:5px 16px}\n.entry .readActions button:first-child{font-weight:600;color:var(--green)}\n.entry .readActions .studylink{font-weight:400;color:var(--note)}\n#read .entry .readActions button,.entry .readActions button{font-size:15px}\n.entry .readActions [data-star],#read .entry .readActions [data-star]{font-size:14px}\n#results .lesson{align-items:baseline;line-height:1.7;gap:8px 12px}\n#results .entry .lesson .label{padding:2px 7px;font-size:14px}\n#results .entryActions{color:var(--note);font-size:14px;margin-top:4px}\n#results .entryActions summary{font-weight:400;font-size:14px}\n#read #moreFilters{margin-top:2px}\n#read #moreFilters>summary{font:500 15px/1.6 var(--font);min-height:44px;padding-block:10px}\n#read #counts{margin-top:12px;margin-bottom:6px}\n#read #counts h2{font:600 18px/1.6 var(--font)}\n#read #excerptTail{margin:26px 0 0}\n#excerptTail:has(#readingPick[hidden]),#excerptTail:has(#readingPick:empty){display:none}\n#read #excerptTail>h2{font:600 18px/1.55 var(--font);margin:0 0 12px}\n#read #readingPick .readQuote{font:500 18px/1.75 var(--book)}\n.wordHeading .wordExtras{display:flex;align-items:center;gap:8px 20px;flex-wrap:wrap}\n.wordHeading .wordExtras button.readBase{font:500 14px/1.5 var(--font);padding:0;min-height:44px;color:var(--green)}\n.wordHeading .wordExtras .readBase+.readBase{position:relative}\n.wordHeading .wordExtras .readBase+.readBase:before{content:\"\";display:block;position:absolute;left:-10px;top:15px;width:1px;height:14px;background:var(--line)}\n.listHeading.wordHeading{margin-bottom:9px}\n.wordSteps .wordStep .wordHead h3,#expressionResults .wordHead h3{font-size:15px}\n#expressionResults .wordStep .modelText{font-weight:550}\n#expressionResults .wordLesson .wordStep{margin-bottom:13px}\n#expressionResults .readingTitle,#expressionResults .excerptTitle,.singleExcerpt>.excerptCard .wordHead h3{font:500 15px/1.6 var(--font);color:var(--note)}\n#expressionResults .singleExcerpt .modelText{font:600 var(--example-size)/1.8 var(--book);margin:11px 0 15px}\n#expressionResults .singleExcerpt>.excerptCard .wordWhy{font:400 15px/1.75 var(--font);color:var(--note);padding-top:12px}\n#reader .bar #close,#reader .bar #font,#reader .bar button[aria-pressed=false]{font-weight:400;color:var(--note)}\n#reader .bar button[aria-pressed=true]:not(#keep){font-weight:600;color:var(--green)}\n#notes .writingGroup .savedTopic{font:600 16px/1.5 var(--font);margin-bottom:11px}\n#notes .writingGroup .savedLabel{font-size:14px;color:var(--note)}\n#notes .writingGroup .wordPlain{font:400 18px/1.65 var(--book);color:#4c605a;margin:2px 0 12px}\n#notes .writingGroup .savedChoices{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0 0;border-top:1px solid var(--line)}\n#notes .writingGroup .savedChoices~.wordStep{border:0;margin:0;padding-top:12px}\n#notes .writingGroup .wordStep[hidden]{display:none!important}\n#notes .writingGroup .savedChoices button{padding:6px 12px;min-height:44px;background:var(--wash);color:var(--tone);font:500 15px/1.5 var(--font);border-radius:var(--radius)}\n#notes .writingGroup .savedChoices button[aria-pressed=true]{background:var(--tone);color:white;font-weight:600}\n#notes .writingGroup .modelText{font-weight:600;text-wrap:pretty}\n#notes .writingGroup .clipTools{margin-top:12px}\n#notes .writingGroup .savedChoice{font-weight:500}\n#notes .writingGroup .saveExample{font-weight:500}\n#notes .writingGroup+.writingGroup{margin-top:18px}\n#notes .notebookTools .actions button:not(.go){font-weight:500;color:var(--green)}\n@media(max-width:860px){\n .entry .cardHead .title{font-size:20px}\n .entry .chips.entryMeta .label{font-size:13px}\n .entry .entryMeta .label+.label:before{margin-inline:6px}\n #read .entry,#results .entry,#notes .entry{padding-block:12px 14px}\n .entry .cardHead+p{font-size:15px}\n .entry .readActions{margin-top:6px}\n #read #moreFilters{margin-top:0;border-top:0;padding-top:0}\n #read #readTopics{margin-bottom:5px}\n .listHeading.wordHeading{display:block;margin-top:18px;margin-bottom:8px}\n .listHeading.wordHeading .wordExtras{margin:2px 0 0}\n .listHeading.wordHeading h2{font-size:19px;line-height:1.55}\n #notes .writingGroup .savedChoices{gap:6px}\n #notes .writingGroup .savedChoices button{padding-inline:10px;font-size:14px}\n}\n@media(max-width:600px){\n #wordKeys.actionWords{grid-template-columns:repeat(6,minmax(0,1fr))}\n}\n@media(max-width:340px){\n #wordKeys.actionWords{grid-template-columns:repeat(5,minmax(0,1fr))}\n}\n@media(max-width:379px){\n .entry .chips.entryMeta .label{font-size:13px}\n #read .entry .readActions{gap:4px 10px}\n #notes .writingGroup .savedChoices button{padding-inline:7px}\n}\n";
 document.head.insertBefore(catalog,document.getElementById('entryCss'));
 document.getElementById('workspaceSlot').outerHTML="<main class=\"wrap\" id=\"workspace\" hidden>\n<section id=\"smartPanel\">\n <div id=\"start\">\n  <div class=\"catalogTop\">\n   <h1>素材分类</h1>\n   <div class=\"catalogTools\">\n    <button class=\"manual\" aria-expanded=\"false\" aria-controls=\"materialSearch\">搜素材</button>\n    <button class=\"manual\" aria-expanded=\"false\" aria-controls=\"ask\">输入作文题</button>\n   </div>\n  </div>\n  <form id=\"materialSearch\" class=\"catalogSearch\" hidden>\n   <input id=\"materialKey\" type=\"search\" placeholder=\"搜人物、经历或写法\" aria-label=\"搜人物、经历或写法\" maxlength=\"160\">\n   <button type=\"submit\" class=\"go\">查找</button>\n  </form>\n  <form id=\"ask\" hidden><label class=\"hidden\" for=\"prompt\">作文题目或材料</label>\n   <textarea id=\"prompt\" autocomplete=\"off\" placeholder=\"输入题目，或粘贴作文材料和要求…\" rows=\"2\" required maxlength=\"6000\"></textarea>\n   <div id=\"limits\" hidden><label for=\"extra\">一定要写什么，哪些内容不能写？</label><textarea id=\"extra\" placeholder=\"比如，必须是初一亲身经历的事\" rows=\"2\" maxlength=\"1000\"></textarea></div>\n   <div class=\"tools\"><button type=\"button\" id=\"more\" aria-controls=\"limits\" aria-expanded=\"false\">＋ 补充限制</button><button type=\"reset\" class=\"muted\">清空</button><button class=\"go\" id=\"submit\">开始审题</button></div>\n  </form>\n  <div class=\"catalogGrid\">\n   <div class=\"catalogRail\" id=\"materialGroups\" role=\"group\" aria-label=\"素材分类\"></div>\n   <div class=\"catalogMain\">\n    <div id=\"materialSubjects\" class=\"wordKeys\" role=\"group\" aria-label=\"具体人物和事情\"></div>\n    <div id=\"materialList\"></div>\n   </div>\n  </div>\n </div>\n <section id=\"results\" tabindex=\"-1\" hidden></section>\n</section>\n<section id=\"express\" hidden>\n <div id=\"expressionStart\">\n  <h1 class=\"hidden\">表达升级</h1>\n  <div class=\"catalogTop\">\n   <div class=\"upgradeModes\" role=\"group\" aria-label=\"升级方式\">\n    <button data-upgrade=\"word\" aria-pressed=\"true\">词语升级</button>\n    <button data-upgrade=\"sentence\" aria-pressed=\"false\">句子升级</button>\n    <button data-upgrade=\"quote\" id=\"shortQuotes\" aria-pressed=\"false\">例句库</button>\n   </div>\n\n  </div>\n  <div id=\"writingHost\" hidden></div>\n  <div class=\"catalogGrid\" id=\"legacyExpressions\">\n   <div class=\"catalogRail\" id=\"writingCategories\" role=\"group\" aria-label=\"描写分类\"></div>\n   <div class=\"catalogMain\">\n    <form id=\"useSearch\" class=\"catalogSearch\" role=\"search\">\n     <input type=\"search\" id=\"phrase\" aria-label=\"搜基础词或情境\" maxlength=\"300\" autocomplete=\"off\" placeholder=\"搜基础词或情境\">\n     <button type=\"submit\" class=\"go\" id=\"searchUses\">查词</button>\n    </form>\n    <div class=\"mobileMenuBar\">\n     <button id=\"toggleCategories\" aria-haspopup=\"dialog\" aria-controls=\"categorySheet\"></button>\n    </div>\n    <div id=\"wordKeys\" class=\"wordKeys\" role=\"group\" aria-label=\"基础词\"></div>\n    <div id=\"useList\"></div>\n    <div class=\"catalogFoot\"><button id=\"showEvery\">全部分类</button><button id=\"browseQuotes\">例句库</button></div>\n   </div>\n  </div>\n </div>\n <dialog id=\"categorySheet\" aria-labelledby=\"categoryTitle\">\n  <div class=\"sheetHead\"><h2 id=\"categoryTitle\">描写分类</h2><button id=\"closeCategories\">关闭 ×</button></div>\n  <div id=\"mobileCategories\"></div>\n </dialog>\n <dialog id=\"expressionDetail\" aria-labelledby=\"sheetTitle\">\n  <div class=\"sheetHead\"><h2 id=\"sheetTitle\"></h2><button id=\"backToSamples\">关闭 <span aria-hidden=\"true\">×</span></button></div>\n  <section id=\"expressionResults\" tabindex=\"-1\" aria-label=\"表达升级示范\"></section>\n  <div class=\"sheetFoot\"><div class=\"saveNotice\" id=\"sheetAlert\" hidden></div><button id=\"goRelated\"></button><button id=\"keepGroup\"></button></div>\n </dialog>\n</section>\n<section id=\"read\" hidden>\n<div class=\"catalogTop\"><h1>范文库</h1><button class=\"manual\" aria-expanded=\"false\" aria-controls=\"searchShelf\">搜索范文</button></div>\n<div class=\"catalogGrid\">\n<div id=\"readTopics\" class=\"catalogRail\" role=\"group\" aria-label=\"范文分类\"></div>\n<div class=\"catalogMain\">\n<div id=\"searchShelf\" hidden><div class=\"searchline\"><input id=\"query\" type=\"search\" placeholder=\"搜奶奶、凡人微光、托物言志…\" aria-label=\"检索范文\"><select id=\"scope\" aria-label=\"范围\"><option value=\"all\">全部内容</option><option value=\"content\">事件与原文</option><option value=\"technique\">写作方法</option></select><button id=\"reset\">清除筛选</button></div>\n</div>\n<div id=\"courseDoor\" hidden></div>\n\n<details id=\"moreFilters\"><summary>按立意和写法筛选</summary><div id=\"filters\"></div></details>\n<div id=\"activeFilters\" role=\"group\" aria-label=\"已选条件\" hidden></div>\n<div id=\"counts\" class=\"sectionTitle\" aria-live=\"polite\"></div><div id=\"library\"></div><button id=\"load\">再看 10 篇 ↓</button><section id=\"excerptTail\" aria-label=\"范文摘读\"><h2>范文摘读</h2><div id=\"readingPick\"></div></section>\n</div>\n</div>\n</section>\n<section id=\"notes\" hidden></section>\n<footer><span>妙笔生花　·　领世文学</span><button id=\"how\">使用说明</button></footer>\n</main>\n<dialog id=\"reader\" aria-labelledby=\"readingTitle\"><div class=\"bar\"><button id=\"close\">← 返回</button><button id=\"bodyBtn\">读全文</button><button id=\"analysis\">学写法</button><button id=\"font\">字号＋</button><button id=\"keep\">收藏</button><div class=\"saveNotice\" id=\"readerAlert\" hidden></div></div><article id=\"article\"></article></dialog>\n<div id=\"status\" role=\"status\" aria-live=\"polite\"></div>\n";
}
window.ESSAY_IDS=["FW-0002","FW-0003","FW-0011","FW-0015","FW-0027","FW-0033","FW-0047","FW-0048","FW-0049","FW-0050","FW-0058","FW-0073","FW-0074","FW-0075","FW-0076","FW-0077","FW-0005","FW-0008","FW-0012","FW-0019","FW-0020","FW-0021","FW-0025","FW-0040","FW-0043","FW-0060","FW-0061","FW-0079","FW-0082","FW-0032","FW-0087","FW-0089","FW-0093","FW-0006","FW-0007","FW-0010","FW-0037","FW-0062","FW-0063","FW-0067","FW-0068","FW-0069","FW-0071","FW-0095","FW-0100","FW-0101","FW-0102","FW-0103","FW-0013","FW-0072","FW-0105","FW-0106","FW-0110","FW-0046","FW-0051","FW-0052","FW-0053","FW-0119","FW-0121","FW-0123","FW-0124"];
window.essayConnectParent=function(){
/* Bridge only: the supplied corpus and matching engine are unchanged. */
(() => {
  'use strict';
  const embedded = window.parent !== window;
  const $ = id => document.getElementById(id);
  const workbook = $('sourceWorkbook');
  if (workbook) {workbook.target = '_blank';workbook.rel = 'noopener';}
  if (!embedded) return;
  let lastCommand = 0;
  function report() {
    window.parent.postMessage({
      type:'kq:essay:status', essayCount:window.ESSAY_SMART_APP?.getStatus().essayCount ?? window.ESSAY_CORPUS?.essays?.length ?? 0,
      mode:$('smartPanel')?.hidden ? 'search' : 'match'
    }, '*');
  }
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data || event.data.type !== 'kq:essay:command') return;
    const command = event.data;
    if (!Number.isSafeInteger(command.id) || command.id <= lastCommand) return;
    lastCommand = command.id;
    const match = command.mode === 'match';
    $(match ? 'modeMatch' : 'modeClassic')?.click();
    if (typeof command.query === 'string') {
      const query = command.query.slice(0, match ? 6000 : 1000);
      if (match) window.ESSAY_SMART_APP.search(query);
      else window.ESSAY_APP.search(query);
    }
    report();
  });
  $('modeClassic')?.addEventListener('click', report);
  $('modeMatch')?.addEventListener('click', report);
  if (window.ESSAY_APP && window.ESSAY_SMART_APP) {
    window.parent.postMessage({type:'kq:essay:ready',essayCount:window.ESSAY_SMART_APP.getStatus().essayCount}, '*');
    report();
  }
})();

};
/* src/answer.js */
// The compiler and the browser worker use the same projection of the exact ranking.
// Keep the five actionable cards, their original proof, and the two local writing examples.
window.makeEssayAnswer=function makeEssayAnswer(input,extra='',intent=''){
 const A=window.STUDY,entries=new Map(window.ESSAY_SYSTEM.profiles.map(v=>[v.essay_id,v]));
 const q=A.parse(input,extra),r=A.rank(q,{intent}),g=q.student;
 const pick=(o,keys)=>Object.fromEntries(keys.split(' ').map(k=>[k,o[k]]));
 const normalized=s=>s.normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,'');
 const heading=normalized(q.sourceText);
 let exercise;
 if(!g.extra&&g.mode==='match')for(const [id,angles] of Object.entries(window.matchAngles)){
  for(let i=1;i<angles.length;i++)if(normalized(angles[i].title)===heading)exercise={id,index:i,a:angles[i]};
 }
 const all=r.all.slice(0,5).map(item=>{
  const v=entries.get(item.essayId),method=v.actual_methods[0],tip=A.suggest(q,item)[0];
  return {...pick(item,'essayId grade score level exact lessonLink topic basis adjust boundary reason evidence'),skill:pick(method,'student_name analysis'),tip:tip?.title};
 });
 const signals=g.clauses.filter(x=>x.signal);
 const clips=(g.mode==='inspire'?[]:r.localReferences).map(row=>{
  const v=entries.get(row.essayId),hits=signals.filter(x=>x.test(v));
  const parts=v.actual_methods.flatMap(m=>m.evidence.map(e=>{
   const text=A.canonical(e.quote);
   const matches=hits.filter(t=>t.label.length>=2&&text.includes(A.canonical(t.label)));
   return {m,e,value:matches.length*5+Number(/细节刻画|谋篇布局/.test(m.method_name))+Number(/^[“「]/.test(e.quote))};
  })).sort((a,b)=>b.value-a.value);
  const score=hits.length*100+hits.filter(x=>v.event.terms.includes(x.label)).length*10+hits.filter(t=>t.kind==='情节').length*20+parts[0].value;
  return {id:row.essayId,score,...parts[0]};
 }).sort((a,b)=>b.score-a.score).filter(x=>x.value>=5).slice(0,2)
 .map(x=>({r:{essayId:x.id},v:{title:entries.get(x.id).title},m:pick(x.m,'student_name analysis'),e:pick(x.e,'paragraph_id quote')}));
 return {...pick(q,'promptType title sourceText extra titleOptions'),titleStructure:{incomplete:q.titleStructure.incomplete},
  student:{exact:!!g.exact,...pick(g,'body pos extra genre coreMatter material short mode t'),clauses:g.clauses.map(x=>({label:x.label}))},
  system:{intents:q.system.intents.map(x=>pick(x,'id name clue why'))},
  sheet:{all,clips,exercise,totalCandidates:r.totalCandidates,gradeCounts:r.gradeCounts}};
};
;
/* src/app.js */
(()=>{
'use strict';
const boot=window.essayBoot;
let hasWords=false;
const $=id=>document.getElementById(id);
const make=(tag,txt='',cls='')=>{const e=document.createElement(tag);e.className=cls;if(txt!=null)e.textContent=txt;return e};
const node=(cls,...els)=>{const d=make('div','',cls);d.append(...els.filter(x=>x!=null));return d};
const button=(txt,fn,cls='link')=>{const b=make('button',txt,cls);b.type='button';b.onclick=fn;return b};
const toggle=(t,fn,on)=>{const b=button(t,fn,'opt');b.setAttribute('aria-pressed',String(!!on));return b};
const heading=(s,...x)=>node('sectionTitle',make('h2',s),...x);
const fold=(t,open=false)=>{const d=make('details');d.open=open;d.append(make('summary',t));return d};
const label=(t,cls='')=>make('span',t,'label '+cls);
const h=t=>make('h1',t),p=t=>make('p',t),hint=t=>make('p',t,'muted'),sub=t=>make('h3',t);
// Hydrate the shared reading model once, without recreating expression controls or browser history.
let canRead=false,canStudy=false,A,L,T,ps,books,ids,studyHeadings,shelves,topics,subjectById,natural,categoryByName,materials;
function connectMaterials(){
 if(!materials&&window.ESSAY_MATERIALS)materials=ESSAY_MATERIALS({openRead,readActions,queryGuide,categories,run,editNote,needBook,needSearch});
}
function activateReading(){
 if(canRead){connectMaterials();return}

 A=STUDY;L=LESSONS;T=A.dictionary;ps=A.entries;books=A.essays;
 canStudy=true;
 ids=[...A.ideas,...categories,...T.methods];
 shelves=A.shelves;topics=shelves.flatMap(g=>g.topics);
 subjectById=new Map(A.items.map(p=>[p.essay_id,topics.filter(t=>t.ids.includes(p.essay_id))]));
 natural=shelves.find(g=>g.domain==='nature');
 categoryByName=new Map(categories.map(c=>[c.name,{...c,ids:A.items.filter(v=>inCategory(v,c.id)).map(v=>v.essay_id)}]));
 categoryByName.set('文化体验',categoryByName.get('传统文化'));
 connectMaterials();
 window.ESSAY_DISCOVER?.({openRead});
 resumeCourse();
 canRead=true;
}
// Stable maps let open pages keep their state when more data arrives.
function hydrateBook(id){
 const [b,v,c]=boot.take(id);
 Object.assign(books.get(id),b);
 Object.assign(ps.get(id),v);
 Object.assign(ESSAY_COURSE[id],c);
}
function needBook(id,action){
 if(!boot.isBook(id))return;
 return boot.ensure(['shelf','studio',id],()=>{
  activateReading();hydrateBook(id);action();
  document.dispatchEvent(new Event('essayresults'));
 },'《'+(books?.get(id)?.title||'范文')+'》');
}
function setupSearch(){
 if(A.search)return;
 for(const b of ESSAY_CORPUS.essays){
  if(!books.get(b.id).body)Object.assign(books.get(b.id),b);
 }
 for(const [id,terms,people,focus,methods,transfer] of window.searchRows){
  const v=ps.get(id);
  v.event.terms=terms;v.material.people=people;v.narrative_focus=focus;
  methods.forEach((m,i)=>Object.assign(v.actual_methods[i],m));
  transfer.forEach((m,i)=>Object.assign(v.transfer_methods[i],m));
 }
 A.search=ESSAY_SEARCH.create(ESSAY_CORPUS);
}
function needSearch(action){
 return boot.ensure(['shelf','text','search'],()=>{activateReading();setupSearch();action()},'全文检索');
}
let matchEntries;
function setupEngine(){
 if(matchEntries)return;
 matchEntries=new Map(ESSAY_SYSTEM.profiles.map(v=>[v.essay_id,v]));
 studyHeadings=new Map(Object.entries(matchAngles).flatMap(([id,z])=>z.slice(1).map((a,i)=>[normalizedTitle(a.title),{id,a,index:i+1}])));
}
function needEngine(action){
 return boot.ensure(['shelf','materials','text','engine'],()=>{
  activateReading();setupEngine();action();
  document.dispatchEvent(new Event('essayresults'));
 },'审题选材','home');
}
// The two catalogues share labels and order. Keep the original corpus identifiers.
const categories=[
 ['material-family','家庭生活'],['material-school','校园生活'],['material-interest','兴趣特长'],
 ['material-social','社会生活'],['material-culture','传统文化'],['material-reading','阅读经历'],['nature','自然观察']
].map(([id,name])=>({id,name}));
const name=k=>ids.find(x=>x.id===k)?.name||'可以有几种读法';
const idea=p=>name(p.primary_intent?.intent_id),directions=v=>[v.primary_intent,...v.secondary_intents].filter(Boolean);
function secondaryIdea(x){
 const text=name(x.intent_id),tag=label(text,'soft');
 tag.title='也能读出 · '+text;
 tag.prepend(make('span','也能读出　','hidden'));
 return tag;
}
const marks=v=>node('chips',label(v.essay_id==='FW-0119'?'自然观察':name(v.material.primary)),...(v.teaching?[label(v.teaching.label,'guideLabel')]:[]),label(idea(v),'green'),...v.secondary_intents.map(secondaryIdea),label(v.actual_methods[0].student_name,'purple'));
const unique=v=>[...new Set(v.filter(Boolean))],focus=(n)=>{n.setAttribute('tabindex','-1');n.focus({preventScroll:true});n.scrollIntoView({block:'start'})};
const say=t=>{$('status').textContent=t;clearTimeout(say.id);say.id=setTimeout(()=>$('status').textContent='',2900)};
let mode='portal',active=null,previous=null,results=null,focusIntent='',all=false,saved=[],stars=[],sessionOnly=false,reading='',noteDraft=null;
try{const db=JSON.parse(localStorage.getItem('ls.essay.2')||'{}');if(Array.isArray(db.stars))stars=db.stars.filter(k=>window.ESSAY_IDS.includes(k));if(Array.isArray(db.saved))saved=db.saved}catch{sessionOnly=true}
function totalClips(n,legacy=window.ESSAY_WORKSHOP?.legacy()?.length||0){
 const total=n==null?0:n+saved.length+stars.length+legacy;
 $('saveCount').textContent=total?' · '+total:'';
}
// Separate durable bookmarks from additions that can only be exported in this tab.
function bookmarks(initial,write,render){
 let committed=new Set(initial),pending=false,removeFailed=false;
 const temporary=k=>!committed.has(k);
 function save(next){
  removeFailed=false;
  try{write(next);committed=new Set(next);pending=false;return true}
  catch{
   removeFailed=[...committed].some(k=>!next.includes(k));
   if(!removeFailed)pending=next.some(temporary);
   return false;
  }
 }
 function notice(host,items){
  host.replaceChildren();host.hidden=!pending&&!removeFailed;
  if(host.hidden)return;
  host.setAttribute('role','alert');
  const group=host.id==='bookAlert'?'范文':host.id==='wordAlert'?'表达':'';
  host.append(make('span',group+(removeFailed?'取消失败，原收藏已保留。请再点一次。':'收藏仅本页有效，刷新将丢失。')));
  if(pending)host.append(button('重试保存',()=>{
   const ok=save(items);
   render();
   if(!ok)host.querySelector('span').textContent=group?group+'仍未保存，请先导出。':'仍未保存，请到「我的素材库」导出。';
   else if(!host.closest('dialog'))say('已保存在此浏览器');
  }));
 }
 return {save,notice,temporary,get pending(){return pending},get removeFailed(){return removeFailed}};
}
const booksSaved=bookmarks(stars,next=>{
 localStorage.setItem('ls.essay.2',JSON.stringify({saved,stars:next}));sessionOnly=false;
},syncStars);
function persist(){
 sessionOnly=!booksSaved.save(stars);
 syncStars();
 if(!sessionOnly)say('已保存在此浏览器');
}
const offsets=new Map();
let startScroll=0;
// The keyboard can shrink just the visual viewport, or the whole window.
function watchEditing(){
 const viewport=window.visualViewport,nav=document.querySelector('header nav');
 let frame=0;
 function keepVisible(){
  frame=0;
  const field=document.activeElement;
  if(!field?.matches('input:not([readonly]),textarea:not([readonly])')||field.id==='quickText')return;
  if(innerWidth>860){field.style.removeProperty('max-height');return}
  const top=viewport?.offsetTop||0;
  let start=top+12,end=top+(viewport?.height||innerHeight)-12;
  if(nav.offsetHeight)end=Math.min(end,nav.getBoundingClientRect().top-12);
  if(field.id==='phrase')start+=document.querySelector('.upgradeModes').offsetHeight;
  const available=Math.max(68,Math.floor(end-start));
  if(field.tagName==='TEXTAREA'){
   // Keep room for the save row when there is a short keyboard viewport.
   const reserve=field.id==='noteText'&&available<275?56:0;
   field.style.maxHeight=Math.max(72,available-reserve)+'px';
   // Some WebKit hosts leave a pasted caret below the text area's own scrollport.
   if(field.selectionStart===field.value.length)field.scrollTop=field.scrollHeight;
  }
  const r=field.getBoundingClientRect();
  if(field.id==='noteText'&&available<275)end-=56;
  if(r.bottom>end||r.top<start){
   const delta=Math.round(r.top-start-Math.max(0,(end-start-r.height)/2));
   if(delta)window.scrollBy(0,delta);
  }
 }
 function schedule(){
  if(!frame)frame=requestAnimationFrame(keepVisible);
 }
 document.addEventListener('focusin',schedule);
 document.addEventListener('input',e=>{
  if(e.target.tagName==='TEXTAREA'&&!e.isComposing)schedule();
 });
 document.addEventListener('compositionend',schedule);
 // Don't move the save button between a touch's pointerdown and click.
 document.addEventListener('focusout',e=>{
  const field=e.target;
  if(field.tagName==='TEXTAREA')setTimeout(()=>{
   if(field!==document.activeElement)field.style.removeProperty('max-height');
  },250);
 });
 window.addEventListener('resize',schedule);
 viewport?.addEventListener('resize',schedule);
}
watchEditing();
function manual(id,show,typing=false){
 const panel=$(id),trigger=document.querySelector('[aria-controls="'+id+'"]');
 if(show&&id==='ask')manual('materialSearch',false);
 if(show&&id==='materialSearch')manual('ask',false);
 if(!show&&id==='materialSearch'&&$('materialKey').value)materials.search('');
 trigger.setAttribute('aria-expanded',String(show));
 panel.hidden=!show;
 if(id==='searchShelf')showActiveFilters();
 if(show&&typing)panel.querySelector('textarea,input')?.focus();
}
for(const trigger of document.querySelectorAll('.manual')){
 const id=trigger.getAttribute('aria-controls');
 trigger.onclick=()=>manual(id,$(id).hidden,true);
}

function view(k,scroll=true,restore=false){
 if(k==='home'&&!materials)return boot.go(k);
 if((k==='express'&&!hasWords)||((k==='read'||k==='home')&&!canRead))return boot.go(k);
 if($('reader').open)$('reader').close();
 $('status').textContent='';
 if(mode==='express'&&k!=='express')express.hideWriting?.();
 offsets.set(mode,window.scrollY);
 mode=k;
 $('portal').hidden=k!=='portal';$('workspace').hidden=k==='portal';

 for(const m of ['home','express','read','notes'])$(m==='home'?'smartPanel':m).hidden=m!==k;
 for(const b of document.querySelectorAll('#mast button[data-view]')){
  b.setAttribute('aria-pressed',String(b.dataset.view===k));
  if(b.dataset.view===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 }
 if(k==='home'&&!restore)home();
 if(k==='read')filters();
 if(k==='notes')notebook();

 if(scroll)window.scrollTo(0,restore?(offsets.get(k)||0):0);
}
function home(){materials?.show();if(manualDraft){fillTopic(...manualDraft);manualDraft=null} $('start').hidden=false;$('results').hidden=true}
function workshop(id,stage=0,angleIndex=-1){
 if(!boot.has(id))return needBook(id,()=>workshop(id,stage,angleIndex));
 if(!canStudy){openRead(id,'full');return}
 ESSAY_WORKSHOP.open(id,stage,{angleIndex,refresh:()=>{if(mode==='notes')notebook()}});
}
function resumeCourse(){
 let resume=window.ESSAY_WORKSHOP?.resume();
 if(!resume)try{const r=JSON.parse(localStorage.getItem('ls.essay.21.resume'));if(r&&ps.has(r.id)&&Number.isInteger(r.step)&&r.step>=0&&r.step<=4)resume=r}catch{}
 const door=$('courseDoor');
 door.hidden=!resume;
 if(resume)door.replaceChildren(node('doorInfo',make('small','上次精读'),sub('《'+ps.get(resume.id).title+'》')),button('接着读 →',()=>workshop(resume.id,resume.step)));
}
window.addEventListener('studyexit',resumeCourse);

$('more').onclick=()=>{const show=$('limits').hidden;$('limits').hidden=!show;$('more').textContent=show?'－ 收起限制':$('extra').value?'＋ 已有限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',show);if(show)$('extra').focus()};
$('ask').onreset=()=>{active=previous=null;setTimeout(()=>{$('more').textContent='＋ 补充限制';$('limits').hidden=true;$('more').setAttribute('aria-expanded','false');$('prompt').focus()})};
$('prompt').addEventListener('input',e=>boot.anticipate(e.target));
$('ask').onsubmit=e=>{
 e.preventDefault();
 const input=$('prompt').value,extra=$('extra').value;
 if(!input.trim()){say('先写下题目或想写的事。');$('prompt').focus();return}
 $('prompt').blur();$('extra').blur();
 run(input,extra);
};
let pickedTip='',manualDraft=null;
function fillTopic(input,extra){
 $('prompt').value=input;$('extra').value=extra;$('limits').hidden=!extra;$('more').textContent=extra?'－ 收起限制':'＋ 补充限制';$('more').setAttribute('aria-expanded',String(!!extra));
}
function returnToMaterials(){
 home();window.scrollTo(0,startScroll);
}
function run(input,extra='',back=null,tip='',answer=null){
 if(!String(input||'').trim()){say('先写下题目或想写的事。');return}
 if(!answer){
  const job=boot.plan(input,extra);
  return boot.match(job,snapshot=>{
   if(!snapshot)return;
   activateReading();
   run(input,extra,back,tip,snapshot);
   document.dispatchEvent(new Event('essayresults'));
  });
 }
 if(mode==='home'&&!$('start').hidden)startScroll=window.scrollY;
 if(mode!=='home'){startScroll=0;view('home',false)}
 $('prompt').blur();$('extra').blur();
 if(tip)manualDraft=[$('prompt').value,$('extra').value];else if(!$('start').hidden)manualDraft=null;
 fillTopic(input,extra);
 pickedTip=tip;previous=back;active=answer;focusIntent='';all=false;display();
}
function nearby(rows,g){
 const signals=g.clauses.filter(x=>x.signal),ranked=rows.map(r=>{
  const v=matchEntries.get(r.essayId),hits=signals.filter(x=>x.test(v));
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
function display(){
 $('status').textContent='';
 const q=active,src=q.parent||q,g=src.student,sys=src.system,box=$('results');
 $('start').hidden=true;box.hidden=false;box.replaceChildren();
 results=q.sheet||A.rank(q,{intent:focusIntent});
 const srcText=src.sourceText,notes=boot.insight(g,src);
 const controls=node('actions',button('← 返回选材',returnToMaterials),button('修改题目',()=>{manualDraft=null;view('home');manual('ask',true,true)}),q.parent||previous?button('恢复原题',()=>{if(q.parent){active=q.parent;focusIntent='';display()}else run(previous.sourceText,previous.extra)}):null);
 box.append(controls);
 const title=q.promptType==='material'?'材料作文 · 自拟题目':q.title.replaceAll(',','，');
 box.append(h(title));
 if(normalizedTitle(srcText)!==normalizedTitle(title)){const orig=fold('查看完整题面');orig.append(make('p',srcText,'raw'));box.append(orig)}
 if(q.promptType==='choice'){
  if(g.extra)box.append(p('题目的要求　'+g.extra));
  box.append(sub('先选一道，再来补题'),node('actions',...q.titleOptions.map(t=>button(t,()=>run(t,q.extra,q),'go'))));focus(box);return
 }
 const needs=unique(g.clauses.filter(x=>!x.label.startsWith('核对')&&!x.label.startsWith('写到')).map(x=>x.label).concat([g.genre,g.coreMatter,...sys.intents.slice(0,2).map(x=>x.clue)]));
 const summary=node('brief',make('strong',g.mode==='craft'?'先选一种写法':g.mode==='inspire'?'从熟悉的生活找起':'审题笔记'),needs.length?node('chips',...needs.map(x=>label(x))):null,p(notes[0]),hint(notes[1]));
 if(g.extra)summary.append(p('题目的要求　'+g.extra));
 if(/校名|人名|真实姓名|真实地名|个人信息/.test(srcText+g.extra))summary.append(hint('交卷前检查一遍，按题目要求隐去真实姓名、校名等信息。'));
 if(g.short)summary.append(hint('这是短练习，下面只看局部写法。'));
 if(sys.intents.length&&g.mode==='match'){
  const selected=sys.intents.find(x=>x.id===focusIntent);
  const choose=fold(selected?'表达方向 · '+selected.name:'可以表达什么？',!!selected);
  const select=k=>{
   if(!q.sheet){focusIntent=k;all=false;display();return}
   boot.match(boot.plan(q.sourceText,q.extra||'',k),answer=>{
    if(!answer||active!==q)return;
    active=answer;focusIntent=k;all=false;display();
    document.dispatchEvent(new Event('essayresults'));
   });
  };
  choose.append(toggle('全部方向',()=>select(''),!focusIntent));
  for(const v of sys.intents)choose.append(node('choice',toggle(v.name,()=>select(v.id),focusIntent===v.id),p(L.directions[A.ideas.findIndex(i=>i.id===v.id)]||v.why)));
  summary.append(choose)
 }
 if(pickedTip&&!q.parent){
  const details=fold('看审题笔记');details.append(summary);
  const {id,angle}=pickedTip;
  box.append(node('brief',make('strong','可以从这里写起'),p(angle.focus),
   button('读《'+books.get(id).title+'》第 '+angle.pid.slice(1)+' 段 →',()=>openRead(id,angle.pid)),details));
 }else box.append(summary);
 const exercise=!pickedTip&&!g.extra&&!q.parent&&g.mode==='match'&&(q.sheet?q.sheet.exercise:studyHeadings.get(normalizedTitle(src.sourceText)));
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
  box.append(heading(g.exact?'找到同名原文':q.titleStructure.incomplete?'先看这些选材':'可以参考的范文'));

  for(const r of results.all.slice(0,count))box.append(card(ps.get(r.essayId),r));
  if(results.all.length>3&&!all)box.append(button('再看 '+(Math.min(5,results.all.length)-3)+' 篇 ↓',e=>{
   const more=e.currentTarget;
   const added=results.all.slice(3,5).map(r=>card(ps.get(r.essayId),r));
   all=true;more.replaceWith(...added);
   added[0].querySelector('.title').focus({preventScroll:true});
   added[0].scrollIntoView({block:'nearest'});
  },'more'));
 }else{
  box.append(heading('先从自己的经历写起'),p('想想自己遇到过的事。哪一次最符合题目里的人物、时间和动作？先把那一刻写下来。'),button('按分类找素材 →',()=>view('home'),'go'));
 }
 const relatedClips=g.mode==='inspire'?[]:(q.sheet?q.sheet.clips:nearby(results.localReferences,g));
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
 const id=v.essay_id,skill=r?.skill||(r?matchEntries.get(id):v).actual_methods[0];
 const c=make('section','','entry');
 const info=node('cardHead',button(v.title,()=>openRead(id,'full'),'title'),r?label(r.exact?'同名原文':r.lessonLink?'精读改写题':r.level,r.grade==='A'?'green':''):L.samples[id]?label('示范篇','green'):null);
 c.append(info,p(v.event.scene));
 if(r){
  c.append(node('lesson',label(skill.student_name,'purple'),make('span',skill.analysis)));
  const tip=active.sheet?(r.tip?{title:r.tip}:null):A.suggest(active,r)[0];
  if(tip)c.append(button('试用题目《'+tip.title+'》→',()=>{
   // Recreate the full parent query before applying its validated completion token.
   const apply=()=>{
    let query=active,token=tip;
    if(active.sheet){
     query=A.parse(active.sourceText,active.extra||'');
     const row=A.rank(query,{intent:focusIntent}).all.find(x=>x.essayId===r.essayId);
     token=row&&A.suggest(query,row).find(t=>t.title===tip.title);
     if(!token){say('请重新选择题目');return}
    }
    active=A.apply(query,token);all=false;focusIntent='';display()
   };
   if(matchEntries)apply();else needEngine(apply)
  },'suggest'));
  c.append(node('entryActions',reference(id,r)));
 }else{
  const metadata=marks(v);metadata.classList.add('entryMeta');c.append(metadata);
  if(mode==='read'&&filtersState.transfer)c.append(hint('还可以写　'+v.migration_intents.map(t=>name(t.intent_id)).join('、')));
  if(mode==='read'&&filtersState.practice)c.append(hint('练一练　'+v.transfer_methods.map(t=>t.student_name).join('、')));
 }
 c.append(readActions(id));
 return c
}
function readActions(id){
 const save=button(starText(id),()=>{
  star(id);
  if(mode==='notes')notebook();
 });
 save.dataset.star=id;save.setAttribute('aria-pressed',stars.includes(id));
 const actions=node('actions readActions',button('读全文',()=>openRead(id,'full')),button('学写法',()=>openRead(id),'studylink'),save);
 actions.setAttribute('role','group');actions.setAttribute('aria-label','《'+ps.get(id).title+'》');
 return actions
}

const filtersState={domain:'',group:'',direction:'',stage:'',method:'',transfer:false,practice:false,samples:false,count:10};
const F=filtersState;
const defaultFilters={...F};
function filters(){
 const trigger=document.activeElement;
 const triggerGroup=[$('readTopics'),$('filters')].find(n=>n.contains(trigger));
 const facet=trigger.closest('.facet')?.querySelector('strong')?.textContent;
 const box=$('filters');box.replaceChildren();
 const chips=[{id:'',name:'全部'},...categories];
 $('readTopics').replaceChildren(...chips.map(g=>toggle(g.name,()=>{
  F.domain=g.id;F.count=10;filters();
  const top=$('readTopics').closest('.catalogGrid');
  if(top.getBoundingClientRect().top<0)top.scrollIntoView({block:'start'});
 },g.id===F.domain)));
 const row=(t,arr,css)=>box.append(node('facet '+css,make('strong',t),node('choices',...arr)));
 function opt(k,v,n,fn){return toggle(n,()=>{F[k]=v;F.count=10;fn?.();filters()},F[k]===v)}

 if(F.domain){
  const g=shelves.find(t=>t.domain===F.domain.replace('material-',''));
  const row=node('gRelated',make('span','还可以找'));
  for(const t of g.topics)row.append(button(t.name,()=>{F.count=10;$('query').value=t.name;$('scope').value='all';filters();focus($('counts'))}));
  box.append(row)
 }
 row('想表达什么',[opt('group','','全部',()=>F.direction=''),...T.groups.map(g=>opt('group',g.id,g.name,()=>F.direction='')),toggle('只看改写方向',()=>{F.transfer=!F.transfer;filters()},F.transfer)],'green');
 if(F.group){
  const g=T.groups.find(t=>t.id===F.group);
  row('具体立意',[opt('direction','','本组全部'),...g.items.map(v=>opt('direction',v.id,v.name))],'green inset');
  if(F.direction)box.append(hint(L.directions[A.ideas.findIndex(k=>k.id===F.direction)]))
 }
 row('想学的写法',[opt('stage','','全部',()=>F.method=''),...['基础层','进阶层'].map(x=>opt('stage',x,x==='基础层'?'基础四法':'进阶四法',()=>F.method='')),toggle('只看可借写法',()=>{F.practice=!F.practice;filters()},F.practice)],'purple');
 if(F.stage)row('具体方法',[opt('method','','本层全部'),...T.methods.filter(x=>x.level===F.stage).map(x=>opt('method',x.id,skillLabels[x.name]||x.name))],'purple inset');
 list();
 if(triggerGroup){
  const next=[...triggerGroup.querySelectorAll('button')].find(b=>b.textContent===trigger.textContent&&
   b.closest('.facet')?.querySelector('strong')?.textContent===facet);
  next?.focus({preventScroll:true});
 }
}
// When a panel folds away, leave its active criteria one tap away.
function showActiveFilters(){
 const bar=$('activeFilters'),query=$('query'),scope=$('scope'),folded=!$('moreFilters').open;
 const tags=[];
 function add(s,remove){
  const chip=button(s,()=>{
   remove();F.count=10;filters();
   (bar.querySelector('button')||$('moreFilters').querySelector('summary')).focus({preventScroll:true});
  },'clearCriterion');
  chip.setAttribute('aria-label','取消筛选：'+s);chip.title=s;
  const close=make('span','×');close.setAttribute('aria-hidden','true');chip.append(close);
  tags.push(chip);
 }
 if($('searchShelf').hidden){
  if(query.value.trim())add('“'+query.value.trim()+'”',()=>query.value='');
  if(scope.value!=='all')add(scope.selectedOptions[0].text,()=>scope.value='all');
 }
 if(folded){
  if(F.group)add(T.groups.find(g=>g.id===F.group).name,()=>{F.group='';F.direction=''});
  if(F.direction)add(name(F.direction),()=>F.direction='');
  if(F.transfer)add('只看改写方向',()=>F.transfer=false);
  if(F.stage)add(F.stage==='基础层'?'基础四法':'进阶四法',()=>{F.stage='';F.method=''});
  if(F.method)add(skillLabels[name(F.method)]||name(F.method),()=>F.method='');
  if(F.practice)add('只看可借写法',()=>F.practice=false);
 }
 if($('searchShelf').hidden&&(tags.length||F.domain||F.group||F.stage||F.transfer||F.practice||F.samples)){
  if(F.domain||F.group||F.stage||F.transfer||F.practice||F.samples||scope.value!=='all')tags.push(button('清除筛选',()=>{resetCriteria();$('moreFilters').querySelector('summary').focus({preventScroll:true})},'clearAll'));
 }
 bar.hidden=!tags.length;bar.replaceChildren(...tags);
}
$('moreFilters').addEventListener('toggle',showActiveFilters);
let indexRequest;
function indexForList(){
 const host=$('counts');
 host.setAttribute('aria-busy','true');
 host.replaceChildren(hint('正在准备全文检索，可继续输入…'));
 $('library').replaceChildren();$('load').hidden=true;$('readingPick').hidden=true;
 if(indexRequest)return;
 indexRequest=boot.prepare(['text','search']).then(()=>{
  setupSearch();
  if(mode==='read')list();
 }).catch(()=>{
  if(mode==='read'&&$('query').value.trim()&&!A.search){
   host.replaceChildren(hint('检索资料暂时没有加载成功。'),button('重试',list));
  }
 }).finally(()=>{indexRequest=null;host.removeAttribute('aria-busy')});
}
function list(){
 showActiveFilters();
 const val=$('query').value.trim(),scope=$('scope').value,term=findKey(val).replace(/细节描写/g,'细节刻画'),group=T.groups.find(t=>t.id===F.group);
 if(val&&!A.search)return indexForList();
 $('counts').removeAttribute('aria-busy');
 const alternatives=unique([term,term.replace(/母亲/g,'妈妈').replace(/父亲/g,'爸爸').replace(/细节刻画/g,'细节描写'),term.replace(/外婆/g,'姥姥').replace(/外公/g,'姥爷')]);
 const score=new Map((val?alternatives:[]).flatMap(x=>A.search.search(x,{scope}).results.map((v,i)=>[v.essay.id,i])));
 const ranks=new Map(),topic=lookup(val),terms=scope==='all'&&/\s/.test(val)?new Set(queryGuide(val).ids):null;
 const filtered=A.items.filter(v=>{
  const a=F.transfer?v.migration_intents:directions(v),m=F.practice?v.transfer_methods:v.actual_methods,b=books.get(v.essay_id);
  if(F.samples&&!L.samples[v.essay_id])return false;
  if(F.domain&&!inCategory(v,F.domain))return false;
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
  $('reset').textContent=val?'清空搜索':'清除筛选';
  $('counts').replaceChildren(make('h2',filtered.length?'找到 '+filtered.length+' 篇':'没找到相关范文'),toggle('只看示范篇',()=>{F.samples=!F.samples;F.count=10;list();$('counts').querySelector('button').focus({preventScroll:true})},F.samples));
 $('library').replaceChildren(...filtered.slice(0,F.count).map(v=>{
  const entry=card(v);
  if(val&&scope!=='technique'){
   const hit=books.get(v.essay_id).paragraphs.find(k=>A.canonical(k.text).includes(term));
   if(hit)entry.querySelector('.readActions').before(button('第 '+hit.id.slice(1)+' 段含“'+val+'” ↗',()=>openRead(v.essay_id,hit.id),'paragraphHit'));
  }
  return entry
 }));
 if(!filtered.length){
  const empty=node('emptyResult',p(val?'换个关键词试试。':'试试减少筛选条件。'));
  if($('searchShelf').hidden&&val)empty.append(button('清空搜索',clearReadQuery,'clearAll'));
  $('library').append(empty);
 }
 $('load').hidden=filtered.length<=F.count
}
function clearFilters(){Object.assign(F,defaultFilters);$('query').value='';$('scope').value='all'}
let queryTimer;
$('query').oninput=$('scope').onchange=()=>{F.count=10;clearTimeout(queryTimer);if(A.search||!$('query').value.trim())list();else queryTimer=setTimeout(()=>{if(mode==='read'&&!reader.open&&!document.documentElement.hasAttribute('data-pending'))list()},240)};
function resetCriteria(){Object.assign(F,defaultFilters);$('scope').value='all';filters()}
function clearReadQuery(){$('query').value='';F.count=10;filters();if(!$('searchShelf').hidden)$('query').focus()}
$('reset').onclick=()=>{$('query').value.trim()?clearReadQuery():resetCriteria()};
$('load').onclick=()=>{
 const n=F.count;F.count+=10;list();
 const first=$('library').children[n];
 if(first){first.querySelector('.title').focus({preventScroll:true});first.scrollIntoView({block:'nearest'})}
};

// Search ordinary words and retain the source of the match so students can judge it at a glance.
const topicParent=t=>shelves.find(g=>g===t||g.topics.includes(t));
const isCraft=t=>topicParent(t)?.domain==='craft'||t.name==='托物言志';
const wordsFor=(id,scope)=>subjectById.get(id).filter(t=>!t.duplicate).filter(t=>scope==='all'||isCraft(t)===(scope==='technique')).flatMap(t=>[t.name,...t.aliases]);
const studentDomains=v=>v.essay_id==='FW-0119'?['nature']:A.domains(v);
const inCategory=(v,id)=>id==='nature'?natural.ids.includes(v.essay_id):studentDomains(v).includes(id);
const findKey=q=>A.canonical(q).replace(/街头画家|街头画者/g,'街头画师').replace(/牵牛花的韧性/g,'牵牛花');
const lookup=q=>categoryByName.get(q.trim())||A.guideFor(q)||(/^(非遗)$/.test(q)?shelves.find(g=>g.domain==='culture'):/^(亲情|家人)$/.test(q)?shelves[0]:null);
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
 const before=saved;
 saved=[x,...saved.filter(y=>y.id!==x.id)];persist();
 if(sessionOnly){
  saved=before;totalClips(express.countGroups());
  say('没有保存成功。请重试，或导出草稿。');
 }
}
// A draft belongs to this tab. Never replace a saved record before an explicit save.
const draftKey='ls.essay.draft.v1';
const hasDraft=()=>!!noteDraft&&['text','title'].some(k=>
 (noteDraft[k]||'')!==(saved.find(n=>n.id===noteDraft.id)?.[k]||''));
try{
 const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
 if(draft&&typeof draft==='object'&&typeof draft.text==='string'&&typeof draft.title==='string'){
  noteDraft={text:draft.text,title:draft.title};
  if(draft.id&&saved.some(n=>n.id===draft.id))noteDraft.id=draft.id;
 }
}catch{}
let storedDraft=false;
function rememberDraft(){
 storedDraft=false;
 try{
  if(hasDraft()){
   sessionStorage.setItem(draftKey,JSON.stringify({id:noteDraft.id,title:noteDraft.title||'',text:noteDraft.text||''}));
   storedDraft=true;
  }else sessionStorage.removeItem(draftKey);
 }catch{}
 const warning=$('draftWarning');
 if(warning)warning.hidden=!hasDraft()||storedDraft;
}
if(noteDraft)rememberDraft();
window.addEventListener('beforeunload',e=>{
 if(hasDraft()&&!storedDraft){e.preventDefault();e.returnValue=true}
});
function discardDraft(){
 if(hasDraft()&&!confirm('这段内容还没保存，确定要放弃吗？'))return false;
 noteDraft=null;rememberDraft();return true;
}
function editNote(n={}){
 if(!noteDraft||n.id!==noteDraft.id||n.title&&n.title!==noteDraft.title&&!n.id){
  if(noteDraft&&!discardDraft())return;
  noteDraft={...n};rememberDraft();
 }
 if(mode!=='notes')return boot.go('notes',{edit:true});
 view('notes');$('noteText').focus()
}
const collectionKey='ls.essay.collection.v1';
let collection='';
try{collection=localStorage.getItem(collectionKey)||''}catch{}
function recentCollection(key){
 collection=key;
 try{localStorage.setItem(collectionKey,key)}catch{}
}
function notebook(){
 const temporary=express.pending||booksSaved.pending;
 const guidance=temporary?'请先重试保存，或在离开前复制素材。':noteDraft?'草稿只在当前标签页暂存，关闭前请保存。共用设备上请勿写真实姓名或联系方式。':'仅保存在此浏览器，换设备前请导出。';
 const box=node('catalogMain'),aside=node('notebookTools');
 $('notes').replaceChildren(node('catalogTop',h('我的素材库')),node('catalogGrid',aside,box));
 if(sessionOnly)box.append(p('当前无法保存到此浏览器。关闭页面前请导出。'));
 const bookAlert=node('saveNotice'),wordAlert=node('saveNotice');
 bookAlert.id='bookAlert';wordAlert.id='wordAlert';box.append(bookAlert,wordAlert);
 booksSaved.notice(bookAlert,stars);express.notice(wordAlert);
 const tools=node('actions');
 if(!noteDraft)tools.append(button('＋ 记一件事',()=>editNote(),'go'));
 const archive=window.ESSAY_WORKSHOP?.legacy()||[],clips=express.bundles(express.favorites());
 totalClips(clips.length,archive.length);
 if(noteDraft||saved.length||stars.length||archive.length||clips.length){
  const panel=node('brief exportPanel'),output=make('textarea'),feedback=hint('');
  panel.hidden=true;panel.id='exportPanel';
  output.readOnly=true;output.rows=7;output.setAttribute('aria-label','可复制的素材全文');
  feedback.setAttribute('role','status');
  function text(){
   const draft=hasDraft()?['草稿 · '+(noteDraft.title||'我的片段')+'\n'+(noteDraft.text||'')]:[];
   const articles=stars.length?['收藏的范文\n'+stars.map(id=>'《'+ps.get(id).title+'》').join('\n')]:[];
   return [...draft,...saved.map(n=>n.title+'\n'+n.text),...articles,...clips.map(express.groupText),...archive.map(n=>n.title+'\n'+n.text)].join('\n\n');
  }
  function selectAll(){output.focus({preventScroll:true});output.select();output.setSelectionRange(0,output.value.length)}
  async function copy(){
   selectAll();
   try{await navigator.clipboard.writeText(output.value);feedback.textContent='已复制，可以粘贴到备忘录。'}
   catch{feedback.textContent='请长按选中的文字，选择「复制」。';selectAll()}
  }
  function showText(download){
   const value=text();
   if(!value.trim())return say('先记下一点内容。');
   output.value=value;panel.hidden=false;
   feedback.textContent='如未收到文件，请复制下方文字。';
   if(download){
    try{
     const a=make('a');a.download='我的作文素材.txt';
     a.href=URL.createObjectURL(new Blob(['\ufeff'+value],{type:'text/plain;charset=utf-8'}));
     setTimeout(()=>URL.revokeObjectURL(a.href),30000);a.click();
    }catch{feedback.textContent='此处无法下载，请复制下方文字。'}
   }else copy();
   panel.scrollIntoView({block:'start'});
  }
  const download=button('导出为文本 ↓',()=>showText(true)),copyText=button('复制文本',()=>showText(false));
  tools.append(download,copyText);
  panel.append(node('sectionTitle',sub('素材全文'),button('收起',()=>{panel.hidden=true;output.value='';copyText.focus()})),feedback,output,
   node('actions',button('复制全文',copy,'go'),button('全选',selectAll)));
  box.append(panel);
  box.addEventListener('input',()=>{panel.hidden=true;output.value=''});
 }
 aside.append(tools,hint(guidance));
 if(noteDraft){
  const title=make('input'),body=make('textarea');title.placeholder='给这件事起个名字';title.value=noteDraft.title||'';title.maxLength=110;title.setAttribute('aria-label','素材标题');body.rows=7;body.maxLength=6500;body.placeholder='那时发生了什么？记下一个细节，再写出你想说的话。';body.value=noteDraft.text||'';body.id='noteText';body.setAttribute('aria-label','素材内容');
  title.oninput=()=>{noteDraft.title=title.value;rememberDraft()};
  body.oninput=()=>{noteDraft.text=body.value;rememberDraft()};
  const warning=hint('暂时无法保留草稿，离开前请先保存。');
  warning.id='draftWarning';warning.hidden=!hasDraft()||storedDraft;
  const outline=fold('需要帮忙？先理一理顺序');
  const three=['开头　我在哪里，当时想做什么？','经过　哪一刻有了变化？放慢一点，写出动作或原话。','结尾　后来我做了什么，和原来有什么不同？'];
  outline.append(...three.map(t=>p(t)),button('把提纲加在后面',()=>{
   if(body.value.includes('开头　我在哪里'))return;
   body.value=[body.value.trim(),...three].filter(Boolean).join('\n\n');noteDraft.text=body.value;rememberDraft();body.focus()
  }));
  box.append(node('brief',title,outline,body,warning,node('actions',button('保存',()=>{
   if(!body.value.trim()){body.focus();return say('先记下一点内容。')}
   const item={...noteDraft,title:title.value.trim()||'我的片段',text:body.value};
   saveNote(item);
   if(sessionOnly){rememberDraft();notebook();$('noteText').focus();return}
   noteDraft=null;rememberDraft();recentCollection('stories');notebook()
  },'go'),button('取消',()=>{if(discardDraft())notebook()}))))
 }
 const available=[
  ['expressions','表达','收藏的表达',clips.length],
  ['articles','范文','收藏的范文',stars.length],
  ['stories','记录','我记的事',saved.length+archive.length]
 ].filter(item=>item[3]);
 if(!available.some(item=>item[0]===collection))collection=available[0]?.[0]||'';
 if(available.length>1){
  const tabs=node('collectionTabs');
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','素材类型');
  for(const [key,label,title,n] of available){
   const tab=toggle(label+' '+n,()=>{
    $('status').textContent='';recentCollection(key);notebook();
    $('notes').querySelector('.collectionTabs [aria-pressed=true]').focus({preventScroll:true});
   },collection===key);
   tab.setAttribute('aria-label',title+' '+n);tabs.append(tab);
  }
  box.append(tabs);
 }else if(available.length)box.append(heading(available[0][2]+' · '+available[0][3]));
 if(collection==='expressions'){
  for(const entry of express.collections(clips))box.append(entry);
  return;
 }
 if(collection==='articles'){
  for(const id of stars)box.append(card(ps.get(id)));
  return;
 }
 if(!available.length&&!noteDraft)box.append(hint('还没有记录。可以先从放学路上、一次练习或一顿饭写起。'),button('帮我回忆 →',()=>view('home')));
 for(const n of saved){
  const d=fold(n.title);d.append(hint(n.date),make('p',n.text,'raw'),node('actions',button('继续写',()=>editNote(n)),button('删除这条',()=>{
   if(noteDraft?.id===n.id)return say('请先保存或取消正在编辑的内容。');
   if(confirm('确定删除这条记录吗？')){
    const before=saved;saved=saved.filter(x=>x.id!==n.id);persist();
    if(sessionOnly){saved=before;totalClips(express.countGroups());say('删除失败，原记录已保留。')}
    notebook()
   }
  })));box.append(d)
 }
 if(!stars.length&&!clips.length&&!saved.length&&!noteDraft){
  box.append(button('浏览例句 →',()=>boot.go('quote')));
  box.append(button('浏览范文 →',()=>view('read')));
 }
 if(archive.length){
  const records=fold('旧版记录 · '+archive.length);
  for(const entry of archive)records.append(sub(entry.title),make('p',entry.text,'raw'));
  box.append(records);
 }
}
function starText(id){
 return !stars.includes(id)?'收藏':booksSaved.temporary(id)?'仅本页':'已收藏';
}
function syncStars(){
 totalClips(express.countGroups());
 for(const b of document.querySelectorAll('button[data-star]')){
  b.textContent=starText(b.dataset.star);b.setAttribute('aria-pressed',stars.includes(b.dataset.star));
 }
 refreshKeep();
 if($('bookAlert'))booksSaved.notice($('bookAlert'),stars);
}
function star(id){
 const next=stars.includes(id)?stars.filter(x=>x!==id):[id,...stars];
 const ok=booksSaved.save(next);
 if(!booksSaved.removeFailed)stars=next;
 syncStars();
 if(!reader.open)say(booksSaved.removeFailed?'取消失败，原收藏已保留。':ok?'已保存在此浏览器':booksSaved.pending?'新收藏仅在本页，请到「我的素材库」重试保存。':'已取消本页收藏');
 if(stars.includes(id))recentCollection('articles');
}

const reader=$('reader'),readingRoom=$('article'),article=make('section');
let origin=null,fullY=0;
function readingView(full){
 article.hidden=full;$('full').hidden=!full;
 $('analysis').setAttribute('aria-pressed',String(!full));
 $('bodyBtn').setAttribute('aria-pressed',String(full));
 reader.setAttribute('aria-labelledby',full?'fullTitle':'readingTitle');
}
function cite(id,v){
 const k=v.paragraphId||v.paragraph_id;
 const b=button('“'+v.quote+'”',()=>reader.open&&reading===id?jump(k):openRead(id,k),'citation');
 b.append(make('small','第 '+k.slice(1)+' 段　查看原文 ↗'));return b
}
function jump(k){
 const line=k==='full'?$('full'):$('line-'+k);
 if(!line)return;
 if(!article.hidden)origin={scroll:reader.scrollTop,trigger:document.activeElement};
 readingView(true);
 for(const x of readingRoom.querySelectorAll('.target'))x.classList.remove('target');
 if(k!=='full')line.classList.add('target');
 focus(line)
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
function openRead(id,spot,word){
 if(!boot.has(id))return needBook(id,()=>openRead(id,spot,word));
 const v=ps.get(id);if(!v)return;
 const b=books.get(id),s=L.samples[id];reading=id;origin=null;fullY=0;
 const headingText=h(b.title);headingText.id='readingTitle';
 article.replaceChildren(headingText,marks(v),p(v.event.scene),canStudy?node('actions',button('五步精读 →',()=>workshop(id),'go')):hint('精读未加载。请先返回，再点「重新加载」。'));
 if(v.teaching)article.append(node('brief',sub(v.teaching.label),p(v.teaching.tips)));
 if(s){
  const selected=b.paragraphs.find(z=>z.id==='P'+s[0]);
  const sample=node('brief sample',make('strong','精读一段'),make('h2',s[1]),cite(id,{paragraphId:selected.id,quote:selected.text}),p(s[2]),sub('写作提示'),p(s[3]),hint(s[4]));
  article.append(sample)
 }else{
  const detail=ESSAY_COURSE[id].detail;
  article.append(node('brief sample',make('strong','细读“'+detail.word+'”'),cite(id,{paragraphId:detail.pid,quote:detail.quote}),p(detail.effect)))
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
 const full=make('section'),fullTitle=make('h2',b.title);
 full.id='full';fullTitle.id='fullTitle';full.append(fullTitle);
 for(const x of b.paragraphs){
  const line=p(x.text);line.id='line-'+x.id;line.dataset.n=x.id.slice(1);
  if(x.id===spot&&word&&x.text.includes(word)){
   const at=x.text.indexOf(word);
   line.replaceChildren(x.text.slice(0,at),make('mark',word,'readingWord'),x.text.slice(at+word.length));
  }
  full.append(line);
 }
 full.append(button('学写法 →',()=>{$('analysis').click()}));
 readingRoom.replaceChildren(article,full);
 readingView(!!spot);refreshKeep();
 if(!reader.open)reader.showModal();reader.scrollTop=0;
 if(spot)jump(spot);
 const term=full.querySelector('.readingWord');
 if(term)term.scrollIntoView({block:'center'});
}
function refreshKeep(){
 $('keep').textContent=starText(reading);$('keep').setAttribute('aria-pressed',stars.includes(reading));
 booksSaved.notice($('readerAlert'),stars);
}
$('keep').onclick=()=>star(reading);
$('close').onclick=()=>reader.close();
reader.onclose=()=>{
 if(mode==='notes'&&!noteDraft)notebook();
 syncStars();
 if($('status').textContent==='已保存在此浏览器')$('status').textContent='';
};
$('bodyBtn').onclick=()=>{
 if(article.hidden){reader.scrollTop=0;return}
 origin={scroll:reader.scrollTop,trigger:document.activeElement};
 readingView(true);reader.scrollTop=fullY;
};
$('font').onclick=()=>{$('font').textContent=readingRoom.classList.toggle('large')?'标准字':'字号＋'};
$('analysis').onclick=()=>{
 if(!article.hidden){reader.scrollTop=0;return}
 fullY=reader.scrollTop;readingView(false);
 const loc=origin;origin=null;
 reader.scrollTop=loc?.scroll||0;
 if(loc?.trigger&&article.contains(loc.trigger))loc.trigger.focus({preventScroll:true});else $('analysis').focus({preventScroll:true})
};
let express={countGroups:()=>boot.recalledCount(),bundles:()=>[],favorites:()=>[],groupText:()=>"",notice:()=>{}};
function activateWords(){
 if(hasWords){express.sync();totalClips(express.countGroups());return}
 express=ESSAY_EXPRESSION({openRead,say,totalClips,bookmarks,onSave:()=>recentCollection('expressions'),onRemove:()=>{if(mode==='notes')notebook()}});
 hasWords=true;
}
const help=node('brief',sub('怎样找到想看的内容？'),p('在审题选材里选一类素材，再点人物或事情。展开一件事，就能看到适用的题目、写作重点和原文。已有题目时点“输入作文题”。'),p('在表达升级里，选基础词比较不同情境下的用法，或按素材、描写方向找句子，也能按立意查找结尾。例句库可以按作者、篇名和原句查找。点开摘句，学写法、看范文原段，或收藏到我的素材库。'),p('范文库里，点篇名读全文，点「学写法」查看讲解或进入五步精读。收藏和个人素材只在当前浏览器保存，换设备前可以导出。'));
help.hidden=true;$('how').closest('footer').after(help);$('how').onclick=()=>{help.hidden=!help.hidden;if(!help.hidden)focus(help)};
window.ESSAY_APP={open:openRead,close:()=>reader.close(),search:q=>needSearch(()=>{clearFilters();$('query').value=q||'';view('read')})};
window.ESSAY_SMART_APP={search:(...a)=>run(...a),getStatus:()=>({essayCount:window.ESSAY_IDS.length,mode}),getResults:()=>results};
let connected=false;
function navigate(dest,{direct,params,input,book,step,edit}={},action,keys=[],answer=null){
 if(!connected&&!direct){connectHistory();connected=true}
 if(keys.includes('shelf'))activateReading();
 for(const id of keys.filter(boot.isBook))hydrateBook(id);
 if(!answer&&keys.includes('engine'))setupEngine();
 if(keys.includes('search'))setupSearch();
 if(keys.includes('express'))activateWords();
 if(action)action();
 else if(dest==='article'){
  view('read',false);
  const study=params.get('study'),id=params.get('id'),pid=params.get('para');
  if(ps.has(study))workshop(study,Math.min(4,Math.max(0,parseInt(params.get('step'),10)||0)));
  else if(ps.has(id)){
   const spot=pid&&books.get(id).paragraphs.some(p=>p.id===pid)?pid:params.get('view')==='full'?'full':null;
   openRead(id,spot);
  }
 }else if(dest==='feature'){
  if(ps.has(book))workshop(book,Number(step));
  else view('read');
 }else if(dest==='ask'||dest==='match'){
  const text=input||params?.get('q')?.slice(0,6000)||'';
  startScroll=0;manualDraft=null;
  view('home',false,true);$('start').hidden=true;manual('ask',true);
  if(dest==='ask')boot.foldPrompt();
  run(text,'',null,'',answer);
 }else if(dest==='find'){
  view('home');manual('materialSearch',true);materials.search(params.get('find').slice(0,160));
 }else if(['word','sentence','quote'].includes(dest)){
  view('express');express.select(dest);
  const key={word:'express',sentence:'sentence',quote:'quotes'}[dest];
  const query=params?.get(key)?.slice(0,300);
  if(query)express.search(query);
  const ref=dest==='word'&&params?.get('lesson');
  if(ref&&/^word\.\d+\.\d+(?:\.pick)?$/.test(ref))queueMicrotask(()=>{
   express.openExample(ref);
   document.dispatchEvent(new Event('essayresults'));
  });
 }else{
  const next=dest==='embedded'?'home':dest;
  if(next==='home'&&!$('start').hidden)materials.show();
  if(next===mode&&mode==='home'&&!$('results').hidden)returnToMaterials();
  else if(next===mode&&mode==='express'&&$('expressionDetail').open)express.overview();
  else {if(next==='express'&&mode!=='express'&&!$('useList').childElementCount)express.select(express.tab);view(next,true,next!==mode&&next!=='portal')}
  if(edit)$('noteText')?.focus();
 }
 if(!connected){connectHistory();connected=true}
 else document.dispatchEvent(new Event('essayresults'));
 if(window!==window.top&&!navigate.bridge){navigate.bridge=true;window.essayConnectParent?.()}
}

// Browser history contains only a visit identifier and an index, never student text.
// Keep the in-memory page state for Back/Forward. Filters and favourite toggles stay
// within a page, so a long search does not require many presses to leave.
function connectHistory(){
 if(window!==window.top)return;
 const visit=Date.now(),stack=[];
 let at=0,returning=false;
 const popups=['categorySheet','expressionDetail','reader','studio'];
 function capture(){
  const exp=mode==='express'?express.snapshot():null;
  const answer=mode==='home'&&!$('results').hidden?active:null;
  const overlays=popups.filter(id=>$(id)?.open);
  const last=window.ESSAY_WORKSHOP?.snapshot();
  const key=[mode,answer?'results':'',exp?.tab,exp?.sheet,exp?.modal,...overlays,last?.origin?'annotation':''].join('|');
  const currentLine=reader.open&&article.hidden&&readingRoom.querySelector('#full .target');
  return {key,mode,exp,answer,overlays,y:scrollY,focus:document.activeElement,
   readSpot:currentLine?currentLine.id.slice(5):article.hidden?'full':null,readWord:currentLine?currentLine.querySelector('.readingWord')?.textContent:null,
   resultState:{focusIntent,all,previous,manualDraft,pickedTip},readId:reading,readY:reader.scrollTop,
   studio:last,studioY:$('studio')?.querySelector('.studyBody').scrollTop};
 }
 function restore(s){
  const has=id=>s.overlays.includes(id);
  for(const id of [...popups].reverse()){
   if(!has(id)&&$(id)?.open){
    if(id==='expressionDetail')express.overview();else $(id).close();
   }
  }
  if(mode!==s.mode)view(s.mode,false,true);
  if(mode==='home'){
   if(!s.answer)home();
   else if($('results').hidden||active!==s.answer){
    active=s.answer;({focusIntent,all,previous,manualDraft,pickedTip}=s.resultState);
    display();
   }
  }
  s.exp?.restore();
  if(has('categorySheet')&&!$('categorySheet').open)$('categorySheet').showModal();
  if(has('reader')&&!reader.open){openRead(s.readId,s.readSpot,s.readWord);reader.scrollTop=s.readY}
  if(has('studio')&&s.studio){
   if(!$('studio').open)workshop(s.studio.id,s.studio.step);
   s.studio.restore();
   $('studio').querySelector('.studyBody').scrollTop=s.studioY;
  }
  window.scrollTo(0,s.y);
  if(s.focus?.isConnected&&s.focus!==document.body)s.focus.focus({preventScroll:true});
 }
 // A shared URL describes published material only. Local drafts, search
 // phrases and personalized prompt results stay out of both the URL and state.
 function address(s){
  const url=new URL(location.href);
  for(const key of ['study','id','step','view','para','find','q','express','lesson','sentence','quotes','page'])url.searchParams.delete(key);
  if(s.studio){
   url.searchParams.set('study',s.studio.id);
   url.searchParams.set('step',s.studio.step);
  }else if(s.overlays.includes('reader')){
   url.searchParams.set('id',s.readId);
   if(s.readSpot)url.searchParams.set('view','full');
   if(s.readSpot&&s.readSpot!=='full')url.searchParams.set('para',s.readSpot);
  }else if(s.exp?.lesson&&s.exp.base){
   // Share only a public lesson ID and its base word, never the student's search text.
   url.searchParams.set('express',s.exp.base);
   url.searchParams.set('lesson',s.exp.lesson);
  }
  return url.href;
 }
 function writeState(method,s,force=false){
  const dest=address(s);
  if(method==='replaceState'&&!force&&location.href===dest)return;
  const state={essayVisit:visit,at};
  try{history[method](state,'',dest)}
  catch{history[method](state,'')}
 }
 stack.push(capture());
 try{writeState('replaceState',stack[0],true);history.scrollRestoration='manual'}catch{return}
 function remember(){
  if(returning)return;
  const s=capture();
  if(s.key===stack[at].key)stack[at]=s;
 }
 function commit(){
  if(returning)return;
  const s=capture();
  if(s.key===stack[at].key){stack[at]=s;try{writeState('replaceState',s)}catch{}return}
  // A visible close/return button already performed this transition.
  const closing=(stack[at].exp?.modal&&!s.exp?.modal)||s.overlays.length<stack[at].overlays.length||(!s.answer&&stack[at].answer&&mode==='home')||
   (stack[at].studio?.origin&&!s.studio?.origin);
  if(closing&&at>0&&s.key===stack[at-1].key){
   returning=true;stack[at-1]=s;history.back();return;
  }
  at++;stack.length=at;stack.push(s);
  try{writeState('pushState',s)}catch{stack[--at]=s;stack.length=at+1}
 }
 document.addEventListener('essayresults',commit);
 for(const event of ['click','submit']){
  document.addEventListener(event,remember,true);
  document.addEventListener(event,commit);
 }
 document.addEventListener('click',e=>{
  if(e.target.closest?.('#backToSamples')&&at>0&&stack[at-1].exp?.sheet){
   e.preventDefault();e.stopPropagation();history.back();
  }
 },true);
 document.addEventListener('cancel',e=>{
  if(at>0&&stack[at].overlays.includes(e.target.id)){
   e.preventDefault();e.stopPropagation();history.back();
  }
 },true);
 window.addEventListener('popstate',e=>{
  const state=e.state;
  if(state?.essayVisit!==visit||!stack[state.at]){returning=false;return}
  const handled=returning&&state.at===at-1;
  remember();at=state.at;returning=false;
  if(!handled)restore(stack[at]);
  remember();
  try{writeState('replaceState',stack[at])}catch{}
 });
}
boot.register({go:navigate,tab:()=>express.tab});
})();

;
});
