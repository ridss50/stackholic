import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { CareersForm } from "@/components/forms/careers-form";
import { ContactInfoCards } from "@/components/forms/contact-info-cards";
import { formCardClass } from "@/components/forms/form-styles";

export const metadata = buildMetadata({
  title: "Careers at Stackholic — Apply to Join Our Software Engineering Team in Surat",
  description:
    "Apply to join Stackholic — a fast-growing software engineering company in Surat, India. We hire engineers, designers, QA and product talent. Upload your resume and our HR team will get in touch.",
  path: "/careers",
  keywords: [
    "Stackholic careers",
    "software jobs Surat",
    "hire developers India",
    "software engineer jobs",
    "frontend backend QA jobs Surat",
    "work at Stackholic",
  ],
  ogTitle: "Careers at Stackholic — Join Our Software Engineering Team",
  ogDescription: "Apply to join Stackholic. Upload your resume and our HR team will get back within one business day.",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <PageBanner
        crumb="Careers"
        titleLead="Build the"
        titleEmphasis="next chapter"
        titleTail=" of your career."
        description="Stackholic is hiring engineers, designers, QA and product talent in Surat, India. Send us your resume — our HR team responds within one business day."
      />
      <section className="section-y pt-[clamp(48px,6vw,80px)]!">
        <div className="site-container grid items-start gap-[clamp(30px,4vw,52px)] lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className={formCardClass}>
            <h2 className="mb-1.5 text-[26px]">Apply to join Stackholic</h2>
            <p className="mb-[26px] text-sm text-subtle">
              All fields marked <span className="text-brand">*</span> are required. Your resume will be sent directly
              to our HR team.
            </p>
            <CareersForm />
          </Reveal>
          <ContactInfoCards />
        </div>
      </section>
    </>
  );
}
