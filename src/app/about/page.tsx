import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/page-meta";

/* ============================================================================
   /about — who WellaraMD is, in the facilitator framing LegitScript certified:
   a telehealth company, not a medical practice or a pharmacy. Answers the
   "is WellaraMD legit?" question for people and for AI answers (FAQPage).
   Untracked (not in tracked-paths.ts). Every fact here must match /faq and the
   footer. Photo is people only, no medication (public/about).
   ========================================================================== */

const TITLE = "About WellaraMD";
const DESCRIPTION =
  "WellaraMD is a LegitScript-certified telehealth company for women's weight, metabolic, and longevity care. Who provides your care, and how it works.";
const HERO = { src: "/about/hero.webp", width: 1200, height: 1500, alt: "Three women of different ages laughing together on a sunny walk" };
const LEGITSCRIPT_VERIFY = "https://www.legitscript.com/websites/?checker_keywords=wellaramd.com";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: DESCRIPTION,
  path: "/about",
  image: { url: HERO.src, width: HERO.width, height: HERO.height, alt: HERO.alt },
});

/* The chain of care, in order. WellaraMD's own role is explained underneath. */
const FLOW = [
  {
    who: "You",
    what: "Complete a short online intake from home about your health history, medications, and goals.",
  },
  {
    who: "A licensed provider",
    what: "Physicians, nurse practitioners, and physician assistants with NVP Medical Group or MDSide, PLLC review it and decide whether treatment is appropriate.",
  },
  {
    who: "A licensed pharmacy",
    what: "The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy, fills approved prescriptions.",
  },
  {
    who: "Your door",
    what: "Treatment ships in discreet packaging, and your care team stays a message away in your patient portal.",
  },
];

