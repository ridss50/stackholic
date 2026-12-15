import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Topbar } from "@/components/layout/topbar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { AnalyticsEvents } from "@/components/analytics/analytics-events";
import { siteUrl } from "@/lib/seo";
import site from "@/content/site.json";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stackholic — B2B SaaS Development Company | Custom Software, Web & Mobile Apps",
    template: "%s | Stackholic",
  },
  description: site.shortDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.legalName,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Google Search Console ownership verification (HTML tag method).
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0a1b3d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        {/* Without JS, scroll-reveal content would stay at opacity 0; show it instead. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-site-header]{background:#06112a!important}`}</style>
        </noscript>
      </head>
      {/* Extensions such as Grammarly add attributes to <body> before React loads. This ignores
          mismatches on this element only; everything inside is still checked. */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Topbar />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
        {GA_MEASUREMENT_ID ? <AnalyticsEvents /> : null}
      </body>
      {GA_MEASUREMENT_ID ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
    </html>
  );
}
