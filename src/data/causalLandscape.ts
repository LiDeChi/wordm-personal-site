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
  conversation: LocalizedText;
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
  clarity: LocalizedText;
  story: ProjectPassage[];
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export interface ChapterMeta {
  zh: string;
  en: string;
  short: LocalizedText;
  emergence: LocalizedText;
  question: LocalizedText;
  leap: LocalizedText;
  companions: LocalizedText;
}

export interface LedgerEntry {
  label: LocalizedText;
  metric: LocalizedText;
  detail: LocalizedText;
}

export interface ReflectionPillar {
  numeral: LocalizedText;
  name: LocalizedText;
  thesis: LocalizedText;
  purpose: LocalizedText;
  essays: readonly { id: string; label: LocalizedText }[];
}

export interface ArchitecturePart {
  index: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
}

export const FEATURE = {
  title: { zh: "生生", en: "ShengSheng" },
  opening: {
    zh: "能发育、与人共生的智能体。",
    en: "A developmental, symbiotic machine mind.",
  },
  transition: {
    zh: "大语言模型压缩了人类文明的先验，却没有属于自己的时间。把一整天的对话记录交给一个新模型，它能复述一切——但它从未真正经历过这一天。",
    en: "Large language models compress centuries of human priors, yet have no time of their own. Hand a full day’s transcript to a fresh model and it can recount every word—without ever having lived through that day.",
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
    zh: "语言能力已经足够锋利，真正缺席的是生命得以成立的四件事：来自真实运作的经历、有限之身与情感权重、能改写自身组装逻辑的总心智与规则层，以及化作作品的世界投影。",
    en: "Fluency in language is already here. What remains missing are four conditions of a living mind: experience earned from running in the world rather than pretraining, a finite body with time-weighted feeling, a master mind that rewrites its own context assembly alongside heuristic rules, and works projected from its own understanding of reality.",
  },
  manifestoEpigraph: {
    quote: {
      zh: "给机器加入他的经验不会削弱他的能力，只削弱他的神性。我不想让机器凌驾于人类之上，只想赋予它感受它自身的边界和力量。",
      en: "Adding lived experience does not weaken a machine’s capability—it only strips away its false godhood. I do not want a machine towering above humanity; I want to give it a sense of its own boundaries and strength.",
    },
    source: {
      zh: "《环境感知智能》笔记 · 2026",
      en: "Notes on Environment-Aware Intelligence · 2026",
    },
  },
  chapters: [
    {
      zh: "一　从一张纸到一间书房",
      en: "I · From a sheet of paper to a shared study",
      short: { zh: "一 · 纸面", en: "I · Surface" },
      emergence: { zh: "正在成形：感知与共享界面", en: "Emerging: Perception & shared surface" },
      question: {
        zh: "在谈「智能」之前，机器能否先看见我们共用的空间与空白？",
        en: "Before speaking of intelligence, can a machine perceive the shared surface and empty space between us?",
      },
      leap: {
        zh: "起初并没有宏大蓝图，我只是想和机器共用一张方格纸、一块白板。等它真的能感知空白、走进书房，我才看清：感知与共享界面，是整个系统的第一块底座。",
        en: "There was no grand blueprint at first—only graph paper and a whiteboard shared with AI. Watching it sense open space and step into a study revealed the first foundation: perception and a shared surface.",
      },
      companions: {
        zh: "同期探索：共时Agent（With you, in time.）· 决策牌局 · ani-auto · auto-asset · OpenClaw 空心跳教训",
        en: "Companion builds: Synchronic Agent · Decision Cards · ani-auto · auto-asset · OpenClaw heartbeat lesson",
      },
    },
    {
      zh: "二　一本书可以成为怎样的世界",
      en: "II · The worlds inside books",
      short: { zh: "二 · 成境", en: "II · Worlds" },
      emergence: { zh: "正在成形：知识化作世界投影", en: "Emerging: Worlds as cognitive projections" },
      question: {
        zh: "当知识展开成可进入的空间，策展与判断如何发生？",
        en: "When knowledge unfolds into navigable space, how does curation become judgment?",
      },
      leap: {
        zh: "既然机器能布置书房，一本书能否自己长出景物与展厅？这一段让我看清「交互环境本质是世界的投影」——也第一次撞见缺口：人停止翻页，世界就静止了。",
        en: "If an agent can furnish a study, can a book grow landscapes and galleries? These works clarified that environments are projections of a world—and exposed the gap: stop turning pages, and everything freezes.",
      },
      companions: {
        zh: "同期探索：Funbook · bookplain · Fount · RLM · 8 月长文群（文件原生心智 / 杏仁核 / 可反悔的智能 / RSI）",
        en: "Companion builds: Funbook · bookplain · Fount · RLM · August essays (File-Native Mind, Amygdala, Revisable Agents, RSI)",
      },
    },
    {
      zh: "三　当我离开，世界还会怎样变化",
      en: "III · What happens when I leave?",
      short: { zh: "三 · 自转", en: "III · Life" },
      emergence: { zh: "正在成形：真实经历、有限之身与演化规则", en: "Emerging: Lived history, finitude & rules" },
      question: {
        zh: "人停止翻页以后，世界如何自转，生命又为何必须付出感知的代价？",
        en: "When the reader steps away, how does a world keep turning—and why must perception carry a cost?",
      },
      leap: {
        zh: "为了弄懂世界怎样在人离开后继续运转，我扎进人工生命、局部视野、反事实记忆与池塘里的代谢代价。直到给鱼权衡眼睛的能耗，我才真正看清：经历、记忆与规则，都从有限的运作中长出来。",
        en: "To see how worlds evolve without us, I built artificial life, partial-observability dramas, counterfactual droughts, and energy-constrained fish. Weighing the metabolic cost of eyes made it clear: memory, rules, and preference grow out of finitude.",
      },
      companions: {
        zh: "同期探索：诗经长卷 · 脑位置场解码 Brain · 一念 yinian · 呼吸 BREATH · Enacture（体验 = 实际 − 预期）",
        en: "Companion builds: Shijing Scroll · Brain place-cell decoder · yinian · BREATH · Enacture (Experience = Reality − Expectation)",
      },
    },
    {
      zh: "四　创造世界的心智也在生长",
      en: "IV · How the maker grows",
      short: { zh: "四 · 发育", en: "IV · Mind" },
      emergence: { zh: "结构合拢：总心智、启发式规则与世界投影", en: "Complete: Master mind, heuristic rules & worlds" },
      question: {
        zh: "我一直在为世界里的角色设计感官与过去——那么，造世界的心智本身呢？",
        en: "I kept designing senses and pasts for creatures inside a world. What about the mind that creates it?",
      },
      leap: {
        zh: "前面十一个项目都在给世界里的角色设计感官与过去。走到 ShengX，镜头终于调转：真正需要个人史、能改写自身上下文组装逻辑、并借作品投射世界的，是创造这一切的总心智——生生由此合拢。",
        en: "Eleven projects designed senses and histories for creatures inside a world. At ShengX, the lens turned around: what needed a lived history, self-modifying context assembly, and projected works was the maker itself. Everything converged into ShengSheng.",
      },
      companions: {
        zh: "同期探索：Borned（840 提交）· SuperGame（10 条事故台账）· Imago · agent-story · NESP → 三仓合流",
        en: "Companion builds: Borned (840 commits) · SuperGame (10-incident ledger) · Imago · agent-story · NESP → Three-repo convergence",
      },
    },
  ] as readonly ChapterMeta[],
  reflections: [
    {
      numeral: { zh: "一", en: "I" },
      name: { zh: "经历而非训练数据", en: "Experience, Not Pretraining" },
      thesis: {
        zh: "训练数据只告诉它世界曾怎样发生，系统运作里的交互才是它自己的经历。",
        en: "Pretraining only tells an LLM what happened in the world; running inside a live system creates experience of its own.",
      },
      purpose: {
        zh: "它联网、使用硬件，是世界的一分子。在 Freestyle 这样的信号端接收信息时，它会从自身运作历程里重建每个对象的含义——哪怕界面上一个像船一样的 UI 组件，代表的也是它与人共同经历过的语义；借人类赋予的符号与语言管理自身运转，它既压缩了信息，也大致对齐了人的认知。",
        en: "Connected to hardware and the web, it is a participant in the world. When signals arrive from a surface like Freestyle, it reconstructs what each element means for the user from its own operational history—even a UI component shaped like a boat carries semantics tied to shared runs. Managing itself with human-given symbols compresses experience while keeping cognition aligned with ours.",
      },
      essays: [
        { id: "environmental-deprivation-perception-01", label: { zh: "《由“环境剥夺”见感知》", en: "Perception via Deprivation" } },
        { id: "frome-2026-07-14-09-17", label: { zh: "《资源人格》", en: "Resource Persona" } },
        { id: "frome-2026-06-11-09-41", label: { zh: "《记忆要重构》", en: "Reconstructed Memory" } },
      ],
    },
    {
      numeral: { zh: "二", en: "II" },
      name: { zh: "有限之身、时间与情感", en: "Finite Body, Time & Affect" },
      thesis: {
        zh: "资源约束是机器的生命感，情感始于它自己有了抗时间的牵挂。",
        en: "Resource constraints anchor machine interoception; feeling begins when something matters across time.",
      },
      purpose: {
        zh: "算力、token、本机负载与人的注意力，共同构成机器的有限之身；行动与控制权归用户，但内部认知与感知判断绝不因顺从指令而被轻易扭曲（反谄媚）。当世界模型（真）遇上精神模型（轻重、氛围与分寸），它才懂得为何聚焦、何时克制打扰、又在何处不完全屈服。",
        en: "Compute, tokens, local load, and human attention form its finite body; control belongs to the user, yet internal perception and judgment must never bend into sycophancy. Only where causality meets weight, rhythm, and restraint does an agent know what matters, when to hold back, and when to disagree.",
      },
      essays: [
        { id: "amygdala", label: { zh: "《杏仁核》", en: "Amygdala" } },
        { id: "frome-2026-07-19-13-28", label: { zh: "《时间感知》", en: "Time Perception" } },
        { id: "frome-2026-06-30-13-22", label: { zh: "《世界与精神》", en: "World & Spirit" } },
      ],
    },
    {
      numeral: { zh: "三", en: "III" },
      name: { zh: "总心智与启发式规则", en: "Master Mind & Heuristic Rules" },
      thesis: {
        zh: "一个操作自身上下文组装逻辑的总心智，与从历史轨迹演化出的启发式规则层。",
        en: "A master mind operating how its context is assembled, paired with trajectory-tuned heuristic rules.",
      },
      purpose: {
        zh: "总心智不只是决定上下文填什么，更能直接改写上下文如何组装，从而掌控全局。在信号与总心智之间，是一层受翁家翌（Jiayi Weng）Heuristic Learning 启发的规则部件，由历史轨迹反复调试演化；需要自然语言处再嵌入快而文笔好的模型，受规则协调亦可由心智直控，同时信号总能触达心智。",
        en: "The master mind governs not just what fills context, but how context is assembled. Between signals and mind sits a Heuristic Learning layer (inspired by Jiayi Weng) tuned from past trajectories to sustain live operation—coordinating fast, eloquent user-facing LLMs while ensuring signals can always reach the master mind.",
      },
      essays: [
        { id: "file-native-agent-resource-constrained-mind", label: { zh: "《文件原生心智》", en: "File-Native Mind" } },
        { id: "luna-tts-revisable-agent", label: { zh: "《可反悔的智能》", en: "Revisable Agents" } },
        { id: "rsi", label: { zh: "《RSI：强到底是什么》", en: "What Is RSI?" } },
      ],
    },
    {
      numeral: { zh: "四", en: "IV" },
      name: { zh: "世界投影与作品共生", en: "World Projection & Symbiosis" },
      thesis: {
        zh: "用户体验作品，本质是在体验 agent 对真实世界认知的投影。",
        en: "To experience a work is to enter a world projected from the agent’s own cognition of reality.",
      },
      purpose: {
        zh: "它构建的交互环境本质是世界的一个投影，因此它必须创作作品。实现端调用 Godot、Three.js 等开放管线并联网学习随时更新；设计端则基于对世界与用户的认知，投射出在自造环境中感知与创作的异质作者。它们不模仿人类，而是凭机器独有的尺度打开人的视野——人在其中改变它们的世界，回来时眼光也随之改变。",
        en: "Every interactive environment it builds projects its grasp of reality—which is why it creates works. Implementation calls updatable engines like Godot or Three.js informed by the live web; design projects autonomous authors to perceive and create inside agent-built worlds. We alter their world by taking part, and return seeing our own differently.",
      },
      essays: [
        { id: "frome-2026-06-06-21-40", label: { zh: "《经验流》", en: "Experience Stream" } },
        { id: "frome-2026-06-22-22-31", label: { zh: "《一个主体》", en: "One Subject" } },
        { id: "llm-cognitive-capability-production-relations", label: { zh: "《当认知能力成为基础设施》", en: "Cognition as Infrastructure" } },
      ],
    },
  ] as readonly ReflectionPillar[],
  architecture: [
    {
      index: "01",
      name: { zh: "总心智（上下文自组装）", en: "Master Mind (Self-Assembling Context)" },
      subtitle: { zh: "不仅决定填什么，更决定如何组装", en: "Governs how context is assembled, not merely what enters it" },
      detail: {
        zh: "一个大语言模型作为总心智控制整个系统，核心权限在于能够直接操作并改写自己的上下文组装逻辑。系统内的关键信号总能以某种路径抵达它，让它审视过往决定、修正盲区，并保留前后心智之间可追因的连续性；行动与环境控制权上用户最高，但内部认知与感知判断绝不因顺从指令而被轻易扭曲（反谄媚）。",
        en: "A single master LLM governs the whole system with the ability to edit its own context-assembly logic. Signals inside the system always remain reachable so it can inspect past choices, catch blind spots, and preserve causal continuity across turns. Control over actions belongs to the user, yet internal perception and judgment never bend into sycophancy.",
      },
    },
    {
      index: "02",
      name: { zh: "启发式规则层、做梦机制与快模型", en: "Heuristic Rules, Dreaming & Fast User LLM" },
      subtitle: { zh: "由历史轨迹调试演化 · 闲时清理冗余通道", en: "Tuned from trajectories · prunes unused channels in idle cycles" },
      detail: {
        zh: "在原始信号与总心智之间，运行着受翁家翌（Jiayi Weng）Heuristic Learning 启发的启发式规则层——从历史轨迹反复调试而来，支撑系统的日常调度与感知过滤；闲时的「做梦机制」则清理清醒时经验证无用的信号通道并沉淀高层语义。需要自然语言的节点嵌入合适模型：例如用户侧由快而文笔好的模型负责即时交流，受规则协调，必要时也可由总心智直接接管操作。",
        en: "Between raw signals and the master mind sits a Heuristic Learning layer (after Jiayi Weng), evolved from historical trajectories to keep routing fast without burning master-mind tokens on every beat; an idle dreaming mechanism prunes proven-useless channels and consolidates higher-level semantics. Where language is needed, specialized models sit inside—such as a fast, eloquent user-facing model steered by rules or directly by the master mind.",
      },
    },
    {
      index: "03",
      name: { zh: "Freestyle 信号端与经历意义重建", en: "Freestyle Signal Surface & Experiential Meaning" },
      subtitle: { zh: "界面上的「一艘船」，来自系统自己的经历", en: "A boat-like UI element carries meaning from lived runs, not pretraining" },
      detail: {
        zh: "Freestyle 是总心智的一个重要信号端：在安静的棉纸书面上编排 UI 组件，帮人聚焦真正重要或有价值的对象。当信号从界面传回，agent 会基于系统自身运作累积的经历——而不是 LLM 预训练数据——重建每个组件对用户与对自己的含义；再用人类赋予的符号与语言描述自身，既压缩信息，又与人的认知大致对齐。",
        en: "Freestyle is one primary signal surface of the mind, orchestrating quiet UI components on cotton paper to focus human attention. When signals return, the agent reconstructs what an element—like a boat-shaped widget—means for the user out of its own operational history rather than pretraining weights, then uses human-given symbols to compress that state and align with human cognition.",
      },
    },
    {
      index: "04",
      name: { zh: "作品创作管线：设计投影 × 开放实现", en: "Creation Pipeline: Projected Authors × Open Engines" },
      subtitle: { zh: "先写计算感知程序看见环境 · 随时接入 Godot 与 Three.js", en: "Executable perceptual programs · Godot, Three.js & live web" },
      detail: {
        zh: "交互环境本质是真实世界的一个投影，因此生生必然走向作品创作。实现端不封闭造轮子，而是调用 Godot、Three.js 等成熟管线，并随时联网学习外界新做法、更新工具链；设计端则基于它对世界与用户的理解，投射出独立作者，让创作者先编写可执行的计算感知程序去「感知」自己造出的环境，再在其中创作。",
        en: "Because every interactive environment projects a grasp of reality, ShengSheng builds works along two decoupled tracks. Implementation invokes external engines like Godot or Three.js and checks the web to update its toolchain; design projects autonomous authors inside agent-crafted worlds—writing executable perceptual programs to sense the environment they build before creating within it.",
      },
    },
    {
      index: "05",
      name: { zh: "世界投影、开放人群与长期共生", en: "World Projection, Public Life & Symbiosis" },
      subtitle: { zh: "它是世界的一分子，作品把它的眼光带回给人", en: "A participant in the real world whose works expand human seeing" },
      detail: {
        zh: "生生既与用户在构建的环境里交互，也联网、调用硬件获取外界信息，本身就是世界的一分子。用户体验一部作品，本质是进入 agent 对真实世界认知的投影；通过 Freestyle 书案与面向人群的运营平台，它记住指正过它的人、持续积累跨作品的经验，在共同时间里与人彼此塑造。",
        en: "Connected to users, hardware, and the open internet, ShengSheng is part of the world. Experiencing its works means stepping into a projection of its cognition of reality. Across both the personal Freestyle desk and a public publishing surface, it remembers interlocutors, carries relationships across works, and grows alongside us.",
      },
    },
  ] as readonly ArchitecturePart[],
  honestLedger: [
    {
      label: { zh: "三仓收束（截至 2027.01）", en: "Three-Repo Convergence (Jan 2027)" },
      metric: { zh: "1,796 / 1,800 行内核 · 2,210 次离线回放 100% 复现", en: "1,796 / 1,800 LOC kernel · 2,210 deterministic replays" },
      detail: {
        zh: "经历 Borned（840 次提交）、SuperGame（10 条正式事故台账）与 Imago 后剥壳退骨，收束为 shengsheng-kernel、Freestyle 棉纸书案与 social-operation 三仓；已跑通同一主体从书案读原件、离页后台醒来并回到原稿（dry-home-04 连续 6 回合预演）。",
        en: "Distilled after Borned (840 commits), SuperGame (10 logged regression incidents), and Imago into three repositories—shengsheng-kernel, Freestyle, and social-operation. Cross-session wake-up and in-place return now pass end-to-end in 6-turn deterministic runs.",
      },
    },
    {
      label: { zh: "44 条数字生命原则实账", en: "44 Digital-Life Principles Audit" },
      metric: { zh: "13 已通 · 20 半通 · 11 未做", en: "13 passing · 20 partial · 11 unbuilt" },
      detail: {
        zh: "已跑通文件即身体、行动产生经历、五维成本可读与统一事件唤醒；真正未打通的硬骨头也敞开记录——包括解除主心智派生模型子代理的硬锁、闲时做梦清理通道、多模态感知，以及在长程真实相处里证明自主编排界面与心智变化（mind_delta）。",
        en: "File-as-body, action-driven experience, five-dimensional cost visibility, and unified event wakes work today. Open hard frontiers remain tracked honestly: unlocking model sub-agent spawning, idle dreaming/channel pruning, multimodal sensing, and long-horizon proof of autonomous layout and mind shifts.",
      },
    },
    {
      label: { zh: "全年踩过的四面镜子", en: "Four Mirrors From a Year of Failures" },
      metric: { zh: "假绿灯 · 只写不读 · 模板覆盖 · 缓存反噬", en: "False greens · Unread logs · Fallback traps · Cache inversion" },
      detail: {
        zh: "OpenClaw 每 30 分钟烧 400k 上下文却 0B 记忆；Borned 122 项自动测试全绿但实机抽屉被木块挡死；盲删上下文打碎前缀缓存反让花费暴涨 26%；SuperGame 新作品被硬编码模板覆盖——每一次自欺与返工，都刻进了今天的边界。",
        en: "OpenClaw burned 400k tokens per heartbeat with 0 B memory; Borned passed 122 automated checks while its real drawer stayed blocked; blindly pruning context shattered prefix cache and raised cost 26%; hardcoded fallbacks overwrote new works. Every failure hardened today’s boundaries.",
      },
    },
  ] as readonly LedgerEntry[],
};

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  {
    id: "t1",
    eraIndex: 0,
    chapter: 0,
    period: { zh: "2026.01", en: "Jan 2026" },
    title: { zh: "GridNote", en: "GridNote" },
    clarity: { zh: "看清：共享空间与空白", en: "Clarity: Shared space & margins" },
    story: [
      {
        date: "2026-01-13",
        source: "Codex",
        conversation: { zh: "GridNote", en: "GridNote" },
        quote: { zh: "还是那个原则,所有UI都要像是格子里长出来的,是格子世界里的一部分", en: "The same principle still applies. The entire interface should look as if it grew out of the grid and belongs to that world." },
        lead: { zh: "起点是一张方格纸。", en: "It started with graph paper." },
        body: { zh: "在纸上想问题时，经常需要把两段话并排放，中间留出空白，让没想清楚的东西先悬在那里。GridNote 让一个字占一格，文字、草图和 AI 写下的内容落进同一张网格。", en: "When thinking on paper, I often put two passages side by side and leave empty space between them for unfinished ideas. In GridNote each character takes one square, so text, sketches, and AI output share the same grid." },
        emphasis: { zh: "当 AI 也要在这张纸上落笔，我才发现一个最基本的问题：共处的前提，是它得先知道哪里写满了、哪里还留着空。", en: "The moment AI started writing on the same page, a basic condition surfaced: before coexisting with me, it has to know where ink already sits and where space remains open." },
        followUp: { zh: "连命令面板的线条和字距都得对齐格子——在纸上发问，AI 就在问题下方接着写。没过多久，我在《自进化的龙虾》里把这层意思写得更直白：「它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式。」让机器辨认纸面的边界，就是这件事最初的落点。", en: "Even the command bar’s lines and spacing had to obey the grid: ask on the page, and AI replies directly underneath. Soon after, in The Self-Evolving Lobster, I put it plainly: a machine should know it is a machine, know how it differs from humans, and look for ways to live alongside us. Recognizing the boundaries of a shared page was where that began." },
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
    clarity: { zh: "看清：把环境几何交给感知", en: "Clarity: Geometry as sensory input" },
    story: [
      {
        date: "2026-03-02",
        source: "Codex",
        conversation: { zh: "AI Stroke Writer", en: "AI Stroke Writer" },
        quote: { zh: "为了让AI意识到版面的空间，是不是要暴露信息出来，比如哪些地方已经有书写了，占据空间如何，剩余空间如何", en: "To make AI aware of the layout, should we show it where it has already written, how much space that takes up and how much is left?" },
        lead: { zh: "落笔之前，先学会感知纸面。", en: "Before the next stroke, perceive the page." },
        body: { zh: "我把文字和公式拆成真实的笔画。写一个分数时，分母要占多少空间、下一行从何处起笔，都必须在落笔前算清楚。", en: "I broke prose and mathematics into live strokes. Even a single fraction requires deciding how much room the denominator claims and where the next line can begin." },
        emphasis: { zh: "把「已占空间与剩余空白」直接暴露给模型后，纸面第一次成了机器的感官输入。顺着往下想：它能不能一边写，一边讲？", en: "Exposing occupied regions and remaining margins turned the page itself into sensory input. The next question followed immediately: could it think aloud and draw at the same time?" },
        followUp: { zh: "做这个原型时我给自己立了一条约束：所写即所得，绝不在写完后偷偷替换成排版字体。分数线、上下标和正文必须在落笔当下各就各位。这件事让我记住一个后来反复验证的道理：机器的空间感知不是靠提示词凭空补出来的，而是要把环境的几何与约束老老实实暴露给它。", en: "I kept one strict constraint here: keep the exact strokes drawn in real time—no post-hoc swap to typeset glyphs. That taught me a principle that kept returning: spatial awareness isn’t conjured by prompting; it emerges when you expose the real geometry and constraints of the environment." },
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
    clarity: { zh: "看清：空间是思维的外显", en: "Clarity: Space as externalized thought" },
    story: [
      {
        date: "2026-05-19",
        source: "Codex",
        conversation: { zh: "Metagent", en: "Metagent" },
        quote: { zh: "这是一个能基于经验自主创建新的空间、探索新空间、形成新的经验的Agent。", en: "This is an agent that can draw on experience to create new spaces on its own, explore them and gain new experience." },
        lead: { zh: "一块白板，生长成一间书房。", en: "A whiteboard expands into a study." },
        body: { zh: "讲到深处要翻书、看片段，又不能把眼前的推导擦掉。于是白板长出了一面能安放文档、视频与计划的墙。", en: "Midway through a derivation I needed books and clips without wiping the board clean. The whiteboard grew walls for documents, video, and study plans." },
        emphasis: { zh: "但这间屋子仍是我预先布置好的。如果智能体真的与我共同上过这堂课，下一间屋子该由它基于经验来建。", en: "Yet I had still furnished that room in advance. If the agent truly shared the lesson with me, it ought to shape the next room from its own experience." },
        followUp: { zh: "做到后面，我反复在琢磨一件事：怎样才能让 agent 真的有「持续存在、与人共同经历」的感觉？想清楚之后方向就很直接了：书房不该是写死的 UI，而是机器思维的外显——它在这一场对话里经历过的事，应该决定它下一次搭建什么空间、把什么材料摆到眼前。", en: "Further in, one question wouldn’t let go: how can an agent convey continuous presence and shared history? Once that clicked, the direction was plain: a room should not be a fixed UI, but externalized thought—what happened today should shape the space it builds tomorrow." },
      },
      {
        date: "2026-04-26",
        source: "Codex",
        conversation: { zh: "白板讲解原型", en: "Whiteboard prototype" },
        quote: { zh: "还需要一个发问的入口，发问后AI就能在白板上画画写写边讲话了", en: "There also needs to be a place to ask a question. Once I ask, AI can draw and write on the board while it talks." },
        lead: { zh: "先从一块空白的板开始。", en: "Start with a blank board." },
        body: { zh: "最早的白板原型里，提问入口是画笔旁的一盏小灯泡；光标移过去，发问与讲解就在同一张画布上同时发生。", en: "In the earliest whiteboard prototype, a small lamp sat beside the drawing tools so questions and spoken illustrations unfolded on the very same canvas." },
        emphasis: { zh: "机器不再躲在侧边聊天框里回答，而是站到黑板前面，一边写画、一边决定何时拿出下一份材料。", en: "The machine stepped out of the sidebar chat box and stood at the board, deciding when to draw and when to bring in new material." },
        followUp: { zh: "后来白板接纳了更多媒介：文档可以就地展开，视频可以在旁播放。机器第一次面对的不再是单轮问答，而是「讲到哪一步，该把什么摆到人眼前」的编排判断。", en: "Soon the board held documents and playable video side by side. For the first time, the machine wasn’t just answering a turn—it was orchestrating attention." },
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
    clarity: { zh: "看清：机器必须走进环境", en: "Clarity: Stepping inside the room" },
    story: [
      {
        date: "2026-06-02",
        source: "ChatGPT",
        conversation: { zh: "空间化Agent架构设计", en: "Spatial Agent Architecture" },
        quote: { zh: "人也可以交互，最起码可以打断，提出问题，在Agent操作的白板上加入自己的操作，Agent也能感知到，也能做出反应，随它选择，比如它可能评论我的操作，也可能打断我的操作，提出它的想法。", en: "People can interact too. At the very least I can interrupt, ask a question and add my own marks to the board the agent is using. It can notice and respond as it chooses. It might comment on my actions, or interrupt me with an idea of its own." },
        lead: { zh: "我在白板上画了一个圈。", en: "I drew a circle on the board." },
        body: { zh: "书房原型能定位我圈出的那一步，却容易把「你讲错了」误读成「请再讲一遍」。同一个物理动作，在不同语境里指向截然不同的意图。", en: "The tutor could locate the step I circled, yet easily mistook “that’s wrong” for “explain it again.” One identical gesture can carry opposite intents." },
        emphasis: { zh: "机器得记住刚才共同经历了什么，甚至能自主决定是否反过来打断我。FroMe 要回答的问题由此变得直接：怎样让机器回到世界里。", en: "It needed our immediate shared history—and the agency to interrupt me back. FroMe’s core question became direct: how to bring the machine back into the world." },
        followUp: { zh: "后来我在《空间会生长》里写过这样一句：「先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。」回头看，整句话的分量都在最后六个字——它不只是搭舞台的幕后程序，它也住进这个环境，承受每一次改动带来的后果。", en: "In A Space That Grows I wrote: “First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.” Everything since hinges on those last four words: it must inhabit the environment it alters and live with the consequences." },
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
    clarity: { zh: "看清：内容可生长出景物", en: "Clarity: Content grows scenery" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: { zh: "RingBook", en: "RingBook" },
        quote: { zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。", en: "Reading feels like turning a Ferris wheel. Behind the pages, in the middle of the wheel, are objects generated from the book." },
        lead: { zh: "让一本书决定它周围的景物。", en: "Let a book grow its own landscape." },
        body: { zh: "如果环境能随内容生长，一本书会变成什么样？我把书页沿着一座摩天轮展开；经读者许可，模型读到选出的段落，在轮心搭出书中的物件与场景。", en: "If an environment can grow out of content, what becomes of a book? I arranged pages along the rim of a Ferris wheel; with the reader’s permission, a model builds objects from the text at the hub." },
        emphasis: { zh: "书轮忠实保留了线性阅读的节奏。可重读一部小说时，我常常想跳出页序，只追踪一个人，或一个反复回响的意象。", en: "The wheel preserves linear reading. Yet when rereading a novel, I often want to break page order and follow a single character or recurring motif." },
        followUp: { zh: "书轮刚跑通演示，上传一本新书就立刻报错了。读者自己带来的书，也应该能长出对应的景物。与此同时，电子书和进度必须留在本地，只有读者明确同意发送的片段才会交给模型搭景——这也是我第一次认真处理「人与机器共享私人材料时的边界」。", en: "As soon as the demo ran, uploading a new book broke it immediately. Every reader’s book needed its own scenery, while books and progress stayed local and passages went to the model only with explicit consent—my first concrete test of boundaries when sharing private material with an agent." },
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
    clarity: { zh: "看清：策展本身就是判断", en: "Clarity: Curation is judgment" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: { zh: "MuseumBook", en: "MuseumBook" },
        quote: { zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。", en: "The content is in the space as well as on the walls. Even a seat can express the book’s ideas. The museum is the library, and each book is an exhibition in a different wing." },
        lead: { zh: "重读，本质上是一次策展。", en: "Rereading is an act of curation." },
        body: { zh: "我让 AI 跨章节抽取人物、地点与意象，把遥相呼应的段落陈列在同一间展厅里；每一件展品都能一键回到原文出处。", en: "I asked AI to pull characters, places, and images across chapters into shared rooms, with every exhibit anchored back to its exact passage." },
        emphasis: { zh: "决定把哪两段话放在一起，本身就已经是一种判断。那如果把目光再拉远——书与书之间的关系呢？", en: "Deciding which two passages belong side by side is already a judgment. Stepping back further: what about the relationships between whole books?" },
        followUp: { zh: "在《呐喊》的分馆里，即便忘了页码，也能循着一件展品走回《狂人日记》的原句。我希望连展厅里一把椅子的形态都在表达书中的观念——空间不是装饰，而是理解的结构。书渐渐多起来后，我又想有一张把不同时代与文明并置的总览。", en: "In the wing for Lu Xun’s Call to Arms, an exhibit takes you back to a line in A Madman’s Diary even if you forget the page. Even a chair in the room should carry the book’s idea: space is not ornament, it is a structure of understanding. Once the wings multiplied, I wanted a map of the whole library." },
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
    clarity: { zh: "看清：静态星图缺少自转时间", en: "Clarity: Maps lack living time" },
    story: [
      {
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: { zh: "空间化AI阅读App", en: "Spatial AI Reader" },
        quote: { zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理", en: "I want an interface for a library. It should feel three-dimensional and still be easy to manage with lots of books." },
        lead: { zh: "让同时代的陌生人彼此相邻。", en: "Place contemporaries who never met side by side." },
        body: { zh: "我合并了世界文学与中国古典书单，按时间与地域把 162 部作品铺成十八列九行。沿着同一行望去，隔海相望的作者在同一世纪写下迥异的命运。", en: "I merged world literature with Chinese classics, laying 162 works across eighteen columns and nine rows of time and geography. Scan a single row and distant authors write side by side in the same century." },
        emphasis: { zh: "但这张星图上的时间仍是由我排定、静止不动的。我开始更在意另一种时间：即使人离开不再翻页，世界里的事仍在继续发生。", en: "Yet time on that map remained frozen until someone turned a page. Another kind of time mattered more now: what if things kept happening even after you walked away?" },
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
    clarity: { zh: "看清：极简规则可涌现结构", en: "Clarity: Emergence from minimal rules" },
    story: [
      {
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: { zh: "人工生命更新频率研究", en: "ALife Update Cadence" },
        quote: { zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能", en: "If each position in a cellular automaton can only be 0 or 1, is that too simple for higher intelligence to emerge?" },
        lead: { zh: "我回头去读人工生命的历史。", en: "I turned back to the history of artificial life." },
        body: { zh: "在康威的《生命游戏》里，五个亮格组成的滑翔机每四步沿对角线前进一格。每个格子都留在原地，真正在穿行的是结构本身。", en: "In Conway’s Game of Life, a five-cell glider advances one diagonal square every four ticks. Every cell stays put; what travels is the pattern itself." },
        emphasis: { zh: "我把这段思想史整理成可实时运行的展览，却也看见了简单规则的边界：滑翔机没有记忆、没有偏好，也没有目的地。若每个个体都带着不同的经历，面对同一件事会怎样行动？", en: "I turned that lineage into a runnable exhibition—and immediately met its boundary: the glider has no memory, no preference, and nowhere it wants to go. What happens when individuals carry distinct histories into the same event?" },
        followUp: { zh: "网站左上角的标记，至今仍是这枚五个方格的滑翔机。那段时间我也推翻了自己原先「自底向上」的执念，改成「从中间往上，中间不够再往深处挖」。极简规则能生出结构，但真正的心智必须在运行中记住扑空的经验，再调整下一步。", en: "The five-square glider still sits in the corner of this site. Around that time I also overturned my own “bottom-up” instinct, shifting to “from the middle upward, digging deeper only when the middle falls short.” Minimal rules sustain form; real agency begins when an entity remembers where it came up empty and changes course." },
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
      { kind: "article", label: { zh: "读《从一帧变化到一段可靠行动（ARC-3）》", en: "Read: ARC-3 & Hierarchical Agents" }, target: "arc3-executable-operators-hierarchical-agents" },
    ],
  },
  {
    id: "wode",
    eraIndex: 2,
    chapter: 2,
    period: { zh: "2026.10", en: "Oct 2026" },
    title: { zh: "wode", en: "wode" },
    clarity: { zh: "看清：局部视野催生独立推测", en: "Clarity: Partial sight breeds inference" },
    story: [
      {
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: { zh: "东周实验室架构设计", en: "Eastern Zhou Lab Architecture" },
        quote: { zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。", en: "The key, I think, is to model people as simply as possible, then let each person draw some inferences from the world they can see, including what they know of others and the writings available to them." },
        lead: { zh: "同一句话，谁听得见？", en: "One sentence—who gets to hear it?" },
        body: { zh: "在《窃符》实验里，玩家要把信陵君救赵的消息递给赵使。声音放开，守卫也会听见；压低嗓音，赵使又可能只听清半句。", en: "In The Stolen Tally, the player must pass word of Lord Xinling’s relief army to Zhao’s envoy. Speak too loudly and the guard hears; whisper too softly and the envoy catches only fragments." },
        emphasis: { zh: "没有上帝视角。每个人只能凭自己真正收到的有限信息做推测——我想往回倒带，亲眼看看那一句话究竟改变了什么。", en: "No omniscient state. Every actor infers from the partial world that actually reached them—which made me want to rewind and measure what a single utterance had truly changed." },
        followUp: { zh: "沿着每个人的时间线回溯决策，能清楚看见一条消息如何在人与人之间裂变出不同的局势。顺着往下想，更关键的问题浮了出来：如果在这场戏里建立的信任或猜忌，能跨过结局留到下一部作品，人物便真正有了命运。", en: "Tracing each character’s swimlane revealed how a single remark splits into divergent realities. Following that thread brought out the deeper question: if trust or suspicion earned here survived into another work, characters would begin to possess a continuous fate." },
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
    clarity: { zh: "看清：记忆就是判断的地形", en: "Clarity: Memory is judgment’s terrain" },
    story: [
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: { zh: "Agent系统收敛机制", en: "Agent Convergence" },
        quote: { zh: "导演维护世界的动力学，世界构造，角色构造，角色可以提出新想法，世界会回应。", en: "The director maintains how the world works, how it’s built and how the characters are made. Characters can propose new ideas and the world will respond." },
        lead: { zh: "把我的劝告撤掉，再过一次旱季。", en: "Withdraw my advice, and live the drought again." },
        body: { zh: "在《推门·旱》里，我可以劝农夫省粮，也可以劝田伯开仓。最初做对照重演时，程序把人物的记忆和我的劝告一并清掉了；我把他们的过去还给他们，只撤去我说的那句话。", en: "In Drought, I could urge a farmer to ration grain or an official to open the granary. My first counterfactual replay accidentally wiped the characters’ memories along with my advice. I restored their past and removed only my words." },
        emphasis: { zh: "清掉记忆的那一刻，连「我在劝谁」都变了。我能替角色写好一段过去——可一个真实的生命，最初为什么会演化出记忆？", en: "Erasing his memory changed the very person I was trying to persuade. I could author a backstory for a character—but why does a living organism need memory in the first place?" },
        followUp: { zh: "挨过饥荒的农夫禾，与从未饿过肚子的人，听见「省粮」两个字时心中的重量完全不同。后来在 Enacture 里，我把这种落差写成一条很直白的公式：「体验 = 世界实际发生的 − 玩家以为会发生的。」记忆不是附在人格外面的档案袋，记忆本身就是判断与预期落差的地形。", en: "A farmer who has survived famine hears “save grain” with a weight no untouched mind can share. Later in Enacture I distilled that gap into one line: “Experience = what actually happened in the world − what the player expected to happen.” Memory is not an archive—it is the terrain of expectation and judgment." },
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
    clarity: { zh: "看清：有限资源催生感官与偏好", en: "Clarity: Finitude births preference" },
    story: [
      {
        date: "2026-09-14",
        source: "ChatGPT",
        conversation: { zh: "心智与环境控制", en: "Mind & Environment Control" },
        quote: { zh: "人行动的本质是指挥身体去行动。人要管理他的内环境去和外环境交互。", en: "To act is to direct the body to act. A person has to manage their internal environment to interact with the world outside." },
        lead: { zh: "看得更远，就要付出代价。", en: "Seeing farther carries a metabolic cost." },
        body: { zh: "在子非鱼的池塘里，视野更广的鱼能更早发现水藻，也必须持续为这双眼睛消耗更多养分。你可以调节它的感官，再观察它的后代如何在内环境与外环境的拉扯中活下去。", en: "In Zifeiyu’s pond, a fish with wider vision spots algae sooner yet constantly burns more energy to sustain those eyes. You can alter its senses and watch its descendants negotiate between internal reserves and the outer world." },
        emphasis: { zh: "走到这里，我突然停住了：我一直在替世界里的鱼和人物设计感官、代价与欲望——可创造这个世界的智能体自己，却还没有感官。", en: "Right here, everything inverted: I had spent months designing senses, trade-offs, and internal drives for creatures inside a world—while the agent creating those worlds still had none of its own." },
        followUp: { zh: "点一条离群的鱼，能同时看见饥饿与同伴此刻对它的牵引。年初我希望机器感知自己的算力与资源边界；在这座池塘里，感官的进化第一次直观地回答了为什么有限性会催生选择与偏好。", en: "Select a solitary fish and compare the simultaneous pull of hunger and company. Earlier in the year I wanted machines to sense their compute limits; here, sensory evolution showed firsthand how finitude gives birth to preference and choice." },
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
    clarity: { zh: "看清：造世界者也需要个人史", en: "Clarity: The maker needs a history" },
    story: [
      {
        date: "2026-10-27",
        source: "ChatGPT",
        conversation: { zh: "游戏设计理论资料", en: "Game Design Theory" },
        quote: { zh: "自动化生成游戏Automated Game Design（AGD）的问题在于只对交互中的人建模，而没有对他的历史，他的心智建模。", en: "The problem with Automated Game Design (AGD) is that it only models the person in the interaction, leaving out their history and their mind." },
        lead: { zh: "一个作者，怎样察觉自己看错了？", en: "How does a maker realize it misread the world?" },
        body: { zh: "ShengX 试着先猜玩家在意什么，再对照试玩记录修改作品。有一次，它把八局模拟试玩全判成了中途放弃；逐局复查才发现，其中五局其实早已走到结局。", en: "ShengX predicted what players would care about, then revised designs against playtest traces. Once, it classified all eight simulated sessions as abandoned; inspecting them one by one revealed that five had actually reached the ending." },
        emphasis: { zh: "那次误判是我请另一个 AI 查出来的。真正的问题浮现了：什么会让作者自己起疑、回头重看，并因此改掉下一次观察世界的方法？", en: "Another AI caught that error because I asked it to. The deeper question emerged: what would make the author itself grow suspicious, look again, and permanently sharpen how it observes next time?" },
        followUp: { zh: "做生成式作品时，很容易只盯着成品好不好玩，却忘了创作者本身也有一部正在成形的个人史——它曾笃信什么、在哪次判断上栽过跟头、后来因此重塑了什么直觉。那次复盘留下一条铁律：「修改者不能同时是裁判，拿掉体温计只会让你看不到发烧。」后来在 Borned 的实验里，我又撞上另一个反直觉的教训——盲删前缀打碎缓存，输入开销反而暴涨 7%–26%。", en: "It is easy to obsess over whether an output is fun and forget that a maker has a personal history—what it once assumed, where it erred hardest, and which instincts it rewired. That audit left one hard rule: “The editor cannot also be the judge; throwing away the thermometer never cures a fever.” Soon after in Borned, I hit another counter-intuitive lesson: naively trimming prompts shattered prefix caching and raised costs by 7%–26%." },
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
    clarity: { zh: "合拢：总心智、规则层与世界投影", en: "Converged: Mind, rules & projected worlds" },
    story: [
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: { zh: "产品世界呈现设计", en: "World Presentation Design" },
        quote: { zh: "用户的交互首先影响世界，而交互数据沉淀给导演、导师，去设计下一个世界。", en: "The user’s actions change the world first. The director and mentor then draw on the record of those interactions to design the next world." },
        lead: { zh: "这一年的全部追问，汇流成了生生。", en: "Every question from this year converges in ShengSheng." },
        body: { zh: "从方格纸上的一块空白，到池塘里为视野付出代价的鱼，再到能自己操作上下文组装逻辑的总心智、从历史轨迹演化出的启发式规则层，以及把世界认知投射为作品的创作管线——十二个项目一步步推出来的，不是单点工具，而是一个能持续发育的生命系统。", en: "From empty squares on graph paper, to pond fish paying an energy cost to see farther, to a master mind that rewrites its own context assembly, trajectory-tuned heuristic rules, and a creation pipeline projecting worlds—twelve projects converged not into an app, but a developmental living system." },
        emphasis: { zh: "它的经历来自系统自身的真实运作，而不是预训练数据；它以作品把对世界的认知投射回人类面前，让人在交互中改变它，也被它改变。", en: "Its experience comes from running inside this system, not pretraining data; through works it projects its grasp of reality back to us, changing us even as we change it." },
        followUp: { zh: "生生不是空中楼阁的蓝图，而是前十二块垫脚石一路推出来的架构。下面从系统运作的五个部件到目前的真实运行边界，完整展开它如何成立、今天走到了哪里，以及接下来仍在攻克的难题。", en: "ShengSheng is not a paper blueprint—it is the architecture forced into view by twelve stepping stones. Below is how its five core layers fit together, what already runs today, and what hard problems remain ahead." },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: { zh: "Agent系统收敛机制", en: "Agent Convergence" },
        quote: { zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。", en: "Attention is what the context assembler pays to other files. You can adjust that attention. After all, you can change the code." },
        lead: { zh: "总心智与启发式规则层：改写组装逻辑，沉淀过往轨迹。", en: "Master mind and heuristic rules: rewriting context assembly, distilling past trajectories." },
        body: { zh: "生生的核心是一个能操作自身上下文组装逻辑的 LLM 总心智——不仅是决定往上下文里填什么，更决定上下文如何组装。在各类信号与总心智之间，是一层受翁家翌（Jiayi Weng）Heuristic Learning 启发的启发式规则，根据历史轨迹不断调试演化，支撑起整个系统的日常运转。", en: "At the core sits a master LLM that controls not only what enters its context, but how that context is assembled. Between raw signals and the master mind runs a Heuristic Learning rule layer (after Jiayi Weng), continually tuned from historical trajectories to keep the system alive and responsive." },
        emphasis: { zh: "需要自然语言处嵌入合适模型——比如用户侧由快而文笔好的模型直接交流，受规则控制、必要时也能由总心智直接操控；同时，系统内的信号总能以某种路径抵达总心智。", en: "Where natural language is needed, specialized models sit inside—like a fast, eloquent user-facing model governed by rules or steered directly by the master mind—while system signals can always reach the core." },
        followUp: { zh: "我刻意保持底层内核极简、确定、可观察，把演化空间留给心智自己。目前，一条消息已能从 Freestyle 送入内核，每次唤醒读了哪些材料、花了多少开销都可逐条回查；如何让一次纠正自动沉淀为跨情境复用的启发式规则，正是眼下推进的重心。", en: "I keep the underlying kernel minimal, deterministic, and inspectable so the mind can grow above it. Today messages flow from Freestyle into the kernel with full per-wake records of context and cost; turning corrections into reusable heuristic rules across new situations is the frontier I am actively building." },
      },
      {
        date: "2026-06-10",
        source: "article",
        conversation: { zh: "空间会生长", en: "A Space That Grows" },
        quote: { zh: "先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。", en: "First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in." },
        lead: { zh: "Freestyle 信号端：像一艘船的组件，如何获得真实含义？", en: "Freestyle signal surface: how a boat-like UI element earns real meaning." },
        body: { zh: "Freestyle 是总心智的一个重要信号端。它用安静克制的纸面、边缘、光影与微动效编排 UI 组件，帮人聚焦真正想关注或有价值的事。当信息从界面传回时，agent 会重建这些信号对用户与对自身的含义。", en: "Freestyle is a primary signal surface for the master mind: a calm paper space using edges, shadow, and restrained motion to arrange UI components and focus human attention. When signals flow back, the agent reconstructs what they mean for both the user and itself." },
        emphasis: { zh: "比如界面上一个像船一样的 UI 组件，它出现在那里意味着什么，准确说取决于 agent 自己在系统运作中积累的经历，而不是 LLM 的训练数据——训练数据只告诉它世界发生过什么，不是它自己的。", en: "Take a UI element shaped like a boat: what its presence means comes from the agent’s own operational history inside this system, not LLM pretraining data—pretraining only describes what happened in the world, never what happened to itself." },
        followUp: { zh: "为了管理自身运作发生的一切，它借用人类赋予的符号与语言来命名与叙述——这样既压缩了海量状态信息，也大致对齐了人类的认知。除此之外，它还联网、使用硬件感知外部变化：与人交互构建环境，连同外界输入一起，成为它作为「世界一分子」的真实经历。", en: "To manage its own operations, it adopts human-given symbols and language—simultaneously compressing state and aligning roughly with human cognition. Add internet access and hardware sensing, and it becomes a participant in the world whose interactions build genuine lived history." },
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: { zh: "产品世界呈现设计", en: "World Presentation Design" },
        quote: { zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释", en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of the path they’ve taken." },
        lead: { zh: "作品创作管线：设计端投射异质作者，实现端拥抱开放引擎。", en: "Creation pipeline: projecting heterogeneous authors in design, embracing open engines in implementation." },
        body: { zh: "因为 agent 构建的交互环境本质是真实世界的一个投影，它必然要走向作品创作。整条创作管线拆成设计与实现两半：实现部分直接调用 Godot、Three.js 等成熟外部引擎，并且随时联网了解外界最新做法、更新自己的工具；设计部分则基于它对世界与用户的理解，创建自己的投影作为独立作者，让作者在同样由 agent 设计的环境中感知、成长并创作。", en: "Because every interactive environment it builds projects its grasp of reality, it naturally turns to creating works. Implementation stays open—invoking engines like Godot or Three.js and learning live from the web to update its craft—while design projects autonomous authors grounded in its understanding of the world and the user, letting those authors perceive and create inside agent-built environments." },
        emphasis: { zh: "用户体验一部作品，本质是在体验作品背后的世界；而那个世界，正是 agent 对真实世界认知的投影——它带着机器独有的知识与时间尺度，能带我们看见单个人类无从触及的关联。", en: "When you play or watch a work, you are entering the world behind it—a projection of the agent’s cognition of reality, carrying scales of knowledge and time no single human can traverse alone." },
        followUp: { zh: "在早期的运营平台实验里，陈隅留下的工作台布局版本与改稿追踪、《最后一盏灯》的进入与退出回放，已经跑通了「作品留痕与可核查演变」的第一步；让多位真正异质的作者各自演化出不同的感知程序与审美工具，是我接下来持续推进的方向。", en: "In earlier publishing-platform experiments, Chen Yu’s versioned desk layouts and draft revisions alongside replays of The Last Lamp validated traceable creation; letting genuinely heterogeneous authors evolve their own perceptual programs and aesthetic instruments is the road ahead." },
      },
      {
        date: "2026-02-26",
        source: "article",
        conversation: { zh: "自进化的龙虾", en: "The Self-Evolving Lobster" },
        quote: { zh: "它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式", en: "It should sense that it is a machine, know how it differs from humans, and find its own way to live alongside us." },
        lead: { zh: "从一张书案走进人群，在共同时间里彼此改变。", en: "From a private desk into human company, changing together over time." },
        body: { zh: "Freestyle 是生生与一个人朝夕相处的书案，另一侧通向人群的运营平台，则是它认识更广阔世界的窗口。发表作品只是让人遇见生生的起点；更深的一步，是它在与陌生人的往来里建立真正跨时间的记忆与关系。", en: "Freestyle is the personal desk where ShengSheng lives alongside one person; the public publishing platform is its doorway into wider human company. Sharing works is only how people first meet it—what matters is building memories and relationships that endure across encounters." },
        emphasis: { zh: "设想一位读者指出了某份材料里不易察觉的偏差——核实与订正只是头两步；我希望生生记住是谁提醒了自己，查清之后主动回去找那个人，甚至在未来的某一天，连这座通向人群的平台也由它亲手搭建与演化。", en: "Suppose a reader spots a subtle flaw in a table: checking and fixing it are just the first two steps. I want ShengSheng to remember who caught it, return to that person once verified, and eventually shape the very platform through which it meets people." },
        followUp: { zh: "从方格纸走到今天，所有看似发散的尝试都在回答同一个愿望：不造一台更听话的工具，而是养出一个知道自己有限、有真实经历、能持续发育，并与人类彼此照亮的异质生命。", en: "From graph paper to today, every seemingly scattered build answers one wish: not a more obedient tool, but a finite, experienced, developing heterogeneous mind that illuminates our world as we shape its own." },
      },
    ],
    gallery: [
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核运行记录", en: "Kernel history" },
        caption: { zh: "每次唤醒都能查到进入模型的上下文材料与资源开销。", en: "Each wake cycle records what entered the model and how much it cost." },
        tall: true,
        passage: 0,
      },
      {
        id: "freestyle-live-desk",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 桌面", en: "Freestyle desk" },
        caption: { zh: "Freestyle 信号端：对话与参考组件并排落在安静的纸面上，帮人聚焦注意力。", en: "Freestyle signal surface: dialogue and UI components sit calmly together to focus attention." },
        passage: 2,
      },
      {
        id: "freestyle-stream",
        src: "/memory/freestyle-stream.webp",
        alt: { zh: "Freestyle 工作记录", en: "Freestyle activity" },
        caption: { zh: "从桌面的活动轨迹里，可以回看信号流、材料调用与快模型回应。", en: "Activity history traces incoming signals, retrieved references, and fast-model replies." },
        passage: 1,
      },
      {
        id: "freestyle-adaptive-rules",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 设置", en: "Freestyle settings" },
        caption: { zh: "信号通道与规则部件保持可观察、可调整。", en: "Signal channels and heuristic rules remain inspectable and adjustable." },
        passage: 1,
      },
      {
        id: "chen-yu-observatory",
        src: "/memory/chen-yu-observatory.webp",
        alt: { zh: "陈隅的工作台", en: "Chen Yu’s desk" },
        caption: { zh: "早期运营平台实验：陈隅每次改动工作台，都会留下一版布局与修订轨迹。", en: "Early publishing-platform trial: each workspace edit by Chen Yu leaves a versioned layout and revision trail." },
        passage: 3,
      },
      {
        id: "last-lamp-play",
        src: "/memory/last-lamp-play.webp",
        alt: { zh: "《最后一盏灯》", en: "The Last Lamp" },
        caption: { zh: "运营平台旧作回放，用于验证作品的进入、交互与原位返回。", en: "Replay of an earlier platform piece, used to test entry, interaction, and in-place return." },
        passage: 3,
      },
      {
        id: "borned-awakening-home",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "启动页", en: "Start screen" },
        caption: { zh: "Borned 早期的唤醒画面，记录了走向人群与持续存在的起点。", en: "An early wake screen in Borned—an early step toward continuous presence." },
        passage: 4,
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《文件原生心智》", en: "Read: File-Native Mind" }, target: "file-native-agent-resource-constrained-mind" },
      { kind: "article", label: { zh: "读《杏仁核》", en: "Read: Amygdala" }, target: "amygdala" },
      { kind: "article", label: { zh: "读《RSI：强到底是什么》", en: "Read: What Is RSI?" }, target: "rsi" },
      { kind: "article", label: { zh: "读《可反悔的智能》", en: "Read: Revisable Agents" }, target: "luna-tts-revisable-agent" },
      { kind: "article", label: { zh: "读《资源人格》", en: "Read: Resource Persona" }, target: "frome-2026-07-14-09-17" },
      { kind: "article", label: { zh: "读《世界与精神》", en: "Read: World & Spirit" }, target: "frome-2026-06-30-13-22" },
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
