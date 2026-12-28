import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type CausalNodeId =
  | "t1"
  | "t2"
  | "t3"
  | "t4"
  | "e1"
  | "e2"
  | "e3"
  | "e4"
  | "a1"
  | "a2";

export interface CausalVisual {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface CausalPortal {
  kind: "project-card" | "standalone-work" | "article";
  label: LocalizedText;
  target: string;
}

export interface CausalMonument {
  id: CausalNodeId;
  eraIndex: 0 | 1 | 2 | 3 | 4;
  period: LocalizedText;
  title: LocalizedText;
  shift: LocalizedText;
  whatItDid: LocalizedText;
  whereItFellShort: LocalizedText;
  cover: Pick<CausalVisual, "src" | "alt">;
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export const FINAL_VISION = {
  label: { zh: "最终图景", en: "The goal" },
  title: { zh: "能长期共事的\nAI 搭档", en: "An AI partner\nfor the long run" },
  statement: {
    zh: "它记得我们做过的事，懂得何时该安静，也说得清每个决定的来由。",
    en: "It learns from our work together, knows when to stay quiet, and can explain its decisions.",
  },
};

// Each route follows direct links back from one of the two current projects.
export const CAUSAL_LENSES: readonly { question: LocalizedText; nodes: CausalNodeId[] }[] = [
  {
    question: { zh: "记下的事，真的能改变下一次判断吗？", en: "Do memories change the next decision?" },
    nodes: ["a1", "t4", "t3", "t2", "e1"],
  },
  {
    question: { zh: "怎么知道 AI 做对了？", en: "How do we know the AI got it right?" },
    nodes: ["a1", "e4", "e3", "e2", "e1"],
  },
  {
    question: { zh: "从无限白板到一张纸，为什么越做越小？", en: "Why go from an infinite canvas to a single page?" },
    nodes: ["a2", "e2", "t1"],
  },
  {
    question: { zh: "同桌工作，怎样才不会互相打扰？", en: "How can we share a desk without interrupting each other?" },
    nodes: ["a2", "t2", "e1"],
  },
];

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  {
    id: "a1",
    eraIndex: 4,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    title: { zh: "生生内核", en: "ShengSheng-Kernel" },
    shift: {
      zh: "让每个决定都有记录，可以从头回放。",
      en: "A record of each decision, ready to replay.",
    },
    whatItDid: {
      zh: "我把 AI 读过的文件、做过的决定和执行的动作逐步记下来。拿过去的 2,210 次调用做离线测试，每一次都能重现。",
      en: "I recorded what the AI read, decided and did. I could reproduce all 2,210 recorded calls in an offline replay.",
    },
    whereItFellShort: {
      zh: "能重现上次的决定，还不能证明它吸取了教训。我想知道，再遇到同样的问题，它会不会少犯一次错。",
      en: "Replaying a decision proves we kept the record. The harder test is whether the AI avoids the same mistake next time.",
    },
    cover: {
      src: "/memory/kernel-impressions.webp",
      alt: { zh: "围绕朱红圆点反复叠印的蓝色轨迹", en: "Blue traces printed around a vermilion dot" },
    },
    gallery: [
      {
        id: "a1-g1",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核对照与运行记录", en: "Kernel telemetry" },
        caption: { zh: "真实运行对照与边界监控", en: "Live comparison and safety boundary checks" },
      },
      {
        id: "a1-g2",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "早期的生生唤醒界面", en: "Earlier wake screen" },
        caption: { zh: "早期用来显示唤醒状态的界面", en: "An early interface for showing when the agent woke up" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "看人工生命史", en: "Explore the History of Artificial Life" }, target: "alife" },
    ],
  },
  {
    id: "a2",
    eraIndex: 4,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 — Now" },
    title: { zh: "Freestyle", en: "Freestyle" },
    shift: {
      zh: "和 AI 共用一张桌面，写到一半也不被打断。",
      en: "One shared desk that leaves room to think.",
    },
    whatItDid: {
      zh: "我把对话框换成一张共用的桌面。你在中间写，AI 把找到的资料放在旁边，避开你手头正在改的地方。",
      en: "I replaced the chat box with a shared desk. While you write, the AI sets references beside your work and leaves the part you’re editing alone.",
    },
    whereItFellShort: {
      zh: "桌面知道该把东西放在哪。要让它记得上次为什么这样改，还得接上生生内核的记录。",
      en: "The desk knows where to put things. To remember why we made a change last time, it still needs the kernel’s records.",
    },
    cover: {
      src: "/memory/freestyle-paper.webp",
      alt: { zh: "层叠的棉纸与一轮红日", en: "Sheets of paper beneath a red sun" },
    },
    gallery: [
      {
        id: "a2-g2",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 实景工作台", en: "Freestyle live desk" },
        caption: { zh: "Freestyle 工作台实拍", en: "Freestyle live workspace" },
      },
      {
        id: "a2-g1",
        src: "/memory/freestyle-comparison.webp",
        alt: { zh: "聊天窗口和共用桌面的对照", en: "Chat windows compared with a shared desk" },
        caption: { zh: "从多个聊天窗口到一张桌面", en: "From multiple chat windows to one desk" },
      },
      {
        id: "a2-g3",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 不抢手排布规则", en: "Freestyle non-intrusive layout rules" },
        caption: { zh: "让 AI 自动避开人正在操作区域的排布规则", en: "Layout rules that keep AI out of the user's active area" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },
  {
    id: "t4",
    eraIndex: 3,
    period: { zh: "2026.10 — 12", en: "Oct — Dec 2026" },
    title: { zh: "子非鱼", en: "Zifeiyu" },
    shift: {
      zh: "池塘里有了动静，鱼的判断真的变了吗？",
      en: "The pond came alive. Did the fish learn?",
    },
    whatItDid: {
      zh: "我让鱼在池塘里留下痕迹，看看经历不同的鱼会不会慢慢养成不同的习惯。",
      en: "I let fish leave traces in a pond to see whether different experiences would lead to different habits.",
    },
    whereItFellShort: {
      zh: "光看画面，很难分清是鱼学会了新东西，还是动画变了。后来我试着拿掉一个功能，再看它会不会做出不同的选择。",
      en: "It was hard to tell learning from animation. I started removing one feature at a time and checking whether the fish chose differently.",
    },
    cover: {
      src: "/memory/shengsheng-night-rain.webp",
      alt: { zh: "夜雨里的水面与灯光", en: "Lights on the water in the rain" },
    },
    gallery: [
      {
        id: "t4-g1",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "子非鱼白昼池塘", en: "Zifeiyu day pond" },
        caption: { zh: "白昼池塘：靠痕迹参数驱动的行为分化", en: "Day pond: trace-driven behavior" },
      },
      {
        id: "t4-g2",
        src: "/memory/shengsheng-night-rain.webp",
        alt: { zh: "夜雨花园外壳", en: "Night-rain garden shell" },
        caption: { zh: "曾花很多心思做的夜雨氛围，后来为了内核扎实主动放下", en: "Atmospheric rain visuals later set aside to focus on the core" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "看人工生命史", en: "Explore the History of Artificial Life" }, target: "alife" },
    ],
  },
  {
    id: "e4",
    eraIndex: 3,
    period: { zh: "2026.10 — 11", en: "Oct — Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    shift: {
      zh: "有人独立验收了，日常运行却太复杂。",
      en: "Independent checks worked, but took too much setup.",
    },
    whatItDid: {
      zh: "我让写代码和验收改动的程序分开。用同一批真实记录跑两遍，验收时先不告诉它哪份是新版。",
      en: "I separated the program making changes from the one judging them. Both versions ran on the same records, with the version labels hidden from the judge.",
    },
    whereItFellShort: {
      zh: "每次比较都要架起整套测试环境。要让 AI 天天在桌面上工作，还得把最要紧的检查留下，放进日常运行里。",
      en: "Each comparison needed a whole test environment. I needed to keep the essential checks small enough to run every day.",
    },
    cover: {
      src: "/memory/frames-shengx-dusk-study.webp",
      alt: { zh: "ShengX 评测与系统排查", en: "ShengX testing and audit" },
    },
    gallery: [
      {
        id: "e4-g1",
        src: "/memory/frames-shengx-dusk-study.webp",
        alt: { zh: "ShengX 场景", en: "ShengX scene" },
        caption: { zh: "发现假绿灯并建立独立验收的转折点", en: "Turning point after exposing false-green tests" },
      },
      {
        id: "e4-g2",
        src: "/memory/imago-ferry-evidence.webp",
        alt: { zh: "逐帧核对记录", en: "Frame-by-frame evidence check" },
        caption: { zh: "用真实回放记录逐条核对改动到底有没有效", en: "Checking every change against real recorded replays" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "t3",
    eraIndex: 2,
    period: { zh: "2026.08 — 10", en: "Aug — Oct 2026" },
    title: { zh: "竹子", en: "Zhuzi" },
    shift: {
      zh: "角色写了日记，做决定时却没翻过。",
      en: "Characters kept diaries they never consulted.",
    },
    whatItDid: {
      zh: "我让历史故事里的每个角色只能根据自己的见闻行动。一件事要有人传话，远处的人才会知道。",
      en: "Each character in the historical simulation could act only on what they had seen or heard. News had to travel with someone.",
    },
    whereItFellShort: {
      zh: "角色每天都写日记，但我回看一次决定时发现，它根本没读前几天的记录。记忆存下来了，却没派上用场。",
      en: "The characters wrote daily, but when I traced a decision the character had never read the earlier entries. Nothing it wrote could influence that choice.",
    },
    cover: {
      src: "/home/zhuzi-cover.jpg",
      alt: { zh: "竹子历史世界模拟画面", en: "Zhuzi historical simulation scene" },
    },
    gallery: [
      {
        id: "t3-g1",
        src: "/home/zhuzi-cover.jpg",
        alt: { zh: "竹子场景封面", en: "Zhuzi cover" },
        caption: { zh: "《竹子》世界模拟入口", en: "Zhuzi simulation showcase" },
      },
      {
        id: "t3-g2",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "历史模拟剧场", en: "Historical stage" },
        caption: { zh: "消息在人物与地点间真实传递的历史模拟", en: "Information traveling naturally across people and places" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },
  {
    id: "e3",
    eraIndex: 2,
    period: { zh: "2026.07 — 10", en: "Jul — Oct 2026" },
    title: { zh: "人工生命 · wode", en: "ALife · wode" },
    shift: {
      zh: "能查到判断的依据，却还在自己给自己打分。",
      en: "The evidence was visible, but the AI graded itself.",
    },
    whatItDid: {
      zh: "从人工生命展里的简单规则出发，我在 wode 里试着追问每个决定用到了哪条见闻。沿着记录可以一路查回去。",
      en: "Starting with simple rules in the artificial life exhibition, I built a way in wode to trace each choice back to an observation.",
    },
    whereItFellShort: {
      zh: "我能查到依据，却让同一个程序负责做题和判分。它能拿高分，我还是不知道结果到底好不好。",
      en: "I could inspect the evidence, but the same program did the work and judged it. A high score left the actual result in doubt.",
    },
    cover: {
      src: "/alife/assets/cover.png",
      alt: { zh: "人工生命史中的细胞图案", en: "Cell patterns from the history of artificial life" },
    },
    gallery: [
      {
        id: "e3-g1",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "决策依据追查表", en: "Decision trace table" },
        caption: { zh: "每一条决定都能追溯到具体见闻来源", en: "Every decision traced back to a concrete observation" },
      },
      {
        id: "e3-g2",
        src: "/alife/assets/cover.png",
        alt: { zh: "人工生命史展览", en: "History of ALife exhibition" },
        caption: { zh: "人工生命史：把简单规则如何长出复杂生命做成可交互展品", en: "History of ALife: interactive exhibits of emergent life" },
      },
      {
        id: "e3-g3",
        src: "/memory/wode-trace.webp",
        alt: { zh: "因果追查详情", en: "Causal trace detail" },
        caption: { zh: "逐条核查 AI 到底有没有真的读过自己的记录", en: "Auditing whether AI actually read its own notes" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "进入人工生命史", en: "Enter ALife History" }, target: "alife" },
    ],
  },
  {
    id: "e2",
    eraIndex: 1,
    period: { zh: "2026.06 — 09", en: "Jun — Sep 2026" },
    title: { zh: "RingBook · 万卷", en: "RingBook · WanJuan" },
    shift: {
      zh: "在 3D 书园里逛很有趣，久读却容易累。",
      en: "A pleasure to explore, tiring to read in for hours.",
    },
    whatItDid: {
      zh: "我做了 RingBook、MuseumBook、诗经长卷和万卷四个阅读空间，也试着让 AI 只翻到需要的那一章。",
      en: "I built four reading spaces and taught the AI to look up a chapter when needed, instead of loading the entire book.",
    },
    whereItFellShort: {
      zh: "找书时我喜欢逛。坐下来要读完一章时，我只想留下眼前这一页。后来我把这个想法用在了 Freestyle。",
      en: "I liked wandering when looking for a book. Once I sat down to read a chapter, I wanted just the page. I carried that idea into Freestyle.",
    },
    cover: {
      src: "/home/ringbook-park.png",
      alt: { zh: "RingBook 3D 阅读公园", en: "RingBook 3D reading park" },
    },
    gallery: [
      {
        id: "e2-g1",
        src: "/home/ringbook-park.png",
        alt: { zh: "RingBook 3D 公园", en: "RingBook 3D park" },
        caption: { zh: "RingBook 立体阅读世界", en: "RingBook 3D reading world" },
      },
      {
        id: "e2-g2",
        src: "/memory/rlm-concept.webp",
        alt: { zh: "按需翻阅文件示意图", en: "On-demand file reading diagram" },
        caption: { zh: "不再一次性全塞给 AI，而是让它按需翻阅相关片段", en: "Reading only relevant sections on demand" },
      },
      {
        id: "e2-g3",
        src: "/home/shijing-scroll.jpg",
        alt: { zh: "诗经青绿长卷", en: "Shijing Scroll" },
        caption: { zh: "诗经长卷：很美，但也让人看清日常工作需要更克制的界面", en: "Shijing Scroll: vivid, yet too heavy for daily writing" },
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
    period: { zh: "2026 春", en: "Spring 2026" },
    title: { zh: "FroMe", en: "FroMe" },
    shift: {
      zh: "AI 学会了安静，还记不住上次的合作。",
      en: "It stayed quiet but forgot our last session.",
    },
    whatItDid: {
      zh: "我试着让 AI 待在工作区一侧。它可以在那里留下提示，不弹窗，也不挪走我正在用的东西。",
      en: "I gave the AI a place in the margin to leave suggestions without opening a pop-up or moving my work.",
    },
    whereItFellShort: {
      zh: "下一次坐下来，我还是得从头交代上次的事。少打扰我是一部分，还得记得我们一起做过什么。",
      en: "At the next session I still had to explain everything again. A quiet partner also needs to remember our shared work.",
    },
    cover: {
      src: "/memory/frames-barragan-study.webp",
      alt: { zh: "窗边摆着花和笔记的书桌", en: "A desk with flowers and notes by the window" },
    },
    gallery: [
      {
        id: "t2-g1",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: { zh: "文件桌面原型", en: "File workspace prototype" },
        caption: { zh: "人与 AI 各安其位、互不打扰的早期原型", en: "Early prototype for non-intrusive co-presence" },
      },
      {
        id: "t2-g2",
        src: "/memory/frames-barragan-study.webp",
        alt: { zh: "光影书房空间实验", en: "Sunlit study space" },
        caption: { zh: "用建筑光影寻找安静舒适的数字工作氛围", en: "Exploring architectural calm for digital workspaces" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "e1",
    eraIndex: 0,
    period: { zh: "2026.01 — 06", en: "Jan — Jun 2026" },
    title: { zh: "OpenClaw", en: "OpenClaw" },
    shift: {
      zh: "后台忙了半小时，只为问一句「有事吗？」",
      en: "Half an hour of work just to ask “Need anything?”",
    },
    whatItDid: {
      zh: "我让 AI 定时醒来，看有没有能帮忙的事，又做了个面板，记录每次醒来读了多少资料。",
      en: "I set the AI to wake on a timer and look for ways to help. A dashboard showed how much it read each time.",
    },
    whereItFellShort: {
      zh: "有一次，半小时就花掉了四十万字的额度，最后只问我一句「有事吗？」。我得先弄清什么事值得叫醒它。",
      en: "One half-hour stretch used up 400,000 characters of quota just to ask “Need anything?” I had to work out what was worth waking it for.",
    },
    cover: {
      src: "/memory/openclaw-wake.webp",
      alt: { zh: "反复走过同一圈的钟表指针", en: "A clock tracing the same circle over and over" },
    },
    gallery: [
      {
        id: "e1-g1",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: { zh: "OpenClaw 监控面板", en: "OpenClaw dashboard" },
        caption: { zh: "记录每次后台唤醒与记忆读取的真实消耗", en: "Tracking real cost of every background wake" },
      },
      {
        id: "e1-g2",
        src: "/memory/factory-dashboard.webp",
        alt: { zh: "多任务监控尝试", en: "Multi-task monitor" },
        caption: { zh: "早期在资源预算下管理多任务运行的尝试", en: "Early attempt at managing background tasks within budgets" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "t1",
    eraIndex: 0,
    period: { zh: "2023 — 2025", en: "2023 — 2025" },
    title: { zh: "GridNote", en: "GridNote" },
    shift: {
      zh: "白板能无限铺开，重点却越来越难找。",
      en: "The larger the canvas, the harder it was to focus.",
    },
    whatItDid: {
      zh: "我把书、资料和卡片放进一张无限白板，方便边读边整理。",
      en: "I put books, references and note cards on an infinite canvas so I could organise them as I read.",
    },
    whereItFellShort: {
      zh: "东西一多，每次回去都要先找上回读到哪儿。桌面得帮我留住眼前这件事。",
      en: "As the board filled up, I kept losing my place. I wanted a workspace that kept the current task in view.",
    },
    cover: {
      src: "/memory/gridnote-canvas.webp",
      alt: { zh: "网格上交叠的彩色纸片", en: "Coloured paper scattered across a grid" },
    },
    gallery: [
      {
        id: "t1-g1",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "GridNote 工作台", en: "GridNote workspace" },
        caption: { zh: "早期画布与卡片联动的实验", en: "Early experiments linking cards on a canvas" },
      },
      {
        id: "t1-g2",
        src: "/memory/freestyle-file-paradigm.webp",
        alt: { zh: "从画布回到文件的思考", en: "Stepping back from canvas to files" },
        caption: { zh: "反思无限画布太散之后，决定回到清晰的文件秩序", en: "Notes on stepping back from infinite canvas to clear files" },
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
  bidirectional?: boolean;
  reason: LocalizedText;
}

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  {
    from: "t1",
    to: "t2",
    reason: { zh: "白板上的东西已经够多了，AI 的提示应该放在旁边。", en: "The busy whiteboard taught me to move AI suggestions to the side." },
  },
  {
    from: "t2",
    to: "t3",
    reason: { zh: "从限制 AI 何时开口，到限制角色知道哪些事。", en: "Limiting when an AI spoke led me to limit what each character knew." },
  },
  {
    from: "t3",
    to: "t4",
    reason: { zh: "日记没人读，我就试着让经历直接改变下一次选择。", en: "The unread diaries made me test whether experience changed a choice." },
  },
  {
    from: "t4",
    to: "a1",
    reason: { zh: "拿掉声画，逐步回放，才能看清哪段经历改变了判断。", en: "Without the animation, I could replay a decision and look for what changed it." },
  },
  {
    from: "e1",
    to: "e2",
    reason: { zh: "反复读完整份资料太浪费，后来只查需要的章节。", en: "Repeatedly reading everything was costly, so I switched to chapter lookups." },
  },
  {
    from: "e2",
    to: "e3",
    reason: { zh: "能按需翻书之后，我想知道它到底参考了哪一页。", en: "Once the AI could look things up, I wanted to see which page it used." },
  },
  {
    from: "e3",
    to: "e4",
    reason: { zh: "自己给自己打分靠不住，我把验收交给另一个程序。", en: "Self-grading was unreliable, so I gave the checks to another program." },
  },
  {
    from: "e1",
    to: "t2",
    reason: { zh: "那句多余的「有事吗？」让我开始琢磨何时该安静。", en: "That needless interruption made me ask when the AI should stay quiet." },
  },
  {
    from: "t1",
    to: "e2",
    reason: { zh: "从平铺卡片，到试着把书摆进可以走动的空间。", en: "I took the cards off the canvas and tried arranging books in a walkable space." },
  },
  {
    from: "t3",
    to: "e3",
    reason: { zh: "角色做决定前读过哪篇日记，得能查到。", en: "I needed a way to see which diary entries a character actually read." },
  },
  {
    from: "t2",
    to: "a2",
    reason: { zh: "边栏提示变成了会主动避开书写区的桌面。", en: "The margin became a desk that keeps the writing area clear." },
  },
  {
    from: "e2",
    to: "a2",
    reason: { zh: "在书园里读久了会累，我把桌面收回到一张纸上。", en: "Long sessions in 3D felt tiring, so I returned to a single page." },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "沿用独立验收的办法，把每次运行都记下来，方便重放。", en: "I kept the independent checks and made each run replayable." },
  },
  {
    from: "t4",
    to: "a2",
    reason: { zh: "去掉不改变结果的装饰，把空间留给正在做的事。", en: "Removing decoration that changed nothing left more room to work." },
  },
  {
    from: "a1",
    to: "a2",
    bidirectional: true,
    reason: { zh: "生生内核记下事情的来龙去脉，Freestyle 把有用的部分放到手边。", en: "The kernel keeps the history. Freestyle brings the useful parts to the desk." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
