import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";

export function ServiceGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <Reveal
          as="article"
          key={service.slug}
          delay={(index % 3) as 0 | 1 | 2}
          className="group relative flex flex-col bg-white px-[22px] py-7 transition-colors duration-200 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:origin-top before:scale-y-0 before:bg-brand before:transition-transform before:duration-300 focus-within:bg-soft-2 hover:bg-soft-2 hover:before:scale-y-100 sm:px-8 sm:py-[38px]"
        >
          <div className="mb-[22px] grid size-12 place-items-center rounded-lg border border-line bg-soft transition-colors duration-200 group-hover:border-navy group-hover:bg-navy">
            <Image
              src={service.image}
              alt=""
              width={24}
              height={24}
              unoptimized
              className="size-6 transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert"
            />
          </div>
          <h3 className="mb-[11px] text-[19px] tracking-[-0.01em]">
            {/* Stretched link: the whole card is clickable, but only the title is announced. */}
            <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {service.title}
            </Link>
          </h3>
          <p className="text-[14.5px]">{service.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy transition-colors group-hover:text-brand">
            Explore service
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Reveal>
      ))}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section-y relative">
      <div className="site-container">
        <SectionHeading
          tag="What we do"
          title="End-to-end services for modern software teams"
          description="A single, accountable partner for the full product lifecycle — from strategy and design to engineering, cloud and continuous support."
        />
        <ServiceGrid />
        <Reveal className="mt-10 text-center">
          <Button asChild variant="brand-outline" size="cta">
            <Link href="/services">
              View all services <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
