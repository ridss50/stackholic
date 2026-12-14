import type { ComponentType } from "react";
import ScopeMvp from "./how-to-scope-a-saas-mvp.mdx";
import MultiTenant from "./choosing-a-multi-tenant-architecture.mdx";
import EngagementModels from "./fixed-price-vs-dedicated-team.mdx";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  author: string;
  readingMinutes: number;
  /**
   * Sample posts are labelled on the page, marked noindex and left out of the
   * sitemap. Set to false once the post is reviewed and ready to publish.
   */
  sample: boolean;
  Body: ComponentType;
};

const posts: BlogPost[] = [
  {
    slug: "how-to-scope-a-saas-mvp",
    title: "How to scope a SaaS MVP without building too much",
    description:
      "A practical way to decide what goes into your first SaaS release — and what should wait.",
    category: "SaaS",
    date: "2026-11-20",
    author: "Stackholic Team",
    readingMinutes: 4,
    sample: true,
    Body: ScopeMvp,
  },
  {
    slug: "choosing-a-multi-tenant-architecture",
    title: "Choosing a multi-tenant architecture for B2B SaaS",
    description:
      "Shared schema, schema per tenant or database per tenant? The trade-offs, and how to choose.",
    category: "Architecture",
    date: "2026-11-06",
    author: "Stackholic Team",
    readingMinutes: 5,
    sample: true,
    Body: MultiTenant,
  },
  {
    slug: "fixed-price-vs-dedicated-team",
    title: "Fixed price vs dedicated team: which engagement model fits?",
    description:
      "How fixed-price projects and dedicated teams differ, and how to pick the right one for your product.",
    category: "Engagement",
    date: "2026-10-23",
    author: "Stackholic Team",
    readingMinutes: 4,
    sample: true,
    Body: EngagementModels,
  },
];

/** Newest first. */
export const blogPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories = Array.from(new Set(blogPosts.map((post) => post.category)));
