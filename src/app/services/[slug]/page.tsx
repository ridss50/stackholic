import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionHeading, SectionTag } from "@/components/shared/section-heading";
import { TechChips } from "@/components/shared/tech-chips";
import { LinkArrow } from "@/components/shared/link-arrow";
import { CaseStudyCard } from "@/components/shared/case-study-card";
import { FaqSection } from "@/components/shared/faq-section";
import { Process } from "@/components/sections/process";
import { getService, services } from "@/content/services";
import { getHireRole, hireRoleTitle } from "@/content/hire";
import { caseStudies } from "@/content/case-studies";

// Every known slug is prerendered, so a loading placeholder would only add a flash.
// Opt out of instant-navigation validation instead.
export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} Company | Stackholic`,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const related = caseStudies.filter((study) => study.services.includes(service.slug)).slice(0, 3);
  const hireRoles = service.relatedHire.map(getHireRole).filter((role) => role !== undefined);
  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceSchema({ name: service.title, description: service.seoDescription, path })} />
      <PageBanner
        crumbs={[
          { name: "Services", href: "/services" },
          { name: service.shortTitle, href: path },
        ]}
        eyebrow={service.tagline}
        titleLead={service.title}
        titleTail=""
        description={service.intro}
        actions={<CtaButtons secondary={{ label: "What we deliver", href: "#deliver" }} />}
      />

      {/* Is this the right fit? */}
      <section className="section-y">
        <div className="site-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Is this the right fit?</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="text-[clamp(26px,3vw,36px)] tracking-[-0.02em]">
              {service.shortTitle} is a good fit if…
            </Reveal>
          </div>
          <ul className="grid gap-3">
            {service.fitFor.map((item, index) => (
              <li key={item}>
                <Reveal
                  delay={Math.min(index, 2) as 0 | 1 | 2}
                  className="flex items-start gap-3.5 rounded-lg border border-line bg-white p-5 shadow-xs-brand"
                >
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  <span className="text-[15px] text-navy">{item}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we deliver */}
      <section id="deliver" className="section-y border-y border-line bg-soft">
        <div className="site-container">
          <SectionHeading tag="What we deliver" title={`What our ${service.shortTitle.toLowerCase()} work includes`} />
          <ol className="grid gap-4 sm:grid-cols-2">
            {service.deliverables.map((item, index) => (
              <li key={item.title}>
                <Reveal
                  delay={(index % 2) as 0 | 1}
                  className="flex h-full gap-5 rounded-xl border border-line bg-white p-6 sm:p-7"
                >
                  <span className="font-heading text-3xl leading-none font-extrabold text-brand/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-2 text-lg">{item.title}</h3>
                    <p className="text-[14.5px]">{item.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology */}
      <section className="section-y">
        <div className="site-container grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Technology</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="mb-4 text-[clamp(26px,3vw,36px)] tracking-[-0.02em]">
              Tools we use for {service.shortTitle.toLowerCase()}
            </Reveal>
            <Reveal delay={2}>
              <LinkArrow href="/technologies">See our full stack</LinkArrow>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <TechChips items={service.technologies} />
          </Reveal>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-y border-t border-line bg-soft">
          <div className="site-container">
            <SectionHeading tag="Related work" title="How we approach projects like this" />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((study) => (
                <Reveal key={study.slug} className="h-full">
                  <CaseStudyCard study={study} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Process />

      {hireRoles.length > 0 ? (
        <section className="border-y border-line bg-soft py-12">
          <div className="site-container flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-heading text-xl font-semibold text-navy">Prefer to add engineers to your own team?</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {hireRoles.map((role) => (
                <li key={role.slug}>
                  <LinkArrow href={`/hire-developers/${role.slug}`}>{hireRoleTitle(role)}</LinkArrow>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqSection faqs={service.faqs} title={`${service.shortTitle} FAQs`} />

      <section className="border-t border-line py-14">
        <div className="site-container">
          <h2 className="mb-6 font-sans text-xs font-semibold tracking-[0.16em] text-subtle uppercase">
            Explore other services
          </h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`} className="text-[15px] font-medium text-navy hover:text-brand">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
