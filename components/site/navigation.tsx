"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { ThemeSwitch } from "./theme-switch";
import { StudioMark } from "./wordmark";

export type SearchEntry = { href: string; label: string; description: string };

const work = [
  {
    href: "/products",
    label: "Products",
    description: "Explore the software we build and operate.",
  },
  {
    href: "/services",
    label: "Services",
    description:
      "Product design, web development, Android, desktop software, and AI integrations.",
  },
  {
    href: "/process",
    label: "Process",
    description: "See how we scope, design, build, and hand off a project.",
  },
  {
    href: "/start",
    label: "Start a project",
    description: "Share a brief and tell us what you want to build.",
  },
];
const studio = [
  {
    href: "/about",
    label: "About",
    description: "Meet the studio and see what guides our work.",
  },
  {
    href: "/journal",
    label: "Journal",
    description: "Read product updates and engineering notes.",
  },
  {
    href: "/press",
    label: "Press",
    description: "Find studio background and brand assets.",
  },
  {
    href: "/contact",
    label: "Contact",
    description: "Ask a question or get in touch with the studio.",
  },
];
const policies = [
  {
    href: "/privacy",
    label: "Privacy",
    description: "How the site handles personal information.",
  },
  { href: "/terms", label: "Terms", description: "Terms for using the site." },
  {
    href: "/cookies",
    label: "Cookies",
    description: "Browser storage and analytics preferences.",
  },
];
const reviewPages = [
  {
    href: "/pricing",
    label: "Pricing draft",
    description: "Review provisional service packages.",
  },
  {
    href: "/careers",
    label: "Careers",
    description: "Preview hiring and application layouts.",
  },
  {
    href: "/coming-soon",
    label: "Coming soon",
    description: "See the website holding page.",
  },
  {
    href: "/admin/sign-in",
    label: "Dashboard sign-in",
    description: "Open the private dashboard sign-in screen.",
  },
];
const home = {
  href: "/",
  label: "Home",
  description: "Return to the studio homepage.",
};
const suggested = [work[0], work[1], work[2], work[3]];
const triggerClass =
  "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-control px-2.5 text-small font-medium hover:bg-surface";

