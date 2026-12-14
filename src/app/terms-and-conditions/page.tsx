import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/legal-page";
import Terms from "@/content/legal/terms-and-conditions.mdx";

export const metadata = buildMetadata({
  title: "Terms and Conditions | Stackholic",
  description: "The terms that govern your use of stackholic.com.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" path="/terms-and-conditions" Body={Terms} />;
}
