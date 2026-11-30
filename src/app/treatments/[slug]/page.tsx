import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { ProtocolCard } from "@/components/ProtocolGroup";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import type { Treatment } from "@/lib/catalog/types";
import { COMPOUNDED_LABEL, COMPOUNDER_NOTE } from "@/lib/compliance";
import { ARTICLES, stripLinks } from "@/lib/articles";
import { TREATMENT_PAGES, getTreatmentPage } from "@/lib/treatments";
import { pageMetadata } from "@/lib/page-meta";
import { SITE_URL } from "@/lib/site";

/* ============================================================================
   /treatments/<slug> — organic treatment page. Same visual chassis as /start
   (tinted product stages, soft gradient feature cards, ink CTA band), but built
   for search: question-shaped sections, FAQs kept in the HTML (<details>), and
   MedicalWebPage schema. Untracked (not in tracked-paths.ts). Rules in
   src/lib/treatments.ts.
   ========================================================================== */

export function generateStaticParams() {
  return TREATMENT_PAGES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getTreatmentPage(slug);
  if (!page) return { title: "Not found" };
  return pageMetadata({ title: page.seoTitle, description: page.description, path: `/treatments/${page.slug}` });
}

const TINTS = [
  "linear-gradient(180deg,#F3EAE6,#E7D6CE)",
  "linear-gradient(180deg,#F5ECDF,#EADCC7)",
  "linear-gradient(180deg,#F0E8EC,#E6D4DF)",
];

const FTINTS = [
  "linear-gradient(135deg,#F3EAE6,#E7D6CE)",
  "linear-gradient(135deg,#F5ECDF,#ECDFCB)",
  "linear-gradient(135deg,#F2E8EE,#E7D6E0)",
  "linear-gradient(135deg,#EAF0EC,#D8E7DE)",
  "linear-gradient(135deg,#F4E8E6,#ECD9D3)",
  "linear-gradient(135deg,#EDECF3,#E1DEEA)",
];

const STEPS = [
  { title: "Complete your intake", text: "A short online health intake from home: your history, medications, and goals." },
  { title: "A licensed provider reviews it", text: "A provider licensed in your state decides whether a treatment is appropriate, by video or phone where your state requires." },
  { title: "A licensed pharmacy ships it", text: "If you're approved, a licensed US pharmacy fills your prescription and ships it to your door." },
  { title: "Ongoing care", text: "Message your care team in your patient portal about questions, side effects, and refills." },
];

const INCLUDED = [
  "An online visit with a provider licensed in your state",
  "A personalized plan, if it is medically appropriate for you",
  "Medication from a licensed US pharmacy, shipped to your door",
  "Clear instructions for how to take it",
  "Messaging with your care team",
  "Refills and adjustments as your provider directs",
];

