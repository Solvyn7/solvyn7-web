import Image from "next/image";
import Link from "next/link";
import workup from "@/sample/pro1.png";
import leanloop from "@/sample/pro2.png";
import keelix from "@/sample/pro3.png";
import type { getPublicProducts } from "@/lib/public-content";
import { actionLink, DraftNotice } from "./content-layout";
import { StudioMark } from "./wordmark";

const images = { workup, leanloop, keelix };
const productNotes: Record<string, { category: string; description: string }> =
  {
    workup: {
      category: "Freelance lead inbox",
      description:
        "See freelance and contract opportunities in one place, with enough context to decide which leads are worth your time.",
    },
    keelix: {
      category: "Build security review",
      description:
        "Get a clearer view of what an AI-built app exposes before you share it with the people who will use it.",
    },
    leanloop: {
      category: "AI workflow costs",
      description:
        "Understand what a successful run costs so you can make more informed decisions about the workflows you keep.",
    },
  };

export function ProductImage({ slug, name }: { slug: string; name: string }) {
  const image = Object.hasOwn(images, slug)
    ? images[slug as keyof typeof images]
    : undefined;
  if (!image) return null;
  return (
    <figure>
      <div className="relative aspect-[16/8] overflow-hidden rounded-panel border border-border bg-surface">
        <Image
          src={image}
          alt={`${name} interface preview`}
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="mt-1 text-small text-muted">
        Prelaunch preview
      </figcaption>
    </figure>
  );
}

export function ProductShowcase({
  products,
}: {
  products: Awaited<ReturnType<typeof getPublicProducts>>;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2.65fr]">
      <div className="self-start lg:sticky lg:top-8">
        <StudioMark />
        <h2 className="mt-4 font-display text-h2">Our products</h2>
        <p className="mt-3 max-w-xs text-small text-muted">
          Three products in development, each built around a specific decision
          people make at work.
        </p>
      </div>
      <div className="grid gap-14 sm:gap-20">
        {products.map((product) => {
          const notes = Object.hasOwn(productNotes, product.slug)
            ? productNotes[product.slug]
            : undefined;
          return (
            <article key={product.slug} className="grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-control border border-border bg-surface font-display text-xl"
                  >
                    {product.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-semibold hover:underline hover:underline-offset-4"
                    >
                      {product.name}
                    </Link>
                    <p className="text-small text-muted">
                      {notes?.category ?? "A SOLVYN7 product"}
                    </p>
                  </div>
                </div>
                {product.status === "live" && product.productUrl ? (
                  <a className={actionLink} href={product.productUrl}>
                    Visit {product.name}{" "}
                    <span aria-hidden="true" className="ml-2">
                      ↗
                    </span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-control border border-control-border px-4 text-small">
                    {product.status === "live"
                      ? "Live"
                      : product.status === "early_access"
                        ? "Early access"
                        : "Coming soon"}
                  </span>
                )}
              </div>
              {product.draft && (
                <DraftNotice>[DUMMY] Working product description</DraftNotice>
              )}
              <div>
                <h3 className="font-display text-h3">
                  {product.oneLiner || product.name}
                </h3>
                {(product.description || notes?.description) && (
                  <p className="mt-2 max-w-reading text-muted">
                    {notes?.description ?? product.description}
                  </p>
                )}
              </div>
              <ProductImage slug={product.slug} name={product.name} />
            </article>
          );
        })}
        {!products.length && <p>Product announcements will appear here.</p>}
      </div>
    </div>
  );
}
