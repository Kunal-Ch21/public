import { useMemo, useState } from "react";
import { CopyButton, fieldCls } from "./ui";

function parseHex(v: string): [number, number, number] | null {
  let h = v.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function toHsl([r, g, b]: [number, number, number]): [number, number, number] {
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  if (d) {
    if (max === R) h = ((G - B) / d) % 6;
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function lum([r, g, b]: [number, number, number]) {
  const f = (c: number) => { const x = c / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
const contrast = (a: [number, number, number], b: [number, number, number]) => {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

export default function ColorConverter() {
  const [hex, setHex] = useState("#b27aff");

  const rgb = useMemo(() => parseHex(hex), [hex]);
  const out = useMemo(() => {
    if (!rgb) return null;
    const [r, g, b] = rgb;
    const [h, s, l] = toHsl(rgb);
    const w = contrast(rgb, [255, 255, 255]);
    const k = contrast(rgb, [0, 0, 0]);
    return {
      hex: `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`,
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${h}, ${s}%, ${l}%)`,
      white: w,
      black: k,
    };
  }, [rgb]);

  const rows = out ? [["HEX", out.hex], ["RGB", out.rgb], ["HSL", out.hsl]] : [];

  return (
    <div className="space-y-3">
      <label htmlFor="col-hex" className="mono-label block">Pick or type a colour</label>
      <div className="flex gap-3">
        <input
          type="color"
          aria-label="Colour picker"
          value={out?.hex ?? "#000000"}
          onChange={(e) => setHex(e.target.value)}
          className="h-[46px] w-14 shrink-0 cursor-pointer rounded-xl border border-white/10 bg-black/30 p-1"
        />
        <input id="col-hex" value={hex} onChange={(e) => setHex(e.target.value)} spellCheck={false} placeholder="#b27aff" className={`${fieldCls} font-mono`} />
      </div>
      {out ? (
        <>
          <div className="grid h-20 place-items-center rounded-2xl border border-white/10 text-sm font-semibold" style={{ background: out.hex, color: out.white >= out.black ? "#fff" : "#000" }}>
            Aa · Sample text
          </div>
          <div className="space-y-2">
            {rows.map(([l, v]) => (
              <div key={l} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 py-1.5 pl-3 pr-1.5">
                <span className="mono-label w-9">{l}</span>
                <span className="flex-1 font-mono text-sm text-neon">{v}</span>
                <CopyButton text={v} label="" className="!px-2.5" />
              </div>
            ))}
          </div>
          <p className="font-mono text-[11px] text-muted">
            Contrast · white text {out.white.toFixed(1)}:1 {out.white >= 4.5 ? "✓" : "✗"} · black text {out.black.toFixed(1)}:1 {out.black >= 4.5 ? "✓" : "✗"}
          </p>
        </>
      ) : (
        <p className="rounded-xl border border-rose/30 bg-rose/10 p-3 text-xs text-rose" role="alert">Enter a hex colour like #b27aff or #fa0.</p>
      )}
    </div>
  );
}
