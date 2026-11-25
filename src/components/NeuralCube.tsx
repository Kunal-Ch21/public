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
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (!inView || touched) return;
    const t = setTimeout(() => setOpen(true), 1400);
    return () => clearTimeout(t);
  }, [inView, touched]);

  return (
    <button
      ref={ref}
      className={`cube-scene ${open ? "is-open" : ""}`}
      onClick={() => { setTouched(true); setOpen((v) => !v); }}
      aria-pressed={open}
      aria-label={open ? "Close the cube" : "Open the cube"}
    >
      <span className="cube-core" />
      <span className="cube-rotator">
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
