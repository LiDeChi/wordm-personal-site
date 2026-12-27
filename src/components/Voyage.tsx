import { useEffect, useRef, useState } from "react";
import { Citation, Conversation, Door, Gallery, Screen } from "./VoyageEvidence";
import { Echo, WhoAsked } from "./VoyageProof";
import { scenes, type Scene } from "../data/voyageScenes";
import { chapters } from "../data/voyage";
import type { Lang } from "../i18n/lang";
import { ThemeModeIcon } from "./ThemeModeIcon";
import "./Voyage.css";

type Props = {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: "day" | "night";
  onThemeToggle: () => void;
};

const works: Record<string, string[]> = {
  alife: ["人工生命史", "History of Artificial Life"],
  ringbook: ["RingBook"],
  "museum-book": ["MuseumBook"],
  flipook: ["Flipook"],
  shijing: ["诗经长卷", "Book of Songs"],
  wanjuan: ["万卷", "Wanjuan"],
  zhuzi: ["竹子", "Zhuzi"],
};

function Sound({ zh }: { zh: boolean }) {
  const [state, setState] = useState<"off" | "on" | "error">("off");
  const mixer = useRef<{ context: AudioContext; gains: GainNode[] } | null>(null);

  function stop(fade: boolean) {
    const active = mixer.current;
    mixer.current = null;
    if (active) {
      const { context, gains } = active;
      const close = () => void context.close();
      if (fade) {
        for (const { gain } of gains) {
          gain.cancelScheduledValues(context.currentTime);
          gain.setTargetAtTime(0, context.currentTime, 0.07);
        }
        window.setTimeout(close, 420);
      } else close();
    }
  }

  useEffect(() => {
    function silence() {
      stop(false);
      setState("off");
    }
    function visibility() {
      if (document.hidden) silence();
    }
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("freeze", silence);
    window.addEventListener("pagehide", silence);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("freeze", silence);
      window.removeEventListener("pagehide", silence);
      stop(false);
    };
  }, []);

  async function toggle() {
    if (mixer.current) {
      stop(true);
      setState("off");
      return;
    }
    if (!window.AudioContext) {
      setState("error");
      return;
    }
    const context = new AudioContext();
    mixer.current = { context, gains: [] };
    setState("on");
    try {
      await context.resume();
      await Promise.all(
        ["tide", "voyage"].map(async (track, i) => {
          const response = await fetch(`/voyage/${track}.mp3`);
          const buffer = await context.decodeAudioData(await response.arrayBuffer());
          if (context !== mixer.current?.context) return;
          const source = context.createBufferSource();
          source.buffer = buffer;
          source.loop = true;
          const gain = context.createGain();
          source.connect(gain).connect(context.destination);
          const start = context.currentTime + i * 0.6;
          gain.gain.setValueAtTime(0, start);
          gain.gain.linearRampToValueAtTime(i ? 0.58 : 0.3, start + 1.5 + i);
          source.start(start);
          mixer.current.gains.push(gain);
        }),
      );
    } catch {
      if (context === mixer.current?.context) {
        stop(false);
        setState("error");
      }
    }
  }

  return (
    <button onClick={toggle} aria-pressed={state === "on"}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M3 10v4m4-8v12M12 3v18m5-14v10m4-7v4" />
      </svg>
      {state === "error"
        ? zh
          ? "重试声音"
          : "Retry audio"
        : state === "on"
          ? zh
            ? "静音"
            : "Mute"
          : zh
            ? "开启声音"
            : "Sound on"}
    </button>
  );
}

function Drawer({ zh }: { zh: boolean }) {
  const [opened, setOpened] = useState(false);
  const [removed, setRemoved] = useState(false);
  return (
    <div className="v-test">
      <small>{zh ? "示意 · 把两次故障放在一起" : "Illustration combining two failures"}</small>
      <div className="v-cabinet" data-open={opened}>
        <div className="v-tray">
          <div className="v-print" />
          {!removed && <div className="v-board" />}
          <button
            onClick={() => setOpened(!opened)}
            aria-expanded={opened}
            aria-label={
              zh ? (opened ? "推回抽屉" : "拉开抽屉") : opened ? "Close drawer" : "Open drawer"
            }
          >
            {opened ? (zh ? "推回去" : "Close") : zh ? "拉开抽屉" : "Open drawer"}
          </button>
        </div>
      </div>
      <div role="status">
        {!opened
          ? zh
            ? "抽屉关着。"
            : "The drawer is closed."
          : removed
            ? zh
              ? "现在能看见鲸了。抽屉的开关状态没变。"
              : "Now you can see the whale. The drawer is still open."
            : zh
              ? "检查通过，抽屉开了。画呢？"
              : "Check passed. Drawer open. Where’s the print?"}
      </div>
      <button disabled={!opened} onClick={() => setRemoved(!removed)}>
        {removed ? (zh ? "放回挡板" : "Replace panel") : zh ? "移走挡板" : "Remove panel"}
      </button>
    </div>
  );
}

