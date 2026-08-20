export const site = {
  name: "Crosswind Management Services LLP",
  short: "Crosswind",
  founded: "2024",
  email: "crew@crosswindhr.com",
  linkedin: "https://www.linkedin.com/company/crosswind-management-services-llp/",
  statement: "People. Technology. Better outcomes.",
};

export const hrServices = [
  {
    no: "01",
    title: "Contract Staffing",
    summary: "Flexible workforce capacity, deployed for the length of the requirement.",
    detail:
      "We build contract teams around project timelines and seasonal load, handling sourcing, onboarding and ongoing workforce administration so client teams stay focused on delivery.",
    points: ["Project-based deployment", "Onboarding and documentation", "Ongoing workforce administration"],
  },
  {
    no: "02",
    title: "Bulk Hiring",
    summary: "High-volume recruitment run as a controlled, repeatable process.",
    detail:
      "Volume hiring is treated as a production process: structured intake, parallel sourcing channels, staged screening and scheduled interview drives with clear reporting at every stage.",
    points: ["Structured intake and role calibration", "Parallel sourcing channels", "Staged screening and interview drives"],
  },
  {
    no: "03",
    title: "Campus Recruitment",
    summary: "Early-career pipelines built directly with institutions.",
    detail:
      "We coordinate campus drives end to end — institution engagement, assessment design, scheduling and candidate communication — to build a consistent entry-level pipeline.",
    points: ["Institution engagement", "Assessment coordination", "Offer and joining follow-through"],
  },
  {
    no: "04",
    title: "IT & Non-IT Recruitment",
    summary: "Specialist and generalist hiring across functions.",
    detail:
      "Technical and non-technical mandates are handled by role-aligned recruiters who understand the vocabulary of the function, from engineering and data to operations, sales and support.",
    points: ["Role-aligned recruiters", "Technical and functional evaluation", "Market and availability mapping"],
  },
  {
    no: "05",
    title: "Recruitment Process Outsourcing",
    summary: "Your hiring function, operated as a managed service.",
    detail:
      "RPO engagements place the full hiring process under a single accountable team — demand planning, sourcing, screening, interview logistics and reporting — using your employer brand.",
    points: ["Demand planning and forecasting", "End-to-end process ownership", "Reporting and process governance"],
  },
  {
    no: "06",
    title: "Candidate Screening & Assessment",
    summary: "Structured evaluation before a shortlist ever moves forward.",
    detail:
      "Screening is standardised so every shortlist is comparable: role-specific criteria, structured interviews, documentation checks and a consistent submission format.",
    points: ["Role-specific screening criteria", "Structured interview formats", "Documentation verification"],
  },
  {
    no: "07",
    title: "Workforce Support",
    summary: "Continuity after the offer is signed.",
    detail:
      "We stay engaged through onboarding and beyond — joining coordination, workforce records, replacement support and a single point of contact for day-to-day workforce questions.",
    points: ["Joining and onboarding coordination", "Workforce records and continuity", "Single point of contact"],
  },
];

export const pipeline = [
  {
    no: "01",
    stage: "Source",
    summary: "Content arrives as print, PDF, hardcopy or native files.",
    detail:
      "Every engagement starts with a full inventory of the source material, its condition and its structural quirks, so nothing is discovered halfway through production.",
  },
  {
    no: "02",
    stage: "Process",
    summary: "Digitisation, capture and cleanup.",
    detail:
      "Scanning and capture are followed by cleanup passes that resolve artefacts, inconsistent characters and layout noise before any structure is applied.",
  },
  {
    no: "03",
    stage: "Structure",
    summary: "Semantic markup and metadata.",
    detail:
      "Content is converted into structured markup — headings, hierarchy, references, tables and metadata — so it can be reused across any output format.",
  },
  {
    no: "04",
    stage: "Production",
    summary: "Output builds for print, web, mobile and eBook.",
    detail:
      "A single structured source drives multiple builds: print-ready typesetting, HTML/XML, responsive web, mobile and eBook packages.",
  },
  {
    no: "05",
    stage: "Quality",
    summary: "Multi-stage quality control.",
    detail:
      "Automated validation and human review run in sequence: structural checks, rendering checks and editorial review against agreed style sheets.",
  },
  {
    no: "06",
    stage: "Delivery",
    summary: "Packaged, validated and distributed.",
    detail:
      "Final files are packaged to specification, validated once more against the delivery checklist, and released through the channels the client uses.",
  },
];

export const formats = [
  { key: "DATA", label: "Structured data", detail: "Clean, validated datasets and metadata sets extracted from unstructured sources." },
  { key: "PRINT", label: "Print-ready", detail: "Typeset, press-ready pages built from the same structured source as digital outputs." },
  { key: "HTML / XML", label: "Semantic markup", detail: "Standards-based HTML and XML with hierarchy, references and tagging intact." },
  { key: "WEB", label: "Responsive web", detail: "Content published for the browser, reflowing cleanly at any viewport." },
  { key: "MOBILE", label: "Mobile delivery", detail: "Layouts and packages tuned for small-screen reading and offline access." },
  { key: "eBOOK", label: "ePub / eBook", detail: "Validated ePub and eBook packages ready for distribution platforms." },
];

export const pillars = [
  {
    title: "Expertise",
    body: "Two disciplines under one roof — recruitment practitioners and publishing production specialists working to the same standard.",
  },
  {
    title: "Quality",
    body: "99.95% content accuracy as a working target, held in place by multi-stage quality control rather than a final spot-check.",
  },
  {
    title: "Technology",
    body: "Automation, conversion tooling and scripted workflows do the repetitive work so people spend their time on judgement.",
  },
  {
    title: "Scalability",
    body: "Processes designed for volume: bulk hiring drives and large content programmes run on the same repeatable playbooks.",
  },
  {
    title: "Partnership",
    body: "Engagements are built as long-term working relationships with named accountability, not transactional order-taking.",
  },
  {
    title: "Trust",
    body: "Transparent process, clear communication, and a candidate promise: Crosswind never charges candidates a fee.",
  },
];

export const workflowStages = [
  { no: "01", title: "PDF / Hardcopy", body: "Source material received, inventoried and condition-checked." },
  { no: "02", title: "Digitization", body: "High-fidelity capture of pages, images and existing structure." },
  { no: "03", title: "Conversion Tools", body: "Tooling converts captured content into structured, taggable form." },
  { no: "04", title: "Digital Asset Management", body: "Assets catalogued, versioned and tracked through production." },
  { no: "05", title: "ePub Conversion", body: "Structured content assembled into ePub packages." },
  { no: "06", title: "ePub Quality Control", body: "Validation and rendering checks against target readers." },
  { no: "07", title: "eBook Transformation", body: "Format-specific builds derived from the validated package." },
  { no: "08", title: "eBook QA", body: "Final editorial and technical review against the style sheet." },
  { no: "09", title: "Distribution", body: "Packaged, checklisted and released to client channels." },
];

export const nav = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/services" as const },
  { label: "Why Crosswind", to: "/why-crosswind" as const },
  { label: "Workflow", to: "/workflow" as const },
  { label: "Careers", to: "/careers" as const },
  { label: "Contact", to: "/contact" as const },
];
