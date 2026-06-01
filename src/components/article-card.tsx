import Image from "next/image";
import Link from "next/link";

import { Article, getArticleCategory } from "@/lib/content";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getArticleCategory(article);

  return (
    <article className="grid overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/articles/${article.slug}`} className="block">
        <Image
          src={article.hero}
          alt=""
          width={960}
          height={640}
          className="aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-500">
          {category ? (
            <Link
              href={`/categories/${category.slug}`}
              className="text-emerald-700 hover:text-emerald-900"
            >
              {category.name}
            </Link>
          ) : null}
          <span>{article.readingMinutes}分で読める</span>
        </div>
        <div>
          <h2 className="text-xl font-bold leading-7 text-stone-950">
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            {article.description}
          </p>
        </div>
      </div>
    </article>
  );
}
