---
title: "如何在 Lightsail 部署 react 專案"
date: 2023-03-10 08:01:00 +0800
tags: ["後端/伺服器部署"]
description: "以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得Apache 2的最新版本和軟體相容性，接著下載和安裝Apache 2："
notion_id: 6dd60233cdb246e3a8652a3a2ca4e778
---

## 🔸安裝 Apache2

以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得Apache 2的最新版本和軟體相容性，接著下載和安裝`Apache 2`：

```jsx
sudo apt update && sudo apt install apache2
```

## 🔸測試 Apache 2

輸入以下指令開啟`Apache 2`網頁伺服器：

```bash
sudo service apache2 start
```

如果需要確認`Apache 2`的服務狀態，可以輸入：

```bash
sudo service apache2 status
```

如果安裝正確且正常啟動的話，`Apache 2`的狀態會顯示`Active(running)`：

![check](/ethanblog.github.io/images/posts/6dd60233/01.png)

接著，打開瀏覽器在網址輸入`127.0.0.1`或是`http://localhost`，這時網址應該會直接導向`Apache 2`的預設網頁，表示已經成功開啟服務。[`參考文章：在Ubuntu18 開啟Apache2服務`](https://ui-code.com/archives/179)。

## 🔸安裝 **Node.js 和 NPM**

透過cURL直接安裝檔案：

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
```

當使用上述命令後，安裝檔會自動導入配置文件至`~/.bashrc`，因此要將腳本文件啟動，輸入：

```bash
source ~/.bashrc
```

查看nvm的版本：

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

## 🔸建立 Github的專案

切回到主目錄，然後使用以下命令從GitHub複製您的文件（請確保替換您自己的GitHub用戶名和存儲庫鏈接）：

```jsx
cd ~
git clone https://github.com/your_username/your_repository_name.git
```

現在進入你的專案目錄，使用`npm install`加入所有的相依套件。如果你的伺服器的性能較差 (RAM 512 MB或以下)，請在執行npm i之前，先配置Swap File。

## 🔸配置 Swap File

要解決這個問題，我們要建一個「**`Swap File`」**出來。這份交換檔案，讓Ubuntu電腦的硬碟在RAM記憶體滿了之後，可以接管一部分工作，非常適合我們的情況。雖然使用硬碟來傳輸資料比單靠RAM要花更多時間，但是在這種情況下，這真的是唯一的選擇。

首先，進入電腦的根目錄，再使用「fallocate」這個程式，創建一個交換檔案。「對於大部分的React項目，1 GB應該夠了，但是如果你用的是Gatsby項目，需要用到4 GB」：

```jsx
cd /
sudo fallocate -l 1G /swapfile
```

為了安全起見，請先限制此文件的權限為`root`：

```jsx
sudo chmod 600 /swapfile
```

接著，將此檔案標記為交換空間：

```jsx
sudo mkswap /swapfile
```

你應該可以看到下面的說明：

```jsx
Setting up swapspace version 1, size = 1024 MiB (1073737728 bytes)
no label, UUID=6e965805-2ab9-450f-aed6-577e74089dbf
```

最後，啟用這個交換文件：

```jsx
sudo swapon /swapfile
```

如果您輸入此命令，您應該會看到交換文件準備好了：

```jsx
sudo swapon --show
```

## 🔸使用 Npm build編譯生產環境的靜態檔案

現在你可以回到你的專案資料夾並執行：

```jsx
cd ~/your_repository_name
npm i
```

安裝完成後（這可能需要一些時間），使用以下指令建立 build 資料夾:

```jsx
npm run build
```

請檢查您的 build 目錄，以下所有檔案都應該在 build 資料夾內：

```bash
asset-manifest.json
favicon.ico
manifest.json
robots.txt
static 
assets
index.html
precache-manifest.ddafca92870314adfea99542e1331500.js 
service-worker.js
```

## 🔸連結伺服器中的專案建置資料夾

靜態網頁預設位置為`/var/www`。請前往該目錄，建立一個新的資料夾以存放你的專案的建置檔案：

```bash
cd /var/www/
sudo mkdir your_domain.com
```

現在，使用`ln -s`指令為你的項目構建文件夾創建符號鏈接：

```bash
sudo ln -s /home/your_username/your_repository_name/build/* /var/www/your_domain.com/
```

## 🔸修改 Apache2的預設網址：

前往apache2 的 site-avaliable 目錄：

```bash
cd /etc/apache2/sites-available/
```

打開`000-default.conf`檔案：

```bash
sudo nano 000-default.conf
```

修改`DocumentRoot`為 `/var/www/html/your_domain.com`。

接著，前往apache2的設定檔：

```bash
cd /etc/apache2

sudo nano apache2.conf
```

將`/var/www/html`修改為`/var/www/your_domain.com`：

```bash
<Directory /var/www/html>
		Options Indexes FollowSymLinks
	  AllowOverride All
    Require all granted
</Directory>

<Directory /var/www/your_domain.com>
		Options Indexes FollowSymLinks
		AllowOverride None
		Require all granted
</Directory>
```

接著在網址輸入你的網域名稱，例如 `your_domain.com`，即可查看所建立的 React 專案。

## 🔸參考文章

- [在Web伺服器部署React專案](https://stackoverflow.com/questions/42461279/how-to-deploy-a-react-app-on-apache-web-server)
- [在 Amazon Lightsail 上部署前端 React 項目](https://github.com/Olafaloofian/React-Frontend-Lightsail-Deployment#step-1-purchase-your-virtual-machine)

## 🔸延伸閱讀
