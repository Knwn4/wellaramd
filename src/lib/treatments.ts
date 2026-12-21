/**
 * WellaraMD treatment pages (/treatments/<slug>): one page per active ingredient,
 * listing the formulations the MyDose catalog actually sells.
 *
 * Compliance (telehealth-launch skill, legitscript-compliance.md + seo.md):
 *  - Every formulation is compounded: "Compounded. Not FDA-approved." on the page,
 *    on every card (COMPOUNDED_LABEL) and in the notes, plus COMPOUNDER_NOTE.
 *  - No results, timelines, pounds, before/after, "best", dosing charts or
 *    calculators. No claims about what an add-on (B12, B6, ondansetron) does
 *    beyond naming it.
 *  - Brand names only inside the "same as? No" FAQ, worded like /start's.
 *  - Schema: MedicalWebPage + BreadcrumbList + FAQPage. Never Drug, Product,
 *    Offer or MedicalTherapy for a prescription.
 *  - Untracked: /treatments is not in tracked-paths.ts.
 *  - Sources: MedlinePlus, NIH/NIDDK, FDA only. Every URL checked to return 200.
 *  - New product pages need TJ's LegitScript check before they go live.
 */

export type TreatmentPage = {
  slug: string;
  /** Active ingredient as it appears in catalog names ("Semaglutide"). */
  ingredient: string;
  /** Catalog ids of the formulations shown, in display order. */
  productIds: string[];
  /** Product id the primary "Start your visit" button books. */
  primaryProductId: string;
  vial: string;
  /** This page's own lifestyle photo (people only, no medication, never reused
      from another page): public/treatments/<slug>.webp, 960 x 1280. */
  photo: { src: string; alt: string };
  eyebrow: string;
  h1: string;
  dek: string;
  chips: string[];
  seoTitle: string;
  description: string;
  updated: string;
  answer: string;
  /** One plain line per formulation, keyed by product id. Form only, no claims. */
  formNotes: Record<string, string>;
  forWho: { intro: string; asks: string[] };
  sideEffects: { common: string; serious: string[] };
  faqs: { q: string; a: string }[];
  /** Guide slugs shown as "Learn more". */
  guides: string[];
  sources: { label: string; url: string }[];
};

