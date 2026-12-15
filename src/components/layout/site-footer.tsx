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

const headingClass = "mb-5 font-heading text-base font-semibold text-white";
const contactIconClass = "mt-[3px] size-4 shrink-0 text-brand-light";

export function SiteFooter() {
  return (
    <footer data-print-hide className="bg-navy-deep text-sm text-on-navy">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-x-6 gap-y-11 py-14 sm:grid-cols-3 lg:grid-cols-[1.55fr_1fr_1.15fr_0.8fr_1.45fr] lg:gap-x-10 lg:py-20">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Image
              src="/images/logo-white.svg"
              alt="Stackholic Infotech"
              width={816}
              height={125}
              unoptimized
              className="h-auto w-[170px]"
            />
            <p className="mt-5 max-w-[380px] leading-relaxed lg:max-w-[260px]">{site.footerBlurb}</p>
            <ul className="mt-6 flex gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-lg bg-white/8 text-white transition-colors hover:bg-brand"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <p className={headingClass}>{column.heading}</p>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className={headingClass}>Contact</p>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3">
                <Phone className={contactIconClass} aria-hidden="true" />
                <a href={`tel:${site.phone.tel}`} className="transition-colors hover:text-white">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className={contactIconClass} aria-hidden="true" />
                <a href={`mailto:${site.email.info}`} className="transition-colors hover:text-white">
                  {site.email.info}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className={contactIconClass} aria-hidden="true" />
                <address className="leading-relaxed not-italic">{site.address.full}</address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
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
