import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { ARTICLES, guideImage, headingId } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Weight Care FAQ: Pricing, Safety and Privacy",
  description:
    "Answers about how WellaraMD works, providers and prescriptions, medications and safety, pharmacies, shipping, pricing, and privacy.",
  path: "/faq",
});

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
  ],
};

/* `plain` is the text version of an answer written as JSX, used for the FAQPage
   structured data so every question on the page is in the markup, word for word. */
type QA = { q: string; a: React.ReactNode; plain?: string };
type Group = { title: string; items: QA[] };

const GROUPS: Group[] = [
  {
    title: "About WellaraMD",
    items: [
      {
        q: "What is WellaraMD?",
        a: "WellaraMD LLC is a telehealth company focused on weight, metabolic, and longevity care. We connect patients with independent, licensed healthcare providers and US-licensed pharmacies through our platform partner, MyDose. WellaraMD is not a medical practice or a pharmacy, and does not itself diagnose, treat, or dispense medication.",
      },
      {
        q: "How does it work?",
        plain:
          "Complete an online intake about your health history, symptoms, and current medications. A provider licensed in your state reviews it and, where required by state law, meets with you by video or phone. Your provider decides whether a treatment is medically appropriate, and not everyone is approved. If a prescription is issued, a licensed pharmacy fills it and ships it to you. You can message your care team, report side effects, and request follow-ups through your patient portal.",
        a: (
          <ol className="list-decimal pl-5 space-y-1.5 marker:text-ink-2/50">
            <li><strong>Complete an online intake.</strong> Create an account and answer questions about your health history, symptoms, and current medications.</li>
            <li><strong>Provider review.</strong> A provider licensed in your state reviews your intake and, where required by state law, meets with you by video or phone.</li>
            <li><strong>Treatment decision.</strong> Your provider decides whether a treatment is medically appropriate. Not everyone is approved.</li>
            <li><strong>Pharmacy fulfillment.</strong> If a prescription is issued, a licensed pharmacy fills it and ships it to you.</li>
            <li><strong>Ongoing care.</strong> You can message your care team, report side effects, and request follow-ups through your patient portal.</li>
          </ol>
        ),
      },
      {
        q: "Is WellaraMD legit?",
        a: "Yes. WellaraMD LLC is a telehealth company for women's weight, metabolic, and longevity care, and it has been LegitScript certified since November 2026. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake, and prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy that is also LegitScript certified. You can verify our certification on LegitScript's website.",
      },
      {
        q: "Who is WellaraMD for?",
        a: "Adults 18 and older who are located in a state where our services are available at the time of their visit.",
      },
    ],
  },
  {
    title: "Providers and prescriptions",
    items: [
      { q: "Who are the providers?", a: "Providers are licensed physicians, nurse practitioners, and physician assistants with NVP Medical Group or MDSide, PLLC, the medical practices that deliver care through our platform partner, MyDose Health. Each provider holds an active license in the state where you are located and makes all medical decisions independently. WellaraMD does not influence whether a prescription is issued." },
      { q: "Is a prescription guaranteed?", a: "No. A prescription is issued only if a licensed provider determines a treatment is medically appropriate for you after reviewing your health information. If you are not approved, you are not charged for medication." },
      { q: "Do I need a video visit?", a: "It depends on your state and the treatment. Some states and medications require a live video or phone consultation. Others allow your provider to review your intake asynchronously. Your provider will follow the requirements of your state." },
      { q: "How do you verify my identity?", a: "We verify your identity and location before your evaluation, which may include a photo ID and other information required by your provider or state law." },
      { q: "Can I talk to my provider after I start treatment?", a: "Yes. You can message your care team through your patient portal to ask questions, report side effects, or request a dose adjustment." },
      { q: "Do you accept insurance?", a: "No. WellaraMD services are self-pay. You may be able to use an HSA or FSA card, depending on your plan." },
    ],
  },
  {
    title: "Medications and safety",
    items: [
      { q: "Are these medications FDA-approved?", a: "The treatments currently offered through WellaraMD are compounded medications, prepared by a licensed 503A compounding pharmacy, The Pharmacy Hub LLC. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. FDA-approved alternatives may be available; talk with your provider about which option is right for you." },
      { q: "What is a compounded GLP-1 protocol?", a: "It is a weight-management plan supervised by a licensed provider, using a GLP-1 medication prepared for you by a licensed 503A compounding pharmacy. It is prescribed only when your provider determines it is appropriate for you. Compounded medications are not FDA-approved." },
      { q: "What results can I expect?", a: "Individual results vary. Outcomes depend on adherence to your treatment plan, lifestyle factors, and individual biological response. No specific outcome is guaranteed. Your provider will talk with you about realistic goals, risks, and side effects before you begin." },
      { q: "What are the side effects?", a: "Every medication has possible side effects. Your provider will review them with you, and the pharmacy includes medication information with your order. Contact your care team right away if you have side effects, and call 911 for any severe reaction." },
      { q: "Can I stop or change my medication?", a: "Talk with your provider before stopping or changing any medication, so they can advise you on doing it safely." },
    ],
  },
  {
    title: "Pharmacies, shipping, and availability",
    items: [
      { q: "Which pharmacies fill my prescription?", a: "Prescriptions are filled and shipped by The Pharmacy Hub LLC (Miami, FL), a licensed 503A compounding pharmacy and a LegitScript-certified pharmacy. WellaraMD does not compound or dispense medications." },
      { q: "How long does delivery take?", a: "Most orders ship within a few business days after your prescription is approved and arrive in discreet packaging. Some medications ship cold and must be refrigerated on arrival." },
      { q: "Which states do you serve?", a: "Availability depends on your state and the treatment, because providers and the pharmacy must be licensed where you are. You must be physically located in a state we serve at the time of your evaluation, and your shipping address must be in a state we serve." },
      { q: "Do you ship internationally?", a: "No. We ship only to addresses in the United States, within the states where our providers and pharmacies are licensed." },
    ],
  },
  {
    title: "Pricing, billing, and refunds",
    items: [
      { q: "What does the price include?", a: "Listed monthly prices cover your medication, standard shipping, and messaging with your care team. A separate consultation fee is charged when you submit your intake for provider review. Your final price is confirmed before you pay. There are no membership fees." },
      { q: "When am I charged?", a: "Your consultation fee is charged at checkout. The cost of your treatment is placed as a temporary hold on your card and is charged only if your provider approves treatment. If you are not approved, the hold is released and you are not charged for medication. Consultation fees are non-refundable once the consultation is completed." },
      { q: "Is this a subscription?", a: "Yes. Monthly plans renew automatically each month until you cancel. Multi-month plans, such as a 3-month plan, ship your medication one month at a time over the length of the plan. Each shipment requires an active prescription, and your provider may check in before refills." },
      { q: "How do I cancel?", a: "You can cancel at any time through your patient portal or by contacting support@wellaramd.com or (866) 667-5276. Cancel at least 48 hours before your next renewal to avoid being charged for the next shipment. Cancellation stops future renewals; the current billing period is not prorated or refunded." },
      { q: "What is your refund policy?", a: "If your provider does not approve a prescription, you are not charged for medication. Because prescription medications cannot be returned once dispensed, orders are generally non-refundable after the pharmacy has filled them. If your order arrives damaged or incorrect, contact us within 14 days of delivery and we will work with the pharmacy to make it right." },
    ],
  },
  {
    title: "Privacy, emergencies, and contact",
    items: [
      {
        q: "Is my information private?",
        plain:
          "Yes. Your health information is protected under HIPAA and applicable state law. We never sell your personal or health information. See our Privacy Policy for details.",
        a: (
          <>Yes. Your health information is protected under HIPAA and applicable state law. We never sell your personal or health information. See our{" "}
            <a href="/privacy" className="text-ink underline underline-offset-2">Privacy Policy</a> for details.</>
        ),
      },
      { q: "What if I have a medical emergency?", a: "WellaraMD is not for emergencies. If you have a medical emergency, call 911 or go to the nearest emergency room. If you are in crisis, call or text 988." },
      {
        q: "How do I contact you?",
        plain:
          "Email support@wellaramd.com, call (866) 667-5276 (toll-free), Monday to Friday, 9am to 5pm Pacific Time, or write to WellaraMD LLC, 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA 92807.",
        a: (
          <ul className="list-disc pl-5 space-y-1 marker:text-ink-2/50">
            <li>Email: support@wellaramd.com</li>
            <li>Phone: (866) 667-5276 (toll-free), Monday to Friday, 9am to 5pm Pacific Time</li>
            <li>Mail: WellaraMD LLC, 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA 92807</li>
          </ul>
        ),
      },
    ],
  },
];

