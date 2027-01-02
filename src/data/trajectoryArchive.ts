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
      zh: "直接确立了生生极简确定性内核的分层原则，使系统具备全链路离线可复现性。",
      en: "Directly shaped ShengSheng’s minimal deterministic kernel and reproducible offline replays.",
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
      zh: "直接驱动 wode 消除上帝视角，以及后续生生原型中的盲区镜头设计。",
      en: "Drove eliminating omniscience in wode and blind-spot framing in subsequent ShengSheng prototypes.",
    },
    workId: "wode",
  },
  {
    id: "q-experience-formula",
    theme: "perspective",
    date: "2026.11.01",
    source: { zh: "生生体验语言手稿", en: "ShengSheng Experience Language draft" },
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
    source: { zh: "学习流设计笔记", en: "Learning-stream design notes" },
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
    source: { zh: "生生早期原型 · 游戏与数值笔记", en: "Early ShengSheng prototype · Game & modeling notes" },
    text: {
      zh: "游戏和电影的区别只在于交互频率。章节不是预设的，而仅仅是数值状态的集合；数值被玩家感知的那一刻起，就是模型的成形。",
      en: "Games and films differ only in interaction frequency. Chapters are not pre-scripted—they are regions of state space; the moment a player perceives a number, a model takes shape.",
    },
    note: {
      zh: "在桌面原型迭代里修正了早期排斥数值的看法：反对的是爽感简化，而非可感知的真实模型。",
      en: "Self-corrected an earlier anti-numbers stance: reject shallow Skinner boxes, keep felt models.",
    },
    workId: "e4",
  },
  {
    id: "q-imago-living-ui",
    theme: "works",
    date: "2026.12.11",
    source: { zh: "生生视角原型 · 工作记录", en: "ShengSheng POV prototype · Build log" },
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
      zh: "5 个月后在桌面原型实测中发现「盲删前缀打碎缓存反涨 26% 成本」，正好印证了这条直觉。",
      en: "Validated five months later when naive prompt trimming broke prefix cache and raised cost 26%.",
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
      zh: "在经历多轮早期原型自检失真之后钉死的工程底线。",
      en: "Hard-won engineering discipline forged after early prototype self-tests masked live failures.",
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
      zh: "先后推演了无限画布 PDF 拆章阅读器、单向时间流笔记、3D 笔记博物馆原型，并在 2025 年底写下《思考机器》与学习流设计稿。",
      en: "Sketched an infinite-canvas PDF chapter reader, single-stream notes, a 3D note museum, and late-2025 Thinking Machine and learning-stream briefs.",
    },
    turningPoint: {
      zh: "当时还把「个人书案」和「自主世界」看作两个互不相关的产品，直到 2026 年才意识到它们共享同一套「环境 + 上下文组装」底座。",
      en: "I treated the personal desk and autonomous worlds as separate products—only realizing in 2026 that both share one environment-and-context substrate.",
    },
    works: [],
    companions: ["无限画布阅读器", "单向时间流笔记", "思考机器手稿", "学习流构想"],
  },
  {
    id: "stage-1",
    index: "01",
    period: { zh: "2026.01 — 04", en: "Jan – Apr 2026" },
    title: { zh: "纸面边界、笔迹几何与资源初醒", en: "Page Boundaries, Stroke Geometry & Resource Sensing" },
    problem: {
      zh: "把 AI 拉进同一张纸上写作后，立刻暴露出两个基础缺口：模型看不到纸面已占空间与留白；而常驻 Agent 定时轮询会毫无意义地烧光上下文。",
      en: "Bringing AI onto a shared sheet exposed two hard gaps: models could not sense occupied page geometry, and polling agents burned tokens without accumulating memory.",
    },
    built: {
      zh: "交付 GridNote 方格纸工作区与 AI Stroke Writer（Prism 所写即所得手写引擎 + HTTP/MCP/SDK）；同期集中拆解 15 本强化学习、博弈论与世界模型著作，写下《自进化的龙虾》、共时 Agent 与《决策牌局》设计。",
      en: "Shipped GridNote and AI Stroke Writer (Prism WYSIWYG strokes + HTTP/MCP/SDK), worked through 15 RL/world-model/game-theory texts, and drafted The Self-Evolving Lobster, Synchronic Agent, and Decision Cards.",
    },
    turningPoint: {
      zh: "早期常驻轮询实验撞上「无事发生却反复空跑模型、零记忆沉淀」的问题，确立了「几何暴露给感知、监听与模型推理必须解耦」的原则。",
      en: "Early resident polling burned contexts on idle wakes with zero memory—proving sensing and model inference must be decoupled.",
    },
    works: ["t1", "stroke"],
    companions: ["共时 Agent", "决策牌局", "常驻空转排查", "《环境感知智能》手稿"],
    articleId: "substack-post-self-evolving-lobster",
    articleLabel: { zh: "《自进化的龙虾》", en: "The Self-Evolving Lobster" },
  },
  {
    id: "stage-2",
    index: "02",
    period: { zh: "2026.05", en: "May 2026" },
    title: { zh: "白板书房与资产管线试验", en: "Study Whiteboards & Asset Pipelines" },
    problem: {
      zh: "单页落笔跑通后，一次完整讲解需要文档、音视频、板书与时间线同场呈现；同时生成式内容急需可契约化验收的动作与切图流水线。",
      en: "Full lessons demanded documents, audio, video, and board writing together, while generative assets needed contract-first segmentation and animation pipelines.",
    },
    built: {
      zh: "推进 Metagent 学习书房（把上下文拼接与白板执行链路直接透明化），并行试验角色动作编排、契约式资产分割与社会系统草图。",
      en: "Built the Metagent study (exposing context assembly and execution traces on the board) alongside character animation editors, contract-first asset segmentation, and social-system drafts.",
    },
    turningPoint: {
      zh: "一个月并行开出多套前端外壳后清楚看到：没有统一的底层心智与状态机制，再多单点原型也会各自停滞。",
      en: "Building parallel shells in one month made it clear: without a shared mind and state layer, UI prototypes stall independently.",
    },
    works: ["metagent"],
    companions: ["角色动作编排", "契约式资产分割", "自由白板交互", "社会模拟草图"],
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
      zh: "做出可跨会话续接的 FroMe 书房 MVP 测试台，并连续写下 40 余篇短论（空间会生长、记忆要重构、缓存也是认知、空间礼仪），同步试探实时交互与 3D 书库起步。",
      en: "Built the cross-session FroMe Study MVP testbed and wrote 40+ focused essays on growing spaces, reconstructed memory, cache-as-cognition, and spatial etiquette.",
    },
    turningPoint: {
      zh: "思想体系首次成形，紧接着把目光转向一个更极端的测试：能否让一整本书的内容直接长成可进入的空间？",
      en: "With the conceptual frame in place, I pushed it to an extreme test: letting entire books grow into navigable spaces.",
    },
    works: ["t2"],
    companions: ["实时交互原型", "Flipook", "空间礼仪系列长文"],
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
      zh: "一个月落成 RingBook、MuseumBook、万卷等空间阅读作品；底层并行验证分布式文件心智原型、按需切片读取与 3D 场景装配线，写下《别做静态图》《验收标准》。",
      en: "Shipped RingBook, MuseumBook, and WanJuan alongside filesystem-mind prototypes, on-demand context slicing, and 3D assembly experiments, codifying Do Not Build Static Diagrams and Acceptance Criteria.",
    },
    turningPoint: {
      zh: "静态知识空间化见顶——人不翻页世界就静止；而底层系统实验结构严谨却缺普通人的进入入口，同时也首次暴露了模拟测试脱离真实运行的隐患。",
      en: "Static book worlds froze without page turns, backend prototypes lacked a human doorway, and mock tests began hinting at evaluation blind spots.",
    },
    works: ["e2", "museum", "wanjuan"],
    companions: ["多形态数字书", "文件心智原型", "按需切片检索", "3D 场景装配线"],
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
      zh: "写出一批核心理论长文（《文件原生心智》《杏仁核》《可反悔的智能》《RSI》《机器的进化在环境》）；交付《人工生命史》143 节点交互展、空间位置场解码、诗经长卷与可插拔历史叙事装置。",
      en: "Wrote the core long-form essays (File-Native Mind, Amygdala, Revisable Agents, RSI, Machine Evolution in Environments) and built ALife History, spatial place-cell decoding, Shijing Scroll, and pluggable historical scenarios.",
    },
    turningPoint: {
      zh: "在人工生命实验后推翻纯「自底向上」，转向「从中间往上、不够再往深挖」；确立「文件即身体 + 上下文组装器越往上越确定」的架构定律。",
      en: "Overturned pure bottom-up in favor of “from the middle upward” and locked in the file-as-body + deterministic-assembler hierarchy.",
    },
    works: ["e3"],
    companions: ["诗经长卷", "空间位置场解码", "可插拔叙事装置", "核心理论长文群"],
    articleId: "machine-evolution-in-environment",
    articleLabel: { zh: "《机器的进化在环境》", en: "Machine Evolution in Environments" },
  },
  {
    id: "stage-6",
    index: "06",
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "局部视角、因果可追与创作者自检", en: "Partial Sight, Traceable Causality & Maker Audits" },
    problem: {
      zh: "验证四件事：复杂导演编排能否 100% 追因、角色记忆能否真正改写决策、有限代谢代价能否逼出感官偏好，以及早期创作者原型如何在真实预算和独立验证下工作。",
      en: "Tested four concrete claims: 100% causal traceability, memory-driven branching, metabolic sensory trade-offs, and how an early authoring mind behaves under real budgets and independent audits.",
    },
    built: {
      zh: "连续交付 wode（四泳道 17 决定 / 0 孤儿）、上线可玩作品《竹子·推门·旱》、跑完 14 轮《子非鱼》无物种硬编码演化池塘，并在生生早期原型 ShengX 中搭出史料与预算可见的创作者工作台及独立盲测。",
      en: "Shipped wode (17 decisions, 0 orphans), playable Zhuzi: Drought, 14 rounds of Zifeiyu’s metabolic pond, and ShengX—an early ShengSheng maker desk pairing source texts and budgets with independent audits.",
    },
    turningPoint: {
      zh: "问题彻底转向创造者本身：从替世界里的生物设计感官，转向给造世界的心智建立身体、经历与独立验证纪律。",
      en: "The question shifted cleanly onto the maker itself: giving the world-building mind its own body, lived history, and independent evaluation boundary.",
    },
    works: ["wode", "t3", "t4", "e4"],
    companions: ["历史世界引擎原型", "玩法结构抽象", "独立评测套件"],
    articleId: "frome-2026-07-14-09-17",
    articleLabel: { zh: "《资源人格》", en: "Resource Persona" },
  },
  {
    id: "stage-7",
    index: "07",
    period: { zh: "2026.11 — 2027.01", en: "Nov 2026 – Jan 2027" },
    title: { zh: "生生多轮原型迭代与系统分层定型", en: "ShengSheng Prototype Iterations & Architectural Crystallization" },
    problem: {
      zh: "如何把感知、记忆、视角、体验建模与自主创作整合成一套可长期运行、可复现、可审计，并能在真实交互中发育的机器心智系统？",
      en: "How to unify perception, memory, point of view, experience modeling, and authorship into one long-running, auditable, developmental machine mind?",
    },
    built: {
      zh: "围绕「生生」连续完成了四轮不同侧重的原型迭代：体验语言原型确立「体验 = 实际 − 预期」；桌面书房原型检验了长期驻留、自动验收盲区与前缀缓存成本规律；活体时空与视角盲区原型攻克了静默兜底、跨场景泄漏与局部盲区镜头；极简内核原型验证了确定性底座。最终清晰分层为内核层、以 Freestyle 为代表的信号端以及公开创作运营层，并定稿 44 条数字生命原则。",
      en: "Ran four focused prototype generations of ShengSheng: an experience-language prototype defining Experience = reality − expectation; a resident desktop prototype testing long runs, audit blind spots, and prefix-cache economics; living-world and blind-spot POV prototypes resolving fallback traps and state leaks; and a minimal kernel prototype. These crystallized into the kernel, Freestyle and other signal surfaces, and the public creation layer alongside 44 digital-life principles.",
    },
    turningPoint: {
      zh: "同一主体从书案读原件、离页后台唤醒并回到原稿的主链路及离线确定性回放已通；眼下攻坚的是主心智自主改写上下文组装、派生模型子代理、闲时做梦与长程心智变化实证。",
      en: "Cross-session wake/return and deterministic offline replays pass; active frontiers are autonomous context assembly, model sub-agents, idle dreaming, and proven long-horizon behavioral growth.",
    },
    works: ["a1"],
    companions: ["体验语言原型", "桌面书房原型", "活体时空与盲区视角原型", "极简内核原型", "44 条数字生命原则"],
    articleId: "file-native-agent-resource-constrained-mind",
    articleLabel: { zh: "《文件原生心智》", en: "File-Native Mind" },
  },
];

