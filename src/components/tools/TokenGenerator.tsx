import { useState } from "react";
import type { CSSProperties } from "react";
import { Check, Copy, RotateCw } from "lucide-react";
import { Scramble } from "../fx";

function createToken(length: number, symbols: boolean, numbers: boolean) {
  const alphabet =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" + (numbers ? "0123456789" : "") + (symbols ? "!@#$%^&*()-_=+[]{};:,.?" : "");
  let result = "";
  const limit = 256 - (256 % alphabet.length);
  while (result.length < length) {
    const bytes = crypto.getRandomValues(new Uint8Array(length * 2));
    for (const b of bytes) {
      if (b < limit) result += alphabet[b % alphabet.length];
      if (result.length === length) break;
    }
  }
  return result;
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="flex items-center justify-between text-sm">
      {label}
      <span className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-gradient-to-r from-violet to-rose" : "bg-white/15"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${on ? "left-[22px]" : "left-0.5"}`} />
      </span>
    </button>
  );
}

export default function TokenGenerator() {
  const [length, setLength] = useState(32);
  const [symbols, setSymbols] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [token, setToken] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [n, setN] = useState(0);

  function generate() {
    setToken(createToken(length, symbols, numbers));
    setN((v) => v + 1);
    setCopied(false);
    setError("");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
    } catch {
      setError("Clipboard access is blocked. Select the token and copy it manually.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative min-h-[76px] break-all rounded-xl border border-white/10 bg-black/30 p-4 pr-12 font-mono text-sm text-neon" aria-live="polite">
        {token ? <Scramble key={n} text={token} /> : <span className="text-muted/70">Your token will appear here.</span>}
        {token && (
          <button onClick={copy} aria-label={copied ? "Copied" : "Copy token"} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-violet/40">
            {copied ? <Check size={15} className="text-mint" /> : <Copy size={15} />}
          </button>
        )}
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="tk-len" className="mono-label">Length</label>
          <span className="font-mono text-sm">{length} <span className="text-[10px] text-muted">chars</span></span>
        </div>
        <input id="tk-len" type="range" min={8} max={128} value={length} onChange={(e) => setLength(Number(e.target.value))} style={{ "--p": `${((length - 8) / 120) * 100}%` } as CSSProperties} />
      </div>
      <Toggle label="Include numbers" on={numbers} set={setNumbers} />
      <Toggle label="Include symbols" on={symbols} set={setSymbols} />
      <button onClick={generate} className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-rose px-5 py-3 text-sm font-semibold text-[#08080e] transition-all hover:shadow-[0_10px_40px_-8px_rgba(178,122,255,0.8)]">
        <RotateCw size={16} className="transition-transform duration-500 group-hover:rotate-180" /> Generate token
      </button>
      {error && <p className="text-sm text-rose" role="alert">{error}</p>}
    </div>
  );
}
