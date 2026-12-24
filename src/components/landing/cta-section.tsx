import { useAuthUi } from "@/components/landing/auth-modal";

export function CtaSection() {
  const { openAuth } = useAuthUi();

  return (
    <section id="get-started" className="mkt-cta scroll-mt-20" aria-labelledby="cta-title">
      <div className="mkt-cta-inner">
        <h2 id="cta-title">Get started with ABOS</h2>
        <p>Create an account to open the workspace. Sign in if you already have one. This does not start a priced plan.</p>
        <div>
          <button type="button" className="mkt-btn mkt-btn-primary" onClick={() => openAuth("signup")}>
            Get started
          </button>
          <button type="button" className="mkt-text-btn" onClick={() => openAuth("signin")}>
            Sign in
          </button>
        </div>
      </div>
    </section>
  );
}
