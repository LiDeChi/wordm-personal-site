import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  MEMORY_BOXES,
  MEMORY_BOX_BY_ID,
  MEMORY_LENS_COPY,
  type MemoryBox,
  type MemoryBoxId,
  type MemoryFieldZone,
  type RetrospectiveDimension,
} from "../data/memoryBoxes";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MemoryBoxSheet } from "./MemoryBoxSheet";
import "./MemoryField.css";

export interface MemoryFieldProps {
  lang: Lang;
  activeBoxId: MemoryBoxId | null;
  onSelectBox: (boxId: MemoryBoxId | null) => void;
  onOpenSurface: (surface: "projects" | "articles") => void;
  onOpenProject: (projectKey: string) => void;
  onOpenArticle: (articleId: string) => void;
}

type LensFilter = "all" | Exclude<RetrospectiveDimension, "anchor">;

interface ComputedFilament {
  key: string;
  sourceId: MemoryBoxId;
  targetId: MemoryBoxId;
  d: string;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
  relationLabel: Record<Lang, string>;
}

const ZONE_ORDER: readonly MemoryFieldZone[] = [
  "genesis",
  "exploration",
  "crucible",
  "anchor",
];

function boxMatchesLens(box: MemoryBox, lens: LensFilter): boolean {
  if (lens === "all") return true;
  return (
    box.badges.includes(lens) ||
    box.retrospectives.some((slice) => slice.dimension === lens)
  );
}

function lensHeadlineFor(box: MemoryBox, lens: LensFilter, lang: Lang): string | null {
  if (lens === "all") return null;
  const hit = box.retrospectives.find((slice) => slice.dimension === lens);
  return hit ? hit.headline[lang] : null;
}

