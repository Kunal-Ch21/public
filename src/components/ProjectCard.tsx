import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Download, MoreHorizontal } from "lucide-react";
import type { Project } from "../data";
import { TiltCard } from "./fx";

function OnixArt() {
  const lines = [
    [["def", "v"], [" find_item", "p"], ["(items, target):", ""]],
    [["    for", "v"], [" item ", ""], ["in", "v"], [" items:", ""]],
    [["        if", "v"], [" item == target:", ""]],
    [["            return", "v"], [" item", ""]],
  ] as const;
  const col = { v: "text-violet", p: "text-rose", "": "text-white/85" } as const;
  return (
    <div className="relative w-[88%] max-w-[420px] rounded-xl border border-white/15 bg-[#0d0c15]/95 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-1deg]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-rose" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /><i className="h-2.5 w-2.5 rounded-full bg-mint" />
        <span className="ml-2 font-mono text-[10px] text-muted">complexity.py — O(n)ix</span>
        <Code2 size={13} className="ml-auto text-muted" />
      </div>
      <div className="relative flex gap-3 px-3 py-3 font-mono text-[11.5px] leading-6">
        <div className="select-none text-white/25">1<br />2<br />3<br />4<br />5</div>
        <pre className="relative m-0">
          {lines.map((ln, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.15 }}
            >
              {ln.map(([t, c], k) => <span key={k} className={col[c as keyof typeof col]}>{t}</span>)}
              {i === 3 && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-neon" style={{ animation: "blink 1s steps(1) infinite" }} />}
            </motion.div>
          ))}
          <div className="text-white/35"># One pass through the list: O(n)</div>
        </pre>
        <div className="pointer-events-none absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-violet/15 to-transparent" style={{ animation: "scan 4s linear infinite", top: 0 }} />
      </div>
      <div className="flex justify-between border-t border-white/10 px-3 py-2 font-mono text-[10px] text-muted">
        <span>● Python 3</span>
        <span>TIME COMPLEXITY <b className="text-mint">O(n)</b></span>
      </div>
    </div>
  );
}

function TaskArt() {
  const cols = [
    { n: "To do", t: ["Plan the next update", "Fix the mobile layout"] },
    { n: "In progress", t: ["Add shortcuts", "Test drag & drop"] },
    { n: "Done", t: ["Ship it 🚀", "Update README"] },
  ];
  return (
    <div className="w-[90%] max-w-[440px] rounded-xl border border-white/15 bg-[#0d0c15]/95 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[1deg]">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold">
        <span className="grid h-5 w-5 place-items-center rounded bg-gradient-to-br from-violet to-rose text-[10px] text-[#08080e]">▦</span>
        Task Board <MoreHorizontal size={14} className="ml-auto text-muted" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {cols.map((c, j) => (
          <div key={c.n} className="rounded-lg bg-white/[0.03] p-1.5">
            <h4 className="mb-1.5 flex items-center gap-1 px-1 text-[9px] font-medium text-muted"><i className={`h-1.5 w-1.5 rounded-full ${["bg-violet", "bg-neon", "bg-mint"][j]}`} />{c.n}</h4>
            {c.t.map((t, k) => (
              <div
                key={t}
                className="mb-1.5 rounded-md border border-white/10 bg-[#171524] p-1.5 text-[9px] leading-tight"
                style={{ animation: `floaty ${4 + (j + k) * 0.7}s ease-in-out ${(j * 2 + k) * -0.9}s infinite` }}
              >
                <small className="mb-0.5 block font-mono text-[7px] tracking-widest text-violet">{["DESIGN", "DEV", "LIFE"][(j + k) % 3]}</small>
                {t}
                <span className="mt-1.5 block h-[3px] rounded bg-gradient-to-r from-violet to-rose" style={{ width: `${40 + ((j * 3 + k * 5) % 5) * 12}%` }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectCard({ project: p, index = 0 }: { project: Project; index?: number }) {
  const onix = p.id === "onix";
  const flip = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard tilt={3} className="group spin-border glass grid overflow-hidden rounded-3xl lg:grid-cols-[1.15fr_1fr]">
        <a
          href={p.visitLink}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${p.name}`}
          className={`relative grid min-h-[300px] place-items-center overflow-hidden bg-gradient-to-br from-[#1a1030] via-[#120d22] to-[#240c2a] ${flip ? "lg:order-2" : ""}`}
        >
          <div className="grid-bg absolute inset-0" />
          <div className="absolute -left-10 top-0 h-60 w-60 rounded-full bg-violet/25 blur-[80px] transition-all duration-700 group-hover:scale-125" />
          <div className="absolute -right-10 bottom-0 h-60 w-60 rounded-full bg-rose/20 blur-[80px] transition-all duration-700 group-hover:scale-125" />
          <span className="mono-label absolute left-5 top-5 !text-white/60">SELECTED WORK / 0{index + 1}</span>
          {onix ? <OnixArt /> : <TaskArt />}
          <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white text-[#08080e] transition-all duration-500 group-hover:rotate-45 group-hover:bg-violet group-hover:shadow-[0_0_30px_rgba(178,122,255,0.8)]">
            <ArrowUpRight size={20} />
          </span>
        </a>
        <div className="relative flex flex-col justify-center gap-4 p-7 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="mono-label">{onix ? "Desktop app / download" : "Productivity"}</span>
            <span className="flex items-center gap-2 font-mono text-[11px] text-mint">
              <i className="h-2 w-2 rounded-full bg-mint" style={{ animation: "pulseDot 1.6s infinite" }} />
              {onix ? "Download available" : "Live website"}
            </span>
          </div>
          <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{p.name}</h3>
          <p className="leading-relaxed text-muted">{p.description}</p>
          <div className="flex flex-wrap gap-2">
            {p.type.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/80 transition-colors hover:border-violet/60 hover:text-white">{t}</span>
            ))}
          </div>
          <a
            href={p.visitLink}
            target="_blank"
            rel="noreferrer"
            className="group/btn mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-rose px-5 py-3 text-sm font-semibold text-[#08080e] transition-all hover:gap-4 hover:shadow-[0_10px_40px_-8px_rgba(178,122,255,0.8)]"
          >
            {onix ? "Get the desktop app" : "Open website"}
            {onix ? <Download size={17} /> : <ArrowUpRight size={17} />}
          </a>
        </div>
      </TiltCard>
    </motion.article>
  );
}
