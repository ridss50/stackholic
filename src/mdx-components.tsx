import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/** Global element mapping for every MDX file in the app. */
const components: MDXComponents = {
  p: (props) => <p className="text-base leading-relaxed text-body [&+p]:mt-4" {...props} />,
  strong: (props) => <strong className="font-semibold text-navy" {...props} />,
  a: ({ href = "", ...props }) => {
    const className = "font-medium text-brand underline-offset-4 hover:underline";
    return href.startsWith("/") ? (
      <Link href={href} className={className} {...props} />
    ) : (
      <a href={href} className={className} {...props} />
    );
  },
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 text-body marker:text-brand" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-body marker:text-brand" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  h2: (props) => (
    <h2 className="mt-10 mb-4 font-heading text-2xl font-semibold text-navy first:mt-0" {...props} />
  ),
  h3: (props) => <h3 className="mt-8 mb-3 font-heading text-xl font-semibold text-navy" {...props} />,
  code: (props) => <code className="rounded bg-soft px-1.5 py-0.5 font-mono text-[0.9em] text-navy" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-4 border-brand bg-brand-soft/50 px-5 py-3 text-navy" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
