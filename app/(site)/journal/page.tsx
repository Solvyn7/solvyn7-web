import { PageHero } from "@/components/site/editorial-layout";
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
      <PageHero
        title="Journal"
        headline="Notes from building and running software."
        description="Product updates, engineering decisions, and practical lessons from the work behind Workup, LeanLoop, and Keelix."
      >
        <Link href="/products" className={textLink}>
          Explore our products →
        </Link>
      </PageHero>

      {/* Main Journal Feed */}
      <Section alternate className="py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-border/80 pb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Articles and updates
          </h2>
          <span className="text-xs text-muted font-mono">
            {posts.length ? `${posts.length} Dispatches` : ""}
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
                    {post.title}
                  </h3>

                  {post.excerpt && (
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-medium text-foreground">
                  <Link
                    href={"/journal/" + post.slug}
                    className={textLink}
                    aria-label={"Read article: " + post.title}
                  >
                    Read article
                  </Link>
                  <span
                    aria-hidden="true"
                    className="text-muted group-hover:translate-x-1 transition-transform"
                  >
                    →
                  </span>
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
                  <Link
                    href="/journal/studio-preview"
                    className="hover:underline"
                  >
                    What we’re building at SOLVYN7
                  </Link>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  Preview of the studio announcement layout and decision
                  rationale.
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
          <div className="max-w-2xl rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-normal text-foreground">
              The journal is just getting started
            </h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              There are no published articles yet. Explore the portfolio to see
              what we’re working on.
            </p>
            <div className="mt-6 flex">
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
