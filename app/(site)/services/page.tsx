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
import { ServiceCards } from "@/components/site/studio-sections";

const startingPoints = [
  [
    "A product idea",
    "Start with who it serves, what they need to accomplish, and the smallest release that would help. We can define the flows and prototype them before development.",
  ],
  [
    "An existing product",
    "Show us the codebase or workflow and the parts you need to change. We’ll account for your current stack, team, and release constraints in the scope.",
  ],
  [
    "A release or integration",
    "Tell us what needs to connect or ship. We can scope payments, Google Play launch, AI-assisted workflows, or ongoing maintenance around that outcome.",
  ],
] as const;

export const metadata = createPageMetadata({
  title: "Fixed-Price Software Development Services | SOLVYN7",
  description:
    "Explore our fixed-price services for product design, web and Android development, desktop apps, AI integrations, and ongoing maintenance and support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Software development services"
        headline="From the first brief to software your team can run."
        description="Bring us a product idea, an existing codebase, or a workflow that has outgrown spreadsheets. We’ll agree on the deliverables and quote a fixed price."
      >
        <Link href="/start" className={actionLink}>
          Start a project →
        </Link>
        <Link href="/pricing" className={textLink}>
          Compare packages →
        </Link>
      </PageHero>
      <Section alternate>
        <div className="mb-8 border-b border-border/80 pb-6">
          <EditorialHeading
            id="services-catalog"
            label="Services"
            title="Design, build, and improve software"
          >
            Explore all nine services and open a project brief with your service
            already selected.
          </EditorialHeading>
        </div>
        <ServiceCards labelledBy="services-catalog" overview />
      </Section>
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <EditorialHeading
            label="Where to start"
            title="What are you working with?"
          >
            A useful brief describes the problem, the people who have it, and
            what would make the work successful.
          </EditorialHeading>
          <EditorialPoints points={startingPoints} />
        </div>
      </Section>
      <Section alternate>
        <IntroCallCard />
      </Section>
      <NewsletterSection />
    </>
  );
}
