---
title: "Jetson Nano安裝Pytorch GPU版本"
date: 2023-12-05 13:25:00 +0800
tags: ["AI自動化"]
description: "參考Nvidia官方文件https://forums.developer.nvidia.com/t/pytorch-for-jetson/72048："
notion_id: 3e17d1ecd98d499088c93efddf68f0d5
---

## 安裝前條件：

- Python使用 3.6 版因為 JetPack 自帶的 python 是 3.6 ，所以官方 build 的只適合3.6，如果自己安裝新版的 python 就不能使用。

## 安裝Pytorch

參考Nvidia官方文件[https://forums.developer.nvidia.com/t/pytorch-for-jetson/72048](https://forums.developer.nvidia.com/t/pytorch-for-jetson/72048)：

```bash
wget https://nvidia.box.com/shared/static/p57jwntv436lfrd78inwl7iml6p13fzh.whl -O torch-1.8.0-cp36-cp36m-linux_aarch64.whl
sudo apt-get install python3-pip libopenblas-base libopenmpi-dev 
pip3 install Cython
pip3 install numpy torch-1.8.0-cp36-cp36m-linux_aarch64.whl
```

此外torchvision也需要安裝：

```bash
sudo apt-get install libjpeg-dev zlib1g-dev libpython3-dev libavcodec-dev libavformat-dev libswscale-dev
git clone --branch v0.9.0 https://github.com/pytorch/vision torchvision
cd torchvision
export BUILD_VERSION=0.9.0
python3 setup.py install --user
```

如果跑 pytorch 可能會出現錯誤，給定 LD_PRELOAD 即可解

ImportError: /usr/lib/aarch64-linux-gnu/libgomp.so.1: cannot allocate memory in static TLS block

```bash
# 一樣把這行加到 .bashrc
export LD_PRELOAD=/usr/lib/aarch64-linux-gnu/libgomp.so.1
```

驗證Pytorch是否成功安裝GPU：

```python
import torch

# True 代表成功
torch.cuda.is_available()

# 以下只是取得 GPU 資訊
torch.cuda.current_device()
torch.cuda.device(0)
torch.cuda.device_count()
torch.cuda.get_device_name(0)
```

## 參考資料

[如何在 Jetson Nano 上安裝 TensorFlow 以及 PyTorch？](https://koding.work/install-tensorflow-pytorch-at-jetson-nano/)
