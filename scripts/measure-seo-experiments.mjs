#!/usr/bin/env node

/**
 * SEO Editor 実験の7/14/28日チェック。
 *
 * data/seo-runs/<run-id>.json を読み、選択テーマの実測クエリについて
 * 「変更前7日」と各チェックポイント直前7日をGSCで比較する。
 *
 * GSCの確定遅延を考慮し、チェックポイント終了日から3日経過するまでは
 * pendingのままにする。外部有料APIは使わない。
 */

import fs from "node:fs/promises";
import path from "node:path";
import {
  getSearchConsoleSiteUrl,
  querySearchAnalytics,
  resolveSearchConsoleAuth,
  pacificDateDaysAgo,
} from "./lib/gsc-auth.mjs";

const RUN_DIR = path.join(process.cwd(), "data", "seo-runs");
const OUT_DIR = path.join(process.cwd(), "data", "seo-experiments");
const CHECKPOINTS = [7, 14, 28];
const SETTLEMENT_LAG_DAYS = 3;
const MIN_COMPARISON_IMPRESSIONS = 50;
const MIN_COMPARISON_CLICKS = 5;
const MAX_COMPARISON_QUERIES = 8;
const MAX_PAGES_PER_CONTROL = 5;
const ROW_LIMIT = 25000;

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(dateString, days) {
  const d = new Date(`${dateString}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return isoDate(d);
}

export function checkpointWindow(runDate, day) {
  return {
    startDate: addDays(runDate, day - 6),
    endDate: addDays(runDate, day),
  };
}

export function baselineWindow(runDate) {
  return {
    startDate: addDays(runDate, -7),
    endDate: addDays(runDate, -1),
  };
}

export function summarizeRows(rows) {
  const impressions = rows.reduce((sum, row) => sum + Number(row.impressions || 0), 0);
  const clicks = rows.reduce((sum, row) => sum + Number(row.clicks || 0), 0);
  const weightedPosition = rows.reduce(
    (sum, row) => sum + Number(row.position || 0) * Number(row.impressions || 0),
    0
  );
  return {
    clicks,
    impressions,
    ctr: impressions > 0 ? clicks / impressions : 0,
    position: impressions > 0 ? weightedPosition / impressions : 0,
  };
}

function delta(current, baseline) {
  return {
    clicks: current.clicks - baseline.clicks,
    impressions: current.impressions - baseline.impressions,
    ctr: current.ctr - baseline.ctr,
    position: current.position > 0 && baseline.position > 0
      ? current.position - baseline.position
      : null,
  };
}

function argValue(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : null;
}

function selectedRunId() {
  return argValue("--run");
}

function validIsoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && isoDate(parsed) === value;
}


function canonicalNaruPage(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.origin === "https://naru-career.com" && url.href === value &&
      !url.username && !url.password && !url.search && !url.hash &&
      (url.pathname === "/" || /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(url.pathname));
  } catch {
    return false;
  }
}

function normalizedIntentKey(query) {
  return query.normalize("NFKC").toLowerCase().replace(/\s+/gu, "").trim();
}

/**
 * Optional preregistered plan. No automatic selection, no retrospective pool.
 * registeredDate must predate the fixed PT intervention date. The operator
 * records unchangedThrough only after reviewing the declared control URLs for
 * treatment/content changes; the declaration itself does not prove parallel
 * trends, absence of spillover, or absence of unrelated change.
 */
export function parseComparisonPlan(run, anchorDate, today = pacificDateDaysAgo(0)) {
  const raw = run.measurementPlan?.comparisonPlan;
  if (raw == null) return { status: "no_controls" };
  const invalid = (reason) => ({ status: "invalid_control_plan", reason });
  const pinned = run.measurementPlan?.anchorDate || run.measurementPlan?.interventionDate;
  if (!validIsoDate(pinned) || pinned !== anchorDate) return invalid("fixed_anchor_required");
  if (!raw || typeof raw !== "object" || Array.isArray(raw) ||
      !validIsoDate(raw.registeredDate) || raw.registeredDate >= anchorDate) {
    return invalid("preregister_before_intervention");
  }
  const treatedQueries = run.selectedTopic?.queries?.map((q) => q.query) || [];
  const treatedPages = run.selectedTopic?.relatedPages || [];
  if (!treatedQueries.length || treatedQueries.some((q) => typeof q !== "string" || !q.trim() || q.length > 300) ||
      !treatedPages.length || treatedPages.some((p) => !canonicalNaruPage(p))) {
    return invalid("explicit_canonical_treatment_scope_required");
  }
  const treatmentKeys = new Set(treatedQueries.map(normalizedIntentKey));
  const treatmentPages = new Set(treatedPages);
  if (!Array.isArray(raw.pairs) || raw.pairs.length < 1 || raw.pairs.length > MAX_COMPARISON_QUERIES) {
    return invalid("invalid_control_pairs");
  }
  const keys = new Set();
  const pairs = [];
  for (const pair of raw.pairs) {
    const query = pair?.query;
    const pages = pair?.pages;
    if (typeof query !== "string" || !query.trim() || query !== query.trim() || query.length > 300 ||
        !Array.isArray(pages) || pages.length < 1 || pages.length > MAX_PAGES_PER_CONTROL ||
        pages.some((page) => !canonicalNaruPage(page)) || new Set(pages).size !== pages.length) {
      return invalid("explicit_canonical_control_scope_required");
    }
    const key = normalizedIntentKey(query);
    if (keys.has(key) || treatmentKeys.has(key) || pages.some((page) => treatmentPages.has(page))) {
      return invalid("overlapping_treatment_or_control_query");
    }
    keys.add(key);
    pairs.push({ query, pages: [...pages] });
  }
  const through = raw.unchangedThrough;
  if (through != null && (!validIsoDate(through) || through > today)) {
    return invalid("invalid_unchanged_attestation");
  }
  return { status: "preregistered", pairs, registeredDate: raw.registeredDate, unchangedThrough: through ?? null };
}

function aggregateSummaries(rows) {
  return summarizeRows(rows);
}

function growthPp(before, after) {
  return (after - before) / before * 100;
}

function roundPp(value) {
  const rounded = Math.round(value * 10) / 10;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function direction(value) {
  return value > 0 ? "positive" : value < 0 ? "negative" : "flat";
}

function effect(value) {
  const differencePp = roundPp(value);
  return { differencePp, direction: direction(differencePp) };
}

/**
 * Scale-adjusted difference of percentage growth for clicks and impressions;
 * absolute CTR percentage-point difference of within-arm changes. These are
 * descriptive observations only, not causal estimates or significance tests.
 * Require observed evidence in all four arm/window cells. Suppressed/no rows
 * and near-zero click denominators never generate a percentage-growth claim.
 */
export function compareObservedChanges(treatmentBefore, treatmentAfter, controlBefore, controlAfter) {
  const cells = [treatmentBefore, treatmentAfter, controlBefore, controlAfter];
  const good = cells.every((row) => row && Number.isFinite(row.impressions) && Number.isFinite(row.clicks) &&
    row.impressions >= MIN_COMPARISON_IMPRESSIONS && row.clicks >= 0 && row.clicks <= row.impressions);
  if (!good) return { status: "insufficient_evidence", reason: "impression_floor_or_missing_window" };
  const clicksGood = cells.every((row) => row.clicks >= MIN_COMPARISON_CLICKS);
  const impressions = effect(growthPp(treatmentBefore.impressions, treatmentAfter.impressions) -
    growthPp(controlBefore.impressions, controlAfter.impressions));
  const ctr = clicksGood ? effect(100 * ((treatmentAfter.clicks / treatmentAfter.impressions -
    treatmentBefore.clicks / treatmentBefore.impressions) - (controlAfter.clicks / controlAfter.impressions -
    controlBefore.clicks / controlBefore.impressions))) : null;
  const clicks = clicksGood ? effect(growthPp(treatmentBefore.clicks, treatmentAfter.clicks) -
    growthPp(controlBefore.clicks, controlAfter.clicks)) : null;
  return {
    status: clicksGood ? "descriptive_comparison" : "partial_descriptive_comparison",
    ...(clicksGood ? {} : { reason: "click_floor_or_zero_baseline" }),
    impressionsGrowthDifference: impressions,
    clicksGrowthDifference: clicks,
    ctrDifference: ctr,
    interpretation: "directional_only_not_causal_or_significant",
  };
}

/**
 * A run's original intervention date must stay fixed when an article is
 * subsequently updated. dateModified remains a legacy-only fallback.
 */
export async function resolveAnchorDate(run) {
  const explicit = argValue("--anchor");
  if (explicit !== null) {
    if (!validIsoDate(explicit)) throw new Error("Invalid --anchor date (expected YYYY-MM-DD)");
    return { date: explicit, source: "cli_anchor" };
  }

  const pinned = run.measurementPlan?.anchorDate || run.measurementPlan?.interventionDate;
  if (pinned !== undefined) {
    if (!validIsoDate(pinned)) {
      throw new Error(`Invalid measurementPlan anchor for ${run.id || "run"}`);
    }
    return { date: pinned, source: "measurement_plan_fixed" };
  }

  const targets = run.actionDecision?.decisions
    ?.filter((d) => d.targetType === "article" && ["REWRITE", "EXPAND", "KEEP"].includes(d.action))
    .map((d) => d.target) || [];

  for (const slug of targets) {
    try {
      const raw = await fs.readFile(
        path.join(process.cwd(), "content", "articles", `${slug}.md`),
        "utf8"
      );
      const match = raw.match(/^dateModified:\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/m);
      if (match?.[1]) return { date: match[1], source: `article_dateModified:${slug}` };
    } catch {
      // The target may have been merged/deleted or may be a guide; fall through.
    }
  }

  const fallback = String(run.createdAt || "").slice(0, 10);
  return { date: fallback, source: "run_created_at_fallback" };
}

async function readRuns() {
  const only = selectedRunId();
  const files = await fs.readdir(RUN_DIR).catch(() => []);
  const picked = files.filter((f) => f.endsWith(".json") && (!only || f === `${only}.json`));
  const runs = [];
  for (const file of picked) {
    const raw = JSON.parse(await fs.readFile(path.join(RUN_DIR, file), "utf8"));
    if (raw?.selectedTopic?.queries?.length) runs.push(raw);
  }
  return runs;
}

async function queryWindow(auth, siteUrl, query, relatedPages, window, queryFn) {
  const res = await queryFn(auth, siteUrl, {
    startDate: window.startDate,
    endDate: window.endDate,
    dimensions: ["query", "page"],
    dimensionFilterGroups: [{
      filters: [{
        dimension: "query",
        operator: "equals",
        expression: query,
      }],
    }],
    rowLimit: ROW_LIMIT,
    type: "web",
    dataState: "final",
  });

  const allowed = new Set(relatedPages || []);
  const rows = (res.rows || [])
    .map((r) => ({
      query: r.keys?.[0] || "",
      page: r.keys?.[1] || "",
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: r.ctr || 0,
      position: r.position || 0,
    }))
    .filter((r) => allowed.size === 0 || allowed.has(r.page));

  const summary = summarizeRows(rows);
  // Non-enumerable observation flag leaves persisted legacy JSON unchanged.
  // Reject a capped response as control-comparison evidence.
  Object.defineProperty(summary, "comparisonObserved", {
    value: rows.length > 0 && (res.rows || []).length < ROW_LIMIT && summary.impressions > 0 &&
      rows.every((row) => row.query === query && Number.isFinite(row.clicks) && Number.isFinite(row.impressions) &&
        row.impressions > 0 && row.clicks >= 0 && row.clicks <= row.impressions),
  });
  return summary;
}



export function formatComparisonForSlack(comparison) {
  if (!comparison || comparison.status === "no_controls") return "対照群なし";
  const messages = {
    invalid_control_plan: "対照群の事前設定が無効",
    unchanged_not_verified: "対照群の未変更確認が期間末まで未完了",
    comparison_unavailable: "対照群の取得不能・非表示",
    insufficient_evidence: "対照比較の母数不足",
  };
  if (messages[comparison.status]) return messages[comparison.status];
  if (!["descriptive_comparison", "partial_descriptive_comparison"].includes(comparison.status)) {
    return "対照比較未確認";
  }
  const format = (metric) => Number.isFinite(metric?.differencePp)
    ? `${metric.differencePp > 0 ? "+" : ""}${metric.differencePp.toFixed(1)}pp`
    : "母数不足";
  return `対照群との差（表示増減率 ${format(comparison.impressionsGrowthDifference)} / クリック増減率 ${format(comparison.clicksGrowthDifference)} / CTR変化 ${format(comparison.ctrDifference)}、記述的・因果/有意性未判定）`;
}

async function queryComparisonArm(auth, siteUrl, pairs, window, queryFn) {
  // No inferred zero for an absent declared canonical page/query; the API can
  // omit low-volume/anonymized rows. Each requested pair must have visible rows.
  try {
    const summaries = [];
    for (const pair of pairs) {
      const result = await queryFn(auth, siteUrl, {
        startDate: window.startDate, endDate: window.endDate,
        dimensions: ["query", "page"],
        dimensionFilterGroups: [{ filters: [{ dimension: "query", operator: "equals", expression: pair.query }] }],
        rowLimit: ROW_LIMIT, type: "web", dataState: "final",
      });
      if (!Array.isArray(result?.rows) || result.rows.length >= ROW_LIMIT) return null;
      const rows = result.rows.filter((row) => row.keys?.[0] === pair.query && pair.pages.includes(row.keys?.[1]));
      if (pair.pages.some((page) => !rows.some((row) => row.keys?.[1] === page))) return null;
      if (rows.some((row) => !Number.isFinite(row.impressions) || !Number.isFinite(row.clicks) ||
          row.impressions <= 0 || row.clicks < 0 || row.clicks > row.impressions)) return null;
      summaries.push(summarizeRows(rows));
    }
    return aggregateSummaries(summaries);
  } catch {
    return null;
  }
}

function comparisonForCheckpoint(plan, window, treatmentBefore, treatmentAfter, controlBefore, controlAfter) {
  if (plan.status !== "preregistered") return { status: plan.status, ...(plan.reason ? { reason: plan.reason } : {}) };
  if (!plan.unchangedThrough || plan.unchangedThrough < window.endDate) {
    return { status: "unchanged_not_verified" };
  }
  if (!controlBefore || !controlAfter) return { status: "comparison_unavailable", reason: "missing_or_suppressed_control_rows" };
  return compareObservedChanges(treatmentBefore, treatmentAfter, controlBefore, controlAfter);
}

export async function measureRun(auth, siteUrl, run, options = {}) {
  const queryFn = options.queryFn ?? querySearchAnalytics;
  const anchor = await resolveAnchorDate(run);
  const runDate = anchor.date;
  const relatedPages = run.selectedTopic?.relatedPages || [];
  const queries = [...new Set(run.selectedTopic?.queries?.map((q) => q.query).filter(Boolean) || [])];
  if (!runDate || queries.length === 0) return null;

  const baselineRange = baselineWindow(runDate);
  const baselineByQuery = Object.create(null);
  for (const query of queries) {
    baselineByQuery[query] = await queryWindow(
      auth,
      siteUrl,
      query,
      relatedPages,
      baselineRange,
      queryFn
    );
  }

  const settledCutoff = options.settledCutoff ?? pacificDateDaysAgo(SETTLEMENT_LAG_DAYS);
  const plan = parseComparisonPlan(run, runDate, options.today);
  // Only request controls when an unchanged attestation covers at least one
  // finalized checkpoint. No legacy run acquires controls automatically.
  const willCompare = plan.status === "preregistered" && CHECKPOINTS.some((day) => {
    const end = checkpointWindow(runDate, day).endDate;
    return end <= settledCutoff && plan.unchangedThrough && end <= plan.unchangedThrough;
  });
  const controlBaseline = willCompare ? await queryComparisonArm(auth, siteUrl, plan.pairs, baselineRange, queryFn) : null;
  const checkpoints = [];

  for (const day of CHECKPOINTS) {
    const range = checkpointWindow(runDate, day);
    if (range.endDate > settledCutoff) {
      checkpoints.push({ day, status: "pending", window: range });
      continue;
    }

    const byQuery = Object.create(null);
    let treatmentObserved = true;
    for (const query of queries) {
      const current = await queryWindow(auth, siteUrl, query, relatedPages, range, queryFn);
      treatmentObserved &&= current.comparisonObserved && baselineByQuery[query].comparisonObserved;
      byQuery[query] = {
        ...current,
        delta: delta(current, baselineByQuery[query]),
      };
    }
    const controlAfter = willCompare && controlBaseline && plan.unchangedThrough >= range.endDate
      ? await queryComparisonArm(auth, siteUrl, plan.pairs, range, queryFn) : null;
    const comparison = comparisonForCheckpoint(
      plan, range,
      treatmentObserved ? aggregateSummaries(Object.values(baselineByQuery)) : null,
      treatmentObserved ? aggregateSummaries(Object.values(byQuery)) : null,
      controlBaseline, controlAfter
    );
    checkpoints.push({ day, status: "measured", window: range, byQuery, comparison });
  }

  return {
    runId: run.id,
    topic: run.selectedTopic?.topic || "",
    measuredAt: new Date().toISOString(),
    anchorDate: runDate,
    anchorSource: anchor.source,
    comparisonStatus: plan.status,
    relatedPages,
    baseline: { window: baselineRange, byQuery: baselineByQuery },
    checkpoints,
  };
}

async function main() {
  const siteUrl = getSearchConsoleSiteUrl();
  const auth = await resolveSearchConsoleAuth();

  const runs = await readRuns();
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const run of runs) {
    const result = await measureRun(auth, siteUrl, run);
    if (!result) continue;
    const out = path.join(OUT_DIR, `${run.id}.json`);
    await fs.writeFile(out, JSON.stringify(result, null, 2) + "\n", "utf8");
    console.log(`${run.id}: ${result.checkpoints.map((c) => `${c.day}d=${c.status}`).join(" / ")}`);
  }
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  main().catch((error) => {
    console.error("SEO experiment measurement failed:", error?.name ?? "Error");
    process.exit(1);
  });
}
