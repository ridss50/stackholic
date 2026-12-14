import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CtaBand } from "@/components/sections/cta-band";
import technologies from "@/content/technologies.json";

export const metadata = buildMetadata({
  title: "Technologies — Our Full Engineering Stack | Stackholic",
  description:
    "The technologies Stackholic uses to build SaaS, web and mobile products: React, Next.js, Node.js, Laravel, Flutter, AWS, Azure, Kubernetes, AI/ML and more.",
  path: "/technologies",
});

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function TechnologiesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Technologies", href: "/technologies" }]}
        titleLead="A modern stack, chosen for"
        titleEmphasis="your product"
        description="We pick proven, well-supported technologies that fit your team, budget and roadmap — not the newest trend. Here's what we work with every day."
        actions={<CtaButtons secondary={{ label: "Hire developers", href: "/hire-developers" }} />}
      />

      <section className="section-y">
        <div className="site-container">
          <SectionHeading tag="Our stack" title="Technologies by discipline" />
          <Reveal>
            <Tabs defaultValue={slugify(technologies[0].category)} className="gap-8">
              <TabsList className="mx-auto h-auto flex-wrap justify-center gap-1.5 rounded-xl bg-soft p-1.5">
                {technologies.map((group) => (
                  <TabsTrigger
                    key={group.category}
                    value={slugify(group.category)}
                    className="h-10 rounded-lg px-4 text-[13.5px] font-semibold text-navy data-active:bg-navy data-active:text-white data-[state=active]:bg-navy data-[state=active]:text-white"
                  >
                    {group.category}
                  </TabsTrigger>
                ))}
              </TabsList>
              {technologies.map((group) => (
                <TabsContent key={group.category} value={slugify(group.category)}>
                  <p className="mb-6 text-center text-[15px] text-body-2">{group.description}</p>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex min-h-[84px] items-center justify-center rounded-xl border border-line bg-white px-4 text-center font-heading text-base font-semibold text-navy shadow-xs-brand transition hover:-translate-y-0.5 hover:border-brand hover:shadow-card"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              ))}
            </Tabs>
          </Reveal>
        </div>
      </section>

      {/* Crawlable overview of every category (tabs hide all but one visually). */}
      <section className="section-y border-t border-line bg-soft">
        <div className="site-container">
          <SectionHeading tag="At a glance" title="The complete list" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((group) => (
              <div key={group.category}>
                <h3 className="mb-3 text-lg">{group.category}</h3>
                <p className="text-sm text-subtle">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
