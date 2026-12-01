import Image from "next/image";
import Link from "next/link";
import { workupCaseStudy } from "@/content/workup-case-study";
import { journalDate, journalReadingTime } from "@/lib/journal-metadata";
import { siteOrigin } from "@/lib/seo";
import {
  Section,
  actionLink,
  secondaryActionLink,
  textLink,
} from "./content-layout";
import { AiPromptLinks } from "./ai-prompt-links";
import { JournalShare } from "./journal-share";
import { WorkupArtwork, WorkupLogo } from "./workup-artwork";
import { EditorialHeading, PageHero } from "./editorial-layout";

function WorkupFigure({
  file,
  alt,
  caption,
  width,
  height,
}: {
  file: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  const src = "/workup-case-study/" + file;
  const screenshot = file.startsWith("sc-");

  return (
    <figure>
      <div
        className={
          screenshot
            ? "rounded-2xl bg-stone-200 bg-[url(/workup-case-study/screenshot-background.webp)] bg-cover bg-center p-3 sm:p-7"
            : ""
        }
      >
        <div
          className={
            screenshot
              ? "overflow-hidden rounded-lg border border-white bg-white shadow-xl sm:rounded-xl"
              : ""
          }
        >
          {screenshot && (
            <div
              aria-hidden="true"
              className="flex h-6 items-center gap-1.5 px-3 sm:h-8"
            >
              <span className="size-2 rounded-full bg-red-400" />
              <span className="size-2 rounded-full bg-amber-300" />
              <span className="size-2 rounded-full bg-green-400" />
            </div>
          )}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 780px, 100vw"
            className={
              screenshot
                ? "h-auto w-full"
                : "h-auto w-full rounded-xl border border-border"
            }
          />
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">
        {caption}{" "}
        <a
          className={textLink}
          href={src}
          aria-label={"View full size: " + alt}
        >
          View full size
        </a>
      </figcaption>
    </figure>
  );
}

export function WorkupCaseStudy({
  productUrl = "https://useworkup.com/",
}: {
  productUrl?: string;
}) {
  const { headline, description, sections, tags, updatedOn, path } =
    workupCaseStudy;
  const title = "Workup case study";
  const readingTime = journalReadingTime(
    sections
      .map(({ title, paragraphs }) => [title, ...paragraphs].join(" "))
      .join(" "),
  );
  const origin = siteOrigin();
  const summaryPrompt = [
    "Summarize the Workup case study from SOLVYN7.",
    origin
      ? "Read the original at " + new URL(path, origin).href
      : "Find the Workup case study on the SOLVYN7 website.",
    "Explain how Workup collects freelance leads, scores matches, and handles missing information. Identify which features depend on production setup.",
  ].join("\n");

  return (
    <>
      <PageHero title={title} headline={headline} description={description}>
        <span className="rounded-full border border-control-border bg-surface-subtle px-3.5 py-1.5 text-sm text-muted">
          Launch preview
        </span>
        <Link href="/products/workup" className={textLink}>
          About Workup
        </Link>
        <a href={productUrl} className={textLink}>
          Visit Workup
        </a>
      </PageHero>
      <Section className="-mt-16 pb-10 pt-0 sm:pb-14 workup-case-study-image">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 text-sm text-muted">
          <WorkupLogo />
          <time className="font-semibold text-muted" dateTime={updatedOn}>
            Updated {journalDate(new Date(updatedOn))}
          </time>
          <span>{readingTime} min read</span>
          <ul aria-label="Topics" className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-muted px-3 py-1 font-semibold"
              >
                #{tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-subtle px-4 py-2">
          <AiPromptLinks
            label="Summarize with AI"
            heading="Summarize with AI"
            prompt={summaryPrompt}
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          />
          <JournalShare title={title} label="Share case study" />
        </div>

        <WorkupArtwork sizes="(min-width: 1280px) 1200px, 100vw" />
      </Section>
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)]">
          <div className="lg:sticky lg:top-24">
            <EditorialHeading label="Case study" title="Inside the build" />
            <nav
              aria-label="Case study sections"
              className="mt-4 border-t border-border pt-4"
            >
              <ul className="grid gap-3">
                {sections.map(({ id, title }) => (
                  <li key={id}>
                    <a href={"#" + id} className={textLink}>
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <article className="grid min-w-0 gap-12">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-5 border-t border-border pt-5"
              >
                <h2 className="font-serif text-3xl tracking-tight text-foreground">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    className="max-w-reading text-base leading-relaxed text-muted"
                    key={paragraph}
                  >
                    {paragraph}
                  </p>
                ))}
                {"image" in section && <WorkupFigure {...section.image} />}
              </section>
            ))}
            <div className="space-y-5 rounded-2xl border border-border bg-surface-subtle p-5 sm:p-8">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl text-foreground">
                  Find your next freelance lead
                </h2>
                <p className="text-base leading-relaxed text-muted">
                  Explore Workup, see how a match is scored, or tell us what
                  would make the inbox more useful for you.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href={productUrl} className={actionLink}>
                  Visit the official website
                </a>
                <Link
                  href="/contact#send-a-message"
                  className={secondaryActionLink}
                >
                  Send feedback
                </Link>
                <JournalShare title={title} label="Share case study" />
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3">
                <a
                  href="https://useworkup.com/how-it-works"
                  className={textLink}
                >
                  See how matching works
                </a>
                <a href="https://useworkup.com/about-data" className={textLink}>
                  Read the data-source policy
                </a>
                <Link href="/products" className={textLink}>
                  Studio portfolio
                </Link>
              </div>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}
