import { useState } from "react";
import { pillars } from "@/lib/site";
import { Reveal } from "./Reveal";

export function WhyOrbit() {
  const [active, setActive] = useState(0);
  const current = pillars[active]!;

  return (
    <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
      {/* Hub and spokes */}
      <Reveal className="relative mx-auto aspect-square w-full max-w-[30rem]">
        <div
          aria-hidden
          className="absolute inset-[12%] rounded-full border border-line"
        />
        <div aria-hidden className="absolute inset-[26%] rounded-full border border-line/70" />

        <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-brand text-center text-white">
          <span className="text-[0.62rem] font-semibold tracking-[0.2em]">CROSS</span>
          <span className="text-[0.62rem] font-semibold tracking-[0.2em]">WIND</span>
        </div>

        {pillars.map((p, i) => {
          const angle = (i / pillars.length) * Math.PI * 2 - Math.PI / 2;
          const r = 44;
          const x = 50 + Math.cos(angle) * r;
          const y = 50 + Math.sin(angle) * r;
          const isActive = i === active;
          return (
            <button
              key={p.title}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border px-3.5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] transition-all ${
                isActive
                  ? "border-brand bg-brand text-white shadow-[0_10px_30px_-14px_rgba(13,69,135,0.7)]"
                  : "border-line bg-background text-muted-foreground hover:border-brand-mid hover:text-brand"
              }`}
            >
              {p.title}
            </button>
          );
        })}
      </Reveal>

      <Reveal delay={80}>
        <div className="border-l-2 border-brand pl-8">
          <p className="eyebrow text-brand-mid">Pillar {String(active + 1).padStart(2, "0")}</p>
          <h3 className="display mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] text-ink">{current.title}</h3>
          <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-muted-foreground">{current.body}</p>
        </div>
        <ul className="mt-10 grid gap-2 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`w-full border-b border-line py-3 text-left text-sm font-medium transition-colors ${
                  i === active ? "text-brand" : "text-muted-foreground hover:text-ink"
                }`}
              >
                {String(i + 1).padStart(2, "0")} · {p.title}
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
