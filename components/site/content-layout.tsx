import Link from "next/link";
import type { ReactNode } from "react";

export const actionLink =
  "inline-flex min-h-11 w-fit items-center rounded-control bg-primary px-4 text-small text-on-primary hover:underline";
export const textLink =
  "inline-flex min-h-11 w-fit items-center underline underline-offset-4";

export function Section({
  children,
  alternate = false,
}: {
  children: ReactNode;
  alternate?: boolean;
}) {
  return (
    <section className={alternate ? "section-alternate" : undefined}>
      <div className="mx-auto max-w-7xl px-gutter py-section">{children}</div>
    </section>
  );
}

export function Intro({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-reading">
      <h1 className="font-display text-h1">{title}</h1>
      {children && <div className="mt-5 grid gap-4 text-muted">{children}</div>}
    </div>
  );
}

export function ProjectLink() {
  return (
    <Link href="/start" className={actionLink}>
      Start a project
    </Link>
  );
}

export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <p className="w-fit rounded-control border border-control-border px-3 py-2 text-small font-semibold">
      {children}
    </p>
  );
}
