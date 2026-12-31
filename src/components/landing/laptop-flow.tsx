import { useEffect, useState } from "react";
import {
  BarChart3,
  Bell,
  BrainCircuit,
  Check,
  CheckCheck,
  ChevronDown,
  Clock,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  MoreHorizontal,
  Package,
  Pause,
  Play,
  Search,
  ShoppingCart,
  Sparkles,
  UserRound,
  Users,
  Workflow,
} from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const FLOW = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    title: "Message received",
    description: "A customer asks about a product on WhatsApp.",
    icon: MessageCircle,
    color: "emerald",
  },
  {
    id: "context",
    label: "Customer context",
    title: "Context connected",
    description: "ABOS brings the customer, product, and stock into view.",
    icon: UserRound,
    color: "violet",
  },
  {
    id: "business",
    label: "Business",
    title: "Work connected",
    description: "The conversation stays linked to the operating workspace.",
    icon: Workflow,
    color: "cyan",
  },
  {
    id: "action",
    label: "Action",
    title: "Next action created",
    description: "ABOS prepares the reply and the order or task.",
    icon: ShoppingCart,
    color: "amber",
  },
] as const;

const FLOW_COLORS = {
  emerald: "border-emerald-300/30 bg-emerald-300/10 text-emerald-300",
  violet: "border-violet-300/30 bg-violet-300/10 text-violet-300",
  cyan: "border-cyan-300/30 bg-cyan-300/10 text-cyan-300",
  amber: "border-amber-300/30 bg-amber-300/10 text-amber-300",
} as const;

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Conversations", icon: MessageSquare },
  { label: "Customers", icon: Users },
  { label: "Orders", icon: ShoppingCart },
  { label: "AI Agent", icon: BrainCircuit },
  { label: "Analytics", icon: BarChart3 },
] as const;

function FlowArrow({ active }: { active: boolean }) {
  return (
    <div className={cn("film-flow-arrow hidden items-center justify-center px-1 sm:flex", active && "is-active")} aria-hidden="true">
      <span className="film-flow-line" />
      <span className="relative grid size-6 place-items-center rounded-full bg-[#0d1422] text-current">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg>
      </span>
    </div>
  );
}

function WorkspaceSidebar({ active }: { active: number }) {
  const activeLabel = active < 2 ? "Conversations" : active === 2 ? "Customers" : "Orders";
  return (
    <aside className="film-workspace-sidebar hidden md:flex" aria-label="Illustrative ABOS workspace navigation">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-3">
        <AbosMark className="size-7" />
        <span className="text-xs font-bold tracking-tight text-white">ABOS</span>
      </div>
      <nav className="flex-1 space-y-1 px-2 py-3">
        {NAV_ITEMS.map(({ label, icon: Icon }) => (
          <div key={label} className={cn("flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-medium", label === activeLabel ? "border border-emerald-300/20 bg-emerald-300/10 text-emerald-300" : "border border-transparent text-slate-500")}>
            <Icon className="size-3.5 shrink-0" /><span className="truncate">{label}</span>
          </div>
        ))}
      </nav>
      <div className="m-2 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
        <div className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-emerald-400" /><span className="text-[9px] text-slate-400">Sample business</span></div>
      </div>
    </aside>
  );
}

function WorkspaceTopBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0b111c] px-3">
      <div className="flex min-w-0 items-center gap-2">
        <span className="grid size-6 place-items-center rounded-md bg-emerald-400/15 text-emerald-300"><AbosMark className="size-5" /></span>
        <div className="min-w-0"><p className="truncate text-[10px] font-medium text-white">Sample business</p><p className="text-[8px] uppercase tracking-wide text-slate-600">Owner workspace</p></div>
        <ChevronDown className="size-3 text-slate-600" />
      </div>
      <div className="flex items-center gap-2 text-slate-600"><Search className="size-3.5" /><Bell className="size-3.5" /><span className="grid size-6 place-items-center rounded-full bg-slate-700 text-[9px] font-semibold text-white">A</span></div>
    </div>
  );
}

