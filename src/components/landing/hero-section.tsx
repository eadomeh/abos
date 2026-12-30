import { ArrowRight, Check, ChevronDown, MessageCircle, PackageCheck, Sparkles, Zap } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";
import { Button } from "@/components/ui/button";

const TICKER = ["Customers", "Conversations", "Intelligence", "Automation", "Operations"] as const;

function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <div className="hero-aurora absolute inset-[8%] rounded-full" />
      <div className="hero-orbit hero-orbit-one absolute inset-[4%] rounded-full border border-[#6d28d9]/15" />
      <div className="hero-orbit hero-orbit-two absolute inset-[15%] rounded-full border border-dashed border-[#0891b2]/25" />
      <div className="hero-orbit hero-orbit-three absolute inset-[25%] rounded-full border border-[#f59e0b]/20" />

      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="hero-core relative grid size-28 place-items-center rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(79,70,229,0.24)] ring-1 ring-white/80 sm:size-32">
          <AbosMark className="size-20 sm:size-24" glow />
          <span className="absolute -right-2 -top-2 grid size-8 place-items-center rounded-full bg-[#fbbf24] text-[#172033] shadow-lg">
            <Sparkles className="size-4" />
          </span>
        </div>
      </div>

      <div className="float-card float-card-one absolute left-0 top-[13%] z-20 w-[15.5rem] rounded-3xl border border-white/80 bg-white/90 p-4 shadow-[0_20px_50px_rgba(79,70,229,0.16)] backdrop-blur-md sm:w-[17rem]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#dcfce7] text-[#15803d]">
            <MessageCircle className="size-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#172033]">New WhatsApp message</p>
            <p className="mt-0.5 text-[11px] text-[#6b7280]">Tunde · Lagos</p>
          </div>
          <span className="ml-auto size-2 rounded-full bg-[#22c55e]" />
        </div>
        <p className="mt-3 rounded-2xl rounded-tl-md bg-[#f4f4f5] px-3 py-2 text-xs leading-5 text-[#5b6478]">
          Do you have the black sneakers in size 43?
        </p>
      </div>

      <div className="float-card float-card-two absolute bottom-[12%] right-0 z-20 w-[16.5rem] rounded-3xl border border-white/80 bg-white/95 p-4 shadow-[0_20px_50px_rgba(8,145,178,0.16)] backdrop-blur-md sm:w-[18rem]">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#ede9fe] text-[#6d28d9]">
            <PackageCheck className="size-5" />
          </span>
          <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#15803d]">
            Done
          </span>
        </div>
        <p className="mt-3 text-sm font-semibold text-[#172033]">Order created</p>
        <p className="mt-1 text-xs text-[#6b7280]">Black sneakers · ₦45,000</p>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-[#0891b2]">
          <Check className="size-3.5" /> Customer context attached
        </div>
      </div>

      <div className="absolute right-[8%] top-[8%] z-20 flex items-center gap-2 rounded-full bg-[#172033] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-lg">
        <Zap className="size-3.5 text-[#fbbf24]" /> ABOS is moving
      </div>
      <div className="absolute bottom-[7%] left-[8%] z-20 rounded-full border border-[#6d28d9]/15 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9] shadow-sm">
        One connected system
      </div>
    </div>
  );
}

export function HeroSection() {
  const { openAuth } = useAuthUi();

  return (
    <section id="main" className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-24 size-[28rem] rounded-full bg-[#c4b5fd]/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-10 size-[30rem] rounded-full bg-[#a5f3fc]/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_.96fr] lg:gap-8">
          <div className="relative z-10 max-w-3xl">
            <div className="hero-intro hero-intro-1 inline-flex items-center gap-2 rounded-full border border-[#6d28d9]/15 bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d28d9] shadow-sm backdrop-blur-sm">
              <Sparkles className="size-3.5" />
              AI Business Operating System
            </div>

            <h1 className="hero-intro hero-intro-2 mt-7 font-display text-[clamp(3.2rem,1rem+7vw,7.2rem)] font-semibold leading-[0.91] tracking-[-0.065em] text-[#172033]">
              Your business,
              <span className="mt-2 block bg-gradient-to-r from-[#6d28d9] via-[#4f46e5] to-[#0891b2] bg-clip-text text-transparent">
                in motion.
              </span>
            </h1>

            <p className="hero-intro hero-intro-3 mt-7 max-w-xl text-lede text-[#5b6478]">
              ABOS brings conversations, customer context, intelligence, automation and operations into one beautifully connected workspace for growing African businesses.
            </p>

            <div className="hero-intro hero-intro-4 mt-9 flex w-full max-w-lg flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                size="lg"
                className="h-14 rounded-full bg-gradient-to-r from-[#6d28d9] via-[#4f46e5] to-[#0891b2] px-7 text-sm text-white shadow-[0_14px_30px_rgba(79,70,229,0.26)] hover:shadow-[0_18px_36px_rgba(79,70,229,0.36)]"
                onClick={() => openAuth("signup")}
              >
                Enter ABOS
                <ArrowRight className="ml-3 size-4" />
              </Button>
              <button
                type="button"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#172033]/10 bg-white/80 px-7 text-sm font-semibold text-[#172033] shadow-sm transition-[background-color,box-shadow] hover:bg-white hover:shadow-md"
              >
                See how it works <ChevronDown className="size-4 text-[#6d28d9]" />
              </button>
            </div>

            <div className="hero-intro hero-intro-5 mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#6b7280]">
              <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#22c55e]" /> Built for Africa</span>
              <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#8b5cf6]" /> One operating layer</span>
              <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#06b6d4]" /> Made to move</span>
            </div>
          </div>

          <div className="hero-intro hero-intro-5 relative z-10 lg:-mr-10">
            <HeroVisual />
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-[#172033]/10 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6b7280] sm:mt-20">
          {TICKER.map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-[#8b5cf6]" />{item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
