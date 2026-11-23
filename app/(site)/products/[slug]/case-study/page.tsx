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
    "Freelancers sift through opportunities across several sources. A promising title can hide a poor fit if the budget, requirements, or contract details only become clear further down the listing.",
    "Bring opportunities into one inbox and put the reasons for a match alongside the listing. The design should help someone decide which lead is worth a closer look.",
    "Start with the list and the match detail. Make the handoff between the two clear enough that someone can review several leads without losing their place.",
  ],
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
  const [problem, approach, buildNotes] =
    caseStudies[slug as keyof typeof caseStudies];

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
            <dd>{buildNotes}</dd>
          </div>
          <div>
            <dt className="text-h3">Results</dt>
            <dd>Results will appear after launch.</dd>
          </div>
          <div>
            <dt className="text-h3">Lessons and next steps</dt>
            <dd>
              Review this design against realistic examples before drawing
              conclusions about its impact. Use those observations to decide
              what to improve before release.
            </dd>
          </div>
        </dl>
        <div className="mt-6">
          <ProjectLink />
        </div>
      </Section>
    </>
  );
}
