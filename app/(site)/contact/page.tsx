import { Intro, Section } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { createPageMetadata } from "@/lib/seo";
import { readStudioSettings } from "@/lib/studio-settings";

export const metadata = createPageMetadata({
  title: "Contact the Studio | SOLVYN7",
  description:
    "Contact SOLVYN7 about a partnership, press inquiry, or a question about our software products and services.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contactEmail } = await readStudioSettings();
  return (
    <Section>
      <Intro title="Contact">
        <p>
          Send us a question, partnership proposal, press inquiry, or support
          request.
        </p>
        {contactEmail && (
          <p>
            <a
              className="underline"
              href={`mailto:${encodeURIComponent(contactEmail).replaceAll("%40", "@")}`}
            >
              {contactEmail}
            </a>
          </p>
        )}
      </Intro>
      <div className="mt-8">
        <PublicForm kind="contact" />
      </div>
    </Section>
  );
}
