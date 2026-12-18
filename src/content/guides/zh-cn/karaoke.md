---
title: "在 Tesla 大屏上唱卡拉 OK"
scenario: "跟唱 • 停车或充电时"
category: "everyday"
pair: "iPhone → Tesla 浏览器"
dek: "Tesla 内置的 Caraoke 能覆盖不少歌。曲库里没有的，就把 iPhone 上的卡拉 OK App 或歌词视频镜像过去。"
meta:
  - "⏱ 2 分钟"
  - "仅限停车"
  - "先试 Caraoke"
cardTitle: "在大屏上跟唱。"
cardDek: "先用 Caraoke，缺的歌再镜像。"
updated: "2026-12-18"
---

充电等待的时间，正适合全车跟唱。先用车里现成的，缺歌了再镜像。

## 先试内置的 Caraoke

不少 Tesla 在媒体播放器里内置了 **Caraoke**：选一首歌，歌词在中控屏滚动，点麦克风图标可以开关原唱。是否可用取决于车型配置和所在地区；如果媒体来源里没有它，你的车可能不支持。能用的时候，完全不需要手机。

## Caraoke 没有你要的歌时

它的曲库是固定的。小众歌、新歌，或者想用带评分、合唱功能的卡拉 OK App，就镜像 iPhone：

1. 打开 iPhone 的**个人热点**（「允许其他人加入」），让 Tesla 连上，并勾选 **「Remain Connected in Drive」**。
2. 在 TMirror 里打开 **Proxy** 开关，直到显示 **「Proxy & Hotspot Ready」**（第一次 iOS 会要求 VPN 权限）。
3. 在 Tesla 浏览器打开 **https://tmirror.top** 并加入书签。
4. 点 **Start Mirroring**，再在 iOS 弹窗点 **「Start Broadcast」**。
5. 在手机上打开卡拉 OK App 或歌词视频——歌词上 Tesla 大屏，声音走车内音箱。

含截图的完整步骤：[5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)。

## 老实说的限制

- **仅限停车或充电时。**镜像的视频和歌词是停下来用的。行驶中绝不要看歌词——Tesla 对 Caraoke 本身也是这么提醒的。
- **麦克风是手机的。**卡拉 OK App 评分或录音时，听的是 iPhone 的麦克风，不是车里的。把手机放在能听清你的位置。
- **轻微延迟正常。**镜像会带一点延迟，跟唱没问题；如果 App 对节奏评分很严，会感觉得到。
- **流量走手机。**串流歌词视频用手机的网络，镜像本身走本地。见[把手机镜像到 Tesla 会用流量吗？](/zh-cn/guides/hotspot-data-usage/)。

## 常见问题

### 我的 Tesla 已经有卡拉 OK 了吗？

很多都有——在媒体来源里找 Caraoke。是否可用因配置和地区而异，先查自己的车，再考虑镜像。

### 我开车时乘客能唱吗？

乘客可以跟着音频唱，但镜像歌词和视频仅限停车，驾驶员行驶中绝不能看歌词。路上听歌见[车里的音乐和播客](/zh-cn/guides/music/)。

### 歌词上屏了但没声音，为什么？

先查 TMirror 里的音频开关：[没声音？检查音频开关](/zh-cn/guides/audio/)。

### 唱很久会不会把手机电耗光？

热点加镜像更耗电，手机插着充电：[镜像到 Tesla 会耗 iPhone 电量吗？](/zh-cn/guides/battery-drain/)。
