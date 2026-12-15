---
title: "在 Ubuntu18.04 上安裝 Apache2 + Mysql + phpMyAdmin"
date: 2023-01-03 14:46:00 +0800
tags: ["Linux/系統管理"]
description: "Apache HTTP Server（簡稱Apache）是Apache軟體基金會的一個開放原始碼的網頁伺服器軟體，可以在大多數電腦作業系統中運行。由於其跨平台和安全性，被廣泛使用，是最流行的Web伺服器軟體之一。本文所使用的為Apache "
notion_id: 31a39b692ab14e42b1fbf40da48a356e
---

## 🔸前言

`Apache HTTP Server`（簡稱`Apache`）是`Apache`軟體基金會的一個開放原始碼的網頁伺服器軟體，可以在大多數電腦作業系統中運行。由於其跨平台和安全性，被廣泛使用，是最流行的Web伺服器軟體之一。本文所使用的為`Apache 2.x`，其實際效率又比`Apache 1.x`更快，2.x比1.x能同時服務更多的網頁連線數。[`維基百科：Apache`](https://zh.wikipedia.org/zh-tw/Apache_HTTP_Server)。

本文將在`Ubuntu 18.04`上，安裝和設定`MySQL`。`MySQL`是一種開源(免費)的數據庫、資料管理系統，其有著成本低、效能高、跨平台等優點，是目前流行的開源資料庫。常用於開發中小型的網站，隨著`MySQL`技術的成熟，也逐漸應用於大型的網站，如維基百科、Google等。[`安裝MySQL Server`](https://ui-code.com/archives/199)。

`phpMyAdmin` 是一個以PHP撰寫的免費開源工具，`phpMyAdmin`跟其他PHP程式一樣在網頁伺服器上執行，但是它可以在任何地方使用這些程式產生的`HTML`頁面，也就是於遠端管理`MySQL`資料庫，方便的建立、修改、刪除資料庫及資料表。也可藉由`phpMyAdmin`建立常用的`php`語法，方便編寫網頁時所需要的`SQL`語法正確性。

## 🔸安裝Apache 2

以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得Apache 2的最新版本和軟體相容性，接著下載和安裝`Apache 2`：

```bash
sudo apt update && sudo apt install apache2
```

等待安裝需要幾分鐘時間，接著要配置防火牆。

### 🔹設置防火牆

在安全性部分，強烈建議設置防火牆，以防止資安的洩漏，以下我們將設定防火牆規則，防止常用軟體受到防火牆阻擋的問題。

在遠端控制時，同意SSH能夠通過防火牆，輸入：

```bash
sudo ufw allow OpenSSH
```

接下來，將 Apache 2添加防火牆規則：

```bash
sudo ufw allow in "Apache Full"
```

啟用防火牆：

```bash
sudo ufw enable
```

如果看到`「Command may disrupt existing ssh connections. Proceed with operation (y|n)?」`，請按`y`。

如果需要查看防火牆的狀態，可以輸入：

```bash
sudo ufw status
```

如下圖所示，當啟用成功後，狀態會顯示啟用`(Active)`。

![](/ethanblog.github.io/images/posts/31a39b69/01.png)

### 🔹測試Apache 2

輸入以下指令開啟`Apache 2`網頁伺服器：

```bash
sudo service apache2 start
```

如果需要確認`Apache 2`的服務狀態，可以輸入：

```bash
sudo service apache2 status
```

如果安裝正確且正常啟動的話，`Apache 2`的狀態會顯示`Active(running)`：

![check](/ethanblog.github.io/images/posts/31a39b69/02.png)

接著，打開瀏覽器在網址輸入`127.0.0.1`或是`http://localhost`，這時網址應該會直接導向`Apache 2`的預設網頁，表示已經成功開啟服務。

![](/ethanblog.github.io/images/posts/31a39b69/03.png)

## 🔸安裝MySQL

在安裝`phpMyAdmin`前，需要先安裝`MySQL`伺服器，以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得`MySQL`的最新版本和軟體相容性，接著下載和安裝`MySQL`：

```bash
sudo apt update && sudo apt install mariadb-server
```

完成安裝後，檢查`MySQL`目前的服務狀態：

```bash
sudo service mysql status
```

如果正在運行，可以看到如下的綠色`Active(running)`狀態。

![check](/ethanblog.github.io/images/posts/31a39b69/04.png)

### 🔹創建MySQL帳號密碼

首次開啟`MySQL`時，系統會要求登入帳號密碼，因此使用`sudo`登入`MySQL`來設定帳號密碼，這裡以`root`來嘗試登入：

```bash
sudo mysql -u root
```

登入後會進入`MySQL`的命令列：

![mysql](/ethanblog.github.io/images/posts/31a39b69/05.png)

複製以下代碼，設定`root`密碼：

```bash
USE mysql; # 選擇mysql資料庫
update user set authentication_string=PASSWORD("在此處設定密碼") where User='root'; # 預設為空白，如果擔心安全性問題，建議需設定root密碼
update user set plugin="mysql_native_password" where User='root';
flush privileges; # 刷新MySQL系統權限相關表
exit; # 退出
```

重新開機並啟動`MySQL`服務：

```bash
sudo reboot
sudo /etc/init.d/mysql start # 開啟MySQL伺服器
sudo service mysql restart # 重新啟動MySQL服務
```

### 🔹設定MySQL安全性

開啟終端機輸入`mysql_secure_installation`設定MySQL Server的安全性：

```bash
mysql_secure_installation
```

如果已經創建了`root`密碼，系統可能會提示你在此處輸入密碼。否則，你將被要求創建一個新的。

接著，系統會詢問你是否設定驗證密碼插件，除非需要強制執行嚴格的密碼規則，否則不需要設定。直接輸入`Enter`即可略過。


> In order to log into MariaDB to secure it, we'll need the current
> password for the root user.  If you've just installed MariaDB, and
> you haven't set the root password yet, the password will be blank,
> so you should just press enter here.
>
> Press y|Y for Yes, any other key for No：


如果第一次尚未設定`root`密碼，系統會要求你設定密碼：


> Please set the password for root here.
>
> New password:
>
> Re-enter new password:


輸入`y`和`ENTER`刪除匿名的使用者：


> By default, a MariaDB installation has an anonymous user, allowing anyone
> to log into MariaDB without having to have a user account created for
> them.  This is intended only for testing, and to make the installation
> go a bit smoother.  You should remove them before moving into a
> production environment.
>
> Remove anonymous users? (Press y|Y for Yes, any other key for No) :


輸入`y`和`ENTER`禁止遠端登入`root`，防止機器人或駭客從外部猜測`root`密碼：


> Normally, root should only be allowed to connect from 'localhost'.  This
> ensures that someone cannot guess at the root password from the network.
>
> Disallow root login remotely? (Press y|Y for Yes, any other key for No) :


輸入`y`和`ENTER`刪除測試資料庫：


> By default, MariaDB comes with a database named 'test' that anyone can
> access.  This is also intended only for testing, and should be removed
> before moving into a production environment.Remove test database and access to it? (Press y|Y for Yes, any other key for No) :


按`y`和`ENTER`重新載入權限表：


> Reloading the privilege tables will ensure that all changes
> made so far will take effect immediately.
>
> Reload privilege tables now? (Press y|Y for Yes, any other key for No) :


完成上述的設定後，測試登入`MySQL`並查看目前版本：

```bash
sudo mysqladmin -p -u root version
```

當出現以下內容，表示已經成功安裝`MySQL`：


> mysqladmin  Ver 9.1 Distrib 10.3.38-MariaDB, for debian-linux-gnu on x86_64
> Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.
>
> Server version10.3.38-MariaDB-0ubuntu0.20.04.1
> Protocol version10
> ConnectionLocalhost via UNIX socket
> UNIX socket/var/run/mysqld/mysqld.sock
> Uptime:2 min 9 sec
>
> Threads: 6  Questions: 16  Slow queries: 0  Opens: 18  Flush tables: 1  Open tables: 11  Q
> ueries per second avg: 0.124


## 🔸安裝PHP

`phpMyAdmin`是由`PHP`所撰寫，需要先安裝`PHP`，以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得PHP的最新版本和軟體相容性，接著下載和安裝`PHP`：

```bash
sudo apt install php
```

為了讓`PHP`與`MySQL`結合使用，需要安裝`libapache2-mod-php` 和 `php-mysql`套件：

```bash
sudo apt install libapache2-mod-php php-mysql
```

安裝完成後，在終端機輸入`php -version`，查看是否已經安裝完成。


> PHP 7.2.24-0ubuntu0.18.04.15 (cli) (built: Nov  2 2022 09:09:52) ( NTS )
> Copyright (c) 1997-2018 The PHP Group
> Zend Engine v3.2.0, Copyright (c) 1998-2018 Zend Technologies
> with Zend OPcache v7.2.24-0ubuntu0.18.04.15, Copyright (c) 1999-2018, by Zend Technologies


當出現以上的訊息，表示`PHP`已經完成安裝了。

### 🔹安裝phpMyAdmin

完成上述所有安裝後，就可以著手安裝`phpMyAdmin`，以下兩個指令分為兩個部分，首先更新軟體包列表確保獲得`phpMyAdmin`的最新版本和軟體相容性，接著下載和安裝`phpMyAdmin`：

```bash
sudo apt update && sudo apt install phpmyadmin
```

安裝`phpMyAdmin`時，會出現以下選項，因為先前安裝的是`Apache 2`，因此選擇`Apache 2`按空白鍵後，左邊會出現星號`[*]`，再按TAB光標移到確認後按`ENTER`進入下一步驟：

![](/ethanblog.github.io/images/posts/31a39b69/06.png)

選擇 `「是」`並按 `ENTER` 以安裝和配置資料庫。

![](/ethanblog.github.io/images/posts/31a39b69/07.png)

`MySQL application password` 僅在 `phpMyAdmin` 內部用於與 `MySQL` 通信使用。可以將此留空，系統會自動生成密碼。只需按 `ENTER` 繼續：

![](/ethanblog.github.io/images/posts/31a39b69/08.png)

### 🔹測試phpMyAdmin

完成上述安裝後，系統就會自動架設`phpMyAdmin`的網站在伺服器上，只需要透過瀏覽器輸入伺服器域名`http://localhost/phpmyadmin`或公用IP地址`http://公用IP/phpmiadmin`。進入網頁後，需要輸入先前`MySQL`設定的`root`帳號密碼，進行登入。

![](/ethanblog.github.io/images/posts/31a39b69/09.png)

### 🔹建立MySQL使用者

如果無法使用`root`身分進行登錄的話，我們可以建立一個新的超級用戶帳號。

我們先打開終端機，以`root`身分登入`MySQL`。密碼為第一次安裝`MySQL`時，所設定的密碼，如果設定的密碼為空，可以直接按`ENTER`進入：

```bash
sudo mysql -p -u root
```

現在要增加一個新的`MySQL`用戶，其可以自己命名。以下範例，我們命名為`superuser`，`password_here`為設定的密碼。%表示`MySQL`同意從任何地方遠端登錄。如果擔心安全性，可以替換成指定的IP位置。

```bash
CREATE USER 'superuser'@'%' IDENTIFIED BY 'password_here';
```

接著，我們將`superuser`設定為最高權限用戶，設定完成後退出：

```bash
GRANT ALL PRIVILEGES ON *.* TO 'superuser'@'%';
exit;
```

現在就可以在`phpMyAdmin`頁面登入新的使用者。

### 🔹修改phpMyAdmin URL

當網頁架設在公開網域時，如果使用`phpMyAdmin`做為預設網域名，會增加網頁安全性的風險，讓駭客或機器人增加了攻擊`phpMyAdmin`登錄頁面的機會，因此仍建議更改URL。

以下範例，我們將原先的`example.com/phpMyAdmin`更改為`example.com/uihidden`，使用`nano`文件編輯器打開`Apache 2`的`phpmyadmin`的文件。

```bash
sudo nano /etc/apache2/conf-available/phpmyadmin.conf
```

將下列文件的別名從 `/phpmyadmin` 更改為 `/uihidden` ，也可以將其更改為您想要的 `URL`：

```bash
# phpMyAdmin default Apache configuration

Alias /uihidden /usr/share/phpmyadmin
```

更改完成後，保存或關閉`nano`，按 `CTRL + X`，然後按 `y` 和 `ENTER` 保存更改，然後重新啟動Apache 服務使其生效。

```bash
sudo service apache2 reload
```

現在只要在瀏覽器輸入`localhost/uihidden`或是`公網IP/uihidden`，就可以訪問`phpMyAdmin`。[`參考文章：ubuntu18安裝phpMyAdmin`](https://ui-code.com/archives/214)。

## 🔺phpMyAdmin疑難排解

在 `PHP 7.2` 之後，`Count method` 如果傳入 `NULL` 參數就會噴 `Warning`：


> Warning in ./libraries/sql.lib.php#613 count(): Parameter must be an array or an object that implements Countable


輸入以下指令：

```bash
sudo nano +613 /usr/share/phpmyadmin/libraries/sql.lib.php

找到： (count($analyzed_sql_results['select_expr'] == 1)

更改為： (count($analyzed_sql_results['select_expr']) == 1
```


> Warning in ./libraries/plugin_interface.lib.php#551
> sudo nano +551 /usr/share/phpmyadmin/libraries/plugin_interface.lib.php


輸入以下指令：

```bash
sudo nano +551 /usr/share/phpmyadmin/libraries/plugin_interface.lib.php
找到 count($options) > 0 將其刪除，判斷式會變成
if ($options != null ) {
    // …..
}
```


> fix Field :group:OpenDocument/OpenOffice 試算表 has no type


在Ubuntu 20.04中 找到這個檔案 `/usr/share/phpmyadmin/libraries/classes/Config/Form.php`在 readTypes 下方新增一段：

```php
protected function cleanGroupPaths(array $form): array
{
		foreach($form as &$name) {
				if (mb_strpos((string) $name, ':group:') === 0) {
						$name = str_replace('/', '-', $name);
				}
    }
		return $form;
}
```

以及下方的 loadForm改成

```php
public function loadForm($formName, array $form)
{
		$this->name = $formName;
		//加上這行
		$form = $this->cleanGroupPaths($form);
		$this->readFormPaths($form);
		$this->readTypes();
}
```

## ⭕補充說明

如果今天在設定`MySQL`的`root`帳號時，不小心忘記密碼，需要重新設定密碼時，可以執行下列的指令：

```bash
sudo /etc/init.d/mysql stop # 停止MySQL服務
sudo mkdir -p /var/run/mysqld # 需新建mysqld 不然會出錯
# 將 /var/run/mysqld 的擁有者與群組改為 mysql:mysql 
sudo chown mysql:mysql /var/run/mysqld # 同時更改擁有者與群組
sudo mysqld_safe --skip-grant-tables & # 使用無密碼登入MySQL
# 按下ENTER
mysql -uroot # 連線到MySQL
```

接著複製以下指令，重新設定密碼：

```bash
use mysql; # 選擇MySQL資料表
update user set authentication_string=PASSWORD("") where User='root'; # 設定新的密碼
update user set plugin="mysql_native_password" where User='root'; # 將密碼解析設置為root 用戶的默認機制

flush privileges; # 刷新資料表
quit; # 退出
```

重新開啟`MySQL`服務：

```bash
sudo /etc/init.d/mysql stop # 停止MySQL
sudo /etc/init.d/mysql start # 重設 mysql
mysql -u root -p # 使用新的密碼進行登入
```

## 🔸參考文章

- [在 Ubuntu 18.04 / 19.10 上安裝 MySQL Server](https://ui-code.com/archives/199)
- [在 Ubuntu 18.04 / 19.10 安裝 Apache 網頁伺服器，並架設多個網站（多網域 )](https://ui-code.com/archives/179)
- [fix Field :group:OpenDocument/OpenOffice 試算表 has no type](https://github.com/williamdes/phpmyadmintest/commit/47971806316304f650ca1b3742e2a53801d2a794)
- [phpMyadmin疑難排解](https://blog.johnsonlu.org/install-phpmyadmin-on-ubuntu/)
- [樹莓派安裝 Apache2+MySQL+PHP7](http://yhhuang1966.blogspot.com/2019/12/apachemysqlphp7.html)
