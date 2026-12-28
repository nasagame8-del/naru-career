// 固定の振り分け。集計期間中は変更しない。
export const careerQuestCreativeCohorts = {
  "front": [
    "hr-industry-career-change",
    "contractor-client-bankruptcy",
    "vaguely-want-to-quit",
    "second-new-grad-web-marketing-career",
    "second-new-grad-it-company-research",
    "job-change-timing-3months",
    "web-industry-guide"
  ],
  "frame": [
    "backdoor-economy",
    "like-work-but-want-to-leave-company",
    "call-center-career-change",
    "new-grad-early-resignation-career-plan",
    "second-new-grad-web-director-career",
    "it-training-program-job-checklist",
    "resume-writing-second-new-grad"
  ],
  "speech": [
    "ses-company-bankruptcy",
    "career-advisor-want-to-quit",
    "second-career-change-job-selection-axis",
    "second-new-grad-it-career-change",
    "second-new-grad-web-agency-vs-inhouse",
    "second-new-grad-april-entry-schedule"
  ],
  "pixel": [
    "ses-explained",
    "after-resignation-first-week",
    "second-new-grad-programming-career-change",
    "second-new-grad-job-change-traps",
    "it-company-recruitment-page-research",
    "it-web-industry-real-work-culture"
  ]
} as const;

export type CareerQuestCreative = keyof typeof careerQuestCreativeCohorts;

export function getCareerQuestCreative(slug: string): CareerQuestCreative | null {
  for (const [creative, articles] of Object.entries(careerQuestCreativeCohorts)) {
    if ((articles as readonly string[]).includes(slug)) return creative as CareerQuestCreative;
  }
  return null;
}

// Scroll-popup articles are a separate fixed cohort; retain initial four assignments and append new pages. Never mix with inline totals.
export const careerQuestPopupCreativeBySlug = {
  "contractor-how-to-quit": "front",
  "offer-letter-before-acceptance-not-provided": "frame",
  "business-outsourcing-conversion-risk": "speech",
  "contractor-contract-end-interview-reason": "pixel",
  "customer-service-not-suited": "speech",
} as const satisfies Record<string, CareerQuestCreative>;

export function getCareerQuestPopupCreative(slug: string): CareerQuestCreative | null {
  return Object.hasOwn(careerQuestPopupCreativeBySlug, slug)
    ? careerQuestPopupCreativeBySlug[slug as keyof typeof careerQuestPopupCreativeBySlug]
    : null;
}

export type CareerQuestPlacement = "inline" | "body_inline" | "modal";

export function getCareerQuestCreativeEvent(creative: CareerQuestCreative, placement: CareerQuestPlacement, action: "view" | "click") {
  return placement === "modal" ? `careerquest_popup_${action}_${creative}` : `careerquest_${action}_${creative}`;
}
