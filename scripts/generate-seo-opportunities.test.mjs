import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregatePageQueryRows,
  buildSeoOpportunities,
  buildSeoOpportunityReport,
  weeklyCannibalSignal,
  slugFromPage,
} from "./generate-seo-opportunities.mjs";

test("slugFromPage normalizes absolute/relative URLs, query strings and fragments", () => {
  assert.equal(slugFromPage("https://naru-career.com/articles/foo-bar"), "foo-bar");
  assert.equal(slugFromPage("/articles/foo-bar/"), "foo-bar");
  assert.equal(slugFromPage("/articles/foo-bar#section-0"), "foo-bar");
  assert.equal(slugFromPage("https://naru-career.com/articles/foo-bar/?ref=x#section-1"), "foo-bar");
  assert.equal(slugFromPage("/category/foo"), null);
});

test("aggregatePageQueryRows collapses URL variants and recomputes weighted metrics", () => {
  const known = new Set(["alpha"]);
  const rows = [
    { keys: ["/articles/alpha#section-0", "query"], clicks: 1, impressions: 100, ctr: 0.01, position: 4 },
    { keys: ["https://naru-career.com/articles/alpha/?x=1", "query",], clicks: 2, impressions: 50, ctr: 0.04, position: 10 },
  ];
  const result = aggregatePageQueryRows(rows, known);
  assert.equal(result.length, 1);
  assert.equal(result[0].clicks, 3);
  assert.equal(result[0].impressions, 150);
  assert.equal(result[0].ctr, 0.02);
  assert.equal(result[0].position, 6);
});

test("buildSeoOpportunities classifies unique slug × query rows without exposing metrics", () => {
  const known = new Set(["alpha", "beta", "gamma"]);
  const rows = [
    { keys: ["/articles/alpha#section-0", "第二新卒 it"], clicks: 1, impressions: 60, ctr: 0.01, position: 14 },
    { keys: ["/articles/alpha#section-1", "第二新卒 it"], clicks: 0, impressions: 40, ctr: 0, position: 14 },
    { keys: ["https://naru-career.com/articles/beta", "面接 対策"], clicks: 1, impressions: 80, ctr: 0.0125, position: 5 },
    { keys: ["/articles/alpha", "共通クエリ"], clicks: 0, impressions: 40, ctr: 0, position: 18 },
    { keys: ["/articles/gamma", "共通クエリ"], clicks: 1, impressions: 30, ctr: 0.033, position: 9 },
    { keys: ["/articles/unknown", "除外"], clicks: 0, impressions: 99, ctr: 0, position: 12 },
  ];

  const result = buildSeoOpportunities(rows, known);
  assert.equal(result.strikingDistance.filter((x) => x.slug === "alpha" && x.query === "第二新卒 it").length, 1);
  assert.ok(result.lowCtr.some((x) => x.slug === "beta"));
  assert.deepEqual(result.cannibalization[0].slugs, ["alpha", "gamma"]);
  assert.ok(result.prioritySlugs.includes("alpha"));

  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes('"impressions"'), false);
  assert.equal(serialized.includes('"clicks"'), false);
  assert.equal(serialized.includes('"ctr"'), false);
  assert.equal(serialized.includes('"position"'), false);
});

const mk = (slug, query, impressions, clicks, position, segment) => ({
  keys: ["/articles/" + slug, query, ...(segment === undefined ? [] : [segment])],
  impressions, clicks, position,
});

function evidenceFixture() {
  const known = new Set(["target", "peer-a", "peer-b", "peer-c", "peer-d", "other"]);
  const rows = [mk("target", "target query", 100, 1, 7)];
  const deviceRows = [mk("target", "target query", 50, 1, 7, "MOBILE"), mk("target", "target query", 50, 0, 7, "DESKTOP")];
  for (const slug of ["peer-a", "peer-b", "peer-c", "peer-d"]) {
    for (let i = 0; i < 2; i++) {
      const query = slug + " distinct " + i;
      rows.push(mk(slug, query, 60, 6, 7));
      deviceRows.push(mk(slug, query, 30, 3, 7, "MOBILE"), mk(slug, query, 30, 3, 7, "DESKTOP"));
    }
  }
  // These unusually high CTR rows must not enter the target benchmark.
  rows.push(mk("target", "other query", 600, 300, 7), mk("other", "target query", 600, 300, 7));
  return { known, rows, deviceRows };
}
test("observed rank-device peer headroom excludes both target slug and same query; no metrics in public output", () => {
  const { known, rows, deviceRows } = evidenceFixture();
  const report = buildSeoOpportunityReport(rows, known, { deviceRows });
  const row = report.privateRows.find((x) => x.slug === "target" && x.query === "target query");
  assert.equal(row.estimate.status, "rank_device");
  assert.equal(row.estimate.targetClicks, 10);
  assert.equal(row.estimate.incremental, 9);
  const safe = report.public.growthPriority.find((x) => x.slug === "target" && x.query === "target query");
  assert.equal(safe.evidence, "rank_device");
  assert.equal(safe.opportunity, "positive_scenario");
  for (const key of ["clicks", "impressions", "ctr", "position", "estimate", "incremental", "targetClicks"]) {
    assert.equal(JSON.stringify(report.public).includes('"' + key + '"'), false);
  }
});

