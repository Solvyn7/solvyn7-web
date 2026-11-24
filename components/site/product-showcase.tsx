import Image from "next/image";
import Link from "next/link";
import workup from "@/sample/pro1.png";
import leanloop from "@/sample/pro2.png";
import keelix from "@/sample/pro3.png";
import type { getPublicProducts } from "@/lib/public-content";
import { actionLink, DraftNotice } from "./content-layout";
import { IntroCallCard } from "./editorial-layout";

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
      {/* <figcaption className="mt-2 text-xs text-muted flex items-center justify-between">
        <span>Prelaunch preview</span>
        <span className="font-mono text-[11px]">SOLVYN7 Product</span>
      </figcaption> */}
    </figure>
  );
}

export function ProductShowcase({
  products,
  showIntroCall = false,
}: {
  showIntroCall?: boolean;
  products: Awaited<ReturnType<typeof getPublicProducts>>;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)]">
      <div className="min-w-0 self-start lg:sticky lg:top-24">
        <div className="border-t-2 border-accent pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Studio portfolio</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Software for decisions people make every day.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            See how we approach freelance lead discovery, AI workflow costs, and release readiness in our own products.
          </p>
        </div>
      </div>

      <div className="grid min-w-0 gap-8 sm:gap-12">
        {products.map((product) => {
          const notes = Object.hasOwn(productNotes, product.slug)
            ? productNotes[product.slug]
            : undefined;
          return (
            <article
              key={product.slug}
              className="space-y-6 rounded-3xl border border-border bg-surface-subtle/50 p-4 transition-colors hover:border-control-border sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border font-serif text-xl text-foreground font-semibold shadow-xs"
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
                      {notes?.category ?? "A SOLVYN7 product"}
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



              <ProductImage slug={product.slug} name={product.name} />

              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                  {product.oneLiner || notes?.category || product.name}
                </h3>
                {(product.description || notes?.description) && (
                  <p className="max-w-reading text-sm sm:text-base text-muted leading-relaxed">
                    {notes?.description ?? product.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-4">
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
        {showIntroCall && <IntroCallCard />}
        {!products.length && (
          <p className="text-sm text-muted">Product announcements will appear here.</p>
        )}
      </div>
    </div>
  );
}
