export type ServiceVisual = "modules" | "browser" | "device" | "perimeter" | "routes";

export interface Service {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  path: string;
  /** Used for the contact form pre-selection (?service=...) */
  enquiryKey: string;
  visual: ServiceVisual;
  kicker: string;
  headline: string;
  headlineAccent: string;
  summary: string;
  lede: string;
  seoTitle: string;
  seoDescription: string;
  offerings: { title: string; body: string }[];
  principles: { title: string; body: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "custom-software",
    index: "01",
    name: "Custom Software Development",
    shortName: "Custom Software",
    path: "/services/custom-software",
    enquiryKey: "custom-software",
    visual: "modules",
    kicker: "Systems built around how you actually work",
    headline: "Software shaped to",
    headlineAccent: "the problem.",
    summary:
      "Bespoke systems, internal platforms and integrations — designed around your operations rather than forcing your operations around a template.",
    lede:
      "Off-the-shelf tools stop fitting the moment a business does something worth doing. We design and build software that models your real processes, connects the systems you already depend on and stays maintainable as you grow.",
    seoTitle: "Custom Software Development",
    seoDescription:
      "Custom software development by Skavelon: bespoke business systems, internal platforms, workflow automation and integrations engineered for maintainability.",
    offerings: [
      { title: "Business systems", body: "Operational platforms, back-office tools and workflow engines modelled on how your teams actually work." },
      { title: "Integrations & APIs", body: "Connecting the services you already rely on through well-documented, versioned interfaces." },
      { title: "Workflow automation", body: "Removing repetitive manual steps with dependable, auditable automation." },
      { title: "Modernisation", body: "Incrementally replacing fragile legacy software without stopping the business that runs on it." },
    ],
    principles: [
      { title: "Model the domain first", body: "We map entities, rules and edge cases before writing code, so the software speaks your language." },
      { title: "Boring where it matters", body: "Proven, well-supported technology for the core. Novelty only where it earns its place." },
      { title: "Built to be handed over", body: "Readable code, documentation and tests — so the system never depends on a single person." },
    ],
    deliverables: ["Domain & requirements map", "System architecture", "Production software", "Automated tests", "Technical documentation", "Handover & support plan"],
    faqs: [
      { q: "When does custom software make sense over an off-the-shelf tool?", a: "When your process is a genuine differentiator, when you are stitching together several tools with manual work, or when licensing and workarounds cost more than owning the system. We will tell you honestly if an existing product fits better." },
      { q: "Can you work with our existing systems?", a: "Yes. Most projects involve integrating with or gradually replacing existing software rather than starting from zero." },
      { q: "Who owns the code?", a: "Ownership terms are agreed in writing before work begins. Our default position is that the client owns the bespoke code written for them." },
    ],
  },
  {
    slug: "web-development",
    index: "02",
    name: "Web Application Development",
    shortName: "Web Applications",
    path: "/services/web-development",
    enquiryKey: "web-development",
    visual: "browser",
    kicker: "Fast, accessible, built for the open web",
    headline: "Web applications that",
    headlineAccent: "feel inevitable.",
    summary:
      "Web applications, platforms and high-performance websites — accessible, fast on real devices and engineered for the long run.",
    lede:
      "The browser is the most widely deployed platform in the world. We use it well: interfaces that load quickly on ordinary phones, work for everyone who uses assistive technology, and are structured so they can keep evolving.",
    seoTitle: "Web Application Development",
    seoDescription:
      "Web application development by Skavelon: SaaS platforms, dashboards, portals and high-performance websites engineered for speed, accessibility and SEO.",
    offerings: [
      { title: "Web platforms & SaaS", body: "Multi-user applications with authentication, roles, billing hooks and the admin tools to run them." },
      { title: "Dashboards & portals", body: "Clear interfaces over complex data, for customers, partners or internal teams." },
      { title: "Marketing & product sites", body: "Fast, search-friendly websites with considered design and motion." },
      { title: "Hosting & deployment", body: "Domain setup, CI/CD and managed deployment so releases are routine, not risky." },
    ],
    principles: [
      { title: "Performance is a feature", body: "We budget for Core Web Vitals from the first commit, not as a cleanup task." },
      { title: "Accessible by default", body: "Semantic HTML, keyboard support and sufficient contrast are requirements, not extras." },
      { title: "Secure at the edges", body: "Input validation, sensible headers and least-privilege access are built in from day one." },
    ],
    deliverables: ["UX flows & interface design", "Front-end & back-end build", "Performance budget", "Accessibility review", "Deployment pipeline", "Analytics & SEO setup"],
    faqs: [
      { q: "Do you build both the front-end and the back-end?", a: "Yes. We handle the interface, the APIs and data layer behind it, and the deployment." },
      { q: "Will the site be fast on mobile?", a: "Mobile performance is measured throughout the build. We set a performance budget early and test on real mid-range devices, not only on fast laptops." },
      { q: "Can you take over an existing web application?", a: "Usually, yes. We start with a technical review so you know what you have before deciding what to change." },
    ],
  },
  {
    slug: "mobile-development",
    index: "03",
    name: "Mobile Application Development",
    shortName: "Mobile Applications",
    path: "/services/mobile-development",
    enquiryKey: "mobile-development",
    visual: "device",
    kicker: "Android, iOS and cross-platform",
    headline: "Apps people",
    headlineAccent: "keep using.",
    summary:
      "Android, iOS and cross-platform applications — from interface design through release, maintenance and long-term support.",
    lede:
      "A mobile app lives in someone's pocket, next to the best software in the world. We design and engineer apps that respect that: quick to open, clear to use, careful with data and battery, and maintained long after launch.",
    seoTitle: "Mobile Application Development",
    seoDescription:
      "Mobile app development by Skavelon: Android, iOS and cross-platform applications with UI/UX design, security, maintenance and long-term support.",
    offerings: [
      { title: "Android development", body: "Native Android applications built for performance across the wide range of Android devices." },
      { title: "iOS development", body: "iPhone and iPad applications that follow platform conventions and feel at home." },
      { title: "Cross-platform", body: "A single codebase for both platforms where it fits the product and budget." },
      { title: "UI/UX design", body: "Research-led interface design with clear flows and accessible components." },
      { title: "App security & compliance", body: "Secure authentication, safe local storage and careful handling of personal data." },
      { title: "Maintenance & support", body: "OS updates, bug fixes, performance tuning and security patches after launch." },
    ],
    principles: [
      { title: "Platform-native thinking", body: "Respecting each platform's conventions, even when sharing code between them." },
      { title: "Offline is normal", body: "Apps should degrade gracefully on poor networks, not break." },
      { title: "Launch is the midpoint", body: "Release pipelines, crash reporting and update plans are part of the build." },
    ],
    deliverables: ["Product & flow design", "Interface design system", "Android / iOS / cross-platform build", "Store release support", "Crash & analytics setup", "Maintenance plan"],
    faqs: [
      { q: "Native or cross-platform?", a: "It depends on the product. Cross-platform is often right for content and form-driven apps; native can be better for heavy device integration. We recommend one with reasons after discovery." },
      { q: "Do you help publish to the app stores?", a: "Yes. We prepare builds, store listings and handle review feedback alongside you." },
      { q: "What happens after launch?", a: "We offer ongoing maintenance covering OS updates, fixes, performance and security improvements." },
    ],
  },
  {
    slug: "cybersecurity",
    index: "04",
    name: "Cybersecurity",
    shortName: "Cybersecurity",
    path: "/services/cybersecurity",
    enquiryKey: "cybersecurity",
    visual: "perimeter",
    kicker: "Zero-trust thinking, applied",
    headline: "Security engineered in,",
    headlineAccent: "not bolted on.",
    summary:
      "Data loss prevention, endpoint visibility, zero-trust architecture and security reviews — protecting what matters without slowing the business down.",
    lede:
      "Most breaches exploit the gap between how systems are designed and how they are actually used. We help close that gap — with architecture that assumes nothing, visibility into where sensitive data moves, and practical controls your team can live with.",
    seoTitle: "Cybersecurity Services",
    seoDescription:
      "Cybersecurity services by Skavelon: data loss prevention, endpoint and network monitoring, zero-trust architecture and secure application reviews.",
    offerings: [
      { title: "Data loss prevention", body: "Identifying where sensitive data lives and moves, and preventing unauthorised transfer." },
      { title: "Endpoint & network monitoring", body: "Visibility into device activity, removable media and unusual network behaviour." },
      { title: "Zero-trust architecture", body: "Continuous verification and least-privilege access designed into your systems." },
      { title: "Secure application review", body: "Reviewing software and infrastructure for weaknesses before attackers do." },
      { title: "Behavioural threat detection", body: "Spotting anomalous patterns that rule-based tools miss." },
    ],
    principles: [
      { title: "Assume breach", body: "Design so that one compromised component cannot become a compromised company." },
      { title: "Least privilege", body: "Every person and service gets exactly the access it needs, and no more." },
      { title: "Usable security", body: "Controls people work around are not controls. We design for adoption." },
    ],
    deliverables: ["Risk & data-flow mapping", "Security architecture", "Policy & access design", "Monitoring setup", "Review report with priorities", "Remediation support"],
    faqs: [
      { q: "Do you provide penetration testing certificates or compliance audits?", a: "We do not issue certifications. We review systems, design controls and help you prepare evidence; formal certification is carried out by accredited auditors." },
      { q: "Is LeakGuard available today?", a: "LeakGuard, our data loss prevention product, is currently in development. Contact us if you would like to hear when early access opens." },
      { q: "Can you secure an application you did not build?", a: "Yes. We start with a review of the architecture, code and infrastructure, then prioritise findings by real-world risk." },
    ],
  },
  {
    slug: "it-consulting",
    index: "05",
    name: "IT Consulting",
    shortName: "IT Consulting",
    path: "/services/it-consulting",
    enquiryKey: "it-consulting",
    visual: "routes",
    kicker: "Clear technical decisions",
    headline: "The right decision,",
    headlineAccent: "made early.",
    summary:
      "Technical strategy, architecture reviews and technology selection — independent advice so you build the right thing in the right way.",
    lede:
      "The most expensive engineering mistakes are made before anyone writes code. We help founders and teams make sound technical decisions: what to build, what to buy, how to structure it and what it will really take.",
    seoTitle: "IT Consulting & Technical Strategy",
    seoDescription:
      "IT consulting by Skavelon: technical strategy, architecture reviews, technology selection and delivery planning for founders and engineering teams.",
    offerings: [
      { title: "Technical strategy", body: "Turning business goals into a realistic technical roadmap." },
      { title: "Architecture review", body: "An independent look at your systems — strengths, risks and what to change first." },
      { title: "Technology selection", body: "Build-versus-buy analysis and vendor-neutral platform choices." },
      { title: "Delivery planning", body: "Scoping, sequencing and estimating work so commitments are achievable." },
    ],
    principles: [
      { title: "Independent", body: "We recommend what fits, including options we would not build ourselves." },
      { title: "Written down", body: "Every recommendation comes with its reasoning, trade-offs and alternatives." },
      { title: "Actionable", body: "Advice ends in a prioritised plan, not a slide deck." },
    ],
    deliverables: ["Current-state assessment", "Options & trade-offs", "Architecture recommendations", "Prioritised roadmap", "Effort estimates", "Decision records"],
    faqs: [
      { q: "Do we have to hire you to build what you recommend?", a: "No. Consulting is a standalone engagement. You are free to implement the plan with your own team or anyone else." },
      { q: "How long does a typical review take?", a: "It depends on the size of the system. We agree a fixed scope and timeline before starting." },
      { q: "Do you work with early-stage founders?", a: "Yes. Early decisions shape everything that follows, so this is often where advice is most valuable." },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
