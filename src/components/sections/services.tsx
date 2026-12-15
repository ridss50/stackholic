import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionTag } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { ServiceExplorer } from "./service-explorer";
import { services, type Service } from "@/content/services";

const [featured, ...others] = services;

/** Large navy card: the first service, with its deliverables listed. */
function FeaturedCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-navy p-7 text-white sm:p-9">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(0,108,240,0.6),transparent)] transition-transform duration-500 group-hover:scale-110" />
        <div className="bg-blueprint-light absolute inset-0 [mask-image:radial-gradient(80%_80%_at_100%_0%,#000,transparent)]" />
      </div>
      <div className="relative">
        <span className="mb-6 grid size-14 place-items-center rounded-xl bg-white/10">
          <Image src={service.image} alt="" width={28} height={28} unoptimized className="size-7 object-contain brightness-0 invert" />
        </span>
        <h3 className="text-[clamp(23px,2.4vw,30px)] text-white">
          <Link
            href={`/services/${service.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-[460px] text-base text-on-navy">{service.description}</p>
      </div>
      <div className="relative">
        <ul className="grid gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium sm:grid-cols-2">
          {service.deliverables.map((item) => (
            <li key={item.title} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#7ee2a6]" strokeWidth={2.6} aria-hidden="true" />
              {item.title}
            </li>
          ))}
        </ul>
        <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold">
          Explore service
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-card">
      <div className="mb-5 flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-brand-soft transition-colors duration-200 group-hover:bg-brand">
          <Image
            src={service.image}
            alt=""
            width={24}
            height={24}
            unoptimized
            className="size-6 object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert"
          />
        </span>
        <ArrowUpRight className="size-5 text-subtle/60 transition-colors group-hover:text-brand" aria-hidden="true" />
      </div>
      <h3 className="mb-2 text-[17px] leading-snug">
        <Link
          href={`/services/${service.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand"
        >
          {service.title}
        </Link>
      </h3>
      <p className="text-sm leading-relaxed">{service.description}</p>
    </article>
  );
}

/** Mosaic used on the Services page: one double-size feature card plus eight regular cards fill a 4×3 grid exactly. */
export function ServiceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      <Reveal className="sm:col-span-2 lg:row-span-2">
        <FeaturedCard service={featured} />
      </Reveal>
      {others.map((service, index) => (
        <Reveal key={service.slug} delay={(index % 4) as 0 | 1 | 2 | 3}>
          <ServiceCard service={service} />
        </Reveal>
      ))}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section-y relative">
      <div className="site-container">
        <Reveal className="mb-9 grid items-end gap-x-16 gap-y-5 sm:mb-12 lg:grid-cols-2">
          <div>
            <SectionTag>What we do</SectionTag>
            <h2 className="text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em] text-balance">
              End-to-end services for modern software teams
            </h2>
          </div>
          <div>
            <p className="text-[16.5px] text-body-2">
              A single, accountable partner for the full product lifecycle — from strategy and design to engineering,
              cloud and continuous support.
            </p>
            <Button asChild variant="brand" size="cta" className="mt-5 h-11 px-5">
              <Link href="/services">
                View all services <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <Reveal>
          <ServiceExplorer
            services={services.map(
              ({ slug, title, shortTitle, tagline, description, image, deliverables, technologies }) => ({
                slug,
                title,
                shortTitle,
                tagline,
                description,
                image,
                deliverables,
                technologies,
              }),
            )}
          />
        </Reveal>
      </div>
    </section>
  );
}
