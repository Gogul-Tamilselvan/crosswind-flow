import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/CTASection";
import { ArrowButton, Eyebrow, SectionHeader, Shell } from "@/components/Primitives";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import careersOffice from "@/assets/careers-office.jpg";

const title = "Careers at Crosswind — Recruitment & Publishing Roles";
const description =
  "Work at Crosswind Management Services LLP. Roles across recruitment, digital publishing production and quality. Crosswind never charges candidates a fee.";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/careers" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

type Role = {
  title: string;
  department: string;
  location: string;
  type: string;
};

// Live openings are published here as they open. No placeholder roles.
const roles: Role[] = [];

const departments = ["All departments", "Recruitment", "Publishing production", "Quality", "Operations"];
const locations = ["All locations", "On-site", "Hybrid", "Remote"];
const types = ["All types", "Full-time", "Contract", "Internship"];

const culture = [
  {
    k: "Process, then speed",
    v: "We would rather write the playbook once than rebuild the same decision every week.",
  },
  {
    k: "Ownership by name",
    v: "Every engagement has a named owner. Credit and accountability sit in the same place.",
  },
  {
    k: "Early responsibility",
    v: "A firm founded in 2024 has more work than hierarchy. Capable people get scope quickly.",
  },
  {
    k: "Craft in the details",
    v: "In hiring and in publishing, the difference between good and excellent is in the last five percent.",
  },
];

function CareersPage() {
  const [dept, setDept] = useState(departments[0]!);
  const [loc, setLoc] = useState(locations[0]!);
  const [type, setType] = useState(types[0]!);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      roles.filter(
        (r) =>
          (dept === departments[0] || r.department === dept) &&
          (loc === locations[0] || r.location === loc) &&
          (type === types[0] || r.type === type) &&
          r.title.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [dept, loc, type, q],
  );

  const selectClass =
    "w-full appearance-none border border-line bg-background px-4 py-3 text-sm text-ink transition-colors hover:border-brand-mid focus:border-brand";

  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div aria-hidden className="absolute inset-0 grid-lines opacity-50" />
        <Shell className="relative grid gap-10 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <Eyebrow>Careers</Eyebrow>
            <h1 className="display mt-6 max-w-2xl text-[clamp(2.4rem,5.6vw,4.4rem)] text-ink">
              Join a firm that writes its process down.
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
              We hire recruiters, production specialists and quality reviewers who take repeatable
              excellence seriously — and who like having a documented way of working.
            </p>
          </Reveal>
        </Shell>
      </section>

      <section className="bg-pale">
        <Shell className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <img
              src={careersOffice}
              alt="A quiet office corridor with glass meeting rooms and deep blue walls"
              width={1408}
              height={912}
              loading="lazy"
              className="w-full border border-line object-cover"
            />
          </Reveal>
          <Reveal delay={80}>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="display mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink">
              Four things you would notice in the first week.
            </h2>
            <dl className="mt-9 grid gap-6 sm:grid-cols-2">
              {culture.map((c) => (
                <div key={c.k} className="border-t border-line pt-5">
                  <dt className="text-[0.95rem] font-semibold text-ink">{c.k}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Shell>
      </section>

      <section className="bg-background">
        <Shell className="py-20 sm:py-28">
          <SectionHeader
            eyebrow="Open roles"
            title="Search current openings."
            lead="Roles are listed here as they open. If nothing matches today, send us your profile — we keep introductions on file for upcoming mandates."
          />

          <Reveal className="mt-12 grid gap-3 border border-line bg-pale p-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className="eyebrow text-muted-foreground">Search</span>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Role title"
                className="mt-2 w-full border border-line bg-background px-4 py-3 text-sm text-ink placeholder:text-muted-foreground/70 focus:border-brand"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">Department</span>
              <select value={dept} onChange={(e) => setDept(e.target.value)} className={`mt-2 ${selectClass}`}>
                {departments.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">Location</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)} className={`mt-2 ${selectClass}`}>
                {locations.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="eyebrow text-muted-foreground">Type</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className={`mt-2 ${selectClass}`}>
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </Reveal>

          {filtered.length > 0 ? (
            <ul className="mt-8 border-t border-line">
              {filtered.map((r) => (
                <li
                  key={r.title}
                  className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {r.department} · {r.location} · {r.type}
                    </p>
                  </div>
                  <ArrowButton href={`mailto:${site.email}?subject=${encodeURIComponent(r.title)}`} variant="outline">
                    Apply
                  </ArrowButton>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-8 border border-dashed border-line bg-pale px-8 py-16 text-center">
              <p className="eyebrow text-brand-mid">No matching openings</p>
              <p className="mx-auto mt-5 max-w-lg text-[1.05rem] leading-relaxed text-ink">
                There are no published roles matching this filter right now. We still read every profile
                that reaches us, and we contact candidates when a relevant mandate opens.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ArrowButton href={`mailto:${site.email}?subject=Speculative%20application`}>
                  Send your profile
                </ArrowButton>
                <ArrowButton href={site.linkedin} variant="outline">
                  Follow on LinkedIn
                </ArrowButton>
              </div>
            </Reveal>
          )}

          <Reveal className="mt-12 border-l-2 border-brand bg-soft p-8">
            <p className="eyebrow text-brand">Candidate promise</p>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink">
              Crosswind never charges candidates a fee — at any stage, for any role. If anyone requests
              payment in our name, it is not us. Write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand underline decoration-brand/30">
                {site.email}
              </a>{" "}
              and tell us.
            </p>
          </Reveal>
        </Shell>
      </section>

      <CTASection
        eyebrow="Talent"
        title="Hiring for your own team instead?"
        body="Our recruitment division works on contract staffing, volume drives, campus programmes and RPO."
      />
    </>
  );
}
