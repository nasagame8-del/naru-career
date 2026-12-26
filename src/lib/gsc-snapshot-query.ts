/** Scope-limited GSC bridge query validation. The authenticated property is resolved only server-side. */
export function normalizeQueryRequest(input: unknown): Record<string, unknown> | null {
  if (!input || typeof input !== "object") return null;
  const payload = input as { mode?: unknown; requestBody?: unknown };
  if (payload.mode !== "query" || !payload.requestBody || typeof payload.requestBody !== "object") {
    return null;
  }

  const body = payload.requestBody as Record<string, unknown>;
  const startDate = typeof body.startDate === "string" ? body.startDate : "";
  const endDate = typeof body.endDate === "string" ? body.endDate : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    throw new Error("invalid_query_date");
  }

  if (body.type !== undefined && body.type !== "web") {
    throw new Error("invalid_query_type");
  }
  const scope = body.scope;
  if (scope !== undefined && scope !== "overall" && scope !== "generativeAi") {
    throw new Error("invalid_query_scope");
  }
  // AI scope supports page/date/device, not query or position. Standard Web
  // queries also support device for ranking-band and CTR analysis.
  const supportedDimensions = scope === "generativeAi"
    ? ["page", "date", "device"]
    : ["query", "page", "date", "device"];
  if (body.dimensions !== undefined && !Array.isArray(body.dimensions)) {
    throw new Error("invalid_query_dimension");
  }
  const dimensions = (body.dimensions ?? []) as unknown[];
  if (!dimensions.every((value) => typeof value === "string" && supportedDimensions.includes(value)) ||
      new Set(dimensions).size !== dimensions.length) {
    throw new Error("invalid_query_dimension");
  }

  const rowLimitRaw = Number(body.rowLimit ?? 1000);
  const rowLimit = Math.max(1, Math.min(25000, Number.isFinite(rowLimitRaw) ? Math.trunc(rowLimitRaw) : 1000));

  let dimensionFilterGroups: unknown = undefined;
  if (body.dimensionFilterGroups !== undefined) {
    // No AI query-level filter is permitted. Existing query filters are retained
    // for ordinary Web measurements only.
    if (scope === "generativeAi") throw new Error("invalid_ai_query_filters");
    if (!Array.isArray(body.dimensionFilterGroups) || body.dimensionFilterGroups.length > 4) {
      throw new Error("invalid_query_filters");
    }
    for (const group of body.dimensionFilterGroups as Array<{ filters?: unknown }>) {
      if (!Array.isArray(group?.filters) || group.filters.length > 4) throw new Error("invalid_query_filters");
      for (const filter of group.filters as Array<Record<string, unknown>>) {
        if (filter.dimension !== "query" || filter.operator !== "equals" || typeof filter.expression !== "string") {
          throw new Error("invalid_query_filter");
        }
        if (filter.expression.length > 300) throw new Error("invalid_query_filter");
      }
    }
    dimensionFilterGroups = body.dimensionFilterGroups;
  }

  return {
    startDate,
    endDate,
    dimensions,
    rowLimit,
    type: "web",
    dataState: "final",
    ...(scope ? { scope } : {}),
    ...(dimensionFilterGroups ? { dimensionFilterGroups } : {}),
  };
}
