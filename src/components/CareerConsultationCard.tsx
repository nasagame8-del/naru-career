import Link from "next/link";
import { CAREER_CONSULTATION_URL, getCareerConsultationPrompt } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR } from "@/lib/site-operator";

export function CareerConsultationCard({ slug }: { slug: string }) {
  const prompt = getCareerConsultationPrompt(slug);
  if (!prompt) return null;

  return (
    <aside aria-label="転職相談会" className="career-consultation not-prose">
      <p className="career-consultation__title">転職相談会（30分）</p>
      <p className="career-consultation__prompt">{prompt}</p>
      <a href={CAREER_CONSULTATION_URL} rel="nofollow sponsored noreferrer" className="career-consultation__action">
        相談会の日程を見る <span aria-hidden="true">→</span>
      </a>
      <p className="career-consultation__note">
        予約先はTimeRexです。相談・職業紹介は{CAREER_CONSULTATION_OPERATOR}が担当します。
        <Link href="/privacy#career-consultation">予約情報の取り扱い</Link>
      </p>
    </aside>
  );
}
