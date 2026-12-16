import Link from "next/link";
import { CareerQuestCreativeTracker } from "@/components/CareerQuestCreativeTracker";
import { getCareerQuestCreative, type CareerQuestCreative } from "@/lib/careerquest-creative";
import { CAREER_CONSULTATION_URL, getCareerConsultationEndCopy, getCareerConsultationPrompt } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR, SITE_OPERATOR } from "@/lib/site-operator";

export function CareerConsultationCard({ slug }: { slug: string }) {
  if (!getCareerConsultationPrompt(slug)) return null;
  return <CareerQuestDateBanner slug={slug} />;
}

export function CareerQuestDateBanner({ slug, placement = "inline", copy, outsideExperimentCreative }: {
  slug: string;
  placement?: "inline" | "body_inline";
  copy?: ReturnType<typeof getCareerConsultationEndCopy>;
  outsideExperimentCreative?: CareerQuestCreative;
}) {
  const creative = outsideExperimentCreative ?? getCareerQuestCreative(slug);
  if (!creative) return null;
  const imageHeight = creative === "front" || creative === "pixel" ? 786 : 864;
  return (
    <section
      id="careerquest-consultation"
      role="complementary"
      aria-label="キャリア相談会"
      className="not-prose my-7 scroll-mt-24"
      data-nosnippet=""
      data-cta-placement={placement}
    >
      {copy && <div className="mb-3"><p className="font-bold">{copy.heading}</p><p className="text-sm leading-relaxed text-[var(--ink-soft)]">{copy.description}</p></div>}
      <a
        className="block overflow-hidden rounded-xl border border-[var(--line)] focus-visible:outline-2 focus-visible:outline-offset-4"
        href={CAREER_CONSULTATION_URL}
        rel="nofollow sponsored noreferrer"
        data-track-event="cta_click"
        data-track-cta_kind="career_consultation"
        data-track-article_slug={slug}
        data-track-placement={placement}
        data-track-variant={`careerquest_${creative}`}
      >
        {/* Owner-supplied creative; retain the full aspect ratio and reserve its space. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/cta/careerquest-alt-${creative}.webp`} alt="キャリアクエストで次のキャリアを見つける。キャリア相談できる日を見る" width="1536" height={imageHeight} className="block h-auto w-full" style={{ margin: 0, borderRadius: 0 }} loading="lazy" decoding="async" />
      </a>
      {!outsideExperimentCreative && <CareerQuestCreativeTracker key={slug} slug={slug} creative={creative} placement={placement} />}
      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-soft)]">
        {copy && <>NARU運営：{SITE_OPERATOR}<br /></>}
        予約受付・相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}
        <br />
        <Link href="/privacy#career-consultation" className="underline">予約情報の取り扱い</Link>
      </p>
    </section>
  );
}

const careerQuestAdditionalArticles = new Set([
  "call-center-career-change",
  "vaguely-want-to-quit",
  "new-grad-early-resignation-career-plan",
  "second-career-change-job-selection-axis",
  "second-new-grad-it-career-change",
  "second-new-grad-programming-career-change",
  "second-new-grad-web-marketing-career",
  "second-new-grad-web-director-career",
  "second-new-grad-web-agency-vs-inhouse",
  "second-new-grad-job-change-traps",
  "second-new-grad-it-company-research",
  "it-company-recruitment-page-research",
  "it-training-program-job-checklist",
  "job-change-timing-3months",
  "second-new-grad-april-entry-schedule",
  "resume-writing-second-new-grad",
  "it-web-industry-real-work-culture",
  "web-industry-guide",
]);

export function CareerConsultationArticleEnd({ slug }: { slug: string }) {
  const copy = getCareerConsultationEndCopy(slug);
  if (!copy && !careerQuestAdditionalArticles.has(slug)) return null;
  return <CareerQuestDateBanner slug={slug} copy={copy} outsideExperimentCreative={slug === "naitei-kaijo-job-search" ? "speech" : undefined} />;
}
