import { Intro, ProjectLink, Section } from "@/components/site/content-layout";
import { ProductShowcase } from "@/components/site/product-showcase";
import { getPublicProducts } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 60;
export const metadata = createPageMetadata({
  title: "Products Built by SOLVYN7",
  description:
    "Explore the software products we build and operate at SOLVYN7, including Workup, LeanLoop, and Keelix.",
  path: "/products",
});

export default async function ProductsPage() {
  return (
    <>
      <Section>
        <Intro title="Products" />
      </Section>
      <Section alternate>
        <ProductShowcase products={await getPublicProducts()} />
      </Section>
      <Section>
        <ProjectLink />
      </Section>
    </>
  );
}
