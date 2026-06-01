# Writeing Review

Next.js + GitHub + Codex + Vercel で運用するアフィリエイト媒体のMVPです。

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- pnpm
- Vercel deployment ready

## Local Development

```bash
pnpm dev
```

Open http://localhost:3000.

## Article Editing

記事は `content/articles/<slug>/index.md` で管理します。

新しい記事はコマンドで作成できます。

```bash
pnpm article:new sample-article "記事タイトル" --category tools --minutes 5
```

作成後、次のようなフォルダーが追加されます。

```text
content/articles/sample-article/
└── index.md
```

`sample-article` が記事URLのslugになり、公開URLは `/articles/sample-article` になります。

主なオプション:

- `--category <slug>`: `tools`、`home`、`learning` のいずれか
- `--description <text>`: 記事一覧やSEOに使う説明文
- `--minutes <number>`: 読了時間
- `--date <YYYY-MM-DD>`: 公開日と更新日
- `--hero <path>`: ヒーロー画像
- `--link-label <text>`: 広告リンクボタン文言
- `--link-href <url>`: 広告リンクURL
- `--merchant <text>`: 提携先名

`index.md` の形式:

```md
---
title: "記事タイトル"
description: "記事の説明文"
category: "tools"
publishedAt: "2026-06-02"
updatedAt: "2026-06-02"
readingMinutes: 5
hero: "/images/editorial-hero.png"
affiliateLinks:
  - label: "リンクボタンの文言"
    href: "https://example.com/affiliate/sample"
    merchant: "提携先名"
---

## 見出し

本文を入力します。

- 箇条書きも利用できます。
- リンクは [表示テキスト](https://example.com) の形式で書けます。
```

カテゴリとサイト設定は `src/lib/content.ts` で管理しています。

- `categories`: カテゴリ一覧
- `site`: サイト名、説明、公開URL

公開前に `site.url` を実際のドメインへ変更してください。

## Affiliate Rules

- 広告リンクは `rel="sponsored nofollow noopener noreferrer"` を付けています。
- 広告リンクを含む記事には広告表記を表示しています。
- `/disclosure` に広告表記と免責事項を用意しています。

## GitHub / Vercel Flow

1. GitHubでリポジトリを作成する
2. このリポジトリをpushする
3. VercelでGitHubリポジトリをImportする
4. Build Command: `pnpm build`
5. Install Command: `pnpm install`
6. 公開ドメインが決まったら `src/lib/content.ts` の `site.url` を更新する

## Validation

```bash
pnpm lint
pnpm build
```
