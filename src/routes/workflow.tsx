import { createFileRoute } from "@tanstack/react-router";
import { WorkflowPipeline } from "@/components/WorkflowPipeline";
import { CTASection } from "@/components/CTASection";
import { Eyebrow, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";
import { workflowStages } from "@/lib/site";

const title = "Workflow — How Crosswind Runs Production";
const description =
  "The Crosswind production workflow: source to delivery in six stages, plus the detailed publishing chain from hardcopy and PDF through ePub conversion, QA and distribution.";

export const Route = createFileRoute("/workflow")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/workflow" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/workflow" }],
  }),
  component: WorkflowPage,
});

function WorkflowPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div aria-hidden className="absolute inset-0 grid-lines opacity-50" />
        <Shell className="relative grid gap-10 pb-14 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <Eyebrow>Workflow</Eyebrow>
            <h1 className="display mt-6 max-w-2xl text-[clamp(2.4rem,5.6vw,4.4rem)] text-ink">
              The pipeline, start to finish.
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
              Nothing here is improvised. Each stage has an entry condition, an owner and a check that
              has to pass before the work moves forward.
            </p>
          </Reveal>
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="pb-20 sm:pb-28">
          <WorkflowPipeline />
        </Shell>
      </section>

      <section className="bg-pale">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Publishing chain"
            title="From hardcopy to distribution."
            lead="The publishing workflow in detail — nine steps, each one leaving a validated artefact behind for the next."
          />
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {workflowStages.map((s, i) => (
              <Reveal key={s.no} delay={(i % 3) * 60} as="li" className="bg-background p-8">
                <div className="flex items-baseline justify-between">
                  <span className="text-[0.7rem] font-semibold tracking-widest text-brand-mid">{s.no}</span>
                  {i < workflowStages.length - 1 ? (
                    <span aria-hidden className="text-brand/30">
                      →
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Shell>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute inset-0 grid-lines opacity-30" />
        <Shell className="relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow className="text-white/60">Supporting infrastructure</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.2rem)] text-white">
              Technology-enabled production.
            </h2>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
              Two things sit underneath the whole chain and make it repeatable: scripts that automate
              the mechanical work, and style sheets that define what correct looks like before anyone
              starts producing.
            </p>
          </Reveal>
          <Reveal delay={80} className="grid gap-6">
            {[
              {
                k: "Scripts development",
                v: "Custom automation for conversion, validation and batch processing — written per programme, reused across runs.",
              },
              {
                k: "Style sheets",
                v: "Agreed typographic and structural rules per client, applied consistently and used as the reference during review.",
              },
              {
                k: "Digital asset management",
                v: "Versioned, catalogued assets so every stage works from the correct file and nothing is rebuilt twice.",
              },
            ].map((b) => (
              <div key={b.k} className="border border-white/12 bg-white/[0.04] p-7">
                <p className="eyebrow text-white/50">{b.k}</p>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-white/75">{b.v}</p>
              </div>
            ))}
          </Reveal>
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Delivery"
            title="Released against a checklist, not a deadline alone."
            lead="Final delivery is a documented step: package to specification, validate against the checklist, release through the client's channels, and confirm receipt."
          />
        </Shell>
      </section>

      <CTASection
        eyebrow="Start a programme"
        title="Bring us the backlog nobody wants to start."
        body="Large, messy source material is the work we are built for. Tell us the volume and the target formats."
      />
    </>
  );
}
