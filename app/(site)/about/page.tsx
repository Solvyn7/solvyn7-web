import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import {
  actionLink,
  Section,
  textLink,
} from "@/components/site/content-layout";
import {
  EditorialHeading,
  IntroCallCard,
  PageHero,
} from "@/components/site/editorial-layout";
import { StudioAboutSection, StudioProcessSection } from "@/components/site/studio-sections";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Our Independent Product Studio | SOLVYN7",
  description:
    "Meet the independent product studio behind Workup. Learn what guides our work and how we help founders and small teams ship software at a fixed price.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SOLVYN7"
        headline="An independent studio that builds and owns software."
        description="We build our own products and help other teams ship theirs. We work with founders and small teams on fixed-price projects with a written scope."
      >
        <Link href="/products" className={actionLink}>
          Explore our products →
        </Link>
        <Link href="/services" className={textLink}>
          Explore services →
        </Link>
      </PageHero>
      <StudioAboutSection showAboutLink={false} palette="dark" />
      <StudioProcessSection headingId="about-process" palette="light" />
      <Section palette="dark">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <EditorialHeading
            label="Mission and vision"
            title="Build products people can rely on."
          >
            We’re building a studio known for useful software and a portfolio of
            profitable products we can keep improving over time.
          </EditorialHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="space-y-3 rounded-2xl border border-border bg-surface-subtle p-6">
              <h3 className="font-serif text-2xl text-foreground">
                Products we own
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Workup brings freelance opportunities into one inbox and shows
                why a lead may fit your skills and preferences.
              </p>
              <Link href="/products" className={textLink}>
                See the portfolio →
              </Link>
            </article>
            <article className="space-y-3 rounded-2xl border border-border bg-surface-subtle p-6">
              <h3 className="font-serif text-2xl text-foreground">
                Software for your team
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Client projects span design, web, Android, desktop, and AI
                integrations. We agree on the work up front, review progress
                together, and document what we deliver.
              </p>
              <Link href="/process" className={textLink}>
                See how we work →
              </Link>
            </article>
          </div>
        </div>
      </Section>
      <Section palette="light">
        <IntroCallCard />
      </Section>
      <NewsletterSection palette="dark" />
    </>
  );
}
