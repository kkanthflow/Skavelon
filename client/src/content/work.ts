/**
 * Case studies. Skavelon was registered in 2026 and has not yet published
 * client engagements, so the library currently holds only Skavelon's own
 * product programmes, clearly labelled as internal and in progress.
 * Client case studies can be appended here when they are approved for
 * publication: the Work library, filters, search, case-study pages and
 * sitemap pick them up automatically.
 */
export type WorkCategory = "Product" | "Cybersecurity" | "Software" | "Web" | "Mobile";

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  kind: "Internal product" | "Client engagement";
  year: string;
  status: "In progress" | "Shipped";
  categories: WorkCategory[];
  services: string[]; // service slugs
  productSlug?: string;
  /** Optional cover image for client work: { src, alt, width, height } */
  cover?: { src: string; alt: string; width: number; height: number };
  summary: string;
  context: string;
  challenge: string;
  approach: { title: string; body: string }[];
  current: string;
  seoDescription: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "leakguard-programme",
    title: "Making data movement visible",
    client: "Skavelon — LeakGuard",
    kind: "Internal product",
    year: "2026",
    status: "In progress",
    categories: ["Product", "Cybersecurity", "Software"],
    services: ["cybersecurity", "custom-software"],
    productSlug: "leakguard",
    summary:
      "Our data loss prevention programme: designing an endpoint-first security product that shows where sensitive data moves and enforces policy where it is used.",
    context:
      "LeakGuard is Skavelon's first security product. It is being engineered in-house as both a product and a proving ground for the security engineering we offer clients.",
    challenge:
      "Data loss prevention tools are often either too noisy to act on or too restrictive for people to work with. The design problem is to give security teams real visibility into data movement at the endpoint while keeping everyday work friction-free.",
    approach: [
      { title: "Endpoint-first", body: "Observation and control are designed to happen where data is actually used — processes, file operations and hardware interfaces — rather than only at the network edge." },
      { title: "Policy as structure", body: "File access rules are modelled as granular, auditable policy covering read, write and transfer, so decisions can be explained afterwards." },
      { title: "Signal over noise", body: "Behavioural models are being designed to analyse file interaction patterns, prioritising likely leak vectors over raw alert volume." },
    ],
    current: "In development. No customer deployments or performance figures are claimed at this stage.",
    seoDescription:
      "Case study: how Skavelon is engineering LeakGuard, an endpoint-first data loss prevention product. Internal programme, in development.",
  },
  {
    slug: "coreflow-programme",
    title: "One operational core",
    client: "Skavelon — Coreflow",
    kind: "Internal product",
    year: "2026",
    status: "In progress",
    categories: ["Product", "Software", "Web"],
    services: ["custom-software", "web-development"],
    productSlug: "coreflow",
    summary:
      "Our business management programme: an operational core that brings workflows, resources, data and access control into a single system.",
    context:
      "Coreflow is Skavelon's business management product, built in-house. It applies the same engineering we bring to custom software engagements to a product of our own.",
    challenge:
      "Growing teams tend to run operations across disconnected spreadsheets and tools. The goal is one system that is flexible enough to model different businesses while staying secure and simple to operate.",
    approach: [
      { title: "Access control as foundation", body: "Authentication, role-based access and session security are designed in first, so every later feature inherits them." },
      { title: "A single source of truth", body: "Operational data is centralised behind one model, rather than duplicated across modules." },
      { title: "Workflows, not screens", body: "Features are organised around the flow of work — planning, allocating, tracking — instead of isolated forms." },
    ],
    current: "In development. No customer deployments or performance figures are claimed at this stage.",
    seoDescription:
      "Case study: how Skavelon is engineering Coreflow, a business management and workflow engine. Internal programme, in development.",
  },
];

export const WORK_CATEGORIES: WorkCategory[] = ["Product", "Cybersecurity", "Software", "Web", "Mobile"];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
