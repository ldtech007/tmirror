// TMirror 内容站简体中文（zh-CN）字符串，面向海外华人用户。
//
// 由 src/i18n/en.ts 翻译而来，只翻译 VALUES——键、结构、导出形式与英文版完全一致。
//
// 保持原样、不翻译：TMirror、Tesla、Start Mirroring、Personal Hotspot、
// App Store、iOS 16.0+、Free、"TMirror: Tesla Screen Mirror"、
// tmirror.ldtiger.com，以及 <strong> / <br/> 标签和
// guideCountTemplate 里的 {shown} / {total} 占位符。
//
// 用法区分（2026-12-02 用户纠正，覆盖笼统的“只能停车时用”说法）：
// - 视频 / 电影 / 流媒体 / 上网浏览：只适合停车或充电时。
// - 导航 / 地图投屏：开车时也可以用。
// - 任何时候：遵守当地交通法规，开车时不要碰手机或 Tesla 浏览器。
//
// 注意：TMirror 未在中国大陆 App Store 上架，本文件任何文案都不得暗示
// 中国大陆有售或可在大陆下载。

export const dict = {
  // 页面默认值（页面未传标题时 Layout 回退到这里）。
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "把 iPhone 或 iPad 的画面投到 Tesla 车载浏览器上——充电时看视频，开车时看导航。不用转接器，不用额外硬件。免费下载。",
  // 顶部导航 + 页脚。
  navLogoAlt: "TMirror App 图标",
  navGuides: "指南",
  navHow: "使用方法",
  navPricing: "价格",
  navGetApp: "下载 App",
  footerTagline: "TMirror - Tesla Screen Mirror • 把 iPhone 投到 Tesla 上 • tmirror.ldtiger.com",
  footerDownload: "在 App Store 下载",
  footerPrivacy: "隐私政策",
  footerTerms: "服务条款",
  footerMoreApps: "其他 App",
  footerAppSublive: "SubLive — 任何视频的实时字幕",
  footerAppSnapid: "SnapID — 护照与证件照",
  footerAppShrinkkit: "ShrinkKit — 在 iPhone 上压缩视频",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — 把 iPhone 投到浏览器",
  footerAppFinderx: "FinderX — Mac Finder 右键新建文件",
  footerAppStudFinder: "Stud Finder — 找墙内的立柱与金属",
  footerAppTools: "字幕工具 — SRT/VTT/ASS 字幕转换与合并",
  // App Store 按钮（首屏、免费区、指南 CTA 共用这两项）。
  appStoreAria: "在 App Store 下载 TMirror",
  ctaDownloadSmall: "在 App Store",
  ctaDownloadStrong: "下载",
  // 首屏。
  heroIconAlt: "TMirror App 图标",
  heroPill: "iPhone → Tesla 浏览器 • 不用转接器",
  heroTitle: "TMirror — 将 iPhone 镜像到特斯拉浏览器",
  heroAppStoreName: "App Store：“TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror 是一款 iOS 应用，通过 iPhone 自己的 Personal Hotspot，把 iPhone 或 iPad 的画面投到 Tesla 车载浏览器——不用额外硬件，也不用 CarPlay 转接盒。停车或充电时看视频，开车时把导航放在大屏上。",
  heroCtaGuides: "查看指南 ↓",
  heroMetaFree: "免费下载",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "只需 Personal Hotspot",
  heroMetaDriving: "开车时看地图",
  parkedNoteBefore: "视频、电影和上网浏览，只适合",
  parkedNoteStrong: "停车或充电时",
  parkedNoteAfter: "。导航和地图可以在开车时投屏——请遵守当地交通法规，开车时不要碰手机或 Tesla 浏览器。",
  // 首屏演示：手机 + Tesla 浏览器示意图，根据真实截图还原。
  demoAriaLabel: "根据 App Store 截图还原的 TMirror 演示：手机投屏到 Tesla 浏览器",
  demoShotCap: "手机上的画面，出现在 Tesla 大屏上——通过 Personal Hotspot。",
  demoStep1Title: "打开热点",
  demoStep1Text: "在 iPhone 上打开 Personal Hotspot，把 Tesla 连上这个热点。",
  demoStep2Title: "打开 Proxy",
  demoStep2Text: "在 TMirror 里打开 Proxy 开关，等它显示“Proxy & Hotspot Ready”。",
  demoStep3Title: "打开 https://tmirror.top",
  demoStep3Text: "在 Tesla 浏览器里输入 https://tmirror.top，加入收藏。",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "在 TMirror 里点 Start Mirroring。",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "在 iOS 弹窗里点“Start Broadcast”——然后回到主屏幕，打开任意 App。",
  // 使用方法。
  howKicker: "使用方法",
  howTitle: "五步。<br/>就上大屏了。",
  howSub: "TMirror 通过本地连接无线投屏——就是你手机的 Personal Hotspot。不需要额外的接收端 App、转接器或硬件。大约 1 分钟。",
  step1Title: "打开 iPhone 的 Personal Hotspot",
  step1Text: "打开 iPhone <strong>设置 → Personal Hotspot</strong>，开启 <strong>“Allow Others to Join”</strong>。",
  step2Title: "连上 Tesla Wi-Fi，勾选保持连接",
  step2Text: "把 Tesla 的 Wi-Fi 连到这个 iPhone 热点上，勾选 <strong>“Remain Connected in Drive”</strong>，开车时才不会断线。",
  step3Title: "在 TMirror 里打开 Proxy 开关",
  step3Text: "打开 TMirror 主界面上的 <strong>Proxy</strong> 开关——首次使用弹出 VPN 权限提示时点 <strong>Allow</strong>——等它显示 <strong>“Proxy & Hotspot Ready”</strong>。",
  step4Title: "在 Tesla 浏览器里打开 https://tmirror.top",
  step4Text: "在 Tesla 浏览器里输入 <strong>https://tmirror.top</strong>，点一下星形图标加入收藏。这个地址永远不变。",
  step5Title: "点 Start Mirroring 并确认直播",
  step5Text: "点 <strong>“Start Mirroring”</strong>，再在 iOS 弹窗里点 <strong>“Start Broadcast”</strong>。直播开始后，回到主屏幕，打开地图或任意视频 App。",
  localStreamNote: "本地直连串流——你的画面和声音不会经过任何云服务器。",
  resultTitle: "实际用起来是这样",
  resultShot1Caption: "充电影院——停车时，视频出现在 Tesla 大屏上。",
  resultShot2Caption: "音频控制——主页上的 Audio On 开关，一键开关投屏声音。",
  // 能做什么、不能做什么说明框。
  noteTitle: "TMirror 能做什么、不能做什么——说清楚",
  noteBullet1: "视频、电影、流媒体和上网浏览，只适合<strong>停车或充电时</strong>。",
  noteBullet2: "<strong>导航和地图可以在开车时投屏</strong>——但开车时不要碰手机或 Tesla 浏览器，也要遵守当地交通法规。",
  noteBullet3: "TMirror <strong>不是 CarPlay 或 Android Auto</strong>，也不是 Tesla 原生 App——它只是把手机画面投到 Tesla 浏览器里。",
  noteBullet4: "<strong>受保护（DRM）的内容可能播不了</strong>——能不能播、有没有声音，要看内容和浏览器支不支持。",
  noteBullet5: "投屏显示的是<strong>手机上的所有内容</strong>——Tesla 浏览器只是显示器。手机一锁屏或热点一断，画面也就没了。",
  // 指南区。
  guidesKicker: "使用指南",
  guidesTitle: "按你真实的使用场景<br/>写的指南",
  guidesSub: "充电影院、YouTube、流媒体、地图、音乐、上网浏览，用的都是同样的五步——开热点、连 Tesla Wi-Fi、打开 Proxy、tmirror.top、Start Broadcast。其他指南讲声音、布局、屏幕时钟，以及连不上时要检查什么。",
  filterAll: "全部指南",
  filterVideo: "视频",
  filterEveryday: "日常",
  filterCustomise: "自定义",
  filterHelp: "帮助",
  showMore: "显示更多指南",
  guideCountTemplate: "已显示 {shown} 篇，共 {total} 篇指南",
  guideCountEmpty: "这个分类下还没有指南。",
  newBadge: "最新",
  readGuide: "阅读指南 →",
  // 价格区（TMirror 免费下载；会员方案 3-day free trial 后 $0.99/month，
  // 或 $4.99 一次买断）。
  pricingKicker: "价格",
  pricingTitle: "免费下载。<br/>$0.99/month，或 $4.99 一次买断。",
  freePanelTitle: "你能得到什么",
  freePanelText: "TMirror 在 App Store 免费下载。会员方案是 3-day free trial 之后每月 $0.99/month，或 $4.99 一次买断、永久使用。月费方案可以随时在 iPhone 的订阅设置里取消。没有会员也能用：第一天免费 10 minutes，之后每天免费 5 minutes。免费计时只在正在投屏时才走。",
  fact1Value: "$0.99/month",
  fact1Label: "3-day free trial 之后——或 $4.99 一次买断、永久使用",
  fact2Value: "不用转接器",
  fact2Label: "不需要接收端 App 或额外硬件——只需 Personal Hotspot",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone 或 iPad，v1.6，25.4 MB",
  freeCheck1: "无线投屏到 Tesla 浏览器",
  freeCheck2: "在浏览器面板里控制同步音频",
  freeCheck3: "可调布局和屏幕时钟（v1.6 新增）",
  tryPanelTitle: "下载 TMirror",
  tryPanelText: "需要 iOS 16.0 或更高版本。在 App Store 免费下载——搜索“TMirror: Tesla Screen Mirror”，或点下面的按钮。",
  tryCheck1: "<strong>免费下载</strong>——没有会员也能用：第一天免费 10 minutes，之后每天免费 5 minutes",
  tryCheck2: "通过手机的 <strong>Personal Hotspot</strong> 连接",
  tryCheck3: "视频在<strong>停车或充电时</strong>看；地图可以在开车时用",
  searchHint: "在 App Store 搜索“TMirror: Tesla Screen Mirror” • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "快速解答",
  qaTitle: "TMirror 重点速览",
  qa1Q: "怎么把 iPhone 投屏到特斯拉屏幕？",
  qa1A: "在 iPhone 上打开 Personal Hotspot 并开启“Allow Others to Join”，让特斯拉连上这个热点，并勾选“Remain Connected in Drive”。然后在 TMirror 里打开 Proxy 开关。在特斯拉浏览器打开 https://tmirror.top ，点 Start Mirroring，再在 iOS 的“屏幕广播”弹窗里选 TMirror。整个连接走本地网络——画面只经过你自己的热点，不经过任何云端服务器。",
  qa2Q: "特斯拉有 CarPlay 的替代方案吗？",
  qa2A: "特斯拉不支持 CarPlay，TMirror 也不是 CarPlay。它的做法是把 iPhone 的画面投进特斯拉浏览器——不用 CarPlay 转接盒，也不用额外硬件。这正好覆盖车主通常想要 CarPlay 的两个用途：开车时在大屏上看导航，以及停车或充电时看视频、听音乐。",
  qa3Q: "充电时能在特斯拉上看 YouTube 或 Netflix 吗？",
  qa3A: "可以——停车或充电时，用 TMirror 投屏，在手机上播放 YouTube 或其他视频 App，画面和同步的声音就会出现在特斯拉屏幕上。不过有些流媒体服务会因 DRM 保护而拦截浏览器播放；如果某个服务画面全黑，那是服务本身的限制，不是连接的问题。",
  // 指南页。
  guideBack: "← 所有指南",
  wechatTipTitle: "请在 Safari 中打开下载",
  wechatTipText: "微信里打不开 App Store。点右上角 ···，选“在 Safari 中打开”，再点下载。",
  wechatTipClose: "知道了",
  guideCtaTitle: "下次充电时试试",
  guideCtaText: "免费下载 • iOS 16.0+ • 不用转接器",
  guideKeepReading: "继续阅读",
  // 首页 FAQ。
  faqTitle: "常见问题",
  faqQ1: "TMirror 真的免费吗？",
  faqA1: "是的，下载是免费的。会员方案是 3-day free trial 之后每月 $0.99/month，或 $4.99 一次买断、永久使用。没有会员也能用：第一天免费 10 minutes，之后每天免费 5 minutes。免费计时只在正在投屏时才走。",
  faqQ2: "需要转接器或额外硬件吗？",
  faqA2: "不需要。TMirror 通过手机的 Personal Hotspot 投屏——不需要接收端 App、转接器或额外硬件。Tesla 连上热点，再在 Tesla 浏览器里打开 https://tmirror.top 就行了。",
  faqQ3: "开车时能看视频吗？",
  faqA3: "不能。视频、电影、流媒体和上网浏览只适合停车或充电时。开车时绝不要看视频。",
  faqQ4: "开车时能用导航吗？",
  faqA4: "可以——导航和地图可以在开车时投屏到 Tesla 浏览器。出发前先设置好，开车时不要碰手机或浏览器。请遵守当地交通法规。",
  faqQ5: "为什么有些视频或 App 播不了？",
  faqA5: "能不能播、有没有声音，要看内容和浏览器支不支持。受保护（DRM）的内容在浏览器里可能根本播不了——先用一个不受 DRM 保护的视频试试，确认连接没问题。",
  faqQ6: "需要哪款 iPhone——TMirror 在中国大陆有吗？",
  faqA6: "iPhone 或 iPad 需要 iOS 16.0 或更高版本。TMirror 只在美国区 App Store 上架，中国大陆 App Store 没有。",
};

export type Dict = typeof dict;

export default dict;
