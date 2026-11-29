# WellaraMD: product marketing context

Read this before any SEO, content, schema, AI-search, copy or page work on this site. These rules come from the LegitScript certification (Nov 5, 2026), FDA's rules for compounded drugs, and the Meta and Google ad-platform rules. They override any general best practice in a marketing skill. When a skill's advice conflicts with this file, this file wins. When unsure, flag the question to TJ instead of guessing.

Full background: `docs/WellaraMD-SEO-Audit-and-Plan.md` and `docs/WellaraMD-Ad-Platform-Rules.md`. The general playbook is the `/telehealth-launch` skill (`references/legitscript-compliance.md`, `references/seo.md`).

## What WellaraMD is

- **WellaraMD LLC** is a telehealth company: weight, metabolic and longevity care for women. It is a facilitator, **not a medical practice and not a pharmacy.** It does not diagnose, prescribe, compound or dispense.
- Care is provided by independent licensed providers (physicians, nurse practitioners and physician assistants) with NVP Medical Group or MDSide, PLLC, through the platform partner **MyDose**. Intake and all patient data live on MyDose, never on this site.
- Prescriptions are filled by **The Pharmacy Hub LLC (Miami, FL)**, a licensed 503A compounding pharmacy and a LegitScript-certified pharmacy. Name only this pharmacy.
- **LegitScript certified** (seal in the footer, verify link `https://www.legitscript.com/websites/?checker_keywords=wellaramd.com`).
- Address: 1081 N Tustin Ave, Ste 115, PMB #4026, Anaheim, CA 92807. Phone (866) 667-5276. support@wellaramd.com.
- Canonical host: **https://www.wellaramd.com** (the apex redirects to www).
- Self-pay, no insurance; HSA/FSA may apply. Every product is currently **compounded**. No FDA-approved products are offered.
- Audience: women 18+ in the US states where providers and the pharmacy can serve. The confirmed state list is still pending from Zade. Until it exists, do not claim "all 50 states" in new copy.

## Current lineup (names and prices live in `src/lib/catalog/static.ts`, never hardcode them in copy)

Weight and metabolic: compounded tirzepatide and semaglutide (with B12, B6 or ondansetron), microdosing and dissolvable ODT forms. Longevity and wellness: NAD+, sermorelin, glutathione, B12. Sexual health: PT-141. Peptide and PT-141 pages stay noindex and out of paid ads for now.

**Removed and never to return without LegitScript sign-off:** all hormone therapy (HRT, testosterone, enclomiphene), finasteride, tesamorelin, retatrutide, BPC-157, TB-500, CJC-1295, ipamorelin, MOTS-c, GHK-Cu injectables, any GLOW or KLOW blend, any research-use peptide, hCG.

## Claim rules (every page, title, meta description, schema field and alt text)

- No outcome claims, no timeframes, no pounds or percentages lost, no "results in X weeks", no guarantees.
- Never: "same as", "generic", "same active ingredient", "FDA-approved" (about our products), "clinically proven", "FDA-registered", "FDA-approved pharmacy". Nothing implying WellaraMD compounds.
- Every mention of a compounded product carries **"Compounded. Not FDA-approved."**
- No brand drug names (Ozempic, Wegovy, Zepbound, Mounjaro, Saxenda) except inside one compliant FAQ answering "Is compounded [drug] the same as [brand]?" with "No."
- Never invent a provider name or credential. "Licensed, US-based providers" is the phrase. A named medical reviewer may be added only once a real clinician from the MDSide/NVP network has agreed in writing.
- "Providers", not "physicians" (the network includes NPs and PAs).
- No before/after imagery. Lifestyle photos show people only, no vials, pens, pills or droppers. Different women across the site.
- Never state or imply the reader's weight or health ("Struggling with your weight?" is out).
- No dosing calculators, dosing charts or dosing schedules. Dosing is the provider's decision.
- Pricing: the FAQ says listed prices include the evaluation; the cost guide says a $20 non-refundable consultation fee applies. This is unresolved. Do not publish new pricing copy until TJ settles it.

## SEO and technical rules

- **Schema:** `Organization` (optionally `OnlineBusiness`) only for the company. Never `MedicalBusiness`, `MedicalOrganization`, `MedicalClinic`, `Physician` or `Pharmacy`. Never `Drug`, `Product`/`Offer` for a prescription, `MedicalTherapy`, or self-serving `AggregateRating`/`Review`. Guides use `MedicalWebPage` plus `BreadcrumbList`; `reviewedBy`/`lastReviewed` only with a real named reviewer. `FAQPage` is fine.
- **Canonicals:** set per page. Never put `alternates.canonical` in the root layout, because every page without its own canonical inherits it.
- **Tracking:** Meta and Google tags run only on `/`, `/start` and `/faq`, after consent (`src/lib/tracked-paths.ts`). New SEO pages stay untracked: never add them to that list. Do not edit `src/components/Analytics.tsx`, `src/lib/analytics.ts` or `src/lib/google-ads.ts`.
- **Do not change `/start`** (the paid landing page) or `/peptides` without TJ.
- Noindex on purpose: `/terms`, `/telehealth-consent`, `/peptides`.
- Any new page, product claim, or page adjacent to a removed line (midlife or menopause topics, microdosing, B12 add-ons, compounded legality, state availability) is flagged to TJ for a LegitScript check before it ships.

## Voice

Plain, calm, specific. Few dashes: use periods and commas, not em dashes or stylistic hyphens. No hype words ("revolutionary", "world-class", "miracle"). Answer the question in the first two sentences. Cite FDA, NIH or peer-reviewed sources, never vendor blogs.

## Positioning

The honest, certified choice for women who want weight and metabolic care online: licensed providers, a named LegitScript-certified 503A pharmacy, compounded status disclosed everywhere, price shown before paying, not everyone is approved. Competitors in search: Hers/Hims, Ro, Henry Meds, Mochi, Found, Noom, Remedy Meds. Do not target competitor brand names.

## Workflow

TJ runs git. Never commit or push. Another Claude session also works in this repo; list exact paths to stage. Flag problems before fixing them; no live change without TJ's go.
