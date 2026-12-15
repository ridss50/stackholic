import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SampleNotice } from "@/components/shared/sample-notice";
import { TechChips } from "@/components/shared/tech-chips";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";

// Every known slug is prerendered, so a loading placeholder would only add a flash.
// Opt out of instant-navigation validation instead.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return buildMetadata({
    title: `${study.title} | Stackholic Case Study`,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    noIndex: study.sample,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const relatedServices = study.services.map(getService).filter((service) => service !== undefined);
  const { Body } = study;

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Case Studies", href: "/case-studies" },
          { name: study.industry, href: `/case-studies/${study.slug}` },
        ]}
        eyebrow={study.industry}
        titleLead={study.title}
        titleTail=""
        description={study.summary}
        actions={<CtaButtons primary={{ label: "Discuss a similar project", href: "/contact" }} />}
      />

      <section className="section-y">
        <div className="site-container">
          {study.sample ? (
            <div className="mb-8">
              <SampleNotice kind="project" />
            </div>
          ) : null}

          <div
            className="relative mb-12 aspect-[21/9] overflow-hidden rounded-xl"
            style={{ background: study.cover }}
            aria-hidden="true"
          >
            <div className="bg-blueprint-light absolute inset-0 opacity-70" />
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[1fr_320px]">
            <article className="max-w-[720px]">
              <Body />
            </article>

            <aside className="rounded-xl border border-line bg-soft p-6 lg:sticky lg:top-28">
              <dl className="grid gap-5 text-sm">
                <div>
                  <dt className="mb-1 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">Client</dt>
                  <dd className="text-navy">{study.client}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">Industry</dt>
                  <dd className="text-navy">{study.industry}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">Services</dt>
                  <dd>
                    <ul className="flex flex-col gap-1">
                      {relatedServices.map((service) => (
                        <li key={service.slug}>
                          <Link href={`/services/${service.slug}`} className="font-medium text-navy hover:text-brand">
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="mb-2 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">Technology</dt>
                  <dd>
                    <TechChips items={study.technologies} size="sm" />
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <nav aria-label="More case studies" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            <Link href={`/case-studies/${previous.slug}`} className="group rounded-lg border border-line p-5 hover:border-brand">
              <span className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">
                <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
              </span>
              <span className="block font-heading font-semibold text-navy group-hover:text-brand">{previous.title}</span>
            </Link>
            <Link href={`/case-studies/${next.slug}`} className="group rounded-lg border border-line p-5 text-right hover:border-brand">
              <span className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-subtle uppercase">
                Next <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="block font-heading font-semibold text-navy group-hover:text-brand">{next.title}</span>
            </Link>
          </nav>
        </div>
      </section>

    </>
  );
}
