import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { ARTICLES, getArticle, guideImage, headingId, stripLinks } from "@/lib/articles";
import { STATIC_CATALOG } from "@/lib/catalog/static";
import { COMPOUNDED_LABEL } from "@/lib/compliance";
import { TREATMENT_PAGES } from "@/lib/treatments";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Not found" };
  const img = guideImage(article.slug);
  return {
    // Short title for search results; the full title stays the H1 and social title.
    title: article.seoTitle ?? article.title,
    description: article.description,
    alternates: { canonical: `/resources/${article.slug}` },
    openGraph: {
      type: "article",
      siteName: "WellaraMD",
      url: `${BASE}/resources/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.published ?? article.updated,
      modifiedTime: article.updated,
      images: [{ url: img.hero, width: img.width, height: img.height, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [img.hero],
    },
  };
}

/* Inline links in guide copy: "[label](/path)" for internal pages (rendered with
   next/link) or "[label](https://…)" for external sources. Plain text otherwise. */
const LINK_RE = /\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g;

function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(
      href.startsWith("/") ? (
        <Link key={at} href={href} className="text-ink underline underline-offset-2 hover:text-ink-2">
          {label}
        </Link>
      ) : (
        <a
          key={at}
          href={href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="text-ink underline underline-offset-2 hover:text-ink-2"
        >
          {label}
        </a>
      ),
    );
    last = at + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function faqJsonLd(a: NonNullable<ReturnType<typeof getArticle>>) {
  if (!a.faqs?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
    })),
  };
}

function articleJsonLd(a: NonNullable<ReturnType<typeof getArticle>>) {
  const text = [
    a.answer ?? "",
    ...a.blocks.map((b) => (b.type === "ul" ? b.items.join(" ") : b.text)),
    ...(a.faqs ?? []).map((f) => `${f.q} ${f.a}`),
  ]
    .map(stripLinks)
    .join(" ");
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: a.title,
    headline: a.title,
    url: `${BASE}/resources/${a.slug}`,
    description: a.description,
    datePublished: a.published ?? a.updated,
    dateModified: a.updated,
    inLanguage: "en-US",
    wordCount: text.split(/\s+/).length,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}/resources/${a.slug}` },
    isPartOf: { "@id": `${BASE}/#website` },
    // One entity everywhere: the Organization defined in the root layout.
    author: { "@type": "Organization", "@id": `${BASE}/#org`, name: "WellaraMD", url: BASE },
    publisher: { "@type": "Organization", "@id": `${BASE}/#org`, name: "WellaraMD", url: BASE },
    citation: a.sources.map((s) => s.url),
    image: `${BASE}${guideImage(a.slug).hero}`,
    about: { "@type": "Thing", name: a.topic },
  };
}

