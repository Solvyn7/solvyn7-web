import { editorialCard, editorialCardFooter, editorialCardLabel } from "./editorial-card-styles";
import Link from "next/link";
import type { ReactNode } from "react";
import { Section, textLink, type SectionPalette } from "./content-layout";
import { serviceCatalog } from "@/lib/service-catalog";
import {
  ColumnSketchIllustration,
  CompassRoseIllustration,
  NautilusSpiralIllustration,
  MosaicCloudsIllustration,
} from "./editorial-illustrations";

const serviceArtwork = [
  { category: "Design", Illustration: ColumnSketchIllustration },
  { category: "Design", Illustration: ColumnSketchIllustration },
  { category: "Engineering", Illustration: CompassRoseIllustration },
  { category: "Engineering", Illustration: CompassRoseIllustration },
  { category: "Engineering", Illustration: CompassRoseIllustration },
  { category: "Integrations", Illustration: NautilusSpiralIllustration },
  { category: "Release", Illustration: CompassRoseIllustration },
  { category: "Integrations", Illustration: NautilusSpiralIllustration },
  { category: "Support", Illustration: MosaicCloudsIllustration },
];

type ProcessStep = {
  num: string;
  title: string;
  description: string;
  details: readonly [string, string, string, string];
  link?: { href: string; label: string };
};

const processSteps: readonly ProcessStep[] = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We listen to what you need, understand the problem space, and define what success looks like before making promises.",
    details: [
      "Stakeholder interviews",
      "Requirements gathering",
      "Technical feasibility audit",
      "Competitive landscape review",
    ],
  },
  {
    num: "02",
    title: "Scope & Quote",
    description:
      "Agree on the problem, the deliverables, and the boundaries of the work. You get a fixed price and timeline.",
    details: [
      "Deliverable breakdown",
      "Fixed-price proposal",
      "Milestone schedule",
      "Risk assessment",
    ],
  },
  {
    num: "03",
    title: "Design",
    description:
      "Make key flows and architectural decisions visible through prototypes before writing production code.",
    details: [
      "User flow mapping",
      "Wireframes & mockups",
      "Interactive prototype",
      "Design system setup",
    ],
  },
  {
    num: "04",
    title: "Build",
    description:
      "Review working software weekly against the agreed scope, with transparent decision logs and progress updates.",
    details: [
      "Sprint-based development",
      "Weekly demos & reviews",
      "Continuous integration",
      "Quality assurance testing",
    ],
  },
  {
    num: "05",
    title: "Launch",
    description:
      "Deploy to production with monitoring, documentation, and a clear support plan for the first 30 days.",
    details: [
      "Production deployment",
      "Performance monitoring",
      "User onboarding support",
      "Launch checklist completion",
    ],
  },
  {
    num: "06",
    title: "Handoff",
    description:
      "Verify the release, document deployment steps, and leave your team with complete operational autonomy.",
    details: [
      "Technical documentation",
      "Knowledge transfer sessions",
      "Maintenance playbook",
      "Ongoing support options",
    ],
  },
];

const pricingTiers = [
  {
    name: "Landing Page Sprint",
    price: "$2,500",
    period: "one-time",
    description:
      "A sharp, conversion-focused landing page delivered in 5 business days.",
    features: [
      "Custom responsive design",
      "Up to 5 content sections",
      "Contact / lead capture form",
      "SEO meta tags & Open Graph",
      "Mobile-first development",
      "One round of revisions",
      "Performance optimization",
      "Deployment & handoff docs",
    ],
    cta: "Start a project",
    href: "/start",
    highlighted: false,
  },
  {
    name: "Brand Sprint",
    price: "$4,500",
    period: "one-time",
    description:
      "A complete brand identity system designed and delivered in 10 business days.",
    features: [
      "Logo & wordmark design",
      "Color palette & typography",
      "Design tokens & style guide",
      "Business card & letterhead",
      "Social media templates",
      "Brand guidelines document",
      "Icon set & illustrations",
      "Two rounds of revisions",
    ],
    cta: "Start a project",
    href: "/start",
    highlighted: false,
  },
  {
    name: "Product Build",
    price: "$12,000",
    period: "starting at",
    description:
      "Full product design and development from brief to deployed software.",
    features: [
      "Discovery & requirements scoping",
      "UI/UX design with prototype",
      "Full-stack development",
      "Database design & API layer",
      "Authentication & security",
      "Testing & quality assurance",
      "Deployment & CI/CD setup",
      "30-day post-launch support",
    ],
    cta: "Start a project",
    href: "/start",
    highlighted: true,
  },
  {
    name: "Product Partner",
    price: "$5,000",
    period: "per month",
    description:
      "Ongoing design and engineering partnership with predictable monthly deliverables.",
    features: [
      "Dedicated product team",
      "Weekly working software reviews",
      "Continuous design iterations",
      "Feature development sprints",
      "Bug fixes & maintenance",
      "Performance monitoring",
      "Priority support channel",
      "Monthly progress reports",
    ],
    cta: "Start a project",
    href: "/start",
    highlighted: false,
  },
];

function CardTrack({
  labelledBy,
  children,
}: {
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      tabIndex={0}
      className="home-card-track grid auto-cols-[82%] grid-flow-col gap-6 overflow-x-auto snap-x snap-proximity sm:auto-cols-[calc((100%-4.5rem)/2)] lg:auto-cols-[calc((100%-6rem)/3)]"
    >
      {children}
    </div>
  );
}

