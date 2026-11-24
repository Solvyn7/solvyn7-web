import Link from "next/link";
import { Section } from "./content-layout";

export function NotFoundContent() {
  return (
    <Section className="pt-12 sm:pt-20 pb-20">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <span className="font-mono text-xs text-muted">404 — Not Found</span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-foreground">
          This page took a wrong turn.
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md mx-auto">
          The link you followed may have changed, or the page may have been moved. Try one of these destinations to get back on track.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-foreground px-5 py-2 text-xs sm:text-sm font-medium text-background hover:opacity-90 transition-opacity"
          >
            Home →
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-control-border bg-surface-subtle px-5 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-surface transition-colors"
          >
            Products
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-control-border bg-surface-subtle px-5 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-surface transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </Section>
  );
}
