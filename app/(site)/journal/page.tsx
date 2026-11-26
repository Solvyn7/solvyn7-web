import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import { PageHero } from "@/components/site/editorial-layout";
import { DraftNotice, Section, textLink } from "@/components/site/content-layout";
import { editorialCard, editorialCardFooter, editorialCardLabel } from "@/components/site/editorial-card-styles";
import { ColumnSketchIllustration } from "@/components/site/editorial-illustrations";
import { JournalArtwork } from "@/components/site/journal-artwork";
import { isStaging } from "@/lib/public-content";
import { publicPageAvailability } from "@/lib/public-page-availability";
import { journalDate, journalReadingTime } from "@/lib/journal-metadata";
import { createPageMetadata } from "@/lib/seo";
import { readPublicPostCover, readPublicPosts } from "@/lib/studio-content";

export const revalidate = 60;

export const metadata = createPageMetadata({
  title: "Studio Journal on Building Software Products | SOLVYN7",
  description: "Read product updates, studio notes, and practical guides on scoping, building, and handing off software. Explore the decisions behind our own products.",
  path: "/journal",
});

const formats = ["Blog", "Article"] as const;

type Filters = { format?: string; topic?: string; q?: string };
type Query = { [Key in keyof Filters | "category"]?: string | string[] };

function postTopics(post: Awaited<ReturnType<typeof readPublicPosts>>[number]) {
  return [post.category, ...(post.categories ?? []), ...(post.topics ?? [])];
}

function filterHref(filters: Filters = {}) {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value) query.set(name, value);
  }
  return query.size ? `/journal?${query}#posts` : "/journal#posts";
}

function FilterLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-xs transition-colors hover:border-accent-orange hover:text-accent-orange ${active ? "border-control-border bg-foreground font-semibold text-background hover:bg-accent-hover hover:text-on-accent" : "border-control-border text-foreground"}`}
    >
      {label}
    </Link>
  );
}

export default async function JournalPage({ searchParams }: { searchParams: Promise<Query> }) {
  const [posts, query] = await Promise.all([readPublicPosts(), searchParams]);
  const format = formats.find((value) => value === query.format);
  const requestedTopic = query.topic ?? query.category;
  const topic = typeof requestedTopic === "string" && posts.some((post) => postTopics(post).includes(requestedTopic))
    ? requestedTopic
    : undefined;
  const topics = [...new Set([
    ...posts.map((post) => post.category),
    posts.some((post) => post.topics?.includes("Workup")) ? "Workup" : undefined,
    topic,
  ].filter((value): value is string => Boolean(value)))].sort((a, b) => a.localeCompare(b));
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 120) : "";
  const filters = { format, topic, q };
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = posts.filter((post) => {
    if (format && (post.format ?? "Article") !== format) return false;
    if (topic && !postTopics(post).includes(topic)) return false;
    const searchable = [post.title, post.excerpt, ...postTopics(post), post.body].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const cards = await Promise.all(matches.map(async (post) => ({
    post,
    cover: await readPublicPostCover(post),
  })));

  return (
    <>
      <PageHero
        title="Journal"
        headline="Notes from building and running software."
        description="Get to know SOLVYN7 and Workup, and read practical guides for building and handing off software."
      >
        <Link href="/products" className={textLink}>
          Explore our products →
        </Link>
      </PageHero>

      <Section alternate className="py-12 sm:py-16">
        <div id="posts" className="mb-8 scroll-mt-24 space-y-5 border-b border-border pb-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">Blogs and Articles</h2>
            <form action="/journal#posts" role="search" aria-label="Journal search" className="flex w-full max-w-sm min-w-0 items-center gap-2">
              {format && <input type="hidden" name="format" value={format} />}
              {topic && <input type="hidden" name="topic" value={topic} />}
              <label htmlFor="journal-search" className="sr-only">Search the journal</label>
              <input id="journal-search" name="q" type="search" maxLength={120} defaultValue={q} key={q} placeholder="Search the journal" className="min-h-10 min-w-0 flex-1 rounded-full border border-control-border bg-surface-subtle px-4 text-sm text-foreground placeholder:text-muted" />
              <button type="submit" className="min-h-10 rounded-full border border-control-border px-4 text-sm transition-colors hover:bg-accent-hover hover:text-on-accent">Search</button>
            </form>
          </div>
          <nav aria-label="Journal filters" className="grid gap-3">
            <div role="group" aria-label="Format" className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-medium text-muted">Format</span>
              <FilterLink href={filterHref({ ...filters, format: undefined })} active={!format} label="All formats" />
              {formats.map((value) => (
                <FilterLink key={value} href={filterHref({ ...filters, format: value })} active={format === value} label={value === "Blog" ? "Blogs" : "Articles"} />
              ))}
            </div>
            <div role="group" aria-label="Topic" className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-xs font-medium text-muted">Topic</span>
              <FilterLink href={filterHref({ ...filters, topic: undefined })} active={!topic} label="All topics" />
              {topics.map((value) => (
                <FilterLink key={value} href={filterHref({ ...filters, topic: value })} active={topic === value} label={value} />
              ))}
            </div>
          </nav>
          {(q || format || topic) && (
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
              <p>{matches.length} {matches.length === 1 ? "result" : "results"}{q && ` for “${q}”`}</p>
              {matches.length > 0 && <Link href={filterHref()} className="underline hover:text-accent-orange">Clear filters</Link>}
            </div>
          )}
        </div>

        {cards.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ post, cover }) => (
              <Link key={post.slug} href={`/journal/${post.slug}`} className={editorialCard}>
                <div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className={editorialCardLabel}>{post.format ?? "Article"}</span>
                    {post.category && <span className={editorialCardLabel}>{post.category}</span>}
                  </div>
                  <JournalArtwork artwork={post.artwork} cover={cover} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  <h3 className="mt-4 font-sans text-base font-semibold tracking-tight text-foreground">{post.title}</h3>
                  {post.excerpt && <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted">{post.excerpt}</p>}
                </div>
                <div className={editorialCardFooter}>
                  <span className="flex flex-wrap gap-x-2">
                    {post.publishAt && <time dateTime={post.publishAt.toISOString()}>{journalDate(post.publishAt)}</time>}
                    <span>{journalReadingTime(post.body)} min read</span>
                  </span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        ) : !posts.length && publicPageAvailability.studioJournalSample && isStaging() ? (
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
          <div className="max-w-xl rounded-2xl border border-border bg-surface-subtle p-6">
            <p className="text-sm text-muted">No journal entries match these filters.</p>
            <Link href={filterHref()} className={textLink}>Clear filters →</Link>
          </div>
        )}
      </Section>
      <NewsletterSection />
    </>
  );
}
