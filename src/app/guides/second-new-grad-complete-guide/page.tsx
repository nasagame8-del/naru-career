import type { Metadata } from "next";
import Link from "next/link";
import { FloatingTableOfContents } from "@/components/FloatingTableOfContents";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "第二新卒×IT/Web転職 完全ガイド",
  description:
    "第二新卒でIT/Web業界への転職を考えている方へ。基礎知識、転職活動の進め方、エージェント比較、職務経歴書の書き方、面接対策、採用トレンドまで、既存30本以上の記事を1ページにまとめた完全ガイドです。",
  alternates: {
    canonical: "/guides/second-new-grad-complete-guide",
  },
  openGraph: {
    title: "第二新卒×IT/Web転職 完全ガイド",
    description:
      "基礎知識から実体験まで。第二新卒のIT/Web転職に必要な情報を30本以上の記事で網羅した完全ガイド。",
    type: "website",
    siteName: "NARU",
    locale: "ja_JP",
    url: "/guides/second-new-grad-complete-guide",
    images: ["/logo-wordmark.png"],
  },
};

const faqData = [
  {
    question: "第二新卒とは何歳まで？",
    answer:
      "明確な法律上の定義はありませんが、一般的には学校卒業後おおむね3年以内の若手を指します。年齢でいうと25〜26歳程度が目安です。企業によって解釈が異なるため、気になる求人があれば応募条件を直接確認するのが確実です。",
  },
  {
    question: "転職活動はいつから始めるべき？",
    answer:
      "在職中に始めるのが基本です。退職してからだと収入が途絶え、焦って条件を妥協しやすくなります。転職エージェントへの登録・面談は在職中でも可能です。実際の活動期間は2〜3ヶ月が目安ですが、準備（自己分析・書類作成）を含めると3〜4ヶ月見ておくと余裕があります。",
  },
  {
    question: "転職エージェントは何社使うべき？",
    answer:
      "2〜3社がおすすめです。1社だけだと求人の幅が狭くなり、4社以上だとやり取りが煩雑になります。大手総合型（doda等）と特化型を組み合わせると、求人の網羅性とサポートの質を両立しやすいです。",
  },
  {
    question: "プログラミング未経験でもIT業界に転職できる？",
    answer:
      "できます。IT/Web業界にはエンジニア以外の職種（営業、マーケター、カスタマーサクセス、広報など）が多数あります。プログラミングスキルがなくても転職可能な職種は想像以上に幅広いです。",
  },
  {
    question: "転職で年収は上がる？",
    answer:
      "業界や職種によりますが、飲食・小売などの業界からIT/Web業界へ転職した場合、年収が上がるケースは多いです。ただし、未経験転職の場合は一時的に横ばいまたは微減になることもあります。中長期的なキャリアパスで考えることが重要です。",
  },
];

// 記事リンクデータ
const basics = [
  {
    slug: "what-is-second-new-grad",
    title: "第二新卒とは？定義・年齢の目安",
    desc: "「第二新卒」の定義、対象年齢、新卒・中途との違いを整理します。",
  },
];

const worries = [
  {
    slug: "vaguely-want-to-quit",
    title: "「なんとなく辞めたい」の正体を分解する",
    desc: "モヤモヤを4つの切り口で言語化するワークと実体験。",
  },
  {
    slug: "promotion-blocked-by-boss",
    title: "昇進できない理由が「上司の主観」だったら？",
    desc: "評価基準が不明確な環境で何ができるかを考えます。",
  },
  {
    slug: "unfair-evaluation-not-spoiled",
    title: "評価に納得いかないのは甘え？",
    desc: "不満の正体を「感情」と「事実」に切り分けて整理します。",
  },
  {
    slug: "certification-exam-on-hold",
    title: "資格試験を\"保留\"にされた話",
    desc: "受けさせてもらえない理由が実力ではなく上司の都合だった実体験。",
  },
  {
    slug: "small-trigger-to-quit",
    title: "転職を決めたきっかけは、実は些細なことだった",
    desc: "引き金と原因は違う。些細なきっかけの裏にある蓄積の話。",
  },
  {
    slug: "job-change-timing-3months",
    title: "転職タイミング、実際に動いた3ヶ月間の記録",
    desc: "いつ動き出し、何をしたかの実体験タイムラインです。",
  },
  {
    slug: "it-industry-quit-myth",
    title: "「IT業界はやめとけ」と言われて転職した話",
    desc: "周囲に反対された状況で、なぜIT業界を選んだのか。",
  },
  {
    slug: "second-new-grad-job-change-traps",
    title: "第二新卒が陥りやすい転職の罠と回避策",
    desc: "実際に失敗した経験から学んだ注意点をまとめます。",
  },
];

