import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import site from "@/content/site.json";
import { footerNav, legalNav } from "@/content/navigation";
import { ClutchIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons/social-icons";

const socialLinks = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: site.social.whatsapp, Icon: WhatsAppIcon },
  { label: "Clutch", href: site.social.clutch, Icon: ClutchIcon },
];

export function SiteFooter() {
  return (
    <footer data-print-hide className="bg-navy-deep pt-[76px] pb-7 text-on-navy-2">
      <div className="site-container">
        <div className="mb-[52px] grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_0.9fr_1.3fr] lg:gap-10">
          <div>
            <Image
              src="/images/logo-white.svg"
              alt="Stackholic Infotech"
              width={816}
              height={125}
              unoptimized
              className="mb-5 h-auto w-[180px]"
            />
            <p className="max-w-[300px] text-sm leading-relaxed text-[#8794b2]">{site.footerBlurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.footerBadges.map((badge) => (
                <li
                  key={badge}
                  className="rounded border border-white/10 px-2.5 py-1 text-[11px] tracking-wide text-[#a6b3ce]"
                >
                  {badge}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-on-navy-2 transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((column) => (
            <div key={column.heading}>
              <p className="mb-5 text-[13px] font-semibold tracking-widest text-white uppercase">{column.heading}</p>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[13.5px] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-5 text-[13px] font-semibold tracking-widest text-white uppercase">Get in touch</p>
            <ul className="flex flex-col gap-3.5 text-[13.5px]">
              <li className="flex gap-2.5">
                <MapPin className="mt-[3px] size-4 shrink-0 text-brand-light" aria-hidden="true" />
                <address className="not-italic">{site.address.full}</address>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-[3px] size-4 shrink-0 text-brand-light" aria-hidden="true" />
                <a href={`tel:${site.phone.tel}`} className="hover:text-white">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-[3px] size-4 shrink-0 text-brand-light" aria-hidden="true" />
                <a href={`mailto:${site.email.info}`} className="break-all hover:text-white">
                  {site.email.info}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-[26px] text-[12.5px] text-[#93a0bd] sm:flex-row sm:items-center">
          <span>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[#a6b3ce] transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
