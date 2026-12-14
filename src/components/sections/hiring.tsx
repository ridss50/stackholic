import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { engagementModels, hiringSteps } from "@/content/hire";

export function EngagementModels() {
  return (
    <section className="section-y border-y border-line bg-soft">
      <div className="site-container">
        <SectionHeading
          tag="Engagement models"
          title="Work with us the way that suits you"
          description="Every model includes NDA protection, full IP ownership and senior oversight."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {engagementModels.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              key={title}
              delay={index as 0 | 1 | 2}
              className="rounded-xl border border-line bg-white p-7 shadow-xs-brand transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-card"
            >
              <span className="mb-5 grid size-12 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-[22px]" aria-hidden="true" />
              </span>
              <h3 className="mb-2 text-lg">{title}</h3>
              <p className="text-[14.5px]">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HiringSteps() {
  return (
    <section className="section-y">
      <div className="site-container">
        <SectionHeading tag="How hiring works" title="From first call to a working team" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hiringSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal
                delay={Math.min(index, 3) as 0 | 1 | 2 | 3}
                className="relative h-full rounded-xl border border-line bg-white p-6"
              >
                <span className="mb-4 grid size-10 place-items-center rounded-full bg-navy font-heading text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mb-2 text-lg">{step.title}</h3>
                <p className="text-sm">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
