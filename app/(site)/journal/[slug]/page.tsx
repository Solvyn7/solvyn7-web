import { NewsletterSection } from "@/components/site/newsletter-section";
import { publicPageAvailability } from "@/lib/public-page-availability";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  DraftNotice,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { AiPromptLinks } from "@/components/site/ai-prompt-links";
import { JournalShare } from "@/components/site/journal-share";
import { journalDate, journalReadingTime } from "@/lib/journal-metadata";
import { createPageMetadata, siteOrigin } from "@/lib/seo";
import { readPublicPost, readPublicPostCover, readPublicPosts } from "@/lib/studio-content";
import { JournalArtwork } from "@/components/site/journal-artwork";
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
    const [cover, posts] = await Promise.all([readPublicPostCover(post), readPublicPosts()]);
    const nextPosts = posts.filter((entry) => entry.slug !== slug).slice(0, 3);
    const origin = siteOrigin();
    const summaryPrompt = [
      `Summarize “${post.title}” from the SOLVYN7 Journal.`,
      origin ? `Read the original at ${origin}/journal/${slug}.` : "Find the original on the SOLVYN7 website, or ask for its URL if you can’t access it.",
      "Explain the main argument and pull out three useful takeaways.",
      "Link to the original and distinguish the author’s claims from your own suggestions.",
    ].join("\n");

    return (
      <>
        <Section className="pb-14 pt-3 sm:pt-4">
          <Link href="/journal" className={textLink}>← Back to journal</Link>
          <div className="mt-3 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,17rem)] xl:gap-12">
            <article className="min-w-0 space-y-6">
              <header>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                    {post.format ?? "Article"}
                  </span>
                  {post.category && <span>{post.category}</span>}
                  {post.publishAt instanceof Date && (
                    <time dateTime={post.publishAt.toISOString()}>
                      Published {journalDate(post.publishAt)}
                    </time>
                  )}
                  <span>{journalReadingTime(post.body)} min read</span>
                </div>
                <h1 className="break-words font-sans text-3xl font-normal leading-[1.14] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {post.title}
                </h1>
                {post.excerpt && <p className="max-w-reading text-base leading-relaxed text-muted sm:text-lg">{post.excerpt}</p>}
                {post.topics && post.topics.length > 0 && (
                  <ul aria-label="Topics" className="mt-4 flex flex-wrap gap-2">
                    {post.topics.map((topic) => (
                      <li key={topic}>
                        <Link href={`/journal?topic=${encodeURIComponent(topic)}#posts`} className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-muted hover:border-accent-orange hover:text-accent-orange">
                          {topic}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </header>

              <div className="grid gap-3 rounded-2xl border border-border bg-surface-subtle/60 p-4">
                <AiPromptLinks label="Summarize with AI" heading="Summarize with AI" prompt={summaryPrompt} className="flex flex-wrap items-center gap-x-5 gap-y-1" />
                <JournalShare title={post.title} />
              </div>

              <JournalArtwork artwork={post.artwork} cover={cover} sizes="(min-width: 1024px) 65vw, 100vw" />

              <div className="max-w-[86ch] border-t border-border pt-6">
                <ArticleBody text={post.body} />
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="font-serif text-2xl">Have a question or feedback?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">Tell us what helped, what could be clearer, or what you’d like us to cover next.</p>
                <Link href="/contact#send-a-message" className={textLink}>Send feedback →</Link>
              </div>
            </article>

            <aside className="rounded-2xl border border-border bg-surface-subtle/60 p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
              <nav aria-label="Journal articles and blogs">
                <h2 className="border-b border-border pb-4 font-serif text-2xl text-foreground">In the Journal</h2>
                {(["Blog", "Article"] as const).map((format) => {
                  const entries = posts.filter((entry) => (entry.format ?? "Article") === format);
                  if (!entries.length) return null;
                  return (
                    <div key={format} className="mt-5">
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{format === "Blog" ? "Blogs" : "Articles"}</h3>
                      <ul className="grid gap-1">
                        {entries.map((entry) => (
                          <li key={entry.slug}>
                            <Link
                              href={`/journal/${entry.slug}`}
                              aria-current={entry.slug === slug ? "page" : undefined}
                              className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:text-accent-orange aria-[current=page]:bg-surface aria-[current=page]:font-semibold"
                            >
                              <span>{entry.title}</span>
                              <span aria-hidden="true">→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </aside>
          </div>
          {nextPosts.length > 0 && (
            <section aria-labelledby="read-next" className="mt-12 border-t border-border pt-6">
              <h2 id="read-next" className="font-serif text-3xl">Read Next</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {nextPosts.map((entry) => (
                  <Link key={entry.slug} href={`/journal/${entry.slug}`} className="rounded-2xl border border-border bg-surface-subtle/60 p-5 transition-colors hover:border-accent-orange">
                    <p className="text-xs font-medium text-muted">{entry.format ?? "Article"} · {journalReadingTime(entry.body)} min read</p>
                    <h3 className="mt-2 font-serif text-xl">{entry.title} <span aria-hidden="true">→</span></h3>
                    {entry.excerpt && <p className="mt-2 text-sm leading-relaxed text-muted">{entry.excerpt}</p>}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </Section>
        <NewsletterSection />
      </>
    );
  }

  if (!publicPageAvailability.studioJournalSample || !isStaging() || slug !== "studio-preview") notFound();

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

          <h1 className="break-words font-sans text-3xl font-normal leading-[1.14] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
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
