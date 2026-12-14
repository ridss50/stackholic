"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { CaseStudyCard, type CaseStudySummary } from "@/components/shared/case-study-card";

const ALL = "All";

export function PortfolioGrid({ studies }: { studies: CaseStudySummary[] }) {
  const industries = [ALL, ...Array.from(new Set(studies.map((study) => study.industry)))];
  const [active, setActive] = useState(ALL);
  const visible = active === ALL ? studies : studies.filter((study) => study.industry === active);

  return (
    <>
      <div role="group" aria-label="Filter by industry" className="mb-8 flex flex-wrap justify-center gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            type="button"
            aria-pressed={active === industry}
            onClick={() => setActive(industry)}
            className={cn(
              "rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors",
              active === industry
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-brand hover:text-brand",
            )}
          >
            {industry}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((study) => (
            <motion.li
              key={study.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <CaseStudyCard study={study} headingLevel="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
