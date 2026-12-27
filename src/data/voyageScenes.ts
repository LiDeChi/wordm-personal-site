// Each quotation points to the published article or numbered turn it came from.
// English is a translation. Only the Chinese text is a verbatim quotation.
type Text = [string, string];
export type Scene = {
  project: string;
  image: string;
  aspect?: string;
  caption: Text;
  quote: Text;
  source: string | number;
  heading: Text;
  body: Text;
  test?: "memory" | "drawer" | "preference" | "sound";
};

const screen = "/voyage/screens/";
const gallery = "/fields/gallery/";
export const scenes: Record<string, Scene[]> = {
  wake: [
    {
      project: "OpenClaw",
      image: screen + "dashboard.png",
      aspect: "1280/486",
      caption: [
        "三月的执行大纲。看上方五个问题，从输入一路跟到界面。",
        "March notebook. Five questions follow an input all the way to the screen.",
      ],
      quote: [
        "它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式",
        "It should sense that it’s a machine, know it’s different from a human, and find ways to live with us.",
      ],
      source: "substack-post-self-evolving-lobster",
      heading: ["我先把一次回答拆给自己看", "Taking one reply apart"],
      body: [
        "年初做 OpenClaw Game Hub，我把派任务和做游戏分开。网站收任务，本机等着领活，做完把预览送回来。窗口可以关，留在本机的助手怎么办？三月，我另做了这本 OpenClaw 笔记，逐项问：我的话放在哪？它从哪些文件拿材料？哪一刻开始生成？最后我又看到了什么？",
        "In OpenClaw Game Hub the website took jobs. A worker on my machine picked them up, built a game and returned a preview. I could close the window. What about the worker? I made this notebook to trace where my words went, which files supplied context, when generation started and what finally appeared on screen.",
      ],
    },
    {
      project: "Code Agent Demo",
      image: "/orchestration-gallery/code-agent-demo.png",
      aspect: "16/9",
      caption: [
        "Code Agent Demo 的四个工位。右边空着的三个位置，恰好是我后来要算的开销。",
        "Four workspaces in Code Agent Demo. The three empty ones raise a question about idle cost.",
      ],
      quote: [
        "没有预算的子代理，下次怎么办？这个问题不能后置。",
        "What happens next time a subagent has no budget? That question can’t wait.",
      ],
      source: "frome-2026-07-13-21-23",
      heading: ["把活分出去以后，谁还得醒着？", "Who has to stay awake?"],
      body: [
        "窗口能排成四列，交接却不能靠我来回复制。在 dynamic-delegate-2 里，我给每个助手划出能读、能写的范围，交回来的东西先验收，再登记交给了谁。可要是没活时还隔几分钟让模型问一次，每个空位都在花钱。到十二月，生生内核终于能把文件变动先记下来，等收件箱有信再叫模型。",
        "Four windows didn’t solve handoffs. In dynamic-delegate-2 I limited each worker’s access, checked its output and recorded the handoff. Polling a model every few minutes would still cost money at every idle desk. By December the Shengsheng kernel could record a file change quietly and wake the model for an inbox message.",
      ],
    },
  ],
  memory: [
    {
      project: "OpenClaw",
      image: screen + "system.png",
      aspect: "1280/540",
      caption: [
        "回看 3 月 5 日。左栏已有 13,239 个注入字符，右栏当天的记忆文件却是零。",
        "March 5. On the left, 13,239 injected characters. On the right, no daily memory files.",
      ],
      quote: [
        "记忆需要重构才叫记忆。静态知识作动态构建。",
        "Memory has to be reconstructed to count as memory. Build something dynamic out of static knowledge.",
      ],
      source: "frome-2026-06-11-09-41",
      heading: ["塞进去一万多字，它记起了什么？", "What did all those characters bring back?"],
      body: [
        "这两栏可以同时成立。左边算的是这轮装进来的材料，连工作区的说明都在里面。右边只数每日记忆。后来我把经历逐行写进文件，让检索用的索引可以删掉重建。我还欠自己一个答案：找得到一件往事，和眼下会用它，中间差了哪一步？",
        "Both readings can be right. Workspace instructions count as input on the left. Only daily notes count on the right. Later I stored events line by line in files and made the search index disposable. That left a gap between finding a memory and using it when it matters.",
      ],
    },
    {
      project: "Minimal RLM",
      image: "",
      caption: [
        "用《时间感知》原文试一次。先选问题，再看送给模型的片段。",
        "Try this with my note on time. Pick a question and inspect the passage it would send.",
      ],
      quote: [
        "时间感知啊喂。过时很久，而又本身在建模时候预测能抵抗时间的事情，信号应该不会衰弱。",
        "A sense of time, please! If I predicted something would stand the test of time, its signal shouldn’t fade just because it’s old.",
      ],
      source: "frome-2026-07-19-13-28",
      heading: ["我把长文换成一个地址", "Giving a long text an address"],
      body: [
        "在 Minimal RLM 里，输入先拿到一个带版本的编号。模型起初只拿到编号和说明。它可以搜一个词，从命中处读一小段，把这段另存成一个新变量。旧版本还在，下一次就能查清它当时读的是哪一段。可检索替我找到了“价格”，并不知道上个月的价格今天还能不能用。",
        "Minimal RLM gives each input a versioned reference. The model starts with the reference and metadata. It can search, read a bounded span, then save that slice as a new variable. The original version stays available for inspection. Finding the word “price” still tells me nothing about whether last month’s price applies today.",
      ],
      test: "memory",
    },
  ],
  space: [
    {
      project: "RingBook",
      image: gallery + "ringbook-home.webp",
      caption: [
        "《环形书园》。选中的书留在左下，园子里仍然看得见别的方向。",
        "RingBook keeps the selected book at lower left and other paths in view.",
      ],
      quote: [
        "不要死磕空间的真实感。我要做的是 Agent 经验流。即：空间编排，情感设计，乐趣设计。",
        "Don’t obsess over realism. I want a flow of agent experiences. Choreograph the space, the emotion and the fun.",
      ],
      source: "frome-2026-06-06-21-40",
      heading: ["我为什么把书摆进游乐园", "Why put a book in a park?"],
      body: [
        "我看着 Brain 把迷宫里的位置换成神经元放电，再从放电猜回位置。绕了一圈，我还是不知道自己能进去干什么。那就拿读书试。RingBook 里我想保留两种距离：站远了挑一本书，走近了读，退出来还认得路口和摩天轮。",
        "I watched Brain turn a position in a maze into neural spikes and decode it back again. What could I actually do in there? I tried reading. In RingBook I wanted two distances. From afar, choose a book. Up close, read. Step back and still recognize the path and the wheel.",
      ],
    },
    {
      project: "MuseumBook",
      image: gallery + "museum-gallery.webp",
      caption: [
        "《呐喊》展馆。视线对准展品时，画面下沿才出现相应的阅读入口。",
        "The museum of Call to Arms. A reading prompt at the foot of the view identifies the exhibit.",
      ],
      quote: [
        "书房不是皮肤，而是操作系统桌面。墙上有白板，桌上有文件，旁边有书架，房间里可以有打印机、收音机、门、窗户。",
        "The study isn’t a skin. It’s the desktop of an operating system. A whiteboard on the wall, files on the desk, a bookshelf nearby. There could be a printer, a radio, a door, a window.",
      ],
      source: "frome-2026-06-09-22-33",
      heading: ["做一扇门，就得回答它通到哪一页", "Where exactly does the door lead?"],
      body: [
        "我试着把一本 EPUB 拆成展厅。先取出章节和正文，再安排展品，最后把展厅打包成静态文件。最容易做错的是把一张漂亮的说明牌当成终点。一个人站在牌子前，想看的是我凭哪一段原文这么说。",
        "For MuseumBook I turned an EPUB into rooms. Extract the chapters and text, arrange the exhibits, then package a static museum. It was tempting to stop at a handsome label. The person standing there might want to challenge it. Which passage justified the label?",
      ],
    },
    {
      project: "MuseumBook",
      image: gallery + "museum-source-reader.webp",
      caption: [
        "从展品打开《狂人日记》。原书接管画面，展厅退到后面。",
        "A Madman’s Diary opened from an exhibit. The text takes over the view.",
      ],
      quote: [
        "重点不是空间连续，而是认知连续。只要空间之间有直观联系，经验流就能成立。",
        "It’s the continuity of thought that matters. As long as the connection between spaces is intuitive, the experience can flow.",
      ],
      source: "frome-2026-07-06-09-59",
      heading: ["展厅可以消失，刚才那句话不能丢", "Let the room disappear, keep my place"],
      body: [
        "读长段文字时我索性把透视拿掉，让正文铺平。现在验收可以很具体：从展品进原文，读到一半退出，再回来还能不能接着读？这也改变了我看生成游戏的方式。模拟器能把关卡走通，我还想知道走到岔路时，到底是谁选的。",
        "To read a long passage, I dropped the perspective and flattened the page. Now I could try a concrete test. Open the source, leave halfway through and come back. Is my place still there? I started asking a related question of generated games. The simulator finished the level, but who picked the turn at the fork?",
      ],
    },
  ],
  choice: [
    {
      project: "竹子 · Zhuzi",
      image: gallery + "zhuzi-east-field.jpg",
      aspect: "16/9",
      caption: [
        "东郊。人物同处一地，昨天的遭遇能改变今天迈出的那一步吗？",
        "The eastern outskirts. Would yesterday’s encounter change a step taken here today?",
      ],
      quote: [
        "我在空间里，看到一个东西，我想这样做，Agent 想另外那样做，总有这种意志冲突的时候。",
        "I see something in a space and want to do one thing. The agent wants to do something else. Our intentions will clash sometimes.",
      ],
      source: "frome-2026-06-22-12-41",
      heading: ["我在选动作的地方找那段记忆", "Looking for the memory at the point of choice"],
      body: [
        "《竹子》那版独立演示里，人物已经攒下满本日记。我顺着程序往下读，到了决定下一步的地方，日记根本没被翻开。那一版没接通模型，规则就能把这场戏演完。光给人物添一段身世，我看不出昨天到底改了今天的什么。",
        "In the standalone Zhuzi demo a character had a whole diary. I followed the code down to the next action. Nothing there consulted the diary. That build used rules and never reached a model. I could add a biography and still have no way of seeing what yesterday had changed.",
      ],
    },
    {
      project: "wode · 數字世界",
      image: screen + "trace.png",
      aspect: "1280/633",
      caption: [
        "右上角按顺序读。第 22 条是我，第 31 条是导师，第 32 条才轮到导演。",
        "Read the trail at top right. I’m entry 22, the mentor is 31 and the director is 32.",
      ],
      quote: [
        "如果一条记忆不能影响行动，它就只是档案。",
        "If a memory cannot affect an action, it’s just an archive.",
      ],
      source: "frome-2026-07-18-09-40",
      heading: ["我想点一下，就追回最初那句话", "One click back to the first sentence"],
      body: [
        "在《数字世界》里，我让每个决定记下它接的是哪一条。点开《窃符》里导演的第 32 条，画面沿 cause 往回找，把无关的线压淡。这段戏为什么先让我看，不让我动？我原来选的是“雕琢好的一段”。导师给了预算，导演把这个要求解释成了“观看”。线连起来，只能证明程序记下了来由。还得试着改一次。",
        "In Digital World each decision records its parent. Open director entry 32 and the view follows cause backward, fading the other paths. Why can I only watch? I asked for a polished sequence. The mentor gave it a budget. The director translated “polished” into “watch”. A recorded link is a claim about a cause. Now I need to change something.",
      ],
    },
    {
      project: "wode · 數字世界",
      image: screen + "edit.png",
      aspect: "1280/633",
      caption: [
        "右侧导师笔记。手改过的值有自己的来源，之后的观察不能直接盖掉它。",
        "Mentor notes at right. An explicit edit takes precedence over subsequent inference.",
      ],
      quote: [
        "可以用钥匙来表达权限。我给它哪把钥匙，它就能打开哪类机器、文件、工具或空间。",
        "Permissions could work like keys. The key I give it determines which machines, files, tools or spaces it can open.",
      ],
      source: "frome-2026-07-12-10-02",
      heading: ["我亲手改成 0.3，再让它猜一次", "I set it to 0.3 and let it guess again"],
      body: [
        "验收时，把导师猜的“人心粗细”从 0.87 改到 0.3，再点一次“追问为什么”。这次笔记仍是 0.3。导演想改导师的笔记也会被拒绝。多存一个来源，能决定下一次谁有权改这个值。可我下一次进来，真能看见它为我改过的东西吗？",
        "In the acceptance test a reader changed the mentor’s estimate of desired detail from 0.87 to 0.3 and asked “why” again. The note stayed at 0.3. A director’s attempt to edit it was refused too. The source of a value now determined who could overwrite it. Would the change actually reach my eyes?",
      ],
    },
  ],
  sight: [
    {
      project: "生生 · ShengSheng",
      image: screen + "harbour.jpg",
      aspect: "1600/1025",
      caption: [
        "生生公开展示的夜港。先看灯火，再打开下方的作品入口。",
        "The night harbour in Shengsheng’s showcase. The works entrance sits below the lights.",
      ],
      quote: [
        "我不只是打开一个网页应用，而是进入一个会思考的书房。",
        "I’m not just opening a web app. I’m entering a study that can think.",
      ],
      source: "frome-2026-06-09-22-33",
      heading: ["灯亮了，我想看看它今天做了什么", "The lights are on. What has it made today?"],
      body: [
        "我想让人回来时，能从桌上多出来的东西看出它这段时间在忙什么。于是我把入口放在日常场景里。可沿着入口往里走，发生过一件很难堪的事。那轮图集自动检查 122 项全过，我亲手打开，连一张画也没看见。",
        "I wanted someone returning to notice what had appeared on the desk while they were away. So I put an entrance to the work inside an everyday scene. Following that entrance once led to an embarrassing discovery. All 122 automated gallery checks had passed. I opened the gallery and couldn’t see a single picture.",
      ],
    },
    {
      project: "生生 · ShengSheng",
      image: screen + "folio.jpg",
      aspect: "1600/1025",
      caption: [
        "公开展示的作品目录。下面的抽屉把两次故障放在一起示意，截图记录的是正常界面。",
        "The published folio in its working state. The drawer exercise combines two separate failures.",
      ],
      quote: [
        "它即使有具身，也只是提升了其时连续的环境对它的刺激，没有本质区别。",
        "Even giving it a body would only make the environment’s stimuli more continuous. There’s no fundamental difference.",
      ],
      source: "frome-2026-07-15-22-11",
      heading: ["抽屉已经打开。那张画呢？", "Drawer open. Where’s the picture?"],
      body: [
        "工坊里还有一次，把手会动，实心木块却挡着里面的东西。我过去盯着开关，检查“打开”有没有变成真。现在我把眼睛放到玩家站的位置，先看画有没有露出来，再试能否点到，最后看拿走它以后还留不留在原处。三步里任何一步都可能单独出错。",
        "In the workshop a handle moved but a solid block hid the contents. I’d checked whether the open flag became true. From the player’s position I needed to see the print, reach it and check if it disappeared from the drawer after pickup. Each step could fail independently.",
      ],
      test: "drawer",
    },
  ],
  voice: [
    {
      project: "Becoming",
      image: screen + "river.png",
      aspect: "1280/860",
      caption: [
        "后来试做的都江堰水路。那次被我否掉的题目叫“河村渡运”，两者要分开看。",
        "A later Dujiangyan waterway trial. The rejected ferry scenario was a different proposal.",
      ],
      quote: ["为什么是河村渡运？", "Why a village ferry?"],
      source: 20,
      heading: ["顺着题目往前翻，第一个提它的是助手", "The assistant had suggested it first"],
      body: [
        "十二月十七日，聊了半天机器怎么给我造一个世界，助手挑了个它自己举过的例子。我一问，它倒能找出我们在哪儿聊过渡运。可再往前翻，找不到我说想玩它的那句话。我越问为什么，记录里这个词反而越多。",
        "On December 17 we were talking about a machine building a world for me. The assistant chose its own example. It could point to earlier mentions of a ferry, but I couldn’t find a line where I’d asked to play it. Each time I challenged the choice, the topic appeared in the record again.",
      ],
    },
    {
      project: "Becoming",
      image: screen + "lost.png",
      aspect: "1280/860",
      caption: [
        "水路试作中表达迷茫后，四个动作收成一个“去看看”。这只说明当下的回应变了。",
        "After confusion was expressed, four options became a single action. This shows a local response.",
      ],
      quote: [
        "为什么没头没脑地来一个我不感兴趣的场景。",
        "Why throw me into a scene out of nowhere that I’m not interested in?",
      ],
      source: 21,
      heading: ["一句反对，不能再给题目加一票", "An objection shouldn’t count as another vote"],
      body: [
        "我想改的是选题顺序。先分清谁提的、谁转述、我有没有点头，再决定要不要造这个世界。0.1 版里，浏览器先把可读的材料排好、截短，模型只能在这份清单里挑。哪怕模型很会挑，最初那句反对如果被截掉了，它拿什么纠错？",
        "I wanted to change the order of operations. Identify the author, follow repetitions to their source and check whether I agreed before building the world. In version 0.1 the browser ranked and clipped the materials first. The model could only choose from that list. What could it correct if the objection was already gone?",
      ],
      test: "preference",
    },
  ],
  desk: [
    {
      project: "Freestyle × 生生",
      image: screen + "desk.png",
      caption: [
        "十二月的书案联调。第二次只要一句题目，右侧回答仍得找回上轮那张旧车票。",
        "December desk test. A title requested in turn two depends on the old ticket from turn one.",
      ],
      quote: [
        "不是应该基于我感兴趣的东西吗？如果agent 不知道，那 agent 就应该有管线去了解我。了解我身处的环境。",
        "Shouldn’t it start with what interests me? If the agent doesn’t know, it should have a way to get to know me. To understand the environment I’m in.",
      ],
      source: 22,
      heading: ["我给它一张旧车票，再把车票从问题里拿掉", "Take the ticket out of the second question"],
      body: [
        "书案里第一轮给的是旧车票、背面的学校邮戳和一段散文。第二轮只要一个题目，看它还拿不拿得到上文。这样的两轮接得上，最多说明材料带过去了。后来我在生生内核里追得更细：这次调用用了哪版规则、账本读到哪一行、打开了哪个版本的文件？",
        "The first turn supplied an old ticket, a school postmark and a request for prose. The next asked only for a title. Carrying the details across proves a short handoff. Later, in the Shengsheng kernel, I wanted to know which rules were active, where the ledger stopped and which file versions were read.",
      ],
    },
    {
      project: "Freestyle · 潮线",
      image: screen + "partial.png",
      caption: [
        "《门槛之外，回声未定》第三版，一部分物件接通。看两个圆片和门之间的位置。",
        "Beyond the Threshold, version three. Some objects are connected. Watch the two discs and the door.",
      ],
      quote: [
        "协调者当然是 LLM 啊，它决定自己下一轮看到什么信息。",
        "Of course the coordinator is an LLM. It decides what information it sees next.",
      ],
      source: 4,
      heading: ["可它怎么知道，自己把声音接反了？", "How would it know the sound was wired backward?"],
      body: [
        "我让作者试读自己的作品。初稿里，门挪了，画面变了，混音没动。重新绑上声音，第一版又把方向接反。换一个读者，固定两个落点，只动同一个物件，再把声音的实际读数交还给作者。这回它有机会拿自己的预期跟结果对一下。",
        "I had the author try its own work. Moving the door changed the first draft visually but left the mix untouched. The first version with sound reversed the intended direction. An independent reader moved one object between two fixed points and returned the measured strengths. Now the author could compare its prediction with the result.",
      ],
      test: "sound",
    },
    {
      project: "Freestyle · 潮线",
      image: screen + "joined.png",
      caption: [
        "第三版全部接通。看右侧的“回声”，两次都是 95%，但听者的位置和接上的线变了。",
        "Fully connected. Both end at 95% echo, yet the listener moved and the connections changed.",
      ],
      quote: [
        "如果没达到你的目标，它就要学会调整它的上下文策略。",
        "If it falls short of your goal, it has to learn to adjust its context strategy.",
      ],
      source: "frome-2026-07-01-21-43",
      heading: ["能重放当时的输入，还不能说它学会了", "Replaying an input doesn’t establish learning"],
      body: [
        "我得等到第四版，才把“接通了哪些物件”写明白。回到生生内核，我现在能用规则版本、文件指纹和账本位置，重建交给模型的那段文字，逐字核对。重放到这里就停，模型里面怎么想的我看不见。NESP 另做过一批对照，试提前准备、偏离后修复和拒绝反复摇摆。裸跑和回档版各过零题，前向版过三题。每题只跑一次。换题、换版本、过几天再问，还会这样吗？",
        "It took four versions to describe which objects were connected. Back in the kernel, I can reconstruct the text sent to the model from rule versions, file fingerprints and ledger positions. That tells me nothing about its private reasoning. A separate NESP trial tested preparation, drift repair and repeated reversals. The bare and rollback versions each passed zero tasks. The forward version passed three. One attempt each. What happens with different tasks, a new version or a few days in between?",
      ],
    },
  ],
};