export function PrimaryLinks({
  side,
  products,
  articles,
  preview,
}: {
  side: "left" | "right";
  products: SearchEntry[];
  articles: SearchEntry[];
  preview: SearchEntry[];
}) {
  const pathname = usePathname();
  const links =
    side === "left" ? work.slice(0, 3) : [studio[1], studio[3], work[3]];
  const groups =
    side === "left"
      ? [
          { title: "Portfolio", entries: products },
          { title: "Studio", entries: [studio[0], studio[2], ...articles] },
        ]
      : [
          { title: "Policies", entries: policies },
          ...(preview.length
            ? [{ title: "Preview", entries: [...reviewPages, ...preview] }]
            : []),
        ];
  return (
    <nav
      aria-label={side === "left" ? "Work" : "Studio shortcuts"}
      className="relative grid grid-cols-3 items-center justify-items-center gap-x-1 sm:grid-cols-5 xl:flex"
    >
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={triggerClass + " aria-[current=page]:underline"}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
      {groups
        .filter(({ entries }) => entries.length)
        .map(({ title, entries }) => (
          <details
            key={title}
            name="header-nav"
            className="group xl:relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }}
          >
            <summary
              className={
                triggerClass +
                " cursor-pointer list-none [&::-webkit-details-marker]:hidden"
              }
            >
              {title}
              <span aria-hidden="true" className="group-open:rotate-180">
                ⌄
              </span>
            </summary>
            <ul
              className={
                "absolute inset-x-0 top-full z-20 max-h-72 overflow-auto rounded-panel border border-border bg-background p-2 shadow-overlay xl:w-56 " +
                (side === "left" ? "xl:right-auto" : "xl:left-auto")
              }
            >
              {entries.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className="flex min-h-11 items-center rounded-control px-2 text-small hover:bg-surface aria-[current=page]:underline"
                    onClick={(event) => {
                      const disclosure = event.currentTarget.closest("details");
                      if (disclosure) disclosure.open = false;
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
    </nav>
  );
}

function UtilityIcon({ name }: { name: "search" | "menu" | "close" }) {
  const paths = {
    search: "M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4 4",
    menu: "M4 7h16M4 12h16M4 17h10",
    close: "m6 6 12 12M18 6 6 18",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className="size-[18px]"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function EntryGrid({
  entries,
  close,
  compact = false,
}: {
  entries: SearchEntry[];
  close: () => void;
  compact?: boolean;
}) {
  const pathname = usePathname();
  return (
    <ul
      className={
        compact
          ? "grid gap-2 sm:grid-cols-2"
          : "grid gap-2 min-[375px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      }
    >
      {entries.map(({ href, label, description }) => (
        <li key={href} className="min-w-0">
          <Link
            href={href}
            onClick={close}
            aria-current={pathname === href ? "page" : undefined}
            className="group block h-full rounded-control border border-border bg-surface px-3 py-3 hover:border-control-border"
          >
            <span className="flex items-start justify-between gap-2 text-small font-semibold group-hover:underline">
              {label}
              <span aria-hidden="true" className="shrink-0 text-muted">
                ↗
              </span>
            </span>
            <span className="mt-1 block text-small text-muted">
              {description}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SiteDialog({
  dialog,
  title,
  wide,
  onClose,
  children,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  title: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const id = wide ? "site-menu-title" : "site-search-title";
  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      className={
        "fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-auto overscroll-contain rounded-panel border border-border bg-background p-0 text-foreground shadow-overlay backdrop:bg-black/60 " +
        (wide ? "max-w-6xl sm:max-h-[84dvh]" : "max-w-2xl")
      }
      onClose={onClose}
      onPointerDown={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          event.currentTarget.close();
      }}
    >
      <div>
        <div className="sticky top-0 z-10 flex items-center gap-3 bg-background px-4 py-4 sm:px-7">
          <StudioMark />
          <h2 id={id} className="min-w-0 flex-1 font-display text-h3">
            {title}
          </h2>
          <button
            type="button"
            aria-label={wide ? "Close menu" : "Close search"}
            className={triggerClass}
            onClick={() => dialog.current?.close()}
          >
            <UtilityIcon name="close" />
          </button>
        </div>
        <div className="grid gap-6 px-4 pb-4 sm:px-7 sm:pb-7">{children}</div>
      </div>
    </dialog>
  );
}

export function SiteTools({
  products,
  articles,
  preview,
}: {
  products: SearchEntry[];
  articles: SearchEntry[];
  preview: SearchEntry[];
}) {
  const search = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const groups = [
    { label: "Work", entries: [home, ...work] },
    { label: "Products", entries: products },
    { label: "Studio", entries: studio },
    { label: "Journal articles", entries: articles },
    { label: "Policies", entries: policies },
    {
      label: "Preview pages",
      entries: preview.length ? [...reviewPages, ...preview] : [],
    },
  ];
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = groups
    .flatMap(({ entries }) => entries)
    .filter(({ label, description }) =>
      terms.every((term) =>
        (label + " " + description).toLowerCase().includes(term),
      ),
    );

  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k" ||
        menu.current?.open
      )
        return;
      event.preventDefault();
      if (!search.current?.open) search.current?.showModal();
    }
    window.addEventListener("keydown", openSearch);
    return () => window.removeEventListener("keydown", openSearch);
  }, []);

  return (
    <>
      <button
        ref={searchButton}
        type="button"
        aria-label="Search site"
        aria-haspopup="dialog"
        className={triggerClass}
        onClick={() => search.current?.showModal()}
      >
        <UtilityIcon name="search" />
      </button>
      <button
        ref={menuButton}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        className={triggerClass}
        onClick={() => menu.current?.showModal()}
      >
        <UtilityIcon name="menu" />
      </button>

      <SiteDialog
        dialog={search}
        title="Search SOLVYN7"
        onClose={() => {
          setQuery("");
          searchButton.current?.focus();
        }}
      >
        <input
          autoFocus
          type="search"
          aria-label="Search pages and products"
          placeholder="Try Workup or web development"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-12 w-full rounded-control border border-control-border bg-surface px-3 text-body"
        />
        {terms.length ? (
          <div className="grid gap-3">
            <p role="status" className="text-small text-muted">
              {results.length
                ? results.length +
                  (results.length === 1 ? " result" : " results")
                : "No matches. Try a product or service name."}
            </p>
            <EntryGrid
              entries={results}
              compact
              close={() => search.current?.close()}
            />
          </div>
        ) : (
          <div className="grid gap-3">
            <div>
              <h3 className="font-semibold">Quick links</h3>
              <p className="text-small text-muted">
                Open a popular destination without typing a query.
              </p>
            </div>
            <EntryGrid
              entries={suggested}
              compact
              close={() => search.current?.close()}
            />
          </div>
        )}
      </SiteDialog>

      <SiteDialog
        dialog={menu}
        title="Explore SOLVYN7"
        wide
        onClose={() => menuButton.current?.focus()}
      >
        <ThemeSwitch />
        <nav aria-label="Site menu" className="grid gap-6">
          {groups
            .filter(({ entries }) => entries.length > 0)
            .map(({ label, entries }) => (
              <section key={label} className="grid gap-2">
                <h3 className="text-small font-semibold text-muted">{label}</h3>
                <EntryGrid
                  entries={entries}
                  close={() => menu.current?.close()}
                />
              </section>
            ))}
        </nav>
      </SiteDialog>
    </>
  );
}
