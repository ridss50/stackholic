export type Service = {
  slug: string;
  title: string;
  description: string;
  /** Brand illustration in /public/images */
  image: string;
};

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom Software Development",
    description:
      "Tailored web and enterprise software built around your exact workflows and designed to scale with your business.",
    image: "/images/custom-software.svg",
  },
  {
    slug: "web-applications",
    title: "Web Application Development",
    description:
      "Fast, secure, responsive web apps with React, Vue, Angular, Node and Laravel — engineered for performance.",
    image: "/images/Web-Application.svg",
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    description:
      "Native and cross-platform iOS & Android apps with Flutter and React Native — smooth on every device.",
    image: "/images/Mobile-App.svg",
  },
  {
    slug: "cloud",
    title: "Cloud Services",
    description:
      "Cloud architecture, migration and optimisation on AWS and Azure — reliable, secure and cost-efficient.",
    image: "/images/Cloud.svg",
  },
  {
    slug: "devops",
    title: "DevOps Services",
    description:
      "CI/CD pipelines, containers and automation that ship code faster, with fewer failures and full visibility.",
    image: "/images/Devops.svg",
  },
  {
    slug: "ai-ml",
    title: "AI / ML Solutions",
    description:
      "From predictive models to generative AI — turn your data into automation, insight and new product features.",
    image: "/images/AIML.svg",
  },
  {
    slug: "qa-testing",
    title: "QA & Testing",
    description:
      "Manual and automated testing that catches issues before your users do — quality you can ship with confidence.",
    image: "/images/QA-and-Testing.svg",
  },
  {
    slug: "support-maintenance",
    title: "Support & Maintenance",
    description:
      "Proactive monitoring, updates and improvements that keep your software fast, secure and always available.",
    image: "/images/Support-and-Maintenance.svg",
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    description:
      "Add vetted developers, designers and QA engineers to your team — scale up fast without the hiring overhead.",
    image: "/images/Staff-Augmentation.svg",
  },
];

/** The six capabilities summarised in the hero "What we deliver" panel. */
export const deliverables = [
  { title: "Custom Software", detail: "Platforms & systems", image: "/images/custom-software.svg" },
  { title: "Web Apps", detail: "React · Vue · Laravel", image: "/images/Web-Application.svg" },
  { title: "Mobile Apps", detail: "iOS · Android · Flutter", image: "/images/Mobile-App.svg" },
  { title: "Cloud & DevOps", detail: "AWS · Azure · CI/CD", image: "/images/Cloud.svg" },
  { title: "AI / ML", detail: "Models & automation", image: "/images/AIML.svg" },
  { title: "QA & Support", detail: "Testing & maintenance", image: "/images/QA-and-Testing.svg" },
] as const;
