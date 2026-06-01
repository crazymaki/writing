import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MarkdownContent } from "@/components/markdown-content";
import { articles, getArticle, getArticleCategory, site } from "@/lib/content";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [site.author],
      images: [article.hero],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const category = getArticleCategory(article);

  return (
    <article className="bg-white">
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-stone-500">
          {category ? (
            <Link
              href={`/categories/${category.slug}`}
              className="text-emerald-700 hover:text-emerald-900"
            >
              {category.name}
            </Link>
          ) : null}
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span>{article.readingMinutes}分で読める</span>
        </div>

        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-stone-950 sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-stone-600">
          {article.description}
        </p>

        <Image
          src={article.hero}
          alt=""
          width={1280}
          height={900}
          priority
          className="mt-8 aspect-[16/10] w-full rounded-lg object-cover"
        />

        <div className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          この記事には広告リンクが含まれます。掲載内容は編集部の基準で作成し、
          提携の有無だけで評価を決めることはありません。
        </div>

        <MarkdownContent markdown={article.body} />

        <aside className="mt-12 rounded-lg bg-stone-100 p-6 ring-1 ring-stone-200">
          <h2 className="text-xl font-bold text-stone-950">関連リンク</h2>
          <div className="mt-5 grid gap-3">
            {article.affiliateLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                rel="sponsored nofollow noopener noreferrer"
                target="_blank"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-stone-500">
            リンク先は外部サイトです。価格や在庫、提供条件はリンク先で確認してください。
          </p>
        </aside>
      </div>
    </article>
  );
}
