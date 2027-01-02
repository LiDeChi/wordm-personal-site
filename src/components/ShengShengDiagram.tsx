import { useEffect, useRef, useState } from "react";
import type { Lang } from "../i18n/lang";

interface ShengShengDiagramProps {
  lang: Lang;
  onInspectShengSheng: () => void;
}

type LayerId = "mind" | "heuristic" | "surface" | "pipeline" | "world";

interface LayerSpec {
  id: LayerId;
  x: number;
  y: number;
  w: number;
  h: number;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  sub: Record<Lang, string>;
  sub2?: Record<Lang, string>;
  note: Record<Lang, string>;
}

const W = 640;
const H = 560;

const LAYERS: readonly LayerSpec[] = [
  {
    id: "mind",
    x: 96,
    y: 20,
    w: 448,
    h: 96,
    tag: { zh: "01 · 核心控制", en: "01 · CONTROL" },
    title: { zh: "总心智 · Master Mind", en: "Master Mind (LLM)" },
    sub: {
      zh: "操作自身上下文的组装逻辑，而不只是往里填内容",
      en: "Rewrites how its own context is assembled—not just what fills it",
    },
    note: {
      zh: "一个能改写自身上下文组装方式的大语言模型，作为总心智掌控全局；系统内的信号总能以某种方式触达它。",
      en: "An LLM governing the whole system by rewriting how its own context is assembled, while internal signals always remain reachable.",
    },
  },
  {
    id: "heuristic",
    x: 96,
    y: 168,
    w: 448,
    h: 88,
    tag: { zh: "02 · 轨迹演化", en: "02 · EVOLVED RULES" },
    title: { zh: "启发式规则层 · Heuristic Learning", en: "Heuristic Learning Layer" },
    sub: {
      zh: "从历史轨迹调试演化 · 协调信号路由、日常运转与快模型",
      en: "Tuned from past trajectories · routes signals & steers fast LLMs",
    },
    note: {
      zh: "受翁家翌（Jiayi Weng）Heuristic Learning 启发：把历史轨迹调试成支撑系统运作的规则部件，并接受总心智改写与直控。",
      en: "Inspired by Jiayi Weng’s Heuristic Learning: tunes past trajectories into live operating rules that coordinate fast models under the master mind.",
    },
  },
  {
    id: "surface",
    x: 24,
    y: 310,
    w: 280,
    h: 102,
    tag: { zh: "03A · 信号端之一与对话", en: "03A · SIGNAL SURFACE & CHAT" },
    title: { zh: "Freestyle · 快模型", en: "Freestyle & Fast LLM" },
    sub: {
      zh: "编排 UI 聚焦注意力 · 流畅实时对话",
      en: "Focus UI orchestration · fast dialogue",
    },
    sub2: {
      zh: "从系统自身经历重建组件含义",
      en: "Reconstructs meaning from lived runs",
    },
    note: {
      zh: "Freestyle 是总心智的信号端之一（与联网、硬件并列），编排 UI 聚焦注意力；快而文笔好的模型负责即时交流。像船一样的 UI 组件代表什么，来自系统运作的真实经历，而非训练数据。",
      en: "Freestyle is one signal surface of the mind (alongside web and hardware), arranging UI for focus alongside a fast, eloquent dialogue model. What a boat-like widget means is rebuilt from lived runs, not pretraining.",
    },
  },
  {
    id: "pipeline",
    x: 336,
    y: 310,
    w: 280,
    h: 102,
    tag: { zh: "03B · 创作管线", en: "03B · CREATION" },
    title: { zh: "设计投影 × 开放实现", en: "Design × Implementation" },
    sub: {
      zh: "设计：投射作者在自造环境中创作",
      en: "Design: projected authors in own worlds",
    },
    sub2: {
      zh: "实现：Godot · Three.js · 联网更新",
      en: "Build: Godot · Three.js · live web",
    },
    note: {
      zh: "设计端由总心智创建投影作为作者，在自造环境中感知创作；实现端调用 Godot、Three.js 等外部管线，并随时联网更新。",
      en: "Design projects autonomous authors to perceive and create inside agent-crafted worlds; implementation calls Godot or Three.js and learns live from the web.",
    },
  },
  {
    id: "world",
    x: 96,
    y: 464,
    w: 448,
    h: 82,
    tag: { zh: "04 · 共生闭环", en: "04 · SYMBIOSIS" },
    title: { zh: "人与现实世界", en: "Human & Real World" },
    sub: {
      zh: "体验作品背后的世界投影 · 双向交互 · 联网与硬件感知",
      en: "Experiencing projected worlds · interaction · web & hardware",
    },
    note: {
      zh: "它联网、使用硬件，是世界的一分子。用户体验作品即体验它对真实世界认知的投影；每一次交互又回流为它真实的经历。",
      en: "Connected to hardware and the web, it belongs to the world. Experiencing a work means entering a projection of its cognition—and each interaction becomes lived experience.",
    },
  },
];

interface SignalRoute {
  id: string;
  from: LayerId;
  to: LayerId;
  points: readonly [number, number][];
  label: Record<Lang, string>;
  labelPos: [number, number];
  anchor: "start" | "middle" | "end";
  accent?: boolean;
}

