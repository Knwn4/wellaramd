import type { Metadata } from "next";
import Image from "next/image";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import type { Treatment } from "@/lib/catalog/types";
import { COMPOUNDER_NOTE } from "@/lib/compliance";
import { GoalTile, ProtocolCard } from "@/components/ProtocolGroup";
import FaqAccordion from "@/components/FaqAccordion";

/* ============================================================================
   /start — the weight & metabolic funnel (primary page + Meta ad destination)

   Design is the SAME chassis as /peptides (split hero + 1-tap goal router +
   goal-grouped protocols + safety + what's-included + FAQ), rebuilt with the
   WEIGHT lineup only. Peptides / longevity / sexual-health live on /peptides and
   are intentionally NOT shown here, so this page is a clean Meta destination:
   Meta reviews the landing page, and a weight ad must not land on a page that
   shows PT-141 or longevity compounds.

   LEAN FUNNEL (TJ, Nov 2026): the hero right panel is a 1-TAP router, not a quiz.
   Each option is a real <a> to that product's MyDose consultation link, so the
   single neutral Lead fires on click-through (Analytics.tsx). MyDose owns the
   clinical intake — this page asks NO health questions. Keep it that way.

   COMPLIANCE: weight/metabolic compounded GLP-1 lineup only. No results claims,
   no before/after, no "same as / generic / FDA-approved", compounded label +
   compounder note everywhere. No price in the hero (the floor is $149 and the
   lead is $249; a "from" number here was inaccurate, so we don't state one).

   >>> TJ: CONFIRM BEFORE THIS GOES LIVE <<<
   Prices mirror the MyDose sheet (Tirz+B12 249, Sema+B12 300, Tirz micro 249,
   Sema+B6 350, Tirz+B6 249, Tirz+Ond 189, Sema+Ond 149, Tirz+B12 micro 199).
   ========================================================================== */

export const metadata: Metadata = {
  title: "Start your visit",
  description:
    "Weight and metabolic care built for women. Reviewed by licensed US providers, compounded by a US-licensed pharmacy, and delivered discreetly to your door.",
  alternates: { canonical: "/start" },
};

/* ── Catalog pulls (DRY — booking links + prices come from the product sheet) ── */
const byId = (id: string): Treatment =>
  STATIC_CATALOG.find((t) => t.id === id) ?? STATIC_CATALOG[0];

const TIRZ_B12 = byId("tirzepatide-b12");
const SEMA_B12 = byId("semaglutide-b12");
const TIRZ_B6 = byId("tirzepatide-b6");
const SEMA_B6 = byId("semaglutide-b6");
const TIRZ_MICRO = byId("tirzepatide-microdose");
const TIRZ_B12_MICRO = byId("tirzepatide-b12-microdose");
const TIRZ_OND = byId("tirzepatide-ondansetron");
const SEMA_OND = byId("semaglutide-ondansetron");

/* ── Hero 1-tap router: each option routes straight to a product's MyDose link ── */
const GOALS: { label: string; note: string; product: Treatment; tint: string; icon: string }[] = [
  { label: "Tirzepatide", note: "Weekly GLP-1 injection", product: TIRZ_B12, tint: "linear-gradient(135deg,#F3EAE6,#E7D6CE)", icon: "M12 4l1.6 5.4L19 11l-5.4 1.6L12 18l-1.6-5.4L5 11l5.4-1.6z" },
  { label: "Semaglutide", note: "Weekly GLP-1 injection", product: SEMA_B12, tint: "linear-gradient(135deg,#F5ECDF,#E9DAC2)", icon: "M13 3L6 13h5l-1 8 8-11h-5l1-7z" },
  { label: "No-needle options", note: "Sublingual & dissolvable", product: TIRZ_MICRO, tint: "linear-gradient(135deg,#EAF0EC,#D6E4DB)", icon: "M12 3c0 0 6 5.5 6 10a6 6 0 11-12 0c0-4.5 6-10 6-10z" },
  { label: "With anti-nausea support", note: "Ondansetron ODT", product: TIRZ_OND, tint: "linear-gradient(135deg,#F0E8EC,#E2D2DB)", icon: "M12 20S4 15 4 9.5A3.5 3.5 0 0112 7a3.5 3.5 0 018 2.5C20 15 12 20 12 20z" },
];

