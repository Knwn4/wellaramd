import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { HOME_DESCRIPTION, HOME_TITLE, SAME_AS, SITE_URL } from "@/lib/site";

/* Neo-grotesque for headlines + body (clean, editorial, high-clarity) */
const grotesk = Geist({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* Mono for eyebrows, labels, and data — the small-caps detail layer */
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* Serif reserved for the wordmark only */
const serif = Fraunces({
  variable: "--font-serif-mark",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/* No `alternates.canonical` and no `openGraph.url` here. Metadata merges down the
   tree, so anything set in the root layout is inherited by every page that does not
   override it (this is how /faq ended up canonicalized to the homepage). Each page
   sets its own canonical, og:url and social title through pageMetadata()
   (src/lib/page-meta.ts); the homepage's lives in app/page.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | WellaraMD",
  },
  description: HOME_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "WellaraMD",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description:
      "Weight, metabolic, and longevity care built for women, reviewed by licensed providers.",
  },
  // Search Console uses a Domain property (DNS-verified), so no verification tag is needed.
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // Organization, never MedicalBusiness/Pharmacy: WellaraMD is a facilitator,
      // not a medical practice or a pharmacy (see .agents/product-marketing.md).
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "WellaraMD",
      legalName: "WellaraMD LLC",
      // Search engines and AI answers have mixed WellaraMD up with similarly named
      // brands and with "well armed" (Nov 29 2026 AI baseline). These two fields
      // tell them which entity this is.
      alternateName: "Wellara MD",
      disambiguatingDescription:
        "WellaraMD (wellaramd.com) is a LegitScript-certified women's telehealth company, WellaraMD LLC, with a mailing address in Anaheim, California. It is not affiliated with similarly named companies.",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image.png`,
      // Same wording as the brand facts block in the off-site trust kit, so every
      // profile and this markup describe WellaraMD identically.
      description:
        "WellaraMD is a LegitScript-certified telehealth company for women's weight, metabolic, and longevity care. Licensed providers review every intake, a licensed pharmacy fills approved prescriptions, and the price is shown before you pay.",
      ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
      email: "support@wellaramd.com",
      telephone: "+1-866-667-5276",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1081 N Tustin Ave, Ste 115, PMB #4026",
        addressLocality: "Anaheim",
        addressRegion: "CA",
        postalCode: "92807",
        addressCountry: "US",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-866-667-5276",
        email: "support@wellaramd.com",
        contactType: "customer support",
        areaServed: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "WellaraMD",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${mono.variable} ${serif.variable} antialiased`}
    >
      <body className="min-h-screen bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
