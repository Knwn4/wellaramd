"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { trackLead } from "@/lib/analytics";
import { GOOGLE_ADS_ID } from "@/lib/google-ads";
import { META_PIXEL_ID } from "@/lib/meta-pixel";
import { isBookingLink, isTrackedPath } from "@/lib/tracked-paths";

const PIXEL = META_PIXEL_ID;
const GA = process.env.NEXT_PUBLIC_GA_ID;
/** Every Google destination the one gtag.js loader configures. */
const GOOGLE_IDS = [GA, GOOGLE_ADS_ID].filter((id): id is string => Boolean(id));

/**
 * Site-wide tracking, rendered once in the root layout.
 *
 * Vercel Analytics is first party and runs on every page. The Meta pixel, GA4 and
 * the Google Ads tag are opt-in: they load only after the visitor clicks Allow on the banner below,
 * only on a tracked path, and never for a browser sending Global Privacy Control.
 * That is what the privacy policy promises ("if you allow it"), and it is the
 * consent Washington and Nevada require before a health site shares a visit with
 * an ad platform. The Lead is tied to the same choice.
 *
 * Once loaded the tags stay loaded across client-side route changes, so nothing
 * fires on its own: page views and the Lead are sent from here, and only while
 * the current path is tracked and the choice is still "granted".
 */

type Choice = "granted" | "denied" | null;
const KEY = "wmd_ad_consent";
/** Fired by the privacy page link so a visitor can change their mind. */
export const AD_CHOICES_EVENT = "wellara:adChoices";

function readChoice(): Choice {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(v: Exclude<Choice, null>) {
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* private mode: the choice lasts for this page view only */
  }
}

function gpc(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadMeta(id: string) {
  const w = window as unknown as Record<string, unknown>;
  if (w.fbq) return;
  // Meta's base code, without its PageView line.
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: unknown;
    loaded: boolean;
    version: string;
    disablePushState: boolean;
  };
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  // Without this the pixel fires its own PageView, with the new URL, on every
  // client-side route change, including into untracked product pages.
  n.disablePushState = true;
  w.fbq = n;
  w._fbq = n;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  // Without this it sends button text and page metadata (titles, JSON-LD).
  n("set", "autoConfig", false, id);
  n("init", id);
}

/** One gtag.js for GA4 and Google Ads. No automatic page views (a Google Ads page
 *  view is a remarketing hit, and remarketing is off for this brand), no Google
 *  signals, no ad personalization. Enhanced conversions are never enabled. */
function loadGoogle(ids: string[]) {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  if (w.gtag || ids.length === 0) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  addScript(`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`);
  w.gtag("js", new Date());
  for (const id of ids) {
    w.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }
}

export default function Analytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false); // storage is only readable after mount
  const [reopened, setReopened] = useState(false);
  const granted = useRef(false);

  const tracked = isTrackedPath(pathname);

  useEffect(() => {
    setChoice(readChoice());
    setReady(true);
    const reopen = () => setReopened(true);
    window.addEventListener(AD_CHOICES_EVENT, reopen);
    return () => window.removeEventListener(AD_CHOICES_EVENT, reopen);
  }, []);

  useEffect(() => {
    granted.current = ready && choice === "granted" && !gpc();
    if (!granted.current || !tracked) return;
    if (PIXEL) loadMeta(PIXEL);
    loadGoogle(GOOGLE_IDS);
    window.fbq?.("track", "PageView");
    // GA4 only. Google Ads gets the booking conversion and nothing else.
    if (GA) window.gtag?.("event", "page_view", { send_to: GA });
  }, [pathname, tracked, ready, choice]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !isBookingLink(a.href)) return;
      // The listener reads the link's address and nothing else on it.
      if (isTrackedPath(window.location.pathname) && granted.current) trackLead();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const choose = (v: Exclude<Choice, null>) => {
    saveChoice(v);
    setChoice(v);
    setReopened(false);
    // If the pixel is already on the page, tell it about a change of mind.
    window.fbq?.("consent", v === "granted" ? "grant" : "revoke");
  };

  const configured = Boolean(PIXEL || GOOGLE_IDS.length);
  const showBanner = ready && configured && !gpc() && ((tracked && choice === null) || reopened);

  return (
    <>
      <VercelAnalytics />
      {showBanner && (
        <div
          role="dialog"
          aria-label="Advertising measurement"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[560px] rounded-[20px] border border-[var(--line)] bg-ivory p-4 shadow-[0_24px_60px_-28px_rgba(20,20,20,0.45)] sm:inset-x-auto sm:left-1/2 sm:w-[560px] sm:-translate-x-1/2 sm:p-5"
        >
          <p className="text-[0.86rem] leading-relaxed text-ink-2">
            <span className="font-medium text-ink">Can we measure our advertising?</span> If you
            allow it, this site tells Meta and Google that you visited and whether you started a
            visit, so we can see which ads work. We never share health information or anything
            from your intake.{" "}
            <a href="/privacy" className="underline underline-offset-2 hover:text-ink">
              Privacy Policy
            </a>
          </p>
          <div className="mt-3.5 flex gap-2.5">
            <button
              type="button"
              onClick={() => choose("denied")}
              className="press flex-1 rounded-full border border-[rgba(21,24,26,0.7)] px-5 py-2.5 text-[0.9rem] font-medium text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="press flex-1 rounded-full border border-ink bg-ink px-5 py-2.5 text-[0.9rem] font-medium text-ivory transition-colors hover:bg-ink-2"
            >
              Allow
            </button>
          </div>
        </div>
      )}
    </>
  );
}
