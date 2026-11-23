import { Accordion } from "@/components/ui/accordion";
import { Card } from "@/components/ui/content";
import { Intro, ProjectLink, Section } from "@/components/site/content-layout";
import { serviceOptions } from "@/lib/forms";
import { createPageMetadata } from "@/lib/seo";

const descriptions = [
  "Give your product a clear visual identity and a practical set of guidelines.",
  "Turn a concept into user flows, interface designs, and a prototype.",
  "Build a website or a web application around the work it needs to do.",
  "Build Android experiences for phones and tablets.",
  "Build desktop software for the workflows your team uses every day.",
  "Add AI features, connect tools, or automate repetitive work.",
  "Prepare your Android app and listing for Google Play.",
  "Integrate payment and subscription flows into your product.",
  "Maintain and improve existing software after launch.",
];

export const metadata = createPageMetadata({
  title: "Fixed-Price Software Development Services | SOLVYN7",
  description:
    "Explore SOLVYN7’s fixed-price services, from product design and web development to Android apps, AI integrations, and software maintenance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section>
        <Intro title="Software development services">
          <p>
            Bring us a product idea, an existing codebase, or a workflow that
            has outgrown its tools. We’ll turn the brief into agreed
            deliverables and a fixed quote.
          </p>
          <ProjectLink />
        </Intro>
      </Section>
      <Section alternate>
        <h2 className="mb-6 text-h2">What we build</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {descriptions.map((description, index) => (
            <Card key={description}>
              <h3 className="text-h4">{serviceOptions[index]}</h3>
              <p className="mt-3 text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className="mb-4 text-h2">Project questions</h2>
        <Accordion
          items={[
            {
              id: "starting-point",
              title: "Can we start with an existing product?",
              content: (
                <p>
                  Yes. Share the current workflow, which parts need to change,
                  and any technical constraints. That helps us scope the work
                  around what the team already uses.
                </p>
              ),
            },
            {
              id: "pricing",
              title: "How do you price a project?",
              content: (
                <p>
                  We scope the work first and provide a fixed quote for the
                  agreed deliverables.
                </p>
              ),
            },
            {
              id: "handoff",
              title: "What happens at handoff?",
              content: (
                <p>
                  We walk through the deliverables and agree on any support you
                  need after launch.
                </p>
              ),
            },
          ]}
        />
        <div className="mt-6">
          <ProjectLink />
        </div>
      </Section>
    </>
  );
}
