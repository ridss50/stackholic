import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, contactPageSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactInfoCards } from "@/components/forms/contact-info-cards";
import { formCardClass } from "@/components/forms/form-styles";
import site from "@/content/site.json";

export const metadata = buildMetadata({
  title: "Contact Stackholic — B2B SaaS Development Company | Get a Free Strategy Call",
  description: `Talk to Stackholic — a B2B SaaS development company in Surat, India. Book a free 30-min strategy call, or send us your SaaS / software project details. Call ${site.phone.display} or email ${site.email.info}.`,
  path: "/contact",
  keywords: [
    "contact Stackholic",
    "hire SaaS developers",
    "B2B SaaS development team",
    "custom software company India",
    "request a quote",
    "free SaaS strategy call",
  ],
  ogTitle: "Contact Stackholic — B2B SaaS Development Company",
  ogDescription: "Tell us about your SaaS or software project. Free 30-min strategy call, NDA-protected.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageBanner
        crumb="Contact"
        titleLead="Let's build something"
        titleEmphasis="great together"
        description="Whether you have a detailed brief or just an idea, we'd love to hear about it. Send us a message and we'll respond within one business day."
      />
      <section className="section-y pt-[clamp(48px,6vw,80px)]!">
        <div className="site-container grid items-start gap-[clamp(30px,4vw,52px)] lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className={formCardClass}>
            <h2 className="mb-1.5 text-[26px]">Tell us about your project</h2>
            <p className="mb-[26px] text-sm text-subtle">
              Fields marked <span className="text-brand">*</span> are required.
            </p>
            <ContactForm />
          </Reveal>
          <ContactInfoCards />
        </div>
      </section>
    </>
  );
}
