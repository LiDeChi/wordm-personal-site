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
  /** Concrete project name (1 line) */
  title: LocalizedText;
  /** Plain 1-line summary on the card (for past projects: explicitly states "差在哪") */
  shift: LocalizedText;
  /** Plain explanation of what this project built (shown in drawer) */
  whatItDid: LocalizedText;
  /** Plain explanation of where it fell short / what is still missing relative to the Final Vision */
  whereItFellShort: LocalizedText;
  /**
   * Normalized stage coordinates [0..1]
   * Left-Foreground (nx=0.135) = Latest (2026.12—Now)
   * Upper-Right (nx=0.905) = Earliest (2023—25)
   */
  nx: number;
  ny: number;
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
  /** Short plain label shown ONLY when this edge is actively illuminated */
  callout?: LocalizedText;
  /** Plain explanation shown in bottom bar & drawer */
  reason: LocalizedText;
}

export interface CausalEraSpec {
  index: 0 | 1 | 2 | 3 | 4;
  nx: number;
  period: LocalizedText;
  shortPeriod: LocalizedText;
  label: LocalizedText;
  turningPoint: LocalizedText;
}

export interface CausalLensSpec {
  id: CausalLensId;
  owner: "a1" | "a2";
  label: LocalizedText;
  summary: LocalizedText;
  nodes: readonly CausalNodeId[];
  edges: readonly string[];
}

export const FINAL_VISION: {
  label: LocalizedText;
  statement: LocalizedText;
} = {
  label: { zh: "最终图景", en: "FINAL VISION" },
  statement: {
    zh: "做出一个能长期共事的 AI 搭档：靠真实经历积累经验，同在一张桌面上却绝不打扰，每一步行动都诚实可查。",
    en: "An AI partner for long-term work: learns from real experience, shares one calm desk without interrupting, and every step can be verified.",
  },
};

/**
 * Ordered from Latest (index 4) -> Earliest (index 0) with clean dates only.
 */
export const CAUSAL_ERAS_RETROSPECTIVE: readonly CausalEraSpec[] = [
  {
    index: 4,
    nx: 0.135,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    shortPeriod: { zh: "2026.12", en: "Dec 2026" },
    label: { zh: "内核与桌面", en: "Engine & Desk" },
    turningPoint: {
      zh: "最接近最终图景的两块拼图：可靠可查的底层内核（生生内核）+ 安静不打扰的共用桌面（Freestyle）",
      en: "Closest step to the vision: a verifiable core engine (ShengSheng-Kernel) paired with a calm shared desk (Freestyle)",
    },
  },
  {
    index: 3,
    nx: 0.375,
    period: { zh: "2026 深秋", en: "Late Aut 2026" },
    shortPeriod: { zh: "深秋", en: "Late Aut" },
    label: { zh: "去壳与分开验收", en: "Strip & Verify" },
    turningPoint: {
      zh: "意识到花哨声画外壳分散精力、系统自己给自己打分容易作弊，决定剥离装饰并彻底分开干活与验收",
      en: "Realized flashy visuals were noise and self-grading tests hid flaws—stripped decoration and split building from judging",
    },
  },
  {
    index: 2,
    nx: 0.575,
    period: { zh: "2026 夏秋", en: "Sum 2026" },
    shortPeriod: { zh: "夏秋", en: "Sum 2026" },
    label: { zh: "真实见闻与依据", en: "Lived Evidence" },
    turningPoint: {
      zh: "发现 AI 写完日记却不看、容易凭空瞎编，于是要求每一个决定都必须能查到真实的经历依据",
      en: "Found AI wrote diaries without reading them—so every choice was required to point to real lived evidence",
    },
  },
  {
    index: 1,
    nx: 0.75,
    period: { zh: "2026 春", en: "Spr 2026" },
    shortPeriod: { zh: "春", en: "Spr 2026" },
    label: { zh: "安静分寸与3D试探", en: "Quiet & 3D" },
    turningPoint: {
      zh: "试过安静不打扰的交互分寸，也连做了四座 3D 阅读空间，结果发现 3D 太重太炫，不适合每天安心干活",
      en: "Practiced quiet shared-room manners and built four 3D reading worlds—only to learn 3D was too heavy for daily work",
    },
  },
  {
    index: 0,
    nx: 0.905,
    period: { zh: "2023 — 2025", en: "2023 — 2025" },
    shortPeriod: { zh: "2023", en: "2023" },
    label: { zh: "最初的弯路", en: "Early Turns" },
    turningPoint: {
      zh: "最早踩下的两个坑：无限白板越铺越乱找不到重点，后台 AI 半小时空烧四十万字却只问一句「有事吗」",
      en: "Two early lessons: infinite whiteboards scattered focus, and background AI burned 400k words just to ask 'Need anything?'",
    },
  },
];

