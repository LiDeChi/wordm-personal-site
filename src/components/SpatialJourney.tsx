import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PUBLIC_STRATA,
  type PublicPlaneSpec,
  type PublicStratum,
  type PublicStratumId,
} from "../data/publicJourney";
import type { Lang } from "../i18n/lang";
import { withSiteParams } from "../lib/lang-url";
import { MEMORY_LENS_COPY } from "../data/memoryBoxes";
import { MemoryLightbox } from "./MemoryLightbox";
import "./MemoryField.css";
import "./SpatialJourney.css";

interface SpatialJourneyProps {
  lang: Lang;
  activeStratumId: PublicStratumId | null;
  onSelectStratum: (id: PublicStratumId | null) => void;
  onOpenProject: (projectKey: string) => void;
  onOpenArticle: (articleId: string) => void;
}

const MAX_Z = Math.abs(PUBLIC_STRATA[PUBLIC_STRATA.length - 1].zDepth);
const STEP_Z = 1100;
const FOCAL_LENGTH = 1180;
const SIGHTLINE_GAPS = [340, 245, 155, 82, 0] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function drawArchitecturalChamber(
  canvas: HTMLCanvasElement,
  cameraZ: number,
  tiltX: number,
  tiltY: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;

  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const isNight = document.documentElement.getAttribute("data-theme") === "night";
  const vpX = w * 0.5 - tiltX * 42;
  const vpY = h * 0.41 - tiltY * 24;

  const project = (x: number, y: number, relZ: number) => {
    const denom = FOCAL_LENGTH - relZ;
    if (denom <= 60) return null;
    const scale = FOCAL_LENGTH / denom;
    return {
      x: vpX + x * scale,
      y: vpY + y * scale,
      scale,
    };
  };

  const inkRgb = isNight ? "236, 234, 226" : "30, 33, 30";
  const vermilionRgb = isNight ? "223, 97, 70" : "194, 66, 41";
  const pineRgb = isNight ? "128, 174, 156" : "48, 96, 82";

  // 1. Perspective architectural corner rails converging toward vanishing horizon
  const ribW = Math.min(w * 0.48, 660);
  const ribTop = -h * 0.36;
  const ribBottom = h * 0.34;
  const nearZ = 220;
  const farZ = -5200;

  const corners: Array<[number, number]> = [
    [-ribW, ribTop],
    [ribW, ribTop],
    [ribW, ribBottom],
    [-ribW, ribBottom],
  ];

  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(${inkRgb}, ${isNight ? 0.085 : 0.085})`;
  for (const [cx, cy] of corners) {
    const pNear = project(cx, cy, nearZ);
    const pFar = project(cx, cy, farZ);
    if (pNear && pFar) {
      ctx.beginPath();
      ctx.moveTo(pNear.x, pNear.y);
      ctx.lineTo(pFar.x, pFar.y);
      ctx.stroke();
    }
  }

  // Central floor meridian datum line
  const mNear = project(0, ribBottom, nearZ);
  const mFar = project(0, ribBottom, farZ);
  if (mNear && mFar) {
    ctx.strokeStyle = `rgba(${inkRgb}, ${isNight ? 0.1 : 0.11})`;
    ctx.beginPath();
    ctx.moveTo(mNear.x, mNear.y);
    ctx.lineTo(mFar.x, mFar.y);
    ctx.stroke();
  }

  // 2. Architectural portal ribs at each Stratum Z
  for (let i = 0; i < PUBLIC_STRATA.length; i += 1) {
    const relZ = PUBLIC_STRATA[i].zDepth + cameraZ;
    if (relZ > 180 || relZ < -4800) continue;
    const tl = project(-ribW, ribTop, relZ);
    const tr = project(ribW, ribTop, relZ);
    const br = project(ribW, ribBottom, relZ);
    const bl = project(-ribW, ribBottom, relZ);
    if (!tl || !tr || !br || !bl) continue;

    const distAlpha = clamp(1 - Math.abs(relZ) / 4200, 0.06, 1);
    const isCore = i === PUBLIC_STRATA.length - 1;
    ctx.strokeStyle = isCore
      ? `rgba(${vermilionRgb}, ${(distAlpha * (isNight ? 0.24 : 0.22)).toFixed(3)})`
      : `rgba(${inkRgb}, ${(distAlpha * (isNight ? 0.11 : 0.11)).toFixed(3)})`;
    ctx.lineWidth = isCore ? 1.2 : 0.9;
    ctx.beginPath();
    ctx.moveTo(tl.x, tl.y);
    ctx.lineTo(tr.x, tr.y);
    ctx.lineTo(br.x, br.y);
    ctx.lineTo(bl.x, bl.y);
    ctx.closePath();
    ctx.stroke();
  }

  // 3. Twin 3D converging filaments: Thought (Left) & Engineering (Right) curving into Stratum V
  const planeW = clamp(w * 0.24, 285, 360);
  const drawTrackFilament = (side: -1 | 1, rgb: string) => {
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < PUBLIC_STRATA.length; i += 1) {
      const relZ = PUBLIC_STRATA[i].zDepth + cameraZ;
      if (relZ > 240) continue;
      const gap = SIGHTLINE_GAPS[i] ?? 0;
      const xWorld = i === PUBLIC_STRATA.length - 1 ? 0 : side * (planeW * 0.5 + gap * 0.5);
      const yWorld = ribBottom * 0.72;
      const p = project(xWorld, yWorld, relZ);
      if (p) pts.push({ x: p.x, y: p.y });
    }
    if (pts.length < 2) return;

    ctx.strokeStyle = `rgba(${rgb}, ${isNight ? 0.42 : 0.36})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const midX = (prev.x + curr.x) * 0.5;
      const midY = (prev.y + curr.y) * 0.5;
      ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();

    // Node ticks along the filament
    ctx.fillStyle = `rgba(${rgb}, ${isNight ? 0.65 : 0.55})`;
    for (const pt of pts) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawTrackFilament(-1, vermilionRgb);
  drawTrackFilament(1, pineRgb);

  // 4. Subtle drifting 3D depth ticks along the corridor floor
  ctx.fillStyle = `rgba(${inkRgb}, ${isNight ? 0.16 : 0.15})`;
  for (let z = 0; z >= -4600; z -= 275) {
    const relZ = z + cameraZ;
    if (relZ > 100 || relZ < -4400) continue;
    const pLeft = project(-ribW * 0.55, ribBottom, relZ);
    const pRight = project(ribW * 0.55, ribBottom, relZ);
    if (pLeft) ctx.fillRect(pLeft.x - 1, pLeft.y - 1, 2, 2);
    if (pRight) ctx.fillRect(pRight.x - 1, pRight.y - 1, 2, 2);
  }
}

