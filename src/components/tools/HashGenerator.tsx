import { useEffect, useState } from "react";
import { CopyButton, fieldCls } from "./ui";

const ALGOS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;

async function digest(algo: string, text: string) {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function HashGenerator() {
  const [text, setText] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    if (!text) { setHashes({}); setError(""); return; }
    if (!crypto?.subtle) { setError("Hashing needs a secure (https) page."); return; }
    Promise.all(ALGOS.map(async (a) => [a, await digest(a, text)] as const))
      .then((r) => { if (live) { setHashes(Object.fromEntries(r)); setError(""); } })
      .catch(() => live && setError("Could not compute the hash."));
    return () => { live = false; };
  }, [text]);

  return (
    <div className="space-y-3">
      <label htmlFor="hash-in" className="mono-label block">Text to hash</label>
      <textarea id="hash-in" value={text} onChange={(e) => setText(e.target.value)} rows={3} spellCheck={false} placeholder="Type something…" className={`${fieldCls} resize-y font-mono`} />
      {error && <p className="text-sm text-rose" role="alert">{error}</p>}
      <div className="space-y-2">
        {ALGOS.map((a) => (
          <div key={a} className="rounded-xl border border-white/10 bg-black/30 p-2.5 pl-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="mono-label">{a}</span>
              <CopyButton text={hashes[a] ?? ""} />
            </div>
            <div className="break-all font-mono text-[11px] leading-relaxed text-neon">
              {hashes[a] || <span className="text-muted/60">—</span>}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">Hashed with your browser’s built-in Web Crypto. Nothing leaves this page.</p>
    </div>
  );
}
