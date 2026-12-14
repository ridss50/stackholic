import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SampleBadge } from "./sample-notice";

export function PostCard({ post, featured = false }: { post: Omit<BlogPost, "Body">; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-xs-brand transition duration-200 focus-within:border-brand hover:-translate-y-1 hover:border-brand hover:shadow-card sm:p-7",
        featured && "lg:flex-row lg:items-center lg:gap-10 lg:p-10",
      )}
    >
      <div className={cn("flex flex-1 flex-col gap-3", featured && "lg:max-w-[720px]")}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-semibold text-brand-2">{post.category}</span>
          {post.sample ? <SampleBadge /> : null}
        </div>
        <h2 className={cn("leading-snug", featured ? "text-[clamp(22px,2.6vw,30px)]" : "text-lg")}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </h2>
        <p className={cn("text-[14.5px]", featured && "text-base")}>{post.description}</p>
        <p className="mt-auto pt-2 text-xs text-subtle">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}
