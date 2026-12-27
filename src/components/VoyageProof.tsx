import { useState } from "react";
import { scenes } from "../data/voyageScenes";

export function Echo({ zh }: { zh: boolean }) {
  const [split, setSplit] = useState(63);
  const [close, setClose] = useState(false);
  const [revealed, setRevealed] = useState(false);
  return (
    <article className="v-echo" id="echo" tabIndex={-1}>
      <div className="v-question">
        <small>{zh ? "序 · 十二月的书案 / Freestyle" : "Prologue · December at Freestyle"}</small>
        <h2>
          {zh ? "两次都是" : "Both read"} <em>95%</em>
        </h2>
        <h3>
          {zh ? "听者挪了位置，为什么读数没变？" : "The listener moved. Why didn’t the reading change?"}
        </h3>
        <p>
          {zh
            ? "书案里，潮线做了一件能演奏的作品。把圆片从远处挪到门边，右侧显示的“回声”还是 95%。拖过两幅截图，看看哪根线接上了。"
            : "Tide Line made a playable work at my desk. Move the disc up to the door and the echo on the right still reads 95%. Slide between the two captures to see which connection changed."}
        </p>
      </div>
      <figure>
        <div
          className="v-wipe"
          data-close={close}
          style={{ "--split": split + "%" } as React.CSSProperties}
        >
          <img
            src={scenes.desk[2].image}
            alt={zh ? "听者挪到门边，全部接通" : "The listener by the door, fully connected"}
          />
          <img
            src={scenes.desk[1].image}
            alt={zh ? "听者在远处，局部接通" : "The distant listener, partially connected"}
          />
          <i aria-hidden="true">
            <span>‹ ›</span>
          </i>
          <input
            type="range"
            min="0"
            max="100"
            value={split}
            aria-label={zh ? "拖动对照两次摆放" : "Slide to compare the two arrangements"}
            onChange={(e) => setSplit(Number(e.target.value))}
          />
        </div>
        <figcaption>
          <button onClick={() => setSplit(100)}>{zh ? "① 局部接通" : "① Partial"}</button>
          <button className="v-magnify" aria-pressed={close} onClick={() => setClose(!close)}>
            {close ? (zh ? "看全图" : "Full view") : zh ? "放大物件" : "Zoom in"}
          </button>
          <button onClick={() => setSplit(0)}>{zh ? "全部接通 ②" : "Full ②"}</button>
        </figcaption>
      </figure>
      <div className="v-answer">
        <button aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
          {zh ? "我漏看了什么？" : "What did I miss?"} {revealed ? "−" : "+"}
        </button>
        {revealed && (
          <p>
            {zh
              ? "“回声”没动。右边另一行，“未归属的静默”的强度从 12% 变到了 84%。我需要知道每个物件接到了哪个声部。年初我也漏看过一件类似的事，那时我以为只要程序还在跑，它就一直在做事。"
              : "The echo stayed flat. Another line changed. The strength of “unassigned silence” went from 12% to 84%. I needed to trace each object to its own voice. In January I’d made a similar mistake, assuming a running program meant work was happening."}
          </p>
        )}
        <a href="#wake">{zh ? "从一月读起" : "Start in January"} ↓</a>
      </div>
    </article>
  );
}

export function WhoAsked({ zh, children }: { zh: boolean; children: React.ReactNode }) {
  const [who, setWho] = useState<"me" | "assistant" | "skip" | null>(null);
  return (
    <>
      <div className="v-whose">
        <p>
          {zh
            ? "翻到最早那一条之前，猜猜看。谁先提的“河村渡运”？"
            : "Before turning back to the first mention, who suggested the village ferry?"}
        </p>
        <button aria-pressed={who === "me"} onClick={() => setWho("me")}>
          {zh ? "简永杰" : "Jian Yongjie"}
        </button>
        <button aria-pressed={who === "assistant"} onClick={() => setWho("assistant")}>
          {zh ? "助手" : "The assistant"}
        </button>
        {!who && <button onClick={() => setWho("skip")}>{zh ? "直接读下去" : "Skip"}</button>}
        {who && who !== "skip" && (
          <p role="status">
            {who === "me"
              ? zh
                ? "我连说了三句，第一次举例的却是助手。"
                : "I mentioned it three times. The assistant introduced it."
              : zh
                ? "是助手。再看我的第二句。"
                : "The assistant did. Here’s what I said next."}{" "}
            <q>{scenes.voice[1].quote[zh ? 0 : 1]}</q>
          </p>
        )}
      </div>
      {who && children}
    </>
  );
}
