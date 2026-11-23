import { notFound } from "next/navigation";
import {
  DraftNotice,
  Intro,
  ProjectLink,
  Section,
} from "@/components/site/content-layout";
import { ProductImage } from "@/components/site/product-showcase";
import { getPublicProducts, isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";
import { readCaseStudy } from "@/lib/studio-content";
import { caseBlocks } from "@/lib/admin/modules";

export const revalidate = 60;
const labels = Object.fromEntries(caseBlocks);

const caseStudies = {
  workup: [
    "Freelance listings are spread across multiple sources.",
    "Bring listings into one inbox and show why each match appeared.",
  ],
  keelix: [
    "Working problem statement pending review.",
    "Approach and implementation details pending review.",
  ],
  leanloop: [
    "Working problem statement pending review.",
    "Approach and implementation details pending review.",
  ],
};

export const metadata = createPageMetadata({
  title: "Draft Product Case Study | SOLVYN7",
  description: "A staging preview of the SOLVYN7 product case study template.",
  path: "/products",
  index: false,
});

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = (await getPublicProducts()).find(
    (item) => item.slug === slug,
  );
  if (!product) notFound();
  const published = await readCaseStudy(slug);
  if (published)
    return (
      <>
        <Section>
          <Intro title={`${product.name} case study`} />
        </Section>
        <Section alternate>
          <ProductImage slug={slug} name={product.name} />
        </Section>
        <Section>
          <dl className="grid max-w-reading gap-6">
            {published.sections.map(({ key, body, isPlaceholder }) => (
              <div key={key}>
                <dt className="text-h3">{labels[key] ?? key}</dt>
                <dd className="whitespace-pre-wrap break-words">
                  {isPlaceholder && (
                    <DraftNotice>[DUMMY] Flagged content</DraftNotice>
                  )}
                  {body}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <ProjectLink />
          </div>
        </Section>
      </>
    );
  if (!isStaging() || !Object.hasOwn(caseStudies, slug)) notFound();
  const [problem, approach] = caseStudies[slug as keyof typeof caseStudies];

  return (
    <>
      <Section>
        <Intro title={`${product.name} case study`}>
          <DraftNotice>[DUMMY] Staging case study</DraftNotice>
        </Intro>
      </Section>
      <Section alternate>
        <ProductImage slug={slug} name={product.name} />
      </Section>
      <Section>
        <dl className="grid max-w-reading gap-6">
          <div>
            <dt className="text-h3">Problem</dt>
            <dd>{problem}</dd>
          </div>
          <div>
            <dt className="text-h3">Approach</dt>
            <dd>{approach}</dd>
          </div>
          <div>
            <dt className="text-h3">Solution and build notes</dt>
            <dd>Verified details will be added when available.</dd>
          </div>
          <div>
            <dt className="text-h3">Results</dt>
            <dd>Results will appear after launch.</dd>
          </div>
          <div>
            <dt className="text-h3">Lessons and next steps</dt>
            <dd>Pending product review.</dd>
          </div>
        </dl>
        <div className="mt-6">
          <ProjectLink />
        </div>
      </Section>
    </>
  );
}
