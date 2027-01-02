import { useEffect, useMemo, useRef, useState } from "react";
import {
  CAUSAL_EDGES,
  CAUSAL_MONUMENTS as works,
  FEATURE,
  type CausalNodeId,
} from "../data/causalLandscape";
import type { Lang } from "../i18n/lang";

interface DevelopmentalFieldProps {
  lang: Lang;
  onJumpToWork: (index: number) => void;
}

interface PlacedNode {
  id: CausalNodeId;
  index: number;
  x: number;
  y: number;
  chapter: 0 | 1 | 2 | 3;
  angleRad: number;
  radius: number;
}

const SIZE = 700;
const CX = SIZE / 2;
const CY = SIZE / 2;
const SHELL_RADII = [78, 134, 192, 242] as const;
// Upper-hemisphere open arcs for curved chapter inscriptions (left-to-right, right-side-up).
const SHELL_LABEL_SPEC: readonly { r: number; center: number }[] = [
  { r: 89, center: -100 },
  { r: 122, center: -148 },
  { r: 204, center: -90 },
  { r: 254, center: -118 },
];

const PLACED_NODES: readonly PlacedNode[] = works.map((work, index) => {
  const radius = SHELL_RADII[work.chapter];
  const angleDeg = 134 - index * 44;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    id: work.id,
    index,
    x: CX + radius * Math.cos(angleRad),
    y: CY + radius * Math.sin(angleRad),
    chapter: work.chapter,
    angleRad,
    radius,
  };
});

const NODE_BY_ID = new Map<CausalNodeId, PlacedNode>(
  PLACED_NODES.map((node) => [node.id, node]),
);

