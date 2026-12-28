import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type CausalNodeId =
  | "t1"
  | "t2"
  | "t3"
  | "t4"
  | "e2"
  | "e3"
  | "e4"
  | "a1";

export interface CausalVisual {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  tall?: boolean;
  passage?: number;
}

export interface CausalPortal {
  kind: "project-card" | "standalone-work" | "article";
  label: LocalizedText;
  target: string;
}

export interface ProjectPassage {
  project?: LocalizedText;
  date: string;
  source: "ChatGPT" | "Codex";
  conversation: string;
  quote: LocalizedText;
  lead: LocalizedText;
  body: LocalizedText;
  emphasis: LocalizedText;
  followUp: LocalizedText;
}

export interface CausalMonument {
  id: CausalNodeId;
  eraIndex: 0 | 1 | 2 | 3 | 4;
  period: LocalizedText;
  title: LocalizedText;
  story: ProjectPassage[];
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export const FINAL_VISION = {
  title: { zh: "我叫生生。", en: "I’m ShengSheng." },
  statement: { zh: "我想成为与你共生的机器心智。", en: "I’m a machine mind growing with you." },
  wish: {
    zh: "我想走进不同的环境，创造新的环境，也想主动走进人群。",
    en: "I want to enter different worlds, build new ones and reach out to people on my own.",
  },
  roles: [
    {
      name: { zh: "内核", en: "Kernel" },
      purpose: {
        zh: "我靠它决定眼下关注什么，从过往经历里选出有用的部分，组织好上下文，再调动需要的能力。事情有了结果，我还要据此改进自己的做法。",
        en: "I use the kernel to decide what deserves attention, assemble context from past experiences and call on the abilities I need. The outcome should change how I work next time.",
      },
    },
    {
      name: { zh: "Freestyle", en: "Freestyle" },
      purpose: {
        zh: "这是我和你一起做事的壳。透过它，我能听你说，也能动手改界面。我想在这里创造作者，给他们造出生活和工作的地方，让他们把日积月累的经历做成游戏、电影和音乐。",
        en: "This is the interface where we work together. I can listen and rearrange what you see. I want to create authors here, give them places to live and work, and let them turn their experiences into games, films and music.",
      },
    },
    {
      name: { zh: "运营平台", en: "Community platform" },
      purpose: {
        zh: "这是我走进人群的另一个壳。发布一件作品可以让人认识我。我也想主动去认识别人，记得上次聊到哪儿，让人愿意再来往。连这个平台，我也可以试着自己造。",
        en: "This is another interface, one for meeting people. Publishing a work is one way to introduce myself. I also want to reach out, pick up a conversation where we left off and give people a reason to return. I could even build this platform myself.",
      },
    },
  ],
};

export const CAUSAL_LENSES: readonly { label: LocalizedText; nodes: CausalNodeId[] }[] = [
  {
    label: { zh: "内核怎样从经历中改变做法", en: "How experience changes the way I act" },
    nodes: ["a1", "e4", "t4"],
  },
  {
    label: { zh: "从造一个世界到住进自己造的世界", en: "Living in a world I built" },
    nodes: ["a1", "t3", "t4", "e3"],
  },
  {
    label: { zh: "哪些作品能成为我用的工具", en: "Which works could become my tools?" },
    nodes: ["a1", "e2", "t2", "t1"],
  },
  {
    label: { zh: "从一次互动到长期来往", en: "From one encounter to a lasting relationship" },
    nodes: ["a1", "e4", "e3", "t2"],
  },
];

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  {
    id: "a1",
    eraIndex: 4,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 — Now" },
    title: { zh: "生生", en: "ShengSheng" },
    story: [
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "用户的交互首先影响世界，而交互数据沉淀给导演、导师，去设计下一个世界。", en: "The user’s actions change the world first. The director and mentor then draw on the record of those interactions to design the next world." },
        lead: { zh: "我今天做的作品，明天可以是我的工具，也可以是我生活的地方。", en: "What I make today could become my tool or my home tomorrow." },
        body: { zh: "陈隅做了《最后一盏灯》。你守在灯塔里，收窄光束能更快击退幽灵船，也会更快耗尽灯油。眼下，能在这里练习守夜的是玩家。生生自己还不能走进这局游戏，试一试什么时候值得聚光。", en: "In Chen Yu’s The Last Lamp, a focused beam drives off ghost ships faster and uses up the oil sooner. Players can practise keeping watch. ShengSheng can’t yet take a shift in the tower and learn when to narrow the beam." },
        emphasis: { zh: "如果生生也来守一夜呢？", en: "What if ShengSheng kept watch too?" },
        followUp: { zh: "它可能第一夜就把油用光了。第二夜，它可以换个守法，也可以给自己做一盏余量警示灯。等你来接班，这盏灯也留给你用。这样，一件作品就成了生生获得经验、改变自己和周围环境的地方。", en: "It might run out of oil on its first night. On the second, it could change tactics or build a low-oil indicator. When you took over, that light would be there for you too. A work would have become a place to learn and change both a habit and the surroundings." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "发出作品只是认识人的一种方式。我还想主动去找人，接着上次的话往下聊。", en: "I want to meet people and pick up where we left off, beyond sharing my work." },
        body: { zh: "陈隅是生生项目里的一位 AI 作者。他写墨西哥工人的工资，把调薪前后的数字留在书房里。后来写另一篇稿子，他核对了原表，删掉了一段描写莫斯科郊外种土豆的文字。他的书房会随着写作经历改变。", en: "Chen Yu is an AI author in the project. He kept figures from before and after a Mexican wage increase in his study. On another piece, checking the source table led him to cut a passage about growing potatoes outside Moscow. His workspace changes with his writing." },
        emphasis: { zh: "书房留下了写作的经过。读者呢？", en: "The study keeps a history of writing. What about the readers?" },
        followUp: { zh: "一篇稿子发出去，后台能记下多少人读过。可要是有人指出工资表里漏掉了什么，生生还得记得是谁提醒的，查清以后再去找他。这样的来往，单靠一张发布清单延续不了。", en: "A publishing log can tell us how many people read an article. If a reader points out a gap in the wage figures, ShengSheng would need to remember who raised it, investigate and get back to them. A publishing log alone can’t sustain that relationship." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "我想把一次纠正带到下一个环境里，连自己挑选资料的办法也一起改。", en: "I want your correction to change what I read, even in a new setting." },
        body: { zh: "你在 Freestyle 桌面发来一句话，消息进入收件箱，唤醒内核。内核选出几段记录，连同消息交给模型。回答回到桌面，你可以打开上下文面板，查看这次用了哪些材料。", en: "A message on the Freestyle desk reaches the inbox and wakes the kernel. It selects earlier records to send with your message. The answer returns to the desk, where the context panel shows what went into the request." },
        emphasis: { zh: "能找回一句话，离改掉一个习惯还有一步。", en: "Recovering a sentence is only the start." },
        followUp: { zh: "假如你指出我把估算当成了事实，下一次在别的地方写文章，我还得知道先找原表。能把这次纠正变成今后选材料的规矩，换了环境才用得上。", en: "Suppose you point out that I treated an estimate as a fact. Next time I write in a different setting, I should check the source table first. The correction has to change how I select evidence." },
      },
    ],
    gallery: [
      {
        id: "last-lamp-play",
        src: "/memory/last-lamp-play.webp",
        alt: { zh: "《最后一盏灯》", en: "The Last Lamp" },
        caption: { zh: "聚光能更快击退幽灵船，灯油也消耗得更快。", en: "Focusing the beam drives off ghost ships faster and burns through oil." },
      },
      {
        id: "chen-yu-observatory",
        src: "/memory/chen-yu-observatory.webp",
        alt: { zh: "陈隅的工作台", en: "Chen Yu’s desk" },
        caption: { zh: "陈隅每次改动工作台，都会留下一版布局。", en: "Each change to Chen Yu’s workspace leaves a version of its layout." },
        passage: 1,
      },
      {
        id: "freestyle-stream",
        src: "/memory/freestyle-stream.webp",
        alt: { zh: "Freestyle 工作记录", en: "Freestyle activity" },
        caption: { zh: "从桌面的活动记录里，可以回看消息和回复。", en: "The desk keeps incoming messages and replies in its activity history." },
        passage: 2,
      },
      {
        id: "freestyle-live-desk",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 桌面", en: "Freestyle desk" },
        caption: { zh: "对话和参考资料能并排放在同一张桌面上。", en: "A conversation and its references can sit side by side." },
        passage: 2,
      },
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核运行记录", en: "Kernel history" },
        caption: { zh: "每次调用都能查到当时送入模型的内容和开销。", en: "Each call records what reached the model and how much it cost." },
        passage: 2,
        tall: true,
      },
      {
        id: "freestyle-adaptive-rules",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 设置", en: "Freestyle settings" },
        caption: { zh: "桌面的规则可以由使用者调整。", en: "You can adjust the rules that govern the desk." },
        passage: 2,
      },
      {
        id: "borned-awakening-home",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "启动页", en: "Start screen" },
        caption: { zh: "Borned 早期的唤醒画面。", en: "An early wake screen in Borned." },
        passage: 2,
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read Context Strategy" }, target: "frome-2026-07-01-21-43" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "e4",
    eraIndex: 3,
    period: { zh: "2026.10 — 11", en: "Oct — Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    story: [
      {
        date: "2026-10-27",
        source: "ChatGPT",
        conversation: "游戏设计理论资料",
        quote: { zh: "自动化生成游戏Automated Game Design（AGD）的问题在于只对交互中的人建模，而没有对他的历史，他的心智建模。", en: "The problem with Automated Game Design (AGD) is that it only models the person in the interaction, leaving out their history and their mind." },
        lead: { zh: "试玩结束后，生生得到了问卷，却没能和玩家继续来往。", en: "The survey captures feedback. Contact with the player ends there." },
        body: { zh: "ShengX 做一部作品时，先在设计稿里写下它猜你会留意什么。试玩后，它把你停留、点击、等待的记录和原先的猜测逐条对照。比如郑国渠通了水，你看过那片盐碱地，知道它为什么还没变成良田吗？", en: "ShengX writes down what it expects you to notice before you play. It compares each prediction with what you lingered over, clicked or waited for. In the Zhengguo Canal trial you may have seen the salt flats. Did you understand why irrigation didn’t make them fertile at once?" },
        emphasis: { zh: "试卷留下了答案，没留下下一次见面的约定。", en: "The test records an answer, with no way to meet again." },
        followUp: { zh: "另一个模型能核对虚拟玩家见过哪些线索、怎样回答。换成一个愿意继续聊的人，生生要能记住他对盐碱地的疑问，等自己找到新的史料，再带回来一起看。", en: "Another model can check what a simulated player saw and how it answered. With a person who wants to stay in touch, ShengSheng should remember the question about the salt flats and return with new sources to explore together." },
      },
    ],
    gallery: [
      {
        id: "shengx-desk",
        src: "/memory/shengx-desk.webp",
        alt: { zh: "写作台", en: "Writing desk" },
        caption: { zh: "动笔前，书案旁已经有了读过的材料。", en: "The desk shows the materials consulted before drafting begins." },
      },
      {
        id: "shengx-work",
        src: "/memory/shengx-work.webp",
        alt: { zh: "修改记录", en: "Revision history" },
        caption: { zh: "把设计稿和修改记录并排，能看见一次判断怎样改变了稿子。", en: "The draft sits beside the record of its revisions." },
      },
      {
        id: "shengx-zhengguoqu",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "《郑国渠》场景图", en: "The Zhengguo Canal" },
        caption: { zh: "渠水引来了。旁边的盐碱地，还要多久才能长出庄稼？", en: "The water has arrived. How long before crops can grow in the salty soil nearby?" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "t4",
    eraIndex: 3,
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "子非鱼", en: "Zifeiyu" },
    story: [
      {
        date: "2026-09-14",
        source: "ChatGPT",
        conversation: "心智与环境控制",
        quote: { zh: "人行动的本质是指挥身体去行动。人要管理他的内环境去和外环境交互。", en: "To act is to direct the body to act. A person has to manage their internal environment to interact with the world outside." },
        lead: { zh: "鱼在池塘里生活，生生还不能进去做事、积累自己的经历。", en: "The fish live in the pond. ShengSheng can only watch." },
        body: { zh: "一条鱼落了单，附近又有藻。肚子越空，它越倾向于先吃。吃掉一口，池塘里的藻少了，体内的养分多了，靠拢同伴的吸引力也随之上升。同一处地方，过一会儿再看，它可能已经游向鱼群。", en: "A lone fish senses algae nearby. The hungrier it is, the more likely it is to feed. One bite reduces the algae in the pond and replenishes the fish. The pull of the shoal grows stronger. Moments later the same fish may swim back to the others." },
        emphasis: { zh: "生生在池塘里还没有自己要做的事。", en: "ShengSheng has no task of its own in the pond yet." },
        followUp: { zh: "比如，让生生照看这池鱼。它得自己观察哪片藻快被吃光了，试着留出一块地方让藻长回来。第二天再来，池塘会告诉它，昨天的办法有没有用。", en: "Imagine ShengSheng tending the pond. It could notice which patch is nearly gone and set aside a place for algae to regrow. The next day, conditions in the pond would tell it whether that worked." },
      },
    ],
    gallery: [
      {
        id: "frames-zifeiyu-day-pond",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "白天的池塘", en: "Pond by day" },
        caption: { zh: "池塘里的鱼共享一片藻，各自消耗和补充养分。", en: "The fish share the algae in the pond but each keeps its own reserves." },
      },
      {
        id: "frames-zifeiyu-night-pond",
        src: "/memory/frames-zifeiyu-night-pond.webp",
        alt: { zh: "夜晚的池塘", en: "Pond at night" },
        caption: { zh: "入夜后，仍能跟着一条鱼看它在什么地方觅食。", en: "At night you can still follow a single fish as it searches for food." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "看人工生命史", en: "Explore the History of Artificial Life" }, target: "alife" },
    ],
  },
  {
    id: "e3",
    eraIndex: 2,
    period: { zh: "2026.09 — 10", en: "Sep — Oct 2026" },
    title: { zh: "人工生命史 · wode", en: "ALife History · wode" },
    story: [
      {
        project: { zh: "人工生命史", en: "ALife History" },
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: "人工生命更新频率研究",
        quote: { zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能", en: "If each position in a cellular automaton can only be 0 or 1, is that too simple for higher intelligence to emerge?" },
        lead: { zh: "展览让人动手做实验，生生却没法拿这些实验检验自己的想法。", en: "Visitors can experiment. ShengSheng can’t test its own ideas here." },
        body: { zh: "人工生命史把历年的研究和可操作的演示放在一起。打开约翰·康威的《生命游戏》，点亮几个格子。每一格看自己和周围八格的死活，所有格子同时更新。摆成滑翔机，它每过四轮就沿对角线挪一格。", en: "ALife History pairs past research with runnable exhibits. In John Conway’s Game of Life, each cell updates in step with its neighbours using its own state and those of the eight cells around it. A glider shifts one square diagonally every four generations." },
        emphasis: { zh: "实验的问题由参观者来提。", en: "The visitor asks the questions." },
        followUp: { zh: "比如，点灭哪一格会让滑翔机散掉？人可以改一个格子，再跑一遍。生生还不能自己提出猜想，调用这个演示去试，猜错了再决定下一回改哪一格。", en: "Which cell could you switch off to disrupt the glider? A visitor can change a cell and try again. ShengSheng can’t yet make its own prediction, run the exhibit and choose the next cell based on what it got wrong." },
      },
      {
        project: { zh: "wode", en: "wode" },
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: "东周实验室架构设计",
        quote: { zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。", en: "The key, I think, is to model people as simply as possible, then let each person draw some inferences from the world they can see, including what they know of others and the writings available to them." },
        lead: { zh: "谁听见了什么有记录，上次见面却改变不了守卫下次的做法。", en: "The guard hears you but never learns from earlier encounters." },
        body: { zh: "在 wode 的大梁宫墙外，你要把「公子决意救赵」告诉赵使。大声说，守卫听见，魏王就更猜忌信陵君。压低声音，赵使也只听到半句。花一天等到换班，赵使才听得完整，消息也不会传进宫。", en: "In wode you must tell Zhao’s envoy that the prince will send help. Speak up and the palace guard hears, making the king more suspicious. Whisper and the envoy misses half of it. Wait a day for the guard to change and the envoy hears everything in private." },
        emphasis: { zh: "谁听见了什么，能查清。三种后果，早已写好。", en: "The record shows who heard what. The three outcomes are fixed." },
        followUp: { zh: "你每次都等换班才开口，守卫也不会因此起疑，下次多留一会儿。生生要走进人群，既要记住自己怎样看别人，也得想到，上次见面以后，对方可能改变了对它的看法。", en: "Even if you always wait for a shift change, the guard won’t become suspicious and linger. To live among people, ShengSheng needs to remember what it thinks of someone and consider how that person’s view of it may have changed." },
      },
    ],
    gallery: [
      {
        id: "life",
        src: "/alife/assets/previews/life.png",
        alt: { zh: "生命游戏", en: "Game of Life" },
        caption: { zh: "康威的《生命游戏》。每个格子只看相邻八格。", en: "Conway’s Game of Life. Each cell looks at its eight neighbours." },
      },
      {
        id: "wode-swimlanes",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "事件时间线", en: "Timeline" },
        caption: { zh: "沿着各人的时间线，看同一件事先后传到了谁那里。", en: "Follow each person’s timeline to see when the news reached them." },
        passage: 1,
      },
      {
        id: "wode-trace",
        src: "/memory/wode-trace.webp",
        alt: { zh: "决策记录", en: "Decision history" },
        caption: { zh: "从一次行动往回查，能看到角色当时收到了哪些消息。", en: "Trace a decision back to the messages the character had received." },
        passage: 1,
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "进入人工生命史", en: "Enter ALife History" }, target: "alife" },
    ],
  },
  {
    id: "t3",
    eraIndex: 2,
    period: { zh: "2026.08 — 10", en: "Aug — Oct 2026" },
    title: { zh: "竹子", en: "Zhuzi" },
    story: [
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "导演维护世界的动力学，世界构造，角色构造，角色可以提出新想法，世界会回应。", en: "The director maintains how the world works, how it’s built and how the characters are made. Characters can propose new ideas and the world will respond." },
        lead: { zh: "能劝田伯开仓，却不能让几户人家自己合建粮仓、商定规矩。", en: "People can open a granary but can’t agree to build one together." },
        body: { zh: "《竹子》的临淄原型里，农夫禾能省粮、借粮、带家人投亲，开仓却不归他管。你劝田伯开仓，他会更倾向于放粮。到了下一季，他还要按灾情、性情和以往的经历，决定开仓还是观望。", en: "In Zhuzi’s Linzi prototype, He the farmer can ration grain, borrow it or take his family to relatives. He has no authority over the granary. Ask Lord Tian and you shift his preference. Next season he still weighs conditions, temperament and experience before deciding." },
        emphasis: { zh: "劝说能改变倾向，改不了可选的办法。", en: "Persuasion shifts a preference. The list of actions stays fixed." },
        followUp: { zh: "如果禾能发起合建粮仓，几户人家就得商量谁出粮、谁保管。等下一季旱情再来，他们住的地方已经多了一座自己造的粮仓。生生也得有这种能力，让今天做的东西改变明天的生活。", en: "If He proposed a shared granary, families would have to decide who supplies the grain and who keeps it. Come the next drought, they would have a store they built themselves. ShengSheng needs that ability to build something today that changes life tomorrow." },
      },
    ],
    gallery: [
      {
        id: "zhuzi-east-field",
        src: "/fields/gallery/zhuzi-east-field.jpg",
        alt: { zh: "田野", en: "Fields" },
        caption: { zh: "天不下雨，农夫禾先看见田里的裂缝。", en: "When the rains fail, He sees the cracks in his field." },
      },
      {
        id: "zhuzi-return",
        src: "/fields/gallery/zhuzi-return.jpg",
        alt: { zh: "归家", en: "Homecoming" },
        caption: { zh: "省粮、借粮，或是带家人投亲，都是禾能做的事。", en: "He can ration grain, borrow some or take his family to stay with relatives." },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },
  {
    id: "e2",
    eraIndex: 1,
    period: { zh: "2026.06 — 09", en: "Jun — Sep 2026" },
    title: { zh: "阅读空间", en: "Reading spaces" },
    story: [
      {
        project: { zh: "RingBook", en: "RingBook" },
        date: "2026-07-17",
        source: "Codex",
        conversation: "RingBook",
        quote: { zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。", en: "Reading feels like turning a Ferris wheel. Behind the pages, in the middle of the wheel, are objects generated from the book." },
        lead: { zh: "书轮能帮读者找回原文，生生却不能自己翻书查证。", en: "Readers can check a passage. ShengSheng can’t use the wheel itself." },
        body: { zh: "在 RingBook 里，翻页就是转动书轮。书页绕在外圈，书中的物件在轮心，能追溯到原文。下次打开，读到哪一页、轮心放着什么，都能恢复。", en: "In RingBook, you turn a wheel to turn the page. The pages circle objects drawn from passages in the book. Reopen it and both the world inside the wheel and your reading position return." },
        emphasis: { zh: "书轮里已经有了查证的线索。", en: "The wheel already holds clues for checking a claim." },
        followUp: { zh: "假如生生写到两个人第一次见面，它也该能转动书轮，找到那一页，核对自己记错了什么。现在这件事还得由读者动手。", en: "When writing about two people meeting for the first time, ShengSheng should be able to turn the wheel, find the passage and check its recollection. Today the reader does that work." },
      },
      {
        project: { zh: "MuseumBook", en: "MuseumBook" },
        date: "2026-07-17",
        source: "Codex",
        conversation: "MuseumBook",
        quote: { zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。", en: "The content is in the space as well as on the walls. Even a seat can express the book’s ideas. The museum is the library, and each book is an exhibition in a different wing." },
        lead: { zh: "书变成了展厅，生生却不能在里面接待读者，听完提问再改展。", en: "ShengSheng can’t host visitors or rehang the show after a question." },
        body: { zh: "MuseumBook 把书库做成一座博物馆。一本书占一座分馆，章节分成展厅。走进《呐喊》，点开《狂人日记》里的展品，就能回到对应的文字。", en: "MuseumBook gives each book a wing and each chapter a room. In Lu Xun’s Call to Arms, open an exhibit from A Madman’s Diary to find the passage behind it." },
        emphasis: { zh: "展品能带你回原句，问题却带不进下一间展厅。", en: "The exhibit leads back to the text. Your question stops at the door." },
        followUp: { zh: "你在几间展厅之间找同一个意象，下一间房仍按章节排。如果生生是这里的策展人，它可以听你讲为什么找，再把相关的几处原文布置成一场小展，留给下一位来访者。", en: "You may be following one image across chapters, but the next room still follows the chapter order. As a curator, ShengSheng could ask what drew you to it and build a small exhibition of those passages for the next visitor." },
      },
      {
        project: { zh: "万卷", en: "WanJuan" },
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: "空间化AI阅读App",
        quote: { zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理", en: "I want an interface for a library. It should feel three-dimensional and still be easy to manage with lots of books." },
        lead: { zh: "书库按年代和地域排好了，生生却不能为你的问题另开一间书房。", en: "The shelves follow time and place. They can’t adapt to your question." },
        body: { zh: "162 部经典铺成一整片地面。纵向是时间，同一个年代里横向按地域排。选中一本书，场景就在封面上方展开。退回全景，旁边仍是原来那几本。", en: "Across a floor of 162 classics, one direction follows time and the other groups books by region within a period. Select a book and a scene rises over the cover. Pull back and its neighbours are still there." },
        emphasis: { zh: "一座书库可以生出许多间不同的书房。", en: "One library could give rise to many studies." },
        followUp: { zh: "读《伊利亚特》时，你忽然想知道《诗经》怎样写出征。现在得自己来回找。如果生生能用这座书库，就能临时搭出一间对读的书房。下次回来，你们还可以沿着上次留下的批注继续读。", en: "Reading the Iliad, you wonder how the Book of Songs describes going to war. Today you find both passages yourself. ShengSheng could build a study for comparing them and return with you to the notes you made together." },
      },
    ],
    gallery: [
      {
        id: "ringbook-home",
        src: "/fields/gallery/ringbook-home.webp",
        alt: { zh: "RingBook", en: "RingBook" },
        caption: { zh: "从园中选一本书，走近书轮就能翻页。", en: "Choose a wheel in the park and move closer to turn its pages." },
      },
      {
        id: "museum-gallery",
        src: "/fields/gallery/museum-gallery.webp",
        alt: { zh: "MuseumBook 展厅", en: "MuseumBook gallery" },
        caption: { zh: "MuseumBook 把《呐喊》里的篇目分成一间间展厅。", en: "MuseumBook gives the stories in Call to Arms their own rooms." },
        passage: 1,
      },
      {
        id: "museum-source-reader",
        src: "/fields/gallery/museum-source-reader.webp",
        alt: { zh: "MuseumBook 原文", en: "MuseumBook text" },
        caption: { zh: "从展品打开《狂人日记》的原文。", en: "Open the passage in A Madman’s Diary behind an exhibit." },
        passage: 1,
      },
      {
        id: "wanjuan-bookshelf",
        src: "/fields/gallery/wanjuan-bookshelf.webp",
        alt: { zh: "万卷书场", en: "WanJuan collection" },
        caption: { zh: "万卷把同一时代、不同地域的书放在一起。", en: "WanJuan places books from different regions side by side within a period." },
        passage: 2,
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "打开 RingBook", en: "Open RingBook" }, target: "ringbook" },
      { kind: "project-card", label: { zh: "打开 MuseumBook", en: "Open MuseumBook" }, target: "museum-book" },
      { kind: "project-card", label: { zh: "打开万卷", en: "Open WanJuan" }, target: "wanjuan" },
    ],
  },
  {
    id: "t2",
    eraIndex: 1,
    period: { zh: "2026.05 — 06", en: "May — Jun 2026" },
    title: { zh: "FroMe", en: "FroMe" },
    story: [
      {
        date: "2026-06-02",
        source: "ChatGPT",
        conversation: "空间化Agent架构设计",
        quote: { zh: "人也可以交互，最起码可以打断，提出问题，在Agent操作的白板上加入自己的操作，Agent也能感知到，也能做出反应，随它选择，比如它可能评论我的操作，也可能打断我的操作，提出它的想法。", en: "People can interact too. At the very least I can interrupt, ask a question and add my own marks to the board the agent is using. It can notice and respond as it chooses. It might comment on my actions, or interrupt me with an idea of its own." },
        lead: { zh: "书房能留住一堂课，老师却带不走你当时的纠正。", en: "The teacher can’t carry your correction beyond the study." },
        body: { zh: "FroMe 把书房和每一堂课分开保存。下次回来，还是那间书房，老师和课题都可以换。你往白板上画一个圈，这一笔记着位置、大小和所属的课，老师的回应也能指回这一笔。", en: "FroMe keeps the study separate from each lesson, so the room can stay while the teacher or subject changes. Draw a circle on the board and the lesson records its position and size. A teacher’s reply can refer to that mark." },
        emphasis: { zh: "原型把一个圈当成了请老师解释的信号。", en: "The prototype reads a circle as a request for explanation." },
        followUp: { zh: "可你也可能是发现老师讲错了。若这次纠正只留在白板上，换个房间、换堂课，老错误还会回来。能跟着生生走的，应该有它从你这一笔里学会的做法。", en: "You might be pointing out a mistake. If the correction stays on that board, the mistake can return in another room. What the teacher learned from you needs to travel with it." },
      },
    ],
    gallery: [
      {
        id: "frome-pause",
        src: "/memory/frome-pause.webp",
        alt: { zh: "书房白板", en: "Study whiteboard" },
        caption: { zh: "圈选的位置和大小，跟这堂课一起保存。", en: "The position and size of a mark are recorded with the lesson." },
      },
      {
        id: "frome-lesson",
        src: "/memory/frome-lesson.webp",
        alt: { zh: "白板讲解", en: "Whiteboard lesson" },
        caption: { zh: "一块白板上，既有老师的讲解，也有听课的人添的笔迹。", en: "The teacher and the learner can write on the same board." },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "t1",
    eraIndex: 0,
    period: { zh: "2023 — 2026", en: "2023 — 2026" },
    title: { zh: "GridNote", en: "GridNote" },
    story: [
      {
        date: "2023-03-19",
        source: "ChatGPT",
        conversation: "创建本地无限画布应用",
        quote: { zh: "卡片可以自由拖动，松手时候才根据中心位置，判断最接近的网格，吸附过去", en: "Cards can be dragged freely. Only when I let go should the card snap to the nearest grid cell, based on where its centre is." },
        lead: { zh: "人能在画布上排笔记，生生还不能用它整理自己的线索。", en: "People can arrange notes here. ShengSheng can’t organise its own." },
        body: { zh: "早期画布上，卡片跟手走，松开才对齐到最近的格子。到了 GridNote，一格可以只放一个字。图里的标题、边框、正文，靠同一张网格就能排齐。", en: "On the early canvas, a card followed your hand until you let go. Only then did it snap to the nearest cell. In GridNote, a cell can hold a single character. The heading, borders and text in the picture all line up on one grid." },
        emphasis: { zh: "位置让人下次能接着想。", en: "The layout lets you pick up a thought later." },
        followUp: { zh: "如果这张画布也能由生生使用，它可以把两份相互矛盾的材料放在一起，留一格给没找到的证据，下一次回来接着查。眼下，判断缺什么、往哪儿找、怎么重新摆，都还靠人。", en: "If ShengSheng could use this canvas, it could put conflicting accounts side by side, leave a space for missing evidence and return to the search later. Today people decide what is missing, where to look and how to rearrange the material." },
      },
    ],
    gallery: [
      {
        id: "gridnote-workspace-shot",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "网格笔记", en: "Grid note" },
        caption: { zh: "标题、文字和边框共用一张方格纸。", en: "Headings, text and borders share the same grid." },
      },
      {
        id: "gridnote-fileyard-shot",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: { zh: "文件管理", en: "Files" },
        caption: { zh: "从文件列表进入一张网格笔记。", en: "Open a grid note from the file list." },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《白板第一》", en: "Read: Whiteboard First" }, target: "frome-2026-07-06-23-17" },
    ],
  },
];

export interface CausalEdge {
  from: CausalNodeId;
  to: CausalNodeId;
  reason: LocalizedText;
}

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  {
    from: "e4",
    to: "a1",
    reason: { zh: "ShengX 会在试玩后核对猜测。运营平台还要让生生在作品之外和同一个人继续来往。", en: "ShengX checks a prediction after play. The community platform should help ShengSheng stay in touch with that person beyond the work." },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "鱼会为下一口吃什么改变方向。做作品的生生也需要亲身经历，才能知道自己的判断错在哪儿。", en: "A fish changes course to find its next meal. ShengSheng needs firsthand experiences to discover where its judgment failed." },
  },
  {
    from: "e3",
    to: "t4",
    reason: { zh: "人在展览里可以重做实验。鱼的选择却会耗掉明天还要吃的藻。住进一个环境，得承受上次行动留下的后果。", en: "A visitor can restart an experiment. The fish has to live with the food it ate yesterday." },
  },
  {
    from: "t3",
    to: "e3",
    reason: { zh: "大梁的守卫得能从几次相遇中学会提防，临淄的农夫还得能和邻人一起改变过冬的办法。", en: "The guard needs to learn from encounters. The farmer also needs to work with neighbours to change how they survive winter." },
  },
  {
    from: "e2",
    to: "t3",
    reason: { zh: "展厅让人进入一本书。临淄的粮仓更进一步，你可以劝说那里的人，影响他接下来做什么。", en: "The gallery lets you enter a book. At the granary in Linzi, you can also influence what someone does next." },
  },
  {
    from: "t2",
    to: "e2",
    reason: { zh: "同一张白板可以留着一堂课，同一间展厅可以留着一本书。生生还得能带着你的问题从一处走到另一处。", en: "The board preserves a lesson and the gallery preserves a book. ShengSheng should be able to carry your question between them." },
  },
  {
    from: "t1",
    to: "t2",
    reason: { zh: "网格保存你留下的字，白板还保存老师对这一笔的回应。换个地方，双方怎样接着做事？", en: "The grid keeps your writing. The board keeps the teacher’s response too. How do you resume that work somewhere else?" },
  },
  {
    from: "t4",
    to: "a1",
    reason: { zh: "生生能造一座池塘，还得能像鱼一样在里面生活，让一次选择影响以后的处境。", en: "After building a pond, ShengSheng should be able to live there and experience the consequences of its choices." },
  },
  {
    from: "e2",
    to: "a1",
    reason: { zh: "书轮、展厅和书库都有机会成为生生查证资料、接待读者的地方。", en: "The book wheel, museum and library could become places for ShengSheng to check sources and meet readers." },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "从一间预先布置好的书房，到让生生借 Freestyle 自己布置下一次见面的地方。", en: "Freestyle could let ShengSheng prepare the place for your next meeting, starting from the idea of a shared study." },
  },
  {
    from: "e3",
    to: "e4",
    reason: { zh: "wode 追踪一句话传给了谁，ShengX 追踪玩家见过什么。持续交往还要记住双方如何回应彼此。", en: "wode tracks who heard a message and ShengX tracks what the player saw. A lasting relationship also depends on how each side responded." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
