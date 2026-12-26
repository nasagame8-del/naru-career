import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays,
  baselineWindow,
  checkpointWindow,
  summarizeRows,
  resolveAnchorDate,
  parseComparisonPlan, compareObservedChanges, formatComparisonForSlack, measureRun,
} from "./measure-seo-experiments.mjs";

test("SEO experiment windows use comparable trailing seven-day periods", () => {
  assert.deepEqual(baselineWindow("2026-10-01"), {
    startDate: "2026-09-24",
    endDate: "2026-09-30",
  });
  assert.deepEqual(checkpointWindow("2026-10-01", 7), {
    startDate: "2026-10-02",
    endDate: "2026-10-08",
  });
  assert.deepEqual(checkpointWindow("2026-10-01", 14), {
    startDate: "2026-10-09",
    endDate: "2026-10-15",
  });
  assert.equal(addDays("2026-10-01", 28), "2026-10-29");
});

test("summarizeRows uses impression-weighted average position", () => {
  const summary = summarizeRows([
    { clicks: 1, impressions: 10, position: 5 },
    { clicks: 0, impressions: 30, position: 15 },
  ]);
  assert.equal(summary.clicks, 1);
  assert.equal(summary.impressions, 40);
  assert.equal(summary.ctr, 0.025);
  assert.equal(summary.position, 12.5);
});

test("SEO experiment uses the immutable intervention date despite later article edits", async () => {
  const run = {
    id: "quickwin-2026-10-02-business-outsourcing-conversion-risk",
    measurementPlan: { anchor: "article_dateModified", anchorDate: "2026-10-02" },
    actionDecision: { decisions: [{ targetType: "article", target: "business-outsourcing-conversion-risk", action: "REWRITE" }] },
  };
  assert.deepEqual(await resolveAnchorDate(run), {
    date: "2026-10-02",
    source: "measurement_plan_fixed",
  });
  assert.deepEqual(baselineWindow("2026-10-02"), {
    startDate: "2026-09-25",
    endDate: "2026-10-01",
  });
  assert.deepEqual(checkpointWindow("2026-10-02", 7), {
    startDate: "2026-10-03",
    endDate: "2026-10-09",
  });
});

test("SEO experiment refuses invalid configured dates instead of silently shifting the baseline", async () => {
  await assert.rejects(
    resolveAnchorDate({ id: "bad-date", measurementPlan: { anchorDate: "2026-02-30" } }),
    /Invalid measurementPlan anchor/
  );
});

const page = (slug) => "https://naru-career.com/articles/" + slug;
const fixture = () => ({
  id: "future-test",
  selectedTopic: { queries: [{ query: "target" }], relatedPages: [page("target")] },
  measurementPlan: {
    anchorDate: "2026-10-01",
    comparisonPlan: {
      registeredDate: "2026-09-30", unchangedThrough: "2026-10-29",
      pairs: [{ query: "control", pages: [page("control")] }],
    },
  },
});
const today = "2026-11-10";

test("control plan requires immutable prior PT date, canonical URLs, disjoint query and page, and unchanged attestation not in future", () => {
  const plan = fixture();
  assert.equal(parseComparisonPlan(plan, "2026-10-01", today).status, "preregistered");
  assert.equal(parseComparisonPlan({ ...plan, measurementPlan: { anchorDate: "2026-10-01" } }, "2026-10-01", today).status, "no_controls");
  for (const modify of [
    (x) => { x.measurementPlan.comparisonPlan.registeredDate = "2026-10-01"; },
    (x) => { x.measurementPlan.comparisonPlan.pairs[0].pages = [page("target")]; },
    (x) => { x.measurementPlan.comparisonPlan.pairs[0].query = "ＴＡＲＧＥＴ"; },
    (x) => { x.measurementPlan.comparisonPlan.pairs[0].pages = ["https://other.example/articles/a"]; },
    (x) => { x.measurementPlan.comparisonPlan.pairs[0].pages = [page("control") + "?x=1"]; },
    (x) => { x.measurementPlan.comparisonPlan.pairs.push({ query: "control", pages: [page("extra")] }); },
    (x) => { x.selectedTopic.relatedPages = []; },
    (x) => { x.measurementPlan.comparisonPlan.unchangedThrough = "2027-01-01"; },
    (x) => { delete x.measurementPlan.anchorDate; },
  ]) {
    const invalid = fixture();
    modify(invalid);
    assert.equal(parseComparisonPlan(invalid, "2026-10-01", today).status, "invalid_control_plan");
  }
});

