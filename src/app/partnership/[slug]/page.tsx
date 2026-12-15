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
import { getPartnership, partnerships } from "@/content/partnerships";

// Every known slug is prerendered, so a loading placeholder would only add a flash.
// Opt out of instant-navigation validation instead.
export const instant = false;

export function generateStaticParams() {
  return partnerships.map((partnership) => ({ slug: partnership.slug }));
}

export async function generateMetadata({ params }: PageProps<"/partnership/[slug]">) {
  const { slug } = await params;
  const partnership = getPartnership(slug);
  if (!partnership) return {};
  return buildMetadata({
    title: `${partnership.title} | Stackholic Partnership`,
    description: partnership.seoDescription,
    path: `/partnership/${partnership.slug}`,
  });
}

export default async function PartnershipDetailPage({ params }: PageProps<"/partnership/[slug]">) {
  const { slug } = await params;
  const partnership = getPartnership(slug);
  if (!partnership) notFound();

  const path = `/partnership/${partnership.slug}`;
  const others = partnerships.filter((item) => item.slug !== partnership.slug);

  return (
    <>
      <JsonLd data={serviceSchema({ name: partnership.title, description: partnership.seoDescription, path })} />
      <PageBanner
        crumbs={[
          { name: "Partnership", href: "/partnership" },
          { name: partnership.title, href: path },
        ]}
        eyebrow={partnership.tagline}
        titleLead={partnership.title}
        titleTail=""
        description={partnership.intro}
        actions={<CtaButtons primary={{ label: "Become a partner", href: "/contact" }} secondary={{ label: "How it works", href: "#how" }} />}
      />

      <section className="section-y">
        <div className="site-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Who it&apos;s for</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="text-[clamp(26px,3vw,36px)] tracking-[-0.02em]">
              Ideal partners
            </Reveal>
          </div>
          <ul className="grid gap-3">
            {partnership.idealFor.map((item) => (
              <li key={item} className="flex items-start gap-3.5 rounded-lg border border-line bg-white p-5 shadow-xs-brand">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                <span className="text-[15px] text-navy">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-y border-line bg-soft">
        <div className="site-container">
          <SectionHeading tag="Benefits" title="What you get as a partner" />
          <div className="grid gap-4 sm:grid-cols-2">
            {partnership.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={(index % 2) as 0 | 1} className="rounded-xl border border-line bg-white p-7">
                <h3 className="mb-2 text-lg">{benefit.title}</h3>
                <p className="text-[14.5px]">{benefit.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="section-y scroll-mt-28">
        <div className="site-container">
          <SectionHeading tag="How it works" title="Getting started is simple" />
          <ol className="grid gap-4 md:grid-cols-3">
            {partnership.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index as 0 | 1 | 2} className="h-full rounded-xl border border-line bg-white p-6">
                  <span className="mb-4 grid size-10 place-items-center rounded-full bg-navy font-heading text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mb-2 text-lg">{step.title}</h3>
                  <p className="text-sm">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-14">
        <div className="site-container">
          <h2 className="mb-6 font-sans text-xs font-semibold tracking-[0.16em] text-subtle uppercase">
            Other partnership programs
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/partnership/${item.slug}`} className="text-[15px] font-medium text-navy hover:text-brand">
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
