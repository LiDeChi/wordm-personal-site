import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { MemoryLensCopy, MemorySpecimenImage } from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";

export interface MemoryLightboxProps {
  portalTarget?: HTMLElement;
  lang: Lang;
  copy: MemoryLensCopy["lightbox"];
  specimens: readonly MemorySpecimenImage[];
  index: number;
  onIndexChange: (nextIndex: number) => void;
  onClose: () => void;
}

export function MemoryLightbox({
  portalTarget,
  lang,
  copy,
  specimens,
  index,
  onIndexChange,
  onClose,
}: MemoryLightboxProps) {
  const specimen = specimens[index] ?? specimens[0];
  const [zoomOverride, setZoomOverride] = useState<{
    specimenId: string;
    value: boolean;
  } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const forensicZoom =
    specimen && zoomOverride?.specimenId === specimen.id
      ? zoomOverride.value
      : Boolean(specimen?.isTallForensic);

  function toggleForensicZoom() {
    if (!specimen) return;
    setZoomOverride({ specimenId: specimen.id, value: !forensicZoom });
  }

  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
    }
  }, [specimen?.id]);

  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowLeft" && specimens.length > 1) {
        event.preventDefault();
        event.stopPropagation();
        onIndexChange((index - 1 + specimens.length) % specimens.length);
      } else if (event.key === "ArrowRight" && specimens.length > 1) {
        event.preventDefault();
        event.stopPropagation();
        onIndexChange((index + 1) % specimens.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [index, onClose, onIndexChange, specimens.length]);

  if (!specimen || typeof document === "undefined") return null;

  const counter = `${String(index + 1).padStart(2, "0")} / ${String(specimens.length).padStart(2, "0")}`;

  return createPortal(
    <div
      className="mf-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={copy.aria}
      onClick={onClose}
    >
      <div className="mf-lightbox-shell" onClick={(event) => event.stopPropagation()}>
        <header className="mf-lightbox-bar">
          <div className="mf-lightbox-meta">
            <span className="mf-mono-tag">{counter}</span>
            {specimen.isTallForensic ? (
              <span className="mf-lightbox-hint">{copy.scrollHint}</span>
            ) : null}
          </div>

          <div className="mf-lightbox-actions">
            <button
              type="button"
              className={`mf-paper-btn mf-paper-btn-quiet${forensicZoom ? " is-active" : ""}`}
              aria-pressed={forensicZoom}
              onClick={toggleForensicZoom}
            >
              {forensicZoom
                ? lang === "zh" ? "适配视口" : "Fit view"
                : lang === "zh" ? "原宽通览" : "Full width"}
            </button>

            {specimens.length > 1 ? (
              <div className="mf-lightbox-nav">
                <button
                  type="button"
                  className="mf-paper-btn mf-paper-btn-quiet"
                  aria-label={copy.prev}
                  onClick={() => onIndexChange((index - 1 + specimens.length) % specimens.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="mf-paper-btn mf-paper-btn-quiet"
                  aria-label={copy.next}
                  onClick={() => onIndexChange((index + 1) % specimens.length)}
                >
                  →
                </button>
              </div>
            ) : null}

            <button
              ref={closeBtnRef}
              type="button"
              className="mf-paper-btn"
              onClick={onClose}
            >
              {copy.close}
              <span className="mf-keycap">Esc</span>
            </button>
          </div>
        </header>

        <div
          ref={stageRef}
          className={`mf-lightbox-stage${forensicZoom ? " is-forensic" : " is-fit"}`}
        >
          <img
            src={specimen.src}
            alt={specimen.alt[lang]}
            className="mf-lightbox-img"
            onClick={toggleForensicZoom}
          />
        </div>

        <footer className="mf-lightbox-caption">
          <p>{specimen.caption[lang]}</p>
        </footer>
      </div>
    </div>,
    portalTarget ?? document.body,
  );
}
