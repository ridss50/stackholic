import type { ComponentType } from "react";
import { PageBanner } from "@/components/layout/page-banner";
import { formatDate } from "@/lib/format";
import site from "@/content/site.json";

export function LegalPage({ title, path, Body }: { title: string; path: string; Body: ComponentType }) {
  return (
    <>
      <PageBanner
        crumbs={[{ name: title, href: path }]}
        titleLead={title}
        titleTail=""
        description={
          <p className="text-sm text-subtle">
            Last updated: <time dateTime={site.legalLastUpdated}>{formatDate(site.legalLastUpdated)}</time>
          </p>
        }
      />
      <section className="section-y">
        <div className="site-container">
          <article className="mx-auto max-w-[760px]">
            <Body />
          </article>
        </div>
      </section>
    </>
  );
}
