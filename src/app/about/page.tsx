import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_OPERATOR } from "@/lib/site-operator";
import { SurveyLink } from "@/components/SurveyLink";
import { PersonJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "磯貝アルト（著者）について",
  description:
    "「NARU」創設者・磯貝アルトのプロフィール。第二新卒で飲食業界からIT/Web業界へ転職。SEO・AIO領域の法人営業を経験し、IT/Web企業への転職が決まりました。",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PersonJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", href: "/" },
          { name: "著者について", href: "/about" },
        ]}
      />

      <div className="max-w-2xl mx-auto px-4 py-16">
        {/* ヘッダー */}
        <div className="flex items-start gap-6 mb-8">
          <div className="shrink-0">
            <Image
              src="/images/author-avatar-illustration.webp"
              alt="磯貝アルトの著者イメージイラスト"
              width={96}
              height={96}
              className="rounded-full"
            />
            <span className="block text-[10px] text-ink-soft text-center mt-1">
              著者イメージイラスト
            </span>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold">
              著者について — 磯貝アルト
            </h1>
            <p className="text-sm text-ink-soft mt-2 leading-relaxed">
              飲食業界から第二新卒でIT/Web業界へ転職し、SEO・AIO領域の法人営業を経験。その後、再び転職活動に取り組み、IT/Web企業への転職が決まりました。自身の転職経験と法人営業の経験をもとに、第二新卒の仕事選びや転職活動に役立つ情報を発信しています。
            </p>
          </div>
        </div>

        <section id="operation" aria-label="NARUの運営情報" className="mb-8 rounded-lg border border-line p-4 text-sm">
          <p><strong>メディア運営：</strong>{SITE_OPERATOR}</p>
          <p className="mt-2">転職体験談は、記事に記載された著者本人の経験に基づいています。</p>
          <Link href="/contact" className="mt-2 inline-flex min-h-11 items-center text-primary underline">記事・サイトについてのお問い合わせ</Link>
        </section>

        <div className="prose">
          <p>こんにちは、磯貝アルトです。</p>
          <p>
            「NARU」は、僕が立ち上げた第二新卒向けの転職メディアです。現在の運営は{SITE_OPERATOR}です。
          </p>
          <p>
            僕は24歳のとき、新卒で入社した飲食業界の会社を約1年で退職し、第二新卒としてIT/Web業界に転職しました。転職活動ではdodaとワークポートの2社を利用し、最終的にdoda経由の自己応募で内定をもらいました。ワークポートとの接点は、ビズリーチに登録した際にエージェントから連絡をもらったのがきっかけです。
          </p>
          <p>
            IT/Web業界では、AIO（AI Optimization）対策を手がける企業で法人営業を経験しました。人材紹介会社・人材派遣会社や不動産業界などのクライアントに対し、SEO・AIO領域の提案から商談、契約後のコンサルティングまで担当。その後、再び転職活動に取り組み、IT/Web企業への転職が決まりました。
          </p>
          <p>
            転職活動を経験した当事者としての視点と、検索マーケティング・AI領域での実務経験を活かし、求人票・公式資料・一次情報を確かめながら、「第二新卒が納得して転職できる情報」を発信しています。
          </p>

          {/* プロフィール */}
          <h2>プロフィール</h2>
        </div>

        <div className="border border-line rounded-lg bg-bg-soft my-4 overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {[
                ["名前", "磯貝アルト"],
                ["立ち上げたメディア", "NARU"],
                [
                  "専門分野",
                  "第二新卒転職、IT/Web転職、転職エージェント、SEO、AIO",
                ],
                ["現在の状況", "IT/Web企業への転職が決まりました"],
                [
                  "これまでの担当領域",
                  "SEO・AIO提案営業、コンサルティング",
                ],
                ["これまでの主なクライアント", "人材紹介会社・人材派遣会社、不動産業界 など"],
              ].map(([label, value]) => (
                <tr key={label} className="border-b border-line last:border-b-0">
                  <th className="text-left px-4 py-3 bg-bg-soft font-medium text-ink-soft w-[140px] align-top">
                    {label}
                  </th>
                  <td className="px-4 py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose">
          {/* 転職活動の実績 */}
          <h2>初回転職時の実績</h2>
          <p>以下は、飲食業界からIT/Web業界へ転職した際の実績です。今回の転職活動とは分けて掲載しています。</p>
        </div>

        {/* 実績セクション — 背景画像 + HTMLテキスト */}
        <section
          className="relative my-6 rounded-xl overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about-stats-bg.png')" }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 px-6 py-10 md:px-10 md:py-14">
            <div className="text-center mb-10">
              <span className="text-sm font-medium text-amber-soft tracking-widest uppercase">
                年収の変化
              </span>
              <div className="font-sans text-4xl md:text-5xl font-bold text-white mt-2 tracking-tight">
                350万 → 400万
              </div>
              <span className="inline-block mt-2 text-sm text-white/80">
                飲食業界 → IT/Web業界
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1.4fr] gap-5 md:gap-6">
              <div className="bg-white/90 rounded-lg px-4 py-5 text-center shadow-sm border border-white/60">
                <span className="block font-sans text-xl md:text-2xl font-bold text-ink whitespace-nowrap">
                  約3ヶ月
                </span>
                <span className="block text-xs text-ink-soft mt-1">
                  活動期間
                </span>
              </div>
              <div className="bg-white/90 rounded-lg px-4 py-5 text-center shadow-sm border border-white/60">
                <span className="block font-sans text-xl md:text-2xl font-bold text-ink whitespace-nowrap">
                  約30社
                </span>
                <span className="block text-xs text-ink-soft mt-1">
                  応募企業
                </span>
              </div>
              <div className="bg-white/90 rounded-lg px-4 py-5 text-center shadow-sm border border-white/60">
                <span className="block font-sans text-xl md:text-2xl font-bold text-ink whitespace-nowrap">
                  2社
                </span>
                <span className="block text-xs text-ink-soft mt-1">
                  内定獲得
                </span>
              </div>
              <div className="bg-white/90 rounded-lg px-4 py-5 text-center shadow-sm border border-white/60">
                <span className="block font-sans text-sm md:text-base font-bold text-ink">
                  doda・
                  <br />
                  ワークポート
                </span>
                <span className="block text-xs text-ink-soft mt-1">
                  利用サービス
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="prose">
          <p>
            転職活動ではうまくいったことだけでなく、思うように進まなかったことや失敗した経験もあります。そのため、このサイトでは成功談だけではなく、実際に感じたことや悩んだことも含めて発信しています。
          </p>

          {/* NARUを立ち上げた理由 */}
          <h2>NARUを立ち上げた理由</h2>
          <p>
            転職活動中、「第二新卒向けの情報」を探しても、広告目的のランキング記事や、実体験に基づかない一般論ばかりが目につきました。
          </p>
          <p>
            実際に転職活動を経験してみると、エージェントの対応や面接の手応えは、一般的な記事に書かれている内容とかなりギャップがありました。「自分のリアルな体験をベースに、第二新卒の役に立つ情報を発信できないか」と考えたのが、NARUを立ち上げたきっかけです。
          </p>

          {/* このサイトで発信していること */}
          <h2>このサイトで発信していること</h2>
          <ul>
            <li>転職エージェントの比較・実体験レビュー</li>
            <li>IT/Web業界の職種・働き方の解説</li>
            <li>第二新卒の転職で役立つノウハウ（職務経歴書、面接対策など）</li>
            <li>転職活動の失敗談・後悔したこと</li>
            <li>AIO/SEO業界のリアルな働き方</li>
            <li>新しい採用手法の解説（スキルベース採用、AI面接など）</li>
          </ul>

          {/* 記事制作について */}
          <h2>記事制作について</h2>
          <p>
            NARUの記事は、以下のステップで制作しています。
          </p>
          <ol>
            <li>
              <strong>キーワード調査・構成設計</strong>
              ：読者の検索意図を分析し、記事の骨子を設計します
            </li>
            <li>
              <strong>下書き作成（AI活用）</strong>
              ：Claude
              Codeを活用して下書きを生成します。実体験が必要な箇所はプレースホルダーとして残します
            </li>
            <li>
              <strong>実体験の挿入・事実確認</strong>
              ：私自身の経験をもとに、下書きの体験談パートを執筆・修正します
            </li>
            <li>
              <strong>ファクトチェック</strong>
              ：数値・サービス情報・法的な記述に誤りがないか確認します
            </li>
            <li>
              <strong>公開・更新</strong>
              ：公開後も定期的に情報を見直し、古くなった内容は更新しています
            </li>
          </ol>

          {/* 編集ポリシー */}
          <h2>編集ポリシー</h2>
          <ul>
            <li>
              記事の下書きにはAI（Claude Code）を活用していますが、実体験・事実確認・編集はすべて執筆者本人が行っています
            </li>
            <li>
              AIに体験談を捏造させることはありません。実際に経験したことだけを発信しています
            </li>
            <li>
              公式情報・実体験・第三者からの情報は、記事内で区別して記載するよう努めています
            </li>
            <li>
              現在、アフィリエイトリンクは掲載していません
            </li>
            <li>
              掲載情報に誤りがあった場合は、速やかに訂正します
            </li>
          </ul>

          {/* 調査へのご協力のお願い */}
          <h2>調査へのご協力のお願い</h2>
          <p>
            NARUでは、第二新卒の転職に関する独自調査を実施しています。実際に転職活動を経験した方の声をもとに、より正確で役立つ情報を発信していくことが目的です。
          </p>
          <p>
            回答は3分程度で完了します。ぜひご協力ください。
          </p>
          <p>
            <SurveyLink>
              第二新卒の転職に関するアンケートに回答する →
            </SurveyLink>
          </p>
        </div>
      </div>
    </>
  );
}
