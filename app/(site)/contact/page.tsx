import { NewsletterSection } from "@/components/site/newsletter-section";
import Link from "next/link";
import { BookingCalendar } from "@/components/site/booking-calendar";
import {
  accentActionLink,
  actionLink,
  secondaryActionLink,
  Section,
  textLink,
} from "@/components/site/content-layout";
import { EditorialHeading, PageHero } from "@/components/site/editorial-layout";
import { PublicForm } from "@/components/site/public-form";
import { googleCalendarBooking, studioSocialLinks } from "@/lib/public-contact";
import { createPageMetadata } from "@/lib/seo";
import { readStudioSettings } from "@/lib/studio-settings";

export const metadata = createPageMetadata({
  title: "Contact Our Product and Software Studio | SOLVYN7",
  description:
    "Send us a message about a project, partnership, product question, or press inquiry. If you want to talk through a project, book a free intro call.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await readStudioSettings();
  const socials = studioSocialLinks(settings);
  const embedUrl = googleCalendarBooking(
    process.env.GOOGLE_CALENDAR_BOOKING_EMBED_URL,
    true,
  );
  const bookingUrl =
    googleCalendarBooking(process.env.GOOGLE_CALENDAR_BOOKING_URL) ?? embedUrl;
  const email = settings.contactEmail;

  return (
    <>
      <PageHero
        title="Contact"
        headline="Tell us what you’re working on."
        description="Book a free intro call for a project conversation, or send a message about one of our products, a partnership, or a press inquiry."
      >
        <a href="#book-a-call" className={accentActionLink}>
          Book an intro call →
        </a>
        <a href="#send-a-message" className={secondaryActionLink}>
          Send a message ↓
        </a>
      </PageHero>

      <Section alternate>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <div className="grid gap-6">
            <article
              id="book-a-call"
              className="scroll-mt-24 space-y-5 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8"
            >
              <EditorialHeading
                label="Free intro call"
                title="Find a time to talk"
              >
                Bring a brief, an existing product, or a question about scope.
                We’ll talk through the work most like yours and what a first
                step could look like.
              </EditorialHeading>
              <p className="border-t border-border/80 pt-4 text-sm text-muted">
                <strong className="font-semibold text-foreground">
                  Weekday call times
                </strong>
                <span className="mt-1 block">
                  6, 7, 8, or 9 p.m. Pakistan time
                </span>
              </p>
              {bookingUrl ? (
                <>
                  <p className="text-sm leading-relaxed text-muted">
                    Open Google Calendar to see live availability, pick a time
                    slot in your time zone, and confirm the call.
                  </p>
                  <BookingCalendar href={bookingUrl} embedUrl={embedUrl} />
                </>
              ) : (
                <>
                  <p className="text-sm leading-relaxed text-muted">
                    Send us a couple of times that work for you and include your
                    time zone. We’ll arrange a time by email.
                  </p>
                  <a href="#send-a-message" className={actionLink}>
                    Request a call →
                  </a>
                </>
              )}
            </article>
            <article className="space-y-4 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-foreground">
                More ways to reach us
              </h2>
              {email && (
                <a
                  href={
                    "mailto:" + encodeURIComponent(email).replaceAll("%40", "@")
                  }
                  className={textLink}
                >
                  <span className="break-all">{email}</span>
                </a>
              )}
              <ul
                aria-label="SOLVYN7 social profiles"
                className="flex flex-wrap gap-2"
              >
                {socials.map(({ channel, href, label }) => (
                  <li key={channel}>
                    <a
                      href={href}
                      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-control-border px-3 text-xs font-medium text-foreground transition-colors hover:border-accent-orange hover:text-accent-orange"
                    >
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-4">
                <Link href="/press" className={textLink}>
                  Press and media →
                </Link>
                <Link href="/start" className={textLink}>
                  Send a project brief →
                </Link>
              </div>
            </article>
          </div>

          <article
            id="send-a-message"
            className="scroll-mt-24 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8"
          >
            <EditorialHeading label="Contact form" title="Send a message">
              Choose a topic and tell us what you’d like to discuss. For a
              product question, include the product name and what you’re trying
              to do.
            </EditorialHeading>
            <div className="mt-6 border-t border-border/80 pt-6">
              <PublicForm kind="contact" />
            </div>
          </article>
        </div>
      </Section>
      <NewsletterSection />
    </>
  );
}
