import type { Metadata } from "next";
import Nav from "@/components/Nav";
import VideoHero from "@/components/VideoHero";
import ValueProps from "@/components/ValueProps";
import CategorySections from "@/components/CategorySections";
import ProductCatalog from "@/components/ProductCatalog";
import BestCare from "@/components/BestCare";
import MedicalSupport from "@/components/MedicalSupport";
import HowItWorks from "@/components/HowItWorks";
import GuidesBlock from "@/components/GuidesBlock";
import FAQ from "@/components/FAQ";
import BigCTA from "@/components/BigCTA";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/page-meta";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site";

// The homepage canonical and og:url live here, not in the root layout, so other
// pages never inherit them.
export const metadata: Metadata = pageMetadata({
  absoluteTitle: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Nav overlay />
      <main>
        <VideoHero />
        <ValueProps />
        <CategorySections />
        <ProductCatalog />
        <BestCare />
        <MedicalSupport />
        <HowItWorks />
        <GuidesBlock />
        <FAQ />
        <BigCTA />
      </main>
      <Footer />
    </>
  );
}