function Preference({ zh }: { zh: boolean }) {
  const [repeated, setRepeated] = useState(false);
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  return (
    <div className="v-test">
      <small>
        {zh ? "页面实验 · 只试这一次提议，不保存偏好" : "Local experiment · one proposal, nothing saved"}
      </small>
      <p>{zh ? "助手提议做一个河村渡运的场景。" : "The assistant proposes a ferry scene."}</p>
      <button disabled={repeated} onClick={() => setRepeated(true)}>
        {zh ? "让机器复述 100 次" : "Repeat 100 times"}
      </button>
      <button aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>
        {zh ? "我确认一次" : "I confirm once"}
      </button>
      <button aria-pressed={answer === "no"} onClick={() => setAnswer("no")}>
        {zh ? "我没兴趣" : "Not interested"}
      </button>
      <div role="status">
        {zh
          ? `机器复述 ${repeated ? 100 : 0} 次，人表态 ${answer ? 1 : 0} 次。`
          : `Machine repetitions: ${repeated ? 100 : 0}. Human responses: ${answer ? 1 : 0}. `}
        {answer === "yes"
          ? zh
            ? "可以试做这一次。还不能说我一直喜欢渡运。"
            : "Try this one scene. It doesn’t establish a lasting preference."
          : answer === "no"
            ? zh
              ? "搁置这个题目。别把整类游戏也删了。"
              : "Set this idea aside. Keep the rest of the genre."
            : zh
              ? "只有机器提过，先问我。"
              : "Only the machine suggested it. Ask me first."}
      </div>
      <button
        onClick={() => {
          setRepeated(false);
          setAnswer(null);
        }}
      >
        {zh ? "重来" : "Reset"}
      </button>
    </div>
  );
}

const sceneId = (id: string, index: number) => (index ? id + "-" + (index + 1) : id);
const stops = [
  "echo",
  ...chapters.flatMap((c) => scenes[c.id].map((_, i) => sceneId(c.id, i))),
  "horizon",
];
const labels = ["OpenClaw", "RLM", "RingBook", "竹子 · wode", "生生", "Becoming", "Freestyle"];
const views: Record<string, string[][]> = {
  wake: [
    ["执行大纲", "Notebook"],
    ["分派", "Delegation"],
  ],
  memory: [
    ["记忆文件", "Files"],
    ["按需读", "Read"],
  ],
  space: [
    ["书园", "Park"],
    ["展厅", "Exhibit"],
    ["原文", "Source"],
  ],
  choice: [
    ["东郊", "Outskirts"],
    ["追溯", "Trace"],
    ["手改", "Edit"],
  ],
  sight: [
    ["夜港", "Harbour"],
    ["作品", "Works"],
  ],
  voice: [
    ["水路", "Waterway"],
    ["迷茫后", "After confusion"],
  ],
  desk: [
    ["车票", "Ticket"],
    ["局部接通", "Partial"],
    ["全部接通", "Full"],
  ],
};
const route = [
  [8, 38],
  [22, 26],
  [36, 42],
  [50, 30],
  [64, 39],
  [78, 24],
  [92, 36],
];
const narrow = [
  [13, 16],
  [38, 11],
  [62, 18],
  [87, 12],
  [77, 61],
  [50, 56],
  [22, 63],
];

function engraving(i: number) {
  return {
    backgroundImage: `url(/voyage/plates-${i < 4 ? 1 : 2}.webp)`,
    backgroundPosition: `${(i % 2) * 100}% ${Math.floor((i % 4) / 2) * 100}%`,
  };
}

