import { DraftNotice, Intro, Section } from "@/components/site/content-layout";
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
  const enabled = process.env.CAREERS_INTAKE_ENABLED === "1";
  const preview = isStaging();
  const jobs = enabled ? await readOpenJobs() : [];
  return (
    <>
      <Section>
        <Intro title="Careers">
          <p>
            We build and operate our own software alongside client projects. Our
            work spans product design, development, and the practical details of
            running software after release.
          </p>
          {jobs.length === 0 && <p>No roles are posted right now.</p>}
        </Intro>
      </Section>
      {preview && jobs.length === 0 && (
        <Section alternate>
          <DraftNotice>[DUMMY] Example role preview</DraftNotice>
          <h2 className="mt-4 font-display text-h2">Product designer</h2>
          <p className="mt-3 max-w-reading text-muted">
            This sample role shows how we would describe the work. A product
            designer would help turn a brief into clear flows, build prototypes
            around important decisions, and work with engineering through
            implementation.
          </p>
          <p className="mt-3 max-w-reading text-muted">
            A useful portfolio would show the starting problem, the alternatives
            you considered, and what you learned from the outcome.
          </p>
        </Section>
      )}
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
      {(enabled || preview) && (
        <Section alternate>
          <h2 className="mb-6 text-h2">Introduce yourself</h2>
          {!enabled && (
            <p className="mb-4 text-muted">
              Application form preview. Applications are closed.
            </p>
          )}
          <PublicForm kind="careers" />
        </Section>
      )}
    </>
  );
}
