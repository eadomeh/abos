import { useState } from "react";
import { ArrowUpRight, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { AFRICA_RING, MAP_ARCS, MAP_CITIES, MADAGASCAR_RING, arcPath, cityById, lonLatToPct, lonLatToSvg, ringToSvgPath } from "@/components/landing/map-data";

export function NetworkSection() {
  const [active, setActive] = useState(0);
  const city = MAP_CITIES[active] ?? MAP_CITIES[0]!;

  return (
    <section id="network" className="relative overflow-hidden bg-[#f3f6f5] px-5 py-24 text-[#172033] sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-[#cffafe]/45 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-scroll-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0891b2]">The connected network</p>
          <h2 className="mt-4 max-w-xl font-display text-title font-semibold tracking-[-0.045em] text-[#172033]">Built around the way<br /><span className="bg-gradient-to-r from-[#6d28d9] to-[#0891b2] bg-clip-text text-transparent">business actually happens.</span></h2>
          <p className="mt-5 max-w-lg text-lede text-[#6b7280]">From a product enquiry to a wholesale request or a service lead, business work should not disappear between conversations, records and follow-ups. ABOS brings those responsibilities into one connected operating environment.</p>
          <div className="mt-8 space-y-4">
            {[
              { icon: MessageCircle, title: "Conversations stay connected", text: "The message and the customer context travel together." },
              { icon: Sparkles, title: "Intelligence has a foundation", text: "Available business context shapes a more useful next step." },
              { icon: ShieldCheck, title: "The operation stays in view", text: "Orders, holds and follow-ups remain part of the same story." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3 rounded-2xl border border-[#172033]/10 bg-white/70 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#ede9fe] text-[#6d28d9]"><Icon className="size-4" /></span>
                <div><p className="text-sm font-semibold text-[#172033]">{title}</p><p className="mt-1 text-xs leading-5 text-[#6b7280]">{text}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]" data-scroll-reveal>
          <div className="network-map relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#ede9fe] via-white to-[#cffafe] p-5 shadow-[0_30px_80px_rgba(79,70,229,0.14)] sm:p-7">
            <div className="network-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d28d9] shadow-sm"><MapPin className="size-3.5" /> Connected cities</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">Illustrative network</span>
            </div>

            <div className="relative z-10 mx-auto mt-3 aspect-[200/240] w-full max-w-[25rem]">
              <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-label="Illustrative connected cities across Africa">
                <defs>
                  <radialGradient id="network-map-fill" cx="42%" cy="38%" r="70%"><stop offset="0%" stopColor="#ddd6fe" /><stop offset="55%" stopColor="#f5f3ff" /><stop offset="100%" stopColor="#cffafe" /></radialGradient>
                  <linearGradient id="network-map-stroke" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" /></linearGradient>
                  <filter id="network-map-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <path d={ringToSvgPath(AFRICA_RING)} fill="url(#network-map-fill)" stroke="url(#network-map-stroke)" strokeWidth="1.5" />
                <path d={ringToSvgPath(MADAGASCAR_RING)} fill="url(#network-map-fill)" stroke="url(#network-map-stroke)" strokeWidth="1" />
                {MAP_ARCS.map(([fromId, toId], index) => {
                  const from = cityById(fromId);
                  const to = cityById(toId);
                  if (!from || !to) return null;
                  const live = fromId === city.id || toId === city.id;
                  return <path key={`${fromId}-${toId}`} d={arcPath(from, to)} fill="none" stroke={live ? "#6d28d9" : "#8b5cf6"} strokeOpacity={live ? 0.85 : 0.35} strokeWidth={live ? 1.2 : 0.65} strokeDasharray="2.5 2.8" className="network-arc" style={{ animationDelay: `${index * 0.18}s` }} />;
                })}
                {MAP_CITIES.map((item, index) => {
                  const { x, y } = lonLatToSvg(item.lon, item.lat);
                  const selected = index === active;
                  return <g key={item.id} transform={`translate(${x} ${y})`}><circle r={selected ? 8 : 4} fill={selected ? "#fbbf24" : "#8b5cf6"} fillOpacity={selected ? 0.22 : 0.12} className="network-pulse" style={{ animationDelay: `${item.delay}s` }} /><circle r={selected ? 3.8 : 2.2} fill={selected ? "#f59e0b" : "#6d28d9"} filter={selected ? "url(#network-map-glow)" : undefined} /></g>;
                })}
              </svg>
              {MAP_CITIES.map((item, index) => {
                const position = lonLatToPct(item.lon, item.lat);
                return <button key={item.id} type="button" onClick={() => setActive(index)} aria-label={`Show ${item.name}, ${item.country}`} aria-pressed={index === active} className="absolute z-20 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${position.x}%`, top: `${position.y}%` }} />;
              })}
            </div>

            <div className="relative z-10 mt-2 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-3 shadow-sm">
              <img src={city.avatar} alt="" className="size-11 rounded-full object-cover ring-2 ring-[#ede9fe]" />
              <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="truncate text-sm font-semibold text-[#172033]">{city.person} · {city.name}</p><ArrowUpRight className="ml-auto size-3.5 text-[#6d28d9]" /></div><p className="mt-1 truncate text-xs text-[#6b7280]">{city.snippet}</p></div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-[#172033] px-4 py-3 text-white shadow-xl sm:-left-8"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a5f3fc]">Context connected</p><p className="mt-1 text-xs text-white/80">Select a city to explore</p></div>
        </div>
      </div>
    </section>
  );
}