function Chart({ l }: { l: number }) {
  const [port, setPort] = useState(0);
  return (
    <nav className="v-route" onMouseLeave={() => setPort(0)} aria-label={l ? "Chapters" : "章节"}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 31 Q4 40 8 38 C14 36 16 26 22 26 S30 42 36 42 S44 30 50 30 S58 39 64 39 S72 24 78 24 S86 36 92 36 Q96 36 100 25" />
        <path d="M0 10 Q6 17 13 16 C24 15 27 11 38 11 S51 18 62 18 S76 12 87 12 C103 12 103 63 77 61 S64 56 50 56 S34 63 22 63 Q9 63 0 56" />
      </svg>
      {chapters.map((c, i) => (
        <a
          key={c.id}
          href={"#" + c.id}
          onMouseEnter={() => setPort(i)}
          onFocus={() => setPort(i)}
          style={
            {
              "--x": route[i][0] + "%",
              "--y": route[i][1] + "%",
              "--mx": narrow[i][0] + "%",
              "--my": narrow[i][1] + "%",
            } as React.CSSProperties
          }
        >
          {i === port && (
            <svg viewBox="0 0 48 48" className="v-boat" aria-hidden="true">
              <path d="M23 1v36H4Q16 24 23 1M26 8l16 28H26" fill="#fff3cc" />
              <path d="M25 1l16 3-16 3M1 38h46l-9 7H10Z" fill="#ef541a" />
            </svg>
          )}
          <i style={engraving(i)} />
          <b>{c.name[l]}</b>
          <span>{c.date[l]}</span>
          <em>{l && i === 3 ? "Zhuzi · wode" : l && i === 4 ? "Shengsheng" : labels[i]}</em>
        </a>
      ))}
    </nav>
  );
}

