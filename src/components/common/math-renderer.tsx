import React from "react";
import katex from "katex";

interface MathRendererProps {
  text?: string | null;
  className?: string;
  inline?: boolean;
}

interface FormattedSegment {
  key: string;
  type: "text" | "inline-math" | "block-math";
  content: string;
  isBold?: boolean;
  isItalic?: boolean;
}

/**
 * Komponen MathRenderer untuk merender:
 * 1. KaTeX Math: Inline ($...$) dan Block ($$...$$)
 * 2. Markdown Emphasis: Bold (**teks**) dan Italic (*teks*)
 */
export const MathRenderer: React.FC<MathRendererProps> = ({
  text,
  className = "",
  inline = false,
}) => {
  if (!text) return null;

  // Jika tidak ada tanda '$' maupun '*', langsung render sebagai teks biasa
  if (!text.includes("$") && !text.includes("*")) {
    const Element = inline ? "span" : "div";
    return <Element className={className}>{text}</Element>;
  }

  // 1. Ekstrak formula KaTeX dan gantikan dengan token aman (tanpa karakter markdown)
  const mathMap = new Map<string, { type: "inline-math" | "block-math"; html: string }>();
  let mathCounter = 0;
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^\$\n])+?)\$/g;

  const textWithTokens = text.replace(mathRegex, (match, block, inlineExpr) => {
    const isBlock = Boolean(block);
    const mathContent = (isBlock ? block : inlineExpr).trim();
    const token = `\uFFF9MATH${mathCounter++}\uFFFA`;

    try {
      const renderedHtml = katex.renderToString(mathContent, {
        throwOnError: false,
        displayMode: isBlock,
      });
      mathMap.set(token, {
        type: isBlock ? "block-math" : "inline-math",
        html: renderedHtml,
      });
    } catch {
      mathMap.set(token, {
        type: "inline-math",
        html: match,
      });
    }

    return token;
  });

  // 2. Parse inline Markdown bold (**...**) dan italic (*...*)
  const mdRegex = /(\*\*[^*]+?\*\*|\*[^*]+?\*)/g;
  const segments: FormattedSegment[] = [];
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  let segCounter = 0;

  const pushSegmentsWithMath = (str: string, isBold = false, isItalic = false) => {
    if (!str) return;
    const mathTokenRegex = /\uFFF9MATH\d+\uFFFA/g;
    let tLast = 0;
    let tm: RegExpExecArray | null;

    while ((tm = mathTokenRegex.exec(str)) !== null) {
      if (tm.index > tLast) {
        segments.push({
          key: `seg-${segCounter++}`,
          type: "text",
          content: str.slice(tLast, tm.index),
          isBold,
          isItalic,
        });
      }

      const token = tm[0];
      const mathData = mathMap.get(token);
      if (mathData) {
        segments.push({
          key: `math-${segCounter++}`,
          type: mathData.type,
          content: mathData.html,
          isBold,
          isItalic,
        });
      }

      tLast = mathTokenRegex.lastIndex;
    }

    if (tLast < str.length) {
      segments.push({
        key: `seg-${segCounter++}`,
        type: "text",
        content: str.slice(tLast),
        isBold,
        isItalic,
      });
    }
  };

  while ((m = mdRegex.exec(textWithTokens)) !== null) {
    if (m.index > lastIndex) {
      pushSegmentsWithMath(textWithTokens.slice(lastIndex, m.index));
    }

    const raw = m[0];
    if (raw.startsWith("**") && raw.endsWith("**")) {
      pushSegmentsWithMath(raw.slice(2, -2), true, false);
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      pushSegmentsWithMath(raw.slice(1, -1), false, true);
    }

    lastIndex = mdRegex.lastIndex;
  }

  if (lastIndex < textWithTokens.length) {
    pushSegmentsWithMath(textWithTokens.slice(lastIndex));
  }

  const Element = inline ? "span" : "div";

  return (
    <Element className={className}>
      {segments.map((seg) => {
        let contentNode: React.ReactNode;

        if (seg.type === "text") {
          contentNode = seg.content;
        } else {
          contentNode = (
            <span
              className={seg.type === "block-math" ? "block my-2 text-center" : "inline mx-0.5 align-baseline"}
              dangerouslySetInnerHTML={{ __html: seg.content }}
            />
          );
        }

        if (seg.isBold && seg.isItalic) {
          return (
            <strong key={seg.key} className="font-bold text-inherit">
              <em className="italic text-inherit">{contentNode}</em>
            </strong>
          );
        }

        if (seg.isBold) {
          return (
            <strong key={seg.key} className="font-semibold text-inherit">
              {contentNode}
            </strong>
          );
        }

        if (seg.isItalic) {
          return (
            <em key={seg.key} className="italic text-inherit">
              {contentNode}
            </em>
          );
        }

        return <React.Fragment key={seg.key}>{contentNode}</React.Fragment>;
      })}
    </Element>
  );
};

export default MathRenderer;
