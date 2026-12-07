<!-- BEGIN:naru-production-infra -->
# NARU production infrastructure source of truth

2026-10-04以降、NARUの本番ホスティングは **Cloudflare Workers** が正本です。Vercelは本番判定・公開ゲート・プレビュー成功条件として使用しません。

- Production: `https://naru-career.com`
- Worker: `naru-career` / Broad Fuchsia
- Deploy source of truth: GitHub Actions `Deploy NARU to Cloudflare` on `master`
- `www.naru-career.com` はCloudflare Worker経由でapexへ308 redirect
- DNS authoritative nameservers: Cloudflare
- GSC/GA4 runtime auth: Cloudflare上のOAuth設定
- Contact: Cloudflare runtime + Resend。実送信・delivered確認済み
- IndexNow: アプリ側経路は正常。外部IndexNowの429 TooManyRequestsは公開ブロッカーにしない
- Vercelの自動ビルドは停止済み。Vercelのdeployment/statusが古い・失敗・未生成でも、それをNARU本番の失敗根拠にしない
- `Vercel Production`, `Vercel Preview`, `Vercel commit status`, `Vercel Cron` を新規の成功条件に追加しない
- 公開後の最終確認は、対象merge SHAのCloudflare deploy成功と `https://naru-career.com/articles/<slug>` の実レスポンス/表示で行う

古い手順・タスク・ドキュメントにVercel前提が残っている場合は、この節を優先してCloudflare前提へ読み替えてください。
<!-- END:naru-production-infra -->

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:naru-agent-handoff -->
# NARU ChatGPT ↔ Claude Code handoff

このリポジトリでは、ChatGPTとClaude Codeの受け渡しを `docs/agent-handoff/` で行います。

## 作業開始時

通常の開発指示を受けた場合でも、最初に以下を確認してください。

1. `docs/agent-handoff/NEXT_INSTRUCTION.md`
2. `docs/agent-handoff/REPORT.md`
3. 必要なら `docs/agent-handoff/README.md`

`NEXT_INSTRUCTION.md` にACTIVEなinstructionIdがあり、`REPORT.md` のcompletedInstructionIdと一致していない場合、その指示を現在の正式な作業指示として扱ってください。

## 作業終了時

作業結果は人間に長文コピペさせる前提にせず、必ず `docs/agent-handoff/REPORT.md` を更新してください。

REPORTには最低限以下を含めます。

- reportId
- completedInstructionId
- status
- branch
- 実施内容
- テスト結果
- 変更ファイル
- git diff概要
- 既知の問題
- 判断が必要な項目
- 推奨する次の作業

## Ownership

- `NEXT_INSTRUCTION.md`: ChatGPTが管理。Claude Codeは変更しない。
- `STATE.json`: ChatGPTが管理。Claude Codeは変更しない。
- `REPORT.md`: Claude Codeが管理。
- `HISTORY/`: 必要な節目のみ保存。

## Safety

- 同じinstructionIdを二重実行しない。
- 判断が必要なら推測で進めず `NEEDS_DECISION` としてREPORTに残して停止する。
- secrets/tokenをREPORTに書かない。
- master/mainへの直接push、PR作成、merge、production deployはNEXT_INSTRUCTIONに明示された場合のみ行う。
- SEO Editorの署名、QA、publish block、GitHub安全策を迂回しない。
<!-- END:naru-agent-handoff -->

<!-- BEGIN:naru-article-decoration -->
# 記事装飾

記事の見出し（H2の帯・H3・H4）と冒頭の囲みは、`src/app/globals.css` と
`src/components/LabeledBox.tsx` の共通実装で**全記事に自動適用**されます。
過去記事・今後の記事とも、通常のMarkdown見出しと既存frontmatterだけで同じ装飾になります。
記事ごとのCSS・クラス・色の指定は不要です。

本文中では `:::box ラベル` … `:::` でラベル付き囲みを使えます。
記法・使用例・使ってよい場面は [`docs/article-decoration.md`](./docs/article-decoration.md) が正本です。

- 要点・確認事項など、囲む意味がある箇所にだけ使う。
- 装飾のために文章を増やさない。囲むためだけの箇条書き・言い換えを作らない。
- 既存記事の本文へ `:::box` を一括挿入しない。
- 全リスト・全太字・全段落を自動で囲まない。
<!-- END:naru-article-decoration -->
