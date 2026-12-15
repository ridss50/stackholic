"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Tabs } from "radix-ui";
import { ArrowRight, Check } from "lucide-react";
import { LOGO_MARK_PATH } from "@/lib/logo-mark";
import { Button } from "@/components/ui/button";
import type { Service } from "@/content/services";

export type ExplorerService = Pick<
  Service,
  "slug" | "title" | "shortTitle" | "tagline" | "description" | "image" | "deliverables" | "technologies"
>;

/** Pick a service on one side, see what it includes on the other. A swipeable chip row on small screens. */
export function ServiceExplorer({ services }: { services: ExplorerService[] }) {
  const list = useRef<HTMLDivElement>(null);

  // Keeps the chosen chip in view on small screens without moving the page itself.
  const centreChip = (slug: string) => {
    const node = list.current;
    const chip = node?.querySelector<HTMLElement>(`[data-slug="${slug}"]`);
    if (!node || !chip) return;
    node.scrollTo({ left: chip.offsetLeft - (node.clientWidth - chip.offsetWidth) / 2 });
  };

  return (
    <Tabs.Root
      defaultValue={services[0].slug}
      onValueChange={centreChip}
      orientation="vertical"
      className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8"
    >
      <Tabs.List
        ref={list}
        aria-label="Services"
        className="relative -mx-[clamp(18px,4.5vw,32px)] flex [scrollbar-width:none] gap-2 overflow-x-auto px-[clamp(18px,4.5vw,32px)] py-1 motion-safe:scroll-smooth lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:p-0 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((service, index) => (
          <Tabs.Trigger
            key={service.slug}
            value={service.slug}
            data-slug={service.slug}
            className="group relative flex shrink-0 items-center gap-4 rounded-full border border-line bg-white px-4 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset data-[state=active]:border-navy data-[state=active]:bg-navy lg:flex-1 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-5 lg:py-3 lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-[3px] lg:before:origin-top lg:before:scale-y-0 lg:before:bg-brand lg:before:transition-transform lg:before:duration-300 lg:hover:bg-soft lg:data-[state=active]:border-line lg:data-[state=active]:bg-brand-soft lg:data-[state=active]:before:scale-y-100"
          >
            <span
              aria-hidden="true"
              className="hidden w-6 font-heading text-[13px] font-bold text-subtle group-data-[state=active]:text-brand-2 lg:block"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="lg:flex-1">
              <span className="block font-heading text-sm font-semibold whitespace-nowrap text-navy group-data-[state=active]:text-white lg:text-[17px] lg:group-data-[state=active]:text-brand-2">
                <span className="lg:hidden">{service.shortTitle}</span>
                <span className="hidden lg:inline">{service.title}</span>
              </span>
              <span className="hidden text-[13px] text-subtle lg:block">{service.tagline}</span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="hidden size-[18px] -translate-x-2 text-brand opacity-0 transition duration-200 group-data-[state=active]:translate-x-0 group-data-[state=active]:opacity-100 lg:block"
            />
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Panels share one grid cell and stay in the HTML: no height jumps, and every link is crawlable. */}
      <div className="relative grid overflow-hidden rounded-2xl bg-navy text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-48 -right-48 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(0,108,240,0.5),transparent)]" />
          <svg viewBox="0 0 200 200" className="absolute -right-16 -bottom-20 size-[340px] sm:size-[420px]">
            <path d={LOGO_MARK_PATH} fill="rgba(126,160,255,0.06)" stroke="rgba(126,160,255,0.16)" strokeWidth="0.6" />
          </svg>
        </div>
        {services.map((service) => (
          <Tabs.Content
            key={service.slug}
            value={service.slug}
            forceMount
            className="relative col-start-1 row-start-1 flex flex-col p-6 transition-[opacity,translate,visibility] duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-inset data-[state=inactive]:invisible data-[state=inactive]:translate-y-2 data-[state=inactive]:opacity-0 sm:p-10"
            hidden={false}
          >
            <span className="mb-6 grid size-14 place-items-center rounded-xl bg-white/10">
              <Image src={service.image} alt="" width={28} height={28} unoptimized className="size-7 object-contain brightness-0 invert" />
            </span>
            <h3 className="text-[clamp(23px,2.4vw,30px)] text-white">{service.title}</h3>
            <p className="mt-3 max-w-[560px] text-base text-on-navy">{service.description}</p>
            <ul className="mt-7 grid gap-x-8 gap-y-5 border-t border-white/15 pt-7 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-[#7ee2a6]" strokeWidth={2.6} aria-hidden="true" />
                  <span>
                    <b className="block font-heading text-[15px] font-semibold">{item.title}</b>
                    <span className="mt-1 hidden text-[13px] leading-relaxed text-on-navy sm:block">{item.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2">
              {service.technologies.map((name) => (
                <li key={name} className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-[#d6deef]">
                  {name}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Button asChild size="cta" className="bg-white font-semibold text-navy hover:bg-brand-soft">
                <Link href={`/services/${service.slug}`}>
                  Explore {service.shortTitle} <ArrowRight />
                </Link>
              </Button>
            </div>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}
