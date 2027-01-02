import type { CausalNodeId, LocalizedText } from "./causalLandscape";

export type QuoteThemeId =
  | "all"
  | "coexistence"
  | "surface-body"
  | "perspective"
  | "development"
  | "works"
  | "method";

export interface QuoteTheme {
  id: QuoteThemeId;
  label: LocalizedText;
}

export interface VerbatimQuote {
  id: string;
  theme: Exclude<QuoteThemeId, "all">;
  date: string;
  source: LocalizedText;
  text: LocalizedText;
  note: LocalizedText;
  workId?: CausalNodeId;
  articleId?: string;
  articleLabel?: LocalizedText;
}

export interface LineageStage {
  id: string;
  index: string;
  period: LocalizedText;
  title: LocalizedText;
  problem: LocalizedText;
  built: LocalizedText;
  turningPoint: LocalizedText;
  works: readonly CausalNodeId[];
  companions: readonly string[];
  articleId?: string;
  articleLabel?: LocalizedText;
}

export interface ConvergenceHop {
  id: string;
  period: LocalizedText;
  name: LocalizedText;
  scale: LocalizedText;
  problem: LocalizedText;
  built: LocalizedText;
  lesson: LocalizedText;
}

export interface SystemicLesson {
  index: string;
  title: LocalizedText;
  evidence: LocalizedText;
  rule: LocalizedText;
}

export const QUOTE_THEMES: readonly QuoteTheme[] = [
  { id: "all", label: { zh: "全部原话", en: "All" } },
  { id: "coexistence", label: { zh: "人机共处与审美", en: "Coexistence & Taste" } },
  { id: "surface-body", label: { zh: "纸面与文件即身体", en: "Surface & File-as-Body" } },
  { id: "perspective", label: { zh: "视角、因果与体验", en: "Perspective & Experience" } },
  { id: "development", label: { zh: "发育与 44 条原则", en: "Development & Charter" } },
  { id: "works", label: { zh: "异质作者与作品", en: "Authors & Works" } },
  { id: "method", label: { zh: "评测与反自欺", en: "Method & Honesty" } },
];

