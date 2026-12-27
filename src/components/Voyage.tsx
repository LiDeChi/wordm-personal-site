import { useEffect, useRef, useState } from "react";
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
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="v-test">
      <small>{zh ? "页面内示意 · 不保存偏好" : "Local example · nothing is saved"}</small>
      <p>{zh ? "机器提议：“下次还喝乌龙茶吧。”" : "Machine suggestion: “Let’s have oolong again.”"}</p>
      <button disabled={repeated} onClick={() => setRepeated(true)}>
        {zh ? "让机器复述 100 次" : "Repeat 100 times"}
      </button>
      <button disabled={confirmed} onClick={() => setConfirmed(true)}>
        {zh ? "我确认一次" : "I confirm once"}
      </button>
      <div role="status">
        {zh
          ? `机器复述 ${repeated ? 100 : 0} 次，我确认 ${Number(confirmed)} 次。`
          : `Machine repeats: ${repeated ? 100 : 0}. My confirmations: ${Number(confirmed)}. `}
        {confirmed
          ? zh
            ? "下次可以按我的偏好推荐乌龙茶。"
            : "Oolong is now my confirmed preference."
          : zh
            ? "我的偏好仍然未知。"
            : "My preference is still unknown."}
      </div>
      <button
        onClick={() => {
          setRepeated(false);
          setConfirmed(false);
        }}
      >
        {zh ? "重来" : "Reset"}
      </button>
    </div>
  );
}

const stops = [...chapters.map((c) => c.id), "horizon"];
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

function Chart({ l }: { l: number }) {
  return (
    <nav className="v-route" aria-label={l ? "Chapters" : "章节"}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 31 Q4 40 8 38 C14 36 16 26 22 26 S30 42 36 42 S44 30 50 30 S58 39 64 39 S72 24 78 24 S86 36 92 36 Q96 36 100 25" />
        <path d="M0 10 Q6 17 13 16 C24 15 27 11 38 11 S51 18 62 18 S76 12 87 12 C103 12 103 63 77 61 S64 56 50 56 S34 63 22 63 Q9 63 0 56" />
      </svg>
      {chapters.map((c, i) => (
        <a
          key={c.id}
          href={"#" + c.id}
          style={
            {
              "--x": route[i][0] + "%",
              "--y": route[i][1] + "%",
              "--mx": narrow[i][0] + "%",
              "--my": narrow[i][1] + "%",
            } as React.CSSProperties
          }
        >
          {i === 0 && (
            <svg viewBox="0 0 48 48" className="v-boat" aria-hidden="true">
              <path d="M23 1v36H4Q16 24 23 1M26 8l16 28H26" fill="#fff3cc" />
              <path d="M25 1l16 3-16 3M1 38h46l-9 7H10Z" fill="#ef541a" />
            </svg>
          )}
          <i />
          <b>{c.name[l]}</b>
          <span>{c.date[l]}</span>
        </a>
      ))}
    </nav>
  );
}

