import Link from "next/link";
import { Section, textLink } from "@/components/site/content-layout";
import {
  EditorialHeading,
  EditorialPoints,
  PageHero,
} from "@/components/site/editorial-layout";
import { ProductShowcase } from "@/components/site/product-showcase";
import { getPublicProducts } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 60;
export const metadata = createPageMetadata({
  title: "Products Built by SOLVYN7",
  description:
    "Explore the software products we build at SOLVYN7, including Workup, LeanLoop, and Keelix.",
  path: "/products",
});

const productApproach = [
  [
    "Start with a real decision",
    "Which lead should I pursue? What did a successful task cost? What should I review before sharing a build? Each product starts with one question that needs a clearer answer.",
  ],
  [
    "Put the reason next to the answer",
    "A match score, a cost figure, or a finding is more useful when you can see how it was reached and decide what to do next.",
  ],
  [
    "Publish the current status",
    "Check each product page for its current status. Prelaunch products introduce what we’re building and who it’s meant to help.",
  ],
] as const;

export default async function ProductsPage() {
  const products = await getPublicProducts();

  return (
    <>
      <PageHero
        title="Products"
        headline="Independent software for specific, everyday work."
        description="We build and own products for freelancers, AI teams, and people shipping software. Explore the workflows behind each product and see where it stands today."
      >
        <a href="#portfolio" className={textLink}>
          Explore the portfolio ↓
        </a>
      </PageHero>
      <Section alternate>
        <div id="portfolio" className="scroll-mt-24">
          <ProductShowcase products={products} showIntroCall />
        </div>
      </Section>
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <EditorialHeading
              label="Product approach"
              title="How we choose what to build"
            >
              We want each product to make one part of someone’s work easier to
              understand and act on.
            </EditorialHeading>
            <Link href="/about" className={textLink}>
              Meet the studio →
            </Link>
          </div>
          <EditorialPoints points={productApproach} />
        </div>
      </Section>
    </>
  );
}
