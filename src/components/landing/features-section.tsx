import type { ReactNode } from "react";
import { ArrowUpRight, Bot, Check, MessageCircle, PackageCheck, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

function FeatureCard({ className, eyebrow, title, description, children, icon: Icon }: {
  className?: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  icon: typeof MessageCircle;
}) {
  return (
    <article className={cn("feature-card group relative overflow-hidden rounded-[1.75rem] border border-[#dce7e2] bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(15,23,42,0.10)] sm:p-7", className)} data-scroll-reveal>
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Icon className="size-5" /></span>
          <ArrowUpRight className="size-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" />
        </div>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">{eyebrow}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-[#172033]">{title}</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#6b7280]">{description}</p>
      </div>
      <div className="relative z-10 mt-6">{children}</div>
    </article>
  );
}

function SamplePanel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl bg-[#0d1422] p-4 text-white shadow-[0_16px_36px_rgba(15,23,42,0.16)]", className)}>
      <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="platform" className="relative bg-[#f3f6f5] px-5 py-24 text-[#172033] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-scroll-reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">The ABOS platform</p>
            <h2 className="mt-4 max-w-3xl font-display text-title font-semibold tracking-[-0.045em] text-[#172033] sm:text-5xl">The business has many moving parts.<br /><span className="text-emerald-700">ABOS brings them together.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6b7280]">Customer conversations, business records, commerce operations and intelligent workflows should not live in disconnected systems.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <FeatureCard className="md:col-span-2" eyebrow="Customer relationships" title="Every conversation has a customer behind it. Keep the context together." description="Conversations, customer records and leads sit in one workspace. A person can be viewed with related orders, open tasks and the work that started it." icon={MessageCircle}>
            <div className="grid gap-3 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div className="flex flex-wrap gap-2"><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-700">Conversations</span><span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-700">Customers</span><span className="rounded-full bg-cyan-50 px-3 py-1.5 text-[10px] font-semibold text-cyan-700">Leads</span></div>
              <SamplePanel title="Sample data · customer relationships">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div><p className="text-[9px] uppercase tracking-wider text-slate-500">Conversation</p><p className="mt-1 text-xs leading-5 text-slate-200">Can you still help me with this order?</p><p className="mt-2 text-[9px] text-slate-500">Context stays with the customer record.</p></div>
                  <div><p className="text-[9px] uppercase tracking-wider text-slate-500">Customer</p><p className="mt-1 text-xs font-semibold text-white">Sample customer</p><p className="mt-2 text-[9px] text-amber-300">Open lead</p><p className="mt-1 text-[9px] text-slate-500">Related order · not confirmed</p><p className="mt-1 text-[9px] text-slate-500">Follow-up still open</p></div>
                </div>
              </SamplePanel>
            </div>
          </FeatureCard>

          <FeatureCard eyebrow="Commerce operations" title="From product information to order oversight. Keep commerce accountable." description="Catalogue, orders and payment review stay in the same operating layer. A transfer claim is not treated as paid until a person verifies it." icon={PackageCheck}>
            <SamplePanel title="Sample data · catalogue">
              <p className="text-xs font-semibold text-white">Sample product · Black variant</p>
              <div className="mt-3 space-y-2">
                {["Availability check required", "Draft order · awaiting confirmation", "Transfer claim · pending verification", "Human review required"].map((label, index) => <div key={label} className={cn("rounded-lg border px-2.5 py-2 text-[9px]", index === 3 ? "border-amber-300/25 bg-amber-300/[0.07] text-amber-200" : "border-white/[0.07] bg-white/[0.04] text-slate-400")}>{label}</div>)}
              </div>
              <div className="mt-3 flex gap-2"><span className="rounded-full bg-white/[0.06] px-2 py-1 text-[9px] text-slate-400">Products</span><span className="rounded-full bg-white/[0.06] px-2 py-1 text-[9px] text-slate-400">Orders</span></div>
            </SamplePanel>
          </FeatureCard>

          <FeatureCard eyebrow="Intelligence and execution" title="Understand what needs attention. Organise the work. Keep people in control." description="The AI Agent workspace, task queue and reporting sit beside the records. People still decide what is confirmed." icon={Bot}>
            <SamplePanel title="Sample data · AI Agent">
              <p className="text-[9px] uppercase tracking-wider text-violet-300">Sample prompt</p><p className="mt-1 text-xs font-semibold text-white">What needs attention today?</p>
              <div className="mt-3 space-y-2"><div className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-2 text-[9px] text-slate-400">Task · Review an open transfer claim</div><div className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-2 text-[9px] text-slate-400">Task · Follow up on an open lead</div></div>
              <div className="mt-3 flex gap-2"><span className="rounded-full bg-violet-300/10 px-2 py-1 text-[9px] text-violet-300">AI Agent</span><span className="rounded-full bg-white/[0.06] px-2 py-1 text-[9px] text-slate-400">Tasks</span><span className="rounded-full bg-white/[0.06] px-2 py-1 text-[9px] text-slate-400">Analytics</span></div>
            </SamplePanel>
          </FeatureCard>

          <FeatureCard className="md:col-span-2" eyebrow="One operating layer" title="The pieces your business already needs, finally speaking to each other." description="ABOS keeps the important work connected without removing human review from the moments that matter." icon={Workflow}>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{["Order created", "Delivery booked", "Follow-up queued", "Context saved"].map((label) => <div key={label} className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-700"><Check className="size-3.5" />{label}</div>)}</div>
          </FeatureCard>
        </div>

        <div className="mt-10 border-t border-[#dce7e2] pt-6" data-scroll-reveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">Modules in the workspace</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6b7280]">{["Conversations", "Customers", "Leads", "Products", "Orders", "Payment review · inside Orders", "AI Agent", "Tasks", "Analytics"].map((label) => <span key={label}>{label}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
