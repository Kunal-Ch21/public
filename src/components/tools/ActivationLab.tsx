import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";

const fns = {
  Sigmoid: (x: number) => 1 / (1 + Math.exp(-x)),
  Tanh: (x: number) => Math.tanh(x),
  ReLU: (x: number) => Math.max(0, x),
  "Leaky ReLU": (x: number) => (x > 0 ? x : 0.1 * x),
  Swish: (x: number) => x / (1 + Math.exp(-x)),
} as const;
type Name = keyof typeof fns;

const W = 360, H = 210, XR = 6, YMIN = -1.5, YMAX = 3;
const sx = (x: number) => ((x + XR) / (2 * XR)) * W;
const sy = (y: number) => H - ((Math.min(Math.max(y, YMIN), YMAX) - YMIN) / (YMAX - YMIN)) * H;

export default function ActivationLab() {
  const [name, setName] = useState<Name>("Sigmoid");
  const [x, setX] = useState(1.2);
  const f = fns[name];

  const d = useMemo(
    () => Array.from({ length: 121 }, (_, i) => { const px = -XR + (i / 120) * 2 * XR; return `${i ? "L" : "M"}${sx(px).toFixed(1)},${sy(f(px)).toFixed(1)}`; }).join(" "),
    [f],
  );
  const y = f(x);
  const grad = (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(fns) as Name[]).map((n) => (
          <button
            key={n}
            onClick={() => setName(n)}
            className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${n === name ? "text-[#08080e]" : "bg-white/5 text-muted hover:text-white"}`}
          >
            {n === name && <motion.span layoutId="act-pill" className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet to-rose" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{n}</span>
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          <line x1={0} x2={W} y1={sy(0)} y2={sy(0)} stroke="rgba(255,255,255,0.2)" />
          <line x1={sx(0)} x2={sx(0)} y1={0} y2={H} stroke="rgba(255,255,255,0.2)" />
          <line x1={sx(x)} x2={sx(x)} y1={sy(y)} y2={sy(0)} stroke="#4de8ff" strokeDasharray="3 4" strokeOpacity="0.6" style={{ animation: "dash 1s linear infinite" }} />
          <motion.path
            d={d}
            animate={{ d }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            fill="none" stroke="#b27aff" strokeWidth="3" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #b27aff)" }}
          />
          <circle cx={sx(x)} cy={sy(y)} r="11" fill="#ff536f" opacity="0.25" />
          <circle cx={sx(x)} cy={sy(y)} r="5" fill="#fff" stroke="#ff536f" strokeWidth="2.5" />
        </svg>
        <div className="pointer-events-none absolute right-3 top-2 font-mono text-[10px] text-muted">x ∈ [−6, 6]</div>
      </div>
      <div>
        <div className="mb-2 flex justify-between font-mono text-xs">
          <span className="text-muted">input x = <b className="text-white">{x.toFixed(2)}</b></span>
          <span>f(x) = <b className="text-rose">{y.toFixed(3)}</b> · f′(x) = <b className="text-neon">{grad.toFixed(3)}</b></span>
        </div>
        <input type="range" min={-6} max={6} step={0.05} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Input x" style={{ "--p": `${((x + 6) / 12) * 100}%` } as CSSProperties} />
      </div>
    </div>
  );
}