/* ── Form-grouped protocols (groupings reflect form & preference, not claims) ── */
const GROUPS: {
  title: string;
  image: string;
  imagePos: string;
  tint: string;
  items: Treatment[];
}[] = [
  {
    title: "Weekly GLP-1",
    image: "/lifestyle/wl-walk.jpg",
    imagePos: "object-[50%_22%] lg:object-[50%_30%]",
    tint: "linear-gradient(180deg,#F3EAE6,#E7D6CE)",
    items: [TIRZ_B12, SEMA_B12, TIRZ_B6, SEMA_B6],
  },
  {
    title: "Microdosing",
    image: "/lifestyle/wl-tea.jpg",
    imagePos: "object-[50%_22%] lg:object-[50%_30%]",
    tint: "linear-gradient(180deg,#F5ECDF,#EADCC7)",
    items: [TIRZ_MICRO, TIRZ_B12_MICRO],
  },
  {
    title: "Dissolvable ODT",
    image: "/lifestyle/wl-door.jpg",
    imagePos: "object-[50%_20%] lg:object-[50%_30%]",
    tint: "linear-gradient(180deg,#F0E8EC,#E6D4DF)",
    items: [TIRZ_OND, SEMA_OND],
  },
];

const SAFETY = [
  "Reviewed by a licensed provider before anything ships",
  "Clinically guided protocols, never one size fits all",
  "Prescribed by providers licensed in your state",
  "Filled by US-licensed pharmacies",
  "Each batch tested for purity and potency",
  "Safely stored, handled, and shipped to your door",
];

const INCLUDED = [
  "An online visit with a provider licensed in your state",
  "A personalized plan, if it is medically appropriate for you",
  "Medication from a US-licensed pharmacy, shipped to your door",
  "A dosing plan and a clear how-to guide",
  "Unlimited messaging with your care team",
  "Refills and adjustments as your provider directs",
];

