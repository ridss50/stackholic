import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { processSteps } from "@/content/home";

export function Process() {
  return (
    <section id="process" className="section-y relative">
      <div className="site-container">
        <SectionHeading
          tag="How we work"
          title="A clear, proven path from idea to launch"
          description="A transparent, collaborative process with you involved at every step."
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {processSteps.map((step, index) => {
            const number = String(index + 1).padStart(2, "0");
            return (
              <li key={step.title} className="h-full">
                <Reveal
                  delay={Math.min(index, 3) as 0 | 1 | 2 | 3}
                  className="group relative h-full overflow-hidden rounded-xl border border-line bg-white px-5 pt-6 pb-6 transition duration-200 after:absolute after:top-0 after:left-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card hover:after:scale-x-100 sm:px-6 sm:pt-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 right-1.5 z-0 font-heading text-[64px] leading-none font-extrabold tracking-[-0.04em] text-line-2 lg:-top-4 lg:text-[82px]"
                  >
                    {number}
                  </span>
                  <span className="relative z-10 inline-flex items-center gap-[7px] text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
                    <span className="size-[7px] rounded-full bg-brand" />
                    Step {number}
                  </span>
                  <h3 className="relative z-10 mt-3.5 mb-[9px] text-lg">{step.title}</h3>
                  <p className="relative z-10 text-[13.5px]">{step.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
