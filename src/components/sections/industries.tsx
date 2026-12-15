import { Reveal } from "@/components/motion/reveal";
import { IndustryArt } from "@/components/illustrations/industry-art";
import { SectionHeading } from "@/components/shared/section-heading";
import { getContentIcon } from "@/lib/icons";
import industries from "@/content/industries.json";

type Industry = { name: string; icon: string; description?: string };

/** Industries with a description get an illustrated card; the rest are listed below. */
const all: Industry[] = industries;
const featured = all.filter((industry) => industry.description);
const others = all.filter((industry) => !industry.description);

export function Industries() {
  return (
    <section id="industries" className="section-y relative border-t border-line bg-soft">
      <div className="site-container">
        <SectionHeading
          tag="Industries we serve"
          title="Domain knowledge across every sector"
          description="We've shipped software for fast-moving startups and established enterprises alike."
          className="sm:mb-12"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featured.map((industry, index) => (
            <li key={industry.name}>
              <Reveal
                delay={(index % 4) as 0 | 1 | 2 | 3}
                className="group h-full overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-card"
              >
                <div className="overflow-hidden bg-brand-soft">
                  <IndustryArt
                    name={industry.name}
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg">{industry.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{industry.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-9 flex flex-col items-center gap-x-8 gap-y-4 lg:mt-11 lg:flex-row lg:justify-center">
          <p className="text-sm font-semibold text-subtle">We also work in</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {others.map((industry) => {
              const Icon = getContentIcon(industry.icon);
              return (
                <li key={industry.name} className="flex items-center gap-2 text-sm font-medium text-navy">
                  <Icon className="size-4 text-brand" aria-hidden="true" />
                  {industry.name}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
