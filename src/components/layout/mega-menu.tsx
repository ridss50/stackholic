"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { companyMenu, hireMenu, serviceMenu } from "@/content/navigation";
import { hireGroups } from "@/content/hire";
import site from "@/content/site.json";

const triggerClass =
  "h-10 bg-transparent px-3 text-[14.5px] font-medium text-navy hover:bg-transparent hover:text-brand focus:bg-transparent data-open:bg-transparent data-open:text-brand data-open:hover:bg-transparent data-open:focus:bg-transparent";

// `md:` prefix is required to beat the base component's `md:w-auto`.
const panelClass = "grid gap-0 p-0 md:w-[min(1080px,calc(100vw-48px))] lg:grid-cols-[1fr_300px]";

function MenuLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <NavigationMenuLink asChild>
      <Link href={href} className={cn("items-start gap-3 rounded-lg p-3 hover:bg-soft focus:bg-soft", className)}>
        {children}
      </Link>
    </NavigationMenuLink>
  );
}

function SidePanel({ title, body, primary, secondary }: {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-r-lg bg-navy p-7 text-white">
      <div
        aria-hidden="true"
        className="bg-blueprint-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(300px_260px_at_100%_100%,#000_20%,transparent_75%)]"
      />
      <div className="relative">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-brand-light uppercase">Start here</p>
        <p className="font-heading text-lg font-semibold text-white">{title}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-on-navy">{body}</p>
      </div>
      <div className="relative mt-6 flex flex-col gap-2.5">
        <NavigationMenuLink asChild>
          <Button asChild size="cta" className="h-11 w-full bg-white font-semibold text-navy hover:bg-brand-soft">
            <Link href={primary.href}>
              {primary.label} <ArrowRight />
            </Link>
          </Button>
        </NavigationMenuLink>
        <NavigationMenuLink asChild>
          <Link href={secondary.href} className="justify-center p-2 text-[13px] font-semibold text-white hover:bg-white/10 hover:text-white focus:bg-white/10">
            {secondary.label}
          </Link>
        </NavigationMenuLink>
      </div>
    </div>
  );
}

export function MegaMenu() {
  return (
    <NavigationMenu className="static hidden lg:flex" aria-label="Primary">
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass}>Services</NavigationMenuTrigger>
          <NavigationMenuContent className={panelClass}>
            <ul className="grid grid-cols-3 gap-1 p-4">
              {serviceMenu.map((item) => (
                <li key={item.href}>
                  <MenuLink href={item.href}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft">
                      <Image src={item.image} alt="" width={18} height={18} unoptimized className="size-[18px]" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[13.5px] leading-snug font-semibold text-navy">{item.label}</span>
                      <span className="text-xs leading-snug text-subtle">{item.description}</span>
                    </span>
                  </MenuLink>
                </li>
              ))}
            </ul>
            <SidePanel
              title="Not sure which service fits?"
              body="Tell us about your product and we'll recommend the right mix — with a free, no-obligation 30-minute strategy call."
              primary={{ label: "Discuss your project", href: "/contact" }}
              secondary={{ label: "View all services", href: "/services" }}
            />
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass}>Hire Developers</NavigationMenuTrigger>
          <NavigationMenuContent className={panelClass}>
            <div className="grid grid-cols-4 gap-4 p-5">
              {hireGroups.map((group) => (
                <div key={group}>
                  <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">{group}</p>
                  <ul className="flex flex-col gap-0.5">
                    {hireMenu
                      .filter((item) => item.group === group)
                      .map((item) => (
                        <li key={item.href}>
                          <MenuLink href={item.href} className="flex-col gap-0.5 p-2.5 px-3">
                            <span className="text-[13.5px] leading-snug font-semibold text-navy">{item.label}</span>
                            <span className="text-xs leading-snug text-subtle">{item.description}</span>
                          </MenuLink>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <SidePanel
              title="Build your dedicated team"
              body="Add vetted engineers who work in your tools and process. Interview them first, then scale up or down as your roadmap changes."
              primary={{ label: "Hire developers", href: "/contact" }}
              secondary={{ label: "How hiring works", href: "/hire-developers" }}
            />
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass}>Company</NavigationMenuTrigger>
          <NavigationMenuContent className="grid gap-0 p-0 md:w-[min(760px,calc(100vw-48px))] lg:grid-cols-[1fr_260px]">
            <ul className="grid grid-cols-2 gap-1 p-4">
              {companyMenu.map(({ icon: Icon, ...item }) => (
                <li key={item.href}>
                  <MenuLink href={item.href}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[13.5px] leading-snug font-semibold text-navy">{item.label}</span>
                      <span className="text-xs leading-snug text-subtle">{item.description}</span>
                    </span>
                  </MenuLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-col justify-center gap-3 rounded-r-lg border-l border-line bg-soft p-6">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-subtle uppercase">Talk to us</p>
              <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2.5 text-sm font-medium text-navy hover:text-brand">
                <Phone className="size-4 text-brand" aria-hidden="true" /> {site.phone.display}
              </a>
              <a href={`mailto:${site.email.info}`} className="flex items-center gap-2.5 text-sm font-medium text-navy hover:text-brand">
                <Mail className="size-4 text-brand" aria-hidden="true" /> {site.email.info}
              </a>
              <p className="text-xs leading-relaxed text-subtle">
                {site.hours.days}, {site.hours.time}
              </p>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/contact" className={cn(triggerClass, "inline-flex items-center hover:bg-transparent focus:bg-transparent")}>
              Contact
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
