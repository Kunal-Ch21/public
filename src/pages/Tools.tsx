import type { ReactNode } from "react";
import { Activity, KeyRound, QrCode, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Reveal, TiltCard } from "../components/fx";
import QRGenerator from "../components/tools/QRGenerator";
import TokenGenerator from "../components/tools/TokenGenerator";
import ActivationLab from "../components/tools/ActivationLab";
import GradientDescent from "../components/tools/GradientDescent";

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
      <PageHeader eyebrow="THE LITTLE TOOLBOX" a="Four tools." b="No setup.">
        <p>Two ML visualisers to play with, plus a QR code maker and a token generator. Everything runs right here in your browser. Nothing is uploaded.</p>
      </PageHeader>
      <section className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 pb-12 lg:grid-cols-2">
        <Panel delay={0} icon={Activity} tag="ML · VISUALISER" title="Activation function lab" desc="See how a neuron squashes its input, and what its gradient looks like." color="#b27aff">
          <ActivationLab />
        </Panel>
        <Panel delay={0.1} icon={TrendingDown} tag="ML · OPTIMISATION" title="Gradient descent playground" desc="Roll a ball down a loss curve. Try a big learning rate, or a different start." color="#ff536f">
          <GradientDescent />
        </Panel>
        <Panel delay={0.05} icon={QrCode} tag="UTILITY" title="QR code generator" desc="Paste a link, then save the QR code as an image." color="#4de8ff">
          <QRGenerator />
        </Panel>
        <Panel delay={0.15} icon={KeyRound} tag="UTILITY" title="Random token generator" desc="Choose a length and the characters you want to include." color="#7dffb2">
          <TokenGenerator />
        </Panel>
      </section>
      <p className="mono-label pb-16 text-center">100% client-side · your data stays yours</p>
    </>
  );
}
