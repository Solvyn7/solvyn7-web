import Markdown from "react-markdown";

export function ArticleBody({ text }: { text: string }) {
  return (
    <div className="grid gap-4 break-words [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:text-h3 [&_h3]:text-h4 [&_li]:ml-5 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_ul]:list-disc">
      <Markdown skipHtml disallowedElements={["img"]} components={{ h1: "h2" }}>
        {text}
      </Markdown>
    </div>
  );
}
