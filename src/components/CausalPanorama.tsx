import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  CAUSAL_ERAS,
  CAUSAL_MONUMENTS,
  getMonumentById,
  type CausalEdge,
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
  onSelectNode: (id: CausalNodeId | null) => void;
  onOpenProject: (projectKey: string) => void;
  onOpenArticle: (articleId: string) => void;
}

interface ProjectedNode {
  monument: CausalMonument;
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
  width: number;
  height: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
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
): Map<CausalNodeId, ProjectedNode> {
  const safeLeft = Math.max(24, width * 0.025);
  const safeRight = width - 74;
  const safeTop = 88;
  const safeBottom = height - 74;
  const safeW = Math.max(640, safeRight - safeLeft);
  const safeH = Math.max(450, safeBottom - safeTop);

  const isCompact = width < 1340 || height < 820;
  const regularW = isCompact ? 156 : 168;
  const regularH = isCompact ? 132 : 142;
  const coreW = isCompact ? 178 : 194;
  const coreH = isCompact ? 144 : 156;

  const map = new Map<CausalNodeId, ProjectedNode>();
  for (const m of CAUSAL_MONUMENTS) {
    const w = m.track === "core" ? coreW : regularW;
    const h = m.track === "core" ? coreH : regularH;
    // Depth parallax scales with elevation so elevated peaks move slightly more than origins
    const depthFactor = 0.45 + (m.elevation / 92) * 0.75;
    const x = safeLeft + m.nx * safeW - parallaxX * 14 * depthFactor;
    const y = safeTop + m.ny * safeH - parallaxY * 9 * depthFactor;
    const anchorX = x + parallaxX * 5;
    const anchorY = y + h * 0.5 + m.elevation * (isCompact ? 0.56 : 0.68);

    map.set(m.id, {
      monument: m,
      x,
      y,
      anchorX,
      anchorY,
      width: w,
      height: h,
    });
  }
  return map;
}

function edgeControlPoint(a: ProjectedNode, b: ProjectedNode, stageHeight: number) {
  const mx = (a.x + b.x) * 0.5;
  const my = (a.y + b.y) * 0.5;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const valleyY = stageHeight * 0.51;

  // Long multi-era arcs (e.g. e2->a2 or t2->a2) bow cleanly through the open central valley
  if (Math.abs(dx) > 420) {
    return { x: mx, y: valleyY };
  }
  // Same-ridge horizontal arcs bow gently outward
  if (Math.abs(dy) < 55) {
    const bow = a.monument.track === "thought" ? -32 : 32;
    return { x: mx, y: my + bow };
  }
  if (Math.abs(dx) < 40) {
    return { x: mx, y: my };
  }
  return {
    x: mx + dy * 0.06,
    y: my - dx * 0.06,
  };
}

