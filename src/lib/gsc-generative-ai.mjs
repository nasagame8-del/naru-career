/**
 * Private Search Console generative-AI measurements (Web scope only).
 * API: https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
 * Overall Web already includes this scope; never add these metrics to Web totals.
 */

/** @typedef {"ok"|"no_rows"|"unsupported"|"api_error"|"scope_unverified"|"invalid_response"} ReadStatus */
/** @typedef {{clicks: number, impressions: number, ctr: number}} Metrics */
/** @typedef {Metrics & {keys: string[]}} Row */
/** @typedef {{status: ReadStatus, rows: Row[]}} ReadResult */

function responseError(error) {
  const message = error instanceof Error ? error.message : String(error);
  if (message === "gsc_ai_scope_unverified") return "scope_unverified";
  if (message === "gsc_ai_invalid_response") return "invalid_response";
  // Only an explicit scope rejection is unsupported. Rate limits, auth failures
  // and generic 400/503 responses are not evidence of unavailable data.
  if (/\b400\b/.test(message) && /(?:scope|generativeAi)/i.test(message) &&
      /(?:unknown|unsupported|unrecognized|not supported|invalid|not allowed)/i.test(message)) {
    return "unsupported";
  }
  return "api_error";
}

/**
 * @param {unknown} response
 * @param {number} expectedKeyCount
 * @returns {Row[]}
 */
function normalizeAiRows(response, expectedKeyCount) {
  if (!response || typeof response !== "object" || Array.isArray(response) || response.error) {
    throw new Error("gsc_ai_invalid_response");
  }
  const rows = response.rows === undefined ? [] : response.rows;
  if (!Array.isArray(rows)) throw new Error("gsc_ai_invalid_response");
  return rows.map((row) => {
    if (!row || typeof row !== "object") throw new Error("gsc_ai_invalid_response");
    // Old versions of the OIDC bridge silently drop scope. The API contract
    // explicitly omits position from generativeAi rows; never mislabel a normal
    // search response as AI. No hidden fallback to an overall request.
    if (row.position !== undefined && row.position !== null) {
      throw new Error("gsc_ai_scope_unverified");
    }
    const keys = row.keys ?? [];
    if (!Array.isArray(keys) || keys.length !== expectedKeyCount || keys.some((key) => typeof key !== "string")) {
      throw new Error("gsc_ai_invalid_response");
    }
    const { clicks, impressions } = row;
    if (typeof clicks !== "number" || typeof impressions !== "number" ||
        !Number.isFinite(clicks) || !Number.isFinite(impressions) || clicks < 0 || impressions < 0) {
      throw new Error("gsc_ai_invalid_response");
    }
    return { keys, clicks, impressions, ctr: impressions ? clicks / impressions : 0 };
  });
}

/**
 * @param {(body: Record<string, unknown>) => Promise<unknown>} query
 * @param {Record<string, unknown>} request
 * @param {string[]} dimensions
 * @returns {Promise<ReadResult>}
 */
async function read(query, request, dimensions = []) {
  try {
    const response = await query({
      ...request,
      dimensions,
      ...(dimensions.length ? { rowLimit: 25000 } : {}),
    });
    const rows = normalizeAiRows(response, dimensions.length);
    return { status: rows.length ? "ok" : "no_rows", rows };
  } catch (error) {
    return { status: responseError(error), rows: [] };
  }
}

/**
 * @param {(body: Record<string, unknown>) => Promise<unknown>} query
 * @param {string} startDate
 * @param {string} endDate
 */