export function MemoryField({
  lang,
  activeBoxId,
  onSelectBox,
  onOpenSurface,
  onOpenProject,
  onOpenArticle,
}: MemoryFieldProps) {
  const copy = MEMORY_LENS_COPY[lang];
  const [activeLens, setActiveLens] = useState<LensFilter>("all");
  const [focusedBoxId, setFocusedBoxId] = useState<MemoryBoxId | null>(null);
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [filaments, setFilaments] = useState<ComputedFilament[]>([]);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const boxRefs = useRef<Partial<Record<MemoryBoxId, HTMLButtonElement | null>>>({});
  const lastTriggerIdRef = useRef<MemoryBoxId | null>(null);
  const prevActiveBoxIdRef = useRef<MemoryBoxId | null>(activeBoxId);

  const activeBox = activeBoxId ? MEMORY_BOX_BY_ID[activeBoxId] ?? null : null;

  const boxesByZone = useMemo(() => {
    const grouped: Record<MemoryFieldZone, MemoryBox[]> = {
      genesis: [],
      exploration: [],
      crucible: [],
      anchor: [],
    };
    for (const box of MEMORY_BOXES) {
      grouped[box.zone].push(box);
    }
    return grouped;
  }, []);

  const lensCounts = useMemo(() => {
    const counts: Record<LensFilter, number> = {
      all: MEMORY_BOXES.length,
      pitfall: 0,
      missing: 0,
      lost: 0,
      unfinished: 0,
    };
    for (const box of MEMORY_BOXES) {
      if (boxMatchesLens(box, "pitfall")) counts.pitfall += 1;
      if (boxMatchesLens(box, "missing")) counts.missing += 1;
      if (boxMatchesLens(box, "lost")) counts.lost += 1;
      if (boxMatchesLens(box, "unfinished")) counts.unfinished += 1;
    }
    return counts;
  }, []);

  // All directed causal edges (skip bidirectional kernel<->freestyle in SVG because they share the architectural bridge)
  const rawEdges = useMemo(() => {
    const list: {
      key: string;
      sourceId: MemoryBoxId;
      targetId: MemoryBoxId;
      relationLabel: Record<Lang, string>;
    }[] = [];
    for (const box of MEMORY_BOXES) {
      for (const edge of box.causalEdges) {
        if (
          (box.id === "kernel" && edge.targetBoxId === "freestyle") ||
          (box.id === "freestyle" && edge.targetBoxId === "kernel")
        ) {
          continue;
        }
        list.push({
          key: `${box.id}->${edge.targetBoxId}`,
          sourceId: box.id,
          targetId: edge.targetBoxId,
          relationLabel: edge.relationLabel,
        });
      }
    }
    return list;
  }, []);

  const connectedSet = useMemo(() => {
    const set = new Set<MemoryBoxId>();
    if (!focusedBoxId) return set;
    set.add(focusedBoxId);
    const focused = MEMORY_BOX_BY_ID[focusedBoxId];
    for (const edge of focused.causalEdges) {
      set.add(edge.targetBoxId);
    }
    for (const box of MEMORY_BOXES) {
      if (box.causalEdges.some((edge) => edge.targetBoxId === focusedBoxId)) {
        set.add(box.id);
      }
    }
    return set;
  }, [focusedBoxId]);

  const measureFilaments = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width < 1020) {
      setCanvasSize({ width: 0, height: 0 });
      setFilaments([]);
      return;
    }

    const nextFilaments: ComputedFilament[] = [];

    for (const edge of rawEdges) {
      const sourceEl = boxRefs.current[edge.sourceId];
      const targetEl = boxRefs.current[edge.targetId];
      if (!sourceEl || !targetEl) continue;

      const sr = sourceEl.getBoundingClientRect();
      const tr = targetEl.getBoundingClientRect();

      const sxCenter = sr.left - canvasRect.left + sr.width / 2;
      const syCenter = sr.top - canvasRect.top + sr.height / 2;
      const txCenter = tr.left - canvasRect.left + tr.width / 2;
      const tyCenter = tr.top - canvasRect.top + tr.height / 2;

      const sameColumn = Math.abs(sxCenter - txCenter) < 60;

      let startX: number;
      let startY: number;
      let endX: number;
      let endY: number;
      let d: string;
      let midX: number;
      let midY: number;

      if (sameColumn) {
        const down = tyCenter > syCenter;
        startX = sr.left - canvasRect.left + sr.width / 2;
        startY = (down ? sr.bottom : sr.top) - canvasRect.top;
        endX = tr.left - canvasRect.left + tr.width / 2;
        endY = (down ? tr.top : tr.bottom) - canvasRect.top;
        const bend = down ? 18 : -18;
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${(startX + bend).toFixed(1)} ${((startY + endY) / 2).toFixed(1)}, ${(endX + bend).toFixed(1)} ${((startY + endY) / 2).toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        midX = (startX + endX) / 2 + bend * 0.7;
        midY = (startY + endY) / 2;
      } else {
        const leftToRight = txCenter >= sxCenter;
        startX = (leftToRight ? sr.right : sr.left) - canvasRect.left;
        startY = syCenter;
        endX = (leftToRight ? tr.left : tr.right) - canvasRect.left;
        endY = tyCenter;
        const dx = Math.abs(endX - startX);
        const curve = Math.max(44, Math.min(dx * 0.46, 150));
        const cp1x = leftToRight ? startX + curve : startX - curve;
        const cp2x = leftToRight ? endX - curve : endX + curve;
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${startY.toFixed(1)}, ${cp2x.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        // Cubic Bezier midpoint at t=0.5
        midX = 0.125 * startX + 0.375 * cp1x + 0.375 * cp2x + 0.125 * endX;
        midY = 0.125 * startY + 0.375 * startY + 0.375 * endY + 0.125 * endY;
      }

      nextFilaments.push({
        key: edge.key,
        sourceId: edge.sourceId,
        targetId: edge.targetId,
        d,
        midX,
        midY,
        endX,
        endY,
        relationLabel: edge.relationLabel,
      });
    }

    setCanvasSize({ width: canvasRect.width, height: canvasRect.height });
    setFilaments(nextFilaments);
  }, [rawEdges]);

  useLayoutEffect(() => {
    let rafId = window.requestAnimationFrame(measureFilaments);
    const canvas = canvasRef.current;

    const observer =
      typeof ResizeObserver !== "undefined" && canvas
        ? new ResizeObserver(() => {
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(measureFilaments);
          })
        : null;

    if (observer && canvas) {
      observer.observe(canvas);
    }

    const handleResize = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measureFilaments);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [measureFilaments, activeLens, lang]);

  // Restore keyboard focus to the triggering box when the sheet closes
  useEffect(() => {
    const wasOpen = prevActiveBoxIdRef.current !== null;
    const isNowClosed = activeBoxId === null;
    if (wasOpen && isNowClosed) {
      const returnId = lastTriggerIdRef.current ?? prevActiveBoxIdRef.current;
      if (returnId) {
        window.requestAnimationFrame(() => {
          boxRefs.current[returnId]?.focus();
        });
      }
    }
    prevActiveBoxIdRef.current = activeBoxId;
  }, [activeBoxId]);

  function openBox(boxId: MemoryBoxId) {
    lastTriggerIdRef.current = boxId;
    onSelectBox(boxId);
  }

  function handleSurfaceLink(event: MouseEvent<HTMLAnchorElement>, surface: "projects" | "articles") {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onOpenSurface(surface);
  }

  const activeLensMeta = copy.lenses.find((item) => item.id === activeLens) ?? copy.lenses[0];

  const activeFilaments = useMemo(() => {
    if (!focusedBoxId) return [];
    const matching = filaments.filter(
      (f) => f.sourceId === focusedBoxId,
    );
    // Show concise midpoint tags for outgoing causal edges from the focused box, avoiding overlap
    const placed: ComputedFilament[] = [];
    for (const item of matching) {
      const collides = placed.some(
        (existing) =>
          Math.abs(existing.midX - item.midX) < 164 &&
          Math.abs(existing.midY - item.midY) < 34,
      );
      if (!collides && placed.length < 2) {
        placed.push(item);
      }
    }
    return placed;
  }, [filaments, focusedBoxId]);

  const bridgeHighlighted =
    focusedBoxId === "kernel" || focusedBoxId === "freestyle";

  function renderBoxCard(box: MemoryBox) {
    const isAnchor = box.zone === "anchor";
    const matchesLens = boxMatchesLens(box, activeLens);
    const lensCue = lensHeadlineFor(box, activeLens, lang);

    let fieldTier: "rest" | "focal" | "connected" | "lens-match" | "ambient" = "rest";
    if (focusedBoxId) {
      if (box.id === focusedBoxId) fieldTier = "focal";
      else if (connectedSet.has(box.id)) fieldTier = "connected";
      else fieldTier = "ambient";
    } else if (activeLens !== "all") {
      fieldTier = matchesLens ? "lens-match" : "ambient";
    }

    const cover = box.specimens[0];
    const countsText =
      lang === "zh"
        ? `${box.specimens.length}图 · ${box.dialogues.length}话`
        : `${box.specimens.length} img · ${box.dialogues.length} log`;

    return (
      <button
        key={box.id}
        ref={(node) => {
          boxRefs.current[box.id] = node;
        }}
        type="button"
        className={`mf-box${isAnchor ? " is-anchor" : ""}`}
        data-box-id={box.id}
        data-field-tier={fieldTier}
        aria-label={`${box.order} ${box.title[lang]} — ${box.coverQuestion[lang]}`}
        onClick={() => openBox(box.id)}
        onMouseEnter={() => setFocusedBoxId(box.id)}
        onMouseLeave={() => setFocusedBoxId((prev) => (prev === box.id ? null : prev))}
        onFocus={() => setFocusedBoxId(box.id)}
        onBlur={() => setFocusedBoxId((prev) => (prev === box.id ? null : prev))}
      >
        <div className="mf-box-head">
          <div className="mf-box-eyebrow">
            <span className="mf-box-order">{box.order}</span>
            <span className="mf-box-period">{box.period[lang]}</span>
          </div>
          <h3 className="mf-box-title">{box.title[lang]}</h3>
        </div>

        <div className="mf-well">
          <img
            src={cover.src}
            alt={cover.alt[lang]}
            className="mf-well-img"
            style={{ objectPosition: cover.objectPosition ?? "center center" }}
            loading={isAnchor || box.zone === "genesis" ? "eager" : "lazy"}
          />
          {isAnchor ? (
            <span className="mf-anchor-corner" aria-hidden="true">
              <span className="mf-seal-dot" />
            </span>
          ) : null}
        </div>

        <p className="mf-box-question">{box.coverQuestion[lang]}</p>

        {lensCue ? (
          <p className="mf-box-lens-cue" title={lensCue}>
            {lensCue}
          </p>
        ) : null}

        <div className="mf-box-foot">
          <div className="mf-badge-row">
            {box.badges.map((badge) => (
              <span
                key={badge}
                className={`mf-stamp is-dim-${badge}${activeLens === badge ? " is-highlighted" : ""}`}
              >
                {badge === "anchor" ? <span className="mf-seal-dot" aria-hidden="true" /> : null}
                {copy.badges[badge]}
              </span>
            ))}
          </div>
          <span className="mf-box-inventory">{countsText}</span>
        </div>
      </button>
    );
  }

  return (
    <main className="memory-field" aria-label={copy.nav.fieldAria}>
      <div className="mf-grain" aria-hidden="true" />

      <header className="mf-topbar">
        <div className="mf-lens-bar" role="group" aria-label={copy.nav.lensAria}>
          {copy.lenses.map((lens) => {
            const active = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                className={`mf-lens-btn${active ? " is-active" : ""}`}
                aria-pressed={active}
                onClick={() => setActiveLens(lens.id)}
              >
                <span>{lens.label}</span>
                <span className="mf-lens-count">{lensCounts[lens.id]}</span>
                {active ? <span className="mf-seal-dot" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>

        <p className="mf-lens-whisper" aria-live="polite">
          {focusedBoxId && activeFilaments.length > 0
            ? activeFilaments
                .map(
                  (f) =>
                    `${MEMORY_BOX_BY_ID[f.sourceId].order}→${MEMORY_BOX_BY_ID[f.targetId].order} ${f.relationLabel[lang]}`,
                )
                .join("  ·  ")
            : activeLensMeta.description}
        </p>

        <nav className="mf-library-links" aria-label={lang === "zh" ? "站内馆藏" : "Site libraries"}>
          <a
            href={withSiteParams("/projects", { lang })}
            className="mf-library-btn"
            onClick={(event) => handleSurfaceLink(event, "projects")}
          >
            <span>{copy.nav.projects}</span>
            <span className="mf-lens-count">{copy.nav.projectsCount}</span>
          </a>
          <a
            href={withSiteParams("/blog", { lang })}
            className="mf-library-btn"
            onClick={(event) => handleSurfaceLink(event, "articles")}
          >
            <span>{copy.nav.articles}</span>
          </a>
        </nav>
      </header>

      <div className="mf-stage">
        <div className="mf-canvas" ref={canvasRef}>
          {/* Dynamic SVG causal filament layer */}
          {canvasSize.width > 0 && filaments.length > 0 ? (
            <svg
              className="mf-filament-layer"
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              aria-hidden="true"
            >
              {filaments.map((filament) => {
                const isActive =
                  focusedBoxId !== null &&
                  (filament.sourceId === focusedBoxId || filament.targetId === focusedBoxId);
                const isDimmed = focusedBoxId !== null && !isActive;
                return (
                  <g
                    key={filament.key}
                    className={`mf-filament${isActive ? " is-active" : ""}${isDimmed ? " is-dimmed" : ""}`}
                  >
                    <path d={filament.d} className="mf-filament-path" />
                    {isActive ? (
                      <circle
                        cx={filament.endX}
                        cy={filament.endY}
                        r="3"
                        className="mf-filament-tip"
                      />
                    ) : null}
                  </g>
                );
              })}
            </svg>
          ) : null}

          {/* Floating midpoint causal relation tags (clamped safely inside canvas) */}
          {canvasSize.width > 0 && activeFilaments.length > 0 ? (
            <div className="mf-filament-tags" aria-hidden="true">
              {activeFilaments.map((filament) => {
                const clampedX = Math.max(96, Math.min(canvasSize.width - 96, filament.midX));
                const clampedY = Math.max(24, Math.min(canvasSize.height - 24, filament.midY));
                return (
                  <span
                    key={`tag-${filament.key}`}
                    className="mf-filament-tag"
                    style={{ left: `${clampedX}px`, top: `${clampedY}px` }}
                  >
                    {filament.relationLabel[lang]}
                  </span>
                );
              })}
            </div>
          ) : null}

          {/* 4-Column Asymmetric River Topology: 2 + 3 + 3 --> 2 */}
          <div className="mf-river-grid">
            {ZONE_ORDER.map((zone) => {
              const zoneCopy = copy.zones[zone];
              const zoneBoxes = boxesByZone[zone];

              if (zone === "anchor") {
                const kernelBox = zoneBoxes[0];
                const freestyleBox = zoneBoxes[1];
                return (
                  <section
                    key={zone}
                    className="mf-column is-zone-anchor"
                    aria-label={zoneCopy.title}
                  >
                    <header className="mf-column-head">
                      <span className="mf-column-sub">{zoneCopy.subtitle}</span>
                      <h2 className="mf-column-title">{zoneCopy.title}</h2>
                    </header>
                    <div className="mf-anchor-stack">
                      {kernelBox ? renderBoxCard(kernelBox) : null}
                      <div
                        className={`mf-anchor-bridge${bridgeHighlighted ? " is-active" : ""}`}
                        aria-label={copy.anchorBridge.caption}
                      >
                        <span className="mf-bridge-line" aria-hidden="true" />
                        <span className="mf-bridge-pill">
                          <span className="mf-seal-dot" aria-hidden="true" />
                          <strong>{copy.anchorBridge.title}</strong>
                          <span className="mf-bridge-path">~/.shengsheng/freestyle.json</span>
                        </span>
                        <span className="mf-bridge-line" aria-hidden="true" />
                      </div>
                      {freestyleBox ? renderBoxCard(freestyleBox) : null}
                    </div>
                  </section>
                );
              }

              return (
                <section
                  key={zone}
                  className={`mf-column is-zone-${zone}`}
                  aria-label={zoneCopy.title}
                >
                  <header className="mf-column-head">
                    <span className="mf-column-sub">{zoneCopy.subtitle}</span>
                    <h2 className="mf-column-title">{zoneCopy.title}</h2>
                  </header>
                  <div className="mf-column-stack">
                    {zoneBoxes.map((box) => renderBoxCard(box))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      {activeBox ? (
        <MemoryBoxSheet
          key={activeBox.id}
          lang={lang}
          box={activeBox}
          onClose={() => onSelectBox(null)}
          onSelectBox={(id) => openBox(id)}
          onOpenProject={onOpenProject}
          onOpenArticle={onOpenArticle}
        />
      ) : null}
    </main>
  );
}
