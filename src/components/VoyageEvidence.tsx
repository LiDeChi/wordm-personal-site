import { useEffect, useRef, useState } from "react";
import { BLOG_ARTICLES } from "../data/blogArticles";
import { scenes, type Scene } from "../data/voyageScenes";
import type { Lang } from "../i18n/lang";

const dialogue =
  "https://github.com/LiDeChi/becoming/blob/5bd6bbffab13ac7c8711da444594801b49d49e7d/Docs/机器心智_对话脉络与架构图解.md";

export function Citation({ scene, lang }: { scene: Scene; lang: Lang }) {
  const { source, quote } = scene;
  const article = BLOG_ARTICLES.find((a) => a.id === source);
  const zh = lang === "zh";
  return (
    <blockquote>
      <p>{quote[zh ? 0 : 1]}</p>
      <cite>
        {article ? (
          <a href={`/blog?lang=${lang}&article=${source}`}>
            {article.date.slice(0, 10)} · 《{article.title.zh}》
          </a>
        ) : (
          <a href={dialogue} target="_blank" rel="noreferrer">
            2026.12.17 · {zh ? "对话整理" : "Conversation notes"} № {source}
          </a>
        )}
        {!zh && (
          <details>
            <summary>Chinese original</summary>
            <p lang="zh">{quote[0]}</p>
          </details>
        )}
      </cite>
    </blockquote>
  );
}

const turns = [
  [
    1,
    "现在协调者如何向子代理传递信息的？以及怎么约束权限的",
    "How does the coordinator pass information to subagents now? And how are permissions constrained?",
  ],
  [
    2,
    "我想做一个能管理自己的 agent，它的协调者的唯一功能是决定后续如何组装上下文。所有事情都由子代理做。",
    "I want an agent that can manage itself. Its coordinator has just one job, deciding how to assemble the next context. Subagents do everything else.",
  ],
  [
    4,
    "协调者当然是 LLM 啊，它决定自己下一轮看到什么信息。",
    "Of course the coordinator is an LLM. It decides what information it sees next.",
  ],
  [
    5,
    "肯定需要啊，它有通道监控所有发生的事情（当然，不是一下子塞进它的上下文，只是让他知道有通道，它可以按需去查）。它可以调整事情是如何进入他的上下文。",
    "Of course. It has channels for monitoring what happens. Tell it the channels exist and let it check as needed, without dumping everything into context. It can adjust how things enter its context.",
  ],
  [
    10,
    "补充一下，心智不一定直接改变上下文组装逻辑的文件，还可以改变进入上下文的事件。总之，它认为会改变后续它上下文的事情，它都会根据它的想法去行动，无论是不作为，还是去改变",
    "One more thing. The mind can also change the events entering its context, even without editing the code that assembles it. It can choose to do nothing or to intervene, based on what it thinks will affect its later context.",
  ],
  [11, "那你觉得这个心智的驱动力是什么", "So what do you think drives this mind?"],
  [
    14,
    "其实最好是跟 Harness 没关，但是又能看出来是 Harness 的下一个阶段。比如我们要培育一种心智，或者培育一种自己会进化的东西",
    "Ideally the name would have nothing to do with a harness, yet you could tell it’s the next stage. Maybe we’re nurturing a mind, or something that can evolve on its own.",
  ],
  [
    16,
    "关键是他是怎么根据资源来分配他要做的事情？",
    "The key is how it allocates what it has to do based on its resources.",
  ],
  [
    17,
    "如果我要做研究，具体要做哪些研究？如果我要做产品，又该怎么做？",
    "What exactly should I study if I want to do research? And what if I want to build a product?",
  ],
  [20, "为什么是河村渡运？", "Why a village ferry?"],
  [
    21,
    "为什么没头没脑地来一个我不感兴趣的场景。",
    "Why throw me into a scene out of nowhere that I’m not interested in?",
  ],
  [
    22,
    "不是应该基于我感兴趣的东西吗？如果agent 不知道，那 agent 就应该有管线去了解我。了解我身处的环境。",
    "Shouldn’t it start with what interests me? If the agent doesn’t know, it should have a way to get to know me. To understand the environment I’m in.",
  ],
] as const;

