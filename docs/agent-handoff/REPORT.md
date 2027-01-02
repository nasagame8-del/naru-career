# USER-GSC-PRIVATE-POSITION-BANDS-20270102

- reportId / completedInstructionId: USER-GSC-PRIVATE-POSITION-BANDS-20270102
- status: IMPLEMENTED_PENDING_CI
- branch: `seo/private-page-query-position-bands-20270102`
- 実施内容: 既存14日Web page×query行の平均順位で境界を区切り、Top20内外、可視行合計、順位不明/除外を非公開日次Slack digestにのみ追加する。追加クエリなし。既存public signalとraw runner-localの処理/公開記事/UI/CTA不変。
- 変更ファイル: scripts/generate-gsc-daily-snapshot.mjs、src/lib/gsc-page-query-bands.mjs、同test、handoff。合成fixtureで境界・無効/重複・欠測・公開signal非流出を検証予定。CI未実行、実データ/増分クリックは未確認。
- 判断: QA失敗は修正、不合格のままマージしない。次の認証済み日次実行で非公開digestの出力を確認する。

---

# USER-GROWTH-TURNOVER-CONTAGION-LINK-ALTERNATE-20270102

- reportId / completedInstructionId: USER-GROWTH-TURNOVER-CONTAGION-LINK-ALTERNATE-20270102
- status: IMPLEMENTED_PENDING_CI_AND_PREVIEW
- branch: `editorial/growth-turnover-contagion-link-early-resignation-20270102`
- 実施内容: `content/articles/new-grad-early-resignation-career-plan.md` の短期離職が周囲に及ぼす影響の節末に既公開の連鎖退職記事への文脈内リンクを追加。1文のみ。既存画像・CTA・タイトル・日付・本文を維持し、新事実なし。先行PR #390は画像規格QA不足のため保留（ゲート変更なし）。
- 既存WebP4枚と本文3参照、リンク先本番のタイトル・canonicalを確認済み。最新head CI/preview・本番は未完、ゲート通過後のみマージする。
- 既知の問題: 検索・クリック効果未検証、公開時点を記録し7/14/28日観測する。次の作業はQA・本番確認。

---

# USER-IS-APTITUDE-REWRITE-20261227

- status: REWRITE_PENDING_QA
- branch: editorial/inside-sales-aptitude-skill-intent-20261227
- ユーザーの検索意図修正に従い、ISの適性を読者の既存スキルから理解できる内容へ変更。居酒屋・飲食店、販売、コールセンター、人材営業、店舗管理・事務の行動と営業への活かし方、話好き／聞き上手／人見知り・記録が得意な人、MBTIの具体的な例と注意点、実求人、面接の回答例。架空例と確認済み著者経験を区別。MBTIの公式倫理規定とタイプ説明を参考に、タイプで能力・職業適性を断定しない。
- 変更ファイル：content/articles/inside-sales-suitable-person.md、handoff。画像4枚、CTA既存設定、URL、公開日、共通デザインを維持。記事内に意味の一致する既存3画像を配置。初版#379は先の承認に基づき本番deploy成功。
- CI/preview自動検証、実際の表示確認と本番反映はこの記録時点で未完了。

---

# USER-SEO-GROWTH-INSIDE-SALES-20261227

- reportId / completedInstructionId: USER-SEO-GROWTH-INSIDE-SALES-20261227
- status: DRAFT_PENDING_CI_AND_DESIGN_REVIEW
- branch: editorial/growth-inside-sales-suitable-person-20261227
- 目的: 接客業の親記事と競合しない、インサイドセールス適性の検索意図へ展開。特徴の羅列ではなく、実在募集3件の担当範囲比較、架空のヒアリングと45秒の引き継ぎメモを用意。
- 変更: content/articles/inside-sales-suitable-person.md、対応画像4枚、data/article-runs/20261227-inside-sales-suitable-person-image-plan.md、handoff。既刊記事とCTAは未変更。
- AIによる事前事実確認: Salesforce公式のSDR/BDRの説明、HRBrainとダイニーの企業募集を2026-12-27に確認。雇用・選考通過や適性を保証せず。練習は架空、著者の新職場IS経験は書いていない。画像は承認済みNARUの既存パターンを参照して個別生成し文字・内容を確認、WebP規定サイズ。Human Fact Check/ユーザーデザイン確認・同head CI/Cloudflare preview成功前に本番反映しない。
- 前回#374は公開・インデックス登録済み。#377/#378は本番の内部リンク2本確認済み。今後マージは本番deploy完了を待って順に実施。
- 既知の問題: 公開前の段階、データ効果未測定。新規ページなので公開後7/14/28日で観測、因果断定を避ける。

---

# USER-SEO-GROWTH-CUSTOMER-SERVICE-LINKS-20261227

- status: IMPLEMENTED_PENDING_CI_AND_PREVIEW
- branch: `editorial/growth-customer-service-discovery-links-20261227`
- #374はデザイン承認後に2026-12-26公開・デプロイ済み。新記事への検索クローラと読者の導線を既刊1記事から1本追加する。
- 差分: `content/articles/second-new-grad-it-interview-questions.md` の未経験職種節。2本目は個別プレビューゲートを守るため別PRで実施する。新たな事実や画像・CTA、タイトル・日付の変更なし。
- CI・プレビュー・本番はこの記録時点未確認。公開後にGSCの7/14/28日を観測する。新規記事に公開前の比較窓はないため、因果・順位上昇を保証しない。公開指標のGit保存なし。

---

# NARU 成長SEO運用への転換 — 2026-12-26

- reportId / completedInstructionId: USER-SEO-GROWTH-20261226
- status: GROWTH_PIPELINE_DEPLOYED / COMPARISON_MERGED / ARTICLE_DESIGN_REVIEW
- branches: `seo/growth-priority-20261226`, `data/gsc-ai-measurement-20261226`, `seo/preregistered-comparisons-20261226`
- 対象: 生成AI検索の公式計測、検索機会の実測CTRベースの優先順位、検索意図重複の監査、事前登録した比較対象による観測。既存のUI・記事・CTAには技術PRで変更なし。

## 実装と検証

- PR #373: head `782459d968b2a6303643a0f8928a31fb86b7100a`、CI 51950543674 成功、merge `e10ac4705bce604235a1333cbcfa3978d9280b81`、Cloudflare deploy成功。観測された自サイト順位帯・端末CTRから増分クリック余地の方向性を試算し、週単位の競合URLと未カバー候補を抽出。公開JSONは従来どおり生指標なし。
- PR #372: head `48dac99acd407e6374a0fe8e18f600e9b91c4957`、CI 51950412359 成功、merge `f2780c2ed04f71eafa2c7d701d0ccbe3dc166f89`、Cloudflare deploy 51950879282 成功。公開後の認証済み日次取得 51950833056（取消jobをデプロイ後に再実行）成功。AI検索総計・ページ・端末・日付の計測、通常Web／AIの二重計上防止、順位帯・端末・時系列・coverageデータの取得を確認。
- PR #375: head `56dcd2db7a017599a1387cb09ee81db1fcf80eff`、CI 51951486695 成功、merge `cfe7e20f36597222212f96554ac90963e2d8ac47`。事前登録された変更なしの比較対象のみを使用し、確定7/14/28日で記述的な増減率・CTR差を計測できる。今後の実際の施策の対照群と観測窓が必要。次の既存定期実行で確認する。
- GitHubの公開Actions artifactにGSCの生指標をアップロードする処理を停止。日次実行で新規artifactが空、公開スナップショットに数値・AI指標がないことを確認。既存のアクセス制御されたSlack報告を継続。過去資料の削除はしていない。

## 変更ファイル・差分概要

詳細は次の独立レポート（変更ファイル、設計、検証、既知の制約）を参照。

- `HISTORY/USER-SEO-GROWTH-20261226-OPPORTUNITIES.md`
- `HISTORY/USER-SEO-AI-MEASUREMENT-20261226.md`
- `HISTORY/USER-SEO-GROWTH-20261226-PREREGISTERED-CONTROLS.md`

## 成長施策の次の実行

- 新規需要「接客業から転職」を対象とするPR #374は同headのCI・隔離Cloudflare preview成功、サムネ・本文画像3枚・本文・リンクを確認。デザイン承認待ち、未公開。別検索意図として接客業の適性、インサイドセールス適性、法人・個人営業の違いも調査候補。既存記事を無計画に改稿せず、各施策を事前登録した比較条件で観測する。新規記事を公開する場合は公開日を実際の日付に合わせる。
- プライバシーのため検索実数は公開文書に記録しない。流入増は観測後に判断し、成果・因果を保証しない。デザイン変更のみユーザー確認の継続、既存のCTA実験コホートを維持。Claude起動・master直接書込なし。

---

# NARU 全サイト Typography QA — 2026-10-04

- reportId: USER-TYPOGRAPHY-QA-20261004
- completedInstructionId: USER-TYPOGRAPHY-QA-20261004（ユーザー直接依頼。NEXT_INSTRUCTIONはIDLE）
- status: DONE_PENDING_REVIEW（PR未作成・master未反映）
- branch: `claude/funny-cray-auvl1x`

## 不自然改行の原因
1. 日本語は既定で全文字間が改行可能。見出し・カードに文節単位の改行指定がなく「制｜作実績」「考｜える」など熟語途中で割れていた。
2. `.editorial-title` とモバイル `.prose` の `overflow-wrap:anywhere`（+ `word-break:break-word`）。
3. `line-break` 未指定で句読点・小書き仮名の禁則が緩い（句読点行頭21件）。
4. 1024–1199pxで記事カードが3列＋サイドバーとなり、タイトル幅が約10字まで狭まっていた。
5. パンくずが記事タイトル全文を複数行で表示しH1と重複。フッターリンク列が768pxで狭すぎた。

## 共通ルール（globals.css）
- `html { line-break: strict }`。
- h1–h6 / `.jp-title` / フッターリンク: `word-break:normal; line-break:strict; overflow-wrap:normal; text-wrap:pretty`、`@supports (word-break:auto-phrase)` で文節改行。
- `overflow-wrap:anywhere` を全廃。`.prose` は `break-word`（1行を超える長いURL・英数字のみ折返し、通常英単語は割らない）。`pre` は横スクロール、表は既存の横スクロール維持。
- `.editorial-title`: `clamp(26px, 1.25vw + 22px, 33px)` / line-height 1.45。balanceも比較したが「切り替えた｜後」等が出たためprettyを採用。
- `.card-title`（一覧・関連記事・note）: 15–15.5px / 1.65 / 3行clamp。記事グリッドの3列化を1200px以上に変更（1024–1199pxは2列）。
- `.breadcrumb`: 1行・現在ページを省略表示（モバイル最大14em）。BreadcrumbJSON-LDは未変更。
- `.ui-nowrap`: カテゴリタグ。カテゴリタブは既存nowrap。日付は `time, .date-text` でnowrap。
- フッターナビ: md 3列→lg 3列（768pxは2列）。

## 日付フォント
- ユーザー提供の「YDW バナナスリップplus」（ymnk design works）を数字・`-/.:`・年月日のみにサブセットし `public/fonts/ydw-bananaslip-plus-date.woff2`（2.9KB）として追加。`unicode-range` で日付文字だけに適用。
- 適用先: 全 `<time>`（記事公開/更新日・カード・関連記事・更新履歴・note投稿）、診断結果の診断日、プライバシーポリシーの制定日/最終更新日（`<time>`で囲んだのみ、文言不変）。
- 既存の `font-mono` 指定を日付要素から外した。

## Visual QA（自動計測 + スクリーンショット）
- 17ページ × 375/390/430/768/1024/1440px。記事は短3・中3・長3本。
- 修正前: 孤立1–2文字行150件、句読点行頭21件。修正後: 孤立4件（「違い」「する」の2文字行2種、文節単位なので許容）、句読点行頭0、括弧孤立0、英単語分割0、要素はみ出し0、横スクロール0。
- カード高さ差: 1024/1440pxで0、375/768pxで最大25px。
- テスト: `tsc --noEmit` 成功、変更TSXのESLint成功、vitest 319件成功、`npm run build` 成功。

## 既知の問題・判断事項
- `auto-phrase` はChromium系のみ。Safari/Firefoxは `line-break:strict` + `text-wrap:pretty` の範囲で改善（文節改行はしない）。
- Chromeの文節モデル由来で「教材ど｜おり」「切り｜替える」が一部幅で残る。CSSのみでは解消不可（`<wbr>` 挿入は禁止のため未対応）。
- フォントのWeb埋め込み可否はymnk design worksの利用規約で最終確認してください（NEEDS_DECISION）。
- 変更禁止項目（タイトル文字列・本文・slug・metadata・JSON-LD・リンク・画像・日付値）は未変更。

## 変更ファイル
globals.css / articles/[slug]/page.tsx / articles/page.tsx / category/[slug]/page.tsx / privacy/page.tsx / shindan/_components/ResultContent.tsx / ArticleList.tsx / LatestNotePosts.tsx / Footer.tsx / public/fonts/ydw-bananaslip-plus-date.woff2

## 推奨する次の作業
- フォント規約確認後、PR作成→Cloudflareプレビューで実機（iOS Safari）確認。

## 2026-10-04 フォント・表記の追加調整

- ユーザー指定により、メディア共通フォントを Noto Sans JP / Noto Serif JP に統一。数字用の旧等幅フォントも Noto Sans JP に統一。
- CAREER GUIDE と重複 NOTE ラベルを削除。ABOUT THE AUTHOR、SHARE、NARU Point を日本語化。
- 検証: 変更した TSX の ESLint、Next.js 本番ビルド成功。ブラウザーで適用フォント・英文ラベル削除、375px表示で横溢れなしを確認。
- RPG診断独自の演出フォント、記事本文、ブランド名は今回のメディアUI調整の対象外。
# NARU Editorial Refresh — 2026-10-04

- reportId: USER-EDITORIAL-REFRESH-20261004
- completedInstructionId: USER-EDITORIAL-REFRESH-20261004（本タスクの直接依頼。既存の別タスクは実行していない）
- status: DRAFT_REVIEW / CLOUDFLARE_BUILD_UNVERIFIED
- branch: `ui/goodpatch-editorial-refresh`
- base: `63225d77da21b1c5aefc4c23a832112b7a4d281d`（取得時の最新master）

