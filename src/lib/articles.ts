/**
 * WellaraMD resources (SEO guides).
 *
 * Editorial + compliance rules for anything added here (full version in
 * .agents/product-marketing.md and the public /editorial-standards page):
 *  - WellaraMD does NOT market or sell hormone therapy (HRT, testosterone,
 *    estrogen, enclomiphene). Keep guides on weight, metabolic, longevity,
 *    and general women's-health education only. No hormone-treatment content.
 *  - No outcome claims, timeframes or pounds lost. No cure / guarantee /
 *    before-after claims, no "struggling with…" framing.
 *  - Never "same as", "generic", "FDA-approved" (about our products),
 *    "clinically proven" or "FDA-registered". Brand drug names only inside a
 *    compliant "is it the same as…? No." answer.
 *  - Educational, not medical advice. Every guide renders the standard
 *    disclaimer + "a licensed provider decides" automatically (see the guide
 *    page), so body copy stays informational.
 *  - Compounded medications are "not FDA-approved"; say so wherever relevant.
 *  - No fabricated "medically reviewed by Dr. X" byline. We have no named
 *    reviewer yet. Byline is the WellaraMD team.
 *  - Cite primary sources (FDA, NIH/NIDDK, LegitScript for its own program).
 *  - Guide paths are NOT on the analytics tracked-path allowlist, so no ad
 *    pixel runs on them. Keep it that way.
 *
 * Format:
 *  - `answer`: 40 to 60 words that answer the title question on their own. It
 *    renders first, and is the passage search engines and AI answers quote.
 *  - `faqs`: rendered as "Common questions" with FAQPage structured data.
 *  - Links inside text: "[label](/path)" or "[label](https://…)".
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  dek: string;
  description: string;
  pillar: "Weight" | "Metabolic" | "Longevity" | "Guides";
  updated: string; // ISO date of the last meaningful content change
  readMins: number;
  answer?: string;
  blocks: Block[];
  faqs?: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

/** "[label](href)" -> "label", for structured data and word counts. */
export function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]*\)/g, "$1");
}

const LEGITSCRIPT_VERIFY = "https://www.legitscript.com/websites/?checker_keywords=wellaramd.com";

