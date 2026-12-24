import { ShieldCheck } from "lucide-react";

const VIEWS = [
  ["Conversation", "A thread stays attached to the customer record.", "Sample message · not a live customer"],
  ["Order", "A draft can be prepared. It is not a confirmed sale.", "Awaiting confirmation"],
  ["Task", "Follow-up can be queued for a person.", "Open · not completed"],
] as const;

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

        <div className="mkt-proof" aria-labelledby="proof-title">
          <div>
            <p className="mkt-trust-eyebrow" id="proof-title">Product proof</p>
            <h3>One sample situation, three workspace views.</h3>
            <p>Illustrative product preview. Not a live record, a paid order, or confirmed stock.</p>
          </div>
          <ul>
            {VIEWS.map(([title, body, status]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{body}</p>
                <span>{status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
