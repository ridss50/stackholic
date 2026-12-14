import Link from "next/link";
import { Check, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/shared/section-heading";
import { cta } from "@/content/home";
import site from "@/content/site.json";

export function CtaBand() {
  return (
    <div data-print-hide className="pt-[clamp(56px,8vw,108px)] pb-[clamp(56px,8vw,108px)]">
      <div className="site-container">
        <Reveal className="relative grid items-center gap-[clamp(36px,4vw,56px)] overflow-hidden rounded-xl bg-navy px-6 py-8 text-white sm:px-[clamp(28px,4vw,64px)] sm:py-[clamp(40px,5vw,72px)] lg:grid-cols-[1.3fr_1fr]">
          <div
            aria-hidden="true"
            className="bg-blueprint-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(700px_400px_at_90%_100%,#000_20%,transparent_70%)]"
          />
          <span
            aria-hidden="true"
            className="orb-soft animate-orb-float pointer-events-none absolute -top-20 -right-[50px] size-60"
          />

          <div className="relative z-10">
            <SectionTag className="mb-3 text-brand-light">{cta.tag}</SectionTag>
            <h2 className="text-[clamp(28px,3.4vw,38px)] tracking-[-0.02em] text-white">{cta.title}</h2>
            <p className="mt-3.5 max-w-[480px] text-[15.5px] text-on-navy">{cta.body}</p>
            <ul className="mt-7 grid gap-[13px]">
              {cta.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-[#d6deef]">
                  <Check className="size-[18px] shrink-0 text-[#7ee2a6]" strokeWidth={2.4} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 rounded-[10px] bg-white p-6 text-navy shadow-elevated sm:rounded-lg sm:p-8">
            <h3 className="mb-1.5 text-lg sm:text-xl">{cta.asideTitle}</h3>
            <p className="mb-5 text-[13.5px] text-subtle">{cta.asideBody}</p>
            <a
              href={`tel:${site.phone.tel}`}
              className="flex items-center gap-3 border-t border-line-2 py-[13px] text-sm font-medium hover:text-brand"
            >
              <Phone className="size-[18px] shrink-0 text-brand" aria-hidden="true" />
              {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email.info}`}
              className="flex items-center gap-3 border-t border-line-2 py-[13px] text-sm font-medium break-all hover:text-brand"
            >
              <Mail className="size-[18px] shrink-0 text-brand" aria-hidden="true" />
              {site.email.info}
            </a>
            <Button asChild variant="brand" size="cta" className="mt-5 w-full">
              <Link href="/contact">Request a Consultation</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
