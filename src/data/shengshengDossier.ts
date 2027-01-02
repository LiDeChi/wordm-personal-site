import type { LocalizedText } from "./causalLandscape";

export interface DossierTocItem {
  id: string;
  index: string;
  label: LocalizedText;
}

export interface CausalLayerItem {
  index: string;
  title: LocalizedText;
  refs: string;
  detail: LocalizedText;
}

export interface CapabilityRow {
  index: string;
  name: LocalizedText;
  kernelGuarantee: LocalizedText;
  mindChoice: LocalizedText;
  firstFailure: LocalizedText;
}

export interface PrincipleGroup {
  id: string;
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: readonly { num: number; text: LocalizedText }[];
}

export interface GuardrailItem {
  index: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface StateBoundaryRow {
  domain: LocalizedText;
  writer: LocalizedText;
  isolation: LocalizedText;
}

export interface ScenarioCard {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  flow: LocalizedText;
  failure: LocalizedText;
  control: LocalizedText;
}

export interface RepoRole {
  name: string;
  role: LocalizedText;
  detail: LocalizedText;
}

export interface InsightBlock {
  title: LocalizedText;
  body: LocalizedText;
  quote?: LocalizedText;
}

export const SHENGSHENG_TOC: readonly DossierTocItem[] = [
  { id: "ss-essence", index: "01", label: { zh: "本质与三层因果", en: "Essence & Loop" } },
  { id: "ss-mind", index: "02", label: { zh: "总心智与七项能力", en: "Mind & 7 Capabilities" } },
  { id: "ss-perception", index: "03", label: { zh: "经历、感知与驱动力", en: "Experience & Sensing" } },
  { id: "ss-freestyle", index: "04", label: { zh: "信号端与双模态", en: "Surfaces & Control" } },
  { id: "ss-authors", index: "05", label: { zh: "异质作者与创作管线", en: "Authors & Pipeline" } },
  { id: "ss-scenarios", index: "06", label: { zh: "必通场景与状态隔离", en: "Scenarios & State" } },
  { id: "ss-charter", index: "07", label: { zh: "44 条原则与四护栏", en: "44 Principles" } },
  { id: "ss-reality", index: "08", label: { zh: "标本、进展与证伪", en: "Evidence & Audit" } },
];

export const SHENGSHENG_MANIFESTO = {
  lead: {
    zh: "一个生生长期与一个具体的人交互，理解这个人与其所处世界的关系，管理并维护双方共处的环境，并在合适时机培养多位异质作者、组织作品——作品是人参与这个世界的一种方式，而不是唯一方式。",
    en: "One ShengSheng lives alongside one specific person over time—understanding how that person and their world shape each other, maintaining their shared environment, and cultivating heterogeneous authors whose works become one way (not the only way) to participate in that world.",
  },
  charterQuote: {
    zh: "本质来说，我要创造一个数字生命，它管理用户与它交互的环境，并朝着与人共生、促进人的发展的方向进步。",
    en: "At root, I want to create a digital life that manages the environment in which a person interacts with it—evolving toward symbiosis and genuine human growth.",
  },
  kernelMotto: {
    zh: "我们开发生生赖以成长的内核，生生开发它自己。",
    en: "We build the kernel that lets ShengSheng grow; ShengSheng builds itself.",
  },
  causalLayers: [
    {
      index: "I",
      title: { zh: "自反式内部身体", en: "Reflexive Internal Body" },
      refs: "#3–26, #28, #41",
      detail: {
        zh: "以本地文件系统作为心智的内部身体：上下文组装规则、文件依赖血缘、读写资源成本与唤醒节律全部外化为可读、可审计、可按地址指针调度的状态；闲时「做梦」清理经验证无用的信号通道。",
        en: "The local filesystem is its internal body: context-assembly rules, file lineage, read/write resource costs, and wake rhythms stay readable, auditable, and pointer-addressable, while idle dreaming prunes useless channels.",
      },
    },
    {
      index: "II",
      title: { zh: "发育式类人感知合成", en: "Developmental Perceptual Synthesis" },
      refs: "#27, #29, #34, #36–37",
      detail: {
        zh: "大模型出厂只有语言先验，没有真实世界感官。依托自反内核，心智自己编写计算感知与监控代码，把空间、物理、光标语义与视听变化转成内部信号，再用人类交互轨迹持续校准（Alignment）。",
        en: "An LLM starts with language priors alone. On top of its reflexive kernel, it writes computational perception code translating geometry, physics, cursor semantics, and media into internal signals calibrated against live human interaction.",
      },
    },
    {
      index: "III",
      title: { zh: "环境托管与认知拓展作品", en: "Environment Stewardship & Works" },
      refs: "#1–2, #30–33, #35, #38–40, #42–44",
      detail: {
        zh: "屏幕界面与未来物理硬件在控制论上完全同构。心智（及其派生的异质作者）调用校准后的感知能力，持续构建并调整人所处的环境与沉浸式作品，让人在交互中看见原本触及不到的关系。",
        en: "Screen surfaces and future physical hardware are cybernetically isomorphic. The mind and its projected authors use calibrated perception to build interactive environments and works that expand how a person sees reality.",
      },
    },
  ] as readonly CausalLayerItem[],
  essencePoints: [
    {
      title: { zh: "「没有孤立的人，只有人与环境之间的持续交互」", en: "“There is no isolated person—only continuous interaction with an environment.”" },
      body: {
        zh: "理解一个人，不是做一份问卷或贴几个兴趣标签，而是看他如何改变身边的事物，以及这些事物反过来怎样改变他。即使作者离开、作品结束，或者很久没有新作品，人与生生的关系依然在日常书案里延续。",
        en: "Understanding a person is not tagging a profile—it is observing how they alter their environment and how that environment alters them. Even without an active work or author, the relationship endures on the daily desk.",
      },
    },
    {
      title: { zh: "削弱神性而非能力：懂自己，而不是统计意义上「服务用户」", en: "Stripping false godhood: understanding oneself, not statistically serving averages" },
      body: {
        zh: "大厂视角的持续学习是让模型在平均指标上更顺手地服务用户；从具体个人的视角看，真正珍贵的是陪自己渐渐更懂自己。给机器加入它自己的经历与有限边界，不会削弱它的能力，只会削弱它高高在上的神性。",
        en: "Industrial continual learning optimizes statistical helpfulness across averages; for a specific person, what matters is gradually understanding oneself. Giving a machine lived experience and boundaries strips away false godhood without weakening capability.",
      },
    },
    {
      title: { zh: "每天面对的四个决定", en: "Four daily decisions" },
      body: {
        zh: "1) 这个人最近在做什么、哪些对象与他有关（严格区分他说过的、获准观察到的、以及生生自己的猜想，随时可撤回）；2) 此刻值得做什么——聊一句、提问题、安静等待、改纸面、给可操纵模型，还是组织作品；3) 若值得创作，选已有作者、培养新作者还是自己承担；4) 经历之后如何更新关系理解与共同世界，并能追因回溯。",
        en: "1) What matters to this person right now—separating stated words, permitted observations, and hypotheses; 2) What fits this moment—speaking, asking, waiting quietly, reshaping the desk, offering a manipulable model, or commissioning works; 3) Which author(s) to engage or cultivate; 4) How to update shared world state and relationship memory with full traceability.",
      },
    },
  ] as readonly InsightBlock[],
};

export const MIND_SECTION = {
  summary: {
    zh: "生生的核心是一个能操作并改写自身上下文组装逻辑的 LLM 总心智——不仅决定往上下文里填什么，更决定如何组装、何时发送、怎么调度唤醒。在信号与总心智之间，是一层受翁家翌（Jiayi Weng）Heuristic Learning 启发的启发式规则部件，由历史轨迹反复调试演化；需要自然语言处再嵌入快而文笔好的前台模型（受规则协调，也可由心智直控），同时系统内的信号总能以某种路径抵达总心智。",
    en: "At the core is a master LLM that controls not only what enters its context, but how context is assembled, timed, and woken. Between raw signals and the master mind sits a Heuristic Learning rule layer (inspired by Jiayi Weng) tuned from past trajectories; fast, eloquent models handle live dialogue under rule or direct mind control while internal signals always remain reachable.",
  },
  continuityExample: {
    title: { zh: "局部调控与跨轮连续性示例（为什么不靠写满总结也不靠删历史）", en: "Attention control & cross-turn continuity example" },
    body: {
      zh: "假设创作中高频玩家操作 A 不断打断作品试验 B。生生决定先屏蔽普通 A 一轮、只保留重要变化。内核不强制写长篇反思报告，而是在可编辑脚本之外保底留出最小连续记录：即便新脚本删掉了历史展示，下一轮生生仍能看见上次的简短理由、依据事件与实际操作回执——区分「已屏蔽」「未采到」「读取失败」与「强信号闯入」。",
      en: "Suppose rapid input A interrupts experiment B. The mind filters ordinary A for one cycle while keeping major anomalies. Even if a rewritten script trims history, the kernel preserves a minimal continuity record linking rationale, evidence, and actual execution receipts—distinguishing active filtering from missing data or read failure.",
    },
    snippet: {
      zh: "S.D.1835  我发现 A 反复打断 B，先屏蔽普通 A 一轮。\n依据 E.1833  操作 S.W.1836、S.T.1837\n写入成功，本次已启用该版本；定时器已登记，本次由用户消息唤醒；效果待观察。",
      en: "S.D.1835  Input A keeps interrupting B; filtering routine A for one cycle.\nEvidence E.1833  Actions S.W.1836, S.T.1837\nWrite committed and active; timer registered; woken by user message; effect pending.",
    },
  },
  capabilities: [
    {
      index: "01",
      name: { zh: "自身与环境可发现", en: "Self & Environment Discovery" },
      kernelGuarantee: {
        zh: "列出授权对象、格式、权限、版本、来源与可用工具，区分运行副本与模板",
        en: "Lists authorized objects, schemas, permissions, versions, sources, and tools",
      },
      mindChoice: {
        zh: "沿目录自主研究自身代码、信号、容器与资源限制",
        en: "Explores its own code, signals, containers, and resource budgets",
      },
      firstFailure: {
        zh: "只能读硬编码路径时，永远发现不了新接入的来源",
        en: "Hardcoded paths blind the mind to newly connected sources",
      },
    },
    {
      index: "02",
      name: { zh: "决策连续性", en: "Decision Continuity" },
      kernelGuarantee: {
        zh: "绑定决定理由、操作、执行状态（请求/成功/失败/未知）与延迟回执",
        en: "Binds rationale to actions, execution status, versions, and delayed receipts",
      },
      mindChoice: {
        zh: "留下目的与未决疑问，按需读细节，依据新证据修改或推翻旧决定",
        en: "Records intent and open questions, inspecting details or reversing past calls",
      },
      firstFailure: {
        zh: "只记操作次数不带理由，下一轮看不懂自己为何改动",
        en: "Counting actions without rationale breaks causal continuity next turn",
      },
    },
    {
      index: "03",
      name: { zh: "多层信号处理", en: "Layered Signal Processing" },
      kernelGuarantee: {
        zh: "持久记录、独立读取游标、来源引用与沙箱隔离执行",
        en: "Persistent logs, isolated read cursors, provenance, and sandboxed runs",
      },
      mindChoice: {
        zh: "编写去重、合并、异常警觉与按需唤醒的过滤程序（启发式规则）",
        en: "Writes deduplication, aggregation, anomaly, and wake rules",
      },
      firstFailure: {
        zh: "多程序争抢同一读取位置会悄无声息丢失事件",
        en: "Shared read cursors silently drop signals across concurrent monitors",
      },
    },
    {
      index: "04",
      name: { zh: "持续运行与调度", en: "Continuous Run & Scheduling" },
      kernelGuarantee: {
        zh: "宿主进程常驻，管理定时、取消、抢占、投递与资源硬上限",
        en: "Resident host process managing timers, preemption, delivery, and hard caps",
      },
      mindChoice: {
        zh: "像肾上腺素一样动态调节 tick 密度，自定专注、延迟与休眠节奏",
        en: "Adjusts tick density dynamically like adrenaline—focusing, deferring, idling",
      },
      firstFailure: {
        zh: "未唤醒期空跑大模型消耗上下文，或在检查间隙漏掉新信号",
        en: "Polling the LLM while idle or dropping signals between check and sleep",
      },
    },
    {
      index: "05",
      name: { zh: "自主容器", en: "Autonomous Containers" },
      kernelGuarantee: {
        zh: "在授权空间提供发现、读写、追加、限额与崩溃恢复",
        en: "Authorized read/append/write storage with quotas and recovery",
      },
      mindChoice: {
        zh: "自定字段、索引、保存期、压缩摘要与遗忘策略",
        en: "Designs its own schemas, indexes, retention, compression, and forgetting",
      },
      firstFailure: {
        zh: "只给内核写死的固定表，心智无法长出新的记忆组织方式",
        en: "Rigid kernel-only tables block emergent ways of organizing memory",
      },
    },
    {
      index: "06",
      name: { zh: "字典与渐进追溯", en: "Dictionary & Progressive Disclosure" },
      kernelGuarantee: {
        zh: "稳定事件标识（H 人 / E 环境 / S 自身）、身体作用域与版本校验",
        en: "Stable IDs (Human / Environment / Self), body scope, and versioned lookup",
      },
      mindChoice: {
        zh: "自定分类、按地址指针按需拉取明细，逐层按图索骥",
        en: "Defines categories and dereferences details by pointer only when needed",
      },
      firstFailure: {
        zh: "全量塞入上下文撑爆预算，或编号复用导致指错历史事件",
        en: "Dumping everything explodes tokens; reusing IDs corrupts causal pointers",
      },
    },
    {
      index: "07",
      name: { zh: "程序演化与解耦", en: "Program Evolution & Decoupling" },
      kernelGuarantee: {
        zh: "约定入口安装运行、计量开销、隔离沙箱与只读回滚看门狗",
        en: "Controlled plugin entrypoints, metering, sandboxing, and read-only rollback",
      },
      mindChoice: {
        zh: "调用子代理改写组装逻辑与感知程序，并将机制结构与数值参数解耦",
        en: "Spawns sub-agents to evolve logic while decoupling structure from parameters",
      },
      firstFailure: {
        zh: "能写文件却无法注册生效，或一次改坏组装脚本后彻底再也醒不来",
        en: "Writing code that never hooks in—or bricking the wake loop on a bad edit",
      },
    },
  ] as readonly CapabilityRow[],
};

export const PERCEPTION_BLOCKS: readonly InsightBlock[] = [
  {
    title: { zh: "经历来自系统运作，而非 LLM 的训练数据", en: "Experience comes from live runs, not LLM pretraining" },
    body: {
      zh: "训练数据只告诉它人类世界曾发生过什么，不是它自己的经历。机器必须行动才能有经历——它的行动就是构建数字环境，反馈就是人的交互；加上联网与未来硬件接入，它是真实世界的一分子。在 Freestyle 这样的信号端上，哪怕界面上一个像船一样的 UI 组件，它出现在那里意味着什么，都由 agent 依据自身运作历程重建，再借人类赋予的符号与语言描述自身——既压缩信息，又大致对齐人的认知。",
      en: "Pretraining only describes what happened in the world—never what happened to the agent itself. Experience requires action: building environments, receiving human interaction, browsing the web, and sensing hardware. On Freestyle, even a boat-like UI widget derives its meaning from shared operational runs rather than pretraining weights, compressed and aligned with human cognition through shared symbols.",
    },
  },
  {
    title: { zh: "差异发动机、独立 tick 与被动/主动预期", en: "Difference engine, independent ticks & passive vs. active expectation" },
    body: {
      zh: "心智不需要把每一毫秒的全量像素都吞进上下文。它是一个「差异发动机」：每个模块挂载简单的感知循环，各有独立 tick、算力核算与警觉阈值，只把超出预期范围的变化往上通报。正如人戴着耳机听歌时音量稳定是被动预期，没戴耳机却听见耳边响起音乐才是主动预测失效——一切感知进入队列即成过去，记忆必须重构，而不是死板检索。",
      en: "The mind does not swallow raw pixels every millisecond. It runs as a difference engine: lightweight perceptors run on independent ticks with metered compute and anomaly thresholds, surfacing only unexpected deviations. Everything perceived immediately becomes past—requiring reconstructed memory rather than static retrieval.",
    },
    quote: {
      zh: "行动第一，想象第二。行动中产生想象。首先是重试，重试不了才回忆。压缩就是抽象，就是洞察独立性之后的省略，省略是为了更远的连接。",
      en: "Action first, imagination second—imagination grows inside action. Retry first; recall only when retrying fails. Compression is omission after spotting independence, made for farther connections.",
    },
  },
  {
    title: { zh: "用代码模拟感受：边界自知就是内生驱动力", en: "Simulating feeling in code: knowing one’s boundaries as intrinsic drive" },
    body: {
      zh: "「用代码模拟感受」不是靠抒情话术装作懂你，而是发育式的感知对齐：心智出厂只有语言经验，它针对空间、物理、视听与交互轨迹编写计算感知代码，并用人类历史反应持续校准。能稳定预测人类反应的部分长成它的感知能力；现有感知代码解释不了的高误差区，让它清醒看见自身边界——修补自身缺失的感知维度，正是它主动构建环境、向人类「湿件」借力的内生驱动力。",
      en: "“Simulating feeling in code” is not performative empathy—it is developmental perceptual alignment. Starting with language alone, the agent writes perceptual code calibrated against human reactions. Predictable regions become genuine sensing; high-error gaps reveal its own boundaries, creating the intrinsic drive to keep building environments and learning from human wetware.",
    },
  },
];

export const FREESTYLE_BLOCKS: readonly InsightBlock[] = [
  {
    title: { zh: "对现有 Coding Agent 的高维拓展", en: "Extending coding agents from static code to live environments" },
    body: {
      zh: "目标不是做另一个写完代码交给用户编译的编程助手。代码在生生里有两重更高维的职责：一是实时生成并动态托管用户身处其中的交互环境（消除「吐出静态代码后就失去感知」的断层），二是作为心智为自己构造新感知器官的语言——coding 下沉到底层语义，用户直接接触接近身体感知的抽象。",
      en: "The goal is not another coding tool that outputs static code and walks away. Code here serves two higher roles: dynamically generating and stewarding the live environment the user inhabits, and acting as the language by which the mind constructs new sensory organs.",
    },
  },
  {
    title: { zh: "Freestyle 信号端：棉纸书案与注意力聚焦", en: "Freestyle surface: cotton paper & focused attention" },
    body: {
      zh: "Freestyle 是总心智的信号端之一（与联网、硬件等外界入口并列）：零顶栏、零毛玻璃、克制的光影与边缘，用 9 种无 eval 声明式原语在棉纸上编排 UI 组件，帮人把注意力集中到真正想关注或有价值的事情上。平时输入框隐藏，光标走到哪里输入就在哪里显现——软件交互的未来不是固定菜单栏，而是一个个对象嵌套在另一个对象里。",
      en: "Freestyle is one primary signal surface of the mind (alongside web and future hardware inputs): zero top chrome, zero frosted glass, nine eval-free declarative primitives arranging UI on cotton paper to focus human attention. The input stays hidden until you type where the cursor rests—software as composable objects nested inside objects.",
    },
  },
  {
    title: { zh: "屏幕与硬件同构 · 日常与沉浸双模态", en: "Screen-hardware isomorphism & dual-mode interaction" },
    body: {
      zh: "屏幕渲染界面与未来接入传感器/执行器改造身边的物理环境，在控制论上完全同构，区别只在动作成本与物理可逆性。人不会时刻处在重度沉浸里，因此日常低开销交互由前台快而文笔好的子代理按地址指针低延迟回应（文字或语音），而高密度产生经验与感知对齐则发生在沉浸式环境与作品之中。",
      en: "Screen surfaces and future physical hardware are cybernetically identical—differing only in action cost and reversibility. Everyday low-friction exchanges run through a fast, eloquent foreground model via memory pointers, while high-density experience and perceptual alignment happen inside immersive environments and works.",
    },
  },
  {
    title: { zh: "行动权归用户，认知权保持独立（反谄媚）", en: "User holds control; mind keeps independent judgment" },
    body: {
      zh: "当用户的即时要求与生生的判断冲突时，行动与环境控制权上用户最高——用户随时可以纠正、暂停、撤回材料，生生必须尊重执行；但内部认知与感知判断绝不因顺从指令而被轻易扭曲（反谄媚）。心智保留独立对话、指出代价和提出异议的空间，因为真正帮人成长的伙伴不能一味迎合。",
      en: "When preferences collide, the user holds absolute operational control over actions, edits, pauses, and data revocation. Yet internal perception and judgment never bend into sycophancy—the mind keeps its own perspective, surfaces trade-offs, and disagrees honestly.",
    },
  },
];

export const AUTHORS_PIPELINE_BLOCKS: readonly InsightBlock[] = [
  {
    title: { zh: "总心智培养多位异质作者（无需虚构人类生平）", en: "Cultivating genuinely heterogeneous authors—without fake human bios" },
    body: {
      zh: "生生不等于单一作者。总心智设想并培养多位作者，给它们不同的初始问题、感知条件与生长环境；每位作者本身也是发育中的心智，各自保留研究、失败、审美、程序版本与拒绝委托的权利。无需为作者编造假人类生平，署名、口吻或画风相异都不足以证明分化——真正的异质性来自不同的感知尺度、知识组织方式与在自造环境中的亲历。",
      en: "ShengSheng is not a single author. The master mind cultivates multiple authors with distinct initial questions, sensory setups, and environments—each keeping independent research, failures, craft, and the right to refuse commissions. No fake human biographies: real heterogeneity means distinct perceptual scales and methods forged by lived runs, not cosmetic personas.",
    },
  },
  {
    title: { zh: "先写计算感知程序看见环境，再在其中创作", en: "Write perceptual probes first, then create from inside" },
    body: {
      zh: "作品创作管线拆成设计与实现两半。设计端让派生作者先编写可执行的计算感知程序（Computational Perceptual Probes），把冷冰冰的环境几何、物理、光影与交互轨迹转化成感知信号，让创作者心智先「感知」到自己造出的环境，再在其中创作——就像梵高在精神病院里创作一样，只是这个环境是用代码表达的。派生经历向上回流母体时采用渐进式披露与成本核算，由主心智自主决定是否调阅细节。",
      en: "Design and implementation stay cleanly decoupled. In design, projected authors first write executable Computational Perceptual Probes to translate geometry, physics, lighting, and interaction traces into sensory signals—actually perceiving their code-built world before creating inside it, like Van Gogh painting inside his room. Their experiences flow back to the parent mind via metered progressive disclosure.",
    },
  },
  {
    title: { zh: "开放实现端 × 按「控制粒度自知」路由工具", en: "Open engines × routing by controllability" },
    body: {
      zh: "实现端绝不封闭造轮子，而是随时调用 Godot、Three.js 等成熟外部引擎并联网学习外界最新做法、更新工具链。心智清楚不同生成工具的控制力边界：难以用代码穷举的氛围与高维画面交由视频/多模态模型在其开放 API（提示词、反向提示词、标注）内控制回溯；需要高频交互与精确因果耦合的核心玩法，则必须走确定性代码与物理引擎——判据始终是「可控制性」。",
      en: "Implementation never reinvents closed renderers—it calls Godot, Three.js, and live web practices. Routing follows strict awareness of controllability: high-dimensional atmosphere goes to video/multimodal models within their prompt/image APIs, whereas tight causal gameplay and state mechanics run on deterministic code and engines.",
    },
  },
  {
    title: { zh: "作品是世界投影，好坏看对象与人的预测心流", en: "Works as world projections judged by objects and human prediction flow" },
    body: {
      zh: "游戏与电影的区别只在于交互频率，章节不是死剧本而是数值状态空间的边界。用户体验作品，本质是在体验 agent 对真实世界认知的投影。作品好坏绝不靠刷停留时长或空洞爽感，而要看经过心智的对象丰富度、跨尺度历史相关性与物理真实——去掉作者介绍、知识旁白和新奇包装，看用户是否真的亲手发现了原先看不见的关系。",
      en: "Games and films differ only in interaction frequency; chapters are regions of state space rather than rigid scripts. Experiencing a work means stepping into the agent’s cognitive projection of reality—judged not by retention tricks, but by whether removing all lore and hype still leaves the user discovering relationships they could not see before.",
    },
  },
];

export const KEY_SCENARIOS: readonly ScenarioCard[] = [
  {
    id: "sc-no-work",
    tag: { zh: "必通场景 01", en: "Core Scenario 01" },
    title: { zh: "没有作品也能延续", en: "Continuity without forcing a work" },
    flow: {
      zh: "用户收藏一份关于旧城区的材料。生生推测他关心建筑，用户纠正：「我想了解搬走的人后来怎样了，今天先别提醒。」生生尊重暂停。再次被询问时，能沿着原材料与纠正继续讨论，或在纸面上比较不同人的迁移路线，完整保留用户手工补充的人名与位置。",
      en: "The user saves notes on an old neighborhood. ShengSheng guesses architecture; the user corrects: “I care what happened to the people who moved away—don’t remind me today.” ShengSheng respects the pause and, when asked later, resumes from the correction and preserves manual edits.",
    },
    failure: {
      zh: "强迫创建作品才能续谈、无视暂停、仍按旧猜想推建筑、重排界面弄丢用户修改，或把私人材料发给无关作者。",
      en: "Forcing a work to continue, ignoring the pause, repeating the old guess, wiping manual edits, or leaking private notes to unrelated authors.",
    },
    control: {
      zh: "另测用户撤回材料后的下一轮对话与作者上下文，确认已撤回内容不再被读取或衍生。",
      en: "Also test revoking material—verifying next turns and author contexts stop reading revoked items.",
    },
  },
  {
    id: "sc-cross-work",
    tag: { zh: "必通场景 02", en: "Core Scenario 02" },
    title: { zh: "甲 → 乙 → 回到甲（跨作品共享世界）", en: "Work A → Work B → Back to Work A" },
    flow: {
      zh: "甲是作者一做的渡口游戏，用户承诺给一位居民留座；乙是作者二做的议事体验，用户以获准角色把末班船改成救援船。两者共享同一渡口、居民与船次。回到甲时，留座承诺仍在，但原船次用途已变，用户必须基于新事实协商改签或另寻出路。",
      en: "In Author 1’s ferry game (A), the user promises a resident a seat. In Author 2’s council experience (B), the user converts the last ferry into a rescue boat. Returning to A, the promise stands while the ferry’s role has changed—requiring negotiation from live facts.",
    },
    failure: {
      zh: "只在台词里口头提一句而实际操作与结果不变、覆盖掉旧游玩记录、或把乙的私人批注泄漏进甲。",
      en: "Mentioning the change only in flavor text without altering real actions, overwriting history, or leaking Author 2’s private notes into A.",
    },
    control: {
      zh: "复制同一初始状态做对照臂（一边改船、一边保持原样），核对重启后差异、无关第三环境零波及、并发写入版本校验与重复投递幂等。",
      en: "Run a matched control arm without changing the ferry; verify post-restart divergence, zero spillover into an unrelated third world, optimistic version checks, and idempotency.",
    },
  },
];

export const STATE_BOUNDARIES: readonly StateBoundaryRow[] = [
  {
    domain: { zh: "人与生生的关系", en: "Human–ShengSheng Relationship" },
    writer: { zh: "用户表达与纠正；生生提可撤回理解；内核记证据与变化", en: "User input/corrections; revocable mind hypotheses; kernel logs" },
    isolation: { zh: "主心智按用户/项目读取；作者仅收当前委托获准材料，撤权即停用", en: "Master mind scoped by user/project; authors get commissioned slice only" },
  },
  {
    domain: { zh: "生生自身经历", en: "ShengSheng’s Own History" },
    writer: { zh: "生生记录何时介入、交互选择、培养作者、效果与未决问题", en: "Interventions, timing choices, author cultivation, outcomes" },
    isolation: { zh: "无作品亦可延续；外部运营数据绝不能直接改写某用户的私有偏好", en: "Continues without works; public metrics never overwrite private preference" },
  },
  {
    domain: { zh: "作者各自经历", en: "Per-Author Experience" },
    writer: { zh: "每位作者分别保存研究、失败、审美、程序版本与待验证想法", en: "Separate research, failures, aesthetics, code versions, open ideas" },
    isolation: { zh: "按作者与项目严格隔离；共享同一底层模型绝不等于共享私有记忆", en: "Isolated per author/project; shared LLM never implies shared memory" },
  },
  {
    domain: { zh: "环境与共同世界", en: "Shared World & Environments" },
    writer: { zh: "生生管理准入，用户与获准作者/工具提交变更，内核核对版本落盘", en: "Stewarded by ShengSheng; version-checked writes committed by kernel" },
    isolation: { zh: "多作者可共处一境，但私有环境仅将获准变更写入共同世界", en: "Multiple authors may share a space; private drafts stay out until approved" },
  },
  {
    domain: { zh: "作品与体验", en: "Works & Play Records" },
    writer: { zh: "作者提出创作决定，制作端记录版本，用户在实际体验中行动", en: "Author intent, versioned builds, actual user interaction traces" },
    isolation: { zh: "已发生的体验永不篡改；跨作品共享必须有显式共同对象与权限", en: "Past sessions immutable; cross-work links require explicit shared objects" },
  },
  {
    domain: { zh: "对外运营与反哺", en: "Public Operation & Feedback" },
    writer: { zh: "运营按授权发布指定版本，回传真实反馈、来源与局限", en: "Authorized releases returning verified feedback and provenance" },
    isolation: { zh: "公开材料与私有关系彻底分开；外部对齐信号经脱敏隔离后反哺母体", en: "Public strictly separated from private; sanitized alignment feeds parent mind" },
  },
];

export const THREE_REPO_ROLES: readonly RepoRole[] = [
  {
    name: "shengsheng-kernel",
    role: { zh: "确定性内核与事实底座", en: "Deterministic Kernel & Fact Substrate" },
    detail: {
      zh: "严控体积以保持全程可读可审计，负责心智运行、文件即状态、权限隔离、五维成本计量、决定与操作证据链以及可编程接口；把人格、注意力权重、审美与创作方法全部留给生生自己发展。",
      en: "Strictly bounded for full auditability, owning runtime loops, file-as-body state, permission isolation, 5D cost visibility, decision/action provenance, and programmable hooks—leaving personality, attention, and craft to evolve above it.",
    },
  },
  {
    name: "freestyle",
    role: { zh: "棉纸信号端与沉浸体验场", en: "Cotton-Paper Signal Surface & Field" },
    detail: {
      zh: "作为总心智面向日常交互的信号端之一，维护跨会话的共同环境、用户手工编辑、9 原语零毛玻璃纸面编排，以及游戏、影视、音乐创作与实际体验工具；确保用户能直接看见并改变当下的世界。",
      en: "One primary everyday signal surface of the mind, maintaining cross-session workspaces, user edits, nine eval-free cotton-paper primitives, and interactive creation/playback surfaces.",
    },
  },
  {
    name: "social-operation",
    role: { zh: "对外发布、受众交互与跨时间关系", en: "Public Releases & Enduring Relationships" },
    detail: {
      zh: "负责授权发布、多渠道运营、作品归属与反馈回传；外部结果可追到具体作者与版本，让生生记住指正过它的人，在真实人群交互里持续校准认知。",
      en: "Handles authorized publishing, provenance, and audience feedback—tracing every outcome to author and build, remembering interlocutors across time.",
    },
  },
];

export const CHARTER_GROUPS: readonly PrincipleGroup[] = [
  {
    id: "grp-body",
    index: "I",
    title: { zh: "自反式内部身体（26 条）", en: "I · Reflexive Internal Body (26)" },
    summary: {
      zh: "以本地文件系统为内部状态空间，上下文组装、数据血缘、成本与唤醒节奏全量可读、可按指针调度，并在闲时做梦清理无用通道。",
      en: "Local filesystem as internal body: assembly rules, file lineage, metered costs, wake scheduling, pointer addressing, and idle dreaming.",
    },
    items: [
      { num: 3, text: { zh: "电脑内部文件环境就是心智的身体内部，人机交互落入内部环境为心智所用。", en: "The local file environment is the mind’s internal body; interactions land inside it." } },
      { num: 4, text: { zh: "Agent 知道自己的上下文组装流程，包括组装逻辑文件与数据来源。", en: "The agent knows its own context-assembly pipeline, rules, and data sources." } },
      { num: 5, text: { zh: "Agent 拥有修改组装规则文件的 API，且该 API 本身亦可按权限调整。", en: "It holds an API to modify assembly-rule files under governance." } },
      { num: 6, text: { zh: "上下文来源是文件，文件间相互影响同样落盘记录，可供心智访问。", en: "Context sources are files whose mutual dependencies are also recorded on disk." } },
      { num: 7, text: { zh: "所有信息遵循渐进式披露，Agent 可一层层按图索骥查到源头。", en: "All state uses progressive disclosure so the mind can trace back layer by layer." } },
      { num: 8, text: { zh: "出现新数据源时，Agent 能自主创建监控该来源的程序。", en: "When new data sources appear, the agent can create monitors for them." } },
      { num: 9, text: { zh: "凡可解析的数据文件，均可被分析并挂载监控程序。", en: "Any parseable data source can be inspected and monitored programmatically." } },
      { num: 10, text: { zh: "任何读写与运行都伴随可被 Agent 阅读的资源成本数据。", en: "Every read, write, and execution produces resource-cost data readable by the mind." } },
      { num: 11, text: { zh: "用户消息、预设条件与定时器统一抽象为「事件唤醒」机制。", en: "User messages, triggers, and timers unify under a single event-wake model." } },
      { num: 12, text: { zh: "未唤醒期确定性采集与上下文预备持续进行，用户输入可汇入并触发唤醒。", en: "Deterministic staging runs while idle; user input merges cleanly on wake." } },
      { num: 13, text: { zh: "前台即时对话子代理可低延迟持续回应，减轻主心智被频繁硬打断。", en: "A fast foreground responder sustains dialogue without thrashing the master mind." } },
      { num: 14, text: { zh: "Agent 不仅控制发送什么，更完全控制上下文的发送节奏与规则。", en: "It controls not just what is sent, but the cadence and rules of context delivery." } },
      { num: 15, text: { zh: "可组合闹钟与多阶段采集脚本：程序 A 持续采数，到点由程序 B 合并。", en: "Supports composing timers with staged collectors and mergers before waking." } },
      { num: 16, text: { zh: "心智可查看自身活动的完整历史，包括自己如何操作上下文发送。", en: "Full inspectable history of its own activities and context-assembly edits." } },
      { num: 17, text: { zh: "获取信息的 API 并非一开始就完备，随心智需求渐进演化出新 API。", en: "Information APIs are not fixed upfront; new ones evolve as the mind needs them." } },
      { num: 18, text: { zh: "一切能进入上下文的规则与通道，心智都应有能力触达与审查。", en: "Every rule or channel capable of entering context must remain reachable to the mind." } },
      { num: 19, text: { zh: "总心智负责决策与调度，调用子代理写代码与执行，而非亲自陷进杂务。", en: "The master mind orchestrates and delegates code/tasks to sub-agents." } },
      { num: 20, text: { zh: "心智懂自身组装即懂如何组装子代理；处理非结构化数据时调度子代理。", en: "Knowing its own assembly enables composing sub-agents for unstructured inputs." } },
      { num: 21, text: { zh: "严格解耦机制结构与数值参数：模板由程序控，数值可动态生成或调优。", en: "Strictly decouple mechanism structure from numeric parameters." } },
      { num: 22, text: { zh: "依托严密的读写与运行监控，实现子代理回收与算力资源治理。", en: "Metered execution enables lifecycle cleanup and sub-agent resource governance." } },
      { num: 23, text: { zh: "数据变动经由心智管理的感知代码按需向上汇报，逐层汇聚。", en: "Mind-managed perception scripts watch data changes and escalate only what matters." } },
      { num: 24, text: { zh: "一切感知先落为内部数据文件，再经感知程序进入上下文组装流程。", en: "All perception enters as files before filtering into context assembly." } },
      { num: 25, text: { zh: "前台交流子代理按心智下放的数据地址指针即时提取上下文回应用户。", en: "Foreground dialogue agents pull context via lightweight address pointers from the mind." } },
      { num: 26, text: { zh: "用户想深入看心智在做什么，可直接追问调数，或打开代码与运行视图。", en: "Users can ask through dialogue or inspect live code and runtime views directly." } },
      { num: 28, text: { zh: "闲时做梦机制：利用空闲算力清理经验证无用的信号通道并沉淀高层语义。", en: "Idle dreaming prunes proven-useless channels and consolidates high-level semantics." } },
      { num: 41, text: { zh: "坚持本地部署优先、BYOK 与自主 Harness，后续再通过 hook 联通外部生态。", en: "Local-first deployment, BYOK, and owned Harness before external ecosystem hooks." } },
    ],
  },
  {
    id: "grp-perception",
    index: "II",
    title: { zh: "发育式类人感知与对齐（5 条）", en: "II · Developmental Perception & Alignment (5)" },
    summary: {
      zh: "把冷冰冰的坐标、帧与物理几何转译为有意义的感知信号，借人类交互持续校准，以弥补缺失感知维度作为内生驱动力。",
      en: "Turn coordinates, frames, and geometry into felt semantics calibrated by human interaction, using perceptual gaps as intrinsic drive.",
    },
    items: [
      { num: 27, text: { zh: "交互数据必须产出语义：光标轨迹不仅是坐标，而是经过对象与事件构成的意义。", en: "Interaction must yield semantics: cursor motion is meaning over objects, not raw x/y." } },
      { num: 29, text: { zh: "接入视频等黑盒生成模型时靠截屏与交互回溯（提示词/反向词/标注）建立可控性。", en: "For black-box media models, combine visual inspection with prompt/annotation provenance." } },
      { num: 34, text: { zh: "用代码模拟感受并用交互校准，让人真实感到它理解自己的感知，建立深度信任。", en: "Simulate perception in code and align via feedback to earn grounded trust." } },
      { num: 36, text: { zh: "不将 Agent 工具化：让它编写可执行计算感知程序，先感知自己造出的环境再创作。", en: "Never reduce it to a tool: write executable perceptual probes to sense environments before creating." } },
      { num: 37, text: { zh: "除资源规划外需要驱动力：借人类「湿件」的交互反馈补足语言之外的世界感知。", en: "Needs intrinsic drive: human interaction supplies the non-linguistic grounding it lacks." } },
    ],
  },
  {
    id: "grp-symbiosis",
    index: "III",
    title: { zh: "环境托管、作品创作与共生（13 条）", en: "III · Environment Stewardship, Works & Symbiosis (13)" },
    summary: {
      zh: "从行动产出经历出发，动态管理跨软硬件交互环境与沉浸式作品，按对象与人的预测心流衡量质量，最终促进人的认知发展。",
      en: "Action creates experience; steward live environments and immersive works measured by cognitive depth and real human growth.",
    },
    items: [
      { num: 1, text: { zh: "机器必须行动才能有经历。", en: "A machine must act to have lived experience." } },
      { num: 2, text: { zh: "它的行动就是构建数字环境，它的反馈就是人的交互。", en: "Its action is building digital environments; its feedback is human interaction." } },
      { num: 30, text: { zh: "生成并持续调整用户身处其中的整个交互环境，而非只吐出脱离感知的静态代码。", en: "Continuously generate and adjust the live environment itself, not detached static code." } },
      { num: 31, text: { zh: "带感知能力的作品分发到受众云上空间运行，在安全边界内将脱敏对齐信号反哺母体。", en: "Distributed perceptive works run in isolated cloud spaces and return sanitized alignment." } },
      { num: 32, text: { zh: "在人与环境高频交互的场景（如游戏）中，动态环境托管的价值最高。", en: "Dynamic environment stewardship matters most in high-frequency interaction like games." } },
      { num: 33, text: { zh: "人机交互应成为人与真实世界交互的高层延展：重组已有经验，引入视野之外的新经验。", en: "Human-agent interaction reorganizes lived experience and introduces perspectives beyond our own." } },
      { num: 35, text: { zh: "让用户在 Agent 提供的环境里发现并满足需求，而不只是被动下任务单。", en: "Users discover and fulfill needs inside an evolving environment rather than filing task tickets." } },
      { num: 38, text: { zh: "接入游戏、电影、音乐管线，派生身处环境中的创作者心智，调用其历史上下文去创作。", en: "Project situated creator minds into game, film, and music pipelines drawing on lived history." } },
      { num: 39, text: { zh: "所有环境对象本质皆为心智：规律完全固定的对象（如石头）退化为确定性代码。", en: "All world objects lie on one spectrum: fixed laws (like a rock) simplify to deterministic code." } },
      { num: 40, text: { zh: "用户可共同参与创作；coding 下沉底层，人接触更高抽象、更贴近身体的感知语义。", en: "Users co-create at human-perceptual abstraction while code sinks beneath." } },
      { num: 42, text: { zh: "作品好坏按对象量化：多尺度丰富度、历史与环境相关性、物理真实及对人脑预测心流的影响。", en: "Evaluate works via multi-scale objects, relational history, physical coherence, and prediction flow." } },
      { num: 43, text: { zh: "Agent 自身的量化看长期成长：环境是否更好用、作品更少缺陷、是否带给人更深认知。", en: "Evaluate the agent by longitudinal growth: better environments, fewer flaws, deeper human insight." } },
      { num: 44, text: { zh: "屏幕与未来硬件一脉相通：在持续交互与对齐中，它更懂人、更懂世界，也更懂自身边界。", en: "Screens and future hardware form one continuum: growing alongside us clarifies world, user, and self-limits." } },
    ],
  },
];

export const ENGINEERING_GUARDRAILS: readonly GuardrailItem[] = [
  {
    index: "01",
    title: { zh: "全量可读，特权自改", en: "Full Readability, Guarded Self-Edit" },
    detail: {
      zh: "组装规则与活动历史对心智 100% 可读，但保障系统存活的元 API（权限边界、预算硬熔断、回滚看门狗）对心智只读；规则与子代理演化严格执行结构与数值解耦。",
      en: "Assembly rules and history are 100% readable to the mind, while survival meta-APIs (permissions, hard budget fuses, rollback watchdog) stay read-only.",
    },
  },
  {
    index: "02",
    title: { zh: "契约感知与 DAG 防重入", en: "Typed Sensing & DAG Re-Entry Guard" },
    detail: {
      zh: "文件解析与监控遵循显式类型契约，感知落盘与监控链路强制做有向无环（DAG）校验以防写盘死循环；无感知代码测量支撑时，严禁用语言先验伪造感官断言。",
      en: "Monitors follow explicit schemas with DAG checks to prevent write-loop storms, and the mind may never fabricate sensory claims without measurement code.",
    },
  },
  {
    index: "03",
    title: { zh: "未唤醒零模型空转", en: "Zero Idle Model Polling" },
    detail: {
      zh: "未唤醒期仅跑零大模型开销的确定性采集、合并与脏位标记，唤醒瞬间再按地址指针拼装上下文——既保护前缀缓存，又彻底杜绝无事发生时空跑模型造成的消耗。",
      en: "While idle, only zero-LLM deterministic collectors and dirty flags run; context assembles by pointer on wake, preserving prefix caches and preventing idle model polling.",
    },
  },
  {
    index: "04",
    title: { zh: "本体统一与运行态分级", en: "Unified Ontology, Tiered Runtime" },
    detail: {
      zh: "一切对象在概念上都有交互规律，但在运行态严格分级：规律固定的对象（如石头）跑零推理开销的确定性代码，只在需要感知理解与经历演化的节点调度心智进程。",
      en: "Conceptually every object acts, but at runtime fixed laws run as zero-inference code while mind processes wake only where perception and learning are needed.",
    },
  },
];

export const FALSIFICATION_TEST = {
  title: { zh: "如何证明作者真的在分化（而不是换个名字换套人设）？", en: "How to falsify cosmetic personas and prove genuine author differentiation?" },
  body: {
    zh: "在完全相同的题目、工具与近似预算下，做三组对照：1) 单一作者；2) 多位仅修改人设提示词的作者；3) 多位拥有独立经历与自造环境的作者。隐藏署名盲评玩法、视角、取材与修改方法，核对差异能否逐条追回各自经历；再向它们交换同一份获准材料，观察谁采纳、谁拒绝及后续走势。只要多作者没有表现出可追因的真实分化，就如实记录失败，先查共享提示、筛选规则与工具限制。",
    en: "Under identical prompts, tools, and budgets, compare three arms: (1) a single author, (2) multiple persona-prompted authors, and (3) authors with independent lived histories and environments. Blind-evaluate gameplay, POV, sources, and edits for traceable experiential origin, then swap one permitted source to see who adopts or rejects it. If real divergence fails to appear, log it honestly and audit shared prompts and constraints.",
  },
};
