/**
 * Search-description-only experiment. Keep the article excerpt unchanged
 * for the visible summary and Open Graph metadata.
 */
export function getArticleSearchDescription(slug: string, excerpt: string): string {
  if (slug === "business-outsourcing-conversion-risk") {
    return "正社員から業務委託への変更を打診されたら、署名前に今の雇用契約はどうなるか、断った場合の扱いを会社に書面で確認。変更の違法性や、契約名では判断できない労働者性、確認メールの例を紹介します。";
  }
  return excerpt;
}
