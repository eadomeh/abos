const STEPS = [
  ["01", "Capture", "A message lands in Conversations. It stays on the thread instead of leaving the workspace."],
  ["02", "Context", "Customer, catalogue and order records can sit beside that thread. Looking them up is not confirmation."],
  ["03", "Prepare", "A draft, a lead or a task can be prepared for a person. It does not run past a hold."],
  ["04", "Confirm", "Payment, stock and delivery stay unconfirmed until someone authorised reviews them."],
] as const;

export function ThinkSection() {
  return (
    <section id="system" className="mkt-system scroll-mt-20" aria-labelledby="system-title">
      <div className="mkt-system-inner">
        <header className="mkt-system-intro">
          <p className="mkt-system-eyebrow">How ABOS works</p>
          <h2 id="system-title">The work stays connected to the conversation.</h2>
          <p>
            ABOS is the operating layer under the chat: conversations, customer and catalogue context, orders, tasks and a person who confirms the sensitive step.
          </p>
        </header>
        <ol className="mkt-system-steps">
          {STEPS.map(([number, title, body], index) => (
            <li key={number}>
              <span>{number}</span>
              <strong>{title}</strong>
              <p>{body}</p>
              {index < STEPS.length - 1 ? <i aria-hidden="true" /> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
