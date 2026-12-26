#!/usr/bin/env node

/**
 * NARU SEO Opportunity snapshot generator.
 *
 * Search Console の page × query データから、朝の記事選定で使う
 * 「既存記事を伸ばす機会」と「カニバリ候補」を抽出する。
 *
 * 公開リポジトリへ clicks / impressions / CTR / position の実数値は保存しない。
 * 保存するのは分類・順位・slug・query と、閾値ベースの理由だけ。
 */

import fs from "node:fs/promises";
import path from "node:path";
import {
  getSearchConsoleSiteUrl,
  querySearchAnalytics,
  resolveSearchConsoleAuth,
  pacificDateDaysAgo,
} from "./lib/gsc-auth.mjs";

const OUT_PATH = path.join(process.cwd(), "data", "seo-opportunities.json");
const PRIVATE_SLACK_PATH = path.join(process.cwd(), "tmp", "gsc-daily-slack.txt");
const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const WINDOW_LABEL = "過去28日";
const MIN_IMPRESSIONS = 5;
const STRIKING_MIN = 11; // legacy integer-band label; >10 includes fractional averages
const STRIKING_MAX = 30;
const LOW_CTR_MAX = 0.02;
const LOW_CTR_POSITION_MAX = 10;

const MIN_TARGET_IMPRESSIONS = 20;
const MIN_PEER_IMPRESSIONS = 200;
const MIN_PEER_CLICKS = 5;
const MIN_PEER_SLUGS = 4;
const MIN_PEER_QUERIES = 8;
const DEVICE_PRIOR_WEIGHT = 50;
const MIN_COVERAGE_IMPRESSIONS = 10;
const MIN_WEEK_IMPRESSIONS = 10;
const LEADER_SHARE = 0.60;
const ROW_LIMIT = 25000;
const DEVICES = new Set(["MOBILE", "DESKTOP", "TABLET"]);

