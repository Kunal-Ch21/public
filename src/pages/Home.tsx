import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Database, Filter, Gauge, MoveDown, Rocket, Sparkles } from "lucide-react";
import type { TabId } from "../data";
import { GITHUB, LEETCODE, marqueeA, marqueeB, projects, skills } from "../data";
import NeuralCanvas from "../components/NeuralCanvas";
import NeuralCube from "../components/NeuralCube";
import ProjectCard from "../components/ProjectCard";
import TrainingLab from "../components/TrainingLab";
import { CountUp, Eyebrow, Reveal, Scramble, SplitWords, TiltCard } from "../components/fx";
import { Github } from "../components/icons";

const words = ["predict.", "classify.", "generate.", "learn."];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={words[i]}
          className="serif-word grad-text inline-block pr-2"
          initial={{ y: "100%", opacity: 0, rotateX: -60 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: "-100%", opacity: 0, rotateX: 60 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex shrink-0 gap-4 pr-4" style={{ animation: `${reverse ? "marqueeR" : "marqueeL"} 38s linear infinite`, width: "max-content" }}>
        {row.map((t, i) => (
          <span key={i} className="group flex items-center gap-4 whitespace-nowrap">
            <span className={`text-2xl font-semibold tracking-tight transition-colors md:text-4xl ${reverse ? "serif-word text-white/60 hover:text-rose" : "text-white/90 hover:text-violet"}`}>{t}</span>
            <Sparkles size={18} className="text-violet/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

const pipeline = [
  { icon: Database, t: "Data", d: "Collect, clean and understand it before touching a model." },
  { icon: Filter, t: "Features", d: "Turn raw columns into signals a model can learn from." },
  { icon: Cpu, t: "Model", d: "Pick, train and tune. Start simple, then go deeper." },
  { icon: Gauge, t: "Evaluate", d: "Honest metrics. Try to break it, then fix what breaks." },
  { icon: Rocket, t: "Ship", d: "Put it somewhere people can actually use it." },
];

export default function Home({ go }: { go: (t: TabId) => void }) {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-40 top-20 h-[460px] w-[460px] rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-rose/15 blur-[120px]" />
        <NeuralCanvas className="opacity-60" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(8,8,14,0.85)_0%,transparent_65%)]" />

        <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mono-label mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet/30 bg-violet/10 px-4 py-2 !text-violet"
            >
              <span className="h-2 w-2 rounded-full bg-mint" style={{ animation: "pulseDot 1.6s infinite" }} />
              B.Tech CSE · AI &amp; ML
            </motion.div>

            <p className="mb-2 font-mono text-sm text-neon">
              <Scramble text="> hey there, I’m" delay={500} />
            </p>
            <h1 className="relative text-[clamp(44px,8.2vw,104px)] font-bold leading-[0.95] tracking-tighter">
              <span className="relative inline-block">
                <SplitWords text="KC" delay={0.55} />
                <span className="serif-word grad-text">
                  <SplitWords text="Cubes" delay={0.65} />
                </span>
                <span aria-hidden className="absolute inset-0 text-rose/70 mix-blend-screen" style={{ animation: "glitchA 5s infinite" }}>KC<span className="serif-word">Cubes</span></span>
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-5 text-2xl font-medium tracking-tight text-white/90 md:text-4xl"
            >
              Building things that <RotatingWord />
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.8 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              I’m a computer science student specialising in AI &amp; machine learning. I like making things with code, and I’m learning how to teach machines to see patterns, one model at a time.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => go("projects")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet to-rose px-6 py-3.5 font-semibold text-[#08080e] transition-shadow hover:shadow-[0_12px_50px_-8px_rgba(178,122,255,0.9)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/40 skew-x-[-20deg] transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative flex items-center gap-2">Explore my work <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" /></span>
              </button>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 font-semibold backdrop-blur transition-all hover:border-violet/60 hover:bg-violet/10">
                <Github size={17} /> GitHub
              </a>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="mono-label mt-8 flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-mint" style={{ animation: "pulseDot 1.6s infinite" }} />
              Usually building something. Always figuring something out.
            </motion.p>
          </div>

          {/* cube stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto grid aspect-square w-full max-w-[460px] place-items-center"
          >
            <span className="absolute inset-[4%] rounded-full border border-dashed border-violet/30" style={{ animation: "spinSlow 40s linear infinite" }} />
            <span className="absolute inset-[16%] rounded-full border border-rose/25" style={{ animation: "spinRev 28s linear infinite" }}>
              <i className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-rose shadow-[0_0_16px_#ff536f]" />
            </span>
            <span className="absolute inset-0 rounded-full border border-neon/15" style={{ animation: "spinSlow 60s linear infinite" }}>
              <i className="absolute bottom-[14%] right-[6%] h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_16px_#4de8ff]" />
            </span>
            <span className="mono-label absolute left-0 top-2">01 / click the cube</span>
            <span className="mono-label absolute bottom-2 right-0">tensor ∈ ℝ³ˣ³ˣ⁶</span>
            <NeuralCube />
            {[
              { t: "σ(z)", c: "top-[8%] right-[2%]", d: 0 },
              { t: "∇L(θ)", c: "bottom-[16%] left-[0%]", d: 1.4 },
              { t: "argmax", c: "top-[38%] -left-2", d: 0.7 },
            ].map((c) => (
              <span key={c.t} className={`glass absolute ${c.c} rounded-lg px-3 py-1.5 font-mono text-xs text-violet`} style={{ animation: `floaty 6s ease-in-out ${c.d}s infinite` }}>
                {c.t}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: window.innerHeight - 40 }); }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mono-label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 hover:!text-white md:flex"
        >
          scroll to explore <MoveDown size={13} style={{ animation: "floaty 2s infinite" }} />
        </motion.a>
      </section>

      {/* ============================ MARQUEE ============================ */}
      <section className="relative space-y-5 border-y border-white/10 bg-white/[0.015] py-8">
        <Marquee items={marqueeA} />
        <Marquee items={marqueeB} reverse />
      </section>

      {/* ============================ STATS ============================ */}
      <section className="mx-auto grid w-[min(1180px,calc(100%-32px))] grid-cols-2 gap-4 py-16 md:grid-cols-4">
        {[
          { n: projects.length, s: "", l: "Projects live" },
          { n: 4, s: "", l: "Browser tools" },
          { n: skills.length, s: "", l: "Skills tracked" },
          { n: 100, s: "%", l: "Curiosity" },
        ].map((x, i) => (
          <Reveal key={x.l} delay={i * 0.08}>
            <TiltCard className="glass rounded-2xl p-6 text-center">
              <div className="grad-text text-5xl font-bold tracking-tighter"><CountUp to={x.n} suffix={x.s} /></div>
              <div className="mono-label mt-2">{x.l}</div>
            </TiltCard>
          </Reveal>
        ))}
      </section>

      {/* ============================ PIPELINE ============================ */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <Reveal>
          <Eyebrow>THE WAY I BUILD</Eyebrow>
          <h2 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tighter md:text-7xl">
            Data in. <span className="serif-word grad-text">Insight</span> out.
          </h2>
          <p className="mt-4 max-w-xl text-muted">Every project, ML or not, follows the same loop: try it, break it, figure it out, then go around again.</p>
        </Reveal>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-white/10 lg:block">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-violet via-rose to-neon"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
            <span className="absolute -top-[3px] h-[7px] w-24 rounded-full bg-white/90 blur-[3px]" style={{ animation: "pipe 3s linear infinite" }} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {pipeline.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.12}>
                <TiltCard className="glass group h-full rounded-2xl p-5">
                  <div className="relative mb-5 grid h-[68px] w-[68px] place-items-center rounded-2xl border border-violet/30 bg-[#12101c] transition-all duration-500 group-hover:rotate-6 group-hover:border-rose/60 group-hover:shadow-[0_0_30px_rgba(255,83,111,0.35)]">
                    <p.icon size={26} className="text-violet transition-colors group-hover:text-rose" />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-violet to-rose font-mono text-[10px] font-bold text-[#08080e]">{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ WORK ============================ */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>SELECTED WORK</Eyebrow>
              <h2 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tighter md:text-7xl">
                Things I’ve <span className="serif-word grad-text">built.</span>
              </h2>
            </div>
            <button onClick={() => go("projects")} className="group inline-flex items-center gap-2 text-violet transition-colors hover:text-white">
              All projects <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>
        <div className="mt-12 space-y-8">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </section>

      {/* ============================ LAB ============================ */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <Reveal>
          <Eyebrow>LIVE FROM THE LAB</Eyebrow>
          <h2 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tighter md:text-7xl">
            model.<span className="serif-word grad-text">fit()</span>
          </h2>
          <p className="mb-10 mt-4 max-w-xl text-muted">A simulated training run, just for the look of it. Watch the loss fall as the model learns.</p>
        </Reveal>
        <Reveal><TrainingLab /></Reveal>
      </section>

      {/* ============================ SKILLS TEASER ============================ */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>THE TOOLBOX</Eyebrow>
            <h2 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tighter md:text-6xl">
              What I’m <span className="serif-word grad-text">learning.</span>
            </h2>
            <p className="mt-4 text-muted">Some of these feel familiar. Others still send me back to the docs. These levels are my own estimates.</p>
            <button onClick={() => go("skills")} className="group mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-semibold transition-all hover:border-violet/60 hover:bg-violet/10">
              See the full roadmap <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
          <div className="space-y-5">
            {[...skills].sort((a, b) => b.percentage - a.percentage).slice(0, 5).map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08} x={40} y={0}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold">{s.name}</span>
                  <span className="font-mono text-muted"><CountUp to={s.percentage} suffix="%" /></span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    className="relative h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${s.color}55, ${s.color})`, boxShadow: `0 0 18px ${s.color}88` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)", backgroundSize: "50% 100%", backgroundRepeat: "no-repeat", animation: "shimmer 2.4s linear infinite" }} />
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section className="relative overflow-hidden py-28 text-center">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet/25 to-rose/20 blur-[120px]" style={{ animation: "coreBeat 6s ease-in-out infinite" }} />
        <div className="relative mx-auto w-[min(820px,calc(100%-32px))]">
          <Reveal>
            <Eyebrow>GOT SOMETHING IN MIND?</Eyebrow>
            <h2 className="mt-5 text-5xl font-bold leading-[1.02] tracking-tighter md:text-8xl">
              Have a question<br /><span className="serif-word">or an</span> <span className="grad-text">idea?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-muted">You can find my code on GitHub. Feel free to take a look or get in touch there.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-[#08080e] transition-all hover:-translate-y-1 hover:bg-violet hover:shadow-[0_16px_50px_-8px_rgba(178,122,255,0.9)]">
                Find me on GitHub <ArrowUpRight size={18} />
              </a>
              <a href={LEETCODE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-semibold transition-all hover:-translate-y-1 hover:border-rose/60 hover:bg-rose/10">
                See what I’m solving on LeetCode <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