function WorkspaceDashboard({ active }: { active: number }) {
  const showAction = active >= 3;
  return (
    <div className="film-workspace-main min-w-0 flex-1 overflow-hidden">
      <WorkspaceTopBar />
      <div className="film-workspace-content">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div><p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-emerald-300">Operating command center</p><h3 className="mt-1 font-display text-sm font-semibold text-white sm:text-base">Sample business</h3><p className="mt-0.5 text-[9px] text-slate-500">Illustrative workspace data</p></div>
          <span className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[8px] text-slate-500">Live preview</span>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {[
            { label: "Conversations", value: "01", icon: MessageSquare, tone: "text-emerald-300 bg-emerald-300/10" },
            { label: "Orders", value: showAction ? "01" : "—", icon: ShoppingCart, tone: "text-cyan-300 bg-cyan-300/10" },
            { label: "Customers", value: "01", icon: Users, tone: "text-violet-300 bg-violet-300/10" },
            { label: "Open tasks", value: showAction ? "01" : "—", icon: Clock, tone: "text-amber-300 bg-amber-300/10" },
          ].map(({ label, value, icon: Icon, tone }) => (
            <div key={label} className="rounded-xl border border-white/[0.07] bg-white/[0.035] p-2.5">
              <div className="flex items-center justify-between"><span className={cn("grid size-6 place-items-center rounded-lg", tone)}><Icon className="size-3" /></span><span className="text-[8px] text-slate-600">sample</span></div>
              <p className="mt-2 text-sm font-bold text-white">{value}</p><p className="mt-0.5 text-[8px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 gap-2 lg:grid-cols-[1.15fr_.85fr]">
          <section className={cn("film-workspace-panel flex min-h-0 flex-col rounded-xl border p-2.5 transition-colors", active === 0 ? "border-emerald-300/30 bg-emerald-300/[0.04]" : "border-white/[0.07] bg-white/[0.025]")}>
            <div className="mb-2 flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-2"><img src="/avatars/tunde.jpg" alt="" className="size-6 rounded-full object-cover" /><div className="min-w-0"><p className="truncate text-[10px] font-semibold text-white">Tunde · WhatsApp</p><p className="text-[8px] text-emerald-300">online</p></div></div><MoreHorizontal className="size-3.5 text-slate-600" /></div>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5">
              <p className="max-w-[90%] self-start rounded-lg rounded-bl-sm bg-white/[0.07] px-2 py-1.5 text-[9px] leading-4 text-slate-300">Do you have the black sneakers in size 43?</p>
              {active >= 1 ? <p className="max-w-[90%] self-end rounded-lg rounded-br-sm bg-emerald-400/15 px-2 py-1.5 text-[9px] leading-4 text-emerald-100">Yes — 8 pairs in stock. ₦45,000.</p> : null}
              {active >= 3 ? <p className="max-w-[90%] self-end rounded-lg rounded-br-sm bg-violet-400/15 px-2 py-1.5 text-[9px] leading-4 text-violet-100">Friday delivery works. Shall I place the order?</p> : null}
              <div className="mt-1 flex items-center gap-1 text-[8px] text-slate-600"><CheckCheck className="size-3 text-cyan-300" /> Illustrative conversation</div>
            </div>
          </section>

          <section className={cn("film-workspace-panel flex min-h-0 flex-col rounded-xl border p-2.5 transition-colors", active === 1 || active === 2 ? "border-violet-300/30 bg-violet-300/[0.04]" : "border-white/[0.07] bg-white/[0.025]")}>
            <div className="mb-2 flex items-center justify-between"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">Business context</p><Sparkles className="size-3 text-violet-300" /></div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-2"><img src="/avatars/tunde.jpg" alt="" className="size-6 rounded-full object-cover" /><div className="min-w-0"><p className="truncate text-[9px] font-medium text-white">Tunde · Lagos</p><p className="text-[8px] text-slate-500">Customer record</p></div></div>
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-2"><span className="grid size-6 place-items-center rounded-md bg-cyan-300/10 text-cyan-300"><Package className="size-3" /></span><div className="min-w-0"><p className="truncate text-[9px] font-medium text-white">Black sneakers · 43</p><p className="text-[8px] text-slate-500">8 in stock · ₦45,000</p></div></div>
              <div className={cn("rounded-lg border p-2", showAction ? "border-emerald-300/20 bg-emerald-300/[0.07]" : "border-white/[0.06] bg-white/[0.025]")}><div className="flex items-center gap-1.5 text-[8px] font-medium text-slate-400"><span className={cn("size-1.5 rounded-full", showAction ? "bg-emerald-400" : "bg-slate-600")} />{showAction ? "Order created · sample" : "Next action pending"}</div></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function FilmInspector({ active }: { active: number }) {
  const current = FLOW[active] ?? FLOW[0];
  const Icon = current.icon;
  return (
    <aside className="film-inspector hidden xl:flex" aria-label="Current product film scene">
      <div className="border-b border-white/[0.07] px-4 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">Scene inspector</p></div>
      <div className="flex-1 p-4">
        <span className={cn("grid size-9 place-items-center rounded-xl border", FLOW_COLORS[current.color])}><Icon className="size-4" /></span>
        <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">0{active + 1} · {current.label}</p>
        <h3 className="mt-1 font-display text-base font-semibold text-white">{current.title}</h3>
        <p className="mt-2 text-[10px] leading-5 text-slate-400">{current.description}</p>
        <div className="mt-5 space-y-2">
          {FLOW.map((step, index) => <div key={step.id} className="flex items-center gap-2 text-[9px]"><span className={cn("grid size-4 place-items-center rounded-full text-[8px]", index <= active ? "bg-emerald-300/15 text-emerald-300" : "bg-white/[0.06] text-slate-600")}>{index < active ? <Check className="size-2.5" /> : index + 1}</span><span className={index === active ? "text-white" : "text-slate-500"}>{step.label}</span></div>)}
        </div>
      </div>
      <div className="border-t border-white/[0.07] p-4"><p className="text-[9px] leading-4 text-slate-600">Illustrative product film · sample data only</p></div>
    </aside>
  );
}

export function LaptopFlow() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduced) {
      setActive(FLOW.length - 1);
      setPlaying(false);
      return;
    }
    if (!playing) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % FLOW.length), 2600);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  const selectStage = (index: number) => {
    setActive(index);
    setPlaying(false);
  };

  return (
    <section id="how-it-works" className="film-section relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-20 size-[38rem] -translate-x-1/2 rounded-full bg-violet-600/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-scroll-reveal>
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">The ABOS product film</p><h2 className="mt-4 max-w-2xl font-display text-title font-semibold tracking-[-0.045em] text-white sm:text-5xl">A message becomes<br /><span className="bg-gradient-to-r from-emerald-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">connected work.</span></h2><p className="mt-5 max-w-xl text-lede text-slate-400">Watch an illustrative ABOS workspace turn a WhatsApp enquiry into customer context, a business action, and a clear next step.</p></div>
          <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Illustrative product demo</span>
        </div>

        <div className="laptop-stage relative mx-auto mt-12 max-w-[1400px]" data-scroll-reveal>
          <div className="absolute -left-5 top-24 z-20 hidden rotate-[-7deg] rounded-2xl border border-white/10 bg-[#111827]/95 px-4 py-3 shadow-2xl backdrop-blur-md lg:block"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-300">One connected flow</p><p className="mt-1 text-xs text-slate-400">WhatsApp → ABOS → business</p></div>
          <div className="laptop-lid relative mx-auto rounded-[1.4rem] border border-white/10 bg-[#111827] p-2 shadow-[0_36px_100px_rgba(0,0,0,0.5)] sm:rounded-[1.8rem] sm:p-3">
            <span className="absolute left-1/2 top-1 z-20 size-1.5 -translate-x-1/2 rounded-full bg-slate-600" aria-hidden="true" />
            <div className="film-editor overflow-hidden rounded-[0.85rem] border border-white/[0.08] bg-[#080d16] sm:rounded-[1.15rem]">
              <div className="film-editor-toolbar flex h-11 items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0d1422] px-3">
                <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-rose-400/80" /><span className="size-2 rounded-full bg-amber-300/80" /><span className="size-2 rounded-full bg-emerald-400/80" /><span className="ml-2 hidden text-[9px] font-medium text-slate-500 sm:inline">ABOS / Product film</span></div>
                <div className="flex items-center gap-2 text-[9px] text-slate-500"><span className="hidden sm:inline">Workspace preview</span><span aria-live="polite" className={cn("rounded-full px-2 py-1 font-semibold uppercase tracking-wider", playing ? "bg-emerald-300/10 text-emerald-300" : "bg-white/[0.06] text-slate-400")}>{playing ? "Playing" : "Paused"}</span></div>
              </div>

              <div className="film-editor-body grid lg:grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[150px_minmax(0,1fr)_190px]">
                <aside className="film-scene-rail hidden lg:flex" aria-label="Product film scenes">
                  <div className="border-b border-white/[0.07] px-3 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">Scenes</p></div>
                  <div className="flex-1 space-y-1 p-2">{FLOW.map((step, index) => { const Icon = step.icon; return <button key={step.id} type="button" onClick={() => selectStage(index)} aria-current={index === active ? "step" : undefined} className={cn("flex w-full items-center gap-2 rounded-lg border p-2 text-left transition-colors", index === active ? "border-violet-300/25 bg-violet-300/[0.08]" : "border-transparent hover:bg-white/[0.04]")}><span className={cn("grid size-6 shrink-0 place-items-center rounded-md", index === active ? FLOW_COLORS[step.color] : "bg-white/[0.05] text-slate-600")}><Icon className="size-3" /></span><span className="min-w-0"><span className="block text-[8px] text-slate-600">0{index + 1}</span><span className={cn("block truncate text-[9px] font-medium", index === active ? "text-white" : "text-slate-500")}>{step.label}</span></span></button>; })}</div>
                  <div className="m-2 rounded-lg bg-white/[0.03] p-2"><p className="text-[8px] leading-4 text-slate-600">Select a scene to inspect the flow.</p></div>
                </aside>

                <div className="film-preview min-w-0">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] px-3 py-2"><div className="flex items-center gap-2 text-[9px] text-slate-500"><span className="size-1.5 rounded-full bg-emerald-400" /> ABOS workspace</div><span className="text-[8px] uppercase tracking-wider text-slate-600">Desktop preview</span></div>
                  <div className="film-connection-flow hidden items-center gap-1 border-b border-white/[0.07] px-3 py-2 sm:flex" aria-label="Illustrative ABOS connection flow">
                    {FLOW.map((step, index) => {
                      const Icon = step.icon;
                      return <div key={step.id} className="flex min-w-0 flex-1 items-center"><div className={cn("flex min-w-0 items-center gap-1.5 rounded-lg border px-2 py-1.5", index === active ? FLOW_COLORS[step.color] : "border-white/[0.07] bg-white/[0.03] text-slate-500")}><Icon className="size-3 shrink-0" /><span className="truncate text-[8px] font-semibold">{step.label}</span></div>{index < FLOW.length - 1 ? <FlowArrow active={index < active} /> : null}</div>;
                    })}
                  </div>
                  <div className="film-workspace flex min-h-[360px] md:min-h-[410px]">
                    <WorkspaceSidebar active={active} />
                    <WorkspaceDashboard active={active} />
                  </div>
                  <div className="film-mobile-flow flex gap-1 overflow-x-auto border-t border-white/[0.07] p-2 sm:hidden" aria-label="Product film flow">
                    {FLOW.map((step, index) => { const Icon = step.icon; return <div key={step.id} className="flex shrink-0 items-center gap-1"><span className={cn("flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[8px] font-medium", index === active ? FLOW_COLORS[step.color] : "border-white/[0.07] text-slate-600")}><Icon className="size-3" />{step.label}</span>{index < FLOW.length - 1 ? <span className="text-slate-600">→</span> : null}</div>; })}
                  </div>
                </div>

                <FilmInspector active={active} />
              </div>

              <div className="film-timeline border-t border-white/[0.07] bg-[#0d1422] px-3 py-3">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setPlaying((value) => !value)} className="grid size-8 shrink-0 place-items-center rounded-full bg-[#34d399] text-[#062018] shadow-[0_6px_16px_rgba(52,211,153,0.2)]" aria-label={playing ? "Pause product film" : "Play product film"} aria-pressed={playing}>{playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}</button>
                  <div className="min-w-0 flex-1"><div className="mb-2 flex items-center justify-between gap-2 text-[8px] text-slate-600"><span>00:0{active + 1} / 00:04</span><span className="truncate">{(FLOW[active] ?? FLOW[0]).title}</span></div><div className="flex gap-1">{FLOW.map((step, index) => <button key={step.id} type="button" onClick={() => selectStage(index)} className="group relative h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]" aria-label={`Show ${step.label} scene`}><span className={cn("absolute inset-y-0 left-0 rounded-full transition-[width] duration-500", index < active ? "w-full bg-emerald-400/70" : index === active ? "w-full bg-gradient-to-r from-violet-400 to-cyan-300" : "w-0")} /></button>)}</div></div>
                  <span className="hidden text-[8px] uppercase tracking-wider text-slate-600 sm:inline">04 scenes</span>
                </div>
              </div>
            </div>
          </div>
          <div className="film-laptop-base relative mx-auto h-5 w-[106%] sm:h-7" aria-hidden="true"><div className="absolute inset-x-0 top-0 h-full rounded-b-[1.2rem] bg-gradient-to-b from-slate-300 to-slate-600 shadow-[0_18px_24px_rgba(0,0,0,0.35)]" /><div className="absolute left-1/2 top-0 h-2 w-24 -translate-x-1/2 rounded-b-xl bg-slate-500/70" /></div>

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Choose a product film scene">
            {FLOW.map((step, index) => { const Icon = step.icon; return <button key={step.id} type="button" onClick={() => selectStage(index)} aria-current={index === active ? "step" : undefined} className={cn("flex items-center gap-2 rounded-2xl border px-3 py-3 text-left transition-all", index === active ? "border-violet-300/30 bg-white/[0.08] shadow-lg" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]")}><Icon className={cn("size-4 shrink-0", index <= active ? "text-violet-300" : "text-slate-600")} /><span><span className="block text-[9px] font-semibold uppercase tracking-wider text-slate-500">0{index + 1}</span><span className="block text-xs font-semibold text-white">{step.label}</span></span></button>; })}
          </div>
        </div>
      </div>
    </section>
  );
}
