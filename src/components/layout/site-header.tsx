"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { primaryNav } from "@/content/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  // On the contact page the quote button jumps straight to the form.
  const quoteHref = pathname === "/contact" ? "#contact-form" : "/contact";
  const isCurrent = (href: string) => href === pathname;

  return (
    <header
      data-print-hide
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md backdrop-saturate-150 transition-shadow duration-300",
        scrolled && "shadow-[0_8px_24px_-18px_rgba(10,27,61,0.45)]",
      )}
    >
      <div className="site-container flex h-16 items-center justify-between gap-6 sm:h-[76px]">
        <Link href="/" aria-label="Stackholic home" className="shrink-0">
          <Image
            src="/images/logo.svg"
            alt="Stackholic Infotech"
            width={816}
            height={125}
            priority
            unoptimized
            className="h-auto w-[150px] sm:w-[180px]"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[34px] lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="relative py-1.5 text-[14.5px] font-medium text-navy transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-200 hover:text-brand hover:after:scale-x-100 aria-[current=page]:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="brand" size="cta" className="h-10 px-4 text-[13px] sm:h-12 sm:px-6 sm:text-sm">
            <Link href={quoteHref}>Get a Quote</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon-lg"
                className="size-[42px] rounded-md border-line text-navy lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] max-w-sm gap-0 bg-white p-0">
              <SheetHeader className="border-b border-line px-6 py-5">
                <SheetTitle className="font-heading text-base text-navy">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
                {primaryNav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className="border-b border-line-2 px-1 py-3.5 text-base font-semibold text-navy hover:text-brand aria-[current=page]:text-brand"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild variant="brand" size="cta" className="mt-5 w-full">
                    <Link href={quoteHref}>Get a Quote</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
