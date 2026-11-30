import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import type { Treatment } from "@/lib/catalog/types";
import { COMPOUNDED_LABEL, COMPOUNDER_NOTE } from "@/lib/compliance";
import { TREATMENT_PAGES } from "@/lib/treatments";
import { pageMetadata } from "@/lib/page-meta";
import { SITE_URL } from "@/lib/site";

/* ============================================================================
   /pricing — what WellaraMD costs. Prices come straight from the catalog (the
   MyDose fixed prices), so this page can't drift from what patients are
   charged. Lists only the plans that have organic treatment pages (weight and
   metabolic). Facts match /start's FAQ and the cost guide: $20 consultation fee
   at intake (non-refundable), treatment held and charged only if approved, no
   membership fee, renews until cancelled. No Offer/Product schema.
   Untracked (not in tracked-paths.ts).
   ========================================================================== */

const UPDATED = "2026-11-30";

type Row = { t: Treatment; ingredient: string; slug: string; form: string };

function rows(): Row[] {
  const out: Row[] = [];
  for (const page of TREATMENT_PAGES) {
    for (const id of page.productIds) {
      const t = STATIC_CATALOG.find((x) => x.id === id);
      if (!t || t.priceMonthly === null) continue;
      const form = /odt|ondansetron/i.test(t.name) ? "Dissolvable tablet" : "Weekly injection";
      out.push({ t, ingredient: page.ingredient, slug: page.slug, form });
    }
  }
  return out;
}

