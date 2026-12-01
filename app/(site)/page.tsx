import { WorkupArtwork, WorkupLogo } from "@/components/site/workup-artwork";
import { workupCaseStudy } from "@/content/workup-case-study";
import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import {
  ProjectLink,
  Section,
  accentActionLink,
  actionLink,
  secondaryActionLink,
  textLink,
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

import {
  PricingCards,
  ServiceCards,
  StudioAboutSection,
  StudioProcessSection,
} from "@/components/site/studio-sections";

export const metadata = createPageMetadata({
  title: "Independent Product Studio & Software Builds | SOLVYN7",
  description: studioDescription,
  path: "/",
});

export const revalidate = 60;

/* ── FAQ data ───────────────────────────────────────────────────────── */
const faqItems = [
  {
    question: "How long does a typical project take?",
    answer:
      "Your timeline depends on the work. Before we start, we agree on the scope and put the schedule in your proposal.",
  },
  {
    question: "Can you work with our existing codebase?",
    answer:
      "Yes. Share your current stack, which parts need to change, and any technical constraints. We scope the work around what your team already uses without unnecessary rewrites.",
  },
  {
    question: "How do you handle revisions?",
    answer:
      "You can give feedback at weekly reviews. If a request changes the agreed scope, we explain the impact and send a written quote before starting the additional work.",
  },
  {
    question: "What happens after the project is delivered?",
    answer:
      "We hand over the agreed source code, design files, accounts, and setup documentation. If you need ongoing help, ask us about maintenance and support.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We work with Next.js, React, TypeScript, Tailwind CSS, Kotlin, Jetpack Compose, Node.js, PostgreSQL, and modern AI APIs. We choose the best tools for each project's requirements.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "If you need a confidentiality agreement, mention it in your inquiry so we can discuss it before you share sensitive details.",
  },
];

export default async function Page() {
  const products = await getPublicProducts();
  const workup = products.find(({ slug }) => slug === "workup");
  const trackingEnabled =
    process.env.ENABLE_WEB_ANALYTICS === "1" &&
    process.env.ENABLE_WEB_ANALYTICS_CUSTOM_EVENTS === "1";

  return (
    <>
      <JsonLd data={studioStructuredData(siteOrigin())} />

      {/* ═══ 1. SHOWCASE / HERO ═══ */}
      <Section className="pt-0 sm:pt-0 pb-0">
        <div className="max-w-6xl">
          <h1
            data-showcase-heading
            className="text-[1.70rem] leading-[1.24] tracking-normal sm:text-[2.125rem] md:text-[2.70rem] lg:text-[2.7rem]"
          >
            <span className="block font-rounded font-bold text-[light-dark(#000,var(--studio-foreground))] text-accent-orange">
              Make the <span className="text-accent-orange">hard</span> work
              easier.
            </span>{" "}
            <span className="font-serif font-normal text-[light-dark(#000,var(--studio-foreground))]">
              We build products that make everyday decisions clearer.
              <br />
              We help founders and small teams ship theirs.
            </span>
          </h1>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-t border-border/80 pt-2">
            <p className="max-w-xl text-sm sm:text-base text-muted leading-relaxed">
              Explore our products or tell us what you want to build. We work
              with founders and small teams at a fixed price.
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TrackedLink
                href="/products"
                event="Explore products"
                trackingEnabled={trackingEnabled}
                className={accentActionLink}
              >
                Explore products →
              </TrackedLink>
              <TrackedLink
                href="/start"
                event="Start a project"
                trackingEnabled={trackingEnabled}
                className={secondaryActionLink}
              >
                Start a project
              </TrackedLink>
            </div>
          </div>
        </div>
      </Section>

      {workup && (
        <div className="mx-auto mb-10 w-full max-w-7xl px-gutter">
          <section
            aria-labelledby="workup-announcement"
            className="grid min-w-0 gap-2 sm:grid-cols-2"
          >
            <div className="min-w-0 sm:col-span-2">
              <a
                href="https://useworkup.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit WorkUp"
                className="block cursor-pointer overflow-hidden rounded-2xl transition-transform duration-300 ease-out hover:scale-[1.01] motion-reduce:transition-none motion-reduce:hover:scale-100"
              >
                <WorkupArtwork
                  oppositeTheme
                  sizes="(min-width: 80rem) 75rem, 100vw"
                />
              </a>
            </div>
          </section>
        </div>
      )}

      {/* ═══ 2. PRODUCTS SHOWCASE ═══ */}
      <Section alternate className="py-4 sm:py-4">
        <ProductShowcase products={products} showIntroCall />
      </Section>

      <StudioAboutSection />

      {/* Services */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2
            id="home-services"
            className="text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Services for designing, building, and improving software
          </h2>
          <Link href="/services" className={textLink}>
            Explore services →
          </Link>
        </div>

        <ServiceCards labelledBy="home-services" />
      </Section>

      {/* ═══ 5. PRICING ═══ */}
      <Section className="py-14 sm:py-20">
        <div id="pricing" className="scroll-mt-24 text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Pricing
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Transparent, fixed-price packages
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-muted leading-relaxed">
            The figures below are provisional. Every project starts with a
            written scope and a fixed quote.
          </p>
        </div>

        <PricingCards />
        <div className="mt-8 text-center">
          <Link href="/pricing" className={textLink}>
            Compare packages →
          </Link>
        </div>
      </Section>

      <StudioProcessSection headingId="home-process" />

      {/* ═══ 7. WHY US ═══ */}
      <Section className="py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Why SOLVYN7
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              What you can expect from us
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              You get a clear scope, working software to review each week, and
              the documentation to run the release after handoff.
            </p>
          </div>
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              We agree on deliverables, milestones, and a fixed quote before
              work starts. During the build, weekly demos give your team a
              chance to try the software and flag changes early.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              At launch, we walk your team through the deployment and share the
              source code and setup instructions. You can run the release, make
              updates, and bring in support when you need it.
            </p>
            <div className="pt-2">
              <Link href="/process" className={textLink}>
                See how we work <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══ 8. FAQ ═══ */}
      <Section alternate className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              FAQ
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Frequently asked questions
            </h2>
          </div>

          <div className="divide-y divide-border">
            {faqItems.map((item) => (
              <FaqItem key={item.question} {...item} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted mb-4">
              Have a different question?
            </p>
            <Link href="/contact" className={actionLink}>
              Get in touch →
            </Link>
          </div>
        </div>
      </Section>

      {/* ═══ CTA ═══ */}
      <Section className="pt-12 sm:pt-12 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-foreground">
            What are you building?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Tell us who it&apos;s for, where your software stands today, and
            what you&apos;d like to ship next.
          </p>
          <div className="mt-8 flex justify-center">
            <ProjectLink />
          </div>
        </div>
      </Section>
      <NewsletterSection />
    </>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer items-center justify-between py-5 text-left list-none [&::-webkit-details-marker]:hidden">
        <span className="text-sm sm:text-base font-semibold text-foreground pr-4">
          {question}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="size-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
        >
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="pb-5 pr-8">
        <p className="text-xs sm:text-sm text-muted leading-relaxed">
          {answer}
        </p>
      </div>
    </details>
  );
}
