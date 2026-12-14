import {
  CircleCheck,
  Clock,
  FileCheck,
  Headset,
  Lock,
  RefreshCw,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export const hero = {
  eyebrow: "Software Engineering Company",
  titleLead: "Software engineering that",
  titleEmphasis: "moves your business forward",
  lead: "Stackholic is a web & mobile app development company. We design, build and scale secure, reliable software — from custom platforms and mobile apps to cloud, DevOps and AI — for businesses across more than 15 industries.",
  primaryCta: { label: "Request a Consultation", href: "/contact" },
  secondaryCta: { label: "View our services", href: "/#services" },
  trustedBy: "Trusted by 60+ businesses",
};

export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 140, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Industries" },
  { value: 100, suffix: "%", label: "Client satisfaction" },
];

export const commitments: { label: string; icon: LucideIcon }[] = [
  { label: "NDA & confidentiality", icon: ShieldCheck },
  { label: "Full IP & code ownership", icon: FileCheck },
  { label: "Secure SDLC", icon: Lock },
  { label: "On-Time Delivery", icon: Clock },
  { label: "Quality assured", icon: CircleCheck },
];

export const whyPoints: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Senior, dedicated teams",
    description:
      "You work directly with the people writing the code — no layers, no hand-offs, no juniors learning on your budget.",
    icon: Users,
  },
  {
    title: "Outcome over output",
    description:
      "Every decision is tied to your business goals, so the software we ship actually moves the metrics that matter.",
    icon: Target,
  },
  {
    title: "Transparent & agile",
    description:
      "Regular demos, clear timelines and full visibility into progress — you're never left wondering where things stand.",
    icon: RefreshCw,
  },
  {
    title: "Long-term support",
    description:
      "Tested, documented and cloud-ready builds, plus ongoing maintenance — so your software keeps working as you scale.",
    icon: Headset,
  },
];

export const processSteps = [
  { title: "Discover", description: "We dig into your goals, users and constraints to define what success really looks like." },
  { title: "Design", description: "UX flows and clickable UI prototypes you can test and refine before a line of code." },
  { title: "Build", description: "Agile sprints with regular demos, clean architecture and code you fully own." },
  { title: "Launch", description: "Automated, tested deployment to the cloud — smooth releases with zero downtime." },
  { title: "Support", description: "Ongoing monitoring, improvements and new features as your product grows." },
];

export const cta = {
  tag: "Start a project",
  title: "Let's build the SaaS your customers will love.",
  body: "Tell us about your SaaS or software project. We'll help you scope, plan and ship it — with a free, no-obligation 30-minute strategy call.",
  points: ["Free 30-min strategy call", "NDA-protected from day one", "Response within one business day"],
  asideTitle: "Talk to our SaaS team",
  asideBody: "We're here to help you scope and ship your next product.",
};
