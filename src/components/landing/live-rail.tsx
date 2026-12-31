import { ArrowUpRight, MessageCircle, PackageCheck, Sparkles, Workflow } from "lucide-react";

const ITEMS = [
  { label: "Conversations", icon: MessageCircle, color: "text-emerald-300 bg-emerald-300/10" },
  { label: "Customer context", icon: Sparkles, color: "text-violet-300 bg-violet-300/10" },
  { label: "Orders & tasks", icon: PackageCheck, color: "text-cyan-300 bg-cyan-300/10" },
  { label: "Intelligent automation", icon: Workflow, color: "text-amber-300 bg-amber-300/10" },
] as const;

export function LiveRail() {
  return (
    <div className="live-rail relative overflow-hidden border-y border-white/10 bg-[#0b111c] py-4" aria-label="ABOS operating capabilities">
      <div className="live-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center gap-8" aria-hidden={group === 1 ? true : undefined}>
            {ITEMS.map(({ label, icon: Icon, color }) => (
              <div key={`${group}-${label}`} className="flex items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                <span className={`grid size-8 place-items-center rounded-full ${color}`}><Icon className="size-4" /></span>{label}<ArrowUpRight className="size-3.5 text-slate-600" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
