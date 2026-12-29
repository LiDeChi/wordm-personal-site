import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  CAUSAL_MONUMENTS as works,
  FEATURE,
  getMonumentById,
  type CausalMonument,
  type CausalNodeId,
  type CausalVisual,
  type ProjectPassage,
} from "../data/causalLandscape";
import { PERSONAL_PROJECTS } from "../data/fountFields";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MemoryLightbox } from "./MemoryLightbox";
import { LifeTree } from "./LifeTree";
import "./MemoryField.css";
import "./CausalPanorama.css";

interface CausalPanoramaProps {
  lang: Lang;
  activeNodeId: CausalNodeId | null;
  initialFocalEra?: 0 | 1 | 2 | 3 | 4;
  onSelectNode: (id: CausalNodeId | null) => void;
  onOpenArticle: (articleId: string) => void;
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="25" height="20" viewBox="0 0 25 20" fill="none" stroke="currentColor"
      strokeWidth="1.4" aria-hidden="true" style={{ transform: back ? "rotate(180deg)" : undefined }}>
      <path d="M2 10h20m-7-7 7 7-7 7" />
    </svg>
  );
}

function RelatedWorks({ lang, onSelectNode }: Pick<CausalPanoramaProps, "lang" | "onSelectNode">) {
  return (
    <div className="cp-routes">
      {FEATURE.chapters.map((chapter, index) => (
        <section key={chapter.en}>
          <h3>{chapter[lang]}</h3>
          {works.filter(work => work.chapter === index).map(work => (
            <button type="button" key={work.id} onClick={() => onSelectNode(work.id)}>
              <small>{work.period[lang]}</small>
              <strong>{work.title[lang]}</strong>
              <span>{work.story[0].lead[lang]}</span>
            </button>
          ))}
        </section>
      ))}
    </div>
  );
}

function Passage({ passage, lang }: { passage: ProjectPassage; lang: Lang }) {
  const zh = lang === "zh";
  const { date, source, conversation, quote, lead, body, emphasis, followUp } = passage;
  return (
    <div className="cp-passage">
      <strong>{lead[lang]}</strong>
      <p>{body[lang]}</p>
      <p><em>{emphasis[lang]}</em></p>
      <figure>
        <blockquote>{quote[lang]}</blockquote>
        <figcaption>
          {source === "article"
            ? (zh ? "简永杰" : "Jian Yongjie")
            : (zh ? `简永杰写给 ${source}` : `Jian Yongjie to ${source}`)}
          {!zh && " · translated from Chinese"}
          {" · "}<time dateTime={date}>{date.replaceAll("-", ".")}</time>
          {(zh || source === "article") && <span>{source === "Codex" ? ` · ${conversation}` : `《${conversation}》`}</span>}
        </figcaption>
      </figure>
      <p>{followUp[lang]}</p>
    </div>
  );
}

interface PictureProps {
  work: CausalMonument;
  lang: Lang;
  index: number;
  setIndex: (next: number) => void;
}

function passageFor(work: CausalMonument, picture: CausalVisual) {
  return work.story[picture.passage ?? 0] ?? work.story[0];
}

function Reflections({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="cp-direction">
      <h3>{zh ? "我希望生生怎样长大" : "How I hope ShengSheng will grow"}</h3>
      {FEATURE.reflections.map(({ name, purpose }) => (
        <p key={name.en}><strong>{name[lang]}</strong>{purpose[lang]}</p>
      ))}
    </section>
  );
}

function Story({ work, index, lang }: Omit<PictureProps, "setIndex">) {
  const first = passageFor(work, work.gallery[index]);
  return (
    <>
      <Passage passage={first} lang={lang} />
      {work.id === "a1" && <Reflections lang={lang} />}
      {work.story.filter(passage => passage !== first).map(passage => (
        <Passage key={passage.quote.zh} passage={passage} lang={lang} />
      ))}
    </>
  );
}

