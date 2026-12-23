import { useState } from "react";

type Step = { module: string; title: string; detail: string; status: string };

type Scenario = {
  id: string;
  name: string;
  kind: string;
  enquiry: string;
  place: string;
  note: string;
  steps: Step[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "retail",
    name: "Product retailers",
    kind: "A product question in a conversation",
    enquiry: "Do you have this in black, and can someone confirm delivery to Ikeja?",
    place: "Ikeja is named only because the sample message says it.",
    note: "A catalogue lookup and a draft are not confirmation of stock, an order, or a delivery.",
    steps: [
      { module: "Conversations", title: "Conversation captured", detail: "The enquiry stays on the thread instead of living only in a chat app.", status: "Illustrative message" },
      { module: "Customers", title: "Customer context, when linked", detail: "A person can open the related customer record. This sample does not claim an identity match or a purchase history.", status: "Not a verified match" },
      { module: "Products", title: "Catalogue consulted", detail: "The black variant named in the message can be looked up. Asking for it is not proof it is available.", status: "Availability check required" },
      { module: "Orders", title: "Draft, not a confirmed order", detail: "The request can sit as a draft until someone confirms it.", status: "Draft order · Awaiting confirmation" },
      { module: "Orders", title: "Delivery stays unpromised", detail: "A place named in a message is not a delivery commitment.", status: "Human review required" },
    ],
  },
  {
    id: "wholesale",
    name: "Wholesale enquiries",
    kind: "A restock request, not a wholesale system",
    enquiry: "Please send the product options for our next restock.",
    place: "No city is treated as a covered market.",
    note: "ABOS does not show wholesale prices, volume discounts, purchase orders, or stock figures here. Those are not claimed capabilities.",
    steps: [
      { module: "Conversations", title: "Multi-item enquiry captured", detail: "The restock request stays as one conversation, even when it names more than one product.", status: "Illustrative message" },
      { module: "Products", title: "Catalogue information beside it", detail: "Relevant product records can be opened. No price or quantity is invented.", status: "No price shown" },
      { module: "Leads", title: "Lead or customer record", detail: "The business can keep a lead or a customer record for the account that asked.", status: "Record only" },
      { module: "Orders", title: "Request remains unconfirmed", detail: "An order request is not a confirmed order.", status: "Awaiting confirmation" },
      { module: "Tasks", title: "Follow-up for a person", detail: "Someone on the team can be given the next step. It does not run itself.", status: "Human review required" },
    ],
  },
  {
    id: "service",
    name: "Service-led businesses",
    kind: "A request to be contacted",
    enquiry: "Can someone contact me about your service?",
    place: "No appointment, calendar, or field dispatch is shown.",
    note: "ABOS does not book appointments, connect a calendar, or schedule technicians in this product. The work is a lead and a follow-up.",
    steps: [
      { module: "Conversations", title: "Conversation captured", detail: "The request to be contacted stays on the thread.", status: "Illustrative message" },
      { module: "Customers", title: "Relevant customer context", detail: "If the person is already a customer, that record can be opened. This sample does not invent a match.", status: "Not a verified match" },
      { module: "Leads", title: "Lead for qualification", detail: "The enquiry can become a lead a person reviews.", status: "Open lead" },
      { module: "Tasks", title: "Follow-up assigned to a person", detail: "A task names who should make contact. Nothing is dispatched automatically.", status: "Task assigned" },
      { module: "Tasks", title: "The task stays visible", detail: "Open work can be tracked. Completing it is still a person’s decision.", status: "Human review required" },
    ],
  },
];

const SHARED = ["Conversations", "Customers", "Leads", "Products", "Orders", "Payment review inside Orders", "AI Agent", "Tasks", "Analytics"];

export function BusinessContextSection() {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const active = SCENARIOS.find((item) => item.id === activeId) ?? SCENARIOS[0];

  return (
    <section id="context" className="mkt-biz scroll-mt-20" aria-labelledby="context-title">
      <div className="mkt-biz-fade-in" aria-hidden="true" />
      <div className="mkt-biz-inner">
        <header className="mkt-biz-intro">
          <p className="mkt-biz-eyebrow">African business context</p>
          <h2 id="context-title">Built around the way business actually happens.</h2>
          <p>
            From a product enquiry to a wholesale request or a service lead, business work should not disappear between
            conversations, records and follow-ups. ABOS brings those responsibilities into one connected operating
            environment.
          </p>
        </header>

        <div className="mkt-biz-layout">
          <div className="mkt-biz-choices" role="group" aria-label="Business contexts">
            {SCENARIOS.map((item) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(item.id)}
                >
                  <span>{item.name}</span>
                  <small>{item.kind}</small>
                </button>
              );
            })}
          </div>

          <article className="mkt-scenario" aria-live="polite">
            <p className="mkt-scenario-kicker">{active.name}</p>
            <blockquote>
              <p>“{active.enquiry}”</p>
            </blockquote>
            <p className="mkt-scenario-place">{active.place}</p>
            <p className="mkt-scenario-disclaimer">
              Illustrative scenario · Not a customer location or geographic coverage claim
            </p>
            <ol className="mkt-sequence">
              {active.steps.map((step) => (
                <li key={`${active.id}-${step.title}`}>
                  <p className="mkt-sequence-module">{step.module}</p>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <p className="mkt-sequence-status">{step.status}</p>
                </li>
              ))}
            </ol>
            <p className="mkt-scenario-note">{active.note}</p>
          </article>
        </div>

        <div className="mkt-shared">
          <div>
            <p className="mkt-biz-eyebrow">The same operating layer</p>
            <h3>The industry changes the question. The system stays the same.</h3>
            <p>
              These examples use the modules already in the workspace. They are not a claim that ABOS covers every
              industry, every country, or a live network of businesses.
            </p>
          </div>
          <ul>
            {SHARED.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mkt-biz-fade-out" aria-hidden="true" />
    </section>
  );
}
