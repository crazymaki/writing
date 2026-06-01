import Image from "next/image";
import Link from "next/link";

import { ArticleCard } from "@/components/article-card";
import { articles, categories, site } from "@/lib/content";

const featuredArticle = articles[0];
const recentArticles = articles.slice(1);

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
          <div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-stone-950 sm:text-5xl">
              選ぶ時間を短くする、実用目線の比較レビュー。
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              {site.name} は、仕事道具、暮らし、学びのサービスを編集部の基準で整理するアフィリエイト媒体です。
              迷いやすい選択肢を、比較軸と使いどころから判断できます。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/articles"
                className="inline-flex h-12 items-center justify-center rounded-md bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                記事を読む
              </Link>
              <Link
                href="/disclosure"
                className="inline-flex h-12 items-center justify-center rounded-md border border-stone-300 px-5 text-sm font-semibold text-stone-900 transition hover:border-stone-500"
              >
                広告ポリシー
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-stone-200 bg-stone-100 shadow-sm">
            <Image
              src="/images/editorial-hero.png"
              alt="比較レビュー媒体の編集イメージ"
              width={1280}
              height={900}
              priority
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-100">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-8 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-bold text-stone-950">{category.name}</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-stone-200 md:p-8">
          <p className="text-sm font-semibold text-emerald-700">注目記事</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-stone-950">
            <Link href={`/articles/${featuredArticle.slug}`}>
              {featuredArticle.title}
            </Link>
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            {featuredArticle.description}
          </p>
          <Link
            href={`/articles/${featuredArticle.slug}`}
            className="mt-6 inline-flex text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            詳しく読む
          </Link>
        </article>
        <div className="rounded-lg bg-emerald-950 p-6 text-white md:p-8">
          <h2 className="text-2xl font-bold">媒体運用の基本方針</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-emerald-50">
            <li>広告リンクを含む記事では、本文内で提携関係を明記します。</li>
            <li>価格、機能、キャンペーンは掲載時点の情報として扱います。</li>
            <li>読者が比較しやすいよう、選定基準を記事ごとに示します。</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-stone-950">
              新着記事
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              MVPでは静的データから記事を生成しています。
            </p>
          </div>
          <Link
            href="/articles"
            className="text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            すべて見る
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {recentArticles.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
