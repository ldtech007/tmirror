---
title: "充電時在 Tesla 上看 YouTube"
scenario: "串流 • 停車時"
category: "video"
pair: "iPhone → Tesla browser"
dek: "停車或充電時，把串流 App 鏡像到 Tesla 顯示器——但先說清楚：有些服務會擋播放，請先用沒有 DRM 保護的影片測試。"
meta:
  - "⏱ 3 分鐘閱讀"
  - "僅限停車時"
  - "DRM 提醒"
cardTitle: "串流，老實說。"
cardDek: "有些服務會擋播放。請先用沒有 DRM 保護的影片測試。"
updated: "2026-12-02"
---

可以——停車或充電時。先用 TMirror 把 iPhone 鏡像到 Tesla 顯示器，再在手機上播放 YouTube 或其他影片 App。Netflix 等部分服務可能因 DRM 擋下播放，請先用沒有 DRM 保護的影片測試。

TMirror 可以把串流 App 顯示在 Tesla 顯示器上，但不能保證每個服務都能播放。串流 App 會保護自己的內容（DRM），而 Tesla 顯示器本質上是瀏覽器，可能會被拒絕播放。坐下來看之前，請先讀下面這段話。

> 小提醒：**DRM 老實說。**有些串流服務完全不會透過瀏覽器鏡像播放受保護的影片。這是服務與瀏覽器的限制，不是 TMirror 的問題。電影之夜開始前，請先試一部**沒有 DRM 保護**的影片——如果播得出來，連線就是正常的，問題在服務本身。

### 步驟 1：接上 Personal Hotspot

在 iPhone 上開啟 **Personal Hotspot**，讓 Tesla 連上它。

### 步驟 2：開啟 Proxy，開啟 tmirror.top

在 TMirror 中開啟 **Proxy** 開關，等它顯示 **「Proxy & Hotspot Ready」**。在 Tesla 內建瀏覽器中開啟 **https://tmirror.top**，加入書籤。

### 步驟 3：點 Start Mirroring 並確認

點一下 **Start Mirroring**，再在 iOS 彈出視窗中點 **「Start Broadcast」**。手機畫面就會出現在車內顯示器上。

### 步驟 4：在手機上播放內容

在手機上的串流 App 裡開始播放。如果手機上播得出來，Tesla 顯示器上卻一直黑畫面，就是該服務擋下了瀏覽器播放。

## 常見問題

### Netflix 能透過 TMirror 播放嗎？

不保證。Netflix 和其他一些服務使用的 DRM 可能會擋下 Tesla 瀏覽器中的播放。可以試試看——但不要期待某一個特定服務一定能用。

### 影片在手機上播得出來，Tesla 顯示器上卻沒有。是 TMirror 壞了嗎？

大概不是。請先檢查一部沒有 DRM 保護的影片：如果那部鏡像正常，連線就是正常的，是該 App 的 DRM 擋下了串流。
