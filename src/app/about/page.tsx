import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { aboutPageSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { SectionHeading, SectionTag } from "@/components/shared/section-heading";
import { Commitments } from "@/components/sections/commitments";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { ContactInfoCards } from "@/components/forms/contact-info-cards";
import { stats, whyPoints } from "@/content/home";
import { services } from "@/content/services";
import AboutCopy from "@/content/about.mdx";

export const metadata = buildMetadata({
  title: "About Stackholic — Software Engineering Company in Surat, India",
  description:
    "Stackholic Infotech is a software engineering company in Surat, India, building B2B SaaS platforms, custom software, web and mobile apps, cloud and AI solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <PageBanner
        crumbs={[{ name: "About Us", href: "/about" }]}
        titleLead="A software partner that works like"
        titleEmphasis="part of your team"
        description="Senior engineers, honest advice and full visibility — that's how we've delivered software for startups and enterprises across more than 15 industries."
        actions={<CtaButtons secondary={{ label: "Join our team", href: "/careers" }} />}
      />

      <section className="border-b border-line bg-white py-10">
        <dl className="site-container grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center border-line text-center lg:border-l lg:first:border-l-0">
              <dt className="mt-2 text-[13px] text-subtle">{stat.label}</dt>
              <dd className="font-heading text-[clamp(30px,4vw,44px)] leading-none font-bold text-navy">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-y">
        <div className="site-container grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Who we are</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="mb-6 text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em]">
              Engineering software that moves businesses forward.
            </Reveal>
            <Reveal delay={2}>
              <AboutCopy />
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyPoints.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={(index % 2) as 0 | 1} className="rounded-xl border border-line bg-white p-6 shadow-xs-brand">
                <span className="mb-4 grid size-11 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="size-[21px]" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-[17px]">{title}</h3>
                <p className="text-sm">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Commitments />
      <Process />

      <section className="section-y border-y border-line bg-soft">
        <div className="site-container">
          <SectionHeading tag="What we do" title="Services across the product lifecycle" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full flex-col gap-1 rounded-lg border border-line bg-white p-5 transition hover:border-brand hover:shadow-card"
                >
                  <span className="font-heading font-semibold text-navy">{service.title}</span>
                  <span className="text-[13px] text-subtle">{service.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="site-container grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionTag>Visit us</SectionTag>
            </Reveal>
            <Reveal as="h2" delay={1} className="mb-4 text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em]">
              Our office in Surat
            </Reveal>
            <Reveal as="p" delay={2} className="text-base text-body-2">
              We work with clients worldwide from our office at SNS Business Park. Drop by during working hours, or
              book a call and we&apos;ll come to you online.
            </Reveal>
          </div>
          <ContactInfoCards />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
