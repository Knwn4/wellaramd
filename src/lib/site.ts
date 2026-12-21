/**
 * Canonical origin for every absolute URL the site emits (metadataBase,
 * canonicals, sitemap, robots, JSON-LD). The apex wellaramd.com 308-redirects
 * to www, so pointing anything at the apex makes Google index two copies.
 */
export const SITE_URL = "https://www.wellaramd.com";

export const SITE_NAME = "WellaraMD";

/* Homepage title and description. Also the root layout's defaults. */
export const HOME_TITLE = "Online Weight and Metabolic Care for Women | WellaraMD";
export const HOME_DESCRIPTION =
  "Weight, metabolic, and longevity care built for women. Reviewed by licensed, US-based providers and delivered to your door.";

/**
 * Official WellaraMD profiles, used as the Organization `sameAs` in structured
 * data. Add a URL only once the profile is live, named "WellaraMD", and uses the
 * brand facts block (docs/WellaraMD-Offsite-Trust-Kit.md). The Facebook page is
 * left out on purpose until its category stops saying "Pharmacy / Drugstore".
 */
export const SAME_AS: string[] = [
  // BBB business profile (file opened Dec 1 2026; owner Zade Alkhatatbeh, Anaheim, (866) 667-5276).
  "https://www.bbb.org/us/ca/anaheim/profile/telemedicine/wellaramd-1126-1000188563",
];
