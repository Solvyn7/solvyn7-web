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

const services = [
  [
    "Design the product",
    "Define the core journey, work through difficult interactions, and turn the agreed direction into a prototype your team can review.",
  ],
  [
    "Build the software",
    "Create a marketing site, web application, Android app, or desktop tool around the tasks people need to complete.",
  ],
  [
    "Extend what works",
    "Connect existing tools, add an AI-assisted workflow, or improve the parts of a live product that create friction.",
  ],
];

const steps = [
  [
    "Scope",
    "Agree on the problem, the deliverables, and the boundaries of the work.",
  ],
  ["Design", "Make key flows and decisions visible before implementation."],
  ["Build", "Review the working software against the agreed scope."],
  [
    "Handoff",
    "Verify the release and leave the team with a clear way to run it.",
  ],
];

export default async function Page() {
  const products = await getPublicProducts();
  const trackingEnabled =
    process.env.ENABLE_WEB_ANALYTICS === "1" &&
    process.env.ENABLE_WEB_ANALYTICS_CUSTOM_EVENTS === "1";
  return (
    <>
      <JsonLd data={studioStructuredData(siteOrigin())} />
      <Section>
        <h1 className="text-[clamp(2rem,1.45rem+2.4vw,3.5rem)] leading-[1.09] font-semibold tracking-tight">
          We build software that makes hard work clearer.{" "}
          <span className="font-display font-normal">
            We build our own products and help teams turn good ideas into tools
            people rely on.
          </span>
        </h1>
        <div className="mt-9 ml-auto grid max-w-md gap-4">
          <p className="text-muted">
            Explore the products we’re building around real decisions at work,
            or bring us a brief for a product your team is ready to make.
          </p>
          <div className="flex flex-wrap gap-3">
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
        </div>
      </Section>
      <Section alternate>
        <ProductShowcase products={products} />
      </Section>
      <Section>
        <h2 className="font-display text-h2">
          From a useful idea to working software
        </h2>
        <p className="mt-3 max-w-reading text-muted">
          Bring us a new product, a workflow held together by spreadsheets, or a
          live app that needs attention. We’ll define the work before quoting
          it.
        </p>
        <div className="my-7 grid gap-3 md:grid-cols-3">
          {services.map(([title, description]) => (
            <article
              key={title}
              className="rounded-panel border border-border bg-surface p-5"
            >
              <h3 className="text-h4">{title}</h3>
              <p className="mt-3 text-small text-muted">{description}</p>
            </article>
          ))}
        </div>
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
        <h2 className="font-display text-h2">How we work</h2>
        <ol className="my-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([step, description]) => (
            <li key={step} className="border-t border-border pt-4">
              <h3 className="text-h4">{step}</h3>
              <p className="mt-2 text-small text-muted">{description}</p>
            </li>
          ))}
        </ol>
        <Link href="/process" className={actionLink}>
          See the process
        </Link>
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-[1fr_1.5fr]">
          <h2 className="font-display text-h2">
            A studio that builds its own products
          </h2>
          <div>
            <p className="max-w-reading text-muted">
              Operating our own software keeps us close to what happens after
              release. We bring that perspective to client work, from the first
              product decision to the details someone else will need to
              maintain.
            </p>
            <Link
              href="/about"
              className="mt-3 inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
            >
              About the studio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </Section>
      <Section alternate>
        <h2 className="font-display text-h2">What are you building?</h2>
        <p className="mt-3 mb-5 max-w-reading text-muted">
          Tell us who it’s for, where you are now, and what you’d like to put in
          their hands.
        </p>
        <ProjectLink />
      </Section>
    </>
  );
}
