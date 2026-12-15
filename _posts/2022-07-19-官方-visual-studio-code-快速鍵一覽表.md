---
title: "官方 Visual Studio Code 快速鍵一覽表"
date: 2022-07-19 15:46:00 +0800
tags: ["其他"]
description: "Visual Studio Code 真的是很優秀，官方提供了值得收藏的 Visual Studio Code 快速鍵一覽表，Windows、Mac、Linux 都有，快來收藏吧 :)"
notion_id: 57b64e0631a84f1f90baa1351c900f7c
---

Visual Studio Code 真的是很優秀，官方提供了值得收藏的 Visual Studio Code 快速鍵一覽表，Windows、Mac、Linux 都有，快來收藏吧 :)

### 官方快速鍵一覽表

另外官方也有提供方常方便的快速鍵編輯介面，可以使用快速鍵 `Ctrl` + `K` `Ctrl` + `S` 開啟編輯介面，然後點選左側的筆做修改。更多資訊請參考[此官方連結](https://code.visualstudio.com/docs/getstarted/keybindings)。

![](/ethanblog.github.io/images/posts/57b64e06/01.png)

### 好用的重構快速鍵

John Papa 寫了一篇超值得記憶的重構快速鍵文章，但是是以 Mac 鍵盤為主的，下面對應成 Windows 的，邊寫邊記憶！

- `Alt` + `↑` 或 `Alt` + `↓` 快速移動整行程式碼
- `F8` 移至下一個錯誤或警告 * 當一個檔案裡出現多個錯誤時，可以透過此快速鍵，依序瀏覽每一個錯誤或警告
- `F12` 移至定義 * 當想要查看該變數或方法的完整定義程式碼時，可以使用此快速鍵，移至該定義的檔案
- `Alt` + `F12` 查看定義 * 和移至定義很像，但不會移到該檔案，會在同一個視窗中開啟快速瀏覽視窗，如下圖

![](/ethanblog.github.io/images/posts/57b64e06/02.png)

- `Shift` + `F12` 尋找所有參考
    - 當想要查看所有參考到此方法或變數的位置時，可用此快速鍵開啟快速瀏覽視窗，從中找到所有參考的位置
    - 補充：超好用的 VSCode 設定 `References CodeLens`，可以在全域的設定檔中設定 `typescript.referencesCodeLens.enabled` 為 `ture`，這樣程式碼上面就會有參考位置及數量
- `Ctrl` + `F2` 修改當前檔案的變數或函數名稱
    - 按此快速鍵可選取當前檔案中，所有同字樣的變數或方法
    - **注意！**此功能不分大小寫
- `Alt` + `CLICK` 滑鼠選取多個位置，手動選擇多個位置時超好用，類似 `Ctrl` + `Shift` + `L` 快速選取相同文字的功能

### 個人其他常用的快速鍵

- `Shift` + `Alt` + `F` 快速美化程式碼 _ 不要在自己排版了，讓快速鍵幫你吧 _ 補充：VSCode 設定擋裡，有一個 `editor.formatOnSave` 可以設定成 `true` 這樣會在每次存檔時，自動執行自動排版功能
- `Ctrl` + `[n]` 分割 n 個視窗（最多 3 個）
- `Ctrl` + `W` 關閉檔案
- `Ctrl` + `K` `Ctrl` + `W` 關閉所有檔案
- `Ctrl` + `K` `Ctrl` + `M` 開啟選擇語言模式列表
- `Ctrl` + `Alt` + `↑`/`↓` 垂直選取
- `Ctrl` + `K`, `Ctrl` + `0` 摺疊所有程式碼
- `Ctrl` + `K`, `Ctrl` + `[n]` 摺疊至第 n 層的程式碼
- `Ctrl` + `K`, `Ctrl` + `J` 取消摺疊所有程式碼
- `Ctrl` + `Shift` + `L` 一次選取檔案內所有相同的文字，這招超好用！
- `Shift` + `Alt` + `→` 智慧型擴展選擇 Expand AST Select
- `Shift` + `Alt` + `←` 智慧型縮減選擇 Shrink AST Select
- `Shift` + `Alt` + `.` 開啟 Auto Fix 選單

### 官方寫的 VS Code 技巧清單（English）

#### 官方快速鍵一覽表轉成圖檔，作為備份

- Visual Studio Code shortcuts for Windows

Visual Studio Code shortcuts for MacOS

![](/ethanblog.github.io/images/posts/57b64e06/03.png)

Visual Studio Code shortcuts for Linux

![](/ethanblog.github.io/images/posts/57b64e06/04.png)

![](/ethanblog.github.io/images/posts/57b64e06/05.png)

參考資料：
