import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqSection } from "@/components/shared/faq-section";
import { EngagementModels, HiringSteps } from "@/components/sections/hiring";
import { CtaBand } from "@/components/sections/cta-band";
import { hireFaqs, hireGroups, hireRoleTitle, hireRoles } from "@/content/hire";

export const metadata = buildMetadata({
  title: "Hire Dedicated Developers in India — React, Node.js, Laravel, Flutter | Stackholic",
  description:
    "Hire dedicated React, Angular, Vue, Node.js, Laravel, Flutter, React Native, full-stack, DevOps and QA engineers. Interview first, scale as you grow.",
  path: "/hire-developers",
});

export default function HireDevelopersPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Hire Developers", href: "/hire-developers" }]}
        titleLead="Hire dedicated developers who"
        titleEmphasis="work like your own team"
        description="Add vetted engineers to your product team without a long hiring process. Interview them first, keep full control of priorities, and scale up or down as your roadmap changes."
        actions={<CtaButtons primary={{ label: "Hire developers", href: "/contact" }} secondary={{ label: "Engagement models", href: "#models" }} />}
      />

      <section className="section-y">
        <div className="site-container">
          <SectionHeading tag="Roles" title="Engineers for every part of your stack" />
          <div className="grid gap-8 lg:grid-cols-4">
            {hireGroups.map((group) => (
              <div key={group}>
                <h3 className="mb-3 font-sans text-xs font-semibold tracking-[0.16em] text-brand uppercase">{group}</h3>
                <ul className="flex flex-col gap-3">
                  {hireRoles
                    .filter((role) => role.group === group)
                    .map((role) => (
                      <li key={role.slug}>
                        <Reveal className="group relative rounded-xl border border-line bg-white p-5 shadow-xs-brand transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-card">
                          <h4 className="font-heading text-base font-semibold text-navy">
                            <Link href={`/hire-developers/${role.slug}`} className="after:absolute after:inset-0">
                              {hireRoleTitle(role)}
                            </Link>
                          </h4>
                          <p className="mt-1 text-[13px] text-subtle">{role.tagline}</p>
                          <ArrowRight
                            className="absolute top-5 right-5 size-4 text-subtle transition group-hover:translate-x-0.5 group-hover:text-brand"
                            aria-hidden="true"
                          />
                        </Reveal>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="models" className="scroll-mt-28">
        <EngagementModels />
      </div>
      <HiringSteps />
      <FaqSection faqs={hireFaqs} title="Hiring FAQs" className="border-t border-line bg-soft" />
      <CtaBand />
    </>
  );
}
