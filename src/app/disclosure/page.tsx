import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "広告表記",
  description: "広告リンク、アフィリエイトリンク、免責事項について。",
};

export default function DisclosurePage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-bold tracking-tight text-stone-950">
        広告表記
      </h1>
      <div className="mt-8 space-y-8 text-base leading-8 text-stone-700">
        <section>
          <h2 className="text-2xl font-bold text-stone-950">
            アフィリエイト広告について
          </h2>
          <p className="mt-3">
            当サイトでは、商品やサービスへのリンクにアフィリエイト広告を利用する場合があります。
            読者がリンク先で購入、申し込み、登録を行った場合、当サイトが報酬を受け取ることがあります。
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">免責事項</h2>
          <p className="mt-3">
            掲載情報は記事公開時点または更新時点の内容です。
            価格、在庫、キャンペーン、サービス仕様は変更される可能性があるため、
            最終的な条件はリンク先の公式情報を確認してください。
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-stone-950">評価の独立性</h2>
          <p className="mt-3">
            広告提携の有無のみで掲載順や評価を決定しません。
            記事ごとに読者の目的に合う比較軸を設定し、判断材料を明示します。
          </p>
        </section>
      </div>
    </section>
  );
}
