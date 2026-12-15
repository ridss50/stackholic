import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema } from "@/lib/structured-data";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/layout/page-banner";
import { SampleNotice } from "@/components/shared/sample-notice";
import { PostCard } from "@/components/shared/post-card";
import { blogPosts, getBlogPost } from "@/content/blog";

// Every known slug is prerendered, so a loading placeholder would only add a flash.
// Opt out of instant-navigation validation instead.
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: `${post.title} | Stackholic Blog`,
    description: post.description,
    path: `/blog/${post.slug}`,
    noIndex: post.sample,
    article: { publishedTime: post.date, authors: [post.author], section: post.category },
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const { Body } = post;

  return (
    <>
      <JsonLd
        data={blogPostingSchema({ title: post.title, description: post.description, path, date: post.date, author: post.author })}
      />
      <PageBanner
        crumbs={[
          { name: "Blog", href: "/blog" },
          { name: post.category, href: path },
        ]}
        eyebrow={post.category}
        titleLead={post.title}
        titleTail=""
        description={
          <p className="text-sm text-subtle">
            By {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min
            read
          </p>
        }
      />

      <section className="section-y">
        <div className="site-container">
          <article className="mx-auto max-w-[720px]">
            {post.sample ? (
              <div className="mb-8">
                <SampleNotice kind="article" />
              </div>
            ) : null}
            <p className="mb-8 font-heading text-xl leading-relaxed font-medium text-navy">{post.description}</p>
            <Body />
          </article>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-y border-t border-line bg-soft">
          <div className="site-container">
            <h2 className="mb-8 text-center text-[clamp(24px,2.6vw,32px)]">Keep reading</h2>
            <div className="mx-auto grid max-w-[960px] gap-5 md:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

    </>
  );
}
