import { useState } from "react";

const REQUEST = "Hi, is the black one available, and can it come to Ikeja?";

const STAGES = [
  {
    id: "conversation",
    index: "01",
    label: "Conversation",
    module: "WhatsApp",
    status: "Illustrative enquiry · No reply sent",
    explanation:
      "A customer enquiry arrives through WhatsApp. ABOS keeps that message as the start of the work. This preview does not send a reply.",
    facts: [
      { label: "Channel", value: "WhatsApp" },
      { label: "Request", value: REQUEST },
      { label: "Reply", value: "None sent in this illustration" },
    ],
  },
  {
    id: "context",
    index: "02",
    label: "Customer context",
    module: "Customer",
    status: "Illustrative context · Not a verified match",
    explanation:
      "The business can read a few details beside the conversation. Nothing here is a verified identity match, and no purchase history is claimed.",
    facts: [
      { label: "Name on the thread", value: "Amaka O." },
      { label: "What that name is", value: "The name in this sample thread, not a confirmed identity" },
      { label: "Place named", value: "Ikeja, taken from the message" },
      { label: "Earlier purchases", value: "Not shown. This preview does not claim a history." },
    ],
  },
  {
    id: "catalogue",
    index: "03",
    label: "Catalogue and availability",
    module: "Catalogue",
    status: "Availability check required",
    explanation:
      "The black variant named in the message sits next to the thread so someone can check it. Asking for an item is not the same as stock being available.",
    facts: [
      { label: "Item named", value: "Black variant" },
      { label: "Where it came from", value: "The customer’s message" },
      { label: "Quantity on hand", value: "Not shown" },
    ],
  },
  {
    id: "order",
    index: "04",
    label: "Order",
    module: "Orders",
    status: "Draft order · Awaiting confirmation",
    explanation:
      "ABOS can hold a draft around the same request. A draft is not an order the business has confirmed.",
    facts: [
      { label: "What is drafted", value: "Black variant, with Ikeja named as the place" },
      { label: "Order number", value: "None issued" },
      { label: "Confirmation", value: "Not received" },
    ],
  },
  {
    id: "payment",
    index: "05",
    label: "Payment",
    module: "Payments",
    status: "Transfer claim pending verification",
    explanation:
      "A customer may say they have transferred money. ABOS keeps that as a claim. A claim or a screenshot is not proof of settlement.",
    facts: [
      { label: "What is shown", value: "A transfer claim" },
      { label: "Bank confirmation", value: "Not shown" },
      { label: "Settlement", value: "Not shown" },
    ],
  },
  {
    id: "handoff",
    index: "06",
    label: "Delivery and human handoff",
    module: "Handoff",
    status: "Human review required",
    explanation:
      "The follow-up is a person reviewing the thread, the availability check, the draft, and the payment claim together. Delivery is not promised.",
    facts: [
      { label: "Place named", value: "Ikeja" },
      { label: "Route check", value: "Not done" },
      { label: "Delivery promise", value: "None made" },
      { label: "Next owner", value: "A person on the team" },
    ],
  },
] as const;

export function BusinessJourneySection() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active] ?? STAGES[0];
  const atStart = active === 0;
  const atEnd = active === STAGES.length - 1;

  return (
    <section id="journey" className="mkt-journey" aria-labelledby="journey-title">
      <div className="mkt-journey-fade" aria-hidden="true" />
      <div className="mkt-journey-inner">
        <div className="mkt-journey-intro">
          <div>
            <p className="mkt-eyebrow">Connected business journey</p>
            <h2 id="journey-title">One customer request. A connected business response.</h2>
            <p className="mkt-journey-lede">
              A customer conversation should not become another disconnected task. ABOS connects the context, business information, operational decisions and human follow-through around the same customer.
            </p>
          </div>
          <figure className="mkt-journey-request">
            <figcaption>The request this illustration follows</figcaption>
            <blockquote>
              <p>{REQUEST}</p>
            </blockquote>
            <p>Amaka O. · WhatsApp · sample only</p>
          </figure>
        </div>

        <div className="mkt-journey-layout">
          <div className="mkt-journey-rail">
            <p className="mkt-kicker" id="journey-steps-label">
              Six connected stages
            </p>
            <div className="mkt-journey-steps" role="group" aria-labelledby="journey-steps-label">
              {STAGES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={index === active ? "is-selected" : undefined}
                  aria-pressed={index === active}
                  aria-controls="journey-panel"
                  onClick={() => setActive(index)}
                >
                  <span>{item.index}</span>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.status}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mkt-journey-stage">
            <div className="mkt-journey-panel" id="journey-panel">
              <div className="mkt-journey-bar">
                <p>
                  <span className="mkt-console-dot" aria-hidden="true" />
                  Ada’s Atelier
                </p>
                <p>Illustrative demonstration</p>
              </div>
              <div className="mkt-journey-panel-body">
                <article className="mkt-journey-thread">
                  <p className="mkt-kicker">Conversation</p>
                  <header>
                    <strong>Amaka O.</strong>
                    <span>WhatsApp</span>
                  </header>
                  <p>{REQUEST}</p>
                  <p className="mkt-journey-quiet">No reply is sent from this preview.</p>
                </article>
                <div className="mkt-journey-detail" aria-live="polite">
                  <div key={stage.id} className="mkt-journey-detail-body">
                    <p className="mkt-kicker">
                      {stage.index} · {stage.module}
                    </p>
                    <h3>{stage.label}</h3>
                    <p>{stage.explanation}</p>
                    <dl>
                      {stage.facts.map((fact) => (
                        <div key={fact.label}>
                          <dt>{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mkt-journey-status">
                      <span>Operational status</span>
                      {stage.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mkt-journey-move">
              <button type="button" onClick={() => setActive((value) => Math.max(0, value - 1))} disabled={atStart}>
                <span>Previous</span>
                <strong>{atStart ? "Start of the journey" : STAGES[active - 1]?.label}</strong>
              </button>
              <button type="button" onClick={() => setActive((value) => Math.min(STAGES.length - 1, value + 1))} disabled={atEnd}>
                <span>Next</span>
                <strong>{atEnd ? "End of the journey" : STAGES[active + 1]?.label}</strong>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mkt-journey-return" aria-hidden="true" />
    </section>
  );
}