const steps = [
  {
    label: "STEP 1：自己分析・書類準備",
    articles: [
      {
        slug: "resume-writing-second-new-grad",
        title: "職務経歴書、第二新卒はここで差がつく",
        desc: "飲食業界の経験をポータブルスキルに翻訳した実例付き。",
      },
    ],
  },
  {
    label: "STEP 2：エージェント選び・応募",
    articles: [
      {
        slug: "agent-comparison-2026",
        title: "doda・ワークポート比較（実体験）",
        desc: "実際に2社使って内定を得た経験からの比較レビュー。",
      },
      {
        slug: "agent-site-vs-agent-usage",
        title: "転職サイトとエージェントの使い分け方",
        desc: "両方使って分かった、それぞれの強み・弱み。",
      },
      {
        slug: "agent-referral-vs-self-apply",
        title: "エージェント紹介 vs 自己応募",
        desc: "どちらが内定に近かったか、実体験から比較。",
      },
      {
        slug: "agent-free-and-cancel",
        title: "エージェントは本当に無料？途中で断れる？",
        desc: "費用の仕組みと途中辞退の実際。",
      },
      {
        slug: "recruitment-agency-business-model",
        title: "人材紹介の仕組みを「中の人」が解説",
        desc: "エージェントのビジネスモデルを知ると使い方が変わる。",
      },
      {
        slug: "bizreach-second-new-grad",
        title: "ビズリーチは第二新卒でも使える？",
        desc: "実際に登録してみた結果と、届いたスカウトの実態。",
      },
    ],
  },
  {
    label: "STEP 3：面接・選考",
    articles: [
      {
        slug: "interview-failure-why-this-job",
        title: "面接で「なぜこの職種を？」と聞かれて詰まった話",
        desc: "志望動機の言語化に失敗した実体験と、そこから学んだこと。",
      },
      {
        slug: "casual-interview",
        title: "カジュアル面談の活用法",
        desc: "本選考前に企業のリアルを知るための面談活用術。",
      },
    ],
  },
  {
    label: "STEP 4：退職・入社準備",
    articles: [
      {
        slug: "how-to-resign-experience",
        title: "退職の伝え方・有給・ボーナスの実体験",
        desc: "誰に、いつ、どう伝えたか。退職手続きのリアル。",
      },
      {
        slug: "second-new-grad-retirement-pay",
        title: "第二新卒に退職金は出ない？",
        desc: "知らないと損する退職金制度の話。",
      },
    ],
  },
];

const itCareer = [
  { slug: "second-new-grad-it-career-change", title: "第二新卒×IT転職の入口", desc: "未経験からIT/Webへ転職した3ヶ月の実体験と全体ロードマップ。" },
  { slug: "second-new-grad-it-company-research", title: "IT企業の企業研究", desc: "サービス・顧客・収益・配属職種をつなげて確認。" },
  { slug: "second-new-grad-it-interview-questions", title: "IT/Web転職の面接対策", desc: "退職理由・志望動機・学習実績・逆質問を整理。" },
  { slug: "second-new-grad-it-offer-acceptance-checks", title: "IT企業の内定承諾前チェック", desc: "労働条件・仕事内容・研修・配属を確認。" },
  { slug: "second-new-grad-it-portfolio-guide", title: "IT/Web転職のポートフォリオ", desc: "職種ごとに準備する成果物と見せ方。" },
  { slug: "it-training-program-job-checklist", title: "未経験IT求人の研修制度", desc: "期間・学習時間・配属後支援の見抜き方。" },
];

const webCareer = [
  { slug: "what-is-web-industry", title: "Web業界とは？", desc: "職種・会社タイプ・働き方を整理するWebクラスターの入口。" },
  { slug: "second-new-grad-web-marketing-career", title: "第二新卒からWebマーケターへ", desc: "SEO・広告・SNSなどの職種理解と準備。" },
  { slug: "second-new-grad-web-director-career", title: "第二新卒からWebディレクターへ", desc: "要件整理・制作進行・求人の見極め方。" },
  { slug: "second-new-grad-web-agency-vs-inhouse", title: "Web制作会社と事業会社の違い", desc: "担当範囲・成果物・育成環境を比較。" },
  { slug: "web-industry-guide", title: "AIO対策企業で働く実体験", desc: "未経験入社後の仕事内容・学び方・ギャップ。" },
];

