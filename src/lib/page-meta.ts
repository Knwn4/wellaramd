import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/* The site-wide share cards (app/opengraph-image.png, app/twitter-image.png).
   A page that sets its own `openGraph` no longer gets the file-based image
   automatically, so pages without their own photo point at these. */
const DEFAULT_OG: OgImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "WellaraMD" };
const DEFAULT_TWITTER = "/twitter-image.png";

/**
 * Metadata for a standalone page: its own canonical, og:url, social title and
 * description.
 *
 * Every page needs its own `openGraph` and `twitter`. Next merges metadata
 * shallowly, so a page that leaves them out inherits the homepage's title and
 * description from the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle,
}: {
  /** Page title. The root layout template adds " | WellaraMD". */
  title?: string;
  description: string;
  /** Path from the site root, e.g. "/faq". Used for canonical and og:url. */
  path: string;
  image?: OgImage;
  /** A full title used as is, with no template (the homepage). */
  absoluteTitle?: string;
}): Metadata {
  const full = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: full,
      description,
      url: path,
      images: [image ?? DEFAULT_OG],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image ? image.url : DEFAULT_TWITTER],
    },
  };
}
