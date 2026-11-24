import Link from "next/link";
import type { ReactNode } from "react";

export const actionLink =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs sm:text-sm font-medium text-background transition-all duration-feedback hover:opacity-90 hover:shadow-xs focus-visible:outline-2 focus-visible:outline-focus";

export const textLink =
  "inline-flex min-h-8 items-center gap-1 text-xs sm:text-sm font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground hover:text-accent transition-colors";

export function Section({
  children,
  alternate = false,
  className = "",
}: {
  children: ReactNode;
  alternate?: boolean;
  className?: string;
}) {
  return (
    <section className={(alternate ? "section-alternate " : "") + className}>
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
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-foreground">
        {title}
      </h1>
      {children && (
        <div className="mt-6 grid gap-4 text-sm sm:text-base leading-relaxed text-muted">
          {children}
        </div>
      )}
    </div>
  );
}

export function ProjectLink() {
  return (
    <Link href="/start" className={actionLink}>
      Start a project →
    </Link>
  );
}

export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-control-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}
