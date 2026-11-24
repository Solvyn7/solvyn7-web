import { Accordion } from "@/components/ui/accordion";
import { ProjectLink, Section } from "@/components/site/content-layout";
import { serviceOptions } from "@/lib/forms";
import { createPageMetadata } from "@/lib/seo";

const descriptions = [
  "Give your product a clear visual identity, typography system, and practical design tokens.",
  "Turn a concept into user flows, interactive interface designs, and a clickable prototype.",
  "Build a fast marketing site or full-stack web application around the work it needs to do.",
  "Build modern Android experiences for phones and tablets using Kotlin and Jetpack Compose.",
  "Build robust desktop software for internal workflows and specialized everyday tasks.",
  "Add AI reasoning features, connect external tool APIs, or automate repetitive manual steps.",
  "Prepare your Android application, metadata, and listing assets for Google Play release.",
  "Integrate secure payment gateways, recurring subscriptions, and invoicing into your product.",
  "Maintain, secure, and improve existing software systems with documented releases.",
];

export const metadata = createPageMetadata({
  title: "Fixed-Price Software Development Services | SOLVYN7",
  description:
    "Explore SOLVYN7’s fixed-price services, from product design and web development to Android apps, AI integrations, and software maintenance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* Editorial Hero */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Fixed-Scope Services
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            Software development services
          </h1>
          <p className="mt-4 font-sans text-lg sm:text-xl font-medium text-muted leading-relaxed">
            We turn early briefs, messy workflows, and complex requirements into polished, dependable software tools.
          </p>

          <div className="mt-8 grid gap-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <p>
              Bring us a product idea, an existing codebase, or a workflow that has outgrown spreadsheets. We’ll turn the brief into agreed deliverables and a fixed quote.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <ProjectLink />
          </div>
        </div>
      </Section>

      {/* Services Grid (Anthropic Card Anatomy) */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            What we build
          </h2>
          <span className="text-xs text-muted font-mono">9 Core Disciplines</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {descriptions.map((description, index) => (
            <article
              key={description}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface-subtle/80 p-6 transition-all duration-200 hover:border-control-border hover:bg-surface"
            >
              <div>
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
                <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight text-foreground">
                  {serviceOptions[index]}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted font-medium">
                <span>Fixed-price quote</span>
                <span aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* FAQ / Project Questions Accordion */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Common Inquiries
          </span>
          <h2 className="mt-2 mb-8 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Project questions
          </h2>

          <Accordion
            items={[
              {
                id: "starting-point",
                title: "Can we start with an existing product or codebase?",
                content: (
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    Yes. Share the current workflow, which parts need to change, and any technical constraints. That helps us scope the work around what your team already uses without unnecessary rewrites.
                  </p>
                ),
              },
              {
                id: "pricing",
                title: "How do you price a project?",
                content: (
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    We scope the work first and provide a fixed quote for the agreed deliverables. You know the exact cost and milestone schedule before we begin.
                  </p>
                ),
              },
              {
                id: "handoff",
                title: "What happens at handoff?",
                content: (
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    We walk through the deliverables together, provide comprehensive setup documentation and operational walkthroughs, and agree on any ongoing maintenance or support you need after launch.
                  </p>
                ),
              },
            ]}
          />

          <div className="mt-10">
            <ProjectLink />
          </div>
        </div>
      </Section>
    </>
  );
}