export function ServiceCards({
  labelledBy,
  overview = false,
}: {
  labelledBy: string;
  overview?: boolean;
}) {
  return (
    <CardTrack labelledBy={labelledBy}>
      {serviceCatalog.map(({ title, description, id }, index) => {
        const { category, Illustration } = serviceArtwork[index];
        return (
          <Link
            key={id}
            href={
              overview
                ? `/start?service=${encodeURIComponent(title)}`
                : `/services#${id}`
            }
            id={overview ? id : undefined}
            className={editorialCard + " snap-start scroll-mt-24"}
          >
            <div>
              <div className="mb-3">
                <span className={editorialCardLabel}>
                  {category}
                </span>
              </div>
              <Illustration />
              <h3 className="mt-4 font-sans text-base font-semibold tracking-tight text-foreground transition-colors">
                {title}
              </h3>
              <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-3">
                {description}
              </p>
            </div>
            <div className={editorialCardFooter}>
              <span>{overview ? "Start a project" : "Overview"}</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
        );
      })}
    </CardTrack>
  );
}

export function StudioAboutSection({
  showAboutLink = true,
  palette,
}: {
  showAboutLink?: boolean;
  palette?: SectionPalette;
}) {
  return (
  <Section palette={palette} className="py-14 sm:py-20">
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          About Us
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
          A studio that builds its own products
        </h2>
        <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
          We&apos;re not an agency that only builds for others. We operate our own
          software products — which means we understand real production
          challenges, not just theoretical ones.
        </p>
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
        <div className="pt-4 flex flex-wrap gap-6 text-sm font-semibold text-foreground">
          <div>
            <span className="block text-2xl sm:text-3xl font-bold ">3+</span>
            Products in development
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-bold ">100%</span>
            Fixed-price projects
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-bold ">Weekly</span>
            Working software reviews
          </div>
        </div>
        {showAboutLink && (
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground underline underline-offset-4 hover:text-accent-orange transition-colors"
            >
              About the studio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  </Section>
  );
}

type ProcessSectionContent = {
  heading: string;
  link: { href: string; label: string };
  stageLabel: string;
  steps: readonly ProcessStep[];
};

export function StudioProcessSection({
  headingId,
  palette,
  alternate = true,
  content,
}: {
  headingId: string;
  alternate?: boolean;
  palette?: SectionPalette;
  content?: ProcessSectionContent;
}) {
  return (
    <Section alternate={alternate} palette={palette} className="py-12 sm:py-16">
      <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
        <h2 id={headingId} className="text-xs font-semibold uppercase tracking-wider text-muted">
          {content?.heading ?? "Our process"}
        </h2>
        <Link href={content?.link.href ?? "/process"} className={textLink}>
          {content?.link.label ?? "See the full process"} →
        </Link>
      </div>

      <ProcessCards labelledBy={headingId} steps={content?.steps} stageLabel={content?.stageLabel} />
    </Section>
  );
}

export function ProcessCards({
  labelledBy,
  overview = false,
  steps = processSteps,
  stageLabel = "Project stage",
}: {
  labelledBy: string;
  overview?: boolean;
  steps?: readonly ProcessStep[];
  stageLabel?: string;
}) {
  return (
    <CardTrack labelledBy={labelledBy}>
      {steps.map((step) => (
        <article
          key={step.title}
          id={overview ? `stage-${step.num}` : undefined}
          className="group flex snap-start scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-surface-subtle/90 p-6 sm:p-7 transition-all duration-200  hover:bg-surface hover:shadow-xs"
        >
          {/* hover:border-accent-orange */}
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted border border-border/70">
                {/* <span className="size-1 rounded-full bg-accent-orange" /> */}
                {stageLabel}
              </span>
              <span className="text-xs text-muted font-sans">{step.num}</span>
            </div>

            <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-foreground transition-colors">
              {step.title}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed">
              {step.description}
            </p>
          </div>

          <div className="mt-6">
            <div className="border-t border-border/80 pt-4 mb-4 grid gap-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="text-foreground font-medium">
                  {step.details[0]}
                </span>
                <span className="text-muted transition-colors">
                  {step.details[1]}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-foreground font-medium">
                  {step.details[2]}
                </span>
                <span className="text-muted">{step.details[3]}</span>
              </div>
            </div>

            <Link
              href={step.link?.href ?? (overview ? "/start" : `/process#stage-${step.num}`)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-surface px-4 py-2.5 text-xs sm:text-sm font-medium text-foreground transition-colors hover:border-transparent hover:bg-accent-hover hover:text-on-accent"
            >
              {step.link?.label ?? (overview ? "Start a project" : "See this stage")} →
            </Link>
          </div>
        </article>
      ))}
    </CardTrack>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {pricingTiers.map((tier) => (
        <article
          key={tier.name}
          className={
            "group relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 " +
            (tier.highlighted
              ? "border-accent bg-accent/5 shadow-md hover:shadow-lg"
              : "border-border bg-surface-subtle/50 hover:border-accent-orange hover:bg-surface hover:shadow-xs")
          }
        >
          {tier.highlighted && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-accent px-3 py-0.5 text-[11px] font-semibold text-on-accent">
              Most Popular
            </span>
          )}
          <div>
            <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">
              {tier.name}
            </h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                {tier.price}
              </span>
              <span className="text-xs text-muted">/{tier.period}</span>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
              {tier.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs sm:text-sm text-foreground"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="mt-0.5 size-3.5 shrink-0 text-accent"
                  >
                    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={tier.href}
            className={
              "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-feedback " +
              (tier.highlighted
                ? "bg-accent text-on-accent hover:bg-accent-hover hover:shadow-xs"
                : "border border-control-border bg-surface-subtle text-foreground hover:border-transparent hover:bg-accent-hover hover:text-on-accent")
            }
          >
            {tier.cta} →
          </Link>
        </article>
      ))}
    </div>
  );
}
