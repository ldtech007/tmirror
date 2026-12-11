---
title: "在 Tesla 大屏上视频通话"
scenario: "视频通话 • 停车时"
category: "video"
pair: "iPhone → Tesla 浏览器"
dek: "停车或充电时，把 FaceTime、Zoom 或 Teams 镜像到 Tesla 大屏。摄像头和麦克风用的是 iPhone 的，大屏只是看得更清楚。"
meta:
  - "⏱ 3 分钟"
  - "仅限停车时"
  - "安全第一"
cardTitle: "通话上大屏。"
cardDek: "停好车、镜像 iPhone，充电时把大家看得更大。"
updated: "2026-12-11"
---

在充电站等待时要开会，或想在车里跟家人视频？TMirror 把 iPhone 画面镜像到 Tesla 大屏，FaceTime、Zoom 或 Teams 通话就会放大显示——人脸、共享画面和文档，都比在手机上好读得多。

> 安全第一：视频通话仅限停车或充电时。开车时绝不能视频通话——先停好车，再接听。请遵守当地交通法规。

## 原理

TMirror 镜像的是 iPhone 上的画面，所以通话本身还是在手机上跑：

- **对方看到的是 iPhone 摄像头**、听到的是 iPhone 麦克风。Tesla 车内摄像头不参与。
- **把手机架在摄像头拍得到你的位置**——支架、中控台，或任何稳定朝向你的地方。
- **你在 Tesla 大屏上看**，音频开关打开时，通话声音从车喇叭出来。见[车内的声音](/zh-cn/guides/audio/)。

## 5 步设置

1. 在 iPhone 上打开**个人热点**，并开启**允许其他人加入**。
2. Tesla 连上这个热点，并勾选**行车中保持连接**。
3. 在 TMirror 里打开 **Proxy** 开关，直到显示 **"Proxy & Hotspot Ready"**。
4. 在 Tesla 浏览器打开 **https://tmirror.top**。
5. 点 **Start Mirroring**，在 iOS 弹窗里选 TMirror，再点 **Start Broadcast**。

然后在手机上打开 FaceTime、Zoom、Teams 或你常用的通话 App，照常加入即可。详细步骤见[设置指南](/zh-cn/guides/setup/)。

## 诚实的限制

- **手机要保持唤醒、通话 App 在前台。**锁屏或切换 App，画面就会离开大屏。
- **通话走手机流量**，跟没有 Wi-Fi 时打电话一样。镜像本身是本地直连，不额外耗流量——见[热点流量用量](/zh-cn/guides/hotspot-data-usage/)。
- **轻微延迟是镜像的常态**，回话前稍微等一下就好。聊天没问题，但它不是电视台演播室。
- **共享画面才是亮点。**手机上小得看不清的幻灯片和文档，在 Tesla 大屏上读得清楚。

充电等待正是用这个的好时机——见[充电时看视频](/zh-cn/guides/charging/)。

## 常见问题

### 对方看得到我吗？

看得到——通过 iPhone 摄像头，跟平常手机通话一模一样。加入前先把手机对准自己。

### 能用 Tesla 车内摄像头吗？

不能。TMirror 只镜像 iPhone 画面，碰不到车子的摄像头。摄像头和麦克风都是 iPhone 在工作。

### 开车时能接视频通话吗？

不能。视频通话仅限停车或充电时——先在安全的地方停好，再接听。见[乘客开车时能在 Tesla 大屏上看视频吗？](/zh-cn/guides/video-while-driving/)

### 声音从哪儿出来？

从车喇叭出来，前提是 TMirror 和 Tesla 浏览器里的音频开关都打开。有画面没声音时，按[车内的声音](/zh-cn/guides/audio/)顺序检查。

### 需要额外设备吗？

不需要转接器——只要 iPhone、它的个人热点，和 Tesla 浏览器。

## 相关指南

- [5 步把 iPhone 镜像到 Tesla](/zh-cn/guides/setup/)
- [没声音？检查音频开关](/zh-cn/guides/audio/)
- [充电时看视频](/zh-cn/guides/charging/)
- [把手机镜像到 Tesla 会用流量吗？](/zh-cn/guides/hotspot-data-usage/)
- [乘客开车时能在 Tesla 大屏上看视频吗？](/zh-cn/guides/video-while-driving/)
