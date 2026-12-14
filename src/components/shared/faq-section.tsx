import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqPageSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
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
      <div className="site-container">
        <SectionHeading tag="FAQ" title={title} description={description} />
        <Reveal className="mx-auto max-w-[860px]">
          <Accordion type="single" collapsible defaultValue="faq-0" className="rounded-xl border border-line bg-white px-2 shadow-xs-brand sm:px-6">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-line-2">
                <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold text-navy hover:text-brand hover:no-underline sm:text-[17px]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-body">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
