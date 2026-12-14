import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import site from "@/content/site.json";

// A fixed date from content (not `new Date()`) keeps the sitemap prerenderable
// and stops lastmod from changing on every deploy. Bump it when content changes.
const lastModified = new Date(site.contentLastUpdated);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/careers"), lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
