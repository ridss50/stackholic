"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts up to `value` the first time it scrolls into view. The final value is
 * server-rendered, so crawlers and no-JS visitors always see the real number.
 */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduceMotion || hasAnimated.current) return;
    hasAnimated.current = true;

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });

    return () => {
      controls.stop();
      node.textContent = `${value}${suffix}`;
    };
  }, [inView, reduceMotion, value, suffix]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
