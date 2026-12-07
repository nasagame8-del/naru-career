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
