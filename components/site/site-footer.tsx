import Link from "next/link";
import { newsletterEnabled } from "@/lib/newsletter-availability";
import { NewsletterForm } from "./newsletter-form";
import { readStudioSettings, socialChannels } from "@/lib/studio-settings";
import { StudioMark, Wordmark } from "./wordmark";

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

export async function SiteFooter() {
  const { socialUrls } = await readStudioSettings();
  const links = socialChannels.flatMap((channel) => {
    const href = socialUrls?.[channel];
    if (!href) return [];
    try {
      const url = new URL(href);
      return url.protocol === "https:" && !url.username && !url.password
        ? [{ channel, href: url.href }]
        : [];
    } catch {
      return [];
    }
  });
  return (
    <footer className="section-alternate border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-gutter py-10 md:grid-cols-[1fr_2fr]">
        <div>
          <div className="flex items-center gap-2">
            <StudioMark />
            <Wordmark />
          </div>
          <p className="mt-4 max-w-xs text-small text-muted">
            An independent product studio building its own software and working
            with teams on fixed-scope projects.
          </p>
        </div>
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
        {links.length > 0 && (
          <nav
            aria-label="Social"
            className="flex flex-wrap gap-4 md:col-span-2"
          >
            {links.map(({ channel, href }) => (
              <a key={channel} className="underline" href={href}>
                {channel}
              </a>
            ))}
          </nav>
        )}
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
