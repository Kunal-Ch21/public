import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ghostBtn, primaryBtn, Segmented } from "./ui";

const MODES = {
  focus: { label: "Focus", mins: 25, color: "#ff536f" },
  short: { label: "Short break", mins: 5, color: "#7dffb2" },
  long: { label: "Long break", mins: 15, color: "#4de8ff" },
} as const;
type Mode = keyof typeof MODES;

const R = 52;
const C = 2 * Math.PI * R;

function beep() {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    o.start(); o.stop(ctx.currentTime + 0.8);
  } catch { /* audio not available */ }
}

export default function PomodoroTimer() {
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(MODES.focus.mins * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);
  const endAt = useRef(0);

  const total = MODES[mode].mins * 60;
  const color = MODES[mode].color;

  function pick(m: Mode) {
    setMode(m);
    setRunning(false);
    setLeft(MODES[m].mins * 60);
  }

  useEffect(() => {
    if (!running) return;
    endAt.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const rem = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(rem);
      if (rem === 0) {
        clearInterval(id);
        setRunning(false);
        beep();
        if (mode === "focus") setDone((d) => d + 1);
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);

  useEffect(() => {
    const m = String(Math.floor(left / 60)).padStart(2, "0");
    const s = String(left % 60).padStart(2, "0");
    document.title = running ? `${m}:${s} · KCCubes` : "KCCubes — CSE (AI & ML) Portfolio";
    return () => { document.title = "KCCubes — CSE (AI & ML) Portfolio"; };
  }, [left, running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="space-y-4">
      <Segmented value={mode} onChange={pick} options={(Object.keys(MODES) as Mode[]).map((m) => ({ id: m, label: MODES[m].label }))} />
      <div className="relative mx-auto h-40 w-40">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="60" cy="60" r={R} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - left / total)}
            style={{ transition: "stroke-dashoffset 0.3s linear", filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <span className="font-mono text-3xl font-bold tabular-nums" aria-live="off">{mm}:{ss}</span>
          <span className="mono-label !text-[9px]" style={{ color }}>{MODES[mode].label}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setRunning((r) => (left === 0 ? false : !r))} className={`${primaryBtn} flex-1`}>
          {running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {left === total ? "Start" : left === 0 ? "Done" : "Resume"}</>}
        </button>
        <button type="button" onClick={() => pick(mode)} aria-label="Reset timer" className={ghostBtn}><RotateCcw size={16} /></button>
      </div>
      <p className="text-center font-mono text-xs text-muted">Focus sessions finished today: <span className="text-white">{done}</span></p>
    </div>
  );
}