function breadcrumbJsonLd(a: NonNullable<ReturnType<typeof getArticle>>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE}/resources` },
      { "@type": "ListItem", position: 3, name: a.title, item: `${BASE}/resources/${a.slug}` },
    ],
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  // Parse at midday so the date never shifts a day backward in negative-offset zones.
  const updated = new Date(`${article.updated}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const img = guideImage(article.slug);

  // "On this page": every h2 in the guide, plus the questions block.
  const toc = [
    ...article.blocks.flatMap((b) => (b.type === "h2" ? [{ id: headingId(b.text), label: b.text }] : [])),
    ...(article.faqs?.length ? [{ id: "common-questions", label: "Common questions" }] : []),
  ];
  const sameTopic = ARTICLES.filter((a) => a.slug !== article.slug && a.topic === article.topic);
  const otherTopics = ARTICLES.filter((a) => a.slug !== article.slug && a.topic !== article.topic);

  const tocLinks = (
    <ul className="mt-3 space-y-2.5 border-l border-[var(--line)]">
      {toc.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            className="block -ml-px border-l border-transparent pl-4 text-[0.86rem] leading-snug text-ink-2 hover:border-ink hover:text-ink"
          >
            {t.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <main className="bg-ivory text-ink min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(article)) }} />
      {article.faqs?.length ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(article)) }} />
      ) : null}

      <header className="mx-auto max-w-[1100px] px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="logo text-[1.5rem] tracking-tight">
          wellara<span className="uppercase">MD</span>
        </Link>
        <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink">All guides</Link>
      </header>

      {/* Title block + hero photo (people only, no medication) */}
      <div className="mx-auto max-w-[1100px] px-5 lg:px-8 pt-4 lg:pt-8">
        <nav aria-label="Breadcrumb" className="text-[0.8rem] text-muted">
          <Link href="/resources" className="hover:text-ink">Guides</Link>
          <span className="mx-2">/</span>
          <Link href={`/resources#${headingId(article.topic)}`} className="hover:text-ink">{article.topic}</Link>
        </nav>
        <div className="max-w-[780px]">
          <h1 className="display text-[2.2rem] lg:text-[3.1rem] leading-[1.05] mt-4">{article.title}</h1>
          <p className="mt-5 text-[1.1rem] leading-relaxed text-ink-2">{article.dek}</p>
          <p className="mt-5 text-[0.8rem] text-muted">
            By the WellaraMD team · Updated {updated} · {article.readMins} min read ·{" "}
            <Link href="/editorial-standards" className="underline underline-offset-2 hover:text-ink">
              How we write guides
            </Link>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img.hero}
          alt={article.imageAlt}
          width={img.width}
          height={img.height}
          fetchPriority="high"
          className="mt-8 w-full h-auto aspect-[16/9] object-cover rounded-[var(--r)]"
        />
      </div>

      <div className="mx-auto max-w-[1100px] px-5 lg:px-8 pt-10 pb-16 lg:grid lg:grid-cols-[220px_minmax(0,720px)] lg:gap-16">
        {/* Contents: sticky sidebar on desktop */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-8">
            <p className="text-[0.8rem] font-medium text-ink">On this page</p>
            {tocLinks}
          </nav>
        </aside>

        <article className="min-w-0">
          {/* Contents: collapsible on phones */}
          <details className="lg:hidden mb-8 rounded-2xl border border-[var(--line)] p-4">
            <summary className="cursor-pointer text-[0.92rem] font-medium text-ink">On this page</summary>
            {tocLinks}
          </details>

          {/* Short answer first: the passage search engines and AI answers quote */}
          {article.answer && (
            <div className="rounded-2xl border border-[var(--line)] bg-ivory2 p-6">
              <p className="text-[0.8rem] font-medium text-ink">The short answer</p>
              <p className="mt-2 text-[1.04rem] leading-relaxed text-ink-2">
                <Inline text={article.answer} />
              </p>
            </div>
          )}

          <div className="mt-10 space-y-5">
            {article.blocks.map((b, i) => {
              if (b.type === "h2") {
                return (
                  <h2 key={i} id={headingId(b.text)} className="display text-[1.5rem] leading-snug pt-4 scroll-mt-8">
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "ul") {
                return (
                  <ul key={i} className="space-y-2.5 pl-1">
                    {b.items.map((item, j) => (
                      <li key={j} className="flex gap-3 text-[1.02rem] leading-relaxed text-ink-2">
                        <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-ink shrink-0" />
                        <span><Inline text={item} /></span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-[1.05rem] leading-[1.75] text-ink-2"><Inline text={b.text} /></p>
              );
            })}
          </div>

          {article.faqs?.length ? (
            <section id="common-questions" className="mt-12 scroll-mt-8">
              <h2 className="display text-[1.5rem] leading-snug">Common questions</h2>
              <div className="mt-6 divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
                {article.faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-ink text-[1.05rem] font-medium">{f.q}</h3>
                    <p className="mt-2 text-[1rem] leading-relaxed text-ink-2"><Inline text={f.a} /></p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Compliance disclaimer */}
          <div className="mt-12 rounded-2xl bg-sand border border-[var(--line-soft)] p-6 text-[0.86rem] leading-relaxed text-ink-2">
            This article is for general education and is not medical advice. A licensed
            provider decides whether any treatment is appropriate for you, and not everyone
            is approved. Some treatments may be compounded; compounded medications are not
            FDA-approved.
          </div>

          {/* Sources */}
          {article.sources.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow text-ink-2 mb-3">Sources</p>
              <ul className="space-y-1.5">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-[0.9rem] text-ink-2 underline underline-offset-2 hover:text-ink break-words"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Treatments we offer: passes each guide's link weight to the treatment
              and pricing pages (all untracked). Prices come from the catalog. */}
          <section className="mt-12" aria-labelledby="guide-treatments">
            <h2 id="guide-treatments" className="eyebrow text-ink-2 mb-4">Treatments we offer</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {TREATMENT_PAGES.map((p) => {
                const prices = p.productIds
                  .map((id) => STATIC_CATALOG.find((t) => t.id === id)?.priceMonthly)
                  .filter((n): n is number => typeof n === "number");
                const from = prices.length ? Math.min(...prices) : null;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/treatments/${p.slug}`}
                      className="group block h-full rounded-2xl border border-[var(--line-soft)] p-5 hover:bg-sand transition-colors"
                    >
                      <span className="block text-ink text-[1.05rem] group-hover:underline underline-offset-4">
                        Compounded {p.ingredient.toLowerCase()}
                      </span>
                      {from !== null && (
                        <span className="mt-1 block text-[0.9rem] text-ink-2">Plans from ${from}/mo</span>
                      )}
                      <span className="mt-3 block text-[0.75rem] text-muted">{COMPOUNDED_LABEL}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/pricing" className="mt-4 inline-block text-[0.92rem] text-ink underline underline-offset-4 hover:text-ink-2">
              See all plans and prices
            </Link>
          </section>

          {/* Soft CTA to the neutral landing page */}
          <div className="mt-12 rounded-[var(--r)] bg-ink text-ivory p-8 text-center">
            <h2 className="display text-[1.6rem] lg:text-[2rem]">Talk to a licensed provider</h2>
            <p className="mt-3 text-ivory/70 max-w-[34rem] mx-auto leading-relaxed text-[0.98rem]">
              Weight, metabolic, and longevity care for women, reviewed online by licensed,
              US-based providers.
            </p>
            <Link href="/start" className="btn !bg-ivory !text-ink hover:!bg-blush mt-7">
              Check eligibility
            </Link>
          </div>
        </article>
      </div>

      {/* Related guides: same topic first, then everything else */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-20">
        {sameTopic.length > 0 && (
          <>
            <p className="eyebrow text-ink-2 mb-5">More on {article.topic.toLowerCase()}</p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {sameTopic.map((a) => (
                <li key={a.slug}>
                  <Link href={`/resources/${a.slug}`} className="group block">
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
                    <p className="mt-3 text-[1.02rem] text-ink group-hover:underline underline-offset-4">{a.title}</p>
                    <p className="mt-1 text-[0.8rem] text-muted">{a.readMins} min read</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="eyebrow text-ink-2 mb-4">Other guides</p>
        <ul className="divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
          {otherTopics.map((a) => (
            <li key={a.slug}>
              <Link href={`/resources/${a.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                <span className="text-[1.02rem] text-ink group-hover:underline underline-offset-4">{a.title}</span>
                <span className="shrink-0 text-[0.8rem] text-muted">{a.topic}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/faq" className="group flex items-baseline justify-between gap-6 py-5">
              <span className="text-[1.02rem] text-ink group-hover:underline underline-offset-4">
                Frequently asked questions
              </span>
              <span className="shrink-0 text-[0.8rem] text-muted">FAQ</span>
            </Link>
          </li>
        </ul>
      </section>

      <Footer />
    </main>
  );
}
