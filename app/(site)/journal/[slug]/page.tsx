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
          <p>Studio notes · SOLVYN7</p>
        </Intro>
        <div className="mt-6 grid gap-5">
          <p>
            We start with a decision people already make, then ask what
            information would make it easier. That gives us a concrete way to
            judge whether an idea deserves to become a product.
          </p>
          <h2 className="font-display text-h3">Three different decisions</h2>
          <p>
            Workup asks whether a freelance opportunity is worth pursuing.
            Keelix looks at what a build may have left exposed. LeanLoop asks
            what it took to complete a successful task. Each has a different
            audience and a different set of constraints.
          </p>
          <h2 className="font-display text-h3">
            What makes an update worth sharing
          </h2>
          <p>
            We want each journal entry to be specific about what changed and
            why. A useful update might walk through a workflow, explain a choice
            we made, or show a question we’re still working through.
          </p>
          <Link href="/products" className={textLink}>
            Explore the products
          </Link>
        </div>
      </article>
    </Section>
  );
}
