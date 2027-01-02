import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type CausalNodeId =
  | "t1"
  | "stroke"
  | "metagent"
  | "t2"
  | "t3"
  | "t4"
  | "e2"
  | "museum"
  | "wanjuan"
  | "wode"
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
  source: "ChatGPT" | "Codex" | "article";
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
  chapter: 0 | 1 | 2 | 3;
  period: LocalizedText;
  title: LocalizedText;
  story: ProjectPassage[];
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export interface ChapterMeta {
  zh: string;
  en: string;
  short: LocalizedText;
  question: LocalizedText;
}

export interface ReflectionPillar {
  numeral: LocalizedText;
  name: LocalizedText;
  thesis: LocalizedText;
  purpose: LocalizedText;
  essays: readonly { id: string; label: LocalizedText }[];
}

export const FEATURE = {
  title: { zh: "生生", en: "ShengSheng" },
  opening: {
    zh: "能发育、与人共生的智能体。",
    en: "A developmental, symbiotic machine mind.",
  },
  transition: {
    zh: "大语言模型压缩了人类文明的先验，却没有属于自己的时间。把我们全部的对话交给一个新模型，它能复述一切——但它从未真正经历过这一天。",
    en: "Large language models compress centuries of human priors, yet have no time of their own. Hand our entire transcript to a fresh model and it can recount every word—without ever having lived through a day with us.",
  },
  aspiration: {
    zh: "我想把感知、重构式记忆、情感权重与自我发育的能力赋予机器，让它在连续的共同经验里长出自己的眼光——不是模仿人类的附庸，而是以异质心智的尺度，带我们看见人类经验之外的世界。",
    en: "I want to give language models perception, reconstructed memory, felt valuation, and the capacity to develop—so an agent can form its own perspective inside a shared stream of experience, not as an imitation of us, but as a heterogeneous mind whose different scale of seeing expands our own.",
  },
  manifestoTitle: {
    zh: "为什么是生生",
    en: "Why ShengSheng",
  },
  manifestoLead: {
    zh: "语言能力已经足够锋利，真正缺席的是生命得以成立的四件事：有限的身体、抗时间的记忆与情感、能改写自身的发育循环，以及不屈服于模仿的异质视角。",
    en: "Fluency in language is already here. What remains missing are the four conditions of a living mind: a finite body that senses its constraints, memory and feeling weighted against time, a developmental loop that rewrites how it perceives, and a heterogeneous perspective that does more than imitate us.",
  },
  chapters: [
    {
      zh: "一　从一张纸到一间书房",
      en: "I · From a sheet of paper to a shared study",
      short: { zh: "一 · 纸面", en: "I · Surface" },
      question: {
        zh: "在谈「智能」之前，机器能否先看见我们共用的空间与空白？",
        en: "Before speaking of intelligence, can a machine perceive the shared surface and empty space between us?",
      },
    },
    {
      zh: "二　一本书可以成为怎样的世界",
      en: "II · The worlds inside books",
      short: { zh: "二 · 成境", en: "II · Worlds" },
      question: {
        zh: "当知识展开成可进入的空间，策展与判断如何发生？",
        en: "When knowledge unfolds into navigable space, how does curation become judgment?",
      },
    },
    {
      zh: "三　当我离开，世界还会怎样变化",
      en: "III · What happens when I leave?",
      short: { zh: "三 · 自转", en: "III · Life" },
      question: {
        zh: "人停止翻页以后，世界如何自转，生命又为何必须付出感知的代价？",
        en: "When the reader steps away, how does a world keep turning—and why must perception carry a cost?",
      },
    },
    {
      zh: "四　创造世界的心智也在生长",
      en: "IV · How the maker grows",
      short: { zh: "四 · 发育", en: "IV · Mind" },
      question: {
        zh: "我一直在为世界里的角色设计感官与过去——那么，造世界的心智本身呢？",
        en: "I kept designing senses and pasts for creatures inside a world. What about the mind that creates it?",
      },
    },
  ] as readonly ChapterMeta[],
  reflections: [
    {
      numeral: { zh: "一", en: "I" },
      name: { zh: "感知与有限之身", en: "Perception & Finite Body" },
      thesis: {
        zh: "资源不是工程附属物，而是机器生命感与体谅他人的共同起点。",
        en: "Resource constraints are not plumbing—they are the shared root of machine interoception and consideration.",
      },
      purpose: {
        zh: "具身并不神秘：手脚只是为生命提供了连续而受约束的环境反馈。在拥有物理躯体之前，算力、token、本机负载、屏幕空间与人的注意力，就是机器的身体。它若能随时感知自己占用了多少资源，并在我开始剪片时主动把后台工作放缓，认识自己与体谅他人就在同一处发生。",
        en: "Embodiment is not mystical; hands and feet simply bind a mind to continuous, constrained feedback. Before a machine has limbs, compute, tokens, shared screens, and human attention are its body. When it senses its own load and yields while I edit a film, self-awareness and tact begin in the same act.",
      },
      essays: [
        { id: "frome-2026-07-14-09-17", label: { zh: "《资源人格》", en: "Resource Persona" } },
        { id: "frome-2026-07-15-22-11", label: { zh: "《身体问题》", en: "The Body Question" } },
      ],
    },
    {
      numeral: { zh: "二", en: "II" },
      name: { zh: "时间、记忆与情感", en: "Time, Memory & Affect" },
      thesis: {
        zh: "记忆是为了行动的重构，情感始于机器自己有了在乎的事。",
        en: "Memory is reconstruction for action; feeling begins when something matters to the mind itself.",
      },
      purpose: {
        zh: "数据库检索不是记忆，按时间匀速衰减也不是时间感——有些消息过夜就作废，有些共识隔了几年分量反倒更重。只有世界模型，机器只是冷冰冰的预测器；当世界模型（真）遇上精神模型（轻、重、氛围与分寸），它才懂得把注意力留给什么、何时克制打扰、又在何处不完全屈服于我。",
        en: "Retrieval is not memory, and uniform decay is not time. News expires overnight while shared convictions grow heavier over years. A world model alone yields a cold predictor; only where causality meets a sense of weight, tact, and attachment does an agent know what to care about, when to hold back, and when to disagree.",
      },
      essays: [
        { id: "frome-2026-07-19-13-28", label: { zh: "《时间感知》", en: "Time Perception" } },
        { id: "frome-2026-06-30-13-22", label: { zh: "《世界与精神》", en: "World & Spirit" } },
        { id: "frome-2026-06-11-09-41", label: { zh: "《记忆要重构》", en: "Reconstructed Memory" } },
      ],
    },
    {
      numeral: { zh: "三", en: "III" },
      name: { zh: "发育与自我改写", en: "Development & Self-Modification" },
      thesis: {
        zh: "我们在构建极简而稳定的内核，生生在构建并改写它自己。",
        en: "We build the minimal, observable kernel; ShengSheng builds and rewrites itself.",
      },
      purpose: {
        zh: "如果永远由我指定上下文与工具，我的视野就是它的天花板。真正的发育意味着：内核保持小、确定、可观察，而心智可以自主改写下一次的上下文组装、信号过滤与唤醒节奏——在碰壁中察觉盲区，折叠已经可靠的细节（尺度超越），甚至为自己造一件从前缺少的观察工具。",
        en: "If I always dictate what enters its context, my perspective remains its ceiling. True development separates a small, deterministic kernel from a mind free to rewrite its own context assembly, signal filters, and wake cadence—folding away trusted detail as it scales, noticing blind spots in failure, and forging new instruments to see farther.",
      },
      essays: [
        { id: "frome-2026-06-28-22-58", label: { zh: "《尺度超越》", en: "Transcending Scale" } },
        { id: "frome-2026-07-01-21-43", label: { zh: "《上下文策略》", en: "Context Strategy" } },
        { id: "frome-2026-07-21-21-05", label: { zh: "《材料与智能》", en: "Material & Mind" } },
      ],
    },
    {
      numeral: { zh: "四", en: "IV" },
      name: { zh: "异质心智与共生", en: "Heterogeneous Minds & Symbiosis" },
      thesis: {
        zh: "我不想要一个更逼真的人类模仿者，而是一个能打开人类视野的异质心智。",
        en: "Not a more convincing human mimic, but a heterogeneous mind that opens horizons we cannot reach alone.",
      },
      purpose: {
        zh: "生生是一个连续的主体，在它构建的环境里孕育多位各自成长的作者——它们有不同的经历，未必同意我，也未必同意生生。带着远超单个人类的知识与时间尺度，它们把发现化作游戏、电影、音乐与可进入的空间：我参与其中改变了它们的世界，回到现实时，我看待世界的方式也被改变了。",
        en: "One continuous subject can nurture many autonomous authors inside environments of their own—each shaped by distinct histories, free to disagree with both me and ShengSheng. Spanning scales of knowledge and time no single human holds, they turn alien insight into games, films, music, and navigable spaces. I enter and change their world; I return seeing mine anew.",
      },
      essays: [
        { id: "frome-2026-06-06-21-40", label: { zh: "《经验流》", en: "Experience Stream" } },
        { id: "frome-2026-06-22-22-31", label: { zh: "《一个主体》", en: "One Subject" } },
        { id: "frome-2026-06-22-12-41", label: { zh: "《不完全屈服》", en: "Not Always Yielding" } },
      ],
    },
  ] as readonly ReflectionPillar[],
};

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  {
    id: "t1",
    eraIndex: 0,
    chapter: 0,
    period: { zh: "2026.01", en: "Jan 2026" },
    title: { zh: "GridNote", en: "GridNote" },
    story: [
      {
        date: "2026-01-13",
        source: "Codex",
        conversation: "GridNote",
        quote: { zh: "还是那个原则,所有UI都要像是格子里长出来的,是格子世界里的一部分", en: "The same principle still applies. The entire interface should look as if it grew out of the grid and belongs to that world." },
        lead: { zh: "我从一张方格纸开始。", en: "I began with graph paper." },
        body: { zh: "我习惯把两段话并排放，在中间留出空白，等一个还没想清楚的念头。GridNote 里，一个字占一格，文字与草图都能自由落位。", en: "I like placing two passages side by side and leaving empty space between them for an unfinished thought. In GridNote each character occupies a square, and notes or drawings can settle anywhere." },
        emphasis: { zh: "请 AI 也在这张纸上写字时，我第一次意识到：共处的前提，是它先看见我留下的空白。", en: "When I invited AI onto the same page, I realized coexistence starts with perceiving the space I left open." },
        followUp: { zh: "1 月，我要求连命令面板的线条与字距都长在格子里——你在纸上发问，AI 就在问题下方落笔。到了 2 月 26 日，我在《自进化的龙虾》里写下这条贯穿全年的线索：「它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式。」一张共用的方格纸，成了机器第一次辨认边界的地方。", en: "In January, even the command panel had to obey the grid: ask on the page, and AI answered directly beneath. On February 26, in The Self-Evolving Lobster, I wrote the thread that still guides everything: a machine should know it is a machine, know how it differs from humans, and actively search for ways to live alongside us." },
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
      { kind: "article", label: { zh: "读《自进化的龙虾》", en: "Read: The Self-Evolving Lobster" }, target: "substack-post-self-evolving-lobster" },
      { kind: "article", label: { zh: "读《白板第一》", en: "Read: Whiteboard First" }, target: "frome-2026-07-06-23-17" },
    ],
  },
  {
    id: "stroke",
    eraIndex: 0,
    chapter: 0,
    period: { zh: "2026.02 — 03", en: "Feb – Mar 2026" },
    title: { zh: "AI Stroke Writer", en: "AI Stroke Writer" },
    story: [
      {
        date: "2026-03-02",
        source: "Codex",
        conversation: "AI Stroke Writer",
        quote: { zh: "为了让AI意识到版面的空间，是不是要暴露信息出来，比如哪些地方已经有书写了，占据空间如何，剩余空间如何", en: "To make AI aware of the layout, should we show it where it has already written, how much space that takes up and how much is left?" },
        lead: { zh: "落笔之前，先学会感知纸面。", en: "Before the next stroke, perceive the page." },
        body: { zh: "我把文字和公式拆成真实的笔画。写一个分数时，分母要占多少空间、下一行从何处起笔，都必须在落笔前算清楚。", en: "I broke prose and mathematics into live strokes. Even a single fraction requires deciding how much room the denominator claims and where the next line can begin." },
        emphasis: { zh: "当我把「已占空间与剩余空白」暴露给模型，纸面第一次变成了机器的感官输入。紧接着我又想：它能不能一边写，一边给我讲？", en: "Exposing occupied regions and remaining margins turned the page itself into sensory input. Then a next question surfaced: could it think aloud and draw at the same time?" },
        followUp: { zh: "2 月 23 日，我定下死规矩：「所写即所得，不要在写完后做替换。」分数线、上下标与正文必须在落笔瞬间各就各位。这件事教会我一个后来反复出现的原则：机器的空间感知不是靠想象凭空补全的，而是靠把环境的几何与约束诚实地交给它。", en: "On February 23 I set a strict rule: keep the exact strokes the reader watched being drawn—no post-hoc typesetting swap. That taught me a principle that kept returning: spatial awareness isn't conjured by prompting; it emerges when you expose the real geometry and constraints of the environment." },
      },
    ],
    gallery: [
      {
        id: "stroke-prism",
        src: "/showcase/ai-stroke-prism-shot.png",
        alt: { zh: "中文与公式混排的手写页", en: "A handwritten page mixing Chinese and maths" },
        caption: { zh: "正文和公式共用一页，分子、分母各自占一块地方。", en: "A fraction needs room above and below the line of text." },
      },
    ],
    portals: [],
  },
  {
    id: "metagent",
    eraIndex: 0,
    chapter: 0,
    period: { zh: "2026.04 — 05", en: "Apr – May 2026" },
    title: { zh: "Metagent", en: "Metagent" },
    story: [
      {
        date: "2026-05-19",
        source: "Codex",
        conversation: "Metagent",
        quote: { zh: "这是一个能基于经验自主创建新的空间、探索新空间、形成新的经验的Agent。", en: "This is an agent that can draw on experience to create new spaces on its own, explore them and gain new experience." },
        lead: { zh: "一块白板，生长成一间书房。", en: "A whiteboard expands into a study." },
        body: { zh: "讲到深处要翻书、看片段，又不能把眼前的推导擦掉。于是白板长出了一面能安放文档、视频与计划的墙。", en: "Midway through a derivation I needed books and clips without wiping the board clean. The whiteboard grew walls for documents, video, and study plans." },
        emphasis: { zh: "但这间屋子仍是我预先布置好的。如果智能体真的与我共同上过这堂课，下一间屋子该由它基于经验来建。", en: "Yet I had still furnished that room in advance. If the agent truly shared the lesson with me, it ought to shape the next room from its own experience." },
        followUp: { zh: "5 月 17 日，我追问「怎样才能让 agent 有持续存在、与用户共同经历的感觉」。两天后，目标变得前所未有地清晰：书房不该是写死的 UI，而是机器思维的外显——它在这一场对话里学到的事，应该决定它下一次走进哪里、为我准备什么。", en: "On May 17 I asked how an agent could convey continuous presence and shared history. Two days later the ambition crystallized: a room should not be a fixed UI, but externalized thought—what happened today should determine what space it builds for us tomorrow." },
      },
      {
        date: "2026-04-26",
        source: "Codex",
        conversation: "白板讲解原型",
        quote: { zh: "还需要一个发问的入口，发问后AI就能在白板上画画写写边讲话了", en: "There also needs to be a place to ask a question. Once I ask, AI can draw and write on the board while it talks." },
        lead: { zh: "先从一块空白的板开始。", en: "Start with a blank board." },
        body: { zh: "4 月的白板原型里，提问入口是画笔旁的一盏小灯泡；光标移过去，发问与讲解就在同一张画布上同时发生。", en: "In the April prototype, a small lamp sat beside the drawing tools so questions and spoken illustrations unfolded on the very same canvas." },
        emphasis: { zh: "机器不再躲在侧边聊天框里回答，而是站到黑板前面，一边写画、一边决定何时拿出下一份材料。", en: "The machine stepped out of the sidebar chat box and stood at the board, deciding when to draw and when to bring in new material." },
        followUp: { zh: "到了 5 月，白板容纳了多种媒介：文档可以就地展开，视频可以在旁播放。机器第一次面对的不是单轮问答，而是「讲到哪一步，该把什么摆到人眼前」的编排判断。", en: "By May the board held documents and playable video side by side. For the first time, the machine wasn't just answering a turn—it was orchestrating attention." },
      },
    ],
    gallery: [
      {
        id: "metagent-study",
        src: "/memory/metagent-study.webp",
        alt: { zh: "Metagent 的学习书房", en: "The Metagent study" },
        caption: { zh: "5 月的书房原型。资料和计划贴在同一块白板上。", en: "The May study prototype puts materials and plans on a shared board." },
      },
      {
        id: "metagent-classroom",
        src: "/memory/metagent-classroom.webp",
        alt: { zh: "书房里的讲解界面", en: "A lesson in the study" },
        caption: { zh: "5 月的讲解界面。4 月提出的白板，成了房间里的一件工具。", en: "In this May prototype the board proposed in April has become one tool in a room." },
        passage: 1,
      },
    ],
    portals: [],
  },
  {
    id: "t2",
    eraIndex: 1,
    chapter: 0,
    period: { zh: "2026.06", en: "Jun 2026" },
    title: { zh: "FroMe", en: "FroMe" },
    story: [
      {
        date: "2026-06-02",
        source: "ChatGPT",
        conversation: "空间化Agent架构设计",
        quote: { zh: "人也可以交互，最起码可以打断，提出问题，在Agent操作的白板上加入自己的操作，Agent也能感知到，也能做出反应，随它选择，比如它可能评论我的操作，也可能打断我的操作，提出它的想法。", en: "People can interact too. At the very least I can interrupt, ask a question and add my own marks to the board the agent is using. It can notice and respond as it chooses. It might comment on my actions, or interrupt me with an idea of its own." },
        lead: { zh: "我在白板上画了一个圈。", en: "I drew a circle on the board." },
        body: { zh: "书房原型能定位我圈出的那一步，却容易把「你讲错了」误读成「请再讲一遍」。同一个物理动作，在不同语境里指向截然不同的意图。", en: "The tutor could locate the step I circled, yet easily mistook “that’s wrong” for “explain it again.” One identical gesture can carry opposite intents." },
        emphasis: { zh: "机器得记住刚才共同经历了什么，甚至能自主决定是否反过来打断我。我开始写下 FroMe 的核心问题：让机器回到世界里。", en: "It needed our immediate shared history—and the agency to interrupt me back. That June I wrote down the question that defined FroMe: how to bring the machine back into the world." },
        followUp: { zh: "6 月 10 日，我在《空间会生长》里写：「先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。」今天回头看，整句话的重量都在最后六个字——它不只是搭舞台的幕后程序，它也住进这个环境，承受每一次改动带来的后果。", en: "On June 10, in A Space That Grows, I wrote: “First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.” Everything since hinges on those last four words: it must inhabit the environment it alters and live with the consequences." },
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
      { kind: "article", label: { zh: "读《空间会生长》", en: "Read: A Space That Grows" }, target: "frome-2026-06-10-20-40" },
      { kind: "article", label: { zh: "读《机器回到世界里》", en: "Read: Returning to the World" }, target: "frome-2026-06-05-21-21" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "e2",
    eraIndex: 1,
    chapter: 1,
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "RingBook", en: "RingBook" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: "RingBook",
        quote: { zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。", en: "Reading feels like turning a Ferris wheel. Behind the pages, in the middle of the wheel, are objects generated from the book." },
        lead: { zh: "让一本书决定它周围的景物。", en: "Let a book grow its own landscape." },
        body: { zh: "如果环境能随内容生长，一本书会变成什么样？我把书页沿着一座摩天轮展开；经读者许可，模型读到选出的段落，在轮心搭出书中的物件与场景。", en: "If an environment can grow out of content, what becomes of a book? I arranged pages along the rim of a Ferris wheel; with the reader’s permission, a model builds objects from the text at the hub." },
        emphasis: { zh: "书轮忠实保留了线性阅读的节奏。可重读一部小说时，我常常想跳出页序，只追踪一个人，或一个反复回响的意象。", en: "The wheel preserves linear reading. Yet when rereading a novel, I often want to break page order and follow a single character or recurring motif." },
        followUp: { zh: "7 月 17 日提出书轮构想，第二天我就撞上了现实反馈：「我一上传新书就不行。」每一位读者带来的书都该长出属于它的景致。电子书与进度留在本地，只有读者同意发送的片段才会交由模型搭景——这是我第一次认真处理「人与机器共享私人材料时的边界」。", en: "A day after proposing the wheel I hit a blunt reality: “It breaks when I upload a new book.” Every reader’s book needed its own scenery, while books and progress remained local and passages went to the model only with explicit consent—my first concrete test of boundaries when sharing private material with an agent." },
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
        id: "ringbook-ai",
        src: "/fields/gallery/ringbook-ai.webp",
        alt: { zh: "读取许可", en: "Reading permission" },
        caption: { zh: "书保存在本机。要用书中的段落生成物件，读者可以决定是否让模型读取。", en: "The book stays on the device. Readers choose whether to send passages for analysis." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "打开 RingBook", en: "Open RingBook" }, target: "ringbook" },
    ],
  },
  {
    id: "museum",
    eraIndex: 1,
    chapter: 1,
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "MuseumBook", en: "MuseumBook" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: "MuseumBook",
        quote: { zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。", en: "The content is in the space as well as on the walls. Even a seat can express the book’s ideas. The museum is the library, and each book is an exhibition in a different wing." },
        lead: { zh: "重读，本质上是一次策展。", en: "Rereading is an act of curation." },
        body: { zh: "我让 AI 跨章节抽取人物、地点与意象，把遥相呼应的段落陈列在同一间展厅里；每一件展品都能一键回到原文出处。", en: "I asked AI to pull characters, places, and images across chapters into shared rooms, with every exhibit anchored back to its exact passage." },
        emphasis: { zh: "决定把哪两段话放在一起，本身就已经是一种判断。那如果把目光再拉远——书与书之间的关系呢？", en: "Deciding which two passages belong side by side is already a judgment. Stepping back further: what about the relationships between whole books?" },
        followUp: { zh: "在《呐喊》的分馆里，即便忘了页码，你仍能循着一件展品走回《狂人日记》的原句。我希望连展厅里一把椅子的形态都在表达书中的观念——空间不是装饰，而是理解的结构。书渐渐多起来后，我开始渴望一张把不同时代与文明并置的总览。", en: "In the wing for Lu Xun’s Call to Arms, an exhibit takes you back to a line in A Madman’s Diary even if you forget the page. Even a chair in the room should carry the book’s idea: space is not ornament, it is a structure of understanding. Once the wings multiplied, I wanted a map of the whole library." },
      },
    ],
    gallery: [
      {
        id: "museum-gallery",
        src: "/fields/gallery/museum-gallery.webp",
        alt: { zh: "MuseumBook 展厅", en: "MuseumBook gallery" },
        caption: { zh: "MuseumBook 把《呐喊》里的篇目分成一间间展厅。", en: "MuseumBook gives the stories in Call to Arms their own rooms." },
      },
      {
        id: "museum-source-reader",
        src: "/fields/gallery/museum-source-reader.webp",
        alt: { zh: "MuseumBook 原文", en: "MuseumBook text" },
        caption: { zh: "从展品打开《狂人日记》的原文。", en: "Open the passage in A Madman’s Diary behind an exhibit." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "打开 MuseumBook", en: "Open MuseumBook" }, target: "museum-book" },
    ],
  },
  {
    id: "wanjuan",
    eraIndex: 1,
    chapter: 1,
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "万卷", en: "WanJuan" },
    story: [
      {
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: "空间化AI阅读App",
        quote: { zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理", en: "I want an interface for a library. It should feel three-dimensional and still be easy to manage with lots of books." },
        lead: { zh: "让同时代的陌生人彼此相邻。", en: "Place contemporaries who never met side by side." },
        body: { zh: "我合并了世界文学与中国古典书单，按时间与地域把 162 部作品铺成十八列九行。沿着同一行望去，隔海相望的作者在同一世纪写下迥异的命运。", en: "I merged world literature with Chinese classics, laying 162 works across eighteen columns and nine rows of time and geography. Scan a single row and distant authors write side by side in the same century." },
        emphasis: { zh: "但这张星图上的时间仍是由我排定、静止不动的。我忽然对另一种时间着迷：即使我离开不再翻页，世界里的事仍在继续发生。", en: "Yet time on that map remained frozen until I turned a page. A new fascination took hold: what if things kept happening even after I walked away?" },
        followUp: { zh: "点开任意一册，场景从封面升起；合上书，它周围的同代作品依然在视野里。走到这里，关于「静态知识如何成为空间」的探索告一段落——我决定转向动态的、会自己演化的世界。", en: "Tap a volume and a scene rises directly from its cover; close it and its neighbors remain in view. That closed my inquiry into static knowledge as space—and turned me toward worlds that evolve on their own." },
      },
    ],
    gallery: [
      {
        id: "wanjuan-bookshelf",
        src: "/fields/gallery/wanjuan-bookshelf.webp",
        alt: { zh: "万卷书场", en: "WanJuan collection" },
        caption: { zh: "万卷把同一时代、不同地域的书放在一起。", en: "WanJuan places books from different regions side by side within a period." },
      },
      {
        id: "wanjuan-scenes",
        src: "/fields/gallery/wanjuan-scenes.webp",
        alt: { zh: "封面与场景", en: "Covers and scenes" },
        caption: { zh: "选中一本书，场景就在它的封面上方展开。", en: "A scene opens directly above the chosen cover." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "打开万卷", en: "Open WanJuan" }, target: "wanjuan" },
    ],
  },
  {
    id: "e3",
    eraIndex: 2,
    chapter: 2,
    period: { zh: "2026.09", en: "Sep 2026" },
    title: { zh: "人工生命史", en: "ALife History" },
    story: [
      {
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: "人工生命更新频率研究",
        quote: { zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能", en: "If each position in a cellular automaton can only be 0 or 1, is that too simple for higher intelligence to emerge?" },
        lead: { zh: "我回头去读人工生命的历史。", en: "I turned back to the history of artificial life." },
        body: { zh: "在康威的《生命游戏》里，五个亮格组成的滑翔机每四步沿对角线前进一格。每个格子都留在原地，真正在穿行的是结构本身。", en: "In Conway’s Game of Life, a five-cell glider advances one diagonal square every four ticks. Every cell stays put; what travels is the pattern itself." },
        emphasis: { zh: "我把这段思想史整理成可实时运行的展览，却也看见了简单规则的边界：滑翔机没有记忆、没有偏好，也没有目的地。若每个个体都带着不同的经历，面对同一件事会怎样行动？", en: "I turned that lineage into a runnable exhibition—and immediately met its boundary: the glider has no memory, no preference, and nowhere it wants to go. What happens when individuals carry distinct histories into the same event?" },
        followUp: { zh: "网站左上角的标记，至今仍是这枚五个方格的滑翔机。它提醒我生命的两重底色：极简的规则足以生出持久的结构，但要走向真正的心智，个体必须能够记住上次在哪里扑了空，并因此改变下一次的方向。", en: "The five-square glider still sits in the top corner of this site. It reminds me of both halves of life: minimal rules can sustain persistent form, yet real agency begins only when an entity remembers where it came up empty and alters its course." },
      },
    ],
    gallery: [
      {
        id: "life",
        src: "/alife/assets/previews/life.png",
        alt: { zh: "生命游戏", en: "Game of Life" },
        caption: { zh: "康威的《生命游戏》。每个格子只看相邻八格。", en: "Conway’s Game of Life. Each cell looks at its eight neighbours." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "进入人工生命史", en: "Enter ALife History" }, target: "alife" },
    ],
  },
  {
    id: "wode",
    eraIndex: 2,
    chapter: 2,
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "wode", en: "wode" },
    story: [
      {
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: "东周实验室架构设计",
        quote: { zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。", en: "The key, I think, is to model people as simply as possible, then let each person draw some inferences from the world they can see, including what they know of others and the writings available to them." },
        lead: { zh: "同一句话，谁听得见？", en: "One sentence—who gets to hear it?" },
        body: { zh: "在《窃符》实验里，你要把信陵君救赵的消息递给赵使。声音放开，守卫也会听见；压低嗓音，赵使又可能只听清半句。", en: "In The Stolen Tally, you must pass word of Lord Xinling’s relief army to Zhao’s envoy. Speak too loudly and the guard hears; whisper too softly and the envoy catches only fragments." },
        emphasis: { zh: "没有上帝视角。每个人只能凭自己真正收到的有限信息做推测——我想往回倒带，亲眼看看我说的那一句话究竟改变了什么。", en: "No omniscient state. Every actor infers from the partial world that actually reached them—which made me want to rewind and measure what my single utterance had truly changed." },
        followUp: { zh: "沿着每个人的时间线回溯决策，能清楚看见一条消息如何在人与人之间裂变出不同的局势。更让我着迷的是延伸出去的问题：如果在这场戏里建立的信任或猜忌，能跨过结局留到下一部作品，人物便真正有了命运。", en: "Tracing each character’s swimlane revealed how a single remark splits into divergent realities. Even more compelling: if trust or suspicion earned here survived into another work, characters would begin to possess a continuous fate." },
      },
    ],
    gallery: [
      {
        id: "wode-swimlanes",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "事件时间线", en: "Timeline" },
        caption: { zh: "沿着各人的时间线，看同一件事先后传到了谁那里。", en: "Follow each person’s timeline to see when the news reached them." },
      },
      {
        id: "wode-trace",
        src: "/memory/wode-trace.webp",
        alt: { zh: "决策记录", en: "Decision history" },
        caption: { zh: "从一次行动往回查，能看到角色当时收到了哪些消息。", en: "Trace a decision back to the messages the character had received." },
      },
    ],
    portals: [],
  },
  {
    id: "t3",
    eraIndex: 2,
    chapter: 2,
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "竹子", en: "Zhuzi" },
    story: [
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "导演维护世界的动力学，世界构造，角色构造，角色可以提出新想法，世界会回应。", en: "The director maintains how the world works, how it’s built and how the characters are made. Characters can propose new ideas and the world will respond." },
        lead: { zh: "把我的劝告撤掉，再过一次旱季。", en: "Withdraw my advice, and live the drought again." },
        body: { zh: "在《推门·旱》里，我可以劝农夫省粮，也可以劝田伯开仓。最初做对照重演时，程序把人物的记忆和我的劝告一并清掉了；我把他们的过去还给他们，只撤去我说的那句话。", en: "In Drought, I could urge a farmer to ration grain or an official to open the granary. Our first counterfactual replay accidentally wiped the characters’ memories along with my advice. I restored their past and removed only my words." },
        emphasis: { zh: "清掉记忆的那一刻，连「我在劝谁」都变了。我能替角色写好一段过去——可一个真实的生命，最初为什么会演化出记忆？", en: "Erasing his memory changed the very person I was trying to persuade. I could author a backstory for a character—but why does a living organism need memory in the first place?" },
        followUp: { zh: "挨过饥荒的农夫禾，与从未饿过肚子的人，听见「省粮」两个字时心中的重量完全不同。那次失误让我明白：记忆不是附在人格外面的档案袋，记忆本身就是判断的地形。", en: "A farmer who has survived famine hears “save grain” with a weight no untouched mind can share. That bug crystallized something deeper: memory is not an archive attached to an agent—it is the very terrain on which judgment happens." },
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
    id: "t4",
    eraIndex: 3,
    chapter: 2,
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "子非鱼", en: "Zifeiyu" },
    story: [
      {
        date: "2026-09-14",
        source: "ChatGPT",
        conversation: "心智与环境控制",
        quote: { zh: "人行动的本质是指挥身体去行动。人要管理他的内环境去和外环境交互。", en: "To act is to direct the body to act. A person has to manage their internal environment to interact with the world outside." },
        lead: { zh: "看得更远，就要付出代价。", en: "Seeing farther carries a metabolic cost." },
        body: { zh: "在子非鱼的池塘里，视野更广的鱼能更早发现水藻，也必须持续为这双眼睛消耗更多养分。你可以调节它的感官，再观察它的后代如何在内环境与外环境的拉扯中活下去。", en: "In Zifeiyu’s pond, a fish with wider vision spots algae sooner yet constantly burns more energy to sustain those eyes. You can alter its senses and watch its descendants negotiate between internal reserves and the outer world." },
        emphasis: { zh: "走到这里，我突然停住了：我一直在替世界里的鱼和人物设计感官、代价与欲望——可创造这个世界的智能体自己，却还没有感官。", en: "Right here, everything inverted: I had spent months designing senses, trade-offs, and internal drives for creatures inside a world—while the agent creating those worlds still had none of its own." },
        followUp: { zh: "点一条离群的鱼，你能同时看见饥饿与同伴此刻对它的牵引。年初我希望机器感知自己的算力与资源边界；在这座池塘里，感官的进化第一次直观地回答了为什么有限性会催生选择与偏好。", en: "Select a solitary fish and compare the simultaneous pull of hunger and company. Earlier in the year I wanted machines to sense their compute limits; here, sensory evolution showed firsthand how finitude gives birth to preference and choice." },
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
      { kind: "project-card", label: { zh: "看人工生命史", en: "Explore ALife History" }, target: "alife" },
    ],
  },
  {
    id: "e4",
    eraIndex: 3,
    chapter: 3,
    period: { zh: "2026.10 — 11", en: "Oct – Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    story: [
      {
        date: "2026-10-27",
        source: "ChatGPT",
        conversation: "游戏设计理论资料",
        quote: { zh: "自动化生成游戏Automated Game Design（AGD）的问题在于只对交互中的人建模，而没有对他的历史，他的心智建模。", en: "The problem with Automated Game Design (AGD) is that it only models the person in the interaction, leaving out their history and their mind." },
        lead: { zh: "一个作者，怎样察觉自己看错了？", en: "How does a maker realize it misread the world?" },
        body: { zh: "ShengX 试着先猜玩家在意什么，再对照试玩记录修改作品。有一次，它把八局模拟试玩全判成了中途放弃；逐局复查才发现，其中五局其实早已走到结局。", en: "ShengX predicted what players would care about, then revised designs against playtest traces. Once, it classified all eight simulated sessions as abandoned; inspecting them one by one revealed that five had actually reached the ending." },
        emphasis: { zh: "那次误判是我请另一个 AI 查出来的。真正的问题浮现了：什么会让作者自己起疑、回头重看，并因此改掉下一次观察世界的方法？", en: "Another AI caught that error because I asked it to. The deeper question emerged: what would make the author itself grow suspicious, look again, and permanently sharpen how it observes next time?" },
        followUp: { zh: "我们总盯着作品好不好玩，却忘了作者本身也有一部正在成形的个人史——它曾笃信什么、在哪次判断上栽过跟头、后来因此重塑了什么直觉。比起让 AI 一夜之间生成十部彼此无关的作品，我更想让这段连续的成长史真正发生。", en: "We obsess over the output and forget that an author has a developmental history—what it once assumed, where it failed hardest, and which instincts it rewired afterward. Rather than generating ten disconnected games overnight, I wanted to give that continuous biography room to unfold." },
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
      { kind: "article", label: { zh: "读《机器要感知资源，也要学会跟人相处》", en: "Read: Resources and Coexistence" }, target: "note-resource-sensing-and-coexistence" },
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "a1",
    eraIndex: 4,
    chapter: 3,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 – now" },
    title: { zh: "生生", en: "ShengSheng" },
    story: [
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "用户的交互首先影响世界，而交互数据沉淀给导演、导师，去设计下一个世界。", en: "The user’s actions change the world first. The director and mentor then draw on the record of those interactions to design the next world." },
        lead: { zh: "这一年的全部追问，汇流成了生生。", en: "Every question from this year converges in ShengSheng." },
        body: { zh: "从让机器看见方格纸上的一块空白，到为池塘里的鱼权衡视觉的代价，再到追问造世界者何以自我纠偏，我终于看清自己真正想造的不是某个单点应用，而是一个能在共同生活中持续发育的智能体。", en: "From asking a machine to notice empty squares on graph paper, to weighing the metabolic cost of vision in a pond, to asking how a creator catches its own blind spots—I realized I was not building isolated apps, but a single agent capable of developing through shared life." },
        emphasis: { zh: "我改变它所处的环境与在乎的事；它带着异质心智的眼光回来，反过来重塑我发问的方式。", en: "I reshape the world it lives in and what comes to matter to it; it returns with an alien lens that reshapes the questions I ask." },
        followUp: { zh: "生生并不是凭空起草的蓝图，而是这十二块垫脚石一路推出来的结果。下面三层——内核、书案与异质作者——既记录了今天已经跑通的部分，也标出了我仍在攻克的真正难题。", en: "ShengSheng is not a manifesto drafted in the abstract—it is what twelve stepping stones forced into view. Its three layers—kernel, desk, and autonomous authors—separate what already runs today from the hard developmental questions I am still building through." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "极简的内核，与会改写自己的心智。", en: "A minimal kernel, and a mind that rewrites itself." },
        body: { zh: "我刻意把两件事切开：我们编写的是极小、确定、可观察的内核；而在内核之上生长的，是能自己编写上下文组装逻辑、调节唤醒节律、开关信号通道的心智。", en: "I deliberately separate two layers: we build a small, deterministic, inspectable kernel; above it grows a mind allowed to edit its own context assembly, tune its wake rhythm, and filter incoming signals." },
        emphasis: { zh: "真正的连续性，不是把过去硬塞进提示词，而是让今天的自己知道：此刻的形态与注意力，源于昨天的自己为何做出过某次改变。", en: "True continuity is not stuffing transcripts into a prompt—it is knowing why yesterday’s self reshaped today’s attention." },
        followUp: { zh: "现在，一条消息已能从 Freestyle 书案送入生生内核，并在回看面板里核查每次唤醒究竟读了哪些材料、花了多少开销。至于一次深刻的纠正如何沉淀成跨越不同任务的长久直觉，仍是我每天在调教的核心机制。", en: "Today, a message travels from the Freestyle desk into the kernel, and every wake cycle records exactly what it read and what it cost. How a single sharp correction settles into durable instinct across wholly different contexts remains the core mechanism I am actively building." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "Freestyle 书案，与在环境里长出的异质作者。", en: "The Freestyle desk, and heterogeneous authors growing inside worlds." },
        body: { zh: "Freestyle 是我为生生准备的一张安静纸面：少用喧闹的色彩，用边缘、光影与克制的微动效承接焦点。在这里，它与我共处，也孕育出各自独立的作者，把不同的体验化作电影、游戏与音乐。", en: "Freestyle is the calm paper surface where ShengSheng meets me—built with edges, light, shadow, and quiet motion rather than visual noise—where it can also nurture distinct authors whose lived histories become films, games, and music." },
        emphasis: { zh: "陈隅等早期作者与《最后一盏灯》的回放，已经留下了可核查的改稿与布局演变；但更远的理想，是让这些作者不再模仿人类，而是凭机器独有的尺度与经历打开人的视野。", en: "Early publishing-platform runs like Chen Yu’s draft revisions and The Last Lamp replay already leave verifiable trails of change. The further horizon is authors that stop mimicking humans and open perspectives only a machine’s scale of knowledge and time can reach." },
        followUp: { zh: "设想一位读者指出了稿子里一处不易察觉的偏差——核实与订正只是开始。我希望生生记住这位同路人，在漫长的共同时间里持续生长，等到下一次带着新发现回来时，它与我都已经走到了从前看不见的地方。", en: "Imagine a reader catching a subtle flaw in a draft: verifying and fixing it is only the beginning. I want ShengSheng to remember that interlocutor, keep developing across shared time, and return with discoveries that move both of us somewhere neither could see alone." },
      },
    ],
    gallery: [
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核运行记录", en: "Kernel history" },
        caption: { zh: "每次调用都能查到当时送入模型的内容和开销。", en: "Each call records what reached the model and how much it cost." },
        tall: true,
        passage: 0,
      },
      {
        id: "freestyle-live-desk",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 桌面", en: "Freestyle desk" },
        caption: { zh: "对话和参考资料并排落在同一张安静的桌面上。", en: "Conversation and reference materials sit together on one calm desk." },
        passage: 0,
      },
      {
        id: "freestyle-stream",
        src: "/memory/freestyle-stream.webp",
        alt: { zh: "Freestyle 工作记录", en: "Freestyle activity" },
        caption: { zh: "从桌面的活动记录里，可以回看消息、材料和回复。", en: "The desk keeps incoming messages, references, and replies in its activity history." },
        passage: 1,
      },
      {
        id: "freestyle-adaptive-rules",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 设置", en: "Freestyle settings" },
        caption: { zh: "桌面的规则与感知通道可以由使用者调整。", en: "Rules and sensory channels on the desk remain inspectable and adjustable." },
        passage: 1,
      },
      {
        id: "chen-yu-observatory",
        src: "/memory/chen-yu-observatory.webp",
        alt: { zh: "陈隅的工作台", en: "Chen Yu’s desk" },
        caption: { zh: "早期运营平台实验：陈隅每次改动工作台，都会留下一版布局与修订。", en: "Early publishing-platform trial: each workspace edit by Chen Yu leaves a versioned layout and revision trail." },
        passage: 2,
      },
      {
        id: "last-lamp-play",
        src: "/memory/last-lamp-play.webp",
        alt: { zh: "《最后一盏灯》", en: "The Last Lamp" },
        caption: { zh: "运营平台旧作回放，用于测试作品的进入、交互与退出。", en: "Replay of an earlier platform piece, used to test entry, interaction, and exit." },
        passage: 2,
      },
      {
        id: "borned-awakening-home",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "启动页", en: "Start screen" },
        caption: { zh: "Borned 早期的唤醒画面。", en: "An early wake screen in Borned." },
        passage: 0,
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《资源人格》", en: "Read: Resource Persona" }, target: "frome-2026-07-14-09-17" },
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《世界与精神》", en: "Read: World & Spirit" }, target: "frome-2026-06-30-13-22" },
      { kind: "article", label: { zh: "读《材料与智能》", en: "Read: Material & Mind" }, target: "frome-2026-07-21-21-05" },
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
    from: "t1",
    to: "stroke",
    reason: { zh: "人能自由安排方格里的文字，机器落笔时也得先感知哪里还有空白。", en: "To write alongside you, a machine must first perceive where space remains." },
  },
  {
    from: "stroke",
    to: "metagent",
    reason: { zh: "从在纸上写出推导，到在书房白板上边画边讲、编排材料。", en: "From laying out strokes on paper to orchestrating lessons in a study." },
  },
  {
    from: "metagent",
    to: "t2",
    reason: { zh: "当你打断讲解、亲手画下一笔，机器能否读懂语境并反过来回应？", en: "When you interrupt and add a mark, can the machine read intent and respond on its own?" },
  },
  {
    from: "t2",
    to: "e2",
    reason: { zh: "能布置书房的机器，能否也让一本书自己长出周围的景物？", en: "Could the agent that furnishes a room grow a landscape out of a book?" },
  },
  {
    from: "e2",
    to: "museum",
    reason: { zh: "从沿着书页顺序翻阅，到跨章节策展、以空间表达判断。", en: "From turning pages in sequence to curating ideas across rooms." },
  },
  {
    from: "museum",
    to: "wanjuan",
    reason: { zh: "展开一本书里的关系之后，再把不同时代与文明的书并置成星图。", en: "From connections within one book to constellations across centuries of books." },
  },
  {
    from: "wanjuan",
    to: "e3",
    reason: { zh: "书中的世界仍等人翻页；读者离开以后，世界如何继续演化？", en: "Books wait for a reader; how does a world keep evolving after you leave?" },
  },
  {
    from: "e3",
    to: "wode",
    reason: { zh: "简单规则能涌现运动，带着有限视野与各自经历的个体又会怎样行动？", en: "Simple rules produce motion; how do individuals with partial perception act?" },
  },
  {
    from: "wode",
    to: "t3",
    reason: { zh: "听见一句话以后，选择究竟变了多少？我试着只撤掉我的劝告。", en: "How much did my words shift a choice? I tried taking back only my advice." },
  },
  {
    from: "t3",
    to: "t4",
    reason: { zh: "我能替角色写一段过去——但一个真实生命为何需要感官与记忆？", en: "I could author a past for a character—why does life evolve senses and memory at all?" },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "从为世界里的生物设计感官，转向追问创造世界的心智如何自省。", en: "From giving senses to creatures inside a world, to asking how the maker examines itself." },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "一次误判与修正，能否真正沉淀为智能体往后观察世界的新方式？", en: "Can a mistake and its revision permanently reshape how an agent perceives next time?" },
  },
  {
    from: "t1",
    to: "a1",
    reason: { zh: "年初在《自进化的龙虾》里写下的种子：感知自身资源，学会与人共处。", en: "The February seed: sense your own resources, and learn to live alongside humans." },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "从共用一间书房，到让生生真正走进并改写自己创造的世界。", en: "From sharing a study to living inside—and revising—a world of its own making." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
