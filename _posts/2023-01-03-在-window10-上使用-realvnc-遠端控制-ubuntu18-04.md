---
title: "在 Window10 上使用 RealVNC 遠端控制 Ubuntu18.04"
date: 2023-01-03 14:41:00 +0800
tags: ["Linux/系統管理"]
description: "本文主要說明如何在Ubuntu18.04架設realVNC伺服器，並在Window10使用VNC Viewer來遠端操控。"
notion_id: cbfdf9c65eaf417c848d7c813239d8ea
---

## 🔸前言

本文主要說明如何在`Ubuntu18.04`架設`realVNC`伺服器，並在`Window10`使用`VNC Viewer`來遠端操控。

**VNC**（Virtual Network Computing），為一種使用RFB協定的螢幕畫面分享及遠端操作軟體。此軟體藉由網路，可傳送鍵盤與滑鼠的動作及即時的螢幕畫面。 VNC與作業系統無關，因此可跨平台使用，例如可用Windows連線到某Linux的電腦，反之亦同。[`參考維基百科：VNC`](https://zh.wikipedia.org/wiki/VNC)

RealVNC 是一家為企業市場銷售 VNC 許可證的商業公司。該公司提供了免費與付費的方案，免費版只允許5個裝置登錄在自己的帳號。剛開始使用者必須在RealVNC網站建立一組ID帳號，才可以進行使用，RealVNC不僅支援多個平台，且客戶端與服務端需要連線時，只要有創建的RealVNC ID，不需要擔心IP地址與端口的問題。另外，RealVNC系統是考慮安全性的情況所建立，採用隱形加密，使用者無需自己設定。[`RealVNC`](https://www.zealfortechnology.com/2018/08/install-and-configure-realvnc-in-linux.html)

## 🔸安裝RealVNC

以下將介紹RealVNC的安裝步驟：

- 首先前往RealVNC的[`下載頁面`](https://www.realvnc.com/en/connect/download/combined/)選擇`Linux`平台，下拉選單選擇`Generic script x64`，按下`Download`。
    
    ![](/ethanblog.github.io/images/posts/cbfdf9c6/01.png)
    
- 下載完成後，會在下載的目錄找到`VNC-Connect-Installer-1.2.0-Linux-x64.tar.gz`輸入以下指令進行解壓縮：

```bash
tar xvf VNC-Connect-Installer-1.2.0-Linux-x64.tar.gz
```

- 完成壓縮後，資料夾會出現`VNC-Connect-Installer-1.2.0-Linux-x64`的執行檔，輸入：

```bash
./VNC-Connect-Installer-1.2.0-Linux-x64
```

- 安裝過程中，系統會跳出兩個選項，如果是客戶端請選擇`install VNC Viewer`，如果是架設伺服器則選擇`install VNC Server`，這裡選擇第二個：
    
    ![選取](/ethanblog.github.io/images/posts/cbfdf9c6/02.png)
    
- 安裝完成後，需要登入驗證才可以使用，輸入指令`vnclicensewiz`進入設定頁面，可以選擇使用許可證或登入帳號密碼：

![](/ethanblog.github.io/images/posts/cbfdf9c6/03.png)

為了讓系統開機時，能夠自動啟動，輸入以下指令：

```bash
sudo systemctl enable vncserver-x11-serviced.service
```

輸入命令，開啟服務：

```bash
sudo systemctl start vncserver-x11-serviced.service
```

其他指令與模式，請參閱[`相關說明`](https://help.realvnc.com/hc/en-us/articles/360002253218#operating-vnc-server-at-the-command-line-0-6)。

## 🔸在Window10使用VNC Viewer遠端登入

完成VNC Server的設定之後，前往[`下載頁面`](https://www.realvnc.com/en/connect/download/viewer/windows/)選擇`Windows`平台，下拉選單選擇`EXE x86/x64`，下載`VNC Viewer`。

![](/ethanblog.github.io/images/posts/cbfdf9c6/04.png)

完成安裝後，打開應用程式，進入GUI介面，登入完帳號密碼後，介面會顯示已經登入的裝置，這裡選擇Ubuntu18進行遠端操控。

![](/ethanblog.github.io/images/posts/cbfdf9c6/05.png)

選擇要登入的裝置後，需要輸入先前設定好的密碼，登入後會進入另外一個畫面，從畫面中可以看到，已經成功顯示Ubuntu系統。

![](/ethanblog.github.io/images/posts/cbfdf9c6/06.png)

![](/ethanblog.github.io/images/posts/cbfdf9c6/07.png)

## 🔸遠端操控問題

我們在遠端操控時，常遇到一個問題，當伺服器端有連接顯示器時，VNC可以正常的連線，且螢幕是正常顯示的，但把螢幕顯示器拔掉後，VNC仍然可以正常連線，但是螢幕卻呈現黑屏的狀況。

## 🔸問題分析

VNC可以正常連線時，代表主機是正常運作的，而當顯示器被拔除時，顯卡沒有任何的輸出，也就不會有桌面，因此螢幕才會呈現黑屏。解決方法就是建立一個虛擬的顯示器，讓桌面能夠正常顯示。以下將說明虛擬顯示器的建立方法。

## 🔸設定虛擬桌面

假設今天無法登入VNC畫面，可以先使用SSH登入，可參考[`SSH安裝`](https://www.notion.so/Window10-SSH-Ubuntu18-04-7ba53fd0655b47a7b7e77f7d750c26d5)，進入終端機操作。

首先需要安裝虛擬顯示器的相關套件，輸入以下指令：

```bash
sudo apt-get install  xserver-xorg-core-hwe-18.04
sudo apt-get install  xserver-xorg-video-dummy-hwe-18.04  --fix-missing
```

編輯虛擬顯示器的文件，輸入：

```bash
sudo nano /usr/share/X11/xorg.conf.d/xorg.conf
```

貼上以下代碼：

```bash
Section "Monitor"
  Identifier "Monitor0"
  HorizSync 28.0-80.0
  VertRefresh 48.0-75.0
  # https://arachnoid.com/modelines/
  # 1920x1080 @ 60.00 Hz (GTF) hsync: 67.08 kHz; pclk: 172.80 MHz
  Modeline "1920x1080_60.00" 172.80 1920 2040 2248 2576 1080 1081 1084 1118 -HSync +Vsync
EndSection
Section "Device"
  Identifier "Card0"
  Driver "dummy"
  VideoRam 256000
EndSection
Section "Screen"
  DefaultDepth 24
  Identifier "Screen0"
  Device "Card0"
  Monitor "Monitor0"
  SubSection "Display"
    Depth 24
    Modes "1920x1080_60.00"
  EndSubSection
EndSection
```

`Ctrl + x`退出保存後，螢幕分辨率為1920x1080，接著輸入`sudo reboot`重新開機。開機後，就會看到螢幕已經成功顯示。

![](/ethanblog.github.io/images/posts/cbfdf9c6/08.png)

## 🔸補充說明

開啟虛擬顯示器之後再連上實際顯示器會發現進不去了，閃一下就黑屏。這個問題解決方案很簡單，因為是虛擬顯示器引起的，直接註釋虛擬顯示器的文件並關閉虛擬顯示器就好。

```bash
sudo nano /usr/share/X11/xorg.conf.d/xorg.conf
```

把文件裡面的內容全部註釋，當需要遠端控制的時候再取消註釋即可。

此外，如果需要刪除VNC相關套件，可以輸入：

```bash
sudo apt-get purge realvnc-vnc-server realvnc-vnc-viewer
```

## 🔸延伸閱讀：

[在 Window 10 上使用 SSH 遠端控制 Ubuntu 18.04](/ethanblog.github.io/2023/01/03/在-window-10-上使用-ssh-遠端控制-ubuntu-18-04/)

[在 Linux 系統安裝 Node-RED](/ethanblog.github.io/2023/01/03/在-linux-系統安裝-node-red/)