// Generated from GROUPS so the structured data always matches what the page shows.
const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) => g.items).map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: typeof it.a === "string" ? it.a : (it.plain ?? "") },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />

      <main className="bg-ivory text-ink min-h-screen">
        <header className="mx-auto max-w-[1100px] px-5 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="logo text-[1.5rem] tracking-tight">
            wellara<span className="uppercase">MD</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/resources" className="eyebrow text-ink-2 hover:text-ink">Guides</Link>
            <Link href="/about" className="eyebrow text-ink-2 hover:text-ink">About</Link>
          </nav>
        </header>

        {/* Intro + topic chips */}
        <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pt-6 lg:pt-12 pb-10">
          <p className="eyebrow text-ink-2">Help</p>
          <h1 className="display text-[2.6rem] lg:text-[3.6rem] leading-[1.04] mt-3">
            Frequently asked questions
          </h1>
          <p className="text-ink-2 text-[1.05rem] leading-relaxed mt-5 max-w-[44rem]">
            How care works, providers and prescriptions, medications and safety, pharmacies, pricing,
            and privacy. For medical questions, message your care team through your patient portal.
          </p>
          <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-2.5">
            {GROUPS.map((g) => (
              <a
                key={g.title}
                href={`#${headingId(g.title)}`}
                className="rounded-full border border-[var(--line)] bg-ivory2 px-4 py-2 text-[0.88rem] text-ink hover:bg-ink hover:text-ivory transition-colors"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-16 lg:pb-20 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          {/* Questions by topic. Answers sit in <details>, so they stay in the HTML
              for search engines and AI answers even while collapsed. */}
          <div className="space-y-14">
            {GROUPS.map((g) => (
              <section key={g.title} id={headingId(g.title)} className="scroll-mt-6">
                <h2 className="display text-[1.6rem] lg:text-[1.9rem] leading-tight">{g.title}</h2>
                <div className="mt-5 divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]">
                  {g.items.map((it) => (
                    <details key={it.q} className="group">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                        <h3 className="text-ink text-[1.05rem] font-medium leading-snug">{it.q}</h3>
                        <span
                          aria-hidden
                          className="mt-0.5 shrink-0 text-[1.35rem] leading-none text-ink-2 transition-transform duration-300 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <div className="pb-6 pr-10 text-[0.98rem] leading-relaxed text-ink-2 space-y-2">
                        {typeof it.a === "string" ? <p>{it.a}</p> : it.a}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contact card, sticky on desktop */}
          <aside className="mt-14 lg:mt-0">
            <div className="lg:sticky lg:top-8 overflow-hidden rounded-[var(--r)] border border-[var(--line-soft)] bg-ivory2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/faq/help.webp"
                alt="A smiling woman in a cream sweater sitting by a window"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[4/3] object-cover object-[50%_25%]"
              />
              <div className="p-6">
                <h2 className="display text-[1.5rem] leading-tight">Still have questions?</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                  Our support team is here Monday to Friday, 9am to 5pm Pacific. For medical
                  questions, message your care team through your patient portal.
                </p>
                <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                  <li>
                    <a href="mailto:support@wellaramd.com" className="text-ink underline underline-offset-2 hover:text-ink-2">
                      support@wellaramd.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+18666675276" className="text-ink underline underline-offset-2 hover:text-ink-2">
                      (866) 667-5276
                    </a>{" "}
                    <span className="text-muted">toll-free</span>
                  </li>
                </ul>
                <Link href="/resources" className="btn btn-outline-dark mt-6 w-full justify-center">
                  Browse our guides
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Go deeper: every guide, with its photo (internal links for search) */}
        <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-16 lg:pb-20">
          <div className="border-t border-[var(--line)] pt-8 mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[1.8rem] lg:text-[2.2rem] leading-tight">Go deeper</h2>
            <Link href="/about" className="text-[0.92rem] text-ink underline underline-offset-4 hover:text-ink-2">
              About WellaraMD
            </Link>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ARTICLES.map((a) => (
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
                  <p className="mt-3 text-[0.95rem] leading-snug text-ink group-hover:underline underline-offset-4">
                    {a.title}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-[1100px] px-5 lg:px-8 pb-20 lg:pb-28">
          <div className="rounded-2xl border border-[var(--line)] bg-ivoryCard/60 p-6">
            <h2 className="text-ink text-[1.05rem] font-medium">Important information</h2>
            <div className="text-ink-2 text-[0.9rem] leading-relaxed mt-3 space-y-3">
              <p>MyDose.ai is a software platform for licensed healthcare providers. It does not diagnose, prescribe, or dispense medication. All prescriptions are issued by independently licensed US physicians based on individual patient evaluation. All medications are dispensed by licensed US pharmacies.</p>
              <p>Compounded medications are prepared by a licensed US 503A compounding pharmacy. The specific compounded formulation has not undergone separate FDA approval. FDA-approved alternatives may be available; patients should discuss options with their prescribing physician.</p>
              <p>Individual results vary. Outcomes depend on adherence to your treatment plan, lifestyle factors, and individual biological response. No specific outcome is guaranteed. All medications carry potential risks and side effects; review your informed consent and discuss any concerns with your physician.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
