import Link from "next/link";
import Reveal from "./Reveal";
import { ARTICLES } from "@/lib/articles";

/* ============================================================================
   Homepage guides block — links the /resources guides from the homepage so
   search engines can find and weight them (they were reachable only through the
   sitemap). The guide pages themselves stay untracked (not in tracked-paths.ts).
   Copy comes straight from lib/articles.ts, which is already compliance-reviewed.
   Styled to match the site: soft brand-tint cards, Reveal stagger, sans labels.
   ========================================================================== */

// The process guide leads: it is the page Google already ranks. The rest of the
// guides follow as a compact link list, so every guide gets a homepage link.
const ORDER = [
  "how-online-weight-care-works",
  "how-to-choose-an-online-weight-clinic",
  "weight-and-longevity-care-cost",
];

// Soft brand tints — same family as the value-prop and protocol cards.
const TINTS = [
  "linear-gradient(180deg,#F2E8EE,#E7D6E0)", // rose
  "linear-gradient(180deg,#EDF2EA,#DDE8D5)", // sage
  "linear-gradient(180deg,#F5ECDF,#ECDFCB)", // peach
];

export default function GuidesBlock() {
  const guides = ORDER.map((slug) => ARTICLES.find((a) => a.slug === slug)).filter(
    (a): a is (typeof ARTICLES)[number] => Boolean(a),
  );
  const more = ARTICLES.filter((a) => !ORDER.includes(a.slug));

  return (
    <section id="guides" className="bg-ivory pt-14 lg:pt-24 pb-14 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <span className="eyebrow-s text-ink-2">Guides</span>
            <h2 className="display text-ink text-[2.4rem] lg:text-[3.4rem] leading-[1.03] mt-3 max-w-2xl">
              Clear answers before your first visit.
            </h2>
            <p className="muted text-[1.05rem] mt-5 max-w-[38rem] leading-relaxed">
              Short guides on how online care works, what it costs, and what a provider
              looks at before prescribing. Information, not medical advice.
            </p>
          </div>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 eyebrow-s text-ink hover:opacity-70 transition-opacity shrink-0"
          >
            All guides <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
          {guides.map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <Link
                href={`/resources/${a.slug}`}
                className="press group flex flex-col h-full rounded-[var(--r)] p-7 transition-transform duration-500 hover:-translate-y-1"
                style={{ background: TINTS[i % TINTS.length] }}
              >
                <span className="eyebrow-s text-ink-2/70">
                  {a.pillar} · {a.readMins} min read
                </span>
                <h3 className="display text-ink text-[1.5rem] leading-snug mt-3.5">
                  {a.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{a.dek}</p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-ink">
                  Read guide
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {more.length > 0 && (
          <Reveal delay={120} className="mt-10 lg:mt-14">
            <p className="eyebrow-s text-ink-2/70 mb-1">More guides</p>
            <ul className="grid sm:grid-cols-2 gap-x-12 lg:gap-x-16">
              {more.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/resources/${a.slug}`}
                    className="group flex items-center justify-between gap-6 border-b border-[var(--line-soft)] py-4 text-ink hover:text-ink-2 transition-colors"
                  >
                    <span className="text-[0.98rem] leading-snug">{a.title}</span>
                    <span
                      aria-hidden
                      className="text-ink-2/60 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