test("device rows that cannot reconcile to overall target fall back to measured rank cohorts", () => {
  const { known, rows, deviceRows } = evidenceFixture();
  const report = buildSeoOpportunityReport(rows, known, { deviceRows: deviceRows.slice(1) });
  const row = report.privateRows.find((x) => x.slug === "target" && x.query === "target query");
  assert.equal(row.estimate.status, "rank_only");
  assert.equal(row.estimate.incremental, 9);
});

test("insufficient comparison and small target produce explicit fallback labels, not fake uplift", () => {
  const known = new Set(["alpha", "beta"]);
  const report = buildSeoOpportunityReport([mk("alpha", "q1", 25, 0, 5), mk("beta", "q2", 5, 0, 8)], known);
  assert.deepEqual(report.public.growthPriority.map((row) => row.evidence), [
    "insufficient_comparison", "insufficient_target_evidence",
  ]);
  assert.ok(report.privateRows.every((row) => row.estimate.incremental === undefined));
});

test("striking distance uses conservative rank scenario and shared priority order", () => {
  const { known, rows } = evidenceFixture();
  rows.push(mk("target", "striking query", 120, 0, 16));
  const report = buildSeoOpportunityReport(rows, known);
  const row = report.privateRows.find((x) => x.query === "striking query");
  // Candidate's own page is excluded; same placement cohort is observed, not extrapolated by a rank curve.
  assert.equal(row.estimate.status, "rank_only");
  assert.ok(row.estimate.incremental > 0);
  assert.equal(report.public.strikingDistance[0].query, "striking query");
  assert.equal(report.public.growthPriority[0].query, "striking query");
});

test("coverage uses observed site query only, and never claims inventory absence or search intent", () => {
  const known = new Set(["alpha"]);
  const result = buildSeoOpportunities([
    mk("alpha", "covered", 15, 2, 5), mk("alpha", "weak", 12, 0, 42)
  ], known, { siteQueries: [
    { keys: ["missing"], impressions: 20 },
    { keys: ["weak"], impressions: 12 },
    { keys: ["covered"], impressions: 15 },
    { keys: ["tiny"], impressions: 1 },
  ] });
  assert.deepEqual(result.coverageSignals.map((x) => [x.query, x.reason]), [
    ["missing", "no_visible_known_article_query"], ["weak", "weak_visible_article_rank"]
  ]);
  assert.equal(result.coverageSignals[0].next, "inventory_and_serp_review");
});

test("cannibalization only escalates repeated reversal across consecutive supported weeks", () => {
  const known = new Set(["alpha", "beta"]);
  const overall = [mk("alpha", "q", 100, 1, 9), mk("beta", "q", 100, 1, 9)];
  const weeks = [
    mk("alpha", "q", 15, 0, 8, "2026-11-01"), mk("beta", "q", 5, 0, 9, "2026-11-01"),
    mk("alpha", "q", 5, 0, 8, "2026-11-08"), mk("beta", "q", 15, 0, 9, "2026-11-08"),
    mk("alpha", "q", 15, 0, 8, "2026-11-15"), mk("beta", "q", 5, 0, 9, "2026-11-15"),
  ];
  assert.equal(buildSeoOpportunities(overall, known, { dailyRows: weeks, startDate: "2026-11-01" }).cannibalization[0].temporalSignal, "repeated_weekly_leader_switch");
  assert.equal(buildSeoOpportunities(overall, known).cannibalization[0].temporalSignal, "time_series_unavailable");
  assert.equal(weeklyCannibalSignal(new Map([
    [0, new Map([["a", 20]])], [1, new Map([["b", 20]])], [3, new Map([["a", 20]])]
  ])), "no_reversal_observed");
});
