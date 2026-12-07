---
title: "在 Tesla 大屏上用 Waze"
scenario: "Waze • 开车时"
category: "everyday"
pair: "iPhone → Tesla 浏览器"
dek: "Tesla 没有 Waze App，也没有 CarPlay。改从手机镜像 Waze 吧——导航是开车时唯一能用的用途。"
meta:
  - "⏱ 3 分钟"
  - "开车可用"
cardTitle: "大屏上的 Waze。"
cardDek: "车上没有 Waze App？从手机镜像，开车时也能用。"
updated: "2026-12-07"
---

Waze 不能在 Tesla 上运行。车里没有 Waze App，Tesla 也没有 CarPlay 或 Android Auto。剩下三个选择：车载导航、手机支架，或者用 TMirror 把手机镜像到 Tesla 浏览器。这篇指南讲第三种——而且它开车时能用，因为导航是唯一开车时能用的用途。

> Tesla 说过想让手机画面更容易投到车机屏幕上，但没有时间表。镜像今天就能用，不用等。

## 5 步设置好

1. **出发前先在 Waze 里设好目的地。** 车子开动之前，一切都要就绪。
2. 在 iPhone 上打开**个人热点**，把 Tesla 连上去，并勾选**「在驾驶中保持连接」**，开车时 Wi-Fi 才不会断。
3. 在 TMirror 里打开 **Proxy** 开关，直到显示 **"Proxy & Hotspot Ready"**（第一次 iOS 会要求 VPN 权限）。
4. 在 Tesla 浏览器里打开 **https://tmirror.top**，并加入书签。
5. 点 **Start Mirroring**，再在 iOS 弹窗里点**「开始直播」**。Waze 就会出现在 Tesla 屏幕上。

完整步骤与截图：[5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)。

## 你能得到什么

实时路况、重新规划路线、Waze 的警察与危险提醒——全部显示在大屏上，因为 App 就是在你的手机上跑。语音导航可以通过车内喇叭播放，详见[车内声音](/zh-cn/guides/audio/)。

## 诚实的限制

- **开车时不要碰手机或 Tesla 浏览器。** 出发前设好目的地，之后就别碰了，并遵守当地交通法规。
- **真正导航的是你的手机。** 手机锁定、热点断线、或切到别的 App，导航指示也会跟着离开屏幕。让手机保持唤醒、停在 Waze 上。
- **镜像不会多用流量。** Waze 本身照常用流量：实时路况与在线地图会用一点，下载好的离线地图不用。详情：[镜像到 Tesla 会用流量吗？](/zh-cn/guides/hotspot-data-usage/)

## 常见问题

### Google 地图或 Apple 地图也可以这样用吗？

可以，步骤完全一样。在手机上打开你喜欢的导航 App 再镜像就好。另见[在大屏上看地图](/zh-cn/guides/maps/)。

### 用 Waze 需要 CarPlay 转接器吗？

不用。镜像不需要额外硬件，手机加 Tesla 浏览器就够了。硬件转接器是到同一块屏幕的另一条路，差异见 [CarPlay、镜像、转接器比较](/zh-cn/guides/carplay-vs-mirror-vs-adapter/)。

### 停车时也能在屏幕上用 Waze 吗？

可以。导航停车、开车都能用。「只能停车用」的规定针对视频与串流，不针对地图。

### 开车时 Waze 提醒还会跳出来吗？

会，只要 Waze 一直开在手机上。提醒内容就是手机上显示的原样。

## 相关指南

- [5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)
- [在大屏上看地图](/zh-cn/guides/maps/)
- [CarPlay、镜像、转接器比较](/zh-cn/guides/carplay-vs-mirror-vs-adapter/)
- [镜像到 Tesla 会用流量吗？](/zh-cn/guides/hotspot-data-usage/)
