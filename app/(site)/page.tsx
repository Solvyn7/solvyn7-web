import Link from "next/link";
import {
  ProjectLink,
  Section,
  actionLink,
  textLink,
} from "@/components/site/content-layout";
import { ProductShowcase } from "@/components/site/product-showcase";
import { TrackedLink } from "@/components/site/tracked-link";
import { JsonLd } from "@/components/site/json-ld";
import {
  ColumnSketchIllustration,
  CompassRoseIllustration,
  NautilusSpiralIllustration,
  MosaicCloudsIllustration,
} from "@/components/site/editorial-illustrations";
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

const announcementCards = [
  {
    tag: "Product",
    date: "Nov 24, 2026",
    title: "Introducing Workup 1.0",
    description:
      "A focused lead inbox and decision engine for independent operators and specialized consultancies.",
    detailLabel: "Product Details",
    detailValue: "Workup →",
    statusLabel: "Release Status",
    statusValue: "Prelaunch ↗",
    href: "/products/workup",
  },
  {
    tag: "Telemetry",
    date: "Oct 18, 2026",
    title: "Introducing LeanLoop",
    description:
      "Real-time cost observability and token telemetry for AI workflows in production pipelines.",
    detailLabel: "Product Details",
    detailValue: "LeanLoop →",
    statusLabel: "Release Status",
    statusValue: "Development ↗",
    href: "/products/leanloop",
  },
  {
    tag: "Security",
    date: "Sep 29, 2026",
    title: "Introducing Keelix",
    description:
      "Automated surface exposure and build security review for modern AI-assisted web applications.",
    detailLabel: "Product Details",
    detailValue: "Keelix →",
    statusLabel: "Release Status",
    statusValue: "Development ↗",
    href: "/products/keelix",
  },
];

const learnMoreCards = [
  {
    tag: "Product Design",
    title: "Design the product",
    description:
      "Define the core journey, work through difficult interactions, and turn agreed direction into an interactive prototype.",
    illustration: <ColumnSketchIllustration />,
    href: "/services",
  },
  {
    tag: "Engineering",
    title: "Build the software",
    description:
      "Create marketing sites, full-stack web applications, Android apps, and desktop tools around the workflows people rely on.",
    illustration: <CompassRoseIllustration />,
    href: "/services",
  },
  {
    tag: "AI Workflows",
    title: "Extend what works",
    description:
      "Connect existing business tools, integrate AI-assisted reasoning, or eliminate the operational bottlenecks that create friction.",
    illustration: <NautilusSpiralIllustration />,
    href: "/services",
  },
  {
    tag: "Studio Process",
    title: "From scope to handoff",
    description:
      "Transparent milestones, weekly working software reviews, and documented releases ready for long-term ownership.",
    illustration: <MosaicCloudsIllustration />,
    href: "/process",
  },
];

