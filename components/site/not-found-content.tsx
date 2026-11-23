import Link from "next/link";
import { Intro, Section, textLink } from "./content-layout";

export function NotFoundContent() {
  return (
    <Section>
      <Intro title="This page took a wrong turn.">
        <p>Try one of these places to get back on track.</p>
      </Intro>
      <div className="mt-5 flex flex-wrap gap-4">
        <Link href="/" className={textLink}>
          Home
        </Link>
        <Link href="/products" className={textLink}>
          Products
        </Link>
        <Link href="/contact" className={textLink}>
          Contact
        </Link>
      </div>
    </Section>
  );
}