export const CAUSAL_LENSES: readonly CausalLensSpec[] = [
  {
    id: "kernel-body",
    owner: "a1",
    label: { zh: "↩ 去掉花哨外壳", en: "↩ Strip shells" },
    summary: {
      zh: "生生内核（只留极简文件） ⟵ 子非鱼（拿掉声画外壳） ⟵ 竹子（只看亲历见闻） ⟵ FroMe（平时安静） ⟵ OpenClaw（空烧字数教训）",
      en: "ShengSheng-Kernel (minimal files) ⟵ Zifeiyu (drop pretty shell) ⟵ Zhuzi (witnessed memory) ⟵ FroMe (stay quiet) ⟵ OpenClaw (idle burn)",
    },
    nodes: ["a1", "t4", "t3", "t2", "e1"],
    edges: ["t4-a1", "t3-t4", "t2-t3", "e1-t2"],
  },
  {
    id: "kernel-replay",
    owner: "a1",
    label: { zh: "↩ 保证诚实可查", en: "↩ Honest replay" },
    summary: {
      zh: "生生内核（两千次完整回放） ⟵ ShengX（干活与验收分开） ⟵ 人工生命·wode（每步查依据） ⟵ 竹子 & RingBook ⟵ OpenClaw",
      en: "ShengSheng-Kernel (full replay) ⟵ ShengX (no self-grading) ⟵ ALife·wode (trace every choice) ⟵ Zhuzi & RingBook ⟵ OpenClaw",
    },
    nodes: ["a1", "e4", "e3", "t3", "e2", "e1"],
    edges: ["e4-a1", "e3-e4", "t3-e3", "e2-e3", "e1-e2"],
  },
  {
    id: "freestyle-cotton",
    owner: "a2",
    label: { zh: "↩ 放弃3D炫技", en: "↩ Why drop 3D" },
    summary: {
      zh: "Freestyle（一张安静桌面） ⟵ RingBook·万卷（3D太重不适合日常） ⟵ GridNote（无限白板太散） · 加 子非鱼（减去多余装饰）",
      en: "Freestyle (one calm desk) ⟵ RingBook (3D too heavy daily) ⟵ GridNote (boundless board sprawl) + Zifeiyu (cut ornament)",
    },
    nodes: ["a2", "e2", "t1", "t4", "t3"],
    edges: ["e2-a2", "t1-e2", "t4-a2", "t3-t4"],
  },
  {
    id: "freestyle-field",
    owner: "a2",
    label: { zh: "↩ 同桌绝不打扰", en: "↩ Quiet desk" },
    summary: {
      zh: "Freestyle（安静排布、不弹窗） ⟵ FroMe（同处一室不打断人） ⟵ GridNote（收束边界） & OpenClaw（瞎问打扰教训）",
      en: "Freestyle (quiet layout, no popups) ⟵ FroMe (shared-room manners) ⟵ GridNote (clear bounds) & OpenClaw (idle ping lesson)",
    },
    nodes: ["a2", "t2", "t1", "e1"],
    edges: ["t2-a2", "t1-t2", "e1-t2"],
  },
];

