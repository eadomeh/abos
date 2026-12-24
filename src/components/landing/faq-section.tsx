import { useId, useState } from "react";

const ITEMS = [
  ["What is ABOS?", "ABOS is an AI business operating system. The workspace includes conversations, customers, leads, products, orders, tasks, an AI Agent workspace and analytics. It is the operating layer around the work, not only a chat window."],
  ["Is ABOS another chatbot?", "No. A conversation is one place work can start. Customer, catalogue and order context can sit beside that thread. A person still confirms sensitive steps."],
  ["Which channels are supported here?", "This website shows an illustrative WhatsApp conversation. It does not claim that Instagram, Messenger or email are connected. Connecting a real WhatsApp business account depends on setup this page cannot complete."],
  ["How does ABOS use business information?", "Teams can keep customer, product and order records in the workspace and look at them next to a conversation. This page does not state a retention period or a legal basis for processing."],
  ["Does ABOS automatically confirm orders?", "No. An order can be prepared as a draft. It stays awaiting confirmation until a person reviews it."],
  ["Does ABOS verify manual bank transfers?", "A transfer claim can be marked pending verification. The AI does not treat a screenshot or a claim as a settled payment. A person reviews it."],
  ["Can a team manage customers, products and tasks?", "Yes. Those are real workspace areas. This page does not claim that a particular role is enforced as read-only in the database."],
  ["What happens when a person needs to review something?", "The sensitive step stays held. Preparing a task or a draft does not complete payment, stock or delivery."],
  ["How does pricing work?", "Public prices are not listed on this website. There is no published free-forever plan, trial length or usage cap here. Get started opens account creation. It is not a priced checkout."],
  ["How do people get started?", "Get started opens account creation. Sign in is for an existing account. An email account may need address verification before sign-in. This page does not create the account by itself."],
] as const;

export function FaqSection() {
  const base = useId();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mkt-faq scroll-mt-20" aria-labelledby="faq-title">
      <div className="mkt-faq-inner">
        <header>
          <p className="mkt-trust-eyebrow">Questions</p>
          <h2 id="faq-title">What to know before you create an account.</h2>
        </header>
        <div className="mkt-faq-list">
          {ITEMS.map(([question, answer], index) => {
            const expanded = open === index;
            const panelId = `${base}-panel-${index}`;
            const buttonId = `${base}-button-${index}`;
            return (
              <div key={question} className="mkt-faq-item">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    {question}
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p id="pricing" className="mkt-price-note">
          Early access on this page means creating an account. It does not publish a price, a discount, or a promise of unlimited use.
        </p>
      </div>
    </section>
  );
}
