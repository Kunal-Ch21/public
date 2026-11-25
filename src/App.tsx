import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { tabs } from "./data";
import type { TabId } from "./data";
import { Curtain, Footer, Navbar } from "./components/Chrome";
import type { Phase } from "./components/Chrome";
import { CursorGlow, ScrollProgress } from "./components/fx";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Tools from "./pages/Tools";

const fromHash = (): TabId => {
  const h = window.location.hash.replace("#", "") as TabId;
  return tabs.some((t) => t.id === h) ? h : "home";
};

export default function App() {
  const [shown, setShown] = useState<TabId>(fromHash);
  const [target, setTarget] = useState<TabId>(shown);
  const [phase, setPhase] = useState<Phase>("idle");
  const busy = useRef(false);
  const mainRef = useRef<HTMLElement>(null);
  const reduce = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const go = useCallback((id: TabId) => {
    if (busy.current || id === shown) return;
    const swap = () => {
      setShown(id);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      history.replaceState(null, "", `#${id}`);
    };
    if (reduce.current) return swap();
    busy.current = true;
    setTarget(id);
    setPhase("cover");
    setTimeout(() => { swap(); setPhase("reveal"); }, 880);
    setTimeout(() => { setPhase("idle"); busy.current = false; }, 880 + 820);
  }, [shown]);

  // keyboard shortcuts 1-4 + hash changes
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,select")) return;
      const t = tabs[Number(e.key) - 1];
      if (t) go(t.id);
    };
    const hash = () => go(fromHash());
    window.addEventListener("keydown", key);
    window.addEventListener("hashchange", hash);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("hashchange", hash); };
  }, [go]);

  const meta = tabs.find((t) => t.id === target)!;
  const Page = { home: Home, projects: Projects, skills: Skills, tools: Tools }[shown];

  return (
    <div className="noise relative min-h-screen overflow-x-clip bg-bg">
      <ScrollProgress />
      <CursorGlow />
      <Navbar active={shown} go={go} />
      <Curtain phase={phase} label={meta.label} code={meta.code} />

      <motion.main
        key={shown}
        ref={mainRef}
        onAnimationComplete={() => { if (mainRef.current) mainRef.current.style.filter = "none"; }}
        initial={reduce.current ? false : { opacity: 0, y: 60, scale: 0.97, filter: "blur(14px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: reduce.current ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <Page go={go} />
      </motion.main>
      <Footer go={go} />
    </div>
  );
}
