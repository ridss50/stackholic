import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import site from "@/content/site.json";
import { services } from "@/content/services";
import { hireRoles } from "@/content/hire";
import { partnerships } from "@/content/partnerships";
import { caseStudies } from "@/content/case-studies";
import { blogPosts } from "@/content/blog";

type Entry = MetadataRoute.Sitemap[number];

// A fixed date from content (not `new Date()`) keeps the sitemap prerenderable
// and stops lastmod changing on every deploy. Bump it when content changes.
const lastModified = new Date(site.contentLastUpdated);

const page = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly",
  modified: Date = lastModified,
): Entry => ({ url: absoluteUrl(path), lastModified: modified, changeFrequency, priority });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((service) => page(`/services/${service.slug}`, 0.9)),
    page("/hire-developers", 0.9),
    ...hireRoles.map((role) => page(`/hire-developers/${role.slug}`, 0.8)),
    page("/partnership", 0.7),
    ...partnerships.map((partnership) => page(`/partnership/${partnership.slug}`, 0.6)),
    page("/portfolio", 0.7),
    page("/case-studies", 0.7),
    // Sample entries are noindex and deliberately excluded until replaced with real work.
    ...caseStudies.filter((study) => !study.sample).map((study) => page(`/case-studies/${study.slug}`, 0.7)),
    page("/blog", 0.7, "weekly"),
    ...blogPosts
      .filter((post) => !post.sample)
      .map((post) => page(`/blog/${post.slug}`, 0.6, "yearly", new Date(post.date))),
    page("/about", 0.7),
    page("/technologies", 0.6),
    page("/careers", 0.7),
    page("/contact", 0.8, "yearly"),
    page("/privacy-policy", 0.3, "yearly", new Date(site.legalLastUpdated)),
    page("/terms-and-conditions", 0.3, "yearly", new Date(site.legalLastUpdated)),
  ];
}
