import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  CAUSAL_LENSES,
  CAUSAL_MONUMENTS as works,
  FINAL_VISION,
  getMonumentById,
  type CausalMonument,
  type CausalNodeId,
} from "../data/causalLandscape";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MemoryLightbox } from "./MemoryLightbox";
import "./MemoryField.css";
import "./CausalPanorama.css";

interface CausalPanoramaProps {
  lang: Lang;
  activeNodeId: CausalNodeId | null;
  initialFocalEra?: 0 | 1 | 2 | 3 | 4;
  onSelectNode: (id: CausalNodeId | null) => void;
  onOpenProject: (projectKey: string) => void;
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
      {CAUSAL_LENSES.map(({ question, nodes }) => (
        <section key={question.en}>
          <h3>{question[lang]}</h3>
          <div>
            {nodes.map((id, index) => (
              <span key={id}>
                {index > 0 && <span aria-hidden="true">←</span>}
                <button type="button" onClick={() => onSelectNode(id)}>{getMonumentById(id).title[lang]}</button>
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function WorkDetail({ work, lang, onSelectNode, onOpenProject, onOpenArticle }: CausalPanoramaProps & { work: CausalMonument }) {
  const [index, setIndex] = useState(0);
  const [zoomHost, setZoomHost] = useState<HTMLDialogElement | null>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);
  const frame = work.gallery[index];
  const zh = lang === "zh";
  const groups = [
    { title: zh ? "一起在做" : "Alongside this", links: CAUSAL_EDGES.filter(e => e.bidirectional && (e.from === work.id || e.to === work.id)) },
    { title: zh ? "从哪里来" : "What led here", links: CAUSAL_EDGES.filter(e => !e.bidirectional && e.to === work.id) },
    { title: zh ? "后来做了什么" : "What came next", links: CAUSAL_EDGES.filter(e => !e.bidirectional && e.from === work.id) },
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
            <figcaption>{frame.caption[lang]}</figcaption>
          </figure>
          <div className="cp-thumbnails">
            {work.gallery.map((item, i) => (
              <button type="button" key={item.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
                <img src={item.src} alt={item.alt[lang]} />
              </button>
            ))}
          </div>
        </div>
        <div className="cp-story">
          <p>{work.whatItDid[lang]}</p>
          <h3>{work.eraIndex === 4 ? (zh ? "还想解决什么" : "What’s next") : (zh ? "还差什么" : "What was missing")}</h3>
          <p>{work.whereItFellShort[lang]}</p>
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
                if (kind === "project-card") onOpenProject(target);
                else if (kind === "article") onOpenArticle(target);
                else window.location.assign(withSiteParams(target, { lang }));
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
  const { lang, activeNodeId, initialFocalEra = 4, onSelectNode } = props;
  const zh = lang === "zh";
  const wall = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastWork = useRef<HTMLButtonElement | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [overview, setOverview] = useState(false);
  const [current, setCurrent] = useState(() => works.findIndex(work =>
    activeNodeId ? work.id === activeNodeId : work.eraIndex === initialFocalEra,
  ));
  const [atStart, setAtStart] = useState(current === 0);
  const active = activeNodeId && getMonumentById(activeNodeId);
  const modal = activeNodeId ?? (overview ? "overview" : null);
  const overviewTitle = zh ? "项目脉络" : "Connections";

  const goTo = useCallback((i: number, animate = true) => {
    const rail = wall.current;
    const item = frames.current[i];
    if (!rail || !item) return;
    const left = i === 0 ? 0 : item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2;
    const smooth = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left, behavior: smooth ? "smooth" : "instant" });
  }, []);

  // Keep the same exhibit in view when the wall changes size or a deep link opens.
  const position = useRef(current);
  useLayoutEffect(() => {
    const rail = wall.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => goTo(position.current, false));
    observer.observe(rail);
    goTo(position.current, false);
    return () => observer.disconnect();
  }, [goTo]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!modal) {
      panel.close();
      // Following a link in the dialog can move the original opener off screen.
      if (document.activeElement?.matches(".cp-work")) {
        lastWork.current?.focus({ preventScroll: true });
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
      const i = event.key === "Home" ? 0 : event.key === "End" ? works.length - 1
        : Math.max(0, position.current + (event.key === "ArrowRight" ? 1 : -1));
      goTo(i);
      if (document.activeElement?.matches(".cp-work")) {
        frames.current[i]?.focus({ preventScroll: true });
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
    let closest = Infinity;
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
    else setOverview(false);
  }

  return (
    <section className="cp-root" lang={lang} aria-label={zh ? "项目画廊" : "Project gallery"}>
      <div className="cp-floor" aria-hidden="true" />
      <div ref={wall} className="cp-wall" onScroll={syncPosition}
        onPointerDown={event => {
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
          <span>{FINAL_VISION.label[lang]}</span>
          <h1>{FINAL_VISION.title[lang]}</h1>
          <p>{FINAL_VISION.statement[lang]}</p>
        </header>
        {works.map((work, i) => (
          <button type="button" key={work.id} data-work={work.id} className="cp-work"
            ref={element => { frames.current[i] = element; }}
            aria-haspopup="dialog" aria-label={work.title[lang]}
            onFocus={event => {
              if (event.currentTarget.matches(":focus-visible") && !dialog.current?.open) goTo(i);
            }}
            onClick={() => onSelectNode(work.id)}>
            <span className="cp-frame">
              <img src={work.cover.src} alt={work.cover.alt[lang]} draggable={false}
                fetchPriority={i < 2 ? "high" : "low"} />
            </span>
            <span className="cp-label">
              <span className="cp-title">{work.title[lang]}</span>
              <small>{work.period[lang]}</small>
              <span className="cp-caption">{work.shift[lang]}</span>
            </span>
          </button>
        ))}
      </div>

      <nav className="cp-controls" aria-label={zh ? "画廊导航" : "Gallery navigation"}>
        <button type="button" className="cp-overview" aria-haspopup="dialog" onClick={() => setOverview(true)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M2 4h14M2 9h14M2 14h14" />
          </svg>
          {overviewTitle}
        </button>
        <div className="cp-filmstrip">
          {works.map((work, i) => (
            <button type="button" key={work.id} aria-current={i === current ? "true" : undefined}
              onClick={() => goTo(i)} aria-label={zh ? '定位到' + work.title.zh : 'Go to ' + work.title.en}>
              <img src={work.cover.src} alt="" draggable={false} />
              <span aria-hidden="true">{work.title[lang]}</span>
            </button>
          ))}
        </div>
        <div className="cp-paging">
          <button type="button" aria-label={zh ? "上一件" : "Previous work"} disabled={atStart}
            onClick={() => goTo(Math.max(0, current - 1))}><Arrow back /></button>
          <span aria-live="polite">{String(current + 1).padStart(2, "0")} / {works.length}</span>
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
                <h2 id="cp-heading">{active ? active.title[lang] : overviewTitle}</h2>
              </div>
              <button type="button" className="cp-close" onClick={dismiss}>
                {zh ? "收回" : "Close"} <span aria-hidden="true">×</span>
              </button>
            </header>
            {active ? <WorkDetail work={active} {...props} /> :
              <RelatedWorks lang={lang} onSelectNode={id => {
                setOverview(false);
                onSelectNode(id);
              }} />}
          </div>
        )}
      </dialog>
    </section>
  );
}
