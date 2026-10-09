import React from "react";
import katex from "katex";

interface MathRendererProps {
  text?: string | null;
  className?: string;
  inline?: boolean;
}

interface Segment {
  key: string;
  type: "text" | "inline-math" | "block-math";
  content: string;
}

/**
 * Komponen MathRenderer untuk merender ekspresi matematika KaTeX
 * Mendukung inline math ($...$) dan block math ($$...$$)
 */
export const MathRenderer: React.FC<MathRendererProps> = ({
  text,
  className = "",
  inline = false,
}) => {
  if (!text) return null;

  // Optimasi cepat: Jika tidak ada tanda '$', langsung render teks biasa
  if (!text.includes("$")) {
    return <span className={className}>{text}</span>;
  }

  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^\$\n])+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let counter = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        key: `txt-${counter++}`,
        type: "text",
        content: text.slice(lastIndex, match.index),
      });
    }

    const isBlock = Boolean(match[1]);
    const mathContent = isBlock ? match[1] : match[2];

    try {
      const renderedHtml = katex.renderToString(mathContent.trim(), {
        throwOnError: false,
        displayMode: isBlock,
      });

      segments.push({
        key: `math-${counter++}`,
        type: isBlock ? "block-math" : "inline-math",
        content: renderedHtml,
      });
    } catch {
      // Fallback jika terjadi error parsing KaTeX
      segments.push({
        key: `err-${counter++}`,
        type: "text",
        content: match[0],
      });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    segments.push({
      key: `txt-${counter++}`,
      type: "text",
      content: text.slice(lastIndex),
    });
  }

  const Element = inline ? "span" : "div";

  return (
    <Element className={className}>
      {segments.map((seg) => {
        if (seg.type === "text") {
          return <React.Fragment key={seg.key}>{seg.content}</React.Fragment>;
        }

        return (
          <span
            key={seg.key}
            className={seg.type === "block-math" ? "block my-2 text-center" : "inline mx-0.5 align-baseline"}
            dangerouslySetInnerHTML={{ __html: seg.content }}
          />
        );
      })}
    </Element>
  );
};

export default MathRenderer;
