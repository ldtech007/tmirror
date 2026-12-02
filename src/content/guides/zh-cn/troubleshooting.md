---
title: "地址打不开 / 连不上"
scenario: "排障 • 帮助"
category: "help"
pair: "iPhone → Tesla browser"
dek: "地址加载不出来或画面一直不出现，原因几乎总在热点、Proxy 开关，或者输入的地址上。按这个顺序检查。"
meta:
  - "⏱ 3 分钟"
  - "排障"
cardTitle: "连不上？"
cardDek: "热点开了吗？Proxy 开了吗？地址输对了吗？按顺序查。"
updated: "2026-12-02"
---

页面空白或画面一直不出现，几乎从来不是 App 本身的问题——是热点、Proxy 开关，或者地址。按顺序检查，修好就停。

### 步骤 1：热点开了吗——Tesla 连上了吗？

检查 **Personal Hotspot** 开了没有，Tesla 是不是连上了同一个热点，再确认 TMirror 里的 **Proxy** 开关已打开——应该会显示 **“Proxy & Hotspot Ready”**。如果 Tesla 连的是别的 Wi-Fi，地址打不开。

### 步骤 2：地址输得一字不差吗？

打开 Tesla 浏览器，把 **https://tmirror.top** 一字不差地输进去，或者直接打开收藏——这个地址永远不变。一个错别字是最常见的原因。

### 步骤 3：重新投屏

在 TMirror 里停掉，再点一次 **Start Mirroring**，然后在 iOS 弹窗里点 **“Start Broadcast”**，再在 Tesla 浏览器里重新加载 https://tmirror.top。也可以把热点关掉重开试试。

### 步骤 4：一挂 D 挡就断线？

在 Tesla Wi-Fi 设置里，针对你的 iPhone 热点勾选 **“Remain Connected in Drive”**。没有它，Tesla 一挂 D 挡就会断开热点。

> 小提示：测试的时候让手机保持亮屏，放在车附近。手机一锁屏，或者带着热点走远了，画面就断了。

## 常见问题

### 地址加载出来了，但屏幕是黑的，是连上了吗？

多半是连上了——页面加载出来但黑屏，通常是内容受保护（DRM），或者是手机上的 App 本身显示的是黑帧。换个不受 DRM 保护的视频测试连接。

### 昨天还好好的，今天就不行了，是什么变了？

通常是热点密码、手机系统更新，或者 Tesla 连上了别的网络。先按步骤 1 重新检查。