const steps = [
  [
    "Scope",
    "Agree on the problem, the deliverables, and the boundaries of the work before writing a line of code.",
  ],
  ["Design", "Make key flows and architectural decisions visible through prototypes before implementation."],
  ["Build", "Review working software weekly against the agreed scope, with transparent decision logs."],
  [
    "Handoff",
    "Verify the release, document deployment steps, and leave your team with complete operational autonomy.",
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

      {/* Hero Section */}
      <Section className="pt-4 sm:pt-8 pb-0">
        <div className="max-w-6xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.14] tracking-tight">
            <span className="font-sans font-bold text-foreground">
              We build software that makes hard work clearer.
            </span>{" "}
            <span className="font-serif font-normal text-foreground">
              We build our own products and help teams turn good ideas into tools
              people rely on.
            </span>
          </h1>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-t border-border/80 pt-6">
            <p className="max-w-xl text-sm sm:text-base text-muted leading-relaxed">
              Explore the software we’re building around real operational
              decisions, or bring us a brief for a fixed-price build.
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TrackedLink
                href="/products"
                event="Explore products"
                trackingEnabled={trackingEnabled}
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-accent px-5 py-2 text-xs sm:text-sm font-medium text-on-accent transition-all duration-feedback hover:bg-accent-hover hover:shadow-xs"
              >
                Explore products →
              </TrackedLink>
              <TrackedLink
                href="/start"
                event="Start a project"
                trackingEnabled={trackingEnabled}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-control-border bg-surface-subtle px-5 py-2 text-xs sm:text-sm font-medium text-foreground transition-all duration-feedback hover:bg-surface-hover hover:border-foreground"
              >
                Start a project
              </TrackedLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Full-width Video Player — 100vh, muted, looped, no controls */}
      <div className="mx-auto w-full max-w-7xl mb-8">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-screen w-full object-cover"
        >
          <source src="/pro-launch.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Anthropic Announcement / Model Cards Section (3-column) */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Product Announcements
          </h2>
          <Link href="/products" className={textLink}>
            All products →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {announcementCards.map((card) => (
            <article
              key={card.title}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-subtle/90 p-6 sm:p-7 transition-all duration-200 hover:border-control-border hover:bg-surface hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted border border-border/70">
                    <span className="size-1 rounded-full bg-accent" />
                    {card.tag}
                  </span>
                  <time className="text-xs text-muted font-sans">
                    {card.date}
                  </time>
                </div>

                <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="border-t border-border/80 pt-4 mb-4 grid gap-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground font-medium">
                      {card.detailLabel}
                    </span>
                    <span className="text-muted group-hover:text-foreground transition-colors">
                      {card.detailValue}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground font-medium">
                      {card.statusLabel}
                    </span>
                    <span className="text-muted">{card.statusValue}</span>
                  </div>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-surface px-4 py-2.5 text-xs sm:text-sm font-medium text-foreground transition-colors hover:bg-surface-hover hover:border-control-border"
                >
                  Read announcement →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* "Learn More" Section (4-column Editorial Cards with Artworks) */}
      <Section className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Learn more
          </h2>
          <Link href="/services" className={textLink}>
            Explore services →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {learnMoreCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-surface-subtle/50 p-4 transition-all duration-200 hover:border-control-border hover:bg-surface"
            >
              <div>
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted border border-border/60">
                    {card.tag}
                  </span>
                </div>
                {card.illustration}
                <h3 className="mt-4 font-sans text-base font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-3">
                  {card.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-medium text-muted group-hover:text-foreground">
                <span>Overview</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Flagship Product Showcase */}
      <Section alternate className="py-14 sm:py-20">
        <ProductShowcase products={products} />
      </Section>

      {/* Process Section */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Methodology
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            How we work
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
            From an initial conversation to working software in users’ hands, we
            keep our process predictable, scoped, and transparent.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([step, description], index) => (
            <li
              key={step}
              className="rounded-2xl border border-border/80 bg-surface-subtle/50 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs text-muted">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight text-foreground">
                  {step}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Link href="/process" className={actionLink}>
            See full process →
          </Link>
        </div>
      </Section>

      {/* Studio Philosophy Manifesto */}
      <Section alternate className="py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Studio Philosophy
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              A studio that builds its own products
            </h2>
          </div>
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Operating our own software keeps us close to what happens after
              release: database migrations, user questions, latency spikes, and
              the true cost of maintenance.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              We bring that real-world ownership perspective to every client
              engagement. When we design and code for your team, we build tools
              that can be cleanly maintained, extended, and trusted.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground underline underline-offset-4 hover:text-accent transition-colors"
              >
                About the studio <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Project Intake CTA */}
      <Section className="py-14 sm:py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-foreground">
            What are you building?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Tell us who it’s for, where your software stands today, and what
            you’d like to ship next.
          </p>
          <div className="mt-8 flex justify-center">
            <ProjectLink />
          </div>
        </div>
      </Section>
    </>
  );
}