export function Conversation({ zh }: { zh: boolean }) {
  return (
    <details className="v-transcript">
      <summary>
        {zh ? "翻开 12 月 17 日的对话 · 我的 12 条发言" : "December 17 · twelve things I said"}
      </summary>
      <p>
        {zh
          ? "从给子代理分权限，到质疑助手替我挑的题目。沿用公开整理稿里的编号，略去中间的回答。"
          : "From subagent permissions to a challenge about a ferry. Translated excerpts keep the numbering of the public notes. Replies omitted."}
      </p>
      {turns.map(([number, original, translation]) => (
        <p key={number}>
          <b>{String(number).padStart(2, "0")}</b>
          {zh ? original : translation}
        </p>
      ))}
      <a href={dialogue} target="_blank" rel="noreferrer">
        {zh ? "读完整整理稿" : "Read the full Chinese notes"} ↗
      </a>
    </details>
  );
}

function Memory({ zh }: { zh: boolean }) {
  const [query, setQuery] = useState("");
  const article = BLOG_ARTICLES.find((a) => a.id === "frome-2026-07-19-13-28")!;
  const line = article
    .blocks!.flatMap((b) => (b.type === "paragraph" ? [b.text.zh] : []))
    .join("")
    .split("。")
    .find((s) => query && s.includes(query));
  return (
    <div className="v-read">
      <small>{zh ? "页面实验 · 按需读原文" : "In-page experiment · selective reading"}</small>
      <p>
        《时间感知》 <code>v1</code>
      </p>
      <div>
        {["价格", "审美", "新闻", "车票"].map((word, i) => (
          <button key={word} aria-pressed={query === word} onClick={() => setQuery(word)}>
            {zh ? word : ["Price", "Taste", "News", "Ticket"][i]}
          </button>
        ))}
      </div>
      <div role="status">
        {!query ? (
          zh ? (
            "此时只知道标题和版本。选一个词，取回它所在的句子。"
          ) : (
            "Only the title and version are available. Pick a word to retrieve its sentence."
          )
        ) : line ? (
          <>
            <small>
              {zh ? "命中的原句" : "Matching sentence"} · {line.length + 1} {zh ? "字" : "characters"}
            </small>
            <p lang="zh">
              {line.split(query)[0]}
              <mark>{query}</mark>
              {line.split(query)[1]}。
            </p>
            {!zh && (
              <p>
                {query === "审美"
                  ? "Some old information stays stable, like my long-term tastes, product philosophy and ways of thinking."
                  : "Some fresh information expires quickly, such as news, prices, versions and external state."}
              </p>
            )}
          </>
        ) : zh ? (
          "没找到“车票”。这篇文章不能给出那段记忆。"
        ) : (
          "No mention of a ticket. This note cannot supply that memory."
        )}
      </div>
    </div>
  );
}

export function Door({ zh }: { zh: boolean }) {
  const [right, setRight] = useState(false);
  return (
    <div className="v-test v-door">
      <small>
        {zh
          ? "对照两次实测 · 只显示读数，不合成声音"
          : "Two measured positions · readings only, no synthesized audio"}
      </small>
      <div>
        {[151, 331].map((x, i) => (
          <button key={x} aria-pressed={right === !!i} onClick={() => setRight(!!i)}>
            {zh ? (i ? "移到右边" : "移到左边") : i ? "Move right" : "Move left"} · {x}
          </button>
        ))}
      </div>
      <p role="status">
        {zh
          ? `岸声强度 第一版 ${right ? 25 : 100}% 第二版 ${right ? 87 : 12}%`
          : `Shore sound v1 ${right ? 25 : 100}% v2 ${right ? 87 : 12}%`}
      </p>
      <a
        href="https://github.com/LiDeChi/becoming/tree/5bd6bbffab13ac7c8711da444594801b49d49e7d/Docs/验收/作者后来"
        target="_blank"
        rel="noreferrer"
      >
        {zh ? "查试读记录" : "Read the trial notes"} ↗
      </a>
    </div>
  );
}

type GalleryProps = { scene: Scene; lang: Lang; onSelect: (scene: Scene) => void };
const images = Object.entries(scenes)
  .flatMap(([id, views]) =>
    views.map((scene, i) => ({
      scene,
      anchor: i ? id + "-" + (i + 1) : id,
    })),
  )
  .filter(({ scene }) => scene.image);

