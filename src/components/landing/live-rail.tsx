import { ArrowUpRight, MessageCircle, PackageCheck, Sparkles, Workflow } from "lucide-react";

const ITEMS = [
  { label: "Conversations", icon: MessageCircle },
  { label: "Customer context", icon: Sparkles },
  { label: "Orders & tasks", icon: PackageCheck },
  { label: "Intelligent automation", icon: Workflow },
] as const;

export function LiveRail() {
  return (
    <div className="live-rail relative overflow-hidden border-y border-[#172033]/10 bg-white/70 py-4" aria-label="ABOS operating capabilities">
      <div className="live-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center gap-8" aria-hidden={group === 1 ? true : undefined}>
            {ITEMS.map(({ label, icon: Icon }) => (
              <div key={`${group}-${label}`} className="flex items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] text-[#5b6478]">
                <span className="grid size-8 place-items-center rounded-full bg-[#ede9fe] text-[#6d28d9]">
                  <Icon className="size-4" />
                </span>
                {label}
                <ArrowUpRight className="size-3.5 text-[#0891b2]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