## 変更と Before / After

著者中心の大型Heroと縦並び一覧から、コンパクトなブランド紹介、3列の記事カード、右サイドバーへ変更。参考サイトの中央ロゴ、白いヘッダー、淡い背景、画像→カテゴリ・日付→タイトルの階層に寄せた。NARUのCream / Tea Green / Amberは維持。

- 共通の最大幅1200px、サイドバー272px、間隔36px。記事本文は1440px画面で740px。
- 1024px以上で3列＋サイドバー、640〜1023pxは2列、639px以下は1列。
- サイドバーは診断、転職ガイド、著者紹介の順。モバイルでは6記事の後に診断とガイドへのリンク。
- 記事本文17px / 1.95、モバイル16px / 1.95。H1はSans Serifの26〜38px。H2は細い緑の左罫線。
- フッターはTea Greenの複数列。既存リンク・広告表記・survey計測を保持。
- カテゴリの読む順番と「まず読むべき記事」、絞り込み、人気順・おすすめ順、展開・折り畳みを維持。
- 内蔵imagegenでオリジナルの診断用イラストを生成。900×600 WebP、88,494 bytes。既存記事画像は変更していない。

## 参考分析

https://goodpatch.com/blog と /blog/2026-09-sokai を1440 / 768 / 375pxで目視確認。録画56秒もフレーム抽出して確認した。デスクトップは中央ロゴと下段ナビ、画像主体の3列カード＋バナーサイドバー。タブレットは2列、スマホは1列で本文を広く使う。カードには大きな枠線や強い影がなく、記事詳細は白い読み物の面と右サイドバーで構成される。ロゴ・文章・画像・ソースコードは転用せず、レイアウトと情報の階層を参考にした。

## 検証結果

- `npm ci`: 成功、依存追加なし。
- `npm test`: Windows sandboxでesbuildの親ディレクトリ列挙が拒否され起動失敗。そのためリポジトリ設定は変えず、同等の一時ESM設定（同じalias、include、node環境）と`--configLoader native`で実行。Vitest 17ファイル / 293件成功。
- package.jsonの残りのNodeテスト6ファイル: 45件成功。合計338件。
- `npx tsc --noEmit`: 成功。
- 変更した全TSXへのESLint: 成功。
- `npm run lint`: 既存の未変更ファイルに61 errors / 12 warnings。主にscriptsのCommonJS require、内部ダッシュボード等。UI改修による新規指摘なし。
- `npm run build`: 成功。Turbopack、本番132ページ生成。最終変更後にも再実行して成功。
- `npm run build:cloudflare`: WindowsでOpenNextがopen-next.config.tsを解決する前に親フォルダのAccess deniedで停止。Cloudflareビルド成功とは扱っていない。設定・ワークフローは未変更。
- 開発画面: 初回Turbopackの子プロセス起動が権限で停止。バンドルNode＋Webpackで再起動してQAを完了。以降の新規ブラウザエラーなし。
- Home、Articles、Category、記事2本、About × 375 / 430 / 768 / 1024 / 1440px: ページ全体の横はみ出し・読み込み済み画像の破損なし。
- 1440px: 本文740px、サイドバーはスクロール2000px時もtop24px。表・本文・フッターを目視確認。
- モバイル: タイトル、カード、本文、CTA、フッターを目視確認。サイドバー非表示。
- Articles: カテゴリで4件に絞り込み、人気順・おすすめ順のpressed状態、12→58件展開→12件に戻る操作を確認。
- Home: 12→58→12件を確認。キーボードTabによるフォーカス枠も確認。
- 変更前後のHTML比較: 記事2本 / category / articles / aboutのmetadata・canonical・JSON-LD・prose HTMLが完全一致。
- `content/`、既存記事画像、`src/lib/`、診断、計測、SEO/Editor、依存、Cloudflare設定に差分なし。

## 変更ファイル

- `src/app/articles/[slug]/page.tsx`
- `src/app/articles/page.tsx`
- `src/app/category/[slug]/page.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`
- `src/components/ArticleBrowser.tsx`
- `src/components/ArticleList.tsx`
- `src/components/CategoryNavBar.tsx`
- `src/components/CategoryTabs.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/HeroSection.tsx`
- `src/components/LatestNotePosts.tsx`
- `src/components/EditorialSidebar.tsx`
- `src/components/MobileCareerCTA.tsx`
- `public/images/editorial/career-discovery.webp`

- `docs/agent-handoff/REPORT.md`（この報告を追記）

## 残課題・判断が必要な項目

Cloudflare用ビルドをLinux/CI環境で確認すること。全体Lintの既存指摘は別作業。実画面の見た目はユーザー確認待ち。masterへのpush、merge、本番deployは行っていない。

## 推奨する次の作業

Draft PRでデザイン確認後、Cloudflareビルドを検証してからマージ判断。

---

# Article 59 preview preparation — 2026-10-04

- reportId: USER-ARTICLE-59-PREVIEW-20261004
- completedInstructionId: USER-ARTICLE-PREVIEW-20261004
- status: PREVIEW_DEPLOYMENT_IN_PROGRESS
- branch: article-factory/2026-10-04-59-tutorial-portfolio
- 実施内容: User images archived to Drive, four metadata-free WebPs reflected on this article PR and byte/blob readbacks matched. Added isolated Cloudflare preview workflow with a unique non-production worker name, read-only requests and noindex headers.
- テスト結果: Image-stage CI completed/success. Internal article slugs exist on master; three body references/alt match images; no raw bold markers. Current-head Cloudflare build and browser QA will be recorded in selected-queue after completion.
- 変更ファイル: Article Markdown and run records, four public WebPs, .github/workflows/cloudflare-article-preview.yml, this report.
- git diff概要: New article and images; preview deployment workflow only. No production merge.
- 既知の問題: Human fact check and user visual approval remain pending. The previous fact record describes the initial pre-image stage.
- 判断が必要な項目: User visual approval of current article preview before publication.
- 推奨する次の作業: Verify preview deployment and rendered PC/mobile article, record latest SHA and URL in selected-queue, then request user visual review.

---

# Claude Code Report

## REPORT-011 — /about の「よくある質問」を削除

- reportId: `REPORT-011`
- completedInstructionId: `USER-ABOUT-REMOVE-FAQ-2026-10-03`（ユーザー直接依頼。NEXT_INSTRUCTIONはIDLE）
- status: `DONE`
- branch: `claude/inspiring-cerf-3odtbm`（PR未作成）
- 実施内容: `src/app/about/page.tsx` から「よくある質問」見出し・アコーディオンUI・`aboutFaqs` データ・FAQPage構造化データ（JSON-LD）を削除。表示されないFAQをJSON-LDに残すとリッチリザルトのガイドライン違反になるため一緒に削除。Person / Breadcrumb のJSON-LDは維持。
- テスト結果: tsc exit 0、eslint src/app/about エラー0、vitest 288件pass。
- 変更ファイル: `src/app/about/page.tsx`, `docs/agent-handoff/REPORT.md`
- git diff概要: about/page.tsx から約50行削除（追加なし）。
- 既知の問題: なし。
- 判断が必要な項目: なし。
- 推奨する次の作業: master へ取り込み後、本番の /about でFAQ非表示を確認。

## REPORT-010 — ブランドカラー統一・診断SEO整理・既知不具合の修正

