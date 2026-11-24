import Link from "next/link";
import { actionLink, Section, textLink } from "./content-layout";
import { ColumnSketchIllustration } from "./editorial-illustrations";

export function NotFoundContent() {
  return (
    <Section className="pt-12 sm:pt-20 pb-20">
      <div className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-12">
        <span className="font-mono text-xs text-muted">Error 404</span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-foreground">
          This page took a wrong turn.
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md">
          The link you followed may have changed, or the page may have been
          moved. Try one of these destinations to get back on track.
        </p>
        <ColumnSketchIllustration />
        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link href="/" className={actionLink}>
            Home →
          </Link>
          <Link href="/products" className={textLink}>
            Products
          </Link>
          <Link href="/contact" className={textLink}>
            Contact
          </Link>
        </div>
      </div>
    </Section>
  );
}
