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

export const TOPICS = ["Getting started", "GLP-1 medications", "Trust and safety"] as const;
export type Topic = (typeof TOPICS)[number];

export type Article = {
  slug: string;
  /** H1, breadcrumb and structured-data headline. */
  title: string;
  /** Shorter <title> for search results when `title` runs past ~48 characters
      (the template adds " | WellaraMD", and Google cuts titles near 60). */
  seoTitle?: string;
  dek: string;
  /** Meta description: aim for 140 to 155 characters, main question first. */
  description: string;
  pillar: "Weight" | "Metabolic" | "Longevity" | "Guides";
  /** ISO date the guide first went live. Defaults to `updated`. */
  published?: string;
  updated: string; // ISO date of the last meaningful content change
  readMins: number;
  /** Hub section on /resources. */
  topic: Topic;
  /** Alt text for the guide's hero photo at /guides/<slug>.webp (people only, no medication). */
  imageAlt: string;
  answer?: string;
  blocks: Block[];
  faqs?: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

/** "[label](href)" -> "label", for structured data and word counts. */
export function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]*\)/g, "$1");
}

/** Hero and card images for a guide (WebP, generated from public/guides). */
export function guideImage(slug: string) {
  return { hero: `/guides/${slug}.webp`, card: `/guides/${slug}-card.webp`, width: 1600, height: 900 };
}

/** Stable anchor id for an h2, used by the contents sidebar. */
export function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const LEGITSCRIPT_VERIFY = "https://www.legitscript.com/websites/?checker_keywords=wellaramd.com";

