import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Inline "Explore →" style link used on cards. */
export function LinkArrow({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy transition-colors hover:text-brand",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
