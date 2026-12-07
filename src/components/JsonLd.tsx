import { SITE_OPERATOR } from "@/lib/site-operator";
import type { FAQ, ArticleMeta } from "@/lib/articles";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://naru-career.com";
const websiteId = `${baseUrl}/#website`;
const publisherId = `${baseUrl}/#organization`;
const authorId = `${baseUrl}/about#person`;

const authorPerson = {
  "@type": "Person",
  "@id": authorId,
  name: "磯貝アルト",
  alternateName: "アルト",
  url: `${baseUrl}/about`,
  jobTitle: "転職メディア「NARU」創設者・著者",
  description:
    "飲食業界から第二新卒でIT/Web業界へ転職し、SEO・AIO領域の法人営業を経験。その後、再び転職活動に取り組み、IT/Web企業への転職が決まりました。自身の転職経験と法人営業の経験をもとに、第二新卒の仕事選びや転職活動に役立つ情報を発信しています。",
  sameAs: [
    "https://x.com/AIAlto2026",
    "https://note.com/altogenerative20",
  ],
};

const publisherOrganization = {
  "@type": "Organization",
  "@id": publisherId,
  name: "NARU",
  parentOrganization: { "@type": "Organization", name: SITE_OPERATOR },
  url: baseUrl,
  logo: {
    "@type": "ImageObject",
    "@id": `${baseUrl}/#logo`,
    url: `${baseUrl}/logo-wordmark.png`,
  },
  founder: {
    "@id": authorId,
  },
};

export function ArticleJsonLd({ article }: { article: ArticleMeta }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${baseUrl}/articles/${article.slug}#article`,
    headline: article.title,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: authorPerson,
    image: `${baseUrl}${article.heroImagePath || article.cardImagePath || "/logo-wordmark.png"}`,
    publisher: publisherOrganization,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/articles/${article.slug}`,
    },
    description: article.excerpt,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQJsonLd({ faqs }: { faqs: FAQ[] }) {
  if (faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    ...authorPerson,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: "NARU",
    alternateName: ["NARU（ナル）", "naru-career.com"],
    url: baseUrl,
    description:
      "第二新卒のIT/Web転職ガイド。著者・磯貝アルトの実体験をベースに、転職エージェント比較・業界解説・体験談を掲載。",
    author: authorPerson,
    publisher: publisherOrganization,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
