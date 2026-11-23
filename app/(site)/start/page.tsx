import { Intro, Section } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Start a Software Project | SOLVYN7",
  description:
    "Tell SOLVYN7 what you’re building, what you need, and when you need it. We’ll use your inquiry to understand the scope and discuss next steps.",
  path: "/start",
});

export default function StartPage() {
  return (
    <Section>
      <Intro title="Start a project">
        <p>Tell us what you’re building and where you need help.</p>
      </Intro>
      <div className="mt-8">
        <PublicForm kind="project" />
      </div>
    </Section>
  );
}
