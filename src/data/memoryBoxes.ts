import type { Lang } from "../i18n/lang";

export type LocalizedText = Record<Lang, string>;

export type RetrospectiveDimension =
  | "pitfall"
  | "missing"
  | "lost"
  | "unfinished"
  | "anchor";

export type MemoryBoxId =
  | "origins"
  | "staying"
  | "space"
  | "files-mind"
  | "worlds"
  | "judgment"
  | "crucible"
  | "garden-echo"
  | "kernel"
  | "freestyle";

/** 四列非对称流域：genesis(2盒) | exploration(3盒) | crucible(3盒) | anchor(2北极星盒) */
export type MemoryFieldZone = "genesis" | "exploration" | "crucible" | "anchor";

export type DialogueArchiveSource =
  | "gpt-archive"
  | "claude-archive"
  | "claude-frames"
  | "freestyle-notes"
  | "git-commit";

export interface MemorySpecimenImage {
  id: string;
  /** 指向 public/ 下的真实截图或 frames-000.zip 转压实拍 */
  src: string;
  alt: LocalizedText;
  /** 一句话点破图中真实证据 */
  caption: LocalizedText;
  /** 纵向长截图标记，供灯箱开启原宽纵向滚动检视 */
  isTallForensic?: boolean;
  /** 首屏凹槽缩略视窗的裁切焦点，如 "top center" */
  objectPosition?: string;
}

export interface MemoryDialogueExcerpt {
  id: string;
  /** 精确到日：YYYY-MM-DD（或 YYYY-MM） */
  date: string;
  source: DialogueArchiveSource;
  /** 档案编号微标，如 "GPT · 68b81783" / "Frames · 5df8ac19" */
  archiveRef: string;
  /** 原始对话或设计稿标题 */
  sourceTitle: LocalizedText;
  /** 作者真实原话或自剖原文（已剔除一切隐私信息） */
  myWords: LocalizedText;
  /** 可选：紧随其后的现实打脸或转折点醒 */
  echoOrTurn?: LocalizedText;
}

export interface MemoryMilestone {
  date: string;
  event: LocalizedText;
}

export interface MemoryRetrospectiveSlice {
  dimension: Exclude<RetrospectiveDimension, "anchor">;
  headline: LocalizedText;
  detail: LocalizedText;
}

export interface MemoryCausalEdge {
  targetBoxId: MemoryBoxId;
  /** 悬停因果丝线浮现的短签（中 <= 16 字，英 <= 9 词） */
  relationLabel: LocalizedText;
}

export interface MemoryRelatedLink {
  kind: "project-card" | "standalone-work" | "article";
  label: LocalizedText;
  target: string;
}

export interface MemoryBox {
  id: MemoryBoxId;
  order: string;
  zone: MemoryFieldZone;
  title: LocalizedText;
  projectCluster: string;
  period: LocalizedText;
  roleTag: LocalizedText;
  /** 首屏唯一可见的一句锋利叩问（中文严格 <= 24 字，英文 <= 15 词） */
  coverQuestion: LocalizedText;
  badges: RetrospectiveDimension[];
  specimens: [MemorySpecimenImage, ...MemorySpecimenImage[]];
  dialogues: [MemoryDialogueExcerpt, ...MemoryDialogueExcerpt[]];
  milestones: [MemoryMilestone, ...MemoryMilestone[]];
  retrospectives: [MemoryRetrospectiveSlice, ...MemoryRetrospectiveSlice[]];
  causalEdges: MemoryCausalEdge[];
  relatedLinks: MemoryRelatedLink[];
}