const trends = [
  { slug: "ai-interview-screening", term: "AI面接・適性検査", desc: "採用側のAI活用と対策法" },
  { slug: "alumni-hiring", term: "アルムナイ採用", desc: "一度辞めた会社に戻れる仕組み" },
  { slug: "casual-interview", term: "カジュアル面談", desc: "本選考前の情報収集の場" },
  { slug: "direct-recruiting", term: "ダイレクトリクルーティング", desc: "スカウト型転職の仕組みと注意点" },
  { slug: "job-type-employment", term: "ジョブ型雇用", desc: "メンバーシップ型との違い" },
  { slug: "referral-hiring", term: "リファラル採用", desc: "社員紹介のメリットと注意点" },
  { slug: "reference-check-explained", term: "リファレンスチェック", desc: "増えている背景と対策" },
  { slug: "ses-explained", term: "SES", desc: "エンジニア派遣型契約の仕組みと見極め方" },
  { slug: "skill-based-hiring", term: "スキルベース採用", desc: "学歴より「何ができるか」の時代" },
  { slug: "what-is-web-industry", term: "Web業界", desc: "職種・働き方・将来性の全体像" },
];

const experiences = [
  {
    slug: "second-new-grad-it-career-change",
    title: "第二新卒がIT業界に転職するための完全ガイド",
    desc: "実体験ベースのIT転職ロードマップ。",
  },
  {
    slug: "second-new-grad-programming-career-change",
    title: "プログラミング未経験でもIT転職できる？",
    desc: "エンジニア以外の選択肢も含めて解説。",
  },
  {
    slug: "it-web-industry-real-work-culture",
    title: "IT/Web業界のリアルな働き方・文化",
    desc: "AIO企業に転職して感じたカルチャーの違い。",
  },
  {
    slug: "web-industry-guide",
    title: "AIO対策の会社で働くってどんな仕事？",
    desc: "未経験入社のリアルな日常。",
  },
  {
    slug: "aio-seo-industry-inside",
    title: "AIO対策企業に営業職で入社した話",
    desc: "そこからマーケティングを独学した経緯。",
  },
];

// CollectionPage + ItemList 構造化データ
function buildStructuredData() {
  const allItems = [
    ...basics.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` })),
    ...worries.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` })),
    ...steps.flatMap((s) =>
      s.articles.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` }))
    ),
    ...itCareer.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` })),
    ...webCareer.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` })),
    ...trends.map((t) => ({ name: t.term, url: `https://naru-career.com/articles/${t.slug}` })),
    ...experiences.map((a) => ({ name: a.title, url: `https://naru-career.com/articles/${a.slug}` })),
  ];

  const collectionPage = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "第二新卒×IT/Web転職 完全ガイド",
    description:
      "第二新卒でIT/Web業界への転職を考えている方へ。基礎知識から実体験まで30本以上の記事を網羅した完全ガイド。",
    url: "https://naru-career.com/guides/second-new-grad-complete-guide",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: allItems.length,
      itemListElement: allItems.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [collectionPage, faqPage];
}

function ArticleLink({
  slug,
  title,
  desc,
}: {
  slug: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={`/articles/${slug}`}
      className="block border border-line rounded-lg p-4 hover:bg-bg-soft transition-colors"
    >
      <span className="font-bold text-sm text-primary">{title}</span>
      <span className="block text-xs text-ink-soft mt-1">{desc}</span>
    </Link>
  );
}

const guideHeadings = {
  basics: { id: "guide-basics", text: "第二新卒の基礎知識" },
  worries: { id: "guide-worries", text: "今の会社で悩んでいる方へ" },
  process: { id: "guide-process", text: "転職活動の進め方" },
  it: { id: "guide-it", text: "第二新卒×IT転職" },
  web: { id: "guide-web", text: "第二新卒×Web職種" },
  trends: { id: "guide-trends", text: "知っておきたい採用トレンド用語集" },
  experience: { id: "guide-experience", text: "実体験を読む" },
  faq: { id: "guide-faq", text: "よくある質問" },
};

