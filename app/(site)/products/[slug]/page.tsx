import { publicPageAvailability } from "@/lib/public-page-availability";
import {
  EditorialHeading,
  EditorialPoints,
  IntroCallCard,
  PageHero,
} from "@/components/site/editorial-layout";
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

const productDetails: Record<
  string,
  { headline: string; audience: string; decision: string; description: string }
> = {
  workup: {
    headline: "The freelance lead inbox that explains every match.",
    audience:
      "Freelancers, independent developers, and small agencies looking for contract work.",
    decision: "Which opportunities are worth pursuing?",
    description:
      "Workup brings opportunities into one feed and puts the reasons for a match alongside each listing so you can assess it before opening a proposal.",
  },
  leanloop: {
    headline: "Know what every successful task cost.",
    audience: "Developers and teams running AI agents and workflows.",
    decision: "Which workflow is worth keeping or changing?",
    description:
      "LeanLoop focuses on the cost of the completed task, so the result and what it took to produce it can be considered together.",
  },
  keelix: {
    headline: "Find what your builder left open.",
    audience: "People preparing to share or release AI-generated applications.",
    decision: "What should I review before sharing this build?",
    description:
      "Keelix is designed to help builders identify what an application exposes and decide what needs a closer look.",
  },
};

async function getProduct(slug: string) {
  if (slug !== "workup" && !publicPageAvailability.productDetails) notFound();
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
  const publishedCase = publicPageAvailability.productCaseStudies
    ? await readCaseStudy(slug)
    : null;
  const details = Object.hasOwn(productDetails, slug)
    ? productDetails[slug]
    : undefined;

  return (
    <>
      <PageHero
        title={product.name}
        headline={
          product.oneLiner ??
          details?.headline ??
          "Software from the SOLVYN7 studio."
        }
        description={
          details?.description ??
          product.description ??
          "Explore the current release status and learn more about the studio portfolio."
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-control-border bg-surface-subtle px-3.5 py-1.5 text-xs font-medium text-muted">
          <span className="size-1.5 rounded-full bg-accent" />
          {slug === "workup"
            ? "Launch preview"
            : product.status === "live"
              ? "Live"
              : product.status === "early_access"
                ? "Early access"
                : "Coming soon"}
        </span>
        {product.draft && (
          <DraftNotice>[DUMMY] Working product description</DraftNotice>
        )}
        {product.productUrl && (
          <a href={product.productUrl} className={textLink}>
            Visit {product.name} ↗
          </a>
        )}
        <Link href="/products" className={textLink}>
          All products →
        </Link>
      </PageHero>
      {details && (
        <Section alternate>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="space-y-5">
              <EditorialHeading
                label="Product focus"
                title={details.decision}
              />
              <EditorialPoints points={[["Who it’s for", details.audience]]} />
            </div>
            <ProductImage slug={slug} name={product.name} />
          </div>
        </Section>
      )}

      {/* Features / Capabilities */}
      {((product.description && product.description !== details?.description) ||
        product.features.length > 0) && (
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
      {(slug === "workup" ||
        (publicPageAvailability.productCaseStudies &&
          (publishedCase ||
            (isStaging() && ["leanloop", "keelix"].includes(slug))))) && (
        <Section className="py-8">
          <div className="rounded-2xl border border-border bg-surface-subtle/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-3xl">
            <div>
              <h2 className="font-sans font-semibold text-base text-foreground">
                Product case study
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Review the problem framing, architectural approach, and
                technical decisions.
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

      <Section alternate>
        <IntroCallCard />
      </Section>
    </>
  );
}
