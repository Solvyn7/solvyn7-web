import { DraftNotice, Intro, Section } from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

const values = [
  "Simplicity",
  "Craft",
  "Speed",
  "Honesty",
  "Ownership",
  "Reliability",
  "Security",
  "Transparency",
  "Long-term thinking",
  "Customer focus",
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
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {values.map((value) => (
            <li key={value}>{value}</li>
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
