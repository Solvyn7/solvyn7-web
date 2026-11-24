import { DraftNotice, Section } from "./content-layout";

type LegalDraftProps = {
  title: string;
  sections: ReadonlyArray<readonly [string, string]>;
};

export function LegalDraft({ title, sections }: LegalDraftProps) {
  return (
    <Section className="pt-8 sm:pt-14 pb-16">
      <article className="max-w-reading mx-auto space-y-8">
        <header className="space-y-4">
          <DraftNotice>DRAFT: pending legal review</DraftNotice>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-xs text-muted font-mono">
            SOLVYN7 Policy Draft · Last revised 2026-11-24
          </p>
        </header>

        <div className="grid gap-6 border-t border-border/80 pt-6">
          {sections.map(([heading, body]) => (
            <section
              key={heading}
              className="rounded-2xl border border-border bg-surface-subtle/50 p-6 space-y-2"
            >
              <h2 className="font-sans text-lg font-semibold tracking-tight text-foreground">
                {heading}
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </Section>
  );
}
