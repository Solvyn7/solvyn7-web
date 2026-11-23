import { Intro, Section } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Careers | SOLVYN7",
  description:
    "Learn how SOLVYN7 works and express interest in future opportunities at the product studio.",
  path: "/careers",
  index: false,
});

export default function CareersPage() {
  return (
    <>
      <Section>
        <Intro title="Careers">
          <p>
            We build and operate software products while helping other teams
            ship theirs.
          </p>
          <p>No roles are posted right now.</p>
        </Intro>
      </Section>
      {process.env.CAREERS_INTAKE_ENABLED === "1" && (
        <Section alternate>
          <h2 className="mb-6 text-h2">Introduce yourself</h2>
          <PublicForm kind="careers" />
        </Section>
      )}
    </>
  );
}
