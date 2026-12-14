import { CalendarClock, Clock, Users, type LucideIcon } from "lucide-react";
import type { Faq } from "./types";

export type HireRole = {
  slug: string;
  /** e.g. "React" — used as "Hire React Developers". */
  technology: string;
  /** Plural role noun, e.g. "Developers" or "Engineers". */
  role: string;
  group: HireGroup;
  tagline: string;
  intro: string;
  skills: string[];
  useCases: string[];
};

export type HireGroup = "Frontend" | "Backend" | "Mobile" | "Teams";

export const hireGroups: HireGroup[] = ["Frontend", "Backend", "Mobile", "Teams"];

export const hireRoles: HireRole[] = [
  {
    slug: "react-developers",
    technology: "React",
    role: "Developers",
    group: "Frontend",
    tagline: "React, Next.js & TypeScript",
    intro: "Add React engineers who build fast, accessible interfaces and component systems that stay maintainable as your product grows.",
    skills: ["React", "Next.js", "TypeScript", "Redux / Zustand", "TanStack Query", "Tailwind CSS", "Testing Library", "Storybook"],
    useCases: ["SaaS dashboards and admin panels", "Customer portals", "Design-system builds", "Migrating legacy front ends to React"],
  },
  {
    slug: "angular-developers",
    technology: "Angular",
    role: "Developers",
    group: "Frontend",
    tagline: "Enterprise-grade Angular apps",
    intro: "Angular developers experienced with large, structured enterprise applications, RxJS-heavy data flows and long-lived codebases.",
    skills: ["Angular", "TypeScript", "RxJS", "NgRx", "Angular Material", "Jasmine / Karma"],
    useCases: ["Enterprise internal tools", "Complex form-heavy workflows", "AngularJS to Angular upgrades", "Reporting dashboards"],
  },
  {
    slug: "vuejs-developers",
    technology: "Vue.js",
    role: "Developers",
    group: "Frontend",
    tagline: "Vue 3, Nuxt & Pinia",
    intro: "Vue.js developers who build responsive, approachable interfaces with Vue 3, Nuxt and modern tooling.",
    skills: ["Vue 3", "Nuxt", "Pinia", "TypeScript", "Vite", "Vitest"],
    useCases: ["Laravel + Vue applications", "Marketing sites with Nuxt", "Interactive dashboards", "Vue 2 to Vue 3 migrations"],
  },
  {
    slug: "nodejs-developers",
    technology: "Node.js",
    role: "Developers",
    group: "Backend",
    tagline: "APIs, microservices & real-time",
    intro: "Node.js engineers who design reliable APIs, background jobs and real-time services for web and mobile products.",
    skills: ["Node.js", "TypeScript", "NestJS", "Express", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
    useCases: ["REST and GraphQL APIs", "Multi-tenant SaaS back ends", "Real-time chat and notifications", "Third-party integrations"],
  },
  {
    slug: "laravel-developers",
    technology: "Laravel",
    role: "Developers",
    group: "Backend",
    tagline: "PHP, Laravel & MySQL",
    intro: "Laravel developers who ship secure, well-structured PHP applications and APIs quickly — and keep them easy to maintain.",
    skills: ["Laravel", "PHP 8", "MySQL", "Eloquent", "Livewire", "Inertia.js", "Redis", "PHPUnit"],
    useCases: ["Business web applications", "APIs for mobile apps", "E-commerce back ends", "Upgrading older Laravel versions"],
  },
  {
    slug: "flutter-developers",
    technology: "Flutter",
    role: "Developers",
    group: "Mobile",
    tagline: "Cross-platform iOS & Android",
    intro: "Flutter developers who deliver polished iOS and Android apps from one codebase, with custom UI that feels native.",
    skills: ["Flutter", "Dart", "Riverpod / Bloc", "Firebase", "REST & GraphQL", "App Store & Play Store releases"],
    useCases: ["Consumer and B2B mobile apps", "Field-service and offline apps", "MVPs on both platforms", "Rebuilding apps in Flutter"],
  },
  {
    slug: "react-native-developers",
    technology: "React Native",
    role: "Developers",
    group: "Mobile",
    tagline: "Mobile apps with React skills",
    intro: "React Native developers who share code and know-how with your web team while delivering smooth mobile experiences.",
    skills: ["React Native", "Expo", "TypeScript", "Redux / Zustand", "Native modules", "Push notifications"],
    useCases: ["Companion apps for web products", "Cross-platform MVPs", "Expo-based apps", "Performance tuning existing apps"],
  },
  {
    slug: "full-stack-developers",
    technology: "Full-Stack",
    role: "Developers",
    group: "Teams",
    tagline: "End-to-end product engineers",
    intro: "Full-stack developers comfortable across front end, back end and cloud — ideal for small teams and fast-moving products.",
    skills: ["React / Next.js", "Node.js", "Laravel", "PostgreSQL / MySQL", "AWS", "Docker"],
    useCases: ["SaaS MVPs", "Small product teams", "Feature work across the stack", "Prototypes and proofs of concept"],
  },
  {
    slug: "devops-engineers",
    technology: "DevOps",
    role: "Engineers",
    group: "Teams",
    tagline: "CI/CD, cloud & reliability",
    intro: "DevOps engineers who automate delivery, manage cloud infrastructure and keep production observable and reliable.",
    skills: ["AWS", "Azure", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Monitoring & alerting"],
    useCases: ["CI/CD setup", "Cloud migrations", "Cost optimisation", "Observability and incident readiness"],
  },
  {
    slug: "qa-engineers",
    technology: "QA",
    role: "Engineers",
    group: "Teams",
    tagline: "Manual & automated testing",
    intro: "QA engineers who combine careful manual testing with automated suites that run on every release.",
    skills: ["Playwright", "Cypress", "Selenium", "Appium", "Postman", "Test planning"],
    useCases: ["Regression automation", "Release testing", "API testing", "Mobile app testing"],
  },
];

export const hireRoleTitle = (role: HireRole) => `Hire ${role.technology} ${role.role}`;

export function getHireRole(slug: string) {
  return hireRoles.find((role) => role.slug === slug);
}

export const engagementModels: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Dedicated (full-time)",
    description: "Engineers work only on your product, in your tools and rituals. Best for ongoing roadmaps.",
    icon: Users,
  },
  {
    title: "Part-time",
    description: "Steady capacity for maintenance, smaller roadmaps or a specialist skill you need a few days a week.",
    icon: CalendarClock,
  },
  {
    title: "Time & materials",
    description: "Pay for the hours worked on a defined piece of work, with transparent reporting.",
    icon: Clock,
  },
];

export const hiringSteps = [
  { title: "Share your needs", description: "Tell us the skills, seniority, team size and time zone overlap you need." },
  { title: "Meet the engineers", description: "We propose matching profiles and you interview the people who will do the work." },
  { title: "Onboard", description: "Engineers join your tools, standups and code review, under NDA from day one." },
  { title: "Scale as you go", description: "Add or reduce capacity as your roadmap changes." },
];

export const hireFaqs: Faq[] = [
  {
    question: "Can I interview developers before they join?",
    answer: "Yes. You work directly with the people writing the code, so you meet and interview them before they start.",
  },
  {
    question: "Who owns the code they write?",
    answer: "You do. Every engagement includes full IP and code ownership and is covered by an NDA from day one.",
  },
  {
    question: "How do they fit into our team?",
    answer: "Our engineers join your standups, tracker and code review, and follow your processes — with senior oversight from our side.",
  },
  {
    question: "Can we change the team size later?",
    answer: "Yes. You can scale the team up or down as priorities change. Talk to us about notice periods for your engagement.",
  },
];
