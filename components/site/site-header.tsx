import { getPublicProducts, isStaging } from "@/lib/public-content";
import { readCaseStudy, readPublicPosts } from "@/lib/studio-content";
import { PrimaryLinks, SiteTools } from "./navigation";
import { Wordmark } from "./wordmark";

export async function SiteHeader() {
  const [products, posts] = await Promise.all([
    getPublicProducts(),
    readPublicPosts(),
  ]);
  const staging = isStaging();
  const caseStudies = await Promise.all(products.map(async ({ slug, name }) => {
    const preview = staging && ["workup", "keelix", "leanloop"].includes(slug);
    if (!preview && !(await readCaseStudy(slug))) return null;
    return {
      href: "/products/" + slug + "/case-study",
      label: name + " case study",
      description: "Read about the product’s design and development.",
    };
  }));
  const destinations = {
    pricingHref: "/pricing",
    caseStudies: caseStudies.filter((study) => study !== null),
    products: products
      .filter((product) => !product.draft)
      .map((product) => ({
        href: "/products/" + product.slug,
        label: product.name,
        description: product.oneLiner ?? "Explore the product.",
      })),
    articles: posts
      .filter((post) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug))
      .map((post) => ({
        href: "/journal/" + post.slug,
        label: post.title,
        description: post.excerpt ?? "Read the article.",
      })),
    preview: staging
      ? [
        {
          href: "/journal/studio-preview",
          label: "Studio journal sample",
          description:
            "Read a draft article about how we choose product ideas.",
        },
      ]
      : [],
  };
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md transition-colors">
      <div className="mx-auto grid min-h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-gutter py-2 xl:py-2.5">
        <div className="hidden xl:col-span-1 xl:col-start-1 xl:row-start-1 xl:block xl:pt-0">
          <PrimaryLinks side="left" {...destinations} />
        </div>
        <div className="col-start-1 xl:col-start-2 row-start-1 flex min-h-12 items-center px-4 xl:justify-center">
          <Wordmark />
        </div>
        <div className="contents xl:col-start-3 xl:row-start-1 xl:flex xl:items-center xl:justify-end xl:gap-2">
          <div className="hidden xl:block xl:pt-0">
            <PrimaryLinks side="right" {...destinations} />
          </div>
          <div className="col-start-3 row-start-1 flex items-center justify-end gap-1.5">
            <SiteTools {...destinations} />
          </div>
        </div>
      </div>
    </header>
  );
}
