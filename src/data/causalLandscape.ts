import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type CausalNodeId =
  | "t1"
  | "t2"
  | "t3"
  | "t4"
  | "e1"
  | "e2"
  | "e3"
  | "e4"
  | "a1"
  | "a2";

export type CausalTrack = "thought" | "engineering" | "core";

export type CausalLensId =
  | "kernel-body"
  | "kernel-replay"
  | "freestyle-cotton"
  | "freestyle-field";

export interface CausalVisual {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  objectPosition?: string;
}

export interface CausalPortal {
  kind: "project-card" | "standalone-work" | "article";
  label: LocalizedText;
  target: string;
}

export interface CausalMonument {
  id: CausalNodeId;
  code: string;
  track: CausalTrack;
  eraIndex: 0 | 1 | 2 | 3 | 4;
  period: LocalizedText;
  /** Short foreground role tag for Present Summit cards */
  vantageEyebrow?: LocalizedText;
  /** Concrete project cluster name (1 line) */
  title: LocalizedText;
  /** Micro-shift phrase (<= 12 ZH chars / <= 6 EN words) */
  shift: LocalizedText;
  /** Curated 2-3 sentence note shown inside the drawer */
  note: LocalizedText;
  /**
   * Normalized stage coordinates [0..1] for Retrospective Summit Overlook:
   * Left-Foreground (nx=0.135) = PRESENT (2026.12—Now)
   * Upper-Right Horizon (nx=0.905) = ORIGIN (2023—25)
   */
  nx: number;
  ny: number;
  /** 3D elevation stem height in px above terrace floor anchor (76 -> 20) */
  elevation: number;
  cover: CausalVisual;
  gallery: CausalVisual[];
  portals: CausalPortal[];
}

export interface CausalEdge {
  id: string;
  from: CausalNodeId;
  to: CausalNodeId;
  /** Bidirectional pairing (for A1 <-> A2) */
  bidirectional?: boolean;
  /** Ultra-short trigger shown ONLY when this edge is actively illuminated (or A1<->A2 bridge) */
  callout?: LocalizedText;
  /** Crisp causal explanation shown in Retrospective Bar & Drawer */
  reason: LocalizedText;
}

export interface CausalEraSpec {
  index: 0 | 1 | 2 | 3 | 4;
  nx: number;
  stepTag: LocalizedText;
  period: LocalizedText;
  label: LocalizedText;
  turningPoint: LocalizedText;
}

export interface CausalLensSpec {
  id: CausalLensId;
  owner: "a1" | "a2";
  label: LocalizedText;
  summary: LocalizedText;
  /** Ordered from Present -> Past for retrospective narration */
  nodes: readonly CausalNodeId[];
  edges: readonly string[];
}

/**
 * Ordered from PRESENT (index 4, foreground) -> PAST (index 0, horizon)
 * so both desktop Overlook and mobile flow start AT NOW and look back.
 */
export const CAUSAL_ERAS_RETROSPECTIVE: readonly CausalEraSpec[] = [
  {
    index: 4,
    nx: 0.135,
    stepTag: { zh: "此刻立足点", en: "NOW · VANTAGE" },
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    label: { zh: "双核合流", en: "Dual Core" },
    turningPoint: {
      zh: "站在生生内核（身体）× Freestyle（书案）回望：每一条硬约束，都从过去三年亲手踩过的弯路长出来",
      en: "Standing on Kernel (Body) × Freestyle (Desk): every hard constraint grew out of three years of lived turns",
    },
  },
  {
    index: 3,
    nx: 0.375,
    stepTag: { zh: "上一步", en: "STEP -1" },
    period: { zh: "2026 深秋", en: "Late Aut 2026" },
    label: { zh: "退骨与证伪", en: "Shedding & Proof" },
    turningPoint: {
      zh: "拆穿假绿灯、立下修改者≠裁判，同时主动剥离夜雨浪漫外壳，直奔可证伪的极简内核",
      en: "Exposing green-check illusions, splitting editors from judges, and shedding romantic shells for rigor",
    },
  },
  {
    index: 2,
    nx: 0.575,
    stepTag: { zh: "再往前", en: "STEP -2" },
    period: { zh: "2026 夏秋", en: "Sum 2026" },
    label: { zh: "光锥与因果", en: "Light Cones" },
    turningPoint: {
      zh: "把上帝视角拆成受限认知光锥；针对未读日记漏洞，硬推出 17 条决定零孤儿的因果泳道",
      en: "Replacing omniscience with bounded light cones and forging 17/0 zero-orphan causal swimlanes",
    },
  },
  {
    index: 1,
    nx: 0.75,
    stepTag: { zh: "更早", en: "STEP -3" },
    period: { zh: "2026 春", en: "Spr 2026" },
    label: { zh: "礼仪与书园", en: "Etiquette & 3D" },
    turningPoint: {
      zh: "40万字空转逼出静默空间礼仪与 RLM 文件切片；四座 3D 书园把空间奇观推向极限，反而看清克制之道",
      en: "400k idle burn forced quiet etiquette & RLM file slices; four 3D worlds pushed spectacle to its limit",
    },
  },
  {
    index: 0,
    nx: 0.905,
    stepTag: { zh: "起点", en: "ORIGIN" },
    period: { zh: "2023 — 25", en: "2023 — 25" },
    label: { zh: "最初的出发", en: "Origins" },
    turningPoint: {
      zh: "一头是 GridNote 无限画布失焦后的克制单流，一头是 OpenClaw 半小时烧掉四十万字的缓存解剖",
      en: "Two origins: GridNote stepping back from infinite canvas sprawl, and OpenClaw dissecting a 400k-token burn",
    },
  },
];

