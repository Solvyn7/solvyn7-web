import { Section } from "@/components/site/content-layout";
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
    <Section className="pt-8 sm:pt-14 pb-16">
      <div className="max-w-3xl">
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Project Intake
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] tracking-tight text-foreground">
          Start a project
        </h1>

        <div className="mt-6 space-y-4 text-sm sm:text-base text-muted leading-relaxed">
          <p>
            Tell us who the product is for, what they need to do, and where the work stands today.
          </p>
          <p>
            A short brief is enough to start. If you have a target date, a prototype, or an existing product link, include it so we can understand the constraints.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface-subtle/50 p-6 sm:p-8">
          <PublicForm kind="project" />
        </div>
      </div>
    </Section>
  );
}
