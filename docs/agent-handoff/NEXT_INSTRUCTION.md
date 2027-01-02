# Next Instruction

- instructionId: `NONE`
- issuedBy: `ChatGPT`
- target: `Claude Code`
- status: `IDLE`
- mode: `CLOUD_CLAUDE_BRIDGE`

## Current state

No Claude task is active on master.

To start a task, ChatGPT must first create or reuse a dedicated task branch and Draft PR, then update that branch's `STATE.json` to `status: RUN_CLAUDE` with a new unique `instructionId`.

After writing a concrete instruction here, ChatGPT triggers the cloud worker by commenting on that PR:

```
@naru-autopilot <instructionId>
```

Claude must execute only that instruction, update `REPORT.md`, and stop. ChatGPT reviews the resulting diff and tests before deciding whether a second instruction is needed.

## Default limits

- `maxClaudeTurns`: 8
- workflow hard cap: 8
- autonomous review/implementation rounds: 2
- no recursive self-trigger
- no direct push to master
- no production merge/deploy without the normal NARU gates and required approval

## UI decoration review — USER-UI-DECORATION-20261005

User requested implementation using the Xserver readability article as reference. Authorized: dedicated `ui/article-decoration-refresh` branch, Draft PR, isolated Cloudflare preview. No master push, merge or production deploy. No Claude task is requested.


## USER-ARTICLE69-DATE-20261010
ユーザーの「それ直して」に基づき、記事69のdatePublished/dateModifiedを実公開日2026-10-09へ修正する。専用PR作成、同head CI確認、squash mergeとCloudflare本番検証を許可。本文・画像・他PRは変更しない。Claudeタスクは起動しない。

## USER-SHINDAN-RPG-PUBLISH-20261010
ユーザーが「公開していいよ細かい修正はこっちでする」と明示承認。PR #180のReady化、masterへのPR経由マージ、Cloudflare本番デプロイ、実際の /shindan の確認を許可。追加のUI修正・他PRのマージは行わない。master直接pushなし。Claudeタスクは起動しない。

## USER-NARU073-CATEGORY-FIX
ユーザー「修正してすぐ」に基づき記事73のcategoryを独自調査から業界解説へ修正する。専用PR作成、CI確認、head固定squash merge、Cloudflare本番確認を許可。本文・画像・他記事は変更しない。Claude起動なし。

## USER-HIDE-RPG-CTA-20261014
ユーザー「RPG診断のCTA全部非表示にしといて」。専用PRで全サイトのRPG診断CTAを非表示にし、CI確認後head固定squash mergeとCloudflare本番反映・検証を許可。master直接push・Claude起動なし。


## USER-SEASONAL-20261104-82
ユーザー指示により記事82の本文、出典確認、画像プラン・プロンプト、専用ブランチとDraft PRを許可。master直接push、merge、本番deployは行わない。Claudeタスクは起動しない。


## USER-SEASONAL-20261104-83
ユーザー指示により記事83の本文、出典確認、画像プラン・プロンプト、専用ブランチとDraft PRを許可。master直接push、merge、本番deployは行わない。Claudeタスクは起動しない。

## USER-INTERNAL-LINK-20261106
ユーザー指示に基づき、業務委託の関連記事への本文リンク追加とDraft PRを許可。プレビュー確認後に公開判断。

## USER-SIDEBAR-AD-20261107
ユーザーの添付写真の丸印に基づき、著者紹介直下の右サイドバーへ広告を配置する。保存済み最多表示記事 offer-letter-before-acceptance-not-provided にユーザー提供KOSMOバナーと計測画像を設定する専用ブランチ・Draft PR・Cloudflareプレビューを許可。既存のスマホ非表示を維持。master直接push、未承認のmerge/本番公開、Claude起動は行わない。

## USER-AD-EXPANSION-20261107
ユーザー「増やせるところは増やして。横に広告入れるやつも増やしたい」に基づき、既存PR #263を再利用し広告の明示的記事別マッピング、原寸300×250サイドバー、スマホ記事末尾を実装・検証する。24記事+通知書へKOSMO、既掲載の兼業・競業記事へAnycrew横枠。既存広告PRの本文変更を重複させない。Draft PR更新とプレビューは許可。表示変更後の同head目視承認前はマージ・本番公開しない。


