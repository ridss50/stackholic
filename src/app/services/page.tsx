import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { ServiceGrid } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { TechMarquee } from "@/components/sections/tech-marquee";

export const metadata = buildMetadata({
  title: "Software Development Services — SaaS, Web, Mobile, Cloud & AI | Stackholic",
  description:
    "Explore Stackholic's software development services: custom SaaS, web and mobile apps, cloud, DevOps, AI/ML, QA, support and staff augmentation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Services", href: "/services" }]}
        titleLead="Services that take your product from"
        titleEmphasis="idea to scale"
        description="One accountable partner for strategy, design, engineering, cloud and long-term support. Pick a single service or combine them into a dedicated team."
        actions={<CtaButtons secondary={{ label: "Hire developers", href: "/hire-developers" }} />}
      />
      <section className="section-y">
        <div className="site-container">
          <ServiceGrid />
        </div>
      </section>
      <TechMarquee />
      <Process />
      <CtaBand />
    </>
  );
}
