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
        <Section className="pt-8 sm:pt-14 pb-10">
          <Intro title={`${product.name} case study`}>
            <p className="font-mono text-xs text-muted">A SOLVYN7 Case Study</p>
          </Intro>
        </Section>
        <Section alternate className="py-12">
          <div className="max-w-4xl mx-auto">
            <ProductImage slug={slug} name={product.name} />
          </div>
        </Section>
        <Section className="py-12 sm:py-16">
          <dl className="grid max-w-reading gap-8">
            {published.sections.map(({ key, body, isPlaceholder }) => (
              <div
                key={key}
                className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2"
              >
                <dt className="font-serif text-xl font-normal text-foreground">
                  {labels[key] ?? key}
                </dt>
                <dd className="text-sm sm:text-base text-muted leading-relaxed whitespace-pre-wrap break-words">
                  {isPlaceholder && (
                    <div className="mb-2">
                      <DraftNotice>[DUMMY] Flagged content</DraftNotice>
                    </div>
                  )}
                  {body}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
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
      <Section className="pt-8 sm:pt-14 pb-10">
        <Intro title={`${product.name} case study`}>
          <DraftNotice>[DUMMY] Staging case study</DraftNotice>
          <p className="font-mono text-xs text-muted">Architecture & Product Rationale</p>
        </Intro>
      </Section>
      <Section alternate className="py-12">
        <div className="max-w-4xl mx-auto">
          <ProductImage slug={slug} name={product.name} />
        </div>
      </Section>
      <Section className="py-12 sm:py-16">
        <dl className="grid max-w-reading gap-6">
          <div className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2">
            <dt className="font-serif text-xl font-normal text-foreground">Problem</dt>
            <dd className="text-sm sm:text-base text-muted leading-relaxed">{problem}</dd>
          </div>
          <div className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2">
            <dt className="font-serif text-xl font-normal text-foreground">Approach</dt>
            <dd className="text-sm sm:text-base text-muted leading-relaxed">{approach}</dd>
          </div>
          <div className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2">
            <dt className="font-serif text-xl font-normal text-foreground">Solution and build notes</dt>
            <dd className="text-sm sm:text-base text-muted leading-relaxed">{buildNotes}</dd>
          </div>
          <div className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2">
            <dt className="font-serif text-xl font-normal text-foreground">Results</dt>
            <dd className="text-sm sm:text-base text-muted leading-relaxed">Results will appear after launch.</dd>
          </div>
          <div className="rounded-2xl border border-border bg-surface-subtle/60 p-6 space-y-2">
            <dt className="font-serif text-xl font-normal text-foreground">Lessons and next steps</dt>
            <dd className="text-sm sm:text-base text-muted leading-relaxed">
              Review this design against realistic examples before drawing conclusions about its impact. Use those observations to decide what to improve before release.
            </dd>
          </div>
        </dl>
        <div className="mt-10">
          <ProjectLink />
        </div>
      </Section>
    </>
  );
}
