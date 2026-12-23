import { ArrowRight } from "lucide-react";

export function VisionSection() {
  return (
    <section className="mkt-vision" aria-labelledby="vision-title">
      <div className="mkt-vision-inner">
        <p className="mkt-vision-eyebrow">The vision</p>
        <h2 id="vision-title">An operating system for the work, not another chatbot.</h2>
        <p>
          ABOS is meant to hold the conversation next to the customer, the catalogue and the next human decision. Automation prepares work. It does not close payment, stock or delivery on its own.
        </p>
        <button
          type="button"
          onClick={() => document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="mkt-vision-next"
        >
          Continue to get started
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