test("difference between relative growth and CTR change is descriptive and excludes raw control cells", () => {
  const result = compareObservedChanges(
    { impressions: 100, clicks: 10 }, { impressions: 150, clicks: 20 },
    { impressions: 200, clicks: 20 }, { impressions: 210, clicks: 21 },
  );
  assert.equal(result.status, "descriptive_comparison");
  assert.deepEqual(result.impressionsGrowthDifference, { differencePp: 45, direction: "positive" });
  assert.deepEqual(result.clicksGrowthDifference, { differencePp: 95, direction: "positive" });
  assert.deepEqual(result.ctrDifference, { differencePp: 3.3, direction: "positive" });
  assert.equal(result.interpretation, "directional_only_not_causal_or_significant");
  assert.ok(!JSON.stringify(result).includes('"impressions"'));
  assert.ok(!JSON.stringify(result).includes('"clicks"'));
  assert.match(formatComparisonForSlack(result), /\+45\.0pp/);
  assert.match(formatComparisonForSlack(result), /因果\/有意性未判定/);
});

test("zero/sparse click baselines never yield percent growth claims; insufficient impressions suppress all comparisons", () => {
  const before = { impressions: 100, clicks: 0 };
  const after = { impressions: 150, clicks: 5 };
  const controlBefore = { impressions: 100, clicks: 5 };
  const controlAfter = { impressions: 110, clicks: 6 };
  const result = compareObservedChanges(before, after, controlBefore, controlAfter);
  assert.equal(result.status, "partial_descriptive_comparison");
  assert.equal(result.clicksGrowthDifference, null);
  assert.equal(result.ctrDifference, null);
  assert.equal(result.impressionsGrowthDifference.differencePp, 40);
  assert.match(formatComparisonForSlack(result), /クリック増減率 母数不足/);
  assert.equal(compareObservedChanges({ impressions: 0, clicks: 0 }, after, controlBefore, controlAfter).status, "insufficient_evidence");
  assert.equal(compareObservedChanges(null, after, controlBefore, controlAfter).status, "insufficient_evidence");
});

function mockGsc(calls, missing = false) {
  return async (_auth, _site, body) => {
    calls.push(body);
    assert.equal(body.dataState, "final");
    assert.deepEqual(body.dimensions, ["query", "page"]);
    const query = body.dimensionFilterGroups[0].filters[0].expression;
    const isBaseline = body.endDate === "2026-09-30";
    if (missing && query === "control" && !isBaseline) return {};
    const imp = query === "target" ? (isBaseline ? 100 : 150) : (isBaseline ? 200 : 210);
    const clicks = query === "target" ? (isBaseline ? 10 : 20) : (isBaseline ? 20 : 21);
    return { rows: [
      { keys: [query, page(query)], impressions: imp, clicks, position: 8 },
      { keys: [query, page("unregistered")], impressions: 999, clicks: 999, position: 1 },
    ] };
  };
}

test("opt-in measurement queries only predeclared exact controls and finalized 7-day windows", async () => {
  const calls = [];
  const run = fixture();
  // Attest only the first checkpoint and leave later windows unconfirmed.
  run.measurementPlan.comparisonPlan.unchangedThrough = "2026-10-08";
  const result = await measureRun({}, "sc-domain:naru-career.com", run, {
    queryFn: mockGsc(calls), today, settledCutoff: "2026-10-29",
  });
  assert.equal(result.baseline.byQuery.target.clicks, 10);
  assert.equal(result.checkpoints[0].byQuery.target.clicks, 20);
  assert.equal(result.checkpoints[0].comparison.clicksGrowthDifference.differencePp, 95);
  assert.equal(result.checkpoints[1].comparison.status, "unchanged_not_verified");
  assert.equal(result.checkpoints[2].comparison.status, "unchanged_not_verified");
  const controlCalls = calls.filter((x) => x.dimensionFilterGroups[0].filters[0].expression === "control");
  assert.deepEqual(controlCalls.map((x) => [x.startDate, x.endDate]), [["2026-09-24","2026-09-30"],["2026-10-02","2026-10-08"]]);
  const serialized = JSON.stringify(result);
  assert.ok(!serialized.includes("comparisonObserved"));
  assert.ok(!serialized.includes('"controlBefore"'));
  assert.ok(!serialized.includes('"controlAfter"'));
});

test("legacy plans make no extra control queries; unavailable control rows preserve measured treatment result", async () => {
  const legacy = fixture();
  delete legacy.measurementPlan.comparisonPlan;
  const calls = [];
  const opts = { queryFn: mockGsc(calls), today, settledCutoff: "2026-10-08" };
  const result = await measureRun({}, "sc-domain:naru-career.com", legacy, opts);
  assert.equal(result.checkpoints[0].comparison.status, "no_controls");
  assert.equal(result.checkpoints[1].status, "pending");
  assert.equal(calls.length, 2);
  const missing = await measureRun({}, "sc-domain:naru-career.com", fixture(), { ...opts, queryFn: mockGsc([], true) });
  assert.equal(missing.checkpoints[0].status, "measured");
  assert.equal(missing.checkpoints[0].comparison.status, "comparison_unavailable");
  assert.equal(missing.checkpoints[0].byQuery.target.clicks, 20);
});
