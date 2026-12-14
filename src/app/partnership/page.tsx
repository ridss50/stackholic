import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBand } from "@/components/sections/cta-band";
import { commitments } from "@/content/home";
import { partnerships } from "@/content/partnerships";

export const metadata = buildMetadata({
  title: "Partner With Stackholic — White-Label, Agency & Technology Partnerships",
  description:
    "Partner with Stackholic as a white-label development partner, agency delivery partner or technology and referral partner.",
  path: "/partnership",
});

export default function PartnershipPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Partnership", href: "/partnership" }]}
        titleLead="Grow your business with an"
        titleEmphasis="engineering partner"
        description="Agencies, consultancies and technology companies partner with us to deliver more, say yes to bigger projects and serve their clients better."
        actions={<CtaButtons primary={{ label: "Become a partner", href: "/contact" }} />}
      />

      <section className="section-y">
        <div className="site-container">
          <SectionHeading tag="Partnership programs" title="Choose how we work together" />
          <div className="grid gap-5 lg:grid-cols-3">
            {partnerships.map(({ icon: Icon, ...partnership }, index) => (
              <Reveal
                key={partnership.slug}
                delay={index as 0 | 1 | 2}
                className="group relative flex flex-col rounded-xl border border-line bg-white p-7 shadow-xs-brand transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-card"
              >
                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-[22px]" aria-hidden="true" />
                </span>
                <h3 className="mb-1.5 text-xl">
                  <Link href={`/partnership/${partnership.slug}`} className="after:absolute after:inset-0">
                    {partnership.title}
                  </Link>
                </h3>
                <p className="mb-3 text-sm font-medium text-brand-2">{partnership.tagline}</p>
                <p className="text-[14.5px]">{partnership.intro}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy group-hover:text-brand">
                  Learn more <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-soft py-12">
        <div className="site-container">
          <p className="mb-5 text-center text-[11.5px] font-semibold tracking-[0.16em] text-subtle uppercase">
            Every partnership includes
          </p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {commitments.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-navy">
                <Icon className="size-[17px] text-brand" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
