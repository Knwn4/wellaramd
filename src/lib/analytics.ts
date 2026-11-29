"use client";

import { GOOGLE_ADS_BOOKING_LABEL, GOOGLE_ADS_ID } from "@/lib/google-ads";

const GA = process.env.NEXT_PUBLIC_GA_ID;

/**
 * The one conversion a storefront sends: someone clicked through to a MyDose
 * booking link. It goes to the Meta pixel, GA4, the Google Ads conversion
 * WM_Booking_Click and the /api/capi relay. Meta gets one event id so it dedupes.
 *
 * No parameters, ever. A product name, category, price or content id here is
 * health information under Meta's Business Tools Terms, and it is the pattern
 * the Jul 2026 FTC complaint against Hims is built on.
 *
 * Copy to lib/analytics.ts.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function readCookie(name: string): string | undefined {
  const m = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[2]) : undefined;
}

function uuid(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}

export function trackLead(): void {
  if (typeof window === "undefined") return;
  const eventID = uuid();

  window.fbq?.("track", "Lead", {}, { eventID });
  // Each Google event names its destination, so GA4 never receives the Ads
  // conversion and Google Ads never receives the GA4 event.
  if (GA) window.gtag?.("event", "Lead", { send_to: GA });
  if (GOOGLE_ADS_ID && GOOGLE_ADS_BOOKING_LABEL) {
    window.gtag?.("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_BOOKING_LABEL}`,
      // The click leaves the site; a beacon survives the navigation.
      transport_type: "beacon",
    });
  }

  try {
    fetch("/api/capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: eventID,
        path: window.location.pathname,
        fbp: readCookie("_fbp"),
        fbc: readCookie("_fbc"),
      }),
      // keepalive: survives the navigation that an outbound click triggers.
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* never block navigation on a tracking failure */
  }
}