function trackLabel(track: PublicPlaneSpec["track"], lang: Lang) {
  if (track === "thought") return lang === "zh" ? "思想探索" : "THOUGHT";
  if (track === "engineering") return lang === "zh" ? "工程探索" : "ENGINEERING";
  return lang === "zh" ? "双核合流" : "CONVERGENCE";
}

export function SpatialJourney({
  lang,
  activeStratumId,
  onSelectStratum,
  onOpenProject,
  onOpenArticle,
}: SpatialJourneyProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawKeyRef = useRef("");
  const targetZRef = useRef(0);
  const currentZRef = useRef(0);
  const tiltTargetRef = useRef({ x: 0, y: 0 });
  const tiltCurrentRef = useRef({ x: 0, y: 0 });
  const wheelSnapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [cameraZ, setCameraZ] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440,
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 860px)").matches : false,
  );
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeStratum = useMemo(
    () => (activeStratumId ? PUBLIC_STRATA.find((s) => s.id === activeStratumId) ?? null : null),
    [activeStratumId],
  );

  // Determine nearest focal stratum based on cameraZ
  const focalIndex = useMemo(() => {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < PUBLIC_STRATA.length; i += 1) {
      const dist = Math.abs(PUBLIC_STRATA[i].zDepth + cameraZ);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }, [cameraZ]);

  const focalStratum = PUBLIC_STRATA[focalIndex];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const onChange = () => {
      setIsMobile(mq.matches);
      setViewportWidth(window.innerWidth);
    };
    const onResize = () => setViewportWidth(window.innerWidth);
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // When an external stratum is selected (e.g. URL deep link or click), dolly camera there
  useEffect(() => {
    if (!activeStratum) return;
    targetZRef.current = Math.abs(activeStratum.zDepth);
  }, [activeStratum]);

  const dollyToIndex = useCallback((index: number) => {
    const safe = clamp(index, 0, PUBLIC_STRATA.length - 1);
    targetZRef.current = Math.abs(PUBLIC_STRATA[safe].zDepth);
  }, []);

  // Smooth spring-damped animation loop for Z-dolly and subtle pointer parallax
  useEffect(() => {
    if (isMobile) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let running = true;

    const tick = () => {
      if (!running) return;
      const dz = targetZRef.current - currentZRef.current;
      const dx = tiltTargetRef.current.x - tiltCurrentRef.current.x;
      const dy = tiltTargetRef.current.y - tiltCurrentRef.current.y;

      const lerpFactor = reduced ? 1 : 0.21;
      let changed = false;

      if (Math.abs(dz) > 1.2) {
        currentZRef.current += dz * lerpFactor;
        changed = true;
      } else if (currentZRef.current !== targetZRef.current) {
        currentZRef.current = targetZRef.current;
        changed = true;
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        tiltCurrentRef.current.x += dx * (reduced ? 1 : 0.12);
        tiltCurrentRef.current.y += dy * (reduced ? 1 : 0.12);
        changed = true;
      }

      if (canvasRef.current) {
        const isNight = document.documentElement.getAttribute("data-theme") === "night";
        const drawKey = `${currentZRef.current.toFixed(1)}|${tiltCurrentRef.current.x.toFixed(3)}|${tiltCurrentRef.current.y.toFixed(3)}|${canvasRef.current.clientWidth}x${canvasRef.current.clientHeight}|${isNight ? 1 : 0}`;
        if (drawKey !== lastDrawKeyRef.current) {
          lastDrawKeyRef.current = drawKey;
          drawArchitecturalChamber(
            canvasRef.current,
            currentZRef.current,
            tiltCurrentRef.current.x,
            tiltCurrentRef.current.y,
          );
        }
      }

      if (changed) {
        setCameraZ(currentZRef.current);
        setTilt({ x: tiltCurrentRef.current.x, y: tiltCurrentRef.current.y });
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      running = false;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile]);

  // Wheel / trackpad Z-axis dolly with gentle snap to nearest stratum after scroll settles
  useEffect(() => {
    if (isMobile || activeStratum) return;
    const node = stageRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const multiplier = event.deltaMode === 1 ? 26 : event.deltaMode === 2 ? 420 : 1;
      const delta = (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * multiplier;
      targetZRef.current = clamp(targetZRef.current + delta * 1.45, 0, MAX_Z);

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        const nearest = Math.round(targetZRef.current / STEP_Z) * STEP_Z;
        targetZRef.current = clamp(nearest, 0, MAX_Z);
      }, 220);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, [activeStratum, isMobile]);

  // Keyboard stepping through strata (and Escape / Left / Right inside drawer)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (lightboxOpen) return;

      if (activeStratum) {
        if (event.key === "Escape") {
          event.preventDefault();
          onSelectStratum(null);
          return;
        }
        if (event.key === "ArrowLeft" && activeStratum.index > 0) {
          event.preventDefault();
          onSelectStratum(PUBLIC_STRATA[activeStratum.index - 1].id);
          return;
        }
        if (event.key === "ArrowRight" && activeStratum.index < PUBLIC_STRATA.length - 1) {
          event.preventDefault();
          onSelectStratum(PUBLIC_STRATA[activeStratum.index + 1].id);
        }
        return;
      }

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        dollyToIndex(focalIndex + 1);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        dollyToIndex(focalIndex - 1);
      } else if (event.key === "Enter" && document.activeElement === document.body) {
        event.preventDefault();
        onSelectStratum(focalStratum.id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStratum, dollyToIndex, focalIndex, focalStratum.id, lightboxOpen, onSelectStratum]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (isMobile || activeStratum || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tiltTargetRef.current = { x: nx, y: ny };
    },
    [activeStratum, isMobile],
  );

  const handlePointerLeave = useCallback(() => {
    tiltTargetRef.current = { x: 0, y: 0 };
  }, []);

  const openPortal = useCallback(
    (portal: PublicStratum["portals"][number]) => {
      if (portal.kind === "project-card") {
        onOpenProject(portal.target);
      } else if (portal.kind === "article") {
        onOpenArticle(portal.target);
      } else {
        window.location.assign(withSiteParams(portal.target, { lang }));
      }
    },
    [lang, onOpenArticle, onOpenProject],
  );

  const openStratumPlane = useCallback(
    (stratum: PublicStratum, initialGalleryIdx: number) => {
      dollyToIndex(stratum.index);
      setGalleryIndex(initialGalleryIdx);
      onSelectStratum(stratum.id);
    },
    [dollyToIndex, onSelectStratum],
  );

  const progressRatio = MAX_Z > 0 ? clamp(cameraZ / MAX_Z, 0, 1) : 0;

  return (
    <section
      className="sj-root"
      aria-label={lang === "zh" ? "思想与工程探索空间长廊" : "Spatial corridor of thought and engineering"}
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Subtle architectural perspective chamber (Desktop 3D) */}
      {!isMobile ? (
        <div className="sj-viewport" aria-hidden={Boolean(activeStratum)}>
          <canvas ref={canvasRef} className="sj-chamber-canvas" aria-hidden="true" />
          <div
            className="sj-camera"
            style={{
              transform: `rotateX(${(-tilt.y * 2.2).toFixed(3)}deg) rotateY(${(tilt.x * 2.8).toFixed(3)}deg) translate3d(${(-tilt.x * 20).toFixed(1)}px, ${(-tilt.y * 10).toFixed(1)}px, 0px)`,
            }}
          >
            <div className="sj-horizon-glow" aria-hidden="true" />

            {/* 5 Spatial Strata arranged along real Z coordinates */}
            {PUBLIC_STRATA.map((stratum) => {
              const relZ = stratum.zDepth + cameraZ;
              // Fade swiftly once passed camera; attenuate smoothly into depth
              let opacity = 1;
              if (relZ > 40) {
                opacity = clamp(1 - (relZ - 40) / 170, 0, 1);
              } else if (relZ < 0) {
                opacity = clamp(1 - Math.abs(relZ) / 3400, 0.14, 1);
              }
              const isFocal = Math.abs(relZ) < 420;
              const isDistantClickable = relZ <= -420 && relZ >= -3500;
              const isVisible = relZ <= 220 && relZ >= -3900;
              if (!isVisible) return null;

              // Dynamic non-colliding lateral spread: narrows from wide atrium (I) to taut sightline (IV)
              const planeWidth = clamp(viewportWidth * 0.24, 285, 360);
              const desiredGap = SIGHTLINE_GAPS[stratum.index] ?? 120;
              const minNonCollidingSpread = planeWidth / 2 + desiredGap / 2;
              const maxViewportSpread = Math.max(planeWidth / 2 + 24, (viewportWidth - 156 - planeWidth) / 2);
              const spread = clamp(minNonCollidingSpread, planeWidth / 2 + 28, maxViewportSpread);

              const handlePlaneClick = (galleryIdx: number) => {
                if (isFocal) {
                  openStratumPlane(stratum, galleryIdx);
                } else {
                  dollyToIndex(stratum.index);
                }
              };

              return (
                <div
                  key={stratum.id}
                  className={`sj-stratum${isFocal ? " is-focal" : " is-distant"}${stratum.converged ? " is-converged" : ""}`}
                  style={{
                    transform: `translate3d(0, 0, ${relZ.toFixed(1)}px)`,
                    opacity: Number(opacity.toFixed(3)),
                    zIndex: Math.round(5000 + relZ),
                    pointerEvents: (isFocal || isDistantClickable) && !activeStratum ? "auto" : "none",
                  }}
                >
                  {/* Focal stratum horizon marker (hidden in background strata so center sightline never stacks) */}
                  <div
                    className={`sj-stratum-marker${isFocal ? " is-visible" : ""}`}
                    aria-hidden={!isFocal}
                  >
                    <span className="sj-stratum-roman">{stratum.roman}</span>
                    <span className="sj-stratum-period">{stratum.period[lang]}</span>
                    <span className="sj-stratum-name">{stratum.title[lang]}</span>
                  </div>

                  {stratum.converged ? (
                    <div className="sj-monolith-pair">
                      <button
                        type="button"
                        className="sj-plane sj-plane-converged"
                        onClick={() => handlePlaneClick(0)}
                      >
                        <div className="sj-plane-visual sj-plane-visual-matted">
                          <img
                            src={stratum.thought.visual.src}
                            alt={stratum.thought.visual.alt[lang]}
                            style={{ objectPosition: stratum.thought.visual.objectPosition ?? "center center" }}
                          />
                        </div>
                        <div className="sj-plane-meta">
                          <span className="sj-plane-coord">
                            <span className="sj-vermilion-dot" aria-hidden="true" />
                            {stratum.roman} · {trackLabel(stratum.thought.track, lang)}
                          </span>
                          <h2>{stratum.thought.title[lang]}</h2>
                          <p>{stratum.thought.thesis[lang]}</p>
                        </div>
                      </button>

                      <div className="sj-convergence-bridge" aria-hidden="true">
                        <span className="sj-bridge-line" />
                        <span className="sj-bridge-label">
                          {lang === "zh" ? "身体" : "BODY"}
                        </span>
                        <span className="sj-bridge-glyph">×</span>
                        <span className="sj-bridge-label">
                          {lang === "zh" ? "书案" : "DESK"}
                        </span>
                        <span className="sj-bridge-line" />
                      </div>

                      <button
                        type="button"
                        className="sj-plane sj-plane-converged"
                        onClick={() => handlePlaneClick(1)}
                      >
                        <div className="sj-plane-visual sj-plane-visual-matted">
                          <img
                            src={stratum.engineering.visual.src}
                            alt={stratum.engineering.visual.alt[lang]}
                            style={{ objectPosition: stratum.engineering.visual.objectPosition ?? "center center" }}
                          />
                        </div>
                        <div className="sj-plane-meta">
                          <span className="sj-plane-coord">
                            <span className="sj-vermilion-dot" aria-hidden="true" />
                            {stratum.roman} · {trackLabel(stratum.engineering.track, lang)}
                          </span>
                          <h2>{stratum.engineering.title[lang]}</h2>
                          <p>{stratum.engineering.thesis[lang]}</p>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="sj-twin-planes">
                      {/* Left Plane: 思想探索 */}
                      <button
                        type="button"
                        className="sj-plane sj-plane-left"
                        style={{
                          transform: `translate3d(${-spread}px, -10px, 0) rotateY(9deg)`,
                        }}
                        onClick={() => handlePlaneClick(0)}
                      >
                        <div className="sj-plane-visual">
                          <img
                            src={stratum.thought.visual.src}
                            alt={stratum.thought.visual.alt[lang]}
                            style={{ objectPosition: stratum.thought.visual.objectPosition ?? "center center" }}
                          />
                        </div>
                        <div className="sj-plane-meta">
                          <span className="sj-plane-coord">
                            {stratum.roman} · {trackLabel(stratum.thought.track, lang)}
                          </span>
                          <h2>{stratum.thought.title[lang]}</h2>
                          <p>{stratum.thought.thesis[lang]}</p>
                        </div>
                      </button>

                      {/* Right Plane: 工程探索 */}
                      <button
                        type="button"
                        className="sj-plane sj-plane-right"
                        style={{
                          transform: `translate3d(${spread}px, 14px, 0) rotateY(-9deg)`,
                        }}
                        onClick={() => handlePlaneClick(1)}
                      >
                        <div className="sj-plane-visual">
                          <img
                            src={stratum.engineering.visual.src}
                            alt={stratum.engineering.visual.alt[lang]}
                            style={{ objectPosition: stratum.engineering.visual.objectPosition ?? "center center" }}
                          />
                        </div>
                        <div className="sj-plane-meta">
                          <span className="sj-plane-coord">
                            {stratum.roman} · {trackLabel(stratum.engineering.track, lang)}
                          </span>
                          <h2>{stratum.engineering.title[lang]}</h2>
                          <p>{stratum.engineering.thesis[lang]}</p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Minimal Z-Depth Scrub Rail along the bottom */}
          <nav
            className="sj-depth-rail"
            aria-label={lang === "zh" ? "探索纵深刻度" : "Depth strata"}
          >
            <div className="sj-depth-track" aria-hidden="true">
              <div
                className="sj-depth-fill"
                style={{ width: `${(progressRatio * 100).toFixed(1)}%` }}
              />
            </div>
            <div className="sj-depth-stops">
              {PUBLIC_STRATA.map((stratum, idx) => {
                const active = idx === focalIndex;
                return (
                  <button
                    key={stratum.id}
                    type="button"
                    className={`sj-depth-stop${active ? " is-active" : ""}${stratum.converged ? " is-core" : ""}`}
                    aria-current={active ? "step" : undefined}
                    onClick={() => dollyToIndex(idx)}
                  >
                    <span className="sj-stop-roman">{stratum.roman}</span>
                    <span className="sj-stop-label">{stratum.title[lang]}</span>
                  </button>
                );
              })}
            </div>
            <span className="sj-scroll-cue" aria-hidden="true">
              {lang === "zh" ? "滚轮深潜 · 点击展开" : "Scroll to dive · Click to inspect"}
            </span>
          </nav>
        </div>
      ) : (
        /* Mobile Spatial Stack (<= 860px) */
        <div className="sj-mobile-stack">
          {PUBLIC_STRATA.map((stratum) => (
            <article key={stratum.id} className={`sj-mobile-stratum${stratum.converged ? " is-core" : ""}`}>
              <header className="sj-mobile-head">
                <span className="sj-stratum-roman">{stratum.roman}</span>
                <span className="sj-stratum-period">{stratum.period[lang]}</span>
                <h2>{stratum.title[lang]}</h2>
              </header>
              <div className="sj-mobile-pair">
                <button
                  type="button"
                  className="sj-mobile-card"
                  onClick={() => openStratumPlane(stratum, 0)}
                >
                  <div className="sj-plane-visual">
                    <img
                      src={stratum.thought.visual.src}
                      alt={stratum.thought.visual.alt[lang]}
                      loading="lazy"
                    />
                  </div>
                  <div className="sj-plane-meta">
                    <span className="sj-plane-coord">{trackLabel(stratum.thought.track, lang)}</span>
                    <h3>{stratum.thought.title[lang]}</h3>
                    <p>{stratum.thought.thesis[lang]}</p>
                  </div>
                </button>
                <button
                  type="button"
                  className="sj-mobile-card"
                  onClick={() => openStratumPlane(stratum, 1)}
                >
                  <div className="sj-plane-visual">
                    <img
                      src={stratum.engineering.visual.src}
                      alt={stratum.engineering.visual.alt[lang]}
                      loading="lazy"
                    />
                  </div>
                  <div className="sj-plane-meta">
                    <span className="sj-plane-coord">{trackLabel(stratum.engineering.track, lang)}</span>
                    <h3>{stratum.engineering.title[lang]}</h3>
                    <p>{stratum.engineering.thesis[lang]}</p>
                  </div>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Visual-First Curatorial Focus Drawer */}
      {activeStratum ? (
        <div
          className="sj-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeStratum.title[lang]}
          onClick={(event) => {
            if (event.target === event.currentTarget) onSelectStratum(null);
          }}
        >
          <div className="sj-drawer">
            <header className="sj-drawer-head">
              <div className="sj-drawer-title-group">
                <span className="sj-drawer-eyebrow">
                  {activeStratum.roman} / V · {activeStratum.period[lang]}
                </span>
                <h2>{activeStratum.title[lang]}</h2>
              </div>
              <div className="sj-drawer-actions">
                <button
                  type="button"
                  disabled={activeStratum.index === 0}
                  onClick={() => {
                    setGalleryIndex(0);
                    onSelectStratum(PUBLIC_STRATA[activeStratum.index - 1].id);
                  }}
                >
                  {lang === "zh" ? "← 上一层" : "← Prev"}
                </button>
                <button
                  type="button"
                  disabled={activeStratum.index === PUBLIC_STRATA.length - 1}
                  onClick={() => {
                    setGalleryIndex(0);
                    onSelectStratum(PUBLIC_STRATA[activeStratum.index + 1].id);
                  }}
                >
                  {lang === "zh" ? "下一层 →" : "Next →"}
                </button>
                <button type="button" className="sj-drawer-close" onClick={() => onSelectStratum(null)}>
                  {lang === "zh" ? "返回空间" : "Close"} <kbd>Esc</kbd>
                </button>
              </div>
            </header>

            <div className="sj-drawer-body">
              {/* Left 60%: Large Interactive Visual Gallery */}
              <div className="sj-drawer-gallery">
                {(() => {
                  const frame = activeStratum.gallery[galleryIndex] ?? activeStratum.gallery[0];
                  return (
                    <>
                      <figure className="sj-gallery-stage">
                        <button
                          type="button"
                          className="sj-gallery-zoom"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={lang === "zh" ? "原尺寸查看图像" : "Inspect full image"}
                        >
                          <img src={frame.src} alt={frame.alt[lang]} />
                          <span className="sj-zoom-hint">{lang === "zh" ? "放大检视" : "Inspect"}</span>
                        </button>
                        <figcaption>{frame.caption[lang]}</figcaption>
                      </figure>

                      {activeStratum.gallery.length > 1 ? (
                        <div className="sj-gallery-thumbs" role="list">
                          {activeStratum.gallery.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              className={`sj-thumb${idx === galleryIndex ? " is-active" : ""}`}
                              onClick={() => setGalleryIndex(idx)}
                              aria-label={item.alt[lang]}
                            >
                              <img src={item.src} alt="" loading="lazy" />
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </>
                  );
                })()}
              </div>

              {/* Right 40%: Two Concise Curatorial Notes + Direct Portals */}
              <div className="sj-drawer-notes">
                <section className="sj-note-block">
                  <span className="sj-note-label">
                    {activeStratum.converged
                      ? lang === "zh" ? "身体 · 生生内核" : "BODY · SHENGSHENG-KERNEL"
                      : lang === "zh" ? "思想推进" : "INTELLECTUAL SHIFT"}
                  </span>
                  <h3>{activeStratum.thought.title[lang]}</h3>
                  <p>{activeStratum.thought.curatorialNote[lang]}</p>
                </section>

                <section className="sj-note-block">
                  <span className="sj-note-label">
                    {activeStratum.converged
                      ? lang === "zh" ? "空间 · FREESTYLE" : "SPACE · FREESTYLE"
                      : lang === "zh" ? "工程突破" : "ENGINEERING LEAP"}
                  </span>
                  <h3>{activeStratum.engineering.title[lang]}</h3>
                  <p>{activeStratum.engineering.curatorialNote[lang]}</p>
                </section>

                {activeStratum.portals.length > 0 ? (
                  <div className="sj-drawer-portals">
                    <span className="sj-note-label">
                      {lang === "zh" ? "相关作品与文章" : "WORKS & ESSAYS"}
                    </span>
                    <div className="sj-portal-list">
                      {activeStratum.portals.map((portal) => (
                        <button
                          key={`${portal.kind}-${portal.target}`}
                          type="button"
                          className="sj-portal-btn"
                          onClick={() => openPortal(portal)}
                        >
                          <span>{portal.label[lang]}</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {lightboxOpen && activeStratum ? (
        <MemoryLightbox
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          specimens={activeStratum.gallery}
          index={galleryIndex}
          onIndexChange={setGalleryIndex}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </section>
  );
}
