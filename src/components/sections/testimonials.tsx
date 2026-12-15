import { Reveal } from "@/components/motion/reveal";
import testimonials from "@/content/testimonials.json";
import { TestimonialCarousel } from "./testimonial-carousel";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-y relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-blueprint-light absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_0%,#000,transparent_80%)]" />
        <div className="absolute -top-[360px] left-1/2 -ml-[450px] size-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(0,108,240,0.3),transparent)]" />
      </div>
      <div className="site-container relative">
        <Reveal>
          <TestimonialCarousel title="What Clients Say About Our Company" items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
