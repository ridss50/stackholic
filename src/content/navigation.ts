export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Why Us", href: "/#why" },
  { label: "Process", href: "/#process" },
  { label: "Industries", href: "/#industries" },
  { label: "Careers", href: "/careers" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/#services" },
      { label: "Process", href: "/#process" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Web Development", href: "/#services" },
      { label: "Mobile Apps", href: "/#services" },
      { label: "Cloud & DevOps", href: "/#services" },
      { label: "AI / ML", href: "/#services" },
      { label: "QA & Testing", href: "/#services" },
    ],
  },
];
