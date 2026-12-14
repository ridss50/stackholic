import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

export type Crumb = { name: string; href: string };

type PageBannerProps = {
  /** Trail after "Home"; the last item is the current page. */
  crumbs: Crumb[];
  eyebrow?: string;
  titleLead: string;
  titleEmphasis?: string;
  titleTail?: string;
  description: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

export function PageBanner({
  crumbs,
  eyebrow,
  titleLead,
  titleEmphasis,
  titleTail = ".",
  description,
  actions,
  children,
}: PageBannerProps) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...crumbs];

  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-[#fbfcfe] to-white pt-[clamp(40px,5vw,64px)] pb-[clamp(34px,4vw,52px)]">
      <JsonLd data={breadcrumbSchema(trail.map((crumb) => ({ name: crumb.name, path: crumb.href })))} />
      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(700px_400px_at_80%_10%,#000_30%,transparent_75%)]"
      />
      <span
        aria-hidden="true"
        className="orb-light animate-orb-float pointer-events-none absolute -top-11 -right-10 size-[150px]"
      />
      <div className="site-container relative">
        <Reveal as="nav" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium tracking-[0.08em] text-subtle uppercase">
            {trail.map((crumb, index) => {
              const isLast = index === trail.length - 1;
              return (
                <Fragment key={crumb.href}>
                  <li>
                    {isLast ? (
                      <span className="text-navy" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.href} className="hover:text-brand">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                  {!isLast ? (
                    <li aria-hidden="true" className="text-line">
                      /
                    </li>
                  ) : null}
                </Fragment>
              );
            })}
          </ol>
        </Reveal>
        {eyebrow ? (
          <Reveal delay={1} className="mt-5">
            <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold tracking-wide text-brand-2">
              {eyebrow}
            </span>
          </Reveal>
        ) : null}
        <Reveal
          as="h1"
          delay={1}
          className="mt-4 max-w-[900px] text-[clamp(32px,5vw,52px)] leading-[1.08] tracking-[-0.025em]"
        >
          {titleLead}
          {titleEmphasis ? (
            <>
              {" "}
              <em className="font-medium text-brand italic">{titleEmphasis}</em>
            </>
          ) : null}
          {titleTail}
        </Reveal>
        <Reveal as="div" delay={2} className="mt-3.5 max-w-[640px] text-[16.5px] text-body-2">
          {description}
        </Reveal>
        {actions ? (
          <Reveal delay={3} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {actions}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
