import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section-y relative overflow-hidden border-b border-line bg-gradient-to-b from-[#fbfcfe] to-white">
      <div className="site-container max-w-2xl text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand uppercase">Error 404</p>
        <h1 className="text-[clamp(34px,5vw,52px)] tracking-[-0.025em]">
          This page <em className="font-medium text-brand italic">doesn&apos;t exist</em>.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[16.5px] text-body-2">
          The link may be broken or the page may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="brand" size="cta">
            <Link href="/">
              Back to home <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="brand-outline" size="cta">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
