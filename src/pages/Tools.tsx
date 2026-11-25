import type { ReactNode } from "react";
import { Binary, Braces, Fingerprint, KeyRound, Palette, QrCode, Timer, Type } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Reveal, TiltCard } from "../components/fx";
import QRGenerator from "../components/tools/QRGenerator";
import TokenGenerator from "../components/tools/TokenGenerator";
import JsonFormatter from "../components/tools/JsonFormatter";
import Base64Tool from "../components/tools/Base64Tool";
import WordCounter from "../components/tools/WordCounter";
import ColorConverter from "../components/tools/ColorConverter";
import HashGenerator from "../components/tools/HashGenerator";
import PomodoroTimer from "../components/tools/PomodoroTimer";

function Panel({ icon: Icon, tag, title, desc, color, children, delay }: { icon: LucideIcon; tag: string; title: string; desc: string; color: string; children: ReactNode; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard tilt={0} className="glass group h-full rounded-3xl p-6 md:p-7">
        <div className="mb-6 flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110" style={{ color, borderColor: `${color}55`, background: `${color}14`, boxShadow: `0 0 28px -6px ${color}` }}>
            <Icon size={22} />
          </span>
          <div>
            <span className="mono-label" style={{ color }}>{tag}</span>
            <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-0.5 text-sm text-muted">{desc}</p>
          </div>
        </div>
        {children}
      </TiltCard>
    </Reveal>
  );
}

export default function Tools() {
  return (
    <>
      <PageHeader eyebrow="THE LITTLE TOOLBOX" a="Eight tools." b="No setup.">
        <p>Small things I actually reach for: a QR maker, token and hash generators, a JSON formatter, an encoder, a word counter, a colour converter and a focus timer. Everything runs in your browser. Nothing is uploaded.</p>
      </PageHeader>
      <section className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-start gap-6 pb-12 lg:grid-cols-2">
        <Panel delay={0} icon={QrCode} tag="UTILITY" title="QR code generator" desc="Paste a link, then save the QR code as an image." color="#4de8ff">
          <QRGenerator />
        </Panel>
        <Panel delay={0.08} icon={KeyRound} tag="UTILITY" title="Random token generator" desc="Choose a length and the characters you want to include." color="#7dffb2">
          <TokenGenerator />
        </Panel>
        <Panel delay={0} icon={Braces} tag="DEV" title="JSON formatter" desc="Validate, prettify or minify JSON, with clear error messages." color="#ffb04d">
          <JsonFormatter />
        </Panel>
        <Panel delay={0.08} icon={Binary} tag="DEV" title="Base64 & URL encoder" desc="Encode or decode text, including emoji and other Unicode." color="#b27aff">
          <Base64Tool />
        </Panel>
        <Panel delay={0} icon={Type} tag="TEXT" title="Word counter" desc="Words, characters, reading time, plus quick case changes." color="#ff7a4d">
          <WordCounter />
        </Panel>
        <Panel delay={0.08} icon={Palette} tag="DESIGN" title="Colour converter" desc="HEX, RGB and HSL in one place, with a contrast check." color="#ff536f">
          <ColorConverter />
        </Panel>
        <Panel delay={0} icon={Fingerprint} tag="SECURITY" title="Hash generator" desc="SHA-1, SHA-256, SHA-384 and SHA-512 of any text." color="#5aa9ff">
          <HashGenerator />
        </Panel>
        <Panel delay={0.08} icon={Timer} tag="PRODUCTIVITY" title="Focus timer" desc="A simple Pomodoro timer with short and long breaks." color="#f7df1e">
          <PomodoroTimer />
        </Panel>
      </section>
      <p className="mono-label pb-16 text-center">100% client-side · your data stays yours</p>
    </>
  );
}
