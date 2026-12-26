import { ShieldCheck } from "lucide-react";

export function TrustSection() {
  return (
    <section id="trust" className="mkt-trust scroll-mt-20" aria-labelledby="trust-title">
      <div className="mkt-trust-inner">
        <header>
          <p className="mkt-trust-eyebrow">Trust</p>
          <h2 id="trust-title">Connect the work. Keep people on the sensitive step.</h2>
          <p>
            ABOS can hold a conversation next to customer context, catalogue information, orders, tasks and reporting.
            Collecting that information and preparing the next step is not the same as confirming a payment, a stock figure or a delivery.
          </p>
        </header>

        <div className="mkt-trust-rule">
          <ShieldCheck aria-hidden="true" />
          <p>Sensitive decisions stay subject to human review. This page does not claim a certification, an uptime guarantee, or a specific encryption standard.</p>
        </div>
      </div>
    </section>
  );
}
