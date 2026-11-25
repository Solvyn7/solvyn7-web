import { publicPageAvailability } from "@/lib/public-page-availability";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EditorialHeading, PageHero } from "@/components/site/editorial-layout";
import {
  actionLink,
  DraftNotice,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { PublicForm } from "@/components/site/public-form";
import { createPageMetadata } from "@/lib/seo";
import { readOpenJobs } from "@/lib/studio-content";

export const metadata = createPageMetadata({
  title: "Careers | SOLVYN7",
  description:
    "Learn how SOLVYN7 works and express interest in future opportunities at the product studio.",
  path: "/careers",
  index: false,
});

export default async function CareersPage() {
  if (!publicPageAvailability.careers) notFound();
  const enabled = process.env.CAREERS_INTAKE_ENABLED === "1";
  const preview = isStaging();
  const jobs = enabled ? await readOpenJobs() : [];

  return (
    <>
      <PageHero
        title="Careers"
        headline="Help build software people rely on."
        description="Our work spans product design, development, and the practical details of running software after release."
      >
        {enabled ? (
          <a href="#apply" className={actionLink}>
            Introduce yourself →
          </a>
        ) : (
          <Link href="/about" className={actionLink}>
            Meet the studio →
          </Link>
        )}
        <Link href="/process" className={textLink}>
          How we work →
        </Link>
      </PageHero>
      {jobs.length === 0 && (!preview || enabled) && (
        <Section alternate>
          <div className="rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
            <EditorialHeading
              label="Open roles"
              title="No roles are posted right now."
            >
              {enabled
                ? "You can still introduce yourself and share work that reflects how you think."
                : "Learn how we work and explore the products we’re building."}
            </EditorialHeading>
          </div>
        </Section>
      )}

      {preview && jobs.length === 0 && (
        <Section alternate className="py-12 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <DraftNotice>[DUMMY] Example role preview</DraftNotice>
            <h2 className="font-serif text-2xl font-normal text-foreground">
              Product designer
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              This sample role shows how we describe our work. A product
              designer helps turn a brief into clear flows, builds clickable
              prototypes around important decisions, and works with engineering
              through implementation.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              A useful portfolio shows the starting problem, the alternatives
              you considered, and what you learned from the outcome.
            </p>
          </div>
        </Section>
      )}

      {jobs.length > 0 && (
        <Section alternate className="py-12 sm:py-16">
          <div className="max-w-3xl space-y-6">
            <h2 className="font-serif text-2xl font-normal text-foreground">
              Open roles
            </h2>
            <ul className="grid gap-6">
              {jobs.map((job) => (
                <li
                  key={job._id.toHexString()}
                  className="rounded-2xl border border-border bg-surface-subtle p-6 space-y-2"
                >
                  <h3 className="font-sans text-xl font-semibold text-foreground">
                    {job.title}
                  </h3>
                  <p className="text-xs text-muted font-mono">
                    {job.type} · {job.location}
                  </p>
                  <p className="text-sm text-muted leading-relaxed whitespace-pre-wrap pt-2">
                    {job.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {(enabled || preview) && (
        <Section className="py-14 sm:py-20">
          <div id="apply" className="max-w-3xl scroll-mt-24 space-y-6">
            <h2 className="font-serif text-3xl font-normal text-foreground">
              Introduce yourself
            </h2>
            {!enabled && (
              <p className="text-sm text-muted">
                Application form preview. Applications are closed.
              </p>
            )}
            <div className="rounded-2xl border border-border bg-surface-subtle/50 p-6 sm:p-8">
              <PublicForm kind="careers" />
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
