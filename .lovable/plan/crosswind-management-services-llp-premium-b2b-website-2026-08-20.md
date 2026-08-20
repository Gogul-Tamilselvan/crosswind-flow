# Crosswind Management Services LLP — Premium B2B Website

An art-directed, six-page corporate site built around a blue/white editorial design system and one recurring visual motif: **The Crosswind Flow** (crossing directional paths representing People → Process → Technology → Content → Delivery).

## Design system first

- **Color**: Deep Navy #082F63, Primary #0D4587, Medium #1764B5, Bright #2879CF, Soft Blue #EAF3FC, Pale Blue #F4F8FC, White, Near Black #0B1220, Cool Gray #667085, Border #DCE5EF. All defined as oklch semantic tokens in `src/styles.css`. No other accent hues.
- **Section rhythm**: white → pale blue → white → deep blue → white → pale blue. Deep blue reserved for hero visual field, technology section, major CTA, and footer.
- **Typography**: one family (Plus Jakarta Sans, loaded via `<link>` in the root route). Tight, large editorial headings; small tracked eyebrows; restrained body copy. Distinct scale steps so headings are not interchangeable.
- **Component language**: thin borders, soft shadows, layered surfaces, pill labels, number markers, fine dividers, a signature arrow CTA (`PARTNER WITH US ↗`) with arrow micro-motion. Cards vary in size and hierarchy; used only where they aid information architecture.
- **Motion**: scroll reveal, staggered type, line-drawing pipeline progress, number transitions, image mask reveals. `prefers-reduced-motion` respected throughout.

## Pages

**Home** — Editorial split hero (eyebrow PEOPLE • PROCESS • TECHNOLOGY, three-line headline, dual CTA) with a layered right-side composition: people imagery, publishing/document fragments, floating labels, thin grid lines, soft blue glow. Editorial metrics strip (Founded 2024 / Core Areas 2 / Focus / Approach — qualitative, no invented numbers). Then: Two Disciplines diagram (CROSSWIND branching to PEOPLE and CONTENT), typographic positioning band, About with vertical timeline, HR ecosystem, Digitalization pipeline, Quality dashboard, Why Crosswind orbital hub, Workflow preview, Careers preview, deep-blue CTA, deep-blue footer.

**Services** — Overview, HR & Recruitment module with interactive 01–07 service selector (large featured panel, not seven equal cards; accordion on mobile), Digitalization & Publishing with SOURCE → PROCESS → STRUCTURE → PRODUCTION → QUALITY → DELIVERY pipeline and interactive format chips (DATA / PRINT / HTML-XML / WEB / MOBILE / eBOOK), detailed capability lists, CTA.

**Why Crosswind** — Hub-and-spoke orbital composition with six pillars (Expertise, Quality, Technology, Scalability, Partnership, Trust); hover/tap reveals descriptions. Supporting evidence section, CTA.

**Workflow** — Horizontal six-stage production pipeline with continuous connecting line and scroll-driven active-stage progress. Detailed publishing workflow (PDF/Hardcopy → Digitization → Conversion Tools → DAM → ePub Conversion → ePub QC → eBook Transformation → eBook QA → Distribution) with Scripts Development and Style Sheets shown as supporting infrastructure. Deep-blue technology-enabled production section. Quality control, delivery, CTA.

**Careers** — Editorial hero, culture section, role search with department/location/type filters, empty-state built for real openings (no invented jobs), prominent ethical-hiring notice: Crosswind charges candidates no fees.

**Contact** — Split layout: editorial headline plus contact details left (crew@crosswindhr.com, LinkedIn), large clean form right (Full Name, Email, Company, Message) with accessible labels, validation, and a success state. Front-end only for now — no backend.

## Content and imagery

- Copy written strictly from the brief: founded 2024, two divisions, the seven HR services, the publishing pipeline, 99.95% content accuracy, the listed differentiators. No invented clients, logos, testimonials, awards, headcounts, or statistics.
- Generated on-brand imagery (interviews, collaboration, workplace, editorial/digital production) stored as swappable assets in clearly isolated components so real photography can replace it later.

## Technical notes

- TanStack Start + React + TypeScript + Tailwind v4; routes at `src/routes/{index,services,why-crosswind,workflow,careers,contact}.tsx` with a shared sticky header/footer in `__root.tsx`.
- Reusable components under `src/components/`: `Nav`, `Footer`, `SectionHeader`, `ArrowButton`, `CrosswindFlow` (motif SVG), `ServiceSelector`, `PublishingPipeline`, `FormatChips`, `QualityDashboard`, `WhyOrbit`, `WorkflowPipeline`, `Timeline`, `HeroComposition`, `CTASection`. No single mega page component.
- Motion via a small `motion` (Framer) footprint plus CSS; IntersectionObserver for scroll progress.
- Per-route `head()` metadata with unique titles, descriptions, og/twitter tags, relative canonical/og:url; Organization + Service JSON-LD; semantic landmarks, keyboard focus states, alt text; lazy-loaded imagery.
- Responsive from the start: complex diagrams become vertical flows on mobile; horizontal selectors become swipe/accordion; no horizontal overflow.

## Not included

Backend for form submissions or dynamic job postings (can be added later with Lovable Cloud), and any fabricated credibility content.
