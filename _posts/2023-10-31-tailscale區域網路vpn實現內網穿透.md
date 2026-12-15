---
title: "tailscale區域網路VPN實現內網穿透"
date: 2023-10-31 16:34:00 +0800
tags: ["Linux/系統管理"]
description: "Tailscale是一款基於WireGuard技術開發的虛擬區域網路（virtual LAN）VPN軟體，可將多個裝置組成虛擬內網，方便互相連線，存取共享資源。"
notion_id: cd373088473649cbb41956d6ce6b9263
---

## Tailscale介紹

Tailscale是一款基於WireGuard技術開發的虛擬區域網路（virtual LAN）VPN軟體，可將多個裝置組成虛擬內網，方便互相連線，存取共享資源。

## Tailscale安全性

Tailscale客戶端為開源軟體，由MIT授權釋出。伺服器端則是閉源。Tailscale建立連線是透過Tailscale公司的伺服器，主要用於P2P hole punching，確保資料傳輸全程進行點對點加密。如果不信任官方伺服器可以考慮第三方開發的headscale設立自己的中繼伺服器。

## Tailscale快速開始

### 1.註冊帳號

前往[`登入頁面`](https://login.tailscale.com/start)，進行帳號註冊，可選擇Apple、Google、Microsoft、GitHub、Okta、OneLogin 或其他[`受](https://tailscale.com/kb/1013/sso-providers)[支援的 SSO 身分提供者](https://tailscale.com/kb/1013/sso-providers/)`帳戶才能開始。

![](/ethanblog.github.io/images/posts/cd373088/01.png)

### 2.新增裝置到tailscale區域網路

透過[`下載tailscale`](https://tailscale.com/download/)，不同的裝置可以輕鬆連接到同一個區域網路，因此每個裝置都需要安裝 Tailscale。Tailscale 可與多種作業系統協同運作，包括 Linux、Windows、macOS、Raspberry Pi、Android、以及 Synology。請下載 Tailscale 並登入您的裝置。

![](/ethanblog.github.io/images/posts/cd373088/02.png)

### 3.Machines管理介面

將裝置新增至tailscale網路後，登入tailscale帳號，即可進入`machines`的管理介面，該介面可以檢視所有已連接至tailscale的裝置，並為每台裝置指定一個獨立的 Tailscale IP 地址。

![](/ethanblog.github.io/images/posts/cd373088/03.png)

## 參考資料

**Tailscale設定教學，免費內網穿透VPN：**[https://ivonblog.com/posts/setup-tailscale/](https://ivonblog.com/posts/setup-tailscale/)

Tailscale官方文件：[https://tailscale.com/kb/1017/install/](https://tailscale.com/kb/1017/install/)
