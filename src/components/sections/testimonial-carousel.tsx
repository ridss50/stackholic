"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, BadgeCheck, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export type Testimonial = { name: string; role: string; quote: string };

const AUTOPLAY_MS = 6000;
const SWIPE_THRESHOLD = 60;

/** Renders `**text**` segments from the JSON content as highlighted brand mentions. */
function RichQuote({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <b key={i} className="font-bold text-brand">
        {part.slice(2, -2)}
      </b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = items.length;

  const goTo = useCallback((next: number) => setIndex(((next % total) + total) % total), [total]);

  // Restarting on `index` resets the timer after manual navigation. The
  // cleanup also pauses autoplay while the route is hidden by <Activity>.
  useEffect(() => {
    if (paused || reduceMotion || total < 2) return;
    const id = window.setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduceMotion, total, goTo]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) goTo(index + 1);
    else if (info.offset.x > SWIPE_THRESHOLD) goTo(index - 1);
  };

  return (
    <div
      className="relative mx-auto max-w-[860px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* All slides share one grid cell, so the height never jumps between quotes. */}
      <motion.div
        className="grid cursor-grab touch-pan-y active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={onDragEnd}
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <motion.figure
              key={item.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={!active}
              inert={!active}
              className="relative col-start-1 row-start-1 overflow-hidden rounded-2xl border border-line bg-white px-[26px] py-8 shadow-[0_30px_60px_-28px_rgba(10,27,61,0.25),0_12px_24px_-16px_rgba(10,27,61,0.10)] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-brand before:via-[#3a90ff] before:to-brand sm:rounded-[20px] sm:px-[clamp(32px,4vw,56px)] sm:py-[clamp(36px,4vw,52px)]"
              initial={false}
              animate={{ opacity: active ? 1 : 0, x: active ? 0 : i < index ? -40 : 40 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="mb-[22px] flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="text-lg tracking-[4px] text-gold" aria-label="5 out of 5 stars" role="img">
                  ★★★★★
                </div>
                <span className="inline-flex items-center gap-[7px] rounded-full border border-[#bfe8cf] bg-[#e8f7ef] px-3 py-1.5 text-xs font-semibold tracking-[0.02em] text-[#0a8a4a]">
                  <BadgeCheck className="size-3.5" aria-hidden="true" /> Verified Client
                </span>
              </div>
              <Quote className="mb-3.5 size-12 fill-brand text-brand opacity-20" aria-hidden="true" />
              <blockquote className="mb-8 font-heading text-base leading-[1.65] font-medium tracking-[-0.005em] text-navy sm:text-[clamp(17px,1.85vw,22px)]">
                <p className="text-inherit">
                  <RichQuote text={item.quote} />
                </p>
              </blockquote>
              <figcaption className="flex items-center gap-4 border-t border-line-2 pt-6">
                <Image
                  src="/images/avatar.png"
                  alt=""
                  width={60}
                  height={60}
                  className="size-[50px] shrink-0 rounded-full border-[3px] border-white bg-black object-cover shadow-[0_10px_22px_-10px_rgba(10,27,61,0.4)] outline outline-line sm:size-[60px]"
                />
                <div>
                  <b className="block font-heading text-base leading-tight font-bold tracking-[-0.01em] text-navy sm:text-lg">
                    {item.name}
                  </b>
                  <span className="mt-1 block text-[13px] tracking-[0.02em] text-subtle">{item.role}</span>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </motion.div>

      <div className="relative z-10 mt-9 flex items-center justify-center gap-3.5 sm:gap-5">
        <CarouselButton label="Previous testimonial" onClick={() => goTo(index - 1)}>
          <ArrowLeft />
        </CarouselButton>
        <div className="flex items-center">
          {items.map((item, i) => (
            // 24px hit area around a small visual dot (WCAG target size).
            <button
              key={item.name}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => goTo(i)}
              className="group/dot grid h-6 min-w-6 place-items-center px-0.5"
            >
              <span
                className={cn(
                  "block h-[9px] rounded-full transition-all duration-300",
                  i === index
                    ? "w-[30px] bg-brand shadow-[0_0_0_4px_rgba(0,108,240,0.15)]"
                    : "w-[9px] bg-[#cfd7e6] group-hover/dot:bg-[#9aaecd]",
                )}
              />
            </button>
          ))}
        </div>
        <CarouselButton label="Next testimonial" onClick={() => goTo(index + 1)}>
          <ArrowRight />
        </CarouselButton>
      </div>
    </div>
  );
}

function CarouselButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      className="grid size-11 place-items-center rounded-full bg-white text-brand-2 shadow-[0_12px_28px_-10px_rgba(0,108,240,0.55),0_4px_10px_rgba(10,27,61,0.08)] sm:size-[54px] [&_svg]:size-5"
    >
      {children}
    </motion.button>
  );
}
