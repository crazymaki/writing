import type { Metadata } from "next";

import { ArticleCard } from "@/components/article-card";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "記事一覧",
  description: "比較、レビュー、選び方ガイドの記事一覧です。",
};

export default function ArticlesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-stone-950">
          記事一覧
        </h1>
        <p className="mt-4 text-base leading-7 text-stone-600">
          比較軸、選び方、導入時の注意点を中心に、購入前に確認したい情報を整理しています。
        </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard article={article} key={article.slug} />
        ))}
      </div>
    </section>
  );
}
