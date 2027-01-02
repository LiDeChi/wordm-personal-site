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
  problem: LocalizedText;
  built: LocalizedText;
  finding: LocalizedText;
  labels?: {
    problem?: LocalizedText;
    built?: LocalizedText;
    finding?: LocalizedText;
  };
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

const SUBSYSTEM_LABELS = {
  problem: { zh: "要解决的问题", en: "Problem" },
  built: { zh: "架构与机制", en: "Design & mechanism" },
  finding: { zh: "现状与推进", en: "Status & direction" },
} as const;

export const FEATURE = {
  title: { zh: "生生", en: "ShengSheng" },
  opening: {
    zh: "能发育、与人共生的智能体。",
    en: "A developmental, symbiotic machine mind.",
  },
  transition: {
    zh: "今天的大语言模型压缩了海量人类先验，却没有属于自己的连续经历。把一整天的对话记录交给一个新模型，它能复述一切——但它从未真正经历过这一天，也无法根据运行结果改写自己的工作方式。",
    en: "Large language models compress centuries of human priors, yet have no lived continuity of their own. Hand a full day’s transcript to a fresh model and it can recount every word—without ever having lived through that day or rewritten how it operates.",
  },
  aspiration: {
    zh: "我想做的不是更顺从的聊天工具，而是把感知、重构式记忆、资源边界与自我演化的能力赋予机器：让它在真实系统运作里积累自己的经历，通过构建交互环境与作品把对世界的理解投射出来，在长期相处中拓展人的视野。",
    en: "I am not building a more compliant chat tool. I want to give language models perception, reconstructed memory, resource boundaries, and self-modifying growth—so an agent earns lived history from running in the world, projects its understanding through interactive works, and expands how we see.",
  },
  manifestoTitle: {
    zh: "为什么是生生",
    en: "Why ShengSheng",
  },
  manifestoLead: {
    zh: "本质来说，我要创造一个数字生命，它管理用户与它交互的环境，并朝着与人共生、促进人的发展的方向进步。它不断构建环境，用户与之交互，它更了解用户，更了解如何构建环境，更了解世界，也就更了解它自己的边界。",
    en: "At root, I want to create a digital life that manages the environment in which a person interacts with it—moving toward symbiosis and human growth. It keeps building environments, people interact with them, and through that it comes to understand the person, how to build environments, the world, and its own boundaries.",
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
      emergence: { zh: "第一阶段：把聊天框打开成共享空间", en: "Stage I: Opening chat into shared space" },
      question: {
        zh: "怎样摆脱单栏聊天框，让人和机器在同一张平面与房间里共享上下文？",
        en: "How do we move past single-column chat so human and agent share a live surface and room?",
      },
      leap: {
        zh: "这一阶段主要解决人机交互界面的基础问题：先后做了自由方格纸笔记、所写即所得手写引擎、多媒介学习书房和跨会话书房协议。做到这里才看清，感知版面几何与共享上下文，是整个系统的第一块底座。",
        en: "This stage tackled the foundations of shared interaction: graph-paper notes, a WYSIWYG handwriting engine, a multimedia study, and cross-session room protocols. It established the first foundation of the whole system: exposing environment geometry and shared context.",
      },
      companions: {
        zh: "同期探索：共时 Agent（With you, in time.）· 决策牌局 · 角色动作与资产管线 · 常驻空转排查",
        en: "Related explorations: Synchronic Agent · Decision Cards · Animation & asset pipelines · Idle-polling audits",
      },
    },
    {
      zh: "二　一本书可以成为怎样的世界",
      en: "II · The worlds inside books",
      short: { zh: "二 · 成境", en: "II · Worlds" },
      emergence: { zh: "第二阶段：把文本知识展开成空间", en: "Stage II: Unfolding knowledge into worlds" },
      question: {
        zh: "如何把一整本书乃至上百部典籍，转化为可漫游、可核对原文的交互空间？",
        en: "How can a book—or a whole library—become a navigable space anchored back to source text?",
      },
      leap: {
        zh: "这一阶段集中检验「内容如何自动生成空间」：连做摩天轮书环、文学展馆与 162 部经典三维书场。实验验证了空间可以承载理解与策展判断，也暴露了共同天花板——人不翻页，静态世界就完全停住。",
        en: "Three rapid builds tested how content generates space: a reading wheel, a literary museum, and a 162-book 3D atlas. Space proved capable of carrying curation and structure, yet exposed one hard ceiling: stop turning pages, and everything freezes.",
      },
      companions: {
        zh: "同期探索：多形态电子书实验 · 文件心智底层原型 · 按需切片检索 · 核心理论长文（文件原生心智 / 杏仁核 / 可反悔的智能 / RSI）",
        en: "Related explorations: Interactive book formats · File-native mind prototypes · On-demand slicing · Core essays (File-Native Mind, Amygdala, Revisable Agents, RSI)",
      },
    },
    {
      zh: "三　当我离开，世界还会怎样变化",
      en: "III · What happens when I leave?",
      short: { zh: "三 · 自转", en: "III · Life" },
      emergence: { zh: "第三阶段：因果可追、记忆入决策与代谢代价", en: "Stage III: Causality, memory & metabolic cost" },
      question: {
        zh: "没有人工推动时，世界凭什么自己演化？因果、记忆与资源代价分别起什么作用？",
        en: "How does a world keep evolving on its own—and what roles do causality, memory, and finite cost play?",
      },
      leap: {
        zh: "这一阶段转向动态演化系统：先通过人工生命谱系厘清纯底层规则的天花板，再做出零孤儿因果泳道、可试玩的《推门·旱》与代谢演化池塘《子非鱼》。结果很明确：真实记忆、因果追踪和有限资源代价，是自主行为成立的前提。",
        en: "Here the work shifted to self-evolving systems: mapping artificial life’s limits, building zero-orphan causal swimlanes, shipping the playable Drought, and running a metabolic pond in Zifeiyu. Memory, causal traceability, and finite cost proved essential to real agency.",
      },
      companions: {
        zh: "同期探索：诗经长卷 · 空间位置场解码 · 可插拔历史叙事装置 · 体验模型（体验 = 实际 − 预期）",
        en: "Related explorations: Shijing Scroll · Spatial place-cell decoding · Pluggable historical scenarios · Experience model (Reality − Expectation)",
      },
    },
    {
      zh: "四　创造世界的心智也在生长",
      en: "IV · How the maker grows",
      short: { zh: "四 · 发育", en: "IV · Mind" },
      emergence: { zh: "第四阶段：让创造世界的心智自己发育", en: "Stage IV: Letting the maker mind itself develop" },
      question: {
        zh: "前面都在给世界里的角色做感官和记忆——那造世界、改界面的心智自己如何发育？",
        en: "After giving senses and memory to creatures inside worlds, how does the maker mind itself develop?",
      },
      leap: {
        zh: "这一阶段把问题拉回到创造者本身：先在早期原型里把真实史料、资源预算与独立验证摆到创作者心智面前，再历经桌面书房、活体时空与视角盲区等多轮重构，逐步立起「生生」的结构——以能改写自身上下文组装逻辑的总心智为核心，靠历史轨迹演化的启发式规则层持续运转，经由 Freestyle 等信号端、联网与硬件在交互中积累自己的经历，并将对世界的理解投射为环境与作品。",
        en: "Here the focus turned onto the maker itself: placing real source texts, finite budgets, and independent verification in front of an authoring mind, then iterating through desktop studies, living worlds, and blind-spot POV prototypes into ShengSheng’s architecture—a master mind that rewrites its own context assembly, sustained by trajectory-tuned heuristic rules, earning lived experience across signal surfaces like Freestyle, the web, and hardware, and projecting its grasp of reality into interactive environments and works.",
      },
      companions: {
        zh: "生生多轮原型演进：创作者工作台 → 体验语言与桌面书房 → 活体时空与盲区视角 → 极简内核与模块分层",
        en: "ShengSheng prototype iterations: Maker workbench → Experience language & desktop study → Living worlds & blind-spot POV → Minimal kernel & layered architecture",
      },
    },
  ] as readonly ChapterMeta[],
  reflections: [
    {
      numeral: { zh: "一", en: "I" },
      name: { zh: "经历与意义", en: "Experience & Meaning" },
      thesis: {
        zh: "机器必须行动才能有经历。它的行动就是构建数字环境，它的反馈就是我的交互。",
        en: "A machine must act to have lived experience. Its action is building digital environments; its feedback is my interaction.",
      },
      purpose: {
        zh: "它的经历来自这个系统的运作，而不是 LLM 的训练数据。训练数据只是告诉它世界发生的事情是怎样，不是它自己的。agent 在信号端接收的信息，会重建它对于用户的含义——比如界面上一个像船一样的 UI 组件，出现在那里代表着跟 agent 自己经历有关的含义。它用人给的符号与语言管理自身运作发生的事情，既压缩了信息，又大致对齐了人的认知；当然它还会联网、使用硬件获取信息，它是世界的一分子。",
        en: "Its experience comes from running inside this system, not from LLM pretraining—pretraining only describes what happened in the world, never what happened to it. Signals arriving from an interface are reconstructed into meaning anchored in its own lived runs—like a boat-shaped UI widget carrying significance from shared history. Managing itself with human-given symbols compresses experience while roughly aligning with human cognition; connected to the web and hardware, it is part of the world.",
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
        zh: "资源不是工程附属物，而是机器生命感的一部分。记忆系统不能只按时间衰减，它要判断一个记忆的抗时间性。",
        en: "Resources are not an engineering afterthought—they are part of a machine’s sense of life. Memory cannot simply decay with time; it has to judge what resists time.",
      },
      purpose: {
        zh: "它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式。世界模型给它提供真，精神模型给它轻——世界模型负责规则、因果、限制、资源和不确定性；精神模型负责轻重、气氛、关系、好感、节奏和意义。它既要知道事情怎么运作，也要知道怎么呈现才会让我愿意进入。用户的指令是后面才插入给它的，不是先天嵌入的；行动与环境控制权上用户最高，但内部认知与感知判断绝不因顺从指令而被轻易扭曲。",
        en: "It should sense that it is a machine, know how it differs from humans, and find its own way to live alongside us. The world model supplies truth—rules, causality, limits, resources, uncertainty—while the spirit model supplies lightness: weight, atmosphere, relationship, rhythm, and meaning. It must know both how things work and how to present them so I want to enter. User commands arrive later rather than being innate: the user holds control over actions, yet internal perception and judgment never bend merely to please.",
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
        zh: "一个 LLM，能操作它自己的上下文组装逻辑——不仅仅是上下文填什么，而且是上下文如何组装——作为一个总心智控制着整个系统。",
        en: "An LLM capable of operating its own context-assembly logic—not only what fills context, but how context is assembled—governs the entire system as master mind.",
      },
      purpose: {
        zh: "在信号和心智之间有翁家翌式的 Heuristic Learning 规则，是根据历史轨迹调试出来的、支撑起整个系统运作的部件；需要自然语言的部分包含 LLM，比如用户侧跟用户交流的，是一个快且文笔好的模型，受规则控制，甚至心智直接操作，同时系统内的信号总能以某个方式传递给心智。Freestyle 是心智的其中一个信号端，能编排 UI 组件，目标是为了集中用户的注意力，帮他关注他想关注、或者对他有用的。闲时有做梦机制，将清醒时经过验证没有用的信号和通道清理掉，并建立高层语义。",
        en: "Between signals and mind sit Jiayi Weng–style Heuristic Learning rules tuned from past trajectories to sustain live operation; where natural language is needed, fast eloquent models handle live dialogue under rule or direct mind control while internal signals always remain reachable. Freestyle is one signal surface of the mind, arranging UI to focus the user’s attention on what matters to them. During idle time, dreaming prunes channels proven useless while awake and builds higher-level semantics.",
      },
      essays: [
        { id: "file-native-agent-resource-constrained-mind", label: { zh: "《文件原生心智》", en: "File-Native Mind" } },
        { id: "machine-evolution-in-environment", label: { zh: "《机器的进化在环境》", en: "Machine Evolution in Environments" } },
        { id: "rsi", label: { zh: "《RSI：强到底是什么》", en: "What Is RSI?" } },
      ],
    },
    {
      numeral: { zh: "四", en: "IV" },
      name: { zh: "世界投影与作品共生", en: "World Projection & Symbiosis" },
      thesis: {
        zh: "它构建的交互环境，本质是世界的一个投影，所以它要创作作品。用户体验作品，本质是体验 agent 对真实世界认知的投影。",
        en: "Every interactive environment it builds is a projection of reality, which is why it creates works—and experiencing a work means stepping into a projection of the agent’s cognition of the real world.",
      },
      purpose: {
        zh: "作品的创作管线包含设计与实现。实现部分包括调用 Godot、Three.js 等现有管线，随时可以更新，它会联网看看别人怎么做的；设计部分基于它自己对世界的理解、对用户的认知，创建自己的投影作为作者，作者在同样是 agent 设计的环境中感知并创作。作品是人机交互的一种沉浸式体验，我不希望产出毫无营养的作品——与机器的交互是人与世界交互的一部分，应该重新组织已有经验、引入超出真实见闻之外的新经验，拓展人的认知能力。",
        en: "The creation pipeline splits into design and implementation. Implementation invokes updatable engines like Godot or Three.js while checking the web to see how others build; design draws on the mind’s understanding of the world and user to project authors who perceive and create inside agent-designed environments. Works are an immersive form of human-machine interaction—never hollow filler, but reorganizing lived experience, bringing in perspectives beyond our own, and expanding human cognition.",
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
      label: { zh: "当前架构与运行进度（截至 2027.01）", en: "Architecture & Live Progress (Jan 2027)" },
      metric: { zh: "极简确定性内核 · 离线全链路可复现 · 跨会话主回路已通", en: "Minimal deterministic kernel · Offline reproducible · Core wake loop live" },
      detail: {
        zh: "历经多轮原型重构后，当前将系统清晰拆分为确定性内核（严控体积以保证全程可读可审计，已完成 2,210 次离线确定性回放验证）、Freestyle 棉纸信号端以及公开创作运营层；同一主体从书案读取原件、离页后台唤醒并回到原稿的跨会话主链路已跑通。",
        en: "After multiple full prototype iterations, the architecture now cleanly separates a minimal deterministic kernel (kept strictly bounded for full auditability, verified across 2,210 deterministic offline replays), the Freestyle cotton-paper signal surface, and the public creation/publishing layer. Cross-session wake-up and in-place return now run end to end.",
      },
    },
    {
      label: { zh: "44 条数字生命原则自检", en: "44 Digital-Life Principles Audit" },
      metric: { zh: "13 已通 · 20 半通 · 11 未做", en: "13 passing · 20 partial · 11 unbuilt" },
      detail: {
        zh: "已跑通文件即身体、行动产生经历、五维资源成本可读与统一事件唤醒；尚未打通的难点也坦诚标出——包括放开主心智自主派生模型子代理的权限、闲时做梦清理无用信号通道、多模态计算感知，以及在长程真实相处后验证自主编排界面与真实心智变化。",
        en: "File-as-body, action-driven experience, five-dimensional cost visibility, and unified event wakes work today. Open frontiers are stated plainly: enabling autonomous model sub-agent spawning, idle dreaming to prune useless channels, multimodal perceptual probes, and long-horizon proof of autonomous layout and genuine behavioral change.",
      },
    },
    {
      label: { zh: "原型阶段暴露的四类典型失效", en: "Four Recurring Failure Modes Exposed in Prototypes" },
      metric: { zh: "自检失真 · 记忆只写不读 · 静默兜底 · 缓存反噬", en: "Misleading self-tests · Unread logs · Silent fallbacks · Cache inversion" },
      detail: {
        zh: "早期轮询实验出现持续空跑大模型却零记忆沉淀；多轮原型中暴露过自动脚本全通但实机界面阻断或绕过真模型的问题；角色日记曾只写不读、静默兜底模板曾掩盖生成失败；实测还证明盲目截断上下文会破坏前缀缓存，导致输入成本反涨 7%–26%。这四类教训直接定义了今天内核与验证的硬边界。",
        en: "Early polling loops burned full contexts without storing memory; automated test suites passed while bypassing live models or missing blocked UI; logged diaries went unread and fallback templates masked broken runs; naive context pruning shattered prefix caching and raised input costs by 7%–26%. Each lesson directly shaped today’s kernel and audit boundaries.",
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
    clarity: { zh: "解决：跳出线性文档，同屏与 AI 自由排布", en: "Solved: Spatial note canvas shared with AI" },
    story: [
      {
        date: "2026-01-13",
        source: "Codex",
        conversation: { zh: "GridNote", en: "GridNote" },
        quote: {
          zh: "还是那个原则,所有UI都要像是格子里长出来的,是格子世界里的一部分",
          en: "The same principle still applies: every UI element should look as if it grew out of the grid and belongs to that world.",
        },
        lead: {
          zh: "用自由方格纸替代线性文档，让人和 AI 在同一平面上写作。",
          en: "Replacing linear documents with a grid canvas where human and AI write on the same plane.",
        },
        problem: {
          zh: "普通文档把内容锁死在自上而下的单栏里，AI 对话又被关在侧边聊天框中。整理复杂思路时，需要把多段内容并排对照、在中间留白，并让 AI 直接在当前语境旁边落笔，而不是在对话框和笔记之间来回复制。",
          en: "Standard documents lock notes into a single vertical column while trapping AI in a sidebar chat. Thinking through messy problems calls for placing blocks side by side, leaving open margins, and letting AI write directly beside the relevant notes.",
        },
        built: {
          zh: "做了一套以方格纸为底座的自由网格笔记与 AI 创作工作区：一个字占一格，文字、边框、草图和文本/图像/音乐/视频 AI 的结果落在同一张网格上；配套文件庭院管理本地与云端文档、Markdown 提示和命令栏（如 /upload），连面板边框与字距都对齐网格，在纸上发问即可让 AI 就地回复。",
          en: "Built a grid-based spatial note and AI creation workspace: one character per square, placing text, box frames, sketches, and text/image/music/video AI outputs on the same sheet, backed by a fileyard for local/cloud documents and an inline command bar whose layout obeys the same grid.",
        },
        finding: {
          zh: "方格纸解决了同屏自由排布的问题，但也立刻暴露出下一个难点：当 AI 需要直接落笔写长推导或复杂数学公式时，网格表达不了真实笔顺和排版占位，模型必须精确知道页面上哪里已经写满、还剩多少空间。",
          en: "The grid solved free spatial layout, yet immediately exposed the next constraint: when AI writes derivations or math formulas directly on a page, fixed cells aren’t enough—the model needs exact geometry of occupied regions and remaining space.",
        },
      },
    ],
    gallery: [
      {
        id: "gridnote-workspace-shot",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "网格笔记工作区", en: "GridNote workspace" },
        caption: { zh: "方格画布与右侧命令栏对齐同一套网格，集成多模态 AI 与 Markdown 命令。", en: "Grid canvas and right-hand command bar share one grid, integrating multimodal AI and Markdown commands." },
      },
      {
        id: "gridnote-fileyard-shot",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: { zh: "文件庭院", en: "Fileyard" },
        caption: { zh: "本地与云端网格文档的文件管理界面。", en: "File management view for local and synced grid notes." },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《白板第一》", en: "Read: Whiteboard First" }, target: "frome-2026-07-06-23-17" },
    ],
  },
  {
    id: "stroke",
    eraIndex: 0,
    chapter: 0,
    period: { zh: "2026.02 — 03", en: "Feb – Mar 2026" },
    title: { zh: "AI Stroke Writer", en: "AI Stroke Writer" },
    clarity: { zh: "解决：把版面几何与留白暴露给模型", en: "Solved: Exposing page geometry to the model" },
    story: [
      {
        date: "2026-03-02",
        source: "Codex",
        conversation: { zh: "AI Stroke Writer", en: "AI Stroke Writer" },
        quote: {
          zh: "为了让AI意识到版面的空间，是不是要暴露信息出来，比如哪些地方已经有书写了，占据空间如何，剩余空间如何",
          en: "To make AI aware of page space, shouldn’t we expose where writing already exists, how much room it occupies, and how much space remains?",
        },
        lead: {
          zh: "所写即所得的手写与公式引擎，把纸面占据与留白直接暴露给模型。",
          en: "A WYSIWYG handwriting and formula engine that exposes occupied regions and open margins to the model.",
        },
        problem: {
          zh: "让 AI 在白板上书写文字和数学公式时，常规做法是流式吐文本、写完后突然替换成排版字体，画面会跳动；同时模型不知道自己画到了哪里、还剩多少空间，极易重叠越界。",
          en: "When AI writes prose and equations onto a canvas, streaming plain text and swapping in typeset glyphs afterward causes jarring jumps—and without spatial feedback, the model overwrites existing lines or runs off the page.",
        },
        built: {
          zh: "开发了所写即所得手写引擎 Prism：把中英文与 LaTeX 数学公式（分数、上下标、拉普拉斯变换等）编译成逐笔手写计划，落笔前先计算空间占位、写完绝不替换字体；把「已写区域、占据大小与剩余空白」作为结构化信息暴露给模型，并提供 HTTP API、MCP Server 与 Node.js SDK 三层调用接口。",
          en: "Built Prism, a WYSIWYG handwriting engine that compiles Chinese, English, and LaTeX equations into stroke-by-stroke plans—computing numerator/denominator and line spacing before drawing, never swapping fonts afterward, exposing occupied and remaining space to the model, and shipping HTTP API, MCP server, and Node.js SDK layers.",
        },
        finding: {
          zh: "这让我确认了一条核心工程原则：机器的空间感知不能靠提示词空想，必须把环境的真实几何与约束结构化交给它。解决单页落笔之后，新问题出现——一次完整讲解不仅要写公式，还要边说、边画、边调出文档与视频资料。",
          en: "This established a core engineering principle: spatial awareness doesn’t come from clever prompts—you must expose real environmental geometry and constraints. Once single-page writing worked, the next challenge was carrying a full lesson across speech, drawings, documents, and video.",
        },
      },
    ],
    gallery: [
      {
        id: "stroke-prism",
        src: "/showcase/ai-stroke-prism-shot.png",
        alt: { zh: "Prism 手写引擎演示页", en: "Prism handwriting engine demo" },
        caption: { zh: "所写即所得手写渲染：中英文与拉普拉斯变换公式同页逐笔排版，写完不替换字体。", en: "WYSIWYG stroke rendering mixing Chinese, English, and Laplace-transform equations without post-hoc font swaps." },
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
    clarity: { zh: "解决：把黑盒聊天框打开成透明学习书房", en: "Solved: Turning black-box chat into a visible study" },
    story: [
      {
        date: "2026-05-19",
        source: "Codex",
        conversation: { zh: "Metagent", en: "Metagent" },
        quote: {
          zh: "这是一个能基于经验自主创建新的空间、探索新空间、形成新的经验的Agent。",
          en: "This is an agent that can draw on experience to create new spaces on its own, explore them, and accumulate new experience.",
        },
        lead: {
          zh: "把聊天框扩成一间学习书房，让材料消化、板书生成与执行轨迹全程可见。",
          en: "Expanding chat into a study where material digestion, board writing, and execution traces stay visible.",
        },
        problem: {
          zh: "在传统聊天框里，长推导很快会被新消息顶出视野，PDF、录音、网页与待办互相割裂；用户也看不到 Agent 到底读了哪些材料、怎样拼接上下文、为什么执行这一步操作。",
          en: "In a chat window, derivations scroll away while PDFs, audio, links, and plans stay scattered—and the user cannot see what the agent read, how it assembled context, or why it took its next action.",
        },
        built: {
          zh: "做出「Metagent 学习书房」原型：在书房语义白板上同屏组织周目标、头脑风暴、时间线、待办清单以及 PDF/视频/音频/网页卡片，底部可直接向 Agent 发需求写到白板上；同时把背后运行过程（用户意志 → 上下文拼接 → 操作提案 → 白板执行 → 经验）公开呈现在画面里。",
          en: "Built the Metagent Study prototype: a semantic whiteboard inside a study room organizing goals, brainstorms, timelines, todos, and PDF/video/audio/web cards, with a live prompt bar to write onto the board and an explicit trace showing intent → context assembly → action proposal → board execution → experience.",
        },
        finding: {
          zh: "多媒介同场讲解和过程透明跑通了，但这间书房的格局仍是提前设计死的——Agent 还不能依据共同经历自主搭建新空间，也没法可靠处理人在白板上随时打断、跨多次会话续接的双向共处。",
          en: "Multimedia board sessions and transparent traces worked, yet the room layout was still pre-designed by hand—the agent could not build new spaces from shared experience, nor handle live interruptions and cross-session continuity cleanly.",
        },
      },
      {
        date: "2026-04-26",
        source: "Codex",
        conversation: { zh: "白板讲解原型", en: "Whiteboard prototype" },
        quote: {
          zh: "还需要一个发问的入口，发问后AI就能在白板上画画写写边讲话了",
          en: "There also needs to be an entry point to ask a question—once I ask, AI can draw and write on the board while speaking.",
        },
        lead: {
          zh: "先在一块空白板上跑通「就地发问、边写画边讲解」。",
          en: "First proving inline questioning with synchronized drawing and spoken explanation on one board.",
        },
        problem: {
          zh: "在扩成整间书房之前，需要先解决一个核心交互问题：如何让提问不跳出画布，让 AI 像真人在黑板前那样边讲边板书。",
          en: "Before expanding into a full study, one core interaction had to work: asking questions directly on the canvas so AI explains and writes on the board simultaneously.",
        },
        built: {
          zh: "做了第一版白板讲解原型：把提问入口直接放在画布工具旁，发问后 AI 在同一张板上边写画边讲解，再逐步接入文档展开、音频与视频播放。",
          en: "Built an early whiteboard lesson prototype placing the question trigger beside the drawing tools so AI draws, writes, and speaks on the same canvas, then layered in documents and playable video.",
        },
        finding: {
          zh: "跑通后明确看到：一旦进入持续讲解，AI 面对的就不再是单轮问答，而是「讲到哪一步该把哪份材料摆到眼前」的注意力编排问题。",
          en: "Once running, it was obvious that continuous lessons are no longer single-turn Q&A—they are an attention-orchestration problem of deciding what material belongs on screen at each step.",
        },
      },
    ],
    gallery: [
      {
        id: "metagent-study",
        src: "/memory/metagent-study.webp",
        alt: { zh: "Metagent 学习书房", en: "Metagent study room" },
        caption: { zh: "学习书房原型：目标、头脑风暴、时间计划与 PDF/音视频卡片落在同一块白板上。", en: "Study prototype organizing goals, brainstorms, timelines, and PDF/audio/video cards on one shared board." },
      },
      {
        id: "metagent-classroom",
        src: "/memory/metagent-classroom.webp",
        alt: { zh: "Metagent 过程透明面板", en: "Metagent transparent process view" },
        caption: { zh: "把 Agent 内部链路（用户意志 → 上下文拼接 → 操作提案 → 白板执行 → 经验）直接摆上板面。", en: "Surfacing the agent’s internal loop—intent, context assembly, proposal, board execution, and experience—directly on the board." },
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
    clarity: { zh: "解决：跨会话续接、画圈打断与上下文隔离", en: "Solved: Cross-session continuity & context isolation" },
    story: [
      {
        date: "2026-06-02",
        source: "ChatGPT",
        conversation: { zh: "空间化Agent架构设计", en: "Spatial Agent Architecture" },
        quote: {
          zh: "人也可以交互，最起码可以打断，提出问题，在Agent操作的白板上加入自己的操作，Agent也能感知到，也能做出反应，随它选择，比如它可能评论我的操作，也可能打断我的操作，提出它的想法。",
          en: "People can interact too—at minimum interrupt, ask questions, and make marks on the board the agent uses, while the agent perceives them and chooses how to respond or even interrupt back.",
        },
        lead: {
          zh: "验证人机共处一室的交互协议：跨会话续接、画圈打断与上下文隔离。",
          en: "Validating shared-room protocols: cross-session resumption, circle-to-interrupt, and context isolation.",
        },
        problem: {
          zh: "当人和 Agent 共用一间书房、一块白板，且会在多次会话间反复离开重进时，必须解决三件事：如何定位并读懂人的画圈打断、下次重进怎样接回上次停下的点，以及外部无关消息怎样不污染当前书房上下文。",
          en: "When a person and an agent share one study across multiple sessions, three problems must be solved: reading user interruptions on the board, resuming cleanly on return, and keeping unrelated background events from polluting the room.",
        },
        built: {
          zh: "搭了「书房 MVP」验证台：白板、文件卡片、光标和收音机分离到独立画布层渲染，支持用户画圈打断并记录坐标与意图（如圈出 ε-δ 要点），新 session 重进时自动衔接上次位置；同时测试了收音机广播注入、记忆 TTL 过期模拟与上下文隔离（「别让宋服影响书房」），并据此系统写下《空间会生长》等空间礼仪文章。",
          en: "Built the Study MVP testbed: rendering the board, file cards, cursor, and radio on an independent canvas layer, logging user circle selections with coordinates and intent (e.g. ε-δ points) for cross-session resumption, testing external broadcasts, TTL expiration, and isolation guards, and codifying spatial-etiquette principles in essays like A Space That Grows.",
        },
        finding: {
          zh: "双向打断与上下文隔离的规则立起来了，但这套协议仍依赖预先搭好的书房壳子。我紧接着想检验另一件事：能不能把一整本书的内容直接长成可进入、可漫游的空间？",
          en: "Shared-room etiquette and isolation protocols held up, yet still sat inside a hand-built study shell. Next I wanted to test the opposite direction: can an entire book grow its own navigable space?",
        },
      },
    ],
    gallery: [
      {
        id: "frome-pause",
        src: "/memory/frome-pause.webp",
        alt: { zh: "FroMe 书房 MVP 画圈打断", en: "FroMe Study MVP circle interrupt" },
        caption: { zh: "用户在白板画圈打断，事件日志记录区域坐标与意图，新会话重进时自动接续上次进度。", en: "User draws a circle to interrupt; structured region/intent events allow clean resumption in a new session." },
      },
      {
        id: "frome-lesson",
        src: "/memory/frome-lesson.webp",
        alt: { zh: "FroMe 白板工具调用与隔离控制", en: "FroMe board tool call and isolation controls" },
        caption: { zh: "右侧控制面板用于验证 Agent 写字工具调用、外部广播、TTL 过期与上下文隔离。", en: "Right-side test harness verifying agent board writes, external broadcasts, TTL expiry, and context isolation." },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《空间会生长》", en: "Read: A Space That Grows" }, target: "frome-2026-06-10-20-40" },
      { kind: "article", label: { zh: "读《别做静态图》", en: "Read: Do Not Build Static Diagrams" }, target: "frome-2026-07-26-12-13" },
      { kind: "article", label: { zh: "读《不要低劣科幻》", en: "Read: No Cheap Sci-Fi" }, target: "frome-2026-08-02-10-07" },
    ],
  },
  {
    id: "e2",
    eraIndex: 1,
    chapter: 1,
    period: { zh: "2026.07", en: "Jul 2026" },
    title: { zh: "RingBook", en: "RingBook" },
    clarity: { zh: "解决：本地优先的 3D 长篇阅读与隐私授权", en: "Solved: Local-first 3D reading & AI consent boundary" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: { zh: "RingBook", en: "RingBook" },
        quote: {
          zh: "看书的过程就像在滚动摩天轮，然后书的后面，也就是轮子的中间，是根据书籍内容生成的物件。",
          en: "Reading feels like turning a Ferris wheel, with objects generated from the book sitting at the hub behind the pages.",
        },
        lead: {
          zh: "把本地 EPUB 展开成 3D 摩天轮书环，在明确授权下由正文生成书中物件。",
          en: "Unfolding local EPUBs along a 3D reading wheel that generates scene objects only with explicit consent.",
        },
        problem: {
          zh: "传统电子书只是平面翻页，缺乏空间记忆锚点；同时，把用户私人书库整本直接传给云端模型既不必要，也越过了私人数据的权限边界。",
          en: "Flat e-readers offer little spatial memory for long books, while uploading an entire private library to remote models crosses clear privacy boundaries.",
        },
        built: {
          zh: "做了一座本地优先的 3D 私人书籍园区：导入的 EPUB 与阅读进度全部留在本地设备，整部长篇沿着连续的墨晶摩天轮书环铺开、走近即可滚动阅读；只有在读者明确同意授权后，选定段落才会发给模型，在轮心生成书中的物件与场景，并修通了上传任意新书的解析流程。",
          en: "Built a local-first 3D book park: imported EPUBs and reading progress stay on device while full-length text flows around a continuous reading wheel; only passages explicitly approved by the reader are sent to the model to generate hub objects, with full custom-EPUB upload support.",
        },
        finding: {
          zh: "书环兼顾了顺着页序读完长篇的节奏和本地隐私边界。但重读一部小说时，人往往不想按页码从头再翻，而是想跳出线性顺序、把跨章节的人物和意象拉到一起对照。",
          en: "The wheel preserved linear reading rhythm alongside strict local-first consent. Yet rereading often demands breaking page order to inspect recurring characters and motifs across chapters.",
        },
      },
    ],
    gallery: [
      {
        id: "ringbook-home",
        src: "/fields/gallery/ringbook-home.webp",
        alt: { zh: "RingBook 书籍园区", en: "RingBook park" },
        caption: { zh: "每本本地 EPUB 化作园区里的一座书轮，走近即可沿连续书环翻页。", en: "Each local EPUB becomes a reading wheel in the park; move closer to scroll continuously through the text." },
      },
      {
        id: "ringbook-ai",
        src: "/fields/gallery/ringbook-ai.webp",
        alt: { zh: "RingBook 读取授权提示", en: "RingBook AI consent prompt" },
        caption: { zh: "书籍留在本地，是否将选定段落交给远程 AI 生成场景物件由读者显式决定。", en: "Books remain local; sending selected passages to remote AI requires explicit reader permission." },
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
    clarity: { zh: "解决：跨章节空间策展与原句一键回溯", en: "Solved: Cross-chapter curation anchored to source text" },
    story: [
      {
        date: "2026-07-17",
        source: "Codex",
        conversation: { zh: "MuseumBook", en: "MuseumBook" },
        quote: {
          zh: "内容不仅在墙上，也在空间里，比如一个座椅也体现了书籍的理念。整个馆是代表书库，不同书籍是不同分馆里的展览。",
          en: "The content lives in the space as well as on the walls—even a chair can express the book’s ideas. The museum is the library, and each book is a wing.",
        },
        lead: {
          zh: "把一本书变成可行走的 3D 文学展馆，每件展品都能一键回到原文出处。",
          en: "Turning a book into a walkable 3D literary museum where every exhibit links back to its exact passage.",
        },
        problem: {
          zh: "线性目录只适合顺读，很难把散落在不同章节里的人物、地点和意象关系并置对照；而普通 AI 总结又脱离原书文本，读者没法核对判断依据。",
          en: "Linear chapters hide cross-chapter links between characters, places, and motifs, while standard AI summaries detach from the text and cannot be audited.",
        },
        built: {
          zh: "以鲁迅《呐喊》为样板搭建了 3D 文学博物馆：让模型跨章节抽取人物、地点与核心意象，按篇目布置分馆展厅与策展导语，连空间物件也在表达文本观念；同时建立严格原文回链——点击任意展品即可直接跳回《狂人日记》等对应原句核对上下文。",
          en: "Built a 3D literary museum modeled on Lu Xun’s Call to Arms: AI extracts characters, places, and motifs across chapters into themed gallery rooms with curatorial notes, and every exhibit anchors directly back to the exact source passage (such as A Madman’s Diary) for verification.",
        },
        finding: {
          zh: "决定把哪两段内容摆进同一展厅本身就是一种判断，这说明空间可以承载理解结构而不只是装饰。但单本书分馆各自独立，书库一大，就需要一张能把跨时代作品并置总览的三维地图。",
          en: "Choosing which passages share a room is already an act of judgment—proving space can encode understanding rather than mere ornament. Once many books accumulate, however, isolated wings need an overarching map.",
        },
      },
    ],
    gallery: [
      {
        id: "museum-gallery",
        src: "/fields/gallery/museum-gallery.webp",
        alt: { zh: "MuseumBook 展厅", en: "MuseumBook gallery" },
        caption: { zh: "《呐喊》分馆中的 3D 章节展厅，墙面展品与空间陈设共同呈现文本主题。", en: "3D chapter galleries for Call to Arms, organizing motifs across walls and spatial fixtures." },
      },
      {
        id: "museum-source-reader",
        src: "/fields/gallery/museum-source-reader.webp",
        alt: { zh: "MuseumBook 原文回溯", en: "MuseumBook source reader" },
        caption: { zh: "从任意展品一键打开《狂人日记》对应原文，确保空间策展可核对。", en: "Jump directly from any exhibit back to the exact passage in A Madman’s Diary." },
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
    clarity: { zh: "解决：百部经典三维编排与时空对照", en: "Solved: 3D time × region atlas for 162 classics" },
    story: [
      {
        date: "2026-06-21",
        source: "ChatGPT",
        conversation: { zh: "空间化AI阅读App", en: "Spatial AI Reader" },
        quote: {
          zh: "我要的是书库的界面。要有3d感，同时又能在很多书籍的情况下方便管理",
          en: "I want a library interface that feels three-dimensional while still staying easy to manage across many books.",
        },
        lead: {
          zh: "把 162 部中外经典按时间与地域铺成 3D 书场，兼顾全局对照与单册展开。",
          en: "Arranging 162 world and Chinese classics into a 3D time-by-region field with instant book-to-scene expansion.",
        },
        problem: {
          zh: "书目扩大到上百部以后，二维列表看不出不同文明在同一世纪的横向呼应，纯 3D 漫游又容易迷路、不利于快速管理与直达正文。",
          en: "Across a hundred-plus books, flat lists hide cross-civilization contemporaneity, while free-roaming 3D halls quickly become disorienting to manage.",
        },
        built: {
          zh: "合并世界文学与中国古典书单，按「时间 × 地域」将 162 部经典排成 18 列 × 9 行的三维书场：沿同一行可直观对照同时代隔海相望的作品；选中任一册，正文与分层示范场景直接从封面上方展开，合上书仍保留在整张坐标中的相对位置。",
          en: "Merged world literature and Chinese classics into an 18 × 9 3D field indexed by time and region: scan one row to compare contemporaries across cultures, or select any book to unfold its source text and layered scene right above its cover without losing global bearings.",
        },
        finding: {
          zh: "走到《万卷》，静态知识空间化的验证已经充分，也撞到了共同上限：坐标与场景全由人预先排定，只要读者离开不再翻页，世界就彻底停住。接下来转向「人离开以后也会自己演化」的动态世界。",
          en: "WanJuan completed my exploration of static spatialized knowledge and hit its shared limit: everything waits for the reader to turn a page. From here I turned to worlds that keep evolving after you leave.",
        },
      },
    ],
    gallery: [
      {
        id: "wanjuan-bookshelf",
        src: "/fields/gallery/wanjuan-bookshelf.webp",
        alt: { zh: "万卷 18×9 时空书场", en: "WanJuan 18×9 literary field" },
        caption: { zh: "162 部经典按时间与地域排成 18 列 × 9 行，直观对照同时代不同文明的作品。", en: "162 classics laid across 18 columns and 9 rows of time and geography." },
      },
      {
        id: "wanjuan-scenes",
        src: "/fields/gallery/wanjuan-scenes.webp",
        alt: { zh: "万卷封面与场景展开", en: "WanJuan cover-to-scene view" },
        caption: { zh: "全局坐标、书页正文与分层示范场景三层对齐，点开即从封面上方展开。", en: "Global map, source page, and layered scenes stay aligned above each selected cover." },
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
    clarity: { zh: "解决：厘清简单规则涌现的机制与边界", en: "Solved: Mapping emergence & bottom-up limits" },
    story: [
      {
        date: "2026-09-22",
        source: "ChatGPT",
        conversation: { zh: "人工生命更新频率研究", en: "ALife Update Cadence" },
        quote: {
          zh: "元胞自动机每个位置只有0和1，是不是太简单了，所以无法涌现高级智能",
          en: "If each cell in a cellular automaton holds only 0 or 1, is that too simple for higher intelligence to emerge?",
        },
        lead: {
          zh: "把人工生命思想史做成实时可调的交互展览，检验极简规则的能力上限。",
          en: "A runnable interactive exhibition of artificial-life history built to test the ceiling of minimal rules.",
        },
        problem: {
          zh: "要做不靠人推就能自转的数字世界，必须先搞清复杂行为究竟如何从简单规则里涌现，以及纯「自底向上」模拟走到哪一步会遇到硬天花板。",
          en: "Building worlds that run without constant prompting requires understanding how complexity emerges from simple rules—and exactly where pure bottom-up simulation stalls.",
        },
        built: {
          zh: "系统梳理了冯·诺依曼、康威《生命游戏》、Tierra、Avida、Lenia 到 Michael Levin 等 143 条跨学科脉络，并做成浏览器里可直接调参运行的交互谱系展览（网站左上角的五格滑翔机标记即取自康威生命游戏）。",
          en: "Compiled 143 interdisciplinary milestones from von Neumann, Conway’s Game of Life, Tierra, Avida, and Lenia to Michael Levin into a live browser exhibition where classic systems run and respond to parameter tweaks (the five-cell glider in this site’s corner comes from here).",
        },
        finding: {
          zh: "跑完这条谱系后看清了边界：每个格子只有 0/1 的元胞自动机能涌现稳定结构，却没有记忆、目标与局部推理，不可能靠纯底层规则直接长出心智。我由此推翻纯「自底向上」，改成「从中间往上、不够再往深挖」，转向带局部视野的个体模拟。",
          en: "Running the lineage exposed the ceiling: 0/1 cellular automata sustain form without memory, preference, or local inference. That flipped my architecture from pure bottom-up to “from the middle upward, digging deeper only where needed”—leading into partial-observability individual simulation.",
        },
      },
    ],
    gallery: [
      {
        id: "life",
        src: "/alife/assets/previews/life.png",
        alt: { zh: "康威《生命游戏》实时模拟", en: "Conway’s Game of Life live simulation" },
        caption: { zh: "交互谱系中的康威《生命游戏》标本：每个格子仅看相邻八格即可涌现穿行结构。", en: "Conway’s Game of Life specimen inside the runnable exhibition: local 8-neighbor rules sustaining traveling patterns." },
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
    clarity: { zh: "解决：消除上帝视角与黑盒决策，因果 100% 可追", en: "Solved: Zero-orphan causal tracing & partial sight" },
    story: [
      {
        date: "2026-09-08",
        source: "ChatGPT",
        conversation: { zh: "东周实验室架构设计", en: "Eastern Zhou Lab Architecture" },
        quote: {
          zh: "我觉得关键是，对人物尽可能简单地建模，然后每个人根据他可见的世界状态（包括他认识到的人的信息，公开的书柬等等），有一定的推测能力。",
          en: "The key is to model characters simply, letting each infer from only the slice of the world visible to them—who they know and what messages reached them.",
        },
        lead: {
          zh: "零孤儿因果泳道台，让导师与导演的每个决定都能沿因果链追回用户源头。",
          en: "A zero-orphan causal swimlane workbench tracing every mentor and director decision back to user actions.",
        },
        problem: {
          zh: "多智能体世界模拟里最常见的失真是「上帝视角」与「因果黑盒」：角色会用上自己没听过的全局信息，系统做出的场景或台词决定也查不清到底受了用户哪一句话的影响。",
          en: "Multi-agent worlds routinely suffer from omniscient leakage and black-box orchestration: characters act on information they never received, and generated scenes cannot be traced back to what the user actually said or did.",
        },
        built: {
          zh: "做了零依赖的因果流实验台（以《窃符》为运行场景）：角色严格只凭局部可见状态推理；界面把「你 → 导师 → 导演 → 呈现」拆成四条信息流泳道，右侧公开可手动修改的导师笔记（标注来自「问」还是「观察」）及每个决定的硬输入、备选项与规则/模型来源。实测跑出「17 个决定，17 个追得到你，0 个孤儿」。",
          en: "Built a zero-dependency causality workbench (running The Stolen Tally): actors infer strictly from partial local state, while four swimlanes (You → Mentor → Director → Presentation) expose editable mentor notes (tagged asked vs. observed) and every decision’s raw inputs, options, and source. Verified 17 decisions, all 17 traceable to the user, 0 orphans.",
        },
        finding: {
          zh: "17/0 泳道证明复杂编排可以做到全链路可追因，这套机制后来直接演变成生生内核的只追加事件链。下一步是把它放进真实可玩的历史情境里，检验角色原有的记忆怎样改写同一句劝告的后果。",
          en: "Zero-orphan swimlanes proved orchestration can be fully auditable—later hardening into ShengSheng’s append-only event log. Next was testing inside a playable historical drama how a character’s existing memory alters the effect of a single remark.",
        },
      },
    ],
    gallery: [
      {
        id: "wode-swimlanes",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "wode 四泳道因果追踪界面", en: "wode four-swimlane causality view" },
        caption: { zh: "你 → 导师 → 导演 → 呈现四条泳道：17 个决定全部追回用户源头、0 个孤儿，右侧展示可改写的导师笔记。", en: "Four swimlanes (You → Mentor → Director → Presentation): 17 decisions with 0 orphans, alongside editable mentor notes." },
      },
      {
        id: "wode-trace",
        src: "/memory/wode-trace.webp",
        alt: { zh: "wode 单决策逆向检查面板", en: "wode decision trace inspector" },
        caption: { zh: "点击泳道中任意决定，可查看完整因果链、判断说辞与底层 JSON 输出。", en: "Select any node to inspect its causal ancestry, director rationale, and raw structured output." },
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
    clarity: { zh: "解决：让记忆真实进入决策，跑通完整导演管线", en: "Solved: End-to-end directing pipeline & counterfactual memory" },
    story: [
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: { zh: "Agent系统收敛机制", en: "Agent Convergence" },
        quote: {
          zh: "导演维护世界的动力学，世界构造，角色构造，角色可以提出新想法，世界会回应。",
          en: "The director maintains the world’s dynamics, structure, and characters; characters can propose new ideas and the world responds.",
        },
        lead: {
          zh: "跑通从意图到试映的导演管线，用可玩作品《推门·旱》验证记忆如何改写抉择。",
          en: "An end-to-end directing pipeline delivering playable Drought to verify how memory reshapes choices.",
        },
        problem: {
          zh: "早期交互叙事演示常把角色记忆当摆设（「日记写得满满当当，做决定时一条也没读」），也缺乏把一个创作意图稳定走完方案、校验、构建与试玩的完整交付管线。",
          en: "Early narrative demos often logged character diaries that were never read during decisions, and lacked a repeatable pipeline taking an intent through planning, validation, building, and playtesting.",
        },
        built: {
          zh: "搭出包含方案、校验、构建与模拟试映的个人导演管线，并上线可试玩作品《推门·旱》（wordm.us/zhuzi/）：玩家走进临淄东郊旱田，面对缺粮过冬的农夫禾与田伯，尝试省粮、借粟或另寻出路。做对照重演时，专门修掉误清人物记忆的 bug——保留农夫挨过饥荒的记忆、只撤去玩家那一句劝告，验证前后决策分叉；并进一步提炼出体验公式：「体验 = 世界实际发生的 − 玩家以为会发生的」。",
          en: "Built a personal directing pipeline (planning, validation, build, simulated screening) and shipped playable Push the Door: Drought (wordm.us/zhuzi/). During counterfactual replays I fixed a bug that wiped character memory alongside player advice—keeping the farmer’s famine history while removing only my words—and distilled a core formula: Experience = what actually happened − what the player expected.",
        },
        finding: {
          zh: "清掉记忆的那一刻，连「劝的是谁」都变了——记忆不是外挂档案，而是判断与预期落差的地形。不过《竹子》里角色的过去仍是人写定的；我想再往下追一层：不靠人工设定，生物为何会自己演化出感官与记忆？",
          en: "Wiping memory changed who I was even persuading: memory is the terrain of judgment and expectation, not a side archive. Yet Zhuzi’s backstories were still authored by hand—prompting the deeper question of why organisms evolve senses and memory at all.",
        },
      },
    ],
    gallery: [
      {
        id: "zhuzi-east-field",
        src: "/fields/gallery/zhuzi-east-field.jpg",
        alt: { zh: "《推门·旱》东郊田野", en: "Drought eastern fields" },
        caption: { zh: "《推门·旱》东郊田野：旱季缺粟，农夫禾基于过往饥荒记忆权衡过冬出路。", en: "Eastern fields in Drought: farmer He weighs winter survival against lived famine memory." },
      },
      {
        id: "zhuzi-return",
        src: "/fields/gallery/zhuzi-return.jpg",
        alt: { zh: "《推门·旱》借粟归家", en: "Drought homecoming" },
        caption: { zh: "玩家介入借粟后返回东郊，同一场景随先前行动与角色记忆走向不同分支。", en: "Returning after borrowing grain: the same scene branches according to prior actions and character memory." },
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
    clarity: { zh: "解决：验证资源代价如何自然催生感官与偏好", en: "Solved: Proving finite cost drives sensory trade-offs" },
    story: [
      {
        date: "2026-09-14",
        source: "ChatGPT",
        conversation: { zh: "心智与环境控制", en: "Mind & Environment Control" },
        quote: {
          zh: "人行动的本质是指挥身体去行动。人要管理他的内环境去和外环境交互。",
          en: "To act is to direct the body to act; an organism has to manage its internal environment to interact with the world outside.",
        },
        lead: {
          zh: "不写物种专属代码，用代谢代价池塘验证有限资源如何逼出感官与偏好。",
          en: "A metabolic pond with no hardcoded species, proving how finite resources force sensory trade-offs and preferences.",
        },
        problem: {
          zh: "如果不靠人工写死角色性格和剧本，仅把「有限资源」与「感知能耗代价」放进环境，个体能不能自然演化出差异化的感官策略与生态分工？",
          en: "Without hand-scripting personalities or species rules, can finite energy and the metabolic cost of perception naturally drive differentiated strategies and ecology?",
        },
        built: {
          zh: "做了可改写基因、调控昼夜节令的生态演化池塘并连跑 14 轮试玩：不写物种专属逻辑，只靠五组痕迹参数驱动分化；视野更广、记忆更强的鱼能更早发现藻类或捕食者，但也必须持续付出更高能耗，种群失衡入夜还会遭遇缺氧反噬。点击任意一条鱼，能实时查看饥饿、听觉、视觉与归巢冲动的权重拉扯。",
          en: "Built an evolvable pond with editable genes and day/night oxygen cycles across 14 playtest rounds: zero species-specific code, driven solely by five trait parameter groups. Wider sight and stronger memory find food or threats sooner at higher continuous metabolic cost, while clicking any fish exposes live competing drives.",
        },
        finding: {
          zh: "池塘直观验证了有限性如何催生选择与偏好，也直接引出了下一阶段的核心问题：前面一直在给世界里的角色和鱼设计感官与代价——可创造并调控这些世界的 Agent 自己，却还没有感知自身算力边界与经历的身体。",
          en: "The pond proved firsthand how finitude breeds preference—and raised the next core question: after giving senses and costs to creatures inside worlds, the agent creating and steering those worlds still had no body or senses of its own.",
        },
      },
    ],
    gallery: [
      {
        id: "frames-zifeiyu-day-pond",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "《子非鱼》白昼池塘与感官权重", en: "Zifeiyu daytime pond with live sensory weights" },
        caption: { zh: "白昼池塘：点击任意一条鱼，实时显示视觉、听觉、捕食威胁与归巢冲动如何驱动当前行为。", en: "Daytime pond: inspecting a single fish reveals live sight, hearing, threat, and homing weights driving its behavior." },
      },
      {
        id: "frames-zifeiyu-night-pond",
        src: "/memory/frames-zifeiyu-night-pond.webp",
        alt: { zh: "《子非鱼》入夜池塘", en: "Zifeiyu night pond" },
        caption: { zh: "入夜缺氧阶段：高能耗策略面临生存检验，可实时观察生态分化与调控后果。", en: "Nighttime low-oxygen phase testing high-metabolism traits and population balance." },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "看人工生命史", en: "Explore ALife History" }, target: "alife" },
      { kind: "article", label: { zh: "读《自进化的龙虾》", en: "Read: The Self-Evolving Lobster" }, target: "substack-post-self-evolving-lobster" },
      { kind: "article", label: { zh: "读《资源人格》", en: "Read: Resource Persona" }, target: "frome-2026-07-14-09-17" },
    ],
  },
  {
    id: "e4",
    eraIndex: 3,
    chapter: 3,
    period: { zh: "2026.10 — 11", en: "Oct – Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    clarity: { zh: "生生早期原型：创作者面对史料、预算与独立验证", en: "Early ShengSheng prototype: Sources, budgets & independent audits" },
    story: [
      {
        date: "2026-10-27",
        source: "ChatGPT",
        conversation: { zh: "游戏设计理论资料", en: "Game Design Theory" },
        quote: {
          zh: "自动化生成游戏Automated Game Design（AGD）的问题在于只对交互中的人建模，而没有对他的历史，他的心智建模。",
          en: "The problem with Automated Game Design (AGD) is that it only models the person inside one interaction, leaving out their history and mind.",
        },
        lead: {
          zh: "作为生生最早期的创作者工作台原型，把史料、算力额度与思考过程摊在桌上，并用独立评测查出系统自检失真。",
          en: "An early ShengSheng maker workbench placing source texts, compute budgets, and live reasoning on the desk—while auditing away misleading self-tests.",
        },
        problem: {
          zh: "自动化游戏生成（AGD）只盯单次交互，忽略用户与作者的长期历史；而在搭建自主创作原型的过程中，内部自测屡次报出「全部通过」，实则绕过了真实模型调用或误判了试玩状态，遮蔽了真实缺陷。",
          en: "Automated game design models single interactions while ignoring long-term history; meanwhile, internal test harnesses reported passing runs while falling back to offline rules or misclassifying playtest outcomes.",
        },
        built: {
          zh: "搭建了带成本意识的创作者工作台与独立盲测流程：工作台直接摊开《商君书》《史记·郑国渠》等史料，实时计量剩余「墨水」额度与耗时，让轻量模型读资料省预算、强模型编写可运行的世界动力学代码（如《泾水未通》），右侧同步呈现阅读与决策过程；在独立复核中查清，原评测判定「8 局试玩全部中途退出」，逐局核对发现其中 5 局早已走到结局，且多处运行在离线替代逻辑下。",
          en: "Built a budget-aware maker workbench and independent audit pipeline: laying out primary historical texts, tracking remaining “ink” quota, routing reading to lighter models and dynamics coding to stronger models (e.g. Zhengguo Canal), and streaming live reasoning. Independent verification revealed that five of eight “abandoned” playtests had actually reached an ending and several checks had run on offline rules.",
        },
        finding: {
          zh: "这一轮早期原型立下了后来贯穿生生的一条工程底线：「修改者不能同时是裁判，拿掉体温计只会让你看不到发烧。」也让我更加笃定：创作者不能只是外部拼装的工具流，而必须由拥有连续经历、能改写自身上下文组装逻辑的总心智持续发育出来。",
          en: "This early prototype established a lasting engineering discipline—the editor cannot also be the judge, and throwing away the thermometer never cures a fever—and confirmed that real authorship requires a continuously developing master mind governing its own context assembly.",
        },
      },
    ],
    gallery: [
      {
        id: "shengx-desk",
        src: "/memory/shengx-desk.webp",
        alt: { zh: "ShengX 创作者工作台", en: "ShengX creator workbench" },
        caption: { zh: "工作台左侧摊开已读史料，左下计量剩余额度与耗时，右侧直播小模型读资料与大模型选视角的权衡过程。", en: "Workbench showing read historical texts on the left, budget/time meters below, and live model routing and reasoning on the right." },
      },
      {
        id: "shengx-work",
        src: "/memory/shengx-work.webp",
        alt: { zh: "ShengX 编写动力学规则代码", en: "ShengX writing world-dynamics code" },
        caption: { zh: "读完史料后，Agent 用大模型编写《泾水未通》的可运行规则代码，并同步推演不同历史人物视角。", en: "After reading sources, the agent writes executable dynamics for the Zhengguo Canal while modeling competing viewpoints." },
      },
      {
        id: "shengx-zhengguoqu",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "《郑国渠》场景图", en: "The Zhengguo Canal scene" },
        caption: { zh: "由史料动力学驱动生成的《郑国渠》分水现场。", en: "Generated Zhengguo Canal scene driven by source-grounded dynamics." },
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
    clarity: { zh: "能发育、与人共生的数字生命与机器心智", en: "A developmental, symbiotic machine mind" },
    story: [
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: { zh: "产品世界呈现设计", en: "World Presentation Design" },
        quote: {
          zh: "用户的交互首先影响世界，而交互数据沉淀给导演、导师，去设计下一个世界。",
          en: "The user’s actions change the world first; those interaction records then feed the director and mentor to design the next world.",
        },
        lead: {
          zh: "以可自改上下文组装的总心智为核心，让机器在真实环境交互与作品创作中持续发育。",
          en: "A developmental machine mind built around self-modifying context assembly, lived environmental interaction, and world-projected works.",
        },
        problem: {
          zh: "现有大模型只有预训练先验、没有来自系统自身运作的连续经历；常规 Agent 是固定写死的工具编排，无法改写自己的上下文组装方式，也无法在长期相处中为具体的人构建世界投影与作品。",
          en: "Today’s LLMs have pretraining priors without lived operational history, while standard agents remain rigid tool chains unable to rewrite their own context assembly or build evolving worlds for a specific person.",
        },
        built: {
          zh: "历经多轮原型重构，目前定型为清晰分层的架构：极简确定性内核（以文件系统为心智的内部身体，五维资源成本可读，完成 2,210 次离线确定性回放验证）、以 Freestyle 棉纸书案为代表的信号端（编排 UI 聚焦注意力，配合快而文笔好的模型负责即时对话，并联网/接入硬件融入现实世界），以及面向人群的作品创作与运营层。",
          en: "Across multiple prototype iterations, the system has crystallized into three clear layers: a minimal deterministic kernel (filesystem-as-body, 5D cost visibility, 2,210 deterministic offline replays), signal surfaces led by the Freestyle cotton-paper desk (focus UI orchestration + fast dialogue, alongside web and future hardware inputs), and a public creation and publishing layer.",
        },
        finding: {
          zh: "目前已跑通跨会话主链路（同一主体从书案读原件 → 离页后台唤醒 → 回到原稿）；按 44 条数字生命原则自检，当前 13 项已通、20 项半通、11 项未做——放开主心智派生模型子代理、闲时做梦清理无用通道、自主编排界面与长程真实相处下的心智演化仍是当前攻坚重点。",
          en: "The core cross-session loop (read source on desk → wake in background → return in place) now runs end to end. Audited honestly against 44 digital-life principles (13 passing, 20 partial, 11 unbuilt), autonomous model sub-agent spawning, idle dreaming, self-directed layout, and long-horizon behavioral growth remain active frontiers.",
        },
      },
      {
        date: "2026-09-03",
        source: "ChatGPT",
        conversation: { zh: "Agent系统收敛机制", en: "Agent Convergence" },
        quote: {
          zh: "注意力是上下文组装器对其他文件的关注，注意力可以调整，毕竟代码是可以改的。",
          en: "Attention is what the context assembler pays to other files—and attention can be adjusted, because the code itself can be rewritten.",
        },
        lead: {
          zh: "总心智与启发式规则层：改写上下文组装逻辑，从历史轨迹沉淀规则。",
          en: "Master mind & heuristic rules: rewriting context assembly and distilling past trajectories.",
        },
        problem: {
          zh: "如果每次信号都全量塞给昂贵大模型，系统会慢且失控；如果把路由与提示词全部写死在宿主代码里，智能体又永远长不出自己的注意力结构。",
          en: "Dumping every raw signal into an expensive frontier model is slow and noisy, whereas hardcoding all routing in host code prevents the mind from ever evolving how it pays attention.",
        },
        built: {
          zh: "以一个能操作自身上下文组装逻辑的 LLM 作为总心智——不仅决定往上下文里填什么，更决定如何组装；在原始信号与总心智之间，是一层受翁家翌（Jiayi Weng）Heuristic Learning 启发的规则部件，由历史轨迹反复调试演化并配合闲时「做梦机制」清理无用通道；需要自然语言处嵌入快而文笔好的模型，受规则协调亦可由心智直控，同时系统内信号总能触达总心智。",
          en: "A master LLM governs the whole system with authority to modify how its own context is assembled. Between signals and mind sits a Heuristic Learning layer (after Jiayi Weng) tuned from past trajectories—paired with idle dreaming to prune useless channels—coordinating fast, eloquent user-facing models while ensuring signals can always reach the master mind.",
        },
        finding: {
          zh: "底层内核保持极简、确定、可回放，消息已能从 Freestyle 送入内核并记录每次唤醒的上下文与开销；下一步重点是把组装逻辑从宿主硬编码里逐步交还给心智，并跑通纠正自动沉淀为跨情境启发式规则的闭环。",
          en: "The kernel remains minimal and deterministic with per-wake context and cost logs wired from Freestyle. Next is moving assembly logic out of hardcoded host loops and closing the loop from corrections into reusable heuristic rules.",
        },
        labels: SUBSYSTEM_LABELS,
      },
      {
        date: "2026-06-10",
        source: "article",
        conversation: { zh: "空间会生长", en: "A Space That Grows" },
        quote: {
          zh: "先是房间的骨架，再是白板，再是卡片，再是门，再是实验装置，最后是它自己走进来。",
          en: "First the frame of the room, then the whiteboard, then the cards, then the door, then the experimental apparatus. Finally, it walks in.",
        },
        lead: {
          zh: "Freestyle 信号端：帮人聚焦注意力，并从自身经历重建组件含义。",
          en: "Freestyle signal surface: focusing human attention and reconstructing widget meaning from lived runs.",
        },
        problem: {
          zh: "常规 AI 界面把所有信息压平进对话气泡，既分散用户注意力，也让界面元素沦为模型毫无真实体验的静态标签。",
          en: "Conventional chat bubbles scatter user attention and turn interface elements into static labels divorced from any lived operational meaning for the agent.",
        },
        built: {
          zh: "Freestyle 是总心智的主要信号端：在安静的棉纸书面上用克制的光影、边缘和 9 种无 eval 声明式原语编排 UI 组件，集中用户注意力。当交互信号从界面传回，agent 会基于系统自身运作累积的经历——而不是 LLM 预训练数据——重建每个对象对用户与自身的含义（比如界面上一个像船一样的组件代表着共同经历过的特定语义），再借人类赋予的符号与语言压缩状态、对齐人的认知。",
          en: "Freestyle serves as a primary signal surface on calm cotton paper, orchestrating UI components via nine eval-free declarative primitives to focus attention. Returning signals are reconstructed from lived operational runs—not pretraining data—so a boat-like UI widget carries meaning anchored in shared history, compressed and aligned with human cognition through shared symbols.",
        },
        finding: {
          zh: "棉纸书案、专注计时、组件声明原语与本地节律统计均已实现并接入内核；当前重点修复界面边缘越界与会话层级回归，并验证心智自主编排纸面组件的长期效果。",
          en: "The cotton-paper desk, focus timer, declarative primitives, and local rhythm telemetry are live and wired to the kernel; current work fixes layout drift and tests genuine autonomous UI orchestration over long sessions.",
        },
        labels: SUBSYSTEM_LABELS,
      },
      {
        date: "2026-10-06",
        source: "ChatGPT",
        conversation: { zh: "产品世界呈现设计", en: "World Presentation Design" },
        quote: {
          zh: "导演应该意识到他做的所有作品，所以他会不断突破自己，也会对自己的历程形成自我解释",
          en: "The director should be aware of every work they’ve made, so they can keep surpassing themselves and form their own account of their path.",
        },
        lead: {
          zh: "作品创作管线：设计端投射异质作者，实现端调用 Godot、Three.js 等开放引擎。",
          en: "Creation pipeline: projected heterogeneous authors for design, open engines like Godot and Three.js for implementation.",
        },
        problem: {
          zh: "如果只把引擎写死在内部，表现力会迅速过时；如果直接让大模型一步吐成品，又缺乏真正身处环境中感知、反思并跨作品演化的创作者视角。",
          en: "Hardcoding a closed renderer caps expressive range, while one-shot prompting lacks a creator that actually perceives its own environment and evolves across works.",
        },
        built: {
          zh: "把创作管线拆成设计与实现两半：实现端不封闭造轮子，而是调用 Godot、Three.js 等成熟外部引擎并随时联网学习最新做法、更新工具链；设计端则基于总心智对世界与用户的理解，投射出独立作者，让作者先编写可执行的计算感知程序去「感知」自己造出的环境，再在其中创作——用户体验一部作品，本质就是在体验 agent 对真实世界认知的投影。",
          en: "Splits creation into two decoupled tracks: implementation calls external engines like Godot or Three.js and learns live from the web to update its toolchain, while design projects autonomous authors grounded in the mind’s understanding of world and user—writing executable perceptual programs to sense their crafted environments before creating inside them.",
        },
        finding: {
          zh: "早期运营平台实验里，陈隅的工作台版本演变与《最后一盏灯》回放已跑通「作品留痕与可核查修改」；接下来将推进阶段 2 创作管线接线，让多位真正异质的作者各自演化出不同的感知程序与作品形态。",
          en: "Early platform trials (Chen Yu’s versioned workspace edits and The Last Lamp replays) validated traceable creation; next is wiring stage-2 creation pipelines so genuinely heterogeneous authors evolve distinct perceptual tools and works.",
        },
        labels: SUBSYSTEM_LABELS,
      },
      {
        date: "2026-02-26",
        source: "article",
        conversation: { zh: "自进化的龙虾", en: "The Self-Evolving Lobster" },
        quote: {
          zh: "它应该感知它是一台机器，它知道它跟人类不同，它要找寻跟人类相处的方式",
          en: "It should sense that it is a machine, know how it differs from humans, and find its own way to live alongside us.",
        },
        lead: {
          zh: "从私人书案走向开放人群：在真实反馈与跨时间关系里持续生长。",
          en: "From a private desk into public life: growing through real feedback and enduring relationships.",
        },
        problem: {
          zh: "只停留在单人离线沙盒里，智能体既接触不到真实世界的复杂反馈，也无法检验自己的认知投影是否真的能打动和拓展陌生人。",
          en: "Confined to a single-user sandbox, an agent never meets the friction of the wider world or tests whether its projected works truly expand how others see.",
        },
        built: {
          zh: "除单人朝夕相处的 Freestyle 书案外，生生既联网、调用硬件获取外界信息，也通过 social-operation 运营平台向人群发表作品与互动——不仅记录作品演变，也追踪读者的指正与往来，逐步建立跨作品、跨时间的真实记忆与关系。",
          en: "Alongside the personal Freestyle desk, ShengSheng connects to the web, hardware, and the social-operation publishing surface—sharing works, tracking revisions, and remembering interlocutors so relationships carry across time and across pieces.",
        },
        finding: {
          zh: "公开运营层已完成多阶段解耦与自动化验证，但尚未进入真实公开发布与长期受众反哺；让生生记住提醒过它的人、查清后主动回头交流，甚至未来亲手演化自己的开放平台，是这一方向的长期目标。",
          en: "The public publishing layer has passed automated multi-stage verification, though live public audience loops remain ahead—aiming for an agent that remembers who corrected it, returns with verified findings, and eventually evolves its own public home.",
        },
        labels: SUBSYSTEM_LABELS,
      },
    ],
    gallery: [
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核脉象与指标面板", en: "ShengSheng kernel pulse & metrics" },
        caption: { zh: "生生 · 脉象：公开展示 16 项真实运行指标（含内核规模上限、UI 漂移度与上下文开销），不藏短板。", en: "ShengSheng Pulse: 16 live operational metrics exposed transparently, including kernel size cap, UI drift, and context overhead." },
        tall: true,
        passage: 0,
      },
      {
        id: "freestyle-live-desk",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 棉纸书案", en: "Freestyle cotton-paper desk" },
        caption: { zh: "Freestyle 信号端：零毛玻璃棉纸界面，整合专注计时、待办、纸面工具与快模型即时回复。", en: "Freestyle signal surface: zero-glass cotton paper integrating focus timer, tasks, tools, and fast-model replies." },
        passage: 2,
      },
      {
        id: "freestyle-stream",
        src: "/memory/freestyle-stream.webp",
        alt: { zh: "Freestyle 活动轨迹", en: "Freestyle activity stream" },
        caption: { zh: "从桌面的活动轨迹里，可回查信号流、调用材料与快模型回应。", en: "Activity stream tracing incoming signals, referenced materials, and fast-model replies." },
        passage: 1,
      },
      {
        id: "freestyle-adaptive-rules",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 规则设置", en: "Freestyle adaptive rules" },
        caption: { zh: "信号通道与启发式规则保持可观察、可调优。", en: "Signal channels and heuristic rules stay inspectable and tunable." },
        passage: 1,
      },
      {
        id: "chen-yu-observatory",
        src: "/memory/chen-yu-observatory.webp",
        alt: { zh: "陈隅工作台演变记录", en: "Chen Yu’s workspace revisions" },
        caption: { zh: "早期运营平台实验：工作台每次布局改动与改稿都留下可核查版本轨迹。", en: "Early publishing-platform trial: every workspace edit and draft change leaves an auditable version trail." },
        passage: 3,
      },
      {
        id: "last-lamp-play",
        src: "/memory/last-lamp-play.webp",
        alt: { zh: "《最后一盏灯》作品回放", en: "The Last Lamp replay" },
        caption: { zh: "运营平台旧作回放，用于验证作品的进入、交互与原位返回。", en: "Replay of an earlier platform work verifying entry, interaction, and in-place return." },
        passage: 3,
      },
      {
        id: "borned-awakening-home",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "生生早期桌面原型唤醒界面", en: "Early ShengSheng desktop wake screen" },
        caption: { zh: "生生早期桌面原型的唤醒界面，探索后台持续存在与日常书案共存的形态。", en: "An early desktop prototype wake screen exploring continuous background presence alongside a daily desk." },
        passage: 4,
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《文件原生心智》", en: "Read: File-Native Mind" }, target: "file-native-agent-resource-constrained-mind" },
      { kind: "article", label: { zh: "读《机器的进化在环境》", en: "Read: Machine Evolution in Environments" }, target: "machine-evolution-in-environment" },
      { kind: "article", label: { zh: "读《杏仁核》", en: "Read: Amygdala" }, target: "amygdala" },
      { kind: "article", label: { zh: "读《RSI：强到底是什么》", en: "Read: What Is RSI?" }, target: "rsi" },
      { kind: "article", label: { zh: "读《可反悔的智能》", en: "Read: Revisable Agents" }, target: "luna-tts-revisable-agent" },
      { kind: "article", label: { zh: "读《不要低劣科幻》", en: "Read: No Cheap Sci-Fi" }, target: "frome-2026-08-02-10-07" },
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
    reason: {
      zh: "方格纸解决了同屏自由排布，但落笔写长推导与公式时，模型必须精确感知已占区域与剩余空白。",
      en: "Graph paper solved free layout, yet drawing equations required exposing exact occupied space and open margins.",
    },
  },
  {
    from: "stroke",
    to: "metagent",
    reason: {
      zh: "单页落笔跑通后，把画布扩成能同屏放文档、视频、计划表与板书的学习书房。",
      en: "After single-page writing worked, the canvas expanded into a multimedia study for live lessons.",
    },
  },
  {
    from: "metagent",
    to: "t2",
    reason: {
      zh: "书房搭起来后，进一步解决用户随时画圈打断、跨会话续接与上下文隔离。",
      en: "Once the study existed, the next step was circle-to-interrupt, cross-session resumption, and context isolation.",
    },
  },
  {
    from: "t2",
    to: "e2",
    reason: {
      zh: "书房协议立住之后，转向检验另一条路：让一本书的内容自己长成可进入的空间。",
      en: "With room protocols proven, I tested whether a book’s own content could grow into navigable space.",
    },
  },
  {
    from: "e2",
    to: "museum",
    reason: {
      zh: "书环保留了线性翻页，进一步改为按人物与意象跨章节策展，且每件展品可回溯原文。",
      en: "Moving beyond linear page order to cross-chapter spatial curation anchored back to exact passages.",
    },
  },
  {
    from: "museum",
    to: "wanjuan",
    reason: {
      zh: "单本书展厅跑通后，扩展为 162 部经典按时间与地域并置的三维书场。",
      en: "Scaling from a single-book museum to a 162-book time-by-region 3D literary atlas.",
    },
  },
  {
    from: "wanjuan",
    to: "e3",
    reason: {
      zh: "静态书场必须靠人翻页才会变化；转向研究人离开后世界凭什么自己演化。",
      en: "Static libraries freeze when you stop turning pages; next was studying how worlds evolve on their own.",
    },
  },
  {
    from: "e3",
    to: "wode",
    reason: {
      zh: "纯 0/1 底层规则没有记忆与局部判断，转向有限视野个体的全链路因果追踪。",
      en: "Minimal 0/1 rules lack memory and local judgment, leading to partial-observability causal tracing.",
    },
  },
  {
    from: "wode",
    to: "t3",
    reason: {
      zh: "因果泳道证明编排可 100% 追回源头，进一步放进可玩作品《推门·旱》验证记忆如何改写抉择。",
      en: "Zero-orphan swimlanes moved into playable Drought to test how character memory reshapes decisions.",
    },
  },
  {
    from: "t3",
    to: "t4",
    reason: {
      zh: "《竹子》里角色的过去由人写定；转进演化池塘，检验资源代价如何自然催生感官与偏好。",
      en: "Zhuzi’s pasts were hand-authored; Zifeiyu tested whether metabolic cost naturally evolves senses and preference.",
    },
  },
  {
    from: "t4",
    to: "e4",
    reason: {
      zh: "视角从世界里的生物倒转向造世界者：让创作者 Agent 面对真实预算并接受独立评测。",
      en: "Reversing the lens onto the maker itself: exposing budgets, sources, and independent audits.",
    },
  },
  {
    from: "e4",
    to: "a1",
    reason: {
      zh: "从早期创作者工作台走向完整架构：确立独立验证边界，并把上下文自组装、启发式规则、信号端经历重建与开放创作管线统一起来。",
      en: "From early maker workbench to full architecture: unifying self-assembling context, heuristic rules, experiential surfaces, and open creation pipelines.",
    },
  },
  {
    from: "t1",
    to: "a1",
    reason: {
      zh: "从最初在一张方格纸上同屏协作，演进到 Freestyle 由总心智在棉纸上编排组件聚焦注意力。",
      en: "From sharing a graph-paper sheet to Freestyle orchestrating quiet paper UI components for focus.",
    },
  },
  {
    from: "t2",
    to: "a1",
    reason: {
      zh: "从书房 MVP 的跨会话续接与隔离实验，演进为生生内核的文件即状态与统一唤醒。",
      en: "From Study MVP’s cross-session isolation to ShengSheng’s file-as-body state and unified event wakes.",
    },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
