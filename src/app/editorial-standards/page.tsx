import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/page-meta";

/* ============================================================================
   /editorial-standards — how WellaraMD guides are written, sourced, kept
   current and corrected. Linked from every guide's byline. The rules here are
   the public version of .agents/product-marketing.md; keep them in sync.
   No named medical reviewer until a real, licensed clinician agrees in writing.
   Untracked (not in tracked-paths.ts).
   ========================================================================== */

export const metadata: Metadata = pageMetadata({
  title: "Editorial Standards",
  description:
    "How WellaraMD writes its health guides: how they're sourced, the claims we never make, how compounded medications are disclosed, and how to report an error.",
  path: "/editorial-standards",
});

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Editorial standards", item: `${SITE_URL}/editorial-standards` },
  ],
};

const H2 = "display text-[1.5rem] leading-snug pt-6";
const P = "text-[1.05rem] leading-[1.75] text-ink-2";
const A = "text-ink underline underline-offset-2 hover:text-ink-2";
const LI = "flex gap-3 text-[1.02rem] leading-relaxed text-ink-2";
const DOT = <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-ink shrink-0" />;

export default function EditorialStandardsPage() {
  return (
    <main className="bg-ivory text-ink min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />

      <header className="mx-auto max-w-[760px] px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="logo text-[1.5rem] tracking-tight">
          wellara<span className="align-super text-[0.62em] ml-[1px]">MD</span>
        </Link>
        <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink">Guides</Link>
      </header>

      <article className="mx-auto max-w-[720px] px-5 lg:px-8 pt-6 lg:pt-10 pb-20 space-y-5">
        <p className="eyebrow text-ink-2">Our standards</p>
        <h1 className="display text-[2.4rem] lg:text-[3.1rem] leading-[1.04]">Editorial standards</h1>
        <p className="text-[1.12rem] leading-relaxed text-ink-2">
          Our guides exist to help you understand your options before you talk to a
          provider. Here is how we write them, and the rules every guide follows.
        </p>

        <h2 className={H2}>Who writes our guides</h2>
        <p className={P}>
          Guides are written and reviewed by the WellaraMD team against the standards on
          this page. They are educational and are not medical advice. A licensed provider
          decides whether any treatment is right for you, and not everyone is approved.
        </p>

        <h2 className={H2}>How we source information</h2>
        <p className={P}>
          We rely on primary sources: the US Food and Drug Administration, the National
          Institutes of Health, peer-reviewed research, and, for programs like LegitScript,
          the organization&rsquo;s own published materials. Every guide lists its sources at
          the end.
        </p>

        <h2 className={H2}>What we never do</h2>
        <ul className="space-y-2.5 pl-1">
          <li className={LI}>{DOT}<span>Promise results, timelines, or amounts of weight lost.</span></li>
          <li className={LI}>{DOT}<span>Call a compounded medication FDA-approved, generic, or the same as a brand-name drug.</span></li>
          <li className={LI}>{DOT}<span>Show before and after photos.</span></li>
          <li className={LI}>{DOT}<span>Invent a clinician&rsquo;s name or credentials.</span></li>
          <li className={LI}>{DOT}<span>Recommend a treatment to you. That decision belongs to a licensed provider.</span></li>
        </ul>

        <h2 className={H2}>How we disclose compounded medications</h2>
        <p className={P}>
          The treatments currently offered through WellaraMD are compounded. Whenever a
          guide or page discusses a compounded medication, it says that compounded
          medications are not FDA-approved. Read more about{" "}
          <Link href="/resources/503a-vs-503b-pharmacy" className={A}>how compounding is regulated</Link>.
        </p>

        <h2 className={H2}>How we keep guides current</h2>
        <p className={P}>
          Each guide shows the date it was last updated. We review guides when FDA guidance,
          the law, or our services change, and we change that date only when the content
          changes in a meaningful way.
        </p>

        <h2 className={H2}>Corrections</h2>
        <p className={P}>
          If you see something wrong, email{" "}
          <a href="mailto:support@wellaramd.com" className={A}>support@wellaramd.com</a> with
          the page and what needs fixing. We will review it and correct anything that is
          wrong.
        </p>

        <h2 className={H2}>Our own services</h2>
        <p className={P}>
          Guides mention WellaraMD&rsquo;s own services where they are relevant, and say so
          plainly. You can read{" "}
          <Link href="/about" className={A}>who we are</Link> and{" "}
          <Link href="/resources" className={A}>all of our guides</Link>.
        </p>
      </article>

      <Footer />
    </main>
  );
}