export function Gallery({ scene, lang, onSelect, onClose }: GalleryProps & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const [zoom, setZoom] = useState(false);
  const zh = lang === "zh";
  const index = images.findIndex((entry) => entry.scene === scene);
  const current = images[index];
  function step(delta: number) {
    setZoom(false);
    onSelect(images[(index + delta + images.length) % images.length].scene);
  }
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="v-gallery"
      ref={dialog}
      onCancel={onClose}
      onKeyDown={(e) => {
        if (zoom || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
      }}
      aria-label={zh ? "项目界面" : "Project screens"}
    >
      <div className="v-toolbar">
        <strong>{scene.project}</strong>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? (zh ? "适应屏幕" : "Fit") : zh ? "看细节" : "Zoom in"}
        </button>
        <button onClick={onClose}>{zh ? "关闭" : "Close"} ×</button>
      </div>
      {!zoom && <p className="v-gallery-quote">“{scene.quote[zh ? 0 : 1]}”</p>}
      <div
        className="v-pan"
        tabIndex={0}
        data-zoom={zoom}
        key={scene.image}
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current || zoom) return;
          const dx = e.changedTouches[0].clientX - touch.current[0];
          const dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <img src={scene.image} alt={scene.caption[zh ? 0 : 1]} />
      </div>
      <div aria-live="polite">
        <p>{scene.caption[zh ? 0 : 1]}</p>
        <nav>
          <button onClick={() => step(-1)} aria-label={zh ? "上一张" : "Previous"}>
            ←
          </button>
          <span>
            {index + 1} / {images.length}
          </span>
          <button onClick={() => step(1)} aria-label={zh ? "下一张" : "Next"}>
            →
          </button>
          <a href={"#" + current.anchor} onClick={onClose}>
            {zh ? "读这段经历" : "Read the story"} ↓
          </a>
        </nav>
      </div>
    </dialog>
  );
}

// These coordinates refer to the three visible entries in the 1280 × 633 acceptance capture.
const trail = [
  {
    origin: "30% 60%",
    label: ["32 导演", "32 Director"],
    note: [
      "导演写下“观看”。这一拍里，玩家还不能动。",
      "The director chose to let the player watch, with no action yet.",
    ],
  },
  {
    origin: "4% 35%",
    label: ["31 导师", "31 Mentor"],
    note: [
      "沿着红线往回看，导师把“悲悯”交给了 lu，给的预算是 10。",
      "Follow the red line back. The mentor assigned compassion to lu with a budget of 10.",
    ],
  },
  {
    origin: "96% 5%",
    label: ["22 我", "22 Me"],
    note: [
      "右上角把这三条接了起来。我说想看雕琢好的一段，没说非得让我站着不动。",
      "The trail links all three. I wanted a polished sequence. I never asked to be kept still.",
    ],
  },
];

export function Screen({ scene, lang, onSelect }: GalleryProps) {
  const zh = lang === "zh";
  const [detail, setDetail] = useState(-1);
  const [connected, setConnected] = useState(false);
  const shown = connected ? scenes.desk[2] : scene;
  const caption = (trail[detail]?.note ?? shown.caption)[zh ? 0 : 1];
  return (
    <figure className="v-shot">
      {scene.image ? (
        <button
          className="v-photo"
          onClick={() => onSelect(shown)}
          aria-label={zh ? "放大 " + scene.project : "Enlarge " + scene.project}
        >
          <img
            src={shown.image}
            style={{
              aspectRatio: shown.aspect ?? "16 / 10",
              transformOrigin: trail[detail]?.origin,
              transform: detail === -1 ? undefined : "scale(3)",
            }}
            alt={caption}
            loading="lazy"
          />
          <span aria-hidden="true">⤢ {zh ? "放大" : "Expand"}</span>
        </button>
      ) : (
        <Memory zh={zh} />
      )}
      {scene === scenes.choice[1] && (
        <div className="v-trace">
          <button aria-pressed={detail === -1} onClick={() => setDetail(-1)}>
            {zh ? "全图" : "All"}
          </button>
          {trail.map(({ label }, i) => (
            <button key={i} aria-pressed={detail === i} onClick={() => setDetail(i)}>
              {label[zh ? 0 : 1]}
            </button>
          ))}
        </div>
      )}
      <figcaption aria-live="polite">{caption}</figcaption>
      {scene.test === "sound" && (
        <button className="v-swap" aria-pressed={connected} onClick={() => setConnected(!connected)}>
          {connected
            ? zh
              ? "还原局部接通"
              : "Back to partial"
            : zh
              ? "对照全部接通"
              : "Compare full connection"}{" "}
          ⇄
        </button>
      )}
    </figure>
  );
}
