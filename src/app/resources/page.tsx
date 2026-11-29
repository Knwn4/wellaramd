import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { ARTICLES, TOPICS, guideImage, headingId, type Topic } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

/* ============================================================================
   /resources — the guides hub (Hers-style: topic chips, a featured guide, then
   image cards grouped by topic). Untracked (not in tracked-paths.ts).
   Guide images are people only, no medication (see public/guides).
   ========================================================================== */

export const metadata: Metadata = {
  title: "Weight and Metabolic Health Guides for Women",
  description:
    "Plain-English guides on women's weight and metabolic care: how online care works, choosing a provider, GLP-1 medications, costs, and safety. Sourced from the FDA and NIH. Not medical advice.",
  alternates: { canonical: "/resources" },
};

const FEATURED = "how-online-weight-care-works";

const TOPIC_BLURB: Record<Topic, string> = {
  "Getting started": "How online care works, how to choose a provider, and what it costs.",
  "GLP-1 medications": "What GLP-1 medications are, how semaglutide and tirzepatide differ, and handling side effects.",
  "Trust and safety": "How to check a telehealth service, and the pharmacy behind it, before you share anything.",
};

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/resources#page`,
      url: `${SITE_URL}/resources`,
      name: "WellaraMD guides",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: ARTICLES.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/resources/${a.slug}`,
          name: a.title,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/resources` },
      ],
    },
  ],
};

export default function ResourcesPage() {
  const featured = ARTICLES.find((a) => a.slug === FEATURED) ?? ARTICLES[0];
  const fImg = guideImage(featured.slug);

  return (
    <main className="bg-ivory text-ink min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />

      <header className="mx-auto max-w-[1100px] px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="logo text-[1.5rem] tracking-tight">
          wellara<span className="align-super text-[0.62em] ml-[1px]">MD</span>
        </Link>
        <Link href="/faq" className="eyebrow text-ink-2 hover:text-ink">FAQ</Link>
      </header>

      {/* Intro + topic chips */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pt-8 lg:pt-14 pb-10">
        <p className="eyebrow text-ink-2 mb-4">Guides</p>
        <h1 className="display text-[2.4rem] lg:text-[3.4rem] leading-[1.03] max-w-[18ch]">
          Clear answers on weight and metabolic care.
        </h1>
        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-2 max-w-[42rem]">
          Guides written plainly and sourced from the FDA and NIH. This is information, not
          medical advice. A licensed provider decides what is appropriate for you.{" "}
          <Link href="/editorial-standards" className="text-ink underline underline-offset-2">How we write guides</Link>.
        </p>
        <nav aria-label="Guide topics" className="mt-8 flex flex-wrap gap-2.5">
          {TOPICS.map((t) => (
            <a
              key={t}
              href={`#${headingId(t)}`}
              className="rounded-full border border-[var(--line)] bg-ivory2 px-4 py-2 text-[0.88rem] text-ink hover:bg-ink hover:text-ivory transition-colors"
            >
              {t}
            </a>
          ))}
        </nav>
      </section>

      {/* Featured guide */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-14 lg:pb-20">
        <Link href={`/resources/${featured.slug}`} className="group grid lg:grid-cols-[1.35fr_1fr] gap-6 lg:gap-10 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fImg.hero}
            alt={featured.imageAlt}
            width={fImg.width}
            height={fImg.height}
            fetchPriority="high"
            className="w-full h-auto aspect-[16/9] object-cover rounded-[var(--r)]"
          />
          <div>
            <p className="text-[0.8rem] text-muted">Start here · {featured.readMins} min read</p>
            <h2 className="display text-[1.9rem] lg:text-[2.4rem] leading-[1.08] mt-3 group-hover:underline underline-offset-4">
              {featured.title}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-2">{featured.dek}</p>
            <span className="mt-5 inline-block text-[0.9rem] font-medium text-ink">Read guide →</span>
          </div>
        </Link>
      </section>

      {/* Guides by topic */}
      {TOPICS.map((topic) => {
        const guides = ARTICLES.filter((a) => a.topic === topic && a.slug !== featured.slug);
        if (!guides.length) return null;
        return (
          <section
            key={topic}
            id={headingId(topic)}
            className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-16 lg:pb-20 scroll-mt-6"
          >
            <div className="border-t border-[var(--line)] pt-8 mb-8">
              <h2 className="display text-[1.8rem] lg:text-[2.2rem] leading-tight">{topic}</h2>
              <p className="mt-2 text-[0.98rem] text-ink-2 max-w-[40rem]">{TOPIC_BLURB[topic]}</p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((a) => (
                <li key={a.slug}>
                  <Link href={`/resources/${a.slug}`} className="group flex flex-col h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={guideImage(a.slug).card}
                      alt={a.imageAlt}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto aspect-[16/9] object-cover rounded-2xl"
                    />
                    <p className="mt-4 text-[0.8rem] text-muted">{a.readMins} min read</p>
                    <h3 className="display text-[1.3rem] leading-snug mt-1.5 group-hover:underline underline-offset-4">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-ink-2">{a.dek}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {/* Closing links */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-20 lg:pb-28">
        <div className="rounded-[var(--r)] bg-ivory2 border border-[var(--line-soft)] p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="display text-[1.6rem] lg:text-[1.9rem] leading-tight">Have a specific question?</h2>
            <p className="mt-2 text-[0.98rem] text-ink-2">
              Our FAQ covers providers, prescriptions, pharmacies, pricing, and privacy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/faq" className="btn btn-ink">Read the FAQ</Link>
            <Link href="/about" className="btn btn-outline-dark">About WellaraMD</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
