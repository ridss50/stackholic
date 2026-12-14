import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { HeroBackdrop } from "./hero-backdrop";
import { hero, stats } from "@/content/home";
import { deliverables } from "@/content/services";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#fbfcfe] to-white pt-[clamp(44px,6vw,84px)] pb-[clamp(44px,8vw,100px)]">
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(900px_520px_at_72%_18%,#000_30%,transparent_75%)]"
      />
      <HeroBackdrop />
      <span
        aria-hidden="true"
        className="orb-light animate-orb-float pointer-events-none absolute -right-[46px] -bottom-[46px] size-[160px]"
      />

      <div className="site-container relative z-10 grid items-center gap-[clamp(40px,5vw,76px)] lg:grid-cols-[1.18fr_0.82fr]">
        <div>
          <Reveal
            as="span"
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-[7px] text-xs font-semibold tracking-widest text-navy uppercase shadow-xs-brand"
          >
            <span className="size-1.5 rounded-full bg-success shadow-[0_0_0_3px_rgba(31,157,87,0.18)]" />
            {hero.eyebrow}
          </Reveal>

          <Reveal
            as="h1"
            delay={1}
            className="mt-6 mb-[22px] text-[clamp(36px,5vw,60px)] leading-[1.08] tracking-[-0.025em]"
          >
            {hero.titleLead} <em className="font-medium text-brand italic">{hero.titleEmphasis}</em>.
          </Reveal>

          <Reveal as="p" delay={2} className="max-w-[580px] text-[17.5px] leading-[1.62] text-body-2">
            {hero.lead}
          </Reveal>

          <Reveal
            delay={2}
            className="mt-[34px] flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Button asChild variant="brand" size="cta">
              <Link href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight />
              </Link>
            </Button>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 border-b border-transparent px-1 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
            >
              {hero.secondaryCta.label}
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={3} className="mt-8 border-t border-line pt-6 sm:mt-[50px] sm:pt-[34px]">
            <dl className="grid grid-cols-2 gap-y-[22px] sm:grid-cols-4 sm:gap-y-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse border-line px-2.5 even:border-l sm:border-l sm:first:border-l-0"
                >
                  <dt className="mt-2 text-[11px] tracking-[0.02em] text-subtle sm:text-[12.5px]">{stat.label}</dt>
                  <dd className="font-heading text-[clamp(22px,8.5vw,30px)] leading-none font-semibold text-navy sm:text-3xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal as="aside" delay={2} aria-label="What we deliver">
          <div className="relative overflow-hidden rounded-xl border border-line bg-white shadow-elevated">
            <div className="flex items-center justify-between border-b border-line bg-soft-2 px-6 py-[17px]">
              <p className="text-xs font-bold tracking-[0.08em] text-navy uppercase">What we deliver</p>
              <Badge className="rounded bg-brand-soft px-2.5 text-[11px] font-semibold tracking-wide text-brand-2">
                END-TO-END
              </Badge>
            </div>
            <div className="p-[22px]">
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
                {deliverables.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-2 bg-white p-3.5 transition-colors hover:bg-soft-2 sm:p-4"
                  >
                    <span className="grid size-[38px] place-items-center rounded-[9px] bg-brand-soft">
                      <Image src={item.image} alt="" width={20} height={20} unoptimized className="size-5" />
                    </span>
                    <b className="font-heading text-[13.5px] leading-tight font-bold text-navy sm:text-[14.5px]">
                      {item.title}
                    </b>
                    <span className="text-[11px] leading-snug text-subtle sm:text-[11.5px]">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line bg-soft-2 px-6 py-4 text-[12.5px] font-semibold text-navy">
              {hero.trustedBy}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
