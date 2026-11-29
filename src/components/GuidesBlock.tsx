import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

/* ============================================================================
   Homepage guides block — links the /resources guides from the homepage so
   search engines can find and weight them (they were reachable only through the
   sitemap). The guide pages themselves stay untracked (not in tracked-paths.ts).
   Copy comes straight from lib/articles.ts, which is already compliance-reviewed.
   ========================================================================== */

// The process guide leads: it is the page Google already ranks. The rest of the
// guides follow as a compact link list, so every guide gets a homepage link.
const ORDER = [
  "how-online-weight-care-works",
  "how-to-choose-an-online-weight-clinic",
  "weight-and-longevity-care-cost",
];

export default function GuidesBlock() {
  const guides = ORDER.map((slug) => ARTICLES.find((a) => a.slug === slug)).filter(
    (a): a is (typeof ARTICLES)[number] => Boolean(a),
  );
  const more = ARTICLES.filter((a) => !ORDER.includes(a.slug));

  return (
    <section id="guides" className="bg-ivory pt-14 lg:pt-24 pb-14 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <span className="eyebrow text-ink-2">Guides</span>
            <h2 className="display text-ink text-[2.4rem] lg:text-[3.4rem] leading-[1.03] mt-3 max-w-2xl">
              Clear answers before your first visit.
            </h2>
            <p className="mt-4 text-ink-2 text-[1rem] leading-relaxed max-w-[38rem]">
              Short guides on how online care works, what it costs, and what a provider
              looks at before prescribing. Information, not medical advice.
            </p>
          </div>
          <Link
            href="/resources"
            className="text-[0.92rem] font-medium text-ink underline underline-offset-4 hover:text-ink-2"
          >
            All guides
          </Link>
        </div>

        <ul className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {guides.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/resources/${a.slug}`}
                className="press group flex flex-col h-full rounded-[var(--r)] bg-ivory2 border border-[var(--line-soft)] p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-32px_rgba(20,20,20,0.4)]"
              >
                <span className="eyebrow text-muted">
                  {a.pillar} · {a.readMins} min read
                </span>
                <h3 className="display text-[1.45rem] leading-snug mt-3">{a.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{a.dek}</p>
                <span className="mt-auto pt-5 text-[0.85rem] font-medium text-ink group-hover:underline">
                  Read guide →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {more.length > 0 && (
          <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="text-[0.85rem] text-muted">More guides:</span>
            {more.map((a) => (
              <Link
                key={a.slug}
                href={`/resources/${a.slug}`}
                className="text-[0.92rem] text-ink underline underline-offset-4 hover:text-ink-2"
              >
                {a.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
