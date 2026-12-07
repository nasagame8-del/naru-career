const jobComparisonSlug = "like-work-but-want-to-leave-company";
const firstWeekSlug = "after-resignation-first-week";

// Keep the approved copy intact. Optional breaks separate meaningful phrases.
const jobPhrases = [
  "求人票から|分かったこと",
  "面接まで|未確認のこと",
  "A：|同職種・|通販の|問い合わせ|対応",
  "B：|同職種・|サービスの|顧客|サポート",
  "C：近い|別職種・|社内IT|ヘルプデスク",
  "日勤のみ、|電話と|メールで|顧客対応",
  "FAQ更新に|関われるか。|評価は|件数以外も|見るか",
  "問い合わせ|対応、|FAQ運用。|シフト制",
  "夜番の|有無と頻度。|新人も|FAQ改善を|担当するか",
  "社員からの|問い合わせ、|端末の設定",
  "端末設定と|問い合わせ|対応の割合。|夜間・休日の|当番が|あるか",
] as const;

const timelinePhrases = [
  "前職で続けたい|作業を3つ挙げ、|職種の候補を|2つ選ぶ",
  "候補ごとに|求人を3件ほど見て、|必須条件と|入社後に担当する|仕事を書き出す",
  "気になる職種を|1つ仮決めし、|応募候補を保存する。|判断に迷う点は|相談時の質問にする",
  "求人を3件保存し、|必須条件・歓迎条件・|仕事内容を見比べる",
  "自分が担当した仕事を、|応募先と重なる|経験から書く",
  "条件が合う求人を|1件選んで応募し、|応募日と|次に確認することを|記録する",
] as const;

function applyPhraseBreaks(html: string, phrases: readonly string[]): string {
  for (const phrase of phrases) {
    html = html.replace(phrase.replaceAll("|", ""), phrase.replaceAll("|", "<wbr>"));
  }
  return html;
}

export function renderTablesByPurpose(html: string, slug: string): string {
  if (slug !== jobComparisonSlug && slug !== firstWeekSlug) return html;
  let timelineId = 0;

  return html.replace(/<div class="table-scroll"><table>[\s\S]*?<\/table><\/div>/g, (block) => {
    if (slug === jobComparisonSlug && block.includes("<th>求人例</th>")) {
      const result = block.replace(
        '<div class="table-scroll"><table>',
        '<div class="table-scroll article-purpose-comparison" id="job-comparison"><table aria-label="3件の架空求人の比較">',
      );
      return applyPhraseBreaks(result, jobPhrases).replace(/<th>/g, '<th scope="col">')
        .replace(/(<tbody>[\s\S]*?)<\/tbody>/, (_whole, body: string) =>
          body.replace(/(<tr>\s*)<td>(.*?)<\/td>/g, '$1<th scope="row">$2</th>') + "</tbody>");
    }

    if (slug !== firstWeekSlug || !block.includes("<th>日程</th>") || !block.includes("<th>やること</th>")) return block;

    const rows = Array.from(block.matchAll(/<tr>\s*<td>([2-6]〜[3-7]日目)<\/td>\s*<td>([\s\S]*?)<\/td>\s*<\/tr>/g));
    if (rows.map((row) => row[1]).join(",") !== "2〜3日目,4〜5日目,6〜7日目") return block;
    timelineId++;
    const id = timelineId === 1 ? "first-week-undecided" : "first-week-decided";
    const label = timelineId === 1 ? "希望職種が未定の場合の日程" : "希望職種が決まっている場合の日程";
    return `<ol class="article-purpose-timeline" id="${id}" role="list" aria-label="${label}">${rows.map(([, date, task]) =>
      `<li><span class="article-timeline-date">${date}</span><span class="article-timeline-task">${applyPhraseBreaks(task, timelinePhrases)}</span></li>`).join("")}</ol>`;
  });
}