export const CAUSAL_MONUMENTS: readonly CausalMonument[] = [
  // =========================================================================
  // LATEST TWO PROJECTS (2026.12 — NOW)
  // =========================================================================
  {
    id: "a1",
    code: "2026.12",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.12 — 至今", en: "Dec 2026 — Now" },
    title: { zh: "生生内核", en: "ShengSheng-Kernel" },
    shift: {
      zh: "最简可靠的运行内核，每次判断都能回放核查",
      en: "Minimal reliable engine; every step can be replayed",
    },
    whatItDid: {
      zh: "把 AI 的记忆、运行和触发收拢成最简单的文件机制，不靠黑盒拼凑，两千多次离线完整回放都能逐字复现、随时急停。",
      en: "Distilled AI memory, execution, and triggers into simple transparent files—replaying over 2,000 runs word-for-word offline with instant safety braking.",
    },
    whereItFellShort: {
      zh: "底层内核跑通了，但还偏后台工程；下一步是和 Freestyle 桌面彻底长成一体。",
      en: "The core engine works reliably, but still lives mostly under the hood; the final step is merging seamlessly with the Freestyle desk.",
    },
    nx: 0.135,
    ny: 0.355,
    cover: {
      id: "a1-cover",
      src: "/memory/kernel-paired-pulse.webp",
      alt: { zh: "生生内核离线回放与运行记录", en: "ShengSheng-Kernel replay and telemetry" },
      caption: { zh: "生生内核：每一步运行都可离线回放核查的底层引擎", en: "ShengSheng-Kernel: transparent engine with full offline replay" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "a1-g1",
        src: "/memory/kernel-paired-pulse.webp",
        alt: { zh: "生生内核对照与运行记录", en: "Kernel telemetry" },
        caption: { zh: "真实运行对照与边界监控", en: "Live comparison and safety boundary checks" },
      },
      {
        id: "a1-g2",
        src: "/memory/borned-awakening-home.webp",
        alt: { zh: "内核唤醒记录", en: "Kernel wake trace" },
        caption: { zh: "把不透明的后台状态做成随时可翻看的透明文件", en: "Turning opaque background state into readable files" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "查看六件公开作品", en: "Explore Six Works" }, target: "alife" },
    ],
  },
  {
    id: "a2",
    code: "2026.11",
    track: "core",
    eraIndex: 4,
    period: { zh: "2026.11 — 至今", en: "Nov 2026 — Now" },
    title: { zh: "Freestyle", en: "Freestyle" },
    shift: {
      zh: "安静好用的共用桌面，不弹窗、不抢注意力",
      en: "Calm shared desk—no popups, never steals focus",
    },
    whatItDid: {
      zh: "放弃聊天框和炫酷特效，做成一张干净的纸面工作台：AI 在旁边安静整理和补充内容，绝不打断你正在做的事。",
      en: "Replaced chat boxes and flashy effects with one clean workspace where AI organizes and assists quietly at the margin without interrupting your flow.",
    },
    whereItFellShort: {
      zh: "桌面交互已经安静顺手，下一步是接入生生内核的长期记忆与离线核查能力。",
      en: "The shared workspace feels calm and natural; next is wiring it into ShengSheng-Kernel's long-term experience and verification.",
    },
    nx: 0.135,
    ny: 0.795,
    cover: {
      id: "a2-cover",
      src: "/memory/freestyle-comparison.webp",
      alt: { zh: "Freestyle 安静桌面演进对照", en: "Freestyle workspace evolution" },
      caption: { zh: "Freestyle：抛弃聊天框，回到一张安静共用的纸面工作台", en: "Freestyle: moving from chat boxes to one calm shared desk" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "a2-g1",
        src: "/memory/freestyle-comparison.webp",
        alt: { zh: "Freestyle 界面减法演进", en: "Freestyle subtraction evolution" },
        caption: { zh: "一路做减法之后的安静桌面", en: "A calm desk after stripping away visual noise" },
      },
      {
        id: "a2-g2",
        src: "/memory/freestyle-live-desk.webp",
        alt: { zh: "Freestyle 实景工作台", en: "Freestyle live desk" },
        caption: { zh: "Freestyle 本机实景桌面", en: "Freestyle live workspace" },
      },
      {
        id: "a2-g3",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: { zh: "Freestyle 不抢手排布规则", en: "Freestyle non-intrusive layout rules" },
        caption: { zh: "让 AI 自动避开人正在操作区域的排布规则", en: "Layout rules that keep AI out of the user's active area" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },

  // =========================================================================
  // PREVIOUS PROJECTS (2026 LATE AUTUMN -> 2023—25) — EXPLICITLY STATING "差在哪"
  // =========================================================================
  {
    id: "t4",
    code: "2026 深秋",
    track: "thought",
    eraIndex: 3,
    period: { zh: "2026.10 — 12", en: "Oct — Dec 2026" },
    title: { zh: "子非鱼", en: "Zifeiyu" },
    shift: {
      zh: "差在哪：花哨声画外壳，盖过了真正内核",
      en: "Missing: Pretty visuals distracted from real logic",
    },
    whatItDid: {
      zh: "尝试不写死规则，让虚拟池塘里的生命只靠留下的痕迹演化出不同性格，并用一个硬标准检验设计：拿掉某个模块后如果判断没变，它就只是装饰。",
      en: "Let virtual creatures develop distinct behaviors purely from environmental traces, establishing a strict test: if removing a feature doesn't change any decision, it's mere decoration.",
    },
    whereItFellShort: {
      zh: "当时花了很多精力做夜雨、池塘等好看的声画外壳，反而遮住了真正决定智能质量的底层内核，于是决定把外壳全部拿掉。",
      en: "Too much effort went into atmospheric rain and pond visuals that added zero intelligence—prompting the decision to strip the shell away.",
    },
    nx: 0.375,
    ny: 0.265,
    cover: {
      id: "t4-cover",
      src: "/memory/frames-zifeiyu-day-pond.webp",
      alt: { zh: "子非鱼池塘演化画面", en: "Zifeiyu pond evolution frame" },
      caption: { zh: "《子非鱼》：不写死规则、靠环境痕迹自然分化的实验", en: "Zifeiyu: behavior emerging from environmental traces" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "t4-g1",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: { zh: "子非鱼白昼池塘", en: "Zifeiyu day pond" },
        caption: { zh: "白昼池塘：靠痕迹参数驱动的行为分化", en: "Day pond: trace-driven behavior" },
      },
      {
        id: "t4-g2",
        src: "/memory/shengsheng-night-rain.webp",
        alt: { zh: "夜雨花园外壳", en: "Night-rain garden shell" },
        caption: { zh: "曾花很多心思做的夜雨氛围，后来为了内核扎实主动放下", en: "Atmospheric rain visuals later set aside to focus on the core" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "浏览公开作品", en: "Browse Public Works" }, target: "alife" },
    ],
  },
  {
    id: "t3",
    code: "2026 夏秋",
    track: "thought",
    eraIndex: 2,
    period: { zh: "2026.08 — 10", en: "Aug — Oct 2026" },
    title: { zh: "竹子", en: "Zhuzi" },
    shift: {
      zh: "差在哪：记下了经历，做决定时却没用上",
      en: "Missing: Wrote memories, yet ignored them",
    },
    whatItDid: {
      zh: "在历史世界模拟里取消了全知的上帝视角：每个角色只能知道自己亲眼见过、听过的事，让故事从局部信息差里自然长出来。",
      en: "Removed omniscient AI knowledge in a historical simulation: each character only knew what they personally witnessed.",
    },
    whereItFellShort: {
      zh: "复盘时发现一个扎心漏洞：角色每天写满日记，真正做决定时却根本没去读这些记忆——看起来像在积累经验，其实只是装样子。",
      en: "Auditing revealed a painful gap: characters wrote detailed diaries every day but never actually read them when making decisions.",
    },
    nx: 0.575,
    ny: 0.235,
    cover: {
      id: "t3-cover",
      src: "/home/zhuzi-cover.jpg",
      alt: { zh: "竹子历史世界模拟画面", en: "Zhuzi historical simulation scene" },
      caption: { zh: "《竹子》：取消上帝视角，让每个角色只见其所见", en: "Zhuzi: each character only knows what they witness" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "t3-g1",
        src: "/home/zhuzi-cover.jpg",
        alt: { zh: "竹子场景封面", en: "Zhuzi cover" },
        caption: { zh: "《竹子》世界模拟入口", en: "Zhuzi simulation showcase" },
      },
      {
        id: "t3-g2",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: { zh: "历史模拟剧场", en: "Historical stage" },
        caption: { zh: "消息在人物与地点间真实传递的历史模拟", en: "Information traveling naturally across people and places" },
      },
    ],
    portals: [
      { kind: "standalone-work", label: { zh: "访问《竹子》", en: "Visit Zhuzi" }, target: "/zhuzi/" },
    ],
  },
  {
    id: "t2",
    code: "2026 春",
    track: "thought",
    eraIndex: 1,
    period: { zh: "2026 春", en: "Spring 2026" },
    title: { zh: "FroMe", en: "FroMe" },
    shift: {
      zh: "差在哪：学会了不打扰，但还没长期经验",
      en: "Missing: Quiet manners, no lasting memory",
    },
    whatItDid: {
      zh: "开始抛弃一问一答的聊天框，探索人与 AI 同处一室的分寸：平时保持安静，只在边栏轻声留痕，绝不抢人的鼠标和思路。",
      en: "Moved away from chat boxes to explore shared-room manners: staying quiet by default, leaving calm margin notes, and never hijacking human focus.",
    },
    whereItFellShort: {
      zh: "交互上知道「不打扰」了，但背后的 AI 依然没有长出可靠的长期经验，每次协助还停留在浅层表面。",
      en: "Got the non-intrusive manners right, but the AI behind the scenes still had no lasting memory or verifiable reasoning.",
    },
    nx: 0.75,
    ny: 0.21,
    cover: {
      id: "t2-cover",
      src: "/showcase/gridnote-fileyard-shot.png",
      alt: { zh: "FroMe 安静文件工作台", en: "FroMe quiet workspace" },
      caption: { zh: "抛弃聊天流，尝试让 AI 在静态文件桌面里安静陪伴", en: "Replacing chat streams with a calm shared file workspace" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "t2-g1",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: { zh: "文件桌面原型", en: "File workspace prototype" },
        caption: { zh: "人与 AI 各安其位、互不打扰的早期原型", en: "Early prototype for non-intrusive co-presence" },
      },
      {
        id: "t2-g2",
        src: "/memory/frames-barragan-study.webp",
        alt: { zh: "光影书房空间实验", en: "Sunlit study space" },
        caption: { zh: "用建筑光影寻找安静舒适的数字工作氛围", en: "Exploring architectural calm for digital workspaces" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《时间感知》", en: "Read: Time Perception" }, target: "frome-2026-07-19-13-28" },
      { kind: "article", label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" }, target: "frome-2026-07-06-09-59" },
    ],
  },
  {
    id: "t1",
    code: "2023—25",
    track: "thought",
    eraIndex: 0,
    period: { zh: "2023 — 2025", en: "2023 — 2025" },
    title: { zh: "GridNote", en: "GridNote" },
    shift: {
      zh: "差在哪：无限白板太散，东西多就乱了",
      en: "Missing: Infinite canvas lost focus fast",
    },
    whatItDid: {
      zh: "最早做的无限画布阅读器与卡片白板，想把所有资料和笔记都摊开在一张没有边界的大画布上。",
      en: "An early infinite-canvas PDF reader and card board aimed at spreading all reading notes across one boundless space.",
    },
    whereItFellShort: {
      zh: "长期用下来发现：没有边界的画布反而让人注意力涣散、越摆越乱，真正好用的桌面必须有克制的边界和主次秩序。",
      en: "Long-term use showed boundless boards scatter attention and turn messy—a real desk needs calm boundaries and clear hierarchy.",
    },
    nx: 0.905,
    ny: 0.19,
    cover: {
      id: "t1-cover",
      src: "/showcase/gridnote-workspace-shot.png",
      alt: { zh: "GridNote 无限画布工作台", en: "GridNote infinite canvas workspace" },
      caption: { zh: "GridNote：把资料摊开在无限白板上的早期尝试", en: "GridNote: early attempt at an infinite reading canvas" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "t1-g1",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: { zh: "GridNote 工作台", en: "GridNote workspace" },
        caption: { zh: "早期画布与卡片联动的实验", en: "Early experiments linking cards on a canvas" },
      },
      {
        id: "t1-g2",
        src: "/memory/freestyle-file-paradigm.webp",
        alt: { zh: "从画布回到文件的思考", en: "Stepping back from canvas to files" },
        caption: { zh: "反思无限画布太散之后，决定回到清晰的文件秩序", en: "Notes on stepping back from infinite canvas to clear files" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《白板第一》", en: "Read: Whiteboard First" }, target: "frome-2026-07-06-23-17" },
    ],
  },
  {
    id: "e4",
    code: "2026 深秋",
    track: "engineering",
    eraIndex: 3,
    period: { zh: "2026.10 — 11", en: "Oct — Nov 2026" },
    title: { zh: "ShengX", en: "ShengX" },
    shift: {
      zh: "差在哪：干活和验收分开了，但太重了",
      en: "Missing: Honest tests, but too heavy to use",
    },
    whatItDid: {
      zh: "拆穿了「测试全绿、其实根本没真正思考」的假象，定下硬规矩：写代码的程序绝不能自己给自己判分，每次改动必须用真实记录盲测对比。",
      en: "Exposed automated tests that passed without real reasoning, enforcing a strict rule: the program writing changes can never grade itself.",
    },
    whereItFellShort: {
      zh: "解决了怎么诚实验证的问题，但它本身还是一套复杂的评测脚手架，还没有收敛成能长期跑在桌面背后的极简内核。",
      en: "Solved honest verification, but remained a heavy testing harness rather than a minimal engine for everyday work.",
    },
    nx: 0.375,
    ny: 0.695,
    cover: {
      id: "e4-cover",
      src: "/memory/frames-shengx-dusk-study.webp",
      alt: { zh: "ShengX 评测与系统排查", en: "ShengX testing and audit" },
      caption: { zh: "ShengX：把「改代码」和「验收打分」彻底分开的转折点", en: "ShengX: splitting code changes from honest grading" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "e4-g1",
        src: "/memory/frames-shengx-dusk-study.webp",
        alt: { zh: "ShengX 场景", en: "ShengX scene" },
        caption: { zh: "发现假绿灯并建立独立验收的转折点", en: "Turning point after exposing false-green tests" },
      },
      {
        id: "e4-g2",
        src: "/memory/imago-ferry-evidence.webp",
        alt: { zh: "逐帧核对记录", en: "Frame-by-frame evidence check" },
        caption: { zh: "用真实回放记录逐条核对改动到底有没有效", en: "Checking every change against real recorded replays" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
  {
    id: "e3",
    code: "2026 夏秋",
    track: "engineering",
    eraIndex: 2,
    period: { zh: "2026.07 — 10", en: "Jul — Oct 2026" },
    title: { zh: "人工生命 · wode", en: "ALife · wode" },
    shift: {
      zh: "差在哪：能查清依据了，测试仍自己打分",
      en: "Missing: Grounded choices, tests self-graded",
    },
    whatItDid: {
      zh: "一边做可交互的人工生命演化展，一边建起严格的决策追查表：要求 AI 的每一个决定都必须指明依据了哪条真实见闻，不允许凭空编造。",
      en: "Built interactive artificial-life exhibits alongside strict decision tracing: every AI choice had to point to the exact lived evidence behind it.",
    },
    whereItFellShort: {
      zh: "虽然能追查单次决定的依据了，但跑自动测试时依然是系统自己出题、自己判对，很容易造出虚假的高分。",
      en: "Individual decisions became traceable, yet automated evaluations still graded themselves—leaving room for false green checks.",
    },
    nx: 0.575,
    ny: 0.625,
    cover: {
      id: "e3-cover",
      src: "/memory/wode-swimlanes.webp",
      alt: { zh: "wode 决策依据追查表", en: "wode decision evidence trace" },
      caption: { zh: "wode：要求 AI 每一个决定都必须指明真实依据", en: "wode: requiring real evidence for every AI decision" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "e3-g1",
        src: "/memory/wode-swimlanes.webp",
        alt: { zh: "决策依据追查表", en: "Decision trace table" },
        caption: { zh: "每一条决定都能追溯到具体见闻来源", en: "Every decision traced back to a concrete observation" },
      },
      {
        id: "e3-g2",
        src: "/alife/assets/cover.png",
        alt: { zh: "人工生命史展览", en: "History of ALife exhibition" },
        caption: { zh: "人工生命史：把简单规则如何长出复杂生命做成可交互展品", en: "History of ALife: interactive exhibits of emergent life" },
      },
      {
        id: "e3-g3",
        src: "/memory/wode-trace.webp",
        alt: { zh: "因果追查详情", en: "Causal trace detail" },
        caption: { zh: "逐条核查 AI 到底有没有真的读过自己的记录", en: "Auditing whether AI actually read its own notes" },
      },
    ],
    portals: [
      { kind: "project-card", label: { zh: "进入人工生命史", en: "Enter ALife History" }, target: "alife" },
    ],
  },
  {
    id: "e2",
    code: "2026 春",
    track: "engineering",
    eraIndex: 1,
    period: { zh: "2026.06 — 09", en: "Jun — Sep 2026" },
    title: { zh: "RingBook · 万卷", en: "RingBook · WanJuan" },
    shift: {
      zh: "差在哪：3D 空间太重，不适合天天干活",
      en: "Missing: 3D felt too heavy for daily work",
    },
    whatItDid: {
      zh: "连做了 RingBook、MuseumBook、诗经长卷、万卷四座 3D 阅读空间，同时改掉「把整本书硬塞给 AI」的做法，变成按需翻阅局部章节。",
      en: "Built four 3D reading worlds (RingBook, MuseumBook, Shijing, WanJuan) while teaching AI to read file sections on demand instead of stuffing whole books into memory.",
    },
    whereItFellShort: {
      zh: "按需读文件的路子走对了，但把工作台做成 3D 立体奇观之后发现视觉负担太重，根本没法让人每天在里面安静写字、思考。",
      en: "On-demand file reading proved essential, but 3D spatial spectacle was far too visually tiring for everyday reading and thinking.",
    },
    nx: 0.75,
    ny: 0.56,
    cover: {
      id: "e2-cover",
      src: "/home/ringbook-park.png",
      alt: { zh: "RingBook 3D 阅读公园", en: "RingBook 3D reading park" },
      caption: { zh: "RingBook：把长篇书籍展开成可漫游的 3D 公园", en: "RingBook: unfolding books into a 3D reading park" },
      objectPosition: "center center",
    },
    gallery: [
      {
        id: "e2-g1",
        src: "/home/ringbook-park.png",
        alt: { zh: "RingBook 3D 公园", en: "RingBook 3D park" },
        caption: { zh: "RingBook 立体阅读世界", en: "RingBook 3D reading world" },
      },
      {
        id: "e2-g2",
        src: "/memory/rlm-concept.webp",
        alt: { zh: "按需翻阅文件示意图", en: "On-demand file reading diagram" },
        caption: { zh: "不再一次性全塞给 AI，而是让它按需翻阅相关片段", en: "Reading only relevant sections on demand" },
      },
      {
        id: "e2-g3",
        src: "/home/shijing-scroll.jpg",
        alt: { zh: "诗经青绿长卷", en: "Shijing Scroll" },
        caption: { zh: "诗经长卷：很美，但也让人看清日常工作需要更克制的界面", en: "Shijing Scroll: vivid, yet too heavy for daily writing" },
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
    code: "2023—25",
    track: "engineering",
    eraIndex: 0,
    period: { zh: "2026.01 — 06", en: "Jan — Jun 2026" },
    title: { zh: "OpenClaw", en: "OpenClaw" },
    shift: {
      zh: "差在哪：空烧40万字，不懂没事别打扰",
      en: "Missing: Burned 400k words idle, intrusive",
    },
    whatItDid: {
      zh: "早期尝试让 AI 在后台定时自动醒来干活，并为此做了一套拆解每次唤醒开销与记忆注入的监控面板。",
      en: "An early attempt at a background AI that woke up on a timer, paired with a telemetry panel to inspect memory and token costs.",
    },
    whereItFellShort: {
      zh: "半小时烧掉四十万字额度，最后只弹窗问了一句「有事吗」——既浪费又打扰人，逼出了后来对唤醒时机与按需读文件的全部重做。",
      en: "It burned 400,000 words in half an hour just to ask 'Need anything?'—both wasteful and intrusive, forcing a total rethink of wake timing and memory.",
    },
    nx: 0.905,
    ny: 0.5,
    cover: {
      id: "e1-cover",
      src: "/orchestration-gallery/openclaw-dashboard.png",
      alt: { zh: "OpenClaw 唤醒与开销监控面板", en: "OpenClaw wake and cost monitor" },
      caption: { zh: "OpenClaw：拆开后台 AI 到底把额度烧在了哪里", en: "OpenClaw: exposing where background AI wasted tokens" },
      objectPosition: "center top",
    },
    gallery: [
      {
        id: "e1-g1",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: { zh: "OpenClaw 监控面板", en: "OpenClaw dashboard" },
        caption: { zh: "记录每次后台唤醒与记忆读取的真实消耗", en: "Tracking real cost of every background wake" },
      },
      {
        id: "e1-g2",
        src: "/memory/factory-dashboard.webp",
        alt: { zh: "多任务监控尝试", en: "Multi-task monitor" },
        caption: { zh: "早期在资源预算下管理多任务运行的尝试", en: "Early attempt at managing background tasks within budgets" },
      },
    ],
    portals: [
      { kind: "article", label: { zh: "读《上下文策略》", en: "Read: Context Strategy" }, target: "frome-2026-07-01-21-43" },
    ],
  },
];

export const CAUSAL_EDGES: readonly CausalEdge[] = [
  {
    id: "t1-t2",
    from: "t1",
    to: "t2",
    callout: { zh: "白板太散→定边界", en: "Messy board → Bounds" },
    reason: { zh: "无限白板太发散，转向有边界、不打扰人的共处分寸", en: "Boundless boards scattered focus, leading to calm shared-room manners" },
  },
  {
    id: "t2-t3",
    from: "t2",
    to: "t3",
    callout: { zh: "守分寸→只看亲历", en: "Manners → Local view" },
    reason: { zh: "把不越界的规矩推进一步：每个角色只能知道自己亲眼见过的事", en: "Extending boundaries: each character only knows what they witnessed" },
  },
  {
    id: "t3-t4",
    from: "t3",
    to: "t4",
    callout: { zh: "真经历→改判断", en: "Memory → Real impact" },
    reason: { zh: "从「只看亲历」继续追问：经历怎样才算真正改变了之后的判断", en: "Asking how lived experience actually changes future decisions" },
  },
  {
    id: "t4-a1",
    from: "t4",
    to: "a1",
    callout: { zh: "拿掉外壳→做内核", en: "Drop shell → Core" },
    reason: { zh: "主动拿掉好看的夜雨声画外壳，专心做出最简可靠的底层内核", en: "Stripped away atmospheric visuals to focus on one minimal core engine" },
  },
  {
    id: "e1-e2",
    from: "e1",
    to: "e2",
    callout: { zh: "烧额度→按需读", en: "High cost → On-demand" },
    reason: { zh: "一次性全塞给 AI 太浪费，逼出按需翻阅局部文件的做法", en: "Stuffing everything at once wasted tokens, forcing on-demand file reading" },
  },
  {
    id: "e2-e3",
    from: "e2",
    to: "e3",
    callout: { zh: "读文件→查依据", en: "Files → Evidence" },
    reason: { zh: "从静态阅读工具走向能追查每一步决定依据的活系统", en: "Moving from static reading tools to tracing evidence behind every choice" },
  },
  {
    id: "e3-e4",
    from: "e3",
    to: "e4",
    callout: { zh: "假高分→分开验收", en: "Fake pass → Split judge" },
    reason: { zh: "发现系统自己给自己打分容易作弊，强制把干活和验收彻底分开", en: "Self-grading tests hid flaws, forcing a strict split from judging" },
  },
  {
    id: "e1-t2",
    from: "e1",
    to: "t2",
    callout: { zh: "空问打扰→保持安静", en: "Idle ping → Stay quiet" },
    reason: { zh: "半小时烧 40 万字只问一句「有事吗」，逼出平时保持安静的规矩", en: "Burning 400k words just to ask 'Need anything?' forced quiet manners" },
  },
  {
    id: "t1-e2",
    from: "t1",
    to: "e2",
    callout: { zh: "画布→试完3D空间", en: "Canvas → Try 3D" },
    reason: { zh: "空间阅读的想法先在四座 3D 书园里试到了头", en: "Pushed spatial reading all the way through four 3D worlds" },
  },
  {
    id: "t3-e3",
    from: "t3",
    to: "e3",
    callout: { zh: "日记没读→查依据", en: "Unread notes → Trace" },
    reason: { zh: "发现角色写满日记却不看，催生了每条决定必须查依据的硬追查", en: "Unread diaries led to requiring real evidence for every decision" },
  },
  {
    id: "t2-a2",
    from: "t2",
    to: "a2",
    callout: { zh: "不打扰→安静桌面", en: "Quiet → Calm desk" },
    reason: { zh: "同处一室不打断人的分寸，最终落成了不弹窗的 Freestyle 桌面", en: "Shared-room manners became the popup-free Freestyle workspace" },
  },
  {
    id: "e2-a2",
    from: "e2",
    to: "a2",
    callout: { zh: "放弃3D→回到纸面", en: "Drop 3D → Paper desk" },
    reason: { zh: "亲手做完 3D 空间才发现看久了太累，干脆回归一张干净的纸面工作台", en: "Building 3D worlds proved they were tiring, leading back to one clean desk" },
  },
  {
    id: "e4-a1",
    from: "e4",
    to: "a1",
    callout: { zh: "分开验收→可回放内核", en: "Honest judge → Replay" },
    reason: { zh: "独立验收和真实回放的纪律，直接沉淀成两千多次可复现的生生内核", en: "Independent verification and replay rigor became ShengSheng-Kernel" },
  },
  {
    id: "t4-a2",
    from: "t4",
    to: "a2",
    callout: { zh: "减去装饰→克制界面", en: "Cut noise → Clean UI" },
    reason: { zh: "去掉无用装饰的原则，同步沉淀进 Freestyle 干净克制的桌面里", en: "Cutting pointless decoration carried directly into Freestyle's clean UI" },
  },
  {
    id: "a1-a2",
    from: "a1",
    to: "a2",
    bidirectional: true,
    callout: { zh: "内核 + 桌面", en: "Engine + Desk" },
    reason: { zh: "可靠的底层运行内核与安静的共用桌面，正合拢成最终的 AI 搭档", en: "The reliable core engine and calm shared desk converging into one partner" },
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
 * Full multi-hop lineage traversal with zero-X-crossing spanning trees on foreground nodes.
 */
export function traceCausalLineage(rootId: CausalNodeId): {
  upstreamNodes: Set<CausalNodeId>;
  downstreamNodes: Set<CausalNodeId>;
  upstreamEdges: Set<string>;
  downstreamEdges: Set<string>;
} {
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

  if (downstreamEdges.has("t4-a2") && downstreamEdges.has("e4-a1")) {
    downstreamEdges.delete("t4-a2");
  }

  return { upstreamNodes, downstreamNodes, upstreamEdges, downstreamEdges };
}
