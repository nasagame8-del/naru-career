// Private daily Slack reporting only. These are bands of returned page×query
// row-average positions, not the positions of each individual impression.
const labels = ["1-3", "4-10", "11-20", "21+"];

function empty() {
  return { rows: 0, impressions: 0, clicks: 0 };
}

function add(target, row) {
  target.rows += 1;
  target.impressions += row.impressions;
  target.clicks += row.clicks;
}

function sum(...bands) {
  return bands.reduce((acc, row) => ({
    rows: acc.rows + row.rows,
    impressions: acc.impressions + row.impressions,
    clicks: acc.clicks + row.clicks,
  }), empty());
}

export function summarizePageQueryBands(period) {
  const input = period?.pageQueries;
  if (!Array.isArray(input)) return null;
  const bands = Object.fromEntries(labels.map(label => [label, empty()]));
  let excluded = 0;
  const seen = new Set();
  const unknown = empty();
  for (const row of input) {
    const keys = row?.keys;
    if (!Array.isArray(keys) || keys.length !== 2 || !keys.every(k => typeof k === "string" && k.length > 0)
      || !Number.isFinite(row.impressions) || row.impressions < 0
      || !Number.isFinite(row.clicks) || row.clicks < 0) {
      excluded += 1;
      continue;
    }
    const key = JSON.stringify(keys);
    if (seen.has(key)) { excluded += 1; continue; }
    seen.add(key);
    const pos = row.position;
    if (!Number.isFinite(pos) || pos < 1) { add(unknown, row); continue; }
    const label = pos <= 3 ? "1-3" : pos <= 10 ? "4-10" : pos <= 20 ? "11-20" : "21+";
    add(bands[label], row);
  }
  const top20 = sum(bands["1-3"], bands["4-10"], bands["11-20"]);
  const total = sum(top20, bands["21+"], unknown);
  return { bands, top20, beyond20: bands["21+"], unknown, total, excluded,
    returnedRows: input.length, maybeTruncated: input.length >= 25000 };
}

function fmt(row) {
  if (!row) return "未取得";
  const ctr = row.impressions > 0 ? (100 * row.clicks / row.impressions).toFixed(2) + "%" : "—";
  return `${row.rows}行 / 表示 ${row.impressions} / click ${row.clicks} / CTR ${ctr}`;
}

export function pageQueryBandDigest(currentPeriod, previousPeriod) {
  const current = summarizePageQueryBands(currentPeriod);
  const previous = summarizePageQueryBands(previousPeriod);
  const lines = ["", "可視page×query順位帯（Web、各行の平均順位、今期 vs 前期）:"];
  if (!current || !previous) lines.push("片方または両方のpage×query行が未取得。未取得を0として扱わない。");
  lines.push(
    `- Top20内: ${fmt(current?.top20)} | 前期 ${fmt(previous?.top20)}`,
    `- 21位以下: ${fmt(current?.beyond20)} | 前期 ${fmt(previous?.beyond20)}`,
    ...labels.slice(0, 3).map(label => `- ${label}位: ${fmt(current?.bands[label])} | 前期 ${fmt(previous?.bands[label])}`),
    `- 順位不明: ${fmt(current?.unknown)} | 前期 ${fmt(previous?.unknown)}`,
    `- 可視行合計: ${fmt(current?.total)} | 前期 ${fmt(previous?.total)}`,
    `- 除外行（無効・重複）: 今期 ${current?.excluded ?? "未取得"} / 前期 ${previous?.excluded ?? "未取得"}`
  );
  if (current?.maybeTruncated || previous?.maybeTruncated) lines.push("返却上限25,000行に達した期間あり。全量でない可能性。");
  lines.push("注: 1〜3/4〜10/11〜20/21+は行平均順位の境界（3・10・20）。個々の表示順位ではない。page×queryは匿名化・返却制限と集計粒度が異なるためサイト総計と一致しない（サイト総計への加算不可）。");
  return lines;
}
