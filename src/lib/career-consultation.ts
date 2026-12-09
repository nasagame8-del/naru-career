export const CAREER_CONSULTATION_URL = "https://timerex.net/s/aikawa20030403_ca5a/b518b54f";

const prompts: Readonly<Record<string, readonly string[]>> = {
  "career-advisor-want-to-quit": [
    "面談の仕事は続けたい。",
    "でも、今の働き方は変えたい。",
    "次にどんな求人を探すか、",
    "迷ったらキャリア相談会へ。",
  ],
  "after-resignation-first-week": [
    "応募先の職種が決まらない。",
    "どの求人から見ればいいか迷う。",
    "そんな悩みを話せる、",
    "30分の相談会です。",
  ],
  "like-work-but-want-to-leave-company": [
    "同じ職種で探すか、",
    "別の職種に進むか。",
    "迷っていることを",
    "話せる、",
    "30分の相談会です。",
  ],
};

export function getCareerConsultationPrompt(slug: string): readonly string[] | null {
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
