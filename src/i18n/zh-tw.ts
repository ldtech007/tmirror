// TMirror 內容站繁體中文（zh-TW）字串。
//
// 由 src/i18n/en.ts 翻譯而來，只翻譯 VALUES——鍵、結構、匯出形式與英文版完全一致。
//
// 保持原樣、不翻譯：TMirror、Tesla、Start Mirroring、Personal Hotspot、
// App Store、iOS 16.0+、Free、tmirror.ldtiger.com，以及 <strong> / <br/> 標籤和
// guideCountTemplate 裡的 {shown} / {total} 佔位符。
//
// 用法區分（2026-12-02 使用者更正）：
// - 影片、電影、串流、網頁瀏覽：僅限停車或充電時。
// - 導航、地圖鏡像：開車時也可以使用。
// - 一律遵守當地交通法規，開車時不要碰手機或 Tesla 瀏覽器。

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "把 iPhone 或 iPad 的畫面鏡像到 Tesla 內建瀏覽器——充電時看影片，開車時用導航。不用傳輸器，不用額外硬體，免費下載。",
  // Header nav + footer.
  navLogoAlt: "TMirror App 圖示",
  navGuides: "指南",
  navHow: "使用方式",
  navPricing: "價格",
  navGetApp: "下載 App",
  footerTagline: "TMirror - Tesla Screen Mirror • 把 iPhone 鏡像到 Tesla • tmirror.ldtiger.com",
  footerDownload: "在 App Store 下載",
  footerPrivacy: "隱私權政策",
  footerTerms: "服務條款",
  footerMoreApps: "其他 App",
  footerAppSublive: "SubLive — 任何影片的即時字幕",
  footerAppSnapid: "SnapID — 護照與證件照",
  footerAppShrinkkit: "ShrinkKit — 在 iPhone 上壓縮影片",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — 把 iPhone 投到瀏覽器",
  footerAppFinderx: "FinderX — Mac Finder 右鍵新增檔案",
  footerAppStudFinder: "Stud Finder — 找牆內的立柱與金屬",
  footerAppTools: "字幕工具 — SRT/VTT/ASS 字幕轉換與合併",
  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "在 App Store 下載 TMirror",
  ctaDownloadSmall: "在",
  ctaDownloadStrong: "App Store 下載",
  // Hero.
  heroIconAlt: "TMirror App 圖示",
  heroPill: "iPhone → Tesla 瀏覽器 • 不用傳輸器",
  heroTitle: "TMirror — 將 iPhone 鏡像到特斯拉瀏覽器",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror 是一款 iOS App，透過 iPhone 自己的 Personal Hotspot，把 iPhone 或 iPad 的畫面鏡像到 Tesla 內建瀏覽器——不用額外硬體，也不用 CarPlay 轉接器。停車或充電時看影片，開車時把導航留在大螢幕上。",
  heroCtaGuides: "查看指南 ↓",
  heroMetaFree: "免費下載",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "僅限 Personal Hotspot",
  heroMetaDriving: "開車時看地圖",
  parkedNoteBefore: "影片、電影與網頁瀏覽僅限",
  parkedNoteStrong: "停車或充電時",
  parkedNoteAfter: "使用。導航與地圖開車時也可以鏡像——請遵守當地交通法規，開車時不要碰手機或 Tesla 瀏覽器。",
  // Hero visual: phone + Tesla browser mock built from the real screenshots.
  demoAriaLabel: "TMirror 示範，根據 App Store 截圖還原：手機鏡像到 Tesla 瀏覽器",
  demoShotCap: "手機上的畫面，出現在 Tesla 顯示器上——透過 Personal Hotspot。",
  demoStep1Title: "開啟 Personal Hotspot",
  demoStep1Text: "在 iPhone 上開啟 Personal Hotspot，並讓 Tesla 連上它。",
  demoStep2Title: "開啟 Proxy",
  demoStep2Text: "在 TMirror 中開啟 Proxy 開關，等它顯示「Proxy & Hotspot Ready」。",
  demoStep3Title: "開啟 https://tmirror.top",
  demoStep3Text: "在 Tesla 瀏覽器中輸入 https://tmirror.top，加入書籤。",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "在 TMirror 中點 Start Mirroring。",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "在 iOS 彈出視窗中點「Start Broadcast」——然後回到主畫面，開啟任何 App。",
  // How it works.
  howKicker: "使用方式",
  howTitle: "五個步驟。<br/>然後就上大螢幕了。",
  howSub: "TMirror 透過本機連線——手機的 Personal Hotspot——無線投放畫面。不用額外接收端 App、傳輸器或硬體。大約 1 分鐘。",
  step1Title: "開啟 iPhone 的 Personal Hotspot",
  step1Text: "前往 iPhone <strong>設定 → Personal Hotspot</strong>，開啟 <strong>「Allow Others to Join」</strong>。",
  step2Title: "連上 Tesla Wi-Fi，並勾選保持連線",
  step2Text: "讓 Tesla 的 Wi-Fi 連上這個 iPhone Personal Hotspot，並勾選 <strong>「Remain Connected in Drive」</strong>，開車時才不會斷線。",
  step3Title: "在 TMirror 中開啟 Proxy 開關",
  step3Text: "開啟 TMirror 主畫面上的 <strong>Proxy</strong> 開關——首次使用時若跳出 VPN 權限提示，請點 <strong>Allow</strong>——等它顯示 <strong>「Proxy & Hotspot Ready」</strong>。",
  step4Title: "在 Tesla 瀏覽器中開啟 https://tmirror.top",
  step4Text: "在 Tesla 瀏覽器中輸入 <strong>https://tmirror.top</strong>，點一下星號圖示加入書籤。這個網址永遠都一樣。",
  step5Title: "點 Start Mirroring 並確認直播",
  step5Text: "點 <strong>「Start Mirroring」</strong>，再在 iOS 彈出視窗中點 <strong>「Start Broadcast」</strong>。直播開始後，回到主畫面，開啟地圖或任何影片 App。",
  localStreamNote: "本機直連串流——你的畫面與聲音不會經過任何雲端伺服器。",
  resultTitle: "實際效果",
  resultShot1Caption: "充電電影院——停車時在 Tesla 顯示器上看影片。",
  resultShot2Caption: "聲音控制——主頁上的 Audio On 開關，一鍵開關鏡像聲音。",
  // Honest-limits note-box.
  noteTitle: "TMirror 能做什麼、不能做什麼——說清楚",
  noteBullet1: "影片、電影、串流與網頁瀏覽僅限<strong>停車或充電時</strong>使用。",
  noteBullet2: "<strong>導航與地圖開車時也可以鏡像</strong>——但開車時不要碰手機或 Tesla 瀏覽器，並遵守當地交通法規。",
  noteBullet3: "TMirror <strong>不是 CarPlay 或 Android Auto</strong>，也不是 Tesla 原生 App——它只是把手機畫面鏡像到 Tesla 瀏覽器。",
  noteBullet4: "<strong>受保護（DRM）的內容可能無法播放</strong>——播放與聲音是否可用，依內容與瀏覽器支援而定。",
  noteBullet5: "鏡像顯示的是<strong>手機上的所有內容</strong>——Tesla 瀏覽器只是顯示器。手機一鎖定或 Personal Hotspot 一斷線，畫面就跟著消失。",
  // Guides section.
  guidesKicker: "使用指南",
  guidesTitle: "指南，照你<br/>實際的用法寫",
  guidesSub: "充電電影院、YouTube、串流、地圖、音樂、瀏覽，用的都是同樣的五個步驟——Personal Hotspot、Tesla Wi-Fi、開啟 Proxy、tmirror.top、Start Broadcast。其他指南則說明聲音、版面配置、螢幕時鐘，以及連不上時該檢查什麼。",
  filterAll: "全部指南",
  filterVideo: "影片",
  filterEveryday: "日常",
  filterCustomise: "自訂",
  filterHelp: "協助",
  showMore: "顯示更多指南",
  guideCountTemplate: "共 {total} 篇指南，顯示 {shown} 篇",
  guideCountEmpty: "這個分類還沒有指南。",
  newBadge: "新",
  readGuide: "閱讀指南 →",
  // Pricing section — 免費下載；會員方案 3-day free trial 後 $0.99/month，
  // 或 $4.99 一次買斷。
  pricingKicker: "價格",
  pricingTitle: "免費下載。<br/>$0.99/month，或 $4.99 買斷。",
  freePanelTitle: "你能得到什麼",
  freePanelText: "TMirror 可在 App Store 免費下載。會員方案為 3-day free trial 後每月 $0.99/month，或 $4.99 一次買斷、永久使用。月費方案可隨時在 iPhone 的訂閱設定中取消。沒有會員也能用：第一天免費 10 minutes，之後每天免費 5 minutes。免費計時只在正在鏡像時才開始走。",
  fact1Value: "$0.99/month",
  fact1Label: "3-day free trial 之後——或 $4.99 一次買斷、永久使用",
  fact2Value: "無傳輸器",
  fact2Label: "不用接收端 App、不用額外硬體——僅需 Personal Hotspot",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone 或 iPad，v1.6，25.4 MB",
  freeCheck1: "無線鏡像到 Tesla 瀏覽器",
  freeCheck2: "在瀏覽器面板同步控制聲音",
  freeCheck3: "可調整版面配置與螢幕時鐘（v1.6 新增）",
  tryPanelTitle: "下載 TMirror",
  tryPanelText: "需要 iOS 16.0 或以上版本。在 App Store 免費下載——搜尋 “TMirror: Tesla Screen Mirror”，或點一下下方按鈕。",
  tryCheck1: "<strong>免費下載</strong>——沒有會員也能用：第一天免費 10 minutes，之後每天免費 5 minutes",
  tryCheck2: "透過手機的 <strong>Personal Hotspot</strong> 連線",
  tryCheck3: "影片在<strong>停車或充電時</strong>看；開車時看地圖",
  searchHint: "在 App Store 搜尋 “TMirror: Tesla Screen Mirror” • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "快速解答",
  qaTitle: "TMirror 重點速覽",
  qa1Q: "怎麼把 iPhone 鏡像到 Tesla 螢幕？",
  qa1A: "在 iPhone 上開啟 Personal Hotspot 並打開「Allow Others to Join」，讓 Tesla 連上這個熱點，並勾選「Remain Connected in Drive」。接著在 TMirror 裡打開 Proxy 開關。在 Tesla 瀏覽器打開 https://tmirror.top ，點 Start Mirroring，再在 iOS 的「螢幕廣播」彈窗裡選擇 TMirror。整個連線走本地網路——畫面只經過你自己的熱點，不經過任何雲端伺服器。",
  qa2Q: "特斯拉有 CarPlay 的替代方案嗎？",
  qa2A: "特斯拉不支援 CarPlay，TMirror 也不是 CarPlay。它的做法是把 iPhone 的畫面鏡像進 Tesla 瀏覽器——不用 CarPlay 轉接器，也不用額外硬體。這正好覆蓋駕駛者通常想要 CarPlay 的兩個用途：開車時在大螢幕上看導航，以及停車或充電時看影片、聽音樂。",
  qa3Q: "充電時能在特斯拉上看 YouTube 或 Netflix 嗎？",
  qa3A: "可以——停車或充電時，用 TMirror 鏡像手機，在手機上播放 YouTube 或其他影片 App，畫面和同步的聲音就會出現在 Tesla 螢幕上。不過有些串流服務會因 DRM 保護而封鎖瀏覽器播放；如果某個服務畫面全黑，那是服務本身的限制，不是連線問題。",
  // Guide page.
  guideBack: "← 所有指南",
  wechatTipTitle: "請在 Safari 中開啟以下載",
  wechatTipText: "微信無法開啟 App Store。點一下右上角的 ···，再點「在 Safari 中開啟」，然後點下載。",
  wechatTipClose: "知道了",
  guideCtaTitle: "下次充電時試試看",
  guideCtaText: "免費下載 • iOS 16.0+ • 無傳輸器",
  guideKeepReading: "繼續閱讀",
  // Homepage FAQ.
  faqTitle: "常見問題",
  faqQ1: "TMirror 真的免費嗎？",
  faqA1: "是的，下載是免費的。會員方案為 3-day free trial 後每月 $0.99/month，或 $4.99 一次買斷、永久使用。沒有會員也能用：第一天免費 10 minutes，之後每天免費 5 minutes。免費計時只在正在鏡像時才開始走。",
  faqQ2: "我需要傳輸器或額外硬體嗎？",
  faqA2: "不用。TMirror 透過手機的 Personal Hotspot 鏡像——不用接收端 App、不用傳輸器、不用額外硬體。Tesla 連上 Personal Hotspot 後，在 Tesla 瀏覽器中開啟 https://tmirror.top 即可。",
  faqQ3: "開車時可以看影片嗎？",
  faqA3: "不行。影片、電影、串流與網頁瀏覽僅限停車或充電時使用。開車時絕對不要看影片。",
  faqQ4: "開車時可以使用導航嗎？",
  faqA4: "可以——導航與地圖開車時可以鏡像到 Tesla 瀏覽器。開車前先全部設定好，開車時不要碰手機或瀏覽器，並遵守當地交通法規。",
  faqQ5: "為什麼有些影片或 App 無法播放？",
  faqA5: "播放與聲音是否可用，依內容與瀏覽器支援而定。受保護（DRM）的內容在瀏覽器中可能完全無法播放——請先試一部沒有 DRM 保護的影片，確認連線正常。",
  faqQ6: "需要哪一款 iPhone——TMirror 在中國有上架嗎？",
  faqA6: "TMirror 需要 iPhone 或 iPad 搭載 iOS 16.0 或以上版本。僅在美國 App Store 上架，中國大陸 App Store 沒有上架。",
};

export type Dict = typeof dict;

export default dict;
