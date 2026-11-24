import type { ReactNode } from "react";

type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  initiallyOpen?: boolean;
};

export function Accordion({
  items,
  name,
}: {
  items: AccordionItem[];
  name?: string;
}) {
  return (
    <div className="divide-y divide-border/80 border-y border-border/80">
      {items.map(({ id, title, content, initiallyOpen }) => (
        <details key={id} name={name} open={initiallyOpen} className="group">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between px-3 py-3 font-sans text-sm sm:text-base font-semibold text-foreground hover:bg-surface-subtle transition-colors list-none [&::-webkit-details-marker]:hidden">
            <span>{title}</span>
            <span
              aria-hidden="true"
              className="ml-4 shrink-0 text-muted transition-transform duration-feedback group-open:rotate-180"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
                <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </summary>
          <div className="px-3 pt-1 pb-5 text-muted leading-relaxed">
            {content}
          </div>
        </details>
      ))}
    </div>
  );
}
