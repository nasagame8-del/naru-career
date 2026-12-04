import { describe, expect, it, vi } from "vitest";
import * as emphasis from "./article-body-emphasis";
import { getAllSlugs, getArticle, htmlToPlainText, renderArticleMarkdown } from "./articles";

describe("article body emphasis", () => {
  it("wraps exact existing sentences without changing the visible text", async () => {
    const first = "対象かどうかを確認します。";
    const second = "次に、記録を整理します。";
    const raw = "はじめに。" + first + "条件を満たさない場合は別です。\n\n" + second;
    const html = await renderArticleMarkdown(raw, [first, second]);
    expect(html).toContain('<mark class="article-body-highlight">' + first + "</mark>");
    expect(html).toContain('<strong class="article-body-key">' + second + "</strong>");
    expect(htmlToPlainText(html)).toEqual(htmlToPlainText(await renderArticleMarkdown(raw)));
  });

  it("does not emphasize headings, quotes, links, already decorated text, or repeated sentences", async () => {
    const phrase = "採用先の条件を確認します。";
    const raw = "## " + phrase + "\n\n> " + phrase + "\n\n[" + phrase + "](https://example.com)\n\n" + phrase + phrase;
    expect(await renderArticleMarkdown(raw, [phrase, "本文にない文。"])).toEqual(await renderArticleMarkdown(raw));
  });

  it("renders a curated mark and strong within every covered article body", async () => {
    const slugs = getAllSlugs().filter((slug) => emphasis.articleBodyEmphasis(slug));
    expect(slugs.length).toBeGreaterThan(0);
    const errors: string[] = [];
    for (const slug of slugs) {
      const points = emphasis.articleBodyEmphasis(slug)!;
      const { contentHtml } = await getArticle(slug);
      const mark = contentHtml.match(/<mark class="article-body-highlight">([\s\S]*?)<\/mark>/);
      const strong = contentHtml.match(/<strong class="article-body-key">([\s\S]*?)<\/strong>/);
      if (!mark || htmlToPlainText(mark[1]) !== points[0]) errors.push(slug + ":mark");
      if (!strong || htmlToPlainText(strong[1]) !== points[1]) errors.push(slug + ":strong");
      const original = vi.spyOn(emphasis, "articleBodyEmphasis").mockReturnValue(undefined);
      try {
        const prior = await getArticle(slug);
        const unwrapped = contentHtml.replace(/<(mark|strong) class="article-body-(?:highlight|key)">([\s\S]*?)<\/\1>/g, "$2");
        if (unwrapped !== prior.contentHtml) errors.push(slug + ":content changed");
      } finally {
        original.mockRestore();
      }
    }
    expect(errors).toEqual([]);
  });
});
