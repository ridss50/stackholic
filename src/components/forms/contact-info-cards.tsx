import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import site from "@/content/site.json";

const linkClass = "mt-[5px] block text-[14.5px] text-navy hover:text-brand";

export function ContactInfoCards() {
  const cards = [
    {
      title: "Our office",
      icon: MapPin,
      body: <address className="mt-[5px] text-[14.5px] text-navy not-italic">{site.address.full}</address>,
    },
    {
      title: "Call us",
      icon: Phone,
      body: (
        <a href={`tel:${site.phone.tel}`} className={linkClass}>
          {site.phone.display}
        </a>
      ),
    },
    {
      title: "Email us",
      icon: Mail,
      body: (
        <>
          <a href={`mailto:${site.email.info}`} className={linkClass}>
            {site.email.info}
          </a>
          <a href={`mailto:${site.email.hr}`} className={linkClass}>
            {site.email.hr}
          </a>
        </>
      ),
    },
    {
      title: "Working hours",
      icon: Clock,
      body: (
        <p className="mt-[5px] text-[14.5px] text-navy">
          {site.hours.days}
          <br />
          {site.hours.time}
        </p>
      ),
    },
  ];

  return (
    <div className="grid gap-4">
      {cards.map(({ title, icon: Icon, body }, index) => (
        <Reveal
          key={title}
          delay={index < 2 ? 1 : 2}
          className="flex items-start gap-[15px] rounded-lg border border-line bg-white px-6 py-[22px] shadow-xs-brand transition duration-200 hover:-translate-y-0.5 hover:border-navy"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
            <Icon className="size-[19px]" aria-hidden="true" />
          </span>
          <div className="min-w-0 break-words">
            <h3 className="font-sans text-xs font-bold tracking-[0.06em] text-subtle uppercase">{title}</h3>
            {body}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
