import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";

type PageBannerProps = {
  crumb: string;
  titleLead: string;
  titleEmphasis: string;
  titleTail?: string;
  description: string;
};

export function PageBanner({ crumb, titleLead, titleEmphasis, titleTail = ".", description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#fbfcfe] to-white pt-[clamp(40px,5vw,64px)] pb-[clamp(34px,4vw,52px)]">
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(700px_400px_at_80%_10%,#000_30%,transparent_75%)]"
      />
      <span
        aria-hidden="true"
        className="orb-light animate-orb-float pointer-events-none absolute -top-11 -right-10 size-[150px]"
      />
      <div className="site-container relative">
        <Reveal
          as="nav"
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[12.5px] font-medium tracking-[0.08em] text-subtle uppercase"
        >
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-navy" aria-current="page">
            {crumb}
          </span>
        </Reveal>
        <Reveal as="h1" delay={1} className="mt-4 text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.025em]">
          {titleLead} <em className="font-medium text-brand italic">{titleEmphasis}</em>
          {titleTail}
        </Reveal>
        <Reveal as="p" delay={2} className="mt-3.5 max-w-[600px] text-[16.5px] text-body-2">
          {description}
        </Reveal>
      </div>
    </section>
  );
}
