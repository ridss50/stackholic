import { cn } from "@/lib/utils";
import { commitments } from "@/content/home";

/**
 * Centred to line up with the home hero above it.
 * `overlap` pulls the card up over that dark section.
 */
export function Commitments({ overlap = false }: { overlap?: boolean }) {
  return (
    <section
      aria-labelledby="commitments-title"
      className={cn(!overlap && "border-y border-line bg-soft py-14")}
    >
      <div className={cn("site-container relative z-10", overlap && "-mt-[72px]")}>
        <div className="rounded-3xl bg-white px-4 py-8 shadow-elevated ring-1 ring-line sm:px-8 lg:px-10 lg:py-9">
          <div className="flex items-center justify-center gap-5">
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-line sm:block" />
            <h2 id="commitments-title" className="text-center text-lg sm:text-xl">
              How we protect every engagement
            </h2>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-line sm:block" />
          </div>

          {/* Flex-wrap keeps an incomplete last row centred on small screens. */}
          <ul className="mt-7 flex flex-wrap justify-center gap-y-7">
            {commitments.map(({ label, icon: Icon }) => (
              <li key={label} className="group flex w-1/2 flex-col items-center gap-3.5 px-2 text-center sm:w-1/3 lg:w-1/5">
                <span className="grid size-14 place-items-center rounded-full bg-brand-soft text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="max-w-[170px] font-heading text-[14.5px] leading-snug font-semibold text-navy sm:text-[15px]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
