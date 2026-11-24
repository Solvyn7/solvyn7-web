import { ProjectLink, Section } from "@/components/site/content-layout";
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
  const products = await getPublicProducts();

  return (
    <>
      {/* Editorial Hero */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Studio Software
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            Products
          </h1>

          <div className="mt-8 grid gap-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <p>
              We build software for decisions that are harder than they need to be. Explore what each product is intended to help with and see where it stands today.
            </p>
          </div>
        </div>
      </Section>

      {/* Flagship Product Showcase */}
      <Section alternate className="py-12 sm:py-16">
        <ProductShowcase products={products} />
      </Section>

      {/* Project Inquiry CTA */}
      <Section className="py-14 sm:py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Have a product idea to build?
          </h2>
          <p className="mt-4 mb-8 text-sm sm:text-base text-muted leading-relaxed">
            We partner with founders and product teams to design, architect, and ship new tools on a fixed-scope basis.
          </p>
          <div className="flex justify-center">
            <ProjectLink />
          </div>
        </div>
      </Section>
    </>
  );
}