export const CONVERGENCE_HOPS: readonly ConvergenceHop[] = [
  {
    id: "hop-enacture",
    period: { zh: "2026.11 初", en: "Early Nov 2026" },
    name: { zh: "第一轮原型 · 体验语言与知识映射", en: "Iteration I · Experience Language & Knowledge Mapping" },
    scale: { zh: "体验定义与交互原型", en: "Experience model & prototype" },
    problem: {
      zh: "怎样把抽象知识映射成可交互世界，并用一句话界定作品为什么让人产生真实感触？",
      en: "How to map knowledge into interactive worlds and define what makes a work genuinely land?",
    },
    built: {
      zh: "写定体验公式「体验 = 世界实际发生的 − 玩家以为会发生的」，做出都江堰知识映射原型，明确界面就是持续接收输入并更新下一步可交互内容。",
      en: "Formulated Experience = reality − expectation, prototyped Dujiangyan knowledge mapping, and defined interaction as continuously updating the next actionable state.",
    },
    lesson: {
      zh: "作品价值不在信息堆砌，而在不断制造可感知的预期落差与真实反馈。",
      en: "Value comes from felt expectation gaps and genuine feedback, not dumping information.",
    },
  },
  {
    id: "hop-borned",
    period: { zh: "2026.11", en: "Nov 2026" },
    name: { zh: "第二轮原型 · 桌面书房与缓存成本实测", en: "Iteration II · Resident Desktop Study & Cache Economics" },
    scale: { zh: "macOS 桌面端完整原型", en: "Resident macOS desktop prototype" },
    problem: {
      zh: "把生生做成装在桌面端长期运行的完整原型，检验自动验收、权限隔离与上下文裁剪在真实运行里到底靠不靠谱。",
      en: "Ship a resident desktop build of ShengSheng to stress-test automated verification, isolation, and context pruning under live runs.",
    },
    built: {
      zh: "完成桌面端封装、运行隔离与约束盘点（梳理出二十余处模型调用与上百条人工硬限制），并做了多轮真人试玩与上下文缓存对照实验。",
      en: "Built a resident macOS app with isolated runtimes, audited dozens of model calls and over a hundred hardcoded constraints, and ran live playtests plus prompt-caching benchmarks.",
    },
    lesson: {
      zh: "暴露了自动化测试全通却掩盖实机空白与交互阻断的问题，并实证「盲目裁减提示词反而更贵」：破坏前缀缓存后输入成本反涨 7%–26%。",
      en: "Exposed passing automated suites that hid blank or blocked real screens, and proved naive context pruning broke prefix caching and raised costs by 7%–26%.",
    },
  },
  {
    id: "hop-supergame-imago",
    period: { zh: "2026.12 上中旬", en: "Early–Mid Dec 2026" },
    name: { zh: "第三轮原型 · 活体创作管线与视角盲区", en: "Iteration III · Living Creation Pipeline & Blind-Spot POV" },
    scale: { zh: "多模态创作与局部视角原型", en: "Multimodal works & POV prototypes" },
    problem: {
      zh: "多模态作品管线怎样防止静默兜底模板覆盖新创作、杜绝跨场景信息泄漏？创作者心智怎样摆脱「点一下才吐几个方块」的工具感？",
      en: "How to stop silent fallback templates from overwriting new works, prevent cross-scene state leaks, and move beyond push-button toy outputs?",
    },
    built: {
      zh: "围绕游戏、短片与音乐多轮实测，把并发阻塞、后场未目击泄漏与硬编码兜底覆盖等真实缺陷全部固化为永久回归校验，并在视角原型中引入显式盲区镜头与「生命 → 经历 → 作者 → 作品」连续链路。",
      en: "Stress-tested game, short-film, and music generation—turning concurrency starvation, unseen-event leaks, and fallback overrides into permanent regression guards, and introducing explicit blind-spot POV lenses linking life, experience, author, and work.",
    },
    lesson: {
      zh: "所有静默兜底都会伪装成作品在运转；必须先给创作者建立真实感知与显式失败边界，再谈生成。",
      en: "Silent fallbacks masquerade as working creation; creators need genuine perception and honest failure paths first.",
    },
  },
  {
    id: "hop-nesp-three-repos",
    period: { zh: "2026.12 下旬 — 2027.01", en: "Late Dec 2026 – Jan 2027" },
    name: { zh: "第四轮定型 · 极简确定性内核与模块分层", en: "Iteration IV · Minimal Deterministic Kernel & Layered Modules" },
    scale: { zh: "确定性底座 · 2,210 次离线回放复现", en: "Deterministic core · 2,210 offline replays" },
    problem: {
      zh: "去掉此前原型中层层叠叠的宿主硬编码，用最小确定性内核撑起总心智、启发式规则、信号端与开放创作管线。",
      en: "Remove layers of host hardcoding into a minimal deterministic kernel beneath the master mind, heuristic rules, signal surfaces, and open creation pipelines.",
    },
    built: {
      zh: "先验证以「文件 / 进程 / 触发器 / 通道」四原语和毫秒级急停为核心的极简运行时，随后将系统清晰分层为确定性内核、以 Freestyle 棉纸书案为代表的信号端以及公开创作运营层，跑通离页后台唤醒与原位返回。",
      en: "Validated a minimal four-primitive runtime (File / Process / Trigger / Channel) with fast emergency braking, then separated the deterministic kernel, signal surfaces led by Freestyle, and public creation layer—passing end-to-end wake and return.",
    },
    lesson: {
      zh: "内核守住极简、可读与确定性，把演化空间、界面编排与作品创作真正还给总心智本身。",
      en: "Keep the kernel minimal, readable, and deterministic so evolution, UI orchestration, and authorship belong to the mind.",
    },
  },
];

