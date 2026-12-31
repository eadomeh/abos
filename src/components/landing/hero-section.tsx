import { ArrowRight, Check, ChevronDown, MessageCircle, PackageCheck, Sparkles } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";
import { Button } from "@/components/ui/button";

const TICKER = ["Customers", "Conversations", "Products", "Orders", "Payments", "Operations"] as const;

function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto aspect-square w-full max-w-[36rem]" aria-hidden="true">
      <div className="hero-aurora absolute inset-[5%] rounded-full" />
      <div className="hero-orbit hero-orbit-one absolute inset-[3%] rounded-full border border-violet-400/25" />
      <div className="hero-orbit hero-orbit-two absolute inset-[14%] rounded-full border border-dashed border-cyan-300/30" />
      <div className="hero-orbit hero-orbit-three absolute inset-[25%] rounded-full border border-emerald-300/20" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hero-flow-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#34d399"/><stop offset="0.5" stopColor="#8b5cf6"/><stop offset="1" stopColor="#22d3ee"/></linearGradient>
        </defs>
        <path d="M52 206C78 94 176 50 264 82s100 114 54 176-156 82-224 28" fill="none" stroke="url(#hero-flow-gradient)" strokeWidth="2" strokeDasharray="5 9" className="hero-flow-line" />
        <circle cx="52" cy="206" r="5" fill="#34d399" />
        <circle cx="318" cy="258" r="5" fill="#22d3ee" />
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="hero-core relative grid size-36 place-items-center rounded-[2.5rem] bg-[#0d1422]/90 shadow-[0_28px_90px_rgba(99,102,241,0.35)] ring-1 ring-white/15 sm:size-44">
          <AbosMark className="size-28 sm:size-36" glow />
          <span className="absolute -right-3 -top-3 grid size-9 place-items-center rounded-full bg-[#fbbf24] text-[#172033] shadow-lg"><Sparkles className="size-4" /></span>
        </div>
      </div>

      <div className="float-card float-card-one absolute left-0 top-[12%] z-20 w-[15.5rem] rounded-3xl border border-white/10 bg-[#111827]/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-[17rem]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-emerald-400/15 text-emerald-300"><MessageCircle className="size-5" /></span>
          <div><p className="text-xs font-semibold text-white">WhatsApp message</p><p className="mt-0.5 text-[11px] text-slate-400">Tunde · Lagos</p></div>
          <span className="ml-auto size-2 rounded-full bg-emerald-400" />
        </div>
        <p className="mt-3 rounded-2xl rounded-tl-md bg-white/[0.06] px-3 py-2 text-xs leading-5 text-slate-300">Do you have the black sneakers in size 43?</p>
      </div>

      <div className="float-card float-card-two absolute bottom-[11%] right-0 z-20 w-[16.5rem] rounded-3xl border border-white/10 bg-[#111827]/90 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-[18rem]">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-violet-400/15 text-violet-300"><PackageCheck className="size-5" /></span>
          <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">Connected</span>
        </div>
        <p className="mt-3 text-sm font-semibold text-white">Order created</p>
        <p className="mt-1 text-xs text-slate-400">Black sneakers · ₦45,000</p>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-cyan-300"><Check className="size-3.5" /> Customer context attached</div>
      </div>

      <div className="absolute bottom-[6%] left-[7%] z-20 rounded-full border border-white/10 bg-[#0d1422]/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300 shadow-lg backdrop-blur-md">One connected workspace</div>
    </div>
  );
}

export function HeroSection() {
  const { openAuth } = useAuthUi();
  const explore = () => document.getElementById("platform")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <section id="main" className="cinematic-hero relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
      <div className="cinematic-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-48 top-16 size-[32rem] rounded-full bg-violet-600/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-48 top-4 size-[34rem] rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 size-[24rem] rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
          <div className="relative z-10 max-w-3xl">
            <div className="hero-intro hero-intro-1 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-300" /> Business operations, connected
            </div>
            <h1 aria-label="Every part of your business. Finally connected." className="hero-intro hero-intro-2 mt-7 font-display text-[clamp(3rem,1rem+6.8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-white">
              Every part of{" "}<br />your business.{" "}<br />
              <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">Finally connected.</span>
            </h1>
            <p className="hero-intro hero-intro-3 mt-7 max-w-2xl text-lede text-slate-400">
              ABOS brings your customers, conversations, products, orders, payments and operations into one intelligent business operating system.
            </p>
            <p className="hero-intro hero-intro-3 mt-4 text-sm font-medium text-slate-300">Built for African businesses. Designed to scale globally.</p>
            <div className="hero-intro hero-intro-4 mt-9 flex w-full max-w-lg flex-col gap-3 sm:flex-row">
              <Button type="button" size="lg" className="h-14 rounded-full bg-[#34d399] px-7 text-sm text-[#062018] shadow-[0_14px_30px_rgba(52,211,153,0.22)] hover:bg-[#6ee7b7]" onClick={() => openAuth("signup")}>Get started <ArrowRight className="ml-3 size-4" /></Button>
              <button type="button" onClick={explore} className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 text-sm font-semibold text-white transition-[background-color,border-color] hover:border-white/25 hover:bg-white/[0.1]">Explore the platform <ChevronDown className="size-4 text-emerald-300" /></button>
            </div>
          </div>
          <div className="hero-intro hero-intro-5 relative z-10 lg:-mr-10"><HeroVisual /></div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-white/10 py-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:mt-20">
          {TICKER.map((item) => <span key={item} className="flex items-center gap-2"><span className="size-1 rounded-full bg-violet-400" />{item}</span>)}
        </div>
      </div>
    </section>
  );
}