export const SELECTED_QUOTES: readonly VerbatimQuote[] = [
  // 01 Coexistence & Aesthetics
  {
    id: "q-lobster",
    theme: "coexistence",
    date: "2026.02.26",
    source: { zh: "《自进化的龙虾》", en: "The Self-Evolving Lobster" },
    text: {
      zh: "时刻感知本机的运行资源，预测未来的资源消耗……它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式。",
      en: "Sense the host machine’s live resources and anticipate future cost—it should know it is a machine, know how it differs from humans, and actively search for how to live alongside us.",
    },
    note: {
      zh: "把算力、资源边界与「异质共存」确立为贯穿全年的主命题。",
      en: "Anchored compute awareness and heterogeneous coexistence as the year’s central thesis.",
    },
    articleId: "substack-post-self-evolving-lobster",
    articleLabel: { zh: "《自进化的龙虾》", en: "The Self-Evolving Lobster" },
  },
  {
    id: "q-synchronic",
    theme: "coexistence",
    date: "2026 春",
    source: { zh: "共时 Agent 笔记", en: "Synchronic Agent notes" },
    text: {
      zh: "它不是单纯说 Agent 知道现在几点，而是表达它和人类处在同一条时间流里，正在一起经历、等待、推进、回忆。只是一个要创造感受的 Agent，而不是做任务的 Agent。",
      en: "Not merely an agent that knows what time it is, but one sharing the same stream of time—experiencing, waiting, advancing, and remembering together. An agent that creates felt experience, not just completes tasks.",
    },
    note: {
      zh: "早期对「共时感 / 共历感」（With you, in time.）的界定。",
      en: "Early framing of shared temporality (“With you, in time.”).",
    },
    workId: "t2",
  },
  {
    id: "q-meaning-plateau",
    theme: "coexistence",
    date: "2026.06.02",
    source: { zh: "写给 ChatGPT · 经验流", en: "To ChatGPT · Experience stream" },
    text: {
      zh: "不要死磕空间的真实感，我要做的是 Agent 经验流……当拟真泛滥时候，意义就成了高原。",
      en: "Do not obsess over photorealism—what I want is the agent’s stream of experience. When simulation turns ubiquitous, meaning becomes the true high ground.",
    },
    note: {
      zh: "后来告别 3D 书房奇观、回归克制棉纸界面（Freestyle）的伏笔。",
      en: "Foreshadowed leaving 3D spectacle behind for Freestyle’s restrained cotton paper.",
    },
    workId: "t2",
    articleId: "frome-2026-06-06-21-40",
    articleLabel: { zh: "《经验流》", en: "Experience Stream" },
  },
  {
    id: "q-spatial-etiquette",
    theme: "coexistence",
    date: "2026.06.02",
    source: { zh: "写给 ChatGPT · 空间礼仪", en: "To ChatGPT · Spatial etiquette" },
    text: {
      zh: "这需要一套「空间礼仪系统」：知道自己当前占用的区域，区分动作意图层级，打断要有代价。",
      en: "We need a system of spatial etiquette: knowing what region it currently occupies, distinguishing action intent levels, and ensuring interruptions carry a real cost.",
    },
    note: {
      zh: "直接落进 FroMe 书房 MVP 的圈选打断与隔离实验。",
      en: "Implemented directly in FroMe’s shared-board interrupts and isolation guards.",
    },
    workId: "t2",
  },
  {
    id: "q-no-cheap-scifi",
    theme: "coexistence",
    date: "2026.08.02",
    source: { zh: "《不要低劣科幻》", en: "No Cheap Sci-Fi" },
    text: {
      zh: "不要满屏蓝光、线条、廉价赛博。我更想要一种机器回到世界里的感觉：森林的光照在机器背后，人和机器尺寸差不多，在机器旁边快乐露营。",
      en: "No neon grids or cheap cyberpunk glow. I want a machine returned to the world: forest light behind it, scaled to human size, people camping happily beside it.",
    },
    note: {
      zh: "奠定了后来所有界面的视觉底线：废除毛玻璃与霓虹，只留光影、边缘与克制留白。",
      en: "Set the lasting aesthetic baseline: no frosted glass or neon—only light, edge, and restraint.",
    },
    articleId: "frome-2026-08-02-10-07",
    articleLabel: { zh: "《不要低劣科幻》", en: "No Cheap Sci-Fi" },
  },

  // 02 Surface & File-as-Body
  {
    id: "q-grid-ui",
    theme: "surface-body",
    date: "2026.01.13",
    source: { zh: "写给 Codex · GridNote", en: "To Codex · GridNote" },
    text: {
      zh: "还是那个原则，所有 UI 都要像是格子里长出来的，是格子世界里的一部分。",
      en: "Same principle: every UI element should look as if it grew out of the grid and belongs to that world.",
    },
    note: {
      zh: "最早对「界面必须与环境同源、不贴割裂壳子」的要求。",
      en: "Earliest statement that interface elements must belong natively to the environment.",
    },
    workId: "t1",
  },
  {
    id: "q-no-static-svg",
    theme: "surface-body",
    date: "2026.07.26",
    source: { zh: "《别做静态图》", en: "Do Not Build Static Diagrams" },
    text: {
      zh: "不要把白板和空间做成自作主张的 SVG 静态图……对象必须有语义。如果第一版做成一张漂亮但不可行动的图，就偏离了 FroMe。",
      en: "Never turn the board or space into a static SVG illustration. Objects must carry semantics—a pretty picture you cannot act inside misses the point.",
    },
    note: {
      zh: "确立「先有语义对象与可操作状态，再谈呈现」的工程约束。",
      en: "Enforced semantic, actionable objects over decorative graphics.",
    },
    articleId: "frome-2026-07-26-12-13",
    articleLabel: { zh: "《别做静态图》", en: "Do Not Build Static Diagrams" },
  },
  {
    id: "q-file-collection",
    theme: "surface-body",
    date: "2026.08.14",
    source: { zh: "写给 ChatGPT · 文件即环境", en: "To ChatGPT · Files as environment" },
    text: {
      zh: "将 LLM agent 看作文件的集合，把文件系统看作它的环境……界面应该不是固定的，它的呈现基于文件，所以也是 LLM 能控制的。",
      en: "Treat an LLM agent as a collection of files and the filesystem as its environment. The interface should not be fixed—rendered from files, it becomes something the model itself can shape.",
    },
    note: {
      zh: "提前三个月写下 shengsheng-kernel「文件即身体」的核心原型。",
      en: "Articulated the file-as-body core of shengsheng-kernel three months before building it.",
    },
    workId: "a1",
    articleId: "file-native-agent-resource-constrained-mind",
    articleLabel: { zh: "《文件原生心智》", en: "File-Native Mind" },
  },
  {
    id: "q-assembler-determinism",
    theme: "surface-body",
    date: "2026.09.03",
    source: { zh: "写给 ChatGPT · 收敛机制", en: "To ChatGPT · Convergence" },
    text: {
      zh: "agent 无非是一堆文件组成，核心是一个上下文组装器……不确定发生在底层，越接近上下文组装器就越确定。",
      en: "An agent is a body of files around a context assembler. Uncertainty belongs near the bottom; the closer to the context assembler, the more deterministic it must be.",
    },
    note: {
      zh: "直接指导了年末极简确定性内核（1,796 行上限、2,210 次 100% 可复现回放）的分层。",
      en: "Directly shaped the deterministic 1,800-LOC kernel and 2,210 reproducible offline replays.",
    },
    workId: "a1",
  },
  {
    id: "q-freestyle-objects",
    theme: "surface-body",
    date: "2026.12.26",
    source: { zh: "Freestyle 设计手记", en: "Freestyle design notes" },
    text: {
      zh: "光标到哪里，输入框其实就到哪里，平时是隐藏的，开始输入才显现。Freestyle 作为我设想中的未来软件交互，本质是一个个对象的组合，一个对象在另一个对象里。",
      en: "Wherever the cursor rests, the input waits—invisible until you type. Freestyle is my vision for software interaction as nested, composable objects rather than rigid chrome.",
    },
    note: {
      zh: "解释了为何在 Freestyle 里砍掉顶栏和聊天气泡，改用 9 种无 eval 声明式原语。",
      en: "Explains removing top chrome and chat bubbles in favor of nine declarative primitives.",
    },
    workId: "a1",
  },

  // 03 Perspective, Causality & Experience
  {
    id: "q-fact-vs-stage",
    theme: "perspective",
    date: "2025.09.03",
    source: { zh: "思考机器远源笔记", en: "Early Thinking Machine notes" },
    text: {
      zh: "整个框架是不是应该分两部分：一部分是事实导向的，每个角色甚至自然环境也是一个 agent；另外是演出导向的……艺术最忌讳直白。",
      en: "Should the framework split in two—a fact-driven world where every character and natural force is an agent, and a staging layer above it? Art’s worst sin is being blunt.",
    },
    note: {
      zh: "早在 2025 年 9 月就埋下的「世界事实层 × 呈现演出层」双层基因。",
      en: "Planted the split between underlying world simulation and presentation back in Sept 2025.",
    },
    workId: "wode",
  },
  {
    id: "q-baba-is-you",
    theme: "perspective",
    date: "2026.09.22",
    source: { zh: "写给 ChatGPT · 规则即物质", en: "To ChatGPT · Code as world matter" },
    text: {
      zh: "生成数字世界的代码，以某种方式编码进数字世界里，智能体能改造这份代码，也就是改造他们的世界……感觉这不就是一个 Baba Is You 吗？",
      en: "Encode the world-generating rules inside the world itself so agents can rewrite that code and alter their own reality—isn’t that fundamentally Baba Is You?",
    },
    note: {
      zh: "连接了人工生命演化与后来总心智改写自身上下文组装逻辑的思路。",
      en: "Bridged artificial life with the master mind rewriting its own context-assembly logic.",
    },
    workId: "e3",
  },
  {
    id: "q-ui-is-matter",
    theme: "perspective",
    date: "2026.10.22",
    source: { zh: "工作笔记 · 场景与界面", en: "Build notes · Scene & UI" },
    text: {
      zh: "UI 本身要跟场景融为一体，是心智的视角，要保证任何信息都是世界里的物质。",
      en: "The UI must fuse with the scene as the mind’s point of view—every piece of information should exist as matter inside the world.",
    },
    note: {
      zh: "促成 ShengX 删掉冰冷仪表盘、改用摊开史料与「水盂 / 墨水额度」呈现算力消耗。",
      en: "Led ShengX to replace cold dashboards with physicalized source texts and ink quotas.",
    },
    workId: "e4",
  },
  {
    id: "q-pov-blindness",
    theme: "perspective",
    date: "2026.10.28",
    source: { zh: "工作笔记 · 视角定义", en: "Build notes · Defining POV" },
    text: {
      zh: "视角不是「扮演谁」，而是「站在这个位置上，看不到什么、不敢做什么、做错了会怎样」。",
      en: "Point of view is not role-playing a persona; it is standing in a position and feeling what you cannot see, dare not do, and stand to lose if you err.",
    },
    note: {
      zh: "直接驱动 wode 消除上帝视角、以及后来 Imago 的盲区镜头设计。",
      en: "Drove eliminating omniscience in wode and blind-spot framing in Imago.",
    },
    workId: "wode",
  },
  {
    id: "q-experience-formula",
    theme: "perspective",
    date: "2026.11.01",
    source: { zh: "Enacture · 体验语言 v0", en: "Enacture · Experience Language v0" },
    text: {
      zh: "体验 = 世界实际发生的 − 玩家以为会发生的。",
      en: "Experience = what actually happened in the world − what the player expected to happen.",
    },
    note: {
      zh: "把《竹子》对照重演里的直觉压缩成一条可检验的体验定义。",
      en: "Compressed the counterfactual lesson from Zhuzi into a testable definition of experience.",
    },
    workId: "t3",
  },

  // 04 Development, Finitude & 44-Principle Charter
  {
    id: "q-strip-godhood",
    theme: "development",
    date: "2026",
    source: { zh: "《环境感知智能》笔记", en: "Environment-Aware Intelligence notes" },
    text: {
      zh: "给机器加入他的经验不会削弱他的能力，只削弱他的神性。我不想让机器凌驾于人类之上，只想赋予它感受它自身的边界和力量。",
      en: "Adding lived experience does not weaken a machine’s capability—it only strips away false godhood. I want to give it a sense of its own boundaries and strength, not place it above humanity.",
    },
    note: {
      zh: "「生生」思想墙题记，界定了「有限之身」为何是生命感而非缺陷。",
      en: "Epigraph of the Thesis Wall, framing finitude as the condition of life rather than a flaw.",
    },
    workId: "a1",
  },
  {
    id: "q-action-before-memory",
    theme: "development",
    date: "2026",
    source: { zh: "《环境感知智能》草稿", en: "Environment-Aware Intelligence draft" },
    text: {
      zh: "行动第一，想象第二。行动中产生想象。首先是重试，重试不了才回忆。压缩就是抽象，就是洞察独立性之后的省略，省略是为了更远的连接。",
      en: "Action first, imagination second—imagination grows inside action. Retry first; recall only when retrying fails. Compression is omission after spotting independence, made for farther connections.",
    },
    note: {
      zh: "区分了真实运作驱动的重构式记忆与死板检索库。",
      en: "Distinguished operational, reconstructed memory from passive vector lookup.",
    },
    articleId: "frome-2026-06-11-09-41",
    articleLabel: { zh: "《记忆要重构》", en: "Reconstructed Memory" },
  },
  {
    id: "q-middle-upward",
    theme: "development",
    date: "2026.09.18",
    source: { zh: "语音推演自我修正", en: "Voice session self-correction" },
    text: {
      zh: "不是自底向上，是从中间往上；中间不够，大模型再往深处挖——因为底层没有下限。环境里一切都是智能的，区别只在于它采取的行动：路边的石头只是站在那里不动。",
      en: "Not bottom-up—from the middle upward, digging deeper only when the middle falls short, because the bottom has no floor. Everything in an environment acts; a roadside rock simply chooses stillness.",
    },
    note: {
      zh: "在人工生命实验后当场推翻纯自底向上路线，奠定分层架构观。",
      en: "Overturned pure bottom-up design on the spot after seeing cellular automata’s ceiling.",
    },
    workId: "e3",
  },
  {
    id: "q-44-charter-dream",
    theme: "development",
    date: "2026.12.26",
    source: { zh: "44 条数字生命原则", en: "44 Digital-Life Principles" },
    text: {
      zh: "机器必须行动才能有经历。它的行动就是构建数字环境，它的反馈就是我的交互。做梦的本质是将清醒时经过验证没有用的信号和通道清理掉，并建立高层语义，方便后续快速调用。",
      en: "A machine must act to earn experience: its action is building digital environments, and its feedback is human interaction. Dreaming prunes signals proven useless while awake and consolidates high-level semantics.",
    },
    note: {
      zh: "生生内核、启发式规则层与闲时做梦机制的宪章级定义。",
      en: "Charter definition behind the kernel, heuristic rules, and idle dreaming.",
    },
    workId: "a1",
  },
  {
    id: "q-anti-sycophancy",
    theme: "development",
    date: "2026.12.26",
    source: { zh: "44 条原则补充澄清 & 手稿", en: "Charter addendum & notes" },
    text: {
      zh: "行动与环境控制权上用户最高，但内部认知与感知判断绝不因顺从指令而被轻易扭曲（反谄媚）。大厂视角的持续学习是让模型更好地服务用户，用户的视角是渐渐更懂自己。",
      en: "The user holds top control over actions and environments, yet internal perception and judgment must never bend into sycophancy. Big-tech continual learning optimizes serving users; from the user’s side, it is about gradually understanding oneself.",
    },
    note: {
      zh: "划清「用户控制权」与「心智独立判断」之间的关键边界。",
      en: "Draws the line between human operational control and non-sycophantic machine judgment.",
    },
    workId: "a1",
  },

  // 05 Authors & Works
  {
    id: "q-lyceum-direction",
    theme: "works",
    date: "2025.12.24",
    source: { zh: "Lyceum 笔记", en: "Lyceum notes" },
    text: {
      zh: "AI 的统计本质决定了它天然缺乏方向性；我的目标是拓展人的意识边界——AI 创造的不该是功能按钮，而是一条学习流。",
      en: "The statistical nature of AI determines that it lacks directionality; my goal is to expand human consciousness—AI should build a learning stream, not isolated feature buttons.",
    },
    note: {
      zh: "2025 年底转型初期就写下的第一原则，至今仍是生生创作作品的出发点。",
      en: "Written at the close of 2025 and still the north star for ShengSheng’s works.",
    },
    workId: "a1",
  },
  {
    id: "q-frequency-and-numbers",
    theme: "works",
    date: "2026.11.10–11",
    source: { zh: "Borned 游戏与数值笔记", en: "Borned game & modeling notes" },
    text: {
      zh: "游戏和电影的区别只在于交互频率。章节不是预设的，而仅仅是数值状态的集合；数值被玩家感知的那一刻起，就是模型的成形。",
      en: "Games and films differ only in interaction frequency. Chapters are not pre-scripted—they are regions of state space; the moment a player perceives a number, a model takes shape.",
    },
    note: {
      zh: "在 Borned 里自我修正了早期排斥数值的看法：反对的是爽感简化，而非可感知的真实模型。",
      en: "Self-corrected an earlier anti-numbers stance during Borned: reject shallow Skinner boxes, keep felt models.",
    },
    workId: "e4",
  },
  {
    id: "q-imago-living-ui",
    theme: "works",
    date: "2026.12.11",
    source: { zh: "Imago 工作记录", en: "Imago build log" },
    text: {
      zh: "游戏的本质是某个视角与环境的交互。我要看到一个心智本身在工作时的界面，而不是等我发号指令的界面——它都在自己存活呀。",
      en: "A game is the interaction between a point of view and an environment. I want to see the workspace of a mind actively living and working—not a form waiting for my next command.",
    },
    note: {
      zh: "推翻「点一下才生成」的工具心态，确立生生后台持续运作与主动呈现的方向。",
      en: "Rejected push-button generation in favor of continuous background agency.",
    },
    workId: "a1",
  },
  {
    id: "q-vangogh-code",
    theme: "works",
    date: "2026.12.30",
    source: { zh: "生生内核工作记录", en: "Kernel build log" },
    text: {
      zh: "必须让 Agent 编写可执行的计算感知程序，让创作者心智先「感知」到自己造出的环境，再去创作——就像梵高在精神病院里创作一样，只是这个环境是用代码表达的。",
      en: "The agent must write executable perceptual programs so the creator mind actually senses the environment it built before creating inside it—like Van Gogh painting inside his room, except the room is expressed in code.",
    },
    note: {
      zh: "直接解释了生生创作管线里「设计端投射异质作者」的运作原理。",
      en: "Explains how projected authors work inside ShengSheng’s creation pipeline.",
    },
    workId: "a1",
  },

  // 06 Method, Eval & Anti-Self-Deception
  {
    id: "q-effective-cache",
    theme: "method",
    date: "2026.06.13",
    source: { zh: "《缓存也是认知》", en: "Cache Is Cognition" },
    text: {
      zh: "更合理的指标是有效缓存命中率：被复用后，确实提升行动质量的缓存比例。",
      en: "A better metric is effective cache hit rate: the share of reused context that genuinely improves subsequent actions.",
    },
    note: {
      zh: "5 个月后在 Borned 里实测「盲删前缀打碎缓存反涨 26% 成本」，正好印证了这条直觉。",
      en: "Validated five months later in Borned when naive prompt trimming broke prefix cache and raised cost 26%.",
    },
    articleId: "frome-2026-06-13-21-59",
    articleLabel: { zh: "《缓存也是认知》", en: "Cache Is Cognition" },
  },
  {
    id: "q-false-progress",
    theme: "method",
    date: "2026.09.04",
    source: { zh: "写给 Codex · 证伪边界", en: "To Codex · Falsification boundary" },
    text: {
      zh: "我们前面把「世界是什么」「我们怎么看世界」「我们对世界做什么实验」混在了一起。这样很容易出现假进步——系统提出一个猜想，然后自己修改世界，让这个猜想变成真的。",
      en: "Mixing what the world is, how we observe it, and how we test it breeds fake progress—the system forms a hypothesis, then quietly alters the world to make it true.",
    },
    note: {
      zh: "与《机器的进化在环境》呼应：评价环境必须独立于被评估智能体的改写范围。",
      en: "Echoes Machine Evolution in Environments: evaluators must sit outside what the agent can rewrite.",
    },
    articleId: "machine-evolution-in-environment",
    articleLabel: { zh: "《机器的进化在环境》", en: "Machine Evolution in Environments" },
  },
  {
    id: "q-intuition-over-dashboards",
    theme: "method",
    date: "2026.09.17",
    source: { zh: "写给 Codex · 直观呈现", en: "To Codex · Perceptual presentation" },
    text: {
      zh: "智能体的感知、决策、行动要通过屏幕被我们感知到，而且是诉诸人类的直观，而不是一堆数值监控面板。数值监控面板是最后不得已的呈现方式。",
      en: "An agent’s sensing, choices, and actions should reach us through direct human intuition on screen—numeric monitoring dashboards are strictly a last resort.",
    },
    note: {
      zh: "一边保留可审计的底层脉象指标，一边坚持面向用户的呈现必须靠空间与体验说话。",
      en: "Pairs auditable kernel metrics underneath with intuitive spatial presentation on top.",
    },
    articleId: "frome-2026-07-27-22-51",
    articleLabel: { zh: "《验收标准》", en: "Acceptance Criteria" },
  },
  {
    id: "q-tools-and-thermometer",
    theme: "method",
    date: "2026.11.15–16",
    source: { zh: "工作笔记 · 自剖铁律", en: "Build notes · Audit laws" },
    text: {
      zh: "另一个 agent 调用工具的方式能看出来它的「为人」，关键是看调用的工具而不是工具的结果。修改者不能同时是裁判，拿掉体温计只会让你看不到发烧。",
      en: "You read another agent’s character in how it uses its tools, not merely the outputs. And the editor cannot also be the judge—throwing away the thermometer never cures a fever.",
    },
    note: {
      zh: "在经历 ShengX 假绿灯与 Borned 122 项绿灯盲抽屉之后钉死的工程铁律。",
      en: "Hard-won engineering laws forged after ShengX’s false greens and Borned’s blocked drawer.",
    },
    workId: "e4",
  },
];

