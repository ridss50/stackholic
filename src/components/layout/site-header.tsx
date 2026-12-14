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

  // On the contact page the quote button jumps straight to the form.
  const quoteHref = pathname === "/contact" ? "#contact-form" : "/contact";

  return (
    <header
      data-print-hide
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md backdrop-saturate-150 transition-shadow duration-300",
        scrolled && "shadow-[0_8px_24px_-18px_rgba(10,27,61,0.45)]",
      )}
    >
      {/* `relative` anchors the mega-menu panel so it centres under the whole header. */}
      <div className="site-container relative flex h-16 items-center justify-between gap-6 sm:h-[76px]">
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

        <MegaMenu />

        <div className="flex items-center gap-3">
          <Button asChild variant="brand" size="cta" className="h-10 px-4 text-[13px] sm:h-12 sm:px-6 sm:text-sm">
            <Link href={quoteHref}>Get a Quote</Link>
          </Button>
          <MobileNav quoteHref={quoteHref} />
        </div>
      </div>
    </header>
  );
}