## USER-AUTHOR-BIO-20261107
ユーザー「OK。それの方針でやろう」に基づき、著者情報をSEO・AIO法人営業の経験、人材業界への転職決定・内定承諾済み・入社前へ更新する。勤務先名は掲載しない。初回転職実績の350→400万円・約30社・2社内定は初回と明記。専用fixブランチ・Draft PR・既存CloudflareプレビューとQAを許可する。公開は新headのプレビュー目視承認後。記事候補は提案のみ、選択前に記事化しない。master直接push・Claude起動なし。


## USER-AUTHOR-CORRECTION-20261107
ユーザーの明示修正「内定を承諾し入社を控えていますってのいらない」「ビズリーチ人材業界じゃないし」を優先。著者ページ・サイドバー・JSON-LDの転職先表現を「IT/Web企業への転職が決まりました」に訂正し、内定承諾・入社前の説明を削除する。既承認の著者更新への指定文言訂正として専用PR、CI/Cloudflare検証、PR経由マージ、本番確認を許可。勤務先名は非掲載。その他記事制作は未選択のまま。


## USER-ARTICLE086-20261107
ユーザーが会社選びの実体験記事の構成に「OKやって」。記事86（second-career-change-job-selection-axis）の原稿、調査、画像4枚の完成プロンプト、専用ブランチ・Draft PR・Drive保存を許可。提供素材と本人の最新発言を優先。勤務先・担当者実名と個別金額は非掲載。AI面接対策の記事は未選択。画像未受領、本人による体験内容確認・Human Fact Check・最新headのCI/Cloudflare Preview・ユーザー目視承認前はmerge/予約/公開禁止。Claude起動なし。


## USER-ARTICLE086-REWRITE-CHATGPT-20261107
ユーザーの追加指示に従い、既存PR273を再利用。ChatGPTに何を伝え、問い返しで何を整理し、どの資料や会社説明と照合したかを具体化する。質問例は読者向け例と明記。議事録等の取得には言及しない。画像4枚は維持。改訂版へのユーザー目視確認前はmerge・公開禁止。

## USER-ASP-CREATIVES-20261107
ユーザー提供UZUZ/Jobs/ZENの9素材を元コード・寸法のまま登録し、既承認の広告拡張方針に基づき記事別広告を使い分ける。専用fixブランチ・Draft PR・CI/Cloudflare previewを許可。本文/画像/既存CTAは保持し、既存広告PRは再作成・マージしない。修正後headのプレビュー目視承認前は本番公開しない。Claude起動なし。

## USER-CONTEXTUAL-ADS-20261108
ユーザー「やれる部分だけあってほしい」を広告配置改善の実施指示として受領。3記事（企業研究・ポートフォリオ・報酬比較）の既存スマホ末尾バナーを文脈に合う本文位置へ移す。元コード/原寸・PR表示を維持。広告数・本文原稿・既存横広告は維持。専用fixブランチ・Draft PR・ローカルQA・Cloudflare previewを許可。プレビュー未承認で本番公開しない。Claudeタスクなし。

## USER-LONGTAIL-PAY-20261108
ユーザーのGSC上位以外を伸ばす指示に基づき、報酬・休業の説明後に有給/残業代記事、入金と支出の説明内に振込手数料記事の本文リンクを各1本追加。 当記事専用ブランチ・Draft PR・既存QA/Cloudflare previewを許可。GSC生データ・数値はGitへ保存しない。未承認の本番公開、他記事/広告の変更、Claude起動なし。

## USER-LONGTAIL-QUIT-20261108
ユーザーのGSC上位以外を伸ばす指示に基づき、契約書が手元にない読者を条件明示記事へ案内。勤怠報告の既存箇条書きから勤怠/労働者性記事へリンク。各1本追加。 当記事専用ブランチ・Draft PR・既存QA/Cloudflare previewを許可。GSC生データ・数値はGitへ保存しない。未承認の本番公開、他記事/広告の変更、Claude起動なし。

