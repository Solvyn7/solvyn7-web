import Link from "next/link";
import type { ReactNode } from "react";
import { Section, textLink } from "./content-layout";

export function PageHero({
  title,
  headline,
  description,
  children,
}: {
  title: string;
  headline: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <Section className="pb-8 pt-4 sm:pb-12 sm:pt-6">
      <hgroup className="max-w-5xl text-3xl leading-[1.14] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem]">
        <h1 className="font-sans font-normal text-foreground">{title}</h1>
        <p className="mt-2 font-serif text-foreground">{headline}</p>
      </hgroup>
      <div className="mt-8 flex flex-col gap-5 border-t border-border/80 pt-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
        {children && (
          <div className="flex flex-wrap items-center gap-3">{children}</div>
        )}
      </div>
    </Section>
  );
}

export function EditorialHeading({
  id,
  label,
  title,
  children,
}: {
  id?: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </p>
      <h2
        id={id}
        className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {children}
        </p>
      )}
    </div>
  );
}

export function EditorialPoints({
  points,
}: {
  points: readonly (readonly [string, string])[];
}) {
  return (
    <dl className="divide-y divide-border/80 border-y border-border/80">
      {points.map(([title, description]) => (
        <div
          key={title}
          className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_2fr] sm:gap-6"
        >
          <dt className="font-semibold text-foreground">{title}</dt>
          <dd className="text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function IntroCallCard() {
  return (
    <article className="grid gap-6 rounded-3xl border border-border bg-surface-subtle hover:bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
      <EditorialHeading label="Free intro call" title="Next up: Your product">
        Tell us what you’re building. We’ll walk you through the work most like
        it on a free intro call.
      </EditorialHeading>
      <Link href="/contact#book-a-call" className={textLink}>
        Book an intro call →
      </Link>
    </article>
  );
}
