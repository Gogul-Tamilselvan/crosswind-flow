import { createFileRoute } from "@tanstack/react-router";
import { ServiceSelector } from "@/components/ServiceSelector";
import { PublishingPipeline } from "@/components/PublishingPipeline";
import { CTASection } from "@/components/CTASection";
import { Eyebrow, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";
import publishingDesk from "@/assets/publishing-desk.jpg";

const title = "Services — HR, Recruitment, Digitalization & Publishing | Crosswind";
const description =
  "Contract staffing, bulk and campus hiring, RPO and screening, plus digitisation, structured markup, ePub and multi-format publishing production.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div aria-hidden className="absolute inset-0 grid-lines opacity-50" />
        <Shell className="relative grid gap-10 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <h1 className="display mt-6 max-w-2xl text-[clamp(2.4rem,5.6vw,4.4rem)] text-ink">
              Two divisions. One operating standard.
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
              On the people side we run recruitment as a documented process. On the content side we run
              publishing as a production line. Both are built to survive volume.
            </p>
          </Reveal>
        </Shell>
      </section>

      <section className="bg-pale">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Division one — People"
            title="HR & Recruitment"
            lead="Seven services covering the full hiring lifecycle, from a single specialist mandate to a multi-site volume drive."
          />
          <ServiceSelector />
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Division two — Content"
            title="Digitalization & Publishing"
            lead="A six-stage production line that converts source material into structured content, then builds every requested output format from it."
          />
          <PublishingPipeline />

          <Reveal className="mt-16 grid gap-10 border-t border-line pt-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
            <img
              src={publishingDesk}
              alt="A digital publishing desk with scanned pages, an eBook proof and colour references"
              width={1408}
              height={1008}
              loading="lazy"
              className="w-full border border-line object-cover"
            />
            <div>
              <Eyebrow>Capabilities</Eyebrow>
              <h3 className="display mt-5 text-[clamp(1.7rem,3vw,2.4rem)] text-ink">
                What we actually produce
              </h3>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Document digitisation",
                  "OCR cleanup and correction",
                  "XML / HTML structuring",
                  "Metadata and tagging",
                  "Print-ready typesetting",
                  "ePub and eBook packaging",
                  "Accessibility-minded markup",
                  "Digital asset management",
                  "Style sheet development",
                  "Scripted automation",
                ].map((c) => (
                  <li key={c} className="flex items-baseline gap-3 text-sm text-ink">
                    <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-brand-bright" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Shell>
      </section>

      <CTASection
        eyebrow="Scoping"
        title="Send us the requirement, not a summary."
        body="Detailed briefs get accurate answers. Share volumes, timelines and formats and we will come back with how we would run it."
      />
    </>
  );
}
