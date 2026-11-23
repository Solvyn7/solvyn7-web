import Image from "next/image";
import Link from "next/link";
import workup from "@/sample/pro1.png";
import leanloop from "@/sample/pro2.png";
import keelix from "@/sample/pro3.png";
import type { getPublicProducts } from "@/lib/public-content";
import { Badge } from "@/components/ui/content";
import { DraftNotice, textLink } from "./content-layout";
import { Wordmark } from "./wordmark";

const images = { workup, leanloop, keelix };

export function ProductImage({ slug, name }: { slug: string; name: string }) {
  const image = Object.hasOwn(images, slug)
    ? images[slug as keyof typeof images]
    : undefined;
  if (!image) return null;
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-panel border border-border bg-surface">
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
    <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
      <div>
        <h2 className="mb-4 text-h2">Our products</h2>
        <Wordmark />
      </div>
      <div className="grid gap-12">
        {products.map((product) => (
          <article key={product.slug} className="grid gap-3">
            <ProductImage slug={product.slug} name={product.name} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-h3">
                <Link href={`/products/${product.slug}`} className={textLink}>
                  {product.name}
                </Link>
              </h3>
              <Badge>
                {product.status === "live"
                  ? "Live"
                  : product.status === "early_access"
                    ? "Early access"
                    : "Coming soon"}
              </Badge>
            </div>
            {product.draft && (
              <DraftNotice>[DUMMY] Working product description</DraftNotice>
            )}
            {product.oneLiner && (
              <p className="text-muted">{product.oneLiner}</p>
            )}
          </article>
        ))}
        {!products.length && <p>Product announcements will appear here.</p>}
      </div>
    </div>
  );
}
