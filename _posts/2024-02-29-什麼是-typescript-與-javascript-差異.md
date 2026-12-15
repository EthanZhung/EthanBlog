---
title: "什麼是 TypeScript ? 與 JavaScript 差異 ?"
date: 2024-02-29 16:29:00 +0800
tags: ["前端"]
description: "TypeScript是Microsoft開發的開源程式語言。TypeScript是JavaScript的一種超集，也就是說TypeScript包含了JavaScript的所有功能，並增加了一些額外的功能。"
notion_id: 20a8c43fe03844049bb51957b1b344dc
---

### 什麼是TypeScript?

TypeScript是Microsoft開發的開源程式語言。TypeScript是JavaScript的一種超集，也就是說TypeScript包含了JavaScript的所有功能，並增加了一些額外的功能。

### 主要差異

TypeScript和JavaScript的主要差異在於型別系統，JavaScript是一種動態型別語言，也就說變數的型別在JavaScript執行時才確定。而TypeScript是靜態型別語言，變數型別在宣告時就已經確定。

### 靜態型別語言的優點

靜態型別可以幫助開發人員在編譯時，捕捉型別的錯誤，從而提高程式碼的可靠性。靜態型別還可以幫助開發人員更好理解程式碼的結構與邏輯。

### 動態型別的優點

動態型別可以讓開發人員使用程式碼更加靈活。此外，動態型別也可以讓程式碼更加簡潔。

### 其他差異

除了型別系統之外，JavaScript和TypeScript在其他方面還存在差異性：

- 編譯：TypeScript需要編譯成JavaScript才可以在瀏覽器執行。JavaScript無需編譯即可以在瀏覽器中執行。
- 物件導向程式設計：TypeScript支援interface、class和object，可以更直觀地進行物件導向程式設計。JavaScript雖然有class與object，但並無interface，相較於TypeScript而言物件導向設計的表達較不直覺。

| 特性 | TypeScript | JavaScript |
| --- | --- | --- |
| 型別系統 | 靜態型別 | 動態型別 |
| 編譯 | 需要編譯 | 無須編譯 |
| 物件導向程式設計 | 支援interface、class和object | 支援class和object，但不支援interface |
| 優點 | 可以幫助開發人員在編譯時，捕捉到型別錯誤，提高程式碼的可靠性，並幫助開發人員更好理解程式碼的架構與邏輯。 | 可以讓開發人員更加靈活地使用程式碼，並讓程式碼更加簡潔。 |
| 缺點 | 需要額外的編譯步驟，更多的類型註解，可能使程式碼更加冗長。 | 可能在執行時，才發現型別錯誤的問題。 |
| 適用場景 | 大型專案、需要高可靠性的專案、需要使用物件導向程式設計的專案 | 小型專案、需要快速開發的專案、不需要物件導向程式設計的專案 |

### 範例比較

JavaScript

```jsx
let name = 'Jack';
let age = 30;
```

TypeScript

```tsx
let name: string = 'Jack';
let age: number = 30;
```

從這兩個範例中，`JavaScript`和`TypeScript`都宣告兩個變數`name`和`age` 。在`JavaScript`中，變數的類型是動態的，也就是說，變數的類型可以在程式執行期間改變。而`TypeScript`中，變數類型是靜態的，也就是說，變數的類型在宣告時就已經確定。

### 參考文章

[Typescript 是什麼？有何用途？與Javascript的差異與優缺點](https://tw.alphacamp.co/blog/typescript)
