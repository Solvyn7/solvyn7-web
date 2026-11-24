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
import { createPageMetadata } from "@/lib/seo";

const values = [
  [
    "Simplicity",
    "Give the everyday task the clearest path. Remove steps that add work without helping the user.",
  ],
  [
    "Craft",
    "Finish the details people notice in use, from understandable error messages to consistent interfaces.",
  ],
  [
    "Speed",
    "Share working builds each week so decisions happen while changes are still small.",
  ],
  [
    "Honesty",
    "Be clear about what is live, what is in development, and what is planned.",
  ],
  [
    "Ownership",
    "We own the software we operate. Clients own the code, designs, and accounts for the work we build for them.",
  ],
  [
    "Reliability",
    "Agree on dates and raise changes early so teams can plan around them.",
  ],
  [
    "Security",
    "Start with safe defaults and collect only the data the product needs.",
  ],
  [
    "Transparency",
    "Put scope, milestones, and prices in writing. Explain the trade-offs when requirements change.",
  ],
  [
    "Long-term thinking",
    "Keep code maintainable and write the documentation the next owner will need.",
  ],
  [
    "Customer focus",
    "Start with the job someone is trying to do, then decide what the software should help them do next.",
  ],
];

export const metadata = createPageMetadata({
  title: "About the Studio | SOLVYN7",
  description:
    "Meet SOLVYN7, an independent product studio building its own software and helping other teams ship theirs.",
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
      <Section alternate>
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
                Workup helps freelancers assess leads. LeanLoop focuses on the
                cost of successful AI tasks. Keelix helps builders understand
                what an AI-built app exposes.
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
      <Section>
        <EditorialHeading label="Studio values" title="What guides the work">
          These principles shape how we decide what to build, communicate with
          clients, and hand over the work.
        </EditorialHeading>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([title, description]) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-surface-subtle p-5 sm:p-6"
            >
              <h3 className="text-base font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section alternate>
        <IntroCallCard />
      </Section>
    </>
  );
}
