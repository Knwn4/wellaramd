import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import type { Treatment } from "@/lib/catalog/types";
import { pageMetadata } from "@/lib/page-meta";
import { ProtocolCard } from "@/components/ProtocolGroup";
import FaqAccordion from "@/components/FaqAccordion";
import {
  PEPTIDE_SAFETY,
  PEPTIDE_INCLUDED,
  PEPTIDE_FAQ,
  PEPTIDE_PRODUCT_DISCLAIMER,
  Feature,
  PeptideLegalFooter,
} from "@/components/PeptideContent";

/* ============================================================================
   /ritual — the peptide AD landing page (Meta reviews this page, not just the ad).
   Built Dec 1 2026 from the Peptide Meta Kit (docs/WellaraMD-Peptide-Meta-Kit.md,
   sections 5 and 8). Not live for ads until the weight line clears Validate.

   COMPLIANCE, pre-flighted BEFORE build against /telehealth-launch and the
   telehealth-scale compliance-preflight checklist:
   - The path is neutral on purpose. It is in tracked-paths.ts, so the pixel runs
     here, and a pixel URL must never name a drug or condition.
   - Above the fold: no product names, no prices, no outcome promises. Trust and
     process only (licensed providers, US pharmacy, provider decides).
   - Products and prices appear only below the fold, with the compounded label
     on every card and the emerging-therapies disclaimer under the grid.
   - PT-141 / sexual health is left out entirely (kit rule).
   - No quiz (TJ's call on the weight funnel). The hero button scrolls to the
     treatments; each card is the product's MyDose booking link, so the one
     neutral Lead fires on click. No health questions are asked on this page.
   - Never add: outcome words (energy, recovery, anti-aging, immunity, glow),
     "growth hormone" for sermorelin, purity-testing claims until the pharmacy
     confirms in writing, FDA-approved / clinically proven / same as.
   ========================================================================== */

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Peptides, the right way",
    description:
      "Prescribed and guided by licensed US providers, compounded by a US-licensed pharmacy, and shipped to your door.",
    path: "/ritual",
  }),
  robots: { index: false, follow: false },
};

const byId = (id: string): Treatment =>
  STATIC_CATALOG.find((t) => t.id === id) ?? STATIC_CATALOG[0];

/* Below-the-fold lineup. PT-141 is deliberately absent. */
const LINEUP: { t: Treatment; tint: string }[] = [
  { t: byId("nad"), tint: "linear-gradient(180deg,#EDF2EA,#DBE7D2)" },
  { t: byId("sermorelin"), tint: "linear-gradient(180deg,#F5ECDF,#EADCC7)" },
  { t: byId("glutathione-inj"), tint: "linear-gradient(180deg,#F2E8EE,#E6D4DF)" },
  { t: byId("methylcobalamin-b12"), tint: "linear-gradient(180deg,#E8F0EC,#D4E5DB)" },
];

const STEPS = [
  { n: "01", title: "Complete an online health intake", body: "Answer questions about your health history from home." },
  { n: "02", title: "A licensed provider reviews it", body: "A provider licensed in your state decides what, if anything, is right for you." },
  { n: "03", title: "If approved, it ships to you", body: "A US-licensed pharmacy compounds your prescription and ships it to your door." },
];

