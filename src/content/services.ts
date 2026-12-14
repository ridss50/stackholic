import type { Deliverable, Faq } from "./types";

export type Service = {
  slug: string;
  title: string;
  /** Short label for menus and chips. */
  shortTitle: string;
  /** One-line subtitle shown in the mega menu. */
  tagline: string;
  /** Card description on the home page and services hub. */
  description: string;
  /** Brand illustration in /public/images */
  image: string;
  /** Hero paragraph on the service page. */
  intro: string;
  seoDescription: string;
  fitFor: string[];
  deliverables: Deliverable[];
  technologies: string[];
  faqs: Faq[];
  /** Slugs from content/hire.ts */
  relatedHire: string[];
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Platforms built around your workflows",
    description:
      "Tailored web and enterprise software built around your exact workflows and designed to scale with your business.",
    image: "/images/custom-software.svg",
    intro:
      "Off-the-shelf tools force your team to work around them. We design and build software around the way your business actually runs — from internal operations platforms to customer-facing B2B SaaS products.",
    seoDescription:
      "Custom software development company in India. Stackholic builds secure, scalable B2B SaaS platforms and enterprise software around your exact workflows.",
    fitFor: [
      "Your team relies on spreadsheets or disconnected tools to run core processes.",
      "You are launching a SaaS product and need a partner from MVP to scale.",
      "Your existing system is hard to change, slow, or no longer supported.",
    ],
    deliverables: [
      { title: "Discovery & scoping", description: "Workshops, user journeys and a prioritised backlog so you know what is being built, and why, before development starts." },
      { title: "SaaS & multi-tenant architecture", description: "Tenant isolation, role-based access, billing hooks and audit trails designed in from day one." },
      { title: "Integrations", description: "Connections to your CRM, ERP, payment gateways and third-party APIs, with reliable sync and error handling." },
      { title: "Modernisation", description: "Incremental migration of legacy systems to a maintainable, cloud-ready stack without stopping the business." },
    ],
    technologies: ["React", "Next.js", "Node.js", "Laravel", "PostgreSQL", "MySQL", "AWS", "Docker"],
    faqs: [
      { question: "Do we own the source code?", answer: "Yes. You receive full IP and code ownership, and every engagement is covered by an NDA from day one." },
      { question: "Can you start from an idea rather than a detailed spec?", answer: "Yes. Our Discover phase turns goals and constraints into a scoped backlog, UX flows and a clickable prototype before development begins." },
      { question: "How do we track progress?", answer: "We work in agile sprints with regular demos, so you see working software throughout the project and can adjust priorities as you learn." },
    ],
    relatedHire: ["full-stack-developers", "nodejs-developers", "react-developers"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    tagline: "Fast, secure, responsive web apps",
    description:
      "Fast, secure, responsive web apps with React, Vue, Angular, Node and Laravel — engineered for performance.",
    image: "/images/Web-Application.svg",
    intro:
      "From customer portals to complex dashboards, we build web applications that load fast, work on every screen and stay easy to extend as your product grows.",
    seoDescription:
      "Web application development with React, Next.js, Vue, Angular, Node.js and Laravel. Fast, secure, responsive web apps from Stackholic.",
    fitFor: [
      "You need a customer portal, dashboard or admin panel built properly.",
      "Your current web app is slow, hard to maintain or poor on mobile.",
      "You want a modern front end on top of an existing back end.",
    ],
    deliverables: [
      { title: "Front-end engineering", description: "Accessible, responsive interfaces in React, Vue or Angular with a reusable component system." },
      { title: "APIs & back end", description: "REST or GraphQL APIs in Node.js or Laravel with authentication, validation and documentation." },
      { title: "Performance & SEO", description: "Server rendering, caching and Core Web Vitals tuning so pages load quickly and rank well." },
      { title: "Admin & reporting", description: "Role-based admin panels, exports and dashboards your operations team can actually use." },
    ],
    technologies: ["React", "Next.js", "Vue.js", "Angular", "Node.js", "Laravel", "TypeScript", "Tailwind CSS"],
    faqs: [
      { question: "Which framework should we use?", answer: "It depends on your team, hiring plans and existing systems. We recommend a stack during discovery and explain the trade-offs rather than defaulting to one tool." },
      { question: "Will the app work well on mobile browsers?", answer: "Yes. Every interface we build is responsive and tested across common screen sizes and browsers." },
    ],
    relatedHire: ["react-developers", "angular-developers", "vuejs-developers", "laravel-developers"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "iOS & Android with Flutter or React Native",
    description:
      "Native and cross-platform iOS & Android apps with Flutter and React Native — smooth on every device.",
    image: "/images/Mobile-App.svg",
    intro:
      "We design and build mobile apps that feel native on iOS and Android, share as much code as sensible, and are ready for app-store release and long-term updates.",
    seoDescription:
      "Mobile app development for iOS and Android with Flutter and React Native. Stackholic builds smooth, secure cross-platform apps.",
    fitFor: [
      "You need one app on both iOS and Android without doubling the cost.",
      "Your field teams or customers need offline-capable mobile tools.",
      "You have a web product and want a companion mobile app.",
    ],
    deliverables: [
      { title: "Cross-platform apps", description: "Flutter or React Native apps with a single codebase and platform-specific polish where it matters." },
      { title: "UX for small screens", description: "Mobile-first flows, gestures and offline states designed and prototyped before build." },
      { title: "Device features", description: "Push notifications, camera, maps, payments, biometrics and background sync." },
      { title: "Release & updates", description: "App Store and Play Store submission, crash monitoring and ongoing releases." },
    ],
    technologies: ["Flutter", "React Native", "Dart", "TypeScript", "Firebase", "Node.js"],
    faqs: [
      { question: "Flutter or React Native?", answer: "Both produce high-quality apps. We usually recommend React Native if you already use React on the web, and Flutter when you want pixel-perfect custom UI. We'll advise based on your product." },
      { question: "Do you handle app-store submission?", answer: "Yes. We prepare builds, store listings and handle the review process for both stores." },
    ],
    relatedHire: ["flutter-developers", "react-native-developers"],
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    shortTitle: "Cloud",
    tagline: "AWS & Azure architecture and migration",
    description:
      "Cloud architecture, migration and optimisation on AWS and Azure — reliable, secure and cost-efficient.",
    image: "/images/Cloud.svg",
    intro:
      "We design cloud infrastructure that is secure by default, scales with demand and doesn't surprise you on the monthly bill — whether you're launching fresh or moving off on-premise servers.",
    seoDescription:
      "Cloud architecture, migration and cost optimisation on AWS and Azure. Reliable, secure, cost-efficient cloud services from Stackholic.",
    fitFor: [
      "You're moving from shared hosting or on-premise servers to the cloud.",
      "Your cloud bill keeps growing without a clear reason.",
      "You need better uptime, backups and security for a production app.",
    ],
    deliverables: [
      { title: "Architecture design", description: "Right-sized, well-documented infrastructure on AWS or Azure built for your traffic and compliance needs." },
      { title: "Migration", description: "Planned, staged moves of apps and databases with rollback paths and minimal downtime." },
      { title: "Cost optimisation", description: "Reviews of usage, reserved capacity and architecture to cut waste." },
      { title: "Security & backups", description: "Network isolation, secrets management, encrypted backups and tested recovery." },
    ],
    technologies: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "PostgreSQL"],
    faqs: [
      { question: "Can you work with our existing cloud account?", answer: "Yes. We can review and improve what you already run, or set up a new, well-structured account from scratch." },
    ],
    relatedHire: ["devops-engineers"],
  },
  {
    slug: "devops-services",
    title: "DevOps Services",
    shortTitle: "DevOps",
    tagline: "CI/CD, containers and automation",
    description:
      "CI/CD pipelines, containers and automation that ship code faster, with fewer failures and full visibility.",
    image: "/images/Devops.svg",
    intro:
      "Manual deployments are slow and risky. We automate how your code is built, tested and released, so your team ships more often with fewer surprises.",
    seoDescription:
      "DevOps services: CI/CD pipelines, Docker, Kubernetes, infrastructure as code and monitoring. Ship faster with fewer failures.",
    fitFor: [
      "Releases are manual, stressful or limited to certain people.",
      "You have no clear view of errors and performance in production.",
      "Environments drift and 'it works on my machine' is a common phrase.",
    ],
    deliverables: [
      { title: "CI/CD pipelines", description: "Automated build, test and deploy pipelines with approvals and one-click rollback." },
      { title: "Containers & orchestration", description: "Dockerised services and Kubernetes or managed container platforms." },
      { title: "Infrastructure as code", description: "Reproducible environments defined in Terraform, reviewed like any other code." },
      { title: "Monitoring & alerting", description: "Logs, metrics, uptime checks and alerts that reach the right person." },
    ],
    technologies: ["GitHub Actions", "GitLab CI", "Docker", "Kubernetes", "Terraform", "AWS", "Azure"],
    faqs: [
      { question: "Do we need Kubernetes?", answer: "Not always. Many products are better served by simpler managed services. We recommend the least complex setup that meets your reliability needs." },
    ],
    relatedHire: ["devops-engineers"],
  },
  {
    slug: "ai-ml-solutions",
    title: "AI / ML Solutions",
    shortTitle: "AI / ML",
    tagline: "Predictive models and generative AI",
    description:
      "From predictive models to generative AI — turn your data into automation, insight and new product features.",
    image: "/images/AIML.svg",
    intro:
      "We help you find where AI genuinely adds value — then build it into your product with the data pipelines, evaluation and guardrails needed to run it in production.",
    seoDescription:
      "AI and machine learning development: generative AI features, LLM integrations, predictive models and automation for B2B products.",
    fitFor: [
      "You want to add AI features (search, assistants, summaries) to your product.",
      "Your team spends hours on repetitive document or data work.",
      "You have data but no clear way to turn it into predictions or insight.",
    ],
    deliverables: [
      { title: "Generative AI features", description: "LLM-powered assistants, retrieval-augmented search and content generation inside your product." },
      { title: "Process automation", description: "Extraction, classification and routing of documents, emails and tickets." },
      { title: "Predictive models", description: "Forecasting, scoring and recommendation models trained on your data." },
      { title: "Evaluation & guardrails", description: "Testing, monitoring and safety checks so AI output stays accurate and appropriate." },
    ],
    technologies: ["Python", "PyTorch", "LangChain", "OpenAI API", "Vector databases", "FastAPI"],
    faqs: [
      { question: "Is our data used to train public models?", answer: "We design integrations so your data stays within your accounts and the providers' business terms. We discuss data handling and privacy before any build begins." },
    ],
    relatedHire: ["full-stack-developers"],
  },
  {
    slug: "qa-testing",
    title: "QA & Testing",
    shortTitle: "QA & Testing",
    tagline: "Manual and automated quality assurance",
    description:
      "Manual and automated testing that catches issues before your users do — quality you can ship with confidence.",
    image: "/images/QA-and-Testing.svg",
    intro:
      "Bugs found by customers cost far more than bugs found by testers. We build QA into delivery with a mix of manual exploration and automated regression suites.",
    seoDescription:
      "Software QA and testing services: manual testing, test automation, API and performance testing for web and mobile apps.",
    fitFor: [
      "Releases regularly break features that used to work.",
      "You have no automated tests, or tests nobody trusts.",
      "You need independent QA for a product built by another team.",
    ],
    deliverables: [
      { title: "Test strategy", description: "A risk-based plan covering what to test manually, what to automate and when." },
      { title: "Test automation", description: "End-to-end, API and regression suites that run in your CI pipeline." },
      { title: "Manual & exploratory testing", description: "Structured testing across devices and browsers before each release." },
      { title: "Performance testing", description: "Load and stress tests to find bottlenecks before your users do." },
    ],
    technologies: ["Playwright", "Cypress", "Selenium", "Appium", "Postman", "k6"],
    faqs: [
      { question: "Can you test software another company built?", answer: "Yes. We regularly start with a QA audit of an existing product and then set up ongoing testing." },
    ],
    relatedHire: ["qa-engineers"],
  },
  {
    slug: "support-maintenance",
    title: "Support & Maintenance",
    shortTitle: "Support",
    tagline: "Monitoring, updates and improvements",
    description:
      "Proactive monitoring, updates and improvements that keep your software fast, secure and always available.",
    image: "/images/Support-and-Maintenance.svg",
    intro:
      "Software needs care after launch. We keep your application secure, up to date and improving, so small issues never grow into outages.",
    seoDescription:
      "Software support and maintenance: monitoring, security updates, bug fixes and continuous improvements for web and mobile apps.",
    fitFor: [
      "Your app is live but nobody is actively maintaining it.",
      "Dependencies and frameworks are out of date or unsupported.",
      "You need a dependable team for fixes and small improvements.",
    ],
    deliverables: [
      { title: "Monitoring", description: "Uptime, error and performance monitoring with clear escalation." },
      { title: "Security updates", description: "Regular dependency, framework and server patching." },
      { title: "Bug fixes", description: "Triage and resolution of issues, prioritised by business impact." },
      { title: "Continuous improvement", description: "Small features and performance improvements as your product evolves." },
    ],
    technologies: ["Sentry", "Grafana", "AWS CloudWatch", "Azure Monitor", "GitHub"],
    faqs: [
      { question: "Can you take over an app built by someone else?", answer: "Yes. We start with a code and infrastructure review, document what we find, and then take over maintenance." },
    ],
    relatedHire: ["full-stack-developers", "devops-engineers"],
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    shortTitle: "Staff Augmentation",
    tagline: "Vetted engineers who join your team",
    description:
      "Add vetted developers, designers and QA engineers to your team — scale up fast without the hiring overhead.",
    image: "/images/Staff-Augmentation.svg",
    intro:
      "Need more hands without a long hiring process? Our engineers join your team, work in your tools and rituals, and scale up or down as your roadmap changes.",
    seoDescription:
      "IT staff augmentation: add vetted developers, designers and QA engineers to your team. Scale up fast without hiring overhead.",
    fitFor: [
      "Your roadmap is ahead of your hiring plan.",
      "You need a specific skill for a few months, not forever.",
      "You want a dedicated team but keep day-to-day product control.",
    ],
    deliverables: [
      { title: "Dedicated developers", description: "Full-time engineers who work exclusively on your product." },
      { title: "Flexible team size", description: "Scale the team up or down as priorities change." },
      { title: "Your process, your tools", description: "Engineers join your standups, tracker and code review." },
      { title: "Senior oversight", description: "Technical leadership and quality checks from our side." },
    ],
    technologies: ["React", "Node.js", "Laravel", "Flutter", "React Native", "AWS"],
    faqs: [
      { question: "Can we interview engineers before they join?", answer: "Yes. You work directly with the people writing the code, so you can meet them before they start." },
    ],
    relatedHire: ["full-stack-developers", "react-developers", "nodejs-developers", "qa-engineers"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

/** The six capabilities summarised in the hero "What we deliver" panel. */
export const deliverables = [
  { title: "Custom Software", detail: "Platforms & systems", image: "/images/custom-software.svg" },
  { title: "Web Apps", detail: "React · Vue · Laravel", image: "/images/Web-Application.svg" },
  { title: "Mobile Apps", detail: "iOS · Android · Flutter", image: "/images/Mobile-App.svg" },
  { title: "Cloud & DevOps", detail: "AWS · Azure · CI/CD", image: "/images/Cloud.svg" },
  { title: "AI / ML", detail: "Models & automation", image: "/images/AIML.svg" },
  { title: "QA & Support", detail: "Testing & maintenance", image: "/images/QA-and-Testing.svg" },
] as const;
