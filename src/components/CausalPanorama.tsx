import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type BlogContentBlock,
} from "../data/blogArticles";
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
import {
  LINEAGE_STAGES,
  QUOTE_THEMES,
  SELECTED_QUOTES,
  type QuoteThemeId,
} from "../data/trajectoryArchive";
import { PERSONAL_PROJECTS } from "../data/fountFields";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MathText } from "./MathText";
import { MemoryLightbox } from "./MemoryLightbox";
import { ShengShengDiagram } from "./ShengShengDiagram";
import { ShengShengDossier } from "./ShengShengDossier";
import "./MemoryField.css";
import "./CausalPanorama.css";

interface CausalPanoramaProps {
  lang: Lang;
  articles?: BlogArticle[];
  activeNodeId: CausalNodeId | null;
  initialFocalEra?: 0 | 1 | 2 | 3 | 4;
  onSelectNode: (id: CausalNodeId | null) => void;
  onOpenArticle: (articleId: string) => void;
}

const INTRO_INDEX = -2;
const THESIS_INDEX = -1;

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="24" height="18" viewBox="0 0 25 20" fill="none" stroke="currentColor"
      strokeWidth="1.35" aria-hidden="true" style={{ transform: back ? "rotate(180deg)" : undefined }}>
      <path d="M2 10h20m-7-7 7 7-7 7" />
    </svg>
  );
}

/**
 * Miniature 5-part blueprint of ShengSheng's architecture showing which
 * structural layers have crystallized by each developmental chapter (0..3).
 */
function EmergingBlueprint({ stage, lang }: { stage: 0 | 1 | 2 | 3; lang: Lang }) {
  const zh = lang === "zh";
  const partState = (unlockedAt: 0 | 1 | 2 | 3) =>
    stage < unlockedAt ? "is-future" : stage === unlockedAt ? "is-new" : "is-built";

  return (
    <svg
      className="cp-blueprint"
      viewBox="0 0 180 144"
      role="img"
      aria-label={FEATURE.chapters[stage].emergence[lang]}
    >
      {/* Signal lines */}
      <g className="cp-bp-lines" aria-hidden="true">
        <line x1="56" y1="68" x2="56" y2="52" className={partState(2)} />
        <line x1="124" y1="30" x2="124" y2="44" className={partState(3)} />
        <line x1="56" y1="44" x2="56" y2="30" className={partState(3)} />
        <line x1="124" y1="68" x2="124" y2="80" className={partState(1)} />
        <line x1="52" y1="116" x2="52" y2="104" className={partState(0)} />
        <line x1="128" y1="104" x2="128" y2="116" className={partState(1)} />
      </g>

      {/* 01 Master Mind */}
      <g className={`cp-bp-box ${partState(3)}`}>
        <rect x="28" y="6" width="124" height="24" rx="2" />
        <text x="90" y="19">{zh ? "总心智" : "Master Mind"}</text>
      </g>

      {/* 02 Heuristic Rules */}
      <g className={`cp-bp-box ${partState(2)}`}>
        <rect x="28" y="44" width="124" height="24" rx="2" />
        <text x="90" y="57">{zh ? "启发式规则" : "Heuristic Rules"}</text>
      </g>

      {/* 03A Perception & Surface */}
      <g className={`cp-bp-box ${partState(0)}`}>
        <rect x="10" y="80" width="74" height="24" rx="2" />
        <text x="47" y="93">{zh ? "感知界面" : "Surface"}</text>
      </g>

      {/* 03B World Projection */}
      <g className={`cp-bp-box ${partState(1)}`}>
        <rect x="96" y="80" width="74" height="24" rx="2" />
        <text x="133" y="93">{zh ? "世界投影" : "Worlds"}</text>
      </g>

      {/* 04 Living World */}
      <g className={`cp-bp-box ${stage === 0 ? "is-built" : partState(2)}`}>
        <rect x="28" y="116" width="124" height="22" rx="2" />
        <text x="90" y="128">{zh ? "人与现实世界" : "Human & World"}</text>
      </g>
    </svg>
  );
}

function ChapterThreshold({
  chapterIndex,
  lang,
}: {
  chapterIndex: 0 | 1 | 2 | 3;
  lang: Lang;
}) {
  const meta = FEATURE.chapters[chapterIndex];
  return (
    <aside className="cp-threshold" data-stage={chapterIndex} aria-label={meta[lang]}>
      <EmergingBlueprint stage={chapterIndex} lang={lang} />
      <small className="cp-threshold-tag">{meta.emergence[lang]}</small>
      <h3>{meta[lang]}</h3>
      <p>{meta.leap[lang]}</p>
      <p className="cp-threshold-companions">{meta.companions[lang]}</p>
    </aside>
  );
}

function citationBlocks(article: BlogArticle): BlogContentBlock[] {
  return article.blocks?.length
    ? article.blocks
    : article.paragraphs.map((text) => ({ type: "paragraph", text }));
}

