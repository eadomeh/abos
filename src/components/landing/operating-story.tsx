import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, PackageCheck, Sparkles, UserRound, Workflow } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    id: "listen",
    label: "Listen",
    title: "A message arrives.",
    description: "A customer says hello on WhatsApp. ABOS keeps the conversation in context, not in another disconnected inbox.",
    icon: MessageCircle,
    color: "violet",
  },
  {
    id: "understand",
    label: "Understand",
    title: "Context clicks into place.",
    description: "Customer history, products, stock and preferences come together to give the next reply a solid foundation.",
    icon: UserRound,
    color: "cyan",
  },
  {
    id: "decide",
    label: "Decide",
    title: "The business thinks forward.",
    description: "ABOS uses the available business context to shape a useful response and identify the right next action.",
    icon: Sparkles,
    color: "amber",
  },
  {
    id: "act",
    label: "Act",
    title: "Momentum, not busywork.",
    description: "The reply goes out and the order, hold or task stays connected to the customer and the operation.",
    icon: PackageCheck,
    color: "green",
  },
] as const;

const COLOR_STYLES = {
  violet: "bg-[#ede9fe] text-[#6d28d9] ring-[#8b5cf6]/20",
  cyan: "bg-[#cffafe] text-[#0e7490] ring-[#06b6d4]/20",
  amber: "bg-[#fef3c7] text-[#b45309] ring-[#f59e0b]/20",
  green: "bg-[#dcfce7] text-[#15803d] ring-[#22c55e]/20",
} as const;

export function OperatingStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reduced || window.innerWidth < 1024) {
      section.style.removeProperty("--story-progress");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      const next = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
      section.style.setProperty("--story-progress", progress.toFixed(4));
      setActive((previous) => (previous === next ? previous : next));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const current = STEPS[active] ?? STEPS[0];
  const CurrentIcon = current.icon;

  return (
    <section id="system" ref={sectionRef} className="story-section relative bg-[#f3f6f5] px-5 py-24 text-[#172033] sm:px-8 lg:h-[320vh] lg:py-0">
      <div className="story-sticky mx-auto max-w-[1280px] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-scroll-reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6d28d9]">The operating story</p>
            <h2 className="mt-3 max-w-2xl font-display text-title font-semibold tracking-[-0.04em] text-[#172033]">
              One conversation. Every moving part.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6b7280]">
            Scroll to follow one customer conversation through the ABOS operating layer.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div className="flex flex-col gap-3" data-scroll-reveal>
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === active;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "group flex items-start gap-4 rounded-3xl border p-4 text-left transition-[background-color,border-color,box-shadow] duration-300",
                    isActive
                      ? "border-[#8b5cf6]/25 bg-white shadow-[0_18px_40px_rgba(79,70,229,0.10)]"
                      : "border-transparent bg-white/45 hover:bg-white/80",
                  )}
                >
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl ring-1", COLOR_STYLES[step.color])}>
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6b7280]">0{index + 1} · {step.label}</span>
                      {isActive ? <span className="size-2 rounded-full bg-[#6d28d9]" /> : null}
                    </span>
                    <span className="mt-1 block font-display text-lg font-semibold text-[#172033]">{step.title}</span>
                    <span className="mt-1 block text-sm leading-5 text-[#6b7280]">{step.description}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="story-canvas relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-[#ede9fe] via-white to-[#cffafe] p-5 shadow-[0_30px_80px_rgba(79,70,229,0.14)] sm:p-8" data-scroll-reveal>
            <div className="story-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d28d9] shadow-sm">
                <span className="size-2 rounded-full bg-[#22c55e]" /> Live operating layer
              </div>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b7280] sm:block">Scroll to explore</span>
            </div>

            <div className="relative z-10 mt-10">
              <svg viewBox="0 0 640 150" className="story-path hidden w-full md:block" aria-hidden="true">
                <defs>
                  <linearGradient id="story-flow-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#8b5cf6" />
                    <stop offset="0.5" stopColor="#0891b2" />
                    <stop offset="1" stopColor="#22c55e" />
                  </linearGradient>
                  <marker id="story-flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#0891b2" />
                  </marker>
                </defs>
                <path d="M20 80 C150 5 210 145 320 80 S490 15 620 80" fill="none" stroke="url(#story-flow-gradient)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" markerEnd="url(#story-flow-arrow)" className="story-path-line" />
              </svg>

              <div className="story-flow relative z-10 grid grid-cols-2 gap-3 md:flex md:items-center md:justify-between md:gap-2">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === active;
                  const isComplete = index < active;
                  return (
                    <Fragment key={step.id}>
                      <div className={cn(
                        "flex min-w-0 items-center gap-3 rounded-2xl border p-3 transition-all duration-300 md:w-[6.5rem] md:flex-col md:gap-2 md:p-4 md:text-center",
                        isActive ? "border-[#8b5cf6]/30 bg-white shadow-[0_12px_28px_rgba(79,70,229,0.14)]" : "border-white/80 bg-white/65",
                      )}>
                        <span className={cn("relative grid size-10 shrink-0 place-items-center rounded-xl", COLOR_STYLES[step.color])}>
                          {isComplete ? <Check className="size-5" /> : <Icon className="size-5" />}
                          {isActive ? <span className="absolute -inset-1 -z-10 animate-ping rounded-xl bg-[#8b5cf6]/10" /> : null}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">0{index + 1}</p>
                          <p className="truncate text-xs font-semibold text-[#172033]">{step.label}</p>
                        </div>
                      </div>
                      {index < STEPS.length - 1 ? (
                        <ArrowRight className={cn("hidden size-4 shrink-0 md:block", index < active ? "text-[#0891b2]" : "text-[#a5b4fc]")} />
                      ) : null}
                    </Fragment>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-8 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_16px_36px_rgba(79,70,229,0.10)] backdrop-blur-sm sm:p-6">
              <div className="flex items-start gap-4">
                <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl ring-1", COLOR_STYLES[current.color])}>
                  <CurrentIcon className="size-6" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d28d9]">ABOS is in {current.label.toLowerCase()} mode</p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#172033]">{current.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#6b7280]">{current.description}</p>
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#ede9fe]">
                <div className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#4f46e5] to-[#06b6d4] transition-[width] duration-500" style={{ width: `${((active + 1) / STEPS.length) * 100}%` }} />
              </div>
            </div>

            <div className="relative z-10 mt-5 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">
              <span className="flex items-center gap-2"><Workflow className="size-3.5 text-[#0891b2]" /> Context stays connected</span>
              <span>{active + 1} / {STEPS.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
