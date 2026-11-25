import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Loader2, QrCode } from "lucide-react";

export default function QRGenerator() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult("");
    try {
      const parsed = new URL(url.trim());
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("URL");
    } catch {
      setError("Please enter a valid link starting with https:// or http://.");
      return;
    }
    setLoading(true);
    try {
      const { default: QRCode } = await import("qrcode");
      const image = await QRCode.toDataURL(url.trim(), { width: 600, margin: 2, errorCorrectionLevel: "M", color: { dark: "#1b1224", light: "#ffffff" } });
      setResult(image);
    } catch {
      setError("This link is too long to encode. Try a shorter one.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <form onSubmit={generate} noValidate className="space-y-3">
        <label className="mono-label block" htmlFor="qr-url">Your link</label>
        <input
          id="qr-url"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://something-great.com"
          className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted/60 focus:border-violet/70 focus:shadow-[0_0_24px_-6px_rgba(178,122,255,0.9)]"
        />
        <button
          disabled={loading}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-rose px-5 py-3 text-sm font-semibold text-[#08080e] transition-all hover:shadow-[0_10px_40px_-8px_rgba(178,122,255,0.8)] disabled:opacity-70"
        >
          {loading ? <><Loader2 size={16} className="animate-spin" /> Generating…</> : <>Generate <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>}
        </button>
      </form>
      <AnimatePresence mode="wait">
        {error && (
          <motion.p key="e" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-rose" role="alert">{error}</motion.p>
        )}
        {result && (
          <motion.div key="r" initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 18 }} className="mt-5 flex flex-col items-center gap-3">
            <img src={result} alt="Generated QR code" className="h-44 w-44 rounded-2xl bg-white p-2 shadow-[0_0_50px_-8px_rgba(178,122,255,0.7)]" />
            <a href={result} download="qr-code.png" className="inline-flex items-center gap-2 text-sm font-medium text-violet hover:text-white"><Download size={15} /> Save PNG</a>
          </motion.div>
        )}
      </AnimatePresence>
      {!result && !error && !loading && (
        <div className="mt-5 grid flex-1 place-items-center rounded-2xl border border-dashed border-white/10 py-6 text-muted">
          <QrCode size={40} className="opacity-30" style={{ animation: "floaty 4s ease-in-out infinite" }} />
        </div>
      )}
    </div>
  );
}
