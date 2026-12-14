import type {
  AboutPage,
  BlogPosting,
  BreadcrumbList,
  ContactPage,
  FAQPage,
  Organization,
  PostalAddress,
  Service,
  WebSite,
  WithContext,
} from "schema-dts";
import site from "@/content/site.json";
import { absoluteUrl } from "@/lib/seo";

const logoUrl = absoluteUrl("/images/bluelogo.png");

const postalAddress: PostalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.countryCode,
};

const organization = {
  "@type": "Organization" as const,
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  alternateName: site.legalName,
  url: absoluteUrl("/"),
  logo: logoUrl,
  description: site.shortDescription,
  foundingDate: site.foundingDate,
  areaServed: "Worldwide",
  email: site.email.info,
  telephone: site.phone.schema,
  address: postalAddress,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone.schema,
    email: site.email.info,
    contactType: "customer service",
  },
  sameAs: [site.social.instagram, site.social.linkedin, site.social.clutch],
} satisfies Organization;

export function organizationSchema(): WithContext<Organization> {
  return { "@context": "https://schema.org", ...organization };
}

export function websiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function contactPageSchema(): WithContext<ContactPage> {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${site.name}`,
    url: absoluteUrl("/contact"),
    description: "Contact Stackholic for software, web and mobile app development services.",
    mainEntity: organization,
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(input: { name: string; description: string; path: string }): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    serviceType: input.name,
    areaServed: "Worldwide",
    provider: { "@id": absoluteUrl("/#organization") },
  };
}

export function aboutPageSchema(): WithContext<AboutPage> {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${site.name}`,
    url: absoluteUrl("/about"),
    mainEntity: organization,
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  path: string;
  date: string;
  author: string;
}): WithContext<BlogPosting> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    mainEntityOfPage: absoluteUrl(post.path),
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author, url: absoluteUrl("/") },
    publisher: { "@id": absoluteUrl("/#organization") },
    image: absoluteUrl("/opengraph-image"),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
