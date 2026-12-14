/** Shared field styling so both forms match the original enterprise look. */
export const fieldLabelClass = "text-xs font-semibold tracking-[0.06em] text-subtle uppercase";

export const fieldControlClass =
  "h-[46px] rounded-md border-line bg-white px-3.5 text-sm text-navy placeholder:text-[#a9b2c5] focus-visible:border-navy focus-visible:ring-4 focus-visible:ring-brand/10 aria-invalid:border-[#f04438] md:text-sm";

export const textareaControlClass = `${fieldControlClass} h-auto min-h-[130px] py-3 resize-y`;

export const formCardClass =
  "rounded-xl border border-line bg-white p-[22px] shadow-elevated sm:p-[clamp(26px,3.5vw,42px)]";