/* "[label](/path)" links inside FAQ text. */
const LINK_RE = /\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g;
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(
      <Link key={at} href={href} className="text-ink underline underline-offset-2 hover:text-ink-2">
        {label}
      </Link>,
    );
    last = at + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Check() {
  return (
    <span className="mt-[1px] flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/75">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default async function TreatmentPageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getTreatmentPage(slug);
  if (!page) notFound();

  const products = page.productIds
    .map((id) => STATIC_CATALOG.find((t) => t.id === id))
    .filter((t): t is Treatment => Boolean(t));
  const primary = STATIC_CATALOG.find((t) => t.id === page.primaryProductId) ?? products[0];
  const bookHref = primary?.formUrl || "#options";
  const guides = page.guides
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is (typeof ARTICLES)[number] => Boolean(a));
  const url = `${SITE_URL}/treatments/${page.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#page`,
        url,
        name: page.h1,
        description: page.description,
        inLanguage: "en-US",
        dateModified: page.updated,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@type": "Thing", name: `Compounded ${page.ingredient.toLowerCase()}` },
        author: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "WellaraMD", url: SITE_URL },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "WellaraMD", url: SITE_URL },
        citation: page.sources.map((s) => s.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/treatments` },
          { "@type": "ListItem", position: 3, name: page.ingredient, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
        })),
      },
    ],
  };

  return (
    <main className="bg-ivory text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Slim header, same as the guides */}
      <header className="mx-auto max-w-[1180px] px-5 lg:px-8 h-20 flex items-center justify-between">
        {/* Same wordmark as the homepage nav (components/Nav.tsx, solid state). */}
        <Link href="/" aria-label="WellaraMD home" className="logo text-[1.9rem] leading-none lowercase tracking-tight text-ink">
          wellara<span className="uppercase text-gold">MD</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">Guides</Link>
          <Link href="/faq" className="eyebrow text-ink-2 hover:text-ink hidden sm:inline">FAQ</Link>
          <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink press !py-2.5 !px-5 text-[0.85rem]">
            Start your visit
          </a>
        </nav>
      </header>

      {/* ── Hero: copy left, product on a tinted stage right ── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 pt-4 lg:pt-8 pb-14 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[0.8rem] text-muted mb-6">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/treatments" className="hover:text-ink">Treatments</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-2">{page.ingredient}</span>
        </nav>
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          <div>
            <p className="eyebrow-s text-ink-2">{page.eyebrow}</p>
            <h1 className="display text-[2.5rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.03] mt-4 max-w-[15ch]">
              {page.h1}
            </h1>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2 max-w-[34rem]">{page.dek}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {page.chips.map((c) => (
                <li key={c} className="rounded-full border border-[var(--line)] bg-ivory2 px-4 py-2 text-[0.85rem] text-ink">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink press">
                Start your visit
              </a>
              <a href="#options" className="btn btn-outline-dark press">See the options</a>
            </div>
            <p className="mt-6 text-[0.8rem] text-muted leading-relaxed max-w-[32rem]">
              Compounded. Not FDA-approved. Prescription only, after a licensed provider&apos;s review, and not
              everyone is approved. A $20 consultation fee applies when you submit your intake.
            </p>
          </div>

          <div
            className="relative rounded-[var(--r)] overflow-hidden min-h-[380px] lg:min-h-[520px] flex items-center justify-center"
            style={{ background: "radial-gradient(120% 90% at 50% 40%, #FBF5EC 0%, #F1E4D3 55%, #E7D3BD 100%)" }}
          >
            <Image
              src={page.vial}
              alt={`${page.ingredient} vial with a prescription label`}
              width={407}
              height={820}
              priority
              className="h-[300px] lg:h-[400px] w-auto drop-shadow-[0_34px_40px_rgba(34,34,34,0.28)]"
            />
            <div className="absolute left-5 bottom-5 right-5 sm:right-auto rounded-2xl bg-white/70 backdrop-blur-md ring-1 ring-white/60 px-4 py-3">
              <p className="text-[0.68rem] uppercase tracking-[0.16em] font-mono text-ink-2">{COMPOUNDED_LABEL}</p>
              <p className="text-[0.82rem] text-ink mt-1">Filled by a licensed 503A pharmacy in the US</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Short answer ── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 pb-14 lg:pb-20">
        <div className="rounded-[var(--r)] bg-ivory2 border border-[var(--line-soft)] p-7 lg:p-10 grid lg:grid-cols-[0.42fr_1fr] gap-4 lg:gap-12">
          <h2 className="display text-[1.6rem] lg:text-[2rem] leading-tight">
            What is compounded {page.ingredient.toLowerCase()}?
          </h2>
          <p className="text-[1.05rem] leading-relaxed text-ink-2">{page.answer}</p>
        </div>
      </section>

      {/* ── Options ── */}
      <section id="options" className="border-t border-[var(--line-soft)] bg-ivory2 scroll-mt-4">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
          <p className="eyebrow-s text-ink-2 mb-4">The options</p>
          <h2 className="display text-[2rem] lg:text-[2.7rem] max-w-[18ch]">
            {page.ingredient} plans, priced up front.
          </h2>
          <p className="mt-4 text-ink-2 text-[1.02rem] max-w-xl">
            Your provider chooses the formulation and dose at your visit. Each card shows the monthly price.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((t, i) => (
              <div key={t.id} className="flex flex-col">
                <ProtocolCard t={t} tint={TINTS[i % TINTS.length]} webp />
                <p className="mt-3 px-1 text-[0.88rem] leading-relaxed text-ink-2">{page.formNotes[t.id]}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[0.8rem] text-muted leading-relaxed max-w-[52rem]">
            Compounded medications are not FDA-approved and have not been evaluated by the FDA for safety,
            effectiveness, or quality. A licensed provider decides whether any treatment is appropriate for you.{" "}
            {COMPOUNDER_NOTE}
          </p>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24">
        <p className="eyebrow-s text-ink-2 mb-4">How it works</p>
        <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[18ch]">
          How do you get {page.ingredient.toLowerCase()} online?
        </h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl p-6" style={{ background: FTINTS[i % FTINTS.length] }}>
              <span className="font-mono text-[0.78rem] text-ink-2">0{i + 1}</span>
              <h3 className="mt-3 text-[1.08rem] font-medium text-ink leading-snug">{s.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Who it's for, with a lifestyle photo (people only) ── */}
      <section className="border-t border-[var(--line-soft)] bg-sand">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <div className="relative rounded-[var(--r)] overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[480px]">
            <Image
              src={page.photo.src}
              alt={page.photo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">Is it right for you?</p>
            <h2 className="display text-[2rem] lg:text-[2.5rem] max-w-[18ch]">
              Who is {page.ingredient.toLowerCase()} prescribed for?
            </h2>
            <p className="mt-5 text-ink-2 leading-relaxed">{page.forWho.intro}</p>
            <ul className="mt-6 space-y-3">
              {page.forWho.asks.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[0.98rem] text-ink leading-snug">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.95rem] text-ink-2">Not everyone is approved, and that review is the point.</p>
          </div>
        </div>
      </section>

      {/* ── Side effects ── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <p className="eyebrow-s text-ink-2 mb-4">Safety</p>
          <h2 className="display text-[2rem] lg:text-[2.5rem] max-w-[16ch]">What side effects should you know about?</h2>
          <p className="mt-5 text-ink-2 leading-relaxed">{page.sideEffects.common}</p>
          <p className="mt-4 text-ink-2 leading-relaxed">
            Our guide to{" "}
            <Link href="/resources/glp1-nausea" className="text-ink underline underline-offset-2">nausea on a GLP-1</Link>{" "}
            covers everyday steps that may help.
          </p>
        </div>
        <div className="rounded-[var(--r)] border border-[var(--line)] p-7 lg:p-9 bg-ivory2">
          <h3 className="text-[1.1rem] font-medium text-ink">Get care right away for symptoms like these</h3>
          <ul className="mt-5 space-y-3">
            {page.sideEffects.serious.map((s) => (
              <li key={s} className="flex items-start gap-3 text-[0.95rem] text-ink-2 leading-snug">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-2" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.85rem] text-muted leading-relaxed">
            Source: MedlinePlus. Contact your care team or seek emergency care. For an emergency, call 911.
          </p>
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="border-t border-[var(--line-soft)] bg-ivory2">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="eyebrow-s text-ink-2 mb-4">What you get</p>
            <h2 className="display text-[2rem] lg:text-[2.6rem] max-w-[14ch]">What&apos;s included with your plan?</h2>
            <p className="mt-5 text-ink-2 leading-relaxed max-w-[26rem]">
              No membership fee and no insurance paperwork. You see the price before you pay, and you can cancel anytime.
            </p>
            <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink press mt-8 inline-block">
              Start your visit
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {INCLUDED.map((item, i) => (
              <div key={item} className="flex items-start gap-3.5 rounded-2xl p-4 lg:p-5" style={{ background: FTINTS[(i + 2) % FTINTS.length] }}>
                <Check />
                <span className="text-[0.96rem] text-ink leading-snug pt-1">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQs (answers stay in the HTML) ── */}
      <section className="mx-auto max-w-[860px] px-5 lg:px-8 py-16 lg:py-24">
        <p className="eyebrow-s text-ink-2 mb-4 text-center">Questions</p>
        <h2 className="display text-[2rem] lg:text-[2.4rem] text-center">Common questions about {page.ingredient.toLowerCase()}</h2>
        <div className="mt-10 divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
          {page.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-ink text-[1.05rem] font-medium leading-snug">{f.q}</h3>
                <span aria-hidden className="mt-0.5 shrink-0 text-[1.35rem] leading-none text-ink-2 transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[0.98rem] leading-relaxed text-ink-2">
                <Inline text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Learn more ── */}
      {guides.length > 0 && (
        <section className="border-t border-[var(--line-soft)]">
          <div className="mx-auto max-w-[1180px] px-5 lg:px-8 py-16 lg:py-20">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[1.8rem] lg:text-[2.2rem]">Learn more</h2>
              <Link href="/resources" className="text-[0.9rem] text-ink-2 underline underline-offset-4 hover:text-ink">All guides</Link>
            </div>
            {/* Text cards, not the guides' photos: TJ doesn't want the same pictures repeated across pages. */}
            <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {guides.map((a, i) => (
                <li key={a.slug}>
                  <Link
                    href={`/resources/${a.slug}`}
                    className="group flex h-full flex-col rounded-2xl p-6 transition-shadow hover:shadow-[0_18px_36px_-24px_rgba(20,20,20,0.45)]"
                    style={{ background: FTINTS[(i + 1) % FTINTS.length] }}
                  >
                    <p className="text-[0.75rem] uppercase tracking-[0.14em] font-mono text-ink-2">{a.topic}</p>
                    <h3 className="mt-3 text-[1.08rem] font-medium leading-snug text-ink group-hover:underline underline-offset-4">{a.title}</h3>
                    <p className="mt-auto pt-6 text-[0.82rem] text-ink-2">{a.readMins} min read →</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Final CTA band (matches /start) ── */}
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
          <h2 className="display text-[2.2rem] lg:text-[3rem] max-w-[18ch] mx-auto">Start with an online visit.</h2>
          <p className="mt-5 text-ivory/70 max-w-[34rem] mx-auto leading-relaxed">
            A licensed provider reviews your health and decides what is right for you. You&apos;re charged for
            treatment only if you&apos;re approved.
          </p>
          <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn press mt-9 inline-block !bg-ivory !text-ink hover:!bg-blush">
            Start your visit
          </a>
        </div>
      </section>

      {/* ── Sources + disclaimer ── */}
      <section className="mx-auto max-w-[1180px] px-5 lg:px-8 py-12 text-[0.82rem] leading-relaxed text-muted space-y-4">
        <div>
          <p className="text-ink-2 font-medium">Sources</p>
          <ul className="mt-2 space-y-1">
            {page.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p>
          WellaraMD LLC is a telehealth company, not a medical practice or a pharmacy. Care is provided by licensed
          providers with NVP Medical Group or MDSide, PLLC through the MyDose platform. This page is general
          information, not medical advice. Results vary, and not everyone is approved. Updated{" "}
          {new Date(`${page.updated}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}.
        </p>
      </section>

      <Footer />
    </main>
  );
}
