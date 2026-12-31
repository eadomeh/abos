import { WhatsappThread } from "@/components/landing/whatsapp-thread";

export function ConversationsSection() {
  return (
    <section id="conversations" className="relative bg-[#f3f6f5] px-5 py-24 text-[#172033] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <WhatsappThread />
      </div>
    </section>
  );
}
