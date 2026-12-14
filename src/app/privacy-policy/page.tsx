import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/layout/legal-page";
import PrivacyPolicy from "@/content/legal/privacy-policy.mdx";

export const metadata = buildMetadata({
  title: "Privacy Policy | Stackholic",
  description: "How Stackholic Infotech collects, uses and protects personal information on stackholic.com.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" Body={PrivacyPolicy} />;
}
