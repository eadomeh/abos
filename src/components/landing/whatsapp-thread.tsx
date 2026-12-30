import { CheckCheck, ChevronRight, MoreHorizontal, Package, Pause, Phone, Play, Search, Sparkles, Video } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { LIVE_THREADS } from "@/components/landing/chat-data";
import { PERSON } from "@/components/landing/people";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const DEMO_THREADS = LIVE_THREADS.slice(0, 5);

function TypingDots() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tr-sm bg-[#ede9fe] px-3 py-2" aria-label="ABOS is typing">
      <span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" />
      <span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" />
      <span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" />
    </div>
  );
}

function ProductCard({ label, meta }: { label: string; meta: string }) {
  return (
    <div className="wa-product-context mb-2 overflow-hidden rounded-xl border border-[#8b5cf6]/10 bg-white/90">
      <div className="flex items-center gap-2 px-2.5 py-2">
        <span className="grid size-9 place-items-center rounded-lg bg-[#ede9fe] text-[#6d28d9]"><Package className="size-4" /></span>
        <div className="min-w-0"><p className="truncate text-xs font-semibold text-[#172033]">{label}</p><p className="truncate text-xs text-[#0891b2]">{meta}</p></div>
      </div>
    </div>
  );
}

export function WhatsappThread() {
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [threadIndex, setThreadIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [shown, setShown] = useState(reduced ? 4 : 1);
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState(reduced);

  const thread = DEMO_THREADS[threadIndex] ?? DEMO_THREADS[0]!;
  const person = PERSON[thread.id];
  const catalog = thread.messages;
  const visible = useMemo(
    () => catalog.slice(0, Math.max(1, Math.min(shown, catalog.length))),
    [catalog, shown],
  );

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      setShown(catalog.length);
      setTyping(false);
      setLead(true);
      return;
    }

    setShown(playing ? 1 : catalog.length);
    setTyping(false);
    setLead(!playing);
    if (!playing || !inView) return;

    let step = 1;
    const timers: number[] = [];
    const play = () => {
      if (step >= catalog.length) {
        timers.push(window.setTimeout(() => {
          setLead(true);
          timers.push(window.setTimeout(() => setThreadIndex((index) => (index + 1) % DEMO_THREADS.length), 2600));
        }, 700));
        return;
      }
      setTyping(true);
      timers.push(window.setTimeout(() => {
        step += 1;
        setShown(step);
        setTyping(false);
        timers.push(window.setTimeout(play, 900));
      }, 850));
    };
    timers.push(window.setTimeout(play, 800));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduced, playing, inView, catalog.length, threadIndex]);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
  }, [visible.length, typing, lead]);

  const selectThread = (index: number) => {
    setThreadIndex(index);
    setPlaying(false);
  };

  return (
    <div ref={stageRef} className="relative mx-auto w-full">
      <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15803d]">WhatsApp, with the business brain</p>
          <h2 className="mt-3 max-w-2xl font-display text-title font-semibold tracking-[-0.045em] text-[#172033]">The conversation that moves the business.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#6b7280]">Same ABOS context as the rest of the platform—stock, delivery and the next action, without a second chatbot.</p>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#172033]/10 bg-white px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5b6478] shadow-sm transition-colors hover:text-[#6d28d9]"
          aria-pressed={!playing}
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Playing" : "Paused"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#ede9fe] via-[#f8f7ff] to-[#cffafe] p-3 shadow-[0_30px_80px_rgba(79,70,229,0.12)] sm:p-6 lg:p-8">
        <div className="wa-light-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="wa-light-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative grid items-center gap-6 lg:grid-cols-[210px_minmax(0,1fr)_230px]">
          <aside className="hidden lg:block" aria-label="Illustrative WhatsApp threads">
            <div className="rounded-[1.6rem] border border-white/80 bg-white/85 p-3 shadow-[0_20px_50px_rgba(79,70,229,0.10)] backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between px-1"><p className="text-xs font-semibold text-[#172033]">Open chats</p><Search className="size-3.5 text-[#94a3b8]" /></div>
              {DEMO_THREADS.map((item, index) => {
                const row = PERSON[item.id];
                const active = index === threadIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectThread(index)}
                    aria-pressed={active}
                    className={cn(
                      "mb-1 flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition-[background-color,box-shadow] duration-150",
                      active ? "bg-[#ede9fe] ring-1 ring-[#8b5cf6]/20" : "hover:bg-[#f8f7ff]",
                    )}
                  >
                    <img src={row.avatar} alt="" className="size-10 rounded-full object-cover ring-2 ring-white" />
                    <div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-medium text-[#172033]">{row.name}<span className="size-1.5 rounded-full bg-[#22c55e]" /></p><p className="truncate text-xs text-[#6b7280]">{row.preview}</p></div>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="abos-wa-light-rig mx-auto w-full max-w-[390px]">
            <div className="abos-wa-light-bezel rounded-[2rem] border border-[#172033]/10 bg-white p-2 shadow-[0_28px_60px_rgba(49,46,129,0.18)]">
              <div className="flex items-center justify-between px-5 pt-2 text-[10px] font-medium text-[#6b7280]"><span>21:12</span><span className="abos-wa-light-island" /><span>ABOS</span></div>

              <div className="mt-1 flex items-center justify-between border-b border-[#172033]/10 bg-white px-3 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img src={person.avatar} alt="" className="size-9 rounded-full object-cover ring-2 ring-[#ede9fe]" />
                  <div className="min-w-0"><p className="flex items-center gap-1.5 text-sm font-semibold text-[#172033]">{person.name}<span className="size-1.5 rounded-full bg-[#22c55e]" /></p><p className="truncate text-[10px] text-[#15803d]">online · via WhatsApp Business</p></div>
                </div>
                <div className="flex items-center gap-3 text-[#6d28d9]"><Video className="size-4" /><Phone className="size-4" /><MoreHorizontal className="size-4" /></div>
              </div>

              <div ref={scroller} className="abos-wa-light-wallpaper flex h-[430px] flex-col justify-end gap-2.5 overflow-y-auto px-3 py-4" aria-live="polite">
                <p className="mx-auto rounded-full bg-white/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6b7280] shadow-sm">Today · ABOS is handling the conversation</p>

                {visible.map((message, index) => (
                  <div key={`${thread.id}-${index}`} className={cn("wa-chat-message flex", message.side === "abos" ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[86%] rounded-2xl px-3 py-2 text-sm leading-5 shadow-sm",
                      message.side === "customer" ? "rounded-tl-sm border border-[#172033]/5 bg-white text-[#172033]" : "rounded-tr-sm bg-[#dcfce7] text-[#172033]",
                    )}>
                      {message.product ? <ProductCard label={thread.productLabel} meta={thread.productMeta} /> : null}
                      <p>{message.text}</p>
                      <p className={cn("mt-1 flex items-center justify-end gap-1 text-[10px]", message.side === "abos" ? "text-[#15803d]" : "text-[#94a3b8]")}>
                        {message.time}{message.side === "abos" ? <CheckCheck className="size-3" /> : null}
                      </p>
                    </div>
                  </div>
                ))}

                {typing ? <div className="flex justify-end"><TypingDots /></div> : null}
                {lead ? (
                  <div className="wa-next-action flex justify-end">
                    <div className="flex items-center gap-2 rounded-2xl rounded-tr-sm bg-[#6d28d9] px-3 py-2 text-[11px] font-semibold text-white shadow-[0_8px_20px_rgba(109,40,217,0.20)]"><Sparkles className="size-3.5 shrink-0 text-[#fbbf24]" />{thread.action}</div>
                  </div>
                ) : null}
              </div>

              <div className="border-t border-[#172033]/10 bg-white px-3 py-2.5">
                <p className="wa-light-caption flex items-center justify-center gap-2 rounded-full bg-[#f8f7ff] px-3 py-2 text-[10px] text-[#6b7280]"><span className="size-1.5 shrink-0 rounded-full bg-[#8b5cf6]" aria-hidden="true" />Illustrative demo · Not a live chat</p>
              </div>
            </div>
          </div>

          <div className="hidden space-y-3 lg:block">
            <div className="rounded-[1.4rem] border border-[#8b5cf6]/15 bg-white/90 p-4 shadow-sm">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9]"><Sparkles className="size-3.5" />Business brain</p>
              <div className="mt-3 space-y-2 font-mono text-[11px] leading-5"><p className="text-[#6d28d9]">$ find_customer(&quot;{person.name}&quot;)</p><p className="text-[#0891b2]">→ {person.city} · {person.product}</p><p className="text-[#6d28d9]">$ search_products(&quot;{person.product.toLowerCase()}&quot;)</p><p className="text-[#0891b2]">→ {thread.productMeta}</p></div>
            </div>
            <div className="rounded-[1.4rem] border border-white/80 bg-white/85 p-4 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">Thread context</p>
              <p className="mt-2 text-sm font-semibold text-[#172033]">{person.name}</p>
              <p className="mt-1 text-xs leading-5 text-[#6b7280]">{person.preview} stays attached to the customer, the SKU and the next action.</p>
              <button type="button" onClick={() => selectThread((threadIndex + 1) % DEMO_THREADS.length)} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6d28d9]">Next thread <ChevronRight className="size-3.5" /></button>
            </div>
          </div>
        </div>

        <div className="chip-scroll relative mt-5 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden" aria-label="Choose an illustrative thread">
          {DEMO_THREADS.map((item, index) => {
            const row = PERSON[item.id];
            return (
              <button key={item.id} type="button" onClick={() => selectThread(index)} aria-pressed={index === threadIndex} className={cn("flex min-w-[168px] items-center gap-2 rounded-2xl border px-2.5 py-2", index === threadIndex ? "border-[#8b5cf6]/30 bg-white shadow-sm" : "border-white/80 bg-white/60")}>
                <img src={row.avatar} alt="" className="size-8 rounded-full object-cover" /><div className="text-left"><p className="text-xs font-medium text-[#172033]">{row.name}</p><p className="text-[10px] text-[#6b7280]">{row.product}</p></div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