export const ARTICLES: Article[] = [
  {
    slug: "glp1-for-weight-what-to-know",
    title: "GLP-1 medications for weight: what they are and how they work",
    seoTitle: "GLP-1 medications for weight: how they work",
    dek: "Semaglutide and tirzepatide come up in every conversation about weight now. Here is what the medications actually are, how they work, and what a provider weighs before prescribing one.",
    description:
      "How GLP-1 medications like semaglutide and tirzepatide work, who they're prescribed for, side effects to know, and how FDA-approved and compounded differ.",
    pillar: "Weight",
    published: "2026-10-27",
    updated: "2026-11-29",
    readMins: 9,
    topic: "GLP-1 medications",
    imageAlt: "A woman in a camel coat walking in an autumn park",
    answer:
      "GLP-1 medications mimic a hormone your gut releases after you eat. They slow how quickly the stomach empties, reduce appetite for many people, and support steadier blood sugar. Semaglutide acts on GLP-1, and tirzepatide acts on GLP-1 and GIP. They are prescription-only, and a licensed provider decides whether one is appropriate for you.",
    blocks: [
      {
        type: "p",
        text: "GLP-1 medications have changed how clinicians approach weight, but the names get thrown around without much explanation. Here is a straightforward look at what they are and how a licensed provider decides whether one is appropriate.",
      },
      { type: "h2", text: "What GLP-1 medications are" },
      {
        type: "p",
        text: "GLP-1 stands for glucagon-like peptide-1, a natural signal your gut releases after you eat. Medications in this class mimic that signal. Semaglutide acts on the GLP-1 pathway; tirzepatide acts on GLP-1 and a second pathway called GIP. Both are prescription medications, given as a weekly injection or, in some protocols, other forms. Here's how [tirzepatide and semaglutide compare](/resources/tirzepatide-vs-semaglutide).",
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
      { type: "h2", text: "Who are GLP-1 medications prescribed for?" },
      {
        type: "p",
        text: "NIH describes prescription weight management medications as meant for people with health problems related to their weight. A provider may consider one for an adult with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure or type 2 diabetes. A number alone doesn't settle it. These medications aren't for everyone, and a provider looks at your full health history first.",
      },
      { type: "h2", text: "FDA-approved vs. compounded" },
      {
        type: "p",
        text: "Some GLP-1 products are FDA-approved brand medications. Others are compounded preparations made by a licensed US 503A compounding pharmacy. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. A provider will tell you which is which, and FDA-approved options may be available. More on [how compounding pharmacies are regulated](/resources/503a-vs-503b-pharmacy). WellaraMD offers [compounded semaglutide](/treatments/semaglutide) and [compounded tirzepatide](/treatments/tirzepatide), each with its options and price listed.",
      },
      { type: "h2", text: "How are GLP-1 medications taken?" },
      {
        type: "p",
        text: "Most GLP-1 medications used for weight are injected under the skin once a week, on the same day each week. Providers usually start with a low dose and increase it gradually, based on how your body responds. Your provider sets the dose and decides whether and when it changes, so never adjust it on your own.",
      },
      { type: "h2", text: "What side effects should you know about?" },
      {
        type: "p",
        text: "The most common side effects are digestive: nausea, vomiting, diarrhea, constipation, and stomach pain. They tend to show up early on. Our guide to [nausea on a GLP-1](/resources/glp1-nausea) covers everyday steps that may help.",
      },
      {
        type: "p",
        text: "Some symptoms need medical attention right away. MedlinePlus lists these among them:",
      },
      {
        type: "ul",
        items: [
          "Ongoing pain in the upper left or middle of the stomach that may spread to the back, with or without vomiting.",
          "Pain in the upper stomach with yellowing of the skin or eyes, fever, or clay-colored stools.",
          "Signs of an allergic reaction, such as swelling of the face, mouth, or throat, or trouble breathing or swallowing.",
          "Passing much less urine than usual, or swelling in the legs, ankles, or feet.",
          "A lump or swelling in the neck, hoarseness, or trouble swallowing.",
        ],
      },
      {
        type: "p",
        text: "If you notice any of these, contact your care team right away or get emergency care. Before you start, tell your provider about any history of pancreatitis, gallbladder disease, kidney disease, or severe stomach problems. If you're pregnant or planning a pregnancy, see [GLP-1 medications, birth control, and pregnancy](/resources/glp1-birth-control-pregnancy).",
      },
      { type: "h2", text: "What a provider weighs before prescribing" },
      {
        type: "p",
        text: "A GLP-1 is not right for everyone. Before prescribing, a licensed provider reviews your health history, current medications, and any conditions that would make the medication unsafe. They set realistic expectations and go over side effects, which commonly include [nausea](/resources/glp1-nausea), especially early on. Not everyone is approved, and that review is the point.",
      },
      { type: "h2", text: "Does the medication replace diet and exercise?" },
      {
        type: "p",
        text: "No. NIH is clear that weight management medications don't replace healthy eating and physical activity, and that they work best combined with a lifestyle program. Your provider may suggest changes to eating, activity, or sleep alongside treatment. Our guide to [what to eat on a GLP-1](/resources/what-to-eat-on-a-glp1) covers protein, fluids, and meal size.",
      },
      { type: "h2", text: "What happens if you stop?" },
      {
        type: "p",
        text: "NIH notes that you'll probably regain some weight after you stop a weight management medication, and that steady eating and activity habits may help. How long to stay on a medication is a decision you make with your provider, based on how it's working for you and any side effects.",
      },
      {
        type: "p",
        text: "Results vary from person to person and depend on dose, adherence, diet, and activity. No specific outcome is guaranteed.",
      },
    ],
    faqs: [
      {
        q: "How often are GLP-1 medications taken?",
        a: "Most are injected under the skin once a week, on the same day each week. Your provider sets the dose and adjusts it based on how your body responds.",
      },
      {
        q: "Are GLP-1 medications FDA-approved?",
        a: "Some brand-name GLP-1 medications are FDA-approved for specific uses. Compounded GLP-1 medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality.",
      },
      {
        q: "Who shouldn't take a GLP-1 medication?",
        a: "That's a decision for a licensed provider. For example, these medications carry a warning about thyroid tumors seen in rats, so a provider will ask whether you or anyone in your family has had thyroid cancer or MEN 2.",
      },
      {
        q: "What are the most common side effects?",
        a: "Nausea, vomiting, diarrhea, constipation, and stomach pain are among the most common. See our guide to [nausea on a GLP-1](/resources/glp1-nausea).",
      },
    ],
    sources: [
      { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "how-online-weight-care-works",
    title: "How online weight care works, and when to see someone in person",
    seoTitle: "How a telehealth weight loss consultation works",
    dek: "What a telehealth visit for weight and metabolic care actually involves, start to finish, and the situations where an in-person visit is the right call.",
    description:
      "How a virtual (telehealth) weight loss consultation works: the online medical screening, the provider's review, costs, and when to see someone in person.",
    pillar: "Weight",
    published: "2026-10-27",
    updated: "2026-12-21",
    readMins: 7,
    topic: "Getting started",
    imageAlt: "A woman at her kitchen table with a laptop and a cup of coffee",
    answer:
      "A telehealth weight loss consultation starts with a health intake you complete from home. A provider licensed in your state reviews it, by video or phone where state law requires, and decides whether a treatment is appropriate. If it is, a licensed pharmacy ships it to you, and you stay in touch with your care team through a patient portal.",
    blocks: [
      {
        type: "p",
        text: "Telehealth has made it possible to start weight and metabolic care without sitting in a waiting room. It isn't right for every situation, but for many people it's a straightforward way to start a conversation with a licensed provider. Here's how the process actually works.",
      },
      { type: "h2", text: "How does a telehealth weight loss consultation work, step by step?" },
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
        text: "It depends on your state and the treatment. Some states require a live video or phone visit before certain medications can be prescribed. Others allow a provider to review your intake without one. Your provider follows the rules of the state you're in at the time of your visit. More on [whether telehealth can prescribe weight loss medication](/resources/weight-loss-medication-telehealth).",
      },
      { type: "h2", text: "What does it cost, and when are you charged?" },
      {
        type: "p",
        text: "With WellaraMD, a consultation fee is charged when you submit your intake for review. The cost of treatment is placed as a hold on your card and charged only if a provider approves it. Current prices are on our [plans and pricing page](/pricing), and the full breakdown is in our guide to [what weight care costs without insurance](/resources/weight-and-longevity-care-cost).",
      },
      { type: "h2", text: "What should you have ready before you start?" },
      {
        type: "ul",
        items: [
          "A list of your current medications and supplements, with doses if you know them.",
          "Your health history, including past and current conditions and any surgeries.",
          "Recent lab results, if you have them. A provider may ask for lab work before deciding.",
          "A photo ID. Your identity and location are verified before your evaluation.",
          "A shipping address in a state where care is available.",
        ],
      },
      { type: "h2", text: "What happens after you're approved?" },
      {
        type: "p",
        text: "A licensed pharmacy fills your prescription and ships it in discreet packaging, usually within a few business days. Some medications ship cold and need to be refrigerated when they arrive. Monthly plans renew until you cancel, each refill needs an active prescription, and your provider may check in before refills.",
      },
      { type: "h2", text: "When is an in-person visit the better choice?" },
      {
        type: "p",
        text: "Online care has real limits. You should see someone in person for anything that needs a physical exam or urgent attention, for example new or severe symptoms. Telehealth is a complement to in-person care, not a replacement for it, and a responsible provider will tell you when an office visit is the right step. Here's how [online and in-person care compare](/resources/online-vs-in-person-weight-care), side by side.",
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
      {
        q: "Do I need lab work?",
        a: "Not always. Depending on your health history, a provider may ask for lab work before deciding whether a treatment is appropriate.",
      },
      {
        q: "Can a telehealth provider prescribe weight loss medication?",
        a: "Yes, when it's appropriate. A provider licensed in your state can prescribe after reviewing your intake, and some states require a video or phone visit first for certain medications. Not everyone is approved, and the provider decides whether any medication fits your health history.",
      },
      {
        q: "I want telehealth weight care. Where should I start?",
        a: "Start with a service that asks for a full health intake, uses providers licensed in your state, names the pharmacy that fills prescriptions, and shows prices before you pay. Our [checklist for choosing an online weight loss clinic](/resources/how-to-choose-an-online-weight-clinic) walks through each point.",
      },
      {
        q: "Who reviews a virtual weight loss consultation?",
        a: "A provider licensed in your state, such as a physician, nurse practitioner, or physician assistant with NVP Medical Group or MDSide, PLLC, through our platform partner, MyDose. They read your online medical screening and decide whether a treatment is appropriate. Not everyone is approved.",
      },
      {
        q: "What does online obesity management include?",
        a: "Usually a health intake, a review by a licensed provider, a prescription if it's appropriate, delivery from a licensed pharmacy, and follow-up through a patient portal. NIH notes that weight management medications work best alongside healthy eating and physical activity.",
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
    seoTitle: "What weight care costs without insurance",
    dek: "How cash-pay telehealth pricing is structured, what's included, and what you actually pay and when.",
    description:
      "What online weight care costs without insurance: the consultation fee, what's included, costs that are easy to miss, and whether HSA or FSA funds can help.",
    pillar: "Guides",
    published: "2026-10-27",
    updated: "2026-11-29",
    readMins: 8,
    topic: "Getting started",
    imageAlt: "A woman writing in a notebook next to her laptop",
    answer:
      "Cash-pay telehealth usually has two parts: a consultation fee for the provider's review, and a monthly treatment price you pay only if a provider approves treatment. With WellaraMD, the consultation fee is charged when you submit your intake, treatment is held on your card and charged only if you're approved, and there is no membership fee.",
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
      { type: "h2", text: "What the monthly price includes" },
      {
        type: "ul",
        items: [
          "Medication from a US-licensed pharmacy, if approved",
          "Shipping to your door",
          "Messaging with your care team and follow-ups as your provider directs",
        ],
      },
      {
        type: "p",
        text: "The provider's review itself is covered by the consultation fee above, not by the monthly price.",
      },
      { type: "h2", text: "What changes the cost" },
      {
        type: "p",
        text: "The treatment price depends on what's prescribed and the dosing a provider recommends, so it varies by person. The important part is that you see the price before you commit to anything, there are no membership fees layered on top, and you can cancel at any time.",
      },
      { type: "h2", text: "What should you ask before you pay?" },
      {
        type: "ul",
        items: [
          "What is the total monthly price, and does it change if your dose changes?",
          "Is there a separate consultation fee, and is it refundable?",
          "What's included: medication, shipping, supplies, and messages with your care team?",
          "Are there membership, lab, or other fees on top of the medication?",
          "How do renewals work, and how far ahead do you need to cancel?",
        ],
      },
      {
        type: "p",
        text: "A trustworthy service answers each of these before you pay. If the price only appears after you enter your card, treat that as a warning sign.",
      },
      { type: "h2", text: "Which costs are easy to miss?" },
      {
        type: "p",
        text: "A low headline price sometimes leaves things out. Watch for a membership fee charged on top of medication, lab work billed separately, a price that rises as your dose goes up, and plans that renew automatically for several months at a time. None of these is wrong on its own, but you should know about each one before you start.",
      },
      { type: "h2", text: "Can you use an HSA, FSA, or a tax deduction?" },
      {
        type: "p",
        text: "Possibly. IRS Publication 502 counts prescribed medicines as medical expenses. It also counts amounts paid to lose weight when that is treatment for a specific disease diagnosed by a physician, such as obesity, hypertension, or heart disease. Whether your HSA or FSA covers a purchase depends on your plan, so check with your plan administrator, and ask a tax professional about your own situation. Our guide to [using an HSA or FSA for GLP-1 medication](/resources/hsa-fsa-glp1-medication) goes deeper.",
      },
      { type: "h2", text: "Is the cheapest option the safest?" },
      {
        type: "p",
        text: "Not necessarily. The FDA has issued warning letters to stop illegally marketed semaglutide and tirzepatide sold online, and it advises patients to get a prescription and fill it at a state-licensed pharmacy. A low price means little without a prescription, a named licensed pharmacy, and a way to verify the seller. Our [checklist for choosing an online provider](/resources/how-to-choose-an-online-weight-clinic) shows what to check.",
      },
      { type: "h2", text: "Why cash-pay, not insurance" },
      {
        type: "p",
        text: "Cash-pay pricing trades insurance paperwork for transparency. You know the number up front instead of waiting on claims, prior authorizations, and surprise bills. For many people that predictability is the point.",
      },
      { type: "h2", text: "Where to see WellaraMD's prices" },
      {
        type: "p",
        text: "Monthly prices for each treatment are listed on our [plans and pricing page](/pricing), and your final price is confirmed before you pay. Each treatment also has its own page: [compounded semaglutide](/treatments/semaglutide) and [compounded tirzepatide](/treatments/tirzepatide). For the full process, see [how online weight care works](/resources/how-online-weight-care-works).",
      },
    ],
    faqs: [
      {
        q: "Do you accept insurance?",
        a: "No. WellaraMD is self-pay. You may be able to use an HSA or FSA card, depending on your plan.",
      },
      {
        q: "Is the consultation fee refundable?",
        a: "The consultation fee covers the provider's review and is non-refundable once the consultation is completed. If you're not approved, you are not charged for medication.",
      },
      {
        q: "Can I cancel?",
        a: "Yes. Monthly plans renew until you cancel. Cancel at least 48 hours before your next renewal, through your patient portal or by contacting support.",
      },
      {
        q: "Does the price change with my dose?",
        a: "It can. The treatment price depends on what's prescribed and the dosing your provider recommends. Your price is confirmed before you pay.",
      },
    ],
    sources: [
      { label: "IRS Publication 502: Medical and Dental Expenses", url: "https://www.irs.gov/publications/p502" },
      { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "how-to-choose-an-online-weight-clinic",
    title: "How to choose an online weight care provider: a checklist",
    seoTitle: "How to choose an online weight loss clinic",
    dek: "Eight things to check before you give an online clinic your health history and your card, and how to verify each one in a few minutes.",
    description:
      "What to look for in an online weight loss clinic: licensed providers, a real prescription, a named pharmacy, LegitScript, clear prices, and red flags.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 7,
    topic: "Getting started",
    imageAlt: "A woman on a sofa reading on her phone",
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
        text: "Providers must be licensed in the state where you are at the time of your visit. A trustworthy service tells you who provides care, at least by practice name, and only treats you if it can serve your state. You can [look up a clinician's license](/resources/check-provider-license) on your state's medical or nursing board website in a few minutes.",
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
      { type: "h2", text: "Questions to ask before you sign up" },
      {
        type: "p",
        text: "A trustworthy service will answer these plainly, usually on its FAQ page, before you pay anything:",
      },
      {
        type: "ul",
        items: [
          "Who are the providers, and are they licensed in my state?",
          "Which pharmacy fills my prescription, and is it licensed?",
          "Is the medication compounded or FDA-approved?",
          "What will I pay, when am I charged, and is there a consultation fee?",
          "Is this a subscription, and how do I cancel?",
          "How do I reach my care team about side effects or questions?",
          "Can I verify the service with LegitScript?",
        ],
      },
      {
        type: "p",
        text: "These questions vet the service. Once you're talking with a provider, here are the [questions to ask about GLP-1 treatment](/resources/questions-to-ask-your-provider-glp1) itself, and how [your health information is handled](/resources/telehealth-privacy-health-information).",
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
      {
        type: "p",
        text: "If a provider prescribes a compounded medication, our guide to [compounded GLP-1 safety](/resources/compounded-glp1-safety) covers the pharmacy, label, and dose checks to do yourself.",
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
      { label: "FDA BeSafeRx: Your Source for Online Pharmacy Information", url: "https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information" },
      { label: "FDA: How to Buy Medicines Safely From an Online Pharmacy", url: "https://www.fda.gov/consumers/consumer-updates/how-buy-medicines-safely-online-pharmacy" },
      { label: "FDA BeSafeRx: Locate a State-Licensed Online Pharmacy", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/locate-state-licensed-online-pharmacy" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { label: "LegitScript: Healthcare Certification", url: "https://www.legitscript.com/certification/healthcare-certification/" },
    ],
  },
  {
    slug: "legitscript-certification",
    title: "What LegitScript certification means for an online clinic",
    seoTitle: "What LegitScript certification means",
    dek: "What LegitScript checks, why payment networks and ad platforms rely on it, what it doesn't tell you, and how to verify any site in under a minute.",
    description:
      "What LegitScript certification checks for telehealth sites and online pharmacies, what it doesn't mean, and how to verify any certified site in a minute.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 5,
    topic: "Trust and safety",
    imageAlt: "A woman with silver hair reading a letter at her desk",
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
      "503A compounding pharmacies vs 503B outsourcing facilities: how prescriptions, oversight and quality rules differ, and why neither means FDA-approved.",
    pillar: "Guides",
    updated: "2026-11-29",
    readMins: 5,
    topic: "Trust and safety",
    imageAlt: "A woman walking down a sunny city street with a tote bag",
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
        text: "Prescriptions through WellaraMD are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy that is LegitScript certified. WellaraMD does not compound or dispense medications. See [how online weight care works](/resources/how-online-weight-care-works) for the full process. Our guide to [compounded GLP-1 safety](/resources/compounded-glp1-safety) covers the checks to do yourself.",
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
  {
    slug: "glp1-nausea",
    title: "Nausea on a GLP-1: why it happens and what helps",
    seoTitle: "GLP-1 nausea: why it happens and what helps",
    dek: "Nausea is one of the most common side effects of GLP-1 medications. What causes it, everyday steps that may help, and when to contact your care team.",
    description:
      "Why GLP-1 medications like semaglutide and tirzepatide can cause nausea, everyday steps that may help, and when to contact your care team.",
    pillar: "Weight",
    updated: "2026-11-29",
    readMins: 5,
    topic: "GLP-1 medications",
    imageAlt: "A woman resting by a window with a glass of water",
    answer:
      "Nausea is one of the most common side effects of GLP-1 medications such as semaglutide and tirzepatide. Smaller meals, bland foods, and steady fluids may help, and NIH notes that most side effects of these medications are mild and often improve with continued use. Tell your care team if nausea is severe or doesn't go away.",
    blocks: [
      {
        type: "p",
        text: "If you feel queasy after starting a GLP-1 medication, you're not alone. Nausea, along with vomiting, diarrhea, constipation, and stomach pain, is among the most commonly reported side effects. Here's what is going on and what you can do about it.",
      },
      { type: "h2", text: "Why do GLP-1 medications cause nausea?" },
      {
        type: "p",
        text: "GLP-1 medications slow how quickly your stomach empties, which is part of why you feel full longer after eating. That same effect can leave you feeling overly full or queasy, especially after larger or richer meals. Our guide to [how GLP-1 medications work](/resources/glp1-for-weight-what-to-know) explains the rest.",
      },
      { type: "h2", text: "What may help day to day?" },
      {
        type: "p",
        text: "These are general steps the National Library of Medicine suggests for nausea. They don't replace advice from your provider. For everyday eating, see [what to eat on a GLP-1](/resources/what-to-eat-on-a-glp1).",
      },
      {
        type: "ul",
        items: [
          "Eat smaller meals more often.",
          "Choose bland foods, and stay away from spicy, fatty, or salty foods.",
          "Drink enough fluids. If it's hard to keep liquids down, drink small amounts of clear liquids often.",
          "Avoid strong smells, which can trigger nausea for some people.",
        ],
      },
      { type: "h2", text: "Can a provider prescribe something for nausea?" },
      {
        type: "p",
        text: "Sometimes. If nausea gets in the way, a provider may adjust your plan or prescribe an anti-nausea medication such as ondansetron, if they decide it's appropriate for you. Like any medication it has its own side effects, so it's a decision for your provider, not something to start on your own. Ondansetron can make constipation worse for some people, so see our guide to [constipation on a GLP-1](/resources/glp1-constipation).",
      },
      { type: "h2", text: "When should you contact your care team?" },
      {
        type: "p",
        text: "Message your care team if nausea, vomiting, diarrhea, or constipation is severe or doesn't go away. Based on guidance from the National Library of Medicine, contact a provider right away if you:",
      },
      {
        type: "ul",
        items: [
          "Have vomited for longer than 24 hours",
          "See blood in your vomit",
          "Have signs of dehydration, such as a dry mouth, urinating less often, or dark urine",
          "Have stomach pain that won't go away and may spread to your back, with or without vomiting",
        ],
      },
      {
        type: "p",
        text: "Stomach pain that won't go away is listed as a serious side effect of these medications that needs prompt medical attention. For any severe symptoms, call 911 or go to the nearest emergency room.",
      },
      { type: "h2", text: "Should you stop the medication?" },
      {
        type: "p",
        text: "Don't stop or change a prescription medication on your own. Talk with your provider first, so they can advise you on doing it safely.",
      },
      { type: "h2", text: "How WellaraMD handles side effects" },
      {
        type: "p",
        text: "Through WellaraMD, you can message your care team in your patient portal to report side effects or ask questions whenever you need to. The treatments we currently offer are compounded, and compounded medications are not FDA-approved. See [how online weight care works](/resources/how-online-weight-care-works).",
      },
    ],
    faqs: [
      {
        q: "How long does nausea from a GLP-1 last?",
        a: "It varies from person to person. NIH notes that most side effects of weight management medications are mild and often improve with continued use. If nausea is severe or doesn't improve, tell your care team.",
      },
      {
        q: "Does fatty food make GLP-1 nausea worse?",
        a: "Fatty, spicy, and salty foods can make nausea worse for some people, which is why bland foods and smaller meals are commonly suggested.",
      },
      {
        q: "Can I take ondansetron with a GLP-1?",
        a: "Only if your provider prescribes it for you. A provider considers your health history and other medications before deciding whether an anti-nausea medication is appropriate.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Nausea and Vomiting", url: "https://medlineplus.gov/nauseaandvomiting.html" },
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
    ],
  },
  {
    slug: "tirzepatide-vs-semaglutide",
    title: "Tirzepatide vs semaglutide: how they differ",
    dek: "Both are GLP-1 medications usually taken once a week. How they work differently, what they have in common, and what a provider considers when choosing.",
    description:
      "Tirzepatide vs semaglutide: how each works, shared side effects and warnings, compounded vs FDA-approved versions, and what a provider weighs.",
    pillar: "Weight",
    updated: "2026-11-29",
    readMins: 6,
    topic: "GLP-1 medications",
    imageAlt: "Two friends talking over tea at a cafe",
    answer:
      "Semaglutide acts on one hormone pathway, GLP-1. Tirzepatide acts on two, GIP and GLP-1. Both are prescription medications usually taken as a weekly injection, and they share similar common side effects and a warning about thyroid tumors. Which one, if either, is right for you is a decision for a licensed provider.",
    blocks: [
      {
        type: "p",
        text: "Semaglutide and tirzepatide are the two names that come up most in conversations about weight care. They're related but not identical. Here's a plain comparison, without the hype.",
      },
      { type: "h2", text: "How does semaglutide work?" },
      {
        type: "p",
        text: "Semaglutide is a GLP-1 receptor agonist. It mimics glucagon-like peptide-1, a hormone your gut releases after you eat. It slows how quickly your stomach empties, reduces appetite for many people, and supports steadier blood sugar.",
      },
      { type: "h2", text: "How does tirzepatide work?" },
      {
        type: "p",
        text: "Tirzepatide acts on two receptors: GLP-1 and GIP (glucose-dependent insulinotropic polypeptide), another gut hormone involved in blood sugar control.",
      },
      { type: "h2", text: "What do they have in common?" },
      {
        type: "ul",
        items: [
          "Both are prescription-only and usually taken as a once-weekly injection, though compounded versions may come in other forms.",
          "Common side effects for both include nausea, vomiting, diarrhea, constipation, and stomach pain, according to the National Library of Medicine. Here's [what may help with nausea](/resources/glp1-nausea).",
          "Both carry a warning about thyroid tumors that were seen in rats. It is not known whether the risk applies to people. Tell your provider if you or anyone in your family has had thyroid cancer or MEN 2.",
          "Neither is right for everyone. A provider reviews your health history and other medications first.",
        ],
      },
      { type: "h2", text: "How are they different?" },
      {
        type: "ul",
        items: [
          "Pathways: semaglutide acts on GLP-1, while tirzepatide acts on both GIP and GLP-1.",
          "Dosing: each has its own dosing schedule, which your provider sets and adjusts.",
          "Response: people respond differently to each, including in how strongly they feel side effects.",
        ],
      },
      { type: "h2", text: "Is one better than the other?" },
      {
        type: "p",
        text: "It depends on the person. Studies of the FDA-approved products can't tell you how you will respond, and they don't apply to compounded versions. A provider weighs your health history, other conditions and medications, side effects, form, and cost.",
      },
      { type: "h2", text: "What about compounded versions?" },
      {
        type: "p",
        text: "Some telehealth services, including WellaraMD, offer [compounded semaglutide](/treatments/semaglutide) and [compounded tirzepatide](/treatments/tirzepatide) prepared by a licensed 503A pharmacy. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. The FDA says compounded drugs should be used only when a patient's medical needs can't be met by an FDA-approved drug, and FDA-approved options may be available. Your provider can talk through which is appropriate for you. More on [503A and 503B pharmacies](/resources/503a-vs-503b-pharmacy).",
      },
      { type: "h2", text: "How does a provider choose?" },
      {
        type: "p",
        text: "A licensed provider looks at your health history, current medications, any conditions that could make either medication unsafe, how you've responded to medications before, and practical factors like form and cost. Not everyone is approved for either. See [how online weight care works](/resources/how-online-weight-care-works). If you use hormonal birth control or are planning a pregnancy, see [GLP-1 medications, birth control, and pregnancy](/resources/glp1-birth-control-pregnancy).",
      },
    ],
    faqs: [
      {
        q: "Is compounded tirzepatide the same as Zepbound or Mounjaro?",
        a: "No. Zepbound and Mounjaro are FDA-approved, brand-name tirzepatide. Compounded tirzepatide is prepared by a US-licensed pharmacy for the individual patient, and it is not FDA approved or evaluated by the FDA. It is not a brand-name product. A licensed provider decides whether a treatment is appropriate for you.",
      },
      {
        q: "Is compounded semaglutide the same as Ozempic or Wegovy?",
        a: "No. Ozempic and Wegovy are FDA-approved, brand-name semaglutide. Compounded semaglutide is prepared by a US-licensed pharmacy for the individual patient, and it is not FDA approved or evaluated by the FDA. It is not a brand-name product. A licensed provider decides whether a treatment is appropriate for you.",
      },
      {
        q: "Can I switch from semaglutide to tirzepatide?",
        a: "Only with your provider's guidance. Switching involves dosing decisions that depend on your history and how you've responded, so don't change medications on your own.",
      },
      {
        q: "Are the side effects different?",
        a: "The most common side effects overlap: nausea, vomiting, diarrhea, constipation, and stomach pain. How strongly you feel them varies from person to person. Report side effects to your care team.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "FDA: FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "online-vs-in-person-weight-care",
    title: "Online vs in-person weight care: how they compare",
    seoTitle: "Online vs in-person weight care, compared",
    dek: "A side-by-side look at telehealth and office-based weight care: the health review, follow-up, medications, cost, and privacy, plus when an office visit is the better fit.",
    description:
      "Online vs in-person weight care compared: how the health review, follow-up, cost and privacy differ, and when an office visit is the better choice.",
    pillar: "Guides",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 6,
    topic: "Getting started",
    imageAlt: "A woman in a sage green sweater sitting on a bench outside a brick building",
    answer:
      "Online and in-person weight care follow the same basic rules: a licensed provider reviews your health and decides whether a prescription is appropriate. Online care is easier to fit around your day and usually shows the price up front. In-person care allows a physical exam and in-office tests. Many people use both.",
    blocks: [
      {
        type: "p",
        text: "Weight care used to mean an office visit. Now many people start online. Neither option is better for everyone. They differ in how the provider learns about your health, how follow-up works, and how you pay. Here's how they compare, point by point, so you can choose what fits.",
      },
      { type: "h2", text: "What's the same either way?" },
      {
        type: "p",
        text: "The core rules don't change with the setting. A prescription medication needs a prescription from a licensed provider after a real review of your health. The provider must be licensed in the state where you are at the time of the visit. And not everyone is approved, online or in person. If a service skips any of these, the setting isn't the problem. The service is.",
      },
      { type: "h2", text: "How does the health review differ?" },
      {
        type: "p",
        text: "In an office, a provider can examine you, take your blood pressure, measure your height and weight, and often draw blood for lab work during the same visit. Online, the review starts with a detailed intake you complete yourself: your health history, current medications, and goals. Depending on your state and the treatment, the provider may also meet with you by video or phone, and may ask for lab work before deciding.",
      },
      {
        type: "p",
        text: "That means online care depends on how complete and accurate your answers are. MedlinePlus notes that a provider who isn't your regular clinician may not have your full medical history, and that some problems can't be diagnosed without an in-person exam. Being thorough on the intake is one of the most useful things you can do.",
      },
      { type: "h2", text: "Who will you see?" },
      {
        type: "p",
        text: "In person, you may see a primary care clinician who already knows your history, or a specialist your clinician refers you to. Online, you're matched with a provider licensed in your state, who may be a physician, a nurse practitioner, or a physician assistant. You may not see the same person each time, so your care team and your patient portal hold the thread. You can [check any provider's license](/resources/check-provider-license) in a few minutes.",
      },
      { type: "h2", text: "How does follow-up work?" },
      {
        type: "p",
        text: "Office-based care usually means scheduled return visits, with phone calls or a patient portal in between. Online care usually runs through a patient portal, where you message your care team, report side effects, and ask about refills, with check-ins as your provider directs. Some people prefer the structure of office visits. Others prefer being able to send a question without booking an appointment.",
      },
      { type: "h2", text: "How do the medications differ?" },
      {
        type: "p",
        text: "Either way, a provider decides whether a medication is appropriate, and which one. In person, you usually fill a prescription at a local pharmacy. Online, a licensed pharmacy usually ships it to your door, and some medications ship cold. More on [whether telehealth can prescribe weight loss medication](/resources/weight-loss-medication-telehealth).",
      },
      {
        type: "p",
        text: "In both settings, ask whether what you're prescribed is an FDA-approved medication or a compounded one. Compounded medications are prepared by a licensed pharmacy for an individual patient and should be labeled plainly: Compounded. Not FDA-approved. The FDA does not review compounded drugs for safety, effectiveness, or quality. Here's how [compounding pharmacies are regulated](/resources/503a-vs-503b-pharmacy).",
      },
      { type: "h2", text: "How do cost and insurance compare?" },
      {
        type: "p",
        text: "Cost depends more on how you pay than on where you're seen. Many online weight care services are self-pay: you see the price before you commit, and they don't bill insurance. An office visit may be billed to your insurance, which may lower what you pay, though copays, deductibles, and coverage rules for weight medications vary widely by plan. Some people use an HSA or FSA card in either setting. Our guide to [what weight care costs without insurance](/resources/weight-and-longevity-care-cost) explains how self-pay pricing usually works.",
      },
      { type: "h2", text: "What about privacy?" },
      {
        type: "p",
        text: "The same federal privacy law applies in both settings. A medical practice that treats you, online or in an office, is generally a HIPAA covered entity, and so is the pharmacy that fills your prescription. Online care adds more companies to the picture, like the platform that runs the patient portal. Here's [who holds your health information with online care](/resources/telehealth-privacy-health-information).",
      },
      { type: "h2", text: "When is an in-person visit the better choice?" },
      {
        type: "ul",
        items: [
          "You have new, severe, or worsening symptoms. For an emergency, call 911.",
          "Your provider needs to examine you, or you need tests that can't be done remotely.",
          "You have several health conditions that need closely coordinated care.",
          "You'd simply rather talk face to face. That's a good reason on its own.",
        ],
      },
      {
        type: "p",
        text: "A responsible online provider will tell you when an office visit is the right step, and will decline to prescribe when a remote review isn't enough.",
      },
      { type: "h2", text: "When might online care fit?" },
      {
        type: "ul",
        items: [
          "You're comfortable describing your health history and current medications in detail.",
          "Getting to an office is hard because of distance, work, or caregiving.",
          "You want to see the price before you start.",
          "You'd like to message your care team between check-ins instead of booking visits.",
        ],
      },
      {
        type: "p",
        text: "Online care still isn't right for everyone, and fitting this list doesn't mean you'll be approved. That decision belongs to the provider.",
      },
      { type: "h2", text: "Can you use both?" },
      {
        type: "p",
        text: "Yes, and many people do. If you start care online, tell your regular clinician what you're taking, and keep your medication list current with both. MedlinePlus points out that after a virtual visit, it may be up to you to coordinate care with your regular provider, so share the details. Our step-by-step guide covers [how online weight care works](/resources/how-online-weight-care-works), from intake to delivery.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose, and prescriptions are filled by The Pharmacy Hub LLC, a licensed 503A compounding pharmacy. The treatments we currently offer are compounded medications, labeled Compounded. Not FDA-approved. We don't bill insurance, and you see the price before you pay. More on [who we are](/about).",
      },
    ],
    faqs: [
      {
        q: "Is online weight care as safe as in-person care?",
        a: "Safety depends on the service, not just the setting. A legitimate online service requires a real health review and a prescription from a provider licensed in your state, uses a licensed pharmacy, and tells you when you need to be seen in person. Our [checklist](/resources/how-to-choose-an-online-weight-clinic) shows how to check.",
      },
      {
        q: "Can an online provider ask for lab work?",
        a: "Yes. Depending on your health history, a provider may ask for lab work before deciding whether a treatment is appropriate.",
      },
      {
        q: "Do I need a video visit for online weight care?",
        a: "It depends on your state and the treatment. Some states require a live video or phone visit before certain medications can be prescribed, and others allow a provider to review your intake without one.",
      },
      {
        q: "Should I tell my regular clinician I'm getting care online?",
        a: "It's a good idea. Sharing your current medications with every clinician who treats you helps them avoid interactions and coordinate your care.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Telehealth", url: "https://medlineplus.gov/telehealth.html" },
      { label: "NIH / NIDDK: Choosing a Safe & Successful Weight-loss Program", url: "https://www.niddk.nih.gov/health-information/weight-management/choosing-a-safe-successful-weight-loss-program" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "MedlinePlus (NIH): Talking With Your Doctor", url: "https://medlineplus.gov/talkingwithyourdoctor.html" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { label: "FDA: How to Buy Medicines Safely From an Online Pharmacy", url: "https://www.fda.gov/consumers/consumer-updates/how-buy-medicines-safely-online-pharmacy" },
    ],
  },
  {
    slug: "telehealth-privacy-health-information",
    title: "Telehealth privacy: who holds your health information",
    seoTitle: "Telehealth privacy and your health information",
    dek: "Online care involves more than one company. Here's who holds what, what HIPAA does and doesn't cover, your rights, and the questions worth asking any telehealth service.",
    description:
      "Telehealth privacy explained: what HIPAA covers, who holds your health information in online care, your right to your records, and what to ask.",
    pillar: "Guides",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 7,
    topic: "Trust and safety",
    imageAlt: "A woman in an armchair by a bookshelf with a laptop on her lap",
    answer:
      "In online care, the medical practice that treats you is the HIPAA covered entity for your care, and the pharmacy that fills your prescription is covered too. Companies that handle your information for them, like a patient portal, must protect it under a business associate agreement. HIPAA gives you the right to see and get a copy of your records.",
    blocks: [
      {
        type: "p",
        text: "When you see a clinician in an office, it's fairly clear who has your records. Online care usually involves several companies: a medical practice, a pharmacy, a technology platform, a payment processor, and the website you started on. Each plays a different role, and the rules that protect your information depend on that role. Here's how it fits together.",
      },
      { type: "h2", text: "What does HIPAA protect?" },
      {
        type: "p",
        text: "HIPAA is the federal law that protects the privacy of your health information and your right to see and get a copy of your health record. It applies to covered entities: health plans, health care clearinghouses, and health care providers that handle certain transactions electronically, which includes most medical practices and pharmacies. It also applies to business associates, the companies that handle health information on a covered entity's behalf under a written agreement.",
      },
      { type: "h2", text: "What isn't covered by HIPAA?" },
      {
        type: "p",
        text: "HIPAA follows the organization, not the information. Health details you type into an app, a fitness tracker, a social media post, or a website that isn't acting for a covered entity may not be protected by HIPAA at all. Some states, including Washington, Nevada, and Connecticut, have their own consumer health data laws, and companies make promises in their privacy policies. It's worth knowing which kind of protection applies before you share something sensitive.",
      },
      { type: "h2", text: "Who holds your information in online care?" },
      { type: "p", text: "A typical telehealth service involves these roles:" },
      {
        type: "ul",
        items: [
          "The medical practice keeps your medical record and is the covered entity for your care.",
          "The pharmacy keeps your prescription record. Pharmacies are covered entities too.",
          "The platform runs the patient portal, intake, messaging, scheduling, and billing. When it does this for a practice, it works as a business associate under a written agreement.",
          "The payment processor handles your card details under its own privacy policy.",
          "The website may use cookies to understand visits and, where you allow it, to measure advertising.",
        ],
      },
      { type: "h2", text: "Who holds what with WellaraMD?" },
      {
        type: "p",
        text: "WellaraMD is not a medical practice or a pharmacy. Here is how the roles work for care through WellaraMD, as described in our [privacy policy](/privacy):",
      },
      {
        type: "ul",
        items: [
          "The practice that treats you, NVP Medical Group or MDSide, PLLC depending on your state, is your healthcare provider and the HIPAA covered entity for your care.",
          "The pharmacy that fills your prescription is a covered entity as well.",
          "MyDose Health, LLC provides the patient portal, scheduling, billing, and administrative services as the practice's business associate. MyDose.ai, LLC provides the underlying software platform.",
          "When WellaraMD or MyDose handles health information for a provider or pharmacy, it does so as a business associate under a business associate agreement, and only as HIPAA permits.",
          "The Notice of Privacy Practices for care through our platform partner is at [health.mydose.ai/notice-of-privacy-practices](https://health.mydose.ai/notice-of-privacy-practices).",
          "Card payments are processed by Stripe. WellaraMD does not store full card numbers.",
        ],
      },
      { type: "h2", text: "What does WellaraMD do, and not do, with your information?" },
      {
        type: "ul",
        items: [
          "We do not sell your personal or health information.",
          "We do not place advertising pixels on intake, checkout, or patient portal pages, and we do not share health information with advertising platforms.",
          "We never use your health information for marketing without your written authorization.",
          "Our marketing pages use cookies, including advertising cookies if you allow them. You can opt out at any time through cookie settings or by turning on Global Privacy Control in your browser.",
          "We and our partners use safeguards that include encryption in transit and at rest and role-based access controls. No system is completely secure, and no one can honestly promise otherwise.",
          "Our platform partner uses de-identified data, with all 18 HIPAA identifiers removed, to improve its clinical software and AI tools. De-identified data can't identify you and is not used for marketing.",
        ],
      },
      { type: "h2", text: "What are your rights under HIPAA?" },
      {
        type: "ul",
        items: [
          "See and get a copy of your records. The practice generally must act on your request within 30 days, with one possible 30-day extension.",
          "Ask for a correction if something in your record is wrong.",
          "Get the practice's Notice of Privacy Practices, which explains how it uses your information and how to exercise your rights.",
          "File a complaint with the practice, or with the US Department of Health and Human Services, if you believe your rights were violated.",
        ],
      },
      {
        type: "p",
        text: "Medical and pharmacy records are kept by the practice and the pharmacy for the periods that state and federal law require, so requests for your medical record go to them. The practice's Notice of Privacy Practices explains how to make one.",
      },
      { type: "h2", text: "What other privacy rights might you have?" },
      {
        type: "p",
        text: "Depending on where you live, state privacy laws may give you more rights, such as knowing what a company collects, correcting it, deleting it (subject to record-keeping rules), and opting out of targeted advertising. You can send these requests to WellaraMD at privacy@wellaramd.com.",
      },
      { type: "h2", text: "How can you protect your own information?" },
      {
        type: "ul",
        items: [
          "Send health questions through your patient portal, not regular email, text, or social media messages.",
          "Use your own device and a private network when you complete an intake or message your care team.",
          "Read a cookie banner before you click, and choose what you're comfortable with.",
          "Keep personal health details out of public reviews and comments.",
          "Ask for the Notice of Privacy Practices if you haven't seen it.",
        ],
      },
      { type: "h2", text: "What should you ask any telehealth service?" },
      {
        type: "ul",
        items: [
          "Which medical practice treats me, and is it the HIPAA covered entity?",
          "Who runs the patient portal, and is there a business associate agreement?",
          "Which pharmacy fills my prescription?",
          "Do you sell personal or health information?",
          "Do advertising pixels run on intake, checkout, or portal pages?",
          "How do I get a copy of my records?",
        ],
      },
      {
        type: "p",
        text: "A trustworthy service answers these in its privacy policy. For the rest of the checklist, see [how to choose an online weight care provider](/resources/how-to-choose-an-online-weight-clinic).",
      },
    ],
    faqs: [
      {
        q: "Is telehealth covered by HIPAA?",
        a: "When a telehealth visit is with a health care provider that is a HIPAA covered entity, yes. The practice must protect your health information, and companies that handle it for the practice must sign business associate agreements. Information you share with apps or websites outside that relationship may not be covered.",
      },
      {
        q: "Does WellaraMD sell my data?",
        a: "No. WellaraMD does not sell personal or health information, and does not share health information with advertising platforms.",
      },
      {
        q: "Who can see my intake answers?",
        a: "Your intake goes to the licensed provider who reviews it, through the patient portal run by our platform partner, MyDose, as the practice's business associate. It is shared with the pharmacy as needed to fill a prescription, and otherwise only as our [privacy policy](/privacy) describes.",
      },
      {
        q: "How do I get a copy of my medical records?",
        a: "HIPAA gives you the right to see and get a copy of your records from the practice that treats you, and the practice generally must act on your request within 30 days. Its Notice of Privacy Practices explains how to ask.",
      },
      {
        q: "Can I delete my information?",
        a: "You can ask WellaraMD to delete your personal information at privacy@wellaramd.com. Medical and pharmacy records are kept by providers and pharmacies for the periods the law requires, so some records can't be deleted on request.",
      },
    ],
    sources: [
      { label: "HealthIT.gov (ONC, HHS): Get It, Check It, Use It", url: "https://healthit.gov/get-it-check-it-use-it/" },
      { label: "eCFR: 45 CFR 160.103, Definitions", url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-160/subpart-A/section-160.103" },
      { label: "eCFR: 45 CFR 164.524, Access of individuals to protected health information", url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.524" },
      { label: "eCFR: 45 CFR 164.520, Notice of privacy practices", url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.520" },
      { label: "eCFR: 45 CFR 160.306, Complaints to the Secretary", url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-160/subpart-C/section-160.306" },
      { label: "MedlinePlus (NIH): Patient Rights", url: "https://medlineplus.gov/patientrights.html" },
    ],
  },
  {
    slug: "check-provider-license",
    title: "How to check a provider's license in your state",
    dek: "Every online prescription should come from a provider licensed where you are. Here's how to look up a physician, nurse practitioner, or physician assistant in a few minutes, for free.",
    description:
      "How to verify a telehealth provider's license: state board lookups for physicians, nurse practitioners and PAs, plus DocInfo, NCCPA and the NPI Registry.",
    pillar: "Guides",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 6,
    topic: "Trust and safety",
    imageAlt: "A woman in reading glasses looking at a tablet at her dining table",
    answer:
      "Find your provider's full name and credential, and note the state you'll be in during your visit. Then search that state's licensing board: the medical board for physicians, the board of nursing for nurse practitioners, and usually the medical board for physician assistants. Confirm the license is active. DocInfo, a free national search, can speed this up for physicians and physician assistants.",
    blocks: [
      {
        type: "p",
        text: "A license lookup takes a few minutes, costs nothing, and tells you more than any badge on a website. Every state publishes its licensing records, and a few national tools make them easier to search. Here's how to do it for each type of provider you might see online.",
      },
      { type: "h2", text: "Why does the state matter?" },
      {
        type: "p",
        text: "A provider must be licensed in the state where you are at the time of your visit, not just the state where they live or practice. If you're in Ohio during a telehealth visit, the provider needs an active license that covers Ohio. That's why a legitimate online service asks where you are and treats you only in states where its providers are licensed.",
      },
      { type: "h2", text: "What do you need before you search?" },
      {
        type: "ul",
        items: [
          "The provider's full name, as it appears on their license.",
          "Their credential: MD or DO for physicians; NP, APRN, or a similar title for nurse practitioners; and PA or PA-C for physician assistants.",
          "The state you'll be in during your visit.",
        ],
      },
      {
        type: "p",
        text: "If a service won't tell you which medical practice provides your care, treat that as a warning sign. Ask for your provider's name and credential, and you'll also find the prescriber's name on a prescription label.",
      },
      { type: "h2", text: "How do you check a physician's license?" },
      {
        type: "p",
        text: "Physicians, with MD or DO after their names, are licensed by state medical boards. Some states have a separate board for osteopathic physicians (DO). Every board offers a free online lookup, usually labeled license verification or license search.",
      },
      {
        type: "p",
        text: "For a faster start, [DocInfo.org](https://www.docinfo.org/), run by the Federation of State Medical Boards, searches across state boards for physicians and physician assistants. It shows where someone is licensed and whether any board has taken public action. Use it to find the states, then confirm the details on the board's own site.",
      },
      { type: "h2", text: "How do you check a nurse practitioner's license?" },
      {
        type: "p",
        text: "Nurse practitioners are advanced practice registered nurses (APRNs), licensed by each state's board of nursing. NCSBN, the national organization of state nursing boards, keeps a [list of every state board of nursing](https://www.ncsbn.org/membership/us-members/contact-bon.page) with links to each one.",
      },
      {
        type: "p",
        text: "Open your state's board of nursing site and use its license lookup. Search by name, and look for an APRN or nurse practitioner license, which some boards list separately from the RN license. In some states, nurse practitioners prescribe under a collaborative agreement with a physician. That's a state rule, and the board's site explains it.",
      },
      { type: "h2", text: "How do you check a physician assistant's license?" },
      {
        type: "p",
        text: "Physician assistants are licensed by the state, most often by the state medical board and in some states by a separate PA board. Search the board's lookup the same way you would for a physician, or start with DocInfo, which includes PAs.",
      },
      {
        type: "p",
        text: "You can also confirm national certification with NCCPA's [verification tool](https://portal.nccpa.net/verifypac). The PA-C credential means a PA has passed NCCPA's certification exam and keeps that certification current. Certification is not a license, so check the state board too.",
      },
      { type: "h2", text: "What can the NPI Registry tell you?" },
      {
        type: "p",
        text: "Most US clinicians who bill or prescribe have a National Provider Identifier, a 10-digit number. The federal [NPI Registry](https://npiregistry.cms.hhs.gov/) lets you search by name and see the provider type and practice location on file. An NPI is not a license, but a match helps confirm you've found the right person.",
      },
      { type: "h2", text: "What should you look for in the results?" },
      {
        type: "ul",
        items: [
          "The name and credential match what the service told you.",
          "The license type fits the role, for example an APRN license for a nurse practitioner.",
          "The status is active, not expired, inactive, suspended, or revoked.",
          "The license covers the state you'll be in during your visit.",
          "Any public actions. Many boards post orders or notes. Read what happened before deciding what it means to you.",
        ],
      },
      {
        type: "p",
        text: "If anything doesn't match, ask the service. A legitimate one will explain, and a mismatch it can't explain is a reason to look elsewhere.",
      },
      { type: "h2", text: "What if you can't find the provider?" },
      {
        type: "p",
        text: "Names don't always match exactly. Try a maiden or married name, a middle initial, or a shorter first name, and make sure you're searching the right board for the credential. Some boards list a nurse practitioner's APRN license separately from their RN license. If you still can't find a record, ask the service for the provider's license number and state, then search by number. A legitimate service can give you both.",
      },
      { type: "h2", text: "Should you check the pharmacy too?" },
      {
        type: "p",
        text: "Yes. Pharmacies are licensed by state boards of pharmacy, and the FDA's [BeSafeRx program](https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/locate-state-licensed-online-pharmacy) links to each state's lookup. The FDA advises against using an online pharmacy you can't confirm is licensed in the US. Our [checklist for choosing an online provider](/resources/how-to-choose-an-online-weight-clinic) covers the pharmacy and the rest, and here's [what LegitScript certification checks](/resources/legitscript-certification).",
      },
      { type: "h2", text: "Red flags" },
      {
        type: "ul",
        items: [
          "The service won't name the practice or the provider.",
          "The provider is licensed only in a different state from the one you'll be in during your visit.",
          "The license is expired, inactive, or restricted, with no explanation.",
          "The name or credential doesn't match any record.",
        ],
      },
      { type: "h2", text: "How does WellaraMD handle licensing?" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Care is provided by licensed providers, including physicians, nurse practitioners, and physician assistants, with NVP Medical Group or MDSide, PLLC, and you're treated only in a state where your provider is licensed. Prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy. The treatments we currently offer are compounded medications, labeled Compounded. Not FDA-approved. WellaraMD is LegitScript certified, and you can [verify it on LegitScript's site](https://www.legitscript.com/websites/?checker_keywords=wellaramd.com).",
      },
    ],
    faqs: [
      {
        q: "Can a provider licensed in another state treat me online?",
        a: "Only if they also hold a license that covers the state you're in during the visit. A license in their home state alone isn't enough.",
      },
      {
        q: "Is board certification different from a license?",
        a: "Yes. A license is issued by a state and is required to practice there. Board certification, such as NCCPA certification for physician assistants, is a separate credential from a national organization.",
      },
      {
        q: "What does it mean if a license shows a public action?",
        a: "It means a board took a formal step. That can range from a minor administrative matter to a serious restriction. Read the board's documents or ask the practice, then decide.",
      },
      {
        q: "Is checking a license free?",
        a: "Yes. State board lookups are free to search, and so are DocInfo, NCCPA's verification tool, and the NPI Registry.",
      },
    ],
    sources: [
      { label: "FSMB: DocInfo.org", url: "https://www.docinfo.org/" },
      { label: "NCSBN: Contact a U.S. Member (state boards of nursing)", url: "https://www.ncsbn.org/membership/us-members/contact-bon.page" },
      { label: "NCCPA: Verify PA Certification", url: "https://portal.nccpa.net/verifypac" },
      { label: "CMS: NPPES NPI Registry", url: "https://npiregistry.cms.hhs.gov/" },
      { label: "FDA BeSafeRx: Locate a State-Licensed Online Pharmacy", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/locate-state-licensed-online-pharmacy" },
    ],
  },
  {
    slug: "questions-to-ask-your-provider-glp1",
    title: "Questions to ask your provider about GLP-1 treatment",
    seoTitle: "Questions to ask about GLP-1 treatment",
    dek: "Your online visit is your chance to understand the plan. Here are the questions worth asking about the medication, side effects, follow-up, cost, and the pharmacy, and how to keep track of the answers.",
    description:
      "Questions to ask your provider about GLP-1 treatment: the medication, side effects, follow-up, cost, the pharmacy, and storage. A list to bring.",
    pillar: "Weight",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 7,
    topic: "GLP-1 medications",
    imageAlt: "A woman with wavy red hair on a phone call at a sunny window seat",
    answer:
      "Ask why a medication fits you, whether it's FDA-approved or compounded, how it's taken, and how your dose will be decided. Ask which side effects are common, which need a call right away, and what helps. Then ask about follow-up, monthly cost, refills, the pharmacy, and storage. Write the answers down.",
    blocks: [
      {
        type: "p",
        text: "Whether your visit is a video call, a phone call, or a review of your intake followed by messages, it's your chance to understand the plan before you start. These questions cover what matters most. You don't need to ask all of them. Pick the ones you can't already answer.",
      },
      { type: "h2", text: "How should you prepare?" },
      {
        type: "p",
        text: "Have your list of current medications, supplements, and allergies in front of you, along with your health history and any recent lab results. Write your questions down before the visit and keep notes during it. MedlinePlus also suggests being honest about your habits and symptoms, because a provider can only plan around what they know. Our guide to [how online weight care works](/resources/how-online-weight-care-works) covers what to have ready.",
      },
      { type: "h2", text: "Questions about the medication" },
      {
        type: "ul",
        items: [
          "Why is this medication a good fit for me, and were other options considered?",
          "Is it an FDA-approved medication or a compounded one? If it's compounded, what does that mean for me?",
          "How do I take it, and how often?",
          "How will my dose be decided, and how might it change over time?",
          "What should I do if I miss a dose?",
          "Could it interact with any of my other medications or supplements, including birth control?",
          "Is there anything I should know if I'm pregnant, breastfeeding, or planning a pregnancy?",
        ],
      },
      {
        type: "p",
        text: "If it's compounded, it should be labeled clearly: Compounded. Not FDA-approved. Compounded medications are prepared by a licensed pharmacy for an individual patient, and the FDA does not review them for safety, effectiveness, or quality. Here's how [tirzepatide and semaglutide differ](/resources/tirzepatide-vs-semaglutide), and how [compounding pharmacies are regulated](/resources/503a-vs-503b-pharmacy).",
      },
      {
        type: "p",
        text: "On birth control, MedlinePlus notes that tirzepatide may make hormonal birth control such as pills, patches, rings, and injections less effective, so tell your provider what you use. Our guide to [GLP-1 medications, birth control, and pregnancy](/resources/glp1-birth-control-pregnancy) has more.",
      },
      { type: "h2", text: "Questions about side effects" },
      {
        type: "ul",
        items: [
          "Which side effects are common, and when are they most likely?",
          "Which symptoms mean I should contact you right away?",
          "What can I do at home if I feel nauseated?",
          "Can you prescribe something for nausea if I need it?",
          "When should I stop taking it and contact you, or seek emergency care?",
          "How do I report a side effect?",
        ],
      },
      {
        type: "p",
        text: "Nausea, vomiting, diarrhea, constipation, and stomach pain are among the most common side effects of GLP-1 medications. Our guide to [nausea on a GLP-1](/resources/glp1-nausea) covers what may help and when to reach out. Anyone can also report a side effect to the FDA through its [MedWatch program](https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program).",
      },
      { type: "h2", text: "Questions about follow-up" },
      {
        type: "ul",
        items: [
          "How often will we check in, and how?",
          "What should I keep track of and tell you between check-ins?",
          "Will I need lab work, now or later?",
          "How soon can I expect a reply to a message, and who do I contact after hours?",
          "What should I share with my regular clinician?",
        ],
      },
      {
        type: "p",
        text: "For a medical emergency, call 911. A patient portal is for questions and updates, not emergencies.",
      },
      { type: "h2", text: "Questions about cost and refills" },
      {
        type: "ul",
        items: [
          "What will I pay each month, and does the price change if my dose changes?",
          "When am I charged for each refill?",
          "Is this a subscription, and how do I pause or cancel?",
          "Can I use an HSA or FSA card?",
        ],
      },
      {
        type: "p",
        text: "Clear answers up front prevent surprises later. Our guide to [what weight care costs without insurance](/resources/weight-and-longevity-care-cost) explains how self-pay pricing usually works, and WellaraMD's current prices are on our [plans and pricing page](/pricing).",
      },
      { type: "h2", text: "Questions about the pharmacy and delivery" },
      {
        type: "ul",
        items: [
          "Which pharmacy fills my prescription, and is it licensed?",
          "How is it shipped, and does it need to stay cold?",
          "What should I do if a package arrives damaged, late, or warm?",
          "How should I store it at home?",
          "How do I safely throw away used needles and supplies?",
        ],
      },
      {
        type: "p",
        text: "Storage instructions can differ from one product to another, so follow the instructions from your pharmacy. For used needles, the FDA says to place them in a sharps disposal container right away, never loose in the trash. Here's the FDA's guide to [using and disposing of sharps safely](https://www.fda.gov/medical-devices/consumer-products/safely-using-sharps-needles-and-syringes-home-work-and-travel).",
      },
      { type: "h2", text: "Questions about the long term" },
      {
        type: "ul",
        items: [
          "How will we decide whether to continue, change, or stop this medication?",
          "What happens if I want to stop?",
          "What habits around food, activity, and sleep should go alongside it?",
        ],
      },
      { type: "h2", text: "How do you keep track of the answers?" },
      {
        type: "p",
        text: "Write the answers down during the visit, or save the messages in your portal. If something isn't clear, ask the provider to explain it another way, or repeat it back in your own words to check that you understood. AHRQ's free [Question Builder](https://www.ahrq.gov/questions/question-builder/index.html) can help you put a list together beforehand. If you think of a question later, you can still ask it.",
      },
      { type: "h2", text: "The short version to bring" },
      {
        type: "ul",
        items: [
          "Why this medication, for me?",
          "Is it FDA-approved or compounded?",
          "How do I take it, and what if I miss a dose?",
          "Could it interact with anything I take?",
          "Which side effects need a call right away?",
          "When do we check in, and do I need labs?",
          "What does each month cost, and how do I cancel?",
          "Which pharmacy ships it, and how do I store it?",
        ],
      },
      { type: "h2", text: "How WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. A licensed provider with NVP Medical Group or MDSide, PLLC reviews your intake, and after your visit you can message your care team in your patient portal with questions, side effects, or refill requests. The treatments we currently offer are compounded medications, labeled Compounded. Not FDA-approved. A licensed provider decides what, if anything, is appropriate for you.",
      },
    ],
    faqs: [
      {
        q: "Can I ask questions after my visit?",
        a: "Yes. With WellaraMD, you can message your care team through your patient portal to ask questions, report side effects, or ask about refills.",
      },
      {
        q: "What if a provider doesn't prescribe a medication?",
        a: "Not everyone is approved, and that's part of responsible care. Ask what led to the decision, and whether an in-person visit or another option makes sense.",
      },
      {
        q: "Is it OK to ask whether a medication is compounded?",
        a: "Yes. You should always know whether a medication is FDA-approved or compounded. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality.",
      },
      {
        q: "Should I tell my regular clinician about a GLP-1 prescription?",
        a: "It's a good idea. Every clinician who treats you should have your current medication list, so they can watch for interactions and coordinate your care.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Talking With Your Doctor", url: "https://medlineplus.gov/talkingwithyourdoctor.html" },
      { label: "AHRQ: Questions Are the Answer", url: "https://www.ahrq.gov/questions/index.html" },
      { label: "AHRQ: Question Builder", url: "https://www.ahrq.gov/questions/question-builder/index.html" },
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "FDA: MedWatch, Safety Information and Adverse Event Reporting", url: "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program" },
      { label: "FDA: Safely Using Sharps (Needles and Syringes) at Home, at Work and on Travel", url: "https://www.fda.gov/medical-devices/consumer-products/safely-using-sharps-needles-and-syringes-home-work-and-travel" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    ],
  },
  {
    slug: "weight-loss-medication-telehealth",
    title: "Can you get weight loss medication through telehealth?",
    seoTitle: "Can telehealth prescribe weight loss medication?",
    dek: "What has to happen before an online provider can prescribe, which medications have stricter rules, how the pharmacy part works, and the red flags to walk away from.",
    description:
      "Can telehealth prescribe weight loss medication? What a provider must review first, state rules, which drugs have stricter limits, and red flags to avoid.",
    pillar: "Weight",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 6,
    topic: "Getting started",
    imageAlt: "A woman with a silver bob smiling during a video call at her home desk",
    answer:
      "Often, yes. A provider licensed in your state can prescribe weight loss medication after a telehealth review of your health, if it's appropriate for you. Some states require a video or phone visit first, and some medications carry stricter federal rules. A questionnaire with no real review isn't enough, and not everyone is approved.",
    blocks: [
      {
        type: "p",
        text: "Telehealth has made it possible to start weight care from home, and that includes prescription medication. But a prescription online follows the same basic rules as one written in an office. Here's what has to happen, which medications are treated differently, and how to tell a real service from a risky one.",
      },
      { type: "h2", text: "What has to happen before a prescription?" },
      {
        type: "p",
        text: "Three things. The provider must be licensed in the state where you are. They must actually review your health: your history, your current medications, and any conditions that could make a medication unsafe. And they have to decide that a medication is appropriate for you, which isn't guaranteed.",
      },
      {
        type: "p",
        text: "The Center for Connected Health Policy, which tracks state telehealth law, notes that most states consider an online questionnaire on its own inadequate for prescribing. Some states also require a live video or phone visit before certain prescriptions. A legitimate service follows the rules of your state, so the process can look a little different depending on where you live. Our guide to [how a telehealth weight loss consultation works](/resources/how-online-weight-care-works) walks through it step by step.",
      },
      { type: "h2", text: "Which medications can be prescribed through telehealth?" },
      {
        type: "p",
        text: "GLP-1 medications such as semaglutide and tirzepatide are prescription drugs, but they are not federally controlled substances. They don't appear on the DEA's list of controlled substances, so the extra federal limits on prescribing controlled drugs by telehealth don't apply to them. State rules still do.",
      },
      {
        type: "p",
        text: "Some older weight medications are different. A few are federally controlled substances, and federal rules for prescribing controlled substances by telehealth are stricter and have been changing. A service may handle those medications differently or not offer them at all.",
      },
      {
        type: "p",
        text: "Either way, a provider decides which medication, if any, fits you. Some are FDA-approved brand medications. Others are compounded by a licensed pharmacy, and compounded medications are not FDA-approved. Ask which one you're being prescribed. Our [GLP-1 explainer](/resources/glp1-for-weight-what-to-know) covers how these medications work.",
      },
      { type: "h2", text: "Who decides whether you're a candidate?" },
      {
        type: "p",
        text: "The provider does. NIH describes prescription weight management medication as an option for adults with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure or type 2 diabetes. But a number doesn't settle it. The provider weighs your whole health picture, and some people are better served by an in-person visit. See [online vs in-person weight care](/resources/online-vs-in-person-weight-care) for when an office visit makes more sense.",
      },
      { type: "h2", text: "How does the medication reach you?" },
      {
        type: "p",
        text: "A licensed pharmacy fills the prescription and usually ships it to you. FDA's BeSafeRx program lists what a safe online pharmacy does:",
      },
      {
        type: "ul",
        items: [
          "It always requires a prescription from a licensed prescriber.",
          "It's licensed by the state board of pharmacy where it operates.",
          "It has a licensed pharmacist available to answer questions.",
          "It lists a physical US address and a phone number.",
        ],
      },
      {
        type: "p",
        text: "Ask which pharmacy fills your prescription, and check its license. Our guide to [503A and 503B pharmacies](/resources/503a-vs-503b-pharmacy) explains the two kinds of compounding pharmacy.",
      },
      { type: "h2", text: "What are the red flags?" },
      {
        type: "p",
        text: "FDA lists warning signs for telehealth companies selling GLP-1 medications. Walk away if a service:",
      },
      {
        type: "ul",
        items: [
          "Doesn't require a health screening and a prescription from a licensed prescriber.",
          "Says a compounded drug is the same as an FDA-approved drug.",
          "Offers prices that seem too good to be true.",
          "Has no licensed prescriber available to answer questions after you get your medication.",
          "Sends medicine that looks different from what was pictured, or arrives damaged or without instructions.",
          "Sells products labeled \"for research use\" or \"not for human consumption\".",
        ],
      },
      {
        type: "p",
        text: "Our [checklist for choosing an online weight loss clinic](/resources/how-to-choose-an-online-weight-clinic) covers the rest, and you can [check a provider's license](/resources/check-provider-license) in a few minutes.",
      },
      { type: "h2", text: "When is an in-person visit the better route?" },
      {
        type: "ul",
        items: [
          "You're pregnant or planning a pregnancy. NIH advises against weight management medications during pregnancy or while planning one.",
          "You have new, severe, or worsening symptoms. For an emergency, call 911.",
          "Your provider needs to examine you, or you need tests that can't be done remotely.",
          "You have several health conditions that need closely coordinated care.",
        ],
      },
      {
        type: "p",
        text: "A responsible online provider will tell you when an office visit is the right step.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose, and you're treated only in a state where your provider is licensed. Prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy. The treatments we currently offer are compounded and not FDA-approved. You can see our [treatments](/treatments) and [plans and prices](/pricing) before you start.",
      },
    ],
    faqs: [
      {
        q: "Is it legal to get weight loss medication online?",
        a: "Yes, when a provider licensed in your state prescribes it after a real review of your health and a state-licensed pharmacy fills it. FDA warns against websites that sell prescription medication without a prescription.",
      },
      {
        q: "Do I need a video visit to get a GLP-1 online?",
        a: "It depends on your state and the medication. Some states require a live video or phone visit before certain prescriptions, and others allow a provider to review your intake without one. A legitimate service follows your state's rules.",
      },
      {
        q: "Can I get compounded semaglutide or tirzepatide through telehealth?",
        a: "Yes, if a licensed provider decides it's appropriate after reviewing your health. Compounded medications are not FDA-approved. See [compounded semaglutide](/treatments/semaglutide) and [compounded tirzepatide](/treatments/tirzepatide) for the options WellaraMD offers.",
      },
      {
        q: "What if I'm not approved?",
        a: "That's the review doing its job. A provider may suggest an in-person visit or a different approach. With WellaraMD, you aren't charged for medication unless a provider approves it. See [plans and prices](/pricing) for how billing works.",
      },
    ],
    sources: [
      { label: "Center for Connected Health Policy: Online Prescribing", url: "https://www.cchpca.org/topic/online-prescribing/" },
      { label: "DEA Diversion Control: Controlled Substances, Alphabetical Order", url: "https://www.deadiversion.usdoj.gov/schedules/orangebook/c_cs_alpha.pdf" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "FDA BeSafeRx: Considering an Online Pharmacy?", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/considering-online-pharmacy" },
      { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
    ],
  },
  {
    slug: "glp1-birth-control-pregnancy",
    title: "GLP-1 medications, birth control, and pregnancy",
    dek: "What NIH says about GLP-1 medications if you're planning a pregnancy, become pregnant, are breastfeeding, or use hormonal birth control, and what to tell your provider.",
    description:
      "GLP-1 medications and pregnancy, breastfeeding, and birth control: what NIH says, when semaglutide is stopped, and how tirzepatide affects the pill.",
    pillar: "Weight",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 5,
    topic: "GLP-1 medications",
    imageAlt: "A woman with long braids sitting on a porch swing with a mug of tea",
    answer:
      "Tell your provider if you're pregnant, planning a pregnancy, or breastfeeding before you start a GLP-1. NIH says not to take weight management medications during pregnancy or while planning one. MedlinePlus says tirzepatide may make hormonal birth control less effective for a time, and that semaglutide is stopped 2 months before a planned pregnancy.",
    blocks: [
      {
        type: "p",
        text: "GLP-1 medications are prescribed to many women of childbearing age, so questions about pregnancy and birth control come up often. Here's what NIH's consumer health pages say, and what to raise with your provider.",
      },
      { type: "h2", text: "Why does your provider ask about pregnancy?" },
      {
        type: "p",
        text: "Because these medications aren't meant for pregnancy. NIH's weight management guidance is direct: don't take weight management medications during pregnancy or if you're planning a pregnancy, because they may harm a developing baby. That's why a careful intake asks about pregnancy, and why it matters to answer honestly.",
      },
      { type: "h2", text: "What if you're planning a pregnancy?" },
      {
        type: "p",
        text: "Tell your provider as early as you can, so you can plan together. For semaglutide injection, MedlinePlus says your provider will tell you to stop the medication 2 months before a planned pregnancy. The MedlinePlus page for tirzepatide asks you to tell your provider if you plan to become pregnant, and your provider will advise you on timing.",
      },
      { type: "h2", text: "What if you become pregnant while taking one?" },
      {
        type: "p",
        text: "Contact your provider right away. Both MedlinePlus pages, for semaglutide and for tirzepatide, say to call right away if you become pregnant while using the medication. Don't wait for your next check-in.",
      },
      { type: "h2", text: "Does tirzepatide affect birth control?" },
      {
        type: "p",
        text: "It can. MedlinePlus notes that tirzepatide may make hormonal birth control less effective, including pills, patches, rings, and injections. Your provider may suggest using another type of birth control for a time after you start tirzepatide or change your dose.",
      },
      {
        type: "p",
        text: "The MedlinePlus page for semaglutide doesn't list a birth control interaction. Either way, tell your provider about every medication you take, including birth control. Our guide to [tirzepatide vs semaglutide](/resources/tirzepatide-vs-semaglutide) covers other differences between the two.",
      },
      { type: "h2", text: "What about breastfeeding?" },
      {
        type: "p",
        text: "NIH says weight loss medications are not recommended while breastfeeding, and both MedlinePlus pages ask you to tell your provider if you are breastfeeding. Your provider can talk through your options and when it may make sense to revisit treatment.",
      },
      { type: "h2", text: "Does this apply to compounded versions?" },
      {
        type: "p",
        text: "This guidance comes from NIH pages about the medications themselves. Compounded GLP-1 medications are not FDA-approved, and the FDA doesn't review them for safety, effectiveness, or quality. Ask your provider how this guidance applies to the specific medication you're prescribed.",
      },
      { type: "h2", text: "What should you tell your provider?" },
      {
        type: "ul",
        items: [
          "Whether you're pregnant, could be pregnant, or are trying to become pregnant.",
          "Whether you're breastfeeding.",
          "Which birth control you use, including pills, patches, rings, injections, or an IUD.",
          "Any change in those plans after you start.",
        ],
      },
      {
        type: "p",
        text: "For more to bring to an appointment, see our [questions to ask your provider about GLP-1 treatment](/resources/questions-to-ask-your-provider-glp1).",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose. If you become pregnant or start planning a pregnancy after you begin treatment, message your care team through your patient portal right away. The treatments we currently offer are compounded and not FDA-approved.",
      },
    ],
    faqs: [
      {
        q: "Can I take a GLP-1 while trying to get pregnant?",
        a: "NIH advises against taking weight management medications while you're planning a pregnancy. Talk with your provider about when to stop. For semaglutide, MedlinePlus says it's stopped 2 months before a planned pregnancy.",
      },
      {
        q: "Does semaglutide affect birth control pills?",
        a: "The MedlinePlus page for semaglutide doesn't list a birth control interaction. Tirzepatide's page does. Tell your provider about every medication you take, including birth control.",
      },
      {
        q: "Can I take a GLP-1 while breastfeeding?",
        a: "NIH says weight loss medications are not recommended while breastfeeding. Tell your provider if you're breastfeeding before you start.",
      },
      {
        q: "What should I do if I get pregnant on a GLP-1?",
        a: "Contact your provider right away. Both MedlinePlus pages give the same instruction.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
    ],
  },
  {
    slug: "what-to-eat-on-a-glp1",
    title: "What to eat on a GLP-1: protein, fluids, and smaller meals",
    seoTitle: "What to eat on a GLP-1 medication",
    dek: "When your appetite is smaller, each meal matters more. What a 2025 joint nutrition advisory recommends on protein, fluids, fiber, meal size, and activity.",
    description:
      "What to eat on a GLP-1: protein first, enough fluids, fiber from food, smaller meals, and strength training, from a 2025 joint nutrition advisory.",
    pillar: "Weight",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 6,
    topic: "GLP-1 medications",
    imageAlt: "A woman choosing leafy greens at an outdoor farmers market",
    answer:
      "Many people eat less on a GLP-1, so each meal matters more. A 2025 joint nutrition advisory for people on these medications emphasizes enough protein, eaten first in a meal, plus fluids, fiber from food, smaller and more frequent meals, and regular strength training. Your provider or a dietitian can tailor this to you.",
    blocks: [
      {
        type: "p",
        text: "GLP-1 medications reduce appetite for many people. That can make it easier to eat less, but it also makes it easier to fall short on protein, fluids, and nutrients. In 2025, four nutrition and obesity medicine groups published a joint advisory on eating well during GLP-1 treatment. Here are its main points, in plain terms.",
      },
      { type: "h2", text: "Why do food choices matter more on a GLP-1?" },
      {
        type: "p",
        text: "When you're eating smaller amounts, there's less room for foods that don't pull their weight. The advisory focuses on getting enough protein and nutrients from less food, staying hydrated, and managing digestive side effects. NIH is clear that weight management medications don't replace healthy eating and physical activity. They're meant to work alongside them.",
      },
      { type: "h2", text: "How much protein do you need?" },
      {
        type: "p",
        text: "It depends on you, so ask your provider or a dietitian for a number. For reference, the advisory notes that the general recommended intake is 0.8 grams of protein per kilogram of body weight per day, and that higher targets, such as 1.2 to 1.6 g/kg a day, have been proposed during active weight reduction. It also mentions about 80 to 120 grams a day as an alternative way to think about it.",
      },
      {
        type: "p",
        text: "One practical tip from the advisory: eat protein-rich foods first in a meal, so you're more likely to get enough before you feel full. Good sources include eggs, Greek yogurt, fish, chicken, tofu, beans, and lentils.",
      },
      { type: "h2", text: "How much should you drink?" },
      {
        type: "p",
        text: "Enough to stay well hydrated. The advisory stresses adequate fluids and preventing dehydration, without setting one number for everyone. Fluids matter even more if you have vomiting or diarrhea. If you can't keep fluids down, contact your care team.",
      },
      { type: "h2", text: "What about fiber?" },
      {
        type: "p",
        text: "Fiber from food, along with fluids, can help with constipation, a common side effect. The advisory suggests increasing fiber gradually rather than all at once. If you're nauseated in the first few days of treatment, it suggests going easy on fatty or very high fiber foods until you feel better. More in our guide to [constipation on a GLP-1](/resources/glp1-constipation).",
      },
      { type: "h2", text: "Should you eat smaller meals?" },
      {
        type: "p",
        text: "Yes, for many people. The advisory recommends smaller, more frequent meals at consistent times instead of large ones. Large meals are more likely to leave you uncomfortably full or nauseated. For more on that, see our guide to [nausea on a GLP-1](/resources/glp1-nausea).",
      },
      { type: "h2", text: "Which foods and drinks are harder?" },
      {
        type: "p",
        text: "Greasy, fried, and heavily processed foods are common culprits when you're nauseated, according to MedlinePlus. The advisory also suggests keeping alcohol to a minimum. Everyone is different, so notice what sits well with you and adjust.",
      },
      { type: "h2", text: "Do you need vitamins or supplements?" },
      {
        type: "p",
        text: "Maybe. The advisory says a provider may consider certain supplements for some people, such as vitamin D, calcium, or a multivitamin, depending on their diet and health. Don't start supplements on your own. Ask your provider first, especially if you take other medications.",
      },
      { type: "h2", text: "Does exercise matter too?" },
      {
        type: "p",
        text: "Yes. The advisory pairs nutrition with activity: strength training at least three times a week, plus at least 150 minutes of moderate aerobic activity a week, to help preserve muscle and bone. Start where you are, and check with your provider before a big change in activity.",
      },
      { type: "h2", text: "When should you contact your care team?" },
      {
        type: "p",
        text: "If you can't keep fluids down, or you have severe or ongoing stomach pain, contact your care team right away or get emergency care. Our [GLP-1 guide](/resources/glp1-for-weight-what-to-know) lists the symptoms that need attention right away. It's also worth checking in if eating enough feels hard most days.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "Through WellaraMD, you can message your care team in your patient portal if you're having trouble eating, staying hydrated, or managing side effects. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose. The treatments we currently offer are compounded and not FDA-approved. More on [how GLP-1 medications work](/resources/glp1-for-weight-what-to-know).",
      },
    ],
    faqs: [
      {
        q: "Do I have to change my diet on a GLP-1?",
        a: "NIH says weight management medications work best alongside healthy eating and physical activity, not instead of them. Your provider or a dietitian can help you decide what changes fit you.",
      },
      {
        q: "How much water should I drink on a GLP-1?",
        a: "The advisory doesn't set one number for everyone. Aim to stay well hydrated, drink more if you have vomiting or diarrhea, and contact your care team if you can't keep fluids down.",
      },
      {
        q: "Can I drink alcohol on a GLP-1?",
        a: "The advisory suggests keeping alcohol to a minimum. Ask your provider what's right for you.",
      },
      {
        q: "What should I eat first in a meal?",
        a: "Protein-rich foods. The advisory suggests eating them first so you're more likely to get enough before you feel full.",
      },
    ],
    sources: [
      { label: "Nutritional priorities to support GLP-1 therapy for obesity: a joint advisory (ACLM, ASN, OMA, The Obesity Society), Obesity 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12304835/" },
      { label: "MedlinePlus (NIH): When you have nausea and vomiting", url: "https://medlineplus.gov/ency/patientinstructions/000122.htm" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
    ],
  },
  {
    slug: "compounded-glp1-safety",
    title: "Compounded GLP-1s: what to check before you start",
    seoTitle: "Compounded GLP-1 safety: what to check first",
    dek: "Compounded GLP-1 medications aren't FDA-approved, so a few checks are on you. The pharmacy, the label, measuring your dose, storage, and the red flags FDA warns about.",
    description:
      "Compounded GLP-1s are not FDA-approved. How to check the pharmacy and label, measure your dose correctly, store vials, and spot FDA's red flags.",
    pillar: "Guides",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMins: 6,
    topic: "Trust and safety",
    imageAlt: "A woman with auburn hair taking notes during a phone call at a sunlit desk",
    answer:
      "Compounded GLP-1 medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. If your provider prescribes one, check that a state-licensed pharmacy fills it for you by name, that you know exactly how to measure your dose, and that you follow the storage instructions.",
    blocks: [
      {
        type: "p",
        text: "A compounded medication is prepared by a licensed pharmacy for an individual patient. That makes a few safety checks your job as well as your provider's. Here are the ones the FDA highlights.",
      },
      { type: "h2", text: "What does \"compounded\" mean?" },
      {
        type: "p",
        text: "A compounded medication is prepared by a licensed pharmacy for an individual patient, based on a prescription. Compounded medications are not FDA-approved, and the FDA doesn't review them for safety, effectiveness, or quality before they're sold. FDA says a compounded drug may be appropriate when a patient's medical need can't be met by an FDA-approved drug. Our guide to [503A and 503B pharmacies](/resources/503a-vs-503b-pharmacy) explains the two kinds of compounding.",
      },
      { type: "h2", text: "How do you check the pharmacy?" },
      {
        type: "p",
        text: "Ask which pharmacy fills your prescription, then check that it's licensed by the state board of pharmacy. FDA's BeSafeRx program says a safe pharmacy always requires a prescription, has a licensed pharmacist available, and lists a physical US address and phone number.",
      },
      {
        type: "p",
        text: "When your medication arrives, check the label. The pharmacy named on it should be the pharmacy that filled your prescription, and the label should have your name and directions for use. FDA warns about labels with spelling errors, wrong pharmacy addresses, or a pharmacy name you suspect is fake.",
      },
      { type: "h2", text: "How do you measure your dose correctly?" },
      {
        type: "p",
        text: "This is where FDA has seen real harm. In a 2024 alert, FDA reported patients taking 5 to 20 times their intended dose of compounded semaglutide from multiple-dose vials. The causes were confusion between milligrams, milliliters, and \"units\", and syringes much larger than the dose. In one example FDA gives, patients meant to draw 5 units (0.05 mL) drew 50 units instead. Some needed hospital care.",
      },
      { type: "p", text: "Before your first dose:" },
      {
        type: "ul",
        items: [
          "Make sure you know your dose in the units your syringe uses.",
          "Use a syringe that matches your dose, as your provider or pharmacist directs.",
          "Ask your provider or pharmacist to walk you through measuring it.",
          "If anything is unclear, don't guess. Ask before you inject.",
        ],
      },
      { type: "h2", text: "How should you store it?" },
      {
        type: "p",
        text: "Follow your pharmacy's instructions first. FDA generally recommends using multiple-dose vials of sterile medication within 28 days of first use, because the risk of contamination rises after that. FDA also recommends not using any injectable GLP-1 that arrives warm or without enough refrigeration, because heat can affect its quality. If a delivery arrives warm, contact the pharmacy before using it.",
      },
      { type: "h2", text: "What are the red flags?" },
      { type: "p", text: "FDA lists warning signs, including a company that:" },
      {
        type: "ul",
        items: [
          "Doesn't require a screening and a prescription from a licensed prescriber.",
          "Claims a compounded drug is the same as an FDA-approved drug.",
          "Offers deep discounts or prices that seem too good to be true.",
          "Sends medicine that looks different from what you expected, or that arrives damaged or without instructions.",
          "Has no licensed prescriber available to answer questions after you receive it.",
        ],
      },
      {
        type: "p",
        text: "FDA also warns about products sold \"for research purposes\" or \"not for human consumption\". Those aren't meant for people, whatever the website says.",
      },
      { type: "h2", text: "When should you contact your care team?" },
      {
        type: "ul",
        items: [
          "You're not sure how much to draw up, or your syringe doesn't match your instructions.",
          "You think you took more than your prescribed dose. If you feel very unwell, get emergency care.",
          "Your delivery arrived warm, damaged, or without instructions.",
          "You have side effects that worry you.",
        ],
      },
      {
        type: "p",
        text: "FDA also encourages patients to report side effects or quality problems with any medication through its MedWatch program, online.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is a telehealth company, not a medical practice or a pharmacy. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose. Prescriptions are filled by The Pharmacy Hub LLC in Miami, Florida, a licensed 503A compounding pharmacy. The treatments we currently offer are compounded and not FDA-approved. WellaraMD is LegitScript certified, and you can [verify it on LegitScript's site](" + LEGITSCRIPT_VERIFY + "). If anything about your dose or syringe is unclear, message your care team before you take it.",
      },
    ],
    faqs: [
      {
        q: "Is a compounded GLP-1 the same as an FDA-approved one?",
        a: "No. Compounded medications are not FDA-approved, and the FDA doesn't review them for safety, effectiveness, or quality. A provider can tell you whether a compounded or an FDA-approved medication is appropriate for you.",
      },
      {
        q: "Why does the dose say \"units\"?",
        a: "Many syringes are marked in units, while prescriptions may be written in milligrams or milliliters. FDA has warned that mixing these up has caused serious overdoses. Ask your provider or pharmacist to show you exactly where to draw to.",
      },
      {
        q: "How long can I use a multiple-dose vial?",
        a: "Follow your pharmacy's instructions. FDA generally recommends using multiple-dose vials of sterile medication within 28 days of first use, because the risk of contamination rises after that.",
      },
      {
        q: "What should I do if my medication arrives warm?",
        a: "Don't use it. Contact the pharmacy. FDA recommends against using an injectable GLP-1 that arrives warm or without enough refrigeration.",
      },
    ],
    sources: [
      { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
      { label: "FDA: Dosing errors associated with compounded injectable semaglutide products", url: "https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded" },
      { label: "FDA BeSafeRx: Considering an Online Pharmacy?", url: "https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/considering-online-pharmacy" },
    ],
  },
  {
    slug: "hsa-fsa-glp1-medication",
    title: "Can you use an HSA or FSA for GLP-1 medication?",
    dek: "What the IRS says about paying for prescription weight medication with an HSA or FSA, what your plan will ask for, and the questions IRS guidance doesn't answer.",
    description:
      "Can you use an HSA or FSA for GLP-1 medication? What IRS rules say about prescribed drugs and weight-loss treatment, and what your plan will need.",
    pillar: "Guides",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMins: 5,
    topic: "Getting started",
    imageAlt: "A woman on a window seat reviewing papers with a pen and a small calculator",
    answer:
      "Possibly. IRS rules let HSA and FSA funds pay for prescribed medicines, and for weight-loss treatment when it treats a specific disease a physician has diagnosed, such as obesity. But your plan decides what it reimburses and what proof it needs. Keep your receipts, and check with your plan administrator before you count on it.",
    blocks: [
      {
        type: "p",
        text: "Health savings accounts (HSAs) and flexible spending accounts (FSAs) let you pay for medical care with pre-tax money. Whether that includes GLP-1 medication depends on IRS rules and on your plan. Here's what the IRS says, and what it doesn't.",
      },
      { type: "h2", text: "What does the IRS count as a medical expense?" },
      {
        type: "p",
        text: "IRS Publication 502 includes amounts you pay for prescribed medicines and drugs. It defines a prescribed drug as one that requires a prescription by a doctor for its use by an individual. It also includes payments for medical services from physicians and other licensed medical practitioners. HSAs and health FSAs generally follow the same definition of medical care, as IRS Publication 969 explains.",
      },
      { type: "h2", text: "What about weight loss specifically?" },
      {
        type: "p",
        text: "The IRS draws a line between treatment and general health. Publication 502 counts amounts you pay to lose weight when it's treatment for a specific disease diagnosed by a physician, such as obesity, hypertension, or heart disease. It doesn't count weight loss for appearance, general health, or a sense of well-being.",
      },
      {
        type: "p",
        text: "The IRS's own FAQ on HSAs and FSAs says the same about weight-loss programs: they can be paid or reimbursed only if the program treats a specific disease diagnosed by a physician.",
      },
      {
        type: "p",
        text: "IRS guidance doesn't name GLP-1 medications. A prescription medication falls under its rules for prescribed drugs, but whether a specific purchase qualifies depends on your situation and on your plan.",
      },
      { type: "h2", text: "What about compounded medications?" },
      {
        type: "p",
        text: "IRS guidance doesn't mention compounded medications either way. Compounded medications are not FDA-approved, and the FDA doesn't review them for safety, effectiveness, or quality. If you plan to use HSA or FSA funds, ask your plan administrator how it treats a compounded prescription before you pay.",
      },
      { type: "h2", text: "What will your plan need from you?" },
      {
        type: "p",
        text: "Records. For a health FSA, Publication 969 says you need a written statement from an independent third party showing the expense and its amount, plus a statement that no other plan has paid it. For an HSA, you must keep records that show the money went to qualified medical expenses.",
      },
      {
        type: "p",
        text: "Some plans ask for more documentation than others, so check with your plan administrator. Keep the receipts and order confirmations you receive.",
      },
      { type: "h2", text: "Is there anything to watch out for?" },
      {
        type: "p",
        text: "Yes. The IRS has warned about companies that say a doctor's note can turn general health and wellness costs into medical expenses. It says a note based only on self-reported information doesn't do that. Be wary of anyone promising that a purchase is \"HSA eligible\" without knowing your plan.",
      },
      { type: "h2", text: "Does the consultation fee count?" },
      {
        type: "p",
        text: "Publication 502 includes payments for medical services from licensed practitioners, but IRS guidance doesn't address telehealth fees specifically. Ask your plan administrator.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "WellaraMD is self-pay and doesn't bill insurance. You may be able to use an HSA or FSA card, depending on your plan. You can see every plan's price on our [plans and pricing page](/pricing) before you start, and our guide to [what weight care costs without insurance](/resources/weight-and-longevity-care-cost) explains how self-pay pricing works. The treatments we currently offer are compounded and not FDA-approved.",
      },
      {
        type: "p",
        text: "This guide is general information, not tax advice. For your situation, ask your plan administrator or a tax professional.",
      },
    ],
    faqs: [
      {
        q: "Does a GLP-1 prescription automatically qualify for HSA or FSA?",
        a: "Not automatically. IRS rules count prescribed medicines, and weight-loss treatment for a specific disease diagnosed by a physician, but your plan decides what it reimburses. Check with your plan administrator.",
      },
      {
        q: "Do I need a letter of medical necessity?",
        a: "The IRS publications don't require one by name. They require records showing the expense. Some plans ask for extra documentation, so check with your administrator.",
      },
      {
        q: "Can I use an HSA or FSA card with WellaraMD?",
        a: "You may be able to, depending on your plan. Keep your receipts and order confirmations.",
      },
      {
        q: "Is this tax advice?",
        a: "No. It's general information from IRS publications. Ask your plan administrator or a tax professional about your situation.",
      },
    ],
    sources: [
      { label: "IRS Publication 502, Medical and Dental Expenses", url: "https://www.irs.gov/publications/p502" },
      { label: "IRS Publication 969, Health Savings Accounts and Other Tax-Favored Health Plans", url: "https://www.irs.gov/publications/p969" },
      { label: "IRS: Frequently asked questions about medical expenses related to nutrition, wellness, and general health", url: "https://www.irs.gov/individuals/frequently-asked-questions-about-medical-expenses-related-to-nutrition-wellness-and-general-health" },
      { label: "IRS alert: Beware of companies misrepresenting nutrition, wellness and general health expenses as medical care", url: "https://www.irs.gov/newsroom/irs-alert-beware-of-companies-misrepresenting-nutrition-wellness-and-general-health-expenses-as-medical-care-for-fsas-hsas-hras-and-msas" },
    ],
  },
  {
    slug: "glp1-constipation",
    title: "Constipation on a GLP-1: what may help",
    dek: "Constipation is one of the most common GLP-1 side effects. Everyday steps from NIH and a 2025 nutrition advisory, when to ask about a laxative, and when to get care right away.",
    description:
      "Constipation on a GLP-1: fluids, fiber added slowly, activity, and bathroom habits that may help, plus when to call your provider or get care right away.",
    pillar: "Weight",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMins: 5,
    topic: "GLP-1 medications",
    imageAlt: "A woman doing a gentle stretch on a yoga mat in a bright living room",
    answer:
      "Constipation is a common GLP-1 side effect. NIH and a 2025 nutrition advisory suggest drinking enough fluids, adding fiber from food gradually, staying active, and going when you feel the urge. Talk to your provider before using a laxative, and get care right away for severe stomach pain, vomiting, or blood in your stool.",
    blocks: [
      {
        type: "p",
        text: "Most talk about GLP-1 side effects focuses on nausea, but constipation is common too. Here's what NIH's consumer health pages and a 2025 joint nutrition advisory suggest, and when it's time to call your care team.",
      },
      { type: "h2", text: "How common is it?" },
      {
        type: "p",
        text: "Fairly common. The MedlinePlus pages for semaglutide and tirzepatide both list constipation as a possible side effect, and the 2025 advisory reports constipation in 17% to 24% of people in clinical trials of GLP-1 medications. The advisory says it should be managed early, not left to build up.",
      },
      { type: "h2", text: "What may help day to day?" },
      {
        type: "p",
        text: "These are general steps from NIH. They don't replace advice from your provider.",
      },
      {
        type: "ul",
        items: [
          "Drink enough fluids. MedlinePlus suggests 8 to 10 cups a day for constipation, unless your provider has told you otherwise.",
          "Add fiber from food, slowly. Fruits, vegetables, beans, and whole grains help, and the advisory mentions prunes and dried fruit. Adding fiber too fast can cause bloating and gas.",
          "Stay active. NIDDK lists regular physical activity among the steps that help.",
          "Build a routine. Go when you feel the urge, and try to go at the same time each day. NIDDK suggests trying 15 to 45 minutes after breakfast.",
        ],
      },
      { type: "h2", text: "Can your food choices make it worse?" },
      {
        type: "p",
        text: "They can. The advisory notes that very high protein or high fat meals may make constipation worse for some people. If you're focusing on protein, balance it with fiber and fluids. Our guide to [what to eat on a GLP-1](/resources/what-to-eat-on-a-glp1) covers protein, fluids, and meal size.",
      },
      { type: "h2", text: "What about laxatives and supplements?" },
      {
        type: "p",
        text: "Ask your provider first. NIDDK says a health care professional may recommend a laxative for a short time and tell you which type to use, and MedlinePlus advises taking a laxative only as often as your provider recommends. The advisory notes that if diet changes aren't enough, a provider may suggest options such as a fiber supplement, a stool softener, or another over-the-counter laxative.",
      },
      { type: "h2", text: "Can anti-nausea medication make it worse?" },
      {
        type: "p",
        text: "It can. The advisory notes that anti-nausea medications such as ondansetron can make constipation worse. Some GLP-1 plans include ondansetron to help with nausea. If constipation starts or gets worse, tell your provider. For nausea itself, see our guide to [nausea on a GLP-1](/resources/glp1-nausea).",
      },
      { type: "h2", text: "When should you call your care team?" },
      { type: "p", text: "Contact your care team if you:" },
      {
        type: "ul",
        items: [
          "Haven't had a bowel movement in 3 days.",
          "Are bloated or have stomach pain.",
          "Have nausea or are vomiting.",
          "See blood in your stool.",
        ],
      },
      {
        type: "p",
        text: "Get care right away for severe stomach pain that won't go away, especially if it spreads to your back, if you can't pass gas or stool, or if you're vomiting. The prescribing information for semaglutide and tirzepatide lists rare reports of bowel blockage (ileus) after the medications came to market, which is why these symptoms matter. For an emergency, call 911.",
      },
      { type: "h2", text: "Does this apply to compounded versions?" },
      {
        type: "p",
        text: "This guidance comes from NIH pages and medication information about the medications themselves. Compounded GLP-1 medications are not FDA-approved, and the FDA doesn't review them for safety, effectiveness, or quality. Ask your provider how this applies to the medication you're prescribed.",
      },
      { type: "h2", text: "A note on how WellaraMD fits in" },
      {
        type: "p",
        text: "Through WellaraMD, you can message your care team in your patient portal about constipation or any other side effect. Licensed providers with NVP Medical Group or MDSide, PLLC review every intake through our platform partner, MyDose. The treatments we currently offer are compounded and not FDA-approved.",
      },
    ],
    faqs: [
      {
        q: "Is constipation a common GLP-1 side effect?",
        a: "Yes. MedlinePlus lists it for both semaglutide and tirzepatide, and the 2025 advisory reports it in 17% to 24% of people in clinical trials.",
      },
      {
        q: "What should I eat if I'm constipated on a GLP-1?",
        a: "Add fiber from food slowly, drink enough fluids, and balance high protein meals with fiber. See [what to eat on a GLP-1](/resources/what-to-eat-on-a-glp1).",
      },
      {
        q: "Can I take a laxative?",
        a: "Ask your provider first. They can tell you whether one makes sense and which type.",
      },
      {
        q: "When is constipation an emergency?",
        a: "Get care right away for severe stomach pain that won't go away, if you can't pass gas or stool, or if you're vomiting. Call 911 for an emergency.",
      },
    ],
    sources: [
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
      { label: "MedlinePlus (NIH): Constipation, self-care", url: "https://medlineplus.gov/ency/patientinstructions/000120.htm" },
      { label: "NIH / NIDDK: Treatment for Constipation", url: "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/treatment" },
      { label: "NIH / NIDDK: Symptoms & Causes of Constipation", url: "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes" },
      { label: "Nutritional priorities to support GLP-1 therapy for obesity: a joint advisory (ACLM, ASN, OMA, The Obesity Society), Obesity 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12304835/" },
      { label: "DailyMed (NLM): semaglutide injection prescribing information", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" },
      { label: "DailyMed (NLM): tirzepatide injection prescribing information", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
