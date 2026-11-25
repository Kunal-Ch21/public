import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { CSSProperties } from "react";

const faces = ["front", "back", "left", "right", "top", "bottom"];
const marks = ["∇", "σ", "θ", "∑", "λ", "∂"];

/** Click-to-open 3D cube whose tiles pulse like neuron activations. */
export default function NeuralCube() {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const rot = useRef<HTMLSpanElement>(null);
  const hover = useRef(false);
  const inView = useInView(ref, { amount: 0.3 });

  // Continuous rotation. Hover only eases the speed, so the angle is never reset.
  useEffect(() => {
    const el = rot.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 30, speed = 1, last = 0, raf = 0;
    const frame = (ts: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((ts - last) / 1000 || 0.016, 0.05);
      last = ts;
      speed += ((hover.current ? 0.12 : 1) - speed) * Math.min(dt * 4, 1);
      angle = (angle + (360 / 22) * speed * dt) % 360;
      el.style.transform = `rotateX(-24deg) rotateY(${angle}deg)`;
    };
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!inView || touched) return;
    const t = setTimeout(() => setOpen(true), 1400);
    return () => clearTimeout(t);
  }, [inView, touched]);

  return (
    <button
      ref={ref}
      className={`cube-scene ${open ? "is-open" : ""}`}
      onPointerEnter={() => { hover.current = true; }}
      onPointerLeave={() => { hover.current = false; }}
      onClick={() => { setTouched(true); setOpen((v) => !v); }}
      aria-pressed={open}
      aria-label={open ? "Close the cube" : "Open the cube"}
    >
      <span className="cube-core" />
      <span ref={rot} className="cube-rotator">
        {faces.map((f, i) => (
          <span key={f} className={`cube-face f-${f}`}>
            {Array.from({ length: 9 }, (_, j) => (
              <span
                key={j}
                className="cube-tile"
                style={{ "--d": `${((j * 7 + i * 3) % 12) * -0.4}s` } as CSSProperties}
              >
                {j === 4 ? marks[i] : null}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span className="cube-name">
        <b className="text-3xl font-bold tracking-tight md:text-4xl">
          KC<span className="grad-text">Cubes</span>
        </b>
        <small className="mono-label mt-1 !text-white/70">Train · Test · Repeat</small>
      </span>
    </button>
  );
}
