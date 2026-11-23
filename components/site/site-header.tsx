import { getPublicProducts, isStaging } from "@/lib/public-content";
import { readPublicPosts } from "@/lib/studio-content";
import { PrimaryLinks, SiteTools } from "./navigation";
import { Wordmark } from "./wordmark";

export async function SiteHeader() {
  const [products, posts] = await Promise.all([
    getPublicProducts(),
    readPublicPosts(),
  ]);
  const destinations = {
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
    preview: isStaging()
      ? [
          {
            href: "/journal/studio-preview",
            label: "Studio journal sample",
            description:
              "Read a draft article about how we choose product ideas.",
          },
          ...products
            .filter(({ slug }) =>
              ["workup", "keelix", "leanloop"].includes(slug),
            )
            .map(({ slug, name }) => ({
              href: "/products/" + slug + "/case-study",
              label: name + " case study",
              description: "Review the product’s draft case study.",
            })),
        ]
      : [],
  };
  return (
    <header className="relative bg-background">
      <div className="mx-auto grid min-h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-gutter">
        <div className="col-span-3 row-start-2 xl:col-span-1 xl:col-start-1 xl:row-start-1">
          <PrimaryLinks side="left" {...destinations} />
        </div>
        <div className="col-start-2 row-start-1 flex min-h-16 items-center">
          <Wordmark />
        </div>
        <div className="contents xl:col-start-3 xl:row-start-1 xl:flex xl:items-center xl:justify-end xl:gap-1">
          <div className="col-span-3 row-start-3">
            <PrimaryLinks side="right" {...destinations} />
          </div>
          <div className="col-start-3 row-start-1 flex items-center justify-end">
            <SiteTools {...destinations} />
          </div>
        </div>
      </div>
    </header>
  );
}
