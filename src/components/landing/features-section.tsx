import { ArrowUpRight, Bot, Check, MessageCircle, PackageCheck, Sparkles, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

function FeatureCard({
  className,
  eyebrow,
  title,
  description,
  children,
  icon: Icon,
}: {
  className?: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  icon: typeof MessageCircle;
}) {
  return (
    <article className={cn("feature-card group relative overflow-hidden rounded-[2rem] border border-[#172033]/10 bg-white p-6 shadow-[0_16px_40px_rgba(79,70,229,0.07)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(79,70,229,0.14)] sm:p-7", className)} data-scroll-reveal>
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#ede9fe] text-[#6d28d9]"><Icon className="size-5" /></span>
          <ArrowUpRight className="size-4 text-[#a5b4fc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6d28d9]" />
        </div>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6d28d9]">{eyebrow}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-[#172033]">{title}</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#6b7280]">{description}</p>
      </div>
      <div className="relative z-10 mt-6">{children}</div>
    </article>
  );
}

export function FeaturesSection() {
  return (
    <section id="platform" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-scroll-reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6d28d9]">The platform</p>
            <h2 className="mt-4 max-w-2xl font-display text-title font-semibold tracking-[-0.045em] text-[#172033]">One brain. Every moving part.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6b7280]">The pieces your business already needs, finally speaking to each other.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard className="md:col-span-2 lg:col-span-2" eyebrow="Conversations" title="Keep every hello in the same story." description="ABOS brings customer conversations into one calm, connected workspace—so context never gets left behind." icon={MessageCircle}>
            <div className="flex flex-col gap-2 rounded-2xl bg-[#f8f7ff] p-4">
              <div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-full bg-[#dcfce7] text-[#15803d]"><MessageCircle className="size-3.5" /></span><span className="text-xs font-semibold text-[#172033]">Tunde · WhatsApp</span><span className="ml-auto text-[10px] text-[#6b7280]">now</span></div>
              <div className="ml-9 rounded-2xl rounded-tl-md bg-white p-3 text-xs leading-5 text-[#5b6478] shadow-sm">Do you have the black sneakers in size 43?</div>
              <div className="mr-9 rounded-2xl rounded-tr-md bg-[#ede9fe] p-3 text-xs leading-5 text-[#4c1d95] shadow-sm">Yes — 8 pairs in stock. I can check delivery for you.</div>
            </div>
          </FeatureCard>

          <FeatureCard eyebrow="Customer context" title="Remember what matters." description="The customer, the product and the conversation stay attached to one another." icon={Sparkles}>
            <div className="flex items-center gap-3 rounded-2xl bg-[#f0f9ff] p-4">
              <img src="/avatars/tunde.jpg" alt="" className="size-11 rounded-full object-cover ring-2 ring-white" />
              <div className="min-w-0"><p className="truncate text-sm font-semibold text-[#172033]">Tunde</p><p className="truncate text-xs text-[#6b7280]">Lagos · returning customer</p></div>
              <Check className="ml-auto size-4 text-[#22c55e]" />
            </div>
            <div className="mt-2 flex gap-2"><span className="rounded-full bg-[#ede9fe] px-3 py-1.5 text-[10px] font-semibold text-[#6d28d9]">Size 43</span><span className="rounded-full bg-[#cffafe] px-3 py-1.5 text-[10px] font-semibold text-[#0e7490]">In stock</span></div>
          </FeatureCard>

          <FeatureCard eyebrow="Automation" title="Let the next step happen." description="Turn a useful reply into a lead, hold, order or task without losing the thread." icon={Workflow}>
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#fffbeb] p-4">
              {["Reply", "Action", "Done"].map((label, index) => <div key={label} className="flex items-center gap-2"><span className={cn("grid size-7 place-items-center rounded-full text-[10px] font-bold", index < 2 ? "bg-[#8b5cf6] text-white" : "bg-[#dcfce7] text-[#15803d]")}>{index < 2 ? index + 1 : <Check className="size-3.5" />}</span><span className="text-[10px] font-semibold text-[#5b6478]">{label}</span>{index < 2 ? <span className="h-px w-3 bg-[#c4b5fd]" /> : null}</div>)}
            </div>
          </FeatureCard>

          <FeatureCard eyebrow="Intelligence" title="A clearer next move." description="Business context helps ABOS shape responses around what is actually available." icon={Bot}>
            <div className="flex h-20 items-end gap-2 rounded-2xl bg-[#f5f3ff] p-4">
              {[35, 55, 42, 76, 62, 90].map((height, index) => <span key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-[#8b5cf6] to-[#22d3ee] opacity-80" style={{ height: `${height}%` }} />)}
            </div>
          </FeatureCard>

          <FeatureCard className="md:col-span-2" eyebrow="Operations" title="From conversation to action." description="Keep the operational details close to the customer conversation." icon={PackageCheck}>
            <div className="grid gap-2 sm:grid-cols-2">
              {["Order created", "Delivery booked", "Follow-up queued", "Context saved"].map((label) => <div key={label} className="flex items-center gap-2 rounded-xl bg-[#f0fdf4] px-3 py-2.5 text-xs font-medium text-[#15803d]"><Check className="size-3.5" />{label}</div>)}
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
