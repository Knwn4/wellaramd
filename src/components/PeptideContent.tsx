import Link from "next/link";
import { COMPOUNDER_NOTE } from "@/lib/compliance";

/* ============================================================================
   Peptide content shared by /peptides (the site's peptide page) and /ritual
   (the peptide ad landing page), so both say exactly the same thing.

   COMPLIANCE (pre-flighted Dec 1 2026 against /telehealth-launch and the
   telehealth-scale compliance-preflight checklist). Every line is a fact we
   can stand behind today:
   - "Each vial tested for purity and potency" was REMOVED. Put it back only
     after the pharmacy confirms testing in writing (Zade item 9).
   - No outcome words (energy, recovery, anti-aging, immunity, glow) anywhere.
   - No branding that implies WellaraMD makes the medication (FDA don't #1).
   ========================================================================== */

export const PEPTIDE_SAFETY = [
  "Reviewed by a licensed provider before anything ships",
  "Plans set by your provider, never one size fits all",
  "Prescribed by providers licensed in your state",
  "Filled by US-licensed pharmacies",
  "Compounded for each patient by a 503A pharmacy",
  "Shipped to your door in discreet packaging",
];

export const PEPTIDE_INCLUDED = [
  "An online visit with a provider licensed in your state",
  "A personalized plan, if it is medically appropriate for you",
  "Medication from a US-licensed pharmacy, shipped to your door",
  "A dosing plan and a clear how-to-inject guide",
  "Unlimited messaging with your care team",
  "Refills and adjustments as your provider directs",
];

export const PEPTIDE_FAQ = [
  {
    q: "Why do peptides require a prescription?",
    a: "These are prescription-only therapies. A provider licensed in your state reviews your health history and decides whether a treatment is appropriate before anything is prescribed or shipped.",
  },
  {
    q: "Are these FDA approved?",
    a: "No. The compounded peptides, coenzymes, and vitamins shown here are not FDA approved and have not been evaluated by the FDA for safety, effectiveness, or quality. They are compounded by a US-licensed pharmacy for the individual patient.",
  },
  {
    q: "Who makes these treatments?",
    a: "A US-licensed 503A pharmacy compounds and dispenses each prescription for the individual patient, then ships it to your door. WellaraMD does not compound medications.",
  },
  {
    q: "How are these treatments taken?",
    a: "Most are injectable. Your provider and your how-to guide walk you through dosing and administration, and your care team is a message away if you have questions.",
  },
  {
    q: "What does it cost to start, and what if I am not approved?",
    a: "A $20 consultation fee applies when you submit your intake, and it is not refundable. The rest is only a temporary hold at that point, and it is released if you are not approved. You are charged in full only once a licensed provider approves your treatment, and not everyone is approved.",
  },
  {
    q: "Who is it for, and where is it available?",
    a: "Adults 18 and older located in a state where our services are available at the time of their visit. Availability varies by state.",
  },
];

/** The fine print under any list of compounded peptide products. */
export const PEPTIDE_PRODUCT_DISCLAIMER = `Compounded peptides, coenzymes, and vitamins shown here are emerging therapies that have not been subject to robust clinical trials, are not FDA approved, and have not been evaluated by the FDA for safety, effectiveness, or quality. Groupings reflect product type, not a claim about what any product can or cannot do. ${COMPOUNDER_NOTE}`;

/* Soft tinted feature card: brings the category colors into the safety and
   "what you get" lists so they match the product tiles. */
const FTINTS = [
  "linear-gradient(135deg,#EDF2EA,#DDE8D5)",
  "linear-gradient(135deg,#F5ECDF,#ECDFCB)",
  "linear-gradient(135deg,#F2E8EE,#E7D6E0)",
  "linear-gradient(135deg,#E8F0EC,#D8E7DE)",
  "linear-gradient(135deg,#F4E8E6,#ECD9D3)",
  "linear-gradient(135deg,#EDECF3,#E1DEEA)",
];

export function Feature({ text, i }: { text: string; i: number }) {
  return (
    <div
      className="flex items-start gap-3.5 rounded-2xl p-4 lg:p-5"
      style={{ background: FTINTS[i % FTINTS.length] }}
    >
      <span className="mt-[1px] flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/75">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[0.96rem] text-ink leading-snug pt-1">{text}</span>
    </div>
  );
}

/** Slim legal footer for the standalone peptide pages (no site nav). */
export function PeptideLegalFooter() {
  return (
    <footer className="bg-ivory2 border-t border-[var(--line-soft)]">
      <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-12 text-[0.8rem] leading-relaxed text-muted space-y-4">
        <p>
          WellaraMD LLC is a telehealth technology company, not a medical
          practice or a pharmacy. Medical services are provided by independent,
          licensed healthcare providers, and prescriptions are filled by
          US-licensed pharmacies. A licensed provider determines whether any
          treatment is medically appropriate for you, and not everyone is
          approved. For adults 18 and older. Availability varies by state.
          Individual results vary and are not guaranteed.
        </p>
        <p>
          Some treatments may be compounded. Compounded medications are not
          reviewed by the FDA for safety, effectiveness, or manufacturing
          quality. {COMPOUNDER_NOTE} This page is for general information and is
          not medical advice.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-ink-2">
          <Link href="/" className="hover:text-ink">Home</Link>
          <a href="/faq" className="hover:text-ink">FAQs</a>
          <a href="/privacy" className="hover:text-ink">Privacy Policy</a>
          <a href="/terms" className="hover:text-ink">Terms</a>
          <a href="/telehealth-consent" className="hover:text-ink">Telehealth Consent</a>
        </div>
        {/* LegitScript certification seal */}
        <div className="pt-3">
          <a
            href="https://www.legitscript.com/websites/?checker_keywords=wellaramd.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Verify LegitScript Approval for www.wellaramd.com"
            className="inline-block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://static.legitscript.com/seals/52535287.png"
              alt="LegitScript Certified. Verify approval for www.wellaramd.com"
              width={64}
              height={69}
              loading="lazy"
            />
          </a>
        </div>
        <p className="pt-2">
          WellaraMD LLC · 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA
          92807 · (866) 667-5276
        </p>
      </div>
    </footer>
  );
}
