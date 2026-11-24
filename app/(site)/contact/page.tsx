import Link from "next/link";
import { Section } from "@/components/site/content-layout";
import { PublicForm } from "@/components/site/public-form";
import { createPageMetadata } from "@/lib/seo";
import { readStudioSettings } from "@/lib/studio-settings";

export const metadata = createPageMetadata({
  title: "Contact the Studio | SOLVYN7",
  description:
    "Contact SOLVYN7 about a partnership, press inquiry, or a question about our software products and services.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contactEmail } = await readStudioSettings();

  return (
    <Section className="pt-8 sm:pt-14 pb-16">
      <div className="max-w-3xl">
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Get in touch
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] tracking-tight text-foreground">
          Contact
        </h1>

        <div className="mt-6 space-y-4 text-sm sm:text-base text-muted leading-relaxed">
          <p>
            Send us a question about one of our products, a partnership idea, or a press inquiry. Include the product or page you’re referring to and what you’d like to learn or resolve.
          </p>
          <p>
            Have a project in mind? Use the{" "}
            <Link className="font-medium text-foreground underline underline-offset-4 hover:text-accent transition-colors" href="/start">
              project brief
            </Link>{" "}
            so you can include scope and timing.
          </p>
          {contactEmail && (
            <p>
              <a
                className="font-medium text-foreground underline underline-offset-4 hover:text-accent transition-colors"
                href={`mailto:${encodeURIComponent(contactEmail).replaceAll("%40", "@")}`}
              >
                {contactEmail}
              </a>
            </p>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface-subtle/50 p-6 sm:p-8">
          <PublicForm kind="contact" />
        </div>
      </div>
    </Section>
  );
}
