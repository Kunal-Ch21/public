import { useEffect, useRef } from "react";

interface N { x: number; y: number; l: number; act: number; bx: number; by: number; ph: number }
interface Sig { a: number; b: number; t: number; sp: number; hue: number }

/** Animated feed-forward neural network: signals travel layer to layer and light up neurons. Reacts to the mouse. */
export default function NeuralCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true, last = 0, spawnT = 0;
    const mouse = { x: -999, y: -999 };
    let nodes: N[] = [];
    let edges: [number, number][] = [];
    let layerIdx: number[][] = [];
    const sigs: Sig[] = [];

    const build = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 700;
      const sizes = small ? [3, 5, 5, 4, 2] : [4, 7, 8, 7, 3];
      nodes = []; edges = []; layerIdx = [];
      sizes.forEach((n, l) => {
        const arr: number[] = [];
        for (let i = 0; i < n; i++) {
          const x = w * (0.04 + 0.92 * (l / (sizes.length - 1)));
          const y = h * (0.12 + 0.76 * ((i + 0.5) / n));
          nodes.push({ x, y, bx: x, by: y, l, act: 0, ph: Math.random() * 6.28 });
          arr.push(nodes.length - 1);
        }
        layerIdx.push(arr);
      });
      for (let l = 0; l < layerIdx.length - 1; l++)
        for (const a of layerIdx[l]) for (const b of layerIdx[l + 1]) edges.push([a, b]);
    };

    const spawn = (from?: number) => {
      if (sigs.length > 90) return;
      let a = from;
      if (a === undefined) a = layerIdx[0][Math.floor(Math.random() * layerIdx[0].length)];
      const nl = nodes[a].l + 1;
      if (nl >= layerIdx.length) return;
      const targets = layerIdx[nl];
      const count = from === undefined ? 3 : 1 + Math.floor(Math.random() * 2);
      for (let k = 0; k < count; k++) {
        const b = targets[Math.floor(Math.random() * targets.length)];
        sigs.push({ a, b, t: 0, sp: 0.45 + Math.random() * 0.5, hue: Math.random() });
      }
    };

    const mix = (c: number) => (c < 0.5 ? "178,122,255" : c < 0.8 ? "255,83,111" : "77,232,255");

    const frame = (ts: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min((ts - last) / 1000 || 0.016, 0.05);
      last = ts;
      ctx.clearRect(0, 0, w, h);
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = 0.35; }

      // drift
      for (const n of nodes) {
        n.ph += dt * 0.6;
        n.x = n.bx + Math.cos(n.ph) * 6;
        n.y = n.by + Math.sin(n.ph * 1.3) * 8;
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 150) { n.act = Math.max(n.act, (1 - d / 150) * 0.9); const f = (1 - d / 150) * 14; n.x += (dx / d) * f; n.y += (dy / d) * f; }
        n.act = Math.max(0, n.act - dt * 0.9);
      }
      // edges
      for (const [a, b] of edges) {
        const A = nodes[a], B = nodes[b];
        const glow = (A.act + B.act) * 0.5;
        ctx.strokeStyle = `rgba(178,122,255,${0.06 + glow * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      }
      // signals
      for (let i = sigs.length - 1; i >= 0; i--) {
        const s = sigs[i];
        s.t += dt * s.sp;
        const A = nodes[s.a], B = nodes[s.b];
        const x = A.x + (B.x - A.x) * s.t, y = A.y + (B.y - A.y) * s.t;
        const c = mix(s.hue);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
        g.addColorStop(0, `rgba(${c},0.95)`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.28); ctx.fill();
        // trail
        const tx = A.x + (B.x - A.x) * Math.max(0, s.t - 0.12), ty = A.y + (B.y - A.y) * Math.max(0, s.t - 0.12);
        ctx.strokeStyle = `rgba(${c},0.55)`; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        if (s.t >= 1) {
          B.act = 1;
          sigs.splice(i, 1);
          if (Math.random() < 0.9) spawn(s.b);
        }
      }
      // nodes
      for (const n of nodes) {
        const r = 3 + n.act * 5;
        if (n.act > 0.05) {
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
          g.addColorStop(0, `rgba(255,83,111,${n.act * 0.55})`); g.addColorStop(1, "rgba(255,83,111,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, r * 4, 0, 6.28); ctx.fill();
        }
        ctx.fillStyle = n.act > 0.2 ? `rgba(255,${180 - n.act * 90},${200 - n.act * 80},1)` : "rgba(200,170,255,0.75)";
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.28); ctx.fill();
        ctx.strokeStyle = "rgba(178,122,255,0.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(n.x, n.y, r + 4, 0, 6.28); ctx.stroke();
      }
    };

    build();
    let rt: number;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(build, 150); };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);
    if (reduce) { for (let i = 0; i < 6; i++) spawn(); frame(0); cancelAnimationFrame(raf); }
    else raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(rt); io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
