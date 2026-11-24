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
import { Wordmark } from "./wordmark";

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

// Anthropic pill style trigger
const triggerClass =
  "inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-subtle/80 px-3 py-1 text-xs font-medium text-foreground transition-all duration-feedback hover:bg-surface-hover hover:border-control-border focus-visible:outline-2 focus-visible:outline-focus";

const activeTriggerClass =
  "bg-surface border-control-border font-semibold shadow-xs";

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
      className="flex flex-wrap items-center justify-center gap-1.5 xl:justify-start"
    >
      {links.map(({ href, label }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`${triggerClass} ${isActive ? activeTriggerClass : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            {label}
          </Link>
        );
      })}
      {groups
        .filter(({ entries }) => entries.length)
        .map(({ title, entries }) => (
          <details
            key={title}
            name="header-nav"
            className="group relative"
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
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="size-3 text-muted transition-transform duration-feedback group-open:rotate-180"
              >
                <path
                  d="m4 6 4 4 4-4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>
            <ul
              className={
                "absolute top-[calc(100%+6px)] z-30 min-w-52 max-h-80 overflow-auto rounded-xl border border-border bg-background/98 p-1.5 shadow-overlay backdrop-blur-md " +
                (side === "left" ? "left-0" : "right-0")
              }
            >
              {entries.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    className="flex min-h-8.5 items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-surface transition-colors aria-[current=page]:bg-surface aria-[current=page]:font-semibold"
                    onClick={(event) => {
                      const disclosure = event.currentTarget.closest("details");
                      if (disclosure) disclosure.open = false;
                    }}
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-muted text-[10px]">
                      →
                    </span>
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
    // Anthropic signature 2-bar minimalist menu
    menu: "M3.5 8.5h17M3.5 15.5h17",
    close: "m6 6 12 12M18 6 6 18",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className="size-4"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function MenuCategory({
  title,
  entries,
  close,
}: {
  title: string;
  entries: SearchEntry[];
  close: () => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border/60 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className={
            "size-4 text-muted transition-transform duration-200 " +
            (open ? "rotate-180" : "")
          }
        >
          <path
            d="m4 6 4 4 4-4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <ul className="pb-4 pl-1 grid gap-1">
          {entries.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={close}
                aria-current={pathname === href ? "page" : undefined}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:text-foreground hover:bg-surface-subtle transition-colors aria-[current=page]:text-foreground aria-[current=page]:font-semibold"
              >
                <span>{label}</span>
                <span aria-hidden="true" className="text-xs">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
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
        "fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-auto overscroll-contain rounded-2xl border border-border bg-background p-0 text-foreground shadow-overlay backdrop:bg-black/50 backdrop:backdrop-blur-xs " +
        (wide ? "max-w-6xl sm:max-h-[90dvh]" : "max-w-4xl")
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
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-border/70 bg-background/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <Wordmark />
          <h2 id={id} className="sr-only">{title}</h2>
          <div className="min-w-0 flex-1" />
          <button
            type="button"
            aria-label={wide ? "Close menu" : "Close search"}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle hover:bg-surface-hover text-foreground transition-colors"
            onClick={() => dialog.current?.close()}
          >
            <UtilityIcon name="close" />
          </button>
        </div>
        <div className="grid gap-6 p-5 sm:p-8">{children}</div>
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

  const menuCategories = [
    { label: "Work", entries: [home, ...work] },
    { label: "Products", entries: products },
    { label: "Studio", entries: studio },
    { label: "Legal", entries: policies },
    ...(preview.length
      ? [{ label: "Preview", entries: [...reviewPages, ...preview] }]
      : []),
  ];

  const searchGroups = [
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
  const results = searchGroups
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
        className="inline-flex size-8.5 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle/80 hover:bg-surface-hover hover:border-control-border text-foreground transition-all duration-feedback focus-visible:outline-2 focus-visible:outline-focus"
        onClick={() => search.current?.showModal()}
      >
        <UtilityIcon name="search" />
      </button>
      <button
        ref={menuButton}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="inline-flex size-8.5 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle/80 hover:bg-surface-hover hover:border-control-border text-foreground transition-all duration-feedback focus-visible:outline-2 focus-visible:outline-focus"
        onClick={() => menu.current?.showModal()}
      >
        <UtilityIcon name="menu" />
      </button>

      {/* Search Dialog */}
      <SiteDialog
        dialog={search}
        title="Search SOLVYN7"
        onClose={() => {
          setQuery("");
          searchButton.current?.focus();
        }}
      >
        <div className="relative">
          <input
            autoFocus
            type="search"
            aria-label="Search pages and products"
            placeholder="Search products, services, notes..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-control-border bg-surface-subtle px-4 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
          />
        </div>
        {terms.length ? (
          <div className="grid gap-4">
            <p role="status" className="text-sm text-muted">
              {results.length
                ? results.length +
                  (results.length === 1 ? " result" : " results")
                : "No matches. Try a product or service name."}
            </p>
            <ul className="grid gap-1">
              {results.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => search.current?.close()}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-surface-subtle transition-colors"
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-sm text-muted">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="grid gap-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Quick links
            </h3>
            <ul className="grid gap-1">
              {suggested.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => search.current?.close()}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-muted hover:text-foreground hover:bg-surface-subtle transition-colors"
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-sm">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </SiteDialog>

      {/* Menu Dialog — Categorized with large headings and dropdowns */}
      <SiteDialog
        dialog={menu}
        title="Explore SOLVYN7"
        wide
        onClose={() => menuButton.current?.focus()}
      >
        <div className="flex items-center justify-between border-b border-border/70 pb-4">
          <span className="text-sm font-medium text-muted">Theme preference</span>
          <ThemeSwitch />
        </div>
        <nav aria-label="Site menu" className="grid gap-0">
          {menuCategories
            .filter(({ entries }) => entries.length > 0)
            .map(({ label, entries }) => (
              <MenuCategory
                key={label}
                title={label}
                entries={entries}
                close={() => menu.current?.close()}
              />
            ))}
        </nav>
      </SiteDialog>
    </>
  );
}
