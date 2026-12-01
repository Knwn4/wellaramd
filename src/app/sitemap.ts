import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
import { TREATMENT_PAGES } from "@/lib/treatments";

// Indexable pages only, on the canonical www host.
// Excluded on purpose: /terms and /telehealth-consent (noindex), /peptides
// (noindex), /start and /ritual (the paid landing pages, kept out of the organic plan).
//
// lastModified is the date the page's CONTENT last changed in a meaningful way.
// Update the date here when you change a page's copy; do not use new Date(),
// which stamps every build as a change and teaches Google to ignore the field.
const UPDATED = {
  home: "2026-11-29",
  faq: "2026-11-29",
  about: "2026-11-29",
  editorial: "2026-11-29",
  privacy: "2026-11-29",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = ARTICLES.map((a) => a.updated).sort().at(-1) ?? UPDATED.home;
  const latestTreatment = TREATMENT_PAGES.map((t) => t.updated).sort().at(-1) ?? UPDATED.home;
  return [
    { url: SITE_URL, lastModified: new Date(UPDATED.home) },
    { url: `${SITE_URL}/treatments`, lastModified: new Date(latestTreatment) },
    ...TREATMENT_PAGES.map((t) => ({
      url: `${SITE_URL}/treatments/${t.slug}`,
      lastModified: new Date(t.updated),
    })),
    { url: `${SITE_URL}/pricing`, lastModified: new Date("2026-11-30") },
    { url: `${SITE_URL}/faq`, lastModified: new Date(UPDATED.faq) },
    { url: `${SITE_URL}/resources`, lastModified: new Date(latestGuide) },
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/resources/${a.slug}`,
      lastModified: new Date(a.updated),
    })),
    { url: `${SITE_URL}/about`, lastModified: new Date(UPDATED.about) },
    { url: `${SITE_URL}/editorial-standards`, lastModified: new Date(UPDATED.editorial) },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(UPDATED.privacy) },
  ];
}
