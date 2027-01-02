import { describe, expect, it } from "vitest";
import { getArticle, getArticleMeta } from "../articles";
import { getArticleSearchDescription } from "./article-search-description";

describe("article search-description pilot", () => {
  it("uses a nonempty optional string and falls back for missing or invalid values", () => {
    expect(getArticleSearchDescription("  検索用のみ  ", "既存")).toBe("検索用のみ");
    for (const value of [undefined, null, "", "  ", 1, {}]) {
      expect(getArticleSearchDescription(value, "既存")).toBe("既存");
    }
  });

  it("loads the parent article override without changing its article excerpt", async () => {
    const slug = "business-outsourcing-conversion-risk";
    const article = await getArticle(slug);
    expect(article.searchDescription).toBe(
      "正社員から業務委託への変更を打診されたら、署名前に今の雇用契約はどうなるか、断った場合の扱いを会社に書面で確認。変更の違法性や、契約名では判断できない労働者性、確認メールの例を紹介します。"
    );
    expect(article.excerpt).toBe("正社員から業務委託への変更を会社に打診されたら、断れるのか、拒否すると解雇されるのか。雇用契約の扱いと署名前の確認点を整理します。");
    expect(getArticleMeta(slug).excerpt).toBe(article.excerpt);
  });

  it("does not change the search description of an existing nonpilot article", async () => {
    const article = await getArticle("contractor-how-to-quit");
    expect(article.searchDescription).toBe(article.excerpt);
  });
});
