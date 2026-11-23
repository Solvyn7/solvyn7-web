import Link from "next/link";
import {
  DraftNotice,
  Intro,
  Section,
  textLink,
} from "@/components/site/content-layout";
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

export default async function JournalPage() {
  const posts = await readPublicPosts();
  return (
    <>
      <Section>
        <Intro title="Journal">
          <p>
            Product updates and engineering notes from SOLVYN7. This is where
            we’ll share what changed, what we learned, and the decisions behind
            the work.
          </p>
        </Intro>
      </Section>
      <Section alternate>
        {posts.length ? (
          <div className="grid gap-8">
            {posts.map((post) => (
              <article key={post.slug}>
                {post.category && (
                  <p className="text-small text-muted">{post.category}</p>
                )}
                <h2 className="text-h2">
                  <Link href={`/journal/${post.slug}`} className={textLink}>
                    {post.title}
                  </Link>
                </h2>
                {post.excerpt && (
                  <p className="max-w-reading">{post.excerpt}</p>
                )}
              </article>
            ))}
          </div>
        ) : isStaging() ? (
          <article>
            <DraftNotice>[DUMMY] Sample article</DraftNotice>
            <h2 className="mt-4 text-h2">
              <Link href="/journal/studio-preview" className={textLink}>
                What we’re building at SOLVYN7
              </Link>
            </h2>
            <p>Preview of the announcement article layout.</p>
          </article>
        ) : (
          <div>
            <h2 className="font-display text-h2">From the studio</h2>
            <p className="mt-3 max-w-reading text-muted">
              Our products are still in development. You can explore the
              problems we’re working on in the portfolio.
            </p>
            <Link href="/products" className={textLink}>
              Explore the products
            </Link>
          </div>
        )}
      </Section>
    </>
  );
}
