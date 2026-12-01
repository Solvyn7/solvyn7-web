import { publicPageAvailability } from "@/lib/public-page-availability";
import { workupCaseStudy } from "@/content/workup-case-study";
import { WorkupCaseStudy } from "@/components/site/workup-case-study";
import Link from "next/link";
import {
  EditorialHeading,
  IntroCallCard,
  PageHero,
} from "@/components/site/editorial-layout";
import { notFound } from "next/navigation";
import {
  DraftNotice,
  textLink,
  Section,
} from "@/components/site/content-layout";
import { ProductImage } from "@/components/site/product-showcase";
import { getPublicProducts, isStaging } from "@/lib/public-content";
import { createPageMetadata, type SitePath } from "@/lib/seo";
import { readCaseStudy } from "@/lib/studio-content";
import { caseBlocks } from "@/lib/admin/modules";

export const revalidate = 60;
const labels = Object.fromEntries(caseBlocks);

const caseStudies = {
  keelix: [
    "A working prototype is easy to share, but it can be difficult to tell what it exposes. A builder needs a practical way to decide what to review before putting an app in front of users.",
    "Organize findings around the next action. Give builders enough context to understand the issue, decide whether it applies, and prioritize what to address.",
    "The design direction is to make the review readable to a builder who is comfortable shipping software and may be unfamiliar with security terminology.",
  ],
  leanloop: [
    "The cost to run an AI workflow can be hard to relate to the number of useful outcomes it produces. A workflow with retries can look inexpensive when viewed one call at a time.",
    "Use the completed task as the unit of comparison. Make it possible to reason about the cost of the outcome before deciding which workflow to keep or change.",
    "Keep the main view focused on the relationship between the outcome and its cost. Put useful context close enough that a reader can understand what the number represents.",
  ],
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug !== "workup" && !publicPageAvailability.productCaseStudies)
    notFound();
  const product = (await getPublicProducts()).find(
    (item) => item.slug === slug,
  );
  if (slug === "workup" && product) {
    const metadata = createPageMetadata({
      title: "Workup case study | SOLVYN7",
      description: workupCaseStudy.description,
      path: workupCaseStudy.path,
      image: {
        path: "/workup-case-study/social.png",
        alt: "Workup freelance lead inbox in dark mode",
        width: 1200,
        height: 630,
      },
    });
    return {
      ...metadata,
      openGraph: {
        ...metadata.openGraph,
        type: "article",
        title: workupCaseStudy.socialTitle,
      },
      twitter: { ...metadata.twitter, title: workupCaseStudy.socialTitle },
    };
  }
  return createPageMetadata({
    title: product
      ? product.name + " case study | SOLVYN7"
      : "Product case study | SOLVYN7",
    description: "Read the product decisions and build notes from SOLVYN7.",
    path: ("/products/" + slug + "/case-study") as SitePath,
    index: false,
  });
}

const draftHeadings = ["Problem", "Approach", "Solution and build notes"];

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (slug !== "workup" && !publicPageAvailability.productCaseStudies)
    notFound();
  const product = (await getPublicProducts()).find(
    (item) => item.slug === slug,
  );
  if (!product) notFound();
  if (slug === "workup")
    return <WorkupCaseStudy productUrl={product.productUrl} />;

  const published = await readCaseStudy(slug);
  const draft =
    isStaging() && Object.hasOwn(caseStudies, slug)
      ? caseStudies[slug as keyof typeof caseStudies]
      : undefined;
  if (!published && !draft) notFound();

  const sections =
    published?.sections ??
    (draft ?? []).map((body, index) => ({
      key: draftHeadings[index],
      body,
      isPlaceholder: false,
    }));

  return (
    <>
      <PageHero
        title={product.name + " case study"}
        headline="The problem, the decisions, and the build."
        description={
          published
            ? "A closer look at the work behind this SOLVYN7 product."
            : "A staging preview of the design rationale. Results are pending launch."
        }
      >
        {!published && <DraftNotice>[DUMMY] Staging case study</DraftNotice>}
        <Link href={"/products/" + slug} className={textLink}>
          Back to {product.name} →
        </Link>
      </PageHero>
      {Object.hasOwn(caseStudies, slug) && (
        <Section alternate>
          <ProductImage slug={slug} name={product.name} />
        </Section>
      )}
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-24">
            <EditorialHeading label="Case study" title="Inside the build" />
            <nav
              aria-label="Case study sections"
              className="mt-4 border-t border-border pt-4"
            >
              <ul className="grid gap-2">
                {sections.map(({ key }, index) => (
                  <li key={key}>
                    <a
                      className={textLink}
                      href={"#case-section-" + (index + 1)}
                    >
                      {labels[key] ?? key}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="grid min-w-0 gap-4">
            {sections.map(({ key, body, isPlaceholder }, index) => (
              <section
                id={"case-section-" + (index + 1)}
                key={key}
                className="scroll-mt-24 rounded-2xl border border-border bg-surface-subtle p-5 sm:p-7"
              >
                <h2 className="font-serif text-2xl text-foreground">
                  {labels[key] ?? key}
                </h2>
                {isPlaceholder && (
                  <div className="mt-3">
                    <DraftNotice>[DUMMY] Flagged content</DraftNotice>
                  </div>
                )}
                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted sm:text-base">
                  {body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </Section>
      <Section alternate>
        <IntroCallCard />
      </Section>
    </>
  );
}
