import { useAuthUi } from "@/components/landing/auth-modal";
import { ProductCommandCentre } from "@/components/landing/product-command-centre";

export function HeroSection() {
  const { openAuth } = useAuthUi();

  return (
    <section id="hero" className="mkt-hero">
      <div className="mkt-hero-grid">
        <div className="mkt-copy">
          <p className="mkt-eyebrow">Business operations, connected</p>
          <h1>Every part of your business. Finally connected.</h1>
          <p className="mkt-lede">
            ABOS brings your customers, conversations, products, orders, payments and operations into one intelligent business operating system.
          </p>
          <p className="mkt-position">Built for African businesses. Designed to scale globally.</p>
          <div className="mkt-ctas">
            <button type="button" className="mkt-btn mkt-btn-primary" onClick={() => openAuth("signup")}>
              Get started
            </button>
            <button
              type="button"
              className="mkt-btn mkt-btn-secondary"
              onClick={() => document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore the platform
            </button>
          </div>
        </div>
        <ProductCommandCentre />
      </div>
      <div className="mkt-bridge" aria-hidden="true" />
    </section>
  );
}
