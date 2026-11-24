import { ProjectLink, Section } from "@/components/site/content-layout";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "How We Build Software | SOLVYN7",
  description:
    "See how SOLVYN7 takes a project from discovery and design through development, launch, and ongoing improvements.",
  path: "/process",
});

const steps = [
  [
    "Discover",
    "Walk through the current workflow and identify the outcome that matters most. We agree on deliverables, technical constraints, and what belongs outside the initial release.",
  ],
  [
    "Design",
    "Map the key screens, interaction models, and technical architectures. Use clickable prototypes to resolve hard edge cases before writing production code.",
  ],
  [
    "Build",
    "Develop the agreed scope and review working software together weekly. Any new requirements are evaluated openly with clear schedule and trade-off visibility.",
  ],
  [
    "Launch",
    "Verify the release against user journeys, run automated test suites, and document everything someone else needs to deploy and operate the software.",
  ],
  [
    "Grow",
    "Monitor real user metrics, evaluate feedback, and agree on further iterative improvements or long-term operational maintenance.",
  ],
];

export default function ProcessPage() {
  return (
    <>
      {/* Editorial Hero */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Delivery Model
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            How we work
          </h1>
          <p className="mt-4 font-sans text-lg sm:text-xl font-medium text-muted leading-relaxed">
            Predictable scoping, weekly reviews of working software, and complete autonomy when we hand over the keys.
          </p>

          <div className="mt-8 grid gap-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <p>
              We agree on the scope, deliverables, timeline, and how we’ll communicate before work starts. No endless retainer creep, no hidden costs.
            </p>
          </div>
        </div>
      </Section>

      {/* Project Stages (Numbered Anthropic Editorial Cards) */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Project stages
          </h2>
          <span className="text-xs text-muted font-mono">5 Phases</span>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, text], index) => (
            <li
              key={title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface-subtle/80 p-6 transition-all duration-200 hover:border-control-border hover:bg-surface"
            >
              <div>
                <span className="font-mono text-xs text-muted">Stage 0{index + 1}</span>
                <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* What to bring / Intake */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Getting Started
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            What to bring
          </h2>
          <p className="mt-4 mb-8 text-sm sm:text-base text-muted leading-relaxed">
            Share the problem, the people you’re building for, and any designs or existing code you want us to review. A short paragraph is plenty to get a conversation started.
          </p>
          <ProjectLink />
        </div>
      </Section>
    </>
  );
}
