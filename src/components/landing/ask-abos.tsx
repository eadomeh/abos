import { ArrowUp, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ASK_SUGGESTIONS, replyToAbos } from "@/components/landing/chat-data";
import { cn } from "@/lib/utils";

type Line = { id: string; side: "user" | "abos"; text: string };

const WELCOME: Line = {
  id: "welcome",
  side: "abos",
  text: "Hi! I'm the ABOS website guide. Ask what ABOS does, how it works, or how to get started or sign in. I help with ABOS itself, not individual business advice.",
};

export function AskAbos() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lines, setLines] = useState<Line[]>([WELCOME]);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
  }, [lines, typing, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  function pushReply(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const userLine: Line = { id: crypto.randomUUID(), side: "user", text: trimmed };
    setLines((previous) => [...previous, userLine]);
    setInput("");
    setTyping(true);
    const reply = replyToAbos(trimmed);
    window.setTimeout(() => {
      setLines((previous) => [...previous, { id: crypto.randomUUID(), side: "abos", text: reply.text }]);
      setTyping(false);
    }, 700);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    pushReply(input);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
      <div className={cn("pointer-events-auto flex flex-col items-end gap-3", open ? "w-full max-w-[26rem]" : "w-auto")}>
        {open ? (
          <section className="chat-panel flex h-[min(30rem,calc(100svh-9.5rem))] w-full flex-col overflow-hidden rounded-[1.6rem] border border-white/80 bg-white/95 shadow-[0_24px_80px_rgba(49,46,129,0.22)] backdrop-blur-md" aria-label="ABOS live agent">
            <header className="flex items-center justify-between gap-3 border-b border-[#172033]/10 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative grid size-10 place-items-center rounded-full bg-[#ede9fe] text-[#6d28d9]"><MessageCircle className="size-4" /><span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-[#22c55e] ring-2 ring-white" /></span>
                <div className="min-w-0"><p className="text-sm font-semibold text-[#172033]">ABOS guide</p><p className="text-xs text-[#0891b2]">Website help · About ABOS</p></div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full text-[#6b7280] hover:bg-[#f8f7ff] hover:text-[#172033]" aria-label="Close live chat"><X className="size-4" /></button>
            </header>

            <div ref={scroller} className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
              {lines.map((line) => (
                <div key={line.id} className={cn("flex", line.side === "user" ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-6", line.side === "user" ? "rounded-br-sm bg-[#6d28d9] text-white" : "rounded-bl-sm border border-[#172033]/5 bg-[#f8f7ff] text-[#172033]")}><p>{line.text}</p></div>
                </div>
              ))}
              {typing ? <div className="flex justify-start"><div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[#172033]/5 bg-[#f8f7ff] px-3 py-2"><span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" /><span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" /><span className="typing-dot size-1.5 rounded-full bg-[#8b5cf6]" /></div></div> : null}
            </div>

            <div className="chip-scroll flex gap-2 overflow-x-auto px-4 pb-2">
              {ASK_SUGGESTIONS.map((hint) => <button key={hint} type="button" onClick={() => pushReply(hint)} className="shrink-0 rounded-full border border-[#172033]/10 bg-[#f8f7ff] px-3 py-1.5 text-xs text-[#5b6478] hover:border-[#8b5cf6]/30 hover:text-[#6d28d9]">{hint}</button>)}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#172033]/10 p-3">
              <input ref={field} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about ABOS or signing in" className="h-11 min-w-0 flex-1 rounded-full border border-[#172033]/10 bg-[#f8f7ff] px-4 text-sm text-[#172033] outline-none placeholder:text-[#94a3b8] focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/20" />
              <button type="submit" disabled={!input.trim() || typing} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#6d28d9] text-white disabled:opacity-40" aria-label="Send message"><ArrowUp className="size-4" /></button>
            </form>
          </section>
        ) : null}

        <button type="button" aria-label={open ? "Close ABOS agent" : "Open ABOS agent"} onClick={() => setOpen((value) => !value)} className="ask-fab relative grid size-14 place-items-center rounded-full text-white sm:size-16">
          <span className="ask-fab-ring" aria-hidden="true" />
          {open ? <X className="relative size-7" /> : <MessageCircle className="relative size-7" />}
        </button>
      </div>
    </div>
  );
}
