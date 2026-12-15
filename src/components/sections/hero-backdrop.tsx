import { LOGO_MARK_PATH } from "@/lib/logo-mark";

/**
 * Same treatment as the navy panel in "What we do" (service-explorer.tsx):
 * a blue glow in the top corner and an oversized, faint "S" mark cropped by the
 * bottom-right edge. Here one slow light also travels along the mark's outline.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -top-[420px] -right-[320px] size-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(0,108,240,0.5),transparent)] lg:-top-[480px] lg:-right-[260px] lg:size-[1300px]" />
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="absolute -right-20 -bottom-12 size-[300px] sm:-right-16 sm:-bottom-16 sm:size-[420px] lg:-bottom-20 lg:size-[500px]"
      >
        <path d={LOGO_MARK_PATH} fill="rgba(126,160,255,0.07)" stroke="rgba(126,160,255,0.2)" strokeWidth="0.5" />
        <path
          d={LOGO_MARK_PATH}
          pathLength={100}
          stroke="#8fb0ff"
          strokeOpacity="0.4"
          strokeWidth="0.6"
          strokeLinecap="round"
          strokeDasharray="8 92"
          className="animate-logo-flow motion-reduce:hidden"
        />
      </svg>
    </div>
  );
}
