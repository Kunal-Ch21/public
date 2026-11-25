import { useState } from "react";
import { Check, Copy } from "lucide-react";

export const fieldCls =
  "w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet/70 focus:shadow-[0_0_24px_-6px_rgba(178,122,255,0.9)]";

export const primaryBtn =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-rose px-5 py-3 text-sm font-semibold text-[#08080e] transition-all hover:shadow-[0_10px_40px_-8px_rgba(178,122,255,0.8)] disabled:opacity-60";

export const ghostBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium transition-all hover:border-violet/60 hover:bg-violet/10 disabled:opacity-50";

/** Small copy-to-clipboard button with a "copied" tick. */
export function CopyButton({ text, label = "Copy", className = "" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setErr(false);
      setTimeout(() => setDone(false), 1500);
    } catch {
      setErr(true);
    }
  }
  return (
    <button type="button" onClick={copy} disabled={!text} className={`${ghostBtn} !px-3 !py-2 text-xs ${className}`}>
      {done ? <Check size={14} className="text-mint" /> : <Copy size={14} />}
      {err ? "Blocked" : done ? "Copied" : label}
    </button>
  );
}

/** Segmented control. */
export function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { id: T; label: string }[] }) {
  return (
    <div className="flex gap-1 rounded-xl border border-white/10 bg-black/30 p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${value === o.id ? "bg-gradient-to-r from-violet to-rose text-[#08080e]" : "text-muted hover:text-white"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
