export const CAREER_CONSULTATION_URL = "https://timerex.net/s/aikawa20030403_ca5a/b518b54f";

const prompts: Readonly<Record<string, string>> = {
  "after-resignation-first-week":
    "次に応募する職種や、転職活動をどこから始めるか相談したい方へ。",
  "like-work-but-want-to-leave-company":
    "同じ職種を続けるか、近い別の職種も検討するか相談したい方へ。",
};

export function getCareerConsultationPrompt(slug: string): string | null {
  return Object.hasOwn(prompts, slug) ? prompts[slug] : null;
}

const placementHeadings = {
  "after-resignation-first-week": "1週間で決めるのは、次に取る行動まで",
  "like-work-but-want-to-leave-company": "面接では、最初の1〜3か月の仕事を聞く",
} as const;

export function getCareerConsultationOffset(
  slug: string,
  headings: readonly { id: string; text: string }[],
  contentHtml: string,
): number {
  const text = placementHeadings[slug as keyof typeof placementHeadings];
  if (!text) return -1;
  const heading = headings.find((item) => item.text === text);
  return heading ? contentHtml.indexOf(`<h2 id="${heading.id}">`) : -1;
}
