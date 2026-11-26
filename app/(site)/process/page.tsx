import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import {
  actionLink,
  Section,
  textLink,
} from "@/components/site/content-layout";
import {
  EditorialHeading,
  EditorialPoints,
  IntroCallCard,
  PageHero,
} from "@/components/site/editorial-layout";
import { createPageMetadata } from "@/lib/seo";
import { ProcessCards } from "@/components/site/studio-sections";

const workingTogether = [
  [
    "Before work starts",
    "Share the workflow, intended users, and any designs or code you already have. Together we’ll agree on what the first release needs to do.",
  ],
  [
    "During the build",
    "Use weekly demos to review the working software. If a new requirement changes the scope, we’ll explain the effect on price and timing before committing to it.",
  ],
  [
    "At handoff",
    "We verify the release and walk through deployment and operation. Your team gets the code and documentation needed to run and update it.",
  ],
] as const;

export const metadata = createPageMetadata({
  title: "Our Software Process from Scope to Handoff | SOLVYN7",
  description:
    "See how we scope, design, build, and launch software. Learn when you’ll review working builds and what your team receives at the end of the project.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="How we work"
        headline="A written scope, weekly demos, and a documented handoff."
        description="We agree on deliverables, milestones, and communication before the build starts. You see working software as it takes shape and know what you’ll receive at the end."
      >
        <Link href="/start" className={actionLink}>
          Start a project →
        </Link>
        <Link href="/services" className={textLink}>
          Explore services →
        </Link>
      </PageHero>
      <Section alternate>
        <div className="mb-8 border-b border-border/80 pb-6">
          <EditorialHeading
            id="delivery-stages"
            label="Project stages"
            title="From discovery to handoff"
          >
            Six stages give your team clear points to make decisions, review the
            build, and prepare to own the release.
          </EditorialHeading>
        </div>
        <ProcessCards labelledBy="delivery-stages" overview />
      </Section>
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <EditorialHeading
            label="Working together"
            title="What we need from your team"
          >
            A short brief is enough to begin. Include a target date, prototype,
            or product link if you have one.
          </EditorialHeading>
          <EditorialPoints points={workingTogether} />
        </div>
      </Section>
      <Section alternate>
        <IntroCallCard />
      </Section>
      <NewsletterSection />
    </>
  );
}