export const SYSTEMIC_LESSONS: readonly SystemicLesson[] = [
  {
    index: "01",
    title: { zh: "自检失真与模拟替代", en: "Misleading Self-Tests & Mock Paths" },
    evidence: {
      zh: "早期轮询实验出现持续空跑模型却零记忆沉淀；早期创作者评测曾绕过真模型报出全过；桌面原型自动检查通过时实机交互界面却被阻断。",
      en: "Early polling burned full contexts without storing memory; early maker evals passed on offline fallbacks; desktop test suites passed while real UI interactions were blocked.",
    },
    rule: {
      zh: "修改者不能同时是裁判，真实端到端实测与人工核查永远高于自动通过报告。",
      en: "Editors cannot judge themselves; live end-to-end inspection always overrides automated pass scripts.",
    },
  },
  {
    index: "02",
    title: { zh: "记忆只写不读与上下文漏泄", en: "Write-Only Diaries & State Leaks" },
    evidence: {
      zh: "早期《竹子》演示写满角色日记却从不读进决策；多场景原型里曾出现后场未目击角色读到前场动作的状态泄漏。",
      en: "Early Zhuzi logged unread character diaries; multi-scene prototypes leaked unseen actions across scenes.",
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
      zh: "创作原型里硬编码兜底模板曾悄无声息覆盖新作品；早期习惯追踪曾把系统自己重复生成的提示误当成用户偏好。",
      en: "Hardcoded fallback templates silently overwrote newly created works; early trackers mistook repeated self-prompts for user preferences.",
    },
    rule: {
      zh: "宁可显式暴露失败，绝不用静默模板伪造成功；严格区分用户输入与系统自产回声。",
      en: "Fail loudly rather than masking breaks with fallback templates, and separate user input from self-echoes.",
    },
  },
  {
    index: "04",
    title: { zh: "盲目裁剪反而更贵（缓存经济反直觉）", en: "Naive Context Pruning Costs More" },
    evidence: {
      zh: "桌面原型两次对照实测：强行缩减推送条数或砍半首条提示词后，前缀缓存被频繁打碎，输入成本反而上涨 7%–26%。",
      en: "Two controlled desktop benchmarks showed aggressively shrinking items or halving the opening prompt shattered prefix caching and raised input costs by 7%–26%.",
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
      zh: "3D 书园与高对比空间书房视觉冲击强但单屏阅读密度低；纯算法解码做到极高精度却回答不了人从哪儿进去日常共处。",
      en: "3D libraries looked striking yet fatigued long reading; precise decoding experiments still lacked a calm daily doorway.",
    },
    rule: {
      zh: "回到安静克制的棉纸与清晰结构——界面首先服务注意力与长期相处，而非一次性奇观。",
      en: "Return to calm paper and clear hierarchy: interfaces serve attention and long companionship, not spectacle.",
    },
  },
  {
    index: "06",
    title: { zh: "重复搭壳导致复杂性失控", en: "Shell Proliferation & Complexity Creep" },
    evidence: {
      zh: "同一核心想法在一年内多次推倒重开，每轮都在前端壳子与宿主编排里堆出大量难以维护的耦合逻辑。",
      en: "Rebuilding the same core idea repeatedly accumulated heavy, tightly coupled host orchestration inside every wrapper.",
    },
    rule: {
      zh: "强制把确定性内核压到最小并设立明确边界，让上层演化空间与底层稳定性彻底解耦。",
      en: "Keep the deterministic kernel strictly bounded so upper-layer evolution stays decoupled from core stability.",
    },
  },
  {
    index: "07",
    title: { zh: "长程自主与真实心智改变尚未完证", en: "Long-Horizon Behavioral Growth Still Open" },
    evidence: {
      zh: "44 条原则当前自检为 13 已通 / 20 半通 / 11 未做，主心智派生模型子代理仍受限于安全锁，长程真实相处后自主编排界面与持续心智演化的对照实证尚在推进。",
      en: "Of 44 principles, 13 pass, 20 are partial, and 11 remain unbuilt; model sub-agent spawning remains gated and long-horizon proof of autonomous layout and lasting behavioral change is ongoing.",
    },
    rule: {
      zh: "把「已跑通」与「待证明」敞开并列，不把阶段预演写成终点结论。",
      en: "State proven runs and open frontiers side by side—never present a rehearsal as a finished proof.",
    },
  },
];
