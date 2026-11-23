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
  title: "Studio Journal | SOLVYN7",
  description:
    "Read product updates, announcements, and engineering notes from SOLVYN7.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <Section>
        <Intro title="Journal">
          <p>Product updates and notes from the studio.</p>
        </Intro>
      </Section>
      <Section alternate>
        {isStaging() ? (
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
          <p>No articles have been published yet.</p>
        )}
      </Section>
    </>
  );
}
