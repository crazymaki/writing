import Link from "next/link";

import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-white">{site.name}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-stone-400">
            {site.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm md:justify-end">
          <Link className="hover:text-white" href="/articles">
            記事一覧
          </Link>
          <Link className="hover:text-white" href="/about">
            運営者情報
          </Link>
          <Link className="hover:text-white" href="/disclosure">
            広告表記
          </Link>
        </div>
      </div>
    </footer>
  );
}
