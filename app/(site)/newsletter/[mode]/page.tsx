import { notFound } from "next/navigation";
import { Intro, Section } from "@/components/site/content-layout";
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
  return (
    <Section>
      <Intro
        title={
          mode === "confirm"
            ? "Confirm your subscription"
            : "Unsubscribe from the newsletter"
        }
      />
      <div className="mt-6">
        <NewsletterConfirmation
          mode={mode}
          token={typeof token === "string" ? token : ""}
        />
      </div>
    </Section>
  );
}
