# USER-SEO-AI-MEASUREMENT-20261226

- reportId: USER-SEO-AI-MEASUREMENT-20261226
- completedInstructionId: USER-SEO-AI-MEASUREMENT-20261226（SEO成長施策の直接承認）
- status: DRAFT_REVIEW / LIVE_AI_API_UNVERIFIED
- branch: `data/gsc-ai-measurement-20261226`
- base: c37c795f1ffe0b5bdd201799797de07e76c67e2e

## 実施内容

- Google Search Console API の 2026-12-09 新機能 `scope: "generativeAi"` を、認証済み Cloudflare の GSC フルスナップショットに追加。既存の日次処理は通常 Web 検索をそのまま集計し、生成AIは今期・前期の各確定14日間を別々の総計とページ・デバイス・日付で取得する。
- OIDC query bridge で `scope` を検証・転送し、通常 Web では device も許可する。生成AIには query / query filter / 平均順位を要求しない。通常 Web 総計との重複計上もしない。
- 返却行なし、明示的な scope 拒否、取得失敗、不正レスポンス、旧bridgeがscopeを無視して通常Web行を返した場合（position検出）、内訳部分失敗を別状態として扱う。APIエラーから通常Web値を代替採用しない。
- 生成AIの数値は既存の非公開 Slack digest のみに追加。公開 signal JSON・runner-localの通常Webスナップショットには生成AI数値を含めない。並行のプライバシー対応で公開リポジトリの raw Actions artifact アップロードを無効化してから本番反映する。
- 一般公開ページの見た目・記事・URL・CTA・通常Webの集計定義は変更しない。

## 根拠

- https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- https://developers.google.com/webmaster-tools/v1/searchanalytics/query

## テスト

- Node 24 / モックAPIによるローカル確認: 総計と内訳を個別取得、エラー・空行・scope無視の検出、bridge request validation、実際の日次generator（仮想FS）で生データの保存除外・Slack digest出力を確認。
- CI用Vitestにも上記ケースと実CLIのfixtureテストを追加。CI結果・本番の認証済みAPI実測値はマージとデプロイの確認段階で判定する。

## 変更ファイル

- `src/lib/gsc-generative-ai.mjs`
- `src/lib/gsc-snapshot-query.ts`
- `src/app/api/gsc-snapshot/route.ts`
- `scripts/generate-gsc-daily-snapshot.mjs`
- `src/lib/gsc-generative-ai.test.ts`

## 既知の問題・次の作業

- PRでは認証済み本番GSC APIは呼び出さない。実測はプライバシー対応のマージ、Cloudflare本番deploy完了の後に既存の日次スナップショットワークフローを再実行する。
- scopeが得られない日は「未取得」または該当状態を表示する。0件と故障を混同しない。生成AIと通常WebのCTR比較は別スコープの参考指標であり、順位や因果を推定しない。
- 本PRはDraft段階。masterへの直接push、merge、production deployは行わない。
