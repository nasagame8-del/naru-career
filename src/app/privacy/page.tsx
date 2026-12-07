import type { Metadata } from "next";
import { SITE_OPERATOR, CAREER_CONSULTATION_OPERATOR, CAREER_CONSULTATION_PRIVACY_URL } from "@/lib/site-operator";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "NARUのプライバシーポリシー。個人情報の取り扱い、Cookie、広告についての方針を記載しています。",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", href: "/" },
          { name: "プライバシーポリシー", href: "/privacy" },
        ]}
      />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          プライバシーポリシー
        </h1>
        <div className="prose">
          <p>
            {SITE_OPERATOR}が運営するNARU（以下「当サイト」）は、当サイトでの個人情報の取り扱いについて、以下のとおりプライバシーポリシーを定めます。
          </p>

          <h2>個人情報の収集について</h2>
          <p>
            当サイトでは、お問い合わせの際にお名前・メールアドレス等の個人情報をご提供いただく場合があります。これらの情報は、お問い合わせへの回答にのみ使用し、それ以外の目的では利用いたしません。
          </p>

          <h2 id="career-consultation">外部の転職相談会について</h2>
          <p>
            当サイトから案内する転職相談会と職業紹介は、{CAREER_CONSULTATION_OPERATOR}が提供します。
            予約画面（TimeRex）で入力した情報は、予約の受付・連絡のため同社が受け取ります。
            NARUの問い合わせフォームでは、相談会の予約情報を受け付けません。
            予約情報の取り扱いについては、同社の
            <a href={CAREER_CONSULTATION_PRIVACY_URL} rel="noopener noreferrer">個人情報保護方針</a>
            をご確認ください。
          </p>

          <h2>アクセス解析ツールについて</h2>
          <p>
            当サイトでは、Googleによるアクセス解析ツール「Google Analytics 4」を使用しています。Google Analytics 4はCookieを使用してデータを収集しますが、このデータは匿名で収集されており、個人を特定するものではありません。
          </p>
          <p>
            データ収集を無効にしたい場合は、ブラウザの設定でCookieを無効にすることで対応できます。詳細は
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              Googleのポリシーと規約
            </a>
            をご確認ください。
          </p>
          <p>
            当サイトでは、Microsoft社が提供するアクセス解析ツール「Microsoft Clarity」も利用しています。このツールは、サイト内での操作（クリック、スクロール等）を匿名で記録し、サイト改善のために使用します。入力フォームの内容等、個人情報にあたる可能性のある情報は自動的にマスクされ、収集されません。
          </p>

          <h2 id="ads">アフィリエイトについて</h2>
          <p>現在、当サイトでは成果報酬型のアフィリエイトリンクを掲載していません。</p>

          <h2 id="google-adsense">Google AdSenseなどの広告配信について</h2>
          <p>
            当サイトでは、Google AdSenseなど第三者配信事業者による広告を掲載する場合があります。
            Googleを含む第三者配信事業者は、Cookie等を使用し、ユーザーが当サイトや他のウェブサイトに過去にアクセスした際の情報に基づいて広告を配信することがあります。
          </p>
          <p>
            Googleは広告Cookieを使用して、当サイトや他のサイトへのアクセス情報に基づき、Googleおよびそのパートナーから関連性の高い広告を表示することがあります。
            広告配信に伴い、第三者がブラウザにCookieを保存したり、ウェブビーコン・IPアドレスその他の識別子を用いて情報を収集する場合があります。
          </p>
          <p>
            パーソナライズド広告は
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Googleの広告設定
            </a>
            から無効にできます。また、
            <a
              href="https://www.aboutads.info/"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>
            では一部の第三者配信事業者のパーソナライズド広告で使用されるCookieを無効にできます。
          </p>

          <h2>免責事項</h2>
          <p>
            当サイトに掲載されている情報の正確性には万全を期しておりますが、情報が古くなっている場合や、誤りが含まれている場合があります。当サイトの情報を利用することで生じたいかなる損害についても、当サイトは責任を負いかねます。
          </p>

          <h2>著作権について</h2>
          <p>
            当サイトに掲載されている文章・画像等のコンテンツの著作権は、当サイト運営者に帰属します。無断での転載・複製はご遠慮ください。
          </p>

          <h2>プライバシーポリシーの変更</h2>
          <p>
            当サイトは、必要に応じてプライバシーポリシーを変更することがあります。変更後のポリシーは当ページに掲載した時点で効力を生じるものとします。
          </p>

          <p className="text-ink-soft text-sm mt-8">
            制定日: <time dateTime="2026-07-10">2026年7月10日</time>
            <br />
            最終更新日: <time dateTime="2026-12-07">2026年12月7日</time>
          </p>
        </div>
      </div>
    </>
  );
}
