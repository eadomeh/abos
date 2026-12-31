import { ArrowRight, Sparkles } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";
import { Button } from "@/components/ui/button";

export function VisionSection() {
  const { openAuth } = useAuthUi();
  return (
    <section className="relative bg-[#070b14] px-5 pb-24 pt-4 sm:px-8 sm:pb-32">
      <div className="vision-panel relative mx-auto max-w-[1280px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#312e81] via-[#4c1d95] to-[#083344] px-6 py-14 text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:px-12 sm:py-20" data-scroll-reveal>
        <div className="vision-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border border-white/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-5 -top-10 size-52 rounded-full border border-dashed border-cyan-300/25" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm"><Sparkles className="size-3.5 text-amber-300" /> One connected operating layer</span>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,1rem+5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em]">One business.<br />One connected<br />operating layer.</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Meet ABOS: one connected place for the conversations, context and actions that keep your business moving.</p>
            <Button type="button" size="lg" className="mt-8 h-14 rounded-full bg-[#34d399] px-7 text-sm text-[#062018] shadow-[0_14px_30px_rgba(0,0,0,0.2)] hover:bg-[#6ee7b7]" onClick={() => openAuth("signup")}>Get started <ArrowRight className="ml-3 size-4" /></Button>
          </div>
          <div className="hidden lg:block"><div className="grid size-40 place-items-center rounded-[2.5rem] bg-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-1 ring-white/20 backdrop-blur-sm"><AbosMark className="size-28" glow /></div></div>
        </div>
      </div>
    </section>
  );
}
