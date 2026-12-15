import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import site from "@/content/site.json";

export function Topbar() {
  return (
    <div data-print-hide className="hidden border-b border-white/10 bg-navy-deep text-[12.5px] text-[#a6b3ce] md:block">
      <div className="site-container flex min-h-[38px] flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-[22px]">
          <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-[7px] hover:text-white">
            <Phone className="size-[13px] opacity-85" aria-hidden="true" />
            {site.phone.display}
          </a>
          <a href={`mailto:${site.email.info}`} className="inline-flex items-center gap-[7px] hover:text-white">
            <Mail className="size-[13px] opacity-85" aria-hidden="true" />
            {site.email.info}
          </a>
        </div>
        <div className="hidden items-center gap-[18px] text-[#c8d2e6] lg:flex">
          <a href={site.social.clutch} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <span className="text-gold" aria-hidden="true">
              ★★★★★
            </span>
            &nbsp; Rated on Clutch
          </a>
          <Link href="/careers" className="hover:text-white">
            Careers
          </Link>
        </div>
      </div>
    </div>
  );
}
