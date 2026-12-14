import type { Metadata } from "next";
import site from "@/content/site.json";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stackholic.com").replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteUrl}/`).toString();
}

type PageSeo = {
  /** Full <title>; not passed through a template. */
  title: string;
  description: string;
  /** Route path, e.g. "/contact". Used for the canonical URL and og:url. */
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  /** Keep the page out of search results (used for sample content). */
  noIndex?: boolean;
  article?: { publishedTime: string; authors: string[]; section?: string };
};

/**
 * Per-page metadata. Open Graph / Twitter objects are rebuilt in full for each
 * page because Next.js replaces (not merges) nested metadata objects.
 * The OG image comes from app/opengraph-image.tsx automatically.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  noIndex,
  article,
}: PageSeo): Metadata {
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;
  const shared = {
    siteName: site.name,
    locale: "en_US",
    url: path,
    title: socialTitle,
    description: socialDescription,
  };

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          authors: article.authors,
          section: article.section,
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
    },
  };
}