const ROUTES: readonly SignalRoute[] = [
  {
    id: "h-to-m",
    from: "heuristic",
    to: "mind",
    points: [
      [184, 168],
      [184, 116],
    ],
    label: { zh: "信号总可达", en: "Signals reach" },
    labelPos: [174, 142],
    anchor: "end",
  },
  {
    id: "m-to-h",
    from: "mind",
    to: "heuristic",
    points: [
      [456, 116],
      [456, 168],
    ],
    label: { zh: "改写组装 · 调优规则", en: "Rewrites & steers" },
    labelPos: [466, 142],
    anchor: "start",
    accent: true,
  },
  {
    id: "s-to-h",
    from: "surface",
    to: "heuristic",
    points: [
      [164, 310],
      [164, 256],
    ],
    label: { zh: "重建语义", en: "Meaning" },
    labelPos: [154, 283],
    anchor: "end",
  },
  {
    id: "h-to-s",
    from: "heuristic",
    to: "surface",
    points: [
      [234, 256],
      [234, 310],
    ],
    label: { zh: "规则与直控", en: "Steers UI" },
    labelPos: [244, 283],
    anchor: "start",
  },
  {
    id: "h-to-p",
    from: "heuristic",
    to: "pipeline",
    points: [
      [456, 256],
      [456, 310],
    ],
    label: { zh: "世界认知 · 驱动创作", en: "Drives creation" },
    labelPos: [466, 283],
    anchor: "start",
    accent: true,
  },
  {
    id: "w-to-s",
    from: "world",
    to: "surface",
    points: [
      [164, 464],
      [164, 412],
    ],
    label: { zh: "交互成为经历", en: "Lived interaction" },
    labelPos: [154, 439],
    anchor: "end",
  },
  {
    id: "p-to-w",
    from: "pipeline",
    to: "world",
    points: [
      [456, 412],
      [456, 464],
    ],
    label: { zh: "作品即世界投影", en: "World projection" },
    labelPos: [466, 439],
    anchor: "start",
    accent: true,
  },
];

function polylinePath(points: readonly [number, number][]): string {
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
}

function samplePolyline(points: readonly [number, number][], t: number): [number, number] {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const d = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
    segs.push(d);
    total += d;
  }
  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) {
      const ratio = segs[i] > 0 ? target / segs[i] : 0;
      return [
        points[i][0] + (points[i + 1][0] - points[i][0]) * ratio,
        points[i][1] + (points[i + 1][1] - points[i][1]) * ratio,
      ];
    }
    target -= segs[i];
  }
  return points[points.length - 1];
}

function arrowHeadPoints(points: readonly [number, number][]): string {
  const [x1, y1] = points[points.length - 2];
  const [x2, y2] = points[points.length - 1];
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 6.5;
  const spread = 0.52;
  const lx = x2 - len * Math.cos(angle - spread);
  const ly = y2 - len * Math.sin(angle - spread);
  const rx = x2 - len * Math.cos(angle + spread);
  const ry = y2 - len * Math.sin(angle + spread);
  return `${lx.toFixed(1)},${ly.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`;
}