function CitationReader({
  article,
  lang,
  onClose,
}: {
  article: BlogArticle | null;
  lang: Lang;
  onClose: () => void;
}) {
  const zh = lang === "zh";
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (article) {
      if (!el.open) el.showModal();
      el.querySelector<HTMLButtonElement>(".cp-cite-close")?.focus({ preventScroll: true });
    } else if (el.open) {
      el.close();
    }
  }, [article]);

  return (
    <dialog
      ref={dialogRef}
      className="cp-cite-dialog"
      aria-labelledby="cp-cite-heading"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {article && (
        <div className="cp-cite-panel">
          <header className="cp-cite-head">
            <div>
              <small>
                {article.category[lang]} · <time>{article.date}</time>
              </small>
              <h2 id="cp-cite-heading">{article.title[lang]}</h2>
            </div>
            <button type="button" className="cp-cite-close" onClick={onClose}>
              {zh ? "收起" : "Close"} <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="cp-cite-body">
            {citationBlocks(article).map((block, index) => {
              const key = `${article.id}-${index}`;
              if (block.type === "heading") {
                return <h3 key={key}><MathText text={block.text[lang]} /></h3>;
              }
              if (block.type === "list") {
                return (
                  <ul key={key}>
                    {block.items.map((item, itemIdx) => (
                      <li key={`${key}-${itemIdx}`}><MathText text={item[lang]} /></li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "figure") {
                return (
                  <figure key={key}>
                    <img src={block.src} alt={block.alt[lang]} loading="lazy" />
                    {block.caption[lang].trim() ? (
                      <figcaption><MathText text={block.caption[lang]} /></figcaption>
                    ) : null}
                  </figure>
                );
              }
              return (
                <p key={key} className={block.type === "callout" ? "cp-cite-callout" : undefined}>
                  <MathText text={block.text[lang]} />
                </p>
              );
            })}
          </div>
        </div>
      )}
    </dialog>
  );
}

type ArchiveTab = "timeline" | "lineage" | "quotes";

function ArchiveDrawer({
  tab,
  lang,
  onSelectNode,
  onCiteArticle,
}: {
  tab: ArchiveTab;
  lang: Lang;
  onSelectNode: (id: CausalNodeId) => void;
  onCiteArticle: (articleId: string) => void;
}) {
  const zh = lang === "zh";
  const [quoteTheme, setQuoteTheme] = useState<QuoteThemeId>("all");
  const [activeChapter, setActiveChapter] = useState(0);
  const [hoveredWorkId, setHoveredWorkId] = useState<CausalNodeId | null>(null);
  const [pinnedWorkId, setPinnedWorkId] = useState<CausalNodeId | null>(null);
  const catalogueRef = useRef<HTMLDivElement>(null);

  const visibleQuotes = useMemo(
    () =>
      quoteTheme === "all"
        ? SELECTED_QUOTES
        : SELECTED_QUOTES.filter((q) => q.theme === quoteTheme),
    [quoteTheme],
  );

  function jumpToChapter(idx: number) {
    setActiveChapter(idx);
    const scroller = catalogueRef.current;
    const target = scroller?.querySelector<HTMLElement>(`#cp-cat-ch-${idx}`);
    if (!scroller || !target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nextTop =
      scroller.scrollTop +
      target.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top -
      18;
    scroller.scrollTo({ top: Math.max(0, nextTop), behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div className="cp-archive">
      {tab === "timeline" && (
        <div className="cp-catalogue-layout">
          <nav className="cp-catalogue-rail" aria-label={zh ? "阶段导航" : "Stage navigation"}>
            {FEATURE.chapters.map((chapter, idx) => {
              const chWorks = works.filter((w) => w.chapter === idx);
              const firstNum = String(works.indexOf(chWorks[0]) + 1).padStart(2, "0");
              const lastNum = String(works.indexOf(chWorks[chWorks.length - 1]) + 1).padStart(2, "0");
              return (
                <button
                  type="button"
                  key={chapter.en}
                  aria-current={activeChapter === idx ? "true" : undefined}
                  onClick={() => jumpToChapter(idx)}
                >
                  <span className="cp-cat-rail-num">{firstNum}–{lastNum}</span>
                  <strong>{chapter.short[lang]}</strong>
                  <small>{chapter.emergence[lang].replace(/^第[一二三四]阶段：|^Stage [IV]+:\s*/, "")}</small>
                </button>
              );
            })}
          </nav>

          <div
            ref={catalogueRef}
            className="cp-routes"
            onScroll={() => {
              const scroller = catalogueRef.current;
              if (!scroller) return;
              const topEdge = scroller.getBoundingClientRect().top + 96;
              let currentIdx = 0;
              FEATURE.chapters.forEach((_, idx) => {
                const el = scroller.querySelector<HTMLElement>(`#cp-cat-ch-${idx}`);
                if (el && el.getBoundingClientRect().top <= topEdge) currentIdx = idx;
              });
              if (currentIdx !== activeChapter) setActiveChapter(currentIdx);
            }}
          >
            {FEATURE.chapters.map((chapter, index) => {
              const chWorks = works.filter((work) => work.chapter === index);
              return (
                <section key={chapter.en} id={`cp-cat-ch-${index}`} className="cp-cat-section">
                  <header className="cp-cat-chhead">
                    <div>
                      <small className="cp-cat-chstage">{chapter.emergence[lang]}</small>
                      <h3>{chapter[lang]}</h3>
                      <p className="cp-chapter-question">{chapter.question[lang]}</p>
                    </div>
                  </header>
                  <div className="cp-cat-grid">
                    {chWorks.map((work) => {
                      const num = String(works.indexOf(work) + 1).padStart(2, "0");
                      const passage = work.story[0];
                      const isExpanded = pinnedWorkId === work.id || hoveredWorkId === work.id;
                      const isCore = work.id === "a1";
                      return (
                        <article
                          key={work.id}
                          className={[
                            "cp-cat-card",
                            isCore && "is-core",
                            isExpanded && "is-expanded",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          onMouseLeave={() => {
                            if (hoveredWorkId === work.id) setHoveredWorkId(null);
                          }}
                        >
                          <div className="cp-cat-main">
                            <button
                              type="button"
                              className="cp-cat-thumb"
                              aria-label={work.title[lang]}
                              onClick={() => onSelectNode(work.id)}
                            >
                              <img
                                src={work.gallery[0].src}
                                alt={work.gallery[0].alt[lang]}
                                className={work.gallery[0].tall ? "is-tall" : undefined}
                                loading="lazy"
                              />
                            </button>
                            <div className="cp-cat-meta">
                              <div className="cp-cat-eyebrow">
                                <span className="cp-cat-num">{num}</span>
                                <small>{work.period[lang]}</small>
                                <button
                                  type="button"
                                  className="cp-cat-peek"
                                  aria-expanded={isExpanded}
                                  onMouseEnter={() => setHoveredWorkId(work.id)}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setPinnedWorkId((prev) => (prev === work.id ? null : work.id));
                                  }}
                                >
                                  {isExpanded ? (zh ? "收起" : "Less") : (zh ? "展开" : "Peek")}
                                  <span aria-hidden="true">↕</span>
                                </button>
                              </div>
                              <button
                                type="button"
                                className="cp-cat-title"
                                onClick={() => onSelectNode(work.id)}
                              >
                                <strong>{work.title[lang]}</strong>
                                <span aria-hidden="true">↗</span>
                              </button>
                              <p className="cp-cat-clarity">{work.clarity[lang]}</p>
                              <p className="cp-cat-lead">{passage.lead[lang]}</p>
                            </div>
                          </div>

                          <div className="cp-cat-fold" aria-hidden={!isExpanded}>
                            <div className="cp-cat-fold-inner">
                              <dl className="cp-cat-details">
                                <div>
                                  <dt>{zh ? "要解决的问题" : "Problem"}</dt>
                                  <dd>{passage.problem[lang]}</dd>
                                </div>
                                <div>
                                  <dt>{zh ? "发现与边界" : "What it revealed"}</dt>
                                  <dd>{passage.finding[lang]}</dd>
                                </div>
                              </dl>
                              <button
                                type="button"
                                className="cp-cat-open"
                                onClick={() => onSelectNode(work.id)}
                              >
                                {isCore
                                  ? (zh ? "进入生生八章完整专论 ↗" : "Open 8-chapter ShengSheng monograph ↗")
                                  : (zh ? "查看实机截图与完整记录 ↗" : "Open specimens & full record ↗")}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {tab === "lineage" && (
        <div className="cp-lineage">
          <p className="cp-archive-intro">
            {zh
              ? "画廊陈列了 13 件代表作品；下面补齐从 2023 年起步到 2027 年初生生架构定型的完整八段演进，讲清每个阶段要解决的问题、做了什么，以及推向下一段的转折。"
              : "The gallery exhibits 13 representative works; below is the full eight-stage lineage from 2023 origins to ShengSheng’s current layered architecture—stating each stage’s problem, builds, and turning point."}
          </p>
          <ol className="cp-lineage-list">
            {LINEAGE_STAGES.map((stage) => (
              <li key={stage.id} className="cp-lineage-stage">
                <div className="cp-lineage-spine">
                  <span className="cp-lineage-idx" aria-hidden="true">{stage.index}</span>
                  <small>{stage.period[lang]}</small>
                </div>
                <div className="cp-lineage-content">
                  <h3>{stage.title[lang]}</h3>
                  <dl className="cp-lineage-dl">
                    <div>
                      <dt>{zh ? "要解决的问题" : "Problem"}</dt>
                      <dd>{stage.problem[lang]}</dd>
                    </div>
                    <div>
                      <dt>{zh ? "关键产物" : "What I built"}</dt>
                      <dd>{stage.built[lang]}</dd>
                    </div>
                    <div className="is-turn">
                      <dt>{zh ? "转折与边界" : "Turning point"}</dt>
                      <dd>{stage.turningPoint[lang]}</dd>
                    </div>
                  </dl>
                  <div className="cp-lineage-links">
                    {stage.works.map((workId) => {
                      const work = getMonumentById(workId);
                      return (
                        <button
                          type="button"
                          key={workId}
                          className="cp-chip-btn"
                          onClick={() => onSelectNode(workId)}
                        >
                          {work.title[lang]} ↗
                        </button>
                      );
                    })}
                    {stage.articleId && stage.articleLabel && (
                      <button
                        type="button"
                        className="cp-chip-btn is-essay"
                        aria-haspopup="dialog"
                        onClick={() => onCiteArticle(stage.articleId!)}
                      >
                        {stage.articleLabel[lang]} ↗
                      </button>
                    )}
                    {stage.companions.map((item) => (
                      <span key={item} className="cp-chip-muted">{item}</span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {tab === "quotes" && (
        <div className="cp-quotes-pane">
          <div className="cp-quotes-top">
            <p className="cp-archive-intro">
              {zh
                ? "整理自 2025–2026 年开发对话、笔记手稿、语音推演与 44 条数字生命原则。按六组核心命题筛选，标出当时解决或界定了什么。"
                : "Verbatim excerpts from 2025–2026 build logs, handwritten drafts, voice sessions, and the 44 digital-life principles—grouped by six core propositions."}
            </p>
            <div className="cp-quote-filters" role="group" aria-label={zh ? "按命题筛选" : "Filter by theme"}>
              {QUOTE_THEMES.map((theme) => {
                const count =
                  theme.id === "all"
                    ? SELECTED_QUOTES.length
                    : SELECTED_QUOTES.filter((q) => q.theme === theme.id).length;
                return (
                  <button
                    type="button"
                    key={theme.id}
                    aria-pressed={quoteTheme === theme.id}
                    onClick={() => setQuoteTheme(theme.id)}
                  >
                    {theme.label[lang]} <span>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="cp-quote-list">
            {visibleQuotes.map((item) => (
              <li key={item.id} className="cp-quote-card">
                <blockquote>{item.text[lang]}</blockquote>
                <p className="cp-quote-note">{item.note[lang]}</p>
                <div className="cp-quote-foot">
                  <span className="cp-quote-meta">
                    {item.source[lang]} · <time>{item.date}</time>
                  </span>
                  <div className="cp-quote-actions">
                    {item.workId && (
                      <button
                        type="button"
                        onClick={() => onSelectNode(item.workId!)}
                      >
                        {getMonumentById(item.workId).title[lang]} ↗
                      </button>
                    )}
                    {item.articleId && item.articleLabel && (
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => onCiteArticle(item.articleId!)}
                      >
                        {item.articleLabel[lang]} ↗
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Passage({
  passage,
  workTitle,
  lang,
}: {
  passage: ProjectPassage;
  workTitle: string;
  lang: Lang;
}) {
  const zh = lang === "zh";
  const { date, source, conversation, quote, lead, problem, built, finding, labels } = passage;
  const topic = conversation[lang];
  const showTopic = topic.toLowerCase() !== workTitle.toLowerCase();

  const problemLabel = labels?.problem?.[lang] ?? (zh ? "要解决的问题" : "Problem");
  const builtLabel = labels?.built?.[lang] ?? (zh ? "做了什么" : "What I built");
  const findingLabel = labels?.finding?.[lang] ?? (zh ? "发现与边界" : "What it revealed");

  return (
    <div className="cp-passage">
      <strong>{lead[lang]}</strong>
      <dl className="cp-brief">
        <div className="cp-brief-row">
          <dt>{problemLabel}</dt>
          <dd>{problem[lang]}</dd>
        </div>
        <div className="cp-brief-row">
          <dt>{builtLabel}</dt>
          <dd>{built[lang]}</dd>
        </div>
        <div className="cp-brief-row is-finding">
          <dt>{findingLabel}</dt>
          <dd>{finding[lang]}</dd>
        </div>
      </dl>
      <figure>
        <blockquote>{quote[lang]}</blockquote>
        <figcaption>
          {source === "article" ? (
            <>
              <span>{zh ? `《${topic}》` : `From “${topic}”`}</span>
              {" · "}
              <time dateTime={date}>{date.replaceAll("-", ".")}</time>
            </>
          ) : (
            <>
              {zh ? `写给 ${source}` : `To ${source}`}
              {" · "}
              <time dateTime={date}>{date.replaceAll("-", ".")}</time>
              {showTopic && <span>{` · ${topic}`}</span>}
            </>
          )}
        </figcaption>
      </figure>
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

function Story({ work, index, lang }: Omit<PictureProps, "setIndex">) {
  const first = passageFor(work, work.gallery[index]);
  return (
    <>
      <Passage passage={first} workTitle={work.title[lang]} lang={lang} />
      {work.story.filter((passage) => passage !== first).map((passage) => (
        <Passage key={passage.quote.zh + passage.lead.zh} passage={passage} workTitle={work.title[lang]} lang={lang} />
      ))}
    </>
  );
}

function PictureFrame({ work, workIndex, lang, index, setIndex, open, priority }: PictureProps & {
  workIndex: number;
  open: () => void;
  priority: boolean;
}) {
  const reel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; index: number } | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const total = work.gallery.length;
  const sheetOpen = hovered || pinned;

  function enterExpand() {
    if (leaveTimer.current !== null) {
      window.clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
    setHovered(true);
  }

  function leaveExpand() {
    if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      setHovered(false);
      leaveTimer.current = null;
    }, 180);
  }

  useEffect(() => {
    return () => {
      if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setHovered(false);
        setPinned(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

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
    if (Math.round(el.scrollLeft / el.clientWidth) !== index) el.scrollLeft = index * el.clientWidth;
    if (el.contains(document.activeElement)) {
      el.querySelectorAll("button")[index]?.focus({ preventScroll: true });
    }
  }, [index]);

  const zh = lang === "zh";
  const passage = work.story[0];
  const orderLabel = `${String(workIndex + 1).padStart(2, "0")} / ${works.length}`;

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
            onPointerDown={(event) => {
              if (event.pointerType === "mouse" && event.button === 0) drag.current = { x: event.clientX, index };
            }}
            onPointerMove={(event) => {
              const start = drag.current;
              if (!start || event.buttons !== 1) return;
              const el = event.currentTarget;
              const dx = start.x - event.clientX;
              if (Math.abs(dx) < 5 && !el.hasPointerCapture(event.pointerId)) return;
              el.setPointerCapture(event.pointerId);
              el.classList.add("is-dragging");
              el.scrollLeft = start.index * el.clientWidth + dx;
            }}
            onPointerUp={(event) => {
              const start = drag.current;
              drag.current = null;
              const el = event.currentTarget;
              if (!start || !el.hasPointerCapture(event.pointerId)) return;
              el.classList.remove("is-dragging");
              const dx = start.x - event.clientX;
              const steps = Math.abs(dx) > 32 ? Math.sign(dx) : 0;
              page(Math.min(total - 1, Math.max(0, start.index + steps)));
            }}
            onPointerCancel={(event) => {
              drag.current = null;
              event.currentTarget.classList.remove("is-dragging");
            }}
            onKeyDown={(event) => {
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
        <div className="cp-chapter">
          <span className="cp-clarity">{work.clarity[lang]}</span>
          <span className="cp-chapter-rule" aria-hidden="true" />
          <small className="cp-order">{orderLabel}</small>
        </div>
        <div className="cp-name">
          <button type="button" className="cp-title" onClick={open} aria-haspopup="dialog">
            {work.title[lang]} <span aria-hidden="true">↗</span>
          </button>
          <small>{work.period[lang]}</small>
          <button
            type="button"
            className={sheetOpen ? "cp-expand-trigger is-open" : "cp-expand-trigger"}
            aria-expanded={sheetOpen}
            onMouseEnter={enterExpand}
            onMouseLeave={leaveExpand}
            onClick={() => setPinned((prev) => !prev)}
          >
            <span>{zh ? "展开阅读" : "Expand"}</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
              <path d="M4.2 5.2 7 2.4l2.8 2.8M4.2 8.8 7 11.6l2.8-2.8" />
            </svg>
          </button>
          {total > 1 && <div className="cp-photos" role="group" aria-label={zh ? "切换画面" : "Switch pictures"}>
            <button type="button" aria-label={zh ? "上一张图" : "Previous image"} onClick={() => page(index - 1)}>‹</button>
            <span aria-live="polite">{index + 1} / {total}</span>
            <button type="button" aria-label={zh ? "下一张图" : "Next image"} onClick={() => page(index + 1)}>›</button>
          </div>}
        </div>
        <div className="cp-summary">
          <p><strong>{passage.lead[lang]}</strong></p>
          <p>{passage.built[lang]}</p>
        </div>
      </div>

      {/* Hover-or-click vertical reading curtain expanding up & down in place */}
      <div
        className={sheetOpen ? "cp-expand-sheet is-open" : "cp-expand-sheet"}
        aria-hidden={!sheetOpen}
        onMouseEnter={enterExpand}
        onMouseLeave={leaveExpand}
      >
        <div className="cp-expand-head">
          <div>
            <small>{orderLabel} · {work.period[lang]} · {work.clarity[lang]}</small>
            <h3>{work.title[lang]}</h3>
          </div>
          <div className="cp-expand-actions">
            <button
              type="button"
              className="cp-expand-full"
              onClick={() => {
                setHovered(false);
                setPinned(false);
                open();
              }}
            >
              {work.id === "a1"
                ? (zh ? "八章完整专论 ↗" : "Full 8-chapter dossier ↗")
                : (zh ? "看大图与关联 ↗" : "Full gallery ↗")}
            </button>
            <button
              type="button"
              className="cp-expand-close"
              aria-label={zh ? "收起阅读" : "Collapse"}
              onClick={() => {
                setHovered(false);
                setPinned(false);
              }}
            >
              ×
            </button>
          </div>
        </div>
        <div className="cp-expand-body">
          <Story work={work} index={index} lang={lang} />
        </div>
      </div>
    </>
  );
}

function WorkDetail({ work, lang, onSelectNode, onCiteArticle, index, setIndex }: {
  work: CausalMonument;
  lang: Lang;
  onSelectNode: (id: CausalNodeId | null) => void;
  onCiteArticle: (articleId: string) => void;
  index: number;
  setIndex: (next: number) => void;
}) {
  const [zoomHost, setZoomHost] = useState<HTMLDialogElement | null>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);
  const frame = work.gallery[index];
  const zh = lang === "zh";
  const groups = [
    { title: zh ? "来路" : "Led here from", links: CAUSAL_EDGES.filter((e) => e.to === work.id) },
    { title: zh ? "推向何处" : "Opened the path to", links: CAUSAL_EDGES.filter((e) => e.from === work.id) },
  ];

  return (
    <>
      <div className="cp-detail" inert={!!zoomHost}>
        <div className="cp-evidence">
          <figure>
            <button type="button" className="cp-zoom" ref={zoomButton}
              aria-label={zh ? "放大图片" : "Enlarge image"}
              onClick={(event) => setZoomHost(event.currentTarget.closest("dialog"))}>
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
              {links.map((edge) => {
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
          {work.portals.length > 0 && (
            <div className="cp-portals">
              {work.portals.map(({ kind, target, label }) => (
                <button type="button" key={target} aria-haspopup={kind === "article" ? "dialog" : undefined} onClick={() => {
                  if (kind === "article") return onCiteArticle(target);
                  const href = kind === "project-card"
                    ? PERSONAL_PROJECTS.find((field) => field.key === target)?.href
                    : target;
                  if (href) window.location.assign(withSiteParams(href, { lang }));
                }}>{label[lang]} ↗</button>
              ))}
            </div>
          )}
        </div>
      </div>
      {zoomHost && (
        <MemoryLightbox
          portalTarget={zoomHost}
          specimens={work.gallery.map((item) => ({ ...item, source: work.period }))}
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
  const { lang, articles, activeNodeId, initialFocalEra = 0, onSelectNode, onOpenArticle } = props;
  const zh = lang === "zh";
  const wall = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastWork = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [overview, setOverview] = useState<ArchiveTab | null>(null);
  const [citationId, setCitationId] = useState<string | null>(null);
  const [pictures, setPictures] = useState<Partial<Record<CausalNodeId, number>>>({});

  const articlePool = articles?.length ? articles : BLOG_ARTICLES;
  const citedArticle = useMemo(
    () => (citationId ? articlePool.find((item) => item.id === citationId) ?? null : null),
    [articlePool, citationId],
  );

  const openCitation = useCallback((articleId: string) => {
    const found = articlePool.some((item) => item.id === articleId);
    if (found) setCitationId(articleId);
    else onOpenArticle(articleId);
  }, [articlePool, onOpenArticle]);

  function selectPicture(id: CausalNodeId, index: number) {
    setPictures((previous) => previous[id] === index ? previous : { ...previous, [id]: index });
  }

  const [current, setCurrent] = useState(() => !activeNodeId && !initialFocalEra
    ? INTRO_INDEX
    : works.findIndex((work) => activeNodeId ? work.id === activeNodeId : work.eraIndex === initialFocalEra),
  );
  const [atStart, setAtStart] = useState(current === INTRO_INDEX);
  const active = activeNodeId && getMonumentById(activeNodeId);
  const modal = activeNodeId ?? overview;
  const overviewTitle = zh ? "脉络与原话" : "Lineage & Quotes";
  const position = useRef(current);
  const whipTimers = useRef<number[]>([]);

  const clearWhip = useCallback(() => {
    whipTimers.current.forEach((id) => window.clearTimeout(id));
    whipTimers.current = [];
    const rail = wall.current;
    if (rail) {
      rail.classList.remove("is-whip-out", "is-whip-pre-in", "is-whip-in");
      rail.style.removeProperty("--whip-dir");
    }
  }, []);

  useEffect(() => clearWhip, [clearWhip]);

  const goTo = useCallback((i: number, mode: boolean | "whip" | "smooth" | "instant" = true) => {
    const rail = wall.current;
    if (!rail) return;
    let left = 0;
    if (i === INTRO_INDEX) {
      left = 0;
    } else if (i === THESIS_INDEX) {
      const panel = manifestoRef.current;
      if (!panel) return;
      left = panel.offsetLeft + (panel.offsetWidth - rail.clientWidth) / 2;
    } else {
      const item = frames.current[i];
      if (!item) return;
      left = item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2;
    }
    const targetLeft = Math.max(0, left);
    const delta = targetLeft - rail.scrollLeft;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resolved =
      mode === false || mode === "instant" || reduced
        ? "instant"
        : mode === "whip"
          ? (Math.abs(delta) > 48 ? "whip" : "smooth")
          : mode === "smooth"
            ? "smooth"
            : (Math.abs(delta) >= rail.clientWidth * 1.15 ? "whip" : "smooth");

    clearWhip();

    if (resolved === "whip") {
      const dir = delta >= 0 ? "1" : "-1";
      rail.style.setProperty("--whip-dir", dir);
      void rail.offsetWidth;
      rail.classList.add("is-whip-out");

      const tSwap = window.setTimeout(() => {
        rail.scrollTo({ left: targetLeft, behavior: "instant" });
        rail.classList.remove("is-whip-out");
        rail.classList.add("is-whip-pre-in");
        void rail.offsetWidth;
        rail.classList.remove("is-whip-pre-in");
        rail.classList.add("is-whip-in");
      }, 115);

      const tDone = window.setTimeout(() => {
        clearWhip();
      }, 320);

      whipTimers.current = [tSwap, tDone];
      return;
    }

    rail.scrollTo({ left: targetLeft, behavior: resolved === "smooth" ? "smooth" : "instant" });
  }, [clearWhip]);

  useLayoutEffect(() => {
    const rail = wall.current;
    if (!rail) return;
    const observer = new ResizeObserver(() => goTo(position.current, false));
    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-clipped", entry.intersectionRatio < 0.96);
    }, { root: rail, threshold: 0.96 });
    frames.current.forEach((frame) => { if (frame) visibility.observe(frame); });
    observer.observe(rail);
    goTo(position.current, false);
    return () => { observer.disconnect(); visibility.disconnect(); };
  }, [goTo]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!modal) {
      panel.close();
      if (document.activeElement?.closest(".cp-work")) {
        lastWork.current?.querySelector<HTMLButtonElement>(".cp-picture:not([tabindex='-1'])")?.focus({ preventScroll: true });
      }
      return;
    }
    if (activeNodeId) {
      const i = works.findIndex((work) => work.id === activeNodeId);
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
    if (modal || citedArticle) return;
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const i = event.key === "Home"
        ? INTRO_INDEX
        : event.key === "End"
          ? works.length - 1
          : Math.min(works.length - 1, Math.max(INTRO_INDEX, position.current + (event.key === "ArrowRight" ? 1 : -1)));
      goTo(i, event.key === "Home" || event.key === "End" ? "whip" : "smooth");
      if (i === INTRO_INDEX) {
        wall.current?.querySelector<HTMLButtonElement>(".cp-invite")?.focus({ preventScroll: true });
      } else if (i === THESIS_INDEX) {
        manifestoRef.current?.querySelector<HTMLButtonElement>(".cp-manifesto-next")?.focus({ preventScroll: true });
      } else if (document.activeElement?.closest(".cp-work, .cp-vision, .cp-manifesto")) {
        frames.current[i]?.querySelector<HTMLButtonElement>(".cp-picture:not([tabindex='-1'])")?.focus({ preventScroll: true });
      }
    }
    function scroll(event: WheelEvent) {
      const rail = wall.current;
      if (!rail || event.ctrlKey || event.shiftKey) return;

      const openSheet = rail.querySelector<HTMLElement>(".cp-expand-sheet.is-open");
      if (openSheet) {
        const r = openSheet.getBoundingClientRect();
        const padX = 96;
        const padY = 72;
        const inReadingZone =
          (event.clientX >= r.left - padX &&
            event.clientX <= r.right + padX &&
            event.clientY >= r.top - padY &&
            event.clientY <= r.bottom + padY) ||
          (event.target instanceof Element &&
            Boolean(event.target.closest(".cp-expand-sheet, .cp-expand-trigger")));

        if (inReadingZone) {
          const body = openSheet.querySelector<HTMLElement>(".cp-expand-body");
          const unitY =
            event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? (body?.clientHeight ?? rail.clientHeight) : 1;
          const inBody = event.target instanceof Element && Boolean(event.target.closest(".cp-expand-body"));
          if (inBody && Math.abs(event.deltaX) < 1 && body && body.scrollHeight > body.clientHeight + 2) {
            const goingDown = event.deltaY > 0;
            const canScrollDown = body.scrollTop + body.clientHeight < body.scrollHeight - 2;
            const canScrollUp = body.scrollTop > 2;
            if ((goingDown && canScrollDown) || (!goingDown && canScrollUp)) return;
          }
          event.preventDefault();
          if (body && event.deltaY !== 0) {
            body.scrollTop += event.deltaY * unitY;
          }
          return;
        }
      }

      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (event.target instanceof Element) {
        const scroller = event.target.closest<HTMLElement>(".cp-manifesto-inner");
        if (scroller && scroller.scrollHeight > scroller.clientHeight + 2) {
          const goingDown = event.deltaY > 0;
          const canScrollDown = scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2;
          const canScrollUp = scroller.scrollTop > 2;
          if ((goingDown && canScrollDown) || (!goingDown && canScrollUp)) return;
        }
      }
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
  }, [modal, citedArticle, goTo]);

  function syncPosition() {
    const rail = wall.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft < 2);
    const center = rail.scrollLeft + rail.clientWidth / 2;

    const candidates: Array<{ idx: number; el: HTMLElement | null }> = [
      { idx: INTRO_INDEX, el: visionRef.current },
      { idx: THESIS_INDEX, el: manifestoRef.current },
      ...frames.current.map((el, idx) => ({ idx, el })),
    ];

    let closestDist = Number.POSITIVE_INFINITY;
    let closestIdx = INTRO_INDEX;
    for (const { idx, el } of candidates) {
      if (!el) continue;
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    }
    position.current = closestIdx;
    setCurrent(closestIdx);
  }

  function dismiss() {
    if (activeNodeId) onSelectNode(null);
    else setOverview(null);
  }

  const activeWorkObj = current >= 0 ? works[current] : null;
  const activeChapterIdx = activeWorkObj ? activeWorkObj.chapter : -1;
  const progressPct = current >= 0 ? ((current + 1) / works.length) * 100 : 0;

  const stageCounter = current === INTRO_INDEX
    ? (zh ? "序" : "Intro")
    : current === THESIS_INDEX
      ? (zh ? "思想" : "Thesis")
      : `${current + 1} / ${works.length}`;

  return (
    <section className="cp-root" lang={lang} aria-label={zh ? "项目画廊" : "Project gallery"}>
      <svg className="cp-fx-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="cp-whip-blur" x="-8%" y="0%" width="116%" height="100%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="20 0" />
          </filter>
        </defs>
      </svg>
      <div className="cp-floor" aria-hidden="true" />

      {/* Quiet developmental convergence bar visible while walking the 13 works */}
      <div className={current >= 0 ? "cp-emergence is-visible" : "cp-emergence"} aria-hidden={current < 0}>
        <div className="cp-emergence-steps">
          {FEATURE.chapters.map((chapter, idx) => {
            const firstOfChapter = works.findIndex((w) => w.chapter === idx);
            const isReached = activeChapterIdx >= idx;
            const isCurrent = activeChapterIdx === idx;
            return (
              <button
                type="button"
                key={chapter.en}
                className={[
                  "cp-emergence-step",
                  isReached && "is-reached",
                  isCurrent && "is-current",
                ]
                  .filter(Boolean)
                  .join(" ")}
                tabIndex={current >= 0 ? 0 : -1}
                onClick={() => goTo(firstOfChapter, "whip")}
              >
                {chapter.short[lang]}
              </button>
            );
          })}
        </div>
        <div className="cp-emergence-track">
          <span style={{ width: `${progressPct.toFixed(1)}%` }} />
        </div>
      </div>

      <div ref={wall} className="cp-wall" onScroll={syncPosition}
        onPointerDown={(event) => {
          if (event.target instanceof Element && event.target.closest(".cp-work, button, a, .cp-layer, .cp-arch-readout, .cp-manifesto-inner")) return;
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
        }}
        onPointerMove={(event) => {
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

        {/* Plate 0: Opening Hall — Proposition & Interactive ShengSheng Loop */}
        <header ref={visionRef} className="cp-vision">
          <div className="cp-preface">
            <h1>{FEATURE.title[lang]}</h1>
            <p className="cp-lead">{FEATURE.opening[lang]}</p>
            <p>{FEATURE.transition[lang]}</p>
            <p>{FEATURE.aspiration[lang]}</p>
            <div className="cp-entries">
              <button type="button" className="cp-invite" aria-haspopup="dialog" onClick={() => onSelectNode("a1")}>
                {zh ? "深入了解生生设计" : "Read full ShengSheng design"} <Arrow />
              </button>
              <button type="button" className="cp-secondary" onClick={() => goTo(THESIS_INDEX, "whip")}>
                {zh ? "思想纲领" : "Thesis"}
              </button>
              <button type="button" className="cp-secondary" onClick={() => goTo(0, "whip")}>
                {zh ? "走过十三个项目" : "Walk 13 works"}
              </button>
            </div>
          </div>
          <ShengShengDiagram lang={lang} onInspectShengSheng={() => onSelectNode("a1")} />
        </header>

        {/* Plate 1: Curatorial Thesis Wall — Four Pillars of ShengSheng */}
        <section
          ref={manifestoRef}
          className="cp-manifesto"
          data-current={current === THESIS_INDEX || undefined}
          aria-label={FEATURE.manifestoTitle[lang]}
        >
          <div className="cp-manifesto-inner">
            <header className="cp-manifesto-head">
              <h2>{FEATURE.manifestoTitle[lang]}</h2>
              <p>{FEATURE.manifestoLead[lang]}</p>
            </header>

            <div className="cp-pillars">
              {FEATURE.reflections.map((pillar) => (
                <article key={pillar.name.en} className="cp-pillar">
                  <div className="cp-pillar-head">
                    <span className="cp-pillar-num" aria-hidden="true">{pillar.numeral[lang]}</span>
                    <h3>{pillar.name[lang]}</h3>
                  </div>
                  <p className="cp-pillar-thesis">{pillar.thesis[lang]}</p>
                  <p className="cp-pillar-body">{pillar.purpose[lang]}</p>
                  <div className="cp-pillar-essays">
                    {pillar.essays.map((essay) => (
                      <button
                        type="button"
                        key={essay.id}
                        aria-haspopup="dialog"
                        onClick={() => openCitation(essay.id)}
                      >
                        {essay.label[lang]} <span aria-hidden="true">↗</span>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <blockquote className="cp-epigraph">
              <p>{FEATURE.manifestoEpigraph.quote[lang]}</p>
              <cite>{FEATURE.manifestoEpigraph.source[lang]}</cite>
            </blockquote>

            <footer className="cp-manifesto-foot">
              <button type="button" className="cp-invite cp-manifesto-next" onClick={() => goTo(0)}>
                {zh ? "从第一件作品开始：GridNote" : "Begin with work 01: GridNote"} <Arrow />
              </button>
              <div className="cp-manifesto-links">
                <button type="button" className="cp-secondary" aria-haspopup="dialog" onClick={() => setOverview("quotes")}>
                  {zh ? "读思想原话集 ↗" : "Read selected quotes ↗"}
                </button>
                <button type="button" className="cp-secondary" aria-haspopup="dialog" onClick={() => setOverview("lineage")}>
                  {zh ? "看完整脉络 ↗" : "Full lineage ↗"}
                </button>
                <button type="button" className="cp-secondary" onClick={() => onSelectNode("a1")}>
                  {zh ? "读生生完整设计 ↗" : "Full ShengSheng design ↗"}
                </button>
              </div>
            </footer>
          </div>
        </section>

        {/* Plates 2..14: Four Developmental Thresholds + 13 Gradually Clarifying Works */}
        {works.map((work, i) => {
          const isChapterStart = i === 0 || works[i - 1].chapter !== work.chapter;
          return (
            <Fragment key={work.id}>
              {isChapterStart && <ChapterThreshold chapterIndex={work.chapter} lang={lang} />}
              <article
                data-work={work.id}
                data-chapter={work.chapter}
                data-order={i}
                data-current={i === current || undefined}
                className="cp-work"
                aria-label={work.title[lang]}
                ref={(element) => { frames.current[i] = element; }}
                onFocus={(event) => {
                  if (event.target.matches(":focus-visible") && !dialog.current?.open && event.currentTarget.hasAttribute("data-clipped")) goTo(i);
                }}>
                <PictureFrame work={work} workIndex={i} lang={lang} priority={i === 0} index={pictures[work.id] ?? 0}
                  setIndex={(next) => selectPicture(work.id, next)} open={() => onSelectNode(work.id)} />
              </article>
            </Fragment>
          );
        })}
      </div>

      <nav className="cp-controls" aria-label={zh ? "画廊导航" : "Gallery navigation"}>
        <button type="button" className="cp-overview" aria-haspopup="dialog" onClick={() => setOverview("timeline")}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M2 4h14M2 9h14M2 14h14" />
          </svg>
          {overviewTitle}
        </button>

        <div className="cp-strip-wrap">
          <div className="cp-anchors">
            <button
              type="button"
              aria-current={current === INTRO_INDEX ? "true" : undefined}
              onClick={() => goTo(INTRO_INDEX, "whip")}
            >
              {zh ? "序" : "Intro"}
            </button>
            <button
              type="button"
              aria-current={current === THESIS_INDEX ? "true" : undefined}
              onClick={() => goTo(THESIS_INDEX, "whip")}
            >
              {zh ? "思想" : "Thesis"}
            </button>
          </div>
          <span className="cp-strip-sep" aria-hidden="true" />
          <div className="cp-filmstrip">
            {works.map((work, i) => {
              const chapterBreak = i > 0 && works[i - 1].chapter !== work.chapter;
              return (
                <button
                  type="button"
                  key={work.id}
                  data-chapter={work.chapter}
                  data-chapter-start={chapterBreak || undefined}
                  data-core={work.id === "a1" || undefined}
                  aria-current={i === current ? "true" : undefined}
                  onClick={() => goTo(i, "whip")}
                  aria-label={zh ? "定位到" + work.title.zh : "Go to " + work.title.en}
                >
                  <img src={work.gallery[0].src} alt="" draggable={false} />
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")} · {work.title[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cp-paging">
          <button type="button" aria-label={zh ? "上一处" : "Previous"} disabled={atStart}
            onClick={() => goTo(Math.max(INTRO_INDEX, current - 1), "smooth")}><Arrow back /></button>
          <span aria-live="polite">{stageCounter}</span>
          <button type="button" aria-label={zh ? "下一处" : "Next"} disabled={current === works.length - 1}
            onClick={() => goTo(Math.min(works.length - 1, current + 1), "smooth")}><Arrow /></button>
        </div>
      </nav>

      <dialog className="cp-dialog" ref={dialog} aria-labelledby="cp-heading"
        onCancel={(event) => { event.preventDefault(); dismiss(); }}
        onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}>
        {modal && (
          <div key={activeNodeId ?? "archive"} className="cp-panel">
            <header className={!active ? "is-archive-head" : undefined}>
              <div>
                {active && <small>{FEATURE.chapters[active.chapter][lang]} · {active.period[lang]}</small>}
                <h2 id="cp-heading">{active ? active.title[lang] : overviewTitle}</h2>
              </div>
              {!active && (
                <div className="cp-archive-tabs" role="tablist" aria-label={zh ? "档案视图" : "Archive views"}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={(overview ?? "timeline") === "timeline"}
                    onClick={() => setOverview("timeline")}
                  >
                    {zh ? "十三件代表作" : "13 Core Works"}
                    <span>{works.length}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={overview === "lineage"}
                    onClick={() => setOverview("lineage")}
                  >
                    {zh ? "完整脉络（2023–2027）" : "Full Lineage"}
                    <span>{LINEAGE_STAGES.length}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={overview === "quotes"}
                    onClick={() => setOverview("quotes")}
                  >
                    {zh ? "思想原话集" : "Selected Quotes"}
                    <span>{SELECTED_QUOTES.length}</span>
                  </button>
                </div>
              )}
              <button type="button" className="cp-close" onClick={dismiss}>
                {zh ? "收回" : "Close"} <span aria-hidden="true">×</span>
              </button>
            </header>
            {active ? (
              active.id === "a1" ? (
                <ShengShengDossier
                  work={active}
                  lang={lang}
                  index={pictures[active.id] ?? 0}
                  setIndex={(next) => selectPicture(active.id, next)}
                  onSelectNode={onSelectNode}
                  onCiteArticle={openCitation}
                  onOpenQuotes={() => {
                    onSelectNode(null);
                    setOverview("quotes");
                  }}
                />
              ) : (
                <WorkDetail
                  work={active}
                  lang={lang}
                  onSelectNode={onSelectNode}
                  onCiteArticle={openCitation}
                  index={pictures[active.id] ?? 0}
                  setIndex={(next) => selectPicture(active.id, next)}
                />
              )
            ) : (
              <ArchiveDrawer
                tab={overview ?? "timeline"}
                lang={lang}
                onSelectNode={(id) => {
                  setOverview(null);
                  onSelectNode(id);
                }}
                onCiteArticle={openCitation}
              />
            )}
          </div>
        )}
      </dialog>

      {/* Compact citation reader window — opens smoothly over the wall or work modal without leaving */}
      <CitationReader
        article={citedArticle}
        lang={lang}
        onClose={() => setCitationId(null)}
      />
    </section>
  );
}
