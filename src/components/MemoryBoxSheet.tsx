import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  MEMORY_BOXES,
  MEMORY_BOX_BY_ID,
  MEMORY_LENS_COPY,
  type MemoryBox,
  type MemoryBoxId,
} from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MemoryLightbox } from "./MemoryLightbox";

export interface MemoryBoxSheetProps {
  lang: Lang;
  box: MemoryBox;
  onClose: () => void;
  onSelectBox: (boxId: MemoryBoxId) => void;
  onOpenProject: (projectKey: string) => void;
  onOpenArticle: (articleId: string) => void;
}

export function MemoryBoxSheet({
  lang,
  box,
  onClose,
  onSelectBox,
  onOpenProject,
  onOpenArticle,
}: MemoryBoxSheetProps) {
  const copy = MEMORY_LENS_COPY[lang];
  const [specimenIndex, setSpecimenIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "failed">("idle");
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const specimenStageRef = useRef<HTMLButtonElement | null>(null);

  const boxIndex = useMemo(
    () => MEMORY_BOXES.findIndex((item) => item.id === box.id),
    [box.id],
  );
  const prevBox = MEMORY_BOXES[(boxIndex - 1 + MEMORY_BOXES.length) % MEMORY_BOXES.length];
  const nextBox = MEMORY_BOXES[(boxIndex + 1) % MEMORY_BOXES.length];

  const incomingEdges = useMemo(
    () =>
      MEMORY_BOXES.filter((candidate) => candidate.id !== box.id).flatMap((candidate) =>
        candidate.causalEdges
          .filter((edge) => edge.targetBoxId === box.id)
          .map((edge) => ({
            sourceBox: candidate,
            relationLabel: edge.relationLabel,
          })),
      ),
    [box.id],
  );

  useEffect(() => {
    closeBtnRef.current?.focus();
  }, [box.id]);

  useEffect(() => {
    if (lightboxIndex !== null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        event.preventDefault();
        onSelectBox(prevBox.id);
      } else if (event.key === "ArrowRight" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        event.preventDefault();
        onSelectBox(nextBox.id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextBox.id, onClose, onSelectBox, prevBox.id]);

  async function handleShare() {
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("box", box.id);
    shareUrl.searchParams.set("lang", lang);
    const text = shareUrl.toString();

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setShareStatus("copied");
      } else {
        setShareStatus("failed");
      }
    } catch {
      setShareStatus("failed");
    }

    window.setTimeout(() => setShareStatus("idle"), 2200);
  }

  if (typeof document === "undefined") return null;

  const activeSpecimen = box.specimens[specimenIndex] ?? box.specimens[0];
  const specimenCounter = `${String(specimenIndex + 1).padStart(2, "0")} / ${String(box.specimens.length).padStart(2, "0")}`;

  return createPortal(
    <>
      <div
        className="mf-sheet-backdrop"
        role="presentation"
        onClick={onClose}
      >
        <article
          className={`mf-sheet${box.zone === "anchor" ? " is-anchor-sheet" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mf-sheet-title"
          aria-describedby="mf-sheet-question"
          onClick={(event) => event.stopPropagation()}
        >
          <header className="mf-sheet-header">
            <div className="mf-sheet-title-group">
              <div className="mf-sheet-kicker">
                <span className="mf-mono-tag">
                  {box.order} / {String(MEMORY_BOXES.length).padStart(2, "0")}
                </span>
                <span className="mf-sheet-dot-sep" aria-hidden="true">·</span>
                <span className="mf-sheet-period">{box.period[lang]}</span>
                <span className="mf-sheet-dot-sep" aria-hidden="true">·</span>
                <span className="mf-sheet-role">{box.roleTag[lang]}</span>
              </div>
              <h2 id="mf-sheet-title" className="mf-sheet-title">
                {box.title[lang]}
              </h2>
              <p className="mf-sheet-cluster">{box.projectCluster}</p>
            </div>

            <div className="mf-sheet-controls">
              <div className="mf-sheet-step-group">
                <button
                  type="button"
                  className="mf-paper-btn mf-paper-btn-quiet"
                  onClick={() => onSelectBox(prevBox.id)}
                  title={`${copy.sheet.prevBox}: ${prevBox.title[lang]}`}
                >
                  ← {copy.sheet.prevBox}
                </button>
                <button
                  type="button"
                  className="mf-paper-btn mf-paper-btn-quiet"
                  onClick={() => onSelectBox(nextBox.id)}
                  title={`${copy.sheet.nextBox}: ${nextBox.title[lang]}`}
                >
                  {copy.sheet.nextBox} →
                </button>
              </div>

              <button
                type="button"
                className="mf-paper-btn mf-paper-btn-quiet"
                onClick={handleShare}
              >
                {shareStatus === "copied"
                  ? copy.sheet.copied
                  : shareStatus === "failed"
                    ? copy.sheet.copyFailed
                    : copy.sheet.share}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                className="mf-paper-btn"
                onClick={onClose}
              >
                {copy.sheet.close}
                <span className="mf-keycap">Esc</span>
              </button>
            </div>
          </header>

          <div className="mf-sheet-body">
            {/* Left wing: Visual Specimens & Cross-References */}
            <section className="mf-sheet-gallery" aria-label={copy.sheet.specimensTitle}>
              <div className="mf-section-head">
                <h3>{copy.sheet.specimensTitle}</h3>
                <div className="mf-section-head-right">
                  {activeSpecimen.isTallForensic ? (
                    <span className="mf-forensic-note">{copy.sheet.tallEvidenceHint}</span>
                  ) : null}
                  <span className="mf-mono-tag">{specimenCounter}</span>
                </div>
              </div>

              <button
                ref={specimenStageRef}
                type="button"
                className="mf-specimen-stage"
                onClick={() => setLightboxIndex(specimenIndex)}
                aria-label={`${copy.sheet.openLightbox}: ${activeSpecimen.alt[lang]}`}
              >
                <img
                  src={activeSpecimen.src}
                  alt={activeSpecimen.alt[lang]}
                  className="mf-specimen-main-img"
                  style={{
                    objectPosition: activeSpecimen.objectPosition ?? "center center",
                  }}
                />
                <span className="mf-specimen-loupe">{copy.sheet.openLightbox}</span>
              </button>

              <p className="mf-specimen-caption">{activeSpecimen.caption[lang]}</p>

              {box.specimens.length > 1 ? (
                <div className="mf-contact-strip" role="tablist" aria-label={copy.sheet.specimensTitle}>
                  {box.specimens.map((specimen, idx) => {
                    const selected = idx === specimenIndex;
                    return (
                      <button
                        key={specimen.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        className={`mf-contact-thumb${selected ? " is-selected" : ""}`}
                        onClick={() => setSpecimenIndex(idx)}
                      >
                        <img
                          src={specimen.src}
                          alt={specimen.alt[lang]}
                          style={{ objectPosition: specimen.objectPosition ?? "center center" }}
                          loading="lazy"
                        />
                        <span className="mf-contact-index">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div className="mf-sheet-links-grid">
                {(box.causalEdges.length > 0 || incomingEdges.length > 0) ? (
                  <div className="mf-link-block">
                    <h4 className="mf-mini-head">{copy.sheet.causalLinksTitle}</h4>
                    <div className="mf-chip-list">
                      {box.causalEdges.map((edge) => {
                        const target = MEMORY_BOX_BY_ID[edge.targetBoxId];
                        if (!target) return null;
                        return (
                          <button
                            key={`out-${edge.targetBoxId}`}
                            type="button"
                            className="mf-causal-chip is-outgoing"
                            onClick={() => onSelectBox(target.id)}
                          >
                            <span className="mf-causal-chip-dir">
                              → {target.order} {target.title[lang]}
                            </span>
                            <span className="mf-causal-chip-rel">
                              {edge.relationLabel[lang]}
                            </span>
                          </button>
                        );
                      })}
                      {incomingEdges.map(({ sourceBox, relationLabel }) => (
                        <button
                          key={`in-${sourceBox.id}`}
                          type="button"
                          className="mf-causal-chip is-incoming"
                          onClick={() => onSelectBox(sourceBox.id)}
                        >
                          <span className="mf-causal-chip-dir">
                            ← {sourceBox.order} {sourceBox.title[lang]}
                          </span>
                          <span className="mf-causal-chip-rel">
                            {relationLabel[lang]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {box.relatedLinks.length > 0 ? (
                  <div className="mf-link-block">
                    <h4 className="mf-mini-head">{copy.sheet.relatedLinksTitle}</h4>
                    <div className="mf-related-list">
                      {box.relatedLinks.map((link) => {
                        if (link.kind === "standalone-work") {
                          return (
                            <a
                              key={`${link.kind}-${link.target}`}
                              href={withSiteParams(link.target, { lang })}
                              className="mf-related-chip"
                            >
                              <span>{link.label[lang]}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          );
                        }
                        return (
                          <button
                            key={`${link.kind}-${link.target}`}
                            type="button"
                            className="mf-related-chip"
                            onClick={() => {
                              if (link.kind === "project-card") {
                                onOpenProject(link.target);
                              } else {
                                onOpenArticle(link.target);
                              }
                            }}
                          >
                            <span>{link.label[lang]}</span>
                            <span aria-hidden="true">→</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            {/* Right wing: Real Dialogues, Turning-Point Milestones & North-Star Retrospectives */}
            <div className="mf-sheet-dossier">
              <p id="mf-sheet-question" className="mf-dossier-question">
                {box.coverQuestion[lang]}
              </p>

              {/* 1. Primary Conversations */}
              <section className="mf-dossier-section" aria-label={copy.sheet.dialoguesTitle}>
                <div className="mf-section-head">
                  <h3>{copy.sheet.dialoguesTitle}</h3>
                  <span className="mf-mono-tag">{box.dialogues.length}</span>
                </div>
                <div className="mf-dialogue-stack">
                  {box.dialogues.map((excerpt) => (
                    <blockquote key={excerpt.id} className="mf-dialogue-card">
                      <header className="mf-dialogue-meta">
                        <span className="mf-dialogue-date">{excerpt.date}</span>
                        <span className="mf-dialogue-source">{copy.sources[excerpt.source]}</span>
                        <span className="mf-dialogue-ref">{excerpt.archiveRef}</span>
                        <span className="mf-dialogue-title">{excerpt.sourceTitle[lang]}</span>
                      </header>
                      <p className="mf-dialogue-words">{excerpt.myWords[lang]}</p>
                      {excerpt.echoOrTurn ? (
                        <footer className="mf-dialogue-turn">
                          <span className="mf-turn-label">{copy.sheet.echoLabel}</span>
                          <span>{excerpt.echoOrTurn[lang]}</span>
                        </footer>
                      ) : null}
                    </blockquote>
                  ))}
                </div>
              </section>

              {/* 2. Key Milestones */}
              <section className="mf-dossier-section" aria-label={copy.sheet.milestonesTitle}>
                <div className="mf-section-head">
                  <h3>{copy.sheet.milestonesTitle}</h3>
                  <span className="mf-mono-tag">{box.milestones.length}</span>
                </div>
                <ol className="mf-milestone-list">
                  {box.milestones.map((item) => (
                    <li key={`${item.date}-${item.event.zh.slice(0, 12)}`} className="mf-milestone-item">
                      <span className="mf-milestone-node" aria-hidden="true" />
                      <span className="mf-milestone-date">{item.date}</span>
                      <p className="mf-milestone-event">{item.event[lang]}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 3. Freestyle × ShengSheng-Kernel Retrospective Slices */}
              <section className="mf-dossier-section" aria-label={copy.sheet.retrospectivesTitle}>
                <div className="mf-section-head">
                  <h3>{copy.sheet.retrospectivesTitle}</h3>
                  <span className="mf-mono-tag">{box.retrospectives.length}</span>
                </div>
                <div className="mf-retro-stack">
                  {box.retrospectives.map((slice) => (
                    <div
                      key={`${slice.dimension}-${slice.headline.zh.slice(0, 12)}`}
                      className={`mf-retro-card is-dim-${slice.dimension}`}
                    >
                      <div className="mf-retro-head">
                        <span className={`mf-dim-tag is-dim-${slice.dimension}`}>
                          {slice.dimension === "unfinished" ? (
                            <span className="mf-seal-dot" aria-hidden="true" />
                          ) : null}
                          {copy.badges[slice.dimension]}
                        </span>
                        <h4>{slice.headline[lang]}</h4>
                      </div>
                      <p>{slice.detail[lang]}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>
      </div>

      {lightboxIndex !== null ? (
        <MemoryLightbox
          lang={lang}
          copy={copy.lightbox}
          specimens={box.specimens}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => {
            setLightboxIndex(null);
            window.requestAnimationFrame(() => {
              specimenStageRef.current?.focus();
            });
          }}
        />
      ) : null}
    </>,
    document.body,
  );
}
