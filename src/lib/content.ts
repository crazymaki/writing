import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type AffiliateLink = {
  label: string;
  href: string;
  merchant: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  hero: string;
  affiliateLinks: AffiliateLink[];
  body: string;
};

type ArticleFrontmatter = Omit<Article, "slug" | "body">;
type FrontmatterValue = string | number | AffiliateLink[];

export const site = {
  name: "Writeing Review",
  description:
    "毎日の選択を少しラクにするための比較、レビュー、選び方ガイド。",
  url: "https://example.com",
  author: "Writeing Review 編集部",
};

export const categories: Category[] = [
  {
    slug: "tools",
    name: "仕事道具",
    description: "作業効率を上げるガジェット、文具、Webサービスを比較します。",
  },
  {
    slug: "home",
    name: "暮らし",
    description: "生活の手間を減らす日用品、家電、サブスクを整理します。",
  },
  {
    slug: "learning",
    name: "学び",
    description: "学習サービス、書籍、講座を目的別にレビューします。",
  },
];

const articlesDirectory = path.join(process.cwd(), "content/articles");

export const articles: Article[] = loadArticles();

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(categorySlug: string) {
  return articles.filter((article) => article.category === categorySlug);
}

export function getArticleCategory(article: Article) {
  return getCategory(article.category);
}

function loadArticles() {
  if (!existsSync(articlesDirectory)) {
    return [];
  }

  return readdirSync(articlesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => loadArticle(entry.name))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function loadArticle(slug: string): Article {
  const articlePath = path.join(articlesDirectory, slug, "index.md");
  const rawArticle = readFileSync(articlePath, "utf8");
  const { frontmatter, body } = parseMarkdownArticle(rawArticle, articlePath);
  const article = validateArticleFrontmatter(frontmatter, articlePath);

  return {
    slug,
    ...article,
    body,
  };
}

function parseMarkdownArticle(markdown: string, articlePath: string) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`${articlePath} must start with frontmatter.`);
  }

  return {
    frontmatter: parseFrontmatter(match[1], articlePath),
    body: match[2].trim(),
  };
}

function parseFrontmatter(frontmatter: string, articlePath: string) {
  const record: Record<string, FrontmatterValue> = {};
  const lines = frontmatter.split("\n");

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.trim().length === 0) {
      continue;
    }

    if (line === "affiliateLinks:") {
      const { links, nextIndex } = parseAffiliateLinks(
        lines,
        index + 1,
        articlePath,
      );
      record.affiliateLinks = links;
      index = nextIndex - 1;
      continue;
    }

    const match = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.+)$/);

    if (!match) {
      throw new Error(`${articlePath} has invalid frontmatter line: ${line}`);
    }

    record[match[1]] = parseScalar(match[2]);
  }

  return record;
}

function parseAffiliateLinks(
  lines: string[],
  startIndex: number,
  articlePath: string,
) {
  const links: AffiliateLink[] = [];
  let current: Record<string, unknown> | null = null;
  let index = startIndex;

  for (; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.trim().length === 0) {
      continue;
    }

    if (!line.startsWith("  ")) {
      break;
    }

    const itemMatch = line.match(/^  - ([A-Za-z][A-Za-z0-9]*):\s*(.+)$/);
    const fieldMatch = line.match(/^    ([A-Za-z][A-Za-z0-9]*):\s*(.+)$/);

    if (itemMatch) {
      if (current) {
        links.push(validateAffiliateLink(current, articlePath));
      }

      current = {
        [itemMatch[1]]: parseScalar(itemMatch[2]),
      };
      continue;
    }

    if (fieldMatch && current) {
      current[fieldMatch[1]] = parseScalar(fieldMatch[2]);
      continue;
    }

    throw new Error(`${articlePath} has invalid affiliateLinks line: ${line}`);
  }

  if (current) {
    links.push(validateAffiliateLink(current, articlePath));
  }

  return {
    links,
    nextIndex: index,
  };
}

function parseScalar(value: string) {
  const trimmedValue = value.trim();

  if (/^\d+$/.test(trimmedValue)) {
    return Number(trimmedValue);
  }

  return trimmedValue.replace(/^["']|["']$/g, "");
}

function validateArticleFrontmatter(
  value: Record<string, FrontmatterValue>,
  articlePath: string,
): ArticleFrontmatter {
  const article = {
    title: readString(value, "title", articlePath),
    description: readString(value, "description", articlePath),
    category: readString(value, "category", articlePath),
    publishedAt: readString(value, "publishedAt", articlePath),
    updatedAt: readString(value, "updatedAt", articlePath),
    readingMinutes: readNumber(value, "readingMinutes", articlePath),
    hero: readString(value, "hero", articlePath),
    affiliateLinks: readAffiliateLinks(value.affiliateLinks, articlePath),
  };

  if (!getCategory(article.category)) {
    throw new Error(
      `${articlePath} has an unknown category: ${article.category}`,
    );
  }

  return article;
}

function validateAffiliateLink(value: Record<string, unknown>, articlePath: string) {
  return {
    label: readString(value, "label", articlePath),
    href: readString(value, "href", articlePath),
    merchant: readString(value, "merchant", articlePath),
  };
}

function readAffiliateLinks(value: unknown, articlePath: string): AffiliateLink[] {
  if (!Array.isArray(value)) {
    throw new Error(`${articlePath} affiliateLinks must be an array.`);
  }

  return value.map((link, index) => {
    if (!isAffiliateLink(link)) {
      throw new Error(`${articlePath} affiliateLinks[${index}] is invalid.`);
    }

    return link;
  });
}

function readString(
  record: Record<string, unknown>,
  key: string,
  articlePath: string,
) {
  const value = record[key];

  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${articlePath} ${key} must be a non-empty string.`);
  }

  return value;
}

function readNumber(
  record: Record<string, unknown>,
  key: string,
  articlePath: string,
) {
  const value = record[key];

  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${articlePath} ${key} must be a number.`);
  }

  return value;
}

function isAffiliateLink(value: unknown): value is AffiliateLink {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const link = value as Record<string, unknown>;

  return (
    typeof link.label === "string" &&
    typeof link.href === "string" &&
    typeof link.merchant === "string"
  );
}
