"use client";

import { AD_CHOICES_EVENT } from "@/components/Analytics";

/** Reopens the Allow / Decline banner so a visitor can change their choice. */
export default function AdChoicesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(AD_CHOICES_EVENT))}
      className="underline underline-offset-2 hover:text-ink"
    >
      Change your advertising measurement choice
    </button>
  );
}
