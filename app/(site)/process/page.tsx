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
    "Discuss goals, users, constraints, and what a successful result looks like.",
  ],
  [
    "Design",
    "Map the key flows and review the interface before implementation.",
  ],
  ["Build", "Develop the agreed scope and review working software together."],
  [
    "Launch",
    "Verify the release, prepare the handoff, and put it in front of users.",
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
        <ol className="grid max-w-reading gap-5">
          {steps.map(([title, text], index) => (
            <li key={title}>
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
