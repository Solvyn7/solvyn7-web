import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/site/editorial-layout";
import { Section, textLink } from "@/components/site/content-layout";
import { NewsletterConfirmation } from "@/components/site/newsletter-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Newsletter Preferences | SOLVYN7",
    description: "Manage your SOLVYN7 newsletter subscription.",
    path: "/newsletter/confirm",
    index: false,
  }),
  referrer: "no-referrer" as const,
};

export default async function NewsletterPage({
  params,
  searchParams,
}: {
  params: Promise<{ mode: string }>;
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { mode } = await params;
  if (mode !== "confirm" && mode !== "unsubscribe") notFound();
  const { token } = await searchParams;
  const confirming = mode === "confirm";
  return (
    <>
      <PageHero
        title={
          confirming
            ? "Confirm your subscription"
            : "Unsubscribe from the newsletter"
        }
        headline="Manage your SOLVYN7 email updates."
        description={
          confirming
            ? "Confirm to receive occasional updates from the studio."
            : "Use the button below to stop receiving studio updates."
        }
      />
      <Section alternate>
        <div className="max-w-xl space-y-5 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
          <NewsletterConfirmation
            mode={mode}
            token={typeof token === "string" ? token : ""}
          />
          <Link href="/" className={textLink}>
            Return to SOLVYN7 →
          </Link>
        </div>
      </Section>
    </>
  );
}
