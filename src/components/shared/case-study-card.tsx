import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { TechChips } from "./tech-chips";
import { SampleBadge } from "./sample-notice";

export type CaseStudySummary = Omit<CaseStudy, "Body">;

/** Strips the MDX body so the data can cross into Client Components. */
export function toSummary(study: CaseStudy): CaseStudySummary {
  const summary: Partial<CaseStudy> = { ...study };
  delete summary.Body;
  return summary as CaseStudySummary;
}

export function CaseStudyCard({ study, headingLevel = "h3" }: { study: CaseStudySummary; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-xs-brand transition duration-200 focus-within:border-brand hover:-translate-y-1 hover:border-brand hover:shadow-card">
      <div className="relative aspect-[16/9] overflow-hidden" style={{ background: study.cover }} aria-hidden="true">
        <div className="bg-blueprint-light absolute inset-0 opacity-70" />
        <span className="absolute bottom-4 left-5 font-heading text-[13px] font-semibold tracking-[0.12em] text-white/85 uppercase">
          {study.industry}
        </span>
        <ArrowUpRight className="absolute top-4 right-4 size-5 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
          <span>{study.client}</span>
          {study.sample ? <SampleBadge /> : null}
        </div>
        <Heading className="text-lg leading-snug">
          <Link href={`/case-studies/${study.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {study.title}
          </Link>
        </Heading>
        <p className="text-sm">{study.summary}</p>
        <TechChips items={study.technologies} size="sm" className="mt-auto pt-2" />
      </div>
    </article>
  );
}
