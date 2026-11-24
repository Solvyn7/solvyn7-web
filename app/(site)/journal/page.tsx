import Link from "next/link";
import {
  DraftNotice,
  Section,
  textLink,
} from "@/components/site/content-layout";
import {
  ColumnSketchIllustration,
  CompassRoseIllustration,
  NautilusSpiralIllustration,
  MosaicCloudsIllustration,
} from "@/components/site/editorial-illustrations";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";
import { readPublicPosts } from "@/lib/studio-content";

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: "Studio Journal | SOLVYN7",
  description:
    "Read product updates, announcements, and engineering notes from SOLVYN7.",
  path: "/journal",
});

const sampleArtworkList = [
  <ColumnSketchIllustration key="col" />,
  <CompassRoseIllustration key="comp" />,
  <NautilusSpiralIllustration key="naut" />,
  <MosaicCloudsIllustration key="mos" />,
];

export default async function JournalPage() {
  const posts = await readPublicPosts();

  return (
    <>
      {/* Journal Hero Section */}
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-4xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Studio Publications
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
            Journal
          </h1>
          <p className="mt-4 font-sans text-lg sm:text-xl font-medium text-muted leading-relaxed">
            Engineering notes and product dispatches. We document what we build, the architecture behind our products, and the lessons learned along the way.
          </p>

          <p className="mt-6 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            This journal documents architectural decisions, real-world deployment challenges, and product insights from our studio team.
          </p>
        </div>

        {/* Featured Highlight Stat / Quote Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3 border-t border-b border-border/80 py-8">
          <div>
            <span className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              3
            </span>
            <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
              Active Software Products
            </p>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              Workup, LeanLoop, and Keelix solving distinct workflow problems.
            </p>
          </div>
          <div>
            <span className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              100%
            </span>
            <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
              Fixed-Scope Transparency
            </p>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              Predictable pricing, agreed milestones, and complete client handoffs.
            </p>
          </div>
          <div>
            <span className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              1
            </span>
            <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
              Independent Studio
            </p>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              Self-directed roadmap, craft-focused execution, and sustainable code.
            </p>
          </div>
        </div>
      </Section>

      {/* Main Journal Feed */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            All Articles & Updates
          </h2>
          <span className="text-xs text-muted font-mono">
            {posts.length ? `${posts.length} Dispatches` : "Archived & Active"}
          </span>
        </div>

        {posts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-subtle/70 p-5 transition-all duration-200 hover:border-control-border hover:bg-surface"
              >
                <div>
                  <div className="mb-4">
                    {sampleArtworkList[idx % sampleArtworkList.length]}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted mb-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted border border-border/60">
                      {post.category || "Dispatch"}
                    </span>
                    {post.publishAt instanceof Date && (
                      <time dateTime={post.publishAt.toISOString()}>
                        {post.publishAt.toISOString().slice(0, 10)}
                      </time>
                    )}
                  </div>

                  <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    <Link href={`/journal/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>

                  {post.excerpt && (
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-medium text-foreground">
                  <span>Read article</span>
                  <span aria-hidden="true" className="text-muted group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </article>
            ))}
          </div>
        ) : isStaging() ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-subtle/70 p-5">
              <div>
                <div className="mb-4">
                  <ColumnSketchIllustration />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <DraftNotice>[DUMMY] Sample article</DraftNotice>
                </div>
                <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground">
                  <Link href="/journal/studio-preview" className="hover:underline">
                    What we’re building at SOLVYN7
                  </Link>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  Preview of the studio announcement layout and decision rationale.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-medium text-foreground">
                <Link href="/journal/studio-preview" className={textLink}>
                  Read draft article →
                </Link>
              </div>
            </article>
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface-subtle/50 p-8 text-center max-w-xl mx-auto">
            <h3 className="font-serif text-2xl font-normal text-foreground">
              From the studio
            </h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              Our products are currently in prelaunch and active development. Explore the questions and workflows we’re solving in our product showcase.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/products" className={textLink}>
                Explore the products →
              </Link>
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
