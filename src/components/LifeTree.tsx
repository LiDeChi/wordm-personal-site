import { useEffect, useRef } from "react";

// The site mark's square cells gather at the tips of a branching ink drawing.
export function LifeTree() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const pen = el.getContext("2d");
    if (!pen) return;
    const ctx = pen;
    let seed = 131;
    function random() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 720, 600);
    ctx.translate(42, 0);
    ctx.scale(.84, 1);
    ctx.lineCap = "round";
    function branch(x: number, y: number, angle: number, length: number, width: number, depth: number, root = false) {
      for (let i = 0; i < 5; i++) {
        const bend = (random() - .5) * .42;
        const dx = Math.sin(angle + bend) * length / 5;
        const dy = -Math.cos(angle + bend) * length / 5 * (root ? .47 : .84);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx, y + dy);
        ctx.lineWidth = width * (1 - i * .075);
        ctx.strokeStyle = `rgba(28,32,28,${.32 + random() * .57})`;
        ctx.stroke();
        x += dx;
        y += dy;
      }
      if (!depth) {
        if (root) return;
        for (let j = 0; j < 14; j++) {
          const size = .65 + random() ** 3 * 3.6;
          ctx.fillStyle = `rgba(27,35,30,${.12 + random() * .65})`;
          ctx.fillRect(x + (random() - .5) * 33, y + (random() - .5) * 21, size, size);
        }
        return;
      }
      for (const side of [-1, 1]) {
        const turn = side * (.12 + random() * .61);
        branch(x, y, angle * (root ? 1 : .80) + turn, length * (.63 + random() * .29),
          Math.max(.46, width * .66), depth - 1, root);
      }
    }
    for (let i = 0; i < 11; i++) {
      branch(353 + random() * 22, 472, Math.PI + (random() - .5) * 3, 36 + random() * 27, 2 + random() * 3, 5, true);
    }
    for (const angle of [-1.18, -.85, -.48, -.2, .06, .38, .73, 1.12]) {
      ctx.beginPath();
      ctx.moveTo(364 + angle * 8, 478);
      ctx.quadraticCurveTo(379 + angle * 5, 446, 365 + angle * 17, 412);
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#292d28";
      ctx.stroke();
      branch(365 + angle * 17, 412, angle, 76 + random() * 22, 5, 7);
    }
  }, []);
  return (
    <div className="cp-tree" aria-hidden="true">
      <canvas ref={canvas} width="1440" height="1200" />
      <svg viewBox="0 0 720 600">
        {[[213,248],[508,192],[423,307],[287,177],[578,291],[345,129],[163,305],[460,226],[246,353],[381,244],[127,248],[529,363],[338,322]].map(([x,y],i) => (
          <rect key={x} x={x} y={y} width="7" height="7" style={{animationDelay: `-${i * 1.7}s`}} />
        ))}
      </svg>
    </div>
  );
}
