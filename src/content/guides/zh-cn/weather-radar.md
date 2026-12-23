---
title: "在 Tesla 大屏上看天气雷达"
scenario: "长途 • 出发前看"
category: "everyday"
pair: "iPhone → Tesla 浏览器"
dek: "出发前先看雨带在哪。把手机天气 App 的雷达镜像到中控大屏，一眼看清整条路线上的雨。"
meta:
  - "⏱ 2 分钟"
  - "出发前设好"
  - "不用 Premium"
cardTitle: "雷达大到能看清。"
cardDek: "出发前看清路线上的雨带。"
updated: "2026-12-23"
---

前面天色发暗，问题其实很简单：那片雨在你的路线上，还是在路线旁边？手机上雷达就邮票大小，放到中控大屏上才看得出来。

## 先看车自带的

Tesla 自己的地图能叠天气。车主手册里写了天气叠加层：能看降水在地图上怎么移动，还有往后 3 小时的延时推演，前提是车有 Premium Connectivity。你的车有这个叠加层就直接用，别的都不用。

没有这个叠加层，或者你更信手机天气 App 里的雷达，就镜像。那个 App 已经登录好了，收藏的地点也在，雷达原样上大屏。

## 把雷达从 iPhone 镜像过去

1. 在 iPhone 上打开**个人热点**（「允许其他人加入」），让 Tesla 连上，并勾选 **「Remain Connected in Drive」**。
2. 在 TMirror 里打开 **Proxy** 开关，直到显示 **「Proxy & Hotspot Ready」**（第一次 iOS 会问 VPN 权限）。
3. 在 Tesla 浏览器打开 **https://tmirror.top** 并收藏。
4. 点 **Start Mirroring**，再在 iOS 弹窗里点 **「Start Broadcast」**。
5. 在手机上打开天气 App，调出雷达，缩放到你的路线——这些都在出发前做完。

带截图的完整步骤：[5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)。导航本身见 [在 Tesla 大屏上用 Waze](/zh-cn/guides/waze-on-tesla/)。

## 诚实限制

- **出发前设好。** 开起来以后把雷达当地图看：瞄一眼可以，捏合拖动不行。路上天气变了想仔细看，先靠边停车。
- **雷达数据走手机。** 加载雷达图块用的是手机套餐流量。镜像本身是手机到车的本地连接，不额外耗流量：[热点流量](/zh-cn/guides/hotspot-data-usage/)。
- **App 显示的是手机的位置。** 天气 App 没定位权限时，可能打开的是收藏城市。出发前确认一下，或者停车时在 App 里搜目的地。
- **手机得保持唤醒、停在 App 里。** 锁屏或切 App，画面就没了。长途把手机插上电：[镜像耗 iPhone 电吗？](/zh-cn/guides/battery-drain/)。

## FAQ

### 需要 Premium Connectivity 吗？

不用。镜像走手机热点，没有 Tesla 的 Premium Connectivity 雷达也能看。按车主手册，需要 Premium Connectivity 的是 Tesla 自带的天气叠加层。

### 开车时能一直挂着雷达吗？

能，出发前设好，像看地图一样瞄。开车时别碰手机和 Tesla 浏览器。视频是另一回事，仅限停车：[开车时看视频：什么允许](/zh-cn/guides/video-while-driving/)。

### 雷达看着是旧的，或者一片空白，怎么回事？

多半是手机信号。雷达图块靠移动数据加载，信号弱的路段就只能显示旧图。停车时在天气 App 里刷新。完全没信号时，只能看 App 已经缓存的：[镜像需要网络吗？](/zh-cn/guides/offline/)。

### 镜像本身额外耗流量吗？

不耗。耗流量的是天气 App 下载雷达；把画面从手机送到车上不耗。
