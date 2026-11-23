import Link from "next/link";
import {
  ProjectLink,
  Section,
  actionLink,
} from "@/components/site/content-layout";
import { ProductShowcase } from "@/components/site/product-showcase";
import { TrackedLink } from "@/components/site/tracked-link";
import { JsonLd } from "@/components/site/json-ld";
import { getPublicProducts } from "@/lib/public-content";
import {
  createPageMetadata,
  siteOrigin,
  studioDescription,
  studioStructuredData,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Independent Product Studio & Software Builds | SOLVYN7",
  description: studioDescription,
  path: "/",
});

export const revalidate = 60;

export default async function Page() {
  const products = await getPublicProducts();
  const trackingEnabled =
    process.env.ENABLE_WEB_ANALYTICS === "1" &&
    process.env.ENABLE_WEB_ANALYTICS_CUSTOM_EVENTS === "1";
  return (
    <>
      <JsonLd data={studioStructuredData(siteOrigin())} />
      <Section>
        <h1 className="max-w-reading font-display text-display">
          We build products. Then we build yours.
        </h1>
        <p className="mt-5 max-w-reading text-muted">
          SOLVYN7 is an independent product studio. We build our own software
          and help other teams ship theirs through fixed-price projects.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <TrackedLink
            href="/products"
            event="Explore products"
            trackingEnabled={trackingEnabled}
            className="inline-flex min-h-11 items-center rounded-control border border-control-border bg-accent px-4 text-small text-on-accent hover:underline"
          >
            Explore products
          </TrackedLink>
          <TrackedLink
            href="/start"
            event="Start a project"
            trackingEnabled={trackingEnabled}
            className="inline-flex min-h-11 items-center rounded-control border border-control-border px-4 text-small hover:bg-surface"
          >
            Start a project
          </TrackedLink>
        </div>
      </Section>
      <Section alternate>
        <ProductShowcase products={products} />
      </Section>
      <Section>
        <h2 className="text-h2">What we build for clients</h2>
        <p className="my-4 max-w-reading">
          Websites, web apps, Android and desktop software, product design, and
          AI integrations.
        </p>
        <TrackedLink
          href="/services"
          className={actionLink}
          event="See services"
          trackingEnabled={trackingEnabled}
        >
          See our services
        </TrackedLink>
      </Section>
      <Section alternate>
        <h2 className="text-h2">How we work</h2>
        <ol className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Agree on the scope",
            "Design the experience",
            "Build and review",
            "Launch and hand off",
          ].map((step) => (
            <li key={step} className="border-t border-control-border pt-3">
              {step}
            </li>
          ))}
        </ol>
        <Link href="/process" className={actionLink}>
          See the process
        </Link>
      </Section>
      <Section>
        <h2 className="text-h2">What we value</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          <li>Craft</li>
          <li>Honesty</li>
          <li>Ownership</li>
          <li>Speed</li>
        </ul>
      </Section>
      <Section alternate>
        <h2 className="mb-5 text-h2">What are you building?</h2>
        <ProjectLink />
      </Section>
    </>
  );
}
