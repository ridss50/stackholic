import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/shared/section-heading";
import { whyPoints } from "@/content/home";
import WhyUsCopy from "@/content/why-us.mdx";

export function WhyUs() {
  return (
    <section id="why" className="section-y relative border-y border-line bg-soft">
      <div className="site-container grid items-start gap-[clamp(40px,5vw,76px)] lg:grid-cols-2">
        <div className="lg:sticky lg:top-[124px]">
          <Reveal>
            <SectionTag>Why Stackholic</SectionTag>
          </Reveal>
          <Reveal as="h2" delay={1} className="mb-5 text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em]">
            A software partner you can build on.
          </Reveal>
          <Reveal delay={2}>
            <WhyUsCopy />
          </Reveal>
          <Reveal delay={2} className="mt-7">
            <Button asChild variant="brand" size="cta">
              <Link href="/contact">
                Request a Consultation
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="flex flex-col gap-px overflow-hidden rounded-lg border border-line bg-line">
          {whyPoints.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              key={title}
              delay={Math.min(index, 2) as 0 | 1 | 2}
              className="flex gap-5 bg-white p-7 transition-colors hover:bg-soft-2"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                <Icon className="size-[21px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-[7px] text-[17px]">{title}</h3>
                <p className="text-sm">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
