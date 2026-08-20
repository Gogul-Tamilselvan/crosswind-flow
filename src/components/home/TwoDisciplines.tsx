import { ArrowButton, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";

const branches = [
  {
    tag: "People",
    title: "HR & Recruitment",
    body: "Contract staffing, bulk and campus hiring, IT and non-IT mandates, RPO, screening and workforce support — run as repeatable process rather than ad-hoc search.",
    items: ["Contract staffing", "Bulk hiring", "Campus recruitment", "RPO", "Screening & assessment"],
  },
  {
    tag: "Content",
    title: "Digitalization & Publishing",
    body: "Source material becomes structured content, then multiple validated outputs: print, HTML/XML, web, mobile and eBook — from a single production line.",
    items: ["Digitisation", "Structured markup", "ePub production", "Multi-format output", "Quality control"],
  },
];

export function TwoDisciplines() {
  return (
    <section className="bg-pale">
      <Shell className="py-20 sm:py-28">
        <SectionHeader
          eyebrow="One company, two disciplines"
          title={
            <>
              The crosswind is the point:
              <br />
              two forces, one direction.
            </>
          }
          lead="Most providers do one of these things. We run both, and the discipline of one improves the other — process thinking from production, human judgement from recruitment."
        />

        {/* Branch diagram */}
        <div className="mt-16">
          <Reveal className="hidden justify-center lg:flex">
            <div className="flex flex-col items-center">
              <span className="border border-brand bg-brand px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">
                Crosswind
              </span>
              <span aria-hidden className="h-10 w-px bg-brand/30" />
              <span aria-hidden className="h-px w-[520px] bg-brand/30" />
              <span aria-hidden className="flex w-[520px] justify-between">
                <span className="h-10 w-px bg-brand/30" />
                <span className="h-10 w-px bg-brand/30" />
              </span>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {branches.map((b, i) => (
              <Reveal
                key={b.tag}
                delay={i * 90}
                className="flex flex-col border border-line bg-background p-8 sm:p-10"
              >
                <span className="eyebrow text-brand-mid">{b.tag}</span>
                <h3 className="display mt-4 text-[clamp(1.6rem,2.6vw,2.15rem)] text-ink">{b.title}</h3>
                <p className="mt-5 text-[0.975rem] leading-relaxed text-muted-foreground">{b.body}</p>
                <ul className="mt-7 grid gap-2.5 border-t border-line pt-6">
                  {b.items.map((it) => (
                    <li key={it} className="flex items-baseline gap-3 text-sm text-ink">
                      <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-brand-bright" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ArrowButton to="/services" variant="outline">
                    See the detail
                  </ArrowButton>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  );
}
