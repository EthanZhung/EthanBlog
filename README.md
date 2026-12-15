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

後台使用 [Sveltia CMS](https://github.com/sveltia/sveltia-cms)，**權限由 GitHub 控管**：只有對 `EthanZhung/EthanBlog` 有寫入權限的帳號能儲存變更，其他人即使打開後台也無法修改。採用**草稿審核模式**：儲存只會建立草稿，按「發佈」才會上線，GitHub Pages 約 1 分鐘後更新網站。

### 第一次登入

1. 到 GitHub → Settings → Developer settings → [Fine-grained tokens](https://github.com/settings/personal-access-tokens/new) 建立 token：
   - Repository access：只選 `EthanZhung/EthanBlog`
   - Permissions → Repository → **Contents：Read and write**、**Pull requests：Read and write**（草稿審核模式需要）
2. 打開後台，選 **Sign In Using Access Token**，貼上 token。
3. 登入後，在同一台瀏覽器瀏覽部落格時，文章標題下會出現「✎ 編輯這篇文章」，導覽列也會出現「✎ 管理」；未登入的訪客看不到。

### 開放別人編輯

到倉庫 Settings → Collaborators 邀請對方（需 Write 權限），對方用自己的 token 登入即可。移除 Collaborator 就會立刻失去編輯權限。

### 草稿審核流程

1. 新增或修改文章後按「儲存」：建立草稿（在 GitHub 上是一個 PR），網站不會變動。
2. 在後台上方的「工作流程（Workflow）」看板，可以把草稿拖到「審核中」→「待發佈」。
3. 確認無誤後按「發佈」，草稿合併到 `main`，網站約 1 分鐘後更新。

「標籤管理」不走審核，儲存後立即生效。

### AI 校稿

草稿建立或更新時，GitHub Action（`.github/workflows/ai-proofread.yml`）會自動用 Google Gemini 校對有變動的文章，找出錯字、語病、標點與用詞不一致，結果貼在該草稿 PR 的留言（到 GitHub 倉庫的 Pull requests 頁面查看）。AI 只給建議，不會修改文章。

啟用方式：到 [Google AI Studio](https://aistudio.google.com/apikey) 建立 API key，然後在倉庫 Settings → Secrets and variables → Actions → Secrets 新增 secret，名稱 `GEMINI_API_KEY`。沒設定時會自動略過校稿，不影響發佈。

預設模型是 `gemini-4-hydrogen`。

**改用其他模型重新校稿**（例如重要文章用 `gemini-4-neon`）：到倉庫的 Actions → 左側「AI 校稿」→ 右側 **Run workflow**，填入草稿 PR 編號、在下拉選單選模型後執行，原本的校稿留言會被更新。

要永久更換自動校稿的模型，在 Settings → Secrets and variables → Actions → Variables 新增 `GEMINI_MODEL`。使用付費模型或超過免費額度時，會依文章長度產生 API 費用。

### 後台 AI 助手

編輯文章時可以直接用 Gemini 輔助（程式在 `admin/ai-assistant.js`）：

- **摘要**：摘要欄旁的「✨ AI 產生摘要」，結果直接填入，可再修改。
- **校稿／潤飾**：在文章下方「AI 助手」區塊按「🔍 校稿」或「✍️ 潤飾」，每個建議可按「套用」或「全部套用」。
- **建議標籤**：按「🏷️ 建議標籤」，從現有標籤清單挑選，勾選後套用。標籤只會新增、不會移除。
- 可切換 `gemini-4-hydrogen`／`gemini-4-neon`。

內文建議按「套用」會**直接修改編輯器裡的內文**，可按「點此復原」還原，記得最後要按儲存。少數原文跨越粗體、連結等格式的建議無法直接修改，會改成「儲存時套用」；標籤也是在儲存時加入。儲存後右下角會顯示套用結果，若套用後又改動了那段原文，該項會被略過並提示。

第一次使用時要在「AI 助手」區塊貼上 Gemini API key，key 只存在這台瀏覽器（localStorage），不會上傳；換電腦或瀏覽器要重新貼。GitHub 上的 `GEMINI_API_KEY` secret 只給自動校稿用，後台讀不到。

### 標籤

文章的標籤從清單下拉挑選（可多選）。清單存在 `_data/tags.yml`，要新增標籤請到後台左側「設定 → 標籤管理」加入，儲存後回到文章就能選。

### 注意

- 內文若含有 `{{` 或 `{%`（例如 Vue 範本），請把整段包在 `{% raw %}` … `{% endraw %}` 之間，否則 Jekyll 會建置失敗。
- 倉庫改名時，要同時修改 `_config.yml` 的 `baseurl` 和 `admin/config.yml` 的 `repo`、`public_folder`、`site_url`。
