import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type PublicStratumId =
  | "origins"
  | "space-files"
  | "perspective"
  | "falsification"
  | "convergence";

export type ExplorationTrack = "thought" | "engineering" | "convergence";

export interface PublicVisualFrame {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  objectPosition?: string;
}

export interface PublicPortalLink {
  kind: "project-card" | "standalone-work" | "article";
  label: LocalizedText;
  target: string;
}

export interface PublicPlaneSpec {
  id: string;
  track: ExplorationTrack;
  /** Short crisp title (<= 10 ZH chars / <= 6 EN words) */
  title: LocalizedText;
  /** Single sharp thesis line (<= 20 ZH chars / <= 14 EN words) */
  thesis: LocalizedText;
  /** Curated 2-3 sentence note shown ONLY inside the focus drawer */
  curatorialNote: LocalizedText;
  /** Representative large specimen visual */
  visual: PublicVisualFrame;
}

export interface PublicStratum {
  id: PublicStratumId;
  roman: string;
  index: number;
  period: LocalizedText;
  title: LocalizedText;
  /** Z-coordinate in px along the 3D corridor (0 -> -4400) */
  zDepth: number;
  /** Lateral half-spread in px; physically narrows from I -> V as thought & engineering converge */
  spreadX: number;
  /** True for Stratum V where Thought & Engineering fuse into one Horizon Monolith */
  converged?: boolean;
  thought: PublicPlaneSpec;
  engineering: PublicPlaneSpec;
  /** Extra gallery frames shown inside the focus drawer */
  gallery: PublicVisualFrame[];
  /** Direct interactive portals to public works & essays */
  portals: PublicPortalLink[];
}

