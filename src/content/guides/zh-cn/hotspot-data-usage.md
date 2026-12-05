---
title: "把手机镜像到 Tesla 会用流量吗？"
scenario: "热点 • 流量"
category: "help"
pair: "iPhone → Tesla browser"
dek: "短答：镜像本身不用。它只在手机和车之间本地传输。会用流量的是手机上的 App，还有车本身。"
meta:
  - "⏱ 3 分钟"
  - "本地连接"
cardTitle: "镜像不用流量。"
cardDek: "手机到车的传输保持本地。App 那边是另一回事。"
updated: "2026-12-05"
---

短答：**不会**。用 TMirror 镜像时，画面通过 Personal Hotspot 直接从 iPhone 传到 Tesla。不上传云端服务器，镜像本身也不占用你的移动数据。但故事还没完——镜像时还有两样东西会用流量。

## 真正会用流量的是什么

**手机上的 App。** 手机上播什么，大屏上就显示什么。如果你在手机上播流媒体视频或音乐，那个 App 用的流量跟没镜像时一模一样。播已经下载好的内容，就一点都不用。

**车本身。** 对 Tesla 来说，你手机的热点就是一个 Wi-Fi。连着的时候，车可以用它跑自己的路况和地图数据，也可以像连其他 Wi-Fi 一样下载软件更新。不限量套餐你根本不会注意到；流量有限的套餐，要留意的就是这一点。

## 连接是怎么运作的

1. 在 iPhone 上打开 **Personal Hotspot**，并开启 **"Allow Others to Join"**。
2. 把 Tesla 的 Wi-Fi 连上这个热点；想开车时用导航，就勾选 **"Remain Connected in Drive"**。
3. 在 TMirror 里打开 **Proxy** 开关——显示 **"Proxy & Hotspot Ready"** 就对了（第一次 iOS 会要求 VPN 权限）。
4. 在 Tesla 浏览器里打开 **https://tmirror.top**。
5. 点 **Start Mirroring**，再在 iOS 弹窗里点 **"Start Broadcast"**。

之后所有传输都只在这条本地连接上：手机负责运算，车只负责显示。

完整步骤和截图：[5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)。

> 小知识：**本地就是本地。** 你的画面不会被送到任何服务器，也不会被存下来。导航镜像开车时可以用；视频和流媒体只能停车或充电时看，受 DRM 保护的服务可能会在浏览器里挡下播放。

## FAQ

### TMirror 会把我的画面上传到云端吗？

不会。连接是通过你自己的热点，从手机直达车，中间没有云端服务器，也不会录屏。

### Tesla 会通过我手机的热点下载很大的更新吗？

有可能。Tesla 把手机热点当作普通 Wi-Fi，软件更新也偏好走 Wi-Fi。如果你的套餐流量有限，长时间使用前先看一眼车上的软件画面，或者镜像结束后把热点关掉。

### 镜像导航会多用流量吗？

镜像本身不会多用。你的导航 App 用多少流量跟平时一样：实时路况和在线地图会用一点，下载好的离线地图不用。

## 相关指南

- [5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)
- [在大屏上看地图](/zh-cn/guides/maps/)
- [充电时在 Tesla 上看 YouTube](/zh-cn/guides/streaming/)
