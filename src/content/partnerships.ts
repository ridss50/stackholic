import { Building, Handshake, Layers, type LucideIcon } from "lucide-react";

export type Partnership = {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  intro: string;
  seoDescription: string;
  idealFor: string[];
  benefits: { title: string; description: string }[];
  steps: { title: string; description: string }[];
};

export const partnerships: Partnership[] = [
  {
    slug: "white-label-development",
    title: "White-Label Development",
    tagline: "We build, you deliver under your brand",
    icon: Layers,
    intro:
      "Offer web, mobile and SaaS development to your clients without growing an in-house team. We build behind the scenes; you own the client relationship and the brand.",
    seoDescription:
      "White-label software development partner for agencies and consultancies. Web, mobile and SaaS builds delivered under your brand.",
    idealFor: [
      "Digital and marketing agencies selling development to their clients",
      "Consultancies that need delivery capacity for client projects",
      "Freelancers who win projects bigger than one person can deliver",
    ],
    benefits: [
      { title: "Your brand, always", description: "We stay invisible to your clients. Deliverables, documentation and handover are prepared for your branding." },
      { title: "NDA from day one", description: "Every engagement is confidential, and you or your client keep full IP and code ownership." },
      { title: "Senior delivery", description: "Experienced engineers, QA and project management, so quality reflects well on you." },
      { title: "Flexible capacity", description: "Scale up for a big launch and back down afterwards." },
    ],
    steps: [
      { title: "Intro call", description: "We learn how you sell, the work you typically win and how you like to communicate." },
      { title: "Pilot project", description: "We start with one project to agree on process, quality bar and reporting." },
      { title: "Ongoing partnership", description: "A predictable delivery partner for future client work." },
    ],
  },
  {
    slug: "agency-partnership",
    title: "Agency Partnership",
    tagline: "Extra engineering capacity for agencies",
    icon: Handshake,
    intro:
      "Co-deliver projects with us as an extension of your agency. We bring engineering depth across web, mobile, cloud and AI; you bring strategy, design or the client relationship.",
    seoDescription:
      "Agency partnership program: co-deliver web, mobile, cloud and AI projects with Stackholic's engineering team.",
    idealFor: [
      "Design and branding studios that need a reliable build partner",
      "Agencies with peaks of work they can't staff permanently",
      "Teams expanding into new technologies like mobile, cloud or AI",
    ],
    benefits: [
      { title: "Shared delivery", description: "Clear split of responsibilities between your team and ours, agreed per project." },
      { title: "Transparent process", description: "Regular demos, shared trackers and clear timelines you can pass on to clients." },
      { title: "Broader offering", description: "Say yes to projects outside your in-house skills." },
      { title: "Long-term support", description: "Maintenance and improvements after launch, so client relationships continue." },
    ],
    steps: [
      { title: "Intro call", description: "We discuss your services, clients and where you need engineering support." },
      { title: "Working agreement", description: "We agree how we scope, estimate, communicate and share responsibilities." },
      { title: "Co-deliver", description: "We deliver projects together and refine the process as we go." },
    ],
  },
  {
    slug: "technology-partnership",
    title: "Technology & Referral Partnership",
    tagline: "Grow together with complementary services",
    icon: Building,
    intro:
      "If you serve the same kinds of businesses we do — hosting, SaaS tools, consulting or recruitment — let's refer work to each other and build joint solutions where it makes sense.",
    seoDescription:
      "Technology and referral partnerships with Stackholic: refer clients, build integrations and grow together.",
    idealFor: [
      "SaaS platforms whose customers need custom integrations or implementation",
      "IT consultancies and hosting providers",
      "Business advisors whose clients need software built",
    ],
    benefits: [
      { title: "Mutual referrals", description: "Introduce clients to a trusted partner for work outside your scope." },
      { title: "Joint solutions", description: "Integrations, implementations and bundled offerings built together." },
      { title: "Client-first approach", description: "Clear communication with every referred client, so your reputation is protected." },
      { title: "Simple to start", description: "No heavy contracts — we agree terms that suit both sides." },
    ],
    steps: [
      { title: "Get in touch", description: "Tell us about your business and the clients you serve." },
      { title: "Agree terms", description: "We agree how referrals and joint work will run." },
      { title: "Grow together", description: "We share opportunities and review how the partnership is going." },
    ],
  },
];

export function getPartnership(slug: string) {
  return partnerships.find((partnership) => partnership.slug === slug);
}
