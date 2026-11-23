import Link from "next/link";
import brandDark from "@/sample/solvyn7-dark.jpeg";
import brandLight from "@/sample/solvyn7-light.jpeg";
import { Intro, Section, textLink } from "@/components/site/content-layout";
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
      <Section>
        <Intro title="Press and media">
          <p>{studioDescription}</p>
          <p>
            Download the studio wordmark below. For an interview, a product
            question, or an asset request, contact the studio with your deadline
            and publication details.
          </p>
        </Intro>
      </Section>
      <Section alternate>
        <h2 className="mb-4 text-h2">Wordmark downloads</h2>
        <div className="grid gap-2">
          <a
            download="solvyn7-light.jpeg"
            href={brandLight.src}
            className={textLink}
          >
            Light background wordmark (JPEG)
          </a>
          <a
            download="solvyn7-dark.jpeg"
            href={brandDark.src}
            className={textLink}
          >
            Dark background wordmark (JPEG)
          </a>
        </div>
      </Section>
      <Section>
        <h2 className="mb-4 text-h2">Press inquiries</h2>
        <Link href="/contact" className={textLink}>
          Contact the studio
        </Link>
      </Section>
    </>
  );
}