## USER-LONGTAIL-TERMINATION-20261108
ユーザーのGSC上位以外を伸ばす指示に基づき、契約確認の節から契約書なし記事、精算の節から未払い記事へ各1本追加。判断要素の案内は既に複数ある親記事リンクの1本を偽装フリーランス専用記事へ付け替え。 当記事専用ブランチ・Draft PR・既存QA/Cloudflare previewを許可。GSC生データ・数値はGitへ保存しない。未承認の本番公開、他記事/広告の変更、Claude起動なし。

## USER-LONGTAIL-PUBLISH-20261108
ユーザー「本番反映よろしく」によりPR276/277/278の目視承認と本番公開を受領。承認済み記事blobを維持し、共通進捗記録の競合回避用統合のみ行う。最新headのCI/Cloudflare preview成功・mergeable確認後、expected head固定のPR経由マージと本番検証を許可。master直接push・他PR公開・Claude起動なし。


## USER-VALUECOMMERCE-20261108
ユーザー提供ValueCommerce 10素材（TechClips/Geekly/ASSIGN/リクルートエージェント）を現物確認し、対象記事の明示マッピングと原コード保持で掲載する。専用fixブランチ、Draft PR、CI、Cloudflare previewを許可。素材の寸法・SID/PID・noscript・テキスト広告の1px計測画像は保持。記事本文/画像/旧CTAは変更しない。ユーザーによる最新プレビュー目視承認前のmerge/本番公開は禁止。Claude起動なし。


## USER-VALUECOMMERCE-PUBLISH-20261108
ユーザー「問題なし」によりPR279のプレビューhead c88a633dcdf7bcdd827aa1f20bb972ab05c432a0を目視承認。本承認を記録する文書のみ更新し、表示・コードは不変。最新head CI/Cloudflare preview成功とmergeable確認後、head固定squash mergeとCloudflare本番反映・10記事の検証を許可。master直接push・他PR公開・Claude起動なし。

## USER-REWRITE-20261126

ユーザー「改善まで手をつけて」に基づき、提案した4記事の本文・検索表示を修正する。1記事ずつ専用ブランチとDraft PRでレビューに出し、既存のCloudflare記事プレビューを使用する。本番反映は別途判断する。Claudeタスクは起動しない。

## USER-REWRITE-PUBLISH-20261126

ユーザー「本番反映まで持って行って」により、PR #295〜#298の本番公開を承認。対象記事のプレビューとCIを確認し、対象headを指定してPR経由でマージする。Cloudflare本番デプロイと対象4記事の表示を確認する。

## USER-NEW-QUERY-20261204

承認された新規クエリ施策を進める。「業務委託から正社員」は既刊記事が同じ意図を扱うため既刊へ集約する。「離職後の最初の7日間」は専用ブランチとDraft PRで原稿を準備する。提携の相談導線は受け入れ条件・申込先を確認して設定する。

## USER-ARTICLE310-PUBLISH-20261204

ユーザーのNARU公開までの委任と今回の画像制作依頼に基づき、PR #310に記事画像4枚と本文の強調を追加する。記事QA・Cloudflareプレビュー確認後、PR経由で本番公開する。

## USER-ARTICLE310-COVER-20261204

ユーザーの「アイキャッチやり直し」に基づき、対象記事のアイキャッチを差し替え、PRとCloudflareプレビューを経て本番公開する。

## USER-AFFILIATE-REMOVE-20261207

ユーザーの「今日切り替えしたい」「アフィリエイトリンク全部剥がしてほしい」に基づき、公開サイト上の成果報酬リンク・バナー・計測画像・専用CTAの停止に限り、専用PR、通常の検証、head固定マージ、Cloudflare本番検証を許可。記事URL・著者・検索メタデータ・通常の出典と内部リンク・GA4・AdSenseは維持。相談予約リンクの公開と法人表記・権限移管は本PRに含めない。master直接push・Claudeタスクなし。

## USER-NARU-OPERATOR-CONSULTATION-20261207

ユーザー確認済みの体制に基づき、運営表記は株式会社キャリアクエスト、予約受付・職業紹介は株式会社エアーアクション。成果報酬リンク停止の本番確認後、運営表記と2本限定の外部予約導線を別々の変更として公開する。TimeRexには直接リンクし、NARU側で予約情報を入力・転送させない。記事URL・既存著者・タイトル・本文・公開日を維持。権限変更・ドメイン移管・個人データ移管・マスター直接pushなし。

