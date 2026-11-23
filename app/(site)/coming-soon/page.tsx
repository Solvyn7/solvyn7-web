import { Intro, Section } from "@/components/site/content-layout";
import { Wordmark } from "@/components/site/wordmark";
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
    <Section>
      <Wordmark />
      <div className="mt-4">
        <Intro title="Coming soon">
          <p>We’re getting the SOLVYN7 studio website ready.</p>
        </Intro>
      </div>
      {newsletterEnabled() && (
        <div className="mt-6">
          <NewsletterForm />
        </div>
      )}
    </Section>
  );
}
