import { commitments } from "@/content/home";

export function Commitments() {
  return (
    <div className="border-b border-line bg-soft py-6 sm:py-[34px]">
      <div className="site-container flex flex-col items-center gap-[18px] text-center md:flex-row md:flex-wrap md:justify-between md:gap-9 md:text-left">
        <p className="max-w-none shrink-0 text-[11.5px] leading-normal font-semibold tracking-[0.16em] text-subtle uppercase md:max-w-[170px]">
          How we protect every engagement
        </p>
        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-[22px] gap-y-3.5 md:justify-end md:gap-[30px]">
          {commitments.map(({ label, icon: Icon }) => (
            <li key={label} className="inline-flex items-center gap-[11px] text-xs font-semibold text-navy sm:text-[13px]">
              <span className="grid size-[30px] place-items-center rounded-md border border-line bg-white text-brand sm:size-[34px]">
                <Icon className="size-[17px]" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
