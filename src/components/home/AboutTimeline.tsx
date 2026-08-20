import hrTeam from "@/assets/hr-team.jpg";
import { Eyebrow, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    year: "2024",
    title: "Founded",
    body: "Crosswind Management Services LLP is established to bring recruitment and digital content production under a single operating standard.",
  },
  {
    year: "Practice",
    title: "Two divisions, one process culture",
    body: "HR & Recruitment and Digitalization & Publishing are built as parallel practices sharing the same documentation, review and quality discipline.",
  },
  {
    year: "Today",
    title: "Built for volume work",
    body: "Bulk hiring drives and large content programmes run on repeatable playbooks, technology-assisted workflows and multi-stage quality control.",
  },
];

export function AboutTimeline() {
  return (
    <section className="bg-background">
      <Shell className="grid gap-14 py-20 sm:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <div className="relative">
            <img
              src={hrTeam}
              alt="A team reviewing candidate work together in a bright office"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full max-h-[30rem] w-full border border-line object-cover"
            />
            <div className="absolute -bottom-6 -right-4 hidden border border-line bg-background px-6 py-5 shadow-[0_20px_50px_-30px_rgba(8,47,99,0.5)] sm:block">
              <p className="eyebrow text-muted-foreground">Founded</p>
              <p className="display mt-1 text-3xl text-brand">2024</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>About Crosswind</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.3rem)] text-ink">
              A young firm with an old-fashioned obsession with process.
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
              We started in 2024 with a simple observation: the work that fails at scale is rarely
              failing for lack of effort. It fails because the process was never written down. So we
              wrote ours down first.
            </p>
          </Reveal>

          <ol className="mt-12 space-y-0">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} as="li" className="relative flex gap-6 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 bg-brand" />
                  {i < steps.length - 1 ? <span aria-hidden className="mt-1 w-px flex-1 bg-line" /> : null}
                </div>
                <div className="min-w-0 pb-2">
                  <p className="eyebrow text-brand-mid">{s.year}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Shell>
    </section>
  );
}
