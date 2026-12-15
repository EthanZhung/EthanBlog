# Ethan 的部落格

網址：<https://ethanzhung.github.io/EthanBlog/>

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

## 線上編輯（後台）

網址：<https://ethanzhung.github.io/EthanBlog/admin/>

後台使用 [Sveltia CMS](https://github.com/sveltia/sveltia-cms)，**權限由 GitHub 控管**：只有對 `EthanZhung/EthanBlog` 有寫入權限的帳號能儲存變更，其他人即使打開後台也無法修改。每次儲存都會直接 commit 到 `main`，GitHub Pages 約 1 分鐘後更新網站。

### 第一次登入

1. 到 GitHub → Settings → Developer settings → [Fine-grained tokens](https://github.com/settings/personal-access-tokens/new) 建立 token：
   - Repository access：只選 `EthanZhung/EthanBlog`
   - Permissions → Repository → **Contents：Read and write**
2. 打開後台，選 **Sign In Using Access Token**，貼上 token。
3. 登入後，在同一台瀏覽器瀏覽部落格時，文章標題下會出現「✎ 編輯這篇文章」，導覽列也會出現「✎ 管理」；未登入的訪客看不到。

### 開放別人編輯

到倉庫 Settings → Collaborators 邀請對方（需 Write 權限），對方用自己的 token 登入即可。移除 Collaborator 就會立刻失去編輯權限。

### 標籤

文章的標籤從清單下拉挑選（可多選）。清單存在 `_data/tags.yml`，要新增標籤請到後台左側「設定 → 標籤管理」加入，儲存後回到文章就能選。

### 注意

- 內文若含有 `{{` 或 `{%`（例如 Vue 範本），請把整段包在 `{% raw %}` … `{% endraw %}` 之間，否則 Jekyll 會建置失敗。
- 倉庫改名時，要同時修改 `_config.yml` 的 `baseurl` 和 `admin/config.yml` 的 `repo`、`public_folder`、`site_url`。
