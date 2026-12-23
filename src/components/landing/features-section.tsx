import { BrainCircuit, MessageCircle, ShoppingBag } from "lucide-react";

const MODULES = [
  "Conversations",
  "Customers",
  "Leads",
  "Products",
  "Orders",
  "Payment review · inside Orders",
  "AI Agent",
  "Tasks",
  "Analytics",
] as const;

export function FeaturesSection() {
  return (
    <section id="platform" className="mkt-platform scroll-mt-20" aria-labelledby="platform-title">
      <div className="mkt-platform-fade-in" aria-hidden="true" />
      <div className="mkt-platform-inner">
        <header className="mkt-platform-intro">
          <p className="mkt-platform-eyebrow">The ABOS platform</p>
          <h2 id="platform-title">The business has many moving parts. ABOS brings them together.</h2>
          <p>
            Customer conversations, business records, commerce operations and intelligent workflows should not live in
            disconnected systems. ABOS brings the important work into one connected operating environment.
          </p>
        </header>

        <div className="mkt-platform-layers">
          <article className="mkt-layer mkt-layer-lead">
            <div className="mkt-layer-copy">
              <p className="mkt-layer-kicker">
                <MessageCircle aria-hidden="true" />
                Customer relationships
              </p>
              <h3>Every conversation has a customer behind it. Keep the context together.</h3>
              <p>
                Conversations, customer records and leads sit in one workspace. A person can be viewed with related
                orders, open tasks and the thread that started the work.
              </p>
              <ul>
                <li>Conversations</li>
                <li>Customers</li>
                <li>Leads</li>
              </ul>
            </div>
            <div className="mkt-preview" aria-hidden="true">
              <p className="mkt-preview-label">Illustrative product preview</p>
              <div className="mkt-preview-split">
                <div>
                  <p className="mkt-preview-meta">Conversation</p>
                  <p className="mkt-preview-line">Can you still help me with this order?</p>
                  <p className="mkt-preview-quiet">Context stays with the customer record.</p>
                </div>
                <div>
                  <p className="mkt-preview-meta">Customer</p>
                  <p className="mkt-preview-name">Sample customer</p>
                  <p className="mkt-preview-chip">Open lead</p>
                  <p className="mkt-preview-chip">Related order · not confirmed</p>
                  <p className="mkt-preview-chip">Follow-up still open</p>
                </div>
              </div>
              <p className="mkt-preview-note">Sample layout. Not a live customer, identity match, or history.</p>
            </div>
          </article>

          <article className="mkt-layer">
            <div className="mkt-layer-copy">
              <p className="mkt-layer-kicker">
                <ShoppingBag aria-hidden="true" />
                Commerce operations
              </p>
              <h3>From product information to order oversight. Keep commerce accountable.</h3>
              <p>
                Catalogue, orders and payment review stay in the same operating layer. A transfer claim is not treated
                as paid until a person verifies it.
              </p>
              <ul>
                <li>Products</li>
                <li>Orders</li>
                <li>Payment review</li>
              </ul>
            </div>
            <div className="mkt-preview" aria-hidden="true">
              <p className="mkt-preview-label">Illustrative product preview</p>
              <p className="mkt-preview-meta">Catalogue</p>
              <p className="mkt-preview-name">Sample product · Black variant</p>
              <p className="mkt-status">Availability check required</p>
              <p className="mkt-status">Draft order · Awaiting confirmation</p>
              <p className="mkt-status mkt-status-hold">Transfer claim pending verification</p>
              <p className="mkt-status mkt-status-hold">Human review required</p>
              <p className="mkt-preview-note">No price, stock count, or settled payment is shown.</p>
            </div>
          </article>

          <article className="mkt-layer">
            <div className="mkt-layer-copy">
              <p className="mkt-layer-kicker">
                <BrainCircuit aria-hidden="true" />
                Intelligence and execution
              </p>
              <h3>Understand what needs attention. Organise the work. Keep people in control.</h3>
              <p>
                The AI Agent workspace, task queue and reporting sit beside the records. People still decide what is
                confirmed.
              </p>
              <ul>
                <li>AI Agent</li>
                <li>Tasks</li>
                <li>Analytics</li>
              </ul>
            </div>
            <div className="mkt-preview" aria-hidden="true">
              <p className="mkt-preview-label">Illustrative product preview</p>
              <p className="mkt-preview-meta">AI Agent · sample prompt</p>
              <p className="mkt-preview-line">What needs attention today?</p>
              <p className="mkt-preview-quiet">Illustrative reply. Not connected to your business.</p>
              <p className="mkt-status">Task · Review an open transfer claim</p>
              <p className="mkt-status">Task · Follow up an open lead</p>
              <p className="mkt-preview-quiet">Reporting shows attention, not a measured result.</p>
            </div>
          </article>
        </div>

        <div className="mkt-modules">
          <p>Modules in the workspace</p>
          <ul>
            {MODULES.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <footer className="mkt-platform-close">
          <p>One business. One connected operating layer.</p>
          <a href="#journey">See the connected business journey</a>
        </footer>
      </div>
      <div className="mkt-platform-fade-out" aria-hidden="true" />
    </section>
  );
}
