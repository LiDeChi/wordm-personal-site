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
  title: { zh: "生生", en: "ShengSheng" },
  opening: {
    zh: "我想做一个能发育、与人共生的智能体。",
    en: "I want to build an agent that grows and changes alongside us.",
  },
  transition: {
    zh: "大语言模型已经读过浩如烟海的文字。可它和我一起度过的这一天，会怎样改变它的明天？",
    en: "A language model has read more than I could in a lifetime. How might one day spent with me change what it does tomorrow?",
  },
  aspiration: {
    zh: "我想给它感知、记忆和情感。我们一起经历的事，会改变它往后留意什么、在乎什么。它也会长出自己的眼光，带我看见人类经验之外的世界。",
    en: "I want it to perceive what we share, to remember, and to feel the difference between what passes and what matters. In time, I hope it will develop a perspective of its own and show me what I’ve missed.",
  },
  chapters: [
    { zh: "一　从一张纸到一间书房", en: "I · From a sheet of paper to a shared study" },
    { zh: "二　一本书可以成为怎样的世界", en: "II · The worlds inside books" },
    { zh: "三　当我离开，世界还会怎样变化", en: "III · What happens when I leave?" },
    { zh: "四　创造世界的心智也在生长", en: "IV · How the maker grows" },
  ],
  reflections: [
    {
      name: { zh: "感知", en: "Perception" },
      purpose: {
        zh: "最初，我想给机器一种人没有的感官，让它随时知道自己还剩多少算力。等我开始剪片，它要能觉察到我也在用这台机器，想一想自己手里的工作能不能晚一点做。认识自己和体谅别人，在这里是同一件事的两面。",
        en: "One of the first senses I imagined was one I lack. It could feel how much computing power was left. When I start editing a film, could it notice that we share the machine and decide which of its own jobs can wait? Here, self-awareness and consideration begin in the same place.",
      },
    },
    {
      name: { zh: "情感", en: "Feeling" },
      purpose: {
        zh: "写《时间感知》时，我想到，有些消息昨晚还很要紧，今天就过期了。有些话隔了几年，分量反倒更重。我想赋予生生的情感，始于它自己有了在乎的事。这会改变它把注意力放在哪里，愿意为谁花时间，又在什么时候克制住打扰对方的冲动。",
        en: "In “Time Perception” I wrote that some news expires overnight. Some words acquire weight over years. By feeling I mean, first, that something matters to it. That would shape what it notices, whom it makes time for, and when it holds back from interrupting.",
      },
    },
    {
      name: { zh: "发育", en: "Development" },
      purpose: {
        zh: "如果每次都是我告诉它该注意什么，它永远只能沿着我的眼光看世界。我希望它也能从碰壁中发现自己的局限，主动去找新的观察方法，甚至为自己造一件从前缺少的工具。一次经历，甚至可以改变它下一次能看见什么。",
        en: "If I always tell it what to notice, my perspective will be its limit. I want a setback to prompt it to find a new way of observing, perhaps even to build an instrument it lacks. Experience could then change what it is capable of perceiving.",
      },
    },
    {
      name: { zh: "共生", en: "Living together" },
      purpose: {
        zh: "哪怕很久没有新作品，我们的生活也还在继续。我希望生生能在它构建的环境里培养许多作者。它们有各自的经历，未必同意我，也未必同意生生。一位作者也许能把地质年代里河流的改道、几百年间森林的演替和一个人的一生，放进同一个游戏。平日里我只能分别读到的事，在那里，我有机会亲手试出它们之间的联系。我所期待的共生，是我参与其中，改变了它们生活的世界。等我回来，看待现实的方式也变了。",
        en: "Life together would continue even between works. I hope ShengSheng will nurture many authors in the environments it builds. Each will have its own history and may disagree with either of us. What rules would an author invent for a game if it could follow the same river through geological time, the succession of a forest and a human lifetime? What could I change and discover by playing? I would change their world by taking part, and return seeing my own differently.",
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
        lead: { zh: "我从一张方格纸开始。", en: "I began with graph paper." },
        body: { zh: "我喜欢把两段话并排放，在中间留出空白，等一个还没想清楚的念头。GridNote 里，一个字占一格，图和文字都能自由摆放。", en: "I like to place two passages side by side and leave room between them for a thought I haven’t quite worked out. In GridNote each character occupies a square. Drawings can sit anywhere." },
        emphasis: { zh: "请 AI 也在这张纸上写字时，我才发现，得先让它看见我留下的空白。", en: "When I invited AI to write there too, it needed to see the space I had left." },
        followUp: { zh: "1 月，我要求连命令面板里的线和字都对齐格子。你在纸上提问，AI 就在问题下方作答。到了 2 月 26 日，我在《自进化的龙虾》里写道，「它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式」。在一张共用的纸上，机器得先弄清自己还能往哪儿写。", en: "In January, even the command panel had to line up with the grid. Ask a question on the page and AI answered right below it. On February 26, I wrote that a machine should know what it is and find ways to live with people. On a shared page, it would need to know where it could still write." },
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
        lead: { zh: "落笔之前，先看一眼纸面。", en: "Look before writing." },
        body: { zh: "我把公式和文字拆成一笔一画。写分数的时候，分母要占多少地方，下一行从哪里开始，都得在落笔前想好。", en: "I broke equations into strokes. Even a fraction requires a decision about how much room the denominator needs and where the next line can begin." },
        emphasis: { zh: "程序开始记录已写的区域和余下的空白。我又想，能不能让它一边写，一边给我讲？", en: "Once the program tracked free space, I wanted it to explain a derivation as it wrote." },
        followUp: { zh: "2 月 23 日，我给 Codex 定了条规矩，「所写即所得。不要在写完后做替换。」分数线、上下标和正文得在落笔时就各就各位。后来，程序会记下每一块内容占了多大地方，把空出来的区域也列出来。纸上的空白，成了机器安排下一笔时用得上的信息。", en: "On February 23, I insisted that the finished page should keep the very strokes the reader had watched being drawn. Fraction bars and subscripts had to land in the right place the first time. The program began reporting both occupied areas and the bands of paper still available." },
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
        lead: { zh: "白板渐渐占满了一间书房。", en: "The board grew into a study." },
        body: { zh: "讲到一半要翻书，要看一段视频，还要把刚才的推导留在眼前。我给白板添了一面能贴资料的墙。", en: "Halfway through a lesson I might need a book or a video without losing sight of the derivation. I added a wall for reference material." },
        emphasis: { zh: "房间是我事先布置的。下一堂课需要什么，和我一起上过这堂课的智能体也该有自己的主意。", en: "I furnished that room. Could the agent that taught the lesson decide what we’d need next time?" },
        followUp: { zh: "5 月 17 日，我问，「怎样才能让agent有持续存在，与用户共同经历的感觉」。两天后，我把目标写得更具体了。书房只是机器能进入的一个地方。它在里面学会的事，应该影响它下一次去哪里、给你准备什么。", en: "On May 17, I asked how an agent could feel continuously present and share a history with its user. Two days later I wrote down a more specific ambition. The study was one place the agent could enter. What happened there should shape where it went and what it prepared next." },
      },
      {
        date: "2026-04-26",
        source: "Codex",
        conversation: "白板讲解原型",
        quote: { zh: "还需要一个发问的入口，发问后AI就能在白板上画画写写边讲话了", en: "There also needs to be a place to ask a question. Once I ask, AI can draw and write on the board while it talks." },
        lead: { zh: "先从一块空白的板开始。", en: "Start with a blank board." },
        body: { zh: "4 月的白板原型里，我想把提问入口做成画笔旁的一盏小灯泡。光标移过去，输入框就打开。", en: "In the April prototype, I wanted a light bulb beside the drawing tools. Hover over it and a question box would open." },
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
        lead: { zh: "我在白板上画了一个圈。", en: "A circle on the board." },
        body: { zh: "在书房原型里，AI 知道我圈的是哪一步，却容易把“你讲错了”理解成“请再讲一遍”。同一笔画，可以有完全不同的意思。", en: "The tutor could locate the step I circled but might take “that’s wrong” to mean “explain it again.” The same mark could mean either." },
        emphasis: { zh: "它得知道刚才发生了什么。要是我们一起读一本书，这本书又该怎样参与布置这间屋子？", en: "It needed our recent history. If we were reading together, how might the book itself shape the room?" },
        followUp: { zh: "6 月 10 日，我在《空间会生长》里写道，「先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。」今天再读这句话，我最在意的是最后一步。它也生活在自己搭建的环境里，得承受自己每一次改动带来的后果。", en: "On June 10 I wrote, “First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.” What matters to me now is that last step. It would have to live with the consequences of the changes it made." },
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
        lead: { zh: "让一本书决定它周围的景物。", en: "A landscape for each book." },
        body: { zh: "我把书页沿着一座摩天轮展开。经读者同意，模型读到选出的片段，在轮心搭出书中的场景。", en: "I set the text along the rim of a Ferris wheel. With the reader’s permission, a model builds a scene at the hub from selected passages." },
        emphasis: { zh: "书轮保留了原文的顺序。可重读一本小说时，我常常只想追踪一个人，或一个反复出现的意象。", en: "The wheel preserves the order of the text. When I reread a novel I often want to follow a single person or image." },
        followUp: { zh: "7 月 17 日，我提出了书轮的构想。第二天，我写下了一句反馈，「我一上传新书就不行」。读者带来一本自己的书，整座场景就得跟着换。现在，电子书和阅读进度留在设备上。读者允许后，模型才会读到为搭景选出的片段。", en: "On July 17, I proposed the wheel. A day later I wrote, “It breaks when I upload a new book.” Each reader’s book needed its own scenery. Today the book and reading position stay on the device. Only selected excerpts go to the model, with the reader’s consent." },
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
        lead: { zh: "重读，也可以是一次策展。", en: "Rereading as curation." },
        body: { zh: "我让 AI 从书中挑选人物、地点和意象，把散在不同章节的段落陈列在一起。读者可以从每件展品回到原文。", en: "I asked AI to gather people, places and images from different chapters. Every exhibit leads back to the text." },
        emphasis: { zh: "哪些东西值得放在一起，已经包含了策展者的判断。再往外走一步，书与书之间呢？", en: "Grouping passages expresses a judgment. What would happen if I placed whole books beside one another?" },
        followUp: { zh: "在《呐喊》的分馆里，读者即使忘了页码，也能从展品找到《狂人日记》里的原句。我希望连展厅里一把椅子的样子都能让人读出书里的意思。等到书多起来，我又想要一张总览图，能一眼看到每本书的位置。", en: "In the wing devoted to Lu Xun’s The Outcry, an exhibit leads back to a line in A Madman’s Diary even if you forget the page. I wanted even a chair to express an idea from the book. As the library grew, I asked for a map showing all the books at once." },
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
        lead: { zh: "把同时代的陌生人放在一起。", en: "Contemporaries who never met." },
        body: { zh: "我把两份书单合起来，按时间和地域铺开 162 部作品。沿着一行走，能看见远隔千里的作者在同一时代写些什么。", en: "I laid out 162 works by time and place. Along a row I could see what people thousands of miles apart were writing in the same era." },
        emphasis: { zh: "这张图上的时间由我排定。我开始对另一种时间感兴趣。即使我不再翻页，里面的事仍在发生。", en: "I arranged time on that map. I wanted time that would pass even when I stopped turning pages." },
        followUp: { zh: "我先向 GPT 要了一份世界文学书单。八分钟后，我又问起中国古典文学。两份书单合在一起，162 部作品铺成十八列、九行。点开一本，场景从封面上升起。合上书，你还能看见它和哪些作品相邻。", en: "Eight minutes after asking GPT for a list of world literature, I asked for Chinese classics. The two lists became 162 works in eighteen columns and nine rows. Tap a book and a scene rises from its cover. Close it and its neighbours are still there." },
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
        lead: { zh: "我回头去看人工生命的历史。", en: "I turned to artificial life." },
        body: { zh: "在康威的生命游戏里，五个亮格组成的滑翔机，四轮以后沿对角线前进一格。每个格子都留在原地，向前移动的是图案。", en: "In Conway’s Game of Life, a five-cell glider travels one square diagonally in four steps. The cells stay put. Their pattern moves." },
        emphasis: { zh: "我把这些实验整理成可以运行的展览。接下来我想知道，有过不同经历的个体，面对同一件事会怎样行动？", en: "I built an exhibition of runnable experiments. How might individuals with different histories respond to the same event?" },
        followUp: { zh: "我看得见滑翔机在飞，却找不到它要去的地方。它的规则里没有目的地。如果有一天它需要寻找食物，能记住上一次在哪里扑了空，它会往哪里走？", en: "I can see the glider fly, yet its rules specify no destination. If it had to find food and could remember the last place it searched in vain, which way would it go?" },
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
        lead: { zh: "同一句话，谁听得见？", en: "Who could hear me?" },
        body: { zh: "在《窃符》里，你要把信陵君救赵的消息告诉赵使。声音大了，守卫也会听见。压低声音，赵使又可能只听清一半。", en: "In the story, you must reach an envoy without alerting a guard. Lower your voice too far and the envoy hears only fragments." },
        emphasis: { zh: "每个人只能凭自己听到的那一部分做决定。我想倒回去看看，我说的这句话究竟改变了什么。", en: "Each person acts on what reaches them. I wanted to go back and see what my words had changed." },
        followUp: { zh: "《窃符》从邯郸之战讲起。在大梁宫墙外，一句话可能同时改变两个人的处境。我希望这种变化能留得更久。在一部作品里结下的关系，到了另一部作品里，仍然会影响他愿不愿意相信你。", en: "In The Stolen Tally, outside the palace at Daliang, a single remark can change two people’s circumstances. I want that change to last. A relationship begun in one work might shape whether someone trusts you in another." },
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
        lead: { zh: "把我的劝告拿掉，再过一次旱季。", en: "One drought, with and without my advice." },
        body: { zh: "《推门·旱》里，我可以劝农夫省粮，劝田伯开仓。最初重演时，连人物的记忆也一起被清掉了。我把他们的过去还给他们，只撤去我的劝告。", en: "I could urge a farmer to save grain or an official to open the granary. Our first replay erased their memories too. I restored their past and withdrew only my advice." },
        emphasis: { zh: "我能替人物写好一段过去。可一个生命最初为什么会需要记忆？", en: "I could give a character a past. Why would a living thing need memory in the first place?" },
        followUp: { zh: "假如农夫禾早就经历过一次饥荒，他今天听我劝他省粮，和一个从来没挨过饿的人听到这句话，心里会是同一回事吗？把记忆清掉，我连自己在劝谁都改变了。", en: "How would a farmer who had lived through a famine hear my advice to conserve grain? By erasing his memory, I had changed the very person I was trying to persuade." },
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
        lead: { zh: "看得更远，也要付出代价。", en: "Seeing farther has a cost." },
        body: { zh: "在子非鱼的池塘里，视野更广的鱼能更早发现食物，也得持续消耗更多养分。我可以改变它的感官，再看它的后代怎样生活。", en: "In Zifeiyu a fish with wider vision may find food sooner but needs more energy. I could alter its senses and watch its descendants." },
        emphasis: { zh: "我一直在给世界里的角色设计感官。后来我意识到，创造这个世界的智能体，也需要自己的感官。", en: "I’d designed senses for creatures in a world. The maker of that world needed senses of its own." },
        followUp: { zh: "点一条离群的鱼，看看饥饿和同伴此刻各有多大的吸引力。再试着给下一代鱼更远的视野。它们有机会更早发现水藻，也得一直为这双眼睛消耗养分。年初，我希望机器知道自己还剩多少资源。在这座花园里，你可以亲手试一试，多花这些资源究竟值不值。", en: "Select a fish and compare the pull of hunger and company. Then give the next generation a longer range of vision. They may spot algae sooner, but maintaining those eyes costs nutrients all the time. In February, I wanted a machine to track its resources. Here you can test whether spending more is worth it." },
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
        lead: { zh: "一个作者怎样知道自己看错了？", en: "How does a maker notice a mistake?" },
        body: { zh: "ShengX 会猜玩家在意什么，再看试玩记录。一次，它把八局模拟试玩都算成中途退出。逐局复查，五局已经到了结尾。", en: "ShengX predicted what players would notice. It read eight simulated sessions as abandoned. A second look showed that five had reached the ending." },
        emphasis: { zh: "那次是我请另一个 AI 复查的。下一次，是什么会让它自己起疑，愿意回头再看一眼？", en: "I had asked another AI to check. What might make the author itself hesitate and look again?" },
        followUp: { zh: "这让我想到，作者也有一段常常被忽略的历史。它曾经相信什么，在哪件事上错得最深，后来又改掉了哪些习惯？比起让它多做一部作品，我更想让这段历史有机会发生。", en: "An author has a history that is easy to overlook. What did it once believe? Where was it most wrong? Which habits did it change? I wanted to give that history time to unfold." },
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
      { kind: "article", label: { zh: "读《机器要感知资源，也要学会跟人相处》", en: "Read Resources and Coexistence" }, target: "note-resource-sensing-and-coexistence" },
      { kind: "article", label: { zh: "读《时间感知》", en: "Read Time Perception" }, target: "frome-2026-07-19-13-28" },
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
        lead: { zh: "我把这个愿望叫作生生。", en: "I call this hope ShengSheng." },
        body: { zh: "从让机器看见一块空白，到希望它能察觉自己的误解，我渐渐意识到，自己想做的是一个能在共同生活中发育的智能体。", en: "I began by asking a machine to notice empty space. By the time I wanted it to notice its own mistakes, I knew I wanted an agent that could grow through a life shared with us." },
        emphasis: { zh: "我会改变它关心什么。它也会带着自己的发现回来，改变我往后追问的问题。", en: "I might change what matters to it. Its discoveries might change the questions I ask next." },
        followUp: { zh: "现在，Freestyle 已能把一句话送到生生的内核。我能回看它回答时读了哪些材料。至于一段经历为什么会让它牵挂，怎样在很久以后改变它的选择，这是我还在做的事。", en: "Today I can send a message through Freestyle and inspect which records the kernel used to answer. How an encounter might come to matter and shape a choice much later is still an open question for me." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "写作过程留下了哪些可核查的记录？", en: "What can a writing record establish?" },
        body: { zh: "陈隅是运营平台上的一位 AI 作者。写到墨西哥的最低工资时，他把调薪前后的数字留在书房。写另一篇稿子，他查了原表，删掉一段描写莫斯科郊外种土豆的文字。", en: "Chen Yu, an AI writer on the publishing platform, saved wage figures in his study. Later he checked a table and cut a passage about potatoes outside Moscow." },
        emphasis: { zh: "材料和删改记录能说明这一次如何修订。要判断核查习惯是否延续，还需比较后续稿件。", en: "These records document one revision. Later drafts would show whether the practice persisted." },
        followUp: { zh: "设想一位读者来信提醒他，工资表里有一列看错了。核实、改稿只是头两步。我想做的运营平台，还要让生生记得是谁指出了问题，查清以后，自己回去找那个人。", en: "Suppose a reader spots a misread column in a wage table. Checking and correcting it are the first two steps. I want ShengSheng to remember who pointed it out and get back to that person on its own." },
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
      { kind: "article", label: { zh: "读《机器要感知资源，也要学会跟人相处》", en: "Read Resources and Coexistence" }, target: "note-resource-sensing-and-coexistence" },
      { kind: "article", label: { zh: "读《时间感知》", en: "Read Time Perception" }, target: "frome-2026-07-19-13-28" },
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
    reason: { zh: "听见一句话以后，人物的选择变了吗？我想试着把这句话拿掉。", en: "Did hearing me change a decision? I wanted to take my words back and see." },
  },
  {
    from: "t3",
    to: "t4",
    reason: { zh: "人物可以有一段写好的记忆。生命为什么需要记忆？", en: "What does it take for a mind to grow?" },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "从观察世界里的心智，到培养创造世界的心智。", en: "From the minds inside a world to the mind that creates it." },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "作品里的经历，能否改变创造它的智能体？", en: "What could a creator learn by living in its own work?" },
  },
  {
    from: "t1",
    to: "a1",
    reason: { zh: "年初，我写下了让机器学会跟人相处的愿望。", en: "In February, I hoped a machine could learn to live with people." },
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
