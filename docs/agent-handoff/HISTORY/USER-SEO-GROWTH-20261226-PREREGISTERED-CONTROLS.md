# USER-SEO-GROWTH-20261226 — optional preregistered matched comparison

- reportId / completedInstructionId: USER-SEO-GROWTH-20261226-PREREGISTERED-CONTROLS
- status: DRAFT_CI_PENDING
- branch: seo/preregistered-comparisons-20261226
- Scope: extend the existing private 7/14/28-day SEO experiment measurement only. No article, CTA, image, design, publication, query selection or existing run mutation. No Claude task. Root handles head-fixed CI/merge and live verification; current approved growth task is recorded in NEXT_INSTRUCTION.md.
- Input contract: optional `measurementPlan.comparisonPlan`; missing plan means no control group, and the legacy treatment measurement continues. Example (invented placeholders only, not actual NARU intervention):
```json
{
  "anchorDate": "2027-01-05",
  "comparisonPlan": {
    "registeredDate": "2027-01-04",
    "unchangedThrough": null,
    "pairs": [
      { "query": "example comparison query", "pages": ["https://naru-career.com/articles/example-control"] }
    ]
  }
}
```
- Before an intervention, use a stable PT anchor, nominate comparable untreated URL/query cohorts from pre-intervention GSC trends and the same intent/page type, and record the plan in Git **before** the intervention. The script validates declared date/scope but cannot independently prove that historical registration occurred or guarantee parallel trends. Never manufacture the plan retrospectively or modify initial control selection after looking at post data.
- After each checkpoint (and before measurement), review Git history, publication/intervention logs and relevant internal-link or site changes; only then extend `unchangedThrough` to the last verified unchanged PT date. If controls changed, overlapped the treatment, or were affected by the intervention, leave the checkpoint unverified; do not replace them using post data. The script does not infer unchanged status from post outcomes.
- Scope validation: pre-registered date strictly before pinned anchorDate/interventionDate, exact canonical HTTPS NARU page URL, explicit non-empty treated page/query scope, no overlapping control URL or normalized exact treatment query, no duplicate control query, at most eight control queries and five pages per query. Up to the verified unchanged date, GSC requests use exact query + explicit page list on identical seven-day PT baseline/checkpoint windows and finalized web data only. Capped, missing, suppressed or unavailable control pair rows are never inferred as observed zeroes; unconfirmed dates skip additional calls.
- Minimum evidence: four arm/window cells each have ≥50 observed impressions; click-growth/CTR comparisons additionally require ≥5 clicks in each cell. Zero or sparse baseline/post clicks suppress click-growth and CTR effects but can leave impression comparison descriptive. The thresholds are pragmatic screening floors for this small site, not statistical power/significance criteria.
- New local result: checkpoint `comparison` status plus descriptive proportional growth-rate difference (treatment growth% minus comparison growth% in percentage points) for impressions/clicks, absolute CTR-change difference in pp, direction label. No actual/raw control cell totals persisted or exposed. Existing treatment JSON measurements remain compatible and job-local; legacy missing controls explicitly labeled. Daily private Slack digest includes descriptive comparison/why unavailable for latest measured checkpoint, preserving existing treated summary. No new artifacts or raw public metrics and no historical artifact deletion. Correct use cannot establish causality, significance, parallel trends or no spillover (e.g., site-wide changes or seasonal query differences).
- Test results before CI: 9/9 Node tests pass through exact edited module (in-memory URLs due read-only local workspace); actual main path with fixture and mocked API/FS verified, including no serialized raw control cells and private Slack formatting. CI pending; real opted-in measurement cannot be verified before a future actual preregistered intervention and finalized unchanged windows. No current run opted in.
- Changed files: scripts/measure-seo-experiments.mjs, adjacent tests, private experiment Slack workflow, this report. Existing snapshot/bridge scripts, article files, public data and visual UI untouched.
- Next: exact-head CI and publish review. Future editors pre-register only legitimate comparisons before a known intervention, then verify unchanged control scope at 7/14/28-day checkpoints; do not claim A/B significance at current NARU scale.
