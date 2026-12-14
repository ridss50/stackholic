"use client";

import { motion } from "motion/react";

const blobTransition = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

/** Slowly drifting blurred colour fields behind the hero copy. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.span
        className="absolute -top-[180px] -right-[90px] size-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,108,240,0.30),transparent_70%)] opacity-55 blur-[74px]"
        animate={{ x: [0, -46], y: [0, 34] }}
        transition={blobTransition(8.5)}
      />
      <motion.span
        className="absolute -bottom-[210px] -left-[90px] size-[460px] rounded-full bg-[radial-gradient(circle,rgba(10,27,61,0.22),transparent_70%)] opacity-50 blur-[74px]"
        animate={{ x: [0, 46], y: [0, -30] }}
        transition={blobTransition(10.5)}
      />
      <motion.span
        className="absolute top-[42%] left-[54%] size-[300px] rounded-full bg-[radial-gradient(circle,rgba(126,160,255,0.22),transparent_70%)] opacity-45 blur-[74px]"
        animate={{ x: [0, 46], y: [0, -34] }}
        transition={blobTransition(12)}
      />
    </div>
  );
}
