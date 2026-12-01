import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import type { Treatment } from "@/lib/catalog/types";
import {
  PEPTIDE_SAFETY,
  PEPTIDE_INCLUDED,
  PEPTIDE_FAQ,
  PEPTIDE_PRODUCT_DISCLAIMER,
  Feature,
  PeptideLegalFooter,
} from "@/components/PeptideContent";
import { GoalTile, ProtocolCard } from "@/components/ProtocolGroup";
import FaqAccordion from "@/components/FaqAccordion";

/* ============================================================================
   /peptides — the site's peptide page (organic, noindex, untracked).
   Peptide ADS do not land here. They go to /ritual, which keeps product names
   and prices below the fold and leaves PT-141 out (Peptide Meta Kit, sec. 5 + 8).

   Layout is modeled on the Hers "Peptides+" page, in WellaraMD's cream/ink
   palette. The hero is a 1-tap product chooser: each row is a real <a> to that
   product's MyDose consultation link. MyDose owns the clinical intake; this page
   asks NO health questions.

   COMPLIANCE (pre-flighted Dec 1 2026): LegitScript-compliant lineup only
   (NAD+, Sermorelin, Glutathione, B12, PT-141). Do NOT add BPC-157 / GHK-Cu /
   CJC-Ipa / Tesamorelin / Retatrutide. No outcome words (energy, recovery,
   anti-aging, immunity, glow) as labels or group titles; groups are by product
   type. Shared copy lives in components/PeptideContent.tsx.
   ========================================================================== */

export const metadata: Metadata = {
  title: "Start peptides",
  description:
    "Peptide and longevity therapy built for women. Prescribed and guided by licensed US providers, compounded by a US-licensed pharmacy, shipped to your door.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/peptides" },
};

/* ── Catalog pulls (DRY — booking links + prices come from the product sheet) ── */
const byId = (id: string): Treatment =>
  STATIC_CATALOG.find((t) => t.id === id) ?? STATIC_CATALOG[0];

const NAD = byId("nad");
const SERMORELIN = byId("sermorelin");
const GLUTATHIONE = byId("glutathione-inj");
const B12 = byId("methylcobalamin-b12");
const PT141 = byId("pt-141");

/* ── Hero 1-tap chooser: each row routes straight to a product's MyDose link ── */
const GOALS: { label: string; note: string; product: Treatment; tint: string; icon: string }[] = [
  { label: "NAD+", note: "Injectable coenzyme", product: NAD, tint: "linear-gradient(135deg,#EDF2EA,#D7E4CC)", icon: "M12 4l1.6 5.4L19 11l-5.4 1.6L12 18l-1.6-5.4L5 11l5.4-1.6z" },
  { label: "Sermorelin", note: "Injectable peptide", product: SERMORELIN, tint: "linear-gradient(135deg,#F5ECDF,#E9DAC2)", icon: "M13 3L6 13h5l-1 8 8-11h-5l1-7z" },
  { label: "Glutathione", note: "Injectable peptide", product: GLUTATHIONE, tint: "linear-gradient(135deg,#F2E8EE,#E4D0DC)", icon: "M12 3c0 0 6 5.5 6 10a6 6 0 11-12 0c0-4.5 6-10 6-10z" },
  { label: "Vitamin B12", note: "Injectable vitamin", product: B12, tint: "linear-gradient(135deg,#E8F0EC,#D2E3D9)", icon: "M12 20S4 15 4 9.5A3.5 3.5 0 0112 7a3.5 3.5 0 018 2.5C20 15 12 20 12 20z" },
];

/* ── Product groups, by type (never by outcome). Each group leads with a
   lifestyle photo of a different woman; its vials sit on a soft tint. ── */
const GROUPS: {
  title: string;
  image: string;
  imagePos: string;
  tint: string;
  items: Treatment[];
}[] = [
  {
    title: "Peptides",
    image: "/lifestyle/peptides-tile-peptides.jpg",
    imagePos: "object-[50%_30%]",
    tint: "linear-gradient(180deg,#F5ECDF,#EADCC7)",
    items: [SERMORELIN, GLUTATHIONE],
  },
  {
    title: "Coenzymes + vitamins",
    image: "/lifestyle/peptides-tile-coenzymes.jpg",
    imagePos: "object-[50%_30%]",
    tint: "linear-gradient(180deg,#EDF2EA,#DBE7D2)",
    items: [NAD, B12],
  },
  {
    title: "Sexual health",
    image: "/lifestyle/peptides-tile-sexual-health.jpg",
    imagePos: "object-[50%_35%]",
    tint: "linear-gradient(180deg,#F4E8E6,#EAD3CE)",
    items: [PT141],
  },
];


