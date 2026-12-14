import type { BreadcrumbList, ContactPage, Organization, PostalAddress, WebSite, WithContext } from "schema-dts";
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
