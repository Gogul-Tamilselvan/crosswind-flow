import { Link } from "@tanstack/react-router";
import { nav, site } from "@/lib/site";
import { Wordmark } from "./Mark";
import { Shell } from "./Primitives";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Shell className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Wordmark invert />
            <p className="display mt-8 max-w-sm text-[clamp(1.5rem,2.6vw,2.1rem)] text-white">
              {site.statement}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Recruitment and digital content production for organisations that need both people and
              process to hold up under volume.
            </p>
          </div>

          <div>
            <p className="eyebrow text-white/45">Navigate</p>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/75 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/45">Contact</p>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="text-white/75 transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li className="pt-2 text-white/50">Established {site.founded}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/12 pt-7 text-[0.72rem] tracking-wide text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Crosswind never charges candidates a fee.</p>
        </div>
      </Shell>
    </footer>
  );
}
