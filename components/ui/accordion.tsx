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
    <div className="divide-y divide-border border-y border-border">
      {items.map(({ id, title, content, initiallyOpen }) => (
        <details key={id} name={name} open={initiallyOpen}>
          <summary className="min-h-11 cursor-pointer px-3 py-2 hover:bg-surface">
            {title}
          </summary>
          <div className="px-3 pt-1 pb-4">{content}</div>
        </details>
      ))}
    </div>
  );
}
