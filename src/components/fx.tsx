import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode, PointerEvent } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Text scramble (decoding effect)                                    */
/* ------------------------------------------------------------------ */
const CHARS = "01<>/\\{}[]#$%&*+=∑∇λσπθ";
export function Scramble({ text, delay = 0, className = "", loop = false }: { text: string; delay?: number; className?: string; loop?: boolean }) {
  const [out, setOut] = useState(() => text.split("").map((c) => (c === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)])).join(""));
  const [run, setRun] = useState(0);

  useEffect(() => {
    let raf = 0;
    let start = 0;
    const dur = 900;
    const t = setTimeout(() => {
      const tick = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const reveal = Math.floor(p * text.length);
        setOut(text.split("").map((c, i) => (c === " " ? " " : i < reveal ? c : CHARS[Math.floor(Math.random() * CHARS.length)])).join(""));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setOut(text);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [text, delay, run]);

  return (
    <span className={className} onMouseEnter={() => loop && setRun((r) => r + 1)}>
      {out}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal on scroll                                                   */
/* ------------------------------------------------------------------ */
export function Reveal({
  children, delay = 0, y = 28, className = "", as = "div", x = 0, blur = true,
}: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string; as?: "div" | "section" | "li"; blur?: boolean }) {
  const M = motion[as];
  const ref = useRef<HTMLDivElement>(null);
  return (
    <M
      ref={ref as never}
      onAnimationComplete={() => { if (ref.current) ref.current.style.filter = "none"; }}
      className={className}
      initial={{ opacity: 0, y, x, filter: blur ? "blur(10px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/* Words that rise one-by-one */
export function SplitWords({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 6 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}{i < text.split(" ").length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Spotlight + 3D tilt card                                            */
/* ------------------------------------------------------------------ */
export function TiltCard({ children, className = "", tilt = 6, style }: { children: ReactNode; className?: string; tilt?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * r.width}px`);
    el.style.setProperty("--my", `${py * r.height}px`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${(px - 0.5) * tilt}deg) translateZ(0)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spot transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Count-up number                                                     */
/* ------------------------------------------------------------------ */
export function CountUp({ to, duration = 1.4, suffix = "" }: { to: number; duration?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0, s = 0;
    const tick = (ts: number) => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / (duration * 1000), 1);
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/* ------------------------------------------------------------------ */
/* Scroll progress bar + cursor glow                                   */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      style={{ scaleX: x }}
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-violet via-rose to-neon shadow-[0_0_14px_rgba(178,122,255,0.9)]"
    />
  );
}

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e: globalThis.PointerEvent) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      el.style.transform = `translate3d(${cx - 250}px, ${cy - 250}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[500px] w-[500px] rounded-full opacity-70 md:block"
      style={{ background: "radial-gradient(circle, rgba(178,122,255,0.14), rgba(255,83,111,0.05) 45%, transparent 70%)" }}
    />
  );
}

/* Eyebrow label */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="mono-label inline-flex items-center gap-2.5 !text-violet">
      <i className="relative inline-block h-1.5 w-1.5 rounded-full bg-rose">
        <i className="absolute inset-0 rounded-full bg-rose" style={{ animation: "ripple 2s ease-out infinite" }} />
      </i>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Corrupted-text heading                                              */
/* Starts fully corrupted, decodes left to right, then glitches        */
/* a letter or two now and then. Each letter keeps its real width,     */
/* so the layout never jumps while characters are swapped.             */
/* ------------------------------------------------------------------ */
const GLYPHS = "▓▒░█▌▐#@$%&?/\\<>{}01ΣΔΩ∇λ";
const randGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export function GlitchText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // bad[i] = glyph currently shown instead of the real letter (or null)
  const [bad, setBad] = useState<(string | null)[]>(() => (reduce ? text.split("").map(() => null) : text.split("").map(randGlyph)));

  useEffect(() => {
    if (reduce) return;
    const timers: number[] = [];
    let raf = 0;
    let decoded = false;
    const start = performance.now() + delay;
    const DUR = 1500;

    // 1) decode from the corrupted version
    const tick = () => {
      const p = Math.min(Math.max((performance.now() - start) / DUR, 0), 1);
      const fixed = Math.floor(p * text.length);
      setBad(text.split("").map((_, i) => (i < fixed ? null : randGlyph())));
      if (p < 1) raf = requestAnimationFrame(tick);
      else { decoded = true; setBad(text.split("").map(() => null)); }
    };
    raf = requestAnimationFrame(tick);

    // 2) occasional short glitch bursts after it has decoded
    const burst = () => {
      if (decoded) {
        const hits = new Set<number>();
        const n = 1 + Math.floor(Math.random() * 2);
        while (hits.size < n) hits.add(Math.floor(Math.random() * text.length));
        let k = 0;
        const flick = () => {
          if (k++ < 5) {
            setBad(text.split("").map((_, i) => (hits.has(i) ? randGlyph() : null)));
            timers.push(window.setTimeout(flick, 60));
          } else setBad(text.split("").map(() => null));
        };
        flick();
      }
      timers.push(window.setTimeout(burst, 3200 + Math.random() * 2800));
    };
    timers.push(window.setTimeout(burst, DUR + delay + 2500));

    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, [text, delay, reduce]);

  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden className="relative inline-block">
          <span className={bad[i] ? "opacity-0" : ""}>{c}</span>
          {bad[i] && (
            <span className="absolute inset-0 text-center" style={{ textShadow: "2px 0 rgba(255,83,111,.85), -2px 0 rgba(77,232,255,.85)" }}>
              {bad[i]}
            </span>
          )}
        </span>
      ))}
    </span>
  );
}
