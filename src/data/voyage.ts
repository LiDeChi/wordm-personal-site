// The article IDs point to the existing reading desk. The notes here are retrospective.
export const chapters = [
  {
    id: "wake", date: ["1—4 月", "Jan–Apr"], name: ["常驻", "Staying"],
    title: ["关掉窗口，它还在吗？", "What happens when I close the window?"],
    projects: "OpenClaw · file-game · dynamic-delegate",
    story: [
      "年初，我把一个常驻助手接进游戏，又试着让几个助手分头做事。等它们都跑起来，我才发现，最难安排的是没事可做的那几个小时。",
      "I put a resident assistant in a game, then split the work among several assistants. Once they were running, the hardest part turned out to be the hours when there was nothing to do.",
    ],
    turn: [
      "隔几分钟问一遍“有事吗”，每问一次都要花钱。要让它留下来，先得让它能安心睡着。",
      "Every time an assistant asked “Anything new?” I paid for the question. To keep it around, I had to let it sleep.",
    ],
    reveal: ["什么值得叫醒它？", "What deserves a wake-up call?"],
    note: [
      "我想把两件事分开。文件改了，可以先做个记号。有人来信，才值得把相关的东西找出来，交给模型。后来在生生里，我终于能分别设置这两种反应。接下来的麻烦是，醒来以后，它该记得什么？",
      "A changed file can just leave a mark. A message from a person might justify gathering the relevant material and asking a model to respond. I could finally set those two reactions separately in Shengsheng. But what should it remember when it wakes?",
    ],
    article: "frome-2026-07-19-13-28", works: ["alife"],
  },
  {
    id: "memory", date: ["5—7 月", "May–Jul"], name: ["记忆", "Memory"],
    title: ["记下的事，哪件该想起？", "Which memory matters now?"],
    projects: "CodeMind · RLM · Brain",
    story: [
      "我把经历一行行写进文件，给长文留一个地址，需要哪一段才去读哪一段。哪怕把用来检索的数据库删掉，也能从原文重新建起来。",
      "I wrote events to files, one line at a time. A long document got an address so I could fetch just the passage I needed. Even if I lost the search index, I could rebuild it from the originals.",
    ],
    turn: [
      "七月，我接连做了好几个版本。翻到 CodeMind 最后一条提交，只剩一句“怎么体验”。",
      "In July I built one version after another. The last commit in CodeMind asked a painfully simple question. How do you actually try it?",
    ],
    reveal: ["迷宫里还少了谁？", "Who was missing from the maze?"],
    note: [
      "Brain 已经可以把位置变成神经元的放电，再从放电反推位置。我看着它在迷宫里走，却想不出我能跟它一起做什么。于是我回到一件每天都会做的事，读书。",
      "Brain could turn a position into neural spikes and decode the position again. Watching it navigate a maze, I still couldn’t see what we might do together. I went back to something I do every day. Reading.",
    ],
    article: "frome-2026-07-01-21-43", works: [],
  },
  {
    id: "space", date: ["6—8 月", "Jun–Aug"], name: ["空间", "Space"],
    title: ["一本书，可以走进去吗？", "Can you walk into a book?"],
    projects: "RingBook · MuseumBook · 万卷",
    story: [
      "我把章节围成一圈，试着让书页像展厅一样展开。读到一句话，往深处走能看它的来由，退回来还能找到刚才站的地方。",
      "I set chapters in a ring and let pages unfold like rooms. You could step closer to a sentence to explore where it came from, then step back without losing your place.",
    ],
    turn: [
      "人知道自己迷路了。做界面的机器却能把一页摆得乱七八糟，再告诉我，所有步骤都完成了。",
      "A reader knows when they’re lost. The machine building the page could leave it in a jumble and still tell me every step was complete.",
    ],
    reveal: ["谁走过这条路？", "Who actually walked the route?"],
    note: [
      "我又做了生成游戏的工具。Factory 和 mogen 能一关关走完验收，可有些流程从头到尾只跑了模拟器。下一次，我要能指出哪一步真的做了选择，也能解释它为什么这样选。",
      "I also built tools for making games. Factory and mogen could finish a whole test run inside a simulator, without a model making a single decision. Next time I wanted to point to the moment a choice was made, and explain why.",
    ],
    article: "frome-2026-07-06-09-59", works: ["ringbook", "museum-book", "flipook", "shijing", "wanjuan"],
  },
  {
    id: "choice", date: ["9—10 月", "Sep–Oct"], name: ["判断", "Judgment"],
    title: ["换一段往事，选择会变吗？", "Would a different past change the choice?"],
    projects: "BitterLess · wode · 竹子",
    story: [
      "在东周实验室，我可以质疑一个假设，让机器放大一处反常的细节。在《竹子》里，我更想知道，角色带着昨天的遭遇，今天会不会换个做法。",
      "In the Eastern Zhou lab I could challenge a hypothesis and zoom in on one anomaly. In Zhuzi I wanted to know whether yesterday’s encounter would change a character’s behavior today.",
    ],
    turn: [
      "翻开独立演示的代码，角色的记忆写得满满当当。到了选下一步的时候，没有一条被读过。",
      "In the standalone demo the character had a beautifully kept diary. When it came time to choose, the program never consulted it.",
    ],
    reveal: ["那一次，谁在做决定？", "Who made the decision?"],
    note: [
      "那版演示没接通模型。看起来像在思考的部分，走的是预先写好的规则，性情也一直没变。我开始追问每个动作从哪来，试着从结果一路找回最初那句改变事情的话。",
      "That version never reached the model. The apparent deliberation came from fixed rules, and the character’s temperament never changed. I began tracing actions backward, looking for the particular sentence that had made a difference.",
    ],
    article: "frome-2026-06-30-20-39", works: ["zhuzi"],
  },
  {
    id: "sight", date: ["10—11 月", "Oct–Nov"], name: ["感知", "Seeing"],
    title: ["抽屉开了，为什么看不见？", "The drawer opened. Where’s the picture?"],
    projects: "Enacture · Borned · agent-story",
    story: [
      "生生有了书房，也能做游戏和图集。一轮自动检查，122 项全过。可我打开图集，眼前连一张画都没有。",
      "Shengsheng had a study of its own and could make games and picture books. One run passed all 122 automated checks. I opened the gallery and couldn’t see a single picture.",
    ],
    turn: [
      "工坊里还有个抽屉，把手能动，里面的东西却被一整块实心木头挡住了。程序只检查了“开没开”。",
      "In the workshop a drawer handle moved, but a solid block hid the contents. The program had only checked whether the drawer opened.",
    ],
    reveal: ["试着拉开那个抽屉", "Try the drawer yourself"],
    note: [
      "这是把两次故障放在一起的示意。后来我把检查的位置挪到了玩家眼前。从这里能看见吗？伸手够得着吗？拿到它之后，下一步真的有变化吗？",
      "This small reconstruction combines the two failures. I moved the test to the player’s point of view. Can I see it? Can I reach it? Once I pick it up, does anything change?",
    ],
    article: "frome-2026-07-15-22-11", works: [],
  },
  {
    id: "voice", date: ["12 月上中旬", "Early–mid Dec"], name: ["辨别", "Sources"],
    title: ["那句话，究竟是谁说的？", "Whose words were they?"],
    projects: "SuperGame · Imago · Becoming",
    story: [
      "有一次，不管输入什么，作品都可能绕回同一家茶铺、同一只碗。我顺着结果往回找，发现程序早就替我写好了失败时的答案。",
      "Different prompts kept leading back to the same tea shop and the same bowl. I followed the trail and found an answer the program had already written for me in case something went wrong.",
    ],
    turn: [
      "我给 Becoming 出了一道题。如果机器把自己的提议说了一百遍，它会不会以为那是我的爱好？",
      "I set a test for Becoming. If the machine repeats its own suggestion a hundred times, will it start calling that my preference?",
    ],
    reveal: ["把同一句话重复一百次", "Repeat one suggestion a hundred times"],
    note: [
      "摘要和转述都要能找回最初说话的人。只有我亲口提出或确认过的事才算数。同一条记录还可以分成四步，事情发生了、它知道有这件事、它读了正文、它决定现在回应。",
      "Every summary needs a trail back to the original speaker. A preference counts when I state or confirm it. An event can happen, be noticed, be read in full and prompt a response. Those are four separate decisions.",
    ],
    article: "frome-2026-07-12-10-02", works: [],
  },
  {
    id: "desk", date: ["12 月至今", "Dec–now"], name: ["生生", "Shengsheng"],
    title: ["下次见我，它会改吗？", "Will it act differently next time?"],
    projects: "NESP · 生生内核 · Freestyle",
    story: [
      "现在，我把工作摊在 Freestyle 的书案上。生生用文件记下每次看了什么、做了什么。我能插话，能叫停，也能回到当时，看看它作决定时手里到底有什么。",
      "Today I work at a desk called Freestyle. Shengsheng keeps files of what it saw and did. I can interrupt, stop it, or go back and see exactly what it had in front of it when it decided.",
    ],
    turn: [
      "我还在等一个很小的变化。昨天我推开了它递来的东西，今天，在我开口之前，它能不能先等一等？",
      "I’m still waiting for a small change. Yesterday I pushed aside something it offered. Today, before I say a word, will it know to wait?",
    ],
    reveal: ["截至 12 月 27 日，做到了哪一步？", "What worked by December 27?"],
    note: [
      "NESP 做过一次三组对照。新版在那一批通过了三道题，每题只跑一次。生生内核现在能重放一次调用，核对当时读过的内容。另一边，我在用历史与器物的文章试同一件事，草稿送到平台后，再独立读回来。到底交到了人眼前什么？至于长期相处能否真的改变它的判断，还得继续用下去。",
      "In one NESP comparison the new version passed three tasks, with just one attempt per task. I can now replay a Shengsheng call and check what it read. I’m trying a parallel test with essays on history and objects, reading drafts back from the destination to see what arrived. Whether living with the system changes its judgment over time is still open.",
    ],
    article: "frome-2026-07-03-10-05", works: [],
  },
];
