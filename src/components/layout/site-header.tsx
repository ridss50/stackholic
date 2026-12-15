"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  // The home hero runs underneath the header, so it stays see-through until the page scrolls.
  const overHero = pathname === "/" && !scrolled;

  // On the contact page the quote button jumps straight to the form.
  const quoteHref = pathname === "/contact" ? "#contact-form" : "/contact";

  return (
    <header
      data-print-hide
      data-site-header
      className={cn(
        "sticky top-0 z-50 border-b border-white/10 text-white transition-[background-color,box-shadow] duration-300",
        overHero ? "bg-transparent" : "bg-navy-deep",
        scrolled && "shadow-[0_12px_28px_-18px_rgba(6,17,42,0.8)]",
      )}
    >
      {/* `relative` anchors the mega-menu panel so it centres under the whole header. */}
      <div className="site-container relative flex h-16 items-center justify-between gap-3 sm:h-[76px] sm:gap-6">
        <Link href="/" aria-label="Stackholic home" className="shrink-0">
          <Image
            src="/images/logo-white.svg"
            alt="Stackholic Infotech"
            width={816}
            height={125}
            priority
            unoptimized
            className="h-auto w-[120px] min-[380px]:w-[150px] sm:w-[180px]"
          />
        </Link>

        <MegaMenu />

        <div className="flex items-center gap-2 sm:gap-3">
          <Button asChild size="cta" className="h-10 bg-white font-semibold text-navy hover:bg-brand-soft px-3 text-[13px] min-[380px]:px-4 sm:h-12 sm:px-6 sm:text-sm">
            <Link href={quoteHref}>Get a Quote</Link>
          </Button>
          <MobileNav quoteHref={quoteHref} />
        </div>
      </div>
    </header>
  );
}
