import Link from "next/link";
import { CAREER_CONSULTATION_URL, getCareerConsultationPrompt } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR } from "@/lib/site-operator";

export function CareerConsultationCard({ slug, placement = "inline" }: {
  slug: string;
  placement?: "inline" | "sidebar";
}) {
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
