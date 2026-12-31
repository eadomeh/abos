import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";
import { Button } from "@/components/ui/button";

const LINKS = [
  { label: "Product", id: "platform" },
  { label: "Solutions", id: "system" },
  { label: "How it works", id: "how-it-works" },
  { label: "Resources", id: "network" },
] as const;

function scrollTo(id: string) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export function SiteNav({ onLogin }: { onLogin?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openAuth } = useAuthUi();

  const go = (id: string) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-2xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#34d399] focus:px-4 focus:py-2 focus:text-[#062018]">Skip to content</a>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <button type="button" onClick={() => go("main")} aria-label="Go to ABOS home" className="flex min-w-0 items-center gap-3 rounded-2xl text-left">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
            <AbosMark className="size-10" glow />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-lg font-semibold tracking-[0.28em] text-white">ABOS</span>
            <span className="hidden truncate text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:block">African Business OS</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => go(link.id)} className="text-sm font-medium text-slate-400 transition-colors hover:text-white">{link.label}</button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => (onLogin ? onLogin() : openAuth("signin"))} className="rounded-full px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:text-white sm:px-4">Sign in</button>
          <Button type="button" size="md" className="hidden h-11 rounded-full bg-[#34d399] px-5 text-sm text-[#062018] shadow-[0_10px_24px_rgba(52,211,153,0.20)] hover:bg-[#6ee7b7] sm:inline-flex" onClick={() => openAuth("signup")}>
            Get started <ArrowRight className="ml-2 size-4" />
          </Button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-[#070b14] px-5 py-5 lg:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col gap-1" aria-label="Mobile navigation">
            {LINKS.map((link) => (
              <button key={link.id} type="button" onClick={() => go(link.id)} className="rounded-2xl px-4 py-3 text-left text-base font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white">{link.label}</button>
            ))}
            <Button type="button" className="mt-3 rounded-full bg-[#34d399] text-[#062018]" onClick={() => { setMenuOpen(false); openAuth("signup"); }}>Get started <ArrowRight className="ml-2 size-4" /></Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
