import { site } from "@/lib/site";
import { ArrowButton, Eyebrow, Shell } from "./Primitives";
import { Reveal } from "./Reveal";

export function CTASection({
  eyebrow = "Next step",
  title = "Tell us what you are trying to build.",
  body = "Whether it is a hiring programme or a content production backlog, the conversation starts the same way — with your requirement, in detail.",
}: {
  eyebrow?: string | undefined;
  title?: string | undefined;
  body?: string | undefined;
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div aria-hidden className="absolute inset-0 grid-lines opacity-[0.35]" />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-bright/40 blur-3xl"
      />
      <Shell className="relative py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow className="text-white/60">{eyebrow}</Eyebrow>
            <h2 className="display mt-6 max-w-2xl text-[clamp(2.1rem,4.8vw,3.9rem)] text-white">{title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-white/70">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton to="/contact" variant="light">
                Partner with us
              </ArrowButton>
              <ArrowButton href={`mailto:${site.email}`} variant="light" className="border-white/15">
                {site.email}
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
