#!/usr/bin/env node

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const allowedCategories = new Set(["tools", "home", "learning"]);

const args = process.argv.slice(2);
const flags = readFlags(args);
const slug = flags.positionals[0];
const title = flags.positionals[1];

if (!slug || !title || flags.help) {
  printUsage();
  process.exit(flags.help ? 0 : 1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  fail("slugは半角英数字とハイフンだけで指定してください。例: best-note-apps");
}

const category = flags.category ?? "tools";

if (!allowedCategories.has(category)) {
  fail(`categoryは ${Array.from(allowedCategories).join(", ")} のいずれかを指定してください。`);
}

const readingMinutes = Number(flags.minutes ?? 5);

if (!Number.isInteger(readingMinutes) || readingMinutes <= 0) {
  fail("minutesは1以上の整数で指定してください。");
}

const today = formatDate(new Date());
const articleMarkdown = createArticleMarkdown({
  title,
  description: flags.description ?? "記事の説明文を入力してください。",
  category,
  publishedAt: flags.date ?? today,
  updatedAt: flags.date ?? today,
  readingMinutes,
  hero: flags.hero ?? "/images/editorial-hero.png",
  linkLabel: flags["link-label"] ?? "リンクボタンの文言",
  linkHref: flags["link-href"] ?? "https://example.com/affiliate/sample",
  merchant: flags.merchant ?? "提携先名",
});

const articleDirectory = path.join(process.cwd(), "content/articles", slug);
const articlePath = path.join(articleDirectory, "index.md");

if (existsSync(articleDirectory)) {
  fail(`記事フォルダーはすでに存在します: ${articleDirectory}`);
}

mkdirSync(articleDirectory, { recursive: true });
writeFileSync(articlePath, articleMarkdown);

console.log(`Created ${articlePath}`);
console.log(`URL: /articles/${slug}`);

function readFlags(rawArgs) {
  const result = {
    positionals: [],
  };

  for (let index = 0; index < rawArgs.length; index += 1) {
    const value = rawArgs[index];

    if (!value.startsWith("--")) {
      result.positionals.push(value);
      continue;
    }

    const key = value.slice(2);

    if (key === "help") {
      result.help = true;
      continue;
    }

    const nextValue = rawArgs[index + 1];

    if (!nextValue || nextValue.startsWith("--")) {
      fail(`--${key} の値を指定してください。`);
    }

    result[key] = nextValue;
    index += 1;
  }

  return result;
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createArticleMarkdown(article) {
  return `---
title: ${quoteFrontmatter(article.title)}
description: ${quoteFrontmatter(article.description)}
category: ${quoteFrontmatter(article.category)}
publishedAt: ${quoteFrontmatter(article.publishedAt)}
updatedAt: ${quoteFrontmatter(article.updatedAt)}
readingMinutes: ${article.readingMinutes}
hero: ${quoteFrontmatter(article.hero)}
affiliateLinks:
  - label: ${quoteFrontmatter(article.linkLabel)}
    href: ${quoteFrontmatter(article.linkHref)}
    merchant: ${quoteFrontmatter(article.merchant)}
---

## 見出し

本文を入力してください。
`;
}

function quoteFrontmatter(value) {
  return `"${String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
}

function fail(message) {
  console.error(message);
  console.error("");
  printUsage();
  process.exit(1);
}

function printUsage() {
  console.log(`Usage:
  pnpm article:new <slug> "<title>" [options]

Options:
  --category <slug>       tools | home | learning のいずれか。未指定は tools
  --description <text>    記事一覧やSEOに使う説明文
  --minutes <number>      読了時間。未指定は 5
  --date <YYYY-MM-DD>     publishedAt / updatedAt に使う日付
  --hero <path>           ヒーロー画像。未指定は /images/editorial-hero.png
  --link-label <text>     広告リンクボタン文言
  --link-href <url>       広告リンクURL
  --merchant <text>       提携先名
  --help                  このヘルプを表示

Example:
  pnpm article:new best-task-tools "タスク管理ツールの選び方" --category tools --minutes 6
`);
}
