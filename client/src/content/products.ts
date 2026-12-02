/**
 * Skavelon's own products. Only real products, with information carried over
 * from the previous site. Both are in development — no launch dates, users or
 * performance figures are claimed. To add a product, append an entry; the
 * Products index, product pages, home showcase, footer, sitemap and SEO all
 * read from this list.
 */
export type ProductStatus = "In development" | "Early access" | "Available";

export interface Product {
  slug: string;
  name: string;
  code: string; // short monogram used in the identity mark
  category: string;
  status: ProductStatus;
  tagline: string;
  description: string;
  longDescription: string;
  /** Hue treatment for the product identity within the brand palette */
  tone: "coral" | "bone";
  capabilities: { title: string; body: string }[];
  principles: string[];
  website?: string; // only set when a live product website exists
  relatedService: string; // service slug
  seoDescription: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "leakguard",
    name: "LeakGuard",
    code: "LG",
    category: "Data loss prevention & endpoint security",
    status: "In development",
    tagline: "Know where your data goes. Stop it where it shouldn't.",
    description:
      "A data loss prevention and endpoint security framework designed to protect critical assets, prevent unauthorised data transfers and support enterprise compliance in real time.",
    longDescription:
      "Sensitive data rarely leaves an organisation through a dramatic breach. It leaves through a USB drive, a personal upload, a background process nobody noticed. LeakGuard is being engineered to make that movement visible and controllable — at the endpoint, where data is actually used.",
    tone: "coral",
    capabilities: [
      { title: "Endpoint monitoring", body: "Visibility into local processes, hardware interfaces and active system operations." },
      { title: "File access control", body: "Granular rules governing read, write and network transfer of sensitive data." },
      { title: "Application activity tracking", body: "Tracing background processes and third-party software communication behaviour." },
      { title: "Intelligent threat detection", body: "Models designed to analyse file interaction patterns and identify potential leak vectors." },
    ],
    principles: ["Data visibility across endpoints", "Cross-platform by design", "Built for enterprise scale"],
    relatedService: "cybersecurity",
    seoDescription:
      "LeakGuard by Skavelon is a data loss prevention and endpoint security product in development: endpoint monitoring, file access control and intelligent threat detection.",
  },
  {
    slug: "coreflow",
    name: "Coreflow",
    code: "CF",
    category: "Business management & workflow engine",
    status: "In development",
    tagline: "One operational core for the whole business.",
    description:
      "A business management system designed to streamline operational workflows, organise resource planning and give teams a single, secure source of truth.",
    longDescription:
      "Growing companies end up running on a patchwork of spreadsheets, chat threads and disconnected tools. Coreflow is being engineered as the operational core that replaces that patchwork — one place where work, resources, data and access are managed together.",
    tone: "bone",
    capabilities: [
      { title: "Security & access management", body: "Authentication, role-based access control and secure session management." },
      { title: "Operations & resource planning", body: "Centralised operations with resource allocation and workflow tracking." },
      { title: "Data centralisation", body: "Critical company data unified into a secure, single source of truth." },
      { title: "Team collaboration", body: "Integrated communication and task management for cross-functional teams." },
    ],
    principles: ["Streamlined operations", "Role-based by default", "Designed to grow with the team"],
    relatedService: "custom-software",
    seoDescription:
      "Coreflow by Skavelon is a business management and workflow engine in development: operations, resource planning, data centralisation and role-based access.",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
