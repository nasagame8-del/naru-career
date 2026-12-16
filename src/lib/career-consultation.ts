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

const articleEndCopy = {
  "naitei-kaijo-job-search": {
    heading: "就業経験があり、次の仕事を探したい方へ",
    description: "応募先や今後の働き方を転職相談で整理できます。内定の合意解除や補償の法律相談ではありません。学生・初めて就職する方は、本文の学校のキャリアセンターや新卒応援ハローワークをご覧ください。",
  },
  "hr-industry-career-change": {
    heading: "人材営業の経験を、次にどこで活かすか迷ったら",
    description: "IT・人材業界の営業を候補にしている方は、いまの仕事で続けたいことを、キャリア相談会で整理できます。",
  },
  "backdoor-economy": {
    heading: "応募先を一人で絞りきれない方へ",
    description: "今の経験をどんな職種で活かせるか、次に探す求人の条件をキャリア相談会で話せます。",
  },
  "ses-company-bankruptcy": {
    heading: "手続きとは別に、次の職場を考えたい方へ",
    description: "給与や離職票の確認は本文の窓口へ。転職先を探し始めたいときは、これまでの経験や次に希望する働き方をキャリア相談会で話せます。",
  },
  "contractor-client-bankruptcy": {
    heading: "次は会社員として働くことも考えている方へ",
    description: "未払い報酬の相談先は本文の窓口へ。業務委託から正社員などへの転職を考えているなら、今の経験を活かせる職種をキャリア相談会で話せます。",
  },
  "ses-explained": {
    heading: "SESの求人に応募するか迷っている方へ",
    description: "SESに進むか、別の働き方を探すか。何を優先して求人を選ぶか、キャリア相談会で話せます。",
  },
} as const;

export function getCareerConsultationEndCopy(slug: string): { heading: string; description: string } | null {
  return Object.hasOwn(articleEndCopy, slug) ? articleEndCopy[slug as keyof typeof articleEndCopy] : null;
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
