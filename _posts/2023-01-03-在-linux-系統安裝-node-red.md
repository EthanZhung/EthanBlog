---
title: "在 Linux 系統安裝 Node-RED"
date: 2023-01-03 14:41:00 +0800
tags: ["Linux/系統管理"]
description: "Node Version Manager為Node.js的開發工具，其最大的用途在於可以輕鬆的切換不同版本的Node.js，當開發階段，需要統一版本時，就可以使用nvm進行管理，以防止版本不符之類的問題。"
notion_id: 307f67bf370f44ec8374a7d9ebe3b522
---

## 🔸NVM套件：

Node Version Manager為Node.js的開發工具，其最大的用途在於可以輕鬆的切換不同版本的Node.js，當開發階段，需要統一版本時，就可以使用nvm進行管理，以防止版本不符之類的問題。

### 🔹**目前nvm常用的功能包含：**

- 切換Node.js的版本
- 選擇特定Node.js為預設啟用環境
- 安裝不同的套件至特定的版本上

### 🔹安裝nvm

根據nvm在Github的[說明文件](https://github.com/nvm-sh/nvm)提到，安裝或使用nvm可以選擇兩種方式進行，一種是手動下載[install script](https://github.com/nvm-sh/nvm/blob/v0.39.3/install.sh)，另外一種方式則是透過cURL或是Wget網路傳輸直接安裝檔案。筆者使用的是第二種方法：

```bash
curl -o- [https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh](https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh) | bash
```

或

```bash
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```

當使用上述命令後，安裝檔會自動導入配置文件至`~/.bashrc`，因此要將腳本文件啟動，輸入：

```bash
source ~/.bashrc
```

### 🔹查看nvm的版本：

```bash
nvm -v
```

使用下列命令，搜尋nvm中Node.js可用的版本：

```bash
nvm ls-remote
```

以上會列出所有不同Node.js版本，筆者這裡選擇Node.js的v17版本：

```bash
nvm install 17
```

檢查node與npm目前的版本資訊，如果有顯示就代表安裝完成：

```bash
node -v
npm -v
```

```bash
輸出結果：
v17.9.1
v8.11.0
```

將上述的v17.9.1版本代入X.Y.Z為例，如果需要使用不同版本的Node.js可以使用：

```bash
nvm use vX.Y.Z
```

使用nvm工具，可以有效的管理Node.js與切換不同的版本。

### 🔹安裝Node-RED：

這個命令會將 Node-RED 安裝到系統上，使您可以在命令行中直接運行 Node-RED 並開始使用它。`--unsafe-perm`表示設置用戶為最高權限，`-g`代表global將套件安裝設定全域。

```bash
npm install -g --unsafe-perm node-red
```

安裝完成後，在終端機輸入`node-red`啟動Node-RED：

![node-red](/ethanblog.github.io/images/posts/307f67bf/01.png)

開啟node-red之後，前往瀏覽器，輸入：

```bash
127.0.0.1:1880
or
你的網路IP：1880
```

接著就可以在網頁中，開始操作Node-RED。

## 🔸使用PM2管理Node-RED：

### 🔹安裝PM2

最新的 PM2 版本可以通過 NPM 或 Yarn 安裝：

```bash
$ npm install pm2@latest -g
# 或者
$ yarn global add pm2
```

### 🔹使用PM2運行Node-RED

你可以使用以下命令讓PM2運行Node_RED，其中node-red是執行命令。請注意，在傳遞給node-red的任何其他參數之前，必須添加"--"。如果您在樹莓派等內存受限的設備上運行，您還需要添加另一個參數"max-old-space-size=128"，用於限制 Node.js 進程可使用的最大內存大小為128MB。

```bash
pm2 start node-red --node-args="--max-old-space-size=128" -- -v
```

### 🔹讓**PM2開機執行**

執行以下命令，讓pm2保存設定後，開機自動執行：

```
pm2 save
pm2 startup
```

執行後，系統會要求你設置 pm2 的啟動腳本，以便在系統啟動時自動運行 pm2 並管理 Node.js 應用程序。

```bash
sudo env PATH=$PATH:/home/pi/.config/nvm/versions/node/v18.16.0/bin /home/pi/.config/nvm/versions/node/v18.16.0/lib/node_modules/pm2/bin/pm2 startup systemd -u pi --hp /home/pi
pm2 save
```

### 🔹重新啟動

最後，重啟系統，並檢查所有應用是否按預期方式自動啟動。

## 🔸參考文章：

- [Node-RED開機運行](https://nodered.17coding.net/docs/getting-started/running)
- [PM2 Process Management Quick Start](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [NVM安裝與設定](https://github.com/nvm-sh/nvm)

## 🔸延伸閱讀：

[在 Window 10 上使用 SSH 遠端控制 Ubuntu 18.04](/ethanblog.github.io/2023/01/03/在-window-10-上使用-ssh-遠端控制-ubuntu-18-04/)

[在 Window10 上使用 RealVNC 遠端控制 Ubuntu18.04](/ethanblog.github.io/2023/01/03/在-window10-上使用-realvnc-遠端控制-ubuntu18-04/)
