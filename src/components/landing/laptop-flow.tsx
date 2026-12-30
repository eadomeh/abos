import { useEffect, useState } from "react";
import { ArrowRight, Check, CheckCheck, MessageCircle, PackageCheck, Pause, Play, Sparkles, Zap } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const FLOW = [
  { label: "Message", title: "Message received", description: "A customer reaches out on WhatsApp.", icon: MessageCircle },
  { label: "Context", title: "Context understood", description: "Customer, product and stock come into view.", icon: Sparkles },
  { label: "Action", title: "Next action created", description: "ABOS prepares the reply and the operation.", icon: Zap },
  { label: "Done", title: "Momentum delivered", description: "The conversation moves the business forward.", icon: PackageCheck },
] as const;

function FlowArrow({ active }: { active: boolean }) {
  return (
    <div className={cn("flow-arrow hidden items-center justify-center px-1 lg:flex", active && "is-active")} aria-hidden="true">
      <span className="flow-arrow-line" />
      <ArrowRight className="relative size-4" />
    </div>
  );
}

export function LaptopFlow() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduced) {
      setActive(FLOW.length - 1);
      return;
    }
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % FLOW.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const current = FLOW[active] ?? FLOW[0];
  const CurrentIcon = current.icon;

  return (
    <section id="how-it-works" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 size-[36rem] -translate-x-1/2 rounded-full bg-[#ddd6fe]/35 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="mx-auto max-w-3xl text-center" data-scroll-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0891b2]">The ABOS flight path</p>
          <h2 className="mt-4 font-display text-title font-semibold tracking-[-0.045em] text-[#172033] sm:text-5xl">
            From hello to done.<br /><span className="bg-gradient-to-r from-[#6d28d9] to-[#0891b2] bg-clip-text text-transparent">Watch it move.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lede text-[#6b7280]">
            A laptop-sized look at how ABOS turns a customer conversation into a connected business action.
          </p>
        </div>

        <div className="laptop-stage relative mx-auto mt-14 max-w-5xl" data-scroll-reveal>
          <div className="absolute -left-5 top-20 z-20 hidden rotate-[-8deg] rounded-2xl bg-white px-4 py-3 shadow-[0_16px_36px_rgba(79,70,229,0.16)] ring-1 ring-[#8b5cf6]/10 lg:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9]">One connected flow</p>
            <p className="mt-1 text-xs text-[#6b7280]">Message → context → action</p>
          </div>
          <div className="absolute -right-4 bottom-24 z-20 hidden rotate-[7deg] rounded-2xl bg-[#172033] px-4 py-3 text-white shadow-xl lg:block">
            <p className="flex items-center gap-2 text-xs font-semibold"><Zap className="size-4 text-[#fbbf24]" /> ABOS in motion</p>
          </div>

          <div className="laptop-lid relative mx-auto rounded-[1.4rem] bg-[#172033] p-2 shadow-[0_36px_90px_rgba(49,46,129,0.24)] sm:rounded-[1.8rem] sm:p-3">
            <span className="absolute left-1/2 top-1 z-20 size-1.5 -translate-x-1/2 rounded-full bg-[#64748b]" aria-hidden="true" />
            <div className="laptop-screen overflow-hidden rounded-[0.85rem] bg-[#f8f7ff] sm:rounded-[1.15rem]">
              <div className="flex items-center justify-between gap-3 border-b border-[#172033]/10 bg-white px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#fb7185]" />
                  <span className="size-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="size-2.5 rounded-full bg-[#34d399]" />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">
                  <AbosMark className="size-5" /> ABOS workspace
                </div>
                <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#15803d]">Illustrative</span>
              </div>

              <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-2">
                <div className="rounded-3xl border border-[#172033]/10 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-[#dcfce7] text-[#15803d]"><MessageCircle className="size-5" /></span>
                    <div><p className="text-xs font-semibold text-[#172033]">WhatsApp · Tunde</p><p className="mt-0.5 text-[10px] text-[#6b7280]">Customer message</p></div>
                  </div>
                  <p className="mt-4 rounded-2xl rounded-tl-md bg-[#f4f4f5] px-3 py-3 text-sm leading-5 text-[#5b6478]">Do you have the black sneakers in size 43?</p>
                  <div className="mt-3 flex items-center gap-2 text-[10px] font-medium text-[#15803d]"><CheckCheck className="size-3.5" /> Delivered</div>
                </div>

                <FlowArrow active={active > 0} />
                <ArrowRight className="mx-auto size-5 rotate-90 text-[#8b5cf6] lg:hidden" aria-hidden="true" />

                <div className={cn("relative rounded-3xl border p-4 text-center shadow-sm transition-colors duration-500 sm:p-5", active > 0 ? "border-[#8b5cf6]/30 bg-[#f5f3ff]" : "border-[#172033]/10 bg-white")}>
                  <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-white shadow-[0_10px_24px_rgba(79,70,229,0.16)]">
                    <AbosMark className="size-11" glow />
                  </div>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d28d9]">ABOS thinking</p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#172033]">{current.title}</p>
                  <p className="mx-auto mt-2 max-w-[15rem] text-xs leading-5 text-[#6b7280]">{current.description}</p>
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-[#0891b2]"><CurrentIcon className="size-3.5" /> {current.label} stage</div>
                </div>

                <FlowArrow active={active > 2} />
                <ArrowRight className="mx-auto size-5 rotate-90 text-[#0891b2] lg:hidden" aria-hidden="true" />

                <div className={cn("rounded-3xl border p-4 shadow-sm transition-colors duration-500 sm:p-5", active > 2 ? "border-[#22c55e]/30 bg-[#f0fdf4]" : "border-[#172033]/10 bg-white")}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-[#ede9fe] text-[#6d28d9]"><PackageCheck className="size-5" /></span>
                    <span className={cn("rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider", active > 2 ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f4f4f5] text-[#6b7280]")}>{active > 2 ? "Complete" : "Waiting"}</span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#172033]">Order created</p>
                  <p className="mt-1 text-xs text-[#6b7280]">Black sneakers · ₦45,000</p>
                  <div className={cn("mt-4 flex items-center gap-2 text-[11px] font-medium", active > 2 ? "text-[#15803d]" : "text-[#6b7280]")}><Check className="size-3.5" /> Context attached</div>
                </div>
              </div>

              <div className="border-t border-[#172033]/10 bg-white px-4 py-4 sm:px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 text-xs text-[#6b7280]"><span className="size-2 rounded-full bg-[#8b5cf6]" /><span className="font-medium text-[#172033]">{current.title}</span><span>· illustrative product flow</span></div>
                  <button type="button" onClick={() => setPlaying((value) => !value)} className="inline-flex w-fit items-center gap-2 rounded-full border border-[#172033]/10 bg-[#f8f7ff] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#5b6478] hover:text-[#6d28d9]" aria-pressed={!playing}>
                    {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}{playing ? "Pause flow" : "Play flow"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop-base relative mx-auto h-5 w-[106%] sm:h-7" aria-hidden="true">
            <div className="absolute inset-x-0 top-0 h-full rounded-b-[1.2rem] bg-gradient-to-b from-[#c7d2fe] to-[#94a3b8] shadow-[0_18px_24px_rgba(49,46,129,0.18)]" />
            <div className="absolute left-1/2 top-0 h-2 w-24 -translate-x-1/2 rounded-b-xl bg-[#94a3b8]/70" />
          </div>

          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Choose an operating stage">
            {FLOW.map((step, index) => {
              const Icon = step.icon;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => { setActive(index); setPlaying(false); }}
                  aria-current={index === active ? "step" : undefined}
                  className={cn("flex items-center gap-2 rounded-2xl border px-3 py-3 text-left transition-all", index === active ? "border-[#8b5cf6]/30 bg-white shadow-md" : "border-[#172033]/10 bg-white/60 hover:bg-white")}
                >
                  <Icon className={cn("size-4 shrink-0", index <= active ? "text-[#6d28d9]" : "text-[#94a3b8]")} />
                  <span><span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">0{index + 1}</span><span className="block text-xs font-semibold text-[#172033]">{step.label}</span></span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