export function Voyage({ lang, onLangChange, theme, onThemeToggle }: Props) {
  const zh = lang === "zh";
  const l = zh ? 0 : 1;
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(-1);
  const [away, setAway] = useState(false);

  useEffect(() => {
    function update() {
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
    window.addEventListener("scroll", update);
    window.addEventListener("wheel", pause);
    window.addEventListener("touchmove", pause);
    window.addEventListener("keydown", pause);
    document.addEventListener("visibilitychange", pause);
    document.addEventListener("freeze", pause);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("wheel", pause);
      window.removeEventListener("touchmove", pause);
      window.removeEventListener("keydown", pause);
      document.removeEventListener("visibilitychange", pause);
      document.removeEventListener("freeze", pause);
    };
  }, []);

  function go(i: number) {
    document
      .getElementById(stops[i])
      ?.scrollIntoView({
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
        if (at + 1 === chapters.length) setPlaying(false);
      }
    }, 14000);
    return () => window.clearInterval(timer);
  }, [playing, at]);

  return (
    <main className="voyage" lang={lang}>
      <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23046397'/%3E%3Cpath fill='%23fff3cc' d='M16 2v20H4zm2 4v16h10z'/%3E%3Cpath fill='%23ef541a' d='M2 24h28l-5 5H7z'/%3E%3C/svg%3E" />
      <header id="sea" onClick={() => setPlaying(false)}>
        <img
          className="v-whale"
          src="/voyage/whale.webp"
          alt={zh ? "一头巨鲸背着城市跃出海面" : "A whale carrying a city above the sea"}
        />
        <nav className="v-nav">
          <a href="#sea" className="v-brand">
            wordm.us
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
            {zh ? (
              <>
                从让它醒来，到等它改变主意。
                <br />
                这一年，我换了七次问法。
              </>
            ) : (
              <>
                From waking up to changing its mind.
                <br />
                One year, seven turns in my thinking.
              </>
            )}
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
        <button
          className="v-play"
          onClick={() => {
            if (!playing && (at < 0 || at >= chapters.length)) go(0);
            setPlaying(!playing);
          }}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 3h4v14H5zm7 0h4v14h-4z" : "M4 2l14 8-14 8z"} />
          </svg>
          {playing ? (zh ? "暂停演示" : "Pause") : zh ? "播放演示" : "Play tour"}
        </button>
        <Sound zh={zh} />
      </div>
      <div onClick={() => setPlaying(false)}>
        {chapters.map((c, i) => (
          <section key={c.id} id={c.id} tabIndex={-1}>
            <div
              className="v-plate"
              style={{
                backgroundImage: `url(/voyage/plates-${i < 4 ? 1 : 2}.webp)`,
                backgroundPosition: `${(i % 2) * 100}% ${Math.floor((i % 4) / 2) * 100}%`,
              }}
            />
            <div className="v-copy">
              <small>
                0{i + 1} {c.name[l]} / {c.date[l]}
              </small>
              <h2>{c.title[l]}</h2>
              <p>{c.story[l]}</p>
              <p>{c.turn[l]}</p>
              {c.id === "sight" && <Drawer zh={zh} />}
              {c.id === "voice" && <Preference zh={zh} />}
              <details>
                <summary>
                  {c.id === "sight" || c.id === "voice"
                    ? zh
                      ? "后来我怎么查？"
                      : "What did I check next?"
                    : c.reveal[l]}
                </summary>
                <p>{c.note[l]}</p>
                <small>{c.projects}</small>
                <div className="v-links">
                  <a href={`/blog?lang=${lang}&article=${c.article}`}>
                    {zh ? "读原文" : "Read essay"} ↗
                  </a>
                  {c.works.map((key) => (
                    <a
                      key={key}
                      href={key === "zhuzi" ? "/zhuzi/" : `/projects?lang=${lang}&card=${key}`}
                    >
                      {works[key][l] ?? works[key][0]} ↗
                    </a>
                  ))}
                </div>
              </details>
              <a href={"#" + stops[i + 1]} className="v-next">
                ↓ {chapters[i + 1]?.name[l] ?? (zh ? "尾声" : "Epilogue")}
              </a>
            </div>
          </section>
        ))}
        <section id="horizon">
          <div className="v-plate" />
          <div className="v-copy">
            <small>{zh ? "尾声" : "Epilogue"}</small>
            <h2>{zh ? "它该记住我多久？" : "How long should it remember me?"}</h2>
            <p>
              {zh
                ? "昨天我说“先别打扰我”，是因为那时我正忙。明天我也许正等它来问。它要凭什么分清，哪句话只管当时，哪句话值得带到下一次？"
                : "Yesterday I said “Don’t interrupt” because I was busy. Tomorrow I might be waiting for it to ask. How could it tell which words were meant for that moment and which should carry over?"}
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
