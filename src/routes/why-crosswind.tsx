import { createFileRoute } from "@tanstack/react-router";
import { WhyOrbit } from "@/components/WhyOrbit";
import { CTASection } from "@/components/CTASection";
import { Eyebrow, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";

const title = "Why Crosswind — Expertise, Quality, Technology, Trust";
const description =
  "Six pillars behind Crosswind Management Services LLP: expertise across two disciplines, multi-stage quality control, technology-assisted workflows, scalability, partnership and trust.";

export const Route = createFileRoute("/why-crosswind")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/why-crosswind" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/why-crosswind" }],
  }),
  component: WhyPage,
});

const evidence = [
  {
    k: "Documented process",
    v: "Every service has a written playbook, so delivery does not depend on who happens to be available.",
  },
  {
    k: "Checks between stages",
    v: "Quality control sits between production stages rather than at the end, where errors are expensive.",
  },
  {
    k: "Technology where it helps",
    v: "Conversion tooling, scripts and asset management remove repetitive work — people keep the judgement calls.",
  },
  {
    k: "Ethical hiring",
    v: "Crosswind never charges candidates a fee. Our revenue comes from clients, and that keeps incentives honest.",
  },
];

function WhyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute inset-0 grid-lines opacity-30" />
        <Shell className="relative grid gap-10 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <Eyebrow className="text-white/60">Why Crosswind</Eyebrow>
            <h1 className="display mt-6 max-w-2xl text-[clamp(2.4rem,5.6vw,4.4rem)] text-white">
              Founded in 2024. Built like it intends to last.
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-white/70">
              A new firm has to earn confidence with structure rather than history. These are the six
              things we hold ourselves to, and how each one shows up in the work.
            </p>
          </Reveal>
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Hub and spoke"
            title="One centre, six pillars."
            lead="Each pillar carries part of the same standard. Select one to read what it means in day-to-day delivery."
          />
          <WhyOrbit />
        </Shell>
      </section>

      <section className="bg-pale">
        <Shell className="py-20 sm:py-28">
          <SectionHeader eyebrow="In practice" title="What that looks like on a live engagement." />
          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
            {evidence.map((e, i) => (
              <Reveal key={e.k} delay={i * 70} className="bg-background p-8 sm:p-10">
                <p className="text-[0.7rem] font-semibold tracking-widest text-brand-mid">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{e.k}</h3>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-muted-foreground">{e.v}</p>
              </Reveal>
            ))}
          </div>
        </Shell>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="Judge us on the process, then on the result."
        body="Ask us how we would run your requirement before you ask about price. The answer tells you more."
      />
    </>
  );
}