export function Voyage({ lang, onLangChange, theme, onThemeToggle }: Props) {
  const zh = lang === "zh";
  const l = zh ? 0 : 1;
  const [selected, setSelected] = useState<Scene | null>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(-1);
  const [compact, setCompact] = useState(() => window.innerWidth <= 900 || window.innerHeight < 630);
  const [away, setAway] = useState(false);

  useEffect(() => {
    function update() {
      setCompact(window.innerWidth <= 900 || window.innerHeight < 630);
      setAway(window.scrollY > window.innerHeight * 0.55);
      setAt(
        stops.filter(
          (id) => document.getElementById(id)!.getBoundingClientRect().top < window.innerHeight * 0.45,
        ).length - 1,
      );
    }
    function pause(event: Event) {
      if (
        event instanceof KeyboardEvent &&
        !["ArrowDown", "ArrowUp", "PageUp", "PageDown", "Home", "End", "Escape", " "].includes(event.key)
      )
        return;
      if (
        event instanceof KeyboardEvent &&
        event.target instanceof HTMLButtonElement &&
        event.key === " "
      )
        return;
      setPlaying(false);
    }
    // The browser can resolve a fragment before React mounts the chapters.
    const chapter = window.location.hash.slice(1);
    if (stops.includes(chapter) && !window.scrollY) {
      document.getElementById(chapter)?.scrollIntoView();
    }
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update);
    window.addEventListener("wheel", pause);
    window.addEventListener("touchmove", pause);
    window.addEventListener("keydown", pause);
    document.addEventListener("visibilitychange", pause);
    document.addEventListener("freeze", pause);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("wheel", pause);
      window.removeEventListener("touchmove", pause);
      window.removeEventListener("keydown", pause);
      document.removeEventListener("visibilitychange", pause);
      document.removeEventListener("freeze", pause);
    };
  }, []);

  function go(i: number) {
    document.getElementById(stops[i])?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const next = document.getElementById(stops[at + 1]);
      if (!next) return setPlaying(false);
      if (next.getBoundingClientRect().top > window.innerHeight + 24) {
        window.scrollBy({ top: window.innerHeight * 0.72, behavior: "auto" });
      } else {
        go(at + 1);
        if (at + 1 === stops.length - 1) setPlaying(false);
      }
    }, 19000);
    return () => window.clearInterval(timer);
  }, [playing, at]);

  const activeId = stops[at]?.split("-")[0];
  return (
    <main className="voyage" lang={lang}>
      <link
        rel="icon"
        href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23046397'/%3E%3Cpath fill='%23fff3cc' d='M16 2v20H4zm2 4v16h10z'/%3E%3Cpath fill='%23ef541a' d='M2 24h28l-5 5H7z'/%3E%3C/svg%3E"
      />
      <header id="sea" onClick={() => setPlaying(false)}>
        <img
          className="v-whale"
          src="/voyage/whale.webp"
          alt={zh ? "一头巨鲸背着城市跃出海面" : "A whale carrying a city above the sea"}
        />
        <nav className="v-nav">
          <a href="#sea" className="v-brand">
            <svg viewBox="0 0 40 38" aria-hidden="true">
              <circle cx="28" cy="10" r="6" fill="#ffdb75" />
              <path d="M16 1v22H2Q12 15 16 1m3 6v16h13Z" fill="currentColor" />
              <path d="M2 25h34l-7 5H9Z" fill="#ef541a" />
              <path d="M1 34q4 3 9 0t9 0t9 0t9 0" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
            wordm.us
          </a>
          <a
            href="#voice"
            onClick={() => {
              const transcript = document.querySelector<HTMLDetailsElement>(".v-transcript");
              if (transcript) transcript.open = true;
            }}
          >
            {zh ? "对话" : "Talk"}
          </a>
          <a href={`/projects?lang=${lang}`}>{zh ? "作品" : "Projects"}</a>
          <a href={`/blog?lang=${lang}`}>{zh ? "文章" : "Writing"}</a>
          <a href={`/?view=about&lang=${lang}`}>{zh ? "关于" : "About"}</a>
          <button onClick={() => onLangChange(zh ? "en" : "zh")}>{zh ? "EN" : "中文"}</button>
          <button aria-label={zh ? "切换主题" : "Toggle theme"} onClick={onThemeToggle}>
            <ThemeModeIcon mode={theme} />
          </button>
        </nav>
        <div className="v-title">
          <div>
            {zh ? "简永杰" : "Jian Yongjie"} <i /> 2026
          </div>
          <h1>
            {zh ? (
              <>
                机器如何
                <br />
                长出心智？
              </>
            ) : (
              <>
                How does a <br />
                machine grow <br />a mind?
              </>
            )}
          </h1>
          <p>
            <a
              href={`/blog?lang=${lang}&article=frome-2026-06-05-21-21`}
              title={zh ? "《机器回到世界里》 · 6 月 5 日" : "June 5 · Back in the world"}
            >
              {zh ? (
                <>
                  “我想让机器回到世界里去，
                  <br />
                  回到与人合一的境界上去。”
                </>
              ) : (
                <>
                  “I want the machine back in the world,
                  <br />
                  at one with the people in it.”
                </>
              )}
            </a>
          </p>
        </div>
        <Chart l={l} />
      </header>
      <div className={"v-controls" + (away ? " away" : "")}>
        {away && (
          <a href="#sea" onClick={() => setPlaying(false)}>
            ↑ {zh ? "航线" : "Map"}
          </a>
        )}
        {away && (
          <nav className="v-chapter-map" aria-label={zh ? "跳读" : "Jump to chapter"}>
            {chapters.map((c, i) => (
              <a
                key={c.id}
                href={"#" + c.id}
                onClick={() => setPlaying(false)}
                aria-current={activeId === c.id ? "step" : undefined}
              >
                <em>0{i + 1}</em> {c.name[l]}
              </a>
            ))}
          </nav>
        )}
        <button
          className="v-play"
          onClick={() => {
            if (!playing && (!away || at < 0 || at >= stops.length - 1)) go(0);
            setPlaying(!playing);
          }}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 3h4v14H5zm7 0h4v14h-4z" : "M4 2l14 8-14 8z"} />
          </svg>
          {playing ? (zh ? "暂停演示" : "Pause") : zh ? "播放演示" : "Play tour"}
        </button>
        <Sound zh={zh} />
        {!away && (
          <button
            className="v-open"
            onClick={() => {
              setPlaying(false);
              setSelected(scenes.voice[0]);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="1" />
              <path d="m4 16 5-5 4 4 3-3 5 5" />
              <circle cx="16" cy="9" r="1" />
            </svg>
            {zh ? "项目实景" : "Screens"}
          </button>
        )}
        {away && at >= 0 && at < stops.length - 1 && (
          <a
            href={"#" + stops[at + 1]}
            aria-label={zh ? "下一幕" : "Next scene"}
            onClick={() => setPlaying(false)}
          >
            ↓
          </a>
        )}
      </div>
      {selected && (
        <Gallery scene={selected} lang={lang} onClose={() => setSelected(null)} onSelect={setSelected} />
      )}
      <div onClick={() => setPlaying(false)}>
        <Echo zh={zh} />
        {chapters.map((c, i) => {
          const steps = scenes[c.id];
          const current = steps.findIndex((_, k) => sceneId(c.id, k) === stops[at]);
          const frame = current >= 0 ? current : at > stops.indexOf(c.id) ? steps.length - 1 : 0;
          const showArt = (k: number) => (
            <div className="v-art" data-frame={sceneId(c.id, k)}>
              {(!compact || k === 0) && (
                <div className="v-running">
                  <div className="v-engraving" aria-hidden="true" style={engraving(i)} />
                  <div>
                    <small>
                      0{i + 1} {c.name[l]} ／ {c.date[l]}
                    </small>
                    <h2>{c.title[l]}</h2>
                  </div>
                </div>
              )}
              <nav className="v-strips" aria-label={zh ? "本章界面" : "Chapter views"}>
                <strong>{steps[k].project}</strong>
                {steps.map((_, j) => (
                  <a key={j} href={"#" + sceneId(c.id, j)} aria-current={j === k ? "step" : undefined}>
                    {views[c.id][j][l]}
                  </a>
                ))}
              </nav>
              <Screen key={k} scene={steps[k]} lang={lang} onSelect={setSelected} />
            </div>
          );
          return (
            <section key={c.id} className="v-chapter" aria-label={c.title[l]}>
              {!compact && showArt(frame)}
              <div className="v-pages">
                {steps.map((scene, j) => {
                  const id = sceneId(c.id, j);
                  const last = j === steps.length - 1;
                  const explanation = (
                    <>
                      <h3>{scene.heading[l]}</h3>
                      <p>{scene.body[l]}</p>
                    </>
                  );
                  return (
                    <article key={id} id={id} tabIndex={-1} className="v-spread">
                      {compact && showArt(j)}
                      <div className="v-copy">
                        <Citation scene={scene} lang={lang} />
                        {scene.source === 20 && !playing ? (
                          <WhoAsked zh={zh}>{explanation}</WhoAsked>
                        ) : (
                          explanation
                        )}
                        {scene.test === "drawer" && <Drawer zh={zh} />}
                        {scene.test === "preference" && <Preference zh={zh} />}
                        {scene.test === "sound" && <Door zh={zh} />}
                        {scene.source === 20 && <Conversation zh={zh} />}
                        {c.id === "choice" && j > 0 && (
                          <a
                            className="v-proof"
                            href="https://github.com/LiDeChi/wode/blob/2f9f77a179bef3aed70535a40edede5ce624a501/docs/stage1-acceptance.md"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {zh ? "核对《数字世界》逐步验收" : "Check the acceptance walk-through"} ↗
                          </a>
                        )}
                        {last && (
                          <>
                            <details>
                              <summary>
                                {zh ? "再往下查" : "Further notes"} · {c.projects}
                              </summary>
                              <p>{c.note[l]}</p>
                            </details>
                            <div className="v-links">
                              <a href={`/blog?lang=${lang}&article=${c.article}`}>
                                {zh ? "延伸阅读" : "Related essay"} ↗
                              </a>
                              {c.works.map((key) => (
                                <a
                                  key={key}
                                  href={
                                    key === "zhuzi" ? "/zhuzi/" : `/projects?lang=${lang}&card=${key}`
                                  }
                                >
                                  {works[key][l] ?? works[key][0]} ↗
                                </a>
                              ))}
                            </div>
                          </>
                        )}
                        <a
                          className="v-next"
                          href={"#" + (last ? (chapters[i + 1]?.id ?? "horizon") : sceneId(c.id, j + 1))}
                        >
                          ↓{" "}
                          {last
                            ? (chapters[i + 1]?.name[l] ?? (zh ? "尾声" : "Epilogue"))
                            : scenes[c.id][j + 1].heading[l]}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
        <section id="horizon">
          <div className="v-plate" />
          <div className="v-copy">
            <small>{zh ? "尾声" : "Epilogue"}</small>
            <h2>{zh ? "它该记住我多久？" : "How long should it remember me?"}</h2>
            <p>
              {zh
                ? "假如下个月，我主动请它做一条渡船。它还记得我十二月那句“为什么是河村渡运？”这回它会把船藏起来，还是会记得，那天我质疑的是谁替我选了题？"
                : "Suppose next month I ask it to build me a ferry. It remembers that question from December. Will it hide the boat from me, or will it remember that I was questioning who got to choose?"}
            </p>
            <div className="v-links">
              <a href="#sea">↑ {zh ? "回到航线" : "Back to the map"}</a>
              <a href={`/projects?lang=${lang}`}>{zh ? "全部作品" : "Projects"}</a>
              <a href={`/blog?lang=${lang}`}>{zh ? "文章" : "Writing"}</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
