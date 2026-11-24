import { Section } from "@/components/site/content-layout";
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
    <Section className="pt-16 sm:pt-24 pb-20">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="flex justify-center mb-4">
          <Wordmark />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
          <span className="size-1.5 rounded-full bg-accent" />
          Prelaunch Mode
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-foreground">
          Coming soon
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md mx-auto">
          We’re getting the SOLVYN7 studio website and flagship software products ready to launch.
        </p>
        {newsletterEnabled() && (
          <div className="mt-8 max-w-md mx-auto pt-6 border-t border-border/80">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
              Receive launch updates
            </h2>
            <NewsletterForm />
          </div>
        )}
      </div>
    </Section>
  );
}
