import Link from "next/link";
import { newsletterEnabled } from "@/lib/newsletter-availability";
import { NewsletterForm } from "./newsletter-form";
import { Wordmark } from "./wordmark";

const groups = [
  {
    label: "Products",
    links: [
      ["/products/workup", "Workup"],
      ["/products/keelix", "Keelix"],
      ["/products/leanloop", "LeanLoop"],
    ],
  },
  {
    label: "Studio",
    links: [
      ["/about", "About"],
      ["/services", "Services"],
      ["/process", "Process"],
      ["/journal", "Journal"],
      ["/contact", "Contact"],
    ],
  },
  {
    label: "Legal",
    links: [
      ["/privacy", "Privacy"],
      ["/terms", "Terms"],
      ["/cookies", "Cookies"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="section-alternate border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-gutter py-10 md:grid-cols-[1fr_2fr]">
        <Wordmark />
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-6 sm:grid-cols-3"
        >
          {groups.map(({ label, links }) => (
            <div key={label}>
              <h2 className="text-h4">{label}</h2>
              <ul className="mt-2">
                {links.map(([href, text]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-11 items-center text-small text-muted hover:text-foreground hover:underline"
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
              {label === "Products" && (
                <p className="text-small text-muted">A SOLVYN7 company</p>
              )}
            </div>
          ))}
        </nav>
        {newsletterEnabled() && (
          <div className="md:col-span-2">
            <h2 className="mb-4 text-h4">Studio updates</h2>
            <NewsletterForm />
          </div>
        )}
      </div>
    </footer>
  );
}
