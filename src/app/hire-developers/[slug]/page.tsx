import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionTag } from "@/components/shared/section-heading";
import { TechChips } from "@/components/shared/tech-chips";
import { LinkArrow } from "@/components/shared/link-arrow";
import { FaqSection } from "@/components/shared/faq-section";
import { EngagementModels, HiringSteps } from "@/components/sections/hiring";
import { getHireRole, hireFaqs, hireRoleTitle, hireRoles } from "@/content/hire";
import { services } from "@/content/services";

// Every known slug is prerendered, so a loading placeholder would only add a flash.
// Opt out of instant-navigation validation instead.
export const instant = false;

export function generateStaticParams() {
  return hireRoles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hire-developers/[slug]">) {
  const { slug } = await params;
  const role = getHireRole(slug);
  if (!role) return {};
  const title = hireRoleTitle(role);
  return buildMetadata({
    title: `${title} in India | Dedicated ${role.technology} Team | Stackholic`,
    description: `${title} from Stackholic. ${role.intro} Interview first, NDA-protected, full IP ownership.`,
    path: `/hire-developers/${role.slug}`,
  });
}

export default async function HireRolePage({ params }: PageProps<"/hire-developers/[slug]">) {
  const { slug } = await params;
  const role = getHireRole(slug);
  if (!role) notFound();

  const title = hireRoleTitle(role);
  const path = `/hire-developers/${role.slug}`;
  const relatedServices = services.filter((service) => service.relatedHire.includes(role.slug));
  const otherRoles = hireRoles.filter((item) => item.slug !== role.slug);

  return (
    <>
      <JsonLd data={serviceSchema({ name: title, description: role.intro, path })} />
      <PageBanner
        crumbs={[
          { name: "Hire Developers", href: "/hire-developers" },
          { name: `${role.technology} ${role.role}`, href: path },
        ]}
        eyebrow={role.tagline}
        titleLead="Hire"
        titleEmphasis={`${role.technology} ${role.role.toLowerCase()}`}
        description={role.intro}
        actions={<CtaButtons primary={{ label: `Hire ${role.technology} ${role.role.toLowerCase()}`, href: "/contact" }} secondary={{ label: "How hiring works", href: "#how" }} />}
      />

      <section className="section-y">
        <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Skills</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="mb-6 text-[clamp(26px,3vw,34px)] tracking-[-0.02em]">
              What our {role.technology} {role.role.toLowerCase()} work with
            </Reveal>
            <Reveal delay={2}>
              <TechChips items={role.skills} />
            </Reveal>
          </div>
          <div>
            <Reveal>
              <SectionTag>Typical work</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="mb-6 text-[clamp(26px,3vw,34px)] tracking-[-0.02em]">
              Where they help most
            </Reveal>
            <ul className="grid gap-3">
              {role.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-3 rounded-lg border border-line bg-white p-4">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  <span className="text-[15px] text-navy">{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EngagementModels />
      <div id="how" className="scroll-mt-28">
        <HiringSteps />
      </div>

      {relatedServices.length > 0 ? (
        <section className="border-y border-line bg-soft py-12">
          <div className="site-container flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-heading text-xl font-semibold text-navy">Need a full project instead?</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {relatedServices.map((service) => (
                <li key={service.slug}>
                  <LinkArrow href={`/services/${service.slug}`}>{service.title}</LinkArrow>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqSection faqs={hireFaqs} title={`Hiring ${role.technology} ${role.role.toLowerCase()}: FAQs`} />

      <section className="border-t border-line py-14">
        <div className="site-container">
          <h2 className="mb-6 font-sans text-xs font-semibold tracking-[0.16em] text-subtle uppercase">Other roles</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherRoles.map((item) => (
              <li key={item.slug}>
                <Link href={`/hire-developers/${item.slug}`} className="text-[15px] font-medium text-navy hover:text-brand">
                  {hireRoleTitle(item)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
