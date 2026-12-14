import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { getContentIcon } from "@/lib/icons";
import industries from "@/content/industries.json";

export function Industries() {
  return (
    <section id="industries" className="section-y relative">
      <div className="site-container">
        <SectionHeading
          tag="Industries we serve"
          title="Domain knowledge across every sector"
          description="We've shipped software for fast-moving startups and established enterprises alike."
        />
        <Reveal>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {industries.map((industry) => {
              const Icon = getContentIcon(industry.icon);
              return (
                <li
                  key={industry.name}
                  className="group flex min-h-[120px] flex-col items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-3 py-5 text-center shadow-xs-brand transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-card sm:min-h-[148px] sm:gap-3.5 sm:px-5 sm:py-7"
                >
                  <span className="grid size-[42px] place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white sm:size-12">
                    <Icon className="size-[22px]" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <b className="font-heading text-sm leading-tight font-bold text-navy sm:text-[15.5px]">
                    {industry.name}
                  </b>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