function range() {
  const prices = rows().map((r) => r.t.priceMonthly as number);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function generateMetadata(): Metadata {
  const { min, max } = range();
  return pageMetadata({
    title: "Pricing for Online Weight Care",
    description: `WellaraMD pricing: compounded GLP-1 plans listed from $${min} to $${max} a month, a $20 consultation fee, no membership fee, charged only if approved.`,
    path: "/pricing",
  });
}

const STEPS = [
  {
    title: "You submit your intake",
    text: "A $20 consultation fee is charged so a licensed provider can review your health. The treatment price is placed as a temporary hold on your card, not a charge.",
  },
  {
    title: "A licensed provider reviews it",
    text: "If a treatment is approved, you're charged the monthly price. If not, the hold is released and you aren't charged for medication. The consultation fee isn't refundable.",
  },
  {
    title: "Your plan renews monthly",
    text: "Plans renew until you cancel. Cancel at least 48 hours before your next renewal, in your patient portal or by contacting support.",
  },
];

const INCLUDED = [
  "Medication from a licensed US pharmacy, if approved",
  "Shipping to your door",
  "Messaging with your care team",
  "Follow-ups as your provider directs",
];

const FAQS = [
  {
    q: "How much does WellaraMD cost?",
    a: "", // filled in at render time from the catalog price range
  },
  {
    q: "Is there a membership fee?",
    a: "No. You pay the monthly price of your plan, plus the $20 consultation fee when you submit your intake. There is no membership fee on top.",
  },
  {
    q: "Is the consultation fee refundable?",
    a: "No. The $20 consultation fee covers the provider's review and is not refundable once the consultation is completed. If you're not approved, you are not charged for medication.",
  },
  {
    q: "Do you accept insurance?",
    a: "No. WellaraMD is self-pay. You may be able to use an HSA or FSA card, depending on your plan.",
  },
  {
    q: "Why do plan prices differ?",
    a: "Prices depend on the medication, the formulation, and your dose. A licensed provider decides which plan, if any, is appropriate for you, and your price is confirmed before you pay.",
  },
  {
    q: "Does the price change if my dose changes?",
    a: "It can. If your provider changes your dose, your monthly price may change too. Your price is always confirmed before you pay.",
  },
  {
    q: "How do I cancel?",
    a: "Monthly plans renew until you cancel. Cancel at least 48 hours before your next renewal, through your patient portal or by contacting support at support@wellaramd.com.",
  },
];

export default function PricingPage() {
  const list = rows();
  const { min, max } = range();
  const answer = `Compounded GLP-1 plans are currently listed at $${min} to $${max} a month, depending on the medication and formulation, and the price can change if your dose changes. A $20 consultation fee is charged when you submit your intake. You're charged for treatment only if a licensed provider approves it, and there is no membership fee.`;
  const faqs = FAQS.map((f) => (f.a ? f : { ...f, a: answer }));
  const updated = new Date(`${UPDATED}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/pricing#page`,
        url: `${SITE_URL}/pricing`,
        name: "WellaraMD pricing",
        dateModified: UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className="bg-ivory text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="mx-auto max-w-[1180px] px-5 lg:px-8 h-20 flex items-center justify-between">
        {/* Same wordmark as the homepage nav (components/Nav.tsx, solid state). */}
        <Link href="/" aria-label="WellaraMD home" className="logo text-[1.9rem] leading-none lowercase tracking-tight text-ink">
          wellara<span className="uppercase text-gold">MD</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/treatments" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">Treatments</Link>
          <Link href="/faq" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">FAQ</Link>
        </nav>
      </header>

      {/* Hero + short answer */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 pt-4 lg:pt-8 pb-12 lg:pb-16">
        <nav aria-label="Breadcrumb" className="text-[0.8rem] text-muted mb-6">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-2">Pricing</span>
        </nav>
        <p className="eyebrow-s text-ink-2">Pricing</p>
        <h1 className="display text-[2.5rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.03] mt-4 max-w-[17ch]">
          What WellaraMD costs, before you start
        </h1>
        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2 max-w-[40rem]">
          Self-pay, priced up front, with no membership fee. Here is every plan&apos;s monthly price, the consultation
          fee, and exactly when you&apos;re charged.
        </p>
        <div className="mt-10 rounded-[var(--r)] bg-ivory2 border border-[var(--line-soft)] p-7 lg:p-10 grid lg:grid-cols-[0.42fr_1fr] gap-4 lg:gap-12">
          <h2 className="display text-[1.6rem] lg:text-[2rem] leading-tight">How much does WellaraMD cost?</h2>
          <p className="text-[1.05rem] leading-relaxed text-ink-2">{answer}</p>
        </div>
      </section>

      {/* Price table */}
      <section className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-20">
          <p className="eyebrow-s text-ink-2 mb-4">Monthly prices</p>
          <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[18ch]">Every plan, one table.</h2>
          <div className="mt-8 overflow-x-auto rounded-[var(--r)] border border-[var(--line-soft)] bg-ivory">
            <table className="w-full min-w-[560px] text-left text-[0.98rem]">
              <thead className="text-[0.75rem] uppercase tracking-[0.12em] text-ink-2">
                <tr className="border-b border-[var(--line-soft)]">
                  <th scope="col" className="px-5 lg:px-7 py-4 font-medium">Plan</th>
                  <th scope="col" className="px-5 lg:px-7 py-4 font-medium">How it&apos;s taken</th>
                  <th scope="col" className="px-5 lg:px-7 py-4 font-medium">Monthly price</th>
                  <th scope="col" className="px-5 lg:px-7 py-4 font-medium"><span className="sr-only">Details</span></th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.t.id} className="border-b border-[var(--line-soft)] last:border-0">
                    <td className="px-5 lg:px-7 py-4">
                      <span className="text-ink font-medium">{r.t.name}</span>
                      <span className="block text-[0.62rem] uppercase tracking-wide text-ink-2/75 mt-1">{COMPOUNDED_LABEL}</span>
                    </td>
                    <td className="px-5 lg:px-7 py-4 text-ink-2">{r.form}</td>
                    <td className="px-5 lg:px-7 py-4 text-ink font-medium">${r.t.priceMonthly}<span className="text-muted font-normal text-[0.8rem]"> / mo</span></td>
                    <td className="px-5 lg:px-7 py-4 text-right">
                      <Link href={`/treatments/${r.slug}`} className="text-[0.9rem] text-ink underline underline-offset-4 hover:text-ink-2">
                        About {r.ingredient.toLowerCase()}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            Prices current as of {updated}. Your price can change if your dose changes, and it is always confirmed
            before you pay. Compounded medications are not FDA-approved
            and have not been evaluated by the FDA for safety, effectiveness, or quality. A licensed provider decides
            whether any treatment is appropriate for you, and not everyone is approved. {COMPOUNDER_NOTE}
          </p>
        </div>
      </section>

      {/* When you're charged */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
        <p className="eyebrow-s text-ink-2 mb-4">When you pay</p>
        <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[18ch]">When are you charged?</h2>
        <ol className="mt-10 grid md:grid-cols-3 gap-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl p-6"
              style={{ background: ["linear-gradient(135deg,#F3EAE6,#E7D6CE)", "linear-gradient(135deg,#F5ECDF,#ECDFCB)", "linear-gradient(135deg,#EAF0EC,#D8E7DE)"][i] }}
            >
              <span className="font-mono text-[0.78rem] text-ink-2">0{i + 1}</span>
              <h3 className="mt-3 text-[1.08rem] font-medium text-ink leading-snug">{s.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Included + insurance */}
      <section className="border-t border-[var(--line-soft)] bg-sand">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">What&apos;s included</p>
            <h2 className="display text-[1.9rem] lg:text-[2.3rem] max-w-[16ch]">What does the monthly price include?</h2>
            <ul className="mt-6 space-y-3">
              {INCLUDED.map((it) => (
                <li key={it} className="flex items-start gap-3 text-[0.98rem] text-ink leading-snug">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.95rem] text-ink-2">The provider&apos;s review is covered by the consultation fee.</p>
          </div>
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">Insurance</p>
            <h2 className="display text-[1.9rem] lg:text-[2.3rem] max-w-[16ch]">Can you use insurance, an HSA, or an FSA?</h2>
            <p className="mt-6 text-ink-2 leading-relaxed">
              WellaraMD is self-pay and doesn&apos;t bill insurance. You may be able to use an HSA or FSA card, depending on
              your plan. Our guide to{" "}
              <Link href="/resources/weight-and-longevity-care-cost" className="text-ink underline underline-offset-2">
                what weight care costs without insurance
              </Link>{" "}
              covers HSA and FSA rules and the questions to ask any service before you pay.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-[860px] px-5 lg:px-8 py-16 lg:py-24">
        <p className="eyebrow-s text-ink-2 mb-4 text-center">Questions</p>
        <h2 className="display text-[2rem] lg:text-[2.4rem] text-center">Common questions about pricing</h2>
        <div className="mt-10 divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-ink text-[1.05rem] font-medium leading-snug">{f.q}</h3>
                <span aria-hidden className="mt-0.5 shrink-0 text-[1.35rem] leading-none text-ink-2 transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-10 text-[0.98rem] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA band (matches /start and the treatment pages) */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
          <span
            className="logo absolute inset-x-0 top-1/2 -translate-y-1/2 block text-center lowercase leading-none"
            style={{ fontSize: "clamp(7rem, 23vw, 22rem)", color: "rgba(255,254,248,0.05)" }}
          >
            wellara
          </span>
        </div>
        <div className="relative z-10 mx-auto max-w-[1180px] px-5 lg:px-8 py-20 lg:py-24 text-center">
          <h2 className="display text-[2.2rem] lg:text-[3rem] max-w-[18ch] mx-auto">See the treatments.</h2>
          <p className="mt-5 text-ivory/70 max-w-[34rem] mx-auto leading-relaxed">
            Read about each option before you start. A licensed provider decides what, if anything, is right for you.
          </p>
          <Link href="/treatments" className="btn press mt-9 inline-block !bg-ivory !text-ink hover:!bg-blush">
            View treatments
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-12 text-[0.82rem] leading-relaxed text-muted">
        <p>
          WellaraMD LLC is a telehealth company, not a medical practice or a pharmacy. Care is provided by licensed
          providers with NVP Medical Group or MDSide, PLLC through the MyDose platform. Results vary, and not everyone is
          approved. Updated {updated}.
        </p>
      </section>

      <Footer />
    </main>
  );
}
