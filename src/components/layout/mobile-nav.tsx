"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { companyMenu, hireMenu, serviceMenu, type NavLink } from "@/content/navigation";

const sections: { title: string; links: NavLink[]; all?: NavLink }[] = [
  { title: "Services", links: serviceMenu, all: { label: "All services", href: "/services" } },
  { title: "Hire Developers", links: hireMenu, all: { label: "How hiring works", href: "/hire-developers" } },
  { title: "Company", links: companyMenu },
];

export function MobileNav({ quoteHref }: { quoteHref: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-lg"
          className="size-[42px] rounded-md border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white aria-expanded:bg-white/15 aria-expanded:text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[88%] max-w-sm gap-0 overflow-y-auto border-white/10 bg-navy p-0 text-white">
        <SheetHeader className="border-b border-white/10 px-6 py-5">
          <SheetTitle className="font-heading text-base text-white">Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-6 pt-2 pb-6">
          <Accordion type="single" collapsible>
            {sections.map((section) => (
              <AccordionItem key={section.title} value={section.title} className="border-white/10">
                <AccordionTrigger className="py-3.5 text-base font-semibold text-white hover:no-underline">
                  {section.title}
                </AccordionTrigger>
                <AccordionContent className="pb-3">
                  <ul className="flex flex-col">
                    {section.all ? (
                      <li>
                        <SheetClose asChild>
                          <Link href={section.all.href} className="block py-2 text-sm font-semibold text-brand-light">
                            {section.all.label}
                          </Link>
                        </SheetClose>
                      </li>
                    ) : null}
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <SheetClose asChild>
                          <Link href={link.href} className="block py-2 text-sm text-on-navy hover:text-white">
                            {link.label}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <SheetClose asChild>
            <Link href="/contact" className="border-b border-white/10 py-3.5 text-base font-semibold text-white hover:text-brand-light">
              Contact
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Button asChild size="cta" className="mt-5 w-full bg-white font-semibold text-navy hover:bg-brand-soft">
              <Link href={quoteHref}>Get a Quote</Link>
            </Button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
