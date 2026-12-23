---
title: "在 Tesla 大螢幕上看天氣雷達"
scenario: "長途 • 出發前看"
category: "everyday"
pair: "iPhone → Tesla 瀏覽器"
dek: "出發前先看雨帶在哪。把手機天氣 App 的雷達鏡像到中控大螢幕，一眼看清整條路線上的雨。"
meta:
  - "⏱ 2 分鐘"
  - "出發前設好"
  - "不用 Premium"
cardTitle: "雷達大到能看清。"
cardDek: "出發前看清路線上的雨帶。"
updated: "2026-12-23"
---

前面天色發暗，問題其實很簡單：那片雨在你的路線上，還是在路線旁邊？手機上雷達就郵票大小，放到中控大螢幕上才看得出來。

## 先看車自帶的

Tesla 自己的地圖能疊天氣。車主手冊裡寫了天氣疊加層：能看降水在地圖上怎麼移動，還有往後 3 小時的延時推演，前提是車有 Premium Connectivity。你的車有這個疊加層就直接用，別的都不用。

沒有這個疊加層，或者你更信手機天氣 App 裡的雷達，就鏡像。那個 App 已經登入好了，收藏的地點也在，雷達原樣上大螢幕。

## 把雷達從 iPhone 鏡像過去

1. 在 iPhone 上打開**個人熱點**（「允許其他人加入」），讓 Tesla 連上，並勾選 **「Remain Connected in Drive」**。
2. 在 TMirror 裡打開 **Proxy** 開關，直到顯示 **「Proxy & Hotspot Ready」**（第一次 iOS 會問 VPN 權限）。
3. 在 Tesla 瀏覽器打開 **https://tmirror.top** 並收藏。
4. 點 **Start Mirroring**，再在 iOS 彈窗裡點 **「Start Broadcast」**。
5. 在手機上打開天氣 App，調出雷達，縮放到你的路線——這些都在出發前做完。

帶截圖的完整步驟：[5 步把 iPhone 鏡像到 Tesla](/zh-tw/guides/setup/)。導航本身見 [在 Tesla 大螢幕上用 Waze](/zh-tw/guides/waze-on-tesla/)。

## 誠實限制

- **出發前設好。** 開起來以後把雷達當地圖看：瞄一眼可以，捏合拖動不行。路上天氣變了想仔細看，先靠邊停車。
- **雷達資料走手機。** 載入雷達圖塊用的是手機方案流量。鏡像本身是手機到車的本地連接，不額外耗流量：[熱點流量](/zh-tw/guides/hotspot-data-usage/)。
- **App 顯示的是手機的位置。** 天氣 App 沒定位權限時，可能打開的是收藏城市。出發前確認一下，或者停車時在 App 裡搜目的地。
- **手機得保持喚醒、停在 App 裡。** 鎖屏或切 App，畫面就沒了。長途把手機插上電：[鏡像耗 iPhone 電嗎？](/zh-tw/guides/battery-drain/)。

## FAQ

### 需要 Premium Connectivity 嗎？

不用。鏡像走手機熱點，沒有 Tesla 的 Premium Connectivity 雷達也能看。按車主手冊，需要 Premium Connectivity 的是 Tesla 自帶的天氣疊加層。

### 開車時能一直掛著雷達嗎？

能，出發前設好，像看地圖一樣瞄。開車時別碰手機和 Tesla 瀏覽器。影片是另一回事，僅限停車：[開車時看影片：什麼允許](/zh-tw/guides/video-while-driving/)。

### 雷達看著是舊的，或者一片空白，怎麼回事？

多半是手機訊號。雷達圖塊靠行動數據載入，訊號弱的路段就只能顯示舊圖。停車時在天氣 App 裡重新整理。完全沒訊號時，只能看 App 已經快取的：[鏡像需要網路嗎？](/zh-tw/guides/offline/)。

### 鏡像本身額外耗流量嗎？

不耗。耗流量的是天氣 App 下載雷達；把畫面從手機送到車上不耗。
