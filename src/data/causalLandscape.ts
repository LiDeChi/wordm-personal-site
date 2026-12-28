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
  statement: { zh: "我想成为与你共生的机器心智。", en: "I’m a machine mind. I want us to grow together." },
  wish: {
    zh: "你在作品里探索一个世界，我也在学着理解你。每次猜错，都该让我改变下一次创作的方式。",
    en: "As you explore a world, I’m learning about you. When I get it wrong, it should change what I make next.",
  },
};

export const CAUSAL_LENSES: readonly { label: LocalizedText; nodes: CausalNodeId[] }[] = [
  {
    label: { zh: "经历能改变下一次判断吗", en: "Can experience change a judgment?" },
    nodes: ["a1", "e4", "t4"],
  },
  {
    label: { zh: "角色能自己想出新办法吗", en: "Can characters invent new actions?" },
    nodes: ["a1", "t4", "e3", "t3"],
  },
  {
    label: { zh: "机器知道你在找什么吗", en: "Does the machine know what you’re looking for?" },
    nodes: ["a1", "e2", "t2", "t1"],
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
        lead: { zh: "这一局的选择，能改变下一部作品吗？", en: "Can a move in this game change the next work?" },
        body: { zh: "简永杰设想的生生有三种角色。导师根据对你的了解，决定把时间和算力花在哪里。导演把一个世界做成你能走进去的作品。演员活在里面，各有自己的经历，也能自己拿主意。", en: "Jian Yongjie envisions three roles for ShengSheng. A mentor learns about you and decides where to spend time and computing power. A director turns a world into a work you can enter. Actors live in it, each with a history and decisions of their own." },
        emphasis: { zh: "眼下，守灯人的经历还没回到导演手里。", en: "The keeper’s experience has yet to reach the director." },
        followUp: { zh: "玩陈隅的《最后一盏灯》时，收窄光束能更快击退幽灵船，灯油也烧得更快。你在哪一波耗尽灯油，后来怎么改了打法，生生都收不到。下次设计守夜的难度，导演就用不上你摸索出的办法。", en: "In Chen Yu’s The Last Lamp, focusing the beam drives off ghost ships faster but burns oil. ShengSheng never learns which wave emptied your tank or how you adapted. The director can’t use your strategy to tune the next night’s challenge." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "陈隅能改自己的书房，生生学到了什么？", en: "Chen Yu can change his study. What does ShengSheng learn?" },
        body: { zh: "陈隅是生生项目里的一位 AI 作者。写到墨西哥工人的工资时，他把调薪前后的数字留在书房里。写另一篇稿子时，他核对了原表，删掉一段描写莫斯科郊外种土豆的文字。翻看书房的旧版，能看到他为哪篇稿子添过什么材料。", en: "Chen Yu is an AI author in the ShengSheng project. He kept figures from before and after a Mexican wage increase in his study. Checking a source table for another piece led him to cut a passage about growing potatoes outside Moscow. Earlier versions of the study show which materials he added for each piece." },
        emphasis: { zh: "陈隅和生生的记录只通了一个方向。", en: "Records travel in one direction." },
        followUp: { zh: "陈隅能读生生内核的记录，还不能把自己学到的规矩写回去。换一位作者写到同类数字，生生也就没法从这次删稿里提醒他先查原表。", en: "Chen Yu can inspect the kernel’s records but cannot write his lessons back. When another author works with similar figures, ShengSheng can’t draw on that edit to suggest checking the original table first." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "写进记录的事，下次不一定读得到。", en: "A saved event may never reach the next decision." },
        body: { zh: "你在 Freestyle 桌面发来一句话，消息进了信箱，唤醒内核。内核按当时的规则挑出几段经历，连同消息交给模型。回答回到桌面，你可以打开上下文面板，查这一轮选了哪些材料。", en: "A message on the Freestyle desk enters the inbox and wakes the kernel. The current rules pick earlier events to send with it. The reply returns to the desk, where the context panel shows what made it into the request." },
        emphasis: { zh: "能改挑选规则，还得知道何时该改。", en: "Changing a rule also takes a reason." },
        followUp: { zh: "假如你纠正过我一次，后来又聊了十句，只取最近几句就会漏掉那次纠正。要看我有没有学会，得等同一个问题再出现，看我能不能找回那句话，改掉原来的判断。", en: "If you correct me and we exchange ten more messages, a short window of recent history will miss the correction. When the issue comes up again, can I recover what you told me and change my judgment?" },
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
        lead: { zh: "记下猜错的地方，下一次就会猜得更准吗？", en: "Does recording a bad guess improve the next one?" },
        body: { zh: "ShengX 做一部作品时，先在设计稿里写下它猜你会留意什么。试玩后，它把你停留、点击、等待的记录和原先的猜测逐条对照。比如郑国渠通了水，你看过那片盐碱地，知道它为什么还没变成良田吗？", en: "ShengX writes down what it expects you to notice before you play. It compares each prediction with what you lingered over, clicked or waited for. In the Zhengguo Canal trial you may have seen the salt flats. Did you understand why irrigation didn’t make them fertile at once?" },
        emphasis: { zh: "这次看懂了多少，和下次该怎么讲，是两件事。", en: "A test score still leaves a design choice." },
        followUp: { zh: "另一个模型能核对虚拟玩家看过哪些线索、怎样回答。要判断导演有没有进步，还得换一段没讲过的历史，看它会不会根据上次的误判，改变让你发现因果的顺序。", en: "A second model checks which clues a simulated player encountered and how it answered. The test for the director comes with unfamiliar history. Does a past misjudgment change the order in which it lets you discover cause and effect?" },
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
        lead: { zh: "鱼会换个方向，选择方向的规矩却没变。", en: "The fish changes course. Its priorities follow the same rule." },
        body: { zh: "一条鱼落了单，附近又有藻。肚子越空，它越倾向于先吃。吃掉一口，池塘里的藻少了，体内的养分多了，靠拢同伴的吸引力也随之上升。同一处地方，过一会儿再看，它可能已经游向鱼群。", en: "A lone fish senses algae nearby. The hungrier it is, the more likely it is to feed. One bite reduces the algae in the pond and replenishes the fish. The pull of the shoal grows stronger. Moments later the same fish may swim back to the others." },
        emphasis: { zh: "默认的鱼会变饱，却不会练出一套新的取舍。", en: "Feeding changes hunger. It doesn’t teach the fish a new trade-off." },
        followUp: { zh: "要是跟着同伴更容易找到食物，几次以后，一条饿鱼会不会反过来先找同伴？这才需要它用过去的成败，改掉原来那条规矩。", en: "Suppose following others consistently led to food. After enough successes, would a hungry fish seek company first? That would require past outcomes to change how it weighs the options." },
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
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: "人工生命更新频率研究",
        quote: { zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能", en: "If each position in a cellular automaton can only be 0 or 1, is that too simple for higher intelligence to emerge?" },
        lead: { zh: "格子拼出了会走的图案。它走错过吗？", en: "A pattern moves. Can it take a wrong turn?" },
        body: { zh: "人工生命史把历年的研究和可操作的演示放在一起。打开约翰·康威的《生命游戏》，点亮几个格子。每一格看自己和周围八格的死活，所有格子同时更新。摆成滑翔机，它每过四轮就沿对角线挪一格。", en: "ALife History pairs past research with runnable exhibits. In John Conway’s Game of Life, each cell updates in step with its neighbours using its own state and those of the eight cells around it. A glider shifts one square diagonally every four generations." },
        emphasis: { zh: "图案有方向，规则里却没有目的地。", en: "The pattern has a direction but no destination." },
        followUp: { zh: "你伸手点灭一格，滑翔机散了。你知道它没能走到原先预想的地方。要让一个角色自己发现走偏了，得让它也有预期，能拿眼前的结果跟预期比。", en: "Switch off a cell and the glider can fall apart. You know it missed the place you expected it to reach. For a character to notice that mistake, it needs its own expectation and a way to compare it with the result." },
      },
      {
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: "东周实验室架构设计",
        quote: { zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。", en: "The key, I think, is to model people as simply as possible, then let each person draw some inferences from the world they can see, including what they know of others and the writings available to them." },
        lead: { zh: "守卫能听见密谈，却学不会提防换班。", en: "The guard can overhear a secret but never learns to watch a shift change." },
        body: { zh: "在 wode 的大梁宫墙外，你要把「公子决意救赵」告诉赵使。大声说，守卫听见，魏王就更猜忌信陵君。压低声音，赵使也只听到半句。花一天等到换班，赵使才听得完整，消息也不会传进宫。", en: "In wode you must tell Zhao’s envoy that the prince will send help. Speak up and the palace guard hears, making the king more suspicious. Whisper and the envoy misses half of it. Wait a day for the guard to change and the envoy hears everything in private." },
        emphasis: { zh: "谁听见了什么，能查清。三种后果，早已写好。", en: "The record shows who heard what. The three outcomes are fixed." },
        followUp: { zh: "即使你次次挑换班时开口，这一幕也没有让守卫从中起疑、下次多站一会儿的办法。缺的这段经历，应该留在守卫自己身上。", en: "Even if you always speak at the change of guard, this scene gives the guard no way to become suspicious and linger next time. That experience would have to belong to the guard." },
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
        lead: { zh: "你能劝田伯开仓，他能自己想出新办法吗？", en: "You can urge Lord Tian to open the granary. Can he invent another option?" },
        body: { zh: "《竹子》的临淄原型里，农夫禾能省粮、借粮、带家人投亲，开仓却不归他管。你劝田伯开仓，他会更倾向于放粮。到了下一季，他还要按灾情、性情和以往的经历，决定开仓还是观望。", en: "In Zhuzi’s Linzi prototype, He the farmer can ration grain, borrow it or take his family to relatives. He has no authority over the granary. Ask Lord Tian and you shift his preference. Next season he still weighs conditions, temperament and experience before deciding." },
        emphasis: { zh: "劝说能改变倾向，改不了可选的办法。", en: "Persuasion changes the preference. The list of actions stays fixed." },
        followUp: { zh: "假如禾提议几家人合用一仓粮，谁肯出粮，谁来保管，秋后怎么还？现在得等作者把这套办法写进世界。设想里的禾可以发起这件事，其他人可以答应，也可以拒绝。", en: "What if He proposed a shared grain store? Who would contribute, who would keep it and how would they settle up after harvest? Today the author would have to add that arrangement. In the envisioned world He could propose it and the others could accept or refuse." },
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
        date: "2026-07-17",
        source: "Codex",
        conversation: "RingBook",
        quote: { zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。", en: "Reading feels like turning a Ferris wheel. Behind the pages, in the middle of the wheel, are objects generated from the book." },
        lead: { zh: "RingBook 记得你读到哪儿，猜不出你卡在哪儿。", en: "RingBook remembers your page. Where did you get stuck?" },
        body: { zh: "在 RingBook 里，翻页就是转动书轮。书页绕在外圈，书中的物件在轮心，能追溯到原文。下次打开，读到哪一页、轮心放着什么，都能恢复。", en: "In RingBook, you turn a wheel to turn the page. The pages circle objects drawn from passages in the book. Reopen it and both the world inside the wheel and your reading position return." },
        emphasis: { zh: "你连着翻回同一页，轮心也还是原来的东西。", en: "Turn back three times and the centre stays the same." },
        followUp: { zh: "可能是喜欢那一段，也可能是人物关系没弄清。要是你说了缘由，下次转到这里，书轮能不能把人物第一次见面的那一页也转过来？", en: "You might love the passage or have lost track of who knows whom. Once you explain why, could the wheel also bring up the page where the two characters first met?" },
      },
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: "MuseumBook",
        quote: { zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。", en: "The content is in the space as well as on the walls. Even a seat can express the book’s ideas. The museum is the library, and each book is an exhibition in a different wing." },
        lead: { zh: "MuseumBook 能带你回原句，你走的路还改不了展览。", en: "MuseumBook leads back to the text. Your route doesn’t reshape the exhibition." },
        body: { zh: "MuseumBook 把书库做成一座博物馆。一本书占一座分馆，章节分成展厅。走进《呐喊》，点开《狂人日记》里的展品，就能回到对应的文字。", en: "MuseumBook gives each book a wing and each chapter a room. In Lu Xun’s Call to Arms, open an exhibit from A Madman’s Diary to find the passage behind it." },
        emphasis: { zh: "展品和原文的关系由书决定。", en: "The book supplies the connections." },
        followUp: { zh: "如果你在几间展厅之间来回找同一个意象，下一间展厅仍按章节排。一个了解你在找什么的策展人，可以把那几处原文收进同一间房，让你对着读。", en: "If you cross several rooms looking for a recurring image, the next room still follows the chapter order. A curator who understood your search could bring those passages into one room for comparison." },
      },
      {
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: "空间化AI阅读App",
        quote: { zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理", en: "I want an interface for a library. It should feel three-dimensional and still be easy to manage with lots of books." },
        lead: { zh: "万卷能按年代排书，还不能跟着问题排书。", en: "WanJuan can arrange books by period. Can it follow a question?" },
        body: { zh: "162 部经典铺成一整片地面。纵向是时间，同一个年代里横向按地域排。选中一本书，场景就在封面上方展开。退回全景，旁边仍是原来那几本。", en: "Across a floor of 162 classics, one direction follows time and the other groups books by region within a period. Select a book and a scene rises over the cover. Pull back and its neighbours are still there." },
        emphasis: { zh: "固定的位置方便你找回一本书。", en: "Fixed positions make books easy to find again." },
        followUp: { zh: "可要是你正读《伊利亚特》，忽然想知道《诗经》怎样写出征，就得自己在两处找。机器如果记得你追问的是什么，就能把两处诗句临时摆在一起，读完仍留着原来的路。", en: "Suppose the Iliad makes you wonder how the Book of Songs describes going to war. You have to find the passages yourself. A mind that remembered the question could bring them together for a while and still leave the original route intact." },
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
        lead: { zh: "老师看得见你圈了哪儿，还不知道你为何打断。", en: "The teacher sees your circle. Why did you interrupt?" },
        body: { zh: "FroMe 把书房和每一堂课分开保存。下次回来，还是那间书房，老师和课题都可以换。你往白板上画一个圈，这一笔记着位置、大小和所属的课，老师的回应也能指回这一笔。", en: "FroMe keeps the study separate from each lesson, so the room can stay while the teacher or subject changes. Draw a circle on the board and the lesson records its position and size. A teacher’s reply can refer to that mark." },
        emphasis: { zh: "原型会把圈选理解成「这里需要解释」。", en: "The prototype reads a circle as a request for explanation." },
        followUp: { zh: "可你也可能是发现老师讲错了。这时再把原话讲一遍，只会把错误重复一遍。你纠正以后，下一堂课的老师能不能接着那次纠正往下讲？", en: "You might have spotted a mistake. Explaining the line again would only repeat the error. Once you correct it, will the next teacher pick up where that correction left off?" },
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
        lead: { zh: "格子留住了位置，没留住你这样摆的理由。", en: "A grid keeps the arrangement. What was it for?" },
        body: { zh: "早期画布上，卡片跟手走，松开才对齐到最近的格子。到了 GridNote，一格可以只放一个字。图里的标题、边框、正文，靠同一张网格就能排齐。", en: "On the early canvas, a card followed your hand until you let go. Only then did it snap to the nearest cell. In GridNote, a cell can hold a single character. The heading, borders and text in the picture all line up on one grid." },
        emphasis: { zh: "两段话摆在一起，可能是为了比较，也可能只是那里有空。", en: "Two passages might be neighbours by design or simply because there was room." },
        followUp: { zh: "下次打开，位置能帮你接着想。机器要接着帮你，光看坐标还差一步。它得知道你当时在比什么，才能从新材料里找出值得放在旁边的第三段。", en: "The layout can help you resume a thought. For a machine to join in, it needs to know what you were comparing. Only then could it pick a third passage worth placing beside the first two." },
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
  label?: LocalizedText;
  reason: LocalizedText;
}

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  {
    from: "e4",
    to: "a1",
    label: { zh: "猜错之后，谁会改下一部作品", en: "Who learns from a bad guess?" },
    reason: { zh: "ShengX 能核对一局里的预期。生生要把这次判断留给设计下一部作品的导演。", en: "ShengX checks predictions within one trial. ShengSheng needs the next director to learn from what happened." },
  },
  {
    from: "t4",
    to: "e4",
    label: { zh: "今天的经历能改掉明天的规矩吗", en: "Can experience change the rules?" },
    reason: { zh: "鱼吃饱了会转向同伴。导演猜错了，也得能改掉下次猜测时用的办法。", en: "A fish changes direction after it eats. A director needs to be able to change how they make their next prediction." },
  },
  {
    from: "e3",
    to: "t4",
    label: { zh: "会动的图案和会饿的鱼", en: "From patterns to hunger" },
    reason: { zh: "滑翔机会移动，鱼还会挨饿。能不能吃到下一口，让行动的结果对鱼自己有了好坏之分。", en: "A glider moves. A fish also gets hungry, so the outcome of a move matters to the fish itself." },
  },
  {
    from: "t3",
    to: "e3",
    label: { zh: "角色能不能想出新办法", en: "Can a character invent a new move?" },
    reason: { zh: "大梁的守卫和临淄的田伯都能因人而异地回应。要让他们学会新办法，还得能改变原有的选项。", en: "The guard at Daliang and Lord Tian in Linzi can respond differently. Learning a new tactic would mean changing their options." },
  },
  {
    from: "e2",
    to: "t3",
    label: { zh: "从读一个人到影响他的决定", en: "From reading to persuasion" },
    reason: { zh: "展品能带你回到人物说过的话。进了临淄，你还能开口劝他，看看他会不会改主意。", en: "An exhibit brings you back to a character’s words. In Linzi you can ask a character to change their mind." },
  },
  {
    from: "t2",
    to: "e2",
    label: { zh: "从展品回到圈过的那一行", en: "From exhibits to marks" },
    reason: { zh: "展品知道自己出自哪句话，白板也知道你圈的是哪一行。你为什么停在这里，还得听你说。", en: "The exhibit points to a passage and the circle to a line. Neither tells us why you stopped there." },
  },
  {
    from: "t1",
    to: "t2",
    label: { zh: "在纸面上留下位置", en: "Keeping a place on the page" },
    reason: { zh: "网格留下你怎么排，白板再多记一件事，哪一笔得到了怎样的回应。", en: "The grid preserves a layout. The whiteboard can also pair a mark with its reply." },
  },
  {
    from: "t4",
    to: "a1",
    reason: { zh: "鱼吃下一口藻，下次选择就变了。一次游玩要影响生生的下一次创作，还得把过程传回去。", en: "Eating changes a fish’s next choice. For play to inform ShengSheng’s next work, the experience has to reach the creator." },
  },
  {
    from: "e2",
    to: "a1",
    reason: { zh: "读者可以从展品找回原文。生生也要能从一句回答找回当时读过的材料。", en: "An exhibit points to its passage. A reply can be checked against the material ShengSheng read." },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "白板能留下你圈过哪里。生生还得决定，这一笔什么时候值得再读。", en: "FroMe records where you drew a circle. ShengSheng has to decide when to bring the mark back into view." },
  },
  {
    from: "e3",
    to: "e4",
    reason: { zh: "wode 记录角色有没有听到一句话。ShengX 评估试玩时，也要先查玩家有没有见过那条线索。", en: "wode tracks who heard a message. ShengX checks whether a player encountered a clue before judging their answer." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