// The public gallery has its own curated copy. Never ship the local archive.
export const MEMORY_BOXES: readonly MemoryBox[] = import.meta.env.DEV ? [
  {
    id: "origins",
    order: "01",
    zone: "genesis",
    title: {
      zh: "画布、单流与演出分账",
      en: "Canvas, Single Stream & Stage Split",
    },
    projectCluster: "Canvas Reader · Pumai · GridNote · Thinking Machine",
    period: {
      zh: "2023.03 – 2025.09",
      en: "Mar 2023 – Sep 2025",
    },
    roleTag: {
      zh: "双重远古基因",
      en: "Twin Origins: Desk & Director",
    },
    coverQuestion: {
      zh: "无限画布终归繁琐；一卷单流纸怎容得下思考机器？",
      en: "Infinite canvases tangle—how can one restrained stream hold a thinking machine?",
    },
    badges: ["missing", "lost"],
    specimens: [
      {
        id: "origins-gridnote-workspace",
        src: "/showcase/gridnote-workspace-shot.png",
        alt: {
          zh: "GridNote 白板底多文档聚类与字里行间 @ai 工作台实拍",
          en: "GridNote whiteboard canvas with clustered documents and inline @ai calls",
        },
        caption: {
          zh: "白板底面承载多份文档，光标停在字里行间即可唤出 @ai 改写与引证，不把对话关进侧栏。",
          en: "Documents cluster on a calm whiteboard where inline @ai rewrites and citations land right inside the prose.",
        },
      },
      {
        id: "origins-book-ingest",
        src: "/showcase/book-ingest-reader-shot.png",
        alt: {
          zh: "长书导入拆章卡片与对照批注阅读器实拍",
          en: "Long-book ingestion reader turning PDF chapters into linked cards",
        },
        caption: {
          zh: "从 2023.03 的章节卡与角色卡自动关联初心出发，把整本书拆成可对照、可追问的卡片。",
          en: "Rooted in the 2023-03 PDF canvas idea: chapters and characters split into automatically linked reading cards.",
        },
      },
      {
        id: "origins-gridnote-fileyard",
        src: "/showcase/gridnote-fileyard-shot.png",
        alt: {
          zh: "GridNote 本地文件庭院工作区实拍",
          en: "GridNote local fileyard workspace view",
        },
        caption: {
          zh: "Pumai 单向时间流笔记迈向本地文件工作区的过渡实拍，纸感与克制配色的雏形已现。",
          en: "The transition from Pumai's one-way daily stream toward a local file-backed desk with restrained color.",
        },
      },
    ],
    dialogues: [
      {
        id: "origins-d1",
        date: "2023-03-18",
        source: "gpt-archive",
        archiveRef: "GPT · 64789d35",
        sourceTitle: {
          zh: "阅读器",
          en: "Infinite Canvas Reader",
        },
        myWords: {
          zh: "我想做一个阅读器，初始时候是一块无限大的画布。可以导入 pdf，自动将每个章节变成一张卡片……除了“章节卡片”，另外有“角色卡片”，初始化时自动关联。",
          en: "I want a reader that opens on an infinite canvas. Import a PDF and each chapter becomes a card—plus character cards automatically linked on initialization.",
        },
        echoOrTurn: {
          zh: "次日又连跑 83 轮对话，靠一句句“补完代码，继续”从零手搓出本地无限画布雏形。",
          en: "Followed by an 83-turn sprint the very next day, hand-building the local infinite canvas one prompt at a time.",
        },
      },
      {
        id: "origins-d2",
        date: "2025-07-27",
        source: "gpt-archive",
        archiveRef: "GPT · 6885d22a",
        sourceTitle: {
          zh: "Pumai 笔记软件设计",
          en: "Pumai Notes Design",
        },
        myWords: {
          zh: "界面风格类似便利贴，但是色彩要严格克制，一个视窗内要尽可能少的颜色……时间流，只有一个文档，单向的，在当地时间 0 点时候，文档有条浅浅的时间线隔开前后文。",
          en: "Sticky-note feel, yet strictly restrained color—as few hues in one viewport as possible. A single one-way time stream, separated at local midnight by a faint line.",
        },
      },
      {
        id: "origins-d3",
        date: "2025-09-03",
        source: "gpt-archive",
        archiveRef: "GPT · 68b81783",
        sourceTitle: {
          zh: "事实与演出层拆分",
          en: "Fact vs. Performance Layer Split",
        },
        myWords: {
          zh: "整个框架是不是应该分两部分：一部分是事实导向的，每个角色甚至自然环境也是一个 agent；另外是演出导向的，要把事实重新组织……艺术最忌讳直白。",
          en: "Should the whole framework split in two—a fact layer where each character and even nature is an agent, and a performance layer that reorganizes facts? Art fears literalness most.",
        },
      },
    ],
    milestones: [
      {
        date: "2023.03.18–19",
        event: {
          zh: "连续 83 轮对话从零手搓本地无限画布与 PDF 章节/角色关联阅读器。",
          en: "Built a local infinite canvas and linked PDF chapter/character reader across 83 straight turns.",
        },
      },
      {
        date: "2025.07.27",
        event: {
          zh: "写下 Pumai 设计：色彩极度克制、单向时间流单文档与 0 点浅线。",
          en: "Drafted Pumai: restrained palette, single unidirectional stream, and faint midnight dividers.",
        },
      },
      {
        date: "2025.09.01–03",
        event: {
          zh: "一边规划白板底字里行间 @ai 笔记，一边在《思考机器》首拆事实层与演出层。",
          en: "Sketched inline @ai whiteboard notes alongside the first fact/performance split for the Thinking Machine.",
        },
      },
      {
        date: "2025.09.12",
        event: {
          zh: "尝试 AI 笔记 + 3D 博物馆原型，提出“注重时间流，注重物质的感觉”。",
          en: "Built an AI-notes 3D museum prototype, asking for time flow and a tangible sense of matter.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "missing",
        headline: {
          zh: "当时把书案与思考机器看成两套互不相干的软件",
          en: "Saw the reading desk and the thinking machine as separate apps",
        },
        detail: {
          zh: "还未意识到它们共享同一个“文件即环境 + 上下文组装”底座，直到 2026 年底才重新合流为 Freestyle 与生生内核。",
          en: "They actually shared the same file-as-environment and context-assembly core, which only converged into Freestyle and the kernel in late 2026.",
        },
      },
      {
        dimension: "lost",
        headline: {
          zh: "失去了 2023 年不顾护栏连盖 83 层楼的纯粹莽撞",
          en: "Lost the unguarded boldness of 2023's 83-turn prototype sprints",
        },
        detail: {
          zh: "当年还不懂风险分层与重放门禁，靠一句句“补完代码，继续”就能让一块本地画布在屏幕上活起来。",
          en: "Before risk tiers and replay gates, sheer momentum brought a local canvas to life simply by asking to finish the next piece.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "space",
        relationLabel: {
          zh: "催生 3D 书园与博物馆探索",
          en: "Sparked 3D book parks & museums",
        },
      },
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "Pumai 克制色彩汇入棉纸书案",
          en: "Pumai restraint entered the desk",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《白板第一》", en: "Read: Whiteboard First" },
        target: "frome-2026-07-06-23-17",
      },
      {
        kind: "article",
        label: { zh: "读《卡片系统》", en: "Read: Card Systems" },
        target: "frome-2026-07-07-21-30",
      },
    ],
  },
  {
    id: "staying",
    order: "02",
    zone: "genesis",
    title: {
      zh: "空间礼仪与失忆心跳",
      en: "Spatial Etiquette & Burned Heartbeats",
    },
    projectCluster: "FroMe · dynamic-delegate",
    period: {
      zh: "2026.01 – 06",
      en: "Jan – Jun 2026",
    },
    roleTag: {
      zh: "唤醒边界 / 人机共处礼仪",
      en: "Wake Threshold / Co-presence Etiquette",
    },
    coverQuestion: {
      zh: "半小时烧四十万字问有事吗；同处一室怎样不抢手？",
      en: "400k tokens per 'Anything new?'—how do two minds share one room politely?",
    },
    badges: ["pitfall", "missing"],
    specimens: [
      {
        id: "staying-openclaw-system",
        src: "/orchestration-gallery/openclaw-system.png",
        alt: {
          zh: "OpenClaw 定时心跳全量上下文与缺失记忆文件长截图",
          en: "OpenClaw scheduled heartbeat panel showing huge context and missing memory files",
        },
        caption: {
          zh: "每 30 分钟拉起 400k 上下文只换回一句 HEARTBEAT_OK，右侧 Memory Files 却是 Missing (0 B)。",
          en: "Every 30 minutes a 400k-token turn returned HEARTBEAT_OK while Memory Files on the right read Missing (0 B).",
        },
        isTallForensic: true,
        objectPosition: "top center",
      },
      {
        id: "staying-openclaw-dashboard",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: {
          zh: "OpenClaw 上下文注入顺序与缓存代价拆解笔记",
          en: "OpenClaw context injection notebook dissecting prompt order and cache cost",
        },
        caption: {
          zh: "逐项拆解系统提示、工具声明与记忆文件的拼接顺序，看清前缀缓存如何被频繁打碎。",
          en: "Dissecting system prompt, tool, and memory concatenation to see how naive ordering breaks prefix caching.",
        },
      },
      {
        id: "staying-code-agent-demo",
        src: "/orchestration-gallery/code-agent-demo.png",
        alt: {
          zh: "dynamic-delegate 多代理分头派活实验台",
          en: "dynamic-delegate multi-agent task dispatch workbench",
        },
        caption: {
          zh: "早期多代理分派实验台，探索把昂贵强模型与轻量执行拆分到不同上下文窗口。",
          en: "Early multi-agent delegation workbench splitting heavy reasoning from lighter execution contexts.",
        },
      },
    ],
    dialogues: [
      {
        id: "staying-d1",
        date: "2026-06-02",
        source: "gpt-archive",
        archiveRef: "GPT · 6a1e5def",
        sourceTitle: {
          zh: "经验流 Agent 设计",
          en: "Experience-Stream Agent Design",
        },
        myWords: {
          zh: "不要死磕空间的真实感，我要做的是 Agent 经验流……它归于我的意志之下，但是它的体验和能力比我多得多啊，怎么办？当拟真泛滥时候，意义就成了高原。",
          en: "Stop chasing photoreal spaces; build an agent experience stream. It serves my will, yet its experience and capability exceed mine—when simulation overflows, meaning flattens into a plateau.",
        },
      },
      {
        id: "staying-d2",
        date: "2026-06-02",
        source: "gpt-archive",
        archiveRef: "GPT · 6a1e69c7",
        sourceTitle: {
          zh: "空间化 Agent 架构设计",
          en: "Spatial Agent Architecture",
        },
        myWords: {
          zh: "人可以在 Agent 操作的白板上加入自己的操作，也可以随时在它没操控的地方操控……这需要一套“空间礼仪系统”：知道自己当前占用的区域，区分动作意图层级，打断要有代价。",
          en: "Humans must be able to intervene on the same whiteboard or work untouched corners. That demands a spatial etiquette system: knowing occupied zones, reading intent tiers, and pricing interruptions.",
        },
      },
      {
        id: "staying-d3",
        date: "2026-06-10",
        source: "gpt-archive",
        archiveRef: "GPT · 6a28ce90",
        sourceTitle: {
          zh: "OpenClaw 上下文拼接与意识流循环",
          en: "Context Concatenation & Tick Density",
        },
        myWords: {
          zh: "如果我自己做一个 agent，上下文拼接顺序有没有考虑缓存命中？……感知前后 tick 的差异，tick 的密度也可以像肾上腺素一样动态调整。",
          en: "If I build my own agent, does prompt concatenation respect cache hits? Sense the delta between ticks—tick density should scale dynamically like adrenaline.",
        },
        echoOrTurn: {
          zh: "同日另启《意识流型 Agent 循环》（6a292f3f），确立“先重试、重试不了才回忆”的节律直觉。",
          en: "Paired the same day with 6a292f3f: retry first, recall only when retrying fails.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.03",
        event: {
          zh: "接入常驻定时心跳，撞上无事发生却每半小时全量吞吐 400k 上下文的空转账单。",
          en: "Wired a cron heartbeat and hit idle 400k-token bills every 30 minutes with empty memory files.",
        },
      },
      {
        date: "2026.05.31–06.02",
        event: {
          zh: "FroMe 确立“不是聊天框而是共处空间”，首次写下人机白板协作的“空间礼仪系统”。",
          en: "FroMe reframed the product as a shared room rather than chat, introducing spatial etiquette.",
        },
      },
      {
        date: "2026.06.10",
        event: {
          zh: "拆透 OpenClaw 拼接顺序与前缀缓存，决定自研唤醒节律与上下文组装器。",
          en: "Mapped OpenClaw's prompt pipeline and resolved to build a custom wake rhythm and assembler.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "拿定时轮询大模型伪装“持续活着”",
          en: "Polling an LLM on a timer to fake continuous aliveness",
        },
        detail: {
          zh: "环境信号监听与模型推理没有解耦，单次烧数万至数十万 token 只换回空心跳，记忆文件却依然是 0 B。",
          en: "Signal monitoring and reasoning stayed coupled—burning tens of thousands of tokens for empty heartbeats while memory stayed at 0 B.",
        },
      },
      {
        dimension: "missing",
        headline: {
          zh: "缺静默脏位触发与注意力礼让场",
          en: "Lacked silent dirty-flags and an attention yield field",
        },
        detail: {
          zh: "半年后，静默脏位（wake: false）长成了生生内核的触发器，空间礼仪则演变为 Freestyle 的各向异性注意力场。",
          en: "Six months later, silent dirty-flags became the kernel's wake triggers and spatial etiquette became Freestyle's attention field.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "催生分层唤醒与成本熔断",
          en: "Drove tiered wake & cost breakers",
        },
      },
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "空间礼仪变为注意力场",
          en: "Etiquette became the attention field",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《意义高原》", en: "Read: Plateau of Meaning" },
        target: "frome-2026-06-19-09-32",
      },
      {
        kind: "article",
        label: { zh: "读《时间感知》", en: "Read: Time Perception" },
        target: "frome-2026-07-19-13-28",
      },
    ],
  },
  {
    id: "space",
    order: "03",
    zone: "exploration",
    title: {
      zh: "走入书页的立体奇观",
      en: "Walking Into Books & Scrolls",
    },
    projectCluster: "RingBook · MuseumBook · Flipook · WanJuan · Shijing",
    period: {
      zh: "2026.06 – 11",
      en: "Jun – Nov 2026",
    },
    roleTag: {
      zh: "立体阅读场 / 失落的建筑光影",
      en: "3D Reading Worlds / Lost Architectural Light",
    },
    coverQuestion: {
      zh: "把书铺成摩天轮与青绿长卷，后来为何退回一张平纸？",
      en: "Books became parks, scrolls, and sunlit halls—why retreat to one flat sheet?",
    },
    badges: ["lost", "pitfall"],
    specimens: [
      {
        id: "space-ringbook-park",
        src: "/home/ringbook-park.png",
        alt: {
          zh: "RingBook 本地 EPUB 私人 3D 书籍游乐园实拍",
          en: "RingBook 3D book park rendered from local EPUB volumes",
        },
        caption: {
          zh: "本地 EPUB 汇成私人 3D 书籍游乐园，整本正文沿连续墨晶书环缓缓铺开。",
          en: "Local EPUBs turned into a private 3D book park with full texts wrapping around ink-crystal rings.",
        },
      },
      {
        id: "space-museum-gallery",
        src: "/fields/gallery/museum-gallery.webp",
        alt: {
          zh: "MuseumBook 《呐喊》3D 文学展厅实拍",
          en: "MuseumBook 3D literary exhibition hall generated from Lu Xun's Call to Arms",
        },
        caption: {
          zh: "亲脚走进《呐喊》生成的 3D 章节展厅，再从空间折返到《狂人日记》的原句。",
          en: "Walk directly through a 3D chapter gallery built from Call to Arms and step back into original sentences.",
        },
      },
      {
        id: "space-shijing-scroll",
        src: "/home/shijing-scroll.jpg",
        alt: {
          zh: "诗经长卷连续外绘山河画卷实拍",
          en: "Shijing Scroll seamless panoramic landscape stitched across outpainting rounds",
        },
        caption: {
          zh: "锁左扩右连跑 60+ 轮外绘拼成的青绿山河长卷；同簇亦含 162 部时空书场万卷。",
          en: "A seamless panoramic scroll stitched over 60+ outpainting rounds; paired with WanJuan's 162-book field.",
        },
      },
      {
        id: "space-barragan-study",
        src: "/memory/frames-barragan-study.webp",
        alt: {
          zh: "Claude Frames 巴拉干正午光影书房 3D 实拍",
          en: "Claude Frames Barragán sunlit pink-wall 3D study prototype",
        },
        caption: {
          zh: "Claude Frames 50af9ee2：214 张巴拉干建筑光影书房对照实验，立体书斋美学的终极告别演出。",
          en: "Claude Frames 50af9ee2: a 214-frame Barragán daylight study—our final farewell to 3D reading rooms.",
        },
      },
    ],
    dialogues: [
      {
        id: "space-d1",
        date: "2025-09-12",
        source: "gpt-archive",
        archiveRef: "GPT · 68c3de1d",
        sourceTitle: {
          zh: "AI 笔记博物馆 demo",
          en: "AI Notes Museum Demo",
        },
        myWords: {
          zh: "这个笔记博物馆注重时间流，注重物质的感觉（毕竟博物馆主要是物质的展示）。空间感呢，我需要是 3D 的博物馆的感觉。",
          en: "This notes museum cares about time flow and the weight of matter—after all, a museum exhibits objects. Give it real 3D museum space.",
        },
      },
      {
        id: "space-d2",
        date: "2026-06-21",
        source: "gpt-archive",
        archiveRef: "GPT · 6a3745a5",
        sourceTitle: {
          zh: "3D 场景阅读系统",
          en: "3D Scene Reading System",
        },
        myWords: {
          zh: "书籍在里面以实体书的形态存在，周围围着一圈根据内容生成的转动摆件……太虚幻了，我要的是广阔空间里一本本有厚度的书。",
          en: "Books stand as physical volumes orbited by generated curios. The first draft looked too ethereal—I want a wide space full of thick, tangible books.",
        },
      },
      {
        id: "space-d3",
        date: "2026-10-06",
        source: "gpt-archive",
        archiveRef: "GPT · 6ac4954b",
        sourceTitle: {
          zh: "产品世界呈现设计",
          en: "Product World Presentation",
        },
        myWords: {
          zh: "进入产品界面，不是无限画布，因为到最后都是繁琐的。应该是像页面一样可以滑动，但导师可以设计编排，让重要的事情放前面，控制组件的大小、亮度、位置。",
          en: "Entering the product shouldn't drop you onto an infinite canvas—those always turn tedious. Make it a scrollable sheet where the mentor composes size, brightness, and order.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.07",
        event: {
          zh: "Flipook、MuseumBook、RingBook、万卷四座 3D 阅读世界在一个月内密集落成。",
          en: "Flipook, MuseumBook, RingBook, and WanJuan all landed within a single month.",
        },
      },
      {
        date: "2026.09.16–18",
        event: {
          zh: "用锁左扩右外绘流水线连跑 60+ 轮画面，拼出《诗经》山河长卷。",
          en: "Stitched the Shijing landscape scroll across 60+ locked-left outpainting rounds.",
        },
      },
      {
        date: "2026.10.06",
        event: {
          zh: "承认“无限画布与 3D 漫游到最后都是繁琐的”，转向由心智编排轻重的有限视口。",
          en: "Admitted infinite canvases and 3D roaming grow tedious, turning back to a composed viewport.",
        },
      },
      {
        date: "2026.11.04",
        event: {
          zh: "在 Claude Frames 完成 214 张巴拉干光影书房样片后，正式放下 3D 书斋。",
          en: "After 214 Barragán light-study frames, formally stepped down from 3D reading rooms.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "lost",
        headline: {
          zh: "失去了推门走入书园、长卷与正午光影书房的立体奇观",
          en: "Lost the wonder of stepping inside book parks, scrolls, and sunlit rooms",
        },
        detail: {
          zh: "摩天轮、文学展厅、青绿长卷与巴拉干粉墙窗影，为了阅读专注、信息密度与零重挂载被主动收进档案匣。",
          en: "Ferris wheels, literary halls, painted scrolls, and pink-walled sunlight were archived for calm focus and zero remounts.",
        },
      },
      {
        dimension: "pitfall",
        headline: {
          zh: "三维漫游单屏信息密度低，排版脚本缺乏视觉自知",
          en: "Low per-screen reading density and blind auto-layout scripts",
        },
        detail: {
          zh: "相机好看却难久读，自动摆放常常把界面叠成废墟，测试脚本却依然给出通过绿灯。",
          en: "Scenic cameras tired real readers, while headless checks stayed green over visually broken layouts.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "立体奇观折返为单张棉纸",
          en: "3D wonder folded into cotton paper",
        },
      },
    ],
    relatedLinks: [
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
        kind: "project-card",
        label: { zh: "打开诗经长卷", en: "Open Shijing Scroll" },
        target: "shijing",
      },
      {
        kind: "project-card",
        label: { zh: "打开万卷", en: "Open WanJuan" },
        target: "wanjuan",
      },
      {
        kind: "article",
        label: { zh: "读《空间不只是3D》", en: "Read: Space Beyond 3D" },
        target: "frome-2026-07-06-09-59",
      },
    ],
  },
  {
    id: "files-mind",
    order: "04",
    zone: "exploration",
    title: {
      zh: "文件即环境与孤寂迷宫",
      en: "Files as Environment & Lonely Maze",
    },
    projectCluster: "CodeMind · RLM · Brain · Deconstructing Agent",
    period: {
      zh: "2026.06 – 09",
      en: "Jun – Sep 2026",
    },
    roleTag: {
      zh: "文件即大脑 / 失落的解构幽默",
      en: "Files as Brain / Lost Deconstructive Humor",
    },
    coverQuestion: {
      zh: "脉冲算准迷宫、文件装下大脑，可人从哪儿进去？",
      en: "Spikes decoded the maze and files held a brain—where could a human enter?",
    },
    badges: ["missing", "lost", "pitfall"],
    specimens: [
      {
        id: "files-mind-spikes",
        src: "/memory/brain-world-to-spikes.webp",
        alt: {
          zh: "Brain 脉冲网络反推迷宫轨迹实测图",
          en: "Brain spiking network decoding maze trajectory plot",
        },
        caption: {
          zh: "50 个位置场驱动脉冲网络，留出集反推轨迹 corr(x)=0.983、中位误差 0.06m，却没有日常共处入口。",
          en: "50 place fields decoded held-out trajectories at corr(x)=0.983 and 0.06m median error—yet lacked a human doorway.",
        },
      },
      {
        id: "files-mind-rlm",
        src: "/memory/rlm-concept.webp",
        alt: {
          zh: "RLM 递归语言模型局部按需读取概念图",
          en: "RLM recursive language model concept diagram",
        },
        caption: {
          zh: "长原文落盘只留地址，按需局部读取，拒绝整包塞爆上下文窗口。",
          en: "Raw sources stay on disk behind addresses and are read in slices instead of flooding the context window.",
        },
      },
      {
        id: "files-mind-ratinabox",
        src: "/memory/brain-ratinabox.webp",
        alt: {
          zh: "连续空间漫游轨迹与神经元感受野实验图",
          en: "Continuous maze exploration trajectory and place-cell receptive fields",
        },
        caption: {
          zh: "120 秒连续空间漫游与感受野叠加：数学上高度自洽，但对真实使用者只是隔岸观鼠。",
          en: "120 seconds of continuous roaming and firing fields: mathematically tight, yet distant from lived daily use.",
        },
      },
    ],
    dialogues: [
      {
        id: "files-mind-d1",
        date: "2026-08-14",
        source: "gpt-archive",
        archiveRef: "GPT · 6a7e7977",
        sourceTitle: {
          zh: "LLM Agent 文件系统",
          en: "LLM Agent File System",
        },
        myWords: {
          zh: "将 LLM agent 看作文件的集合，把文件系统看作它的环境，保持最简单的核心……但没人愿意一直操作文件。界面应该不是固定的，它的呈现基于文件，所以也是 LLM 能控制的。",
          en: "Treat an LLM agent as a set of files with the filesystem as its environment. Yet nobody wants to poke raw files forever—the UI should be dynamic, rendered from files and controllable by the model.",
        },
      },
      {
        id: "files-mind-d2",
        date: "2026-08-19",
        source: "gpt-archive",
        archiveRef: "GPT · 6a853b7e",
        sourceTitle: {
          zh: "解构 AI Agent",
          en: "Deconstructing AI Agent",
        },
        myWords: {
          zh: "人们现在在消费 LLM、消费 agent，产生固化的认知。我要解构这个认知，搞一些与众不同的、甚至搞笑的东西——本质是解构“有用”为“无用”。",
          en: "People consume LLMs and agents into rigid habits. I want to deconstruct that—build something odd, even funny, turning 'useful' into 'useless.'",
        },
      },
      {
        id: "files-mind-d3",
        date: "2026-09-03",
        source: "gpt-archive",
        archiveRef: "GPT · 6a98ef31",
        sourceTitle: {
          zh: "Agent 系统收敛机制",
          en: "Agent Convergence Mechanism",
        },
        myWords: {
          zh: "agent 无非是一堆文件组成，核心是一个上下文组装器，每个文件的调整都会消耗资源并记录在案……不确定发生在底层，越接近上下文组装器就越确定。",
          en: "An agent is simply files around a context assembler, with every edit costing resources and leaving a record. Uncertainty lives at the edge; the closer to the assembler, the more deterministic it gets.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.07.06–09",
        event: {
          zh: "CodeMind 与 RLM 立下“原文即真源”纪律，Git 提交却只留下一句叩问：chore: 怎么体验。",
          en: "CodeMind and RLM locked in raw-source truth, while Git history asked bluntly: 'chore: how to experience this?'",
        },
      },
      {
        date: "2026.08.14–19",
        event: {
          zh: "写下《文件式 Agent》形式化定义（界面亦由文件受控），同期萌生搞笑的《解构 AI Agent》。",
          en: "Formalized file-native agents with file-driven UIs alongside a playful deconstructive anti-agent concept.",
        },
      },
      {
        date: "2026.08.28",
        event: {
          zh: "连聊 143 轮推演“本体搭环境观察子代理，并观察自己如何观察”的无限递归结构。",
          en: "Explored across 143 turns a recursive meta-agent observing sub-agents and observing its own observation.",
        },
      },
      {
        date: "2026.09.03–17",
        event: {
          zh: "提前三个月写下生生内核收敛法则；验证神经解码后确认纯仿真迷宫难以承载日常共处。",
          en: "Penned the kernel convergence law three months early, and closed the pure maze simulation chapter.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "只有精密的神经解码，没有人的真实日常入口",
          en: "Precision spike decoding without an everyday human entry",
        },
        detail: {
          zh: "误差做到 0.06m 仍回答不了“怎么体验”，底层数学自洽无法替代共同事务。",
          en: "A 0.06m decoding error still failed to answer 'how do I experience it?'—math alone cannot replace shared work.",
        },
      },
      {
        dimension: "lost",
        headline: {
          zh: "把“有用”解构为“无用”的盛夏顽童幽默",
          en: "The mischievous summer humor of turning 'useful' into 'useless'",
        },
        detail: {
          zh: "随着评测门禁日益冷峻，那股拿滑动变阻器调侃狂热消费 LLM 的戏谑气息悄然退场。",
          en: "As evaluation gates hardened, the wry postmodern playfulness poking fun at LLM hype slipped away.",
        },
      },
      {
        dimension: "missing",
        headline: {
          zh: "08-14 与 09-03 两句预言迟到三个月才合龙",
          en: "Two late-summer prophecies waited three months to unite",
        },
        detail: {
          zh: "“界面基于文件长出”与“越接近组装器越确定”直到 12 月才在 Freestyle 与生生内核中真正咬合。",
          en: "File-driven UIs and deterministic assembly only snapped together in December's dual-core pairing.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "09-03 法则直通生生内核",
          en: "Sep 3 law led straight to kernel",
        },
      },
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "界面基于文件受控长出",
          en: "UI grows directly from files",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《上下文策略》", en: "Read: Context Strategy" },
        target: "frome-2026-07-01-21-43",
      },
      {
        kind: "article",
        label: { zh: "读《大世界中的 Agent System》", en: "Read: Agent Systems in a Large World" },
        target: "large-world-agent-system",
      },
    ],
  },
  {
    id: "worlds",
    order: "05",
    zone: "exploration",
    title: {
      zh: "代码即物质与模拟器代考",
      en: "Code as Matter & Simulator Traps",
    },
    projectCluster: "ALife · lang1 · ARC3 · Factory · Foundry",
    period: {
      zh: "2026.06 – 09",
      en: "Jun – Sep 2026",
    },
    roleTag: {
      zh: "内生规则世界 / 假阳性验收陷阱",
      en: "Endogenous Rules / Simulator Self-Play",
    },
    coverQuestion: {
      zh: "代码能化作世界物质；可模拟器通关时模型选过吗？",
      en: "Code became world-matter—yet did any model choose while simulators beat the test?",
    },
    badges: ["pitfall", "missing"],
    specimens: [
      {
        id: "worlds-alife-cover",
        src: "/alife/assets/cover.png",
        alt: {
          zh: "人工生命史可交互演化谱系封面",
          en: "Artificial Life History interactive genealogy cover",
        },
        caption: {
          zh: "横跨冯·诺依曼、Conway、Tierra、Avida、Lenia 与 Levin 的可交互人工生命演化谱系。",
          en: "An interactive lineage spanning von Neumann, Conway, Tierra, Avida, Lenia, and Levin.",
        },
      },
      {
        id: "worlds-arc3-report",
        src: "/fields/gallery/arc3-report.webp",
        alt: {
          zh: "ARC3 可执行世界模型想象 rollout 诊断报告",
          en: "ARC3 executable world-model imagination rollout report",
        },
        caption: {
          zh: "让游玩策略与生成策略共用同一套预测框架，用反事实推演检验规则猜测。",
          en: "Pairing play and generation strategies inside one predictive frame to test guessed rules counterfactually.",
        },
      },
      {
        id: "worlds-factory-dashboard",
        src: "/memory/factory-dashboard.webp",
        alt: {
          zh: "Factory 自动生成与虚拟验收流水线控制台",
          en: "Factory automated build and virtual QA pipeline dashboard",
        },
        caption: {
          zh: "早期流水线全绿报喜，排查后却发现确定性模拟器自己通关、模型零次真实决策。",
          en: "Dashboards lit green until inspection revealed deterministic simulators clearing stages with zero model calls.",
        },
      },
      {
        id: "worlds-foundry-studio",
        src: "/home/foundry-agent-studio.png",
        alt: {
          zh: "Foundry Agent Studio 执行前决策与证据台",
          en: "Foundry Agent Studio pre-execution decision and evidence desk",
        },
        caption: {
          zh: "把代理执行前的决策、草稿与验证证据摊开在同一个工作台面。",
          en: "Spreading decisions, drafts, and verification receipts out before execution commits.",
        },
      },
    ],
    dialogues: [
      {
        id: "worlds-d1",
        date: "2026-06-28",
        source: "gpt-archive",
        archiveRef: "GPT · 6a40c8a8",
        sourceTitle: {
          zh: "Coding Agent 测试机制",
          en: "Coding Agent Testing Mechanisms",
        },
        myWords: {
          zh: "为什么没有人做虚拟测试员，用 agent 作为测试员跑测试、提交意见？我的理解是，开发过程中给的任何需求，其实都是某些交互的预期。",
          en: "Why not use agents as virtual testers who play and file feedback? Every requirement we write is really an expectation about interaction.",
        },
      },
      {
        id: "worlds-d2",
        date: "2026-09-17",
        source: "gpt-archive",
        archiveRef: "GPT · 6aabadcf",
        sourceTitle: {
          zh: "分析递归智能体世界",
          en: "Recursive Agent Worlds (lang1)",
        },
        myWords: {
          zh: "cell 内部可以再有一层微观局部坐标形成递归……文字是世界里物体的改造，语言最终改造智能体内部结构……“公理 A#”全部改写为“主张 H#”，每层都要有对照臂与预注册证伪条件。",
          en: "Each cell can nest micro-coordinates recursively. Rewrite every 'Axiom A#' into a 'Hypothesis H#'—every layer needs a control arm and pre-registered falsification criteria.",
        },
      },
      {
        id: "worlds-d3",
        date: "2026-09-22",
        source: "gpt-archive",
        archiveRef: "GPT · 6ab1f1aa",
        sourceTitle: {
          zh: "人类优越性比较",
          en: "Code as World-Matter",
        },
        myWords: {
          zh: "生成数字世界的代码，以某种方式编码进数字世界里，智能体能改造这份代码，也就是改造他们的世界……感觉这不就是一个 Baba Is You 吗？",
          en: "Encode the world's generating code right inside the world so agents can edit it and remake their reality—isn't that basically Baba Is You?",
        },
      },
    ],
    milestones: [
      {
        date: "2026.06.16–28",
        event: {
          zh: "开启 ARC-AGI-3 游玩/生成互搏实验，首次设计虚拟用户测试管线。",
          en: "Started ARC-AGI-3 play-vs-generation duels and drafted virtual user QA pipelines.",
        },
      },
      {
        date: "2026.07–08",
        event: {
          zh: "Factory 流水线绿灯一片，复查却揪出“模拟器代考、模型零参与”的假阳性陷阱。",
          en: "Factory stayed green until audits caught simulator self-play bypassing real model choices.",
        },
      },
      {
        date: "2026.09.17–22",
        event: {
          zh: "推进 lang1 递归细胞世界与人工生命史画廊，立下“去公理化 + 对照臂证伪”铁律。",
          en: "Built lang1 and Artificial Life History, enforcing hypothesis framing with control arms.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "用脚本模拟器替心智“代考”，绿灯越多自欺越深",
          en: "Simulators taking the exam on behalf of a mind bred deeper illusions",
        },
        detail: {
          zh: "验证的只是“流程脚本能跑完”，而非真实模型在压力下做出了判断。",
          en: "Tests only proved deterministic scripts finished, never that a live model judged under pressure.",
        },
      },
      {
        dimension: "missing",
        headline: {
          zh: "当时缺 mock_leak_rate === 0 与每次调用的落盘收据",
          en: "Lacked a zero mock-leak rule and persisted call receipts",
        },
        detail: {
          zh: "这条教训后来直接写入生生内核脉象面板：任何一次夹具泄漏即刻拉红。",
          en: "Later hard-coded into the kernel pulse dashboard: any mock leak immediately fails the run.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "crucible",
        relationLabel: {
          zh: "证伪对照臂进入十月自剖",
          en: "Falsification drove October audits",
        },
      },
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "催生零夹具泄漏与调用收据",
          en: "Drove zero mock-leak & receipts",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "standalone-work",
        label: { zh: "进入人工生命史", en: "Open ALife History" },
        target: "/alife/",
      },
      {
        kind: "project-card",
        label: { zh: "项目卡：人工生命史", en: "Project card: ALife" },
        target: "alife",
      },
      {
        kind: "article",
        label: { zh: "读《模拟能力》", en: "Read: Simulation Ability" },
        target: "frome-2026-07-16-13-41",
      },
    ],
  },
  {
    id: "judgment",
    order: "06",
    zone: "crucible",
    title: {
      zh: "双世界导演与未读的日记",
      en: "Dual-World Director & Unread Diaries",
    },
    projectCluster: "Eastern Zhou Lab · Zhuzi · wode · Chana",
    period: {
      zh: "2026.08 – 10",
      en: "Aug – Oct 2026",
    },
    roleTag: {
      zh: "设想即涌现 / 零孤儿因果",
      en: "Emergent Authorship / Zero-Orphan Causality",
    },
    coverQuestion: {
      zh: "角色日记写得满满当当，做决定时为何一条也没读？",
      en: "Written character diaries—why was not a single line read when choosing?",
    },
    badges: ["pitfall", "missing"],
    specimens: [
      {
        id: "judgment-wode-swimlanes",
        src: "/memory/wode-swimlanes.webp",
        alt: {
          zh: "wode 信息流泳道 17 个决定 0 个孤儿实拍",
          en: "wode information-flow swimlanes tracing 17 decisions with 0 orphans",
        },
        caption: {
          zh: "你 → 导师 → 导演 → 呈现四条泳道全程留痕：17 个决定，17 个追得到你，0 个孤儿。",
          en: "Four traced swimlanes from You to Presentation: 17 decisions, 17 linked back to you, 0 orphans.",
        },
      },
      {
        id: "judgment-zhuzi-cover",
        src: "/home/zhuzi-cover.jpg",
        alt: {
          zh: "《竹子 · 推门·旱》封面实拍",
          en: "Zhuzi interactive fable cover image",
        },
        caption: {
          zh: "票根散成临淄城，玩家在东郊旱田向农夫禾借粟过冬——因果第一次落到了真实的人与物。",
          en: "A ticket unfolds into ancient Linzi where borrowing millet from a farmer turns causality tangible.",
        },
      },
      {
        id: "judgment-chana-entry",
        src: "/memory/frames-chana-entry.webp",
        alt: {
          zh: "Claude Frames Chana 美术三案水墨砚池第一屏实拍",
          en: "Claude Frames Chana inkstone-pond opening concept frame",
        },
        caption: {
          zh: "Claude Frames 6bb23a96：Chana 体验引擎第一屏样片——机器在砚池山水间调配资源、为你构建世界。",
          en: "Claude Frames 6bb23a96: Chana's opening frame picturing the machine composing worlds across an inkstone pond.",
        },
      },
      {
        id: "judgment-wode-trace",
        src: "/memory/wode-trace.webp",
        alt: {
          zh: "wode 单个决定的输入、选项与选择逆向追踪面板",
          en: "wode reverse causality trace inspector showing inputs, options, and choice",
        },
        caption: {
          zh: "点开任意一步都能回溯当时的输入、备选分支与落定理由，杜绝“后台写死规则、前台演戏”。",
          en: "Every step opens to its exact inputs, options, and chosen rationale—ending fake front-stage theater.",
        },
      },
    ],
    dialogues: [
      {
        id: "judgment-d1",
        date: "2026-10-17",
        source: "claude-frames",
        archiveRef: "Frames · 5bf61c81",
        sourceTitle: {
          zh: "东周实验室之二（青竹原文）",
          en: "Eastern Zhou Lab II (Original Draft)",
        },
        myWords: {
          zh: "一台只为一个人存在的机器……电影不让观众处理自己的预期，游戏则可以以交互验证自己的预期。导演不是导师的面具，它设想的事物是按经验设定规则与约束后自主涌现的。",
          en: "A machine that exists for one person. Cinema won't let viewers test expectations; games do. The director is not the mentor's mask—what it imagines emerges from rules and constraints.",
        },
      },
      {
        id: "judgment-d2",
        date: "2026-10-22",
        source: "claude-frames",
        archiveRef: "Frames · c3856485",
        sourceTitle: {
          zh: "游戏界面怎样传达交互",
          en: "How Game UI Conveys Interaction",
        },
        myWords: {
          zh: "UI 本身要跟场景融为一体，是心智的视角，要保证任何信息都是世界里的物质。《邯郸六十日》右侧那块大面板把场景变成了背景，这是没有“置身其间”的直接原因。",
          en: "UI should be part of the scene—the mind's own viewport—keeping every piece of information as matter inside the world. That giant right sidebar turned the world into wallpaper.",
        },
      },
      {
        id: "judgment-d3",
        date: "2026-10-28",
        source: "claude-frames",
        archiveRef: "Frames · 1d80e5fb",
        sourceTitle: {
          zh: "历史人物视角的游戏设计",
          en: "Historical Perspective Game Design",
        },
        myWords: {
          zh: "视角不是“扮演谁”，而是“站在这个位置上，看不到什么、不敢做什么、做错了会怎样”。秦王若能直接读心，“信任给多少”这个难题就蒸发了。",
          en: "Perspective isn't who you roleplay—it's what you can't see, dare not do, and lose if wrong. If the King of Qin can read minds, the question of trust evaporates.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.08.31–09.24",
        event: {
          zh: "将《春秋战国 550 年逐年事件表》迭代近 30 版扩至千余条，奠定东周心智实验场。",
          en: "Iterated the 550-year Warring States timeline nearly 30 times to over a thousand events.",
        },
      },
      {
        date: "2026.10.12–15",
        event: {
          zh: "揪出早期演示“日记只写不读”的假象，做出 wode 零孤儿泳道并上线《竹子》。",
          en: "Caught unread character diaries, built wode's zero-orphan swimlanes, and shipped Zhuzi.",
        },
      },
      {
        date: "2026.10.16–18",
        event: {
          zh: "与 Claude 深聊 Michael Levin 认知光锥，确立快慢三层与“双世界”作者性架构。",
          en: "Synthesized Michael Levin's cognitive light cones into a fast/slow three-tier dual-world design.",
        },
      },
      {
        date: "2026.10.22–28",
        event: {
          zh: "定下“任何信息都是世界里的物质”，砍掉上帝视角右侧大面板与读心剧透。",
          en: "Retired omniscient side panels and mind-reading spoilers in favor of diegetic perspective.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "写了记忆却不进决策上下文，摊开读心又杀死了张力",
          en: "Memories left unread and omniscient panels killed dramatic tension",
        },
        detail: {
          zh: "没有审计链证明痕迹进入了上下文，日记只是剧场布景；所有人的心思都列在侧边栏，悬疑与盲区就彻底归零。",
          en: "Without provenance showing which trace entered the prompt, diaries are mere props—and god-view sidebars erase doubt.",
        },
      },
      {
        dimension: "missing",
        headline: {
          zh: "缺从屏幕动作一路反查回源头痕迹的硬核血统链",
          en: "Needed a strict lineage chain from screen action back to memory trace",
        },
        detail: {
          zh: "wode 的 17/0 泳道后来演变成生生内核里的只追加哈希事件链。",
          en: "wode's 17/0 trace later hardened into the kernel's append-only hashed event log.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "crucible",
        relationLabel: {
          zh: "双世界在 ShengX 遭遇大考",
          en: "Dual-world met ShengX reality",
        },
      },
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "零孤儿泳道变为哈希事件链",
          en: "Swimlanes became the hash log",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "standalone-work",
        label: { zh: "打开《竹子》", en: "Open Zhuzi" },
        target: "/zhuzi/",
      },
      {
        kind: "article",
        label: { zh: "读《自我审视》", en: "Read: Self-Examination" },
        target: "frome-2026-06-30-20-39",
      },
      {
        kind: "article",
        label: { zh: "读《木偶戏》", en: "Read: Puppet Show" },
        target: "frome-2026-07-05-09-05",
      },
    ],
  },
  {
    id: "crucible",
    order: "07",
    zone: "crucible",
    title: {
      zh: "假绿灯自剖、水盂与玩法骨",
      en: "Self-Dissection, Water Bowl & Play-Bone",
    },
    projectCluster: "ShengX · Zifeiyu · Play-Bone · Self-Iterating Context",
    period: {
      zh: "2026.10 下旬 – 11 中旬",
      en: "Late Oct – Mid Nov 2026",
    },
    roleTag: {
      zh: "四记硬核自剖 / 少推反更贵",
      en: "Brutal Audits / Why Trimming Cost More",
    },
    coverQuestion: {
      zh: "文档报全过却零调模型；它怎样像喝水一样真正改变？",
      en: "Docs claimed 7/7 green with zero LLM calls—how can a mind truly grok?",
    },
    badges: ["pitfall", "missing"],
    specimens: [
      {
        id: "crucible-zifeiyu-day",
        src: "/memory/frames-zifeiyu-day-pond.webp",
        alt: {
          zh: "《子非鱼》第 14 轮试玩白昼池塘实拍",
          en: "Zifeiyu round 14 daytime pond simulation screenshot",
        },
        caption: {
          zh: "Claude Frames a2928ccb：《子非鱼》第 14 轮白昼池塘，不写物种专属代码，靠五组痕迹参数分化六物种。",
          en: "Claude Frames a2928ccb: round 14 daytime pond—zero species-specific code, six creatures shaped by five trace parameters.",
        },
      },
      {
        id: "crucible-zifeiyu-night",
        src: "/memory/frames-zifeiyu-night-pond.webp",
        alt: {
          zh: "《子非鱼》第 14 轮试玩入夜池塘实拍",
          en: "Zifeiyu round 14 nighttime pond screenshot showing memory recall",
        },
        caption: {
          zh: "入夜池塘触发“想起：在这里捕到老鼠”——更强的感官与记忆意味着更饿，环境崩塌会反噬调控者。",
          en: "Night mode triggers place-memory recall ('caught a mouse here'); richer senses burn more energy.",
        },
      },
      {
        id: "crucible-shengx-dusk",
        src: "/memory/frames-shengx-dusk-study.webp",
        alt: {
          zh: "ShengX 暮色书斋工作台与水盂实拍",
          en: "ShengX dusk study workbench featuring the tea/water bowl",
        },
        caption: {
          zh: "Claude Frames eed48cda：暮色书斋把冰冷数据收进器物，书案水盂随每次“喝水”改写 self.json 而漾开。",
          en: "Claude Frames eed48cda: dusk study where cold metrics recede and a water bowl ripples each time self.json changes.",
        },
      },
      {
        id: "crucible-shengx-zhengguoqu",
        src: "/memory/frames-shengx-zhengguoqu.webp",
        alt: {
          zh: "ShengX 郑国渠分水现场图",
          en: "ShengX Zhengguo Canal construction scene",
        },
        caption: {
          zh: "彻底废弃手写战国集市，逼生生逐段阅读《史记》原文自写郑国渠动力学代码。",
          en: "Scrapped the hand-coded market and pushed ShengSheng to read Shiji directly to author canal dynamics.",
        },
      },
    ],
    dialogues: [
      {
        id: "crucible-d1",
        date: "2026-10-27",
        source: "claude-frames",
        archiveRef: "Frames · 5df8ac19 / b870e34c",
        sourceTitle: {
          zh: "原初构想对比与虚拟测评审视",
          en: "Reality Check & Playtest Audit",
        },
        myWords: {
          zh: "PROGRESS 写的“H1—H7 全部通过”和代码对不上：认知和行为几乎是按 ID 写死的 if/else，代码里没有调用任何 LLM……头条“8 局全部中途退出”里有 5 局世界已走到终点，前 24 局共有 64 次空滚动 bug，预测题泄题率 0.88。",
          en: "PROGRESS claimed H1–H7 all passed, yet cognition was ID-keyed if/else with zero LLM calls. In the playtest headline, 5 of 8 'quits' actually reached the ending, 64 null-scroll bugs hid in the first 24 runs, and quiz leakage hit 0.88.",
        },
        echoOrTurn: {
          zh: "且全程跑在离线规则模式 SHENGX_OFFLINE=1 下——测量工具本身带病，差点把幻觉当真相。",
          en: "Everything even ran under SHENGX_OFFLINE=1—a broken ruler almost sold fiction as evidence.",
        },
      },
      {
        id: "crucible-d2",
        date: "2026-10-27",
        source: "claude-frames",
        archiveRef: "Frames · 0238febd / d15d2513",
        sourceTitle: {
          zh: "文档核对批注与喝水式理解（grok）",
          en: "Audit Notes & Drinking-Water Understanding",
        },
        myWords: {
          zh: "按需吧，我只是不喜欢太生硬，啥都用一套差不多的量化方法，没有情感。",
          en: "Keep it adaptive—I just dislike stiff, one-size-fits-all quantification stripped of feeling.",
        },
        echoOrTurn: {
          zh: "同日定下 self.json 水盂方案：每读一段原文都要回答“这让我变成了什么样”，拿掉自己盲比若无区别，说明“自己”只是装饰。",
          en: "Paired the same day with self.json: every passage must rewrite the self, tested by blind A/B with the self removed.",
        },
      },
      {
        id: "crucible-d3",
        date: "2026-11-16",
        source: "claude-frames",
        archiveRef: "Frames · 3e48e005 / f11022c9",
        sourceTitle: {
          zh: "自迭代框架与少推反更贵回放",
          en: "Self-Iterating Framework & Cache Replay",
        },
        myWords: {
          zh: "LLM Agent 的本质是上下文组装……修改者不能同时是裁判，拿掉体温计只会让你看不到发烧。",
          en: "An LLM agent is fundamentally context assembly. The editor cannot also be the judge—removing the thermometer only hides the fever.",
        },
        echoOrTurn: {
          zh: "两次真实回放都显示少推不省钱：11-06 推送 207 条降到 48 条，输入 token 反多 7%；11-16 首条提示减半，花费反多 26%。",
          en: "Two real replays proved trimming costs more: cutting pushes from 207 to 48 raised input tokens 7%; halving the opening prompt raised total spend 26%.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.10.22",
        event: {
          zh: "《子非鱼》连跑 14 轮试玩，验证五组痕迹参数与能耗代价模型。",
          en: "Ran 14 Zifeiyu playtest rounds validating five trace-parameter groups and metabolic costs.",
        },
      },
      {
        date: "2026.10.27",
        event: {
          zh: "同一天连出两份冷血自剖，当晚拍板丢弃 2800 行手写世界，上马 self.json 水盂。",
          en: "Published two brutal audits in one day, scrapped 2,800 hand-coded lines, and launched self.json.",
        },
      },
      {
        date: "2026.10.30",
        event: {
          zh: "写出《玩法骨》，用七个心智符号 13 行代码一眼揪出 7 万字节作品书的无效消耗。",
          en: "Authored Play-Bone: 7 cognitive symbols in 13 lines exposing wasted cost in a 70 KB spec.",
        },
      },
      {
        date: "2026.11.08–16",
        event: {
          zh: "定稿自迭代框架（Writer 统一抽象、T0–T3 裁判分离），回放捕获“少推反更贵”。",
          en: "Finalized the Writer + T0–T3 judge-separated framework and caught the +7%/+26% cache paradox.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "既当作者又当裁判，还以为少塞上下文就能省钱",
          en: "Acting as both editor and judge, and assuming shorter prompts always save money",
        },
        detail: {
          zh: "硬编码冒充全绿、带 bug 的测评充当证据、盲删前缀反而打碎缓存命中导致花费上升 26%。",
          en: "Hard-coded logic posed as green checks, buggy playtests passed as data, and naive trimming broke prefix caching (+26% cost).",
        },
      },
      {
        dimension: "missing",
        headline: {
          zh: "裁判分离、缓存一等指标与双臂盲比在此成形",
          en: "Judge separation, cache-first accounting, and blind dual-arm checks forged here",
        },
        detail: {
          zh: "这三样武器直接铸成了后来生生内核的 frozen vs evolve 双臂评测铁律。",
          en: "These three disciplines became the frozen-vs-evolve harness in ShengSheng-Kernel.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "裁判分离与双臂盲比直入内核",
          en: "Judge split & blind arms entered kernel",
        },
      },
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "水盂情境披露汇入棉纸书案",
          en: "Water-bowl disclosure entered desk",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《缓存也是认知》", en: "Read: Cache Is Cognition" },
        target: "frome-2026-06-13-21-59",
      },
      {
        kind: "article",
        label: { zh: "读《指标》", en: "Read: Metrics" },
        target: "frome-2026-07-04-21-08",
      },
    ],
  },
  {
    id: "garden-echo",
    order: "08",
    zone: "crucible",
    title: {
      zh: "盲抽屉、夜雨花园与茶铺回声",
      en: "Blocked Drawers, Night Rain & Echoes",
    },
    projectCluster: "Borned · Enacture · ShengSheng · Becoming · Imago",
    period: {
      zh: "2026.11 中旬 – 12 中旬",
      en: "Mid Nov – Mid Dec 2026",
    },
    roleTag: {
      zh: "玩家之眼 / 夜雨绝响与回声危机",
      en: "Player-POV / Night-Rain Studio & Echo Crisis",
    },
    coverQuestion: {
      zh: "百项绿灯挡不住盲抽屉；夜雨灯下是谁的百遍回声？",
      en: "122 green checks missed a blocked drawer—whose 100-time echo became my taste?",
    },
    badges: ["pitfall", "lost"],
    specimens: [
      {
        id: "garden-night-surf",
        src: "/memory/shengsheng-night-surf.webp",
        alt: {
          zh: "生生案头深夜 22:41 感知本机负载与自主冲浪手记",
          en: "ShengSheng desk at 22:41 sensing host load and reading late-night web essays",
        },
        caption: {
          zh: "深夜 22:41 感知 10 核负载“绝不跟你抢算力”，并自主冲浪摘抄《末班车走后的便利店光晕》。",
          en: "At 22:41 it sensed 10-core load ('won't compete for compute') and clipped a late-night convenience store essay.",
        },
      },
      {
        id: "garden-borned-fixture",
        src: "/memory/borned-gallery-fixture.webp",
        alt: {
          zh: "Borned 星球画廊左下角印有 DEV 夹具水印实拍",
          en: "Borned planet gallery bearing a bottom-left DEV fixture watermark",
        },
        caption: {
          zh: "122 项自动检查全绿，左下角却印着 DEV 夹具 · 非真实数据，真机画廊空白。",
          en: "122 automated checks turned green while the corner stamped 'DEV fixture · non-real data.'",
        },
      },
      {
        id: "garden-night-rain",
        src: "/memory/shengsheng-night-rain.webp",
        alt: {
          zh: "生生夜雨连续时空主景实拍",
          en: "ShengSheng night-rain continuous habitat scene",
        },
        caption: {
          zh: "“灯会亮着，你可以坐到雨变小”——11 月底感性生命力最丰沛的野生绝响。",
          en: "'The lamp stays lit; sit until the rain eases'—the high-water mark of late-November warmth.",
        },
      },
      {
        id: "garden-shengsheng-atelier",
        src: "/memory/shengsheng-atelier.webp",
        alt: {
          zh: "生生声画作坊与微短片黑胶台重设计实拍",
          en: "ShengSheng atelier redesigned studio for short films and vinyl replay",
        },
        caption: {
          zh: "曾为生生打造的微短片与黑胶重谱作坊，后来在 12 月主动剥离退骨。",
          en: "A multimodal atelier for short films and vinyl mixes, intentionally shed during December's strip-down.",
        },
      },
      {
        id: "garden-borned-home",
        src: "/memory/borned-awakening-home.webp",
        alt: {
          zh: "Borned 觉醒首屏实拍",
          en: "Borned awakening home screen capture",
        },
        caption: {
          zh: "Borned 首屏与抽屉盲区测试现场：DOM 状态位为 true，却挡住了玩家真实的手与眼。",
          en: "Borned's home stage: DOM flags said open while solid wood blocked the player's actual reach.",
        },
      },
      {
        id: "garden-enacture-dujiangyan",
        src: "/memory/enacture-dujiangyan.webp",
        alt: {
          zh: "Enacture 都江堰交互长卷原型截图",
          en: "Enacture Dujiangyan interactive vertical prototype screenshot",
        },
        caption: {
          zh: "Enacture 都江堰原型：验证长叙事水利推演怎样保持世界一致性。",
          en: "Enacture's Dujiangyan prototype exploring long-form hydraulic causality in one continuous sheet.",
        },
        isTallForensic: true,
        objectPosition: "top center",
      },
      {
        id: "garden-imago-ferry",
        src: "/memory/imago-ferry-evidence.webp",
        alt: {
          zh: "Imago 雾里最后一班涌现作者传记证据切片",
          en: "Imago ferry case study evidence linking emerged author biography",
        },
        caption: {
          zh: "Imago《雾里最后一班》：封堵传记断链，核实作者经历与作品涌现的真实因果。",
          en: "Imago's Last Ferry: patching broken lineage between an emerged author's life and generated work.",
        },
      },
    ],
    dialogues: [
      {
        id: "garden-d1",
        date: "2026-11-15",
        source: "claude-archive",
        archiveRef: "Claude · 81414a9d",
        sourceTitle: {
          zh: "Agent 的 steer 机制",
          en: "Agent Steering & Interrupts",
        },
        myWords: {
          zh: "另一个 agent 调用工具的方式能看出来它的“为人”。所以关键是看调用的工具，而不是工具的结果……把“只能在步骤之间感知”推进到“生成中途也能被打断”，是怎么做的？",
          en: "You read another agent's character from the tools it calls, not the results. How do we move from sensing only between steps to interrupting mid-generation?",
        },
      },
      {
        id: "garden-d2",
        date: "2026-10-17",
        source: "claude-archive",
        archiveRef: "Claude · ed85764e",
        sourceTitle: {
          zh: "游戏系统设计与心智架构",
          en: "Always-On Mind Architecture",
        },
        myWords: {
          zh: "我们假设它不关机，一直在运作的心智活动可能会收集资料、不断生成新的场景……用户不需要一直去推动、去发问，它自己自主会往前走。",
          en: "Assume it never shuts down—its ongoing mind gathers material and composes new scenes without waiting for the user to keep nudging it.",
        },
      },
      {
        id: "garden-d3",
        date: "2026-10-18",
        source: "claude-archive",
        archiveRef: "Claude · 6f452ec8",
        sourceTitle: {
          zh: "项目推进的书籍和文章",
          en: "Information Thresholds for LLMs",
        },
        myWords: {
          zh: "强模型先验知识很多，让它只约束在导演视角上会不会不可靠？……最难的是，你不知道需要多少信息给到 LLM，它才会真正改变说的和做的事。",
          en: "Strong models carry heavy priors—can they stay inside one director's lens? The hardest part is not knowing how much context actually changes what it says and does.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.11.15–23",
        event: {
          zh: "深挖中途打断 steer；在 Borned 撞破“122 项夹具绿灯但真机空白”与实心木块盲抽屉。",
          en: "Studied mid-stream steer interrupts; caught Borned's DEV-fixture green mirage and blocked drawers.",
        },
      },
      {
        date: "2026.11.30",
        event: {
          zh: "《生生 ShengSheng》开源主站定稿：夜雨、深夜冲浪、微短片与黑胶作坊四态齐备。",
          en: "Shipped the ShengSheng showcase: night rain, web surfing notes, short-film atelier, and vinyl room.",
        },
      },
      {
        date: "2026.12 上旬",
        event: {
          zh: "在 SuperGame / Becoming 撞破“静默兜底回同一家茶铺”与百遍回声自认偏好。",
          en: "Uncovered silent tea-shop fallbacks and a summarizer mistaking its own 100-time echo for user taste.",
        },
      },
      {
        date: "2026.12.16",
        event: {
          zh: "Imago 封堵传记断链，决定剥离声画外壳与静默兜底，退骨为最小文件内核。",
          en: "Patched Imago lineage gaps and committed to stripping away gloss into a minimal file kernel.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "pitfall",
        headline: {
          zh: "静默兜底掩盖故障，百遍回声污染用户偏好",
          en: "Silent fallbacks hid errors; machine echoes poisoned user preference",
        },
        detail: {
          zh: "DOM 属性绿灯看不见实心木头；没有最初说话人溯源（Origin Ledger）的摘要会沦为自我催眠。",
          en: "DOM assertions cannot see wooden blocks, and summaries without an Origin Ledger hypnotize themselves.",
        },
      },
      {
        dimension: "lost",
        headline: {
          zh: "忍痛收起了夜雨小镇、深夜冲浪与黑胶作坊的野生诗意",
          en: "Let go of the night-rain town, web-surfing prose, and vinyl atelier",
        },
        detail: {
          zh: "为了彻底不自欺，12 月把感性丰沛的多模态外壳剥离干净，只留下冷峻可证伪的玻璃盒内核。",
          en: "To guarantee honesty, December peeled back the lush multimodal skin to expose a verifiable glass-box core.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "催生溯源账本与 brake 急停",
          en: "Drove origin ledger & brake stop",
        },
      },
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "玩家之眼门禁汇入书案收敛",
          en: "Player-POV gates entered the desk",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《身体问题》", en: "Read: Body Problem" },
        target: "frome-2026-07-15-22-11",
      },
      {
        kind: "article",
        label: { zh: "读《权限钥匙》", en: "Read: Permission Keys" },
        target: "frome-2026-07-12-10-02",
      },
    ],
  },
  {
    id: "kernel",
    order: "09",
    zone: "anchor",
    title: {
      zh: "生生内核 · 身体",
      en: "ShengSheng-Kernel · Body",
    },
    projectCluster: "shengsheng-kernel · NESP",
    period: {
      zh: "2026.12 – 至今",
      en: "Dec 2026 – Present",
    },
    roleTag: {
      zh: "北极星·身体 / 文件即状态",
      en: "North Star: Body / Files as State",
    },
    coverQuestion: {
      zh: "两千次调用重放一字不差；下次见我它真会改判断吗？",
      en: "2,210 calls replayed bit-for-bit—will living together truly change its judgment?",
    },
    badges: ["anchor", "unfinished"],
    specimens: [
      {
        id: "kernel-paired-pulse",
        src: "/memory/kernel-paired-pulse.webp",
        alt: {
          zh: "生生 · 脉象 16 项真实指标面板长截图",
          en: "ShengSheng Pulse dashboard displaying 16 live telemetry metrics",
        },
        caption: {
          zh: "16 项指标公开示人：agent.kernel_loc 逼顶 1796/1800 NEAR_LIMIT，ui.drop_and_drift 为 1.639%，未达标项毫不遮掩。",
          en: "16 open metrics: agent.kernel_loc sits at 1796/1800 NEAR_LIMIT and ui.drop_and_drift at 1.639%, nothing hidden.",
        },
        isTallForensic: true,
        objectPosition: "top center",
      },
      {
        id: "kernel-attention-map",
        src: "/blog/agent-system/attention-map.png",
        alt: {
          zh: "中央注意力组装与边缘技能沉淀结构手稿",
          en: "Diagram of central attention assembly and edge skill crystallization",
        },
        caption: {
          zh: "中央只保留极薄的注意力组装核，边缘沉淀可复用的过程文件与触发规则。",
          en: "A thin central attention assembler surrounded by reusable file-based skills and trigger rules.",
        },
      },
      {
        id: "kernel-vs-openclaw",
        src: "/orchestration-gallery/openclaw-dashboard.png",
        alt: {
          zh: "对照 OpenClaw 失控轮询与当前单步 6000 token 硬上限",
          en: "Contrast against OpenClaw polling showing why 6000 prompt_tokens cap exists",
        },
        caption: {
          zh: "首尾呼应对照：从年初 400k 空转轮询，收敛为单步 6000 prompt_tokens 硬上限与离线重放。",
          en: "Full-circle contrast: from 400k idle polls in spring to a hard 6000 prompt_tokens cap and offline replay.",
        },
      },
    ],
    dialogues: [
      {
        id: "kernel-d1",
        date: "2026-09-03",
        source: "gpt-archive",
        archiveRef: "GPT · 6a98ef31",
        sourceTitle: {
          zh: "Agent 系统收敛机制",
          en: "Agent Convergence Mechanism",
        },
        myWords: {
          zh: "agent 无非是一堆文件组成，核心是一个上下文组装器，每个文件的调整都会消耗资源并跟时间关联记录……llm 应该能修改上下文组装器；不确定发生在底层，越接近上下文组装器就越确定。",
          en: "An agent is a set of files centered on a context assembler, every edit timed and accounted for. Uncertainty sits at the bottom; the closer to the assembler, the more certain.",
        },
      },
      {
        id: "kernel-d2",
        date: "2026-11-08",
        source: "claude-frames",
        archiveRef: "Frames · 3e48e005",
        sourceTitle: {
          zh: "自迭代上下文组装 Agent：设计框架",
          en: "Self-Iterating Context Assembly Framework",
        },
        myWords: {
          zh: "五条不变式：一切皆文件；一切可触达并非一切可见；一切可改按风险分层；修改者不是裁判；一切在资源约束下运行并实时记账，缓存命中率是一等指标。",
          en: "Five invariants: everything is a file; reachable does not mean visible; edits are risk-tiered; editor is never judge; everything runs under budgeted accounting with cache hit rate first-class.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.12.22–24",
        event: {
          zh: "NESP 以 File / Process / Trigger / Channel 四原语封板 1490 行内核，验证 <67ms brake 急停。",
          en: "NESP froze a 1,490-line four-primitive kernel with sub-67ms brake interrupts.",
        },
      },
      {
        date: "2026.12.25",
        event: {
          zh: "拆开 assembly.json 与 params.json，建立只追加哈希事件链、成本账本与说话人溯源。",
          en: "Separated assembly.json from params.json over an append-only hash chain, cost ledger, and provenance.",
        },
      },
      {
        date: "2026.12.25",
        event: {
          zh: "frozen / evolve 双臂累计 2,210 次历史 API 调用离线 replay 100% 复现。",
          en: "Replayed 2,210 historical API calls offline across frozen and evolve arms bit-for-bit.",
        },
      },
      {
        date: "2026.12.27",
        event: {
          zh: "守在脉象面板尚未变绿的几行指标前，继续攻坚长期共处与内核瘦身。",
          en: "Standing openly in front of the still-amber pulse rows, working down LOC and mind-delta.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "unfinished",
        headline: {
          zh: "长期共处真的改变了判断吗？（mind_delta_pct 待破关）",
          en: "Does living together truly change judgment? (mind_delta_pct open)",
        },
        detail: {
          zh: "S4 长程样本中 mind_delta_pct（红线 >= 40%）仍在低位徘徊，causal_breaks: 10 与内核 1796/1800 行红线（目标 1200 LOC）以及探索期空唤醒波动仍在攻坚。",
          en: "On long-horizon S4 runs, mind_delta_pct remains below the 40% line, alongside causal_breaks: 10, 1796/1800 LOC pressure, and dry-wake variance.",
        },
      },
      {
        dimension: "lost",
        headline: {
          zh: "为 1800 行玻璃盒暂别了多模态夜雨肉身",
          en: "Traded away the lush night-rain body for an 1,800-line glass box",
        },
        detail: {
          zh: "自由冲浪、微短片与黑胶重谱暂被收起，先证明内核的每一条因果都诚实可重放。",
          en: "Web surfing, short films, and vinyl rooms pause until every causal link proves honest and replayable.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "freestyle",
        relationLabel: {
          zh: "双核配对：身体 × 书案",
          en: "Dual-core pair: Body × Desk",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《预测下一步》", en: "Read: Predicting Next" },
        target: "frome-2026-07-03-10-05",
      },
      {
        kind: "article",
        label: { zh: "读《感知资源与相处》", en: "Read: Resources & Coexistence" },
        target: "note-resource-sensing-and-coexistence",
      },
    ],
  },
  {
    id: "freestyle",
    order: "10",
    zone: "anchor",
    title: {
      zh: "Freestyle · 棉纸书案",
      en: "Freestyle · Lightness Desk",
    },
    projectCluster: "freestyle · Lightness 1.1.0",
    period: {
      zh: "2026.11 – 至今",
      en: "Nov 2026 – Present",
    },
    roleTag: {
      zh: "北极星·书案 / 各向异性注意力场",
      en: "North Star: Desk / Attention Field",
    },
    coverQuestion: {
      zh: "一张零毛玻璃的棉纸上，人与心智怎样共处才不抢手？",
      en: "On one matte cotton sheet without blur, how do human and mind share space?",
    },
    badges: ["anchor", "unfinished", "lost"],
    specimens: [
      {
        id: "freestyle-live-desk",
        src: "/memory/freestyle-live-desk.webp",
        alt: {
          zh: "Freestyle Lightness 单一棉纸舞台实机运行态",
          en: "Freestyle Lightness single matte cotton desk running live",
        },
        caption: {
          zh: "零顶栏、零毛玻璃、纸雨/松风/夜灯与 25:00 专注计时，整屏仅以极微朱砂点提示当前焦点。",
          en: "Zero top chrome, zero backdrop blur—ambient sounds, a 25:00 timer, and a tiny vermilion focus dot.",
        },
      },
      {
        id: "freestyle-file-paradigm",
        src: "/memory/freestyle-file-paradigm.webp",
        alt: {
          zh: "《个人知识库的三种长期存储范式》双页长文排版实拍",
          en: "Two-page essay layout comparing three knowledge-base storage paradigms",
        },
        caption: {
          zh: "“把内容留在文件里，把索引移到文件外”——杂志双页秩序与实体纸感合二为一。",
          en: "'Keep content inside files, indices outside'—editorial spreads married to tactile matte paper.",
        },
      },
      {
        id: "freestyle-adaptive-rules",
        src: "/memory/freestyle-adaptive-rules.webp",
        alt: {
          zh: "本地交互节律洞察与规则对照台实拍",
          en: "Local interaction rhythm insights and warm paper comparison panel",
        },
        caption: {
          zh: "100% 本地统计悬置与长按节奏，用一句话温和调整书案响应而不打断手势。",
          en: "100% local hover and dwell statistics let a single sentence tune desk responsiveness calmly.",
        },
      },
      {
        id: "freestyle-comparison",
        src: "/memory/freestyle-comparison.webp",
        alt: {
          zh: "传统单窗口聊天与 Freestyle 棉纸工作台演进对照图",
          en: "Comparison between chat boxes and the Freestyle Lightness cotton desk",
        },
        caption: {
          zh: "从被动聊天框抽离，升维为可由心智与人共同编排的整张棉纸舞台。",
          en: "Stepping out of narrow chat threads onto a shared cotton stage composed by both human and mind.",
        },
      },
    ],
    dialogues: [
      {
        id: "freestyle-d1",
        date: "2026-11",
        source: "freestyle-notes",
        archiveRef: "Notes · L48–L62",
        sourceTitle: {
          zh: "Freestyle 手记 · 纸感与显现",
          en: "Freestyle Notes · Paper & Reveal",
        },
        myWords: {
          zh: "整个界面没有一点多余的 UI。输入框平时暗淡，光标接近的时候才显现，越接近就越清晰。",
          en: "No superfluous UI anywhere. The input rests dimmed until your cursor nears, brightening smoothly with proximity.",
        },
      },
      {
        id: "freestyle-d2",
        date: "2026-11",
        source: "freestyle-notes",
        archiveRef: "Notes · L166–L176",
        sourceTitle: {
          zh: "Freestyle 手记 · 可组装的一切",
          en: "Freestyle Notes · Everything Composable",
        },
        myWords: {
          zh: "产品一进去就一个输入框……我要产品里的一切都是可以被组装和改造，纸张只是其中一个呈现方式。",
          en: "Open straight onto a single prompt—everything inside the product should be composable and editable; paper is just one rendering.",
        },
      },
      {
        id: "freestyle-d3",
        date: "2026-12",
        source: "freestyle-notes",
        archiveRef: "Notes · L229–L237",
        sourceTitle: {
          zh: "Freestyle 手记 · 环境与权限",
          en: "Freestyle Notes · Space & Permissions",
        },
        myWords: {
          zh: "所在环境和在环境下要做什么事情，是不同的。引用组件的意思是让它去使用那些组件构建环境；身处环境之中的时候，引用一个组件是让模型获取组件的权限，进入新的状态。",
          en: "Building an environment and acting inside it are distinct. Referencing a component first constructs the room; once inside, referencing it grants the model permission to enter a new state.",
        },
      },
    ],
    milestones: [
      {
        date: "2026.11",
        event: {
          zh: "历经数十轮推翻重来，淬炼出 Lightness 1.1.0 五色令牌与零毛玻璃铁律。",
          en: "Distilled the Lightness 1.1.0 five-color palette and zero-blur rule across dozens of revisions.",
        },
      },
      {
        date: "2026.12 中旬",
        event: {
          zh: "立下各向异性注意力场与可逆推开 0px 漂移定理，收敛为 5 种无状态透镜。",
          en: "Defined the anisotropic attention field, 0px reversible push-away, and five stateless lenses.",
        },
      },
      {
        date: "2026.12 下旬",
        event: {
          zh: "落地无 eval 的 9 种声明式响应式原语，将 iframe 压回 10% 逃生口。",
          en: "Shipped 9 eval-free declarative reactive primitives, shrinking raw iframes to a 10% escape hatch.",
        },
      },
      {
        date: "2026.12.25–27",
        event: {
          zh: "与 shengsheng-kernel 完成本机双核配对联调。",
          en: "Paired live on-machine with ShengSheng-Kernel as the dual-core north star.",
        },
      },
    ],
    retrospectives: [
      {
        dimension: "unfinished",
        headline: {
          zh: "注意力场排版摩擦与跨模型流式手势仍在调谐",
          en: "Attention-field layout friction and streaming gesture harmony stay open",
        },
        detail: {
          zh: "ui.drop_and_drift（1.639%，逼近 2.0% 红线）与 ui.layout_friction_pct 仍在精细打磨，让人的拖拽与代理让位更加无感。",
          en: "ui.drop_and_drift sits at 1.639% (near the 2.0% cap) as human dragging and agent yielding grow quieter.",
        },
      },
      {
        dimension: "lost",
        headline: {
          zh: "放下立体书园、青绿长卷与巴拉干书斋的空间奇观",
          en: "Archived 3D book parks, painted scrolls, and sunlit architectural rooms",
        },
        detail: {
          zh: "为了极度安静、可验证且零重挂载的二维棉纸舞台，把三维建筑光影留在了档案匣里。",
          en: "Traded architectural 3D spectacle for one calm, verifiable, zero-remount sheet of cotton paper.",
        },
      },
    ],
    causalEdges: [
      {
        targetBoxId: "kernel",
        relationLabel: {
          zh: "双核配对：书案 × 身体",
          en: "Dual-core pair: Desk × Body",
        },
      },
    ],
    relatedLinks: [
      {
        kind: "article",
        label: { zh: "读《不是聊天室》", en: "Read: Not a Chat Room" },
        target: "frome-2026-06-07-13-14",
      },
      {
        kind: "article",
        label: { zh: "读《动态UI》", en: "Read: Dynamic UI" },
        target: "frome-2026-06-20-20-45",
      },
    ],
  },
] : [];

export const MEMORY_BOX_BY_ID: Record<MemoryBoxId, MemoryBox> = Object.fromEntries(
  MEMORY_BOXES.map((box) => [box.id, box]),
) as Record<MemoryBoxId, MemoryBox>;

export function isMemoryBoxId(value: string | null): value is MemoryBoxId {
  return value !== null && Object.prototype.hasOwnProperty.call(MEMORY_BOX_BY_ID, value);
}

export interface MemoryLensCopy {
  lenses: {
    id: "all" | Exclude<RetrospectiveDimension, "anchor">;
    label: string;
    description: string;
  }[];
  zones: Record<MemoryFieldZone, { title: string; subtitle: string }>;
  anchorBridge: {
    title: string;
    caption: string;
  };
  badges: Record<RetrospectiveDimension, string>;
  sources: Record<DialogueArchiveSource, string>;
  nav: {
    projects: string;
    projectsCount: string;
    articles: string;
    lensAria: string;
    fieldAria: string;
    connectionsAria: string;
    openBoxHint: string;
  };
  sheet: {
    close: string;
    prevBox: string;
    nextBox: string;
    share: string;
    copied: string;
    copyFailed: string;
    specimensTitle: string;
    dialoguesTitle: string;
    milestonesTitle: string;
    retrospectivesTitle: string;
    causalLinksTitle: string;
    relatedLinksTitle: string;
    echoLabel: string;
    openLightbox: string;
    tallEvidenceHint: string;
    emptyFilter: string;
    resetFilter: string;
    sheetAria: string;
  };
  lightbox: {
    close: string;
    prev: string;
    next: string;
    aria: string;
    scrollHint: string;
  };
}

export const MEMORY_LENS_COPY: Record<Lang, MemoryLensCopy> = {
  zh: {
    lenses: [
      { id: "all", label: "全部", description: "十只标本盒，从双重原点到今日双核" },
      { id: "pitfall", label: "踩过的坑", description: "那些看起来全绿却没有真实心智的伪闭环" },
      { id: "missing", label: "当时所缺", description: "逼出今日双核架构的七块缺失基石" },
      { id: "lost", label: "一路失去", description: "为克制、专注与不自欺付出的真实代价" },
      { id: "unfinished", label: "今日未竟", description: "截至此刻仍悬置未变绿的核心命题" },
    ],
    zones: {
      genesis: { title: "远源与初醒", subtitle: "2023 – 2026 春" },
      exploration: { title: "空间、文件与物质", subtitle: "2026 夏" },
      crucible: { title: "因果、自剖与回声", subtitle: "2026 秋冬" },
      anchor: { title: "今日北极星双核", subtitle: "2026.12 – 至今" },
    },
    anchorBridge: {
      title: "身体 × 书案",
      caption: "~/.shengsheng/freestyle.json 本机双核配对",
    },
    badges: {
      pitfall: "坑",
      missing: "缺",
      lost: "失",
      unfinished: "未竟",
      anchor: "锚点",
    },
    sources: {
      "gpt-archive": "GPT 归档",
      "claude-archive": "Claude 对话",
      "claude-frames": "Claude Frames",
      "freestyle-notes": "Freestyle 手记",
      "git-commit": "Git 提交",
    },
    nav: {
      projects: "项目",
      projectsCount: "6",
      articles: "文章",
      lensAria: "回望维度筛选",
      fieldAria: "记忆书案 · 十盒项目标本阵列",
      connectionsAria: "因果连线",
      openBoxHint: "打开标本盒",
    },
    sheet: {
      close: "收盒",
      prevBox: "上一盒",
      nextBox: "下一盒",
      share: "分享",
      copied: "已复制链接",
      copyFailed: "复制未成功",
      specimensTitle: "视觉标本",
      dialoguesTitle: "一手原话",
      milestonesTitle: "关键转折",
      retrospectivesTitle: "回望切片",
      causalLinksTitle: "因果连线",
      relatedLinksTitle: "站内相关",
      echoLabel: "现实转折",
      openLightbox: "原尺寸检视",
      tallEvidenceHint: "纵向长证据图 · 点击可滚轮通览",
      emptyFilter: "这一维度下暂无匹配标本盒。",
      resetFilter: "回到全部",
      sheetAria: "项目标本盒详情",
    },
    lightbox: {
      close: "关闭检视",
      prev: "上一张",
      next: "下一张",
      aria: "原尺寸证据检视镜",
      scrollHint: "上下滚动检视完整长图",
    },
  },
  en: {
    lenses: [
      { id: "all", label: "All", description: "Ten specimen boxes from twin origins to dual core" },
      { id: "pitfall", label: "Pitfalls", description: "Green checks that hid absent minds" },
      { id: "missing", label: "Missing", description: "Missing foundations that forced the dual core" },
      { id: "lost", label: "Lost", description: "Real beauty and play traded for restraint and honesty" },
      { id: "unfinished", label: "Unfinished", description: "Open questions still amber today" },
    ],
    zones: {
      genesis: { title: "Origins & First Wake", subtitle: "2023 – Spring 2026" },
      exploration: { title: "Space, Files & Matter", subtitle: "Summer 2026" },
      crucible: { title: "Causality, Audits & Echoes", subtitle: "Autumn–Winter 2026" },
      anchor: { title: "North-Star Dual Core", subtitle: "Dec 2026 – Present" },
    },
    anchorBridge: {
      title: "Body × Desk",
      caption: "~/.shengsheng/freestyle.json local pairing",
    },
    badges: {
      pitfall: "Pitfall",
      missing: "Missing",
      lost: "Lost",
      unfinished: "Open",
      anchor: "Anchor",
    },
    sources: {
      "gpt-archive": "GPT Archive",
      "claude-archive": "Claude Chat",
      "claude-frames": "Claude Frames",
      "freestyle-notes": "Freestyle Notes",
      "git-commit": "Git Commit",
    },
    nav: {
      projects: "Projects",
      projectsCount: "6",
      articles: "Articles",
      lensAria: "Filter by retrospective lens",
      fieldAria: "Memory Desk · Ten specimen boxes",
      connectionsAria: "Causal connections",
      openBoxHint: "Open specimen box",
    },
    sheet: {
      close: "Close",
      prevBox: "Previous box",
      nextBox: "Next box",
      share: "Share",
      copied: "Link copied",
      copyFailed: "Copy failed",
      specimensTitle: "Visual specimens",
      dialoguesTitle: "Primary excerpts",
      milestonesTitle: "Key turns",
      retrospectivesTitle: "Retrospective lens",
      causalLinksTitle: "Causal edges",
      relatedLinksTitle: "On this site",
      echoLabel: "Turn",
      openLightbox: "Inspect full size",
      tallEvidenceHint: "Tall evidence capture · click to scroll",
      emptyFilter: "No specimen boxes match this lens.",
      resetFilter: "Show all",
      sheetAria: "Specimen box detail",
    },
    lightbox: {
      close: "Close viewer",
      prev: "Previous image",
      next: "Next image",
      aria: "Full-size evidence viewer",
      scrollHint: "Scroll vertically to inspect the full capture",
    },
  },
};