## USER-NARU-MOBILE-READING-20261207

ユーザー依頼に基づき、経営ハッカー実測の本文文字組み、スマホの長文表の縦積み、承認済み2記事の相談CTAの見た目と位置を改善する。記事本文・URL・著者・検索メタデータ・予約先・掲載対象は維持。専用UI PRとCloudflareプレビューを使い、端末幅と通常の公開条件を検証する。master直接pushなし。

## USER-NARU-STOP-STACKED-TABLE-20261207

ユーザーの訂正「それはなし。もっと見づらい」に基づき、#317の表変更だけを切り戻す。経営ハッカーを参考にした本文の文字組み、既存2記事のCTA、URL・記事内容・著者は維持。新しい表は提案のみ。専用UI PRで同headのCloudflareプレビューを確認してから本番へ反映し、公開URLで確認する。


## USER-READING-POPUP-EXPANSION-20261217

ユーザーの依頼に基づき、閲覧と次の転職相談の関連性を確認した4記事に既存中央ポップを追加。専用ブランチ・Draft PR・対象4本の隔離Cloudflareプレビューを許可。本番マージ・配信は最新プレビュー確認後。記事本文・画像・既存の予約先とクリエイティブ比較（26本）を維持。Claudeタスクは起動しない。

## USER-SEO-GROWTH-20261226

ユーザーの海外SEO施策導入の明示承認（2026-12-26）と非デザイン変更の自己QA後の公開委任（2026-12-25）に基づき、成長目的の技術変更を独立した専用ブランチ・Draft PRで進める。対象は、(1) GSCの順位帯・端末別の自サイト実測に基づくクリック獲得余地、時系列カニバリ候補・検索需要の監査候補、(2) AI検索の公式GSC計測と非AI検索を含む既存日次集計の互換性、(3) 公開GitHub ActionsでのGSC生指標の保存防止、既存の認可済み非公開Slack報告の維持。生データ・推定クリック数を公開Git、公開artifact、ログに出さない。専用PR、差分確認、対象headのCI/必要なCloudflareプレビュー成功・mergeable確認、expected-head固定のPR経由マージ、Cloudflare本番デプロイと日次処理・表示の検証を許可。既存デザイン・画像・CTA・記事本文・URL・計測先をこの技術PRでは変更しない。検索順位/流入増加は保証しない。master直接push・Claude起動なし。デザイン変更の別途確認や既存のQA安全策を免除しない。過去artifactの削除は今回含めない。

## USER-SEO-GROWTH-CUSTOMER-SERVICE-20261226

新規成長を優先するユーザー指示に基づき、接客業から異業種へ転職する20代向け記事の専用ブランチ、Draft PR、検証、隔離Cloudflareプレビューを実施する。既存公開記事で承認済みの画像パターンを参考に新規記事専用画像を4枚用意する。既存記事・画像・CTA・共通デザインは変更しない。GSC・外部KW調査の非公開数値をGitへ保存しない。デザイン確認とHuman Fact Checkが現headに対して成立するまでmerge・本番公開を行わない。Claudeタスク起動なし。


## USER-SEO-GROWTH-CUSTOMER-SERVICE-LINKS-20261227

ユーザーの成長SEO運用・非デザイン変更公開委任に基づき、既に本番公開された接客業から転職記事への文脈内リンクを second-new-grad-it-interview-questions から1本追加する。2本目は別PRで実施する。新事実・画像・CTA・タイトル・日付変更なし。専用ブランチ、PR、差分・最新head CI・Cloudflare preview実表示確認後にhead固定squash merge、本番確認を許可。公開実数のGit保存・master直接push・Claude起動なし。

## USER-SEO-GROWTH-INSIDE-SALES-20261227

ユーザーの12/27「キーワード選定しながら新規記事ないしはリライトしておいて」と成長SEO方針に基づき、独立検索意図のインサイドセールス適性記事を制作する。記事専用ブランチ、画像4枚・一次出典・架空会話および引き継ぎ練習、Draft PR、CIとCloudflare隔離previewを許可。既存記事・CTA/コホート・デザイン共通実装変更なし。新画像のデザイン確認とHuman Fact Check、同headのCI/preview、PR経由マージと本番検証までの公開ゲートを維持。公開日は実公開日に合わせる。非公開GSC・キーワード調査数値はGitに記録しない。

