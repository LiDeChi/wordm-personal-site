import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  CAUSAL_ERAS_RETROSPECTIVE,
  CAUSAL_LENSES,
  CAUSAL_MONUMENTS,
  getLensById,
  getMonumentById,
  traceCausalLineage,
  type CausalEdge,
  type CausalLensId,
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

interface ProjectedNode {
  monument: CausalMonument;
  x: number;
  y: number;
  width: number;
  height: number;
  depthRatio: number; // 1.0 = foreground Present, 0.0 = distant 2023 Origin
  restAlpha: number;
}

interface StageBounds {
  safeLeft: number;
  safeRight: number;
  safeTop: number;
  safeBottom: number;
  safeW: number;
  safeH: number;
  isCompact: boolean;
}

const TERRACE_SIZES_DESKTOP: Record<number, { w: number; h: number; alpha: number }> = {
  4: { w: 276, h: 214, alpha: 1.0 },
  3: { w: 206, h: 150, alpha: 0.95 },
  2: { w: 180, h: 134, alpha: 0.9 },
  1: { w: 162, h: 120, alpha: 0.84 },
  0: { w: 148, h: 110, alpha: 0.78 },
};

const TERRACE_SIZES_COMPACT: Record<number, { w: number; h: number; alpha: number }> = {
  4: { w: 248, h: 196, alpha: 1.0 },
  3: { w: 186, h: 138, alpha: 0.95 },
  2: { w: 164, h: 124, alpha: 0.9 },
  1: { w: 148, h: 112, alpha: 0.84 },
  0: { w: 136, h: 102, alpha: 0.78 },
};

const ERA_STEP_BADGE: Record<number, Record<Lang, string>> = {
  4: { zh: "此刻", en: "NOW" },
  3: { zh: "深秋", en: "AUT" },
  2: { zh: "夏秋", en: "SUM" },
  1: { zh: "春", en: "SPR" },
  0: { zh: "起点", en: "2023" },
};

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function getStageBounds(width: number, height: number): StageBounds {
  const safeLeft = Math.max(24, width * 0.022);
  const safeRight = width - 76;
  const safeTop = 64;
  const safeBottom = height - 72;
  const safeW = Math.max(640, safeRight - safeLeft);
  const safeH = Math.max(460, safeBottom - safeTop);
  const isCompact = width < 1360 || height < 840;
  return { safeLeft, safeRight, safeTop, safeBottom, safeW, safeH, isCompact };
}

function quadBezierPoint(
  p0x: number,
  p0y: number,
  cpx: number,
  cpy: number,
  p1x: number,
  p1y: number,
  t: number,
) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0x + 2 * mt * t * cpx + t * t * p1x,
    y: mt * mt * p0y + 2 * mt * t * cpy + t * t * p1y,
  };
}

function quadBezierTangent(
  p0x: number,
  p0y: number,
  cpx: number,
  cpy: number,
  p1x: number,
  p1y: number,
  t: number,
) {
  return {
    dx: 2 * (1 - t) * (cpx - p0x) + 2 * t * (p1x - cpx),
    dy: 2 * (1 - t) * (cpy - p0y) + 2 * t * (p1y - cpy),
  };
}

function computeLayout(
  width: number,
  height: number,
  parallaxX: number,
  parallaxY: number,
  focalEra: number,
): Map<CausalNodeId, ProjectedNode> {
  const bounds = getStageBounds(width, height);
  const sizeTable = bounds.isCompact ? TERRACE_SIZES_COMPACT : TERRACE_SIZES_DESKTOP;

  const map = new Map<CausalNodeId, ProjectedNode>();
  for (const m of CAUSAL_MONUMENTS) {
    const spec = sizeTable[m.eraIndex];
    const depthRatio = m.eraIndex / 4; // 1.0 = foreground, 0.0 = horizon
    // Foreground moves slightly more with cursor than distant horizon for true 3D parallax
    const parallaxScale = 0.28 + depthRatio * 0.92;
    const isFocusedEra = m.eraIndex === focalEra && focalEra !== 4;
    const liftY = isFocusedEra ? -8 : 0;

    const x = bounds.safeLeft + m.nx * bounds.safeW - parallaxX * 14 * parallaxScale;
    const y = bounds.safeTop + m.ny * bounds.safeH - parallaxY * 9 * parallaxScale + liftY;

    map.set(m.id, {
      monument: m,
      x,
      y,
      width: spec.w,
      height: spec.h,
      depthRatio,
      restAlpha: spec.alpha,
    });
  }
  return map;
}

function edgeControlPoint(a: ProjectedNode, b: ProjectedNode) {
  const mx = (a.x + b.x) * 0.5;
  const my = (a.y + b.y) * 0.5;
  const dx = b.x - a.x;
  const dy = b.y - a.y;

  // Dual-core vertical bridge (a1 <-> a2)
  if (Math.abs(dx) < 35) {
    return { x: mx, y: my };
  }
  // Long multi-terrace arcs bow cleanly through the open central valley
  if (Math.abs(dx) > 420) {
    const valleyBias = a.monument.track === "engineering" || b.monument.track === "core" ? -26 : 26;
    return { x: mx, y: my + valleyBias };
  }
  // Same-ridge receding arcs bow subtly outward along the canyon walls
  if (a.monument.track === b.monument.track) {
    const bow = a.monument.track === "thought" ? -28 : 28;
    return { x: mx, y: my + bow };
  }
  return {
    x: mx + dy * 0.05,
    y: my - dx * 0.05,
  };
}