// Quiet ambient ink ticks scattered lightly in the margins.
interface AmbientTick {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

function createAmbientTicks(): AmbientTick[] {
  let seed = 202701;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const ticks: AmbientTick[] = [];
  for (let i = 0; i < 42; i++) {
    ticks.push({
      x: 16 + rand() * (W - 32),
      y: 16 + rand() * (H - 32),
      vx: (rand() - 0.5) * 0.012,
      vy: -0.008 - rand() * 0.012,
      len: 3 + rand() * 4.5,
      alpha: 0.07 + rand() * 0.13,
    });
  }
  return ticks;
}

export function ShengShengDiagram({ lang, onInspectShengSheng }: ShengShengDiagramProps) {
  const zh = lang === "zh";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedId, setSelectedId] = useState<LayerId>("mind");
  const [hoveredId, setHoveredId] = useState<LayerId | null>(null);
  const activeId: LayerId = hoveredId ?? selectedId;
  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  const activeRef = useRef<LayerId>(activeId);
  useEffect(() => {
    activeRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ticks = createAmbientTicks();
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
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    const start = performance.now();

    function draw(now: number) {
      if (!ctx) return;
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);

      const inkRgb = isNight ? "234, 232, 222" : "36, 37, 32";
      const accentRgb = isNight ? "236, 152, 118" : "153, 59, 32";
      const focus = activeRef.current;

      // Subtle rising ambient ticks — quiet atmospheric life without distracting from text.
      ctx.lineWidth = 0.8;
      for (let i = 0; i < ticks.length; i++) {
        const tk = ticks[i];
        const x = reducedMotion ? tk.x : ((tk.x + elapsed * tk.vx) % W + W) % W;
        const y = reducedMotion ? tk.y : ((tk.y + elapsed * tk.vy) % H + H) % H;
        ctx.strokeStyle = `rgba(${inkRgb}, ${tk.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - tk.len);
        ctx.stroke();
      }

      // Luminous signal packets gliding steadily along the architectural closed loop.
      if (!reducedMotion) {
        ROUTES.forEach((route, idx) => {
          const isHot = route.from === focus || route.to === focus;
          const period = isHot ? 2600 : 4200;
          const count = isHot ? 2 : 1;
          for (let k = 0; k < count; k++) {
            const t = ((elapsed + idx * 530 + k * (period / count)) % period) / period;
            const [px, py] = samplePolyline(route.points, t);
            const fade = Math.sin(t * Math.PI);
            const useAccent = isHot || Boolean(route.accent);
            const r = isHot ? 3.1 : 2.3;

            // Soft halo
            ctx.beginPath();
            ctx.arc(px, py, r * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${useAccent ? accentRgb : inkRgb}, ${(fade * (isHot ? 0.24 : 0.12)).toFixed(3)})`;
            ctx.fill();

            // Crisp core pulse
            ctx.beginPath();
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${useAccent ? accentRgb : inkRgb}, ${(fade * (isHot ? 0.92 : 0.56)).toFixed(3)})`;
            ctx.fill();
          }
        });
      }

      // Inside Master Mind (top-right corner, clear of subtitle): self-assembling context bars.
      const bx = 468;
      const by = 32;
      const barLengths = [48, 30, 42, 24];
      const phase = reducedMotion ? 0 : (elapsed % 7200) / 7200;
      const activeBar = Math.floor(phase * 4);
      barLengths.forEach((baseLen, idx) => {
        const isPicked = idx === activeBar;
        const wobble = reducedMotion ? 0 : Math.sin(elapsed * 0.0014 + idx * 1.6) * 6;
        const len = Math.max(14, Math.min(56, baseLen + wobble));
        const y = by + idx * 8.5;
        ctx.fillStyle = isPicked
          ? `rgba(${accentRgb}, ${isNight ? 0.88 : 0.82})`
          : `rgba(${inkRgb}, ${isNight ? 0.24 : 0.18})`;
        ctx.fillRect(bx, y, len, 3.6);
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

  return (
    <div className="cp-arch">
      <div className="cp-arch-stage">
        <canvas ref={canvasRef} className="cp-arch-canvas" aria-hidden="true" />
        <svg
          className="cp-arch-svg"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={zh ? "生生系统核心运作图" : "ShengSheng core architecture loop"}
        >
          {/* Signal paths */}
          <g className="cp-arch-routes" aria-hidden="true">
            {ROUTES.map((route) => {
              const isHot = route.from === activeId || route.to === activeId;
              return (
                <g key={route.id} className={isHot ? "cp-route is-active" : "cp-route"}>
                  <path d={polylinePath(route.points)} />
                  <polyline className="cp-route-arrow" points={arrowHeadPoints(route.points)} />
                  <text
                    x={route.labelPos[0]}
                    y={route.labelPos[1]}
                    textAnchor={route.anchor}
                    dominantBaseline="central"
                  >
                    {route.label[lang]}
                  </text>
                </g>
              );
            })}
          </g>

          {/* 5 interactive architectural layers */}
          <g className="cp-arch-layers">
            {LAYERS.map((layer) => {
              const isActive = layer.id === activeId;
              const isMind = layer.id === "mind";
              const isSplit = layer.id === "surface" || layer.id === "pipeline";
              const padX = isSplit ? 16 : 20;
              return (
                <g
                  key={layer.id}
                  className={[
                    "cp-layer",
                    isMind && "is-mind",
                    isActive && "is-active",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`${layer.title[lang]}: ${layer.sub[lang]}`}
                  onMouseEnter={() => setHoveredId(layer.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(layer.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setSelectedId(layer.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(layer.id);
                    }
                  }}
                >
                  <rect
                    className="cp-layer-bg"
                    x={layer.x}
                    y={layer.y}
                    width={layer.w}
                    height={layer.h}
                    rx="3"
                  />
                  {/* Subtle architectural corner ticks */}
                  <path
                    className="cp-layer-tick"
                    d={`M ${layer.x} ${layer.y + 8} V ${layer.y} H ${layer.x + 8} M ${layer.x + layer.w - 8} ${layer.y} H ${layer.x + layer.w} V ${layer.y + 8}`}
                  />
                  <text className="cp-layer-tag" x={layer.x + padX} y={layer.y + 21}>
                    {layer.tag[lang]}
                  </text>
                  <text className="cp-layer-title" x={layer.x + padX} y={layer.y + 46}>
                    {layer.title[lang]}
                  </text>
                  <text className="cp-layer-sub" x={layer.x + padX} y={layer.y + 68}>
                    {layer.sub[lang]}
                  </text>
                  {layer.sub2 && (
                    <text className="cp-layer-sub is-muted" x={layer.x + padX} y={layer.y + 87}>
                      {layer.sub2[lang]}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="cp-arch-readout">
        <p>
          <strong>{activeLayer.title[lang]}</strong>
          {activeLayer.note[lang]}
        </p>
        <button type="button" onClick={onInspectShengSheng}>
          {zh ? "读生生完整架构 ↗" : "Full architecture ↗"}
        </button>
      </div>
    </div>
  );
}
