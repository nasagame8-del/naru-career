import type { PhrasingContent, Root } from "mdast";
import choices from "../../data/article-body-emphasis.json";

const bySlug: Readonly<Record<string, readonly string[] | undefined>> = choices;

export function articleBodyEmphasis(slug: string) {
  return Object.hasOwn(bySlug, slug) ? bySlug[slug] : undefined;
}

// Apply an editorial choice only when its original sentence still occurs once
// in a body paragraph. Ignore headings, quotes, lists, code, and existing markup.
export function remarkArticleBodyEmphasis(points?: readonly string[]) {
  return (tree: Root) => {
    if (!points) return;

    for (const [i, point] of points.entries()) {
      if (!point || i > 1) continue;
      let repeated = false;
      const hits: { children: PhrasingContent[]; index: number; text: string; offset: number }[] = [];

      for (const paragraph of tree.children) {
        if (paragraph.type !== "paragraph" || paragraph.children.some((child) => child.type === "html")) continue;
        for (const [index, node] of paragraph.children.entries()) {
          if (node.type !== "text") continue;
          const offset = node.value.indexOf(point);
          if (offset < 0) continue;
          // Skip when the exact sentence repeats inside the same paragraph.
          if (node.value.indexOf(point, offset + point.length) >= 0) {
            repeated = true;
            break;
          }
          hits.push({ children: paragraph.children, index, text: node.value, offset });
        }
      }

      if (repeated || hits.length !== 1) continue;
      const { children, index, text, offset } = hits[0];
      const wrapped: PhrasingContent = i === 0
        ? { type: "emphasis", data: { hName: "mark", hProperties: { className: ["article-body-highlight"] } }, children: [{ type: "text", value: point }] }
        : { type: "strong", data: { hProperties: { className: ["article-body-key"] } }, children: [{ type: "text", value: point }] };
      children.splice(index, 1,
        { type: "text", value: text.slice(0, offset) },
        wrapped,
        { type: "text", value: text.slice(offset + point.length) },
      );
    }
  };
}
