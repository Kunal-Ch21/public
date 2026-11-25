import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { Skill } from "../data";
import { roadmap, skills } from "../data";
import PageHeader from "../components/PageHeader";
import { CountUp, Eyebrow, Reveal, TiltCard } from "../components/fx";

const C = 2 * Math.PI * 44;

function Ring({ s, i }: { s: Skill; i: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <TiltCard className="glass group h-full rounded-3xl p-6">
        <div className="flex items-center gap-5">
          <div className="relative h-[104px] w-[104px] shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
              <motion.circle
                cx="50" cy="50" r="44" fill="none" stroke={s.color} strokeWidth="7" strokeLinecap="round"
                strokeDasharray={C}
                initial={{ strokeDashoffset: C }}
                whileInView={{ strokeDashoffset: C * (1 - s.percentage / 100) }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{ filter: `drop-shadow(0 0 6px ${s.color})` }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-xl font-bold">
              <CountUp to={s.percentage} suffix="%" />
            </div>
            <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: `0 0 40px ${s.color}55` }} />
          </div>
          <div>
            <h3 className="text-xl font-semibold" style={{ textShadow: `0 0 24px ${s.color}44` }}>{s.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

const equations = [
  { t: "σ(z) = 1 / (1 + e⁻ᶻ)", n: "Sigmoid" },
  { t: "θ ← θ − α ∇J(θ)", n: "Gradient descent" },
  { t: "softmax(zᵢ) = eᶻⁱ / Σ eᶻʲ", n: "Softmax" },
  { t: "ŷ = Wx + b", n: "A neuron" },
  { t: "P(A|B) = P(B|A)P(A) / P(B)", n: "Bayes" },
  { t: "L = −Σ y log ŷ", n: "Cross-entropy" },
];

export default function Skills() {
  const tl = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: tl, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <>
      <PageHeader eyebrow="THE TOOLBOX" a="What I’m" b="learning.">
        <p>Some of these feel familiar. Others still send me back to the docs. These levels are just my own estimates, and they’ll keep changing.</p>
      </PageHeader>

      <section className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8">
        <Reveal><h2 className="mono-label mb-6 !text-violet">// 01 · core engineering</h2></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {skills.filter((s) => s.group === "core").map((s, i) => <Ring key={s.name} s={s} i={i} />)}
        </div>
        <Reveal><h2 className="mono-label mb-6 mt-14 !text-rose">// 02 · ai &amp; ml stack</h2></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {skills.filter((s) => s.group === "ml").map((s, i) => <Ring key={s.name} s={s} i={i} />)}
        </div>
      </section>

      {/* math */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <Reveal>
          <Eyebrow>THE LANGUAGE OF MODELS</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tighter md:text-6xl">
            Equations I’m <span className="serif-word grad-text">getting friendly with.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equations.map((e, i) => (
            <Reveal key={e.n} delay={i * 0.07}>
              <TiltCard className="glass group rounded-2xl p-6 transition-colors hover:border-violet/50">
                <div className="mono-label mb-4 flex items-center justify-between">
                  {e.n}
                  <span className="h-1.5 w-1.5 rounded-full bg-neon opacity-50 transition-opacity group-hover:opacity-100" style={{ animation: "pulseDot 2s infinite" }} />
                </div>
                <div className="serif-word text-2xl text-white/90 transition-all duration-500 group-hover:text-violet md:text-[28px]">{e.t}</div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* roadmap */}
      <section className="mx-auto w-[min(1000px,calc(100%-32px))] py-16">
        <Reveal>
          <Eyebrow>LEARNING ROADMAP</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tighter md:text-6xl">
            From zero to <span className="serif-word grad-text">shipping models.</span>
          </h2>
          <p className="mt-4 max-w-lg text-muted">The path I’m following through my AI &amp; ML specialisation. Math and Python for data are done. I’m on step 03, classical ML, right now.</p>
        </Reveal>

        <div ref={tl} className="relative mt-14 pl-10 md:pl-0">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-white/10 md:left-1/2">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-gradient-to-b from-violet via-rose to-neon shadow-[0_0_14px_rgba(178,122,255,0.9)]" />
          </div>
          <div className="space-y-10">
            {roadmap.map((r, i) => {
              const left = i % 2 === 0;
              const doing = r.state === "doing";
              const done = r.state === "done";
              return (
                <div key={r.step} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <span className={`absolute -left-[33px] top-6 z-10 grid h-4 w-4 place-items-center rounded-full border-2 md:left-1/2 md:-ml-2 ${doing ? "border-rose bg-rose" : done ? "border-mint bg-mint" : "border-violet/60 bg-bg"}`}>
                    {doing && <i className="absolute inset-0 rounded-full bg-rose" style={{ animation: "ripple 1.8s ease-out infinite" }} />}
                  </span>
                  <div className={left ? "" : "md:col-start-2"}>
                    <Reveal x={left ? -50 : 50} y={0}>
                      <TiltCard className={`glass rounded-2xl p-6 ${doing ? "!border-rose/40" : done ? "!border-mint/30" : ""}`}>
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-mono text-3xl font-bold text-white/15">{r.step}</span>
                          <span className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${doing ? "bg-rose/20 text-rose" : done ? "bg-mint/15 text-mint" : r.state === "next" ? "bg-violet/15 text-violet" : "bg-white/5 text-muted"}`}>
                            {doing ? "in progress" : done ? "completed" : r.state}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold">{r.title}</h3>
                        <p className="mt-1 font-mono text-xs text-muted">{r.note}</p>
                      </TiltCard>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
