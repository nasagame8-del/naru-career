import { describe, expect, it } from "vitest";
import { getArticleSearchDescription } from "./article-search-description";

describe("article search-description pilot", () => {
  it("changes the search description for exactly the parent article", () => {
    const excerpt = "既存の説明文";
    expect(getArticleSearchDescription("business-outsourcing-conversion-risk", excerpt)).toBe(
      "正社員から業務委託への変更を打診されたら、署名前に今の雇用契約はどうなるか、断った場合の扱いを会社に書面で確認。変更の違法性や、契約名では判断できない労働者性、確認メールの例を紹介します。"
    );
    for (const other of ["contractor-how-to-quit", "outsourcing-contract-termination-worker-status", "business-outsourcing-conversion-risk-extra", "constructor", ""]) {
      expect(getArticleSearchDescription(other, excerpt)).toBe(excerpt);
    }
  });
});
