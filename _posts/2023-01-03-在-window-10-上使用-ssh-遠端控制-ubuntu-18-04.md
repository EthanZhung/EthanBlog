---
title: "在 Window 10 上使用 SSH 遠端控制 Ubuntu 18.04"
date: 2023-01-03 14:41:00 +0800
tags: ["Linux/系統管理"]
description: "本文主要說明如何在Ubuntu18.04架設ssh伺服器，並在Window10使用putty來遠端操控。"
notion_id: 7ba53fd0655b47a7b7e77f7d750c26d5
---

## 🔸前言

本文主要說明如何在`Ubuntu18.04`架設`ssh`伺服器，並在`Window10`使用`putty`來遠端操控。

安全外殼協定(Secure Shell Protocol，簡稱SSH)，屬於一種加密的網路傳輸協定，在不安全的網路中，提供一種安全的傳輸環境。

## 🔸檢查SSH套件

大多數的Linux在安裝作業系統後，會預設安裝SSH Server，但是Ubuntu本身是沒有預設，因此需要自己手動架設。

在安裝之前查看Ubuntu系統安裝了哪些SSH套件，在終端機輸入：

```bash
dpkg -l | grep ssh
```

從圖中可以看到預設的安裝套件只有openssh-client，因此無法從外部連入，需要再額外安裝openssh-server當作伺服器。

![](/ethanblog.github.io/images/posts/7ba53fd0/01.png)

## 🔸安裝SSH-Server

在安裝套件前，需要先更新套件，在終端機輸入：

```bash
sudo apt-get update
sudo apt-get upgrade
```

在檢查SSH套件就有提到，如果需要從外部連入，就需要安裝`openssh-server`套件，讓Ubuntu系統支援SSH伺服器功能，在指令輸入：

```bash
sudo apt-get install openssh-server
```

過程中如果詢問是否安裝，請輸入「`Y`」進行安裝。

安裝完成後，檢查套件是否已經安裝成功，在終端機輸入：

```bash
dpkg -l | grep ssh
```

在套件列表中，就可以看出額外增加的openssh-server與openssh-sftp-server套件。

![](/ethanblog.github.io/images/posts/7ba53fd0/02.png)

當套件安裝完成後，如果需要查看SSH狀態可以輸入：

```bash
sudo systemctl status ssh
```

如果SSH啟動成功的話，狀態會顯示為`active (running)`：

![](/ethanblog.github.io/images/posts/7ba53fd0/03.png)

此外，如果需要開機時自動開啟SSH服務，可以輸入以下指令：

```bash
sudo systemctl enable ssh
sudo systemctl start ssh
```

接著，確認伺服器端的IP位置，在終端機輸入`ipconfig`：

如果出現`Command 'ifconfig' not found, but can be installed with:`表示尚未安裝套件：

```bash
sudo apt install net-tools
```

![](/ethanblog.github.io/images/posts/7ba53fd0/04.png)

到此，已經完成SSH伺服器的架設，當需要從外部連線時(僅限區網)，輸入IP即可進入。

## 🔸在Window10使用Putty連線SSH Server

Putty是一款整合的虛擬終端、系統控制台和網路檔案傳輸為一體的自由及開放原始碼的軟體，支援Window與Unix多個平台，功能包含SCP，SSH，Telnet，rlogin和原始的通訊端連接。

安裝完成後，開啟Putty，進入GUI介面，可以看到Host Name的欄位，當需要連線時，只需要輸入先前所查詢的IP位置即可進行終端連線。

![](/ethanblog.github.io/images/posts/7ba53fd0/05.png)

## 🔸總結

本章節在Ubuntu18.04系統完成SSH Server的架設，並且在Window10使用PuTTY進行連線。使用SSH主要是以終端命令的方式進行控制，在使用上較不直觀。下一章節將介紹RealVNC視覺化控制的方法。

## 🔸延伸閱讀：

[在 Window10 上使用 RealVNC 遠端控制 Ubuntu18.04](/ethanblog.github.io/2023/01/03/在-window10-上使用-realvnc-遠端控制-ubuntu18-04/)

[在 Linux 系統安裝 Node-RED](/ethanblog.github.io/2023/01/03/在-linux-系統安裝-node-red/)
