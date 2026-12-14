import {
  BookOpen,
  Briefcase,
  Building,
  Cpu,
  FolderKanban,
  Handshake,
  Newspaper,
  type LucideIcon,
} from "lucide-react";
import { services } from "./services";
import { hireRoleTitle, hireRoles } from "./hire";

export type NavLink = { label: string; href: string };
export type RichNavLink = NavLink & { description: string };

export const serviceMenu: (RichNavLink & { image: string })[] = services.map((service) => ({
  label: service.title,
  href: `/services/${service.slug}`,
  description: service.tagline,
  image: service.image,
}));

export const hireMenu = hireRoles.map((role) => ({
  label: hireRoleTitle(role),
  href: `/hire-developers/${role.slug}`,
  description: role.tagline,
  group: role.group,
}));

export const companyMenu: (RichNavLink & { icon: LucideIcon })[] = [
  { label: "About Us", href: "/about", description: "Who we are and how we work", icon: Building },
  { label: "Portfolio", href: "/portfolio", description: "Products we've designed and built", icon: FolderKanban },
  { label: "Case Studies", href: "/case-studies", description: "Challenges, approach and outcomes", icon: BookOpen },
  { label: "Technologies", href: "/technologies", description: "Our full engineering stack", icon: Cpu },
  { label: "Partnership", href: "/partnership", description: "White-label and agency programs", icon: Handshake },
  { label: "Blog", href: "/blog", description: "Insights on SaaS and engineering", icon: Newspaper },
  { label: "Careers", href: "/careers", description: "Join our engineering team", icon: Briefcase },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: services.map((service) => ({ label: service.shortTitle, href: `/services/${service.slug}` })),
  },
  {
    heading: "Hire Developers",
    links: [
      ...hireRoles.slice(0, 7).map((role) => ({ label: `${role.technology} ${role.role}`, href: `/hire-developers/${role.slug}` })),
      { label: "All roles", href: "/hire-developers" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Technologies", href: "/technologies" },
      { label: "Partnership", href: "/partnership" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Sitemap", href: "/sitemap.xml" },
];
