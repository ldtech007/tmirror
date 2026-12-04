---
title: "充电时在 Tesla 上看 YouTube"
scenario: "流媒体 • 停车时"
category: "video"
pair: "iPhone → Tesla browser"
dek: "停车或充电时，把流媒体 App 投到 Tesla 大屏上——先说清楚：有些服务会阻止播放，先用不受 DRM 保护的视频测试。"
meta:
  - "⏱ 3 分钟"
  - "仅限停车时"
  - "DRM 说明"
cardTitle: "流媒体，实话实说。"
cardDek: "有些服务会阻止播放。先用不受 DRM 保护的视频测试。"
updated: "2026-12-02"
---

可以——停车或充电时。先用 TMirror 把 iPhone 投到 Tesla 大屏上，再在手机上播放 YouTube 或其他视频 App。Netflix 等部分服务可能因 DRM 阻止播放，请先用不受 DRM 保护的视频测试。

TMirror 能把流媒体 App 显示在 Tesla 大屏上，但不能保证每个服务都能播。流媒体 App 会保护内容（DRM），而 Tesla 大屏本质上是个浏览器，可能会被拒绝播放。坐下来之前，先看下面这段。

> 小提示：**先做 DRM 检测。**有些流媒体服务通过浏览器投屏根本播不了受保护的视频。这是服务和浏览器的问题，不是 TMirror 的 bug。电影之夜开始前，先用一个**不受 DRM 保护**的视频测试——如果那个能播，说明连接没问题，限制在服务那边。

### 步骤 1：连上热点

在 iPhone 上打开 **Personal Hotspot**，把 Tesla 连上这个热点。

### 步骤 2：打开 Proxy，打开 tmirror.top

在 TMirror 里打开 **Proxy** 开关，等它显示 **“Proxy & Hotspot Ready”**。在 Tesla 车载浏览器里打开 **https://tmirror.top**，加入收藏。

### 步骤 3：点 Start Mirroring 并确认

点 **Start Mirroring**，再在 iOS 弹窗里点 **“Start Broadcast”**。手机画面就出现在车机大屏上了。

### 步骤 4：在手机上播点东西

在手机上的流媒体 App 里开始播放。如果手机上能播、Tesla 大屏上黑屏，就是这个服务在阻止浏览器播放。

## 常见问题

### Netflix 能通过 TMirror 看吗？

不保证。Netflix 和一些其他服务用的 DRM 可能会阻止在 Tesla 浏览器里播放。可以试试——但别抱着“某个服务一定能播”的期待来用 TMirror。

### 手机上能播，Tesla 大屏上播不了，是 TMirror 坏了吗？

多半不是。先试一个不受 DRM 保护的视频：如果那个能正常投屏，说明连接没问题，是那个 App 的 DRM 在阻止播放。