export const TREATMENT_PAGES: TreatmentPage[] = [
  {
    slug: "semaglutide",
    ingredient: "Semaglutide",
    productIds: ["semaglutide-b12", "semaglutide-b6", "semaglutide-ondansetron"],
    primaryProductId: "semaglutide-b12",
    vial: "/products/label-semaglutide-lg.webp",
    photo: {
      src: "/treatments/semaglutide.webp",
      alt: "A woman in a terracotta sweater smiling on a tree-lined sidewalk",
    },
    eyebrow: "Weight · GLP-1",
    h1: "Compounded semaglutide, prescribed online",
    dek: "A once-weekly GLP-1 medication a provider may prescribe for weight management, after an online review by a provider licensed in your state. Filled by a licensed US pharmacy and shipped to your door.",
    chips: ["Weekly injection", "Dissolvable tablet option", "Reviewed by a licensed provider"],
    seoTitle: "Compounded Semaglutide via Telehealth for Women",
    description:
      "Compounded semaglutide through telehealth after a licensed provider's review. Weekly injection or dissolvable tablet, priced up front. Not FDA-approved.",
    updated: "2026-11-30",
    answer:
      "Compounded semaglutide is a prescription GLP-1 medication prepared by a licensed 503A pharmacy for an individual patient. It acts on the GLP-1 pathway, which slows how quickly the stomach empties and can reduce appetite. Compounded medications are not FDA-approved. A licensed provider decides whether it is appropriate for you.",
    formNotes: {
      "semaglutide-b12": "Semaglutide with vitamin B12, as a weekly injection under the skin.",
      "semaglutide-b6": "Semaglutide with vitamin B6, as a weekly injection under the skin.",
      "semaglutide-ondansetron":
        "Semaglutide with ondansetron, a medication used for nausea, as a dissolvable tablet.",
    },
    forWho: {
      intro:
        "NIH describes prescription weight management medications as meant for adults with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure or type 2 diabetes. A number alone doesn't decide it. Semaglutide isn't right for everyone, and your provider will ask about:",
      asks: [
        "Any personal or family history of medullary thyroid cancer or MEN 2",
        "Pancreatitis, gallbladder disease, kidney disease, or severe stomach problems",
        "Pregnancy, breastfeeding, or plans to become pregnant",
        "Your other medications, including insulin or other diabetes medicines",
      ],
    },
    sideEffects: {
      common:
        "The most common side effects are digestive: nausea, vomiting, diarrhea, constipation, and stomach pain. They tend to show up early on.",
      serious: [
        "Ongoing pain in the upper left or middle of the stomach that may spread to the back",
        "Pain in the upper stomach with yellowing of the skin or eyes, fever, or clay-colored stools",
        "Swelling of the face, mouth, or throat, or trouble breathing or swallowing",
        "A lump or swelling in the neck, hoarseness, or trouble swallowing",
      ],
    },
    faqs: [
      {
        q: "Is compounded semaglutide the same as Ozempic or Wegovy?",
        // (Kept word for word with /start's approved answer.)
        a: "No. Ozempic and Wegovy are FDA-approved, brand-name semaglutide. The medications here are compounded by a US-licensed pharmacy for the individual patient, and they are not FDA-approved or evaluated by the FDA. They are not a brand-name product. A licensed provider decides whether a treatment is appropriate for you.",
      },
      {
        q: "Is compounded semaglutide FDA-approved?",
        a: "No. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. They are prepared by a licensed pharmacy for the individual patient, and FDA-approved options may be available.",
      },
      {
        q: "How is it taken?",
        a: "Depending on the formulation your provider chooses, as a weekly injection under the skin on the same day each week, or as a dissolvable tablet. Your provider sets the dose, usually starting low and adjusting it based on how your body responds, and you get instructions for how to take it.",
      },
      {
        q: "What does it cost?",
        a: "Each semaglutide option's monthly price is shown on this page before you start. A $20 consultation fee applies when you submit your intake, and it is not refundable. You are charged for treatment only if a licensed provider approves it, and the price can change if your dose changes. See [all plans and prices](/pricing).",
      },
      {
        q: "Do I need lab work?",
        a: "Sometimes. Depending on your health history and your state's requirements, a provider may ask for lab work before deciding whether a treatment is appropriate.",
      },
      {
        q: "What support do you get on a semaglutide plan?",
        a: "A licensed provider sets your plan based on your intake, and it can change as you go. Through your patient portal you can message your care team, report side effects, and ask about refills, and your provider decides whether and when your dose changes.",
      },
      {
        q: "Should I choose semaglutide or tirzepatide?",
        a: "That's a decision you make with your provider, based on your health history and how you respond. Our guide explains how [tirzepatide and semaglutide differ](/resources/tirzepatide-vs-semaglutide), and you can also see our [tirzepatide options](/treatments/tirzepatide).",
      },
    ],
    guides: [
      "tirzepatide-vs-semaglutide",
      "glp1-for-weight-what-to-know",
      "glp1-nausea",
      "questions-to-ask-your-provider-glp1",
    ],
    sources: [
      { label: "MedlinePlus (NIH): Semaglutide Injection", url: "https://medlineplus.gov/druginfo/meds/a618008.html" },
      { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
      { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
    ],
  },
];

TREATMENT_PAGES.push({
  slug: "tirzepatide",
  ingredient: "Tirzepatide",
  // Microdosing products (tirzepatide-microdose, tirzepatide-b12-microdose) are
  // left off on purpose: a thin-evidence format seo.md says needs a LegitScript check.
  productIds: ["tirzepatide-b12", "tirzepatide-b6", "tirzepatide-ondansetron"],
  primaryProductId: "tirzepatide-b12",
  vial: "/products/label-tirzepatide-lg.webp",
  photo: {
    src: "/treatments/tirzepatide.webp",
    alt: "A woman in a sage green shirt smiling on a lakeside bench",
  },
  eyebrow: "Weight · GLP-1 · GIP",
  h1: "Compounded tirzepatide, prescribed online",
  dek: "A once-weekly medication that acts on two pathways, GLP-1 and GIP, that a provider may prescribe for weight management after an online review by a provider licensed in your state. Filled by a licensed US pharmacy and shipped to your door.",
  chips: ["Weekly injection", "Dissolvable tablet option", "Reviewed by a licensed provider"],
  seoTitle: "Compounded Tirzepatide via Telehealth for Women",
  description:
    "Compounded tirzepatide through telehealth after a licensed provider's review. Weekly injection or dissolvable tablet, priced up front. Not FDA-approved.",
  updated: "2026-11-30",
  answer:
    "Compounded tirzepatide is a prescription medication prepared by a licensed 503A pharmacy for an individual patient. It acts on two pathways, GLP-1 and GIP, which slow how quickly the stomach empties and can reduce appetite. Compounded medications are not FDA-approved. A licensed provider decides whether it is appropriate for you.",
  formNotes: {
    "tirzepatide-b12": "Tirzepatide with vitamin B12, as a weekly injection under the skin.",
    "tirzepatide-b6": "Tirzepatide with vitamin B6, as a weekly injection under the skin.",
    "tirzepatide-ondansetron":
      "Tirzepatide with ondansetron, a medication used for nausea, as a dissolvable tablet.",
  },
  forWho: {
    intro:
      "NIH describes prescription weight management medications as meant for adults with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure or type 2 diabetes. A number alone doesn't decide it. Tirzepatide isn't right for everyone, and your provider will ask about:",
    asks: [
      "Any personal or family history of medullary thyroid cancer or MEN 2",
      "Pancreas or kidney disease, stomach problems such as trouble digesting food, or diabetic retinopathy",
      "Pregnancy, breastfeeding, or plans to become pregnant",
      "Your other medications, including insulin, other diabetes medicines, and hormonal birth control",
    ],
  },
  sideEffects: {
    common:
      "The most common side effects are digestive: nausea, vomiting, diarrhea, decreased appetite, constipation, and upset stomach. Tell your care team if any are severe or don't go away.",
    serious: [
      "Stomach pain that won't go away and may spread to the back, with or without vomiting",
      "Swelling of the face, throat, or around the mouth or eyes, hives, rash, or itching",
      "Trouble swallowing or breathing, dizziness, or a rapid heartbeat",
      "A lump or swelling in the neck, hoarseness, or shortness of breath",
    ],
  },
  faqs: [
    {
      q: "Is compounded tirzepatide the same as Mounjaro or Zepbound?",
      a: "No. Mounjaro and Zepbound are FDA-approved, brand-name tirzepatide. The medications here are compounded by a US-licensed pharmacy for the individual patient, and they are not FDA-approved or evaluated by the FDA. They are not a brand-name product. A licensed provider decides whether a treatment is appropriate for you.",
    },
    {
      q: "Is compounded tirzepatide FDA-approved?",
      a: "No. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality. They are prepared by a licensed pharmacy for the individual patient, and FDA-approved options may be available.",
    },
    {
      q: "How is it taken?",
      a: "Depending on the formulation your provider chooses, as a weekly injection under the skin, or as a dissolvable tablet. Your provider sets the dose, usually starting low and increasing it gradually, and you get instructions for how to take it.",
    },
    {
      q: "Can tirzepatide affect birth control?",
      a: "MedlinePlus notes that tirzepatide may make hormonal birth control, such as pills, patches, rings, and injections, less effective, and a provider may suggest another type of birth control for a time after you start or change your dose. Tell your provider what you use.",
    },
    {
      q: "What does it cost?",
      a: "Each tirzepatide option's monthly price is shown on this page before you start. A $20 consultation fee applies when you submit your intake, and it is not refundable. You are charged for treatment only if a licensed provider approves it, and the price can change if your dose changes. See [all plans and prices](/pricing).",
    },
    {
      q: "What support do you get on a tirzepatide plan?",
      a: "A licensed provider sets your plan based on your intake, and it can change as you go. Through your patient portal you can message your care team, report side effects, and ask about refills, and your provider decides whether and when your dose changes.",
    },
    {
      q: "Should I choose tirzepatide or semaglutide?",
      a: "That's a decision you make with your provider, based on your health history and how you respond. Our guide explains how [tirzepatide and semaglutide differ](/resources/tirzepatide-vs-semaglutide), and you can also see our [semaglutide options](/treatments/semaglutide).",
    },
  ],
  guides: [
    "tirzepatide-vs-semaglutide",
    "glp1-for-weight-what-to-know",
    "glp1-nausea",
    "questions-to-ask-your-provider-glp1",
  ],
  sources: [
    { label: "MedlinePlus (NIH): Tirzepatide Injection", url: "https://medlineplus.gov/druginfo/meds/a622044.html" },
    { label: "NIH / NIDDK: Prescription Medications to Treat Overweight & Obesity", url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" },
    { label: "FDA: Compounding and the FDA, Questions and Answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    { label: "FDA: Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" },
  ],
});

/* Hub (/treatments) photo: its own image, not reused anywhere else. */
export const TREATMENTS_HUB_PHOTO = {
  src: "/treatments/hub.webp",
  alt: "A woman in an oatmeal cardigan at a desk by a sunny window",
  width: 1600,
  height: 900,
};

export function getTreatmentPage(slug: string): TreatmentPage | undefined {
  return TREATMENT_PAGES.find((t) => t.slug === slug);
}
