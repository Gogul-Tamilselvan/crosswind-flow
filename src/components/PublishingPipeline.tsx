import { useState } from "react";
import { formats, pipeline } from "@/lib/site";
import { Reveal } from "./Reveal";

export function PublishingPipeline() {
  const [open, setOpen] = useState(2);

  return (
    <div className="mt-14">
      <div className="relative">
        <div aria-hidden className="absolute left-0 right-0 top-[1.4rem] hidden h-px bg-line lg:block" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
          {pipeline.map((p, i) => {
            const isOpen = i === open;
            return (
              <Reveal key={p.no} delay={i * 60} as="li">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="group w-full text-left"
                >
                  <span
                    className={`relative z-10 flex h-11 w-11 items-center justify-center border text-[0.7rem] font-semibold tracking-widest transition-colors ${
                      isOpen
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-background text-muted-foreground group-hover:border-brand-mid group-hover:text-brand"
                    }`}
                  >
                    {p.no}
                  </span>
                  <span
                    className={`mt-4 block text-[0.95rem] font-semibold tracking-tight ${isOpen ? "text-brand" : "text-ink"}`}
                  >
                    {p.stage}
                  </span>
                  <span className="mt-2 block text-[0.82rem] leading-relaxed text-muted-foreground">
                    {p.summary}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ol>
      </div>

      <Reveal className="mt-10 border border-line bg-pale p-8 sm:p-10">
        <p className="eyebrow text-brand-mid">
          Stage {pipeline[open]!.no} — {pipeline[open]!.stage}
        </p>
        <p className="mt-4 max-w-3xl text-[1.05rem] leading-relaxed text-ink">{pipeline[open]!.detail}</p>
      </Reveal>

      <FormatChips />
    </div>
  );
}

export function FormatChips() {
  const [active, setActive] = useState(0);
  const current = formats[active]!;

  return (
    <div className="mt-14 border-t border-line pt-10">
      <p className="eyebrow text-muted-foreground">One structured source, many outputs</p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {formats.map((f, i) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`border px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
              i === active
                ? "border-brand bg-brand text-white"
                : "border-line text-muted-foreground hover:border-brand-mid hover:text-brand"
            }`}
          >
            {f.key}
          </button>
        ))}
      </div>
      <div className="mt-7 max-w-2xl">
        <p className="text-lg font-semibold tracking-tight text-ink">{current.label}</p>
        <p className="mt-2 text-[0.975rem] leading-relaxed text-muted-foreground">{current.detail}</p>
      </div>
    </div>
  );
}
