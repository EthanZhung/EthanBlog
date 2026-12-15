# Ethan 的部落格

網址：<https://ethanzhung.github.io/ethanblog.github.io/>

使用 GitHub Pages 內建的 Jekyll 自動建置，不需要在本機編譯。

## 新增文章

在 `_posts/` 新增 `YYYY-MM-DD-英文網址.md`：

```markdown
---
title: 文章標題
date: 2026-01-01 10:00:00 +0800
tags: [標籤]
description: 一句話摘要（選填，會顯示在首頁）
---

內文（Markdown）
```

圖片放在 `images/`，文章中用 `![說明]({{ '/images/檔名.png' | relative_url }})` 引用。

## 本機預覽（選用）

```bash
bundle install && bundle exec jekyll serve
```
