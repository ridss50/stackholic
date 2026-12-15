"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Testimonial = { name: string; role: string; quote: string };

const AUTOPLAY_MS = 5000;

const controlClass =
  "grid size-12 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light aria-disabled:pointer-events-none aria-disabled:opacity-35 [&_svg]:size-5";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

/** Renders `**text**` segments from the JSON content as highlighted brand mentions. */
function RichQuote({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <b key={i} className="font-semibold text-white">
        {part.slice(2, -2)}
      </b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function scrollByCard(node: HTMLElement, direction: 1 | -1) {
  const card = node.firstElementChild;
  if (!card) return;
  const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
  // Smoothness comes from CSS, which respects the reduced-motion setting.
  node.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap) });
}

/**
 * Row of testimonial cards on native scroll-snap, so touch swiping, trackpads
 * and keyboard scrolling all work without custom gesture code. Advances by one
 * card every few seconds, waiting while a visitor hovers, touches or focuses it.
 */
export function TestimonialCarousel({ title, items }: { title: string; items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const inView = useInView(track, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [held, setHeld] = useState(false);
  const [manualMoves, setManualMoves] = useState(0);
  const playing = !held && inView && !reduceMotion;

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const update = () =>
      setEdge({
        start: node.scrollLeft <= 4,
        end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4,
      });
    update();
    node.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // `manualMoves` restarts the countdown after an arrow click. The cleanup also
  // stops the timer while the route is hidden by <Activity>.
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const node = track.current;
      if (!node) return;
      const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 4;
      if (atEnd) node.scrollTo({ left: 0 });
      else scrollByCard(node, 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, manualMoves]);

  const move = (direction: 1 | -1) => {
    if (track.current) scrollByCard(track.current, direction);
    setManualMoves((count) => count + 1);
  };

  return (
    <>
      <div className="mb-9 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[620px]">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand-light uppercase">Testimonials</p>
          <h2 className="text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em] text-white">{title}</h2>
        </div>
        <div className="flex shrink-0 gap-3">
          <button type="button" className={controlClass} aria-label="Previous testimonials" aria-disabled={edge.start} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" className={controlClass} aria-label="Next testimonials" aria-disabled={edge.end} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Client testimonials"
        onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setHeld(false)}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && setHeld(true)}
        onBlur={() => setHeld(false)}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light motion-safe:scroll-smooth sm:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.name} className="w-[88%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
            <figure className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.05] p-6 transition-colors duration-300 hover:border-brand-light/60 hover:bg-white/[0.08] sm:p-8">
              <div className="mb-5 text-[15px] tracking-[3px] text-[#e0bd74]" role="img" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="flex-1 text-[15.5px] leading-[1.7] text-[#cdd6ea]">
                <RichQuote text={item.quote} />
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-white/12 pt-6">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2 font-heading text-[13px] font-bold"
                >
                  {initials(item.name)}
                </span>
                <span>
                  <b className="block font-heading text-[15px] font-semibold">{item.name}</b>
                  <span className="block text-[13px] text-on-navy">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
