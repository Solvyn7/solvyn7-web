import { Section } from "@/components/site/content-layout";
import { CompassRoseIllustration } from "@/components/site/editorial-illustrations";
import { PageHero, EditorialHeading } from "@/components/site/editorial-layout";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { newsletterEnabled } from "@/lib/newsletter-availability";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Coming Soon | SOLVYN7",
  description:
    "SOLVYN7 is getting its studio website and products ready to launch.",
  path: "/coming-soon",
  index: false,
});

export default function ComingSoonPage() {
  return (
    <>
      <PageHero
        title="Coming soon"
        headline="Independent software from SOLVYN7."
        description="We’re preparing the studio website and developing Workup, LeanLoop, and Keelix."
      />
      <Section alternate>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface-subtle p-6">
            <CompassRoseIllustration />
          </div>
          <div className="min-w-0">
            <EditorialHeading
              label="Studio launch"
              title={
                newsletterEnabled()
                  ? "Get the launch update"
                  : "What we’re building"
              }
            >
              {newsletterEnabled()
                ? "Leave your email to hear when there’s news from the studio."
                : "Our products focus on freelance lead discovery, AI workflow costs, and release readiness."}
            </EditorialHeading>
            {newsletterEnabled() && (
              <div className="mt-6">
                <NewsletterForm />
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
