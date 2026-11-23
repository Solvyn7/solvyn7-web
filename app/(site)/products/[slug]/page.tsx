import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DraftNotice,
  Intro,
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
      <Section>
        <Intro title={product.name}>
          <p>A SOLVYN7 company</p>
          {product.draft && (
            <DraftNotice>[DUMMY] Working product description</DraftNotice>
          )}
          {product.oneLiner && <p>{product.oneLiner}</p>}
          {Object.hasOwn(context, slug) && <p>{context[slug]}</p>}
        </Intro>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          {product.productUrl && (
            <a href={product.productUrl} className={textLink}>
              Visit {product.name}
            </a>
          )}
          {product.status !== "live" && (
            <p>
              {product.status === "early_access"
                ? "Early access"
                : "Coming soon"}
            </p>
          )}
        </div>
      </Section>
      <Section alternate>
        <ProductImage slug={slug} name={product.name} />
      </Section>
      {(product.description || product.features.length > 0) && (
        <Section>
          <h2 className="text-h2">What it does</h2>
          {product.description && (
            <p className="mt-4 max-w-reading">{product.description}</p>
          )}
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Section>
      )}
      {(publishedCase ||
        (isStaging() && ["workup", "leanloop", "keelix"].includes(slug))) && (
        <Section>
          <Link href={`/products/${slug}/case-study`} className={textLink}>
            {publishedCase
              ? "Read the case study"
              : "Read the draft case study"}
          </Link>
        </Section>
      )}
      <Section alternate>
        <h2 className="font-display text-h2">Explore the portfolio</h2>
        <p className="mt-3 max-w-reading text-muted">
          See the other products we’re developing and the problems each one
          takes on.
        </p>
        <Link href="/products" className={textLink}>
          All products
        </Link>
      </Section>
    </>
  );
}
