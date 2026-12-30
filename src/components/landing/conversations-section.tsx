import { WhatsappThread } from "@/components/landing/whatsapp-thread";

export function ConversationsSection() {
  return (
    <section id="conversations" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <WhatsappThread />
      </div>
    </section>
  );
}
