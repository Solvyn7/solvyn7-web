import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import {
  actionLink,
  Section,
  textLink,
} from "@/components/site/content-layout";
import {
  EditorialHeading,
  EditorialPoints,
  IntroCallCard,
  PageHero,
} from "@/components/site/editorial-layout";
import { createPageMetadata } from "@/lib/seo";
import { PricingCards } from "@/components/site/studio-sections";

const scope = [
  [
    "What determines the quote?",
    "The quote depends on the agreed deliverables, platform, integrations, data requirements, and schedule. We put the price and scope in writing before work begins.",
  ],
  [
    "How do scope changes work?",
    "We’ll explain what the change adds, how it affects the timeline, and what it costs before we start the additional work.",
  ],
  [
    "What about external costs?",
    "We identify hosting, domains, app store fees, and third-party usage during scoping so you can budget for those separately.",
  ],
  [
    "What do we own at handoff?",
    "After final payment, you own the agreed code, design files, and accounts. We walk your team through the release and share the setup documentation.",
  ],
] as const;

export const metadata = createPageMetadata({
  title: "Fixed-Price Software Packages | SOLVYN7",
  description:
    "Compare fixed-price packages for landing pages, design, software builds, and ongoing support. See how we scope work and agree on a quote before kickoff.",
  path: "/pricing",
  index: false,
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        headline="Fixed-price packages with the scope in writing."
        description="Choose the package closest to the result you need. We’ll confirm the deliverables, milestones, and final quote together before work starts. The figures shown are provisional and in USD."
      >
        <Link href="/start" className={actionLink}>
          Get a project quote →
        </Link>
        <Link href="/process" className={textLink}>
          See how we work →
        </Link>
      </PageHero>
      <Section>
        <div className="mb-10">
          <EditorialHeading label="Packages" title="Compare the work included">
            Start with a focused launch, scope a complete build, or get ongoing
            help with software you already run.
          </EditorialHeading>
        </div>
        <PricingCards />
      </Section>
      <Section alternate>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <EditorialHeading
            label="Scope and quotes"
            title="What your quote covers"
          >
            We agree on what you’ll receive, what the project costs, and when
            you’ll review progress.
          </EditorialHeading>
          <EditorialPoints points={scope} />
        </div>
      </Section>
      <Section>
        <IntroCallCard />
      </Section>
      <NewsletterSection />
    </>
  );
}