- reportId: `REPORT-010`
- completedInstructionId: `USER-SITE-AUDIT-FOLLOWUP-2026-10-01`（ユーザー直接依頼。INST-004は未着手のまま）
- status: `DONE`（resume-template の配布ファイルのみ判断待ち）
- branch: `claude/article-tag-fix-c7w0z4`（PR未作成）
- 実施内容:
  - `6c3fe1e` fix: align NARU brand colors — globals.css のトークンを Tea Green #1F6F66 / Amber #B5691B に変更（primary/-soft/-hover、accent、amber、amber-ink）。診断UI（shindan.css の --primary/--gold と直書きのブランド色、紙吹雪、TYPE_COLORSのフォールバック）も同様。雑記カテゴリは Tea Green と見分けがつかなくなるsageから補助色ネイビーへ。
  - `84614e6` fix: separate diagnosis result and type SEO — /types/* は index,follow・self canonical・OG/Twitter・sitemap掲載。/shindan/result/* は noindex,follow・self canonical・sitemap非掲載、/types/{slug} への導線を2箇所（既存リンクをnext/link化＋解説の後に追加、イベント名は既存の to_type_hub）。
  - `7720660` fix: broken resume template link and article FAQ — /members/resume-template のリンク先 docx が存在しないため「現在ダウンロードできません（準備中）」表示＋お問い合わせ導線に変更。agent-not-recommended の inlineFaq.heading を現行H2「実際に使って感じた、転職エージェントの本音」に修正し、全記事のinlineFaqが配置されることを確認するテストを追加。
  - `09d914c` fix: refine navigation and category visual states — 上部ナビ選択中の下線をAmber（Tea Green上で約1.1:1）からクリーム（amber-soft、約5:1）へ。カテゴリページの番号バッジを塗りつぶしからカテゴリ色の枠線スタイルへ統一。
- テスト結果: vitest 267件pass・node --test 43件pass、tsc exit 0、eslint src エラー0（警告6件はinternalの既存）、next build 成功。Chromiumで / /articles 記事2件 /category/taiken /category/zakki /shindan /shindan/result/wizard /types/wizard /members/resume-template /about を375/390/430/768/1024/1440pxで確認（66通り）し、横スクロール・文字切れ・console error・hydration error なし（外部のGoogle Fonts/GTMはサンドボックスのTLSで読めないため除外）。HTML上で /types/wizard は `index, follow`＋self canonical、/shindan/result/wizard は `noindex, follow`＋self canonical、sitemapは /types/* 16件・/shindan/result/* 0件。
- GA4: template_download（word/pdf）・to_survey はクリック1回につき dataLayer に1件ずつ。cta_click の重複なし。
- 変更ファイル: src/app/globals.css、src/app/shindan/{shindan.css,_components/MatchConfetti.tsx,_components/ResultContent.tsx,result/[slug]/page.tsx,result/[slug]/opengraph-image.tsx}、src/app/types/[slug]/page.tsx、src/lib/categories.ts、src/components/CategoryNavBar.tsx、src/app/category/[slug]/page.tsx、src/app/members/resume-template/page.tsx、content/articles/agent-not-recommended.md（frontmatterのinlineFaq.headingのみ）、src/lib/articles.test.ts、本レポート。
- 旧カラーを残した箇所: 診断UIの羊皮紙・インク系の中間色（#35251f 等）、タイトルロゴ画像（赤・金の画像素材）、16タイプ固有の色（TYPE_COLORS）、/types の見出しバー（向いている／注意などの意味色）、OG画像のネイビー背景、状態表示のsage（AI面接チェックの「把握済み」）。いずれもブランドのprimary/accentではないため。
- 判断が必要な項目（NEEDS_DECISION）: 会員ページで配布する docx。リポジトリ内の docx は記事で無料配布している `public/downloads/職務経歴書テンプレート_NARU.docx` のみで、ページの説明（実際に使った職務経歴書ベース）とは内容が近いが、note有料購入者向けの「NARU配布用」ファイルと同一かは確認できない。同じでよければリンク先をそのファイルに、別ファイルなら `public/members/files/resume-template-naru.docx` に配置すればリンクを戻せる。
- 推奨する次の作業: 上記docxの決定、PR作成とPreviewでの目視確認。

---

## REPORT-009 — サイト全体監査・AIコーディング臭除去

- reportId: `REPORT-009`
- completedInstructionId: `USER-SITE-AUDIT-2026-10-01`（ユーザー直接依頼。INST-004は未着手のまま）
- status: `DONE`（判断事項あり）
- branch: `claude/article-tag-fix-c7w0z4`
- 実施内容:
  - P0: ルートlayoutの `canonical: "/"` が canonical未設定ページ（/shindan, /types/*, /shindan/result/*, 404）へ継承されていた問題を解消し、各ページに自己canonicalを設定。robots.txt で個別許可botに非公開パスのdisallowが効いていなかった問題を修正（/api/ も追加）。本文の箇条書きが無印になっていた問題（preflightのlist-style消去）を修正。日本語の括弧に隣接した `**` が太字にならず記号ごと消えていた11箇所を太字化。`## よくある質問` 以降を末尾まで削除していたため2記事で後続セクション（おすすめエージェント）が消えていた問題を修正。目次の `&#x26;` 表示、カテゴリページFAQの色崩れ、AI面接チェックの `&#10003;` 文字列露出、関連記事の "thumb" 表示、エージェント診断の「準備中」ボタンを修正。ガイド/会員ページのタイトル `| NARU | NARU` 重複を修正。
  - P1: 表を横スクロール対応（1文字ずつ折り返す崩れを解消）、blockquote/h4スタイル追加、モバイルのH2サイズ調整、5ステップのフロー図がPCで本文幅をはみ出す問題を修正、記事メタ行の折り返し、ヒーロー画像のwidth/height/sizesを実ファイル比率に合わせる、診断バナーの初回判定・safe-area・設問数の誤表記（5問→/shindanは20問）を修正、カテゴリページの重複カテゴリナビを削除、目次の開閉表示。a11y: skip link、nav/パンくずのaria-label・aria-current、time dateTime、装飾SVGのaria-hidden、診断の選択肢aria-pressed・progressbar、ネストした<main>の解消、カテゴリタグ文字色のコントラスト改善（amber-ink/sage-ink追加）、全体のprefers-reduced-motion対応。
  - P2: カテゴリ配色・slug対応表の6重複を `src/lib/categories.ts` の theme / getCategoryTheme / getCategorySlug に集約。CategoryNavBar（全ページのクライアントコンポーネント）にCATEGORIES全体（説明文・FAQ）を送らないようlayoutから必要分だけ渡す形に変更。SurveyLink/TemplateDownloadをServer Component化し計測をCtaTrackerの `data-track-event` に一本化（ダウンロード時のcta_click二重計上を解消）。
  - P3: カード・バナーのhover浮き上がり/影/画像ズーム、glass(backdrop-blur)、glow影、NARU Pointの装飾三角と星アイコン、診断の装飾アイコン列、noteボックスの絵文字、診断画面の設計履歴コメント、ページ内の自明なJSXコメントを削除。角丸をrounded-lgに統一。ホームの重複した適職診断CTA（3つ目）を削除。診断の所要時間表記を「約2分」に統一。
- テスト結果: `npm test` vitest 266件pass・node --test 43件pass、`npx tsc --noEmit` exit 0、`npx eslint src` エラー0（警告6件は internal ダッシュボードの既存未使用変数）、`npm run build` 成功。Chromiumで / /articles 記事3本 /category/zakki /category/industry-guide /about /agent-diagnosis /glossary を375/390/430/768/1024/1440pxで確認し横スクロール0。console errorはサンドボックスで外部（Google Fonts/GTM）の証明書が通らないものだけ。全52記事の本文HTMLを修正前後で比較し、差分は意図した太字11箇所・復活した2セクション・目次1件・非表示インラインFAQ1件のみ。
- 変更ファイル: src/app/{layout,page,robots,sitemap,globals.css}、src/app/articles/{page,[slug]/page}.tsx、src/app/category/[slug]/page.tsx、src/app/guides/second-new-grad-complete-guide/page.tsx、src/app/members/resume-template/page.tsx、src/app/privacy/page.tsx、src/app/shindan/{layout.tsx,shindan.css,_lib/data.ts,result/[slug]/page.tsx,result/[slug]/opengraph-image.tsx}、src/app/types/[slug]/page.tsx、src/components/{AgentDiagnosis,AiInterviewCheck,ArticleBrowser,ArticleList,CategoryNavBar,CategoryTabs,CtaTracker,DiagnosisBanner,FAQSection,Footer,Header,HeroSection,LatestNotePosts,ShareButtons,SurveyLink,TableOfContents,TemplateDownload}.tsx、src/lib/{articles,articles.test,categories}.ts、package.json、package-lock.json、本レポート。削除: src/components/ArticleCard.tsx、src/components/MiniAltoBoxes.tsx、public/{file,globe,next,vercel,window}.svg、依存 satori。
- SEOへの変更: URL・slug・記事タイトル・H1・記事本文は無変更。canonical は「誤って / を指していたページ」を自己参照に修正したのみ（既存の正しいcanonicalは無変更）。og:locale/siteName/url/authors/section、カテゴリページのOGを追加。sitemapに /privacy と /types/* を追加、カテゴリのlastModifiedを記事の最新更新日に。robotsのdisallow修正。/articles の description に「雑記」を追記。ホームのPICKUPラベルをh2化。ガイド・会員ページのtitle重複修正。記事のFAQPage構造化データから、画面に表示されていないインラインFAQ（agent-not-recommended の1件）を除外。
- 既知の問題: agent-not-recommended.md の inlineFaq.heading「「やめたほうがいい」と感じた瞬間は、正直あった」に一致するH2が無く表示されない（記事側の修正が必要）。/members/resume-template のリンク先 `/members/files/resume-template-naru.docx` が存在しない。Google Fontsを afterInteractive のスクリプトで読み込んでおりFOUT/CLSが出る（next/font移行はビルド時の外部取得を伴うため未実施）。internal ダッシュボードのlint警告は対象外として未修正。
- 判断が必要な項目（NEEDS_DECISION）:
  1. ブランドカラー: 依頼文の Tea Green #1F6F66 / Amber #B5691B と、現行サイトCSSの primary #7A3E2E（ブラウン）/ amber #D29A4A が一致しない（画像生成プロンプトは前者）。「ブランドカラー変更禁止」と矛盾するため配色は変更していない。どちらを正とするか決定が必要。
  2. /shindan/result/* と /types/* が同じ16タイプを扱い内容が重複。result を noindex か /types へのcanonicalにするか。
  3. 未参照のpublic画像（logo-icon.png、logo-wordmark-original.png、images/backgrounds/*、shindan の未使用素材、monster-*.png など）。外部参照の可能性があるため削除していない。
  4. 記事内の `cta-button` を内部リンク（エージェント比較を見る等）にも使っており cta_click 計測に混ざっている。計測仕様の変更になるため未変更。
- 推奨する次の作業: 上記判断事項の決定、next/font への移行検討、agent-not-recommended の inlineFaq 見出し修正、resume-template の docx 配置、PR作成とPreviewでの目視確認。

---

## REPORT-008 — 未定義カテゴリ「転職ノウハウ」の修正と「雑記」カテゴリ追加

- reportId: `REPORT-008`
- completedInstructionId: `USER-ARTICLE-CATEGORY-FIX-2026-10-01`（ユーザー直接依頼。INST-004は未着手のまま）
- status: `DONE`
- branch: `claude/article-tag-fix-c7w0z4`
- 実施内容: 記事 `new-grad-early-resignation-career-plan` に未定義カテゴリ「転職ノウハウ」が入っていたため、新カテゴリ「雑記」（`/category/zakki`）を追加して主カテゴリを雑記に変更。frontmatterに任意項目 `subCategories` を追加し、同記事を「業界解説」にも掲載。カテゴリページ・記事一覧の絞り込み・関連記事は `ArticleMeta.categories`（主カテゴリ＋subCategories）で判定する。ナビ・タグ色（新色 sage）・パンくずに雑記を追加。SEO Editor / Article Factory のカテゴリ許可リストにも雑記を追加。
- テスト結果: `npm test` 261件pass、`npx tsc --noEmit` exit 0、変更ファイルのESLint エラー0（既存warning 1件）、`npm run build` 成功。ビルド出力で同記事が `/category/zakki` と `/category/industry-guide` の両方に出ることを確認。
- 変更ファイル: `content/articles/new-grad-early-resignation-career-plan.md`, `src/lib/articles.ts`, `src/lib/categories.ts`, `src/app/category/[slug]/page.tsx`, `src/app/articles/[slug]/page.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/components/ArticleBrowser.tsx`, `src/components/ArticleCard.tsx`, `src/components/ArticleList.tsx`, `src/components/CategoryNavBar.tsx`, `src/lib/article-factory/constants.ts`, `src/lib/article-factory/safety.test.ts`, `src/lib/seo-editor/markdown.ts`, `src/lib/seo-editor/schemas/write.ts`, 本レポート。
- git diff概要: カテゴリ定義・型の拡張、複数カテゴリ掲載（subCategories）対応、該当記事のfrontmatter修正。safety.testの「未知カテゴリ」例を「転職ノウハウ」に変更。
- 既知の問題: Article Factory の候補生成でもAIが「雑記」を選べるようになった。SEO Editor / Article Factory はまだ `subCategories` を生成・編集しない（手動で設定）。
- 判断が必要な項目: 雑記カテゴリの説明文・FAQ・色（#5E7F68）は仮置きのため必要に応じて調整。
- 推奨する次の作業: masterへのPR作成・レビュー後にマージ。

---

## REPORT-007 — 記事画像4枚のDrive受け渡し

- reportId: `REPORT-007`
- completedInstructionId: `USER-TWO-TOUCH-2026-09-24`
- status: `BLOCKED`（新規記事PRでの画像受領から公開まで未検証）
- branch: `feature/article-factory-two-touch-flow`
- pr: `#21`（Draft、master未マージ）
- 実施内容: 記事ごとのDriveに `image-prompts.md` と `images/` を用意する手順、4枚のWebP変換・メタデータ除去・上書き防止、生成画像プランのDrive案内を追加。PR作成イベントによる受け渡し準備と、Openな記事PRのDrive画像を定期確認するタスクを設定した。記事38の既存Drive画像1枚について読み取り可能なファイル参照を確認。
- テスト結果: `npm test` 232件pass、`npx tsc --noEmit` exit 0、変更したJS/TSファイルのESLint exit 0。PR #21のVercel commit statusはsuccess。
- 変更ファイル: `docs/article-factory-two-touch.md`, `docs/article-factory.md`, `package.json`, `scripts/prepare-article-images.mjs`, `scripts/prepare-article-images.test.mjs`, `src/lib/article-factory/markdown.ts`, `src/lib/article-factory/markdown.test.ts`, 本レポート。
- git diff概要: 画像準備スクリプトとテスト、画像プランとDrive手順の更新、運用結果の記録。記事本文と本番設定は無変更。
- 既知の問題: 画像4枚のDriveダウンロード→バイナリPR書き込み→Preview実ブラウザ監査→Production確認は実記事で通し検証していない。定期確認は最大毎時であり、Drive webhookやVercel Workflowへの無人連結ではない。作業ブランチは本番へ未反映。
- 判断が必要な項目: 次の記事PRでの実測前に安全ゲートを緩めないこと。Draft PRのレビューと統合は別途必要。
- 推奨する次の作業: PR #21のレビュー、実際の次の記事でDrive画像4枚を使う経路を検証し、失敗箇所を修正する。全ゲートの成功が確認できるまで自動公開完了と報告しない。

---

## REPORT-006 — Article Factory API cost controls

- reportId: `REPORT-006`
- completedInstructionId: `USER-COST-CONTROL-2026-09-23`
- status: `PR_READY`
- baseBranch: `master`
- baseCommit: `7dd6b545924f810f0b3704a426d5ab246f259ebd`
- API generation calls during implementation: **0**

### Summary

- `gpt-5.5` は本文執筆だけに限定した。
- 候補生成・Web調査・主張マッピング・構成・内部リンク・出典修復は、既定で `gpt-5-mini` を使う。
- `ARTICLE_FACTORY_MODEL_LIGHT` と `ARTICLE_FACTORY_MODEL_RESEARCH` で個別に上書き可能。
- `no credits remaining` / `insufficient_quota` / billing hard limit / API key不正は `FatalError` とし、Workflowの無駄な再試行を止めた。
- Structured OutputsとWeb検索の各呼び出しについて、本文・prompt・secretを含めず、モデル名とtoken数だけを `[openai-usage]` としてVercel Logsへ出す。
- QA、安全ゲート、自動公開フラグ、記事本文は変更していない。

### Verification

| 項目 | 結果 |
|---|---|
| 新規モデル/エラー方針テスト | 13 passed |
| 全テスト | 218 passed / 0 failed |
| `npx tsc --noEmit` | exit 0 |
| article-factory + OpenAI wrapper lint | exit 0 |
| `npm run build` | exit 0、22 steps / 1 workflow、108ページ |
| flow bundle | `process.env` / `openai` / Node builtin すべて0 |
| `content/articles/**` | 差分0 |

### Remaining risk

- 実APIを使う成功パスは、OpenAI APIクレジット追加後にのみ確認できる。
- 料金のドル換算は価格改定があるためコードへ固定せず、token数を観測可能にした。次回1記事の実測後に上限値を決める。

---

- reportId: `REPORT-005`
- completedInstructionId: `INST-004-REVIEW-FIX`（REPORT-004後の独立レビュー指摘3点。ユーザーからの直接指示。NEXT_INSTRUCTION.md の INST-004 は REPORT-004 で完了済みのため二重実行ではない）
- status: `PR_READY`
- branch: `agent/new-article-autopilot`
- baseBranch: `master`
- pr: `#15`
- reviewedHead: `76a1892`
- fixCommit: `c626919e04c42512c9349ccb4ac96e7b77af01f7`（このREPORTはその直後のコミットで追加）
- verifiedAt: `2026-09-22`
- environment: Node v20 / npm 10 / workflow@4.8.9 / next 16.2.10

## Summary

| # | 指摘 | 対応 | 結果 |
|---|---|---|---|
| 1 | `"use workflow"` 内で `isAutoPublishAuthorized()` が `process.env` を読む | `stepIsAutoPublishAuthorized()`（`"use step"`）へ移動。純粋定数を `constants.ts` に分離 | 生成 flow バンドルの `process` 参照 **6件 → 0件** |
| 2 | 再実行前の古い failure/pending が最新 success より優先される | 同一チェックごとに日時→IDで最新を明示選択。Vercel の match を発行元+正確な context に限定 | 回帰テスト追加 |
| 3 | デプロイ履歴を平坦化し古い failure で失敗扱い / Preview success を本番成功扱い | 最新 production deployment の最新 status のみで判定。Preview フォールバック削除 | 回帰テスト追加 |

安全ゲートは弱めていない。変更はいずれも「誤ブロックを解消」または「誤合格を防止」の方向で、後者（Vercel matchの厳格化・Previewフォールバック削除・検証ジョブの発行元限定）はゲートを**強化**している。

## 1. Workflow 本体から環境変数を排除

### インストール済みドキュメントの確認

- `node_modules/workflow/docs/api-reference/workflow-globals.mdx`:
  workflow 関数は Node.js VM 内で動く。`process.env` は「開始時点の凍結スナップショット」としては読めるが、
  Node.js コアモジュール・グローバル `fetch`・タイマー・`Buffer` は使用不可。`Date.now()` / `new Date()` は論理時計で決定的。
- `docs/how-it-works/code-transform.mdx`: workflow コードは flow バンドルに文字列として埋め込まれ VM で実行、
  step 本体は step バンドル側に置かれ workflow 側ではスタブ化される。

`process.env` はドキュメント上は読めるが、指示どおり workflow 本体は step から受け取った値だけを使う構造にした。

### 変更

- `src/lib/article-factory/constants.ts`（新規）: `SITE_URL` / `ARTICLE_RUN_DIR` / `WAIT` / `TOPIC_SCOPE` / `LIMITS` など
  **リテラルのみ・import なし・process なし**の定数。
- `config.ts`: 上記を再exportして既存の import 経路を維持。env 依存の値（モデル名・GitHub repo/base branch・自動公開フラグ）だけが残る。
- `safety.ts`: `./config` → `./constants`（`canAutoPublish` が workflow 本体から直接呼ばれるため）。
- `workflow.ts`: `stepIsAutoPublishAuthorized()` を追加し、workflow 本体は返された boolean だけを `canAutoPublish()` に渡す。

### 生成結果での監査（`npm run build` 後の `src/app/.well-known/workflow/v1/flow/route.js`）

| 項目 | 修正前 | 修正後 |
|---|---|---|
| `process.env.*` 参照 | 6（ARTICLE_FACTORY_AUTO_PUBLISH / _MODEL / _MODEL_LIGHT / SEO_EDITOR_MODEL / _GITHUB_REPO / _BASE_BRANCH） | **0** |
| `process` トークン（ファイル全体） | — | **0** |
| 同梱される article-factory モジュール | config / markdown / safety / workflow | **constants** / markdown / safety / workflow |
| `require(` / `Buffer` / `fetch(` / `node:` / `setTimeout` / openai / api.github.com | — | すべて 0 |

- `SITE_URL`・`WAIT`・`ARTICLE_RUN_DIR` は `constants.ts` のリテラルで、実行環境で値が変わらないため workflow 本体で使用して安全と判断（バンドル内でもリテラルとして埋め込まれていることを確認）。
- workflow 本体から直接呼ぶ通常関数 `phaseEvent` / `buildArticleMarkdown`（markdown.ts）/ `canAutoPublish`（safety.ts）も process・Node API・外部API参照なし。`new Date()` はドキュメント上決定的。
- step バンドルに **16 step**（新規 `stepIsAutoPublishAuthorized` を含む）、flow バンドルに `newArticleWorkflow` が登録されていることを確認。

## 2. CIチェック再実行時の古い結果を無視

### 実APIで利用できるフィールド（実装で使用）

- Check Runs（`GET /commits/{sha}/check-runs?filter=all`）: `id`, `name`, `status`, `conclusion`, `started_at`, `completed_at`, `app.slug`
  - API既定の `filter=latest` に依存せず全試行を取得し、自前で最新を選ぶ。
- Commit Statuses（`GET /commits/{sha}/statuses`）: `id`, `context`, `state`, `created_at`, `creator.login`
  - combined status（`/status`）は `creator` を含まないため、全履歴の `/statuses` に変更。

### PR #15 の実データで確認した Vercel の形

- commit status: `context: "Vercel"`, target_url が vercel.com のデプロイ（Preview の実結果）
- check-run: `"Vercel Preview Comments"`（コメント機能。デプロイ結果ではない）

旧実装の `/vercel/i` では **"Vercel Preview Comments" の success だけで Vercel Preview 合格になり得た**（実在する誤合格経路）。

### 判定ルール（`checks.ts`）

- `latestPerCheck()`: (出どころ, 発行元, 名前) ごとに最新1件だけ残す。
  `compareRecency()` は両方の日時が有効で異なれば日時、同時刻・日時不明なら ID（単調増加）で比較。配列順には依存しない。
- Vercel Preview: `isVercelDeploymentCheckName()`（`Vercel` または `Vercel – <project>`）かつ
  commit status の `creator.login === "vercel[bot]"` または check-run の `app.slug === "vercel"`。
- article-factory-validation: **GitHub Actions（`app.slug === "github-actions"`）の check-run のみ**。同名の commit status では合格しない。
- 同じ必須チェックに check-run と commit status の両方が該当する場合は、**両方の最新が success** の場合のみ合格（競合時は安全側）。
- 両方の必須チェックが最新状態で success のときだけ `passed`。

## 3. 本番デプロイの古い失敗履歴を無視

- `getDeploymentStatusesForSha()` は平坦化をやめ、deployment ごとに `{ id, environment, createdAt, statuses[{ id, state, createdAt, environmentUrl }] }` を返す。
- `evaluateDeployment()`:
  1. `isProductionEnvironment()`（trim + 大文字小文字無視、`Production – <project>` も可）で production のみ抽出
  2. 最新 deployment を created_at → ID で選択
  3. その最新 status を created_at → ID で選択
  4. `success` → succeeded（URL返却）/ `failure`・`error` → failed / `inactive` → failed（置き換え済みで確認不可）/ status 未登録・pending・queued・in_progress → pending（期限超過で timeout）
- **旧実装の「production が無ければ全環境で判定」フォールバックを削除**（Preview success が本番成功になっていた）。
- `published: true` と本番URLは workflow 上 `deploy.state === "succeeded"` の分岐でのみ返る（既存構造のまま、判定元が上記に変わった）。

## テスト結果

| コマンド | 結果 |
|---|---|
| `npm ci` | 成功 |
| `npm test` | **169 passed / 0 failed**（5 files）。REPORT-004 時点 141 → +28 |
| `npx tsc --noEmit` | エラー 0 |
| `npm run build` | 成功（exit 0）。workflow/step 正常認識 |
| `npx eslint src/lib/article-factory/` | 0 problems |
| `npm run lint`（全体） | 81 problems — `76a1892` と完全一致（既存分のみ、article-factory 内 0） |
| YAML（js-yaml） | `article-factory-validation.yml` / `naru-agent-autopilot.yml` とも OK |
| `content/articles/**` の差分 | 0 行 |
| secrets/token パターン | 差分に該当なし |

### 追加した回帰テスト（checks.test.ts）

CI:
古いfailure→最新success / 古いcancelled→最新success / 古いpending→最新success / 古いsuccess→最新failure /
古いsuccess→最新pending / rerun（開始時刻未設定の新試行をIDで最新判定）/ 同時刻はID優先 /
配列順（正順・逆順・シャッフル）非依存 / check-run+status 重複（両方success→passed）/
競合（片方failure→failed、片方pending→pending）/ 片方の必須チェックだけ最新failure /
名前に vercel を含むだけ（"Vercel Preview Comments", "vercel[bot]", "my-vercel-lint", "not-vercel", "Vercel Preview"）/
Vercel以外の発行元が立てた "Vercel" / 検証ジョブ名の commit status・他App check-run / `latestPerCheck` / `isVercelDeploymentCheckName`

Deploy:
古いfailure→最新production success / 古いsuccess→最新production failure / 古いsuccess→最新production pending /
Preview success + Production pending / Preview success のみ（pending・timeoutとも成功にしない）/
同一deployment内の古いfailure+最新success / 同一deployment内の古いsuccess+最新failure /
deployment・status 順不同（3通りの並び）/ 同時刻deploymentはID優先 / status未登録 / inactive / environment 大文字小文字・`Production – <project>`

### 仕様変更に伴い期待値を更新した既存テスト（削除はしていない）

旧テストのうち4件は、今回修正対象の**誤った挙動そのもの**を固定していたため期待値を更新した。

1. 「Vercelのcheck名の揺れを吸収する」— `"Vercel Preview Comments"` / `"vercel[bot]"` を合格としていた → 正しい context のみ合格、それ以外は不一致を検証する2件に分割
2. 「同名チェックが複数あり片方が失敗」— 名前 `"Vercel Preview"` に依存 → 実在形式 `"Vercel – <project>"` 2件で再構成
3. 「失敗は成功より優先される（同一コミットに両方）」— 順序非依存の新テスト群（同一deployment内の最新判定）に置換
4. 「production が無ければ全体で判定する」（Preview success → succeeded）— **Preview success は本番成功にしない（pending）**へ反転

## 変更ファイル

- `src/lib/article-factory/constants.ts`（新規）
- `src/lib/article-factory/config.ts`
- `src/lib/article-factory/safety.ts`（import元のみ）
- `src/lib/article-factory/workflow.ts`
- `src/lib/article-factory/checks.ts`
- `src/lib/article-factory/github.ts`
- `src/lib/article-factory/checks.test.ts`
- `docs/agent-handoff/REPORT.md`

## git diff 概要

`76a1892..c626919`: 7 files。`checks.ts` の型を `CheckSummary{source,id,name,origin,observedAt,...}` /
`DeploymentRecord{id,environment,createdAt,statuses[]}` に拡張し、最新選択ロジックを追加。
`github.ts` は取得エンドポイントとフィールドのみ変更（書き込み系・マージ系は無変更）。
`NEXT_INSTRUCTION.md` / `STATE.json` / 既存記事は無変更。

## 既知の問題・残るリスク

1. **Vercel の発行元識別子は実APIレスポンスの完全な確認ができていない**。PR #15 の combined status では context `"Vercel"` を確認したが、
   combined API は `creator` を返さないため `creator.login === "vercel[bot]"` は Vercel の既知の仕様に基づく。
   もし実際の login が異なれば Vercel Preview が `missing` になり**自動公開がブロックされる（fail closed）**。誤合格の方向には倒れない。
2. **本番 Deployment の environment 名**は `Production` / `Production – <project>` を想定。Vercel が別名を使う場合は
   本番デプロイが見つからず `timeout`（公開と報告しない）になる。こちらも fail closed。
3. `inactive` を最新 status とする production deployment は `failed` 扱い（従来は pending→timeout）。
   別コミットの本番デプロイに置き換えられた場合、当該記事が本番に含まれていても「公開確認できず」と報告する（安全側）。
4. check-run と commit status で Vercel が別結果を出す場合、両方 success まで合格しない（安全側。誤ブロックの可能性はある）。
5. ページングは check-runs / statuses / deployments とも 100 件まで。同一SHAでこれを超える再実行は想定外（超えた場合は古い結果の欠落となり、最新は通常先頭ページに含まれる）。
6. 実記事生成・本番デプロイ・`ARTICLE_FACTORY_AUTO_PUBLISH` の有効化は行っていないため、エンドツーエンドの実環境検証は未実施。

## 判断が必要な項目

- なし（上記リスク1・2は、自動公開を有効化する前に一度 `/commits/{sha}/statuses` と `/deployments` の実レスポンスで
  `creator.login` と `environment` を確認することを推奨）。

## 推奨する次の作業

1. PR #15 の人間レビュー（マージは行っていない）
2. 自動公開を有効化する前に、実レスポンスで Vercel の `creator.login` / deployment `environment` を確認
3. 1記事分の dry-run（AUTO_PUBLISH 無効のまま）で PR 作成 → CI 待機 → `publishBlockedReason` までの経路を確認

## 実施していないこと（禁止事項の遵守）

PR #15 のマージ / master への push / 本番デプロイ / 実記事生成 / `ARTICLE_FACTORY_AUTO_PUBLISH` の有効化 /
既存記事の変更 / secret の表示・保存・コミット — いずれも行っていない。

## REPORT-SHINDAN-MERGE-20260928
- completedInstructionId: user-request-shindan-redesign-and-merge
- status: VERIFIED_READY_FOR_MERGE
- branch: feat/naru-rpg-quiz-redesign
- Changes: replace 10 four-choice questions with 20 YES/NO questions mapped to 16 classes; original generated character atlas and RPG title; NARU parchment/burgundy/gold theme; responsive title, quiz, archive and results; local Lato/Noto font subsets; reduced-motion support; retain result links, disclosures and analytics.
- Files: src/app/shindan/**, src/app/page.tsx (quiz count only), public/shindan/quest-classes-v2.webp, public/shindan/quest-logo-v5.webp, public/shindan/fonts/*quest-v3.woff2 and licenses, scripts/sync-shindan-fonts.mjs, this report.
- Diff: scoped quiz replacement plus font/asset additions. No article drafts, unrelated image modifications, or unused generated party artwork included.
- Validation: applied cleanly to latest master b2ef394; full production build (webpack) passes, including TypeScript and 119 static pages. Diagnosis tests 4/4 pass via configLoader runner (default esbuild config loading hits Windows parent-directory ACL). Previously verified 20-question completion, retry, 16 reachable outcomes and 320/390/768/1440px layouts. Targeted ESLint passed.
- Known issues: non-blocking existing Next middleware deprecation and webpack cache snapshot warnings. Original working checkout Git metadata remains unwritable; merge uses the GitHub connector and a separate clean validation checkout. Shared OG artwork retains its existing design.
- Decisions: user explicitly requested merge; this supersedes earlier no-publish instructions for the merge operation.
- Next: create scoped PR and merge after checking GitHub status. No separate deployment operation requested.


## Article decoration review — 2026-10-05

- reportId: USER-UI-DECORATION-20261005
- completedInstructionId: USER-UI-DECORATION-20261005（ユーザー直接依頼）
- status: DONE_PENDING_REVIEW
- branch: `ui/article-decoration-refresh`
- 実施内容: H2の淡い緑の帯、H3下線、緑のリスト記号、表ヘッダーと交互背景、引用の中立色、FAQカードとQラベル、要点ボックスの上罫線。インラインFAQの段落余白を修正。本文・SEOメタデータ・記事画像は変更なし。
- 変更ファイル: globals.css、article page、FAQSection、Cloudflare article preview workflow、NEXT_INSTRUCTION、REPORT。
- git diff概要: 共通記事装飾とUI専用ブランチの既存記事プレビュー対応。記事PRの単一記事・4画像条件は維持。
- テスト結果: 対象TSX ESLint、tsc --noEmit、git diff --check、workflow YAML parse成功。Next production build成功（134ページ）。Cloudflare preview run 37317834771 success（記事200・4画像・noindex検証）。838e956eb3ec6cd718ed75a239e778a3e9188e59でH2とFAQをデスクトップ目視確認、横はみ出しなし。
- 既知の問題: スマホ実画面QAは未完了。既存Next middleware deprecation警告あり。
- 判断が必要な項目: プレビューで装飾確認後にマージ可否を判断。
- 推奨する次の作業: Cloudflareプレビューのユーザー確認とスマホ実画面確認。masterへ直接pushせず、この変更は未公開。


## 記事装飾リフレッシュ（帯見出し＋ラベル付き囲み） — 2026-10-05

- reportId: USER-UI-DECORATION-20261005-R2
- completedInstructionId: USER-UI-DECORATION-20261005-R2（ユーザー直接依頼。NEXT_INSTRUCTIONはIDLEのまま、未変更）
- status: DONE_PENDING_REVIEW
- branch: `ui/article-decoration-refresh`（PR #148 を再利用。Draftのまま）

### 実施内容

参考画像（ベタ塗りの帯見出し／ラベル付き囲み）とXserverの読みやすさ記事に合わせ、R1の「淡い緑＋左罫線のH2」を置き換えた。

1. **H2 = ベタ塗りの帯**: 本文幅いっぱいのティーグリーン `#1F6F66` 背景、白の太字、左にアンバーの二重山形アイコン。角丸は2pxのみ、グラデーション・影なし。アイコンはCSSの`::before`＋maskで、見出しテキスト・見出しID・目次・読み上げには入らない。`padding-left`をアイコン幅ぶん確保しているため、複数行でもアイコンと文字が重ならない。
2. **H3/H4 = 帯より控えめ**: H3は下線の左4.5rem（スマホ3.25rem）だけティーグリーン、残りが淡い緑のlinear-gradient。H4は小さなアンバーの四角＋太字。
3. **ラベル付き囲みボックス `.naru-box`**: 淡い緑の背景＋上端から左へ0.75rem飛び出す濃い緑のラベル（白文字、左下に折り返しの三角）。ラベルは絶対配置ではなく通常フローに置いたため、長いラベル・スマホ幅では折り返して本文へ重ならない。箇条書きはティーグリーンのチェック、番号付きはティーグリーンの番号。
4. **冒頭2ボックス**: `summary`（この記事で分かること）を標準の淡い緑＋チェックリスト、`naruPoint`（この記事の要点）を同じ体系の控えめ版 `.naru-box--quiet`（クリーム背景・小さめラベル）にして、並んでも過密にならないようにした。共通コンポーネント `src/components/LabeledBox.tsx` を新設。
5. **本文内で使える囲み記法**: `:::box ラベル` … `:::` を追加（`convertLabeledBoxes`）。開きタグの後に空行を挟むことでCommonMarkのHTMLブロックが閉じ、中身の段落・箇条書き・番号付きリスト・太字・リンク・表が通常のMarkdownとして解釈される。ラベルはHTMLエスケープ。ラベル省略可。入れ子は非対応。記法と使用例は `docs/article-decoration.md` に記載。

既存記事のMarkdownは一切変更していない。装飾は記事共通CSSと共通コンポーネントで自動適用され、今後の記事も通常のH2/H3/H4と既存frontmatterだけで同じ装飾になる。全リスト・全太字・全段落を自動で囲む処理は入れていない。

### 変更ファイル

- `src/app/globals.css` — 帯見出し・H3/H4・`.naru-box` 一式、トークン（`--amber-on-primary` `--primary-deep` `--chevron-mask` `--check-mask`）
- `src/components/LabeledBox.tsx` — 新規。共通の囲みコンポーネント
- `src/app/articles/[slug]/page.tsx` — 冒頭2ボックスを `LabeledBox` へ統一
- `src/lib/articles.ts` — `convertLabeledBoxes`、`renderArticleMarkdown` 切り出し、`escapeHtml`
- `src/lib/articles.test.ts` — 囲み記法のテスト8件追加
- `docs/article-decoration.md` — 新規。編集用の記法ドキュメント
- `.github/workflows/cloudflare-article-preview.yml` — プレビュー起動パスを `src/components/**` と `src/lib/articles.ts` へ拡張

### git diff概要

記事共通の装飾CSSと囲みコンポーネント、本文Markdownの囲み記法。`content/`・`prompts/`・`data/` は未変更。記事PRの単一記事・4画像条件は維持。

### テスト結果

- `vitest run`: 19ファイル / **327件すべて成功**（新規の囲み記法テスト8件を含む）
- `tsc --noEmit`: エラーなし
- `eslint`: 変更した`src/`のファイルは警告・エラーなし（既存の`scripts/*.js` 61件は本PR以前からのもの）
- `next build`（production）: 成功。**134ページ**生成、型チェック通過
- workflow YAML parse: 成功
- 自動レイアウト検査（Puppeteer / 375・390・768・1440px × 記事5本＋about・privacy）:
  - 横スクロール・横はみ出し **0件**
  - 目次リンク切れ **0件**
  - ラベルの文字欠け・本文との重なり・ボックス右端越え **0件**
  - ラベルの左への飛び出しは全幅で12px（0.75rem）で一定。ラベル左端は本文左端と一致
- コントラスト: 白文字/帯 5.96:1、白文字/ラベル 5.96:1、山形アイコン/帯 3.33:1、H4四角/白 4.20:1、チェック/淡緑 5.06:1、本文/淡緑 13.02:1。テキストは4.5:1以上、図形は3:1以上を満たす
- 目視確認（ローカルproduction build）: 長い日本語H2（117字・デスクトップ4行/375px 8行）、3行に折り返す長いラベル、表の横スクロール、引用・FAQ・体験談・囲みの見た目の区別、H2のID `section-N` と目次リンクの一致

### 既知の問題 / 未確認事項

- アンバー `#B5691B` はティーグリーン帯の上では1.42:1 で視認できないため、**帯のアイコンにだけ** 明度を上げた `--amber-on-primary: #F0B860` を新設した（3.33:1）。H4の四角は従来のブランドアンバーのまま。
- Cloudflareプレビューは1記事（`employee-contractor-pay-comparison`）のみ埋め込み配信する。他記事は同じWorkerの通常経路で配信される。
- `:::box` の入れ子は未対応（ドキュメントに明記）。
- 既存のNext middleware deprecation警告は本PR以前から存在。
- ローカル`node_modules`に `@opennextjs/cloudflare` が無く`npm install`で復旧した。`package.json`・`package-lock.json`は未変更。

### 判断が必要な項目

- 帯見出しが `.prose` 全体に効くため、`/about`・`/privacy` にも同じ帯が適用される。意図どおりか要確認（表示は検証済みで崩れなし）。
- マージ・本番公開は未実施。今回の指示範囲外。

### 推奨する次の作業

- Cloudflareプレビューでユーザーが装飾を確認し、マージ可否を判断する。
- 承認後、`:::box` を実記事へ適用するかはコンテンツ側の判断（必要な箇所だけに使う方針を `docs/article-decoration.md` に記載済み）。


## 記事装飾リフレッシュ 本番反映 — 2026-10-05

- reportId: USER-UI-DECORATION-20261005-R3
- completedInstructionId: USER-UI-DECORATION-20261005-R3（ユーザー直接依頼。マージ・本番公開を明示的に指示されたため実施）
- status: DONE
- branch: `ui/article-decoration-refresh` → `master`（PR #148、squash merge 済み・ブランチ削除なし）

### マージ前の再確認

- 最新head再取得: `486231a`（ローカル・origin・PR headがすべて一致）
- base `master` は `69c4b06` のまま未変更。`MERGEABLE` / `CLEAN`
- 確認済み実装 `8cefef1` からの差分は、今回追加した導線コミット `486231a` のみ（ドキュメントと執筆プロンプトのみ。装飾の実装は不変）
- CI（`486231a`）: `NARU article Cloudflare preview` success / `Article Factory No-API Validation` success / `SEO No-API Validation` success
- Draft解除後に `ready_for_review` でpreviewが再実行され、同一SHAで再度 success。最終状態 `MERGEABLE` / `CLEAN`
- `gh pr merge --squash --match-head-commit 486231aee0851dcdf91d55c36f50f3bb9640ba6f` でhead SHAを固定してマージ

### マージとデプロイ

- merge SHA（master）: **`55b90d7de6724ddc4d8829f75e9c3d047f18faf6`**
- mergedAt: 2026-10-05T14:43:22Z
- `Deploy NARU to Cloudflare` run **37326999988** / headSha `55b90d7…` / **success**

### 本番確認（https://naru-career.com）

| URL | HTTP | 確認内容 |
| --- | --- | --- |
| `/articles/employee-contractor-pay-comparison` | 200 | H2帯6本、囲み2つ、目次リンク切れ0、canonical正、JSON-LD 6本 |
| `/articles/reference-check-explained` | 200 | 長いH2（117字）が375pxで折り返し、アイコンと重ならない |
| `/about` | 200 | 帯見出し適用、崩れなし、canonical正 |
| `/privacy` | 200 | 帯見出し適用、崩れなし、canonical正 |

- 本番DOM検査（Puppeteer / 375・390・1440px）: 横スクロール・横はみ出し **0件**、目次リンク切れ **0件**、H2背景 `rgb(31,111,102)` / 文字色 `rgb(255,255,255)` を確認
- 旧 `article-key-point` クラスは本番HTMLから消えている（新実装へ置換済み）
- PC・スマホのスクリーンショットで、帯見出し・ラベル付き囲み・チェックリストの表示を目視確認

### 全記事への反映

共通CSS（`globals.css`）と共通コンポーネント（`LabeledBox.tsx`）による適用のため、記事ごとの作業は不要。production buildの全記事HTMLを走査して確認:

- 記事HTML **60本** / ID付きH2 **424個** — すべて帯見出しの対象
- 「この記事で分かること」ボックス: **60/60**
- 「この記事の要点」ボックス: **24/60**（`naruPoint` を持つ記事のみ。既存frontmatterの差で、今回の変更による欠落ではない）
- 未変換の `:::` 残存: **0件** / 目次リンク切れ: **0件**

今後の記事も、通常のMarkdown見出しと既存frontmatterだけで同じ装飾になる。**既存記事の本文は未変更**（`content/` `prompts/` `data/` はいずれも未変更）。`:::box` の一括挿入は行っていない。

### 記事制作側への導線（コミット `486231a`）

| 追加先 | 内容 |
| --- | --- |
| `src/lib/article-factory/generation.ts` | 新規記事の本文フェーズの執筆ルールに `:::box` と `docs/article-decoration.md` 参照を追加 |
| `src/lib/seo-editor/prompts/write.ts` | リライトの「Markdownの規約」に同上を追加 |
| `AGENTS.md` | `naru-article-decoration` セクションを新設。共通実装で全記事に自動適用されること、`docs/article-decoration.md` が正本であることを明記 |
| `docs/article-factory.md` | 冒頭から `article-decoration.md` へのリンク |

いずれにも次の運用ルールを明記した。

- 要点・確認事項など、囲む意味がある箇所にだけ使う（新規記事は0〜2個、リライトは1H2につき1つまでを目安）
- 装飾のために文章を増やさない。囲むためだけの箇条書き・言い換えを作らない
- 既存記事の本文へ `:::box` を一括挿入しない
- 見出しの帯と冒頭ボックスは共通実装で付くので、本文側で再現しない

### テスト結果

- `vitest run`: 19ファイル / **327件すべて成功**
- `tsc --noEmit`: エラーなし
- `eslint`（変更ファイル）: 警告・エラーなし
- `next build`（production）: 成功、**134ページ**
- CI 3種（preview / article-factory-no-api / seo-no-api）: すべて success

### 既知の問題 / 申し送り

- `prompts/` 配下（`content-agent-brief.md` `draft-prompt.md` など）はコンテンツエージェント管轄のため**編集していない**。導線は `src/` の実行時プロンプト・`AGENTS.md`・`docs/` 側に入れてある。人が読む執筆ブリーフにも一文入れる場合は、コンテンツエージェント側での追記が必要。
- `#B5691B` はティーグリーン帯の上では1.42:1で視認できないため、帯のアイコンにだけ `--amber-on-primary: #F0B860`（3.33:1）を使用。H4の四角は従来のブランドアンバーのまま。
- 既存のNext middleware deprecation警告は本変更以前から存在。

### 推奨する次の作業

- 実記事で `:::box` を使い始めるかはコンテンツ側の判断。運用ルールは `docs/article-decoration.md` が正本。
- 既存記事への `:::box` 追加は、一括ではなく記事単位で必要性を判断する。


## 記事69公開日修正 — 2026-10-10
- reportId / completedInstructionId: USER-ARTICLE69-DATE-20261010
- status: READY_FOR_CI
- branch: fix/article-69-published-date / PR175
- 実施内容: 実公開日10/9にdatePublished/dateModifiedを一致させる。本文・画像は不変。
- 変更ファイル: 記事69 Markdown、NEXT_INSTRUCTION、REPORT
- diff: frontmatter日付2行と作業記録のみ。
- 検証: 元本文との比較で日付2行以外の一致を確認。CI/Cloudflare本番はPR最新headで確認する。
- 既知の問題: なし。判断項目: なし（ユーザー修正指示済み）。
- 次: CI成功後マージ、本番日付とトップ導線、queue/WBS記録readback。

## USER-SHINDAN-RPG-MOCK-20261010
- reportId: USER-SHINDAN-RPG-MOCK-20261010
- completedInstructionId: pending (direct user request)
- status: IMPLEMENTED_QA_IN_PROGRESS
- branch: feat/shindan-faithful-rpg-mock
- 実施内容: モックに基づく6画面、独立イラスト素材、詳細タブ、PC/スマホ比較3回。PR179未継承。
- テスト結果: TypeScript・変更TSX ESLint・既存npm test成功。最終build/E2E/previewは確認中。
- 変更ファイル: shindan page/layout/ResultContent/StatusDetails/rpg.css、public/shindan/rpg、専用preview workflow、docs/shindan-rpg。
- git diff概要: UIのみ。質問/判定/正式データ/CTA定義/計測定義は未変更。
- 既知の問題: 大型キャラクターは正式デザイン維持のためモックの仮キャラクターとは異なる。最終差分評価中。
- 判断が必要な項目: ユーザー目視承認。マージ/本番公開は禁止。
- 次: 最新headのQAとCloudflare Preview実画面確認。

### 最終レビュー提出
- status: READY_FOR_VISUAL_REVIEW
- PR: #180 (Draft)
- Preview: https://naru-pr-180-shindan-preview.broad-fuchsia.workers.dev/shindan
- QA: TypeScript、変更ファイルESLint、既存380テスト、本番ビルド成功。Previewで全16パターン×20回答、詳細遷移を確認。
- 全体ESLintは既存未変更18ファイルに61エラー。実機共有・GA4管理画面到達は未確認。
- PC1440/スマホ390で6画面撮影、5回の比較修正を記録。詳細は docs/shindan-rpg/QA.md。
- モックとの差分: 生成画の細部、正式タイプのキャラクター、根拠のないレーダー省略、スマホ2列図鑑。ユーザー目視承認待ち。
- マージ・本番公開禁止を維持。master直接pushなし。

### USER-SHINDAN-RPG-PUBLISH-20261010
- reportId / completedInstructionId: USER-SHINDAN-RPG-PUBLISH-20261010
- status: APPROVED_FOR_PRODUCTION
- branch: feat/shindan-faithful-rpg-mock / PR180
- 実施内容: ユーザーの明示公開承認を記録。UIの細かい追加修正はユーザーが担当。
- テスト結果: コードhead e5d1cf0 のCloudflare Preview CI成功、PC/スマホ6画面再撮影成功。既存380テスト等は上記QAを参照。
- 変更ファイル / diff: NEXT_INSTRUCTION・REPORTに公開承認の追記のみ。実装変更なし。
- 既知の問題: 上記QA記載の既存lint・実機/GA4未確認は継続。
- 判断が必要な項目: 公開承認取得済み。
- 次: PR経由マージ後、対応merge SHAのCloudflare deployと本番 /shindan の20問回答を確認。

## USER-NARU073-CATEGORY-FIX
- reportId / completedInstructionId: USER-NARU073-CATEGORY-FIX
- status: READY_FOR_CI
- branch: fix/naru-073-category
- 実施内容: 公取委等の公式資料による解説記事73を業界解説へ訂正。
- 変更ファイル: 記事73 frontmatter、NEXT_INSTRUCTION、REPORT。
- diff: category一行のみ。本文・画像・日付は同一。
- 検証: 既存カテゴリ定義と業務委託記事65の業界解説分類を確認。CI/本番は最新headで検証。
- 既知の問題/判断: なし。ユーザー即時修正指示済み。
- 次: CI成功後head固定mergeとCloudflare/canonicalカテゴリ確認。

## USER-HIDE-RPG-CTA-20261014
- reportId / completedInstructionId: USER-HIDE-RPG-CTA-20261014
- status: IMPLEMENTED_CI_PENDING
- branch: fix/hide-rpg-diagnosis-ctas-20261014
- 実施内容: サイドバー・スマホ・記事下・ガイドのRPG CTA削除、追従バナーのRPG遷移非表示、旧本文HTML内CTAを共通レンダラで除去。
- テスト結果: CTA除去パターンの確認済み。PR CIとCloudflare build/本番DOM検証を実施予定。
- 変更ファイル: EditorialSidebar, MobileCareerCTA, DiagnosisBanner, article page, guide page, articles renderer, NEXT_INSTRUCTION, REPORT。
- git diff概要: RPG診断導線のみ非表示。エージェント診断等は維持。
- 既知の問題: なし。判断項目: なし。推奨次作業: CI成功後PR mergeと本番検証。


---

# Seasonal editorial draft

- reportId: SEASONAL-20261104-82
- completedInstructionId: USER-SEASONAL-20261104 (direct user instruction)
- status: DRAFT_WAITING_IMAGES
- branch: article-factory/2026-11-04-82-second-new-grad-april-entry-schedule
- 実施内容: 本文・出典照合・画像プラン・4枚の完成画像プロンプト。他記事の同時変更なし。
- テスト結果: 必須frontmatter、内部リンク、画像参照・alt、fact placeholder 0。全文の独立Human Fact Check・フルQA・画面承認は未完了。
- 変更ファイル: content/articles/second-new-grad-april-entry-schedule.md、当記事のdata/article-runs資料、このREPORT。
- git diff概要: 新規記事1本。
- 既知の問題: 画像4枚未受領。CI/Cloudflare Previewの画像ゲートは未充足。 datePublishedは新規原稿の作成日で、公開日・公開時刻は未確定。
- 判断が必要な項目: 画像とユーザーの本文・プレビュー承認。
- 推奨する次の作業: 画像受領後QA、最新head CI/Cloudflare検証、同headプレビュー承認。本番公開しない。


## USER-SEASONAL-IMAGES-20261104-82
- reportId / completedInstructionId: USER-SEASONAL-IMAGES-20261104-82
- status: IMAGES_REFLECTED_QA_PENDING
- branch: article-factory/2026-11-04-82-second-new-grad-april-entry-schedule
- 実施内容: ユーザー画像4枚を照合し、公式CLIでWebP変換。card1200×630、本文1200×675、埋込メタデータ除去。文字・見切れ・ロゴ・本文整合を確認。
- 変更ファイル: public/images/articles/second-new-grad-april-entry-schedule-{card,01,02,03}.webp、画像QA記録、このREPORT。
- git diff概要: 当記事の画像4枚を新規追加。
- テスト結果: 寸法・形式確認済み。最新headのCIとCloudflare Previewはこのコミット後に確認する。
- 既知の問題: 独立Human Fact Check、ユーザーの実画面承認が未完了。
- 推奨する次の作業: CI/Previewを確認し記事直リンクを提示。承認前にマージ・予約・公開しない。


---

# Seasonal editorial draft

- reportId: SEASONAL-20261104-83
- completedInstructionId: USER-SEASONAL-20261104 (direct user instruction)
- status: DRAFT_WAITING_IMAGES
- branch: article-factory/2026-11-04-83-winter-bonus-job-change-timing
- 実施内容: 本文・出典照合・画像プラン・4枚の完成画像プロンプト。他記事の同時変更なし。
- テスト結果: 必須frontmatter、内部リンク、画像参照・alt、fact placeholder 0。全文の独立Human Fact Check・フルQA・画面承認は未完了。
- 変更ファイル: content/articles/winter-bonus-job-change-timing.md、当記事のdata/article-runs資料、このREPORT。
- git diff概要: 新規記事1本。
- 既知の問題: 画像4枚未受領。CI/Cloudflare Previewの画像ゲートは未充足。 datePublishedは新規原稿の作成日で、公開日・公開時刻は未確定。
- 判断が必要な項目: 画像とユーザーの本文・プレビュー承認。
- 推奨する次の作業: 画像受領後QA、最新head CI/Cloudflare検証、同headプレビュー承認。本番公開しない。


## USER-SEASONAL-IMAGES-20261104-83
- reportId / completedInstructionId: USER-SEASONAL-IMAGES-20261104-83
- status: IMAGES_REFLECTED_QA_PENDING
- branch: article-factory/2026-11-04-83-winter-bonus-job-change-timing
- 実施内容: ユーザー画像4枚を照合し、公式CLIでWebP変換。card1200×630、本文1200×675、埋込メタデータ除去。文字・見切れ・ロゴ・本文整合を確認。
- 変更ファイル: public/images/articles/winter-bonus-job-change-timing-{card,01,02,03}.webp、画像QA記録、このREPORT。
- git diff概要: 当記事の画像4枚を新規追加。
- テスト結果: 寸法・形式確認済み。最新headのCIとCloudflare Previewはこのコミット後に確認する。
- 既知の問題: 独立Human Fact Check、ユーザーの実画面承認が未完了。
- 推奨する次の作業: CI/Previewを確認し記事直リンクを提示。承認前にマージ・予約・公開しない。

## USER-INTERNAL-LINK-20261106
- reportId / completedInstructionId: USER-INTERNAL-LINK-20261106
- status: DRAFT_REVIEW
- branch: seo/internal-link-contractor-paid-leave-20261106
- 実施内容: 勤怠管理記事の「社員と同じ」の節から、有給・残業代記事へ本文リンクを1本追加。
- 検証: リンク先の実在・重複なしを確認。GitHub CIと画面確認は別途。
- 変更ファイル: content/articles/contractor-attendance-control-worker-status.md、引き継ぎ記録。
- 既知の問題: GSC直接取得不可。確定スナップショットの順位帯を使用し、クエリとURLの組は未確認。
- 次の作業: 最新headのCIとプレビューを確認。

## USER-SIDEBAR-AD-20261107
- reportId / completedInstructionId: USER-SIDEBAR-AD-20261107
- status: DRAFT_REVIEW
- branch: affiliate/kosmo-offer-sidebar-20261107
- 実施内容: 通知書未提示記事だけsidebar_adを指定し、著者紹介の直下にKOSMOの広告を配置。A8リンク・300x250素材・1x1計測を維持。幅272pxのサイドバーに収まる可変幅、PRラベル、既存cta_click属性を付加。lg未満は既存サイドバー同様非表示。
- 変更ファイル: 通知書記事frontmatter、articles.ts、記事ページ、EditorialSidebar.tsx、NEXT_INSTRUCTION、このREPORT。
- git diff概要: 記事本文・更新日・既存画像を保持し、広告表示設定とサイドバー出力のみ変更。
- テスト結果: ローカルTypeScript成功、記事既存テスト20件成功。最新head CI/Cloudflare Preview・画面確認は別途記録。
- 既知の問題: 保存済みGSC実測10/20〜11/2の401表示/33clickを選定根拠とし、最新の表示回数は未取得。GA4受信未確認。目視承認前につき未マージ・未公開。
- 判断が必要な項目: ユーザーによる新しい広告位置のプレビュー目視承認。
- 推奨する次の作業: 同headのCI/プレビューと対象記事の配置を確認し、記事直接URLを提示する。


## USER-AD-EXPANSION-20261107
- reportId / completedInstructionId: USER-AD-EXPANSION-20261107
- status: DRAFT_REVIEW
- branch: affiliate/kosmo-offer-sidebar-20261107
- 実施内容: PR263を再利用。明示リスト26記事に横広告（KOSMO25・Anycrew1）。KOSMO25記事はスマホで本文後にも表示。Anycrewは既存本文バナーを残しスマホ重複追加なし。既存14記事との合計掲載対象39記事。
- 修正: 上記旧REPORTの272px縮小案を廃止し、広告対象記事だけ300px列へ変更。ASPのリンク・バナー・計測URLを維持し原寸300×250表示。一般的なカテゴリ一括適用なし。
- 変更ファイル: article-ads.ts、AffiliateBanner.tsx、EditorialSidebar.tsx、articles.ts、記事ページ、globals.css、NEXT_INSTRUCTION、このREPORT。本文・公開日・既存画像は変更しない。
- テスト結果: npx tsc --noEmit成功。記事テスト20件＋広告対象/未対象テスト2件の計22件成功。変更TS/TSXのeslint成功。最新headのCI・Cloudflare Previewは別途確認。
- 既知の問題: GA4イベント受信・成果報酬は未確認。旧headの目視承認は新headへ継承しない。スマホ幅320px以上でバナーを中央配置する設計。
- 判断が必要な項目: 新headの横枠とスマホ記事末尾の目視確認。
- 推奨する次の作業: CI・Cloudflare preview確認後、同headプレビュー承認。本番未公開。


## USER-AUTHOR-BIO-20261107
- reportId / completedInstructionId: USER-AUTHOR-BIO-20261107
- status: IMPLEMENTED_CI_PENDING
- branch: fix/author-bio-career-update-20261107
- 実施内容: 著者ページ・metadata・共通サイドバー・Person/Article/WebSite JSON-LD・トップの旧職表示を更新。内定承諾・入社前を明記し勤務先名は非掲載。初回転職実績の時点を明記。入社前につき完了済み転職・入社経験は1回を維持。
- 変更ファイル: about/page.tsx、EditorialSidebar.tsx、JsonLd.tsx、app/page.tsx、NEXT_INSTRUCTION、REPORT、記事企画メモ。
- テスト結果: 変更対象文字列と事実関係を照合。ローカルNext.js依存未配置のためローカルbuild/型検査は未実行。既存CI/Cloudflareで最新headを検証する。
- git diff概要: 著者情報の文言のみ。既存記事本文・画像・著者名は変更しない。
- 既知の問題: 入社後の人材業界実務は未経験として扱う。旧勤務の記述を含む過去記事と制作中PRは個別監査が必要。
- 判断が必要な項目: ユーザーによる最新headのプレビュー目視確認。新規記事の選択・体験詳細。
- 推奨する次の作業: CIと/about・トップ・記事サイドバーのプレビュー確認。承認前のmerge/公開なし。


## USER-AUTHOR-CORRECTION-20261107
- reportId / completedInstructionId: USER-AUTHOR-CORRECTION-20261107
- status: CORRECTION_CI_PENDING
- branch: fix/author-industry-wording-20261107
- 実施内容: ユーザー指定の不要な内定承諾・入社前の説明を削除。誤った人材業界という転職先分類をIT/Web企業へ訂正。著者ページ・サイドバー・JSON-LDを整合。
- 変更ファイル: about/page.tsx、EditorialSidebar.tsx、JsonLd.tsx、引き継ぎ2ファイル。
- テスト結果: 文字列照合済み。最新head CI/Cloudflare確認はこれから。ローカル重複テストは実行していない。
- git diff概要: 表現訂正のみ。既存記事・画像・勤務先名は変更しない。
- 既知の問題: 過去の著者更新記録は当時の履歴であり、本訂正を優先。
- 判断が必要な項目: なし。ユーザー明示訂正に基づく。
- 推奨する次の作業: 同headのCI、Cloudflareプレビュー、本番デプロイとページ確認。


## USER-ARTICLE086-20261107
- reportId / completedInstructionId: USER-ARTICLE086-20261107
- status: DRAFT_WAITING_IMAGES
- branch: article-factory/2026-11-07-86-company-selection
- 実施内容: 本人の提供した壁打ち再構成と最新発言から会社選び体験記事を作成。画像プラン・完成プロンプト4枚・出典と編集QA記録を作成。既存一般解説と役割分離。
- テスト結果: Python YAMLでfrontmatter必須項目・FAQ、画像参照3・alt、placeholderなしを確認。内部リンク3件のmaster実在を確認。フルローカルQA未実施。最新head CIはPR作成後確認。画像なしのため公開QA未完了。
- 変更ファイル: 新規記事1本、当記事data/article-runs資料、NEXT_INSTRUCTION、REPORT。
- git diff概要: 既存記事・画像・UIは変更しない。
- 既知の問題: 画像4枚未受領。Google実SERP順位・GSC query×page未取得。契約の法的認定、異動保証、入社後評価は断定しない。日付は作成日で公開時に整合が必要。
- 判断が必要な項目: 画像4枚、本人の体験記述確認、独立Human Fact Check、同headのプレビュー承認。
- 推奨する次の作業: 画像受領→WebP変換・保存・同PR反映→QA/Cloudflare→プレビュー提示。未公開・未予約。


## USER-ARTICLE086-IMAGES-20261107
- reportId / completedInstructionId: USER-ARTICLE086-IMAGES-20261107
- status: IMAGES_REFLECTED_QA_PENDING
- branch: article-factory/2026-11-07-86-company-selection / PR273
- 実施内容: 受領4画像をプランと照合、文字・見切れ・本文整合を目視確認。Pillowでcontain変換し、card1200x630・本文1200x675のWebPへ。既存CLIがローカル未配置のためPillowを使用、重要箇所のcropなし・metadata除去。originals/とimages/へ保存。GitHub blob SHAはローカルGit blob計算と全4枚一致。
- テスト結果: 全4枚の形式・寸法・metadata、本文画像参照を確認。最新headのCI/フル記事QA/Cloudflare Previewはこの後確認。独立Human Fact Checkと本人目視承認はpending。
- 変更ファイル: 当記事WebP4枚、当記事QA記録、このREPORT。
- git diff概要: 当PRの画像のみ追加。原稿は前headと同一。
- 既知の問題: ユーザー提供素材の体験記述は本人確認待ち。画像提供は原稿・最終プレビューの承認とは扱わない。
- 判断が必要な項目: 同headの本文・画像の本人確認。
- 推奨する次の作業: CI/Cloudflare確認、記事直接URLを提示。未マージ・未予約・未公開。


## USER-ARTICLE086-REWRITE-CHATGPT-20261107
- reportId / completedInstructionId: USER-ARTICLE086-REWRITE-CHATGPT-20261107
- status: REVISED_QA_PENDING
- branch: article-factory/2026-11-07-86-company-selection / PR273
- 実施内容: ChatGPTを使った具体行動と読者向け質問例3本を追加。会社選び・条件/生活費・キャリアの入力情報、問い返し、資料/担当者への確認を記述。議事録等への言及なし。本文画像4枚は維持。
- テスト結果: ローカルYAML・必須項目・本文3画像・コードフェンス・固有名/禁止表現不使用を確認。最新headフルQA/Cloudflareはこの後。
- 変更ファイル: 当記事、編集QA・QA記録、NEXT_INSTRUCTION、REPORT。
- git diff概要: 既存原稿の改訂。画像・他記事は不変。
- 既知の問題: 質問例は実際の入力文の引用ではなく読者向け。旧headへのユーザー「問題ない」は新headへ継承しない。
- 判断が必要な項目: 改訂版の体験記述とプレビュー目視承認。
- 推奨する次の作業: CI/Cloudflare成功、本文readback後、新headのプレビューを提示。

## USER-ASP-CREATIVES-20261107
- reportId / completedInstructionId: USER-ASP-CREATIVES-20261107
- status: DRAFT_REVIEW
- branch: fix/affiliate-creatives-20261107
- 実施内容: UZUZ3・Jobs3・ZEN3の計9素材のURL/寸法/alt/referrerpolicyを登録。原寸のPC300×250、UZUZスマホ200×200を採用。既存A8の1×1計測は維持し、アクセストレードに未提供の計測画像は作らない。
- 配置: 既存KOSMO21記事をUZUZへ。報酬比較にもUZUZ。退職体験Jobs・退職代行比較ZENの横枠追加。GA4上位の切替リスク/失業給付/社会保険にKOSMO追加。横枠26→32、既存本文広告との和集合39→43記事。退職代行2記事とAnycrew既掲載記事はスマホ末尾重複なし。
- 変更ファイル: affiliate-creatives.ts、AffiliateBanner.tsx、article-ads.tsとテスト、記事ページ、NEXT_INSTRUCTION、REPORT。
- git diff概要: 共通広告レイヤーのみ。記事本文・日時・画像・既存CTAは保持。
- テスト結果: TypeScript成功。記事/広告対象/ASP素材テスト25件成功。変更TS/TSX eslint成功。最新headのCI/CloudflareはPR作成後。
- 既知の問題: GA4実受信/ASP成果未確認。小型横長とJobs/ZEN250角は登録のみ。今回テキスト広告コードなし。既存広告PRは変更しない。
- 判断が必要な項目: 新headのプレビュー確認。
- 推奨する次の作業: ローカルQA→CI/Cloudflare→直接プレビュー。未マージ・未公開。

## USER-CONTEXTUAL-ADS-20261108
- reportId / completedInstructionId: USER-CONTEXTUAL-ADS-20261108
- status: DRAFT_REVIEW
- branch: fix/contextual-mobile-ads-20261108
- 実施内容: 企業研究は質問への変換後、ポートフォリオは書類/面接への使い方説明後、報酬比較は実態/収支/相談先説明後に既存スマホバナーを移動。報酬比較は契約/税/保険窓口と就職支援を区別。未確認の添削機能や成果は断定しない。
- 変更ファイル: contextual-article-ads.tsとテスト、ArticleBody.tsx、AffiliateBanner.tsx、affiliate-creatives.ts、記事ページ、NEXT_INSTRUCTION、REPORT。
- git diff概要: 原稿・画像・日付は変更なし。PC横枠と対象外記事の表示は維持。スマホ本文へ移せた場合だけ末尾を抑止。アンカー不一致/重複時は末尾にフォールバック。
- テスト結果: TypeScript成功。記事/広告対象/ASP素材/文脈アンカーの計28テスト成功。変更TS/TSX eslint成功。最新head Cloudflare previewはこの後確認。
- 既知の問題: GA4受信・広告視認数・ASP成果未確認。クリック属性article_body_mobileを付け配置を区別。テキスト広告コード未受領につきバナーリンクの文字リンク化なし。
- 判断が必要な項目: 新headのプレビュー目視確認。
- 推奨する次の作業: ローカルQA/Cloudflare preview確認、代表記事直リンク提示。未マージ・本番未反映。

## USER-LONGTAIL-PAY-20261108
- reportId / completedInstructionId: USER-LONGTAIL-PAY-20261108
- status: DRAFT_REVIEW
- branch: seo/longtail-pay-links-20261108
- 実施内容: 報酬・休業の説明後に有給/残業代記事、入金と支出の説明内に振込手数料記事の本文リンクを各1本追加。
- テスト結果: article:local-qa --skip-heavyで当記事の画像4枚・寸法/形式/metadata・alt・frontmatter・内部リンク実在を確認。test/tsc/buildはローカル省略、最新headのCI/Cloudflare previewはPR作成後確認。
- 変更ファイル: content/articles/employee-contractor-pay-comparison.md、NEXT_INSTRUCTION、REPORT、長尾施策案。
- git diff概要: 文脈に合う内部リンクのみ。法的説明・画像・タイトル・日時・広告は維持。
- 既知の問題: GSCはquery×page対応・前期比較がない。検索ツール予備調査でGoogle実順位は未取得。新規候補は未選択・未執筆。
- 判断が必要な項目: 最新headの実画面承認。
- 推奨する次の作業: CI/Cloudflare成功、本文リンク目視確認。未マージ・本番未反映。

## USER-LONGTAIL-QUIT-20261108
- reportId / completedInstructionId: USER-LONGTAIL-QUIT-20261108
- status: DRAFT_REVIEW
- branch: seo/longtail-quit-links-20261108
- 実施内容: 契約書が手元にない読者を条件明示記事へ案内。勤怠報告の既存箇条書きから勤怠/労働者性記事へリンク。各1本追加。
- テスト結果: article:local-qa --skip-heavyで当記事の画像4枚・寸法/形式/metadata・alt・frontmatter・内部リンク実在を確認。test/tsc/buildはローカル省略、最新headのCI/Cloudflare previewはPR作成後確認。
- 変更ファイル: content/articles/contractor-how-to-quit.md、NEXT_INSTRUCTION、REPORT。
- git diff概要: 文脈に合う内部リンクのみ。法的説明・画像・タイトル・日時・広告は維持。
- 既知の問題: GSCはquery×page対応・前期比較がない。検索ツール予備調査でGoogle実順位は未取得。新規候補は未選択・未執筆。
- 判断が必要な項目: 最新headの実画面承認。
- 推奨する次の作業: CI/Cloudflare成功、本文リンク目視確認。未マージ・本番未反映。

## USER-LONGTAIL-TERMINATION-20261108
- reportId / completedInstructionId: USER-LONGTAIL-TERMINATION-20261108
- status: DRAFT_REVIEW
- branch: seo/longtail-termination-links-20261108
- 実施内容: 契約確認の節から契約書なし記事、精算の節から未払い記事へ各1本追加。判断要素の案内は既に複数ある親記事リンクの1本を偽装フリーランス専用記事へ付け替え。
- テスト結果: article:local-qa --skip-heavyで当記事の画像4枚・寸法/形式/metadata・alt・frontmatter・内部リンク実在を確認。test/tsc/buildはローカル省略、最新headのCI/Cloudflare previewはPR作成後確認。
- 変更ファイル: content/articles/outsourcing-contract-termination-worker-status.md、NEXT_INSTRUCTION、REPORT。
- git diff概要: 文脈に合う内部リンクのみ。法的説明・画像・タイトル・日時・広告は維持。
- 既知の問題: GSCはquery×page対応・前期比較がない。検索ツール予備調査でGoogle実順位は未取得。新規候補は未選択・未執筆。
- 判断が必要な項目: 最新headの実画面承認。
- 推奨する次の作業: CI/Cloudflare成功、本文リンク目視確認。未マージ・本番未反映。

## USER-LONGTAIL-PUBLISH-20261108
- reportId / completedInstructionId: USER-LONGTAIL-PUBLISH-20261108
- status: USER_APPROVED_CI_REFRESH_PENDING
- branch: PR276/277/278の各専用ブランチ
- 実施内容: ユーザー承認を旧head bcc91b820d00ad3d32c681f6f2b1e78919ba6833 / c983f3783db99fb760ca10b459958cd35dd1a2b2 / f788210a8d22b8ce8cb6ba7b6d970366d02b7a45の各記事に記録。記事・UIは変更せず、3PRで共通の進捗記録を同一内容へ統合しマージ競合を回避。
- テスト結果: 承認headのCI/Cloudflare previewは各success。記録統合後の最新headで再確認する。
- 変更ファイル: NEXT_INSTRUCTION、REPORTのみ（統合工程）。
- 既知の問題: デプロイ・本番URLはこの工程では未確認。
- 判断が必要な項目: なし。ユーザーの明示公開指示あり。
- 推奨する次の作業: 記事blob不変確認、最新head CI成功後3PR経由マージ、本番確認。


## USER-VALUECOMMERCE-20261108
- reportId / completedInstructionId: USER-VALUECOMMERCE-20261108
- status: DRAFT_REVIEW
- branch: fix/valuecommerce-creatives-20261108
- 実施内容: 提供10素材を現物確認。原JS+noscriptをiframe srcDoc内で保持しdocument.write対応。TechClips/Geekly/ASSIGN/リクルートの4枠を10記事に設定（6枠置換・4枠追加）。TechClips/ASSIGNは提供テキスト広告も併記。未使用の横長・縦長も登録するが強制掲載しない。
- テスト結果: 広告allowlist/既存素材/新素材/本文広告位置の11テスト成功。TypeScript/eslintと最新head CI/previewは完了時PRへ追記する。
- 変更ファイル: src/lib/article-ads.ts/.test.ts, affiliate-creatives.ts, contextual-article-ads.ts, valuecommerce.ts/.test.ts, src/components/AffiliateBanner.tsx, ValueCommerceAd.tsx, docs/affiliate-valuecommerce-20261108.md, NEXT_INSTRUCTION, REPORT。
- git diff概要: 記事Markdown/画像/旧CTA非変更。PC横枠とSP既存枠を利用。SP本文重複のある3記事は末尾非掲載を追加。
- 既知の問題: iframe内クリックは親の既存GA4 listenerでは計測できない。広告効果はASP集計を確認。GA4実受信・報酬発生・全広告リンククリック遷移は未確認。素材提供は本番公開承認として扱わない。
- 判断が必要な項目: 新プレビューのユーザー目視承認。
- 推奨する次の作業: CI/Cloudflare previewと実バナー確認後プレビューを提示。未マージ・本番未反映。


## USER-VALUECOMMERCE-PUBLISH-20261108
- reportId / completedInstructionId: USER-VALUECOMMERCE-PUBLISH-20261108
- status: USER_APPROVED_CI_REFRESH_PENDING
- branch: fix/valuecommerce-creatives-20261108
- 実施内容: ユーザー「問題なし」をPR279 head c88a633dcdf7bcdd827aa1f20bb972ab05c432a0への目視承認として記録。コード/記事/画像は不変。提供10素材中6素材を4サービス10記事へ配置。
- テスト結果: 承認headの344テスト・tsc・eslint・Cloudflare preview run42457256169成功。承認記録後の最新head CIを再確認する。
- 変更ファイル / git diff概要: NEXT_INSTRUCTION、REPORTへ承認記録のみ追加。
- 既知の問題: iframeクリックのGA4計測/ASP成果/クリック後遷移は未確認。本番デプロイ・10記事表示確認はこの時点で未完了。
- 判断が必要な項目: なし。承認済み表示を維持して公開する。
- 推奨する次の作業: 最新head CI成功後、PR279のみマージし本番確認。結果はPRへ追記する。

## 既存4記事の検索意図に合わせた改善

- reportId / completedInstructionId: USER-REWRITE-20261126
- status: 原稿修正済み、レビュー待ち
- branch: `codex/naru-rewrite-<対象slug>`
- 変更ファイル: 各ブランチにつき `content/articles/<対象slug>.md` 1本と引き継ぎ記録
- contractor-how-to-quit: 冒頭の状況別案内、更新しない場合と途中終了を相談する場合のメール、検索説明文を更新
- offer-letter-before-acceptance-not-provided: タイトルと検索説明文を更新
- business-outsourcing-conversion-risk: 冒頭の案内リンクと有給関連記事の案内文を更新
- contractor-paid-leave-overtime: 報酬の計算方法別に契約の確認箇所を追加
- 確認: 差分の空白チェックと本文内リンクの到達先を確認。Cloudflareの表示確認はPRで行う
- 次の作業: 記事ごとのプレビューを確認し、公開判断へ進む

## USER-NEW-QUERY-20261204

- reportId / completedInstructionId: USER-NEW-QUERY-20261204
- status: 原稿作成済み、画像未添付
- branch: codex/after-resignation-first-week
- 変更ファイル: content/articles/after-resignation-first-week.md と進行記録
- 本文: 退職済み20代を対象に、職種未定と職種決定済みの初週を表で整理。
- 既刊との照合: 業務委託から正社員への応募書類・面接は contractor-contract-end-interview-reason が扱うため新規URLを作らない。
- 確認: frontmatterの読み込み、本文内のリンク先がmasterに存在することを確認。
- 残作業: 画像4枚、プレビュー確認、実公開日に合わせた日付確定、提携導線の受け入れ条件と申込先の確認。

## USER-ARTICLE310-PUBLISH-20261204

- reportId / completedInstructionId: USER-ARTICLE310-PUBLISH-20261204
- branch: codex/after-resignation-first-week
- status: 画像・本文反映済み
- 差分: 記事画像4枚、本文の画像参照3件、本文内の太字とマーカー。
- 検証: ローカル記事QAとGitHub Actionsで確認。
- 残件: Cloudflare本番反映の確認。キャリアクエストの申込先確定後に相談導線を接続。

## USER-ARTICLE310-COVER-20261204

- reportId / completedInstructionId: USER-ARTICLE310-COVER-20261204
- branch: codex/after-resignation-cover
- status: アイキャッチ再制作済み
- 差分: 対象カードのWebPと編集メモ。記事画像QA通過。
- 次の確認: Cloudflareプレビューと本番で差し替えを確認。

## 2026-12-07 成果報酬リンクの停止

- reportId / completedInstructionId: USER-AFFILIATE-REMOVE-20261207
- status: IMPLEMENTED_PENDING_DEPLOY
- branch: `fix/disable-affiliate-links-20261207`
- 記事のPC・モバイル用広告枠、本文の広告リンク・計測画像、診断結果の成果報酬CTAを公開時に出力しない。通常の出典・内部リンク、記事原稿・日付・メタデータは維持。AdSenseは対象外。
- 記事の表示テストを追加。ローカルテストは407件成功。GitHubの検証、本番デプロイと公開URLの確認はPRで追跡する。
- 予約導線と運営者情報の切替は別変更。本PRに含めない。

## 2026-12-07: スマホの比較表・本文・相談ボタン

- reportId / completedInstructionId: USER-NARU-MOBILE-READING-20261207
- status: READY_FOR_DEVICE_AND_PREVIEW_CHECK
- branch: `ui/mobile-article-readability-20261207`
- 経営ハッカーの通常段落の14px・23.8px・20pxを採用。本文と見出しの内容や強調は変更しない。
- 長文表はスマホのみ行単位で縦積み。短文・数値表は列を維持。行・列見出しのHTMLを保持。
- TimeRex導線は既存2記事のみ、比較・応募手順の直後に移す。リンク先と提供者は従前どおり。
- ローカルのテスト・型チェック・ESLint・Next.jsビルドの結果を確認。端末確認とCloudflareプレビューはPRで追跡する。

## 2026-12-07: 縦積み表のみ切り戻し

- reportId / completedInstructionId: USER-NARU-STOP-STACKED-TABLE-20261207
- status: READY_FOR_PREVIEW
- branch: `ui/restore-comparison-table-grid-20261207`
- #317の本文14px・23.8px行高・20px段落間隔と承認済み2記事のCTA位置は保持。表レンダリングと専用スタイルだけを従来の横並びへ戻す。
- 今回は第二案の実装を行わない。テストとCloudflare公開確認をPRで追跡。

## USER-SEO-GROWTH-CUSTOMER-SERVICE-20261226

- reportId / completedInstructionId: USER-SEO-GROWTH-CUSTOMER-SERVICE-20261226
- status: DRAFT_REVIEW / PREVIEW_UNVERIFIED
- branch: editorial/customer-service-career-change-20261226
- 実施内容：接客経験を活かせる職種4つ、公開求人4件の条件比較、応募条件を「裏付けられる／未確認（質問）／満たさない」で記入する表と架空例。新規画像4枚。既存記事と共通UI・CTAへの変更なし。
- 一次情報の確認：厚生労働省 job tag（本文の4職種）、各社公式採用ページ（HRBrain、シェアフル、Fanplus、いつも、確認日2026-12-26）、山梨労働局の固定残業代資料。求人の継続を保証しない。著者経験は本人が過去に明示した食サービス業からIT/Web法人営業への転職と求人選びに限定し、勤務先名・数値・未経験の仕事の主張は追加しない。架空例は明示。
- QA：画像4枚の文字と内容を目視し、既存承認済み本文画像と同じデザインに整えた。WebP変換・指定寸法・メタデータ削除。GitHub CI、現headのCloudflare Preview、外部リンク／モバイル表示の確認はPRで追跡。著者・人間による最終確認は未実施。
- 変更ファイル：新規記事Markdown、同slug専用card/01/02/03 WebP、両handoff記録のみ。
- 既知の問題／判断事項：実公開日がプレビュー作成日と異なる場合日付を更新し再確認する。現headの画像・文章のユーザー目視承認待ち。公開前にHuman Fact Checkとゲートを満たす。
- 次の作業：CIとCloudflareプレビューを確認し、リンク・表示を検証してからユーザーへレビュー依頼。master直接push、merge、本番公開なし。

---
## USER-NARU-POPUP-CREATIVE-20261228
- reportId: REPORT-NARU-POPUP-CREATIVE-20261228
- completedInstructionId: USER-NARU-POPUP-CREATIVE-20261228
- status: DRAFT_REVIEW
- branch: ui/careerquest-popup-creative-test
- 変更: 既存追加ポップ4記事にfront/frame/speech/pixelを固定配置。既存画像と表示条件を保持。本文実験は同名イベント継続、ポップの独立イベントcareerquest_popup_view_* / careerquest_popup_click_*を追加。
- テスト: コホート、イベント名、表示条件、重複防止、プレビュー除外のテストを追加。CI・限定プレビュー・本番検証待ち。
- 変更ファイル: careerquest-creative.ts、CreativeTracker、ReadingConsultationPopup、2テスト、Cloudflareプレビューワークフロー、handoff。
- 既知の問題: 記事固定の小規模比較のため、母数不足や記事ごとの違いに注意。GA4受信は集計後確認。
- 次: 4記事の表示・画像と公開環境を確認し、本文とポップを別々に集計。

---
## USER-GROWTH-INTERNAL-LINK-IS-20261228
- reportId: USER-GROWTH-INTERNAL-LINK-IS-20261228
- completedInstructionId: USER-GROWTH-INTERNAL-LINK-IS-20261228
- status: DRAFT_REVIEW
- branch: editorial/growth-customer-service-to-inside-sales-20261228
- 実施: 接客業ガイド営業節にIS適性記事への1文内部リンクを追加。既存事実・本文構成・画像・CTA・タイトル・日付・その他記事を維持。
- テスト: 既存リンク先公開確認、CI/実preview/本番検証待ち。
- 変更ファイル: content/articles/customer-service-career-change.md、NEXT_INSTRUCTION.md、REPORT.md。
- 既知の問題なし。次：同head QA、本番後7/14/28日を観測。新記事の検索需要拡大を継続。

---
## USER-GROWTH-CONTACT-SUITABILITY-20261228
- reportId: USER-GROWTH-CONTACT-SUITABILITY-20261228
- completedInstructionId: USER-GROWTH-CONTACT-SUITABILITY-20261228
- status: DRAFT_REVIEW
- branch: editorial/growth-customer-service-not-suited-20261228
- 実施: 新規記事・仕事場面ごとの負担と得意、3勤務の架空記入シート、面接質問。job tag等一次出典と既存内部リンク、既存パターンの4画像生成。
- テスト: 5一次出典・3内部リンクのHTTP200、画像4枚文言と寸法確認済。CI/実プレビュー・ユーザーデザイン確認待ち。
- 変更ファイル: content/articles/customer-service-not-suited.md、4 WebP、画像プラン、handoff。
- 既知の問題: 新規デザイン未承認につき本番未反映。
- 次: CI・プレビュー確認とデザイン承認、公開後Google登録・7/14/28日観測。

---
## USER-REVIEW-CONTACT-SUITABILITY-20261228
- reportId: USER-REVIEW-CONTACT-SUITABILITY-20261228
- completedInstructionId: USER-REVIEW-CONTACT-SUITABILITY-20261228
- status: DRAFT_REVIEW
- branch: editorial/growth-customer-service-not-suited-20261228
- 実施: 読者の場面から入る構成・具体的な職種転換例・短いモバイル向けメモ形式。表5→1、画像4枚不変。吹き出しポップを新記事の中盤以降へ。元の4案および本文26記事の割付・GA4イベント名維持。新規素材なし。
- テスト: 新記事の実在H2との一致、固定コホート維持をテスト追加。同head CI/previewと通常スクロール発火確認待ち。
- 変更: 記事、career-consultation.ts、careerquest-creative.ts/.test.ts、handoff。
- 次: 再プレビューと承認待ち。公開後に比較集計の追加1記事を記録。


---
## USER-GROWTH-CONTACT-SUITABILITY-LINK-20261229
- reportId / completedInstructionId: USER-GROWTH-CONTACT-SUITABILITY-LINK-20261229
- status: DRAFT_REVIEW
- branch: editorial/growth-contact-suitability-link-20261229
- 変更: content/articles/like-work-but-want-to-leave-company.md の本文に公開済み接客適性記事への自然な案内を1文追加。両handoff記録のみ併せて更新。
- 新事実なし。既存本文・画像・CTA・検索メタ・日付維持。内部リンク先の公開、最新headのCIと実preview、本番の確認を実施する。
- 次: 現headのQA後にPR経由マージ、Cloudflare本番確認。リンク先記事の公開後7/14/28日観測を継続。


---
## USER-GROWTH-SECOND-NEW-GRAD-FAILURE-20261230
- reportId / completedInstructionId: USER-GROWTH-SECOND-NEW-GRAD-FAILURE-20261230
- status: DRAFT_REVIEW
- branch: editorial/growth-second-new-grad-failure-20261230
- 実施: 既存の初回転職体験と、書類・面接・内定後の迷い各段階に対応する具体例・既刊への文脈リンク。表は追加しない。本人の経験と架空例を区別し、採用側の理由を推測で断定しない。応募数上限の一般化を削除した。
- 変更ファイル: content/articles/second-new-grad-job-change-traps.md とhandoff記録。タイトル、本文、FAQ、更新日を調整。公開日・URL・既存画像・CTAと実験割付は維持。
- テスト: 同headのCI・Cloudflareプレビュー、本番の本文/リンク/画像/CTA確認待ち。新しい外部事実・求人条件は追加なし。
- 次: 確定日を記録し公開後7/14/28日で表示・順位・クリックを観測。対照不適の場合因果を断定しない。

---
## USER-GROWTH-SECOND-NEW-GRAD-FAILURE-IMAGES-20261230
- reportId / completedInstructionId: USER-GROWTH-SECOND-NEW-GRAD-FAILURE-IMAGES-20261230
- status: DRAFT_REVIEW
- branch: editorial/growth-second-new-grad-failure-20261230
- 実施: 旧heroそのまま、cardは旧絵を余白付きWebP化。本文3枚は NARU 採用済みの和紙色・明朝・橙差し色を参照。繰り返し表を用いない。4枚の寸法・日本語・見切れ目視確認。
- テスト: 旧headのpreviewは4WebP不足で失敗。4枚追加後に最新headのCI・実プレビューを再実施。5内部リンク先は公開HTTP200確認済み。既存CTAの素材・割付・掲載予定先不変。
- 判断: 新規画像デザインの承認が必要。未承認の公開禁止。
- 次: 実previewと承認後の本番検証、既存原稿の置き換えは承認後に行う。


---
## USER-GROWTH-IT-CAREER-FAILURE-LINK-20261231
- reportId / completedInstructionId: USER-GROWTH-IT-CAREER-FAILURE-LINK-20261231
- status: DRAFT_REVIEW
- branch: editorial/growth-it-career-failure-link-20261231
- 実施：既存IT転職体験談の選考失敗の段落後に立て直し記事への案内1文を追加。新事実・画像・CTA・既存タイトル、日付およびほかの記事不変。
- 変更ファイル：content/articles/second-new-grad-it-career-change.md と両handoff記録。
- テスト：最新headのCI、実プレビュー、リンク先・画像・CTA、本番の自己QA。次：公開後7/14/28日測定（リンク先の直近改稿と因果は分離できない）。


---
## USER-GROWTH-APPAREL-EC-20261231
- reportId / completedInstructionId: USER-GROWTH-APPAREL-EC-20261231
- status: DRAFT_REVIEW
- branch: editorial/growth-apparel-ec-no-experience-20261231
- 実施: 企業公式2求人・ハローワーク求人1件（2026-12-31確認）、仕事内容と経験／技能の必須条件、架空商品ページの改善案。旧記事との意図分離、図解3枚とcard1枚。新規事実は一次資料から確認、著者の架空実績なし。
- テスト: WebP規定寸法・文字・画像目視、Drive原稿・保存画像確認済み。同head CI/preview・内部リンク・実表示を検証する。デザイン未承認につき本番不可。
- 次: プレビューとユーザー確認、公開日が変わった場合は更新し再QA、承認後本番確認。


---
## USER-GROWTH-APPAREL-EC-LINK-20270101
- reportId / completedInstructionId: USER-GROWTH-APPAREL-EC-LINK-20270101
- status: DRAFT_REVIEW
- branch: editorial/growth-apparel-ec-link-20270101
- 実施: 接客業転職ガイドのEC運営節に公開済みアパレルEC記事への本文リンク1本。新しい外部主張なし、既存画像・CTA・タイトル・日付不変。
- 変更: content/articles/customer-service-career-change.md、両handoff記録。
- テスト: 同headのCI・実previewと公開状態、画像およびリンクを確認予定。次: 7/14/28日観測。対象新記事の公開と近接するため因果を分離しない。


---
## USER-GROWTH-TURNOVER-CONTAGION-20270101
- reportId: USER-GROWTH-TURNOVER-CONTAGION-20270101
- completedInstructionId: USER-GROWTH-TURNOVER-CONTAGION-20270101
- status: DRAFT_REVIEW
- branch: editorial/growth-turnover-contagion-20270101
- 実施：連鎖退職の記事、本人が確認した先に辞めた側と連鎖側を匿名記載、新規図解3枚とcard。一次出典と架空例を分離。既存CTA等不変。
- テスト：画像4枚のWebP規定寸法・日本語・絵の意味確認。現headのCI、隔離preview・実表示を確認予定。デザイン承認待ち。
- 変更：新規記事Markdown、4WebP、画像プラン、handoff。
- 次：PRの確認とデザイン承認の後に本番。公開日調整と7/14/28日観測。
