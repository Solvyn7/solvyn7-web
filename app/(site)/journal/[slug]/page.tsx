import { notFound } from "next/navigation";
import Link from "next/link";
import {
  DraftNotice,
  Intro,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Draft Studio Announcement | SOLVYN7",
  description: "Staging preview of the SOLVYN7 announcement article layout.",
  path: "/journal/studio-preview",
  index: false,
});

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isStaging() || (await params).slug !== "studio-preview") notFound();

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
