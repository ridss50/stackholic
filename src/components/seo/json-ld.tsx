import type { Thing, WithContext } from "schema-dts";

/**
 * Renders schema.org structured data. `<` is escaped so content can never
 * close the script tag early (XSS-safe, per the Next.js JSON-LD guide).
 */
export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
