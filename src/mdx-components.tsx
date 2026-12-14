import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/** Global element mapping for every MDX file in the app. */
const components: MDXComponents = {
  p: (props) => <p className="text-base leading-relaxed text-body [&+p]:mt-4" {...props} />,
  strong: (props) => <strong className="font-semibold text-navy" {...props} />,
  a: ({ href = "", ...props }) => (
    <Link href={href} className="font-medium text-brand underline-offset-4 hover:underline" {...props} />
  ),
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 text-body" {...props} />,
  h2: (props) => <h2 className="mt-10 mb-4 font-heading text-2xl font-semibold text-navy" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 font-heading text-xl font-semibold text-navy" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