const COMMITMENTS = [
  {
    title: "A provider decides",
    body: "A licensed provider reviews every intake. Not everyone is approved, and WellaraMD does not influence whether a prescription is issued.",
  },
  {
    title: "Compounded, said plainly",
    body: "The treatments we currently offer are compounded. Compounded medications are not FDA-approved, and we say so wherever we show one.",
  },
  {
    title: "The price before you pay",
    body: "Monthly prices are listed up front, the consultation fee is explained, and there is no membership fee.",
  },
  {
    title: "No promises we can't keep",
    body: "We never promise results or timelines. Results vary, and your provider talks through realistic goals, risks, and side effects with you.",
  },
  {
    title: "Your information, protected",
    body: "Your health information is protected under HIPAA and state law, and we never sell your personal or health information.",
  },
  {
    title: "People you can reach",
    body: "Message your care team through your patient portal, or reach our support team by phone or email.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is WellaraMD legit?",
    a: "Yes. WellaraMD LLC is a telehealth company for women's weight, metabolic, and longevity care, and it has been LegitScript certified since November 2026. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake, and prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy that is also LegitScript certified. You can verify our certification on LegitScript's website.",
  },
  {
    q: "How can I check WellaraMD myself?",
    a: "Look up wellaramd.com on LegitScript's certification checker, and check any provider's license with your state's licensing board. Make sure you're on wellaramd.com, spelled W-E-L-L-A-R-A. WellaraMD is not affiliated with companies that have similar names.",
  },
  {
    q: "Is WellaraMD a medical practice or a pharmacy?",
    a: "Neither. WellaraMD is a telehealth company. Independent, licensed providers make all medical decisions, and a licensed pharmacy fills prescriptions, through our platform partner, MyDose.",
  },
  {
    q: "Where is WellaraMD located?",
    a: "WellaraMD LLC's mailing address is 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA 92807. Care is delivered online, so there is no clinic to visit.",
  },
  {
    q: "Does WellaraMD accept insurance?",
    a: "No. WellaraMD is self-pay. You may be able to use an HSA or FSA card, depending on your plan.",
  },
  {
    q: "How do I contact WellaraMD?",
    a: "Email support@wellaramd.com or call (866) 667-5276, Monday to Friday, 9am to 5pm Pacific. WellaraMD is not for emergencies: call 911 or go to the nearest emergency room.",
  },
];

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#page`,
      url: `${SITE_URL}/about`,
      name: TITLE,
      description: DESCRIPTION,
      image: `${SITE_URL}${HERO.src}`,
      mainEntity: { "@id": `${SITE_URL}/#org` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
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

const A = "text-ink underline underline-offset-2 hover:text-ink-2";

export default function AboutPage() {
  return (
    <main className="bg-ivory text-ink min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />

      <header className="mx-auto max-w-[1100px] px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="logo text-[1.5rem] tracking-tight">
          wellara<span className="uppercase">MD</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink">Guides</Link>
          <Link href="/faq" className="eyebrow text-ink-2 hover:text-ink">FAQ</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pt-6 lg:pt-12 pb-16 lg:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
        <div>
          <p className="eyebrow text-ink-2">About</p>
          <h1 className="display text-[2.6rem] lg:text-[3.6rem] leading-[1.02] mt-3">{TITLE}</h1>
          <p className="mt-5 text-[1.25rem] lg:text-[1.4rem] leading-snug text-ink">
            Weight and metabolic care for women, built to be simple and clear about who does what.
          </p>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-2 max-w-[34rem]">
            WellaraMD LLC is a telehealth company. We make it easy to start care online with
            licensed, US-based providers, and we tell you plainly who reviews your health, who
            fills your prescription, and what it costs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/start" className="btn btn-ink">Start your visit</Link>
            <Link href="/resources" className="btn btn-outline-dark">Read our guides</Link>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO.src}
          alt={HERO.alt}
          width={HERO.width}
          height={HERO.height}
          fetchPriority="high"
          className="w-full h-auto aspect-[4/5] object-cover rounded-[var(--r)]"
        />
      </section>

      {/* Why */}
      <section className="bg-ivory2 border-y border-[var(--line-soft)]">
        <div className="mx-auto max-w-[820px] px-5 lg:px-8 py-16 lg:py-24 text-center">
          <h2 className="display text-[2rem] lg:text-[2.8rem] leading-[1.05]">Why we built WellaraMD</h2>
          <p className="mt-6 text-[1.1rem] lg:text-[1.2rem] leading-relaxed text-ink-2">
            Starting weight and metabolic care shouldn&rsquo;t mean a long wait for an
            appointment, prices you only learn at the end, or guessing who is behind a website.
            We built WellaraMD so women can start online, see the price before they pay, and
            know exactly who is responsible for each part of their care.
          </p>
        </div>
      </section>

      {/* How the pieces fit */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 py-16 lg:py-24">
        <h2 className="display text-[2rem] lg:text-[2.8rem] leading-[1.05] max-w-[20ch]">How the pieces fit together</h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {FLOW.map((s, i) => (
            <li key={s.who} className="relative border-t-2 border-ink pt-5">
              <span className="display text-[2.4rem] leading-none text-ink/25">{i + 1}</span>
              <h3 className="display text-[1.35rem] leading-tight mt-2">{s.who}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-2">{s.what}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-[var(--r)] bg-ink text-ivory p-7 lg:p-9 grid lg:grid-cols-[auto_1fr] gap-4 lg:gap-10 items-start">
          <p className="display text-[1.5rem] lg:text-[1.7rem] leading-tight">Where WellaraMD fits</p>
          <p className="text-[1rem] leading-relaxed text-ivory/80">
            We bring these pieces together on our platform partner, MyDose, and support you
            along the way. WellaraMD is not a medical practice or a pharmacy. We don&rsquo;t
            diagnose, prescribe, compound, or dispense medication, and providers make every
            medical decision independently.
          </p>
        </div>
      </section>

      {/* Commitments */}
      <section className="border-t border-[var(--line-soft)]">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-8 py-16 lg:py-24">
          <h2 className="display text-[2rem] lg:text-[2.8rem] leading-[1.05]">What we stand by</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {COMMITMENTS.map((c) => (
              <div key={c.title} className="border-t border-[var(--line)] pt-5">
                <h3 className="display text-[1.3rem] leading-tight">{c.title}</h3>
                <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-2">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification */}
      <section className="bg-ivory2 border-y border-[var(--line-soft)]">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-8 py-14 lg:py-20 grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
          <a href={LEGITSCRIPT_VERIFY} target="_blank" rel="noopener noreferrer" title="Verify LegitScript Approval for www.wellaramd.com" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://static.legitscript.com/seals/52535287.png"
              alt="LegitScript Certified. Verify approval for www.wellaramd.com"
              width={110}
              height={119}
              loading="lazy"
            />
          </a>
          <div>
            <h2 className="display text-[1.8rem] lg:text-[2.2rem] leading-tight">LegitScript certified</h2>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-2 max-w-[44rem]">
              LegitScript is an independent company that reviews online pharmacies and telehealth
              providers against standards for licensing, legal compliance, and safe prescribing.
              WellaraMD is certified, and so is the pharmacy that fills our prescriptions.{" "}
              <a href={LEGITSCRIPT_VERIFY} target="_blank" rel="noopener noreferrer" className={A}>Verify our certification</a>{" "}
              or read{" "}
              <Link href="/resources/legitscript-certification" className={A}>what LegitScript certification means</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Questions about WellaraMD */}
      <section className="mx-auto max-w-[820px] px-5 lg:px-8 py-16 lg:py-24">
        <h2 className="display text-[2rem] lg:text-[2.6rem] leading-[1.05]">Common questions about WellaraMD</h2>
        <div className="mt-8 divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
          {FAQS.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="text-ink text-[1.1rem] font-medium">{f.q}</h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink-2">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.98rem] text-ink-2">
          More answers about providers, pricing, and privacy are in our{" "}
          <Link href="/faq" className={A}>FAQ</Link>, and how we write about health is in our{" "}
          <Link href="/editorial-standards" className={A}>editorial standards</Link>.
        </p>
      </section>

      {/* Closing call to action */}
      <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-20 lg:pb-28">
        <div className="rounded-[var(--r)] bg-ink text-ivory px-7 py-12 lg:px-14 lg:py-16 text-center">
          <h2 className="display text-[2rem] lg:text-[2.8rem] leading-[1.05]">Start when you&rsquo;re ready.</h2>
          <p className="mt-4 text-ivory/75 max-w-[36rem] mx-auto leading-relaxed">
            A short online intake, reviewed by a licensed provider. You are only charged for
            treatment if you are approved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/start" className="btn !bg-ivory !text-ink hover:!bg-blush">Start your visit</Link>
            <Link href="/resources/how-online-weight-care-works" className="btn border border-ivory/50 text-ivory hover:bg-ivory/10">How it works</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