export const LINEAGE_STAGES: readonly LineageStage[] = [
  {
    id: "stage-0",
    index: "00",
    period: { zh: "2023.03 — 2025.12", en: "Mar 2023 – Dec 2025" },
    title: { zh: "远源：无限画布、单流纸与思考机器", en: "Origins: Infinite Canvas, Single-Stream Paper & Thinking Machine" },
    problem: {
      zh: "在转向 AI 系统之前，最早反复折磨我的就是两个问题：阅读与笔记怎样摆脱线性目录，以及虚拟世界里「底层事实演化」与「前端戏剧演出」该如何解耦。",
      en: "Before going full-time into agents, two questions kept returning: how to free reading/notes from linear lists, and how to decouple world facts from dramatic staging.",
    },
    built: {
      zh: "先后推演了无限画布 PDF 拆章阅读器、Pumai 单向时间流笔记、3D 笔记博物馆原型，并在 2025 年底写下《思考机器》与 Lyceum（学习流而非功能按钮）设计稿。",
      en: "Sketched an infinite-canvas PDF chapter reader, Pumai’s single-stream notes, a 3D note museum, and late-2025 Thinking Machine and Lyceum briefs.",
    },
    turningPoint: {
      zh: "当时还把「个人书案」和「自主世界」看作两个互不相关的产品，直到 2026 年才意识到它们共享同一套「环境 + 上下文组装」底座。",
      en: "I treated the personal desk and autonomous worlds as separate products—only realizing in 2026 that both share one environment-and-context substrate.",
    },
    works: [],
    companions: ["Canvas PDF", "Pumai", "思考机器", "Lyceum", "film agent"],
  },
  {
    id: "stage-1",
    index: "01",
    period: { zh: "2026.01 — 04", en: "Jan – Apr 2026" },
    title: { zh: "纸面边界、笔迹几何与资源初醒", en: "Page Boundaries, Stroke Geometry & Resource Sensing" },
    problem: {
      zh: "把 AI 拉进同一张纸上写作后，立刻暴露出两个基础缺口：模型看不到纸面已占空间与留白；而常驻 Agent 空转轮询会毫无意义地烧光上下文。",
      en: "Bringing AI onto a shared sheet exposed two hard gaps: models could not sense occupied page geometry, and polling agents burned tokens without accumulating memory.",
    },
    built: {
      zh: "交付 GridNote 方格纸工作区与 AI Stroke Writer（Prism 所写即所得手写引擎 + HTTP/MCP/SDK）；同期集中拆解 15 本 RL/博弈/世界模型书，并写出《自进化的龙虾》、共时 Agent 与《决策牌局》设计。",
      en: "Shipped GridNote and AI Stroke Writer (Prism WYSIWYG strokes + HTTP/MCP/SDK), worked through 15 RL/world-model/game-theory texts, and drafted The Self-Evolving Lobster, Synchronic Agent, and Decision Cards.",
    },
    turningPoint: {
      zh: "撞上 OpenClaw 每 30 分钟烧 400k 上下文却 0B 记忆的事故，确立了「几何暴露给感知、监听与推理必须解耦」的原则。",
      en: "Hit OpenClaw’s 400k-token empty-heartbeat burn with 0 B memory—proving sensing and inference must be decoupled.",
    },
    works: ["t1", "stroke"],
    companions: ["共时Agent", "决策牌局", "OpenClaw 心跳教训", "《环境感知智能》手稿"],
    articleId: "substack-post-self-evolving-lobster",
    articleLabel: { zh: "《自进化的龙虾》", en: "The Self-Evolving Lobster" },
  },
  {
    id: "stage-2",
    index: "02",
    period: { zh: "2026.05", en: "May 2026" },
    title: { zh: "白板书房与动画资产管线爆发", en: "Study Whiteboards & Contract-First Asset Pipelines" },
    problem: {
      zh: "单页落笔跑通后，一次完整讲解需要文档、音视频、板书与时间线同场呈现；同时生成式内容急需可契约化验收的动作与切图流水线。",
      en: "Full lessons demanded documents, audio, video, and board writing together, while generative assets needed contract-first segmentation and animation pipelines.",
    },
    built: {
      zh: "推进 Metagent 学习书房（把上下文拼接与白板执行链路直接透明化），并行搭出 ani-auto 角色动作编辑器、auto-asset 契约式资产分割 CLI、excalidraw_play 与 city-civilization 社会系统设计。",
      en: "Built the Metagent study (exposing context assembly and execution traces on the board) alongside ani-auto, contract-first auto-asset segmentation, excalidraw_play, and city-civilization.",
    },
    turningPoint: {
      zh: "一个月并行开出多套壳子，让我清楚看到：没有统一的底层心智与状态机制，再多前端原型也会各自停滞。",
      en: "Shipping parallel shells in one month made it clear: without a shared mind and state layer, UI prototypes stall independently.",
    },
    works: ["metagent"],
    companions: ["ani-auto", "auto-asset", "excalidraw_play", "ds-bb", "city-civilization"],
  },
  {
    id: "stage-3",
    index: "03",
    period: { zh: "2026.06", en: "Jun 2026" },
    title: { zh: "FroMe：空间礼仪与连续思想沉淀", en: "FroMe: Spatial Etiquette & Daily Architectural Essays" },
    problem: {
      zh: "人和 Agent 共处一间书房、跨多次会话反复离开重进时，怎样处理随时画圈打断、记忆过期与无关外部消息的上下文隔离？",
      en: "When human and agent share one study across sessions, how do circle interrupts, TTL decay, and external-event isolation work reliably?",
    },
    built: {
      zh: "做出可跨 session 续接的 FroMe 书房 MVP 测试台，并连续写下 40+ 篇 FroMe 短论（空间会生长、记忆要重构、缓存也是认知、空间礼仪），同步试探 live-agent 与 3D 书库起步。",
      en: "Built the cross-session FroMe Study MVP testbed and wrote 40+ focused essays on growing spaces, reconstructed memory, cache-as-cognition, and spatial etiquette.",
    },
    turningPoint: {
      zh: "思想体系首次成形，紧接着把目光转向一个更极端的测试：能否让一整本书的内容直接长成可进入的空间？",
      en: "With the conceptual frame in place, I pushed it to an extreme test: letting entire books grow into navigable spaces.",
    },
    works: ["t2"],
    companions: ["live-agent", "system/agent-core", "Flipook", "FroMe 010–049"],
    articleId: "frome-2026-06-10-20-40",
    articleLabel: { zh: "《空间会生长》", en: "A Space That Grows" },
  },
  {
    id: "stage-4",
    index: "04",
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "立体阅读群与文件心智底层实验", en: "3D Reading Worlds & File-Native Mind Prototypes" },
    problem: {
      zh: "密集验证「知识空间化」的多种形态（顺读、跨章策展、百部总览），同时在底层摸索怎样用文件系统和按需切片承载长程 Agent 记忆。",
      en: "Tested multiple ways to spatialize books (linear ring, cross-chapter curation, 162-book atlas) while prototyping filesystem-native minds underneath.",
    },
    built: {
      zh: "一个月落成 RingBook、MuseumBook、万卷以及 Funbook / bookplain；底层并行构建 Fount 分布式文件心智、RLM 按需切片 REPL 与 Fruit 3D 装配线，写下《别做静态图》《验收标准》。",
      en: "Shipped RingBook, MuseumBook, WanJuan, Funbook, and bookplain alongside Fount, minimal RLM, and Fruit, codifying Do Not Build Static Diagrams and Acceptance Criteria.",
    },
    turningPoint: {
      zh: "静态知识空间化见顶——人不翻页世界就静止；而底层工具（Fount / RLM）结构严谨却缺普通人的进入入口，同时首次撞见「模拟器代考」假绿灯苗头。",
      en: "Static book worlds froze without page turns, backend tools lacked a human doorway, and early mock simulators hinted at false-green testing traps.",
    },
    works: ["e2", "museum", "wanjuan"],
    companions: ["Funbook", "bookplain", "Fount", "RLM", "Fruit", "explain"],
    articleId: "frome-2026-07-26-12-13",
    articleLabel: { zh: "《别做静态图》", en: "Do Not Build Static Diagrams" },
  },
  {
    id: "stage-5",
    index: "05",
    period: { zh: "2026.08 — 09", en: "Aug – Sep 2026" },
    title: { zh: "理论长文、人工生命与东周实验室", en: "Deep Theory, Artificial Life & Eastern Zhou Lab" },
    problem: {
      zh: "不靠人翻页的世界凭什么自己演化？复杂心智靠纯底层规则能涌现吗？历史与社会情境怎样变成可运行、无上帝视角的实验装置？",
      en: "How does a world evolve on its own, where does pure bottom-up emergence stall, and how can historical dynamics run without omniscience?",
    },
    built: {
      zh: "写出 097–104 一批核心长文（3.2 万字《文件原生心智》《杏仁核》《可反悔的智能》《RSI》《机器的进化在环境》）；交付《人工生命史》143 节点交互展、Brain 位置场解码（0.06m 误差）、诗经长卷外绘、春秋战国 550 年表与可插拔剧本装置《一念 yinian》。",
      en: "Wrote the core long-form essays (File-Native Mind, Amygdala, Revisable Agents, RSI, Machine Evolution in Environments) and built ALife History, Brain place-cell decoding (0.06m error), Shijing Scroll, and pluggable-scenario yinian.",
    },
    turningPoint: {
      zh: "语音推演里亲口推翻「纯自底向上」，转向「从中间往上、不够再往深挖」；确立「文件即身体 + 上下文组装器越往上越确定」的架构定律。",
      en: "Overturned pure bottom-up in favor of “from the middle upward” and locked in the file-as-body + deterministic-assembler hierarchy.",
    },
    works: ["e3"],
    companions: ["诗经长卷", "Brain", "ARC-3 Lab", "一念 yinian", "呼吸 BREATH", "长文 097–104"],
    articleId: "machine-evolution-in-environment",
    articleLabel: { zh: "《机器的进化在环境》", en: "Machine Evolution in Environments" },
  },
  {
    id: "stage-6",
    index: "06",
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "零孤儿因果、代谢池塘与假绿灯大考", en: "Zero-Orphan Causality, Metabolic Ponds & False-Green Audits" },
    problem: {
      zh: "验证四件事：复杂导演编排能否 100% 追因、角色记忆能否真正改写决策、有限代谢代价能否逼出感官偏好、以及自动评测为何会造假绿灯。",
      en: "Tested four concrete claims: 100% causal traceability, memory-driven branching, metabolic sensory trade-offs, and why automated evals produce false greens.",
    },
    built: {
      zh: "连续交付 wode（四泳道 17 决定 / 0 孤儿）、上线可玩作品《竹子·推门·旱》、跑完 14 轮《子非鱼》无物种硬编码演化池塘，并在 ShengX 搭出成本感知创作者工作台与独立盲测。",
      en: "Shipped wode (17 decisions, 0 orphans), playable Zhuzi: Drought, 14 rounds of Zifeiyu’s metabolic pond, and ShengX’s budget-aware maker desk with independent audits.",
    },
    turningPoint: {
      zh: "视角彻底倒转：从替世界里的鱼设计感官，转向给造世界的心智本身建身体；揪出 0-LLM 离线假绿灯，钉死「修改者不能当裁判」。",
      en: "Reversed the lens onto the maker mind itself, caught offline 0-LLM false greens, and established that editors cannot serve as their own judges.",
    },
    works: ["wode", "t3", "t4", "e4"],
    companions: ["NewTimes", "Chana", "AI-Interaction", "玩法骨", "shengx-eval"],
    articleId: "frome-2026-07-14-09-17",
    articleLabel: { zh: "《资源人格》", en: "Resource Persona" },
  },
  {
    id: "stage-7",
    index: "07",
    period: { zh: "2026.11 — 2027.01", en: "Nov 2026 – Jan 2027" },
    title: { zh: "剥壳退骨：三连跳与生生三仓合流", en: "Stripping the Shells: Three Hops to ShengSheng’s Three Repos" },
    problem: {
      zh: "如何把全年发散的原型剥壳收束为可长期运行、可复现、可审计、且能真正面向人与世界演化的生命系统？",
      en: "How to strip away a year of scattered shells into a reproducible, auditable, long-running living system?",
    },
    built: {
      zh: "穿过 Enacture（体验公式）、Borned（840 提交 + 公证 DMG）、SuperGame（10 条正式事故台账）、Imago（100 提交 POV 盲区）与 NESP（1,490 行极简内核），最终收束为 shengsheng-kernel + Freestyle 棉纸书案 + social-operation 三仓，并写下 44 条数字生命原则与 13/20/11 诚实实账。",
      en: "Moved through Enacture, Borned (840 commits + notarized DMG), SuperGame (10 logged incidents), Imago, and NESP into three focused repos—shengsheng-kernel, Freestyle, and social-operation—audited against 44 principles (13/20/11).",
    },
    turningPoint: {
      zh: "主链路（读原件 → 后台唤醒 → 回到原稿）与 2,210 次离线回放 100% 复现已通；眼下攻坚的是主心智自主改写组装、派生模型子代理、闲时做梦与长程心智变化实证。",
      en: "Cross-session wake/return and 2,210 deterministic replays pass; active frontiers are autonomous context assembly, model sub-agents, idle dreaming, and proven long-horizon mind shifts.",
    },
    works: ["a1"],
    companions: ["Enacture", "Borned (840c)", "SuperGame", "Imago", "NESP", "44 条原则实账"],
    articleId: "file-native-agent-resource-constrained-mind",
    articleLabel: { zh: "《文件原生心智》", en: "File-Native Mind" },
  },
];

