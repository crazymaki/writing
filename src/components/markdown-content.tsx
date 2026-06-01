import type { ReactNode } from "react";

type MarkdownContentProps = {
  markdown: string;
};

type MarkdownBlock =
  | {
      type: "heading";
      level: 2 | 3;
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    };

export function MarkdownContent({ markdown }: MarkdownContentProps) {
  const blocks = parseMarkdownBlocks(markdown);

  return (
    <div className="mt-10 space-y-8">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const className =
            block.level === 2
              ? "text-2xl font-bold tracking-tight text-stone-950"
              : "text-xl font-bold tracking-tight text-stone-950";

          if (block.level === 2) {
            return (
              <h2 className={className} key={`${block.text}-${index}`}>
                {block.text}
              </h2>
            );
          }

          return (
            <h3 className={className} key={`${block.text}-${index}`}>
              {block.text}
            </h3>
          );
        }

        if (block.type === "list") {
          return (
            <ul
              className="list-disc space-y-2 pl-6 text-base leading-8 text-stone-700"
              key={`list-${index}`}
            >
              {block.items.map((item) => (
                <li key={item}>{renderInlineMarkdown(item)}</li>
              ))}
            </ul>
          );
        }

        return (
          <p
            className="text-base leading-8 text-stone-700"
            key={`${block.text}-${index}`}
          >
            {renderInlineMarkdown(block.text)}
          </p>
        );
      })}
    </div>
  );
}

function parseMarkdownBlocks(markdown: string) {
  const blocks: MarkdownBlock[] = [];
  const lines = markdown.split("\n");
  let paragraph: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({
        type: "paragraph",
        text: paragraph.join(" "),
      });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({
        type: "list",
        items: listItems,
      });
      listItems = [];
    }
  };

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (trimmedLine.length === 0) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = trimmedLine.match(/^(#{2,3})\s+(.+)$/);

    if (headingMatch) {
      flushParagraph();
      flushList();
      blocks.push({
        type: "heading",
        level: headingMatch[1].length as 2 | 3,
        text: headingMatch[2],
      });
      continue;
    }

    const listMatch = trimmedLine.match(/^[-*]\s+(.+)$/);

    if (listMatch) {
      flushParagraph();
      listItems.push(listMatch[1]);
      continue;
    }

    flushList();
    paragraph.push(trimmedLine);
  }

  flushParagraph();
  flushList();

  return blocks;
}

function renderInlineMarkdown(text: string) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      nodes.push(text.slice(cursor, match.index));
    }

    const token = match[0];

    if (token.startsWith("**")) {
      nodes.push(
        <strong className="font-semibold text-stone-950" key={`${token}-${match.index}`}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

      if (linkMatch) {
        nodes.push(
          <a
            className="font-medium text-emerald-800 underline hover:text-emerald-950"
            href={linkMatch[2]}
            key={`${token}-${match.index}`}
          >
            {linkMatch[1]}
          </a>,
        );
      }
    }

    cursor = match.index + token.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}
