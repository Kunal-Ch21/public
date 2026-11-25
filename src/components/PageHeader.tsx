import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Eyebrow, SplitWords } from "./fx";

const syms = ["∑", "∇", "σ", "λ", "π", "∂", "θ", "∞"];

export default function PageHeader({ eyebrow, a, b, children }: { eyebrow: string; a: string; b: string; children: ReactNode }) {
  return (
    <header className="relative overflow-hidden pb-10 pt-36">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-20 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-violet/20 blur-[110px]" />
      {syms.map((s, i) => (
        <span
          key={s}
          aria-hidden
          className="serif-word pointer-events-none absolute select-none text-6xl text-violet/[0.14] md:text-8xl"
          style={{ left: `${6 + i * 12.5}%`, top: `${(i % 3) * 22 + 12}%`, animation: `floaty ${6 + (i % 4)}s ease-in-out ${i * -1.1}s infinite` }}
        >
          {s}
        </span>
      ))}
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <h1 className="mt-5 text-[clamp(48px,9vw,112px)] font-bold leading-[0.95] tracking-tighter">
          <SplitWords text={a} delay={0.55} />
          <br />
          <span className="serif-word grad-text"><SplitWords text={b} delay={0.75} /></span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
        >
          {children}
        </motion.div>
      </div>
    </header>
  );
}
