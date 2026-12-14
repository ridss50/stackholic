import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal } from "@/components/motion/reveal";
import { PostCard } from "@/components/shared/post-card";
import { CtaBand } from "@/components/sections/cta-band";
import { blogPosts } from "@/content/blog";

export const metadata = buildMetadata({
  title: "Blog — SaaS, Architecture & Engineering Insights | Stackholic",
  description:
    "Practical articles from Stackholic on building B2B SaaS products, software architecture, engagement models and engineering practice.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageBanner
        crumbs={[{ name: "Blog", href: "/blog" }]}
        titleLead="Insights on building"
        titleEmphasis="better software"
        description="Practical notes from our team on SaaS products, architecture, engagement models and engineering practice."
      />
      <section className="section-y">
        <div className="site-container">
          {featured ? (
            <Reveal className="mb-6">
              <PostCard post={featured} featured />
            </Reveal>
          ) : (
            <p className="text-center text-subtle">New articles are on the way. Check back soon.</p>
          )}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) as 0 | 1 | 2} className="h-full">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
