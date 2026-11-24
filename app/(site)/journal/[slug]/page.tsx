import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  DraftNotice,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";
import { readPublicPost, readPublicPostCover } from "@/lib/studio-content";
import { ColumnSketchIllustration } from "@/components/site/editorial-illustrations";
import { ArticleBody } from "@/components/site/article-body";

export const revalidate = 60;
type ArticleProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticleProps) {
  const { slug } = await params;
  const post = await readPublicPost(slug);
  if (post)
    return createPageMetadata({
      title: post.seo?.title || `${post.title} | SOLVYN7`,
      description:
        post.seo?.description ||
        post.excerpt ||
        "An article from the SOLVYN7 studio journal.",
      path: `/journal/${slug}`,
    });
  return createPageMetadata({
    title: "Draft Studio Announcement | SOLVYN7",
    description: "Staging preview of the SOLVYN7 announcement article layout.",
    path: `/journal/${slug}`,
    index: false,
  });
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const post = await readPublicPost(slug);

  if (post) {
    const cover = await readPublicPostCover(post);
    return (
      <Section className="pt-8 sm:pt-14 pb-16">
        <article className="mx-auto min-w-0 max-w-4xl space-y-8">
          <div>
            <Link href="/journal" className={textLink}>
              ← Back to journal
            </Link>
          </div>

          <header className="space-y-4">
            <div className="flex items-center gap-3">
              {post.category && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-0.5 text-xs font-medium text-muted">
                  <span className="size-1 rounded-full bg-accent" />
                  {post.category}
                </span>
              )}
              {post.publishAt instanceof Date && (
                <time
                  dateTime={post.publishAt.toISOString()}
                  className="text-xs text-muted font-sans"
                >
                  {post.publishAt.toISOString().slice(0, 10)}
                </time>
              )}
            </div>

            <h1 className="break-words font-sans text-3xl font-bold leading-[1.14] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="font-sans text-base sm:text-lg text-muted leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </header>

          {cover ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-xs">
              <Image
                src={cover.url}
                alt={cover.alt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface-subtle p-5">
              <ColumnSketchIllustration />
            </div>
          )}

          <div className="max-w-reading border-t border-border/80 pt-6">
            <ArticleBody text={post.body} />
          </div>
          <footer className="border-t border-border pt-5">
            <Link href="/journal" className={textLink}>
              More from the journal →
            </Link>
          </footer>
        </article>
      </Section>
    );
  }

  if (!isStaging() || slug !== "studio-preview") notFound();

  return (
    <Section className="pt-8 sm:pt-14 pb-16">
      <article className="mx-auto min-w-0 max-w-4xl space-y-8">
        <div>
          <Link href="/journal" className={textLink}>
            ← Back to journal
          </Link>
        </div>

        <header className="space-y-4">
          <div className="flex items-center gap-3">
            <DraftNotice>[DUMMY] Sample article</DraftNotice>
            <span className="text-xs text-muted font-mono">
              Studio notes · SOLVYN7
            </span>
          </div>

          <h1 className="break-words font-sans text-3xl font-bold leading-[1.14] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What we’re building at SOLVYN7
          </h1>

          <p className="font-sans text-base sm:text-lg text-muted leading-relaxed">
            Preview of the announcement article layout and product decision
            rationale.
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-foreground/90 border-t border-border/80 pt-6">
          <p>
            We start with a decision people already make, then ask what
            information would make it easier. That gives us a concrete way to
            judge whether an idea deserves to become a product.
          </p>
          <h2 className="font-serif text-2xl font-normal text-foreground tracking-tight pt-4">
            Three different decisions
          </h2>
          <p className="text-muted">
            Workup asks whether a freelance opportunity is worth pursuing.
            Keelix looks at what a build may have left exposed. LeanLoop asks
            what it took to complete a successful task. Each has a different
            audience and a different set of constraints.
          </p>
          <h2 className="font-serif text-2xl font-normal text-foreground tracking-tight pt-4">
            What makes an update worth sharing
          </h2>
          <p className="text-muted">
            We want each journal entry to be specific about what changed and
            why. A useful update might walk through a workflow, explain a choice
            we made, or show a question we’re still working through.
          </p>
          <div className="pt-4">
            <Link href="/products" className={textLink}>
              Explore the products →
            </Link>
          </div>
        </div>
      </article>
    </Section>
  );
}
