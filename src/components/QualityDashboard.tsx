import { Eyebrow, Shell } from "./Primitives";
import { Reveal } from "./Reveal";

const checks = [
  { label: "Structural validation", note: "Markup, hierarchy and reference integrity" },
  { label: "Rendering checks", note: "Output verified against target readers and devices" },
  { label: "Editorial review", note: "Human review against the agreed style sheet" },
  { label: "Delivery checklist", note: "Final validation before release" },
];

export function QualityDashboard() {
  return (
    <section className="bg-pale">
      <Shell className="grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <Eyebrow>Quality</Eyebrow>
          <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.3rem)] text-ink">
            99.95% content accuracy is a process, not a promise.
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
            Accuracy at that level cannot be inspected in at the end. It is produced by checks placed
            between every stage, so an error has to survive four separate reviews to reach a client.
          </p>
          <ul className="mt-9 grid gap-4">
            {checks.map((c, i) => (
              <li key={c.label} className="flex gap-4 border-b border-line pb-4 last:border-0">
                <span className="text-[0.7rem] font-semibold tracking-widest text-brand-mid">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.975rem] font-semibold text-ink">{c.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{c.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div className="border border-line bg-background p-8 sm:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <p className="eyebrow text-muted-foreground">Accuracy target</p>
              <p className="text-[0.7rem] font-semibold tracking-widest text-brand-mid">MULTI-STAGE QC</p>
            </div>
            <p className="display mt-6 text-[clamp(3.4rem,9vw,6rem)] text-brand">99.95%</p>
            <div aria-hidden className="mt-6 h-2 w-full bg-soft">
              <div className="h-2 w-[99.5%] bg-brand" />
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
              {[
                ["QC stages", "4"],
                ["Output formats", "6"],
                ["Style sheets", "Per client"],
                ["Review", "Automated + human"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-muted-foreground">{k}</dt>
                  <dd className="mt-2 text-lg font-bold tracking-tight text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Shell>
    </section>
  );
}
