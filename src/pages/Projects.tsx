import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FlaskConical, Search, X } from "lucide-react";
import { labIdeas, projects, projectTypes } from "../data";
import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import { Eyebrow, Reveal, TiltCard } from "../components/fx";

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const ALL = "All projects";
const types = [ALL, ...projectTypes];

export default function Projects() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(ALL);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (active === ALL || p.type.includes(active)) &&
          (!query || normalize(p.name + " " + p.description + p.type.join("")).includes(normalize(query))),
      ),
    [active, query],
  );

  return (
    <>
      <PageHeader eyebrow="ALL PROJECTS" a="Things I’ve" b="built.">
        <p>Projects I’ve spent time on. Filter by type, search, or open one and have a look around.</p>
      </PageHeader>

      <section className="mx-auto w-[min(1180px,calc(100%-32px))] pb-16">
        {/* filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur" role="group" aria-label="Project category">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                aria-pressed={t === active}
                className={`relative whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors ${t === active ? "text-[#08080e]" : "text-muted hover:text-white"}`}
              >
                {t === active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet to-rose shadow-[0_0_24px_-2px_rgba(178,122,255,0.8)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
          <label className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all focus-within:border-violet/60 focus-within:shadow-[0_0_30px_-8px_rgba(178,122,255,0.8)] lg:w-72">
            <Search size={15} className="text-muted transition-colors group-focus-within:text-violet" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
            />
            {query && (
              <button aria-label="Clear search" onClick={() => setQuery("")}><X size={14} className="text-muted hover:text-white" /></button>
            )}
          </label>
        </motion.div>

        <p className="mono-label mb-8 mt-6" role="status">
          <motion.span key={filtered.length + active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
            {String(filtered.length).padStart(2, "0")} project{filtered.length !== 1 ? "s" : ""} / {active}
          </motion.span>
        </p>

        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length ? (
            filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, y: -30, filter: "blur(8px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8"
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass grid place-items-center gap-3 rounded-3xl py-20 text-center"
            >
              <Search size={30} className="text-violet" />
              <h3 className="text-2xl font-semibold">No matching projects.</h3>
              <p className="text-muted">Try another search or clear the filters.</p>
              <button
                onClick={() => { setQuery(""); setActive(ALL); }}
                className="mt-2 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-violet/60 hover:bg-violet/10"
              >
                Reset filters <ArrowRight size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ============ IN THE LAB (planned ideas) ============ */}
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <Reveal>
          <Eyebrow>IN THE LAB · PLANNED</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tighter md:text-6xl">
            Next up: <span className="serif-word grad-text">AI &amp; ML</span> experiments.
          </h2>
          <p className="mt-4 max-w-xl text-muted">Ideas I want to build as I go deeper into machine learning. Not released yet. This is the roadmap.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {labIdeas.map((l, i) => (
            <Reveal key={l.code} delay={i * 0.12}>
              <TiltCard className="group h-full rounded-3xl border border-dashed border-violet/30 bg-white/[0.02] p-6 transition-colors hover:border-violet/70">
                <div className="mb-5 flex items-center justify-between">
                  <span className="mono-label !text-violet">{l.code}</span>
                  <FlaskConical size={20} className="text-rose transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-125" />
                </div>
                <h3 className="text-2xl font-semibold">{l.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{l.blurb}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {l.tags.map((t) => <span key={t} className="rounded-full bg-violet/10 px-3 py-1 text-xs text-violet">{t}</span>)}
                </div>
                <div className="mt-6 flex items-center justify-between font-mono text-[10px] text-muted"><span>PLANNING</span><span>{l.progress}%</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet to-rose"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