export const ARTICLES: Article[] = [
  {
    slug: "glp1-for-weight-what-to-know",
    title: "GLP-1 medications for weight: what they are and how they work",
    dek: "Semaglutide and tirzepatide come up in every conversation about weight now. Here is what the medications actually are, how they work, and what a provider weighs before prescribing one.",
    description:
      "A plain-English explainer on GLP-1 medications like semaglutide and tirzepatide: how they work for weight, who a licensed provider evaluates, FDA-approved vs. compounded, and realistic expectations.",
    pillar: "Weight",
    updated: "2026-10-27",
    readMins: 5,
    blocks: [
      {
        type: "p",
        text: "GLP-1 medications have changed how clinicians approach weight, but the names get thrown around without much explanation. Here is a straightforward look at what they are and how a licensed provider decides whether one is appropriate.",
      },
      { type: "h2", text: "What GLP-1 medications are" },
      {
        type: "p",
        text: "GLP-1 stands for glucagon-like peptide-1, a natural signal your gut releases after you eat. Medications in this class mimic that signal. Semaglutide acts on the GLP-1 pathway; tirzepatide acts on GLP-1 and a second pathway called GIP. Both are prescription medications, given as a weekly injection or, in some protocols, other forms.",
      },
      { type: "h2", text: "How they work" },
      {
        type: "ul",
        items: [
          "They slow how quickly the stomach empties, so you feel full longer after a meal.",
          "They reduce appetite and the constant background of food cues for many people.",
          "They support steadier blood-sugar and insulin response, which is why some were first developed for type 2 diabetes.",
        ],
      },
      { type: "h2", text: "FDA-approved vs. compounded" },
      {
        type: "p",
        text: "Some GLP-1 products are FDA-approved brand medications. Others are compounded preparations made by a licensed US 503A compounding pharmacy. A compounded formulation has not undergone separate FDA approval. A provider will tell you which is which, and FDA-approved options may be available.",
      },
      { type: "h2", text: "What a provider weighs before prescribing" },
      {
        type: "p",
        text: "A GLP-1 is not right for everyone. Before prescribing, a licensed provider reviews your health history, current medications, and any conditions that would make the medication unsafe. They set realistic expectations and go over side effects, which commonly include nausea, especially early on. Not everyone is approved, and that review is the point.",
      },
      {
        type: "p",
        text: "Results vary from person to person and depend on dose, adherence, diet, and activity. No specific outcome is guaranteed, and a GLP-1 works best alongside, not instead of, sustainable habits.",
      },
    ],
    sources: [
      { label: "FDA — Medications Containing Semaglutide", url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/medications-containing-semaglutide-marketed-type-2-diabetes-or-weight-loss" },
      { label: "NIH / NIDDK — Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "FDA — Compounding and the FDA", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "how-online-weight-care-works",
    title: "How online weight care works, and when to see someone in person",
    dek: "What a telehealth visit for weight and metabolic care actually involves, start to finish, and the situations where an in-person visit is the right call.",
    description:
      "A step-by-step look at how online weight and metabolic care works through a telehealth platform, what a licensed provider reviews, and when an in-person visit is needed instead.",
    pillar: "Weight",
    updated: "2026-11-29",
    readMins: 6,
    answer:
      "Online weight care starts with a health intake you complete from home. A provider licensed in your state reviews it, by video or phone where state law requires, and decides whether a treatment is appropriate. If it is, a licensed pharmacy ships it to you, and you stay in touch with your care team through a patient portal.",
    blocks: [
      {
        type: "p",
        text: "Telehealth has made it possible to start weight and metabolic care without sitting in a waiting room. It isn't right for every situation, but for many people it's a straightforward way to start a conversation with a licensed provider. Here's how the process actually works.",
      },
      { type: "h2", text: "How does an online weight care visit work, step by step?" },
      {
        type: "ul",
        items: [
          "You complete an online intake with your health history, current medications, and goals. It takes a few minutes.",
          "A provider licensed in your state reviews it. Where state law requires it, they meet with you by video or phone.",
          "The provider decides whether a treatment is medically appropriate. Not everyone is approved, and that's the point of the review.",
          "If a treatment is approved, a US-licensed pharmacy fills it and ships it to you.",
          "Care continues through your patient portal, where you can message your care team, report side effects, and ask about refills.",
        ],
      },
      { type: "h2", text: "What is the provider looking at?" },
      {
        type: "p",
        text: "A good intake isn't a formality. The provider is checking that a treatment fits your history, won't interact with your other medications, and is safe given any conditions you have. In some cases they'll ask for lab work before deciding. Saying no, or asking for more information, is part of responsible care.",
      },
      { type: "h2", text: "Do you need a video visit?" },
      {
        type: "p",
        text: "It depends on your state and the treatment. Some states require a live video or phone visit before certain medications can be prescribed. Others allow a provider to review your intake without one. Your provider follows the rules of the state you're in at the time of your visit.",
      },
      { type: "h2", text: "What does it cost, and when are you charged?" },
      {
        type: "p",
        text: "With WellaraMD, a consultation fee is charged when you submit your intake for review. The cost of treatment is placed as a hold on your card and charged only if a provider approves it. The full breakdown is in our guide to [what weight care costs without insurance](/resources/weight-and-longevity-care-cost).",
      },
      { type: "h2", text: "When is an in-person visit the better choice?" },
      {
        type: "p",
        text: "Online care has real limits. You should see someone in person for anything that needs a physical exam or urgent attention, for example new or severe symptoms. Telehealth is a complement to in-person care, not a replacement for it, and a responsible provider will tell you when an office visit is the right step.",
      },
      { type: "h2", text: "How can you tell if an online clinic is legitimate?" },
      {
        type: "p",
        text: "Look for a service that requires a real intake and a prescription from a licensed provider, names the pharmacy that fills prescriptions, shows prices before you pay, and can be verified with LegitScript. Our checklist on [how to choose an online weight care provider](/resources/how-to-choose-an-online-weight-clinic) walks through each one.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Care is delivered by independent, licensed providers, and prescriptions are filled by a US-licensed pharmacy, through our platform. The treatments we currently offer are compounded, and compounded medications are not FDA-approved. A licensed provider decides what, if anything, is appropriate for you. More on [who we are](/about).",
      },
    ],
    faqs: [
      {
        q: "How long does the online intake take?",
        a: "A few minutes for most people. It asks about your health history, current medications, and goals, so having your medication list handy helps.",
      },
      {
        q: "What happens if I'm not approved?",
        a: "You are not charged for medication. The consultation fee covers the provider's review and is not refundable once the consultation is completed. A provider may also suggest seeing someone in person.",
      },
      {
        q: "Can I message my provider after I start?",
        a: "Yes. You can message your care team through your patient portal to ask questions, report side effects, or ask about your plan.",
      },
      {
        q: "Is online weight care right for everyone?",
        a: "No. Some conditions need an in-person exam, and some medications aren't appropriate for some people. A licensed provider makes that call after reviewing your health information.",
      },
    ],
    sources: [
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "FDA: How to Buy Medicines Safely From an Online Pharmacy", url: "https://www.fda.gov/consumers/consumer-updates/how-buy-medicines-safely-online-pharmacy" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "weight-and-longevity-care-cost",
    title: "What weight and longevity care costs without insurance",
    dek: "How cash-pay telehealth pricing is structured, what's included, and what you actually pay and when.",
    description:
      "A plain-English breakdown of what weight and longevity telehealth care costs without insurance: the consultation fee, what's included, and when you're charged.",
    pillar: "Guides",
    updated: "2026-10-27",
    readMins: 4,
    blocks: [
      {
        type: "p",
        text: "One of the most common questions about online care is the simplest: what does it actually cost? Cash-pay telehealth is priced differently from an insurance-based clinic, and the structure is usually clearer. Here's how it works.",
      },
      { type: "h2", text: "You pay a small fee to be reviewed" },
      {
        type: "p",
        text: "When you submit your intake, a $20 consultation fee is charged so a licensed provider can review your health and decide whether a treatment is appropriate. That fee covers the review itself and is not refundable, because the provider does the work regardless of the outcome.",
      },
      { type: "h2", text: "You're only charged for treatment if you're approved" },
      {
        type: "p",
        text: "At the time you submit, a hold is placed on your card for the treatment amount, but it is only a hold. If a provider decides a treatment isn't right for you, that hold is released and you are not charged for medication. You pay the full treatment price only once a provider approves it.",
      },
      { type: "h2", text: "What's included in the price" },
      {
        type: "ul",
        items: [
          "The online visit with a provider licensed in your state",
          "Medication from a US-licensed pharmacy, if approved",
          "Shipping to your door",
          "Messaging with your care team and follow-ups as your provider directs",
        ],
      },
      { type: "h2", text: "What changes the cost" },
      {
        type: "p",
        text: "The treatment price depends on what's prescribed and the dosing a provider recommends, so it varies by person. The important part is that you see the price before you commit to anything, there are no membership fees layered on top, and you can cancel at any time.",
      },
      { type: "h2", text: "Why cash-pay, not insurance" },
      {
        type: "p",
        text: "Cash-pay pricing trades insurance paperwork for transparency. You know the number up front instead of waiting on claims, prior authorizations, and surprise bills. For many people that predictability is the point.",
      },
    ],
    sources: [
      { label: "FDA — Compounding and the FDA", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "how-to-choose-an-online-weight-clinic",
    title: "How to choose an online weight care provider: a checklist",
    dek: "Eight things to check before you give an online clinic your health history and your card, and how to verify each one in a few minutes.",
    description:
      "A practical checklist for choosing an online weight care provider: licensed providers, a real prescription, a named licensed pharmacy, LegitScript certification, clear pricing, and the red flags to avoid.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 6,
    answer:
      "Choose a service that requires a real health intake and a prescription from a provider licensed in your state, names the licensed pharmacy that fills it, says plainly whether a medication is compounded, shows the price before you pay, and can be verified with LegitScript. Skip anyone offering medication without a prescription or promising results.",
    blocks: [
      {
        type: "p",
        text: "Online weight care has grown quickly, and so have sites that look professional but cut corners. You don't need medical training to tell them apart. Most of what matters can be checked in a few minutes.",
      },
      { type: "h2", text: "1. Is a prescription required, after a real review?" },
      {
        type: "p",
        text: "A legitimate service asks about your health history, current medications, and conditions, and a licensed provider reviews it before anything is prescribed. Not everyone should be approved. The FDA's first sign of a safe online pharmacy is that it always requires a valid prescription. Be wary of any site that approves everyone instantly or sells prescription medication without one.",
      },
      { type: "h2", text: "2. Are the providers licensed in your state?" },
      {
        type: "p",
        text: "Providers must be licensed in the state where you are at the time of your visit. A trustworthy service tells you who provides care, at least by practice name, and only treats you if it can serve your state. You can look up a clinician's license on your state's medical or nursing board website.",
      },
      { type: "h2", text: "3. Does it name the pharmacy that fills your prescription?" },
      {
        type: "p",
        text: "You should be able to find out which pharmacy fills your medication and confirm it is licensed. The FDA recommends checking a pharmacy's license with your state board of pharmacy, and not using an online pharmacy you can't confirm is licensed in the US.",
      },
      { type: "h2", text: "4. Does it say clearly whether a medication is compounded?" },
      {
        type: "p",
        text: "Some GLP-1 medications offered online are compounded, which means a licensed pharmacy prepares them for an individual patient. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. A responsible service says so wherever it shows a compounded product, and never suggests a compounded drug is the same as, or a generic version of, a brand-name medication. Our guide to [503A and 503B pharmacies](/resources/503a-vs-503b-pharmacy) explains how compounding is regulated.",
      },
      { type: "h2", text: "5. Can you verify it with LegitScript?" },
      {
        type: "p",
        text: "LegitScript is an independent company that reviews online pharmacies and telehealth providers against legal and safety standards, and payment networks and major ad platforms rely on it. A certified site can be looked up by name on LegitScript's website. Here's [what LegitScript certification does and doesn't mean](/resources/legitscript-certification).",
      },
      { type: "h2", text: "6. Do you see the price before you pay?" },
      {
        type: "p",
        text: "Look for prices shown up front, a clear explanation of any consultation fee, when you are charged, and how to cancel. A subscription should be labeled as one. Prices that seem far too low can be a warning sign.",
      },
      { type: "h2", text: "7. Is there a real company behind it?" },
      {
        type: "p",
        text: "A legitimate service lists a US business name, a physical address, a phone number, and a privacy policy that explains how your health information is protected.",
      },
      { type: "h2", text: "8. Does it make promises it can't keep?" },
      {
        type: "p",
        text: "No one can promise a specific result or timeline from a prescription medication. Guarantees, before and after photos, and claims that a product works the same as a brand-name drug are all reasons to keep looking.",
      },
      { type: "h2", text: "Red flags at a glance" },
      {
        type: "ul",
        items: [
          "No prescription or health review required",
          "Instant approval for everyone",
          "No named pharmacy, or a pharmacy outside the US",
          "Claims that a compounded drug is the same as, or a generic of, a brand-name medication",
          "Guaranteed results or timelines",
          "Products labeled \"for research use only\" sold for personal use",
          "No US address, phone number, or privacy policy",
        ],
      },
      { type: "h2", text: "How WellaraMD measures up" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose. Prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy. The treatments we currently offer are compounded and not FDA-approved. WellaraMD is LegitScript certified, and you can [verify it on LegitScript's site](" + LEGITSCRIPT_VERIFY + "). More on [who we are](/about).",
      },
    ],
    faqs: [
      {
        q: "How do I check if an online pharmacy is licensed?",
        a: "Use your state board of pharmacy's license lookup. The FDA's BeSafeRx program links to each state's database. If you can't confirm a pharmacy is licensed in the US, the FDA advises not using it.",
      },
      {
        q: "Does LegitScript certification mean a medication is FDA-approved?",
        a: "No. LegitScript reviews the business and its compliance, not individual medications. Compounded medications are not FDA-approved, whether or not the site offering them is certified.",
      },
      {
        q: "Should an online service ask me health questions?",
        a: "Yes. A provider needs your health history, current medications, and conditions to decide whether a treatment is safe and appropriate for you. A service that asks nothing before prescribing is a red flag.",
      },
    ],
    sources: [
      { label: "FDA BeSafeRx: Know Your Online Pharmacy", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/know-your-online-pharmacy" },
      { label: "FDA: How to Buy Medicines Safely From an Online Pharmacy", url: "https://www.fda.gov/consumers/consumer-updates/how-buy-medicines-safely-online-pharmacy" },
      { label: "FDA BeSafeRx: Locate a State-Licensed Online Pharmacy", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/locate-state-licensed-online-pharmacy" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { label: "LegitScript: Healthcare Certification", url: "https://www.legitscript.com/certification/healthcare-certification/" },
    ],
  },
  {
    slug: "legitscript-certification",
    title: "What LegitScript certification means for an online clinic",
    dek: "What LegitScript checks, why payment networks and ad platforms rely on it, what it doesn't tell you, and how to verify any site in under a minute.",
    description:
      "LegitScript certification explained: what it checks for telehealth providers and online pharmacies, why Visa, Mastercard, Google and Meta rely on it, what it does not mean, and how to verify a certified site.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 5,
    answer:
      "LegitScript certification means an independent company has reviewed an online pharmacy or telehealth provider against standards for licensing, legal compliance, and prescribing only after care from a licensed professional, and keeps monitoring it. It does not mean any medication is FDA-approved, and it doesn't guarantee results. You can look up any site by name on LegitScript's website.",
    blocks: [
      {
        type: "p",
        text: "If you've seen a small LegitScript seal at the bottom of a telehealth site, it's worth knowing what it stands for, and what it doesn't.",
      },
      { type: "h2", text: "What is LegitScript?" },
      {
        type: "p",
        text: "LegitScript is an independent company that reviews healthcare businesses operating online, including online pharmacies and telehealth providers whose consultations may lead to a prescription. Certification is voluntary, but in practice most of these businesses need it, because payment networks and ad platforms rely on it.",
      },
      { type: "h2", text: "What does LegitScript check?" },
      {
        type: "p",
        text: "A business applies and is reviewed against LegitScript's certification standards. According to LegitScript, the review covers areas such as:",
      },
      {
        type: "ul",
        items: [
          "Licensing for the business, its providers, and the pharmacies it works with",
          "Compliance with the laws that apply to telehealth and prescribing",
          "That prescriptions are issued only after care from a licensed professional",
          "Disclosure of past disciplinary actions",
          "Privacy, patient services, and transparency about who runs the business",
          "How the business advertises",
        ],
      },
      {
        type: "p",
        text: "Certification isn't a one-time stamp. LegitScript monitors certified businesses on an ongoing basis, and certification is renewed every year.",
      },
      { type: "h2", text: "Why do telehealth companies need it?" },
      {
        type: "p",
        text: "According to LegitScript, Visa and Mastercard require online pharmacies and telemedicine providers that take card payments to be certified by an approved organization, and Google, Microsoft (Bing), and Meta recognize LegitScript certification for advertisers in this category. For a telehealth business, certification is often what allows it to take payments and advertise at all.",
      },
      { type: "h2", text: "What doesn't LegitScript certification mean?" },
      {
        type: "ul",
        items: [
          "It is not FDA approval. LegitScript reviews businesses, not medications. Compounded medications are not FDA-approved, even when the site offering them is certified.",
          "It is not a guarantee of results or a recommendation of any treatment.",
          "It doesn't replace medical judgment. A licensed provider still decides whether a treatment is right for you.",
        ],
      },
      { type: "h2", text: "How do you verify a certified site?" },
      {
        type: "p",
        text: "Don't rely on the seal image alone, since images can be copied. Click the seal, or search the site's domain on [LegitScript's website checker](https://www.legitscript.com/websites/). A certified site shows up with its current status.",
      },
      { type: "h2", text: "Is WellaraMD LegitScript certified?" },
      {
        type: "p",
        text: "Yes. You can [verify WellaraMD's certification](" + LEGITSCRIPT_VERIFY + ") on LegitScript's site. Prescriptions through WellaraMD are filled by The Pharmacy Hub LLC, a licensed 503A compounding pharmacy that is also LegitScript certified. For everything else to look for, see our [checklist for choosing an online weight care provider](/resources/how-to-choose-an-online-weight-clinic).",
      },
    ],
    faqs: [
      {
        q: "Is LegitScript a government agency?",
        a: "No. LegitScript is a private company. Payment networks and ad platforms rely on its certification, but it is not a government license. Pharmacies and providers still need their own state licenses.",
      },
      {
        q: "Does a LegitScript seal mean a medication is safe?",
        a: "No. The seal is about the business and its compliance, not any individual medication. Talk with a licensed provider about the risks and benefits of any treatment.",
      },
      {
        q: "Does certification last forever?",
        a: "No. Certification depends on continuing to meet LegitScript's standards. LegitScript monitors certified businesses on an ongoing basis, and certification is renewed every year.",
      },
    ],
    sources: [
      { label: "LegitScript: Healthcare Certification", url: "https://www.legitscript.com/certification/healthcare-certification/" },
      { label: "LegitScript: Certification for Telemedicine Providers", url: "https://www.legitscript.com/certification/telemedicine/" },
      { label: "LegitScript: Healthcare Merchant Certification FAQ", url: "https://www.legitscript.com/certification/healthcare-certification/faq/" },
    ],
  },
  {
    slug: "503a-vs-503b-pharmacy",
    title: "503A vs 503B pharmacies: what's the difference?",
    dek: "Two kinds of compounding pharmacy, two sets of federal rules. What each one is, who oversees it, and why neither makes a medication FDA-approved.",
    description:
      "503A compounding pharmacies vs 503B outsourcing facilities in plain English: how they differ on prescriptions, oversight and quality rules, and what it means for compounded GLP-1 medications.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 5,
    answer:
      "A 503A pharmacy is a state-licensed pharmacy that compounds medication for an individual patient based on a prescription, overseen mainly by its state board of pharmacy. A 503B outsourcing facility registers with the FDA, can compound larger batches, must follow federal manufacturing quality rules, and is inspected by the FDA. Medications from either are not FDA-approved.",
    blocks: [
      {
        type: "p",
        text: "The numbers refer to two sections of the federal Food, Drug, and Cosmetic Act. Both cover compounding, which means preparing a medication for patients instead of mass producing an approved drug, but they work differently.",
      },
      { type: "h2", text: "What is a 503A pharmacy?" },
      {
        type: "p",
        text: "Section 503A covers compounding by a licensed pharmacist in a state-licensed pharmacy, or by a licensed physician. It is tied to individual patients: a 503A pharmacy compounds a medication based on a valid prescription for an identified patient. State boards of pharmacy license and inspect these pharmacies, and they must meet the conditions in section 503A to compound legally.",
      },
      { type: "h2", text: "What is a 503B outsourcing facility?" },
      {
        type: "p",
        text: "Section 503B, added by the Drug Quality and Security Act in 2013, created outsourcing facilities. They register with the FDA, can compound larger batches with or without a prescription for each patient, and often supply hospitals and clinics. Outsourcing facilities must meet current good manufacturing practice (CGMP) requirements, are inspected by the FDA on a risk-based schedule, and have specific adverse event reporting requirements.",
      },
      { type: "h2", text: "What are the key differences?" },
      {
        type: "ul",
        items: [
          "Prescriptions: 503A compounds for individual patients with a prescription. 503B may compound without a prescription for each patient.",
          "Oversight: 503A pharmacies are licensed and overseen mainly by state boards of pharmacy. 503B facilities register with the FDA and are inspected by it.",
          "Quality rules: 503B facilities must follow CGMP requirements. 503A pharmacies follow state pharmacy rules and the conditions in section 503A.",
          "Scale: 503A works patient by patient. 503B can produce larger batches.",
        ],
      },
      { type: "h2", text: "What do they have in common?" },
      {
        type: "p",
        text: "Neither 503A nor 503B compounding makes a medication FDA-approved. The FDA does not review compounded drugs for safety, effectiveness, or quality before they are marketed. Both sections also restrict compounding drugs that are essentially copies of commercially available or approved drugs, with limited exceptions.",
      },
      { type: "h2", text: "Why does it matter for compounded GLP-1 medications?" },
      {
        type: "p",
        text: "If you are prescribed a compounded GLP-1 such as semaglutide or tirzepatide, it's worth knowing which kind of pharmacy prepares it and confirming its license. Ask the service you use, and check the pharmacy with your state board of pharmacy. Compounded GLP-1 medications are not FDA-approved, and FDA-approved options may be available. Your provider can talk through which is right for you.",
      },
      { type: "h2", text: "Which kind of pharmacy does WellaraMD use?" },
      {
        type: "p",
        text: "Prescriptions through WellaraMD are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy that is LegitScript certified. WellaraMD does not compound or dispense medications. See [how online weight care works](/resources/how-online-weight-care-works) for the full process.",
      },
    ],
    faqs: [
      {
        q: "Is a 503B pharmacy better than a 503A pharmacy?",
        a: "Not necessarily. They serve different purposes. 503A pharmacies compound for individual patients under state oversight, while 503B facilities make larger batches under FDA oversight and manufacturing rules. What matters most is that the pharmacy is properly licensed and that a licensed provider prescribes the medication for you.",
      },
      {
        q: "Are compounded medications FDA-approved?",
        a: "No. Medications compounded under section 503A or 503B are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality before they are marketed.",
      },
      {
        q: "How can I check a compounding pharmacy's license?",
        a: "Search the pharmacy on your state board of pharmacy's website. The FDA also publishes a list of registered 503B outsourcing facilities.",
      },
    ],
    sources: [
      { label: "FDA: FD&C Act Provisions that Apply to Human Drug Compounding", url: "https://www.fda.gov/drugs/human-drug-compounding/fdc-act-provisions-apply-human-drug-compounding" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { label: "FDA: Registered Outsourcing Facilities", url: "https://www.fda.gov/drugs/human-drug-compounding/registered-outsourcing-facilities" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