export function slugFromPage(pageUrl) {
  try {
    // URL parsing removes query strings and fragments for both absolute and
    // relative Search Console page keys before extracting the canonical path.
    const url = new URL(pageUrl, "https://naru-career.com");
    const match = url.pathname.match(/^\/articles\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}


function normalizedRow(row, knownSlugs, segmentIndex = null) {
  const [page, rawQuery] = row?.keys ?? [];
  const slug = page ? slugFromPage(page) : null;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
  const segment = segmentIndex === null ? null : row?.keys?.[segmentIndex];
  if (!slug || !query || !knownSlugs.has(slug)) return null;
  if (segmentIndex !== null && typeof segment !== "string") return null;

  const clicks = Number(row.clicks ?? 0);
  const impressions = Number(row.impressions ?? 0);
  const position = Number(row.position ?? 0);
  if (![clicks, impressions, position].every(Number.isFinite) ||
      impressions <= 0 || clicks < 0 || clicks > impressions || position <= 0) return null;

  return { slug, query, clicks, impressions, position, segment };
}

/** Aggregate a single GSC dimension grain; never add device/date rows to total rows. */
export function aggregatePageQueryRows(rows, knownSlugs, segmentIndex = null) {
  const grouped = new Map();
  for (const source of rows ?? []) {
    const row = normalizedRow(source, knownSlugs, segmentIndex);
    if (!row) continue;
    const key = JSON.stringify([row.slug, row.query, row.segment]);
    const current = grouped.get(key) ?? {
      slug: row.slug, query: row.query, segment: row.segment,
      clicks: 0, impressions: 0, weightedPosition: 0,
    };
    current.clicks += row.clicks;
    current.impressions += row.impressions;
    current.weightedPosition += row.position * row.impressions;
    grouped.set(key, current);
  }
  return [...grouped.values()].map((row) => ({
    slug: row.slug, query: row.query,
    ...(segmentIndex === null ? {} : { segment: row.segment }),
    clicks: row.clicks, impressions: row.impressions,
    ctr: row.clicks / row.impressions,
    position: row.weightedPosition / row.impressions,
  }));
}

export function rankBand(position) {
  if (position <= 3) return "1-3";
  if (position <= 5) return "4-5";
  if (position <= 10) return "6-10";
  if (position <= 20) return "11-20";
  if (position <= 30) return "21-30";
  return "31+";
}

function groupCtrPeers(rows) {
  const buckets = new Map();
  for (const row of rows) {
    const key = JSON.stringify([rankBand(row.position), row.segment ?? null]);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(row);
  }
  return buckets;
}

// Site-internal, leave-one-page-and-query-out reference. Excluding both prevents
// the candidate and other pages targeting the same query contaminating its baseline.
function peerStats(buckets, row, band, device = null) {
  const peers = (buckets.get(JSON.stringify([band, device])) ?? [])
    .filter((other) => other.slug !== row.slug && other.query !== row.query);
  const impressions = peers.reduce((sum, item) => sum + item.impressions, 0);
  const clicks = peers.reduce((sum, item) => sum + item.clicks, 0);
  if (impressions < MIN_PEER_IMPRESSIONS || clicks < MIN_PEER_CLICKS ||
      new Set(peers.map((item) => item.slug)).size < MIN_PEER_SLUGS ||
      new Set(peers.map((item) => item.query)).size < MIN_PEER_QUERIES) return null;
  return { impressions, clicks, ctr: clicks / impressions };
}

/**
 * Directional scenario at observed impressions, not a forecast or statistical
 * claim. Compare a top-10 page to same-band peers; for positions >10, compare
 * against a conservative 6–10 placement scenario. No external CTR assumptions.
 * Use a device mix only when it reconciles to the unsplit target exactly and
 * every segment has adequately supported same-device peers and pooled peers.
 */
function estimateHeadroom(row, aggregatePeers, devicePeers, deviceRows) {
  if (row.impressions < MIN_TARGET_IMPRESSIONS) {
    return { status: "insufficient_target_evidence" };
  }
  const striking = row.position > LOW_CTR_POSITION_MAX;
  const band = striking ? "6-10" : rankBand(row.position);
  const pooled = peerStats(aggregatePeers, row, band);
  const segments = deviceRows ?? [];
  if (segments.length > 0 &&
      segments.reduce((sum, item) => sum + item.impressions, 0) === row.impressions &&
      segments.reduce((sum, item) => sum + item.clicks, 0) === row.clicks) {
    const estimates = segments.map((segment) => {
      const segmentBand = striking ? band : rankBand(segment.position);
      const pooledSegment = peerStats(aggregatePeers, row, segmentBand);
      const peer = peerStats(devicePeers, row, segmentBand, segment.segment);
      if (!pooledSegment || !peer) return null;
      const smoothed = (peer.clicks + DEVICE_PRIOR_WEIGHT * pooledSegment.ctr) /
        (peer.impressions + DEVICE_PRIOR_WEIGHT);
      return segment.impressions * smoothed;
    });
    if (estimates.every((value) => value !== null)) {
      const targetClicks = estimates.reduce((sum, value) => sum + value, 0);
      return { status: "rank_device", incremental: Math.max(0, targetClicks - row.clicks), targetClicks };
    }
  }
  if (!pooled) return { status: "insufficient_comparison" };
  const targetClicks = row.impressions * pooled.ctr;
  return { status: "rank_only", incremental: Math.max(0, targetClicks - row.clicks), targetClicks };
}

function indexDeviceRows(rows, knownSlugs) {
  const valid = aggregatePageQueryRows(rows, knownSlugs, 2)
    .filter((row) => DEVICES.has(row.segment));
  const byTarget = new Map();
  for (const row of valid) {
    const key = JSON.stringify([row.slug, row.query]);
    if (!byTarget.has(key)) byTarget.set(key, []);
    byTarget.get(key).push(row);
  }
  return { byTarget, peers: groupCtrPeers(valid) };
}

function opportunitySort(a, b) {
  // Model-supported positive uplift takes priority; fallback remains visible,
  // ranked by observed impressions as before, with no artificial click score.
  const aPositive = (a.estimate.incremental ?? 0) > 0;
  const bPositive = (b.estimate.incremental ?? 0) > 0;
  return Number(bPositive) - Number(aPositive) ||
    Number(b.estimate.incremental === undefined) - Number(a.estimate.incremental === undefined) ||
    (b.estimate.incremental ?? 0) - (a.estimate.incremental ?? 0) ||
    b.impressions - a.impressions || a.position - b.position ||
    a.slug.localeCompare(b.slug) || a.query.localeCompare(b.query);
}

function publicOpportunity(row, rank, reason) {
  return {
    rank, slug: row.slug, query: row.query, reason,
    evidence: row.estimate.status,
    opportunity: row.estimate.incremental === undefined ? "review_only"
      : row.estimate.incremental > 0 ? "positive_scenario" : "no_incremental_scenario",
  };
}

function dateEpoch(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const value = Date.parse(date + "T00:00:00Z");
  return Number.isFinite(value) && new Date(value).toISOString().slice(0, 10) === date ? value : NaN;
}

function weekIndex(date, startDate) {
  return Math.floor((dateEpoch(date) - dateEpoch(startDate)) / (7 * 86400000));
}

function indexWeeklyRows(rows, knownSlugs, startDate) {
  const byQuery = new Map();
  for (const row of aggregatePageQueryRows(rows, knownSlugs, 2)) {
    const week = weekIndex(row.segment, startDate);
    if (!Number.isInteger(week) || week < 0 || week > 3) continue;
    if (!byQuery.has(row.query)) byQuery.set(row.query, new Map());
    const weeks = byQuery.get(row.query);
    if (!weeks.has(week)) weeks.set(week, new Map());
    const slugs = weeks.get(week);
    slugs.set(row.slug, (slugs.get(row.slug) ?? 0) + row.impressions);
  }
  return byQuery;
}

/** Impression-leading URL switches are evidence to inspect, not intent classification. */
export function weeklyCannibalSignal(weeks) {
  if (!weeks) return "time_series_unavailable";
  const leaders = [];
  for (let week = 0; week < 4; week += 1) {
    const values = [...(weeks.get(week) ?? new Map())].sort((a, b) => b[1] - a[1]);
    const total = values.reduce((sum, [, count]) => sum + count, 0);
    if (total < MIN_WEEK_IMPRESSIONS || !values[0]) continue;
    if (values[0][1] / total >= LEADER_SHARE) leaders.push({ week, slug: values[0][0] });
  }
  if (leaders.length < 3) return "insufficient_time_series";
  // Require a reversal (A→B→A) in three consecutive supported weeks. A→B→C
  // or gaps in the observations cannot establish repeated URL switching.
  for (let i = 2; i < leaders.length; i += 1) {
    const [a, b, c] = leaders.slice(i - 2, i + 1);
    if (a.week + 1 === b.week && b.week + 1 === c.week &&
        a.slug !== b.slug && a.slug === c.slug) return "repeated_weekly_leader_switch";
  }
  return "no_reversal_observed";
}

/**
 * Site-query and page-query dimensions are separate counts. Never sum them.
 * A site query with no visible known-article row can be a coverage lead, but
 * suppression or an existing synonymous article is possible: inventory and
 * independent SERP review are mandatory. Weak rank suggests expansion audit.
 */
function coverageSignals(siteQueries, aggregateRows) {
  if (!Array.isArray(siteQueries)) return [];
  const exactArticleQueries = new Map();
  for (const row of aggregateRows) {
    if (!exactArticleQueries.has(row.query)) exactArticleQueries.set(row.query, []);
    exactArticleQueries.get(row.query).push(row);
  }
  const seen = new Set();
  return siteQueries
    .filter((row) => typeof row.keys?.[0] === "string" && row.keys[0].trim() &&
      Number.isFinite(Number(row.impressions)) && Number(row.impressions) >= MIN_COVERAGE_IMPRESSIONS)
    .sort((a, b) => b.impressions - a.impressions)
    .flatMap((row) => {
      const query = row.keys[0].trim();
      if (seen.has(query)) return [];
      seen.add(query);
      const articles = exactArticleQueries.get(query) ?? [];
      if (!articles.length) return [{ query, reason: "no_visible_known_article_query", next: "inventory_and_serp_review" }];
      if (articles.every((article) => article.position > 30)) {
        return [{ query, reason: "weak_visible_article_rank", next: "expansion_or_distinct_intent_review",
          slugs: [...new Set(articles.map((article) => article.slug))].sort() }];
      }
      return [];
    })
    .slice(0, 30)
    .map((item, index) => ({ rank: index + 1, ...item }));
}

export function buildSeoOpportunityReport(rows, knownSlugs, options = {}) {
  const all = aggregatePageQueryRows(rows, knownSlugs);
  const peerBuckets = groupCtrPeers(rows.length < ROW_LIMIT ? all : []);
  const device = indexDeviceRows(rows.length < ROW_LIMIT ? options.deviceRows : [], knownSlugs);
  const weekly = Array.isArray(options.dailyRows) && Number.isFinite(dateEpoch(options.startDate))
    ? indexWeeklyRows(options.dailyRows, knownSlugs, options.startDate) : null;
  const valid = all
    .filter((row) => row.impressions >= MIN_IMPRESSIONS)
    .map((row) => ({ ...row, estimate: estimateHeadroom(
      row, peerBuckets, device.peers, device.byTarget.get(JSON.stringify([row.slug, row.query]))
    ) }));
  const striking = valid.filter((row) => row.position > 10 && row.position <= STRIKING_MAX)
    .sort(opportunitySort);
  const low = valid.filter((row) => row.position <= LOW_CTR_POSITION_MAX &&
    (row.estimate.incremental === undefined ? row.ctr <= LOW_CTR_MAX : row.estimate.incremental > 0))
    .sort(opportunitySort);

  const byQuery = new Map();
  for (const row of valid) {
    if (!byQuery.has(row.query)) byQuery.set(row.query, []);
    byQuery.get(row.query).push(row);
  }
  const cannibalization = [...byQuery.entries()]
    .map(([query, queryRows]) => ({
      query, slugs: [...new Set(queryRows.map((row) => row.slug))],
      impressions: queryRows.reduce((sum, row) => sum + row.impressions, 0),
      temporalSignal: weekly === null ? "time_series_unavailable"
        : weeklyCannibalSignal(weekly.get(query) ?? new Map()),
    }))
    .filter((item) => item.slugs.length >= 2)
    .sort((a, b) => Number(b.temporalSignal === "repeated_weekly_leader_switch") -
      Number(a.temporalSignal === "repeated_weekly_leader_switch") ||
      b.impressions - a.impressions || a.query.localeCompare(b.query))
    .map((item, index) => ({
      rank: index + 1, query: item.query, slugs: item.slugs.sort(),
      reason: "multiple_articles_same_query",
      temporalSignal: item.temporalSignal, next: "intent_review_before_merge",
    }));

  const prioritized = [...striking, ...low].sort(opportunitySort);
  const growthPriority = prioritized.map((row, index) => publicOpportunity(row, index + 1,
    row.position > 10 ? "position_11_30" : "low_ctr_top10"));
  const privateRows = prioritized.map((row, index) => ({
    rank: index + 1, slug: row.slug, query: row.query, impressions: row.impressions,
    clicks: row.clicks, position: row.position, estimate: row.estimate,
  }));
  return {
    public: {
      strikingDistance: striking.map((row, index) => publicOpportunity(row, index + 1, "position_11_30")),
      lowCtr: low.map((row, index) => publicOpportunity(row, index + 1, "low_ctr_top10")),
      cannibalization,
      prioritySlugs: [...new Set(prioritized.map((row) => row.slug))],
      growthPriority,
      coverageSignals: coverageSignals(options.siteQueries, all),
    },
    privateRows,
  };
}

export function buildSeoOpportunities(rows, knownSlugs, options = {}) {
  return buildSeoOpportunityReport(rows, knownSlugs, options).public;
}

async function knownArticleSlugs() {
  const files = await fs.readdir(ARTICLES_DIR);
  return new Set(
    files
      .filter((f) => f.endsWith(".md") && !f.endsWith("-note.md"))
      .map((f) => f.replace(/\.md$/, ""))
  );
}

async function optionalRows(query, dimensions) {
  try {
    const response = await query(dimensions);
    if (!response || (!Array.isArray(response.rows) && response.rows !== undefined)) {
      return { state: "unavailable", rows: null };
    }
    const rows = response.rows ?? [];
    // Never infer complete temporal or device evidence from a capped response.
    if (rows.length >= ROW_LIMIT) return { state: "row_limit_reached", rows: null };
    return { state: rows.length ? "available" : "no_rows", rows };
  } catch {
    return { state: "unavailable", rows: null };
  }
}

async function main() {
  let rows;
  let siteQueries;
  let startDate;
  let endDate;
  if (process.env.GSC_SNAPSHOT_INPUT) {
    const snapshot = JSON.parse(
      await fs.readFile(path.resolve(process.env.GSC_SNAPSHOT_INPUT), "utf8")
    );
    const period = snapshot?.current28;
    if (!Array.isArray(period?.pageQueries)) throw new Error("Missing required current28.pageQueries");
    rows = period.pageQueries;
    siteQueries = period.queries;
    startDate = period.startDate;
    endDate = period.endDate;
  } else {
    endDate = pacificDateDaysAgo(3);
    startDate = pacificDateDaysAgo(30);
    const siteUrl = getSearchConsoleSiteUrl();
    const auth = await resolveSearchConsoleAuth();
    const common = { startDate, endDate, type: "web", dataState: "final", rowLimit: ROW_LIMIT };
    const [response, queries] = await Promise.all([
      querySearchAnalytics(auth, siteUrl, { ...common, dimensions: ["page", "query"] }),
      optionalRows((dimensions) => querySearchAnalytics(auth, siteUrl, { ...common, dimensions }), ["query"]),
    ]);
    rows = response.rows ?? [];
    siteQueries = queries.rows;
  }

  let devices = { state: "unavailable", rows: null };
  let daily = { state: "unavailable", rows: null };
  // Use the identical finalized PT window. On a deployment with the old bridge,
  // or offline fixtures, supplemental API failure must not break the snapshot.
  if ((dateEpoch(endDate) - dateEpoch(startDate)) / 86400000 === 27) {
    try {
      const auth = await resolveSearchConsoleAuth();
      const siteUrl = getSearchConsoleSiteUrl();
      const query = (dimensions) => querySearchAnalytics(auth, siteUrl, {
        startDate, endDate, type: "web", dataState: "final", rowLimit: ROW_LIMIT, dimensions,
      });
      [devices, daily] = await Promise.all([
        optionalRows(query, ["page", "query", "device"]),
        optionalRows(query, ["page", "query", "date"]),
      ]);
    } catch {
      // Explicit unavailable state; fall back to the same-window rank model.
    }
  }

  const known = await knownArticleSlugs();
  const report = buildSeoOpportunityReport(rows, known, {
    deviceRows: devices.rows, dailyRows: daily.rows, startDate,
    siteQueries: rows.length < ROW_LIMIT && Array.isArray(siteQueries) && siteQueries.length < ROW_LIMIT
      ? siteQueries : null,
  });
  const snapshot = {
    generatedAt: new Date().toISOString(),
    window: WINDOW_LABEL,
    privacy: "metrics_omitted",
    aggregation: "canonical_slug_query; additive_clicks_impressions; impression_weighted_position",
    thresholds: {
      minImpressions: MIN_IMPRESSIONS,
      strikingDistancePosition: [STRIKING_MIN, STRIKING_MAX],
      lowCtrPositionMax: LOW_CTR_POSITION_MAX,
      lowCtrMax: LOW_CTR_MAX,
    },
    scoringModel: {
      version: "rank_device_headroom_v1",
      benchmark: "leave_target_slug_and_query_out; observed_naru_rank_cohorts",
      target: "same_band_top10_or_6_10_scenario",
      rankBands: ["1-3", "4-5", "6-10", "11-20", "21-30", "31+"],
      deviceData: devices.state,
      temporalData: daily.state,
      coverageData: rows.length < ROW_LIMIT && Array.isArray(siteQueries) && siteQueries.length < ROW_LIMIT
        ? (siteQueries.length ? "available" : "no_rows") : "unavailable_or_capped",
      comparison: "directional_only_not_forecast; insufficient_evidence_retains_legacy_screen",
    },
    ...report.public,
  };

  await fs.mkdir(path.dirname(OUT_PATH), { recursive: true });
  await fs.writeFile(OUT_PATH, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  // This file is already passed to the configured private Slack webhook.
  // The repository is public: do not upload raw GSC data as an Actions artifact.
  // Do not log these values, or create a separate raw estimate output.
  if (process.env.GSC_SNAPSHOT_INPUT) {
    try {
      await fs.access(PRIVATE_SLACK_PATH);
      const concise = report.privateRows
        .filter((row) => (row.estimate.incremental ?? 0) > 0)
        .slice(0, 8)
        .map((row) => `• ${row.slug} | ${String(row.query).replace(/[<>&]/g, "_")} | 概算余地 +${row.estimate.incremental.toFixed(1)} clicks/28日 (${row.estimate.status})`);
      await fs.appendFile(PRIVATE_SLACK_PATH, [
        "", "*NARU 成長優先順位（方向性の試算、増加保証ではない）*",
        `端末=${devices.state} / 時系列=${daily.state}`,
        ...(concise.length ? concise : ["十分な参照母数なし、または正の余地なし。旧基準の候補は確認用。"]),
        "",
      ].join("\n"), "utf8");
    } catch {
      // Standalone offline or missing private digest: no output of metrics.
      console.log("Private Slack digest unavailable; raw estimate values not emitted.");
    }
  }
  console.log("data/seo-opportunities.json を更新しました（実測・推定数値はGit非公開）。");
  console.log(`伸長候補 ${snapshot.strikingDistance.length} / CTR候補 ${snapshot.lowCtr.length} / カニバリ候補 ${snapshot.cannibalization.length}`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  main().catch((error) => {
    // Do not log raw API response or query metrics.
    console.error("SEO opportunity snapshot generation failed:", error?.name ?? "Error");
    process.exit(1);
  });
}