function arcPath(radius: number, centerDeg: number, spanDeg = 54): string {
  const startRad = ((centerDeg - spanDeg / 2) * Math.PI) / 180;
  const endRad = ((centerDeg + spanDeg / 2) * Math.PI) / 180;
  const sx = CX + radius * Math.cos(startRad);
  const sy = CY + radius * Math.sin(startRad);
  const ex = CX + radius * Math.cos(endRad);
  const ey = CY + radius * Math.sin(endRad);
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

function edgePath(from: PlacedNode, to: PlacedNode): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const isLong = Math.abs(to.index - from.index) > 1;
  const cx = isLong
    ? mx * 0.66 + CX * 0.34 - (dy / dist) * 16
    : mx + (dy / dist) * Math.min(22, dist * 0.16);
  const cy = isLong
    ? my * 0.66 + CY * 0.34 + (dx / dist) * 16
    : my - (dx / dist) * Math.min(22, dist * 0.16);
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

interface Mote {
  r: number;
  angle: number;
  speed: number;
  size: number;
  alpha: number;
  drift: number;
  phase: number;
}

function createMotes(): Mote[] {
  let seed = 202611;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const motes: Mote[] = [];
  for (let i = 0; i < 156; i++) {
    const shell = SHELL_RADII[Math.floor(rand() * SHELL_RADII.length)];
    const spread = (rand() - 0.5) * 42;
    const r = Math.max(44, Math.min(274, shell + spread));
    motes.push({
      r,
      angle: rand() * Math.PI * 2,
      speed: (0.00016 + rand() * 0.00032) * (r > 170 ? 0.72 : 1) * (i % 7 === 0 ? -1 : 1),
      size: 0.9 + rand() * 1.6,
      alpha: 0.13 + rand() * 0.34,
      drift: 1.4 + rand() * 4.2,
      phase: rand() * Math.PI * 2,
    });
  }
  return motes;
}

// Five-cell Conway glider at the origin — echoes SiteLifeMark & GridNote.
const GLIDER_CELLS: readonly [number, number][] = [
  [0, -1],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

export function DevelopmentalField({ lang, onJumpToWork }: DevelopmentalFieldProps) {
  const zh = lang === "zh";
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: CX,
    y: CY,
    active: false,
  });
  const [hoveredId, setHoveredId] = useState<CausalNodeId | null>(null);
  const hoveredRef = useRef<CausalNodeId | null>(null);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  const activeId: CausalNodeId = hoveredId ?? "a1";
  const activeNode = NODE_BY_ID.get(activeId) ?? PLACED_NODES[PLACED_NODES.length - 1];
  const activeWork = works[activeNode.index];

  const connectedIds = useMemo(() => {
    const set = new Set<CausalNodeId>([activeId]);
    for (const edge of CAUSAL_EDGES) {
      if (edge.from === activeId) set.add(edge.to);
      if (edge.to === activeId) set.add(edge.from);
    }
    return set;
  }, [activeId]);

  const edgeGeometry = useMemo(
    () =>
      CAUSAL_EDGES.map((edge) => {
        const from = NODE_BY_ID.get(edge.from)!;
        const to = NODE_BY_ID.get(edge.to)!;
        return {
          key: `${edge.from}-${edge.to}`,
          from: edge.from,
          to: edge.to,
          d: edgePath(from, to),
          isSpine: to.index === from.index + 1,
        };
      }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motes = createMotes();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isNight = document.documentElement.getAttribute("data-theme") === "night";

    const themeObserver = new MutationObserver(() => {
      isNight = document.documentElement.getAttribute("data-theme") === "night";
      if (reducedMotion) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    const start = performance.now();

    function draw(now: number) {
      if (!ctx) return;
      const elapsed = now - start;
      ctx.clearRect(0, 0, SIZE, SIZE);

      const inkRgb = isNight ? "232, 230, 220" : "34, 36, 31";
      const accentRgb = isNight ? "236, 152, 118" : "153, 59, 32";

      const focusNode = hoveredRef.current ? NODE_BY_ID.get(hoveredRef.current) : null;
      const hasAttract = Boolean(focusNode || pointerRef.current.active);
      const ax = focusNode ? focusNode.x : pointerRef.current.x;
      const ay = focusNode ? focusNode.y : pointerRef.current.y;

      // Subtle architectural micro-grid at the center kernel.
      ctx.save();
      ctx.strokeStyle = `rgba(${inkRgb}, ${isNight ? 0.085 : 0.075})`;
      ctx.lineWidth = 0.75;
      const cell = 11;
      for (let g = -3; g <= 3; g++) {
        const offset = g * cell;
        const span = 3 * cell;
        ctx.beginPath();
        ctx.moveTo(CX + offset, CY - span);
        ctx.lineTo(CX + offset, CY + span);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(CX - span, CY + offset);
        ctx.lineTo(CX + span, CY + offset);
        ctx.stroke();
      }
      ctx.restore();

      // Slow interoceptive pulse wave radiating quietly from the center kernel.
      if (!reducedMotion) {
        const cycle = (elapsed % 8600) / 8600;
        const pulseR = 30 + cycle * 234;
        const pulseAlpha = Math.sin(cycle * Math.PI) * (isNight ? 0.14 : 0.11);
        ctx.beginPath();
        ctx.arc(CX, CY, pulseR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${pulseAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Calm, slow-drifting ink motes that gently sense pointer / focused node.
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const a = reducedMotion ? m.angle : m.angle + elapsed * m.speed;
        const rMod = reducedMotion
          ? m.r
          : m.r + Math.sin(elapsed * 0.00052 + m.phase) * m.drift;
        let x = CX + Math.cos(a) * rMod;
        let y = CY + Math.sin(a) * rMod;
        let nearFactor = 0;

        if (hasAttract) {
          const dx = ax - x;
          const dy = ay - y;
          const d = Math.hypot(dx, dy);
          if (d > 8 && d < 128) {
            nearFactor = (1 - d / 128) ** 2;
            x += (dx / d) * nearFactor * 14;
            y += (dy / d) * nearFactor * 14;
          }
        }

        const tx = -Math.sin(a) * (3 + m.size * 1.45);
        const ty = Math.cos(a) * (3 + m.size * 1.45);
        const useAccent = nearFactor > 0.34;
        const alpha = Math.min(0.84, m.alpha + nearFactor * 0.42);
        ctx.strokeStyle = `rgba(${useAccent ? accentRgb : inkRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = m.size * 0.72;
        ctx.beginPath();
        ctx.moveTo(x - tx * 0.5, y - ty * 0.5);
        ctx.lineTo(x + tx * 0.5, y + ty * 0.5);
        ctx.stroke();
      }

      // Three quietly orbiting autonomous "author" satellites around ShengSheng (node 13).
      const ss = NODE_BY_ID.get("a1")!;
      const satAngles = [0.2, 2.35, 4.45];
      satAngles.forEach((base, idx) => {
        const theta = reducedMotion ? base : base + elapsed * (0.00036 + idx * 0.00011);
        const sr = 22 + idx * 6.5;
        const sx = ss.x + Math.cos(theta) * sr;
        const sy = ss.y + Math.sin(theta) * sr;

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(${accentRgb}, ${isNight ? 0.25 : 0.2})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();

        ctx.fillStyle = `rgba(${accentRgb}, ${isNight ? 0.8 : 0.74})`;
        ctx.fillRect(sx - 1.7, sy - 1.7, 3.4, 3.4);
      });

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    }

    draw(start);
    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
    };
  }, []);

  function updatePointer(clientX: number, clientY: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current = {
      x: ((clientX - rect.left) / rect.width) * SIZE,
      y: ((clientY - rect.top) / rect.height) * SIZE,
      active: true,
    };
  }

  return (
    <div className="cp-field">
      <div
        ref={stageRef}
        className="cp-field-stage"
        onPointerMove={(event) => updatePointer(event.clientX, event.clientY)}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          setHoveredId(null);
        }}
      >
        <canvas ref={canvasRef} className="cp-field-canvas" aria-hidden="true" />
        <svg
          className="cp-field-svg"
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={zh ? "十三个项目的发育图谱" : "Developmental map of thirteen works"}
        >
          <defs>
            {SHELL_LABEL_SPEC.map((spec, chapterIdx) => (
              <path
                key={spec.r}
                id={`cp-shell-arc-${chapterIdx}`}
                d={arcPath(spec.r, spec.center, 72)}
              />
            ))}
          </defs>

          {/* Subtle architectural crosshairs */}
          <line className="cp-field-axis" x1={CX - 270} y1={CY} x2={CX + 270} y2={CY} />
          <line className="cp-field-axis" x1={CX} y1={CY - 270} x2={CX} y2={CY + 270} />

          {/* Four concentric developmental shells */}
          {SHELL_RADII.map((r, chapterIdx) => {
            const isHighlighted = activeNode.chapter === chapterIdx;
            return (
              <g key={r} className={isHighlighted ? "cp-shell is-active" : "cp-shell"}>
                <circle cx={CX} cy={CY} r={r} />
                <text>
                  <textPath
                    href={`#cp-shell-arc-${chapterIdx}`}
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    {FEATURE.chapters[chapterIdx].short[lang]}
                  </textPath>
                </text>
              </g>
            );
          })}

          {/* Center Conway glider seed */}
          <g className="cp-field-seed" aria-hidden="true">
            {GLIDER_CELLS.map(([gx, gy], idx) => (
              <rect
                key={`${gx},${gy}`}
                className={idx === 0 ? "is-vermilion" : undefined}
                x={CX + gx * 8 - 3}
                y={CY + gy * 8 - 3}
                width="6"
                height="6"
                rx="0.8"
              />
            ))}
          </g>

          {/* Causal trajectories */}
          <g className="cp-field-edges" aria-hidden="true">
            {edgeGeometry.map((edge) => {
              const isRelated = edge.from === activeId || edge.to === activeId;
              return (
                <path
                  key={edge.key}
                  d={edge.d}
                  className={
                    isRelated
                      ? "cp-edge is-active"
                      : edge.isSpine
                        ? "cp-edge is-spine"
                        : "cp-edge"
                  }
                />
              );
            })}
          </g>

          {/* 13 interactive project nodes */}
          <g className="cp-field-nodes">
            {PLACED_NODES.map((node) => {
              const work = works[node.index];
              const isShengSheng = node.id === "a1";
              const isActive = node.id === activeId;
              const isConnected = connectedIds.has(node.id);
              const num = String(node.index + 1).padStart(2, "0");

              const outwardX = Math.cos(node.angleRad);
              const outwardY = Math.sin(node.angleRad);
              const useVertical = Math.abs(outwardX) < 0.25 || node.id === "e2";
              const labelX = useVertical ? 0 : outwardX > 0 ? 13 : -13;
              const labelY = node.id === "e2" ? -14 : useVertical ? (outwardY > 0 ? 16 : -14) : 0;
              const anchor = useVertical ? "middle" : outwardX > 0 ? "start" : "end";

              return (
                <g
                  key={node.id}
                  className={[
                    "cp-node",
                    isShengSheng && "is-core",
                    isActive && "is-active",
                    !isConnected && hoveredId && "is-dim",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  transform={`translate(${node.x.toFixed(1)}, ${node.y.toFixed(1)})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${num} ${work.title[lang]} — ${work.story[0].lead[lang]}`}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => onJumpToWork(node.index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onJumpToWork(node.index);
                    }
                  }}
                >
                  <circle className="cp-node-hit" r="18" />
                  {(isShengSheng || isActive) && (
                    <circle className="cp-node-halo" r={isShengSheng ? 13.5 : 10} />
                  )}
                  <rect
                    className="cp-node-mark"
                    x={isShengSheng ? -4.5 : -3.4}
                    y={isShengSheng ? -4.5 : -3.4}
                    width={isShengSheng ? 9 : 6.8}
                    height={isShengSheng ? 9 : 6.8}
                    rx="1"
                  />
                  <text
                    className="cp-node-label"
                    x={labelX}
                    y={labelY}
                    textAnchor={anchor}
                    dominantBaseline="central"
                  >
                    {work.title[lang]}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <button
        type="button"
        className="cp-field-readout"
        onClick={() => onJumpToWork(activeNode.index)}
      >
        <span className="cp-field-meta">
          {String(activeNode.index + 1).padStart(2, "0")} / {works.length} · {activeWork.period[lang]}
        </span>
        <strong>{activeWork.title[lang]}</strong>
        <span className="cp-field-lead">{activeWork.story[0].lead[lang]}</span>
        <span className="cp-field-go" aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
