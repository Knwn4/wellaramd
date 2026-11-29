import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

/* ============================================================================
   /about — who WellaraMD is, in the facilitator framing LegitScript certified:
   a telehealth company, not a medical practice or a pharmacy. Answers the
   "is WellaraMD legit?" question for people and for AI answers. Untracked
   (not in tracked-paths.ts). Facts here must match /faq and the footer.
   ========================================================================== */

export const metadata: Metadata = {
  title: "About Us",
  description:
    "WellaraMD LLC is a LegitScript-certified telehealth company for women's weight, metabolic, and longevity care. Who provides your care, who fills your prescription, and how to reach us.",
  alternates: { canonical: "/about" },
};

const LEGITSCRIPT_VERIFY = "https://www.legitscript.com/websites/?checker_keywords=wellaramd.com";

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#page`,
      url: `${SITE_URL}/about`,
      name: "About WellaraMD",
      mainEntity: { "@id": `${SITE_URL}/#org` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
      ],
    },
  ],
};

const H2 = "display text-[1.5rem] leading-snug pt-6";
const P = "text-[1.05rem] leading-[1.75] text-ink-2";
const A = "text-ink underline underline-offset-2 hover:text-ink-2";

export default function AboutPage() {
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
        <p className="eyebrow text-ink-2">About</p>
        <h1 className="display text-[2.4rem] lg:text-[3.1rem] leading-[1.04]">About WellaraMD</h1>
        <p className="text-[1.12rem] leading-relaxed text-ink-2">
          WellaraMD LLC is a telehealth company focused on weight, metabolic, and longevity
          care for women. We make it simple to start care online with licensed, US-based
          providers, and we are careful about how we do it.
        </p>

        <h2 className={H2}>What we are, and what we aren&rsquo;t</h2>
        <p className={P}>
          WellaraMD is not a medical practice or a pharmacy. We don&rsquo;t diagnose,
          prescribe, compound, or dispense medication. We connect you with independent,
          licensed providers and a licensed pharmacy through our platform partner, MyDose.
        </p>

        <h2 className={H2}>Who provides your care</h2>
        <p className={P}>
          Providers are licensed physicians, nurse practitioners, and physician assistants
          with NVP Medical Group or MDSide, PLLC, the medical practices that deliver care
          through MyDose. Each provider holds an active license in the state where you are
          located and makes all medical decisions independently. Not everyone is approved,
          and WellaraMD does not influence whether a prescription is issued.
        </p>

        <h2 className={H2}>Who fills your prescription</h2>
        <p className={P}>
          Prescriptions are filled and shipped by The Pharmacy Hub LLC (Miami, FL), a
          licensed 503A compounding pharmacy and a LegitScript-certified pharmacy. The
          treatments we currently offer are compounded. Compounded medications are not
          FDA-approved, and the FDA does not review them for safety, effectiveness, or
          quality. Here is{" "}
          <Link href="/resources/503a-vs-503b-pharmacy" className={A}>what a 503A pharmacy is</Link>.
        </p>

        <h2 className={H2}>What we offer</h2>
        <p className={P}>
          Weight and metabolic care, including compounded GLP-1 protocols, and longevity
          care. Every treatment is prescription-only and available only where a licensed
          provider finds it appropriate. Availability depends on your state and the
          treatment. See{" "}
          <Link href="/resources/how-online-weight-care-works" className={A}>how online care works</Link>{" "}
          and{" "}
          <Link href="/resources/weight-and-longevity-care-cost" className={A}>what it costs</Link>.
        </p>

        <h2 className={H2}>Certified, and easy to verify</h2>
        <p className={P}>
          WellaraMD is LegitScript certified.{" "}
          <a href={LEGITSCRIPT_VERIFY} target="_blank" rel="noopener noreferrer" className={A}>
            Verify our certification
          </a>{" "}
          on LegitScript&rsquo;s site, or read{" "}
          <Link href="/resources/legitscript-certification" className={A}>what LegitScript certification means</Link>.
        </p>

        <h2 className={H2}>How we write about health</h2>
        <p className={P}>
          Our guides are educational, sourced, and never promise results. Read our{" "}
          <Link href="/editorial-standards" className={A}>editorial standards</Link>.
        </p>

        <h2 className={H2}>Contact</h2>
        <ul className="space-y-1.5 text-[1.02rem] leading-relaxed text-ink-2">
          <li>WellaraMD LLC, 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA 92807</li>
          <li>
            Phone: <a href="tel:+18666675276" className={A}>(866) 667-5276</a> (toll-free),
            Monday to Friday, 9am to 5pm Pacific
          </li>
          <li>
            Email: <a href="mailto:support@wellaramd.com" className={A}>support@wellaramd.com</a>
          </li>
        </ul>
        <p className="text-[0.9rem] leading-relaxed text-ink-2 pt-2">
          WellaraMD is not for emergencies. If you have a medical emergency, call 911 or go
          to the nearest emergency room.
        </p>
      </article>

      <Footer />
    </main>
  );
}