## USER-IS-APTITUDE-REWRITE-20261227

ユーザーの12/27 21:44「デザインは酔いが、内容かえたい。このクエリって、自分の持ってるスキルが行かせるかどうか知りたいから、例えば居酒屋経験があるとか、喋るのが好き、MBTIがこれこれとかいう人向けに作ってやって」に基づき、IS記事本文・タイトル・メタ情報・FAQを経験・性格・MBTIの自己理解中心に修正する。初版は直前の承認で既にマージ済みのため別PRで対応。承認済み画像4枚のblob不変、共通デザイン・CTA・URL・公開日維持。既知の本人の飲食からIT/Web営業への転職と先回りの経験のみ利用。MBTIは適性判定・採用選別・能力評価と混同しない。最新headのCI・隔離preview・一次出典・差分・画像配置の自己QA後、非デザイン修正のみPR経由の本番公開と検証を許可する。
## USER-NARU-POPUP-CREATIVE-20261228
ユーザーの「表示数と、スクロールしたときのCTAにもこの4案つけて、けいそくたのむ」に基づき、既存承認済4案を既存の追加スクロールポップ4記事に1案ずつ配置し、GA4表示/クリックを本文と別のイベント名で計測する。本文26記事の割付・予約先・ポップ発火条件・旧CAポップ・本文/画像は変更しない。承認済み素材と既存レイアウトを再利用。専用Draft PR、同head CI・限定Cloudflareプレビューと実表示検証後、PR経由のsquash merge・本番Cloudflare確認を許可。master直接push・Claude起動なし。

## USER-GROWTH-INTERNAL-LINK-IS-20261228
優貴の継続SEO成長運用・非デザイン自己QA公開委任に基づく、接客業ガイドの営業職節から公開済IS適性記事への自然な内部リンク1件。本文の新規主張・タイトル・日付・画像・CTA・その他記事は不変。専用Draft PR・同head CI/Cloudflare preview・head固定squash merge・本番検証を許可。Claude起動なし。

## USER-GROWTH-CONTACT-SUITABILITY-20261228
成長SEO委任に基づく「接客業 向いてない」別の現職・適性判断意図の記事。既存接客業転職ガイド・IS適性記事とは役割を分ける。実体験は飲食→IT/Web法人営業・先回り・福利厚生確認の反省の範囲、架空記入例明記、一次情報リンク確認。専用Draft PR・既存パターン4画像と限定Cloudflare previewを準備、デザイン確認後にのみ本番。Claudeタスク起動なし。

## USER-REVIEW-CONTACT-SUITABILITY-20261228
ユーザーの19:24「まずポップが無い。同じ表ばっかで見づらい。おもんない」に基づき、#383を同PR上で修正。想定場面と具体的な読み物・職種例、表は5から1（面接質問）に削減。承認済み既存吹き出しCTAを新記事の中盤以降に追加、既存のポップ表示条件・クリック先・4案固定割付・本文26記事・計測イベントを維持。新記事のポップはspeechの追加1記事として計測。新規CTA素材生成なし。既存記事画像4枚維持、同head CI・実previewを再確認、再度ユーザーのデザインOKを得てから公開。Claudeタスク起動なし。


## USER-GROWTH-CONTACT-SUITABILITY-LINK-20261229
ユーザーの成長SEO運用と非デザイン自己QA公開委任に基づき、既存の仕事は好きだけど会社を辞めたい記事から公開済み接客適性記事への文脈内リンクを1本追加する。新規事実・タイトル・日付・画像・CTAの変更なし。専用Draft PR、同head CI・Cloudflare実プレビュー、head固定squash merge、本番確認を許可。master直接push・Claude起動なし。


## USER-GROWTH-SECOND-NEW-GRAD-FAILURE-20261230
優貴の成長SEO・非デザイン変更の自己QA後公開委任に基づき、既存の第二新卒転職失敗記事を同一URLで見直す。確定済み本人の初回転職の記録のみ利用し、架空の書類・面接・質問例は明記。求人選び・面接・条件確認を各既刊へ案内し、断定的な応募件数制限等を修正する。既存画像・CTA素材/割付・共通デザインに変更なし。専用Draft PR、同headのCI/Cloudflare previewと差分・本文/リンク/画像/CTA確認後のPR経由head固定マージ・本番確認を許可する。非公開実測値の公開Git保存、master直接push、Claude起動なし。

