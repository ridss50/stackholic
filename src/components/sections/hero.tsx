import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { HeroBackdrop } from "./hero-backdrop";
import { hero, stats } from "@/content/home";

export function Hero() {
  return (
    // Negative margin = header height + its border, so the backdrop runs under the transparent header.
    // The extra bottom padding leaves room for the Commitments card that overlaps this section.
    <section className="relative -mt-[65px] overflow-hidden bg-navy pt-[calc(65px+40px)] pb-[116px] text-white sm:-mt-[77px] sm:pt-[calc(77px+56px)] sm:pb-[128px]">
      <HeroBackdrop />

      <div className="site-container relative z-10 flex flex-col items-center text-center">
        <Reveal
          as="p"
          className="rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-[13px] font-semibold text-[#d5e2ff]"
        >
          {hero.eyebrow}
        </Reveal>

        <Reveal
          as="h1"
          delay={1}
          className="mt-6 max-w-[900px] text-[clamp(36px,5.2vw,64px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-white"
        >
          {hero.titleLead} <span className="text-[#8fb0ff]">{hero.titleEmphasis}</span>
        </Reveal>

        <Reveal as="p" delay={2} className="mt-5 max-w-[760px] text-[17px] leading-[1.65] text-pretty text-[#cbd6ee]">
          {hero.lead}
        </Reveal>

        <Reveal delay={2} className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="cta"
            className="h-[52px] rounded-full bg-white px-8 text-[15px] font-semibold text-navy hover:bg-brand-soft"
          >
            <Link href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            size="cta"
            className="h-[52px] rounded-full border-white/30 bg-transparent px-8 text-[15px] font-semibold text-white hover:border-white hover:bg-white/10"
          >
            <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
          </Button>
        </Reveal>

        <Reveal delay={3} className="mt-10 w-full">
          <dl className="mx-auto grid max-w-[340px] grid-cols-2 gap-x-6 gap-y-5 md:flex md:max-w-none md:justify-center md:gap-0 md:divide-x md:divide-white/20">
            {stats.map((stat) => (
              // Number first visually, label first in the markup, as a <dl> expects.
              <div key={stat.label} className="flex flex-col-reverse items-center md:px-8 lg:flex-row-reverse lg:gap-2.5 lg:px-7">
                <dt className="mt-1 text-[13.5px] text-on-navy lg:mt-0">{stat.label}</dt>
                <dd className="font-heading text-[26px] leading-none font-semibold tracking-[-0.02em] lg:text-2xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