/* ── Primary CTA — a real MyDose booking link so the neutral Lead fires ── */
function Cta({
  href,
  className = "",
  label = "See your options",
}: {
  href: string;
  className?: string;
  label?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn btn-ink press ${className}`}
    >
      {label}
    </a>
  );
}

/* GoalTile + ProtocolCard live in @/components/ProtocolGroup (shared with the homepage).
   Feature, the lists, FAQ and legal footer live in @/components/PeptideContent. */

export default function PeptidesPage() {
  return (
    <main className="bg-ivory text-ink">
      {/* slim top bar */}
      <header className="w-full px-5 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" aria-label="WellaraMD home" className="logo text-[1.5rem] tracking-tight hover:opacity-80 transition-opacity">
          wellara<span className="uppercase">MD</span>
        </Link>
        <a href="#protocols" className="eyebrow-s hidden sm:block text-ink-2 hover:text-ink transition-colors">
          Browse treatments
        </a>
      </header>

      {/* ───────────────── Hero — full-bleed split (Hers style): image + curved router panel ───────────────── */}
      <section id="start" className="relative">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] lg:min-h-[86vh]">
          {/* left — full-bleed lifestyle image, overlaid headline + compounded badge */}
          <div className="relative min-h-[58vh] lg:min-h-full">
            <Image
              src="/lifestyle/peptides-hero-wide.jpg"
              alt="A woman at ease"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-[82%_30%] lg:object-[100%_30%]"
            />
            {/* readability scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/45" />
            <div className="absolute inset-0 p-7 lg:p-14 flex flex-col">
              <p className="eyebrow-s text-white/80">Peptides · Coenzymes · Vitamins</p>
              <h1 className="display text-white text-[2.6rem] sm:text-[3.2rem] lg:text-[3.9rem] leading-[1.02] mt-4 max-w-[12ch]">
                Elevate your routine with peptides.
              </h1>
              <p className="mt-5 text-white/85 text-[1.05rem] leading-relaxed max-w-[24rem]">
                Peptide and longevity therapy, prescribed and guided by licensed
                US providers.
              </p>
              {/* frosted compounded badge */}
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

          {/* right — white panel scooping into the image, with the 1-tap router */}
          <div className="relative z-10 flex items-center bg-ivory2 -mt-10 lg:mt-0 lg:-ml-16 rounded-t-[40px] lg:rounded-t-none lg:rounded-tl-[52px] lg:rounded-bl-[140px] shadow-[0_-24px_48px_-32px_rgba(20,20,20,0.3)] lg:shadow-[-30px_0_60px_-40px_rgba(20,20,20,0.3)]">
            <div className="w-full max-w-[540px] mx-auto px-7 py-12 lg:px-16 lg:py-10">
              <p className="eyebrow-s text-ink-2">Start here</p>
              <h2 className="display text-[1.8rem] lg:text-[2.2rem] mt-3 max-w-[16ch]">
                Choose a treatment. Start your online visit.
              </h2>
              <div className="mt-7 flex flex-col gap-3">
                {GOALS.map((g) => (
                  <a
                    key={g.label}
                    href={g.product.formUrl || "#protocols"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-ivory px-4 py-3.5 hover:border-ink hover:shadow-[0_18px_36px_-24px_rgba(20,20,20,0.5)] transition-all"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: g.tint }}>
                      <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d={g.icon} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="flex flex-col flex-1">
                      <span className="text-[1.02rem] text-ink">{g.label}</span>
                      <span className="text-[0.78rem] text-muted">{g.note}</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/[0.06] text-ink transition group-hover:bg-ink group-hover:text-ivory">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
              <a href="#protocols" className="mt-5 inline-block text-[0.9rem] text-ink-2 underline underline-offset-4 hover:text-ink transition-colors">
                Not sure yet? See all treatments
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

      {/* ───────────────── Treatments by type ───────────────── */}
      <section id="protocols" className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8 py-16 lg:py-24">
          {/* header row — heading left, eligibility CTA right (Hers) */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <p className="eyebrow-s text-ink-2 mb-4">The treatments</p>
              <h2 className="display text-[2rem] lg:text-[2.8rem] max-w-[14ch]">
                Explore the lineup.
              </h2>
              <p className="mt-4 muted text-[1.02rem] max-w-xl">
                Grouped by type. A licensed provider decides what, if anything, is
                right for you at your visit.
              </p>
            </div>
            <a href="#start" className="btn btn-ink press shrink-0 self-start sm:self-auto">
              See if you’re eligible
            </a>
          </div>

          <div className="mt-12 space-y-5">
            {GROUPS.map((grp) => (
              <div key={grp.title} className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                <GoalTile
                  title={grp.title}
                  image={grp.image}
                  imagePos={grp.imagePos}
                  wide={grp.items.length < 2}
                />
                {grp.items.map((t, i) => (
                  <ProtocolCard key={`${grp.title}-${t.id}-${i}`} t={t} tint={grp.tint} />
                ))}
              </div>
            ))}
          </div>

          <p className="mt-12 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            {PEPTIDE_PRODUCT_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* ───────────────── Access treatment the right way (safety) ───────────────── */}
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
              <Cta href={NAD.formUrl || "#protocols"} className="mt-8" label="See your options" />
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
      <section className="relative overflow-hidden bg-ink text-ivory">
        {/* ambient sage glow + giant wordmark watermark (depth, not boring) */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[80%] rounded-full blur-3xl opacity-60"
            style={{ background: "radial-gradient(circle, rgba(199,217,184,0.10), transparent 68%)" }}
          />
          <span
            className="logo absolute inset-x-0 top-1/2 -translate-y-1/2 block text-center lowercase leading-none"
            style={{ fontSize: "clamp(7rem, 23vw, 22rem)", color: "rgba(255,254,248,0.05)" }}
          >
            wellara
          </span>
        </div>
        <div className="relative z-10 mx-auto max-w-[1180px] px-5 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="display text-[2.2rem] lg:text-[3rem] max-w-[18ch] mx-auto">
            Peptide care, done the right way.
          </h2>
          <p className="mt-5 text-ivory/70 max-w-[32rem] mx-auto leading-relaxed">
            Choose a treatment and start your online visit. A licensed provider
            will review your health and decide what is right for you.
          </p>
          <Cta href="#start" className="mt-9 !bg-ivory !text-ink hover:!bg-blush" label="Choose a treatment" />
        </div>
      </section>

      {/* Legal footer (slim) */}
      <PeptideLegalFooter />
    </main>
  );
}
