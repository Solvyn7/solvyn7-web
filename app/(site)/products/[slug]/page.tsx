import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DraftNotice,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { ProductImage } from "@/components/site/product-showcase";
import { getPublicProducts, isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";
import { readCaseStudy } from "@/lib/studio-content";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 60;

const context: Record<string, string> = {
  workup:
    "When good freelance leads are scattered across listings, finding work becomes a job in itself. Workup is designed around the moment you decide whether an opportunity is worth pursuing.",
  keelix:
    "Getting a build to work is one milestone. Understanding what it left exposed is another. Keelix is being built around that second question.",
  leanloop:
    "A completed task tells you that the work got done. It takes a different view to see what it cost. LeanLoop is being built to make that cost easier to understand.",
};

async function getProduct(slug: string) {
  const product = (await getPublicProducts()).find(
    (item) => item.slug === slug,
  );
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  return createPageMetadata({
    title: `${product.name} | SOLVYN7`,
    description: product.oneLiner ?? `${product.name} is a product by SOLVYN7.`,
    path: `/products/${slug}`,
    index: Boolean(product.oneLiner && !product.draft),
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  const publishedCase = await readCaseStudy(slug);

  return (
    <>
      {/* Product Hero */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Software Product
            </span>
            <span className="text-xs text-muted font-mono">
              A SOLVYN7 company
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            {product.name}
          </h1>

          {product.draft && (
            <DraftNotice>[DUMMY] Working product description</DraftNotice>
          )}

          {product.oneLiner && (
            <p className="font-sans text-lg sm:text-xl font-medium text-foreground leading-relaxed">
              {product.oneLiner}
            </p>
          )}

          {Object.hasOwn(context, slug) && (
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              {context[slug]}
            </p>
          )}

          <div className="pt-4 flex flex-wrap items-center gap-4">
            {product.productUrl && (
              <a href={product.productUrl} className={textLink}>
                Visit {product.name} <span aria-hidden="true">↗</span>
              </a>
            )}
            {product.status !== "live" && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-control-border bg-surface-subtle px-3.5 py-1 text-xs font-medium text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                {product.status === "early_access"
                  ? "Early access"
                  : "Coming soon"}
              </span>
            )}
          </div>
        </div>
      </Section>

      {/* Product Interface Preview */}
      <Section alternate className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <ProductImage slug={slug} name={product.name} />
        </div>
      </Section>

      {/* Features / Capabilities */}
      {(product.description || product.features.length > 0) && (
        <Section className="py-12 sm:py-16">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Capabilities
            </span>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground">
              What it does
            </h2>
            {product.description && (
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {product.description}
              </p>
            )}
            <ul className="grid gap-3 pt-2">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface-subtle/60 p-4 text-xs sm:text-sm text-foreground"
                >
                  <span className="text-accent mt-0.5">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* Case Study Link */}
      {(publishedCase ||
        (isStaging() && ["workup", "leanloop", "keelix"].includes(slug))) && (
        <Section className="py-8">
          <div className="rounded-2xl border border-border bg-surface-subtle/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-3xl">
            <div>
              <h3 className="font-sans font-semibold text-base text-foreground">
                In-depth Case Study
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Review the problem framing, architectural approach, and technical decisions.
              </p>
            </div>
            <Link href={`/products/${slug}/case-study`} className={textLink}>
              {publishedCase
                ? "Read the case study →"
                : "Read the draft case study →"}
            </Link>
          </div>
        </Section>
      )}

      {/* Portfolio Cross-Link */}
      <Section alternate className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            More Software
          </span>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-foreground">
            Explore the portfolio
          </h2>
          <p className="mt-3 mb-6 text-sm text-muted leading-relaxed">
            See the other software products we’re developing and the operational decisions each one takes on.
          </p>
          <Link href="/products" className={textLink}>
            All products →
          </Link>
        </div>
      </Section>
    </>
  );
}
