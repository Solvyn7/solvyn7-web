import { NewsletterSection } from "@/components/site/newsletter-section";
import { Section, textLink } from "@/components/site/content-layout";
import { PageHero } from "@/components/site/editorial-layout";
import { StudioProcessSection } from "@/components/site/studio-sections";
import { ProductShowcase } from "@/components/site/product-showcase";
import { getPublicProducts } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 60;
export const metadata = createPageMetadata({
  title: "Software Products from Our Product Studio | SOLVYN7",
  description:
    "Explore the software we build, starting with Workup, a lead inbox that helps freelancers review contract opportunities and understand why each one matches.",
  path: "/products",
});

const productApproach = {
  heading: "How we build our products",
  link: { href: "/journal/why-we-built-solvyn7", label: "Read the studio story" },
  stageLabel: "Product stage",
  steps: [
    {
      num: "01",
      title: "Find the decision",
      description: "We start with a recurring task that takes too much effort. For Workup, it’s deciding which freelance leads are worth pursuing.",
      details: ["Starting point", "A recurring task", "Success measure", "A clearer next step"],
      link: { href: "/journal/why-we-built-solvyn7", label: "See why we chose it" },
    },
    {
      num: "02",
      title: "Scope the first release",
      description: "Map one complete workflow and agree on what it must do. For a lead inbox, that means reviewing an opportunity and deciding whether to save it.",
      details: ["Scope", "One complete workflow", "Review", "Observable checks"],
      link: { href: "/journal/how-to-scope-a-first-release", label: "Read the scoping guide" },
    },
    {
      num: "03",
      title: "Explain the match",
      description: "Show what made an opportunity relevant and where information is missing, so freelancers can make the call for themselves.",
      details: ["Match context", "Skills and preferences", "Missing details", "Shown clearly"],
      link: { href: "#portfolio", label: "Explore the product" },
    },
    {
      num: "04",
      title: "Share progress and improve",
      description: "Keep the current release status visible, explain what changes, and use feedback to decide what needs work next.",
      details: ["Availability", "Portfolio", "Feedback", "Studio contact"],
      link: { href: "/contact#send-a-message", label: "Share product feedback" },
    },
  ],
} as const;

export default async function ProductsPage() {
  const products = await getPublicProducts();

  return (
    <>
      <PageHero
        title="Products"
        headline="Independent software for specific, everyday work."
        description="Explore Workup, the freelance lead inbox that shows why an opportunity matches your preferences."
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
      <StudioProcessSection headingId="product-process" alternate={false} content={productApproach} />
      <NewsletterSection />
    </>
  );
}