export async function fetchGenerativeAiPeriod(query, startDate, endDate) {
  const common = { startDate, endDate, type: "web", scope: "generativeAi", dataState: "final" };
  const result = await read(query, common);
  if (result.status !== "ok" || result.rows.length !== 1) {
    return {
      startDate, endDate,
      status: result.status === "ok" ? "invalid_response" : result.status,
      total: null,
      breakdowns: null,
    };
  }
  const { clicks, impressions, ctr } = result.rows[0];
  // Query groups are not available from this API. Read each supported
  // dimension separately, and never sum the per-page rows into the total.
  const [pages, devices, dates] = await Promise.all([
    read(query, common, ["page"]),
    read(query, common, ["device"]),
    read(query, common, ["date"]),
  ]);
  return {
    startDate, endDate,
    status: [pages, devices, dates].every((group) => group.status === "ok") ? "ok" : "partial",
    total: { clicks, impressions, ctr },
    breakdowns: { pages, devices, dates },
  };
}

/**
 * @param {(body: Record<string, unknown>) => Promise<unknown>} query
 * @param {{startDate: string, endDate: string}} current
 * @param {{startDate: string, endDate: string}} previous
 */
export async function fetchGenerativeAiComparison(query, current, previous) {
  const [current14, previous14] = await Promise.all([
    fetchGenerativeAiPeriod(query, current.startDate, current.endDate),
    fetchGenerativeAiPeriod(query, previous.startDate, previous.endDate),
  ]);
  return { scope: "generativeAi", type: "web", current14, previous14 };
}

/** @typedef {Awaited<ReturnType<typeof fetchGenerativeAiComparison>>} AiComparison */

const statusLabels = {
  no_rows: "返却行なし（この期間のAI表示回数データなし）",
  unsupported: "対象APIのscopeが明示的に拒否された",
  api_error: "取得失敗（実測値不明）",
  scope_unverified: "AI scope確認不可（通常検索のデータは使用しない）",
  invalid_response: "レスポンス不正（実測値不明）",
};

/**
 * Private Slack/artifact only. Overall Web includes generativeAi metrics.
 * @param {AiComparison | undefined} ai
 * @returns {string[]}
 */
export function generativeAiDigest(ai) {
  const lines = [
    "",
    "生成AI検索（Web / AI Overviews・AI Mode等）:",
    "注: 通常のWeb総表示・クリックに含まれる集計。重複計上しない。個別クエリ・掲載順位の取得対象外。",
  ];
  if (!ai || ai.scope !== "generativeAi" || ai.type !== "web") {
    return [...lines, "今回未取得（従来のスナップショット）。"];
  }
  for (const [label, period] of [["今期", ai.current14], ["前期", ai.previous14]]) {
    if (!period || !period.total) {
      lines.push(label + ": " + (statusLabels[period?.status] ?? "未取得"));
      continue;
    }
    const { clicks, impressions, ctr } = period.total;
    lines.push(label + ": 表示 " + impressions + " / クリック " + clicks +
      " / CTR " + (ctr * 100).toFixed(2) + "%");
    if (period.status === "partial") {
      const missing = Object.entries(period.breakdowns ?? {})
        .filter(([, group]) => group.status !== "ok")
        .map(([group, data]) => group + ":" + data.status);
      lines.push("  内訳未取得/行なし: " + missing.join(", "));
    }
  }
  const pages = ai.current14?.breakdowns?.pages;
  if (pages?.status === "ok") {
    lines.push("生成AI表示上位ページ（今期）:");
    for (const row of [...pages.rows].sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks).slice(0, 5)) {
      let page = row.keys[0];
      try { page = new URL(page).pathname; } catch {}
      lines.push("- " + page + " | imp " + row.impressions + " | click " + row.clicks);
    }
  }
  const devices = ai.current14?.breakdowns?.devices;
  if (devices?.status === "ok") {
    lines.push("生成AI端末別（今期）:");
    for (const row of devices.rows) {
      lines.push("- " + row.keys[0] + " | imp " + row.impressions + " | click " + row.clicks);
    }
  }
  const dates = ai.current14?.breakdowns?.dates;
  if (dates?.status === "ok") {
    lines.push("生成AI日別（今期、API返却行のみ）:");
    for (const row of [...dates.rows].sort((a, b) => a.keys[0].localeCompare(b.keys[0]))) {
      lines.push("- " + row.keys[0] + " | imp " + row.impressions + " | click " + row.clicks);
    }
  }
  return lines;
}
