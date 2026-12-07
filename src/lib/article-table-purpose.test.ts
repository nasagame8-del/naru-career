import { describe, expect, it } from "vitest";
import { getArticle } from "./articles";

describe("article table designs", () => {
  it("retains the original job comparison and adds breaks at phrase boundaries", async () => {
    const article = await getArticle("like-work-but-want-to-leave-company");
    const html = article?.contentHtml ?? "";
    expect(html).toContain('class="table-scroll"');
    expect(html).toContain('id="job-comparison"');
    expect(html).toContain('<th scope="col">求人票から<wbr>分かったこと</th>');
    expect(html).toContain('<th scope="row">A：<wbr>同職種・<wbr>通販の<wbr>問い合わせ<wbr>対応</th>');
    expect(html.replaceAll("<wbr>", "")).toContain("FAQ更新に関われるか。評価は件数以外も見るか");
    expect(html.replaceAll("<wbr>", "")).toContain("端末設定と問い合わせ対応の割合。夜間・休日の当番があるか");
  });

  it("shows both original three-step schedules, with their tasks intact", async () => {
    const article = await getArticle("after-resignation-first-week");
    const html = article?.contentHtml ?? "";
    for (const id of ["first-week-undecided", "first-week-decided"]) {
      const timeline = html.match(new RegExp(`<ol[^>]+id="${id}"[^>]*>([\\s\\S]+?)</ol>`))?.[1] ?? "";
      expect(timeline.match(/article-timeline-date">[^<]+/g)?.map((date) => date.split('">')[1])).toEqual([
        "2〜3日目", "4〜5日目", "6〜7日目",
      ]);
      expect(timeline).toContain("<wbr>");
    }
    expect(html.replaceAll("<wbr>", "")).toContain("条件が合う求人を1件選んで応募し、応募日と次に確認することを記録する");
  });

  it("keeps tables on unrelated articles unchanged", async () => {
    const article = await getArticle("employee-contractor-pay-comparison");
    expect(article?.contentHtml).not.toContain("article-purpose-");
  });
});