function drawCausalRelief(
  canvas: HTMLCanvasElement,
  nodes: Map<CausalNodeId, ProjectedNode>,
  hoveredId: CausalNodeId | null,
  connectedEdges: Set<string>,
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

  const isNight = document.documentElement.getAttribute("data-theme") === "night";
  const inkRgb = isNight ? "236, 234, 226" : "30, 33, 30";
  const vermilionRgb = isNight ? "223, 97, 70" : "194, 66, 41";
  const pineRgb = isNight ? "122, 176, 156" : "45, 98, 82";

  // 1. Tilted 3D Perspective Architectural Terrain Grid
  const vpX = w * 0.52 - parallaxX * 36;
  const vpY = -h * 0.42 - parallaxY * 22;
  const floorTop = 62;
  const floorBottom = h - 46;

  ctx.save();
  ctx.lineWidth = 1;

  // Perspective meridians fanning out from vanishing horizon
  ctx.strokeStyle = `rgba(${inkRgb}, ${isNight ? 0.065 : 0.06})`;
  for (let i = -7; i <= 7; i += 1) {
    const bx = w * 0.5 + i * (w * 0.115) - parallaxX * 12;
    const tTop = (floorTop - vpY) / (floorBottom - vpY);
    const tx = vpX + (bx - vpX) * tTop;
    ctx.beginPath();
    ctx.moveTo(tx, floorTop);
    ctx.lineTo(bx, floorBottom);
    ctx.stroke();
  }

  // Perspective horizontal depth contours (exponentially spaced for true 34° pitch)
  for (let row = 0; row <= 8; row += 1) {
    const u = row / 8;
    const y = floorTop + Math.pow(u, 1.48) * (floorBottom - floorTop);
    ctx.strokeStyle = `rgba(${inkRgb}, ${(0.035 + u * 0.045).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(w - 64, y);
    ctx.stroke();
  }

  // Subtle central valley spine separating Thought Ridge & Engineering Ridge
  const valleyY = h * 0.485 - parallaxY * 4;
  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = `rgba(${inkRgb}, ${isNight ? 0.11 : 0.1})`;
  ctx.beginPath();
  ctx.moveTo(36, valleyY);
  ctx.lineTo(w * 0.78, valleyY);
  ctx.stroke();
  ctx.setLineDash([]);

  // 2. Ground Shadow Curves beneath every elevated 3D causal arc
  for (const edge of CAUSAL_EDGES) {
    const a = nodes.get(edge.from);
    const b = nodes.get(edge.to);
    if (!a || !b) continue;
    const isActive = !hoveredId || connectedEdges.has(edge.id);
    const cp = edgeControlPoint(a, b, h);
    const floorCpX = cp.x + parallaxX * 6;
    const floorCpY = cp.y + ((a.anchorY - a.y) + (b.anchorY - b.y)) * 0.48;

    ctx.strokeStyle = `rgba(${inkRgb}, ${(isActive ? (isNight ? 0.1 : 0.085) : 0.025).toFixed(3)})`;
    ctx.lineWidth = isActive ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(a.anchorX, a.anchorY);
    ctx.quadraticCurveTo(floorCpX, floorCpY, b.anchorX, b.anchorY);
    ctx.stroke();
  }

  // 3. Floor Anchor Rings, Cast Shadows & Vertical 3D Elevation Stems
  for (const node of nodes.values()) {
    const dimmed = hoveredId !== null && hoveredId !== node.monument.id && !Array.from(connectedEdges).some((eid) => {
      const e = CAUSAL_EDGES.find((item) => item.id === eid);
      return e && (e.from === node.monument.id || e.to === node.monument.id);
    });
    const alphaScale = dimmed ? 0.26 : 1;
    const rgb =
      node.monument.track === "thought"
        ? vermilionRgb
        : node.monument.track === "engineering"
          ? pineRgb
          : vermilionRgb;

    // Soft cast shadow ellipse on the tilted floor
    ctx.fillStyle = `rgba(${isNight ? "0, 0, 0" : "24, 22, 18"}, ${(0.12 * alphaScale).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(node.anchorX, node.anchorY + 2, node.width * 0.34, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Precision architectural floor anchor ring
    ctx.strokeStyle = `rgba(${rgb}, ${(0.42 * alphaScale).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(node.anchorX, node.anchorY, 9, 3.8, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Vertical 3D elevation stem rising from floor anchor up to floating monument base
    const stemTopY = node.y + node.height * 0.48;
    const grad = ctx.createLinearGradient(node.anchorX, node.anchorY, node.x, stemTopY);
    grad.addColorStop(0, `rgba(${rgb}, ${(0.46 * alphaScale).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rgb}, ${(0.12 * alphaScale).toFixed(3)})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = node.monument.track === "core" ? 1.6 : 1.15;
    ctx.beginPath();
    ctx.moveTo(node.anchorX, node.anchorY);
    ctx.lineTo(node.x, stemTopY);
    ctx.stroke();
  }

  // 4. Elevated 3D Aerial Causal Arcs + Directional Arrowheads
  for (const edge of CAUSAL_EDGES) {
    const a = nodes.get(edge.from);
    const b = nodes.get(edge.to);
    if (!a || !b) continue;

    const isHighlighted = hoveredId !== null && connectedEdges.has(edge.id);
    const isDimmed = hoveredId !== null && !isHighlighted;
    const cp = edgeControlPoint(a, b, h);

    const isCross = a.monument.track !== b.monument.track;
    const rgb =
      edge.bidirectional || a.monument.track === "core" || b.monument.track === "core"
        ? vermilionRgb
        : a.monument.track === "thought" && !isCross
          ? vermilionRgb
          : a.monument.track === "engineering" && !isCross
            ? pineRgb
            : isNight
              ? "218, 178, 122"
              : "148, 86, 46";

    const strokeAlpha = isHighlighted ? 0.92 : isDimmed ? 0.1 : isCross ? 0.58 : 0.48;
    ctx.strokeStyle = `rgba(${rgb}, ${strokeAlpha.toFixed(3)})`;
    ctx.lineWidth = isHighlighted ? 2.1 : isCross ? 1.45 : 1.25;
    if (isCross && !isHighlighted) {
      ctx.setLineDash([]);
    }

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
    ctx.stroke();

    // Place directional arrowhead cleanly outside target plaque edge (~t=0.72..0.78)
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const targetPad = Math.max(b.width, b.height) * 0.52 + 8;
    const arrowT = clamp(1 - targetPad / Math.max(dist, 1), 0.56, 0.84);
    const pt = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, arrowT);
    const tan = quadBezierTangent(a.x, a.y, cp.x, cp.y, b.x, b.y, arrowT);
    const angle = Math.atan2(tan.dy, tan.dx);
    const headLen = isHighlighted ? 8.5 : 6.8;

    ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, strokeAlpha + 0.14).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x - headLen * Math.cos(angle - 0.42), pt.y - headLen * Math.sin(angle - 0.42));
    ctx.lineTo(pt.x - headLen * Math.cos(angle + 0.42), pt.y - headLen * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();

    if (edge.bidirectional) {
      const startT = clamp(targetPad / Math.max(dist, 1), 0.16, 0.44);
      const pt2 = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, startT);
      const tan2 = quadBezierTangent(a.x, a.y, cp.x, cp.y, b.x, b.y, startT);
      const angle2 = Math.atan2(-tan2.dy, -tan2.dx);
      ctx.beginPath();
      ctx.moveTo(pt2.x, pt2.y);
      ctx.lineTo(pt2.x - headLen * Math.cos(angle2 - 0.42), pt2.y - headLen * Math.sin(angle2 - 0.42));
      ctx.lineTo(pt2.x - headLen * Math.cos(angle2 + 0.42), pt2.y - headLen * Math.sin(angle2 + 0.42));
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}

export function CausalPanorama({
  lang,
  activeNodeId,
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

  const [size, setSize] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1440,
    h: typeof window !== "undefined" ? window.innerHeight : 900,
  }));
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState<CausalNodeId | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isMobile = size.w <= 860;

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Compute direct upstream & downstream causal neighborhood for hovered node
  const { connectedNodeIds, connectedEdgeIds, upstreamNodes, downstreamNodes } = useMemo(() => {
    const nodeSet = new Set<CausalNodeId>();
    const edgeSet = new Set<string>();
    const up: CausalMonument[] = [];
    const down: CausalMonument[] = [];

    if (!hoveredId) {
      return { connectedNodeIds: nodeSet, connectedEdgeIds: edgeSet, upstreamNodes: up, downstreamNodes: down };
    }

    nodeSet.add(hoveredId);
    for (const edge of CAUSAL_EDGES) {
      if (edge.bidirectional && (edge.from === hoveredId || edge.to === hoveredId)) {
        const peer = edge.from === hoveredId ? edge.to : edge.from;
        edgeSet.add(edge.id);
        nodeSet.add(peer);
        down.push(getMonumentById(peer));
      } else if (edge.to === hoveredId) {
        edgeSet.add(edge.id);
        nodeSet.add(edge.from);
        up.push(getMonumentById(edge.from));
      } else if (edge.from === hoveredId) {
        edgeSet.add(edge.id);
        nodeSet.add(edge.to);
        down.push(getMonumentById(edge.to));
      }
    }

    return { connectedNodeIds: nodeSet, connectedEdgeIds: edgeSet, upstreamNodes: up, downstreamNodes: down };
  }, [hoveredId]);

  const projectedNodes = useMemo(
    () => computeLayout(size.w, size.h, parallax.x, parallax.y),
    [parallax.x, parallax.y, size.h, size.w],
  );

  // Smooth zero-idle parallax + canvas renderer loop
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

  // Redraw canvas ONLY when geometry, hover state, viewport, or theme changes
  useEffect(() => {
    if (isMobile || !canvasRef.current) return;
    const isNight = document.documentElement.getAttribute("data-theme") === "night";
    const key = `${size.w}x${size.h}|${parallax.x.toFixed(3)}|${parallax.y.toFixed(3)}|${hoveredId ?? ""}|${isNight ? 1 : 0}`;
    if (key === lastDrawKeyRef.current) return;
    lastDrawKeyRef.current = key;
    drawCausalRelief(canvasRef.current, projectedNodes, hoveredId, connectedEdgeIds, parallax.x, parallax.y);
  }, [connectedEdgeIds, hoveredId, isMobile, parallax.x, parallax.y, projectedNodes, size.h, size.w]);

  // Also observe data-theme attribute mutations so Day/Night toggles repaint canvas instantaneously
  useEffect(() => {
    if (isMobile) return;
    const obs = new MutationObserver(() => {
      lastDrawKeyRef.current = "";
      if (canvasRef.current) {
        drawCausalRelief(canvasRef.current, projectedNodes, hoveredId, connectedEdgeIds, parallax.x, parallax.y);
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, [connectedEdgeIds, hoveredId, isMobile, parallax.x, parallax.y, projectedNodes]);

  const activeMonument = useMemo(
    () => (activeNodeId ? getMonumentById(activeNodeId) : null),
    [activeNodeId],
  );

  const { activeIncoming, activeOutgoing } = useMemo(() => {
    if (!activeMonument) return { activeIncoming: [] as CausalEdge[], activeOutgoing: [] as CausalEdge[] };
    const inc = CAUSAL_EDGES.filter(
      (e) => e.to === activeMonument.id || (e.bidirectional && e.from === activeMonument.id),
    );
    const out = CAUSAL_EDGES.filter(
      (e) => e.from === activeMonument.id || (e.bidirectional && e.to === activeMonument.id),
    );
    return { activeIncoming: inc, activeOutgoing: out };
  }, [activeMonument]);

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

  // Compute non-colliding callout label positions for key valley cross-arcs (never overlapping monuments!)
  const visibleCallouts = useMemo(() => {
    const items: Array<{ id: string; x: number; y: number; text: string; isActive: boolean }> = [];
    const placedRects: Array<{ left: number; right: number; top: number; bottom: number }> = [];

    const overlapsMonument = (cx: number, cy: number, halfW: number, halfH: number) => {
      for (const node of projectedNodes.values()) {
        const pad = 10;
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

    for (const edge of CAUSAL_EDGES) {
      if (!edge.restCallout) continue;
      const a = projectedNodes.get(edge.from);
      const b = projectedNodes.get(edge.to);
      if (!a || !b) continue;
      const cp = edgeControlPoint(a, b, size.h);
      const text = edge.restCallout[lang];
      const estHalfW = Math.max(44, text.length * (lang === "zh" ? 6.2 : 3.7) + 12);
      const estHalfH = 13;

      // Sample along the open valley middle of the arc to pick a guaranteed collision-free spot
      const candidateTs = edge.id === "e2-a2" ? [0.46, 0.52, 0.4, 0.58] : edge.id === "a1-a2" ? [0.54, 0.58, 0.5] : [0.5, 0.45, 0.55, 0.4, 0.6];
      let chosen = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, candidateTs[0]);
      for (const t of candidateTs) {
        const pt = quadBezierPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, t);
        if (!overlapsMonument(pt.x, pt.y, estHalfW, estHalfH)) {
          chosen = pt;
          break;
        }
      }

      placedRects.push({
        left: chosen.x - estHalfW,
        right: chosen.x + estHalfW,
        top: chosen.y - estHalfH,
        bottom: chosen.y + estHalfH,
      });
      items.push({
        id: edge.id,
        x: chosen.x,
        y: chosen.y,
        text,
        isActive: hoveredId !== null && connectedEdgeIds.has(edge.id),
      });
    }
    return items;
  }, [connectedEdgeIds, hoveredId, lang, projectedNodes, size.h]);

  const hoveredMonument = hoveredId ? getMonumentById(hoveredId) : null;
  const hoveredReasonSummary = useMemo(() => {
    if (!hoveredId) return null;
    const edge = CAUSAL_EDGES.find((e) => e.from === hoveredId || e.to === hoveredId);
    return edge ? edge.reason[lang] : null;
  }, [hoveredId, lang]);

  return (
    <section
      className="cp-root"
      ref={stageRef}
      aria-label={lang === "zh" ? "思想与工程全景因果脉络" : "Panoramic causal landscape of thought and engineering"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {!isMobile ? (
        <div className="cp-stage" aria-hidden={Boolean(activeMonument)}>
          <canvas ref={canvasRef} className="cp-canvas" aria-hidden="true" />

          {/* Subtle Ridge Axis Labels */}
          <span className="cp-ridge-label is-thought" aria-hidden="true">
            <span className="cp-dot is-thought" />
            {lang === "zh" ? "思想探索 · THOUGHT" : "THOUGHT RIDGE"}
          </span>
          <span className="cp-ridge-label is-engineering" aria-hidden="true">
            <span className="cp-dot is-engineering" />
            {lang === "zh" ? "工程探索 · ENGINEERING" : "ENGINEERING RIDGE"}
          </span>

          {/* Subtle Floor Era Contours */}
          <div className="cp-era-strip" aria-hidden="true">
            {CAUSAL_ERAS.map((era) => {
              const safeLeft = Math.max(24, size.w * 0.025);
              const safeW = Math.max(640, size.w - 74 - safeLeft);
              return (
                <div
                  key={era.index}
                  className={`cp-era-tick${era.index === 4 ? " is-core" : ""}`}
                  style={{ left: `${(safeLeft + era.nx * safeW).toFixed(1)}px` }}
                >
                  <span className="cp-era-period">{era.period[lang]}</span>
                  <span className="cp-era-name">{era.label[lang]}</span>
                </div>
              );
            })}
          </div>

          {/* Floating Causal Callout Pills on Key Valley Arcs */}
          {visibleCallouts.map((c) => (
            <div
              key={c.id}
              className={`cp-arc-callout${c.isActive ? " is-active" : hoveredId ? " is-dimmed" : ""}`}
              style={{ left: `${c.x.toFixed(1)}px`, top: `${c.y.toFixed(1)}px` }}
              aria-hidden="true"
            >
              {c.text}
            </div>
          ))}

          {/* 10 Elevated Project Monuments */}
          {CAUSAL_MONUMENTS.map((m) => {
            const proj = projectedNodes.get(m.id);
            if (!proj) return null;
            const isHovered = hoveredId === m.id;
            const isConnected = hoveredId !== null && connectedNodeIds.has(m.id);
            const isDimmed = hoveredId !== null && !isConnected;

            return (
              <button
                key={m.id}
                type="button"
                className={`cp-monument is-${m.track}${isHovered ? " is-hovered" : ""}${isConnected && !isHovered ? " is-linked" : ""}${isDimmed ? " is-dimmed" : ""}`}
                style={{
                  left: `${proj.x.toFixed(1)}px`,
                  top: `${proj.y.toFixed(1)}px`,
                  width: `${proj.width}px`,
                }}
                onMouseEnter={() => setHoveredId(m.id)}
                onMouseLeave={() => setHoveredId((curr) => (curr === m.id ? null : curr))}
                onFocus={() => setHoveredId(m.id)}
                onBlur={() => setHoveredId((curr) => (curr === m.id ? null : curr))}
                onClick={() => selectMonument(m.id)}
              >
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
              </button>
            );
          })}

          {/* Bottom 1-Line Dynamic Causal Lineage Readout */}
          <div className="cp-lineage-bar" aria-live="polite">
            {hoveredMonument ? (
              <div className="cp-lineage-active">
                <span className="cp-lineage-group">
                  <small>{lang === "zh" ? "前因" : "FROM"}</small>
                  <span>
                    {upstreamNodes.length
                      ? upstreamNodes.map((n) => n.title[lang]).join(" · ")
                      : lang === "zh" ? "起点" : "Origin"}
                  </span>
                </span>
                <span className="cp-lineage-arrow" aria-hidden="true">→</span>
                <strong className="cp-lineage-current">{hoveredMonument.title[lang]}</strong>
                <span className="cp-lineage-arrow" aria-hidden="true">→</span>
                <span className="cp-lineage-group">
                  <small>{lang === "zh" ? "后果" : "TO"}</small>
                  <span>
                    {downstreamNodes.length
                      ? downstreamNodes.map((n) => n.title[lang]).join(" · ")
                      : lang === "zh" ? "双核" : "Core"}
                  </span>
                </span>
                {hoveredReasonSummary ? (
                  <>
                    <span className="cp-idle-sep" aria-hidden="true">|</span>
                    <span className="cp-lineage-reason">{hoveredReasonSummary}</span>
                  </>
                ) : null}
              </div>
            ) : (
              <div className="cp-lineage-idle">
                <span className="cp-legend-item">
                  <span className="cp-dot is-thought" />
                  {lang === "zh" ? "思想探索" : "Thought"}
                </span>
                <span className="cp-legend-item">
                  <span className="cp-dot is-engineering" />
                  {lang === "zh" ? "工程探索" : "Engineering"}
                </span>
                <span className="cp-legend-item">
                  <span className="cp-dot is-core" />
                  {lang === "zh" ? "双核合流" : "Dual Core"}
                </span>
                <span className="cp-idle-sep" aria-hidden="true">·</span>
                <span className="cp-idle-hint">
                  {lang === "zh"
                    ? "悬停任意项目点亮完整上下游因果链 · 点击展开策展档案"
                    : "Hover any project to trace upstream & downstream causality · Click to inspect"}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Mobile (<= 860px): Connected Vertical Causal Timeline */
        <div className="cp-mobile-flow">
          {CAUSAL_ERAS.map((era) => {
            const eraMonuments = CAUSAL_MONUMENTS.filter((m) => m.eraIndex === era.index);
            const eraTrigger = CAUSAL_EDGES.find(
              (e) => e.restCallout && eraMonuments.some((m) => m.id === e.to),
            );
            return (
              <section key={era.index} className="cp-mobile-era">
                {era.index > 0 ? (
                  <div className="cp-mobile-connector" aria-hidden="true">
                    <span className="cp-mobile-arrow">↓</span>
                    {eraTrigger?.restCallout ? (
                      <span className="cp-mobile-trigger">{eraTrigger.restCallout[lang]}</span>
                    ) : null}
                  </div>
                ) : null}
                <header className="cp-mobile-era-head">
                  <span className="cp-era-period">{era.period[lang]}</span>
                  <h3>{era.label[lang]}</h3>
                </header>
                <div className="cp-mobile-pair">
                  {eraMonuments.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`cp-mobile-card is-${m.track}`}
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
                              : lang === "zh" ? "双核" : "Core"}
                        </span>
                        <h2>{m.title[lang]}</h2>
                        <p>{m.shift[lang]}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Visual-First Causal Curatorial Drawer */}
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
                    ? lang === "zh" ? "思想探索" : "THOUGHT"
                    : activeMonument.track === "engineering"
                      ? lang === "zh" ? "工程探索" : "ENGINEERING"
                      : lang === "zh" ? "双核合流" : "DUAL CORE"}
                </span>
                <h2>{activeMonument.title[lang]}</h2>
              </div>
              <button type="button" className="cp-drawer-close" onClick={() => onSelectNode(null)}>
                {lang === "zh" ? "返回全景" : "Close"} <kbd>Esc</kbd>
              </button>
            </header>

            <div className="cp-drawer-body">
              {/* Left 60%: Interactive Visual Gallery */}
              <div className="cp-drawer-gallery">
                {(() => {
                  const frame = activeMonument.gallery[galleryIndex] ?? activeMonument.gallery[0];
                  return (
                    <>
                      <figure className="cp-gallery-stage">
                        <button
                          type="button"
                          className="cp-gallery-zoom"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={lang === "zh" ? "放大检视图像" : "Inspect full image"}
                        >
                          <img src={frame.src} alt={frame.alt[lang]} />
                          <span className="cp-zoom-hint">{lang === "zh" ? "放大检视" : "Inspect"}</span>
                        </button>
                        <figcaption>{frame.caption[lang]}</figcaption>
                      </figure>
                      {activeMonument.gallery.length > 1 ? (
                        <div className="cp-gallery-thumbs">
                          {activeMonument.gallery.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              className={`cp-thumb${idx === galleryIndex ? " is-active" : ""}`}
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

              {/* Right 40%: Clickable Causal Lineage Hops + Curatorial Note + Portals */}
              <div className="cp-drawer-info">
                <section className="cp-info-block">
                  <span className="cp-info-label">{lang === "zh" ? "核心推进" : "CURATORIAL NOTE"}</span>
                  <p className="cp-info-shift">{activeMonument.shift[lang]}</p>
                  <p className="cp-info-note">{activeMonument.note[lang]}</p>
                </section>

                {activeIncoming.length > 0 ? (
                  <section className="cp-info-block">
                    <span className="cp-info-label">{lang === "zh" ? "← 前因（为何走到这里）" : "← CAUSED BY"}</span>
                    <div className="cp-hop-list">
                      {activeIncoming.map((edge) => {
                        const targetId = edge.from === activeMonument.id ? edge.to : edge.from;
                        const target = getMonumentById(targetId);
                        return (
                          <button
                            key={edge.id}
                            type="button"
                            className="cp-hop-btn"
                            onClick={() => selectMonument(target.id)}
                          >
                            <strong>← {target.title[lang]}</strong>
                            <span>{edge.reason[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ) : null}

                {activeOutgoing.length > 0 ? (
                  <section className="cp-info-block">
                    <span className="cp-info-label">{lang === "zh" ? "→ 后果（逼出了什么）" : "→ LED TO"}</span>
                    <div className="cp-hop-list">
                      {activeOutgoing.map((edge) => {
                        const targetId = edge.to === activeMonument.id ? edge.from : edge.to;
                        const target = getMonumentById(targetId);
                        return (
                          <button
                            key={edge.id}
                            type="button"
                            className="cp-hop-btn"
                            onClick={() => selectMonument(target.id)}
                          >
                            <strong>→ {target.title[lang]}</strong>
                            <span>{edge.reason[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ) : null}

                {activeMonument.portals.length > 0 ? (
                  <section className="cp-info-block cp-info-portals">
                    <span className="cp-info-label">{lang === "zh" ? "现场作品与文章" : "LIVE WORKS & ESSAYS"}</span>
                    <div className="cp-portal-row">
                      {activeMonument.portals.map((portal) => (
                        <button
                          key={`${portal.kind}-${portal.target}`}
                          type="button"
                          className="cp-portal-btn"
                          onClick={() => openPortal(portal)}
                        >
                          <span>{portal.label[lang]}</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      ))}
                    </div>
                  </section>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {lightboxOpen && activeMonument ? (
        <MemoryLightbox
          lang={lang}
          copy={MEMORY_LENS_COPY[lang].lightbox}
          specimens={activeMonument.gallery}
          index={galleryIndex}
          onIndexChange={setGalleryIndex}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </section>
  );
}
