---
title: "網頁前端(html、css、javascript)基礎設定"
date: 2023-08-14 14:36:00 +0800
tags: ["前端"]
description: "具有語意的HTML元素，透過具有語意的HTML元素，來結構化頁面，使代碼更具可讀性與維護性。"
notion_id: 37588acb8a034446817494812d9bc4dc
---

## HTML

### Semantic elements

具有語意的HTML元素，透過具有語意的HTML元素，來結構化頁面，使代碼更具可讀性與維護性。

常見的語意語意包含：

- <header>：一個區域的標題。
- <nav>：網頁的導覽列。
- <main>：頁面的主體內容。
- <article>：包含主要部分，包含網頁的資訊。
- <section>：網頁的一個區塊。
- <aside>：主要內容之外的側邊欄區塊。
- <footer>：頁面底部的尾部區域。
- <figure/figcaption>：放置與某些句子相關的圖片，並給予編號與標題。
    
    ![img_sem_elements](/ethanblog.github.io/images/posts/37588acb/01.gif)
    

## CSS

`:root`在 CSS 的變量（也被稱為自定義屬性）中， 常常被用來存放全域的變數值。比如說，你可以在 **`:root`** 中定義一個主要的顏色，然後在其他 CSS 規則中重複使用這個顏色。

```css
:root {
    --color-promary: #7380ec;
    --color-danger: #ff7782;
    --color-success: #41f1b6;
    --color-warnig: #ffbb55;
    --color-info-dark: #7d8da1;
    --color-info-light: #dce1eb;
    --color-dark: #363949;
    --color-light: rgba(132, 139, 200, 0.18);
    --color-primary-variant: #111e88;
    --color-dark-variant: #677483;
    --color-background: #f6f6f9;

    --card-border-radius: 2rem;
    --border-radius-1: 0.4rem;
    --border-radius-2: 0.8rem;
    --border-radius-3: 1.2rem;

    --card-padding: 1.8rem;
    --padding-1: 1.2rem;

    --box-shadow: 0 2rem 3rem var(--color-light);
}
```
