import { Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";

export function PositioningBand() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 grid-lines opacity-30" />
      <Shell className="relative py-20 sm:py-24">
        <Reveal>
          <p className="display max-w-4xl text-[clamp(1.7rem,3.7vw,3rem)] text-white">
            Hiring and publishing look like different problems. They are the same problem:
            <span className="text-white/55">
              {" "}
              getting the right thing, in the right form, to the right place — repeatedly, at volume,
              without loss of accuracy.
            </span>
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-3">
            {[
              ["Repeatable", "Playbooks over improvisation, so the tenth run matches the first."],
              ["Measured", "Stage-level checks instead of a single review at the end."],
              ["Accountable", "Named ownership for every engagement, on both sides."],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="eyebrow text-white/45">{k}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Shell>
    </section>
  );
}
