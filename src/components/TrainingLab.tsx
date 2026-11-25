import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";

const EPOCHS = 40;
const loss = (e: number) => 0.06 + 1.7 * Math.exp(-e / 8) + Math.sin(e * 2.3) * 0.035 * Math.exp(-e / 25);
const acc = (e: number) => 0.975 - 0.6 * Math.exp(-e / 9) + Math.cos(e * 1.7) * 0.008;

/** A simulated training run: the loss curve draws itself, accuracy climbs. Purely visual. */
export default function TrainingLab() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setEpoch((e) => (e >= EPOCHS + 6 ? 0 : e + 1)), 280);
    return () => clearInterval(id);
  }, [inView]);

  const e = Math.min(epoch, EPOCHS);
  const W = 520, H = 190, P = 14;
  const pts = useMemo(() => Array.from({ length: EPOCHS + 1 }, (_, i) => [P + (i / EPOCHS) * (W - 2 * P), P + (1 - Math.min(loss(i) / 1.9, 1)) * (H - 2 * P)] as const), []);
  const shown = pts.slice(0, e + 1);
  const line = shown.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = shown.length > 1 ? `${line} L${shown[shown.length - 1][0]},${H - P} L${P},${H - P} Z` : "";
  const tip = shown[shown.length - 1];
  const logs = Array.from({ length: Math.min(e, 5) }, (_, i) => e - i).filter((x) => x > 0);

  return (
    <div ref={ref} className="glass spin-border grid overflow-hidden rounded-3xl lg:grid-cols-[1fr_1.1fr]">
      {/* terminal */}
      <div className="border-b border-white/10 bg-black/40 p-5 font-mono text-[12px] leading-6 lg:border-b-0 lg:border-r">
        <div className="mb-3 flex items-center gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-rose" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /><i className="h-2.5 w-2.5 rounded-full bg-mint" />
          <span className="ml-2 text-[10px] text-muted">train.py — simulated run</span>
        </div>
        <div className="text-neon">$ python train.py --epochs {EPOCHS}</div>
        <div className="text-white/40">model = Sequential([Dense(64), ReLU(), Dense(10)])</div>
        <div className="mt-2 min-h-[132px]">
          {logs.reverse().map((n) => (
            <div key={n} className="whitespace-nowrap text-white/80">
              <span className="text-violet">epoch {String(n).padStart(2, "0")}/{EPOCHS}</span>{" "}
              loss=<span className="text-rose">{loss(n).toFixed(3)}</span> acc=<span className="text-mint">{(acc(n) * 100).toFixed(1)}%</span>
            </div>
          ))}
          {epoch >= EPOCHS && <div className="text-mint">✔ training complete — model saved</div>}
          {epoch < EPOCHS && <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-neon" style={{ animation: "blink 1s steps(1) infinite" }} />}
        </div>
      </div>
      {/* chart */}
      <div className="relative p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="mono-label">loss / epoch</span>
          <span className="font-mono text-xs text-muted">
            acc <b className="text-mint">{(acc(e) * 100).toFixed(1)}%</b> · loss <b className="text-rose">{loss(e).toFixed(3)}</b>
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
          <defs>
            <linearGradient id="lossFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ff536f" stopOpacity="0.4" /><stop offset="1" stopColor="#ff536f" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lossStroke" x1="0" x2="1">
              <stop offset="0" stopColor="#ff536f" /><stop offset="1" stopColor="#b27aff" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={P} x2={W - P} y1={P + (i * (H - 2 * P)) / 3} y2={P + (i * (H - 2 * P)) / 3} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 5" style={{ animation: "dash 2s linear infinite" }} />)}
          {area && <path d={area} fill="url(#lossFill)" />}
          {line && <path d={line} fill="none" stroke="url(#lossStroke)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
          {tip && (
            <g>
              <circle cx={tip[0]} cy={tip[1]} r="12" fill="#ff536f" opacity="0.2" style={{ animation: "coreBeat 1.2s infinite", transformOrigin: `${tip[0]}px ${tip[1]}px` }} />
              <circle cx={tip[0]} cy={tip[1]} r="4.5" fill="#fff" />
            </g>
          )}
        </svg>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-violet via-rose to-neon transition-all duration-300" style={{ width: `${(e / EPOCHS) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
