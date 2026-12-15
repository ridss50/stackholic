import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionTag } from "@/components/shared/section-heading";
import { faqPageSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import { contactCard } from "@/content/home";
import site from "@/content/site.json";
import type { Faq } from "@/content/types";

type FaqSectionProps = {
  faqs: Faq[];
  title?: string;
  description?: string;
  className?: string;
  /** Emit FAQPage structured data. Only one FAQPage per page should do this. */
  withSchema?: boolean;
};

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  description,
  className,
  withSchema = true,
}: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className={cn("section-y relative", className)}>
      {withSchema ? <JsonLd data={faqPageSchema(faqs)} /> : null}
      <div className="site-container grid items-start gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[124px]">
          <Reveal>
            <SectionTag>FAQ</SectionTag>
            <h2 className="text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em]">{title}</h2>
            {description ? <p className="mt-4 text-[16.5px] text-body-2">{description}</p> : null}
          </Reveal>
          <Reveal delay={1} className="mt-8 hidden rounded-2xl bg-navy p-7 text-white lg:block">
            <p className="font-heading text-lg font-semibold">{contactCard.title}</p>
            <p className="mt-1.5 text-sm text-on-navy">{contactCard.body}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="cta" className="h-11 bg-white font-semibold text-navy hover:bg-brand-soft">
                <Link href="/contact">
                  Contact us <ArrowRight />
                </Link>
              </Button>
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex items-center gap-2 text-sm font-semibold hover:text-brand-light"
              >
                <Phone className="size-4 text-brand-light" aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={1}>
          <Accordion type="single" collapsible defaultValue="faq-0" className="gap-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-xl border border-line bg-white px-5 transition-[border-color,box-shadow] duration-200 hover:border-brand/50 data-open:border-brand data-open:shadow-card sm:px-7"
              >
                <AccordionTrigger className="items-center gap-4 rounded-none py-5 font-heading text-base font-semibold text-navy hover:no-underline aria-expanded:text-brand-2 sm:gap-5 sm:text-[17px] **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-brand">
                  <span aria-hidden="true" className="w-6 shrink-0 text-[13px] font-bold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pr-2 pb-6 pl-10 text-[15px] leading-relaxed text-body sm:pl-11">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
