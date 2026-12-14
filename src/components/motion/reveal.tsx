"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const elements = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  aside: motion.aside,
  nav: motion.nav,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
} as const;

type RevealProps = {
  as?: keyof typeof elements;
  /** Stagger step (0–3); each step adds 80 ms, matching the original site. */
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  id?: string;
  "aria-label"?: string;
  children?: ReactNode;
};

/** Fades and lifts its children into view once, the first time they scroll on screen. */
export function Reveal({ as = "div", delay = 0, children, ...rest }: RevealProps) {
  const Component = elements[as] as typeof motion.div;

  return (
    <Component
      data-reveal=""
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: delay * 0.08 }}
      {...rest}
    >
      {children}
    </Component>
  );
}
