import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { describe, expect, it, vi } from "vitest";
import { fetchGenerativeAiComparison, fetchGenerativeAiPeriod, generativeAiDigest } from "./gsc-generative-ai.mjs";
import { normalizeQueryRequest } from "./gsc-snapshot-query";

const current = { startDate: "2026-12-09", endDate: "2026-12-22" };
const previous = { startDate: "2026-11-25", endDate: "2026-12-08" };
const result = (keys: string[], clicks: number, impressions: number) => ({
  keys, clicks, impressions, ctr: clicks / impressions,
});

describe("GSC generative AI scope integration", () => {
  it("queries totals, page, device and date separately and never uses query/position", async () => {
    const query = vi.fn(async (body: Record<string, unknown>) => {
      const dimensions = body.dimensions as string[];
      if (!dimensions.length) return { rows: [result([], 8, 100)] };
      const key = dimensions[0] === "page" ? "https://naru-career.com/articles/example"
        : dimensions[0] === "date" ? current.startDate : "MOBILE";
      return { rows: [result([key], 2, 40)] };
    });
    const ai = await fetchGenerativeAiComparison(query, current, previous);
    expect(query).toHaveBeenCalledTimes(8);
    for (const [body] of query.mock.calls) {
      expect(body).toMatchObject({ type: "web", scope: "generativeAi", dataState: "final" });
      expect([[], ["page"], ["device"], ["date"]]).toContainEqual(body.dimensions);
    }
    expect(ai.current14).toMatchObject({
      status: "ok",
      total: { clicks: 8, impressions: 100, ctr: 0.08 },
      breakdowns: { pages: { rows: [{ clicks: 2, impressions: 40 }] } },
    });
    expect(ai.previous14.startDate).toBe(previous.startDate);
    expect(JSON.stringify(ai)).not.toContain('"position"');
    expect(generativeAiDigest(ai).join("\n")).toContain("クリック 8");
  });

  it("distinguishes successful empty response, explicit unsupported response, and generic errors", async () => {
    const [empty, unsupported, failed] = await Promise.all([
      fetchGenerativeAiPeriod(async () => ({}), current.startDate, current.endDate),
      fetchGenerativeAiPeriod(async () => {
        throw new Error("Search Console API 400: Unknown field scope");
      }, current.startDate, current.endDate),
      fetchGenerativeAiPeriod(async () => { throw new Error("503 unavailable"); }, current.startDate, current.endDate),
    ]);
    expect(empty).toMatchObject({ status: "no_rows", total: null });
    expect(unsupported).toMatchObject({ status: "unsupported", total: null });
    expect(failed).toMatchObject({ status: "api_error", total: null });
    const digest = generativeAiDigest({
      scope: "generativeAi", type: "web", current14: empty, previous14: failed,
    }).join("\n");
    expect(digest).toContain("返却行なし");
    expect(digest).toContain("取得失敗");
    expect(digest).not.toContain("クリック 0");
  });

  it("refuses a regular Web row when an old bridge discards scope", async () => {
    const data = await fetchGenerativeAiPeriod(async () => ({
      rows: [{ ...result([], 12, 323), position: 12 }],
    }), current.startDate, current.endDate);
    expect(data).toMatchObject({ status: "scope_unverified", total: null });
  });

  it("preserves valid total when optional breakdowns fail and marks incomplete rows", async () => {
    const data = await fetchGenerativeAiPeriod(async (body) => {
      const dims = body.dimensions as string[];
      if (dims.includes("device")) throw new Error("429 throttling");
      if (dims.includes("date")) return { rows: [{ clicks: "bad", impressions: 10 }] };
      if (dims.includes("page")) return { rows: [] };
      return { rows: [result([], 4, 33)] };
    }, current.startDate, current.endDate);
    expect(data).toMatchObject({
      status: "partial",
      total: { clicks: 4, impressions: 33 },
      breakdowns: {
        pages: { status: "no_rows" },
        devices: { status: "api_error" },
        dates: { status: "invalid_response" },
      },
    });
  });

  it("preserves authorized AI scope on bridge and allows device for ordinary web", () => {
    const normalize = (params: Record<string, unknown>) => normalizeQueryRequest({
      mode: "query", siteUrl: "sc-domain:example.org",
      requestBody: { ...current, ...params },
    });
    expect(normalize({
      scope: "generativeAi", dimensions: ["page", "device"], rowLimit: 25000,
    })).toMatchObject({ scope: "generativeAi", type: "web", dimensions: ["page", "device"], dataState: "final" });
    expect(normalize({ dimensions: ["page", "query", "device"] })?.dimensions)
      .toEqual(["page", "query", "device"]);
    expect(normalize({ dimensions: ["page", "query", "date"] })).not.toHaveProperty("siteUrl");
    expect(() => normalize({ scope: "generativeAi", dimensions: ["query"] })).toThrow("invalid_query_dimension");
    expect(() => normalize({ scope: "generativeAi", dimensionFilterGroups: [] })).toThrow("invalid_ai_query_filters");
    expect(() => normalize({ scope: "invalid" })).toThrow("invalid_query_scope");
    expect(() => normalize({ type: "webMultimodal" })).toThrow("invalid_query_type");
    expect(() => normalize({ dimensions: ["page", 42] })).toThrow("invalid_query_dimension");
    expect(() => normalize({ dimensions: ["device", "device"] })).toThrow("invalid_query_dimension");
    expect(normalizeQueryRequest(null)).toBeNull();
  });

  it("runs actual daily generator entry point with private AI data; never adds or publishes AI metrics", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "naru-gsc-ai-test-"));
    try {
      const period = {
        ...current,
        total: { clicks: 91, impressions: 666, ctr: 91 / 666, position: 10.4 },
        queries: [], pages: [], pageQueries: [],
      };
      const aiMetrics = { clicks: 41, impressions: 222, ctr: 41 / 222 };
      const fixture = {
        generatedAt: "2026-12-26T03:00:00Z",
        source: "Google Search Console API",
        dataState: "final",
        current14: period, previous14: { ...period, ...previous }, current28: period,
        generativeAi: {
          scope: "generativeAi", type: "web",
          current14: {
            ...current, status: "ok", total: aiMetrics,
            breakdowns: {
              pages: { status: "ok", rows: [{ keys: ["https://naru-career.com/articles/fixture"], ...aiMetrics }] },
            },
          },
          previous14: { ...previous, status: "no_rows", total: null, breakdowns: null },
        },
      };
      const input = path.join(dir, "fixture.json");
      const run = () => {
        fs.writeFileSync(input, JSON.stringify(fixture));
        execFileSync(process.execPath, [path.resolve("scripts/generate-gsc-daily-snapshot.mjs")], {
          cwd: dir,
          env: { ...process.env, GSC_SNAPSHOT_INPUT: input },
        });
        return {
          signal: JSON.parse(fs.readFileSync(path.join(dir, "data/gsc-signal.json"), "utf8")),
          artifact: JSON.parse(fs.readFileSync(path.join(dir, "tmp/gsc-daily-snapshot.json"), "utf8")),
          digest: fs.readFileSync(path.join(dir, "tmp/gsc-daily-slack.txt"), "utf8"),
        };
      };
      const output = run();
      expect(output.artifact.current14.total).toEqual(period.total);
      expect(output.artifact).not.toHaveProperty("generativeAi");
      expect(output.digest).toContain("総表示回数: 666");
      expect(output.digest).toContain("クリック: 91");
      expect(output.digest).toContain("表示 222 / クリック 41");
      expect(output.digest).toContain("/articles/fixture");
      expect(output.digest).toContain("重複計上しない");
      expect(output.signal).not.toHaveProperty("generativeAi");
      expect(output.signal).not.toHaveProperty("current14");
      expect(JSON.stringify(output.signal)).not.toContain("fixture");
      // A legacy bridge snapshot during deployment must report unavailable, not zero.
      delete (fixture as Partial<typeof fixture>).generativeAi;
      const legacy = run();
      expect(legacy.digest).toContain("今回未取得");
      expect(legacy.signal).toEqual(output.signal);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
