const MODULES = ["Inbox", "Customers", "Catalogue", "Orders", "Tasks"] as const;

export function ProductCommandCentre() {
  return (
    <div className="mkt-console" aria-hidden="true">
      <div className="mkt-console-bar">
        <div className="mkt-console-brand">
          <span className="mkt-console-dot" />
          <span>Ada’s Atelier</span>
        </div>
        <p className="mkt-console-label">Illustrative workspace preview</p>
      </div>

      <div className="mkt-console-body">
        <ul className="mkt-rail">
          {MODULES.map((name) => (
            <li key={name} className={name === "Inbox" ? "is-active" : undefined}>
              {name}
            </li>
          ))}
        </ul>

        <div className="mkt-inbox">
          <p className="mkt-kicker">Conversations</p>
          <article className="mkt-thread is-selected">
            <header>
              <strong>Amaka O.</strong>
              <span>WhatsApp</span>
            </header>
            <p>Hi, is the black one available, and can it come to Ikeja?</p>
          </article>
          <article className="mkt-thread">
            <header>
              <strong>Tunde B.</strong>
              <span>Earlier</span>
            </header>
            <p>Can I pay by transfer?</p>
          </article>
          <article className="mkt-thread mkt-thread-quiet">
            <header>
              <strong>Chioma E.</strong>
              <span>Yesterday</span>
            </header>
            <p>Please keep one aside if it is still in the catalogue.</p>
          </article>
        </div>

        <aside className="mkt-context">
          <p className="mkt-kicker">Customer context</p>
          <h3>Amaka Okafor</h3>
          <p className="mkt-note">Same person as last week’s thread. Nothing is confirmed yet.</p>
          <dl>
            <div>
              <dt>Catalogue</dt>
              <dd>Black variant on file</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>Availability check required</dd>
            </div>
            <div>
              <dt>Order</dt>
              <dd>Draft order · awaiting confirmation</dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>Transfer claim pending verification</dd>
            </div>
            <div>
              <dt>Handoff</dt>
              <dd>Human review required</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