export const CAUSAL_LENSES: readonly CausalLensSpec[] = [
  {
    id: "kernel-body",
    owner: "a1",
    label: { zh: "↩ 四原语退骨", en: "↩ 4-Primitive Body" },
    summary: {
      zh: "生生内核 ⟵ 子非鱼剥离夜雨外壳 ⟵ 竹子受限光锥 ⟵ FroMe静默边界 ⟵ OpenClaw空转",
      en: "Kernel ⟵ Zifeiyu shed shell ⟵ Zhuzi light cones ⟵ FroMe etiquette ⟵ OpenClaw burn",
    },
    nodes: ["a1", "t4", "t3", "t2", "e1"],
    edges: ["t4-a1", "t3-t4", "t2-t3", "e1-t2"],
  },
  {
    id: "kernel-replay",
    owner: "a1",
    label: { zh: "↩ 2,210次重放律", en: "↩ 2,210 Replays" },
    summary: {
      zh: "生生内核 ⟵ ShengX裁判分离 ⟵ wode 17/0零孤儿 ⟵ 竹子未读日记 & RLM切片 ⟵ OpenClaw缓存解剖",
      en: "Kernel ⟵ ShengX judge split ⟵ wode 17/0 trace ⟵ Zhuzi & RLM slices ⟵ OpenClaw cache",
    },
    nodes: ["a1", "e4", "e3", "t3", "e2", "e1"],
    edges: ["e4-a1", "e3-e4", "t3-e3", "e2-e3", "e1-e2"],
  },
  {
    id: "freestyle-cotton",
    owner: "a2",
    label: { zh: "↩ 零毛玻璃棉纸", en: "↩ Cotton Subtraction" },
    summary: {
      zh: "Freestyle ⟵ RingBook四座3D奇观退骨 ⟵ GridNote无限画布 · 叠加 子非鱼水盂克制",
      en: "Freestyle ⟵ RingBook 3D limit ⟵ GridNote canvas · plus Zifeiyu vessel restraint",
    },
    nodes: ["a2", "e2", "t1", "t4", "t3"],
    edges: ["e2-a2", "t1-e2", "t4-a2", "t3-t4"],
  },
  {
    id: "freestyle-field",
    owner: "a2",
    label: { zh: "↩ 不抢手注意力场", en: "↩ Attention Field" },
    summary: {
      zh: "Freestyle ⟵ FroMe同室不抢手礼仪 ⟵ GridNote克制单流 & OpenClaw空问打扰",
      en: "Freestyle ⟵ FroMe quiet etiquette ⟵ GridNote single stream & OpenClaw idle pings",
    },
    nodes: ["a2", "t2", "t1", "e1"],
    edges: ["t2-a2", "t1-t2", "e1-t2"],
  },
];

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  // =========================================================================
  // FOREGROUND PRESENT SUMMIT (nx = 0.135, eraIndex = 4): STAND HERE & LOOK BACK
  // =========================================================================
  {
    id: "a1",
    code: "NOW · A1",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    vantageEyebrow: { zh: "此刻立足点 · 心智身体", en: "PRESENT · MIND BODY" },
    title: { zh: "生生内核 · 身体", en: "ShengSheng-Kernel" },
    shift: { zh: "四原语文件身体 · 2,210次重放", en: "4-primitive body · 2,210 replays" },
    note: {
      zh: "思想与工程合流后的极简心智身体：以 File / Process / Trigger / Channel 四原语承载持续演化，支持 2,210 次离线确定性逐字重放、0% 模拟泄漏与 <67ms 急停刹车。",
      en: "The converged minimal body: four file primitives (File, Process, Trigger, Channel) powering 2,210 deterministic offline replays, 0% mock leak, and <67ms safety braking.",
    },
    nx: 0.135,
    ny: 0.305,
    elevation: 76,
    cover: {
      id: "a1-cover",
      src: "/memory/kernel-paired-pulse.webp",
      alt: { zh: "生生内核脉象与离线重放", en: "ShengSheng-Kernel pulse telemetry" },
      caption: { zh: "生生内核：可重放、可证伪的极简文件身体", en: "ShengSheng-Kernel: replayable, falsifiable file body" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "a1-g1",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核脉象", en: "Kernel pulse" },
        caption: { zh: "双臂对照与实时边界红线监控", en: "Paired A/B telemetry and live redline monitoring" },
      },
      {
        id: "a1-g2",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "内核唤醒轨迹", en: "Kernel wake trace" },
        caption: { zh: "从早期的盲抽屉走向透明可回放的文件内核", en: "Moving from opaque state to a transparent replayable kernel" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "查看六件公开作品", en: "Explore Six Works" }, target: "alife" },
    ],
  },
  {
    id: "a2",
    code: "NOW · A2",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 — Now" },
    vantageEyebrow: { zh: "此刻立足点 · 空间书案", en: "PRESENT · SPATIAL DESK" },
    title: { zh: "Freestyle · 棉纸书案", en: "Freestyle · Desk" },
    shift: { zh: "零毛玻璃 · 各向异性注意力场", en: "Zero glass · Attention field" },
    note: {
      zh: "生生内核对外的空间形态：放下 3D 奇观与浮躁毛玻璃，在一张沉静的棉纸书案上以无 eval 声明式原语与各向异性注意力场，实现人与心智不抢手的共处。",
      en: "The spatial counterpart to the kernel: setting aside spectacle and frosted glass for one calm cotton-paper stage governed by declarative primitives and an anisotropic attention field.",
    },
    nx: 0.135,
    ny: 0.775,
    elevation: 76,
    cover: {
      id: "a2-cover",
      src: "/memory/freestyle-comparison.webp",
      alt: { zh: "Freestyle 棉纸书案架构对照", en: "Freestyle cotton-paper desk architecture" },
      caption: { zh: "Freestyle：从聊天框升维为整张可共处的棉纸书案", en: "Freestyle: evolving from chat boxes to a shared cotton desk" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "a2-g1",
        src: "/memory/freestyle-comparison.webp",
        alt: { zh: "Freestyle 架构演进", en: "Freestyle architecture evolution" },
        caption: { zh: "一路做减法之后的声明式棉纸舞台", en: "Declarative cotton-paper stage after continuous subtraction" },
      },
      {
        id: "a2-g2",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 实景书案", en: "Freestyle live desk" },
        caption: { zh: "Freestyle 本机实景工作台", en: "Freestyle live workspace" },
      },
      {
        id: "a2-g3",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "各向异性注意力场规则", en: "Anisotropic attention field rules" },
        caption: { zh: "各向异性注意力场与可逆推开原语", en: "Anisotropic attention field & reversible displacement" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },

  // =========================================================================
  // UPPER RECEDING RIDGE: 思想探索 · THOUGHT (Step -1 -> Origin)
  // =========================================================================
  {
    id: "t4",
    code: "T4",
    track: "thought",
    eraIndex: 3,
    period: { zh: "2026.10 — 12", en: "Oct — Dec 2026" },
    title: { zh: "子非鱼 · 水盂夜雨", en: "Zifeiyu · Vessel" },
    shift: { zh: "喝水改判断 · 退去外壳", en: "Alter judgment, shed shell" },
    note: {
      zh: "《子非鱼》验证了不写死物种代码而靠痕迹分化的可能；「水盂」准则更定下铁律：拿掉「自己」若不改变判断，它就只是装饰。最终主动剥离浪漫的夜雨声画外壳，直奔内核。",
      en: "Zifeiyu showed behavior emerging from traces; the Vessel rule declared that if removing 'self' changes no judgment, it is mere ornament—leading to deliberately shedding the night-rain shell.",
    },
    nx: 0.375,
    ny: 0.265,
    elevation: 56,
    cover: {
      id: "t4-cover",
      src: "/memory/frames-zifeiyu-day-pond.webp",
      alt: { zh: "子非鱼昼夜池塘演化实拍", en: "Zifeiyu pond evolution frame" },
      caption: { zh: "《子非鱼》：五组痕迹参数驱动的生态与心智分化", en: "Zifeiyu: ecological differentiation driven by trace fields" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "t4-g1",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "子非鱼白昼池塘", en: "Zifeiyu day pond" },
        caption: { zh: "白昼池塘：不写死物种逻辑的痕迹演化", en: "Day pond: trace-driven evolution" },
      },
      {
        id: "t4-g2",
        src: "/memory/shengsheng-night-rain.webp",
        alt: { zh: "生生夜雨花园", en: "ShengSheng night-rain garden" },
        caption: { zh: "夜雨花园：曾迷恋的浪漫外壳，后来为内核诚实放下", en: "Night-rain garden: a romantic shell set aside for rigor" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "浏览公开作品", en: "Browse Public Works" }, target: "alife" },
    ],
  },
  {
    id: "t3",
    code: "T3",
    track: "thought",
    eraIndex: 2,
    period: { zh: "2026.08 — 10", en: "Aug — Oct 2026" },
    title: { zh: "竹子 · 认知光锥", en: "Zhuzi · Light Cones" },
    shift: { zh: "受限视角，信息即物质", en: "Bounded light cones" },
    note: {
      zh: "拆开上帝视角与角色视角，确立「认知光锥」：角色只能见其所见，一切信息都是世界内部会流动、衰减的物质，历史才能真正从局部互动中涌现。",
      en: "Splitting omniscient narration from local actor views established cognitive light cones: information is physical matter inside the world, allowing real history to emerge.",
    },
    nx: 0.575,
    ny: 0.235,
    elevation: 42,
    cover: {
      id: "t3-cover",
      src: "/home/zhuzi-cover.jpg",
      alt: { zh: "竹子双世界导演场景", en: "Zhuzi dual-world director scene" },
      caption: { zh: "《竹子》：世界先于叙事运转，命运由受限视角交汇", en: "Zhuzi: the world runs first; fate emerges from local views" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "t3-g1",
        src: "/home/zhuzi-cover.jpg",
        alt: { zh: "竹子场景封面", en: "Zhuzi cover" },
        caption: { zh: "《竹子》双世界导演管线入口", en: "Zhuzi dual-world director showcase" },
      },
      {
        id: "t3-g2",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "东周双世界历史长卷", en: "Dual-world historical stage" },
        caption: { zh: "信息在地理与时间中传递的历史模拟剧场", en: "Historical stage where information travels across space" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》导演站", en: "Visit Zhuzi Director" }, target: "/zhuzi/" },
    ],
  },
  {
    id: "t2",
    code: "T2",
    track: "thought",
    eraIndex: 1,
    period: { zh: "2026 春", en: "Spring 2026" },
    title: { zh: "FroMe · 空间礼仪", en: "FroMe · Etiquette" },
    shift: { zh: "拒绝聊天框，同室不抢手", en: "Quiet room co-presence" },
    note: {
      zh: "当人机开始共享工作空间，问题不再是「多聪明」，而是空间礼仪：何时保持静默、何时在边栏轻声提醒、如何绝不打断人的手势与心流。",
      en: "Once human and mind share a room, intelligence matters less than etiquette: when to stay silent, when to whisper at the margin, and how never to hijack human focus.",
    },
    nx: 0.75,
    ny: 0.21,
    elevation: 30,
    cover: {
      id: "t2-cover",
      src: "/showcase/gridnote-fileyard-shot.png",
      alt: { zh: "FroMe 与文件庭院空间礼仪", en: "FroMe and file-yard spatial etiquette" },
      caption: { zh: "把对话流让位给可共处、可留痕的静态文件庭院", en: "Replacing chat streams with a calm shared file yard" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "t2-g1",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: { zh: "文件庭院实拍", en: "File yard workspace" },
        caption: { zh: "文件庭院：人与心智各安其位的早期原型", en: "File yard: early prototype for non-intrusive co-presence" },
      },
      {
        id: "t2-g2",
        src: "/memory/frames-barragan-study.webp",
        alt: { zh: "巴拉干光影书房", en: "Barragán sunlit study" },
        caption: { zh: "巴拉干书房：用建筑光影探索静谧数字空间", en: "Barragán study: architectural calm in digital space" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "t1",
    code: "T1",
    track: "thought",
    eraIndex: 0,
    period: { zh: "2023 — 2025", en: "2023 — 2025" },
    title: { zh: "GridNote · Pumai", en: "GridNote · Pumai" },
    shift: { zh: "无限画布 → 克制单流", en: "Canvas → Single stream" },
    note: {
      zh: "从无限画布 PDF 阅读器与白板卡片起步，却在长期使用中发现无边界画布反而稀释了注意力。由此转向单向时间流与有边界的纸面秩序，埋下后来棉纸书案的远源。",
      en: "Started with infinite-canvas PDF readers and spatial boards, only to find unbounded space diluted attention. Pivoting to a disciplined single stream planted the earliest seed for a bounded desk.",
    },
    nx: 0.905,
    ny: 0.19,
    elevation: 20,
    cover: {
      id: "t1-cover",
      src: "/showcase/gridnote-workspace-shot.png",
      alt: { zh: "GridNote 画布与卡片工作台", en: "GridNote canvas workspace" },
      caption: { zh: "GridNote：从无限白板走向结构化纸面秩序", en: "GridNote: moving from infinite boards to bounded order" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "t1-g1",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "GridNote 工作台", en: "GridNote workspace" },
        caption: { zh: "早期画布与卡片联动的空间实验", en: "Early spatial experiments linking cards on a canvas" },
      },
      {
        id: "t1-g2",
        src: "/memory/freestyle-file-paradigm.webp",
        alt: { zh: "文件范式演进对照", en: "File paradigm evolution" },
        caption: { zh: "从无限画布回退到持久文件范式的思考记录", en: "Notes on stepping back from infinite canvas to files" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《白板第一》", en: "Read: Whiteboard First" }, target: "frome-2026-07-06-23-17" },
    ],
  },

  // =========================================================================
  // LOWER RECEDING RIDGE: 工程探索 · ENGINEERING (Step -1 -> Origin)
  // =========================================================================
  {
    id: "e4",
    code: "E4",
    track: "engineering",
    eraIndex: 3,
    period: { zh: "2026.10 — 11", en: "Oct — Nov 2026" },
    title: { zh: "ShengX · 裁判分离", en: "ShengX · Judge Split" },
    shift: { zh: "修改者≠裁判 · 缓存律", en: "Editor ≠ Judge · Cache" },
    note: {
      zh: "拆穿「满屏绿灯却零真实推理」的自欺后，立下三条硬工程纪律：修改者不能当裁判、用双臂盲比验证每次改动、以真实回放确立前缀缓存一等公民定律。",
      en: "After exposing green-check tests with zero real reasoning, three hard engineering laws locked in: editors cannot judge, blind A/B verifies every change, and prefix cache is first-class.",
    },
    nx: 0.375,
    ny: 0.695,
    elevation: 56,
    cover: {
      id: "e4-cover",
      src: "/memory/frames-shengx-dusk-study.webp",
      alt: { zh: "ShengX 黄昏书房与证伪审计", en: "ShengX dusk study and falsification audit" },
      caption: { zh: "ShengX：在真实回放与盲比夹具中确立硬工程纪律", en: "ShengX: forging hard engineering rigor via real replays" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "e4-g1",
        src: "/memory/frames-shengx-dusk-study.webp",
        alt: { zh: "ShengX 黄昏书房", en: "ShengX dusk study" },
        caption: { zh: "ShengX 场景与系统自剖转折点", en: "ShengX scene and turning point of self-audit" },
      },
      {
        id: "e4-g2",
        src: "/memory/imago-ferry-evidence.webp",
        alt: { zh: "回放证据检视", en: "Replay evidence audit" },
        caption: { zh: "把主观感受变成逐帧核对的实证记录", en: "Turning impressions into frame-by-frame evidence" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "e3",
    code: "E3",
    track: "engineering",
    eraIndex: 2,
    period: { zh: "2026.07 — 10", en: "Jul — Oct 2026" },
    title: { zh: "人工生命 · wode 泳道", en: "ALife · wode Trace" },
    shift: { zh: "破假绿灯 → 17/0零孤儿", en: "17/0 zero-orphan trace" },
    note: {
      zh: "从可运行的人工生命史演化标本，到 wode 决策因果泳道：每一个角色决定都必须锚定到它实际读过的世界线索，从「写满日记却从未读取」推进到 17 条决定零孤儿。",
      en: "From runnable ALife evolutionary specimens to wode causal swimlanes: every decision must trace to evidence actually perceived, reaching 17 decisions with zero causal orphans.",
    },
    nx: 0.575,
    ny: 0.625,
    elevation: 42,
    cover: {
      id: "e3-cover",
      src: "/memory/wode-swimlanes.webp",
      alt: { zh: "wode 零孤儿因果泳道实拍", en: "wode zero-orphan causal swimlanes" },
      caption: { zh: "wode 因果泳道：拒绝凭空冒出的角色决定", en: "wode swimlanes: banning ungrounded decisions" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "e3-g1",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "wode 因果泳道", en: "wode swimlanes" },
        caption: { zh: "17 条决定、0 条孤儿的硬因果泳道", en: "Hard causal swimlanes: 17 decisions, 0 orphans" },
      },
      {
        id: "e3-g2",
        src: "/alife/assets/cover.png",
        alt: { zh: "人工生命史展览", en: "History of ALife exhibition" },
        caption: { zh: "人工生命史：规则放进去、结构自己长出来的活标本", en: "History of ALife: runnable evolutionary specimens" },
      },
      {
        id: "e3-g3",
        src: "/memory/wode-trace.webp",
        alt: { zh: "因果追踪链", en: "Causal trace view" },
        caption: { zh: "逐条核验每项决定的世界内依据", en: "Auditing every decision against diegetic evidence" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "进入人工生命史", en: "Enter ALife History" }, target: "alife" },
    ],
  },
  {
    id: "e2",
    code: "E2",
    track: "engineering",
    eraIndex: 1,
    period: { zh: "2026.06 — 09", en: "Jun — Sep 2026" },
    title: { zh: "RingBook · 万卷 · RLM", en: "RingBook · RLM" },
    shift: { zh: "立体书园与文件切片", en: "3D worlds & file slices" },
    note: {
      zh: "一口气造出 RingBook、MuseumBook、诗经长卷、万卷四座 3D 阅读空间，同时落地 RLM 按需局部读取协议——把「全量塞进提示词」扭转为「把文件当环境按需取切片」。",
      en: "Built four WebGL reading worlds (RingBook, MuseumBook, Shijing, WanJuan) alongside RLM slice-addressed file reading—shifting from full-dump prompts to on-demand file habitats.",
    },
    nx: 0.75,
    ny: 0.56,
    elevation: 30,
    cover: {
      id: "e2-cover",
      src: "/home/ringbook-park.png",
      alt: { zh: "RingBook 立体阅读公园", en: "RingBook 3D reading park" },
      caption: { zh: "RingBook：把长篇书籍展开为可漫游的立体空间", en: "RingBook: unfolding long books into navigable 3D space" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "e2-g1",
        src: "/home/ringbook-park.png",
        alt: { zh: "RingBook 立体公园", en: "RingBook 3D park" },
        caption: { zh: "RingBook 立体书园实拍", en: "RingBook 3D reading world" },
      },
      {
        id: "e2-g2",
        src: "/memory/rlm-concept.webp",
        alt: { zh: "RLM 按需局部读取架构", en: "RLM sliced reading architecture" },
        caption: { zh: "RLM：文件即大脑环境的按需切片协议", en: "RLM: on-demand file slicing as mind environment" },
      },
      {
        id: "e2-g3",
        src: "/home/shijing-scroll.jpg",
        alt: { zh: "诗经青绿长卷", en: "Shijing Scroll" },
        caption: { zh: "诗经长卷：空间叙事的视觉极限探索", en: "Shijing Scroll: probing spatial storytelling" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "打开 RingBook", en: "Open RingBook" }, target: "ringbook" },
      { kind: "project-card", label: { zh: "打开 MuseumBook", en: "Open MuseumBook" }, target: "museum-book" },
      { kind: "project-card", label: { zh: "打开万卷", en: "Open WanJuan" }, target: "wanjuan" },
    ],
  },
  {
    id: "e1",
    code: "E1",
    track: "engineering",
    eraIndex: 0,
    period: { zh: "2026.01 — 06", en: "Jan — Jun 2026" },
    title: { zh: "OpenClaw · 唤醒节律", en: "OpenClaw · Wake" },
    shift: { zh: "40万字空转 → 缓存解剖", en: "400k burn → Wake cache" },
    note: {
      zh: "半小时烧掉四十万字上下文却只换回一句「有事吗」，逼出了工程上的第一次硬解剖：把上下文注入、心跳唤醒阈值与前缀缓存成本全部变成可观测指标。",
      en: "Burning 400k tokens in 30 minutes for an empty heartbeat forced a hard engineering dissection: making context injection, wake thresholds, and prefix-cache cost observable.",
    },
    nx: 0.905,
    ny: 0.5,
    elevation: 20,
    cover: {
      id: "e1-cover",
      src: "/orchestration-gallery/openclaw-dashboard.png",
      alt: { zh: "OpenClaw 上下文与唤醒监测面板", en: "OpenClaw context and wake telemetry" },
      caption: { zh: "OpenClaw：把隐形的上下文注入与唤醒成本显形", en: "OpenClaw: surfacing hidden context injection and wake costs" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "e1-g1",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: { zh: "OpenClaw 监测面板", en: "OpenClaw dashboard" },
        caption: { zh: "上下文注入时间线与会话记录解剖", en: "Context injection timeline and session anatomy" },
      },
      {
        id: "e1-g2",
        src: "/memory/factory-dashboard.webp",
        alt: { zh: "Factory 流水线监控", en: "Factory pipeline monitor" },
        caption: { zh: "多智能体执行与资源约束的可观测尝试", en: "Observing multi-agent execution under resource budgets" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
];

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  // Thought ridge progression (Origin -> Present)
  {
    id: "t1-t2",
    from: "t1",
    to: "t2",
    callout: { zh: "画布失焦→礼仪", en: "Sprawl → Etiquette" },
    reason: { zh: "平铺画布失焦，转向同室不抢手的空间礼仪", en: "Canvas sprawl forced quiet co-presence etiquette" },
  },
  {
    id: "t2-t3",
    from: "t2",
    to: "t3",
    callout: { zh: "边界→认知光锥", en: "Bounds → Cones" },
    reason: { zh: "把人机空间边界推演成世界内受限的认知光锥", en: "Extending spatial boundaries into cognitive light cones" },
  },
  {
    id: "t3-t4",
    from: "t3",
    to: "t4",
    callout: { zh: "光锥→喝水改己", en: "Cones → Vessel" },
    reason: { zh: "从受限视角进一步追问：理解如何真正改写自我", en: "From local views to asking how understanding alters self" },
  },
  {
    id: "t4-a1",
    from: "t4",
    to: "a1",
    callout: { zh: "退去夜雨→身体", en: "Shed Shell → Body" },
    reason: { zh: "主动剥离夜雨声画外壳，退骨为极简文件身体", en: "Shedding the night-rain shell to forge a minimal file body" },
  },

  // Engineering ridge progression (Origin -> Present)
  {
    id: "e1-e2",
    from: "e1",
    to: "e2",
    callout: { zh: "缓存→文件切片", en: "Cache → Slices" },
    reason: { zh: "全量塞上下文成本失控，逼出按需局部切片读取", en: "Unbounded context burn forced slice-addressed file reads" },
  },
  {
    id: "e2-e3",
    from: "e2",
    to: "e3",
    callout: { zh: "书园→活演化", en: "Worlds → ALife" },
    reason: { zh: "从静态阅读空间走向可演化、可追踪的活系统", en: "From static reading spaces to traceable living systems" },
  },
  {
    id: "e3-e4",
    from: "e3",
    to: "e4",
    callout: { zh: "假绿灯→裁判分离", en: "Fake Green → Split" },
    reason: { zh: "模拟器代考与假绿灯，倒逼修改者与裁判彻底分离", en: "Green-check illusions forced splitting editors from judges" },
  },

  // Cross-ridge causal jumps (Thought <-> Engineering)
  {
    id: "e1-t2",
    from: "e1",
    to: "t2",
    callout: { zh: "40万字空转→礼仪", en: "400k → Etiquette" },
    reason: { zh: "半小时烧 40 万字空问，倒逼确立静默与唤醒礼仪", en: "Burning 400k tokens on idle pings forced quiet etiquette" },
  },
  {
    id: "t1-e2",
    from: "t1",
    to: "e2",
    callout: { zh: "画布→3D书园", en: "Canvas → 3D" },
    reason: { zh: "画布阅读野心先在四座 3D 书园里推向视觉极致", en: "Canvas reading ambition pushed to the limit in 3D worlds" },
  },
  {
    id: "t3-e3",
    from: "t3",
    to: "e3",
    callout: { zh: "未读日记→17/0", en: "Unread → 17/0" },
    reason: { zh: "角色写满日记却未读取，催生 17/0 零孤儿因果泳道", en: "Unread actor diaries forced 17/0 zero-orphan swimlanes" },
  },
  {
    id: "t2-a2",
    from: "t2",
    to: "a2",
    callout: { zh: "礼仪→注意力场", en: "Etiquette → Field" },
    reason: { zh: "空间礼仪落地为各向异性注意力场与可逆推开", en: "Spatial etiquette materialized as an anisotropic attention field" },
  },
  {
    id: "e2-a2",
    from: "e2",
    to: "a2",
    callout: { zh: "奇观退骨→棉纸", en: "3D → Cotton" },
    reason: { zh: "走过立体奇观，把文件空间沉淀为一张零毛玻璃棉纸", en: "Distilling 3D wonders into one calm cotton-paper desk" },
  },
  {
    id: "e4-a1",
    from: "e4",
    to: "a1",
    callout: { zh: "裁判分离→内核", en: "Judge → Kernel" },
    reason: { zh: "裁判分离、双臂盲比与缓存定律直接长成生生内核", en: "Judge split, blind A/B, and cache law became the kernel" },
  },
  {
    id: "t4-a2",
    from: "t4",
    to: "a2",
    callout: { zh: "水盂→无打扰", en: "Vessel → Calm" },
    reason: { zh: "水盂情境按需披露，汇入棉纸书案的无打扰呈现", en: "Contextual vessel disclosure merged into the calm desk" },
  },

  // Dual-Core pairing
  {
    id: "a1-a2",
    from: "a1",
    to: "a2",
    bidirectional: true,
    callout: { zh: "身体 × 书案", en: "Body × Desk" },
    reason: { zh: "身体（文件内核）与书案（棉纸舞台）实时双核配对", en: "File-kernel body paired live with the cotton-paper stage" },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}

export function getLensById(id: CausalLensId): CausalLensSpec | null {
  return CAUSAL_LENSES.find((l) => l.id === id) ?? null;
}

/**
 * Full multi-hop transitive DAG traversal:
 * - upstreamNodes / upstreamEdges: every step that led TO `rootId` all the way back to 2023—25
 * - downstreamNodes / downstreamEdges: every step that `rootId` led TO all the way to NOW
 */
export function traceCausalLineage(rootId: CausalNodeId): {
  upstreamNodes: Set<CausalNodeId>;
  downstreamNodes: Set<CausalNodeId>;
  upstreamEdges: Set<string>;
  downstreamEdges: Set<string>;
} {
  // Zero-crossing curated spanning trees for the two Foreground Present Summit nodes
  if (rootId === "a1") {
    const edges = ["t1-t2", "t2-t3", "t3-t4", "t4-a1", "e1-e2", "e2-e3", "e3-e4", "e4-a1", "t3-e3"];
    const nodes: CausalNodeId[] = ["t1", "t2", "t3", "t4", "e1", "e2", "e3", "e4"];
    return {
      upstreamNodes: new Set(nodes),
      downstreamNodes: new Set(),
      upstreamEdges: new Set(edges),
      downstreamEdges: new Set(),
    };
  }
  if (rootId === "a2") {
    const edges = ["t1-t2", "t2-a2", "t3-t4", "t4-a2", "e1-e2", "e2-a2"];
    const nodes: CausalNodeId[] = ["t1", "t2", "t3", "t4", "e1", "e2"];
    return {
      upstreamNodes: new Set(nodes),
      downstreamNodes: new Set(),
      upstreamEdges: new Set(edges),
      downstreamEdges: new Set(),
    };
  }

  const upstreamNodes = new Set<CausalNodeId>();
  const downstreamNodes = new Set<CausalNodeId>();
  const upstreamEdges = new Set<string>();
  const downstreamEdges = new Set<string>();

  // Traverse backward (Present -> Past)
  const backQueue: CausalNodeId[] = [rootId];
  const backVisited = new Set<CausalNodeId>([rootId]);
  while (backQueue.length > 0) {
    const curr = backQueue.shift()!;
    for (const edge of CAUSAL_EDGES) {
      if (edge.bidirectional) continue;
      if (edge.to === curr) {
        upstreamEdges.add(edge.id);
        upstreamNodes.add(edge.from);
        if (!backVisited.has(edge.from)) {
          backVisited.add(edge.from);
          backQueue.push(edge.from);
        }
      }
    }
  }

  // Traverse forward (Past -> Present)
  const fwdQueue: CausalNodeId[] = [rootId];
  const fwdVisited = new Set<CausalNodeId>([rootId]);
  while (fwdQueue.length > 0) {
    const curr = fwdQueue.shift()!;
    for (const edge of CAUSAL_EDGES) {
      if (edge.bidirectional) continue;
      if (edge.from === curr) {
        downstreamEdges.add(edge.id);
        downstreamNodes.add(edge.to);
        if (!fwdVisited.has(edge.to)) {
          fwdVisited.add(edge.to);
          fwdQueue.push(edge.to);
        }
      }
    }
  }

  // Prevent simultaneous t1->e2 + e1->t2 diagonal X crossing on historical nodes
  const rootTrack = getMonumentById(rootId).track;
  if (
    rootId !== "t1" &&
    rootId !== "e1" &&
    (upstreamEdges.has("t1-e2") || downstreamEdges.has("t1-e2")) &&
    (upstreamEdges.has("e1-t2") || downstreamEdges.has("e1-t2"))
  ) {
    if (rootTrack === "thought") {
      upstreamEdges.delete("t1-e2");
      downstreamEdges.delete("t1-e2");
    } else {
      upstreamEdges.delete("e1-t2");
      downstreamEdges.delete("e1-t2");
    }
  }

  return { upstreamNodes, downstreamNodes, upstreamEdges, downstreamEdges };
}