function drawRetrospectiveRelief(
  canvas: HTMLCanvasElement,
  nodes: Map<CausalNodeId, ProjectedNode>,
  activeEdges: Set<string>,
  hasTrace: boolean,
  focalEra: number,
  parallaxX: number,
  parallaxY: number,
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

  const bounds = getStageBounds(w, h);
  const isNight = document.documentElement.getAttribute("data-theme") === "night";
  const inkRgb = isNight ? "236, 234, 226" : "30, 33, 30";
  const vermilionRgb = isNight ? "223, 97, 70" : "194, 66, 41";
  const pineRgb = isNight ? "122, 176, 156" : "45, 98, 82";

  // Single Vanishing Point at upper-right distant horizon for atmospheric light only
  const vpX = bounds.safeLeft + bounds.safeW * 1.24 - parallaxX * 34;
  const vpY = bounds.safeTop + bounds.safeH * 0.11 - parallaxY * 20;

  ctx.save();

  // 1. Warm Radial Atmospheric Horizon Mist around VP
  const mist = ctx.createRadialGradient(vpX, vpY, 12, vpX, vpY, bounds.safeW * 0.62);
  if (isNight) {
    mist.addColorStop(0, "rgba(218, 178, 122, 0.08)");
    mist.addColorStop(0.5, "rgba(122, 176, 156, 0.025)");
    mist.addColorStop(1, "rgba(17, 19, 17, 0)");
  } else {
    mist.addColorStop(0, "rgba(255, 252, 244, 0.78)");
    mist.addColorStop(0.55, "rgba(243, 239, 231, 0.2)");
    mist.addColorStop(1, "rgba(243, 239, 231, 0)");
  }
  ctx.fillStyle = mist;
  ctx.fillRect(0, 0, w, h);

  // 2. Pure Stepped Architectural Paper/Stone Terrace Planes (Back Era 1 -> Front Era 4)
  // Step edges sit cleanly IN THE OPEN GAPS between columns — ZERO wireframes, ZERO gridlines!
  const plinthLeft = bounds.safeLeft - 8;
  const slabs: ReadonlyArray<{
    era: number;
    rightNx: number;
    topPad: number;
    botPad: number;
    dayFill: string;
    nightFill: string;
    shadowW: number;
    dayShadow: number;
    nightShadow: number;
    bevelAlpha: number;
  }> = [
    {
      era: 1,
      rightNx: 0.832,
      topPad: 44,
      botPad: 68,
      dayFill: "rgba(246, 241, 232, 0.62)",
      nightFill: "rgba(23, 26, 23, 0.72)",
      shadowW: 22,
      dayShadow: 0.055,
      nightShadow: 0.22,
      bevelAlpha: 0.06,
    },
    {
      era: 2,
      rightNx: 0.668,
      topPad: 34,
      botPad: 46,
      dayFill: "rgba(249, 245, 237, 0.72)",
      nightFill: "rgba(26, 29, 26, 0.78)",
      shadowW: 26,
      dayShadow: 0.065,
      nightShadow: 0.25,
      bevelAlpha: 0.07,
    },
    {
      era: 3,
      rightNx: 0.478,
      topPad: 24,
      botPad: 24,
      dayFill: "rgba(252, 249, 243, 0.82)",
      nightFill: "rgba(29, 33, 29, 0.84)",
      shadowW: 32,
      dayShadow: 0.08,
      nightShadow: 0.28,
      bevelAlpha: 0.085,
    },
    {
      era: 4,
      rightNx: 0.258,
      topPad: 14,
      botPad: 4,
      dayFill: "rgba(255, 253, 249, 0.94)",
      nightFill: "rgba(34, 38, 34, 0.92)",
      shadowW: 42,
      dayShadow: 0.11,
      nightShadow: 0.36,
      bevelAlpha: 0.14,
    },
  ];

  for (const slab of slabs) {
    const depthRatio = slab.era / 4;
    const rightX = bounds.safeLeft + slab.rightNx * bounds.safeW - parallaxX * (4 + depthRatio * 7);
    const topY = bounds.safeTop + slab.topPad;
    const botY = bounds.safeBottom - slab.botPad;
    const slabH = Math.max(120, botY - topY);
    const isFocused = focalEra === slab.era;

    // Soft cast shadow falling off the terrace cliff onto the deeper terrace to its right
    const shGrad = ctx.createLinearGradient(rightX, 0, rightX + slab.shadowW, 0);
    shGrad.addColorStop(
      0,
      `rgba(${isNight ? "0, 0, 0" : "30, 26, 20"}, ${isNight ? slab.nightShadow : slab.dayShadow})`,
    );
    shGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = shGrad;
    ctx.fillRect(rightX, topY + 8, slab.shadowW, slabH - 16);

    // Tonal terrace plane slab
    ctx.fillStyle = isNight ? slab.nightFill : slab.dayFill;
    ctx.beginPath();
    ctx.roundRect(plinthLeft, topY, rightX - plinthLeft, slabH, [14, 14, 14, 14]);
    ctx.fill();

    // Subtle architectural right bevel rim (warms gently in vermilion when this terrace is focused)
    ctx.strokeStyle = isFocused
      ? `rgba(${vermilionRgb}, ${isNight ? 0.42 : 0.34})`
      : `rgba(${inkRgb}, ${slab.bevelAlpha})`;
    ctx.lineWidth = isFocused ? 1.4 : 1;
    ctx.beginPath();
    ctx.moveTo(rightX, topY + 12);
    ctx.lineTo(rightX, botY - 12);
    ctx.stroke();
  }

  // 3. Quiet 1px vertical coupling hairline between Present Dual Core (a1 <-> a2), NO arrowheads
  const a1 = nodes.get("a1");
  const a2 = nodes.get("a2");
  if (a1 && a2) {
    const bridgeAlpha = hasTrace && !activeEdges.has("a1-a2") ? 0.14 : 0.34;
    ctx.strokeStyle = `rgba(${vermilionRgb}, ${bridgeAlpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(a1.x, a1.y + a1.height * 0.5);
    ctx.lineTo(a2.x, a2.y - a2.height * 0.5);
    ctx.stroke();
  }

  // 4. On-Demand Causal Threads ONLY (ZERO spiderweb wires at rest!)
  // - When hasTrace === true: draw ONLY activeEdges (zero ghost lines!)
  // - When !hasTrace && focalEra !== 4: draw ONLY direct causal bridges entering/leaving focalEra
  const edgesToDraw = hasTrace
    ? CAUSAL_EDGES.filter((e) => !e.bidirectional && activeEdges.has(e.id))
    : focalEra !== 4
      ? CAUSAL_EDGES.filter((e) => {
          if (e.bidirectional) return false;
          const a = nodes.get(e.from);
          const b = nodes.get(e.to);
          return Boolean(a && b && (a.monument.eraIndex === focalEra || b.monument.eraIndex === focalEra));
        })
      : [];

  for (const edge of edgesToDraw) {
    const a = nodes.get(edge.from);
    const b = nodes.get(edge.to);
    if (!a || !b) continue;

    const cp = edgeControlPoint(a, b);
    const isCross = a.monument.track !== b.monument.track;
    const rgb =
      a.monument.track === "core" || b.monument.track === "core"
        ? vermilionRgb
        : a.monument.track === "thought" && !isCross
          ? vermilionRgb
          : a.monument.track === "engineering" && !isCross
            ? pineRgb
            : isNight
              ? "218, 178, 122"
              : "152, 88, 44";

    const coreAlpha = hasTrace ? 0.86 : 0.62;

    // Soft luminous under-stroke
    ctx.strokeStyle = `rgba(${rgb}, ${(hasTrace ? 0.13 : 0.08).toFixed(3)})`;
    ctx.lineWidth = hasTrace ? 6 : 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
    ctx.stroke();

    // Crisp 1.8px core causal thread
    ctx.strokeStyle = `rgba(${rgb}, ${coreAlpha.toFixed(3)})`;
    ctx.lineWidth = hasTrace ? 1.8 : 1.4;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
    ctx.stroke();

    // Refined small open directional chevron mid-span (cleanly outside card borders)
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const targetPad = Math.max(b.width, b.height) * 0.54 + 10;
    const arrowT = clamp(1 - targetPad / Math.max(dist, 1), 0.52, 0.78);
    const pt = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, arrowT);
    const tan = quadBezierTangent(a.x, a.y, cp.x, cp.y, b.x, b.y, arrowT);
    const angle = Math.atan2(tan.dy, tan.dx);
    const headLen = 6.5;

    ctx.strokeStyle = `rgba(${rgb}, ${Math.min(1, coreAlpha + 0.1).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pt.x - headLen * Math.cos(angle - 0.52), pt.y - headLen * Math.sin(angle - 0.52));
    ctx.lineTo(pt.x, pt.y);
    ctx.lineTo(pt.x - headLen * Math.cos(angle + 0.52), pt.y - headLen * Math.sin(angle + 0.52));
    ctx.stroke();
  }

  ctx.restore();
}

export function CausalPanorama({
  lang,
  activeNodeId,
  initialFocalEra = 4,
  onSelectNode,
  onOpenProject,
  onOpenArticle,
}: CausalPanoramaProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawKeyRef = useRef("");
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);

  const [size, setSize] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1440,
    h: typeof window !== "undefined" ? window.innerHeight : 900,
  }));
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState<CausalNodeId | null>(null);
  const [hoveredLensId, setHoveredLensId] = useState<CausalLensId | null>(null);
  const [pinnedLensId, setPinnedLensId] = useState<CausalLensId | null>(null);
  const [focalEra, setFocalEra] = useState<0 | 1 | 2 | 3 | 4>(initialFocalEra);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isMobile = size.w <= 860;
  const activeLensId = hoveredLensId ?? pinnedLensId;
  const activeLens = useMemo(() => (activeLensId ? getLensById(activeLensId) : null), [activeLensId]);

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Compute full multi-hop transitive lineage (NEVER 1-hop blackout!)
  const { activeNodes, activeEdges, hasTrace, upstreamList, downstreamList } = useMemo(() => {
    const nodes = new Set<CausalNodeId>();
    const edges = new Set<string>();
    const upList: CausalMonument[] = [];
    const downList: CausalMonument[] = [];

    if (activeLens) {
      for (const n of activeLens.nodes) nodes.add(n);
      for (const e of activeLens.edges) edges.add(e);
      return { activeNodes: nodes, activeEdges: edges, hasTrace: true, upstreamList: upList, downstreamList: downList };
    }

    if (hoveredId) {
      const trace = traceCausalLineage(hoveredId);
      nodes.add(hoveredId);
      for (const n of trace.upstreamNodes) nodes.add(n);
      for (const n of trace.downstreamNodes) nodes.add(n);
      for (const e of trace.upstreamEdges) edges.add(e);
      for (const e of trace.downstreamEdges) edges.add(e);

      const sortedUp = Array.from(trace.upstreamNodes)
        .map(getMonumentById)
        .sort((a, b) => a.eraIndex - b.eraIndex);
      const sortedDown = Array.from(trace.downstreamNodes)
        .map(getMonumentById)
        .sort((a, b) => a.eraIndex - b.eraIndex);

      return {
        activeNodes: nodes,
        activeEdges: edges,
        hasTrace: true,
        upstreamList: sortedUp,
        downstreamList: sortedDown,
      };
    }

    return { activeNodes: nodes, activeEdges: edges, hasTrace: false, upstreamList: upList, downstreamList: downList };
  }, [activeLens, hoveredId]);

  const projectedNodes = useMemo(
    () => computeLayout(size.w, size.h, parallax.x, parallax.y, focalEra),
    [focalEra, parallax.x, parallax.y, size.h, size.w],
  );

  // Smooth zero-idle parallax loop
  useEffect(() => {
    if (isMobile) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let running = true;

    const tick = () => {
      if (!running) return;
      const dx = parallaxTargetRef.current.x - parallaxCurrentRef.current.x;
      const dy = parallaxTargetRef.current.y - parallaxCurrentRef.current.y;
      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        parallaxCurrentRef.current.x += dx * (reduced ? 1 : 0.12);
        parallaxCurrentRef.current.y += dy * (reduced ? 1 : 0.12);
        setParallax({ x: parallaxCurrentRef.current.x, y: parallaxCurrentRef.current.y });
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      running = false;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile]);

  // Redraw canvas ONLY when geometry, trace state, focalEra, viewport, or theme changes
  useEffect(() => {
    if (isMobile || !canvasRef.current) return;
    const isNight = document.documentElement.getAttribute("data-theme") === "night";
    const key = `${size.w}x${size.h}|${parallax.x.toFixed(3)}|${parallax.y.toFixed(3)}|${hoveredId ?? ""}|${activeLensId ?? ""}|${focalEra}|${isNight ? 1 : 0}`;
    if (key === lastDrawKeyRef.current) return;
    lastDrawKeyRef.current = key;
    drawRetrospectiveRelief(
      canvasRef.current,
      projectedNodes,
      activeEdges,
      hasTrace,
      focalEra,
      parallax.x,
      parallax.y,
    );
  }, [activeEdges, activeLensId, focalEra, hasTrace, hoveredId, isMobile, parallax.x, parallax.y, projectedNodes, size.h, size.w]);

  // Repaint instantaneously on theme toggle
  useEffect(() => {
    if (isMobile) return;
    const obs = new MutationObserver(() => {
      lastDrawKeyRef.current = "";
      if (canvasRef.current) {
        drawRetrospectiveRelief(
          canvasRef.current,
          projectedNodes,
          activeEdges,
          hasTrace,
          focalEra,
          parallax.x,
          parallax.y,
        );
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, [activeEdges, focalEra, hasTrace, isMobile, parallax.x, parallax.y, projectedNodes]);

  const activeMonument = useMemo(
    () => (activeNodeId ? getMonumentById(activeNodeId) : null),
    [activeNodeId],
  );

  // Wheel & Arrow keys step focalEra back into the past and forward to NOW (keeping all 10 visible!)
  useEffect(() => {
    if (isMobile || activeMonument) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const now = performance.now();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      wheelAccumRef.current += delta;
      if (Math.abs(wheelAccumRef.current) < 70 || now - lastWheelStepRef.current < 260) return;
      // Scrolling down / right looks further BACK into the past (era 4 -> 3 -> 2 -> 1 -> 0)
      const dir = wheelAccumRef.current > 0 ? -1 : 1;
      wheelAccumRef.current = 0;
      lastWheelStepRef.current = now;
      setFocalEra((curr) => clamp(curr + dir, 0, 4) as 0 | 1 | 2 | 3 | 4);
    };
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "Escape" && pinnedLensId) {
        setPinnedLensId(null);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setFocalEra((curr) => clamp(curr - 1, 0, 4) as 0 | 1 | 2 | 3 | 4);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setFocalEra((curr) => clamp(curr + 1, 0, 4) as 0 | 1 | 2 | 3 | 4);
      }
    };
    const el = stageRef.current;
    el?.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      el?.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [activeMonument, isMobile, pinnedLensId]);

  // Escape closes drawer
  useEffect(() => {
    if (!activeMonument || lightboxOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onSelectNode(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMonument, lightboxOpen, onSelectNode]);

  const { activeIncoming, activeOutgoing, pairedCounterpart, drawerLineagePath } = useMemo(() => {
    if (!activeMonument) {
      return {
        activeIncoming: [] as CausalEdge[],
        activeOutgoing: [] as CausalEdge[],
        pairedCounterpart: null as { edge: CausalEdge; peer: CausalMonument } | null,
        drawerLineagePath: [] as CausalMonument[],
      };
    }
    const inc = CAUSAL_EDGES.filter((e) => !e.bidirectional && e.to === activeMonument.id);
    const out = CAUSAL_EDGES.filter((e) => !e.bidirectional && e.from === activeMonument.id);
    const pairEdge = CAUSAL_EDGES.find(
      (e) => e.bidirectional && (e.from === activeMonument.id || e.to === activeMonument.id),
    );
    const pair = pairEdge
      ? {
          edge: pairEdge,
          peer: getMonumentById(pairEdge.from === activeMonument.id ? pairEdge.to : pairEdge.from),
        }
      : null;

    if (activeLens && activeLens.owner === activeMonument.id) {
      return {
        activeIncoming: inc,
        activeOutgoing: out,
        pairedCounterpart: pair,
        drawerLineagePath: activeLens.nodes.map(getMonumentById),
      };
    }

    if (activeMonument.id === "a1") {
      return {
        activeIncoming: inc,
        activeOutgoing: out,
        pairedCounterpart: pair,
        drawerLineagePath: (["a1", "e4", "e3", "e2", "e1"] as CausalNodeId[]).map(getMonumentById),
      };
    }

    const trace = traceCausalLineage(activeMonument.id);
    const pathNodes = new Map<number, CausalMonument>();
    pathNodes.set(activeMonument.eraIndex, activeMonument);
    for (const id of trace.upstreamNodes) {
      const m = getMonumentById(id);
      if (!pathNodes.has(m.eraIndex)) pathNodes.set(m.eraIndex, m);
    }
    for (const id of trace.downstreamNodes) {
      const m = getMonumentById(id);
      if (!pathNodes.has(m.eraIndex)) pathNodes.set(m.eraIndex, m);
    }
    const ordered = Array.from(pathNodes.values()).sort((a, b) => b.eraIndex - a.eraIndex);
    return {
      activeIncoming: inc,
      activeOutgoing: out,
      pairedCounterpart: pair,
      drawerLineagePath: ordered,
    };
  }, [activeLens, activeMonument]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (isMobile || activeMonument || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      parallaxTargetRef.current = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
    },
    [activeMonument, isMobile],
  );

  const handlePointerLeave = useCallback(() => {
    parallaxTargetRef.current = { x: 0, y: 0 };
  }, []);

  const openPortal = useCallback(
    (portal: CausalMonument["portals"][number]) => {
      if (portal.kind === "project-card") onOpenProject(portal.target);
      else if (portal.kind === "article") onOpenArticle(portal.target);
      else window.location.assign(withSiteParams(portal.target, { lang }));
    },
    [lang, onOpenArticle, onOpenProject],
  );

  const selectMonument = useCallback(
    (id: CausalNodeId) => {
      setGalleryIndex(0);
      onSelectNode(id);
    },
    [onSelectNode],
  );

  // At rest: ONLY show the Dual-Core Coupling Bridge (身体 × 书案).
  // During an active trace: show up to 3 collision-free callouts along the illuminated edges.
  const visibleCallouts = useMemo(() => {
    const items: Array<{ id: string; x: number; y: number; text: string; isBridge: boolean }> = [];
    const placedRects: Array<{ left: number; right: number; top: number; bottom: number }> = [];

    const overlaps = (cx: number, cy: number, halfW: number, halfH: number) => {
      for (const node of projectedNodes.values()) {
        const pad = 8;
        if (
          cx + halfW > node.x - node.width * 0.5 - pad &&
          cx - halfW < node.x + node.width * 0.5 + pad &&
          cy + halfH > node.y - node.height * 0.5 - pad &&
          cy - halfH < node.y + node.height * 0.5 + pad
        ) {
          return true;
        }
      }
      for (const r of placedRects) {
        if (cx + halfW > r.left - 8 && cx - halfW < r.right + 8 && cy + halfH > r.top - 6 && cy - halfH < r.bottom + 6) {
          return true;
        }
      }
      return false;
    };

    // Always place the Dual-Core coupling bridge between a1 and a2
    const a1 = projectedNodes.get("a1");
    const a2 = projectedNodes.get("a2");
    if (a1 && a2) {
      const bx = (a1.x + a2.x) * 0.5;
      const by = (a1.y + a1.height * 0.5 + (a2.y - a2.height * 0.5)) * 0.5;
      const text = lang === "zh" ? "身体 × 书案" : "Body × Desk";
      items.push({ id: "a1-a2", x: bx, y: by, text, isBridge: true });
      placedRects.push({ left: bx - 48, right: bx + 48, top: by - 14, bottom: by + 14 });
    }

    if (!hasTrace) return items;

    let added = 0;
    for (const edge of CAUSAL_EDGES) {
      if (added >= 3) break;
      if (edge.bidirectional || !edge.callout || !activeEdges.has(edge.id)) continue;
      const a = projectedNodes.get(edge.from);
      const b = projectedNodes.get(edge.to);
      if (!a || !b) continue;
      const cp = edgeControlPoint(a, b);
      const text = edge.callout[lang];
      const halfW = Math.max(40, text.length * (lang === "zh" ? 6.2 : 3.7) + 12);
      const halfH = 13;

      for (const t of [0.5, 0.42, 0.58, 0.35, 0.65]) {
        const pt = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, t);
        if (!overlaps(pt.x, pt.y, halfW, halfH)) {
          placedRects.push({ left: pt.x - halfW, right: pt.x + halfW, top: pt.y - halfH, bottom: pt.y + halfH });
          items.push({ id: edge.id, x: pt.x, y: pt.y, text, isBridge: false });
          added += 1;
          break;
        }
      }
    }
    return items;
  }, [activeEdges, hasTrace, lang, projectedNodes]);

  const bounds = useMemo(() => getStageBounds(size.w, size.h), [size.h, size.w]);
  const currentEraSpec = useMemo(
    () => CAUSAL_ERAS_RETROSPECTIVE.find((e) => e.index === focalEra) ?? CAUSAL_ERAS_RETROSPECTIVE[0],
    [focalEra],
  );
  const hoveredMonument = hoveredId ? getMonumentById(hoveredId) : null;

  return (
    <section
      className="cp-root"
      ref={stageRef}
      aria-label={lang === "zh" ? "立足此刻回望过去的空间脉络" : "Retrospective summit overlook from present to past"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {!isMobile ? (
        <div className="cp-stage" aria-hidden={Boolean(activeMonument)}>
          <canvas ref={canvasRef} className="cp-canvas" aria-hidden="true" />

          {/* Top Architectural Datum: PRESENT VANTAGE (Left) -> RECEDING PAST HORIZON (Right) */}
          <div className="cp-era-strip" aria-hidden="true">
            {CAUSAL_ERAS_RETROSPECTIVE.map((era) => {
              const isPresent = era.index === 4;
              const isFocused = era.index === focalEra;
              const depthRatio = era.index / 4;
              const parallaxScale = 0.28 + depthRatio * 0.92;
              const tickX = bounds.safeLeft + era.nx * bounds.safeW - parallax.x * 14 * parallaxScale;
              return (
                <button
                  key={era.index}
                  type="button"
                  className={`cp-era-tick${isPresent ? " is-present" : ""}${isFocused ? " is-focused" : ""}`}
                  style={{ left: `${tickX.toFixed(1)}px` }}
                  onClick={() => setFocalEra(era.index)}
                >
                  <span className="cp-era-step">{era.stepTag[lang]}</span>
                  <span className="cp-era-period">{era.period[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Subtle Receding Ridge Axis Labels on the Horizon Side */}
          <span
            className="cp-ridge-label is-thought"
            style={{ left: `${(bounds.safeLeft + bounds.safeW * 0.285).toFixed(1)}px` }}
            aria-hidden="true"
          >
            <span className="cp-dot is-thought" />
            {lang === "zh" ? "思想来路 · THOUGHT" : "THOUGHT TRAIL"}
          </span>
          <span
            className="cp-ridge-label is-engineering"
            style={{ left: `${(bounds.safeLeft + bounds.safeW * 0.285).toFixed(1)}px` }}
            aria-hidden="true"
          >
            <span className="cp-dot is-engineering" />
            {lang === "zh" ? "工程来路 · ENGINEERING" : "ENGINEERING TRAIL"}
          </span>

          {/* Active Callout Pills (At rest: ONLY the Dual-Core Bridge) */}
          {visibleCallouts.map((c) => (
            <div
              key={c.id}
              className={`cp-arc-callout${c.isBridge ? " is-bridge" : " is-active"}`}
              style={{ left: `${c.x.toFixed(1)}px`, top: `${c.y.toFixed(1)}px` }}
              aria-hidden="true"
            >
              {c.text}
            </div>
          ))}

          {/* 10 Foreshortened 3D Terrace Monuments (Present Summit Foreground -> 2023 Horizon) */}
          {CAUSAL_MONUMENTS.map((m) => {
            const proj = projectedNodes.get(m.id);
            if (!proj) return null;
            const isCore = m.track === "core";
            const isHovered = hoveredId === m.id;
            const isLit = hasTrace && activeNodes.has(m.id);
            const isDimmed = hasTrace && !isLit;
            const isEraFocused = !hasTrace && m.eraIndex === focalEra && focalEra !== 4;
            const nodeLenses = isCore ? CAUSAL_LENSES.filter((l) => l.owner === m.id) : [];

            return (
              <div
                key={m.id}
                role="button"
                tabIndex={0}
                className={`cp-monument is-${m.track} is-era-${m.eraIndex}${isHovered ? " is-hovered" : ""}${isLit && !isHovered ? " is-linked" : ""}${isDimmed ? " is-dimmed" : ""}${isEraFocused ? " is-era-focus" : ""}`}
                style={{
                  left: `${proj.x.toFixed(1)}px`,
                  top: `${proj.y.toFixed(1)}px`,
                  width: `${proj.width}px`,
                  height: `${proj.height}px`,
                  opacity: isDimmed ? 0.2 : isLit || isHovered || isEraFocused ? 1 : proj.restAlpha,
                }}
                onMouseEnter={() => setHoveredId(m.id)}
                onMouseLeave={() => setHoveredId((curr) => (curr === m.id ? null : curr))}
                onFocus={() => setHoveredId(m.id)}
                onBlur={() => setHoveredId((curr) => (curr === m.id ? null : curr))}
                onClick={() => selectMonument(m.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectMonument(m.id);
                  }
                }}
              >
                {isCore && m.vantageEyebrow ? (
                  <div className="cp-vantage-eyebrow">
                    <span className="cp-vantage-dot" aria-hidden="true" />
                    <span>{m.vantageEyebrow[lang]}</span>
                  </div>
                ) : null}

                {isLit ? (
                  <span className="cp-step-badge" aria-hidden="true">
                    {ERA_STEP_BADGE[m.eraIndex][lang]}
                  </span>
                ) : null}

                <div className="cp-monument-visual">
                  <img
                    src={m.cover.src}
                    alt={m.cover.alt[lang]}
                    style={{ objectPosition: m.cover.objectPosition ?? "center center" }}
                  />
                </div>

                <div className="cp-monument-body">
                  <h2>{m.title[lang]}</h2>
                  <p>{m.shift[lang]}</p>
                </div>

                {nodeLenses.length > 0 ? (
                  <div
                    className="cp-lens-row"
                    onClick={(event) => event.stopPropagation()}
                    onMouseEnter={() => setHoveredId(null)}
                  >
                    {nodeLenses.map((lens) => {
                      const isPinned = pinnedLensId === lens.id;
                      const isActive = activeLensId === lens.id;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          className={`cp-lens-chip${isActive ? " is-active" : ""}${isPinned ? " is-pinned" : ""}`}
                          aria-pressed={isPinned}
                          onMouseEnter={() => setHoveredLensId(lens.id)}
                          onMouseLeave={() => setHoveredLensId((curr) => (curr === lens.id ? null : curr))}
                          onClick={(event) => {
                            event.stopPropagation();
                            setPinnedLensId((curr) => (curr === lens.id ? null : lens.id));
                          }}
                        >
                          {lens.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}

          {/* Bottom Retrospective Narration & Step-Back Scrubber */}
          <div className="cp-lineage-bar" aria-live="polite">
            {activeLens ? (
              <div className="cp-lineage-active">
                <span className="cp-lineage-tag">{lang === "zh" ? "溯源链" : "LINEAGE"}</span>
                <span className="cp-lineage-reason">{activeLens.summary[lang]}</span>
                {pinnedLensId ? (
                  <button
                    type="button"
                    className="cp-bar-reset"
                    onClick={() => setPinnedLensId(null)}
                  >
                    {lang === "zh" ? "重置" : "Reset"}
                  </button>
                ) : null}
              </div>
            ) : hoveredMonument ? (
              <div className="cp-lineage-active">
                <strong className="cp-lineage-current">{hoveredMonument.title[lang]}</strong>
                <span className="cp-lineage-arrow" aria-hidden="true">⟵</span>
                <span className="cp-lineage-group">
                  <small>{lang === "zh" ? "来路" : "FROM"}</small>
                  <span>
                    {upstreamList.length
                      ? upstreamList.map((n) => n.title[lang]).join(" → ")
                      : lang === "zh" ? "最初起点 (2023)" : "Origin (2023)"}
                  </span>
                </span>
                {downstreamList.length > 0 ? (
                  <>
                    <span className="cp-idle-sep" aria-hidden="true">|</span>
                    <span className="cp-lineage-group">
                      <small>{lang === "zh" ? "汇入" : "INTO"}</small>
                      <span>{downstreamList.map((n) => n.title[lang]).join(" → ")}</span>
                    </span>
                  </>
                ) : null}
              </div>
            ) : (
              <div className="cp-scrubber">
                <div className="cp-scrubber-steps" role="group" aria-label={lang === "zh" ? "回望时间阶梯" : "Retrospective era steps"}>
                  {CAUSAL_ERAS_RETROSPECTIVE.map((era) => (
                    <button
                      key={era.index}
                      type="button"
                      className={`cp-scrubber-btn${focalEra === era.index ? " is-active" : ""}`}
                      onClick={() => setFocalEra(era.index)}
                    >
                      {era.index === 4 ? (lang === "zh" ? "此刻" : "Now") : era.period[lang]}
                    </button>
                  ))}
                </div>
                <span className="cp-idle-sep" aria-hidden="true">|</span>
                <span className="cp-scrubber-note">{currentEraSpec.turningPoint[lang]}</span>
                {focalEra !== 4 ? (
                  <button
                    type="button"
                    className="cp-bar-reset"
                    onClick={() => setFocalEra(4)}
                  >
                    {lang === "zh" ? "回到此刻" : "Back to Now"}
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Mobile (<= 860px): PRESENT SUMMIT AT TOP -> Scroll Down Looking Back to 2023 */
        <div className="cp-mobile-flow">
          <div className="cp-mobile-vantage-head">
            <span className="cp-vantage-eyebrow">
              <span className="cp-vantage-dot" aria-hidden="true" />
              {lang === "zh" ? "此刻立足点 · 向下回望一步步走来的路" : "STANDING AT NOW · SCROLL DOWN TO LOOK BACK"}
            </span>
            <div className="cp-mobile-lens-bar">
              {CAUSAL_LENSES.map((lens) => {
                const isPinned = pinnedLensId === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    className={`cp-lens-chip${isPinned ? " is-active is-pinned" : ""}`}
                    aria-pressed={isPinned}
                    onClick={() => setPinnedLensId((curr) => (curr === lens.id ? null : lens.id))}
                  >
                    {lens.label[lang]}
                  </button>
                );
              })}
            </div>
            {activeLens ? <p className="cp-mobile-lens-summary">{activeLens.summary[lang]}</p> : null}
          </div>

          {CAUSAL_ERAS_RETROSPECTIVE.map((era, idx) => {
            const eraMonuments = CAUSAL_MONUMENTS.filter((m) => m.eraIndex === era.index);
            return (
              <section key={era.index} className={`cp-mobile-era${era.index === 4 ? " is-present" : ""}`}>
                {idx > 0 ? (
                  <div className="cp-mobile-connector" aria-hidden="true">
                    <span className="cp-mobile-arrow">↑</span>
                    <span className="cp-mobile-trigger">
                      {idx === 1
                        ? lang === "zh"
                          ? `汇入此刻双核 · 回望 ${era.period.zh}`
                          : `Forged Present · Back to ${era.period.en}`
                        : lang === "zh"
                          ? `演进至下一步 · 回望 ${era.period.zh}`
                          : `Evolved upward · Back to ${era.period.en}`}
                    </span>
                  </div>
                ) : null}
                <header className="cp-mobile-era-head">
                  <span className="cp-era-period">{era.period[lang]}</span>
                  <h3>{era.label[lang]}</h3>
                </header>
                <div className="cp-mobile-pair">
                  {eraMonuments.map((m) => {
                    const isLit = !activeLens || activeLens.nodes.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        className={`cp-mobile-card is-${m.track}${!isLit ? " is-dimmed" : ""}`}
                        onClick={() => selectMonument(m.id)}
                      >
                        <div className="cp-monument-visual">
                          <img src={m.cover.src} alt={m.cover.alt[lang]} loading="lazy" />
                        </div>
                        <div className="cp-monument-body">
                          <span className="cp-mobile-track">
                            {m.track === "thought"
                              ? lang === "zh" ? "思想" : "Thought"
                              : m.track === "engineering"
                                ? lang === "zh" ? "工程" : "Engineering"
                                : lang === "zh" ? "此刻双核" : "Dual Core"}
                          </span>
                          <h2>{m.title[lang]}</h2>
                          <p>{m.shift[lang]}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Visual-First Retrospective Curatorial Drawer */}
      {activeMonument ? (
        <div
          className="cp-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMonument.title[lang]}
          onClick={(event) => {
            if (event.target === event.currentTarget) onSelectNode(null);
          }}
        >
          <div className="cp-drawer">
            <header className="cp-drawer-head">
              <div>
                <span className="cp-drawer-eyebrow">
                  {activeMonument.code} · {activeMonument.period[lang]} ·{" "}
                  {activeMonument.track === "thought"
                    ? lang === "zh" ? "思想探索" : "Thought"
                    : activeMonument.track === "engineering"
                      ? lang === "zh" ? "工程探索" : "Engineering"
                      : lang === "zh" ? "双核合流 · 此刻" : "Dual Core · Present"}
                </span>
                <h2>{activeMonument.title[lang]}</h2>
              </div>
              <button
                type="button"
                className="cp-drawer-close"
                onClick={() => onSelectNode(null)}
              >
                {lang === "zh" ? "收回" : "Close"} <kbd>Esc</kbd>
              </button>
            </header>

            <div className="cp-drawer-body">
              <div className="cp-drawer-gallery">
                {(() => {
                  const frame = activeMonument.gallery[galleryIndex] ?? activeMonument.cover;
                  return (
                    <figure className="cp-gallery-stage">
                      <button
                        type="button"
                        className="cp-gallery-zoom"
                        onClick={() => setLightboxOpen(true)}
                      >
                        <img src={frame.src} alt={frame.alt[lang]} />
                        <span className="cp-zoom-hint">
                          {lang === "zh" ? "1:1 放大" : "1:1 Inspect"}
                        </span>
                      </button>
                      <figcaption>{frame.caption[lang]}</figcaption>
                    </figure>
                  );
                })()}

                {activeMonument.gallery.length > 1 ? (
                  <div className="cp-gallery-thumbs">
                    {activeMonument.gallery.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`cp-thumb${idx === galleryIndex ? " is-active" : ""}`}
                        onClick={() => setGalleryIndex(idx)}
                      >
                        <img src={item.src} alt={item.alt[lang]} />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="cp-drawer-info">
                {/* Complete Retrospective Lineage Strip (NOW -> Origin) */}
                {drawerLineagePath.length > 1 ? (
                  <div className="cp-info-block">
                    <span className="cp-info-label">
                      {lang === "zh" ? "完整回望脉络（此刻 ⟵ 起点）" : "RETROSPECTIVE LINEAGE (NOW ⟵ ORIGIN)"}
                    </span>
                    <div className="cp-path-strip">
                      {drawerLineagePath.map((step, idx) => (
                        <span key={step.id} className="cp-path-item">
                          <button
                            type="button"
                            className={`cp-path-pill${step.id === activeMonument.id ? " is-current" : ""}`}
                            onClick={() => selectMonument(step.id)}
                          >
                            {step.title[lang]}
                          </button>
                          {idx < drawerLineagePath.length - 1 ? (
                            <span className="cp-path-sep" aria-hidden="true">⟵</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="cp-info-block">
                  <span className="cp-info-label">{lang === "zh" ? "关键转折" : "TURNING POINT"}</span>
                  <p className="cp-info-shift">{activeMonument.shift[lang]}</p>
                  <p className="cp-info-note">{activeMonument.note[lang]}</p>
                </div>

                {pairedCounterpart ? (
                  <div className="cp-info-block">
                    <span className="cp-info-label">
                      {lang === "zh" ? "此刻双核配对" : "PAIRED COUNTERPART"}
                    </span>
                    <div className="cp-hop-list">
                      <button
                        type="button"
                        className="cp-hop-btn"
                        onClick={() => selectMonument(pairedCounterpart.peer.id)}
                      >
                        <strong>⇄ {pairedCounterpart.peer.title[lang]}</strong>
                        <span>{pairedCounterpart.edge.reason[lang]}</span>
                      </button>
                    </div>
                  </div>
                ) : null}

                {activeIncoming.length > 0 ? (
                  <div className="cp-info-block">
                    <span className="cp-info-label">
                      {lang === "zh" ? "如何走到这里（上一步来路）" : "HOW WE GOT HERE (UPSTREAM)"}
                    </span>
                    <div className="cp-hop-list">
                      {activeIncoming.map((edge) => {
                        const peer = getMonumentById(edge.from);
                        return (
                          <button
                            key={edge.id}
                            type="button"
                            className="cp-hop-btn"
                            onClick={() => selectMonument(peer.id)}
                          >
                            <strong>⟵ {peer.title[lang]}</strong>
                            <span>{edge.reason[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {activeOutgoing.length > 0 ? (
                  <div className="cp-info-block">
                    <span className="cp-info-label">
                      {lang === "zh" ? "它催生了什么（流向此刻）" : "WHAT IT FORGED (TOWARD NOW)"}
                    </span>
                    <div className="cp-hop-list">
                      {activeOutgoing.map((edge) => {
                        const peer = getMonumentById(edge.to);
                        return (
                          <button
                            key={edge.id}
                            type="button"
                            className="cp-hop-btn"
                            onClick={() => selectMonument(peer.id)}
                          >
                            <strong>→ {peer.title[lang]}</strong>
                            <span>{edge.reason[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {activeMonument.portals.length > 0 ? (
                  <div className="cp-info-block cp-info-portals">
                    <span className="cp-info-label">{lang === "zh" ? "直达公开作品与文章" : "OPEN WORK & WRITING"}</span>
                    <div className="cp-portal-row">
                      {activeMonument.portals.map((portal) => (
                        <button
                          key={`${portal.kind}-${portal.target}`}
                          type="button"
                          className="cp-portal-btn"
                          onClick={() => openPortal(portal)}
                        >
                          {portal.label[lang]} ↗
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

      {activeMonument && lightboxOpen ? (
        <MemoryLightbox
          specimens={activeMonument.gallery.map((item) => ({
            id: item.id,
            src: item.src,
            alt: item.alt,
            caption: item.caption,
            source: { zh: activeMonument.period.zh, en: activeMonument.period.en },
          }))}
          index={galleryIndex}
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          onClose={() => setLightboxOpen(false)}
          onIndexChange={setGalleryIndex}
        />
      ) : null}
    </section>
  );
}
