import { createFileRoute } from "@tanstack/react-router";
import { HeroComposition } from "@/components/home/HeroComposition";
import { TwoDisciplines } from "@/components/home/TwoDisciplines";
import { PositioningBand } from "@/components/home/PositioningBand";
import { AboutTimeline } from "@/components/home/AboutTimeline";
import { ServiceSelector } from "@/components/ServiceSelector";
import { PublishingPipeline } from "@/components/PublishingPipeline";
import { QualityDashboard } from "@/components/QualityDashboard";
import { WhyOrbit } from "@/components/WhyOrbit";
import { CTASection } from "@/components/CTASection";
import { ArrowButton, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";
import careersOffice from "@/assets/careers-office.jpg";

const title = "Crosswind Management Services LLP — Recruitment & Digital Publishing";
const description =
  "Crosswind Management Services LLP delivers HR and recruitment alongside digitalization and publishing production, built on repeatable process and multi-stage quality control.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroComposition />
      <TwoDisciplines />
      <PositioningBand />
      <AboutTimeline />

      <section className="bg-pale">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="HR & Recruitment"
            title="Seven services, one hiring standard."
            lead="Select a service to see how it runs. Every mandate is calibrated at intake, sourced through parallel channels and screened against written criteria."
          />
          <ServiceSelector />
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Digitalization & Publishing"
            title="Source material in. Six validated formats out."
            lead="Our production line turns print, PDF and native files into structured content, then builds every output format from that single structured source."
          />
          <PublishingPipeline />
        </Shell>
      </section>

      <QualityDashboard />

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Why Crosswind"
            title="Six pillars holding one standard in place."
            lead="Hover or tap a pillar to read what it means in practice."
          />
          <WhyOrbit />
        </Shell>
      </section>

      <section className="bg-pale">
        <Shell className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <img
              src={careersOffice}
              alt="A calm modern office corridor with glass meeting rooms"
              width={1408}
              height={912}
              loading="lazy"
              className="w-full border border-line object-cover"
            />
          </Reveal>
          <Reveal delay={80}>
            <SectionHeader
              eyebrow="Careers"
              title="Work where the process is written down."
              lead="We hire recruiters, production specialists and quality reviewers who care about doing the same thing well twice. And we never charge candidates a fee — ever."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton to="/careers">See careers</ArrowButton>
              <ArrowButton to="/workflow" variant="outline">
                How we work
              </ArrowButton>
            </div>
          </Reveal>
        </Shell>
      </section>

      <CTASection />
    </>
  );
}
