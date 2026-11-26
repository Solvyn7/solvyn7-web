import { NewsletterSection } from "@/components/site/newsletter-section";
import Image from "next/image";
import { EditorialHeading, PageHero } from "@/components/site/editorial-layout";
import Link from "next/link";
import brandDark from "@/sample/solvyn7-dark.png";
import brandLight from "@/sample/solvyn7-ligh.png";
import { Section, textLink } from "@/components/site/content-layout";
import { createPageMetadata, studioDescription } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Press and Media Kit for Our Product Studio | SOLVYN7",
  description:
    "Download the official SOLVYN7 wordmark for light or dark backgrounds, read about our product studio, and find out how to send us a press inquiry.",
  path: "/press",
});

const wordmarks = [
  {
    label: "Light background",
    image: brandLight,
    file: "solvyn7-light.png",
    background: "bg-white",
  },
  {
    label: "Dark background",
    image: brandDark,
    file: "solvyn7-dark.png",
    background: "bg-black",
  },
];

export default function PressPage() {
  return (
    <>
      <PageHero
        title="Press and media"
        headline="Studio background and official brand assets."
        description={studioDescription}
      >
        <Link href="/contact#send-a-message" className={textLink}>
          Send a press inquiry →
        </Link>
      </PageHero>
      <Section alternate>
        <EditorialHeading label="Brand assets" title="Wordmark downloads">
          Choose the version that fits your background.
        </EditorialHeading>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {wordmarks.map(({ label, image, file, background }) => (
            <article
              key={file}
              className="overflow-hidden rounded-3xl border border-border bg-surface-subtle"
            >
              <div className={"relative aspect-[16/7] " + background}>
                <Image
                  src={image}
                  alt={"SOLVYN7 wordmark on a " + label.toLowerCase()}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-5">
                <h3 className="font-semibold text-foreground">{label}</h3>
                <a download={file} href={image.src} className={textLink}>
                  Download {label.toLowerCase()} wordmark PNG{" "}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
          <EditorialHeading
            label="Studio background"
            title="Independent by design"
          >
            {studioDescription}
          </EditorialHeading>
          <div className="space-y-4 border-t border-border pt-5 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              For interviews, product questions, or commentary, include your
              publication, deadline, and the topic you’re covering. Select Press
              in the contact form.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact#send-a-message" className={textLink}>
                Contact press →
              </Link>
              <Link href="/about" className={textLink}>
                About the studio →
              </Link>
            </div>
          </div>
        </div>
      </Section>
      <NewsletterSection />
    </>
  );
}