export const PUBLIC_STRATA: readonly PublicStratum[] = [
  {
    id: "origins",
    roman: "I",
    index: 0,
    period: { zh: "2023 — 2026.05", en: "2023 — May 2026" },
    title: { zh: "原点与共处", en: "Origins & Co-presence" },
    zDepth: 0,
    spreadX: 310,
    thought: {
      id: "origins-thought",
      track: "thought",
      title: { zh: "走出无限画布", en: "Beyond Infinite Canvas" },
      thesis: {
        zh: "从平铺画布转向同一空间的人机共处礼仪",
        en: "From sprawling boards to shared spatial etiquette",
      },
      curatorialNote: {
        zh: "早期的探索试图把阅读与笔记铺展在无边白板上，但平面无限延展反而稀释了注意力。问题由此转向：人与心智共处一室时，何时该静默、何时才该出声？",
        en: "Early prototypes spread reading and notes across an unbounded whiteboard, yet infinite sprawl diluted focus. The real question became spatial etiquette: when should a co-present mind stay quiet, and when should it speak?",
      },
      visual: {
        id: "origins-thought-img",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "早期画布与卡片空间工作台实拍", en: "Early spatial canvas and linked cards workspace" },
        caption: { zh: "从平铺白板转向有边界的纸面空间", en: "Shifting from unbounded boards to bounded paper space" },
        objectPosition: "center top",
      },
    },
    engineering: {
      id: "origins-engineering",
      track: "engineering",
      title: { zh: "单流与唤醒节律", en: "Stream & Wake Rhythm" },
      thesis: {
        zh: "拆开事实流与演出层，把唤醒写进阈值与缓存",
        en: "Splitting fact streams from performance with wake thresholds",
      },
      curatorialNote: {
        zh: "从单向时间流笔记到拆解前缀缓存与唤醒节律，工程上的第一次分野在于不再盲目轮询上下文，而是把记忆、事实与呈现分成清晰可测的层次。",
        en: "From unidirectional time-stream notes to dissecting prefix caches and wake intervals, the first engineering break separated raw facts, memory, and staged presentation into measurable layers.",
      },
      visual: {
        id: "origins-eng-img",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: { zh: "上下文与记忆唤醒监测仪表盘实拍", en: "Context and wake telemetry dashboard" },
        caption: { zh: "把上下文、缓存与心跳变成可观测的工程指标", en: "Making context, caching, and heartbeats observable" },
        objectPosition: "center top",
      },
    },
    gallery: [
      {
        id: "origins-gal-1",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "画布与单流工作台实拍", en: "Canvas and stream workspace" },
        caption: { zh: "早期空间画布与卡片流的结构探索", en: "Early structural exploration of spatial boards and streams" },
      },
      {
        id: "origins-gal-2",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: { zh: "上下文与记忆监测面板", en: "Context and memory monitoring panel" },
        caption: { zh: "让隐形的上下文消耗与唤醒成本显形", en: "Surfacing hidden context and wake costs" },
      },
      {
        id: "origins-gal-3",
        src: "/memory/freestyle-file-paradigm.webp",
        alt: { zh: "文件范式演进对照", en: "File paradigm evolution" },
        caption: { zh: "从无限画布回退到可持久文件范式的思考记录", en: "Notes on stepping back from infinite canvas to durable file space" },
      },
    ],
    portals: [
      {
        kind: "article",
        label: { zh: "读《白板第一》", en: "Read: Whiteboard First" },
        target: "frome-2026-07-06-23-17",
      },
      {
        kind: "article",
        label: { zh: "读《时间感知》", en: "Read: Time Perception" },
        target: "frome-2026-07-19-13-28",
      },
    ],
  },
  {
    id: "space-files",
    roman: "II",
    index: 1,
    period: { zh: "2026.06 — 09", en: "Jun — Sep 2026" },
    title: { zh: "空间、物质与文件", en: "Space, Matter & Files" },
    zDepth: -1100,
    spreadX: 255,
    thought: {
      id: "space-thought",
      track: "thought",
      title: { zh: "文件即心智环境", en: "Files as Mind Environment" },
      thesis: {
        zh: "走过立体书园奇观，发现文件本身就是空间",
        en: "Passing through 3D wonders to see files as space itself",
      },
      curatorialNote: {
        zh: "我造过摩天轮书环、博物馆展厅、青绿长卷与巴拉干光影书房，让文字拥有物理尺度。走到深处才明白：真正持久的空间感不靠奇观外壳，而在可驻足、可留痕的文件结构。",
        en: "I built Ferris-wheel reading rings, museum galleries, painted scrolls, and sunlit Barragán rooms to give text physical scale. Deeper in, it became clear: enduring spatiality comes not from spectacle, but from inhabitable file structures.",
      },
      visual: {
        id: "space-thought-img",
        src: "/memory/frames-barragan-study.webp",
        alt: { zh: "巴拉干光影书房空间实拍", en: "Barragán sunlit study spatial frame" },
        caption: { zh: "光影、墙面与书页共同构成的静谧阅读空间", en: "A quiet reading room shaped by light, walls, and pages" },
        objectPosition: "center center",
      },
    },
    engineering: {
      id: "space-engineering",
      track: "engineering",
      title: { zh: "立体世界与局部读取", en: "3D Worlds & Sliced Reads" },
      thesis: {
        zh: "四座立体阅读器、人工生命谱系与按需索引",
        en: "Four 3D readers, ALife lineage, and on-demand slices",
      },
      curatorialNote: {
        zh: "工程上同时推进了三条线：WebGL 立体阅读器群（RingBook / MuseumBook / 诗经长卷 / 万卷）、可运行的人工生命史展览，以及按需切片读取的文件心智协议（RLM）。",
        en: "Engineering advanced along three fronts: WebGL spatial readers (RingBook, MuseumBook, Shijing Scroll, WanJuan), an interactive History of Artificial Life, and slice-addressed file protocols (RLM).",
      },
      visual: {
        id: "space-eng-img",
        src: "/home/ringbook-park.png",
        alt: { zh: "RingBook 立体阅读公园", en: "RingBook 3D reading park" },
        caption: { zh: "RingBook：把 EPUB 章节展开为可漫游的立体空间", en: "RingBook: unfolding EPUB chapters into navigable 3D space" },
        objectPosition: "center center",
      },
    },
    gallery: [
      {
        id: "space-gal-1",
        src: "/memory/frames-barragan-study.webp",
        alt: { zh: "巴拉干光影书房", en: "Barragán sunlit study" },
        caption: { zh: "光影书房：探索建筑感与数字界面的边界", en: "Sunlit study: probing architectural feel in digital UI" },
      },
      {
        id: "space-gal-2",
        src: "/home/ringbook-park.png",
        alt: { zh: "RingBook 立体书园", en: "RingBook 3D park" },
        caption: { zh: "RingBook 立体阅读世界", en: "RingBook 3D reading world" },
      },
      {
        id: "space-gal-3",
        src: "/alife/assets/cover.png",
        alt: { zh: "人工生命史展览", en: "History of Artificial Life exhibition" },
        caption: { zh: "人工生命史：把演化规则做成可交互的活标本", en: "History of ALife: runnable evolutionary specimens" },
      },
      {
        id: "space-gal-4",
        src: "/memory/rlm-concept.webp",
        alt: { zh: "按需局部读取架构图", en: "On-demand sliced reading architecture" },
        caption: { zh: "把大脑从全量塞入转向按需局部读取", en: "Moving from full-dump prompts to sliced file reading" },
      },
    ],
    portals: [
      {
        kind: "project-card",
        label: { zh: "进入人工生命史", en: "Enter ALife History" },
        target: "alife",
      },
      {
        kind: "project-card",
        label: { zh: "打开 RingBook", en: "Open RingBook" },
        target: "ringbook",
      },
      {
        kind: "project-card",
        label: { zh: "打开 MuseumBook", en: "Open MuseumBook" },
        target: "museum-book",
      },
      {
        kind: "article",
        label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" },
        target: "frome-2026-07-06-09-59",
      },
    ],
  },
  {
    id: "perspective",
    roman: "III",
    index: 2,
    period: { zh: "2026.08 — 10", en: "Aug — Oct 2026" },
    title: { zh: "视角与因果", en: "Perspective & Causality" },
    zDepth: -2200,
    spreadX: 195,
    thought: {
      id: "perspective-thought",
      track: "thought",
      title: { zh: "受限的认知光锥", en: "Bounded Light Cones" },
      thesis: {
        zh: "信息是世界内的物质，角色只能见其所见",
        en: "Information is diegetic matter; minds see only their cone",
      },
      curatorialNote: {
        zh: "如果每个角色都共享上帝视角，世界就不会长出真正的历史。思想上的跃迁在于把「无知」与「延迟」当成一等事实——一切消息都在空间里流动、衰减并留下后果。",
        en: "When every actor shares an omniscient view, no real history can emerge. The conceptual leap was treating ignorance and latency as first-class reality—information travels, decays, and leaves consequences inside the world.",
      },
      visual: {
        id: "perspective-thought-img",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "东周与双世界叙事长卷场景", en: "Dual-world historical simulation scene" },
        caption: { zh: "世界先于叙事运转，命运由局部信息交汇而成", en: "The world runs ahead of narration; fate emerges from local views" },
        objectPosition: "center center",
      },
    },
    engineering: {
      id: "perspective-engineering",
      track: "engineering",
      title: { zh: "零孤儿因果泳道", en: "Zero-Orphan Causal Trace" },
      thesis: {
        zh: "双世界导演与可回溯的决策因果链",
        en: "Dual-world director with traceable decision swimlanes",
      },
      curatorialNote: {
        zh: "在竹子导演管线与因果泳道中，每一个角色决策都必须锚定到它真正读过的世界内线索——从「写满日记却从未读取」推进到 17 条决定零孤儿的硬因果闭环。",
        en: "In the Zhuzi director pipeline and causal swimlanes, every decision must anchor to evidence the actor actually perceived—evolving from unread diaries to a 17-decision, zero-orphan causal ledger.",
      },
      visual: {
        id: "perspective-eng-img",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "零孤儿因果泳道图", en: "Zero-orphan causal swimlanes" },
        caption: { zh: "每一步决定都能回溯到具体的信息来源与时空节点", en: "Every decision traces back to a concrete source and moment" },
        objectPosition: "center top",
      },
    },
    gallery: [
      {
        id: "perspective-gal-1",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "双世界历史模拟场景", en: "Dual-world simulation scene" },
        caption: { zh: "世界层与表达层分离的历史剧场", en: "A historical stage separating world state from expression" },
      },
      {
        id: "perspective-gal-2",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "因果泳道实拍", en: "Causal swimlanes" },
        caption: { zh: "信息流转与角色决策的因果泳道", en: "Causal swimlanes linking perception to decisions" },
      },
      {
        id: "perspective-gal-3",
        src: "/memory/wode-trace.webp",
        alt: { zh: "决策因果追踪视图", en: "Decision causal trace view" },
        caption: { zh: "零孤儿追踪：拒绝凭空冒出的剧情", en: "Zero-orphan tracing: banning ungrounded plot jumps" },
      },
    ],
    portals: [
      {
        kind: "standalone-work",
        label: { zh: "体验《竹子》导演站", en: "Visit Zhuzi Director" },
        target: "/zhuzi/",
      },
      {
        kind: "article",
        label: { zh: "读《上下文策略》", en: "Read: Context Strategy" },
        target: "frome-2026-07-01-21-43",
      },
    ],
  },
  {
    id: "falsification",
    roman: "IV",
    index: 3,
    period: { zh: "2026.10 — 11", en: "Oct — Nov 2026" },
    title: { zh: "证伪与自迭代", en: "Falsification & Self-Iteration" },
    zDepth: -3300,
    spreadX: 130,
    thought: {
      id: "falsification-thought",
      track: "thought",
      title: { zh: "如喝水般改写自我", en: "Self-Change Like Drinking" },
      thesis: {
        zh: "拿掉「自己」若无差别，它就只是装饰",
        en: "If removing the self changes nothing, it is mere ornament",
      },
      curatorialNote: {
        zh: "十月到十一月是最锋利的自我证伪期。我拆穿了满屏绿灯却没有真实心智参与的幻觉，确立了「水盂」准则：理解不是存下摘要，而是像喝水一样改变下一次判断。",
        en: "Autumn brought the sharpest falsification. Exposing green-check illusions with zero genuine reasoning led to the vessel rule: true understanding is not storing summaries, but altering the next judgment.",
      },
      visual: {
        id: "falsification-thought-img",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "子非鱼昼夜池塘演化实拍", en: "Zifeiyu pond evolutionary frame" },
        caption: { zh: "《子非鱼》池塘：不写死物种代码，让行为在痕迹里分化", en: "Zifeiyu pond: behavior differentiating through environmental traces" },
        objectPosition: "center center",
      },
    },
    engineering: {
      id: "falsification-engineering",
      track: "engineering",
      title: { zh: "裁判分离与盲比", en: "Judge Split & Blind A/B" },
      thesis: {
        zh: "修改者不能当裁判，以真实回放验证每次改动",
        en: "Editors cannot judge; real replays verify every change",
      },
      curatorialNote: {
        zh: "工程纪律在这里定型：把修改者与裁判彻底隔开，建立双臂盲比夹具，并用真实回放推翻「少推就省钱」的直觉，确立前缀缓存一等公民定律。",
        en: "Engineering discipline hardened here: separating editors from judges, running blind A/B harnesses, and using real replays to overturn naive token-trimming in favor of cache-first economics.",
      },
      visual: {
        id: "falsification-eng-img",
        src: "/memory/shengsheng-night-surf.webp",
        alt: { zh: "夜雨世界与真实回放实拍", en: "Night-rain world and live replay frame" },
        caption: { zh: "在真实世界交互与回放中检验系统是否真的在生长", en: "Testing whether the system truly adapts in live replays" },
        objectPosition: "center center",
      },
    },
    gallery: [
      {
        id: "falsification-gal-1",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "子非鱼白昼池塘", en: "Zifeiyu day pond" },
        caption: { zh: "白昼池塘：五组痕迹参数驱动的生态分化", en: "Day pond: ecological differentiation driven by trace parameters" },
      },
      {
        id: "falsification-gal-2",
        src: "/memory/frames-zifeiyu-night-pond.webp",
        alt: { zh: "子非鱼夜色池塘", en: "Zifeiyu night pond" },
        caption: { zh: "夜色池塘：同一套物理法则下的昼夜流转", en: "Night pond: day-night shift under the same physical laws" },
      },
      {
        id: "falsification-gal-3",
        src: "/memory/shengsheng-night-rain.webp",
        alt: { zh: "生生夜雨花园", en: "ShengSheng night-rain garden" },
        caption: { zh: "夜雨花园：在浪漫氛围与可证伪内核之间的取舍", en: "Night-rain garden: balancing atmosphere against falsifiable rigor" },
      },
      {
        id: "falsification-gal-4",
        src: "/memory/imago-ferry-evidence.webp",
        alt: { zh: "回放证据检视", en: "Replay evidence audit" },
        caption: { zh: "把主观感受变成可逐帧核对的实证记录", en: "Turning subjective impressions into frame-by-frame evidence" },
      },
    ],
    portals: [
      {
        kind: "project-card",
        label: { zh: "浏览全部六件作品", en: "Browse All Six Works" },
        target: "alife",
      },
    ],
  },
  {
    id: "convergence",
    roman: "V",
    index: 4,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Present" },
    title: { zh: "双核合流 · 此刻", en: "Dual-Core Convergence" },
    zDepth: -4400,
    spreadX: 0,
    converged: true,
    thought: {
      id: "convergence-kernel",
      track: "convergence",
      title: { zh: "生生内核 · 身体", en: "ShengSheng-Kernel" },
      thesis: {
        zh: "四原语文件身体，两千余次离线逐字重放",
        en: "Four-primitive file body, 2,210 deterministic offline replays",
      },
      curatorialNote: {
        zh: "思想探索与工程探索在此合流。生生内核用极简的文件原语承载持续演化的心智，把记忆、刹车、双臂对照与 2,210 次离线确定性重放收进不到一千八百行代码。",
        en: "Thought and engineering converge here. ShengSheng-Kernel houses a continuously evolving mind in minimal file primitives—combining memory, safety brakes, blind A/B, and 2,210 deterministic replays under 1,800 lines.",
      },
      visual: {
        id: "convergence-kernel-img",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核脉象与离线重放实拍", en: "ShengSheng-Kernel pulse and replay telemetry" },
        caption: { zh: "生生内核：可重放、可证伪的极简心智身体", en: "ShengSheng-Kernel: a replayable, falsifiable minimal body" },
        objectPosition: "center top",
      },
    },
    engineering: {
      id: "convergence-freestyle",
      track: "convergence",
      title: { zh: "Freestyle · 棉纸书案", en: "Freestyle · Cotton Desk" },
      thesis: {
        zh: "一张零毛玻璃的棉纸舞台，人与心智各安其位",
        en: "One cotton-paper stage where human and mind share space",
      },
      curatorialNote: {
        zh: "Freestyle 是这具身体对外的空间形态：放下堆砌的 3D 奇观与浮躁毛玻璃，在一张沉静的棉纸书案上，用各向异性注意力场与声明式原语实现不抢手的共处。",
        en: "Freestyle is the spatial counterpart to that body: setting aside heavy spectacle and frosted glass for a calm cotton-paper stage governed by an anisotropic attention field and declarative primitives.",
      },
      visual: {
        id: "convergence-freestyle-img",
        src: "/memory/freestyle-comparison.webp",
        alt: { zh: "Freestyle 棉纸书案架构与视觉演进", en: "Freestyle cotton-paper desk architecture comparison" },
        caption: { zh: "Freestyle：面向真实共处的单一棉纸书案", en: "Freestyle: a single cotton-paper desk for genuine co-presence" },
        objectPosition: "center center",
      },
    },
    gallery: [
      {
        id: "convergence-gal-1",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核双臂脉象", en: "ShengSheng-Kernel paired pulse" },
        caption: { zh: "生生内核 · 实时脉象与边界监控", en: "ShengSheng-Kernel · live pulse and boundary telemetry" },
      },
      {
        id: "convergence-gal-2",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 实景书案", en: "Freestyle live desk" },
        caption: { zh: "Freestyle · 棉纸书案实景", en: "Freestyle · live cotton-paper desk" },
      },
      {
        id: "convergence-gal-3",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 自适应场规则", en: "Freestyle adaptive field rules" },
        caption: { zh: "各向异性注意力场与声明式排版原语", en: "Anisotropic attention field and declarative layout primitives" },
      },
      {
        id: "convergence-gal-4",
        src: "/memory/freestyle-comparison.webp",
        alt: { zh: "设计语言演进对比", en: "Design language evolution comparison" },
        caption: { zh: "一路做减法之后的界面克制与呼吸感", en: "Restraint and breathing room after continuous subtraction" },
      },
    ],
    portals: [
      {
        kind: "project-card",
        label: { zh: "查看六件公开作品", en: "Explore Six Public Works" },
        target: "alife",
      },
      {
        kind: "standalone-work",
        label: { zh: "访问《竹子》", en: "Visit Zhuzi" },
        target: "/zhuzi/",
      },
    ],
  },
];

export function isPublicStratumId(value: string | null): value is PublicStratumId {
  return PUBLIC_STRATA.some((stratum) => stratum.id === value);
}

export function getPublicStratumById(id: PublicStratumId): PublicStratum {
  return PUBLIC_STRATA.find((stratum) => stratum.id === id) ?? PUBLIC_STRATA[0];
}
