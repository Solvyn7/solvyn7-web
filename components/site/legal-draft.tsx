import { DraftNotice, Intro, Section } from "./content-layout";

type LegalDraftProps = {
  title: string;
  sections: ReadonlyArray<readonly [string, string]>;
};

export function LegalDraft({ title, sections }: LegalDraftProps) {
  return (
    <Section>
      <article className="max-w-reading">
        <Intro title={title}>
          <DraftNotice>DRAFT: pending legal review</DraftNotice>
        </Intro>
        <div className="mt-8 grid gap-7">
          {sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="text-h3">{heading}</h2>
              <p className="mt-2">{body}</p>
            </section>
          ))}
        </div>
      </article>
    </Section>
  );
}
