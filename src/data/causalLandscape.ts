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

export const FEATURE = {
  title: { zh: "给机器一张自己的书桌", en: "A desk of its own" },
  opening: {
    zh: "2023 年，简永杰想把读书笔记铺在一张无限大的白板上。三年后，他给这张桌子设想了另一位使用者。它叫生生。",
    en: "In 2023, Jian Yongjie wanted an infinite board for his reading notes. Three years later, he had another occupant in mind for the desk. Its name is ShengSheng.",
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
    period: { zh: "2023 — 2026", en: "2023 – 2026" },
    title: { zh: "GridNote", en: "GridNote" },
    story: [
      {
        date: "2023-03-19",
        source: "ChatGPT",
        conversation: "创建本地无限画布应用",
        quote: { zh: "卡片可以自由拖动，松手时候才根据中心位置，判断最接近的网格，吸附过去", en: "Cards can be dragged freely. Only when I let go should the card snap to the nearest grid cell, based on where its centre is." },
        lead: { zh: "卡片该听谁的？", en: "Who moves the card?" },
        body: { zh: "2023 年 3 月 19 日下午，简永杰给 GPT 列了四个问题。第三条只有六个字，「卡片无法拖动」。", en: "On March 19, 2023, Jian sent GPT four problems. Number three read, “The card won’t move.”" },
        emphasis: { zh: "31 分钟后，他定下一个细节。手按着，卡片就跟着走。松手，才吸附到最近的格子。", en: "Half an hour later he added a rule. Follow the hand. Snap to the grid only on release." },
        followUp: { zh: "后来在 GridNote 里，小到一个字也能占一个格子。两段文字并排放好，第二天再来，位置分毫不差。可换个没在场的人坐下来，光看这张纸，很难知道昨天在比较什么。三年后，简永杰给白板找来了一位新搭档。", en: "In GridNote, even a single character could have a cell of its own. Two passages would still be side by side the next day. But someone sitting down at the desk for the first time would have to guess why they belonged together. Three years after the canvas experiment, Jian brought a new partner to the board." },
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
        lead: { zh: "白板的另一边，坐了一位 AI 老师。", en: "An AI teacher took the other side of the board." },
        body: { zh: "三年后，简永杰做了间能反复回来上课的书房。老师讲到一半，学生可以直接在白板上画个圈。圆心、半径、谁画的，都有记录。", en: "Three years later, FroMe let a student draw on the teacher’s board mid-lesson. It saved the circle’s centre, radius and author." },
        emphasis: { zh: "麻烦出在圈的意思上。学生想指出老师讲错了，老师却可能把那一段再讲一遍。", en: "A circle might mean “that’s wrong.” The teacher might simply repeat the lesson." },
        followUp: { zh: "FroMe 里的老师可以指着那一笔作答。原型先把圈选理解成请求解释，至于为什么打断，还得回到这堂课里找。把动作放回前后文，这件事在几个月后的游戏试玩里又出现了。", en: "The teacher could refer to the exact mark. The prototype read it as a request for help. Finding out why the student interrupted required the rest of the lesson. A few months later, the same problem surfaced in a playtest." },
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
        lead: { zh: "一本书，立起来就是一座摩天轮。", en: "A Ferris wheel made of pages." },
        body: { zh: "7 月 17 日，简永杰想把书页围成一圈，轮心放书里写到的东西。第二天，他只发了一行反馈。「我一上传新书就不行」", en: "On July 17 Jian wanted objects from the story inside a wheel of pages. A day later he wrote, “It breaks when I upload a new book.”" },
        emphasis: { zh: "换一本书，轮心也得跟着换。后来，读者第一次打开新书并同意授权，书轮才开始按这本书的内容搭景。", en: "RingBook now builds a new scene when a reader first opens a book and grants permission." },
        followUp: { zh: "读者的书存在本机。得到许可后，RingBook 才把选出的段落交给模型提取意象。书页也有一道难题。书有上千页，轮子却得留在屏幕里。于是转到背面的纸张会被反复利用，等它转回来，已经换上后面的文字。", en: "The book stays on the device. Readers choose whether to send selected passages for analysis. A long novel presented another problem. How do you fit thousands of pages on screen? As a page goes around the back, it is reused for text farther along." },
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
        lead: { zh: "同一天，另一个方案也有了雏形。", en: "On the very same day, a second design." },
        body: { zh: "7 月 17 日，简永杰也写下了 MuseumBook 的构想。一本书有一座分馆，一个章节有一间展厅。他甚至希望，馆里的一把椅子也能说出这本书的意思。", en: "Jian gave each book a wing and each chapter a room. He wanted even a chair to express an idea from the book." },
        emphasis: { zh: "读者忘了页码也没关系。认出一件展品，就能沿着它回到《狂人日记》的原句。", en: "In MuseumBook, recognising one exhibit can take you back to a line in A Madman’s Diary." },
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
        lead: { zh: "162 本书铺成一片地面。", en: "A floor made of 162 books." },
        body: { zh: "简永杰先向 GPT 要了一份世界文学书单。八分钟后，他追问中国古典文学。到万卷里，两份书单合在一起，排成了十八列、九行。", en: "Eight minutes after asking GPT for world literature, Jian asked for Chinese classics. In WanJuan the lists fill eighteen columns and nine rows." },
        emphasis: { zh: "顺着年代走，翻过几百年。横过来走，同一时代的书从西排到东。", en: "Walk through time, or turn and cross a single period from west to east." },
        followUp: { zh: "点一本，场景从封面上升起。合上它，邻近几本还在原处。这张地图适合闲逛，可读到《伊利亚特》，临时想对照《诗经》里的人怎样出征，仍得自己来回翻找。把书放进空间，和让空间听懂问题，隔着这段路。", en: "Select a cover and a scene rises from it. Close it and the neighbouring books stay put. The arrangement rewards wandering. To compare departures for war in the Iliad and the Book of Songs, though, readers still have to fetch both passages themselves. A library organised around that question would look quite different." },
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
        lead: { zh: "五个格子，怎么就走起来了？", en: "How do five cells walk?" },
        body: { zh: "夏天的书库里，一本书占一格。到九月，简永杰把康威的《生命游戏》收进人工生命史展览。这次，五个亮格就能拼出一架滑翔机。", en: "In July each square held a book. In September Jian included Conway’s Game of Life in his ALife exhibition. Five lit squares form a glider." },
        emphasis: { zh: "四轮过后，滑翔机沿对角线挪了一格。没有一个格子动过。它们只是在原地明灭。", en: "After four steps the glider has moved diagonally. The cells only blink on and off." },
        followUp: { zh: "一格的死活取决于它现在的状态和八个邻居。人能一眼认出滑翔机，甚至会觉得它走偏了。可在格子的规则里，根本没有目的地。要让故事里的人自己作决定，还得先弄清，他站在那里，能看见什么。", en: "Each cell’s fate depends on its state and its eight neighbours. A visitor sees a glider and might even say it has wandered off course. No destination exists in the rules. A character making a decision would also need a point of view. What can someone standing there actually see?" },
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
        body: { zh: "大梁宫墙外，你要告诉赵使，公子决意救赵。大声说，守卫也听见了，魏王更猜忌信陵君。压低声音，赵使又只能听清一半。", en: "Outside the palace you must tell Zhao’s envoy the prince will help. Speak up and the guard hears. Whisper and the envoy misses half of it." },
        emphasis: { zh: "等守卫换班再说，话能传全。代价是一天。", en: "Wait for the guard to change and the envoy gets every word. It costs a day." },
        followUp: { zh: "wode 把说话和听见分开。轮到守卫换班，他的注意力从这儿挪开，同一句话便有了另一种后果。可你回回都等换班才开口，他也不会多留一刻。要让这两个人下次见面时有所不同，还得把上一次相遇留给他们。", en: "In wode, speaking and being heard are separate events. The change of shift takes the guard’s attention away. Yet no matter how often you exploit that moment, he never lingers. For a second encounter to unfold differently, the first would have to stay with him." },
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
        lead: { zh: "要看一句劝告有没有用，先重过一遍旱季。", en: "To test a word of advice, run the drought twice." },
        body: { zh: "田伯开仓，到底是不是因为玩家劝了他？《竹子》的早期实验把旱季重跑了一遍，去掉那句劝告，竟连田伯的记忆也一起关掉了。", en: "Did persuasion open the granary? An early Zhuzi test muted the player’s advice and accidentally switched off Lord Tian’s memory too." },
        emphasis: { zh: "后来重跑，田伯带着同样的过去，面对同一座粮仓。唯一的区别，是那句话有没有影响他的判断。", en: "The revised test kept his past intact. Only the influence of that sentence changed." },
        followUp: { zh: "临淄城里，农夫禾能省粮、借粮，开仓却得找田伯。玩家的话先改变田伯的想法，等到他拿主意，灾情、性情、记忆也都要算进去。要是把记忆也抹掉，哪怕这回仓门关着，也说不清是哪件事起了作用。", en: "He the farmer can ration grain or borrow it. Only Lord Tian can open the granary. Advice influences his beliefs, but conditions, temperament and memories matter too. Erase his past and a closed gate tells you little about the power of persuasion." },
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
        lead: { zh: "鱼吃一口，池塘也跟着变了。", en: "One bite changes the pond too." },
        body: { zh: "一条鱼落了单，附近又有藻。越饿，它越顾不上找同伴。吃过几口，鱼群又有了吸引力。", en: "A hungry fish finds algae. For now, that matters more than company. A few bites later, the shoal looks attractive again." },
        emphasis: { zh: "上一顿饭的后果留在两个地方。鱼肚子里多了养分，下一条鱼能吃的藻就少了。", en: "The meal changes two things. One fish gains nutrients, the next finds less to eat." },
        followUp: { zh: "这片池塘里，有一件事比改变方向更难。鱼权衡饥饿与同伴的办法，还是老一套。假如跟着同伴总能更快找到食物，下一次饿起来，它能不能先去找鱼群？", en: "Both the fish and its surroundings bear the consequences of a meal. The original rule for weighing hunger against company survives intact. If following the shoal consistently leads to food, could a hungry fish learn to seek the shoal first?" },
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
        lead: { zh: "第一份试玩报告说，八局全都中途退出。", en: "The first report said all eight players quit." },
        body: { zh: "10 月 27 日下午，简永杰请另一个 AI 复查。逐局看完记录才发现，模拟玩家有五次是玩到结局才离开的。", en: "On October 27 Jian asked for a second look. Five of the eight simulated players had already reached the ending." },
        emphasis: { zh: "真正中途放弃的只有三局。照着第一份报告改下去，生生可能会改掉一个让人愿意玩到底的结局。", en: "Only three quit early. Acting on the first report could spoil an ending worth reaching." },
        followUp: { zh: "ShengX 写设计稿时会先猜玩家留意什么，试玩后再对照停留和点击。要靠这些记录改进下一部作品，机器得先弄清自己究竟看见了什么。就像书房白板上那个圈，手势记得再准，意思也可能猜反了。", en: "ShengX made predictions about a player’s attention while drafting a world and compared them with clicks and pauses afterwards. As with the circle on the classroom board, an accurate record of a gesture could still lead to a mistaken reading of it." },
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
        lead: { zh: "桌子终于有了另一位使用者。", en: "A second occupant at the desk." },
        body: { zh: "简永杰把他想造的机器心智叫作生生。内核挑选此刻要读的记录，生生借 Freestyle 布置桌面。他还想让它自己造个运营平台，主动走进人群。", en: "ShengSheng can recall events and rearrange its Freestyle desk. Jian wants it to build a place to meet people, too." },
        emphasis: { zh: "当年，简永杰想让卡片跟着自己的手走。如今，他希望生生也能用上自己造的工具，住进自己创造的环境。", en: "Once, Jian wanted a card to follow his hand. Now he wants ShengSheng to use its own tools and live in a world it made." },
        followUp: { zh: "陈隅的《最后一盏灯》已经能玩。守夜人把光束收窄，幽灵船退得快，灯油也烧得快。生生还不能自己进去值夜。设想中，它也会耗光灯油，第二晚替自己装一盏余量警示灯。人再来接班，那盏灯还在。昨天的作品，就这样成了今天用得上的工具，也是它生活的地方。", en: "Chen Yu’s The Last Lamp is playable. Focusing the beam repels ghost ships faster and burns oil. ShengSheng can’t take the night shift yet. Imagine it running out of oil, then fitting a low-oil light on its second watch. The next human keeper would inherit that light. Yesterday’s work would have become both a tool and a place to live." },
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
    reason: { zh: "从一个人摆卡片，到两个人共用一块白板。", en: "From a private canvas to a shared board." },
  },
  {
    from: "t2",
    to: "e2",
    reason: { zh: "白板上能指给老师看的那一行，到了书轮上有了位置。", en: "A line you could point to in class gets a place on a wheel." },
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
    reason: { zh: "一季旱灾改变一个人的决定。一口藻改变一条鱼的去向。", en: "A season of drought and a bite of algae both change decisions." },
  },
  {
    from: "t4",
    to: "e4",
    reason: { zh: "鱼为什么离群，玩家为什么离场，都得往回看。", en: "Why did a fish leave the shoal or a player leave a game? Rewind to find out." },
  },
  {
    from: "e4",
    to: "a1",
    reason: { zh: "一次误判要怎样改变机器下一次的做法？", en: "How can a bad prediction change what the machine does next?" },
  },
  {
    from: "t1",
    to: "a1",
    reason: { zh: "再回到那张桌子，看看谁在用它。", en: "Return to the desk to see who uses it now." },
  },
  {
    from: "t2",
    to: "a1",
    reason: { zh: "从共用一间书房，到让生生自己布置下一间。", en: "From sharing a study to letting ShengSheng furnish the next one." },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
