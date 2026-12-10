import Link from "next/link";
import { CAREER_CONSULTATION_URL, getCareerConsultationEndCopy, getCareerConsultationPrompt } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR, SITE_OPERATOR } from "@/lib/site-operator";

export function CareerConsultationCard({ slug, placement = "inline" }: {
  slug: string;
  placement?: "inline" | "sidebar";
}) {
  if (slug === "career-advisor-want-to-quit") {
    return placement === "inline" ? <CareerQuestDateBanner slug={slug} /> : null;
  }
  const prompt = getCareerConsultationPrompt(slug);
  if (!prompt) return null;

  return (
    <aside
      aria-label="キャリア相談会"
      className={`career-talk-card career-talk-card--${placement} not-prose`}
      data-cta-placement={placement}
    >
      <div className="career-talk-card__copy">
        <div className="career-talk-card__header">
          <p className="career-talk-card__wordmark" lang="en">Talk to</p>
          <p className="career-talk-card__label">キャリア相談</p>
        </div>
        <p className="career-talk-card__prompt">
          {prompt.map((phrase, i) => (
            <span key={phrase}>{i > 0 && <wbr />}{phrase}</span>
          ))}
        </p>
        <a
          href={CAREER_CONSULTATION_URL}
          rel="nofollow sponsored noreferrer"
          className="career-talk-card__action"
          data-track-event="cta_click"
          data-track-cta_kind="career_consultation"
          data-track-article_slug={slug}
          data-track-placement={placement}
        >
          相談会の日程を見る
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <p className="career-talk-card__note">
          <Link href="/privacy#career-consultation">予約情報の取り扱い</Link>
          <span>相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}</span>
        </p>
      </div>
      <div className="career-talk-card__visual" aria-hidden="true">
        {/* Deliberately unoptimized static WebP: small shared asset and whole image at all widths. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cta/career-consultation-talk.webp" alt="" width="768" height="512" loading="lazy" decoding="async" />
      </div>
    </aside>
  );
}

function CareerQuestDateBanner({ slug }: { slug: string }) {
  return (
    <section
      id="careerquest-consultation"
      role="complementary"
      aria-label="キャリア相談会"
      className="not-prose my-7 scroll-mt-24"
      data-nosnippet=""
      data-cta-placement="inline"
    >
      <a
        className="block overflow-hidden rounded-xl border border-[var(--line)] focus-visible:outline-2 focus-visible:outline-offset-4"
        href={CAREER_CONSULTATION_URL}
        rel="nofollow sponsored noreferrer"
        data-track-event="cta_click"
        data-track-cta_kind="career_consultation"
        data-track-article_slug={slug}
        data-track-placement="inline"
        data-track-variant="careerquest_see_dates"
      >
        {/* Owner-supplied creative; retain the full aspect ratio and reserve its space. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cta/careerquest-see-dates.jpg" alt="キャリアクエストで次のキャリアを見つける。キャリア相談できる日を見る" width="1536" height="786" className="block h-auto w-full" loading="lazy" decoding="async" />
      </a>
      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-soft)]">
        予約受付・相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}
        <br />
        <Link href="/privacy#career-consultation" className="underline">予約情報の取り扱い</Link>
      </p>
    </section>
  );
}

// 既定では本文やFAQの後に案内する。対象記事の配置テストでは同じ表示を本文中に移す。
export function CareerConsultationArticleEnd({ slug, placement = "inline" }: {
  slug: string;
  placement?: "inline" | "body_inline";
}) {
  const copy = getCareerConsultationEndCopy(slug);
  if (!copy) return null;

  return (
    <section className="career-consultation not-prose" role="complementary" aria-label="キャリア相談会" data-cta-placement={placement} data-nosnippet="">
      <p className="career-consultation__title">{copy.heading}</p>
      <p className="career-consultation__prompt">{copy.description}</p>
      <a
        href={CAREER_CONSULTATION_URL}
        rel="nofollow sponsored noreferrer"
        className="career-consultation__action"
        data-track-event="cta_click"
        data-track-cta_kind="career_consultation"
        data-track-article_slug={slug}
        data-track-placement={placement}
      >
        相談会の日程を見る
      </a>
      <p className="career-consultation__note text-xs">
        NARU運営：{SITE_OPERATOR}<br />
        予約受付・相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}<br />
        <Link href="/privacy#career-consultation">予約情報の取り扱い</Link>
      </p>
    </section>
  );
}
