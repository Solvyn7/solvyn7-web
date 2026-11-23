import { Intro, Section } from "@/components/site/content-layout";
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
  const enabled = process.env.CAREERS_INTAKE_ENABLED === "1";
  const jobs = enabled ? await readOpenJobs() : [];
  return (
    <>
      <Section>
        <Intro title="Careers">
          <p>
            We build and operate software products while helping other teams
            ship theirs.
          </p>
          {jobs.length === 0 && <p>No roles are posted right now.</p>}
        </Intro>
      </Section>
      {jobs.length > 0 && (
        <Section alternate>
          <h2 className="mb-4 text-h2">Open roles</h2>
          <ul className="grid gap-5">
            {jobs.map((job) => (
              <li key={job._id.toHexString()}>
                <h3 className="text-h3">{job.title}</h3>
                <p className="text-muted">
                  {job.type} · {job.location}
                </p>
                <p className="whitespace-pre-wrap">{job.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      {enabled && (
        <Section alternate>
          <h2 className="mb-6 text-h2">Introduce yourself</h2>
          <PublicForm kind="careers" />
        </Section>
      )}
    </>
  );
}
