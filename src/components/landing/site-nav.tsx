import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AbosMark } from "@/components/landing/abos-mark";
import { useAuthUi } from "@/components/landing/auth-modal";

const LINKS = [
  { id: "platform", label: "Product" },
  { id: "whatsapp-demo", label: "Solutions" },
  { id: "showcase", label: "How it works" },
  { id: "system", label: "Resources" },
] as const;

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SiteNav({ onLogin }: { onLogin?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { openAuth } = useAuthUi();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const pendingScroll = useRef<string | null>(null);

  useEffect(() => {
    if (menuOpen || !pendingScroll.current) return;
    const id = pendingScroll.current;
    pendingScroll.current = null;
    scrollTo(id);
  }, [menuOpen]);

  const go = (id: string) => {
    if (!menuOpen) {
      scrollTo(id);
      return;
    }
    pendingScroll.current = id;
    setMenuOpen(false);
  };

  const signIn = () => {
    setMenuOpen(false);
    if (onLogin) onLogin();
    else openAuth("signin");
  };

  const start = () => {
    setMenuOpen(false);
    openAuth("signup");
  };

  return (
    <header className="mkt-nav">
      <a href="#main" className="mkt-skip">
        Skip to content
      </a>
      <div className="mkt-nav-inner">
        <button type="button" onClick={() => go("main")} className="mkt-brand" aria-label="Go to ABOS home">
          <AbosMark className="h-9 w-auto" />
          <span>ABOS</span>
        </button>

        <nav className="mkt-links" aria-label="Primary">
          {LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => go(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="mkt-nav-actions">
          <button type="button" className="mkt-text-btn" onClick={signIn}>
            Sign in
          </button>
          <button type="button" className="mkt-btn mkt-btn-primary" onClick={start}>
            Get started
          </button>
          <button
            type="button"
            className="mkt-menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="site-nav-menu"
            ref={menuButtonRef}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="site-nav-menu" className="mkt-drawer">
          {LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => go(link.id)}>
              {link.label}
            </button>
          ))}
          <button type="button" onClick={signIn}>
            Sign in
          </button>
          <button type="button" className="mkt-btn mkt-btn-primary" onClick={start}>
            Get started
          </button>
        </div>
      ) : null}
    </header>
  );
}
