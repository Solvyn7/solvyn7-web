import Markdown from "react-markdown";

export function ArticleBody({ text }: { text: string }) {
  return (
    <div className="grid gap-5 break-words text-sm sm:text-base leading-relaxed text-muted [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-border [&_a:hover]:text-accent-orange [&_a:hover]:decoration-accent-orange [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-foreground/90 [&_h2]:font-serif [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-normal [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-6 [&_h3]:font-sans [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-foreground [&_h3]:mt-4 [&_li]:ml-5 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface-subtle [&_pre]:p-4 [&_ul]:list-disc">
      <Markdown skipHtml disallowedElements={["img"]} components={{ h1: "h2" }}>
        {text}
      </Markdown>
    </div>
  );
}
