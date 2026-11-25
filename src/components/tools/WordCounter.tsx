import { useMemo, useState } from "react";
import { fieldCls, ghostBtn } from "./ui";

export default function WordCounter() {
  const [text, setText] = useState("");

  const s = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).filter((x) => x.trim()).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
    const minutes = words / 200;
    return {
      words,
      chars: text.length,
      noSpaces: text.replace(/\s/g, "").length,
      sentences,
      paragraphs,
      read: words === 0 ? "0 sec" : minutes < 1 ? `${Math.max(1, Math.round(minutes * 60))} sec` : `${Math.round(minutes)} min`,
    };
  }, [text]);

  const stats = [
    { l: "Words", v: s.words },
    { l: "Characters", v: s.chars },
    { l: "No spaces", v: s.noSpaces },
    { l: "Sentences", v: s.sentences },
    { l: "Paragraphs", v: s.paragraphs },
    { l: "Reading time", v: s.read },
  ];

  return (
    <div className="space-y-3">
      <label htmlFor="wc-in" className="mono-label block">Your text</label>
      <textarea id="wc-in" value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="Type or paste your text here…" className={`${fieldCls} resize-y`} />
      <div className="grid grid-cols-3 gap-2">
        {stats.map((x) => (
          <div key={x.l} className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-center">
            <div className="text-lg font-semibold tabular-nums text-white">{x.v}</div>
            <div className="mono-label !text-[9px]">{x.l}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`${ghostBtn} !py-2 text-xs`} onClick={() => setText((t) => t.toUpperCase())}>UPPER</button>
        <button type="button" className={`${ghostBtn} !py-2 text-xs`} onClick={() => setText((t) => t.toLowerCase())}>lower</button>
        <button type="button" className={`${ghostBtn} !py-2 text-xs`} onClick={() => setText((t) => t.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, a, b) => a + b.toUpperCase()))}>Sentence case</button>
        <button type="button" className={`${ghostBtn} !py-2 text-xs`} onClick={() => setText((t) => t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim())}>Tidy spaces</button>
        <button type="button" className={`${ghostBtn} !py-2 text-xs `} onClick={() => setText("")} disabled={!text}>Clear</button>
      </div>
    </div>
  );
}