const FAQ = [
  {
    q: "Is this legitimate?",
    a: "Yes. WellaraMD LLC is a telehealth company, not a medical practice or a pharmacy. We connect you with independent, licensed providers and US-licensed pharmacies through our platform partner, MyDose.",
  },
  {
    q: "Is this the same as Ozempic or Wegovy?",
    a: "No. Ozempic and Wegovy are FDA-approved, brand-name semaglutide. The medications here are compounded GLP-1 therapies prepared by a US-licensed pharmacy for the individual patient, and they are not FDA approved or evaluated by the FDA. They are not a brand-name product. A licensed provider decides whether a treatment is appropriate for you.",
  },
  {
    q: "Are these medications FDA approved?",
    a: "No. The compounded medications shown here are not FDA approved and have not been evaluated by the FDA for safety, effectiveness, or quality. They are compounded by a US-licensed pharmacy for the individual patient, and a licensed provider decides whether a treatment is appropriate for you.",
  },
  {
    q: "Will I need lab work?",
    a: "Sometimes. Your provider may request labs depending on your health history and your state's requirements before deciding on a treatment.",
  },
  {
    q: "How is the medication taken?",
    a: "Depending on the plan your provider chooses, it may be a weekly injection, a sublingual, or a dissolvable tablet. You get a dosing plan and a clear how-to guide, and your care team is a message away.",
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

/* ── Soft tinted feature card (matches the protocol tiles) ── */
const FTINTS = [
  "linear-gradient(135deg,#F3EAE6,#E7D6CE)",
  "linear-gradient(135deg,#F5ECDF,#ECDFCB)",
  "linear-gradient(135deg,#F2E8EE,#E7D6E0)",
  "linear-gradient(135deg,#EAF0EC,#D8E7DE)",
  "linear-gradient(135deg,#F4E8E6,#ECD9D3)",
  "linear-gradient(135deg,#EDECF3,#E1DEEA)",
];
function Feature({ text, i }: { text: string; i: number }) {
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

export default function StartPage() {
  return (
    <main className="bg-ivory text-ink">
      {/* slim top bar */}
      <header className="w-full px-5 lg:px-10 h-20 flex items-center justify-between">
        <a href="/" aria-label="WellaraMD home" className="logo text-[1.5rem] tracking-tight hover:opacity-80 transition-opacity">
          wellara<span className="uppercase">MD</span>
        </a>
        <a href="#protocols" className="eyebrow-s hidden sm:block text-ink-2 hover:text-ink transition-colors">
          Browse treatments
        </a>
      </header>

      {/* ───────────────── Hero — full-bleed split: image + curved router panel ───────────────── */}
      <section id="start" className="relative">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] lg:min-h-[86vh]">
          {/* left — full-bleed lifestyle image, overlaid headline + compounded badge */}
          <div className="relative min-h-[58vh] lg:min-h-full">
            <Image
              src="/lifestyle/start-hero.jpg"
              alt="A woman at home, relaxed and content"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-[50%_6%]"
            />
            {/* readability scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/45" />
            <div className="absolute inset-0 p-7 lg:p-14 flex flex-col">
              <p className="eyebrow-s text-white/80">Weight · Metabolic · GLP-1</p>
              <h1 className="display text-white text-[2.6rem] sm:text-[3.2rem] lg:text-[3.9rem] leading-[1.02] mt-4 max-w-[13ch]">
                Weight care that finally listens to women.
              </h1>
              <p className="mt-5 text-white/85 text-[1.05rem] leading-relaxed max-w-[25rem]">
                Hunger isn’t a willpower problem, it’s biology. Weight and
                metabolic care built for women, reviewed by licensed US providers
                and delivered discreetly to your door.
              </p>
              {/* frosted compounded badge */}
              <div className="mt-auto">
                <div className="inline-flex items-center gap-3 rounded-[26px] bg-white/15 backdrop-blur-md ring-1 ring-white/25 px-5 py-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* form-vial.webp is the same picture as the old 648 KB hero-vial.png, at 26 KB */}
                  <img src="/products/form-vial.webp" alt="" aria-hidden className="h-12 w-auto" />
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
              <p className="eyebrow-s text-ink-2">What is your goal?</p>
              <h2 className="display text-[1.8rem] lg:text-[2.2rem] mt-3 max-w-[17ch]">
                Pick a starting point. We route you to the right visit.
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
              <p className="mt-5 text-[0.92rem] text-ink font-medium">
                Prices shown up front. Shipping included.
              </p>
              <a href="#protocols" className="mt-3 inline-block text-[0.9rem] text-ink-2 underline underline-offset-4 hover:text-ink transition-colors">
                Not sure yet? See all options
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

      {/* ───────────────── Protocols by form ───────────────── */}
      <section id="protocols" className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <p className="eyebrow-s text-ink-2 mb-4">The options</p>
              <h2 className="display text-[2rem] lg:text-[2.8rem] max-w-[15ch]">
                Every option, priced up front.
              </h2>
              <p className="mt-4 muted text-[1.02rem] max-w-xl">
                Grouped by how you prefer to take it. A licensed provider decides
                what is right for you at your visit.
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
                  <ProtocolCard key={`${grp.title}-${t.id}-${i}`} t={t} tint={grp.tint} webp />
                ))}
              </div>
            ))}
          </div>

          <p className="mt-12 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            Compounded medications shown here are not FDA approved and have not
            been evaluated by the FDA for safety, effectiveness, or quality.
            Groupings reflect form and preference, not a claim about what any
            product can or cannot do. {COMPOUNDER_NOTE}
          </p>
        </div>
      </section>

      {/* ───────────────── Access treatment the right way (safety) ───────────────── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">The right way</p>
            <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[14ch]">
              Care done the right way.
            </h2>
            <p className="mt-5 text-ink-2 leading-relaxed max-w-[26rem]">
              No gray-market vials, no guesswork. Real providers, US-licensed
              pharmacies, and testing at every step.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {SAFETY.map((item, i) => (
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
                No membership fee. Your care team is included, and your plan
                adjusts as your body changes.
              </p>
              <Cta href={TIRZ_B12.formUrl || "#protocols"} className="mt-8" label="See your options" />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {INCLUDED.map((item, i) => (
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
          <FaqAccordion items={FAQ} />
        </div>
      </section>

      {/* ───────────────── Final CTA ───────────────── */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        {/* ambient glow + giant wordmark watermark (same as /peptides) */}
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
            Weight care, done the right way.
          </h2>
          <p className="mt-5 text-ivory/70 max-w-[34rem] mx-auto leading-relaxed">
            Built for women, not a men’s clinic with a women’s tab. Pick your
            starting point and start your online visit. A licensed provider will
            review your health and decide what is right for you.
          </p>
          <Cta href="#start" className="mt-9 !bg-ivory !text-ink hover:!bg-blush" label="Check your eligibility" />
        </div>
      </section>

      {/* ───────────────── Legal footer (slim) ───────────────── */}
      <footer className="bg-ivory2 border-t border-[var(--line-soft)]">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-12 text-[0.8rem] leading-relaxed text-muted space-y-4">
          <p>
            WellaraMD LLC is a telehealth technology company, not a medical
            practice or a pharmacy. Medical services are provided by independent,
            licensed healthcare providers, and prescriptions are filled by
            US-licensed pharmacies. A licensed provider determines whether any
            treatment is medically appropriate for you, and not everyone is
            approved.
          </p>
          <p>
            Some treatments may be compounded. Compounded medications are not
            reviewed by the FDA for safety, effectiveness, or manufacturing
            quality. {COMPOUNDER_NOTE} This page is for general information and is
            not medical advice.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-ink-2">
            <a href="/" className="hover:text-ink">Home</a>
            <a href="/faq" className="hover:text-ink">FAQs</a>
            <a href="/privacy" className="hover:text-ink">Privacy Policy</a>
            <a href="/terms" className="hover:text-ink">Terms</a>
            <a href="/telehealth-consent" className="hover:text-ink">Telehealth Consent</a>
          </div>
          {/* LegitScript certification — same seal as the site footer and /peptides */}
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
    </main>
  );
}
