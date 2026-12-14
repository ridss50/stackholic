import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { LinkArrow } from "@/components/shared/link-arrow";
import { SampleBadge } from "@/components/shared/sample-notice";
import { TechChips } from "@/components/shared/tech-chips";
import { CtaBand } from "@/components/sections/cta-band";
import { caseStudies } from "@/content/case-studies";
import { getService } from "@/content/services";

export const metadata = buildMetadata({
  title: "Case Studies — How We Build SaaS, Web & Mobile Products | Stackholic",
  description:
    "Case studies from Stackholic: the challenge, our approach, what we delivered and the outcome for SaaS, web, mobile and cloud projects.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Case Studies", href: "/case-studies" }]}
        titleLead="Case studies:"
        titleEmphasis="challenge, approach, outcome"
        description="Each case study walks through the problem, how we approached it, what we delivered and what changed for the business."
        actions={<CtaButtons secondary={{ label: "View portfolio", href: "/portfolio" }} />}
      />
      <section className="section-y">
        <div className="site-container flex flex-col gap-6">
          {caseStudies.map((study) => (
            <Reveal key={study.slug}>
              <article className="group relative grid overflow-hidden rounded-xl border border-line bg-white shadow-xs-brand transition duration-200 hover:border-brand hover:shadow-card md:grid-cols-[320px_1fr]">
                <div className="relative min-h-[180px]" style={{ background: study.cover }} aria-hidden="true">
                  <div className="bg-blueprint-light absolute inset-0 opacity-70" />
                  <span className="absolute bottom-4 left-5 font-heading text-[13px] font-semibold tracking-[0.12em] text-white/85 uppercase">
                    {study.industry}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
                    <span>{study.client}</span>
                    {study.sample ? <SampleBadge /> : null}
                  </div>
                  <h2 className="text-[22px] leading-snug">
                    <Link href={`/case-studies/${study.slug}`} className="after:absolute after:inset-0">
                      {study.title}
                    </Link>
                  </h2>
                  <p className="text-[15px]">{study.summary}</p>
                  <p className="text-[13px] text-subtle">
                    {study.services
                      .map((slug) => getService(slug)?.shortTitle)
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <TechChips items={study.technologies} size="sm" />
                    <LinkArrow href={`/case-studies/${study.slug}`} className="relative z-10">
                      Read case study
                    </LinkArrow>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
