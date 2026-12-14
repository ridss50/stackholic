import { sendGAEvent } from "@next/third-parties/google";

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || undefined;

/**
 * Send a GA4 event. A no-op when no measurement ID is configured, so local
 * development and previews never pollute production analytics.
 */
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  sendGAEvent("event", name, params);
}
