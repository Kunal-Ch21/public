import { useMemo, useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { CopyButton, fieldCls, ghostBtn, Segmented } from "./ui";

type Kind = "base64" | "url";

function toB64(s: string) {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
function fromB64(s: string) {
  const bin = atob(s.trim().replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export default function Base64Tool() {
  const [kind, setKind] = useState<Kind>("base64");
  const [encode, setEncode] = useState(true);
  const [input, setInput] = useState("");

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      if (kind === "base64") return { output: encode ? toB64(input) : fromB64(input), error: "" };
      return { output: encode ? encodeURIComponent(input) : decodeURIComponent(input), error: "" };
    } catch {
      return { output: "", error: kind === "base64" ? "That isn't valid Base64 text." : "That isn't a valid URL-encoded string." };
    }
  }, [input, kind, encode]);

  return (
    <div className="space-y-3">
      <Segmented value={kind} onChange={setKind} options={[{ id: "base64", label: "Base64" }, { id: "url", label: "URL encode" }]} />
      <div className="flex items-center justify-between">
        <label htmlFor="b64-in" className="mono-label">{encode ? "Plain text" : kind === "base64" ? "Base64 text" : "Encoded text"}</label>
        <button type="button" onClick={() => { setEncode((v) => !v); setInput(output); }} className={`${ghostBtn} !px-3 !py-1.5 text-xs`}>
          <ArrowDownUp size={13} /> {encode ? "Encode" : "Decode"}
        </button>
      </div>
      <textarea
        id="b64-in"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={3}
        spellCheck={false}
        placeholder={encode ? "Type or paste something…" : "Paste the encoded text…"}
        className={`${fieldCls} resize-y font-mono`}
      />
      <div className="flex items-center justify-between">
        <span className="mono-label">Result</span>
        <CopyButton text={output} />
      </div>
      {error ? (
        <p className="rounded-xl border border-rose/30 bg-rose/10 p-3 text-xs text-rose" role="alert">{error}</p>
      ) : (
        <div className="min-h-[76px] break-all rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-xs text-neon" aria-live="polite">
          {output || <span className="text-muted/70">The result shows up here.</span>}
        </div>
      )}
    </div>
  );
}
