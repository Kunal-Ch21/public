import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Boxes, BrainCircuit, Menu, X } from "lucide-react";
import { Github } from "./icons";
import { tabs, GITHUB } from "../data";
import type { TabId } from "../data";
import { Scramble } from "./fx";

/* ------------------------------ Navbar ------------------------------ */
export function Navbar({ active, go }: { active: TabId; go: (t: TabId) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-3 flex w-[min(1180px,calc(100%-24px))] items-center justify-between rounded-2xl border border-white/10 bg-[#0c0b14]/70 px-3 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl md:px-4"
        aria-label="Main navigation"
      >
        <button onClick={() => go("home")} className="group flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-rose text-[#08080e] transition-transform duration-500 group-hover:rotate-[360deg]">
            <Boxes size={20} />
          </span>
          <span>
            KC<span className="font-light text-white/70">CUBES</span>
            <span className="text-rose">.</span>
          </span>
        </button>

        <div className="relative hidden items-center gap-1 md:flex">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${active === t.id ? "text-white" : "text-muted hover:text-white"}`}
            >
              {active === t.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-xl border border-violet/40 bg-gradient-to-br from-violet/25 to-rose/15 shadow-[0_0_24px_-4px_rgba(178,122,255,0.7)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <span className="font-mono text-[9px] text-violet/80">{t.code}</span>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#08080e] transition-all hover:bg-violet hover:shadow-[0_0_30px_rgba(178,122,255,0.6)] sm:flex"
          >
            Let’s talk
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="mx-auto mt-2 w-[min(1180px,calc(100%-24px))] overflow-hidden rounded-2xl border border-white/10 bg-[#0c0b14]/95 p-2 backdrop-blur-xl md:hidden"
          >
            {tabs.map((t, i) => (
              <motion.button
                key={t.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => { setOpen(false); go(t.id); }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base ${active === t.id ? "bg-violet/15 text-white" : "text-muted"}`}
              >
                <span><span className="mr-3 font-mono text-xs text-violet">{t.code}</span>{t.label}</span>
                <ArrowUpRight size={15} />
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------ Footer ------------------------------ */
export function Footer({ go }: { go: (t: TabId) => void }) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#07070c]/80 backdrop-blur">
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col items-center justify-between gap-5 py-9 text-sm text-muted md:flex-row">
        <button onClick={() => go("home")} className="flex items-center gap-2 font-bold text-white">
          <BrainCircuit size={20} className="text-violet" /> KCCUBES<span className="text-rose">.</span>
        </button>
        <p className="text-center">CSE (AI & ML) · built with curiosity, still a work in progress.</p>
        <div className="flex items-center gap-5">
          {tabs.slice(1).map((t) => (
            <button key={t.id} onClick={() => go(t.id)} className="transition-colors hover:text-white">{t.label}</button>
          ))}
          <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-white">
            <Github size={15} /> GitHub
          </a>
          <span className="font-mono text-xs">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------- Page transition ------------------------- */
const BARS = 7;
export type Phase = "idle" | "cover" | "reveal";

export function Curtain({ phase, label, code }: { phase: Phase; label: string; code: string }) {
  const visible = phase !== "idle";
  return (
    <div
      className={`fixed inset-0 z-[100] ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!visible}
    >
      <div className="absolute inset-0 flex">
        {Array.from({ length: BARS }, (_, i) => (
          <div
            key={i}
            className={`curtain-bar ${phase === "idle" ? "" : phase}`}
            style={{ "--delay": `${(phase === "reveal" ? BARS - 1 - i : i) * 0.035}s` } as React.CSSProperties}
          />
        ))}
      </div>

      {/* centre label */}
      <AnimatePresence>
        {phase === "cover" && (
          <motion.div
            key="label"
            className="absolute inset-0 grid place-content-center text-center"
            initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.12, filter: "blur(14px)" }}
            transition={{ duration: 0.45, delay: phase === "cover" ? 0.3 : 0 }}
          >
            <div className="mono-label mb-3 !text-neon">
              <Scramble text={`// loading module_${code}`} />
            </div>
            <div className="text-[clamp(44px,12vw,120px)] font-bold leading-none tracking-tighter">
              <Scramble text={label.toUpperCase()} className="grad-text" />
            </div>
            <div className="mx-auto mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-violet via-rose to-neon"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
