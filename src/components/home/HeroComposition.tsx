import heroPeople from "@/assets/hero-people.jpg";
import heroPublishing from "@/assets/hero-publishing.jpg";
import { ArrowButton, Eyebrow, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";

export function HeroComposition() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div aria-hidden className="absolute inset-0 grid-lines opacity-60" />
      <div
        aria-hidden
        className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-soft blur-3xl"
      />
      <Shell className="relative grid gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>People • Process • Technology</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="display mt-7 text-[clamp(2.6rem,6.4vw,5.1rem)] text-ink">
              We build teams
              <br />
              <span className="text-brand">and we build</span>
              <br />
              content systems.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
              Crosswind Management Services LLP operates two disciplines from one standard:
              recruitment that scales without losing structure, and digital content production
              engineered for accuracy at volume.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowButton to="/contact">Partner with us</ArrowButton>
              <ArrowButton to="/services" variant="outline">
                Explore services
              </ArrowButton>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <dl className="mt-14 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
              {[
                ["Established", "2024"],
                ["Disciplines", "Two"],
                ["Accuracy target", "99.95%"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-muted-foreground">{k}</dt>
                  <dd className="mt-2 text-2xl font-bold tracking-tight text-brand">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Layered editorial composition */}
        <Reveal delay={120} className="relative min-h-[26rem] lg:min-h-[34rem]">
          <div className="absolute right-0 top-0 w-[76%] overflow-hidden bg-soft">
            <img
              src={heroPeople}
              alt="Two professionals in a structured hiring conversation"
              width={912}
              height={1200}
              className="h-[20rem] w-full object-cover object-center sm:h-[26rem] lg:h-[30rem]"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-[62%] border border-line bg-background p-2 shadow-[0_24px_60px_-32px_rgba(8,47,99,0.45)]">
            <img
              src={heroPublishing}
              alt="Structured markup beside a typeset book page in production"
              width={928}
              height={720}
              loading="lazy"
              className="h-40 w-full object-cover sm:h-48"
            />
            <div className="flex items-center justify-between px-2 py-3">
              <span className="eyebrow text-brand">Structured output</span>
              <span className="text-[0.65rem] font-semibold tracking-widest text-muted-foreground">
                XML · ePub · PRINT
              </span>
            </div>
          </div>

          <div className="absolute left-2 top-6 border border-brand/15 bg-background/95 px-4 py-3 backdrop-blur">
            <p className="eyebrow text-muted-foreground">Recruitment</p>
            <p className="mt-1 text-sm font-semibold text-ink">IT · Non-IT · Bulk · Campus</p>
          </div>

          <div className="absolute bottom-[32%] right-2 hidden border border-brand/15 bg-brand px-4 py-3 text-white sm:block">
            <p className="eyebrow text-white/60">Quality control</p>
            <p className="mt-1 text-sm font-semibold">Multi-stage, not final-stage</p>
          </div>
        </Reveal>
      </Shell>
    </section>
  );
}
