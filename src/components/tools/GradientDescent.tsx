import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";

const f = (x: number) => x ** 4 / 4 - x ** 2 + 0.3 * x;
const df = (x: number) => x ** 3 - 2 * x + 0.3;
const W = 360, H = 210, XR = 2.4, YMIN = -1.9, YMAX = 3.5;
const sx = (x: number) => ((x + XR) / (2 * XR)) * W;
const sy = (y: number) => H - ((Math.min(Math.max(y, YMIN), YMAX) - YMIN) / (YMAX - YMIN)) * H;
const clampX = (x: number) => Math.max(-XR, Math.min(XR, x));

export default function GradientDescent() {
  const [start, setStart] = useState(2);
  const [hist, setHist] = useState<number[]>([2]);
  const [lr, setLr] = useState(0.15);
  const [running, setRunning] = useState(false);
  const lrRef = useRef(lr);
  lrRef.current = lr;
  const svg = useRef<SVGSVGElement>(null);

  const x = hist[hist.length - 1];
  const converged = Math.abs(df(x)) < 0.004;

  const step = () => setHist((h) => (h.length > 120 ? h : [...h, clampX(h[h.length - 1] - lrRef.current * df(h[h.length - 1]))]));
  const reset = (s = start) => { setRunning(false); setHist([s]); };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(step, 320);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => { if (running && (converged || hist.length > 120)) setRunning(false); }, [running, converged, hist.length]);

  const curve = useMemo(
    () => Array.from({ length: 121 }, (_, i) => { const px = -XR + (i / 120) * 2 * XR; return `${i ? "L" : "M"}${sx(px).toFixed(1)},${sy(f(px)).toFixed(1)}`; }).join(" "),
    [],
  );
  const trail = hist.map((h) => `${sx(h).toFixed(1)},${sy(f(h)).toFixed(1)}`).join(" ");

  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const px = clampX(((e.clientX - r.left) / r.width) * 2 * XR - XR);
    setStart(px);
    reset(px);
  };
  const diverging = lr > 0.85;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="w-full cursor-crosshair touch-none" onPointerDown={pick}>
          <defs>
            <linearGradient id="gdFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b27aff" stopOpacity="0.25" /><stop offset="1" stopColor="#b27aff" stopOpacity="0" /></linearGradient>
          </defs>
          <path d={`${curve} L${W},${H} L0,${H} Z`} fill="url(#gdFill)" />
          <path d={curve} fill="none" stroke="#b27aff" strokeWidth="3" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #b27aff)" }} />
          {hist.length > 1 && <polyline points={trail} fill="none" stroke="#4de8ff" strokeWidth="1.5" strokeDasharray="3 3" />}
          {hist.slice(0, -1).map((h, i) => <circle key={i} cx={sx(h)} cy={sy(f(h))} r="2.5" fill="#4de8ff" opacity={0.3 + (i / hist.length) * 0.5} />)}
          <motion.g animate={{ x: sx(x), y: sy(f(x)) }} transition={{ type: "spring", stiffness: 140, damping: 16 }}>
            <circle r="13" fill="#ff536f" opacity="0.25" style={{ animation: "coreBeat 1.2s infinite" }} />
            <circle r="6" fill="#fff" stroke="#ff536f" strokeWidth="3" />
          </motion.g>
        </svg>
        <div className="pointer-events-none absolute left-3 top-2 font-mono text-[10px] text-muted">click the curve to set a start point</div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        {[["x", x.toFixed(3)], ["loss", f(x).toFixed(3)], ["steps", String(hist.length - 1)]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/[0.04] py-2"><div className="text-[9px] uppercase tracking-widest text-muted">{k}</div><b>{v}</b></div>
        ))}
      </div>

      <div>
        <div className="mb-2 flex justify-between font-mono text-xs">
          <span className="text-muted">learning rate α = <b className="text-white">{lr.toFixed(2)}</b></span>
          <span className={diverging ? "text-rose" : converged ? "text-mint" : "text-muted"}>{diverging ? "⚠ may overshoot" : converged ? "✔ converged" : running ? "descending…" : "ready"}</span>
        </div>
        <input type="range" min={0.02} max={1.2} step={0.01} value={lr} onChange={(e) => setLr(Number(e.target.value))} aria-label="Learning rate" style={{ "--p": `${((lr - 0.02) / 1.18) * 100}%` } as CSSProperties} />
      </div>

      <div className="flex gap-2">
        <button onClick={() => setRunning((r) => !r)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-rose px-4 py-2.5 text-sm font-semibold text-[#08080e] transition-all hover:shadow-[0_10px_40px_-8px_rgba(178,122,255,0.8)]">
          {running ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Run</>}
        </button>
        <button onClick={step} aria-label="Single step" className="grid w-11 place-items-center rounded-xl border border-white/15 hover:bg-white/10"><StepForward size={16} /></button>
        <button onClick={() => reset()} aria-label="Reset" className="grid w-11 place-items-center rounded-xl border border-white/15 hover:bg-white/10"><RotateCcw size={16} /></button>
      </div>
    </div>
  );
}