export default function GuideCompletePage() {
  const structuredData = buildStructuredData();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", href: "/" },
          { name: "第二新卒×IT/Web転職 完全ガイド", href: "/guides/second-new-grad-complete-guide" },
        ]}
      />
      {structuredData.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          第二新卒×IT/Web転職 完全ガイド
        </h1>

        {/* ── 結論 ── */}
        <div className="bg-primary-soft rounded-lg p-5 mb-10 text-sm leading-relaxed">
          <p className="mb-2">
            このガイドでは、第二新卒でIT/Web業界への転職を考えている方に必要な情報を、30本以上の記事から1ページにまとめています。
          </p>
          <p className="mb-2">
            「今の会社に不満があるけど、転職すべきか分からない」「IT業界に興味があるけど未経験で不安」「何から始めればいいか分からない」——そんな方は、気になるセクションから読んでみてください。
          </p>
          <p>
            すべての記事は、僕自身が飲食業界からIT/Web業界へ第二新卒で転職した実体験をベースに書いています。
          </p>
        </div>

        {/* ── 第二新卒の基礎知識 ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.basics.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.basics.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            まずは「第二新卒」の定義と、対象年齢の目安を押さえておきましょう。
          </p>
          <div className="space-y-3">
            {basics.map((a) => (
              <ArticleLink key={a.slug} {...a} />
            ))}
          </div>
        </section>

        {/* ── 今の会社で悩んでいる方へ ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.worries.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.worries.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            「転職」という言葉が頭をよぎる前に、今の悩みを整理してみてください。同じモヤモヤを抱えていた僕の経験が、何かのヒントになるかもしれません。
          </p>
          <div className="space-y-3">
            {worries.map((a) => (
              <ArticleLink key={a.slug} {...a} />
            ))}
          </div>
        </section>

        {/* ── 転職活動の進め方 ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.process.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.process.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            転職活動を「自己分析→書類→エージェント選び→面接→退職」の順で整理しました。順番に読んでも、気になるステップだけ読んでもOKです。
          </p>
          {steps.map((step) => (
            <div key={step.label} className="mb-6">
              <h3 className="font-bold text-sm text-ink mb-2">{step.label}</h3>
              <div className="space-y-3">
                {step.articles.map((a) => (
                  <ArticleLink key={a.slug} {...a} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ── 第二新卒×IT転職 ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.it.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.it.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            IT/Web業界への未経験転職は、企業研究・面接・内定承諾・入社後準備まで段階ごとに確認すると迷いにくくなります。
          </p>
          <div className="space-y-3">
            {itCareer.map((a) => (
              <ArticleLink key={a.slug} {...a} />
            ))}
          </div>
        </section>

        {/* ── 第二新卒×Web職種 ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.web.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.web.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            Web業界の全体像を入口に、マーケター・ディレクター・会社タイプ・実体験へ役割を分けています。
          </p>
          <div className="space-y-3">
            {webCareer.map((a) => (
              <ArticleLink key={a.slug} {...a} />
            ))}
          </div>
        </section>

        {/* ── 採用トレンド用語集 ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.trends.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.trends.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            転職活動中に出会う採用手法の新しい用語をまとめました。知っているだけで選考の場面で有利になることがあります。
          </p>
          <div className="border border-line rounded-lg divide-y divide-line">
            {trends.map((t) => (
              <Link
                key={t.slug}
                href={`/articles/${t.slug}`}
                className="flex items-baseline gap-3 px-4 py-3 hover:bg-bg-soft transition-colors"
              >
                <span className="font-bold text-sm text-primary whitespace-nowrap">
                  {t.term}
                </span>
                <span className="text-xs text-ink-soft">{t.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── 実体験を読む ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.experience.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.experience.text}
          </h2>
          <p className="text-sm text-ink-soft mb-4">
            飲食業界からIT/Web業界へ転職した僕のリアルな体験談です。成功も失敗も、できるだけ正直に書いています。
          </p>
          <div className="space-y-3">
            {experiences.map((a) => (
              <ArticleLink key={a.slug} {...a} />
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mb-10">
          <h2 id={guideHeadings.faq.id} className="scroll-mt-6 text-lg font-bold mb-3 border-b-2 border-primary pb-2">
            {guideHeadings.faq.text}
          </h2>
          <div className="border border-line rounded-lg divide-y divide-line">
            {faqData.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-[15px] font-bold text-ink hover:text-primary transition-colors list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="text-ink-soft text-xs shrink-0 ml-4 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <div className="px-5 pb-4 text-sm text-ink-soft leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
      <FloatingTableOfContents headings={Object.values(guideHeadings)} />
    </>
  );
}
