"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import technologies from "@/content/technologies.json";

const items = technologies.flatMap((group) => group.items.slice(0, 4));

/** Infinite logo-style strip of the core stack (static when reduced motion is on). */
export function TechMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="tech-marquee-title" className="border-b border-line bg-white py-10 sm:py-14">
      <div className="site-container mb-7 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <h2 id="tech-marquee-title" className="font-sans text-[11.5px] font-semibold tracking-[0.16em] text-subtle uppercase">
          Technologies we build with
        </h2>
        <Link
          href="/technologies"
          className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-brand"
        >
          See our full stack
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <motion.ul
          className="flex w-max gap-3"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {/* Rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
          {[...items, ...items].map((item, index) => (
            <li
              key={`${item}-${index}`}
              aria-hidden={index >= items.length}
              className="shrink-0 rounded-lg border border-line bg-soft px-5 py-3 font-heading text-[15px] font-semibold whitespace-nowrap text-navy"
            >
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
