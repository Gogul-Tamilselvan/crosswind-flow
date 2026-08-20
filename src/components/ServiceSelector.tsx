import { useState } from "react";
import { hrServices } from "@/lib/site";
import { Reveal } from "./Reveal";

export function ServiceSelector() {
  const [active, setActive] = useState(0);
  const current = hrServices[active]!;

  return (
    <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      {/* Selector — list on desktop, accordion on mobile */}
      <div className="border-t border-line">
        {hrServices.map((s, i) => {
          const isActive = i === active;
          return (
            <div key={s.no} className="border-b border-line">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="flex w-full items-baseline gap-4 py-5 text-left transition-colors hover:bg-pale/70"
              >
                <span
                  className={`text-[0.7rem] font-semibold tracking-widest ${isActive ? "text-brand" : "text-muted-foreground"}`}
                >
                  {s.no}
                </span>
                <span
                  className={`min-w-0 flex-1 text-[1.05rem] font-semibold tracking-tight ${isActive ? "text-brand" : "text-ink"}`}
                >
                  {s.title}
                </span>
                <span
                  aria-hidden
                  className={`shrink-0 text-brand transition-transform ${isActive ? "translate-x-0.5" : "opacity-30"}`}
                >
                  →
                </span>
              </button>

              {/* Mobile detail */}
              {isActive ? (
                <div className="pb-6 lg:hidden">
                  <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{s.detail}</p>
                  <ul className="mt-4 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-baseline gap-3 text-sm text-ink">
                        <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-brand-bright" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Featured panel — desktop */}
      <Reveal className="hidden lg:block">
        <div
          key={current.no}
          className="flex h-full flex-col justify-between border border-line bg-pale p-10 xl:p-12"
        >
          <div>
            <span className="eyebrow text-brand-mid">Service {current.no}</span>
            <h3 className="display mt-5 text-[clamp(1.8rem,3vw,2.6rem)] text-ink">{current.title}</h3>
            <p className="mt-4 text-lg leading-snug text-brand">{current.summary}</p>
            <p className="mt-6 max-w-xl text-[0.975rem] leading-relaxed text-muted-foreground">
              {current.detail}
            </p>
          </div>
          <ul className="mt-10 grid gap-3 border-t border-line pt-7">
            {current.points.map((p) => (
              <li key={p} className="flex items-baseline gap-3 text-sm font-medium text-ink">
                <span aria-hidden className="mt-2 h-1 w-4 shrink-0 bg-brand" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
