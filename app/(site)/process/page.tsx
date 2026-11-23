import { Intro, ProjectLink, Section } from "@/components/site/content-layout";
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
    "Walk through the current workflow and identify the outcome that matters most. We agree on deliverables, constraints, and what belongs outside the first release.",
  ],
  [
    "Design",
    "Map the key screens and decisions. Use a prototype or design review to work through the details before implementation.",
  ],
  [
    "Build",
    "Develop the agreed scope and review working software together. Raise scope changes as decisions while there’s still time to make them.",
  ],
  [
    "Launch",
    "Check the release against the agreed flows and prepare the handoff. Document what someone needs to operate the product once it’s live.",
  ],
  [
    "Grow",
    "Review feedback and agree on any further improvements or maintenance.",
  ],
];

export default function ProcessPage() {
  return (
    <>
      <Section>
        <Intro title="How we work">
          <p>
            We agree on the scope, deliverables, timeline, and how we’ll
            communicate before work starts.
          </p>
        </Intro>
      </Section>
      <Section alternate>
        <h2 className="mb-6 text-h2">Project stages</h2>
        <ol className="grid gap-5 lg:grid-cols-2">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t border-border pt-4">
              <h3 className="text-h4">
                {index + 1}. {title}
              </h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <h2 className="mb-4 text-h2">What to bring</h2>
        <p className="mb-5 max-w-reading">
          Share the problem, the people you’re building for, and any designs or
          existing code you want us to review.
        </p>
        <ProjectLink />
      </Section>
    </>
  );
}
