import { SectionHeading } from "@/components/shared/section-heading";
import testimonials from "@/content/testimonials.json";
import { TestimonialCarousel } from "./testimonial-carousel";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-y relative overflow-hidden border-t border-line bg-soft">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] -left-[100px] size-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,108,240,0.14),transparent_70%)] blur-[80px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-[100px] size-[380px] rounded-full bg-[radial-gradient(circle,rgba(184,150,83,0.10),transparent_70%)] blur-[80px]"
      />
      <div className="site-container relative z-10">
        <SectionHeading tag="Testimonials" title="What Clients Say About Our Company" />
        <TestimonialCarousel items={testimonials} />
      </div>
    </section>
  );
}