## USER-GROWTH-SECOND-NEW-GRAD-FAILURE-IMAGES-20261230
既存の旧形式記事の必須4画像WebPゲート不成立を解消し、既存NARUスタイルに揃えた本文3枚を追加。既存hero PNGはそのまま、cardは同じ絵の縮小と背景余白で作る。数字や新規事実は画像に含めない。既存CTAクリエイティブ・コホートは不変。デザインのユーザー承認前に本番公開しない。専用PR #385のheadを更新し、同headのCI・実previewを再確認する。


## USER-GROWTH-IT-CAREER-FAILURE-LINK-20261231
ユーザーの成長SEO運用と非デザイン自己QA公開委任に基づき、IT転職体験談から本番公開済の選考段階別の立て直し記事への自然な内部リンク1本を追加する。新規事実・画像・CTA・タイトル・日付変更なし。専用Draft PR・同head CI/Cloudflare実preview・head固定squash merge・本番検証を許可。master直接push・Claude起動なし。


## USER-GROWTH-APPAREL-EC-20261231
継続成長SEO・記事選定委任に基づく、アパレル販売からECに移る前の応募可能性、同一企業の経験者・未経験者向けの条件、店舗業務も含む求人例、自主制作メモの新規記事作成。専用Draft PR・新規画像4枚・同head CI・Cloudflare隔離previewを許可。デザインユーザー承認前は未公開。既存記事・画像・CTA割付・共通デザイン変更なし。非公開GSCやKW調査数字はGitへ記録しない。


## USER-GROWTH-APPAREL-EC-LINK-20270101
成長SEO・非デザイン自己QA公開委任に基づく、接客業転職ガイドのEC運営節から公開済みアパレルEC記事への自然な本文リンク1本。新規事実・既存画像・CTA・タイトル・日付変更なし。専用Draft PR、同head CI・Cloudflare実preview、head固定squash mergeと本番確認を許可する。master直接pushなし。


## USER-GROWTH-TURNOVER-CONTAGION-20270101
ユーザーが退職インフルエンサー関連の記事を希望し、最初の飲食業界の勤務先では先に退職、次のIT/Web勤務先では連鎖側だったと明示。匿名の実体験、2022年Adecco調査と2009年学術研究、架空ケース・残る側の判断と行動、既存パターンの専用4画像を用いた記事Draft PR・隔離Cloudflare previewを許可。企業実名・未確認の退職理由は掲載しない。既存記事・CTA・共通UIは変更しない。デザインの最新head確認・Human Fact Check・CI・previewを満たすまでは公開禁止。公開日が変われば合わせる。非公開検索データはGitに保存しない。


## USER-GROWTH-TURNOVER-CONTAGION-LINK-ALTERNATE-20270102

継続成長SEO・非デザインの自己QA後公開委任に基づき、短期離職の既刊の『短期離職は本人だけで完結しない』節から連鎖退職記事へ、残る側の読者に役立つ本文内リンク1本を追加する。先行#390は既存画像規格のQA不成立でDraft保留。代替元記事の既存WebP4枚、本文、タイトル、日付、CTA・共通UIを維持し新規事実は加えない。専用Draft PR、最新head CI/Cloudflare実preview・head固定マージ・本番確認を許可。master直接pushなし、QAを回避しない。


## USER-GSC-PRIVATE-POSITION-BANDS-20270102

1月回復計画に基づき、その日に取得している現在/前期14日確定Web page×query行の平均順位を1–3、4–10、11–20、21+に分類し、可視行数・表示・クリック・CTRとTop20内外を既存の認可済み非公開Slack日次digestにだけ追加する。順位不明や無効・重複、返却上限、サイト総計との集計粒度差を明記。新規API呼び出しなし、公開gsc-signal.jsonのschema・既存記事・CTA・画像・公開指標は変更しない。合成fixtureの単体/entrypointテスト、専用Draft PRとCI・head固定マージ・既存運用の実行確認を許可。公開Git/ログに実測値を置かない。
