import Link from "next/link";
import type { ReactNode } from "react";
import { SignOut } from "@/components/admin/auth-form";
import { requireActor } from "@/lib/admin/auth";
import { modules } from "@/lib/admin/modules";
import { can } from "@/lib/admin/permissions";

const additional = [
  { href: "/admin/users", label: "Admin users", permission: "users" },
  { href: "/admin/settings", label: "Settings", permission: "settings" },
  { href: "/admin/analytics", label: "Analytics", permission: "analytics" },
] as const;

export default async function ProtectedDashboard({
  children,
}: {
  children: ReactNode;
}) {
  const actor = await requireActor();
  const links = [
    ...Object.entries(modules)
      .filter(([, module]) => can(actor.role, module.read))
      .map(([key, module]) => ({ href: `/admin/${key}`, label: module.title })),
    ...additional.filter(({ permission }) => can(actor.role, permission)),
  ];
  return (
    <>
      <a
        href="#admin-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to dashboard content
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-gutter py-4">
          <Link href="/admin" className="font-semibold">
            SOLVYN7 Dashboard
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-small">
              {actor.name} · {actor.role}
            </span>
            <SignOut />
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-gutter py-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav
          aria-label="Dashboard"
          className="self-start rounded-panel border border-border bg-surface p-3"
        >
          <ul className="grid grid-cols-2 gap-1 lg:grid-cols-1">
            <li>
              <Link
                href="/admin"
                className="flex min-h-11 items-center px-2 text-small hover:underline"
              >
                Overview
              </Link>
            </li>
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex min-h-11 items-center px-2 text-small hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main id="admin-content" tabIndex={-1} className="min-w-0">
          {children}
        </main>
      </div>
    </>
  );
}
