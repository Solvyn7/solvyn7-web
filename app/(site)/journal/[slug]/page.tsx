import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  DraftNotice,
  Intro,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";
import { readPublicPost, readPublicPostCover } from "@/lib/studio-content";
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
      <Section>
        <article className="grid max-w-reading gap-6">
          <Link href="/journal" className={textLink}>
            Back to journal
          </Link>
          <Intro title={post.title}>
            {post.category && <p>{post.category}</p>}
            {post.publishAt instanceof Date && (
              <p>
                <time dateTime={post.publishAt.toISOString()}>
                  {post.publishAt.toISOString().slice(0, 10)}
                </time>
              </p>
            )}
            {post.excerpt && <p>{post.excerpt}</p>}
          </Intro>
          {cover && (
            <div className="relative aspect-video overflow-hidden rounded-panel bg-surface">
              <Image
                src={cover.url}
                alt={cover.alt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          )}
          <ArticleBody text={post.body} />
        </article>
      </Section>
    );
  }
  if (!isStaging() || slug !== "studio-preview") notFound();

  return (
    <Section>
      <article className="max-w-reading">
        <Link href="/journal" className={textLink}>
          Back to journal
        </Link>
        <Intro title="What we’re building at SOLVYN7">
          <DraftNotice>[DUMMY] Sample article</DraftNotice>
          <p>Announcements · SOLVYN7 · 1 min read</p>
        </Intro>
        <p className="mt-6">
          The studio is building Workup, Keelix, and LeanLoop. We’ll share
          details about each product as it gets ready for release.
        </p>
      </article>
    </Section>
  );
}
