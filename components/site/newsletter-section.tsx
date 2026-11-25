import { newsletterEnabled } from "@/lib/newsletter-availability";
import { Section, type SectionPalette } from "./content-layout";
import { NewsletterForm } from "./newsletter-form";

export function NewsletterSection({ palette }: { palette?: SectionPalette }) {
  return (
    <Section palette={palette} className="">
      <section
        id="newsletter"
        aria-labelledby="newsletter-heading"
        className="grid scroll-mt-24 items-start gap-6 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"
      >
        <div className="border-t-2 border-accent pt-4">
          <h2 id="newsletter-heading" className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Studio Newsletter
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Get new Journal posts, WorkUp updates, and occasional notes from SOLVYN7.
          </p>
        </div>
        {newsletterEnabled() ? (
          <NewsletterForm />
        ) : (
          <p className="text-sm text-muted">Newsletter signup is currently unavailable.</p>
        )}
      </section>
    </Section>
  );
}
