"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { trackEvent } from "@/lib/analytics";

type WebVitalsMetric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0];

// Stable reference so metrics are reported once (see useReportWebVitals docs).
function reportWebVital(metric: WebVitalsMetric) {
  trackEvent(metric.name, {
    // CLS is a small unitless score; scale it so GA can aggregate integers.
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    metric_id: metric.id,
    metric_rating: metric.rating,
    non_interaction: true,
  });
}

function contactMethod(href: string): string | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.includes("whatsapp.com")) return "whatsapp";
  return null;
}

/**
 * GA4 instrumentation beyond automatic page views: Core Web Vitals, and
 * clicks on phone, email, WhatsApp and quote/contact calls-to-action.
 * Rendered only when a GA4 measurement ID is configured.
 */
export function AnalyticsEvents() {
  useReportWebVitals(reportWebVital);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";

      const method = contactMethod(href);
      if (method) {
        trackEvent("contact_click", { method, link_text: link.textContent?.trim().slice(0, 80) ?? "" });
        return;
      }
      if (href === "/contact" || href === "#contact-form") {
        trackEvent("cta_click", {
          link_text: link.textContent?.trim().slice(0, 80) ?? "",
          page_path: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
