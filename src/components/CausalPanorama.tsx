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
  CONVERGENCE_HOPS,
  LINEAGE_STAGES,
  QUOTE_THEMES,
  SELECTED_QUOTES,
  SYSTEMIC_LESSONS,
  type QuoteThemeId,
} from "../data/trajectoryArchive";
import { PERSONAL_PROJECTS } from "../data/fountFields";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MathText } from "./MathText";
import { MemoryLightbox } from "./MemoryLightbox";
import { ShengShengDiagram } from "./ShengShengDiagram";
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
  onTabChange,
  lang,
  onSelectNode,
  onCiteArticle,
}: {
  tab: ArchiveTab;
  onTabChange: (next: ArchiveTab) => void;
  lang: Lang;
  onSelectNode: (id: CausalNodeId) => void;
  onCiteArticle: (articleId: string) => void;
}) {
  const zh = lang === "zh";
  const [quoteTheme, setQuoteTheme] = useState<QuoteThemeId>("all");

  const visibleQuotes = useMemo(
    () =>
      quoteTheme === "all"
        ? SELECTED_QUOTES
        : SELECTED_QUOTES.filter((q) => q.theme === quoteTheme),
    [quoteTheme],
  );

  return (
    <div className="cp-archive">
      <div className="cp-archive-tabs" role="tablist" aria-label={zh ? "档案视图" : "Archive views"}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "timeline"}
          onClick={() => onTabChange("timeline")}
        >
          {zh ? "十三件代表作" : "13 Core Works"}
          <span>{works.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "lineage"}
          onClick={() => onTabChange("lineage")}
        >
          {zh ? "完整脉络（2023–2027）" : "Full Lineage (2023–2027)"}
          <span>{LINEAGE_STAGES.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quotes"}
          onClick={() => onTabChange("quotes")}
        >
          {zh ? "思想原话集" : "Selected Quotes"}
          <span>{SELECTED_QUOTES.length}</span>
        </button>
      </div>

      {tab === "timeline" && (
        <div className="cp-routes">
          {FEATURE.chapters.map((chapter, index) => (
            <section key={chapter.en}>
              <h3>{chapter[lang]}</h3>
              <p className="cp-chapter-question">{chapter.question[lang]}</p>
              {works.filter((work) => work.chapter === index).map((work) => {
                const num = String(works.indexOf(work) + 1).padStart(2, "0");
                return (
                  <button type="button" key={work.id} onClick={() => onSelectNode(work.id)}>
                    <small>{num} · {work.period[lang]}</small>
                    <strong>{work.title[lang]}</strong>
                    <span>{work.story[0].lead[lang]}</span>
                  </button>
                );
              })}
            </section>
          ))}
        </div>
      )}

      {tab === "lineage" && (
        <div className="cp-lineage">
          <p className="cp-archive-intro">
            {zh
              ? "画廊只陈列了 13 件代表标本；下面补齐从 2023 年远源到 2027 年初三仓合流的完整八段演进，讲清每个阶段要解决的问题、做了什么，以及逼向下一段的转折。"
              : "The gallery exhibits 13 representative specimens; below is the full eight-stage lineage from 2023 origins to the Jan 2027 three-repo convergence—stating each stage’s problem, builds, and turning point."}
          </p>
          <ol className="cp-lineage-list">
            {LINEAGE_STAGES.map((stage) => (
              <li key={stage.id} className="cp-lineage-stage">
                <div className="cp-lineage-head">
                  <span className="cp-lineage-idx" aria-hidden="true">{stage.index}</span>
                  <div>
                    <small>{stage.period[lang]}</small>
                    <h3>{stage.title[lang]}</h3>
                  </div>
                </div>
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
              </li>
            ))}
          </ol>
        </div>
      )}

      {tab === "quotes" && (
        <div className="cp-quotes-pane">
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
          <ul className="cp-quote-list">
            {visibleQuotes.map((item) => (
              <li key={item.id} className="cp-quote-card">
                <blockquote>{item.text[lang]}</blockquote>
                <p className="cp-quote-note">{item.note[lang]}</p>
                <footer className="cp-quote-foot">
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
                </footer>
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

function ArchitectureBreakdown({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="cp-sys" aria-label={zh ? "生生的核心架构" : "Core architecture of ShengSheng"}>
      <h3>{zh ? "生生的核心架构" : "Core architecture of ShengSheng"}</h3>
      <ol className="cp-sys-list">
        {FEATURE.architecture.map((part) => (
          <li key={part.index} className="cp-sys-item">
            <div className="cp-sys-head">
              <span className="cp-sys-idx" aria-hidden="true">{part.index}</span>
              <div>
                <strong>{part.name[lang]}</strong>
                <small>{part.subtitle[lang]}</small>
              </div>
            </div>
            <p>{part.detail[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function HonestLedger({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="cp-ledger" aria-label={zh ? "走到今天：诚实实账" : "Where it stands: honest ledger"}>
      <h3>{zh ? "走到今天：诚实实账（截至 2027.01）" : "Where it stands: honest ledger (Jan 2027)"}</h3>
      <dl className="cp-ledger-list">
        {FEATURE.honestLedger.map((entry) => (
          <div key={entry.label.en} className="cp-ledger-item">
            <dt>
              <strong>{entry.label[lang]}</strong>
              <span>{entry.metric[lang]}</span>
            </dt>
            <dd>{entry.detail[lang]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ConvergenceHops({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="cp-hops" aria-label={zh ? "11–12 月收束过程" : "Nov–Dec convergence path"}>
      <h3>{zh ? "收束过程：从 Enacture 到三仓合流（2026.11 — 2027.01）" : "Convergence path: Enacture to three repos (Nov 2026 – Jan 2027)"}</h3>
      <ol className="cp-hops-list">
        {CONVERGENCE_HOPS.map((hop) => (
          <li key={hop.id} className="cp-hop-item">
            <div className="cp-hop-head">
              <strong>{hop.name[lang]}</strong>
              <span>{hop.period[lang]} · {hop.scale[lang]}</span>
            </div>
            <p><em>{zh ? "问题：" : "Problem: "}</em>{hop.problem[lang]}</p>
            <p><em>{zh ? "做了什么：" : "Built: "}</em>{hop.built[lang]}</p>
            <p className="cp-hop-lesson"><em>{zh ? "教训与推进：" : "Lesson: "}</em>{hop.lesson[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SystemicLessons({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <section className="cp-lessons" aria-label={zh ? "全年七大系统性教训" : "Seven systemic lessons"}>
      <h3>{zh ? "全年反复撞墙总结出的七条铁律" : "Seven systemic lessons from a year of failures"}</h3>
      <ol className="cp-lessons-list">
        {SYSTEMIC_LESSONS.map((lesson) => (
          <li key={lesson.index} className="cp-lesson-item">
            <div className="cp-lesson-head">
              <span className="cp-sys-idx" aria-hidden="true">{lesson.index}</span>
              <strong>{lesson.title[lang]}</strong>
            </div>
            <p className="cp-lesson-ev">{lesson.evidence[lang]}</p>
            <p className="cp-lesson-rule">{lesson.rule[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Story({ work, index, lang }: Omit<PictureProps, "setIndex">) {
  const first = passageFor(work, work.gallery[index]);
  return (
    <>
      <Passage passage={first} workTitle={work.title[lang]} lang={lang} />
      {work.id === "a1" && <ArchitectureBreakdown lang={lang} />}
      {work.story.filter((passage) => passage !== first).map((passage) => (
        <Passage key={passage.quote.zh + passage.lead.zh} passage={passage} workTitle={work.title[lang]} lang={lang} />
      ))}
      {work.id === "a1" && <ConvergenceHops lang={lang} />}
      {work.id === "a1" && <HonestLedger lang={lang} />}
      {work.id === "a1" && <SystemicLessons lang={lang} />}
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
  const total = work.gallery.length;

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
  const dialogHeading = active
    ? active.title[lang]
    : overview === "lineage"
      ? (zh ? "完整脉络（2023–2027）" : "Full Lineage (2023–2027)")
      : overview === "quotes"
        ? (zh ? "思想原话集" : "Selected Quotes")
        : (zh ? "十三件代表作" : "13 Core Works");

  const goTo = useCallback((i: number, animate = true) => {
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
    const smooth = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "instant" });
  }, []);

  const position = useRef(current);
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
      goTo(i);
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
      if (!rail || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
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
                onClick={() => goTo(firstOfChapter)}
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
              <button type="button" className="cp-invite" onClick={() => goTo(THESIS_INDEX)}>
                {zh ? "阅读思想纲领" : "Read the thesis"} <Arrow />
              </button>
              <button type="button" className="cp-secondary" onClick={() => goTo(0)}>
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
                  {zh ? "查看生生现状 ↗" : "Inspect ShengSheng ↗"}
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
              onClick={() => goTo(INTRO_INDEX)}
            >
              {zh ? "序" : "Intro"}
            </button>
            <button
              type="button"
              aria-current={current === THESIS_INDEX ? "true" : undefined}
              onClick={() => goTo(THESIS_INDEX)}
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
                  onClick={() => goTo(i)}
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
            onClick={() => goTo(Math.max(INTRO_INDEX, current - 1))}><Arrow back /></button>
          <span aria-live="polite">{stageCounter}</span>
          <button type="button" aria-label={zh ? "下一处" : "Next"} disabled={current === works.length - 1}
            onClick={() => goTo(Math.min(works.length - 1, current + 1))}><Arrow /></button>
        </div>
      </nav>

      <dialog className="cp-dialog" ref={dialog} aria-labelledby="cp-heading"
        onCancel={(event) => { event.preventDefault(); dismiss(); }}
        onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}>
        {modal && (
          <div key={activeNodeId ?? "archive"} className="cp-panel">
            <header>
              <div>
                {active && <small>{FEATURE.chapters[active.chapter][lang]} · {active.period[lang]}</small>}
                <h2 id="cp-heading">{dialogHeading}</h2>
              </div>
              <button type="button" className="cp-close" onClick={dismiss}>
                {zh ? "收回" : "Close"} <span aria-hidden="true">×</span>
              </button>
            </header>
            {active ? (
              <WorkDetail
                work={active}
                lang={lang}
                onSelectNode={onSelectNode}
                onCiteArticle={openCitation}
                index={pictures[active.id] ?? 0}
                setIndex={(next) => selectPicture(active.id, next)}
              />
            ) : (
              <ArchiveDrawer
                tab={overview ?? "timeline"}
                onTabChange={setOverview}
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
