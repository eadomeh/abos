import { ArrowUpRight } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";

export function SiteFooter() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <footer className="relative z-10 border-t border-[#172033]/10 bg-white/60 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><AbosMark className="size-10" /><div><p className="font-display text-sm font-semibold tracking-[0.24em] text-[#172033]">ABOS</p><p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#6b7280]">African Business OS</p></div></div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#6b7280]">
          <button type="button" onClick={() => go("platform")} className="hover:text-[#6d28d9]">Platform</button>
          <button type="button" onClick={() => go("how-it-works")} className="hover:text-[#6d28d9]">How it works</button>
          <button type="button" onClick={() => go("conversations")} className="hover:text-[#6d28d9]">In action</button>
          <button type="button" onClick={() => go("network")} className="inline-flex items-center gap-1 hover:text-[#6d28d9]">Network <ArrowUpRight className="size-3" /></button>
        </div>
        <p className="text-[10px] uppercase tracking-[0.14em] text-[#94a3b8]">© {new Date().getFullYear()} ABOS · Built for Africa</p>
      </div>
    </footer>
  );
}
