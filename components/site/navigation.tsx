"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const links = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "inline-flex min-h-11 items-center rounded-control px-2 text-small hover:underline aria-[current=page]:underline aria-[current=location]:underline";

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return links.map(({ href, label }) => (
    <li key={href}>
      <Link
        href={href}
        className={linkClass}
        aria-current={
          pathname === href
            ? "page"
            : pathname.startsWith(href + "/")
              ? "location"
              : undefined
        }
        onClick={onNavigate}
      >
        {label}
      </Link>
    </li>
  ));
}

export function StartProjectLink() {
  return (
    <Link
      href="/start"
      className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 text-small text-on-primary hover:underline"
    >
      Start a project
    </Link>
  );
}

export function DesktopNavigation() {
  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-2">
        <NavigationLinks />
      </ul>
    </nav>
  );
}

export function MobileNavigation() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function close() {
    if (disclosure.current) disclosure.current.open = false;
  }

  return (
    <details
      ref={disclosure}
      className="group lg:hidden"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !disclosure.current?.open) return;
        event.preventDefault();
        close();
        trigger.current?.focus();
      }}
    >
      <summary
        ref={trigger}
        className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-control border border-control-border px-3 text-small hover:bg-surface [&::-webkit-details-marker]:hidden"
      >
        Menu
        <span aria-hidden="true" className="group-open:rotate-180">
          ▾
        </span>
      </summary>
      <nav
        aria-label="Primary"
        className="absolute inset-x-0 top-full z-10 border-y border-border bg-background px-gutter pb-4 text-foreground shadow-overlay"
      >
        <ul className="grid py-2">
          <NavigationLinks onNavigate={close} />
        </ul>
        <Link
          href="/start"
          onClick={close}
          className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 text-small text-on-primary hover:underline"
        >
          Start a project
        </Link>
      </nav>
    </details>
  );
}
