import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const title = "Contact Crosswind Management Services LLP";
const description =
  "Talk to Crosswind about recruitment mandates or digital publishing production. Email crew@crosswindhr.com or send your requirement through the form.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", company: "", interest: "HR & Recruitment", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.message.trim().length < 12) next.message = "A little more detail helps us respond usefully.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  const fieldClass =
    "mt-2 w-full border border-line bg-background px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted-foreground/60 transition-colors focus:border-brand";

  return (
    <>
      <section className="bg-background">
        <Shell className="grid gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="display mt-6 text-[clamp(2.4rem,5.2vw,4rem)] text-ink">
                Start with the requirement.
              </h1>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
                Tell us what you need built or staffed, at what volume, by when. We reply with how we
                would run it — not with a brochure.
              </p>
            </Reveal>

            <Reveal delay={80} className="mt-12 border-t border-line pt-8">
              <dl className="grid gap-7">
                <div>
                  <dt className="eyebrow text-muted-foreground">Email</dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-lg font-semibold tracking-tight text-brand underline decoration-brand/25 underline-offset-4"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted-foreground">LinkedIn</dt>
                  <dd className="mt-2">
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lg font-semibold tracking-tight text-brand underline decoration-brand/25 underline-offset-4"
                    >
                      Crosswind Management Services LLP ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted-foreground">Entity</dt>
                  <dd className="mt-2 text-[0.95rem] text-ink">
                    {site.name}
                    <span className="block text-muted-foreground">Established {site.founded}</span>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={140} className="mt-10 border-l-2 border-brand bg-soft p-6">
              <p className="text-sm leading-relaxed text-ink">
                Candidates: Crosswind never charges a fee at any stage of hiring.
              </p>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <div className="border border-line bg-pale p-8 sm:p-10">
              {sent ? (
                <div className="py-10 text-center">
                  <p className="eyebrow text-brand-mid">Message ready</p>
                  <h2 className="display mt-5 text-[clamp(1.6rem,3vw,2.2rem)] text-ink">
                    Thank you, {values.name.split(" ")[0]}.
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-[0.975rem] leading-relaxed text-muted-foreground">
                    Your details have been captured in this form. Email delivery is not connected yet, so
                    please also send your requirement to{" "}
                    <a href={`mailto:${site.email}`} className="font-semibold text-brand">
                      {site.email}
                    </a>{" "}
                    and we will respond directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-8 border border-brand/25 px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand transition-colors hover:bg-soft"
                  >
                    Edit message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="grid gap-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Full name *</span>
                      <input
                        value={values.name}
                        onChange={set("name")}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your name"
                        className={fieldClass}
                      />
                      {errors.name ? <span className="mt-2 block text-xs text-destructive">{errors.name}</span> : null}
                    </label>
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Email *</span>
                      <input
                        type="email"
                        value={values.email}
                        onChange={set("email")}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@company.com"
                        className={fieldClass}
                      />
                      {errors.email ? <span className="mt-2 block text-xs text-destructive">{errors.email}</span> : null}
                    </label>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Company</span>
                      <input
                        value={values.company}
                        onChange={set("company")}
                        placeholder="Organisation"
                        className={fieldClass}
                      />
                    </label>
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Interested in</span>
                      <select
                        value={values.interest}
                        onChange={set("interest")}
                        className={`${fieldClass} appearance-none`}
                      >
                        <option>HR &amp; Recruitment</option>
                        <option>Digitalization &amp; Publishing</option>
                        <option>Both divisions</option>
                        <option>Careers</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Requirement *</span>
                    <textarea
                      value={values.message}
                      onChange={set("message")}
                      rows={6}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Roles, volumes, formats, timelines…"
                      className={`${fieldClass} resize-y`}
                    />
                    {errors.message ? (
                      <span className="mt-2 block text-xs text-destructive">{errors.message}</span>
                    ) : null}
                  </label>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 bg-brand px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy"
                  >
                    Send requirement
                    <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    This form is not connected to email delivery yet. We can wire it up to a backend
                    whenever you are ready.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </Shell>
      </section>
    </>
  );
}
