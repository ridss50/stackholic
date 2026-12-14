import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { toSummary } from "@/components/shared/case-study-card";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { caseStudies } from "@/content/case-studies";

export const metadata = buildMetadata({
  title: "Portfolio — SaaS, Web & Mobile Projects | Stackholic",
  description:
    "Explore the SaaS platforms, web applications and mobile apps Stackholic designs and builds for businesses across industries.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Portfolio", href: "/portfolio" }]}
        titleLead="Products we've"
        titleEmphasis="designed and built"
        description="A look at the kinds of platforms, apps and infrastructure we deliver — filter by industry, then open a project to see the challenge, approach and outcome."
        actions={<CtaButtons primary={{ label: "Discuss a similar project", href: "/contact" }} secondary={{ label: "Read case studies", href: "/case-studies" }} />}
      />
      <section className="section-y">
        <div className="site-container">
          <PortfolioGrid studies={caseStudies.map(toSummary)} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
