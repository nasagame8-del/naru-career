import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { summarizePageQueryBands, pageQueryBandDigest } from "./gsc-page-query-bands.mjs";

const row = (query: string, position: number, impressions: number, clicks: number) => ({
  keys: ["https://example.invalid/articles/band-test", query], position, impressions, clicks,
  ctr: impressions ? clicks / impressions : 0,
});

describe("private visible page-query rank bands", () => {
  it("assigns fractional boundary positions without overlap, and keeps unknown or duplicate rows explicit", () => {
    const rows = [
      row("a", 3, 10, 2), row("b", 3.1, 20, 1), row("c", 10, 15, 2),
      row("d", 10.01, 50, 0), row("e", 20, 10, 1), row("f", 20.01, 99, 1),
      row("g", 0, 6, 0), row("a", 3, 10, 2), { ...row("h", 1, 7, 0), keys: [] },
    ];
    const out = summarizePageQueryBands({ pageQueries: rows });
    expect(out).toMatchObject({
      returnedRows: 9, excluded: 2, maybeTruncated: false,
      top20: { rows: 5, impressions: 105, clicks: 6 },
      beyond20: { rows: 1, impressions: 99, clicks: 1 },
      unknown: { rows: 1, impressions: 6, clicks: 0 },
      total: { rows: 7, impressions: 210, clicks: 7 },
      bands: { "1-3": { impressions: 10 }, "4-10": { impressions: 35 }, "11-20": { impressions: 60 } },
    });
    expect(pageQueryBandDigest({ pageQueries: rows }, { pageQueries: [] }).join("\n"))
      .toContain("Top20内: 5行 / 表示 105 / click 6 / CTR 5.71%");
  });
  it("distinguishes missing data and successful empty rows", () => {
    expect(summarizePageQueryBands({})).toBeNull();
    const digest = pageQueryBandDigest({}, { pageQueries: [] }).join("\n");
    expect(digest).toContain("Top20内: 未取得 | 前期 0行 / 表示 0 / click 0 / CTR —");
    expect(digest).toContain("未取得を0として扱わない");
  });
  it("only reports band metrics in the private digest at the script entry point", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "naru-page-query-bands-"));
    try {
      const current = {
        startDate: "2026-01-01", endDate: "2026-01-14",
        total: { clicks: 9, impressions: 999, ctr: 9 / 999, position: 14 },
        queries: [], pages: [], pageQueries: [row("private-fixture", 8, 654321, 17)],
      };
      const previous = { ...current, startDate: "2025-12-18", endDate: "2025-12-31", pageQueries: [] };
      const input = path.join(dir, "fixture.json");
      fs.writeFileSync(input, JSON.stringify({
        generatedAt: "2026-01-20T00:00:00Z", source: "synthetic", dataState: "final",
        current14: current, previous14: previous, current28: current,
      }));
      execFileSync(process.execPath, [path.resolve("scripts/generate-gsc-daily-snapshot.mjs")], {
        cwd: dir, env: { ...process.env, GSC_SNAPSHOT_INPUT: input },
      });
      const digest = fs.readFileSync(path.join(dir, "tmp/gsc-daily-slack.txt"), "utf8");
      const signal = fs.readFileSync(path.join(dir, "data/gsc-signal.json"), "utf8");
      expect(digest).toContain("Top20内: 1行 / 表示 654321 / click 17");
      expect(digest).toContain("サイト総計への加算不可");
      expect(signal).not.toContain("654321");
      expect(signal).not.toContain("private-fixture");
      expect(signal).not.toContain("pageQueryBand");
      expect(JSON.parse(signal)).not.toHaveProperty("current14");
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
});
