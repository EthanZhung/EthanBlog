---
title: "Ubuntu安裝Golang"
date: 2024-01-10 11:12:00 +0800
tags: ["Linux/系統管理"]
notion_id: a1b1759055f24260a1568d28b2709c1a
---

### 使用wget或curl下載源碼，下載前請先安裝wget或curl，不知道版本可查看[源碼列表](https://go.dev/dl/)：

```bash
sudo wget [https://golang.org/dl/go1.15.5.linux-amd64.tar.gz](https://golang.org/dl/go1.15.5.linux-amd64.tar.gz)
```

### 解壓縮檔案，並將go移動至`/usr/local`：

```bash
sudo tar -C /usr/local -xzf go1.15.5.linux-amd64.tar.gz
```

### 將go加入到環境PATH，並啟動路徑檔案：

```bash
export PATH=$PATH:/usr/local/go/bin
source ~/.bashrc
```

### 成功安裝後，可以查看到go的版本：

```bash
go version
```

### 如果要完整移除系統的Golang：

```bash
sudo rm -rf /usr/local
sudo nano ~/.bashrc #移除go的$PATH
source ~/.bashrc
```
