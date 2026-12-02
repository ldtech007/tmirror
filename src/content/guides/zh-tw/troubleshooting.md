---
title: "網址打不開／連不上"
scenario: "排除問題 • 協助"
category: "help"
pair: "iPhone → Tesla browser"
dek: "如果網址載入不了，或畫面一直不出現，原因幾乎都是 Personal Hotspot、Proxy 開關，或輸入的網址。請依這個順序檢查。"
meta:
  - "⏱ 3 分鐘閱讀"
  - "排除問題"
cardTitle: "連不上？"
cardDek: "Personal Hotspot 開了嗎？Proxy 開了嗎？網址一字不差嗎？依序檢查。"
updated: "2026-12-02"
---

空白頁面或一直不出現的畫面，幾乎從來不是 App 本身的問題——而是 Personal Hotspot、Proxy 開關，或網址。請依序檢查，修好就停下來。

### 步驟 1：Personal Hotspot 開了嗎——Tesla 連上了嗎？

檢查 **Personal Hotspot** 是否開啟，以及 Tesla 是否連上了同一個 Personal Hotspot，並確認 TMirror 裡的 **Proxy** 開關已開啟——應該會顯示 **「Proxy & Hotspot Ready」**。如果 Tesla 連上了別的 Wi-Fi 網路，網址就打不開。

### 步驟 2：網址一字不差嗎？

開啟 Tesla 瀏覽器，一字不差地輸入 **https://tmirror.top**，或直接開啟書籤——這個網址永遠不變。打錯一個字是最常見的原因。

### 步驟 3：重新開始鏡像

在 TMirror 中停止，再點一次 **Start Mirroring**，然後在 iOS 彈出視窗中點 **「Start Broadcast」**，再到 Tesla 瀏覽器中重新載入 https://tmirror.top。也可以試著把 Personal Hotspot 關掉重開。

### 步驟 4：一排入 D 檔就斷線？

在 Tesla Wi-Fi 設定中，針對你的 iPhone Personal Hotspot 勾選 **「Remain Connected in Drive」**。沒有它，Tesla 一排入 D 檔就會斷開 Personal Hotspot。

> 小提醒：測試時請讓手機保持喚醒狀態，放在車子附近。如果手機鎖定，或帶著 Personal Hotspot 離開車子，畫面就會斷掉。

## 常見問題

### 網址載入了，但螢幕是黑的。算連上了嗎？

大概算連上了——頁面已載入但螢幕全黑，通常表示內容受保護（DRM），或手機上的 App 正在顯示黑色畫面。請試一部沒有 DRM 保護的影片來測試連線。

### 昨天還能用，今天不行了。發生了什麼變化？

通常是 Personal Hotspot 密碼、手機更新，或 Tesla 連上了別的網路。請先回到步驟 1 重新檢查。
