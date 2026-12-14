import { buildMetadata } from "@/lib/seo";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/sections/hero";
import { Commitments } from "@/components/sections/commitments";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { Process } from "@/components/sections/process";
import { Industries } from "@/components/sections/industries";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { FaqSection } from "@/components/shared/faq-section";
import faqs from "@/content/faqs.json";

export const metadata = buildMetadata({
  title: "Stackholic — B2B SaaS Development Company | Custom Software, Web & Mobile Apps",
  description:
    "Stackholic is a B2B SaaS development company in Surat, India. We build secure, scalable SaaS platforms, custom software, web apps, mobile apps, cloud infrastructure and AI/ML solutions for B2B startups and enterprises across 15+ industries.",
  path: "/",
  keywords: [
    "B2B SaaS development company",
    "SaaS development services",
    "custom SaaS development",
    "multi-tenant SaaS architecture",
    "B2B platform development",
    "SaaS MVP development",
    "dedicated SaaS team",
    "SaaS engineering",
    "software development company India",
    "web app development",
    "mobile app development",
    "custom software",
    "cloud DevOps",
    "AI ML development",
    "Stackholic",
  ],
  ogTitle: "Stackholic — B2B SaaS Development Company",
  ogDescription:
    "We build secure, scalable B2B SaaS platforms, custom software, web & mobile apps — engineered to grow your business.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Commitments />
      <TechMarquee />
      <Services />
      <WhyUs />
      <Process />
      <Industries />
      <Testimonials />
      <FaqSection
        faqs={faqs}
        description="Quick answers about working with Stackholic. Can't find what you need? Get in touch."
      />
      <CtaBand />
    </>
  );
}
