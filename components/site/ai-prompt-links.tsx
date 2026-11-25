const aiPlatforms = [
  { name: "ChatGPT", url: "https://chatgpt.com/" },
  { name: "Claude", url: "https://claude.ai/new" },
  { name: "Perplexity", url: "https://www.perplexity.ai/search" },
  { name: "AI Mode", url: "https://www.google.com/search?udm=50" },
  { name: "Grok", url: "https://grok.com/" },
];


export function AiPromptLinks({ label, heading, prompt, className }: {
  label: string;
  heading: string;
  prompt: string;
  className: string;
}) {
  return (
    <nav
      aria-label={label}
      className={className}
    >
      <h2 className="text-sm text-muted">{heading}</h2>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {aiPlatforms.map(({ name, url }) => {
          const destination = new URL(url);
          destination.searchParams.set("q", prompt);

          return (
            <li key={name}>
              <a
                href={destination.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent-orange"
              >
                {name}
                <span aria-hidden="true" className="text-xs">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
