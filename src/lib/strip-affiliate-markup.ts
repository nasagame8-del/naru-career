// Legacy raw ads can be embedded in Markdown as well as emitted by its renderer.
const network = /^(?:[a-z0-9-]+\.)*(?:a8\.net|valuecommerce\.com|valuecommerce\.ne\.jp|accesstrade\.net|moshimo\.com)$/i;

function attribute(tag: string, name: string): string {
  const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag);
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? "";
}

function isAffiliateUrl(value: string): boolean {
  try {
    return network.test(new URL(value.startsWith("//") ? `https:${value}` : value).hostname);
  } catch {
    return false;
  }
}

export function stripAffiliateMarkup(content: string): string {
  return content
    .replace(/<aside\b[^>]*>[\s\S]*?<\/aside\s*>/gi, (block) =>
      attribute(block.slice(0, block.indexOf(">") + 1), "class").split(/\s+/).includes("affiliate-banner") ? "" : block)
    .replace(/(<a\b[^>]*>)([\s\S]*?)<\/a\s*>/gi, (link, tag: string, label: string) =>
      isAffiliateUrl(attribute(tag, "href")) ||
      attribute(tag, "rel").toLowerCase().split(/\s+/).includes("sponsored")
        ? label.replace(/<img\b[^>]*>/gi, "")
        : link)
    .replace(/<img\b[^>]*>/gi, (tag) => isAffiliateUrl(attribute(tag, "src")) ? "" : tag);
}
