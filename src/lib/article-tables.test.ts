import { describe, expect, it } from "vitest";
import { formatArticleTables } from "./article-tables";
import { getArticle } from "./articles";
import { getCareerConsultationOffset } from "./career-consultation";

describe("article tables", () => {
  it("stacks the user-reported text table without duplicating the values", async () => {
    const a = await getArticle("like-work-but-want-to-leave-company");
    expect(a.contentHtml).toContain('class="article-table--stack" role="table"');
    expect(a.contentHtml).toContain('scope="row" role="rowheader">A：');
    expect(a.contentHtml).toContain('aria-hidden="true">面接まで未確認のこと</span>');
    expect(a.contentHtml.match(/日勤のみ、電話とメールで顧客対応/g)).toHaveLength(1);
  });

  it("preserves numeric grid and does not modify custom tables", () => {
    const a = formatArticleTables('<table><thead><tr><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>3</td></tr></tbody></table>');
    expect(a).toContain('table-scroll--grid');
    expect(a).not.toContain('table-scroll--stack');
    const custom = '<table class="custom"><tr><td>X</td></tr></table>';
    expect(formatArticleTables(custom)).toBe(custom);
  });

  it.each(["like-work-but-want-to-leave-company", "after-resignation-first-week"])(
    "places the consultation on a heading boundary for %s", async (slug) => {
      const article = await getArticle(slug);
      const offset = getCareerConsultationOffset(slug, article.headings, article.contentHtml);
      expect(offset).toBeGreaterThan(0);
      expect(article.contentHtml.slice(offset)).toMatch(/^<h2 id=/);
    },
  );

  it("does not enable a consultation on an unapproved article", () => {
    expect(getCareerConsultationOffset("contractor-how-to-quit", [], "")).toBe(-1);
  });
});