function PictureFrame({ work, lang, index, setIndex, open, priority }: PictureProps & {
  open: () => void;
  priority: boolean;
}) {
  const reel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; index: number } | null>(null);
  const total = work.gallery.length;

  // Touch and trackpads use native horizontal paging. Only mouse dragging needs a handler.
  function page(next: number) {
    const el = reel.current;
    if (!el) return;
    const target = (next + total) % total;
    el.scrollTo({
      left: target * el.clientWidth,
      behavior: Math.abs(target - index) > 1 || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useLayoutEffect(() => {
    const el = reel.current;
    if (!el || drag.current) return;
    // The enlarged viewer can also change the selected picture.
    if (Math.round(el.scrollLeft / el.clientWidth) !== index) el.scrollLeft = index * el.clientWidth;
    if (el.contains(document.activeElement)) {
      el.querySelectorAll("button")[index]?.focus({ preventScroll: true });
    }
  }, [index]);

  const zh = lang === "zh";
  const passage = work.story[0];

  return (
    <>
      <div className="cp-art">
        <div className="cp-frame">
          <div ref={reel} className="cp-reel"
            onScroll={({ currentTarget: el }) => {
              if (!drag.current) {
                const i = Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)));
                if (i !== index) setIndex(i);
              }
            }}
            onPointerDown={event => {
              if (event.pointerType === "mouse" && event.button === 0) drag.current = { x: event.clientX, index };
            }}
            onPointerMove={event => {
              const start = drag.current;
              if (!start || event.buttons !== 1) return;
              const el = event.currentTarget;
              const dx = start.x - event.clientX;
              if (Math.abs(dx) < 5 && !el.hasPointerCapture(event.pointerId)) return;
              el.setPointerCapture(event.pointerId);
              el.classList.add("is-dragging");
              el.scrollLeft = start.index * el.clientWidth + dx;
            }}
            onPointerUp={event => {
              const start = drag.current;
              drag.current = null;
              const el = event.currentTarget;
              if (!start || !el.hasPointerCapture(event.pointerId)) return;
              el.classList.remove("is-dragging");
              const dx = start.x - event.clientX;
              const steps = Math.abs(dx) > 32 ? Math.sign(dx) : 0;
              page(Math.min(total - 1, Math.max(0, start.index + steps)));
            }}
            onPointerCancel={event => {
              drag.current = null;
              event.currentTarget.classList.remove("is-dragging");
            }}
            onKeyDown={event => {
              if (total === 1 || event.altKey || event.ctrlKey || event.metaKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
              event.preventDefault();
              page(index + (event.key === "ArrowLeft" ? -1 : 1));
            }}>
            {work.gallery.map((item, i) => (
              <button type="button" className="cp-picture" key={item.id} aria-haspopup="dialog"
                aria-label={work.title[lang] + " · " + item.alt[lang]} tabIndex={index === i ? 0 : -1}
                onClick={() => { setIndex(i); open(); }}>
                <img src={item.src} alt={item.alt[lang]} draggable={false} className={item.tall ? "is-tall" : undefined}
                  loading={priority && i === 0 ? "eager" : "lazy"} fetchPriority={priority && i === 0 ? "high" : "low"} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="cp-label">
        <div className="cp-chapter">{FEATURE.chapters[work.chapter][lang]}</div>
        <div className="cp-name">
          <button type="button" className="cp-title" onClick={open} aria-haspopup="dialog">
            {work.title[lang]} <span aria-hidden="true">↗</span>
          </button>
          <small>{work.period[lang]}</small>
          {total > 1 && <div className="cp-photos" role="group" aria-label={zh ? "切换画面" : "Switch pictures"}>
            <button type="button" aria-label={zh ? "上一张图" : "Previous image"} onClick={() => page(index - 1)}>‹</button>
            <span aria-live="polite">{index + 1} / {total}</span>
            <button type="button" aria-label={zh ? "下一张图" : "Next image"} onClick={() => page(index + 1)}>›</button>
          </div>}
        </div>
        <div className="cp-summary">
          <p><strong>{passage.lead[lang]}</strong>{!zh && " "}{passage.body[lang]}</p>
          <p>{passage.emphasis[lang]}</p>
        </div>
      </div>
    </>
  );
}

function WorkDetail({ work, lang, onSelectNode, onOpenArticle, index, setIndex }: CausalPanoramaProps & PictureProps) {
  const [zoomHost, setZoomHost] = useState<HTMLDialogElement | null>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);
  const frame = work.gallery[index];
  const zh = lang === "zh";
  const groups = [
    { title: zh ? "早期项目" : "Earlier projects", links: CAUSAL_EDGES.filter(e => e.to === work.id) },
    { title: zh ? "后续项目" : "Later projects", links: CAUSAL_EDGES.filter(e => e.from === work.id) },
  ];

  return (
    <>
      <div className="cp-detail" inert={!!zoomHost}>
        <div className="cp-evidence">
          <figure>
            <button type="button" className="cp-zoom" ref={zoomButton}
              aria-label={zh ? "放大图片" : "Enlarge image"}
              onClick={event => setZoomHost(event.currentTarget.closest("dialog"))}>
              <img src={frame.src} alt={frame.alt[lang]} />
              <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" fill="none" aria-hidden="true">
                <path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5" />
              </svg>
            </button>
            <figcaption><strong>{frame.alt[lang]}</strong> {frame.caption[lang]}</figcaption>
          </figure>
          {work.gallery.length > 1 && <div className="cp-thumbnails">
            {work.gallery.map((item, i) => (
              <button type="button" key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
                <img src={item.src} alt={item.alt[lang]} />
              </button>
            ))}
          </div>}
        </div>
        <div className="cp-story">
          <Story work={work} index={index} lang={lang} />
          {groups.map(({ title, links }) => links.length > 0 && (
            <section key={title}>
              <h3>{title}</h3>
              {links.map(edge => {
                const peer = getMonumentById(edge.from === work.id ? edge.to : edge.from);
                return (
                  <button type="button" className="cp-related" key={peer.id} onClick={() => onSelectNode(peer.id)}>
                    <strong>{peer.title[lang]} ↗</strong>
                    <span>{edge.reason[lang]}</span>
                  </button>
                );
              })}
            </section>
          ))}
          <div className="cp-portals">
            {work.portals.map(({ kind, target, label }) => (
              <button type="button" key={target} onClick={() => {
                if (kind === "article") return onOpenArticle(target);
                const href = kind === "project-card"
                  ? PERSONAL_PROJECTS.find(field => field.key === target)?.href
                  : target;
                if (href) window.location.assign(withSiteParams(href, { lang }));
              }}>{label[lang]} ↗</button>
            ))}
          </div>
        </div>
      </div>
      {zoomHost && (
        <MemoryLightbox
          portalTarget={zoomHost}
          specimens={work.gallery.map(item => ({ ...item, source: work.period }))}
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          index={index}
          onIndexChange={setIndex}
          onClose={() => {
            setZoomHost(null);
            requestAnimationFrame(() => zoomButton.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </>
  );
}

export function CausalPanorama(props: CausalPanoramaProps) {
  const { lang, activeNodeId, initialFocalEra = 0, onSelectNode } = props;
  const zh = lang === "zh";
  const wall = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastWork = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [overview, setOverview] = useState<"timeline" | "essay" | null>(null);
  const [pictures, setPictures] = useState<Partial<Record<CausalNodeId, number>>>({});
  function selectPicture(id: CausalNodeId, index: number) {
    setPictures(previous => previous[id] === index ? previous : { ...previous, [id]: index });
  }
  const [current, setCurrent] = useState(() => !activeNodeId && !initialFocalEra ? -1 : works.findIndex(work =>
    activeNodeId ? work.id === activeNodeId : work.eraIndex === initialFocalEra,
  ));
  const [atStart, setAtStart] = useState(current === -1);
  const active = activeNodeId && getMonumentById(activeNodeId);
  const modal = activeNodeId ?? overview;
  const overviewTitle = zh ? "项目年表" : "Timeline";

  const goTo = useCallback((i: number, animate = true) => {
    const rail = wall.current;
    const item = frames.current[i];
    if (!rail || (i >= 0 && !item)) return;
    const left = item ? item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2 : 0;
    const smooth = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left, behavior: smooth ? "smooth" : "instant" });
  }, []);

  // Keep the same exhibit in view when the wall changes size or a deep link opens.
  const position = useRef(current);
  useLayoutEffect(() => {
    const rail = wall.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => goTo(position.current, false));
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute("data-clipped", entry.intersectionRatio < 0.96);
    }, { root: rail, threshold: 0.96 });
    frames.current.forEach(frame => { if (frame) visibility.observe(frame); });
    observer.observe(rail);
    goTo(position.current, false);
    return () => { observer.disconnect(); visibility.disconnect(); };
  }, [goTo]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!modal) {
      panel.close();
      // Following a link in the dialog can move the original opener off screen.
      if (document.activeElement?.closest(".cp-work")) {
        lastWork.current?.querySelector<HTMLButtonElement>(".cp-picture:not([tabindex='-1'])")?.focus({ preventScroll: true });
      }
      return;
    }
    if (activeNodeId) {
      const i = works.findIndex(work => work.id === activeNodeId);
      const item = frames.current[i];
      const rail = wall.current;
      lastWork.current = item;
      if (rail && item && (item.offsetLeft < rail.scrollLeft || item.offsetLeft + item.offsetWidth > rail.scrollLeft + rail.clientWidth)) {
        goTo(i, false);
      }
    }
    if (panel.open) panel.querySelector<HTMLButtonElement>(".cp-close")?.focus();
    else panel.showModal();
  }, [activeNodeId, modal, goTo]);

  useEffect(() => {
    if (modal) return;
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const i = event.key === "Home" ? -1 : event.key === "End" ? works.length - 1
        : Math.max(-1, position.current + (event.key === "ArrowRight" ? 1 : -1));
      goTo(i);
      if (i < 0) wall.current?.querySelector<HTMLButtonElement>(".cp-invite")?.focus({ preventScroll: true });
      else if (document.activeElement?.closest(".cp-work, .cp-vision")) {
        frames.current[i]?.querySelector<HTMLButtonElement>(".cp-picture:not([tabindex='-1'])")?.focus({ preventScroll: true });
      }
    }
    function scroll(event: WheelEvent) {
      const rail = wall.current;
      if (!rail || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1;
      rail.scrollLeft += event.deltaY * unit;
    }
    const rail = wall.current;
    rail?.addEventListener("wheel", scroll, { passive: false });
    window.addEventListener("keydown", navigate);
    return () => {
      rail?.removeEventListener("wheel", scroll);
      window.removeEventListener("keydown", navigate);
    };
  }, [modal, goTo]);

  function syncPosition() {
    const rail = wall.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft < 1);
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let closest = rail.scrollLeft;
    position.current = -1;
    frames.current.forEach((item, i) => {
      if (!item) return;
      const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center);
      if (distance < closest) {
        closest = distance;
        position.current = i;
      }
    });
    setCurrent(position.current);
  }

  function dismiss() {
    if (activeNodeId) onSelectNode(null);
    else setOverview(null);
  }

  return (
    <section className="cp-root" lang={lang} aria-label={zh ? "项目画廊" : "Project gallery"}>
      <div className="cp-floor" aria-hidden="true" />
      <div ref={wall} className="cp-wall" onScroll={syncPosition}
        onPointerDown={event => {
          if (event.target instanceof Element && event.target.closest(".cp-work, button")) return;
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
        }}
        onPointerMove={event => {
          const start = drag.current;
          const rail = event.currentTarget;
          if (!start || event.buttons !== 1) return;
          const dx = event.clientX - start.x;
          if (!rail.hasPointerCapture(event.pointerId) && Math.abs(dx) < 5) return;
          rail.setPointerCapture(event.pointerId);
          rail.scrollLeft = start.left - dx;
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}>
        <header className="cp-vision">
          <div className="cp-preface">
            <h1>{FEATURE.title[lang]}</h1>
            <p>{FEATURE.opening[lang]}</p>
            <p>{FEATURE.transition[lang]}</p>
            <p>{FEATURE.aspiration[lang]}</p>
            <div className="cp-entries">
              <button type="button" className="cp-invite" onClick={() => goTo(0)}>
                {zh ? "走过十三个项目" : "Explore 13 projects"} <Arrow />
              </button>
              <button type="button" aria-haspopup="dialog" onClick={() => setOverview("essay")}>
                {zh ? "我为什么做生生" : "Why ShengSheng?"}
              </button>
            </div>
          </div>
          <LifeTree />
        </header>
        {works.map((work, i) => (
          <article key={work.id} data-work={work.id} data-current={i === current || undefined} className="cp-work" aria-label={work.title[lang]}
            ref={element => { frames.current[i] = element; }}
            onFocus={event => {
              if (event.target.matches(":focus-visible") && !dialog.current?.open && event.currentTarget.hasAttribute("data-clipped")) goTo(i);
            }}>
            <PictureFrame work={work} lang={lang} priority={i === 0} index={pictures[work.id] ?? 0}
              setIndex={next => selectPicture(work.id, next)} open={() => onSelectNode(work.id)} />
          </article>
        ))}
      </div>

      <nav className="cp-controls" aria-label={zh ? "画廊导航" : "Gallery navigation"}>
        <button type="button" className="cp-overview" aria-haspopup="dialog" onClick={() => setOverview("timeline")}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M2 4h14M2 9h14M2 14h14" />
          </svg>
          {overviewTitle}
        </button>
        <div className="cp-filmstrip">
          {works.map((work, i) => (
            <button type="button" key={work.id} aria-current={i === current ? "true" : undefined}
              onClick={() => goTo(i)} aria-label={zh ? '定位到' + work.title.zh : 'Go to ' + work.title.en}>
              <img src={work.gallery[0].src} alt="" draggable={false} />
              <span aria-hidden="true">{work.title[lang]}</span>
            </button>
          ))}
        </div>
        <div className="cp-paging">
          <button type="button" aria-label={zh ? "上一件" : "Previous work"} disabled={atStart}
            onClick={() => goTo(Math.max(-1, current - 1))}><Arrow back /></button>
          <span aria-live="polite">{current < 0 ? (zh ? "序" : "Intro") : `${current + 1} / ${works.length}`}</span>
          <button type="button" aria-label={zh ? "下一件" : "Next work"} disabled={current === works.length - 1}
            onClick={() => goTo(current + 1)}><Arrow /></button>
        </div>
      </nav>

      <dialog className="cp-dialog" ref={dialog} aria-labelledby="cp-heading"
        onCancel={event => { event.preventDefault(); dismiss(); }}
        onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
        {modal && (
          <div key={modal} className="cp-panel">
            <header>
              <div>
                {active && <small>{active.period[lang]}</small>}
                <h2 id="cp-heading">{active ? active.title[lang] : overview === "essay" ? (zh ? "我为什么做生生" : "Why ShengSheng?") : overviewTitle}</h2>
              </div>
              <button type="button" className="cp-close" onClick={dismiss}>
                {zh ? "收回" : "Close"} <span aria-hidden="true">×</span>
              </button>
            </header>
            {active ? <WorkDetail work={active} {...props} index={pictures[active.id] ?? 0}
              setIndex={next => selectPicture(active.id, next)} /> :
              overview === "essay" ? <div className="cp-essay cp-story">
                <p>{zh
                  ? "假如把我和一个大语言模型的全部对话交给另一个模型，它也能说出我们聊过什么。可共同生活过的两个人，即使忘了当年说过的原话，仍会在彼此身上留下习惯、偏爱，甚至看问题的方式。我想知道，人和机器之间能不能也发生这样的事。"
                  : "Give a new language model our entire correspondence and it could tell me what we discussed. Yet two people who have lived together can forget the words and still carry each other’s habits, tastes and ways of seeing. Could a person and a machine leave that kind of mark on one another?"}</p>
                <Reflections lang={lang} />
                <button className="cp-invite" type="button" onClick={() => {
                  setOverview(null);
                  onSelectNode("a1");
                }}>{zh ? "生生今天的样子" : "ShengSheng today"} <Arrow /></button>
              </div> :
              <RelatedWorks lang={lang} onSelectNode={id => {
                setOverview(null);
                onSelectNode(id);
              }} />}
          </div>
        )}
      </dialog>
    </section>
  );
}
