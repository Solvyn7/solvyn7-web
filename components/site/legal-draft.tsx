import Link from "next/link";
import { readStudioSettings } from "@/lib/studio-settings";
import { DraftNotice, Section, textLink } from "./content-layout";
import { PageHero } from "./editorial-layout";

const policies = [
  ["privacy", "Privacy policy"],
  ["terms", "Terms and conditions"],
  ["cookies", "Cookie policy"],
] as const;

export async function LegalDraft({
  policy,
  title,
  description,
  sections,
}: {
  policy: (typeof policies)[number][0];
  title: string;
  description: string;
  sections: ReadonlyArray<readonly [string, string]>;
}) {
  const { legalDates } = await readStudioSettings();
  const revised = legalDates?.[policy];
  return (
    <>
      <PageHero
        title={title}
        headline={description}
        description="This policy is a draft pending legal review."
      >
        <DraftNotice>Draft policy</DraftNotice>
        {revised && (
          <time dateTime={revised} className="text-xs text-muted">
            Last revised {revised}
          </time>
        )}
      </PageHero>
      <Section alternate>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <aside className="rounded-2xl border border-border bg-surface-subtle p-5 lg:sticky lg:top-24">
            <nav aria-label="On this page">
              <p className="font-semibold text-foreground">On this page</p>
              <ul className="mt-3 grid gap-2">
                {sections.map(([heading], index) => (
                  <li key={heading}>
                    <a href={"#section-" + (index + 1)} className={textLink}>
                      {heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav
              aria-label="Related policies"
              className="mt-5 border-t border-border pt-4"
            >
              <ul className="grid gap-2">
                {policies
                  .filter(([key]) => key !== policy)
                  .map(([key, label]) => (
                    <li key={key}>
                      <Link href={"/" + key} className={textLink}>
                        {label} →
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </aside>
          <article className="grid min-w-0 gap-4">
            {sections.map(([heading, body], index) => (
              <section
                id={"section-" + (index + 1)}
                key={heading}
                className="scroll-mt-24 rounded-2xl border border-border bg-surface-subtle p-5 sm:p-7"
              >
                <h2 className="font-serif text-2xl tracking-tight text-foreground">
                  {heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {body}
                </p>
              </section>
            ))}
            <Link href="/contact#send-a-message" className={textLink}>
              Contact the studio about this policy →
            </Link>
          </article>
        </div>
      </Section>
    </>
  );
}
