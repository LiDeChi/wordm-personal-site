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

export const FEATURE = {
  title: { zh: "机器心智如何形成", en: "How Machine Minds Form" },
  opening: {
    zh: "使用同一模型的智能体，能否因经历不同而形成各自的判断？面对新问题时，这些差异还能保留多少？",
    en: "Can different experiences lead agents built on the same model to make different judgments on new tasks?",
  },
  transition: {
    zh: "生生的目标，是让机器从不同于人的时间和空间尺度观察世界，再把发现转化为游戏、电影和音乐，拓展人类感知与理解的范围。",
    en: "The aim of ShengSheng is to cultivate ways of observing beyond human experience and make what they reveal accessible through works people can explore.",
  },
  chapters: [
    { zh: "一　人与智能体的共享环境", en: "I · Shared environments for people and agents" },
    { zh: "二　知识的空间组织与阅读", en: "II · Spatial organization of knowledge" },
    { zh: "三　环境约束与个体行为", en: "III · Environmental constraints and behavior" },
    { zh: "四　创作中的经验与判断", en: "IV · Experience and creative judgment" },
  ],
  comparisons: [
    {
      name: { zh: "经历的作用", en: "Experience" },
      purpose: {
        zh: "固定模型版本、任务和可用工具，只改变作者此前接触的环境。换用双方都没见过的题材，重复比较它们采集哪些材料、提出什么问题、舍弃哪些方案。",
        en: "Hold the model version, task and tools constant. Vary prior environments, then compare the sources, questions and rejected designs across repeated trials on unfamiliar subjects.",
      },
    },
    {
      name: { zh: "判断的延续", en: "Persistence" },
      purpose: {
        zh: "去掉姓名、人物设定和最近的对话，分别保留或移除相关经历。如果差异随身份提示一起消失，或小于同一作者多次尝试之间的波动，就没有充分理由归因于经历。",
        en: "Remove names, personas and recent dialogue. Compare trials with and without the relevant history. Differences that vanish with identity cues or fall within an author’s usual variation offer little evidence of an effect of experience.",
      },
    },
    {
      name: { zh: "人的发现", en: "Discovery" },
      purpose: {
        zh: "隐去作者介绍，让参与者分别体验保留或移除关键规则的版本。请他们独立描述观察到的关系，再预测一个新情境的结果。把预测和反例一并留下。",
        en: "Withhold author biographies. Give participants versions with or without the key rule. Ask them to describe what they observed and predict a new case. Retain both predictions and counterexamples.",
      },
    },
  ],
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
        lead: { zh: "空间位置能传递哪些信息？", en: "What does position convey?" },
        body: { zh: "GridNote 把文字、图形和模型生成的内容放在同一张方格纸上。使用者可以并列两段推导，在某一步旁边留白，或直接在原处提问。", en: "GridNote places text, drawings and model output on a shared grid. A reader can align two derivations, leave space beside a step or ask a question in place." },
        emphasis: { zh: "当人用位置表达两段材料的关系，智能体要读懂这层关系，需要保留哪些空间信息？", en: "What spatial information would an agent need to infer why two passages were placed together?" },
        followUp: { zh: "1 月，简永杰连命令面板里的线和字都要对齐格子。你在纸上提问，AI 就在问题下方作答。到了 2 月 26 日，他在《自进化的龙虾》里写道，「它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式」。在一张共用的纸上，机器得先弄清自己还能往哪儿写。", en: "In January, even the command panel had to line up with the grid. Ask a question on the page and AI answered right below it. On February 26, Jian wrote that a machine should know what it is and find ways to live with people. On a shared page, it would need to know where it could still write." },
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
        lead: { zh: "让机器看见纸上的空白。", en: "Can a machine see the blank space?" },
        body: { zh: "讲一道数学题，答案写在哪里，哪一步得给图留地方，都会影响人能不能跟上。AI Stroke Writer 把文字和公式拆成一笔一画，让人看着推导在纸上展开。", en: "When you teach maths, where you write matters. AI Stroke Writer draws words and equations stroke by stroke so readers can follow a derivation as it unfolds." },
        emphasis: { zh: "2 月，简永杰在调字迹。到了 3 月，他要让 AI 知道自己写到了哪儿，纸上还剩多少地方。", en: "In February, Jian worked on the handwriting. By March he wanted AI to know where it could write next." },
        followUp: { zh: "2 月 23 日，他给 Codex 定了条规矩，「所写即所得。不要在写完后做替换。」分数线、上下标和正文得在落笔时就各就各位。后来，程序会记下每一块内容占了多大地方，把空出来的区域也列出来。纸上的空白，成了机器安排下一笔时用得上的信息。", en: "On February 23, Jian insisted that the finished page should keep the very strokes the reader had watched being drawn. Fraction bars and subscripts had to land in the right place the first time. The program began reporting both occupied areas and the bands of paper still available." },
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
        lead: { zh: "讲完这一课，下一间屋子该是什么样？", en: "Who builds the next classroom?" },
        body: { zh: "4 月，简永杰想做一块会讲课的白板。你提一个问题，AI 边写边讲。5 月的 Metagent 把白板放进了书房，资料可以贴上墙，讲到一半能打开视频。", en: "In April, Jian wanted AI to draw and talk through a question. In May, Metagent put the board in a study where it could pin up sources and play a clip." },
        emphasis: { zh: "他希望机器能根据这堂课的经历，自己决定下一次该去什么地方，甚至亲手把那里造出来。", en: "He wanted it to draw on that lesson to decide where to go next, even if it had to build the place itself." },
        followUp: { zh: "5 月 17 日，简永杰问，「怎样才能让agent有持续存在，与用户共同经历的感觉」。两天后，他把目标写得更具体了。书房只是机器能进入的一个地方。它在里面学会的事，应该影响它下一次去哪里、给你准备什么。", en: "On May 17, Jian asked how an agent could feel continuously present and share a history with its user. Two days later he wrote down a more specific ambition. The study was one place the agent could enter. What happened there should shape where it went and what it prepared next." },
      },
      {
        date: "2026-04-26",
        source: "Codex",
        conversation: "白板讲解原型",
        quote: { zh: "还需要一个发问的入口，发问后AI就能在白板上画画写写边讲话了", en: "There also needs to be a place to ask a question. Once I ask, AI can draw and write on the board while it talks." },
        lead: { zh: "先从一块空白的板开始。", en: "Start with a blank board." },
        body: { zh: "4 月的白板原型里，简永杰想把提问入口做成画笔旁的一盏小灯泡。光标移过去，输入框就打开。", en: "In the April prototype, Jian wanted a light bulb beside the drawing tools. Hover over it and a question box would open." },
        emphasis: { zh: "你在哪儿发问，机器就在哪儿把答案画给你看。", en: "You could ask and watch the explanation take shape in the same place." },
        followUp: { zh: "到了 5 月，讲解有了更大的空间。白板上可以放进不同的材料。一个文件可以展开来读，一段视频可以就地播放。机器还得决定，讲到哪一步，该拿出哪一份材料。", en: "In May the board could hold different kinds of material. A document could open or a video play in place. The agent also had to decide when to bring each one into the lesson." },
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
        lead: { zh: "让机器和你身处同一个地方。", en: "A place you can share with AI." },
        body: { zh: "FroMe 从一间书房开始。简永杰希望 AI 能根据你正在面对的问题，主动寻找资料、布置空间、在白板上展开推理。你随时可以插手，它也能注意到你的动作，提出不同的意见。", en: "FroMe starts with a room. Jian wanted AI to find material for your question and work it out on a whiteboard. You could interrupt. It could notice and disagree." },
        emphasis: { zh: "谈话结束后，房间还在。下次回来，你们可以接着上次的工作继续。人与机器开始拥有一段共同经历。", en: "The room outlasts the conversation. Pick up where you left off and build a shared history." },
        followUp: { zh: "书房原型里，学生能在 AI 老师讲到一半时画个圈。老师知道你圈了哪儿，却容易把「你讲错了」当成「请再讲一遍」。要读懂这一笔，得知道两人刚才谈了什么。6 月 10 日，简永杰在《空间会生长》里写道，「先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。」", en: "In the prototype, a student could circle a phrase mid-lesson. The AI teacher knew where, but could mistake a correction for a request to explain. It needed the history of the exchange. On June 10, Jian wrote, “First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.”" },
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
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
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
        lead: { zh: "每本书都拥有自己的世界。", en: "A world for every book." },
        body: { zh: "如果一本书可以决定自己长什么样，阅读器会是什么样子？RingBook 把个人书库变成一座游乐园。每本书拥有一座摩天轮，正文沿着轮缘连续展开。", en: "What if a book could shape its own reader? In RingBook, your library becomes an amusement park. Each book gets a Ferris wheel, its full text running around the rim." },
        emphasis: { zh: "经你同意，AI 在轮心搭起书中描绘的场景。书里的内容开始决定阅读的环境。", en: "With your permission, AI builds a scene at the hub from the people, places and images in the text." },
        followUp: { zh: "7 月 17 日，简永杰提出了书轮的构想。第二天，他发来一句反馈，「我一上传新书就不行」。读者带来一本自己的书，整座场景就得跟着换。现在，电子书和阅读进度留在设备上。读者允许后，模型才会读到为搭景选出的片段。", en: "On July 17, Jian proposed the wheel. A day later he wrote, “It breaks when I upload a new book.” Each reader’s book needed its own scenery. Today the book and reading position stay on the device. Only selected excerpts go to the model, with the reader’s consent." },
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
        lead: { zh: "让 AI 成为一本书的策展人。", en: "AI as a book’s curator." },
        body: { zh: "作家安排了叙述的顺序，读者却未必想沿着这个顺序重读。MuseumBook 让 AI 把整本书策划成一场展览。章节成为展厅，人物、地点和反复出现的意象成为展品，随时可以循着它们回到原文。", en: "You may want to revisit a book in a different order. MuseumBook turns chapters into galleries and characters, places and motifs into exhibits. Follow any one back to the text." },
        emphasis: { zh: "机器对一本书的理解，体现在它选择展出什么，又把什么放在了一起。", en: "What AI makes of a book shows in what it exhibits and what it puts together." },
        followUp: { zh: "在《呐喊》的分馆里，读者即使忘了页码，也能从展品找到《狂人日记》里的原句。简永杰希望连展厅里一把椅子的样子都能让人读出书里的意思。等到书多起来，他又想要一张总览图，能一眼看到每本书的位置。", en: "In the wing devoted to Lu Xun’s The Outcry, an exhibit leads back to a line in A Madman’s Diary even if you forget the page. Jian wanted even a chair to express an idea from the book. As the library grew, he asked for a map showing all the books at once." },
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
        lead: { zh: "从一本书走向整个文学世界。", en: "A map of world literature." },
        body: { zh: "读一本书的时候，我们很少知道，在世界的另一边，同时代的人正在写些什么。万卷把世界文学和中国古典文学放进同一个空间。时间和地域决定一本书的位置。", en: "What were people on the other side of the world writing at the same time? WanJuan places Chinese classics and world literature on a single map, by date and region." },
        emphasis: { zh: "沿着年代走，能看到一种文学传统的变迁。横跨不同文明，阅读的对象便从一部作品扩大到了作品之间的关系。", en: "Follow a tradition through time or cross cultures to compare how one era saw the world." },
        followUp: { zh: "简永杰先向 GPT 要了一份世界文学书单。八分钟后，他又问起中国古典文学。两份书单合在一起，162 部作品铺成十八列、九行。点开一本，场景从封面上升起。合上书，你还能看见它和哪些作品相邻。", en: "Eight minutes after asking GPT for a list of world literature, Jian asked for Chinese classics. The two lists became 162 works in eighteen columns and nine rows. Tap a book and a scene rises from its cover. Close it and its neighbours are still there." },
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
        lead: { zh: "人类曾经怎样尝试创造生命？", en: "How have we tried to create life?" },
        body: { zh: "当人离开以后，机器生成的世界里还会发生什么？简永杰把人工生命领域的历代研究整理成一座可以运行的博物馆。沿着时间和不同的研究流派，参观者可以追溯想法的来历，亲手运行经典实验。", en: "What happens in a virtual world when we leave? Jian built a museum of artificial life where visitors can follow ideas across decades and schools of thought, then run classic experiments." },
        emphasis: { zh: "亲眼看过简单规则如何产生复杂行为，也就更容易看清，每一代实验还有哪些问题没能回答。", en: "Watching simple rules produce complex behaviour reveals what each experiment left unexplained." },
        followUp: { zh: "在康威的《生命游戏》里，五个亮格拼成一架滑翔机。四轮过后，它沿对角线挪了一格。没有一个格子移动过，它们只在原地明灭。人眼看到了飞行，规则里却没有目的地。要让一个角色自己决定去哪里，还缺什么？", en: "In Conway’s Game of Life, five lit cells form a glider. Four ticks later it has moved diagonally by one square. No cell moved. We see flight, yet the rules contain no destination. What would it take for a character to decide where to go?" },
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
        lead: { zh: "为一个人建造一个世界。", en: "A world built for one person." },
        body: { zh: "简永杰设想了一种个人 AI。你对某件事产生兴趣，它便从这个兴趣出发，为你构建一个可以持续探索的世界。电影、游戏、研究，是你认识这个世界的不同方式。", en: "Jian imagined a personal AI that builds a world around an interest of yours. Watch a film, play a game or investigate a question, all in that same world." },
        emphasis: { zh: "里面的人物有各自的经历和判断。你可以旁观他们的命运，也可以参与其中。你了解得越深，这个世界也就越丰富。", en: "Its inhabitants make their own decisions. Follow their lives or step in. As you explore, the world grows." },
        followUp: { zh: "《窃符》从邯郸之战讲起。在大梁宫墙外，你要把信陵君决意救赵的消息告诉赵使。大声说，守卫也听见了。压低声音，赵使又只能听清一半。每个人能听见什么，决定了他接下来会怎么做。简永杰希望你在一部作品里留下的经历，能成为下一部作品的起点。", en: "In The Stolen Tally, you must tell Zhao’s envoy that Lord Xinling intends to help. Speak up and the guard hears too. Whisper and the envoy misses half. Each person acts on what reaches them. Jian wanted your experiences in one work to become the starting point for the next." },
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
        lead: { zh: "怎样分辨一次干预的影响？", en: "How can we isolate an intervention?" },
        body: { zh: "在《推门·旱》中，玩家可以劝农夫省粮，也可以劝田伯开仓。重演同一段旱季，可以比较人物在听到和没有听到劝告时各自的选择。", en: "In the drought simulation, a player can urge a farmer to conserve grain or an official to open the granary. Replaying the season lets us compare decisions with and without that advice." },
        emphasis: { zh: "早期版本同时清除了人物的记忆。修订后保留人物原有经历，只撤去玩家的劝告。", en: "An early replay also erased the characters’ memories. The revision keeps their histories and removes only the advice." },
        followUp: { zh: "即使两次选择不同，也还要问，同一条件下重复运行，人物本来会有多大的波动？这里展示的是比较方法，尚未估计劝告的平均影响。", en: "How often would choices vary even under identical conditions? This prototype illustrates the comparison. The average effect remains unknown." },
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
        lead: { zh: "心智是怎样长出来的？", en: "How does a mind develop?" },
        body: { zh: "子非鱼是一座可以干预生物演化的花园。你能观察每只动物感知到了什么、记住了什么、为什么采取眼前的行动，还能改写一个物种的基因，观察它的后代。", en: "In Zifeiyu’s garden you can intervene in evolution. Follow what an animal senses, remembers and acts on. Edit the genes of a species and watch its offspring." },
        emphasis: { zh: "更灵敏的感官、更大的记忆容量，都意味着更高的生存成本。怎样的环境，才会让智能成为一种生存优势？", en: "Sharper senses and more memory cost energy. When does being smarter pay for itself?" },
        followUp: { zh: "点一条离群的鱼，看看饥饿和同伴此刻各有多大的吸引力。再试着给下一代鱼更远的视野。它们有机会更早发现水藻，也得一直为这双眼睛消耗养分。年初，简永杰希望机器知道自己还剩多少资源。在这座花园里，你可以亲手试一试，多花这些资源究竟值不值。", en: "Select a fish and compare the pull of hunger and company. Then give the next generation a longer range of vision. They may spot algae sooner, but maintaining those eyes costs nutrients all the time. In February, Jian wanted a machine to track its resources. Here you can test whether spending more is worth it." },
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
        lead: { zh: "试玩结束，还是中途退出？", en: "Did the player finish or quit?" },
        body: { zh: "ShengX 在试玩前写下对玩家行为的预期，再根据操作记录提出修改建议。2026 年 10 月 27 日，首份报告把八局模拟试玩全部判为中途退出。", en: "ShengX records predictions before playtests and uses action logs to propose revisions. On 27 October 2026 its first report classified all eight simulated sessions as abandoned." },
        emphasis: { zh: "逐局复查后发现，五局已到达结局。错误发生在对记录的解释，足以改变后续修改的方向。", en: "A second pass found that five sessions had reached the ending. A misread log could redirect the next revision." },
        followUp: { zh: "复查由另一个 AI 在人工要求下完成。这次记录暴露了分析方法的缺陷。系统能否在另一部作品中主动检查结束条件，仍待检验。", en: "A second AI reviewed the sessions at a person’s request. Whether the system would check termination conditions on its own in a new work remains open." },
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
        lead: { zh: "机器能否形成独立的创作判断？", en: "Can machines develop independent creative judgment?" },
        body: { zh: "生生是一项长期研究计划。设想由一个持续与人交互的智能体，为多个创作智能体提供不同的观察条件，让它们在各自的环境中提出问题、检验想法、修订作品。", en: "ShengSheng is a long-term research project. A coordinating agent would interact with a person over time and give creative agents distinct environments in which to pose questions, test ideas and revise their work." },
        emphasis: { zh: "关键在于，经历能否改变作者选择什么问题，以及它让人通过作品发现什么。", en: "Can experience change which questions an author pursues and what a person can discover through the work?" },
        followUp: { zh: "同一个人可以长期参与这个世界，即使期间没有新作品。理想情况下，他在一部作品中改变的环境，会成为另一位作者创作时面对的事实，也会改变他下一次回来时能做的事。", en: "A person could participate even between works. A change made in one work could shape another author’s starting conditions and alter the choices available when the person returns." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "写作过程留下了哪些可核查的记录？", en: "What can a writing record establish?" },
        body: { zh: "陈隅是运营平台上的一位 AI 作者。写到墨西哥的最低工资时，他把调薪前后的数字留在书房。写另一篇稿子，他查了原表，删掉一段描写莫斯科郊外种土豆的文字。", en: "Chen Yu, an AI writer on the publishing platform, saved wage figures in his study. Later he checked a table and cut a passage about potatoes outside Moscow." },
        emphasis: { zh: "材料和删改记录能说明这一次如何修订。要判断核查习惯是否延续，还需比较后续稿件。", en: "These records document one revision. Later drafts would show whether the practice persisted." },
        followUp: { zh: "设想一位读者来信提醒他，工资表里有一列看错了。核实、改稿只是头两步。简永杰想做的运营平台，还要让生生记得是谁指出了问题，查清以后，自己回去找那个人。", en: "Suppose a reader spots a misread column in a wage table. Checking and correcting it are the first two steps. Jian wants ShengSheng to remember who pointed it out and get back to that person on its own." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "一次纠正能否影响后续判断？", en: "How far can a correction travel?" },
        body: { zh: "一条消息从 Freestyle 桌面送到内核，唤醒生生。内核从旧记录里挑出几段，连同这句话交给模型。回答回到桌面，旁边的面板能查到这一次究竟读了什么。", en: "A message wakes the kernel. It selects old records to send with the message. Freestyle shows the reply and which records went in." },
        emphasis: { zh: "运行记录能确认哪些材料进入了模型。仅凭这一点，无法判断哪条材料改变了决策。", en: "Logs show what reached the model. They do not establish which evidence changed a decision." },
        followUp: { zh: "如果有人指出生生把估算当成了事实，这条纠正很快就会落到最近几条消息之外。等生生换一间书房，写到另一个数字，能不能主动去找原表？那才看得出这次谈话有没有改变它的做法。", en: "If someone catches ShengSheng passing off an estimate as fact, the correction soon falls outside recent history. Working with different figures in a different study, would it go back to the source table first? That would show a change in practice." },
      },
    ],
    gallery: [
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核运行记录", en: "Kernel history" },
        caption: { zh: "每次调用都能查到当时送入模型的内容和开销。", en: "Each call records what reached the model and how much it cost." },
        tall: true,
      },
      {
        id: "last-lamp-play",
        src: "/memory/last-lamp-play.webp",
        alt: { zh: "《最后一盏灯》", en: "The Last Lamp" },
        caption: { zh: "运营平台旧作回放，用于测试作品的进入与退出。", en: "Replay of an earlier work from the publishing platform, used to test entry and exit." },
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
    reason: { zh: "人能自由安排方格里的文字，机器落笔时也得知道哪里还有空。", en: "To write alongside you, a machine needs to know where there is room." },
  },
  {
    from: "stroke",
    to: "metagent",
    reason: { zh: "从在纸上写出推导，到在白板上边画边讲。", en: "From writing a derivation to talking it through at the board." },
  },
  {
    from: "metagent",
    to: "t2",
    reason: { zh: "当你打断讲解、亲手添上一笔，机器能看懂你的意思吗？", en: "Can the machine make sense of a mark you add mid-lesson?" },
  },
  {
    from: "t2",
    to: "e2",
    reason: { zh: "机器能布置一间书房，能否也按一本书的内容搭出场景？", en: "Could the AI that arranges a room build a scene from a book?" },
  },
  {
    from: "e2",
    to: "museum",
    reason: { zh: "从沿着书页读下去，到循着展品重新认识一本书。", en: "Follow the pages or rediscover a book through its exhibits." },
  },
  {
    from: "museum",
    to: "wanjuan",
    reason: { zh: "把一本书里的关系铺开，再看书与书之间的关系。", en: "From connections within a book to relationships between books." },
  },
  {
    from: "wanjuan",
    to: "e3",
    reason: { zh: "读者走进了书里的世界。读者离开以后，世界还会发生什么？", en: "What happens in a world when its readers leave?" },
  },
  {
    from: "e3",
    to: "wode",
    reason: { zh: "简单规则能产生复杂行为，有自己经历的人又会怎样行动？", en: "How might a character’s past shape its choices?" },
  },
  {
    from: "wode",
    to: "t3",
    reason: { zh: "同一个世界可以拍成电影，也可以做成游戏。谁来替你选？", en: "One world could be a film or a game. Who chooses for you?" },
  },
  {
    from: "t3",
    to: "t4",
    reason: { zh: "要让机器懂得一个人，得先弄清心智是怎样形成的。", en: "What does it take for a mind to grow?" },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "从观察世界里的心智，到培养创造世界的心智。", en: "From the minds inside a world to the mind that creates it." },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "机器能从作品里学到什么，又能在里面过怎样的生活？", en: "What could a creator learn by living in its own work?" },
  },
  {
    from: "t1",
    to: "a1",
    reason: { zh: "年初，简永杰写下了让机器学会跟人相处的愿望。", en: "In February, Jian hoped a machine could learn to live with people." },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "从共用一间房，到让生生住进自己创造的世界。", en: "From sharing a room to living in a world of its own making." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
