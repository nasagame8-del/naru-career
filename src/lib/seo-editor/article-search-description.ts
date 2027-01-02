/**
 * Optional article-specific search description. The existing excerpt is
 * kept for the visible summary, Open Graph, and other article metadata.
 */
export function getArticleSearchDescription(override: unknown, excerpt: string): string {
  return typeof override === "string" && override.trim() ? override.trim() : excerpt;
}