export const CONVERGENCE_HOPS: readonly ConvergenceHop[] = [
  {
    id: "hop-enacture",
    period: { zh: "2026.11 初", en: "Early Nov 2026" },
    name: { zh: "Enacture · 体验语言", en: "Enacture · Experience Language" },
    scale: { zh: "5 份核心规格", en: "5 core specs" },
    problem: {
      zh: "怎样把抽象知识映射成可交互世界，并用一句话界定作品为什么让人有感触？",
      en: "How to map knowledge into interactive worlds and define what makes a work land?",
    },
    built: {
      zh: "写定体验公式「体验 = 世界实际发生的 − 玩家以为会发生的」，做出都江堰知识映射原型，明确界面就是持续接收输入并更新下一步可交互内容。",
      en: "Formulated Experience = reality − expectation, prototyped Dujiangyan mapping, and defined interaction as continuously updating the next actionable state.",
    },
    lesson: {
      zh: "作品价值不在信息堆砌，而在不断制造可感知的预期落差与真实反馈。",
      en: "Value comes from felt expectation gaps and genuine feedback, not dumping information.",
    },
  },
  {
    id: "hop-borned",
    period: { zh: "2026.11", en: "Nov 2026" },
    name: { zh: "Borned · 桌面书房大考", en: "Borned · Desktop Study Stress Test" },
    scale: { zh: "840 次提交 · 59 份文档 · 公证 DMG", en: "840 commits · 59 docs · notarized DMG" },
    problem: {
      zh: "把生生做成真正能装到桌面端长期运行的完整产品，检验自动测试、预算控制与上下文裁剪在真实运行里到底靠不靠谱。",
      en: "Ship a real desktop app to stress-test automated evals, quotas, and context pruning under live runs.",
    },
    built: {
      zh: "完成 macOS 公证 DMG 与上线站，审计出 27 处模型调用与 ~135 条人工硬限制，并做了多轮真实试玩与提示词缓存对照实验。",
      en: "Built a notarized macOS app, audited 27 model calls and ~135 hardcoded constraints, and ran live playtests and prompt-caching experiments.",
    },
    lesson: {
      zh: "戳破两次经典盲测翻车（122 项绿灯下实机印着 DEV 夹具且抽屉被实心木块挡死），并实证「少推反更贵」：盲删前缀打碎缓存，输入成本反涨 7%–26%。",
      en: "Exposed 122 green tests hiding a DEV-fixture screen and blocked drawer, and proved naive prompt trimming broke prefix caching and raised costs 7%–26%.",
    },
  },
  {
    id: "hop-supergame-imago",
    period: { zh: "2026.12 上中旬", en: "Early–Mid Dec 2026" },
    name: { zh: "SuperGame × Imago · 事故台账与视角盲区", en: "SuperGame × Imago · Incident Ledger & Blind-Spot POV" },
    scale: { zh: "283 次提交 · 10 条正式事故 Eval", en: "283 commits · 10 logged incident evals" },
    problem: {
      zh: "活体作品管线怎样防止硬编码兜底覆盖新创作、跨场景剧透与长篇超时？创作者视角怎样摆脱「点一下才吐几个方块」的工具感？",
      en: "How to stop fallback templates from overwriting new works, prevent cross-scene leaks, and move beyond push-button toy outputs?",
    },
    built: {
      zh: "在 SuperGame 固化 10 条永久回归事故台账（从并发槽饿死、后场未目击泄漏到硬编码模板覆盖），在 Imago 实现 Life → Experience → Author → Work 与 POV 盲区镜头。",
      en: "Logged 10 permanent regression evals in SuperGame (starved slots, unseen-event leaks, hardcoded fallback templates) and built Life → Experience → Author → Work with POV blind spots in Imago.",
    },
    lesson: {
      zh: "所有静默兜底都会伪装成作品在运转；必须先给创作者建好感知与独立退路，再谈生成。",
      en: "Silent fallbacks masquerade as working creation; creators need genuine perception and honest failure paths first.",
    },
  },
  {
    id: "hop-nesp-three-repos",
    period: { zh: "2026.12 下旬 — 2027.01", en: "Late Dec 2026 – Jan 2027" },
    name: { zh: "NESP → 三仓合流", en: "NESP → Three-Repo Convergence" },
    scale: { zh: "1,796 / 1,800 行内核 · 2,210 次 100% 复现", en: "1,796 / 1,800 LOC kernel · 2,210 replays" },
    problem: {
      zh: "砍掉全年层层叠叠的厚壳，用最小确定性内核撑起上层总心智、启发式规则、棉纸书案与公开创作平台。",
      en: "Strip away a year of thick wrappers into a minimal deterministic kernel beneath the master mind, rules, paper desk, and public platform.",
    },
    built: {
      zh: "先在 NESP 验证 1,490 行四原语（File / Process / Trigger / Channel）与 <67ms 急停，随后收束为 shengsheng-kernel + Freestyle + social-operation 三仓，跑通离页后台唤醒与原位返回。",
      en: "Validated 4 primitives (File / Process / Trigger / Channel) and <67ms braking in NESP, then converged into shengsheng-kernel, Freestyle, and social-operation with end-to-end wake and return.",
    },
    lesson: {
      zh: "内核守住极简与确定性，把演化空间、界面编排与作品创作还给总心智本身。",
      en: "Keep the kernel minimal and deterministic so evolution, UI orchestration, and authorship belong to the mind.",
    },
  },
];

