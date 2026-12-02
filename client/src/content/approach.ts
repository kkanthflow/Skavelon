export const APPROACH = [
  {
    n: "01",
    name: "Discovery",
    line: "Understand the problem before proposing a solution.",
    body: "We learn how your business actually works — the people, the constraints, the edge cases and what success means in plain terms.",
    outputs: ["Problem statement", "Stakeholder map", "Constraints & risks"],
  },
  {
    n: "02",
    name: "Strategy",
    line: "Decide what to build — and what not to.",
    body: "We turn findings into a scoped plan: priorities, architecture direction, build-versus-buy decisions and an honest estimate.",
    outputs: ["Scope & priorities", "Architecture direction", "Estimate & plan"],
  },
  {
    n: "03",
    name: "Design",
    line: "Make it clear before making it real.",
    body: "Flows, interfaces and system design are worked out together, so the experience and the engineering support each other.",
    outputs: ["User flows", "Interface design", "System design"],
  },
  {
    n: "04",
    name: "Engineering",
    line: "Build in small, verifiable increments.",
    body: "Short cycles, working software you can see, automated tests and code review on everything that ships.",
    outputs: ["Working increments", "Automated tests", "Code review"],
  },
  {
    n: "05",
    name: "Deployment",
    line: "Make releasing routine, not risky.",
    body: "Automated pipelines, monitoring and rollback plans mean launch day is uneventful — which is exactly the point.",
    outputs: ["CI/CD pipeline", "Monitoring", "Launch checklist"],
  },
  {
    n: "06",
    name: "Evolution",
    line: "Software is never finished; it is maintained.",
    body: "We measure, learn and improve — security patches, performance work and new features, planned rather than reactive.",
    outputs: ["Support plan", "Roadmap", "Security updates"],
  },
] as const;
