import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** The standard primary + secondary call-to-action pair used in page heroes. */
export function CtaButtons({
  primary = { label: "Discuss your project", href: "/contact" },
  secondary,
}: {
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <>
      <Button asChild variant="brand" size="cta">
        <Link href={primary.href}>
          {primary.label} <ArrowRight />
        </Link>
      </Button>
      {secondary ? (
        <Button asChild variant="brand-outline" size="cta">
          <Link href={secondary.href}>{secondary.label}</Link>
        </Button>
      ) : null}
    </>
  );
}
