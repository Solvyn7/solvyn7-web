import { DraftNotice, Intro, Section } from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

const values = [
  [
    "Make the everyday task easier",
    "Start with the work someone needs to get done. Give the common path the most attention and make the next action clear.",
  ],
  [
    "Put decisions in the open",
    "Explain what a project includes, what needs a decision, and what changes when a new requirement appears.",
  ],
  [
    "Build for the next owner",
    "Treat maintainable code, clear handoffs, and sensible defaults as part of the work.",
  ],
  [
    "Stay close to the problem",
    "Use a working prototype or a real example to learn what deserves more time.",
  ],
];
export const metadata = createPageMetadata({
  title: "About the Studio | SOLVYN7",
  description:
    "Learn about SOLVYN7, an independent product studio that builds its own software and helps other teams ship theirs.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section>
        <Intro title="About SOLVYN7">
          <p>
            We’re an independent product studio. We build and operate our own
            software and work with other teams on fixed-price projects.
          </p>
          <p>
            Our products start with specific questions about how people find
            work, understand what a build left open, and account for the cost of
            a completed task.
          </p>
        </Intro>
      </Section>
      <Section alternate>
        <h2 className="text-h2">What we’re working toward</h2>
        <p className="mt-4 max-w-reading">
          Our mission is to build useful products and help other teams ship
          theirs. We’re building a studio with several sustainable software
          products.
        </p>
      </Section>
      <Section>
        <h2 className="text-h2">Our values</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {values.map(([value, description]) => (
            <li key={value} className="border-t border-border pt-4">
              <h3 className="text-h4">{value}</h3>
              <p className="mt-2 max-w-reading text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Section>
      {isStaging() && (
        <Section alternate>
          <h2 className="mb-4 text-h2">Team</h2>
          <DraftNotice>
            [DUMMY] Founder bio and team information pending
          </DraftNotice>
        </Section>
      )}
    </>
  );
}
