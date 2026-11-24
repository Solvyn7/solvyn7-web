import Link from "next/link";
import brandDark from "@/sample/solvyn7-dark.png";
import brandLight from "@/sample/solvyn7-light.png";
import { Section, textLink } from "@/components/site/content-layout";
import { createPageMetadata, studioDescription } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Press & Media | SOLVYN7",
  description:
    "Download the SOLVYN7 wordmark and find studio background and press contact information.",
  path: "/press",
});

export default function PressPage() {
  return (
    <>
      <Section className="pt-8 sm:pt-14 pb-10">
        <div className="max-w-3xl">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Brand & Assets
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] tracking-tight text-foreground">
            Press and media
          </h1>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-muted leading-relaxed">
            <p>{studioDescription}</p>
            <p>
              Download the official studio wordmark below. For interviews, product questions, or media commentary, contact our studio team with your deadline and publication details.
            </p>
          </div>
        </div>
      </Section>

      <Section alternate className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Official Marks
          </span>
          <h2 className="mt-2 mb-6 font-serif text-2xl font-normal text-foreground">
            Wordmark downloads
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              download="solvyn7-light.png"
              href={brandLight.src}
              className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-4 text-xs sm:text-sm font-medium text-foreground hover:bg-surface hover:border-control-border transition-colors"
            >
              <span>Light background wordmark (JPEG)</span>
              <span className="text-muted">⤓</span>
            </a>
            <a
              download="solvyn7-dark.jpeg"
              href={brandDark.src}
              className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-4 text-xs sm:text-sm font-medium text-foreground hover:bg-surface hover:border-control-border transition-colors"
            >
              <span>Dark background wordmark (JPEG)</span>
              <span className="text-muted">⤓</span>
            </a>
          </div>
        </div>
      </Section>

      <Section className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Inquiries
          </span>
          <h2 className="mt-2 mb-4 font-serif text-2xl font-normal text-foreground">
            Press inquiries
          </h2>
          <Link href="/contact" className={textLink}>
            Contact the studio →
          </Link>
        </div>
      </Section>
    </>
  );
}
