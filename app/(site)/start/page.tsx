import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import { EditorialHeading, PageHero } from "@/components/site/editorial-layout";
import { Section, textLink } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { StudioProcessSection } from "@/components/site/studio-sections";
import { serviceOptions } from "@/lib/forms";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Start a Fixed-Price Software Project | SOLVYN7",
  description:
    "Tell us who your software is for, what you need to build, and when you need it. We’ll review your brief and follow up with questions or next steps.",
  path: "/start",
});

const inquiryProcess = {
  heading: "What happens after you send your brief",
  link: { href: "/process", label: "See the full process" },
  stageLabel: "Project stage",
  steps: [
    {
      num: "01",
      title: "Review your brief",
      description: "We read through what you’re building, who it’s for, and where the project stands. We use any examples or deadlines you share to understand what needs attention first.",
      details: ["We review", "Goals and timing", "We identify", "Open questions"],
      link: { href: "/services", label: "Explore our services" },
    },
    {
      num: "02",
      title: "Clarify the first release",
      description: "If there’s a fit, we’ll follow up with questions. An intro call can help us agree on the first workflow and flag dependencies that could affect the plan.",
      details: ["Discussion", "First useful workflow", "Dependencies", "Access and integrations"],
      link: { href: "/contact#book-a-call", label: "Book an intro call" },
    },
    {
      num: "03",
      title: "Agree on the scope",
      description: "Once we understand the work, we outline the deliverables, milestones, and fixed price so you can review the proposal before deciding whether to proceed.",
      details: ["Proposal", "Written scope", "Estimate", "Fixed price"],
      link: { href: "/pricing", label: "Explore pricing" },
    },
    {
      num: "04",
      title: "Plan the kickoff",
      description: "If you approve the proposal, we agree on a start date, confirm who owns each next step, and set a schedule for reviewing working software.",
      details: ["Kickoff", "Owners and access", "Reviews", "Working builds"],
      link: { href: "/process#stage-04", label: "See how we build" },
    },
  ],
} as const;

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const selectedService = serviceOptions.find((option) => option === service);
  return (
    <>
      <PageHero
        title="Start a project"
        headline="Tell us what you want to build."
        description="A short brief is enough to start. Tell us who it’s for, what they need to do, and where the work stands today."
      >
        <Link href="/contact#book-a-call" className={textLink}>
          Prefer an intro call? →
        </Link>
      </PageHero>
      <Section alternate>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.35fr]">
          <EditorialHeading
            label="Preparing your brief"
            title="What to include"
          >
            Share a target date, prototype, or product link if you have one.
            We’ll use your brief to understand the scope and discuss next steps.
          </EditorialHeading>
          <div className="rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
            <PublicForm kind="project" selectedService={selectedService} />
          </div>
        </div>
      </Section>
      <StudioProcessSection
        headingId="start-process"
        alternate={false}
        content={inquiryProcess}
      />
      <NewsletterSection />
    </>
  );
}
