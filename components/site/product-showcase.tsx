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
    <figure className="group">
      <div className="relative aspect-[16/9] sm:aspect-[16/8] overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-xs transition-all duration-300 group-hover:border-control-border">
        <Image
          src={image}
          alt={`${name} interface preview`}
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
        />
      </div>
      <figcaption className="mt-2 text-xs text-muted flex items-center justify-between">
        <span>Prelaunch preview</span>
        <span className="font-mono text-[11px]">SOLVYN7 Product</span>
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
    <div className="grid gap-10 lg:grid-cols-[1fr_2.5fr]">
      <div className="self-start lg:sticky lg:top-24 space-y-4">
        <div className="flex items-center gap-3">
          <StudioMark />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Portfolio
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
          Our products
        </h2>
        <p className="max-w-xs text-xs sm:text-sm text-muted leading-relaxed">
          Three independent software products in active development, each built
          to make a difficult operational decision clearer.
        </p>
      </div>

      <div className="grid gap-14 sm:gap-20">
        {products.map((product) => {
          const notes = Object.hasOwn(productNotes, product.slug)
            ? productNotes[product.slug]
            : undefined;
          return (
            <article
              key={product.slug}
              className="rounded-3xl border border-border bg-surface-subtle/80 p-6 sm:p-8 space-y-6 transition-all duration-200 hover:border-control-border hover:bg-surface"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-surface font-serif text-xl text-foreground font-semibold shadow-xs"
                  >
                    {product.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-sans text-xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted">
                      {notes?.category ?? "A SOLVYN7 company"}
                    </p>
                  </div>
                </div>

                {product.status === "live" && product.productUrl ? (
                  <a className={actionLink} href={product.productUrl}>
                    Visit {product.name} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-control-border bg-surface px-3.5 py-1 text-xs font-medium text-muted">
                    <span className="size-1.5 rounded-full bg-accent" />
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

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                  {product.oneLiner || product.name}
                </h3>
                {(product.description || notes?.description) && (
                  <p className="max-w-reading text-sm sm:text-base text-muted leading-relaxed">
                    {notes?.description ?? product.description}
                  </p>
                )}
              </div>

              <ProductImage slug={product.slug} name={product.name} />

              <div className="pt-2 flex items-center justify-between">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground underline underline-offset-4 hover:text-accent transition-colors"
                >
                  Explore {product.name} details <span aria-hidden="true">→</span>
                </Link>
                <span className="text-xs text-muted font-mono">
                  A SOLVYN7 company
                </span>
              </div>
            </article>
          );
        })}
        {!products.length && (
          <p className="text-sm text-muted">Product announcements will appear here.</p>
        )}
      </div>
    </div>
  );
}
