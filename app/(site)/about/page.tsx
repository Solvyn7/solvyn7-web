import Link from "next/link";
import { DraftNotice, Section, textLink } from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

const values = [
  [
    "Make the everyday task easier",
    "Start with the work someone needs to get done. Give the common path the most attention and make the next action clear and unambiguous.",
  ],
  [
    "Put decisions in the open",
    "Explain what a project includes, what needs a decision, and what changes when a new requirement appears. No hidden surprises.",
  ],
  [
    "Build for the next owner",
    "Treat maintainable code, clear handoffs, minimal dependencies, and sensible defaults as an essential part of the work.",
  ],
  [
    "Stay close to the problem",
    "Use a working prototype or a real example early to learn what deserves more time and what can be safely simplified.",
  ],
];

export const metadata = createPageMetadata({
  title: "About the Studio | SOLVYN7",
  description:
    "Learn about SOLVYN7, an independent product studio that builds its own software and helps other teams ship theirs.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Studio Overview
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            About SOLVYN7
          </h1>
          <p className="mt-4 font-sans text-lg sm:text-xl font-medium text-muted leading-relaxed">
            An independent technology studio building software we own and helping forward-thinking teams ship products people rely on.
          </p>

          <div className="mt-8 grid gap-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            <p>
              We’re an independent product studio. We build and operate our own software and work with other teams on fixed-price projects.
            </p>
            <p>
              Our products start with specific questions about how people find work, understand what a build left open, and account for the cost of a completed task.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission Section */}
      <Section alternate className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Mission & Purpose
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            What we’re working toward
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Our mission is to build useful products and help other teams ship theirs. We’re building a studio with several sustainable software products.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className={textLink}>
              Explore our software portfolio →
            </Link>
            <Link href="/contact" className={textLink}>
              Contact the studio →
            </Link>
          </div>
        </div>
      </Section>

      {/* Core Values Section */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Principles
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Our values
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
            These four guidelines anchor our daily engineering decisions, client relationships, and product roadmaps.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2">
          {values.map(([value, description], idx) => (
            <li
              key={value}
              className="rounded-2xl border border-border/80 bg-surface-subtle/50 p-6 flex flex-col justify-between hover:border-control-border transition-colors"
            >
              <div>
                <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight text-foreground">
                  {value}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Staging / Team info */}
      {isStaging() && (
        <Section alternate className="py-12 sm:py-16">
          <h2 className="mb-4 font-serif text-2xl font-normal text-foreground">Team</h2>
          <DraftNotice>
            [DUMMY] Founder bio and team information pending
          </DraftNotice>
        </Section>
      )}
    </>
  );
}
