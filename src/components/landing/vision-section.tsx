import { ArrowRight, Sparkles } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";
import { Button } from "@/components/ui/button";

export function VisionSection() {
  const { openAuth } = useAuthUi();
  return (
    <section className="px-5 pb-24 pt-4 sm:px-8 sm:pb-32">
      <div className="vision-panel relative mx-auto max-w-[1280px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#6d28d9] via-[#4f46e5] to-[#0891b2] px-6 py-14 text-white shadow-[0_30px_80px_rgba(79,70,229,0.24)] sm:px-12 sm:py-20" data-scroll-reveal>
        <div className="vision-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border border-white/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-5 -top-10 size-52 rounded-full border border-dashed border-white/25" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm"><Sparkles className="size-3.5 text-[#fbbf24]" /> Your next chapter</span>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,1rem+5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em]">Give your business<br />its momentum back.</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/80">Meet ABOS: one connected place for the conversations, context and actions that keep your business moving.</p>
            <Button type="button" size="lg" className="mt-8 h-14 rounded-full bg-white px-7 text-sm text-[#4f46e5] shadow-[0_14px_30px_rgba(23,32,51,0.18)] hover:bg-[#f8f7ff]" onClick={() => openAuth("signup")}>Enter ABOS <ArrowRight className="ml-3 size-4" /></Button>
          </div>
          <div className="hidden lg:block"><div className="grid size-40 place-items-center rounded-[2.5rem] bg-white/15 shadow-[0_20px_50px_rgba(23,32,51,0.18)] ring-1 ring-white/30 backdrop-blur-sm"><AbosMark className="size-28" glow /></div></div>
        </div>
      </div>
    </section>
  );
}
