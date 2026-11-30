import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import { COMPOUNDED_LABEL, COMPOUNDER_NOTE } from "@/lib/compliance";
import { TREATMENT_PAGES, TREATMENTS_HUB_PHOTO } from "@/lib/treatments";
import { pageMetadata } from "@/lib/page-meta";
import { SITE_URL } from "@/lib/site";

/* ============================================================================
   /treatments — hub for the organic treatment pages (weight and metabolic only;
   longevity products stay on the noindexed /peptides by TJ's call, Nov 30 2026).
   Same chassis as the treatment pages. Untracked (not in tracked-paths.ts).
   ========================================================================== */

export const metadata: Metadata = pageMetadata({
  title: "Weight and Metabolic Treatments for Women",
  description:
    "Compounded semaglutide and tirzepatide, prescribed online after a licensed provider's review. See each option and its price. Not FDA-approved.",
  path: "/treatments",
});

const TINTS = [
  "radial-gradient(120% 90% at 50% 40%, #FBF5EC 0%, #F1E4D3 55%, #E7D3BD 100%)",
  "radial-gradient(120% 90% at 50% 40%, #F8F1F3 0%, #EEDFE4 55%, #E2CDD5 100%)",
];

export default function TreatmentsHub() {
  const cards = TREATMENT_PAGES.map((p) => {
    const prices = p.productIds
      .map((id) => STATIC_CATALOG.find((t) => t.id === id)?.priceMonthly)
      .filter((n): n is number => typeof n === "number");
    return { page: p, from: prices.length ? Math.min(...prices) : null, count: p.productIds.length };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/treatments#page`,
        url: `${SITE_URL}/treatments`,
        name: "WellaraMD treatments",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: TREATMENT_PAGES.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/treatments/${p.slug}`,
            name: p.h1,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/treatments` },
        ],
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
          <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">Guides</Link>
          <Link href="/faq" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">FAQ</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 pt-4 lg:pt-8 pb-14 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[0.8rem] text-muted mb-6">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-2">Treatments</span>
        </nav>
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-center">
          <div>
            <p className="eyebrow-s text-ink-2">Weight · Metabolic</p>
            <h1 className="display text-[2.5rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.03] mt-4 max-w-[14ch]">
              Weight and metabolic treatments, prescribed online
            </h1>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2 max-w-[32rem]">
              Every treatment starts with an online visit. A provider licensed in your state reviews your health and
              decides what, if anything, is appropriate. A licensed US pharmacy fills approved prescriptions and ships
              them to your door.
            </p>
            <p className="mt-6 text-[0.8rem] text-muted leading-relaxed max-w-[30rem]">
              Compounded. Not FDA-approved. Prescription only, and not everyone is approved. A $20 consultation fee
              applies when you submit your intake.
            </p>
          </div>
          <div className="relative rounded-[var(--r)] overflow-hidden aspect-[16/10]">
            <Image
              src={TREATMENTS_HUB_PHOTO.src}
              alt={TREATMENTS_HUB_PHOTO.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Treatment cards */}
      <section className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
          <p className="eyebrow-s text-ink-2 mb-4">The treatments</p>
          <h2 className="display text-[2rem] lg:text-[2.7rem] max-w-[18ch]">Choose a treatment to learn more.</h2>
          <ul className="mt-10 grid md:grid-cols-2 gap-6">
            {cards.map(({ page, from, count }, i) => (
              <li key={page.slug}>
                <Link
                  href={`/treatments/${page.slug}`}
                  className="press group flex h-full flex-col sm:flex-row items-stretch overflow-hidden rounded-[var(--r)] border border-[var(--line-soft)] bg-ivory transition-shadow hover:shadow-[0_28px_56px_-32px_rgba(20,20,20,0.4)]"
                >
                  <div className="relative flex items-center justify-center sm:w-[42%] min-h-[240px]" style={{ background: TINTS[i % TINTS.length] }}>
                    <Image
                      src={page.vial}
                      alt={`${page.ingredient} vial with a prescription label`}
                      width={407}
                      height={820}
                      className="h-[180px] w-auto drop-shadow-[0_24px_28px_rgba(34,34,34,0.25)] transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <p className="eyebrow-s text-ink-2">{page.eyebrow}</p>
                    <h3 className="display text-[1.7rem] lg:text-[2rem] leading-tight mt-2">{page.ingredient}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{page.chips.slice(0, 2).join(" · ")}</p>
                    <p className="mt-auto pt-6 text-[0.95rem] text-ink">
                      {count} options{from !== null ? <> · plans from <span className="font-medium">${from}</span>/mo</> : null}
                    </p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-wide text-ink-2/75">{COMPOUNDED_LABEL}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink">
                      See {page.ingredient.toLowerCase()} options <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            Compounded medications are not FDA-approved and have not been evaluated by the FDA for safety,
            effectiveness, or quality. A licensed provider decides whether any treatment is appropriate for you.{" "}
            {COMPOUNDER_NOTE}
          </p>
        </div>
      </section>

      {/* Not sure which */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
        <div className="rounded-[var(--r)] bg-ivory2 border border-[var(--line-soft)] p-7 lg:p-10 grid lg:grid-cols-[0.42fr_1fr] gap-4 lg:gap-12 items-start">
          <h2 className="display text-[1.6rem] lg:text-[2rem] leading-tight">Not sure which one fits?</h2>
          <div>
            <p className="text-[1.05rem] leading-relaxed text-ink-2">
              You don&apos;t have to choose before your visit. Semaglutide acts on GLP-1, and tirzepatide acts on GLP-1 and
              GIP. Your provider recommends what fits your health history, and not everyone is approved.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/resources/tirzepatide-vs-semaglutide" className="btn btn-ink press">Compare the two</Link>
              <Link href="/resources/how-online-weight-care-works" className="btn btn-outline-dark press">How online care works</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 pb-12 text-[0.82rem] leading-relaxed text-muted">
        <p>
          WellaraMD LLC is a telehealth company, not a medical practice or a pharmacy. Care is provided by licensed
          providers with NVP Medical Group or MDSide, PLLC through the MyDose platform. This page is general information,
          not medical advice. Results vary, and not everyone is approved.
        </p>
      </section>

      <Footer />
    </main>
  );
}
