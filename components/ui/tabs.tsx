"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type Tab = {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
};

export function Tabs({
  label,
  items,
  defaultValue,
}: {
  label: string;
  items: Tab[];
  defaultValue?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const enabled = items.filter((item) => !item.disabled);
  const active = enabled.find((item) => item.id === value) ?? enabled[0];

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, current: string) {
    const index = enabled.findIndex((item) => item.id === current);
    const forward =
      getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const positions: Record<string, number | undefined> = {
      ArrowLeft: (index - forward + enabled.length) % enabled.length,
      ArrowRight: (index + forward + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    const position = positions[event.key];
    if (typeof position !== "number") return;

    event.preventDefault();
    const next = enabled[position];
    if (next) {
      setValue(next.id);
      buttons.current.get(next.id)?.focus();
    }
  }

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        className="flex flex-wrap gap-2 border-b border-border/80"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              if (node) buttons.current.set(item.id, node);
              else buttons.current.delete(item.id);
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active?.id === item.id}
            disabled={item.disabled}
            tabIndex={active?.id === item.id ? 0 : -1}
            className="min-h-10 border-b-2 border-transparent px-4 py-2 text-xs sm:text-sm font-medium text-muted transition-colors enabled:hover:text-foreground aria-selected:border-foreground aria-selected:text-foreground aria-selected:font-semibold disabled:opacity-40"
            onClick={() => setValue(item.id)}
            onKeyDown={(event) => handleKey(event, item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={active?.id !== item.id}
          tabIndex={0}
          className="py-5"
        >
          {item.content}
        </div>
      ))}
    </>
  );
}
