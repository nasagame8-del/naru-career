import Link from "next/link";
import { CAREER_CONSULTATION_URL, getCareerConsultationPrompt } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR } from "@/lib/site-operator";

export function CareerConsultationCard({ slug }: { slug: string }) {
  const prompt = getCareerConsultationPrompt(slug);
  if (!prompt) return null;

  return (
    <aside aria-label="転職相談会" className="mt-8 rounded-lg border border-line bg-primary-soft p-5 sm:p-6">
      <p className="font-bold text-ink">転職相談会（30分）</p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{prompt}</p>
      <p className="mt-3 text-xs leading-relaxed text-ink-soft">
        相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}。予約情報は外部のTimeRexで同社が受け取ります。
        <Link href="/privacy#career-consultation" className="ml-1 text-primary underline underline-offset-4">予約情報の取り扱い</Link>
      </p>
      <a
        href={CAREER_CONSULTATION_URL}
        rel="nofollow sponsored noreferrer"
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-center text-sm font-bold text-white hover:opacity-90 sm:w-auto"
      >
        相談会の日程を見る（TimeRex）
      </a>
    </aside>
  );
}
