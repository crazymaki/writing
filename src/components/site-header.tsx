import Link from "next/link";

import { categories, site } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-stone-950">
          {site.name}
        </Link>
        <nav aria-label="主要ナビゲーション" className="flex flex-wrap gap-4 text-sm">
          <Link className="text-stone-700 hover:text-stone-950" href="/articles">
            記事一覧
          </Link>
          {categories.map((category) => (
            <Link
              className="text-stone-700 hover:text-stone-950"
              href={`/categories/${category.slug}`}
              key={category.slug}
            >
              {category.name}
            </Link>
          ))}
          <Link className="text-stone-700 hover:text-stone-950" href="/about">
            運営者情報
          </Link>
        </nav>
      </div>
    </header>
  );
}