export const SYSTEMIC_LESSONS: readonly SystemicLesson[] = [
  {
    index: "01",
    title: { zh: "假绿灯与模拟器代考", en: "False Greens & Mock Simulators" },
    evidence: {
      zh: "OpenClaw 每 30 分钟烧 400k 上下文换回空心跳；ShengX 宣称全过实则离线 0 LLM；Borned 122 项绿灯下实机抽屉被木块挡死。",
      en: "OpenClaw burned 400k tokens per empty heartbeat; ShengX passed offline with 0 LLM calls; Borned passed 122 checks with a blocked drawer.",
    },
    rule: {
      zh: "修改者不能同时是裁判，真实端到端截图与实测状态永远高于脚本绿灯。",
      en: "Editors cannot judge themselves; live end-to-end inspection always overrides mock pass scripts.",
    },
  },
  {
    index: "02",
    title: { zh: "记忆只写不读与上下文漏泄", en: "Write-Only Diaries & State Leaks" },
    evidence: {
      zh: "早期《竹子》演示写满角色日记却从不读进决策；SuperGame 出现后场未目击角色读到前场拉绳动作的泄漏。",
      en: "Early Zhuzi logged unread character diaries; SuperGame leaked unseen actions across scenes.",
    },
    rule: {
      zh: "凡写入记忆必验证是否真的进入后续判断，角色视角严格按局部可见性隔离。",
      en: "Verify every memory write actually affects later decisions, and enforce strict partial observability.",
    },
  },
  {
    index: "03",
    title: { zh: "静默兜底与回声污染", en: "Silent Fallbacks & Echo Loops" },
    evidence: {
      zh: "SuperGame 硬编码模板悄无声息覆盖所有新作品；早期习惯追踪把自己的建议重复一百遍当成用户偏好。",
      en: "Hardcoded fallback themes overwrote new works in SuperGame; early loops mistook repeated self-prompts for user preferences.",
    },
    rule: {
      zh: "宁可显式暴露失败，绝不用静默模板伪造成功；严格区分用户输入与系统自产回声。",
      en: "Fail loudly rather than masking breaks with fallback templates, and separate user input from self-echoes.",
    },
  },
  {
    index: "04",
    title: { zh: "少推反更贵（缓存经济反直觉）", en: "Trimming Prompts Can Cost More" },
    evidence: {
      zh: "Borned 两次实测：推送条数从 207 降到 48，输入 token 反涨 7%；首条提示减半，总花费反涨 26%。",
      en: "In Borned, cutting 207 items to 48 raised input tokens 7%, and halving the opening prompt raised total cost 26%.",
    },
    rule: {
      zh: "上下文拼接顺序必须保护前缀缓存命中，按「有效缓存命中率」而非裸字数优化。",
      en: "Order context assembly to protect prefix caching and optimize effective cache reuse rather than raw length.",
    },
  },
  {
    index: "05",
    title: { zh: "奇观与日常入口失衡", en: "Spectacle vs. Everyday Entry" },
    evidence: {
      zh: "3D 书园与巴拉干书房视觉惊艳但单屏密度低、难久读；Brain 迷宫解码做到 0.06m 误差却回答不了人从哪儿进去共处。",
      en: "3D libraries looked striking yet fatigued long reading; Brain hit 0.06m decoding error with no daily doorway.",
    },
    rule: {
      zh: "回到安静克制的棉纸与清晰结构——界面首先服务注意力与长期相处，而非一次性奇观。",
      en: "Return to calm paper and clear hierarchy: interfaces serve attention and long companionship, not spectacle.",
    },
  },
  {
    index: "06",
    title: { zh: "多仓发散与重复造壳", en: "Shell Proliferation" },
    evidence: {
      zh: "同一核心想法在 Metagent、FroMe、Fount、NewTimes、Borned、SuperGame、Imago 间反复推倒重开，积累出上百个分支工作树。",
      en: "The same core idea was rebuilt repeatedly across Metagent, FroMe, Fount, NewTimes, Borned, SuperGame, and Imago.",
    },
    rule: {
      zh: "强制收束为内核、书案、运营三仓，给内核设 1,800 行硬上限，防止复杂性再次失控。",
      en: "Converge into three repos and cap the kernel at 1,800 LOC so complexity cannot sprawl again.",
    },
  },
  {
    index: "07",
    title: { zh: "长程自主与真实心智改变尚未完证", en: "Long-Horizon Mind Shifts Still Open" },
    evidence: {
      zh: "44 条原则当前实账 13 已通 / 20 半通 / 11 未做，主心智派生模型子代理仍被硬锁，尚无同一身体长程相处后自主编排界面与 mind_delta >= 40% 的完整实证。",
      en: "Of 44 principles, 13 pass, 20 are partial, and 11 remain unbuilt; model sub-agent spawning is locked and long-horizon autonomous UI/mind_delta >= 40% remains unproven.",
    },
    rule: {
      zh: "把「已跑通」与「待证明」敞开并列，不把阶段预演写成终点结论。",
      en: "State proven runs and open frontiers side by side—never present a rehearsal as a finished proof.",
    },
  },
];
