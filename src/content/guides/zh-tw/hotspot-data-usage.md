---
title: "把手機鏡像到 Tesla 會用行動數據嗎？"
scenario: "熱點 • 流量"
category: "help"
pair: "iPhone → Tesla browser"
dek: "短答：鏡像本身不用。它只在手機和車之間本地傳輸。會用流量的是手機上的 App，還有車本身。"
meta:
  - "⏱ 3 分鐘閱讀"
  - "本地連接"
cardTitle: "鏡像不用流量。"
cardDek: "手機到車的傳輸保持本地。App 那邊是另一回事。"
updated: "2026-12-05"
---

短答：**不會**。用 TMirror 鏡像時，畫面透過 Personal Hotspot 直接從 iPhone 傳到 Tesla。不上傳雲端伺服器，鏡像本身也不占用你的行動數據。但故事還沒完——鏡像時還有兩樣東西會用流量。

## 真正會用流量的是什麼

**手機上的 App。** 手機上播什麼，大螢幕上就顯示什麼。如果你在手機上串流影片或音樂，那個 App 用的行動數據跟沒鏡像時一模一樣。播已經下載好的內容，就一點都不用。

**車本身。** 對 Tesla 來說，你手機的熱點就是一個 Wi-Fi。連著的時候，車可以用它跑自己的路況和地圖數據，也可以像連其他 Wi-Fi 一樣下載軟體更新。吃到飽方案你根本不會注意到；流量有限的方案，要留意的就是這一點。

## 連接是怎麼運作的

1. 在 iPhone 上打開 **Personal Hotspot**，並開啟 **"Allow Others to Join"**。
2. 把 Tesla 的 Wi-Fi 連上這個熱點；想開車時用導航，就勾選 **"Remain Connected in Drive"**。
3. 在 TMirror 裡打開 **Proxy** 開關——顯示 **"Proxy & Hotspot Ready"** 就對了（第一次 iOS 會要求 VPN 權限）。
4. 在 Tesla 瀏覽器裡打開 **https://tmirror.top**。
5. 點 **Start Mirroring**，再在 iOS 彈窗裡點 **"Start Broadcast"**。

之後所有傳輸都只在這條本地連線上：手機負責運算，車只負責顯示。

完整步驟和截圖：[5 個步驟把 iPhone 鏡像到 Tesla](/zh-tw/guides/setup/)。

> 小知識：**本地就是本地。** 你的畫面不會被送到任何伺服器，也不會被存下來。導航鏡像開車時可以用；影片和串流只能停車或充電時看，受 DRM 保護的服務可能會在瀏覽器裡擋下播放。

## FAQ

### TMirror 會把我的畫面上傳到雲端嗎？

不會。連接是透過你自己的熱點，從手機直達車，中間沒有雲端伺服器，也不會錄影。

### Tesla 會透過我手機的熱點下載很大的更新嗎？

有可能。Tesla 把手機熱點當作一般 Wi-Fi，軟體更新也偏好走 Wi-Fi。如果你的方案流量有限，長時間使用前先看一眼車上的軟體畫面，或者鏡像結束後把熱點關掉。

### 鏡像導航會多用流量嗎？

鏡像本身不會多用。你的導航 App 用多少流量跟平常一樣：即時路況和線上地圖會用一點，下載好的離線地圖不用。

## 相關指南

- [5 個步驟把 iPhone 鏡像到 Tesla](/zh-tw/guides/setup/)
- [在大螢幕上看地圖](/zh-tw/guides/maps/)
- [充電時在 Tesla 上看 YouTube](/zh-tw/guides/streaming/)
