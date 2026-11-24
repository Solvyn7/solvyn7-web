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
      ["/products", "All products"],
    ],
  },
  {
    label: "Studio",
    links: [
      ["/about", "About"],
      ["/services", "Services"],
      ["/process", "Process"],
      ["/journal", "Journal"],
      ["/press", "Press"],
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

function SocialIcon({ channel }: { channel: string }) {
  if (channel === "x" || channel === "twitter") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (channel === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3m1.4 9.74v-8.37H5.06v8.37z" />
      </svg>
    );
  }
  if (channel === "youtube") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (channel === "github") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  return <span className="capitalize">{channel}</span>;
}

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
    <footer className="border-t border-[#222] bg-black text-white">
      <div className="mx-auto max-w-7xl px-gutter py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] items-start pb-12 border-b border-[#222]">
          {/* Multi-column Navigation */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {groups.map(({ label, links }) => (
              <div key={label} className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#999]">
                  {label}
                </h2>
                <ul className="space-y-2">
                  {links.map(([href, text]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex py-1 text-xs sm:text-sm text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                      >
                        {text}
                      </Link>
                    </li>
                  ))}
                </ul>
                {label === "Products" && (
                  <p className="pt-2 text-[11px] text-[#999] font-mono">
                    A SOLVYN7 company
                  </p>
                )}
              </div>
            ))}
          </nav>

          {/* Right Column: Mission Manifesto & Action Links (Exact Anthropic Pattern) */}
          <div className="space-y-6 lg:pl-8 lg:border-l lg:border-[#222]">
            <div className="flex items-center gap-3">
              <StudioMark />
              <Wordmark />
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#999]">
                Our mission
              </h3>
              <p className="text-xs sm:text-sm text-[#999] leading-relaxed">
                SOLVYN7 is an independent product studio. We build and operate
                our own software products, and we partner with forward-thinking
                teams on fixed-scope software builds.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#999]">
                Portals & Actions
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/start"
                    className="inline-flex items-center gap-1.5 text-white/90 hover:text-accent transition-colors"
                  >
                    Start a project brief <span aria-hidden="true">→</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/sign-in"
                    className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                  >
                    Dashboard sign-in <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            {newsletterEnabled() && (
              <div className="pt-2">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#999]">
                  Studio updates
                </h3>
                <NewsletterForm />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Social Channels */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#999]">
          <p>© 2026 SOLVYN7. All rights reserved.</p>

          {links.length > 0 && (
            <nav
              aria-label="Social"
              className="flex items-center gap-4"
            >
              {links.map(({ channel, href }) => (
                <a
                  key={channel}
                  href={href}
                  aria-label={channel}
                  className="size-8 rounded-full border border-[#222] bg-[#111] flex items-center justify-center text-white/80 hover:text-white hover:border-[#333] transition-colors"
                >
                  <SocialIcon channel={channel} />
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
