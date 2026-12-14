import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  tag: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("mb-4 inline-block text-xs font-semibold tracking-[0.18em] text-brand uppercase", className)}>
      {children}
    </span>
  );
}

export function SectionHeading({ tag, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto mb-8 max-w-[780px] text-center sm:mb-16", className)}>
      <Reveal>
        <SectionTag>{tag}</SectionTag>
      </Reveal>
      <Reveal as="h2" delay={1} className="text-[clamp(27px,3.2vw,40px)] tracking-[-0.02em]">
        {title}
      </Reveal>
      {description ? (
        <Reveal as="p" delay={2} className="mt-[18px] text-[16.5px] text-body-2">
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