export default function RitualPage() {
  return (
    <main className="bg-ivory text-ink">
      {/* slim top bar */}
      <header className="w-full px-5 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" aria-label="WellaraMD home" className="logo text-[1.5rem] tracking-tight hover:opacity-80 transition-opacity">
          wellara<span className="uppercase">MD</span>
        </Link>
        <a href="#how" className="eyebrow-s hidden sm:block text-ink-2 hover:text-ink transition-colors">
          How it works
        </a>
      </header>

      {/* ───────────────── Hero: image + process panel (no products, no prices) ───────────────── */}
      <section className="relative">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] lg:min-h-[86vh]">
          <div className="relative min-h-[58vh] lg:min-h-full">
            <Image
              src="/lifestyle/ritual-hero-wide.jpg"
              alt="A woman with a cup of tea on a sunlit balcony"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-[82%_30%] lg:object-[100%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/45" />
            <div className="absolute inset-0 p-7 lg:p-14 flex flex-col">
              <p className="eyebrow-s text-white/80">Online visit · Licensed US providers</p>
              <h1 className="display text-white text-[2.6rem] sm:text-[3.2rem] lg:text-[3.9rem] leading-[1.02] mt-4 max-w-[8ch]">
                Peptides, the right way.
              </h1>
              <p className="mt-5 text-white/85 text-[1.05rem] leading-relaxed max-w-[17rem]">
                Prescribed and guided by licensed US providers. Compounded by a
                US-licensed pharmacy and shipped to your door.
              </p>
              <div className="mt-auto">
                <div className="inline-flex items-center gap-3 rounded-[26px] bg-white/15 backdrop-blur-md ring-1 ring-white/25 px-5 py-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/products/hero-vial.png" alt="" aria-hidden className="h-12 w-auto" />
                  <span className="text-white text-[0.72rem] leading-tight uppercase tracking-[0.18em] font-mono">
                    Compounded<br />in the U.S.A.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            id="how"
            className="relative z-10 flex items-center bg-ivory2 -mt-10 lg:mt-0 lg:-ml-16 rounded-t-[40px] lg:rounded-t-none lg:rounded-tl-[52px] lg:rounded-bl-[140px] shadow-[0_-24px_48px_-32px_rgba(20,20,20,0.35)]"
          >
            <div className="w-full max-w-[540px] mx-auto px-7 py-12 lg:px-16 lg:py-10">
              <p className="eyebrow-s text-ink-2">How it works</p>
              <h2 className="display text-[1.8rem] lg:text-[2.2rem] mt-3 max-w-[16ch]">
                Start with a provider, not a comment section.
              </h2>
              <ol className="mt-7 flex flex-col gap-3">
                {STEPS.map((s) => (
                  <li key={s.n} className="flex gap-4 rounded-2xl border border-[var(--line)] bg-ivory px-4 py-4">
                    <span className="font-mono text-[0.8rem] text-ink-2 pt-[3px]">{s.n}</span>
                    <span className="flex flex-col">
                      <span className="text-[1.02rem] text-ink">{s.title}</span>
                      <span className="text-[0.86rem] text-muted leading-snug mt-1">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <a href="#treatments" className="btn btn-ink press mt-7 inline-flex">
                See if you’re eligible
              </a>
              <p className="mt-6 text-[0.8rem] text-muted leading-relaxed">
                100% online. A $20 consultation fee applies when you start. You are
                only charged for treatment if a licensed provider approves you. Not
                everyone is approved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Access treatment the right way ───────────────── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">The right way</p>
            <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[14ch]">
              Access treatment the right way.
            </h2>
            <p className="mt-5 text-ink-2 leading-relaxed max-w-[26rem]">
              No gray-market vials, no guesswork. Real providers and US-licensed
              pharmacies.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {PEPTIDE_SAFETY.map((item, i) => (
              <Feature key={item} text={item} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── Treatments (below the fold only) ───────────────── */}
      <section id="treatments" className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8 py-16 lg:py-24">
          <p className="eyebrow-s text-ink-2 mb-4">The treatments</p>
          <h2 className="display text-[2rem] lg:text-[2.8rem] max-w-[18ch]">
            Choose a treatment to start your visit.
          </h2>
          <p className="mt-4 muted text-[1.02rem] max-w-xl">
            Your provider reviews your intake and decides what, if anything, is
            right for you. Not everyone is approved.
          </p>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {LINEUP.map(({ t, tint }) => (
              <ProtocolCard key={t.id} t={t} tint={tint} />
            ))}
          </div>
          <p className="mt-10 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            {PEPTIDE_PRODUCT_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* ───────────────── Included with every plan ───────────────── */}
      <section className="border-t border-[var(--line-soft)] bg-sand">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
            <div>
              <p className="eyebrow-s text-ink-2 mb-4">What you get</p>
              <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[16ch]">
                Covered at every step.
              </h2>
              <p className="mt-5 text-ink-2 leading-relaxed max-w-[26rem]">
                No membership fee. Your care team is included, and your provider
                adjusts your plan as needed.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {PEPTIDE_INCLUDED.map((item, i) => (
                <Feature key={item} text={item} i={i + 3} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── FAQ ───────────────── */}
      <section className="border-t border-[var(--line-soft)]">
        <div className="mx-auto max-w-[800px] px-5 lg:px-8 py-16 lg:py-24">
          <p className="eyebrow-s text-ink-2 mb-8 text-center">Questions</p>
          <FaqAccordion items={PEPTIDE_FAQ} />
        </div>
      </section>

      {/* ───────────────── Final CTA ───────────────── */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="display text-[2.2rem] lg:text-[3rem] max-w-[18ch] mx-auto">
            Peptide care, done the right way.
          </h2>
          <p className="mt-5 text-ivory/70 max-w-[32rem] mx-auto leading-relaxed">
            Start your online visit. A licensed provider will review your health
            and decide what is right for you.
          </p>
          <a href="#treatments" className="btn press mt-9 inline-flex !bg-ivory !text-ink hover:!bg-blush">
            See the treatments
          </a>
        </div>
      </section>

      <PeptideLegalFooter />
    </main>
  );
}
