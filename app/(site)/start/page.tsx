import Link from "next/link";
import { EditorialHeading, PageHero } from "@/components/site/editorial-layout";
import { Section, textLink } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { serviceOptions } from "@/lib/forms";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Start a Software Project | SOLVYN7",
  description:
    "Tell SOLVYN7 what you’re building, what you need, and when you need it. We’ll use your inquiry to understand the scope and discuss next steps.",
  path: "/start",
});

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
    </>
  );
}
