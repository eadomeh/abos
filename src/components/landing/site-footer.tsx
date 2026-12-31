import { ArrowUpRight } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";

export function SiteFooter() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070b14] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><AbosMark className="size-10" /><div><p className="font-display text-sm font-semibold tracking-[0.24em] text-white">ABOS</p><p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">African Business OS</p></div></div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
          <button type="button" onClick={() => go("platform")} className="hover:text-white">Product</button>
          <button type="button" onClick={() => go("system")} className="hover:text-white">Solutions</button>
          <button type="button" onClick={() => go("how-it-works")} className="hover:text-white">How it works</button>
          <button type="button" onClick={() => go("network")} className="inline-flex items-center gap-1 hover:text-white">Resources <ArrowUpRight className="size-3" /></button>
        </div>
        <p className="text-[10px] uppercase tracking-[0.14em] text-slate-600">© {new Date().getFullYear()} ABOS · Built for Africa</p>
      </div>
    </footer>
  );
}
