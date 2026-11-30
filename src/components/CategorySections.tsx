import { getCatalog } from "@/lib/catalog";
import CategoryRow from "./CategoryRow";

const GROUPS = [
  {
    index: "01",
    slug: "weight-loss",
    bgImage: "/lifestyle/cat-weight.webp",
    bgAlt: "A woman in a flowing dress, mid-leap",
    title: "Weight & Metabolic",
    blurb:
      "GLP-1 and metabolic therapies, prescribed by a licensed provider when appropriate, with a care team you can message.",
    ctaLabel: "Explore weight care",
    // Internal links to the organic treatment pages (homepage passes the most authority).
    ctaHref: "/treatments",
    links: [
      { label: "Semaglutide", href: "/treatments/semaglutide" },
      { label: "Tirzepatide", href: "/treatments/tirzepatide" },
      { label: "Pricing", href: "/pricing" },
    ],
    tint: "linear-gradient(180deg,#EFE7EE,#DECEDB)",
  },
  {
    index: "02",
    slug: "longevity",
    bgImage: "/lifestyle/cat-longevity.webp",
    bgAlt: "A smiling woman with silver hair",
    title: "Longevity",
    blurb:
      "Cellular energy, recovery, and healthy-aging protocols, prescribed only when a provider finds them appropriate.",
    ctaLabel: "Explore longevity",
    tint: "linear-gradient(180deg,#EDF2EA,#DBE7D2)",
  },
];

export default async function CategorySections() {
  const { treatments } = await getCatalog();

  return (
    <>
      {GROUPS.map((g) => (
        <CategoryRow
          key={g.slug}
          index={g.index}
          title={g.title}
          blurb={g.blurb}
          ctaLabel={g.ctaLabel}
          ctaHref={"ctaHref" in g ? g.ctaHref : undefined}
          links={"links" in g ? g.links : undefined}
          bgImage={g.bgImage}
          bgAlt={g.bgAlt}
          tint={g.tint}
          treatments={treatments.filter((t) => t.categories.includes(g.slug)).slice(0, 10)}
        />
      ))}
    </>
  );
}
