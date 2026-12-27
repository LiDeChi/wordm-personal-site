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
  /** Concrete project cluster name (1 line) */
  title: LocalizedText;
  /** Micro-shift phrase (<= 12 ZH chars / <= 6 EN words) */
  shift: LocalizedText;
  /** Curated 2-3 sentence note shown inside the drawer */
  note: LocalizedText;
  /** Normalized stage coordinates [0..1] for 1440x900 / 1280x800 panoramic relief */
  nx: number;
  ny: number;
  /** Progressive 3D elevation height in px above floor anchor ring (36 -> 92) */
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
  /** Ultra-short trigger shown AT REST along key cross-arcs (<= 7 ZH chars / <= 3 EN words) */
  restCallout?: LocalizedText;
  /** Crisp causal explanation shown on hover & inside the Causal Drawer */
  reason: LocalizedText;
}

export const CAUSAL_ERAS: ReadonlyArray<{
  index: number;
  nx: number;
  period: LocalizedText;
  label: LocalizedText;
}> = [
  { index: 0, nx: 0.11, period: { zh: "2023—25", en: "2023—25" }, label: { zh: "原点", en: "Origins" } },
  { index: 1, nx: 0.3, period: { zh: "2026 春", en: "Spr 2026" }, label: { zh: "礼仪与空间", en: "Etiquette & Space" } },
  { index: 2, nx: 0.49, period: { zh: "2026 夏秋", en: "Sum 2026" }, label: { zh: "视角与因果", en: "Light Cones" } },
  { index: 3, nx: 0.68, period: { zh: "2026 深秋", en: "Aut 2026" }, label: { zh: "证伪与退骨", en: "Falsification" } },
  { index: 4, nx: 0.88, period: { zh: "2026.12", en: "Dec 2026" }, label: { zh: "双核合流", en: "Dual Core" } },
];

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  // =========================================================================
  // UPPER-FAR RIDGE: 思想探索 · THOUGHT
  // =========================================================================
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
    nx: 0.11,
    ny: 0.27,
    elevation: 36,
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
    nx: 0.3,
    ny: 0.24,
    elevation: 46,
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
    nx: 0.49,
    ny: 0.27,
    elevation: 58,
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
    nx: 0.68,
    ny: 0.24,
    elevation: 66,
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

  // =========================================================================
  // LOWER-NEAR RIDGE: 工程探索 · ENGINEERING
  // =========================================================================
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
    nx: 0.11,
    ny: 0.75,
    elevation: 36,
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
    nx: 0.3,
    ny: 0.77,
    elevation: 46,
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
    nx: 0.49,
    ny: 0.75,
    elevation: 58,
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
    nx: 0.68,
    ny: 0.77,
    elevation: 66,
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

  // =========================================================================
  // ELEVATED FOREGROUND PEAK: 双核合流 · DUAL CORE
  // =========================================================================
  {
    id: "a1",
    code: "A1",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    title: { zh: "生生内核 · 身体", en: "ShengSheng-Kernel" },
    shift: { zh: "四原语内核 · 2,210次重放", en: "4 primitives · 2,210 replays" },
    note: {
      zh: "思想与工程合流后的极简心智身体：以 File / Process / Trigger / Channel 四原语承载持续演化，支持 2,210 次离线确定性逐字重放、0% 模拟泄漏与 <67ms 急停刹车。",
      en: "The converged minimal body: four file primitives (File, Process, Trigger, Channel) powering 2,210 deterministic offline replays, 0% mock leak, and <67ms safety braking.",
    },
    nx: 0.88,
    ny: 0.28,
    elevation: 52,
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
    code: "A2",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 — Now" },
    title: { zh: "Freestyle · 棉纸书案", en: "Freestyle · Desk" },
    shift: { zh: "零毛玻璃 · 注意力场", en: "Zero glass · Attention field" },
    note: {
      zh: "生生内核对外的空间形态：放下 3D 奇观与浮躁毛玻璃，在一张沉静的棉纸书案上以无 eval 声明式原语与各向异性注意力场，实现人与心智不抢手的共处。",
      en: "The spatial counterpart to the kernel: setting aside spectacle and frosted glass for one calm cotton-paper stage governed by declarative primitives and an anisotropic attention field.",
    },
    nx: 0.88,
    ny: 0.72,
    elevation: 78,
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
];

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  // Thought ridge progression
  {
    id: "t1-t2",
    from: "t1",
    to: "t2",
    reason: { zh: "平铺画布失焦，转向同室不抢手的空间礼仪", en: "Canvas sprawl forced quiet co-presence etiquette" },
  },
  {
    id: "t2-t3",
    from: "t2",
    to: "t3",
    reason: { zh: "把人机空间边界推演成世界内受限的认知光锥", en: "Extending spatial boundaries into cognitive light cones" },
  },
  {
    id: "t3-t4",
    from: "t3",
    to: "t4",
    reason: { zh: "从受限视角进一步追问：理解如何真正改写自我", en: "From local views to asking how understanding alters self" },
  },
  {
    id: "t4-a1",
    from: "t4",
    to: "a1",
    reason: { zh: "主动剥离夜雨声画外壳，退骨为极简文件身体", en: "Shedding the night-rain shell to forge a minimal file body" },
  },

  // Engineering ridge progression
  {
    id: "e1-e2",
    from: "e1",
    to: "e2",
    reason: { zh: "全量塞上下文成本失控，逼出按需局部切片读取", en: "Unbounded context burn forced slice-addressed file reads" },
  },
  {
    id: "e2-e3",
    from: "e2",
    to: "e3",
    reason: { zh: "从静态阅读空间走向可演化、可追踪的活系统", en: "From static reading spaces to traceable living systems" },
  },
  {
    id: "e3-e4",
    from: "e3",
    to: "e4",
    reason: { zh: "模拟器代考与假绿灯，倒逼修改者与裁判彻底分离", en: "Green-check illusions forced splitting editors from judges" },
  },

  // Cross-ridge causal jumps (Thought <-> Engineering)
  {
    id: "e1-t2",
    from: "e1",
    to: "t2",
    restCallout: { zh: "40万字空转→礼仪", en: "400k → Etiquette" },
    reason: { zh: "半小时烧 40 万字空问，倒逼确立静默与唤醒礼仪", en: "Burning 400k tokens on idle pings forced quiet etiquette" },
  },
  {
    id: "t1-e2",
    from: "t1",
    to: "e2",
    reason: { zh: "画布阅读野心先在四座 3D 书园里推向视觉极致", en: "Canvas reading ambition pushed to the limit in 3D worlds" },
  },
  {
    id: "t3-e3",
    from: "t3",
    to: "e3",
    restCallout: { zh: "未读日记→17/0", en: "Unread log → 17/0" },
    reason: { zh: "角色写满日记却未读取，催生 17/0 零孤儿因果泳道", en: "Unread actor diaries forced 17/0 zero-orphan swimlanes" },
  },
  {
    id: "t2-a2",
    from: "t2",
    to: "a2",
    reason: { zh: "空间礼仪落地为各向异性注意力场与可逆推开", en: "Spatial etiquette materialized as an anisotropic attention field" },
  },
  {
    id: "e2-a2",
    from: "e2",
    to: "a2",
    restCallout: { zh: "奇观退骨→棉纸", en: "3D → Cotton Desk" },
    reason: { zh: "走过立体奇观，把文件空间沉淀为一张零毛玻璃棉纸", en: "Distilling 3D wonders into one calm cotton-paper desk" },
  },
  {
    id: "e4-a1",
    from: "e4",
    to: "a1",
    restCallout: { zh: "裁判分离→内核", en: "Judge Split → Core" },
    reason: { zh: "裁判分离、双臂盲比与缓存定律直接长成生生内核", en: "Judge split, blind A/B, and cache law became the kernel" },
  },
  {
    id: "t4-a2",
    from: "t4",
    to: "a2",
    reason: { zh: "水盂情境按需披露，汇入棉纸书案的无打扰呈现", en: "Contextual vessel disclosure merged into the calm desk" },
  },

  // Dual-Core pairing
  {
    id: "a1-a2",
    from: "a1",
    to: "a2",
    bidirectional: true,
    restCallout: { zh: "身体 × 书案", en: "Body × Desk" },
    reason: { zh: "身体（文件内核）与书案（棉纸舞台）实时双核配对", en: "File-kernel body paired live with the cotton-paper stage" },
  },
];

export function isCausalNodeId(value: string | null): value is CausalNodeId {
  return CAUSAL_MONUMENTS.some((m) => m.id === value);
}

export function getMonumentById(id: CausalNodeId): CausalMonument {
  return CAUSAL_MONUMENTS.find((m) => m.id === id) ?? CAUSAL_MONUMENTS[0];
}
