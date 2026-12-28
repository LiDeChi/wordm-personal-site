import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type CausalNodeId =
  | "t1"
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
  period: LocalizedText;
  title: LocalizedText;
  story: ProjectPassage[];
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export const FEATURE = {
  title: { zh: "最后，是它自己走进来", en: "Then the machine steps inside" },
  opening: {
    zh: "2026 年初，简永杰开始琢磨一台机器该怎样生活。他做了笔记软件、博物馆和游戏。到了秋天，他在琢磨一条鱼为什么离群。",
    en: "In early 2026, Jian Yongjie wondered how a machine might live. By autumn he was asking why a fish left its shoal.",
  },
  roles: [
    {
      name: { zh: "内核", en: "The kernel" },
      purpose: {
        zh: "一条消息进来，生生得决定该关注什么，调出哪些经历，组织好上下文，再选用手边的能力。结果出来以后，它还得据此调整下一次的做法。",
        en: "When a message arrives, ShengSheng must decide what matters, assemble context from past experiences and choose which abilities to use. The result should guide its next decision.",
      },
    },
    {
      name: { zh: "Freestyle", en: "Freestyle" },
      purpose: {
        zh: "这是简永杰为生生设计的一个壳。生生借它感知人的需要，动手改界面。他还希望生生在这里创造作者，给他们造出生活和工作的地方，让他们把经历拍成电影、谱成曲子、做成游戏。",
        en: "This is a place where ShengSheng can sense what someone needs and change the interface. Jian also wants it to create authors, build places for them to live and work, and let their experiences shape films, music and games.",
      },
    },
    {
      name: { zh: "运营平台", en: "The community platform" },
      purpose: {
        zh: "另一个壳通向人群。发作品能让人认识生生。简永杰更想看到它主动去认识别人，记得上次聊到了哪儿，再带着新发现回来。连这座平台，他也希望有一天由生生自己搭建。",
        en: "Publishing is one way for people to discover ShengSheng. Jian wants it to reach out on its own, remember an earlier conversation and return with a discovery. Eventually it might even build this platform itself.",
      },
    },
  ],
};

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  {
    id: "t1",
    eraIndex: 0,
    period: { zh: "2026 年初", en: "Early 2026" },
    title: { zh: "GridNote", en: "GridNote" },
    story: [
      {
        date: "2026-02-26",
        source: "article",
        conversation: "自进化的龙虾",
        quote: { zh: "它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式", en: "It should sense that it is a machine, know how it differs from humans and find ways to live with them." },
        lead: { zh: "机器该知道自己是一台机器。", en: "A machine should know it’s a machine." },
        body: { zh: "2 月，简永杰写下几条设想。它得知道自己还剩多少算力，能回看自己的全部经历，还得学会跟人相处。", en: "In February, Jian wanted it to track its resources, revisit its past and learn to live with people." },
        emphasis: { zh: "在 GridNote 里，他把两段话并排放好。怎样才能让机器看出他在比较什么，自己把第三段也挪过来？", en: "In GridNote he put two passages side by side. Could it see why and bring over a third?" },
        followUp: { zh: "GridNote 把纸划成格子，小到一个字也能占一格。明天再打开，两段话还在原处。至于为什么把它们放在一起，只有摆下它们的人知道。5 月，简永杰向 GPT 描述了一间有打印机、收音机和白板的房间。他想让机器也能自己拿起笔来。", en: "GridNote gave even a single character a place on the grid. Reopen the note tomorrow and the passages would still be neighbours. Only the reader knew why. In May, Jian described a room to GPT with a printer, a radio and a whiteboard. He wanted the machine to pick up the pen on its own." },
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
    id: "t2",
    eraIndex: 1,
    period: { zh: "2026.06", en: "Jun 2026" },
    title: { zh: "FroMe", en: "FroMe" },
    story: [
      {
        date: "2026-06-02",
        source: "ChatGPT",
        conversation: "空间化Agent架构设计",
        quote: { zh: "人也可以交互，最起码可以打断，提出问题，在Agent操作的白板上加入自己的操作，Agent也能感知到，也能做出反应，随它选择，比如它可能评论我的操作，也可能打断我的操作，提出它的想法。", en: "People can interact too. At the very least I can interrupt, ask a question and add my own marks to the board the agent is using. It can notice and respond as it chooses. It might comment on my actions, or interrupt me with an idea of its own." },
        lead: { zh: "这回，两边都能动笔。", en: "Now both could write." },
        body: { zh: "6 月，在 FroMe 的书房里，AI 老师讲到一半，学生可以在白板上画个圈，打断它。老师看得见这一笔，能指着它接着讲。", en: "In June, a student could interrupt an AI teacher in FroMe by circling a phrase. The teacher could point to the mark and explain." },
        emphasis: { zh: "可学生画圈，也许是想说「老师，你讲错了」。", en: "But the student might have meant, “You’ve got that wrong.”" },
        followUp: { zh: "原型把圈选当成了请求解释。要弄明白学生那一笔，得知道两人刚刚说过什么。简永杰还想让机器根据它读过的材料，自己搭出下一间屋子。6 月 10 日，他在《空间会生长》里写道，「先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。」", en: "The prototype took a circle as a request for help. Its meaning depended on what the two had just said. Jian also wanted the machine to build the next room from what it read. On June 10 he wrote, “First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.”" },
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
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "RingBook", en: "RingBook" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: "RingBook",
        quote: { zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。", en: "Reading feels like turning a Ferris wheel. Behind the pages, in the middle of the wheel, are objects generated from the book." },
        lead: { zh: "给机器一本书，它能搭出什么？", en: "What could it build from a book?" },
        body: { zh: "7 月 17 日，简永杰想把书页围成一座摩天轮，轮心放书里写到的东西。第二天，他发来一句反馈，「我一上传新书就不行」。", en: "On July 17, Jian pictured a Ferris wheel of pages with objects from the story at its centre. A day later he wrote, “It breaks when I upload a new book.”" },
        emphasis: { zh: "换一本书，布景也得重做。这一次，搭景的材料就藏在读者刚上传的文字里。", en: "Each new book needed its own scenery. The text itself would supply it." },
        followUp: { zh: "电子书留在本机。读者同意后，RingBook 才把选出的段落交给模型，从中提取意象，给这本书搭景。转动书轮，读者能从文字看到物件。要是先认出了物件，还能沿原路找到那句话吗？", en: "The book stays on the device. With permission, RingBook sends selected passages to a model to pick out images for the scene. A reader could go from words to objects. Could they also make the journey in reverse?" },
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
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "MuseumBook", en: "MuseumBook" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: "MuseumBook",
        quote: { zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。", en: "The content is in the space as well as on the walls. Even a seat can express the book’s ideas. The museum is the library, and each book is an exhibition in a different wing." },
        lead: { zh: "一把椅子也能讲书。", en: "Even a chair could tell the story." },
        body: { zh: "同一天，简永杰画出了另一种书库的轮廓。一本书一座分馆，一章一间展厅。他希望连椅子的样子都能让人读出书里的意思。", en: "That same day, Jian imagined a wing for each book and a room for each chapter. Even the furniture would say something about the book." },
        emphasis: { zh: "读《狂人日记》忘了页码，认出一件展品，就能找到它对应的原句。", en: "Forget the page number in A Madman’s Diary and a familiar exhibit can take you back to the line." },
        followUp: { zh: "展品和段落之间留着一条路。可书一多，连分馆也得找。六天后，他又要了一张总览图，希望一眼看到每本书在馆里的位置。在另一座书库里，这张图干脆铺到了脚下。", en: "The link from object to text solved one navigation problem. Six days later Jian asked for a floor plan so readers could find a whole book among the wings. In another library, the map would become the floor itself." },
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
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "万卷", en: "WanJuan" },
    story: [
      {
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: "空间化AI阅读App",
        quote: { zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理", en: "I want an interface for a library. It should feel three-dimensional and still be easy to manage with lots of books." },
        lead: { zh: "162 本书铺成了一张地图。", en: "A map made of 162 books." },
        body: { zh: "在万卷里，顺着年代走，几步就跨过几百年。横过来走，同一时代的书从西排到东。点一本，书里的场景就从封面上升起来。", en: "Walk through centuries, or turn and cross a single era from west to east. Tap a cover and a scene rises from it." },
        emphasis: { zh: "到这里，读者已经能走进书里的世界。替读者造出这个世界的机器，还在外面。", en: "Readers could step into the world of a book. The machine that built it stayed outside." },
        followUp: { zh: "简永杰先向 GPT 要了一份世界文学书单。八分钟后，他又问起中国古典文学。两份书单在万卷里排成十八列、九行。读者合上书，回到熟悉的位置。要是读者离开以后，书里的人还会接着过日子呢？", en: "Eight minutes after asking GPT for a list of world literature, Jian asked for Chinese classics. In WanJuan the lists filled eighteen columns and nine rows. Close a book and you return to the same spot. What might the people inside it do once you leave?" },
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
    period: { zh: "2026.09", en: "Sep 2026" },
    title: { zh: "人工生命史", en: "ALife History" },
    story: [
      {
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: "人工生命更新频率研究",
        quote: { zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能", en: "If each position in a cellular automaton can only be 0 or 1, is that too simple for higher intelligence to emerge?" },
        lead: { zh: "人走了，世界还会自己动吗？", en: "Can a world run without us?" },
        body: { zh: "9 月，简永杰把康威的《生命游戏》收进展览。五个亮格拼成一架滑翔机。四轮过后，它沿对角线挪了一格。", en: "In September, Jian exhibited Conway’s Game of Life. Five lit cells form a glider. Four ticks later, it has moved one square diagonally." },
        emphasis: { zh: "每个格子只管看八个邻居，决定自己下一刻亮不亮。滑翔机在飞，却没有一个格子知道它要去哪儿。", en: "Each cell responds to eight neighbours. The glider seems to fly, yet no cell has a destination." },
        followUp: { zh: "没有一个格子挪过位置。人眼把一连串明灭认成了飞行。同样是靠身边的消息行动，换成大梁城里一个守卫，事情就难了。宫墙外有人压低了声音，他究竟听到了几个字？", en: "Every cell stays put. We see flight in a sequence of flickers. Give a palace guard in Daliang the same constraint of acting on local information and a question arises. How much of a whispered conversation can he hear?" },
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
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "wode", en: "wode" },
    story: [
      {
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: "东周实验室架构设计",
        quote: { zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。", en: "The key, I think, is to model people as simply as possible, then let each person draw some inferences from the world they can see, including what they know of others and the writings available to them." },
        lead: { zh: "一句话有两个听众。", en: "One message, two listeners." },
        body: { zh: "大梁宫墙外，你要告诉赵使，公子决意救赵。大声说，守卫也听见了，魏王更猜忌信陵君。压低声音，赵使又只能听清一半。", en: "Tell Zhao’s envoy the prince will help. Speak up and a guard hears. Whisper and the envoy misses half." },
        emphasis: { zh: "等守卫换班，花一天就能把话传全。可你回回挑这个时候开口，守卫也学不会多留一会儿。", en: "Wait a day for the shift change. It works every time. The guard never learns to linger." },
        followUp: { zh: "wode 把说话和听见分开。换班时守卫的注意力挪开了，同一句话便有了另一种后果。要是他记得上回换班时有人交头接耳呢？《竹子》里的另一场实验，恰好要分清，一个人拿主意时，眼前这句话和从前的经历各起了多大作用。", en: "In wode, speaking and hearing are separate events. The change of shift draws the guard’s attention away. What if he remembered the whispering last time? A different experiment would have to separate the effect of a new remark from the weight of a person’s past." },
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
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "竹子", en: "Zhuzi" },
    story: [
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "导演维护世界的动力学，世界构造，角色构造，角色可以提出新想法，世界会回应。", en: "The director maintains how the world works, how it’s built and how the characters are made. Characters can propose new ideas and the world will respond." },
        lead: { zh: "田伯为什么开了粮仓？", en: "Why did Lord Tian open the granary?" },
        body: { zh: "为了弄清玩家的劝告有没有用，《竹子》把旱季重跑了一遍。去掉那句劝告时，竟连田伯的记忆也一起关掉了。", en: "To test the player’s advice, the team ran the drought twice. Switching off the advice accidentally erased Lord Tian’s memories too." },
        emphasis: { zh: "这么一来，哪怕第二回仓门关着，也说不清是因为田伯少听了一句话，还是忘了过去的事。", en: "If the gate stayed shut, was it the missing sentence or a lifetime of lost memories?" },
        followUp: { zh: "后来重跑，田伯带着同样的过去，面对同一座粮仓。玩家的话能不能影响他，成了唯一的区别。灾情、性情、记忆都能左右他的决定。换到一条鱼身上，改变它下一步行动的，可能只是刚吃下去的一口藻。", en: "Later runs gave Lord Tian the same past and the same granary. Only the influence of the advice varied. The drought, his temperament and his memories all mattered. For a fish, the deciding factor might be a mouthful of algae." },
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
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "子非鱼", en: "Zifeiyu" },
    story: [
      {
        date: "2026-09-14",
        source: "ChatGPT",
        conversation: "心智与环境控制",
        quote: { zh: "人行动的本质是指挥身体去行动。人要管理他的内环境去和外环境交互。", en: "To act is to direct the body to act. A person has to manage their internal environment to interact with the world outside." },
        lead: { zh: "那条鱼为什么离群？", en: "Why did the fish leave its shoal?" },
        body: { zh: "它饿了，附近又有藻。吃上几口，它便掉头去找同伴。鱼肚子里多了养分，池塘里留给下一条鱼的藻也少了。", en: "Hungry, it swam to the algae. A few bites and it turned back, leaving less food for the next fish." },
        emphasis: { zh: "变的是饥饱，没变的是它拿主意的办法。假如跟着同伴总能找到吃的，下回饿了，它会先去找同伴吗？", en: "Its rule never changed. If the shoal always found food, could it learn to follow first?" },
        followUp: { zh: "在这个池塘里，饥饿和同伴各有多大的吸引力，早已写进了规则。鱼吃过一顿，往哪儿游会变。要靠一次次觅食改掉这条规则，鱼还做不到。那台替它写规则的机器呢？", en: "In this pond, the pull of hunger and the pull of company were set in advance. A meal could change the fish’s course. A lifetime of meals couldn’t change how it weighed those choices. Could the machine writing the rules learn from experience?" },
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
    period: { zh: "2026.10 — 11", en: "Oct – Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    story: [
      {
        date: "2026-10-27",
        source: "ChatGPT",
        conversation: "游戏设计理论资料",
        quote: { zh: "自动化生成游戏Automated Game Design（AGD）的问题在于只对交互中的人建模，而没有对他的历史，他的心智建模。", en: "The problem with Automated Game Design (AGD) is that it only models the person in the interaction, leaving out their history and their mind." },
        lead: { zh: "轮到做游戏的机器犯错了。", en: "Then the game maker got it wrong." },
        body: { zh: "ShengX 的第一份试玩报告说，模拟玩家八局全都中途退出。简永杰请另一个 AI 逐局复查。五局已经玩到了结尾。", en: "ShengX reported eight early exits. A second AI checked the logs. Five simulated runs had reached the end." },
        emphasis: { zh: "又是白板上那个圈。机器看见了玩家离开，却把「玩完了」读成了「不想玩了」。", en: "Like the circle on the board, an exit was easy to misread. “Finished” became “gave up.”" },
        followUp: { zh: "ShengX 先猜玩家会留意什么，试玩后再拿点击和停留记录来对照。10 月 27 日这次复查，靠的是简永杰追问了一遍。下一次，机器会自己去查吗？除了翻记录，它能不能亲自玩一局，再去问问和它一起玩的人？", en: "ShengX predicted what players would notice, then checked clicks and pauses against those predictions. On October 27 it took a question from Jian to catch the mistake. Would the machine check on its own next time? Could it play a round itself and ask the people who played alongside it?" },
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
    period: { zh: "2026.11 — 至今", en: "Nov 2026 – now" },
    title: { zh: "生生", en: "ShengSheng" },
    story: [
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "用户的交互首先影响世界，而交互数据沉淀给导演、导师，去设计下一个世界。", en: "The user’s actions change the world first. The director and mentor then draw on the record of those interactions to design the next world." },
        lead: { zh: "最后，是它自己走进来。", en: "Then the machine steps inside." },
        body: { zh: "简永杰把他想造的机器心智叫作生生。设想一下，生生走进自己创造的世界，在《最后一盏灯》里守夜，耗尽了灯油。", en: "Jian calls this mind ShengSheng. Imagine it standing watch in a world it made, The Last Lamp, and running out of oil." },
        emphasis: { zh: "第二晚，它给自己装了盏警示灯。等人来接班，那盏灯还在。", en: "The next night it builds a low-oil warning light. When a human takes over, the light is still there." },
        followUp: { zh: "陈隅的《最后一盏灯》已经能玩。光束收得越窄，幽灵船退得越快，灯油也烧得越快。生生还不能自己进去值夜。那条饿了就离群的鱼，只能照着原来的规矩游。简永杰希望生生能从守夜的经历里学会改造自己的环境，还能主动去找接班的人，问问那盏灯好不好用。年初写下的「跟人类相处」，在这里有了一件具体的事可做。", en: "Chen Yu’s game is playable today. Narrow the beam and ghost ships retreat faster, but the lamp burns through oil. ShengSheng can’t yet stand watch. The hungry fish could only follow its old rule. Jian hopes ShengSheng could learn from a night on duty, change the place it lives in, then seek out the next keeper to ask how the light worked. His February ambition to live with people would have a very specific starting point." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: "产品世界呈现设计",
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "一位作者的书房会留下什么？", en: "What does a writer’s study remember?" },
        body: { zh: "陈隅是项目里的一位 AI 作者。写到墨西哥的最低工资时，他把调薪前后的数字留在书房。写另一篇稿子，他查了原表，删掉一段描写莫斯科郊外种土豆的文字。", en: "Chen Yu, an AI author, saved wage figures in his study. Later he checked a table and cut a passage about potatoes outside Moscow." },
        emphasis: { zh: "稿子改过，书房也变了。还缺的是读者留在这里的那部分经历。", en: "The study changed with each draft. What trace would a reader leave?" },
        followUp: { zh: "设想一位读者来信提醒他，工资表里有一列看错了。核实、改稿只是头两步。简永杰想做的运营平台，还要让生生记得是谁指出了问题，查清以后，自己回去找那个人。", en: "Suppose a reader spots a misread column in a wage table. Checking and correcting it are the first two steps. Jian wants ShengSheng to remember who pointed it out and get back to that person on its own." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: "Agent系统收敛机制",
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "一句纠正能跟着生生走多远？", en: "How far can a correction travel?" },
        body: { zh: "一条消息从 Freestyle 桌面送到内核，唤醒生生。内核从旧记录里挑出几段，连同这句话交给模型。回答回到桌面，旁边的面板能查到这一次究竟读了什么。", en: "A message wakes the kernel. It selects old records to send with the message. Freestyle shows the reply and which records went in." },
        emphasis: { zh: "存下来的话，未必赶得上下一次决定。", en: "A saved line can still miss the next decision." },
        followUp: { zh: "如果有人指出生生把估算当成了事实，这条纠正很快就会落到最近几条消息之外。等生生换一间书房，写到另一个数字，能不能主动去找原表？那才看得出这次谈话有没有改变它的做法。", en: "If someone catches ShengSheng passing off an estimate as fact, the correction soon falls outside recent history. Working with different figures in a different study, would it go back to the source table first? That would show a change in practice." },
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
];

export interface CausalEdge {
  from: CausalNodeId;
  to: CausalNodeId;
  reason: LocalizedText;
}

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  {
    from: "t1",
    to: "t2",
    reason: { zh: "从一个人排笔记，到人和机器共用一块白板。", en: "From a private canvas to a shared board." },
  },
  {
    from: "t2",
    to: "e2",
    reason: { zh: "从一块共用的白板，到让机器按书中所写搭出场景。", en: "From a shared board to a scene built from a book." },
  },
  {
    from: "e2",
    to: "museum",
    reason: { zh: "同一天的另一份设计，把整本书变成展览。", en: "Another design that day turned a book into an exhibition." },
  },
  {
    from: "museum",
    to: "wanjuan",
    reason: { zh: "分馆多到需要地图时，书本身成了地图。", en: "When libraries grew big enough to need a map, books became the map." },
  },
  {
    from: "wanjuan",
    to: "e3",
    reason: { zh: "书上的世界可以走进去。格子里的世界还会自己动。", en: "Moving from a world you can explore to one that moves by itself." },
  },
  {
    from: "e3",
    to: "wode",
    reason: { zh: "一个格子能看到八个邻居。隔着一道宫墙，人能听见什么？", en: "A cell has eight neighbours. What reaches a listener behind a palace wall?" },
  },
  {
    from: "wode",
    to: "t3",
    reason: { zh: "话传到以后，又怎么知道对方听进去了？", en: "Once a message arrives, how do you know it made a difference?" },
  },
  {
    from: "t3",
    to: "t4",
    reason: { zh: "田伯带着过去作决定，鱼还得听肚子的。", en: "Lord Tian has a past to reckon with. A fish has an empty stomach." },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "鱼改不了觅食的办法，写规则的机器能从试玩里学到什么？", en: "Can a game maker learn from play when the fish can’t learn from a meal?" },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "除了看试玩报告，造出游戏的机器能亲自玩一局吗？", en: "Could the machine that built the game play a round itself?" },
  },
  {
    from: "t1",
    to: "a1",
    reason: { zh: "年初想让机器学会跟人相处。现在，它能和谁一起守夜？", en: "What would living with people mean for a machine sharing the night watch?" },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "6 月写下的那句「最后是它自己走进来」，在游戏里会怎样发生？", en: "What would it mean for the machine to step into a game of its own?" },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
