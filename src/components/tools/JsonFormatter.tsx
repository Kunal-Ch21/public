import { useMemo, useState } from "react";
import { CopyButton, fieldCls, ghostBtn } from "./ui";

const SAMPLE = '{"name":"KCCubes","tools":["qr","token"],"nested":{"ok":true}}';

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState(2);
  const [mode, setMode] = useState<"pretty" | "min">("pretty");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: "" };
    try {
      const parsed = JSON.parse(input);
      return { output: mode === "pretty" ? JSON.stringify(parsed, null, indent) : JSON.stringify(parsed), error: "" };
    } catch (e) {
      return { output: "", error: (e as Error).message };
    }
  }, [input, indent, mode]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="json-in" className="mono-label">Paste JSON</label>
        <button type="button" onClick={() => setInput(SAMPLE)} className="text-xs text-violet hover:text-white">Try a sample</button>
      </div>
      <textarea
        id="json-in"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        spellCheck={false}
        placeholder='{"hello": "world"}'
        className={`${fieldCls} resize-y font-mono`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setMode("pretty")} className={`${ghostBtn} !py-2 text-xs ${mode === "pretty" ? "!border-violet/70 !bg-violet/15" : ""}`}>Format</button>
        <button type="button" onClick={() => setMode("min")} className={`${ghostBtn} !py-2 text-xs ${mode === "min" ? "!border-violet/70 !bg-violet/15" : ""}`}>Minify</button>
        {mode === "pretty" && (
          <select
            aria-label="Indent size"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs outline-none focus:border-violet/70"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        )}
        <CopyButton text={output} className="ml-auto" />
      </div>
      {error ? (
        <p className="rounded-xl border border-rose/30 bg-rose/10 p-3 font-mono text-xs text-rose" role="alert">{error}</p>
      ) : (
        <pre className="max-h-56 min-h-[84px] overflow-auto rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-xs text-neon">
          {output || <span className="text-muted/70">Formatted output shows up here.</span>}
        </pre>
      )}
    </div>
  );
}
