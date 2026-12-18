---
title: "在 Tesla 大螢幕上唱卡拉 OK"
scenario: "跟唱 • 停車或充電時"
category: "everyday"
pair: "iPhone → Tesla 瀏覽器"
dek: "Tesla 內建的 Caraoke 能涵蓋不少歌。曲庫裡沒有的，就把 iPhone 上的卡拉 OK App 或歌詞影片鏡像過去。"
meta:
  - "⏱ 2 分鐘"
  - "僅限停車"
  - "先試 Caraoke"
cardTitle: "在大螢幕上跟唱。"
cardDek: "先用 Caraoke，缺的歌再鏡像。"
updated: "2026-12-18"
---

充電等待的時間，正適合全車跟唱。先用車裡現成的，缺歌了再鏡像。

## 先試內建的 Caraoke

不少 Tesla 在媒體播放器裡內建了 **Caraoke**：選一首歌，歌詞在中控螢幕捲動，點麥克風圖示可以開關原唱。是否可用取決於車型配置和所在地區；如果媒體來源裡沒有它，你的車可能不支援。能用的時候，完全不需要手機。

## Caraoke 沒有你要的歌時

它的曲庫是固定的。小眾歌、新歌，或者想用帶評分、合唱功能的卡拉 OK App，就鏡像 iPhone：

1. 打開 iPhone 的**個人熱點**（「允許其他人加入」），讓 Tesla 連上，並勾選 **「Remain Connected in Drive」**。
2. 在 TMirror 裡打開 **Proxy** 開關，直到顯示 **「Proxy & Hotspot Ready」**（第一次 iOS 會要求 VPN 權限）。
3. 在 Tesla 瀏覽器打開 **https://tmirror.top** 並加入書籤。
4. 點 **Start Mirroring**，再在 iOS 彈窗點 **「Start Broadcast」**。
5. 在手機上打開卡拉 OK App 或歌詞影片——歌詞上 Tesla 大螢幕，聲音走車內音響。

含截圖的完整步驟：[5 個步驟把 iPhone 鏡像到 Tesla](/zh-tw/guides/setup/)。

## 老實說的限制

- **僅限停車或充電時。**鏡像的影片和歌詞是停下來用的。行駛中絕不要看歌詞——Tesla 對 Caraoke 本身也是這麼提醒的。
- **麥克風是手機的。**卡拉 OK App 評分或錄音時，聽的是 iPhone 的麥克風，不是車裡的。把手機放在能聽清你的位置。
- **輕微延遲正常。**鏡像會帶一點延遲，跟唱沒問題；如果 App 對節奏評分很嚴，會感覺得到。
- **流量走手機。**串流歌詞影片用手機的網路，鏡像本身走本地。見[把手機鏡像到 Tesla 會用行動數據嗎？](/zh-tw/guides/hotspot-data-usage/)。

## 常見問題

### 我的 Tesla 已經有卡拉 OK 了嗎？

很多都有——在媒體來源裡找 Caraoke。是否可用因配置和地區而異，先查自己的車，再考慮鏡像。

### 我開車時乘客能唱嗎？

乘客可以跟著音訊唱，但鏡像歌詞和影片僅限停車，駕駛員行駛中絕不能看歌詞。路上聽歌見[車上的音樂與 Podcast](/zh-tw/guides/music/)。

### 歌詞上螢幕了但沒聲音，為什麼？

先查 TMirror 裡的聲音切換開關：[沒有聲音？檢查聲音切換開關](/zh-tw/guides/audio/)。

### 唱很久會不會把手機電耗光？

熱點加鏡像更耗電，手機插著充電：[鏡像到 Tesla 會耗 iPhone 電量嗎？](/zh-tw/guides/battery-drain/)。
