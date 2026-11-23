import { notFound } from "next/navigation";
import { Card } from "@/components/ui/content";
import {
  DraftNotice,
  Intro,
  ProjectLink,
  Section,
} from "@/components/site/content-layout";
import { isStaging } from "@/lib/public-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Provisional Packages | SOLVYN7",
  description: "Staging preview of provisional SOLVYN7 service packages.",
  path: "/pricing",
  index: false,
});

const packages = [
  [
    "Landing Page Sprint",
    "$500",
    "5–7 days",
    "One responsive marketing page, basic SEO, contact form, and deployment.",
  ],
  [
    "Design Sprint",
    "From $800",
    "1–2 weeks",
    "Brand basics, user flows, interface designs, and a prototype.",
  ],
  [
    "Product Build",
    "From $2,500",
    "3–6 weeks",
    "A scoped MVP, deployment, and handoff.",
  ],
  [
    "Product Partner",
    "From $1,000 per month",
    "Monthly",
    "Agreed hours for fixes, small features, and monitoring.",
  ],
];

export default function PricingPage() {
  if (!isStaging()) notFound();
  return (
    <>
      <Section>
        <Intro title="Service packages">
          <DraftNotice>[DUMMY] Provisional pricing and timelines</DraftNotice>
        </Intro>
      </Section>
      <Section alternate>
        <h2 className="mb-6 text-h2">Compare packages</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {packages.map(([name, price, timeline, details]) => (
            <Card key={name}>
              <h3 className="text-h3">{name}</h3>
              <p className="my-2 font-semibold">
                {price} · {timeline}
              </p>
              <p>{details}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className="mb-4 text-h2">Scope and quotes</h2>
        <p className="mb-5">
          The final quote depends on the agreed scope, integrations, and
          delivery requirements.
        </p>
        <ProjectLink />
      </Section>
    </>
  );
}
