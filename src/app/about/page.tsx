import type { Metadata } from "next";

import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "運営者情報",
  description: `${site.name} の運営方針と編集ポリシーです。`,
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-bold tracking-tight text-stone-950">
        運営者情報
      </h1>
      <div className="mt-8 space-y-8 text-base leading-8 text-stone-700">
        <section>
          <h2 className="text-2xl font-bold text-stone-950">媒体について</h2>
          <p className="mt-3">
            {site.name}
            は、日常の買い物やサービス選びで迷う時間を減らすための比較レビュー媒体です。
            掲載する情報は、公開情報、利用条件、編集部の確認項目をもとに整理します。
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">編集方針</h2>
          <p className="mt-3">
            読者が自分の目的に合う選択をできるよう、メリットだけでなく注意点も記載します。
            広告案件であっても、比較軸と選定理由を明確にします。
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">問い合わせ</h2>
          <p className="mt-3">
            連絡先や法人情報は、公開前に実際の運営主体に合わせて差し替えてください。
          </p>
        </section>
      </div>
    </section>
  );
}
