// English strings for the TMirror content site (the source language).
// Same structure as the Astro + Markdown site this was cloned from, re-skinned.
// Product terms stay EXACTLY as-is in every language: TMirror, Tesla,
// Start Mirroring, Personal Hotspot, App Store, iOS 16.0+, Free.
//
// Use-case split (user correction, 2026-12-02 — overrides the App Store's
// blanket parked-only line, which covers video only):
// - Videos / movies / streaming / web browsing: parked or charging only.
// - Navigation / maps mirroring: can be used while driving.
// - Always: follow local traffic laws, do not touch the phone or the
//   Tesla browser while driving.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "Mirror your iPhone or iPad to your Tesla's built-in browser — videos while charging, navigation while driving. No dongle, no hardware. Free to download.",
  // Header nav + footer.
  navLogoAlt: "TMirror app icon",
  navGuides: "Guides",
  navHow: "How it works",
  navPricing: "Pricing",
  navGetApp: "Get the app",
  footerTagline: "TMirror - Tesla Screen Mirror • Mirror iPhone to Tesla • tmirror.ldtiger.com",
  footerDownload: "Download on the App Store",
  footerPrivacy: "Privacy Policy",
  footerTerms: "Terms of Service",
  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Download TMirror on the App Store",
  ctaDownloadSmall: "Download on the",
  ctaDownloadStrong: "App Store",
  // Hero.
  heroIconAlt: "TMirror app icon",
  heroPill: "iPhone → Tesla browser • No dongle",
  heroTitle: "TMirror — mirror your iPhone to your Tesla's browser",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror is an iOS app that mirrors your iPhone or iPad to your Tesla's built-in browser over your phone's own Personal Hotspot — no extra hardware and no CarPlay adapter. Watch videos while parked or charging, and keep navigation on the big screen while driving.",
  heroCtaGuides: "See the guides ↓",
  heroMetaFree: "Free to download",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Personal Hotspot only",
  heroMetaDriving: "Maps while driving",
  parkedNoteBefore: "Videos, movies and web browsing are for ",
  parkedNoteStrong: "parked or charging only",
  parkedNoteAfter: ". Navigation and maps can be mirrored while driving — follow local traffic laws and do not touch your phone or the Tesla browser while driving.",
  // Hero visual: phone + Tesla browser mock built from the real screenshots.
  demoAriaLabel: "TMirror demo recreated from the App Store screenshots: phone mirroring to the Tesla browser",
  demoShotCap: "Your phone's screen, on the Tesla display — via Personal Hotspot.",
  demoStep1Title: "Hotspot on",
  demoStep1Text: "Turn on Personal Hotspot on your iPhone and connect your Tesla to it.",
  demoStep2Title: "Proxy on",
  demoStep2Text: "Toggle on the Proxy switch in TMirror until it shows “Proxy & Hotspot Ready”.",
  demoStep3Title: "Open https://tmirror.top",
  demoStep3Text: "Enter https://tmirror.top in the Tesla browser and bookmark it.",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "Tap Start Mirroring in TMirror.",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "Tap “Start Broadcast” in the iOS popup — then return Home and open any app.",
  // How it works.
  howKicker: "How it works",
  howTitle: "Five steps.<br/>Then it's on the big screen.",
  howSub: "TMirror mirrors your screen wirelessly over a local connection — your phone's Personal Hotspot. No extra receiver app, dongle, or hardware required. Takes about 1 minute.",
  step1Title: "Turn On iPhone Personal Hotspot",
  step1Text: "Go to iPhone <strong>Settings → Personal Hotspot</strong> and turn on <strong>“Allow Others to Join”</strong>.",
  step2Title: "Connect Tesla Wi-Fi & Check Keep Connected",
  step2Text: "Connect your Tesla's Wi-Fi to this iPhone hotspot and check <strong>“Remain Connected in Drive”</strong> so it won't drop while driving.",
  step3Title: "Turn On Proxy Switch in TMirror",
  step3Text: "Toggle on the <strong>Proxy</strong> switch on the TMirror home screen — tap <strong>Allow</strong> if prompted for VPN permission on first use — and wait until it shows <strong>“Proxy & Hotspot Ready”</strong>.",
  step4Title: "Open https://tmirror.top on Tesla Browser",
  step4Text: "Enter <strong>https://tmirror.top</strong> in your Tesla browser and tap the star icon to bookmark it. The address is always the same.",
  step5Title: "Tap Start Mirroring & Confirm Broadcast",
  step5Text: "Tap <strong>“Start Mirroring”</strong>, then tap <strong>“Start Broadcast”</strong> in the iOS popup. Once live, return Home and open Maps or any video app.",
  localStreamNote: "Direct local network streaming — your screen and audio never pass through any cloud server.",
  resultTitle: "See it in action",
  resultShot1Caption: "Charging cinema — video on the Tesla display while parked.",
  resultShot2Caption: "Audio control — the Audio On switch on the home screen toggles mirrored sound.",
  // Honest-limits note-box.
  noteTitle: "What TMirror can and can't do — plainly",
  noteBullet1: "Videos, movies, streaming and web browsing are for <strong>parked or charging only</strong>.",
  noteBullet2: "<strong>Navigation and maps can be mirrored while driving</strong> — but do not touch your phone or the Tesla browser while driving, and follow local traffic laws.",
  noteBullet3: "TMirror is <strong>not CarPlay or Android Auto</strong> and not a Tesla native app — it mirrors your phone into the Tesla browser.",
  noteBullet4: "<strong>Protected (DRM) content may not play</strong> — playback and audio availability vary by content and browser support.",
  noteBullet5: "Mirroring shows <strong>whatever is on your phone</strong> — the Tesla browser is the display. If the phone locks or the hotspot drops, the picture goes with it.",
  // Guides section.
  guidesKicker: "How-to guides",
  guidesTitle: "Guides for how<br/>you actually use it",
  guidesSub: "Charging cinema, YouTube, streaming, maps, music and browsing all use the same five steps — hotspot, Tesla Wi-Fi, Proxy on, tmirror.top, Start Broadcast. The other guides cover sound, layout, the on-screen clock, and what to check when it won't connect.",
  filterAll: "All guides",
  filterVideo: "Video",
  filterEveryday: "Everyday",
  filterCustomise: "Customise",
  filterHelp: "Help",
  showMore: "Show more guides",
  guideCountTemplate: "Showing {shown} of {total} guides",
  guideCountEmpty: "No guides in this category yet.",
  newBadge: "New",
  readGuide: "Read the guide →",
  // Pricing section — free to download; membership $0.99/month after
  // a 3-day free trial, or $4.99 once for lifetime.
  pricingKicker: "Pricing",
  pricingTitle: "Free to download.<br/>$0.99/month or $4.99 lifetime.",
  freePanelTitle: "What you get",
  freePanelText: "TMirror is free to download from the App Store. Membership is $0.99/month after a 3-day free trial, or $4.99 once for lifetime. Cancel the monthly plan anytime in your iPhone's subscription settings. Without membership, you get 10 minutes free on the first day, then 5 minutes free a day. Free timer only runs while actively mirroring.",
  fact1Value: "$0.99/month",
  fact1Label: "after a 3-day free trial · or $4.99 once for lifetime",
  fact2Value: "No dongle",
  fact2Label: "no receiver app, no extra hardware — Personal Hotspot only",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone or iPad, v1.6, 25.4 MB",
  freeCheck1: "Wireless mirroring into the Tesla browser",
  freeCheck2: "Synced audio control from the browser panel",
  freeCheck3: "Adjustable layout and on-screen clock (new in v1.6)",
  tryPanelTitle: "Get TMirror",
  tryPanelText: "Requires iOS 16.0 or later. Free to download on the App Store — search “TMirror: Tesla Screen Mirror” or tap below.",
  tryCheck1: "<strong>Free to download</strong> — 10 minutes free on day 1, then 5 minutes free a day without membership",
  tryCheck2: "Works over your phone's <strong>Personal Hotspot</strong>",
  tryCheck3: "Videos while <strong>parked or charging</strong>; maps while driving",
  searchHint: "Search “TMirror: Tesla Screen Mirror” on the App Store • tmirror.ldtiger.com",
  // Quick answers — short, quotable answers to the three questions people
  // and AI engines ask most (added 2026-12-05 for GEO entity building).
  qaKicker: "Quick answers",
  qaTitle: "TMirror, in short",
  qa1Q: "How do I mirror my iPhone to my Tesla screen?",
  qa1A: "Turn on Personal Hotspot on your iPhone with “Allow Others to Join”, connect your Tesla to that hotspot and tick “Remain Connected in Drive”, then turn on the Proxy switch in TMirror. Open https://tmirror.top in the Tesla browser, tap Start Mirroring, and choose TMirror in the iOS Screen Broadcast popup. The connection is local — your screen streams over your own hotspot, never a cloud server.",
  qa2Q: "Is there a CarPlay alternative for Tesla?",
  qa2A: "Tesla does not support CarPlay, and TMirror is not CarPlay. It mirrors your iPhone's screen into the Tesla browser instead — no CarPlay adapter and no extra hardware. That covers the two things drivers usually want CarPlay for: navigation on the big screen while driving, and video or music while parked or charging.",
  qa3Q: "Can I watch YouTube or Netflix in my Tesla while charging?",
  qa3A: "Yes — while parked or charging, mirror your phone with TMirror and play YouTube or another video app on your phone; picture and synced audio appear on the Tesla display. Some streaming services block playback through a browser because of DRM protection — if a service stays black, that is the service's limit, not the connection.",
  // Guide page.
  guideBack: "← All guides",
  wechatTipTitle: "Open in Safari to download",
  wechatTipText: "WeChat can't open the App Store. Tap ··· at the top right, then “Open in Safari”, then tap Download.",
  wechatTipClose: "Got it",
  guideCtaTitle: "Try it next time you charge",
  guideCtaText: "Free to download • iOS 16.0+ • No dongle",
  guideKeepReading: "Keep reading",
  // Homepage FAQ.
  faqTitle: "Frequently asked questions",
  faqQ1: "Is TMirror really free?",
  faqA1: "Free to download, yes. Membership is $0.99/month after a 3-day free trial, or $4.99 once for lifetime. Without membership, you get 10 minutes free on the first day, then 5 minutes free a day. Free timer only runs while actively mirroring.",
  faqQ2: "Do I need a dongle or extra hardware?",
  faqA2: "No. TMirror mirrors over your phone's Personal Hotspot — no receiver app, dongle, or extra hardware. Your Tesla connects to the hotspot, and you open https://tmirror.top in the Tesla browser.",
  faqQ3: "Can I watch videos while driving?",
  faqA3: "No. Videos, movies, streaming and web browsing are for parked or charging only. Never watch video while driving.",
  faqQ4: "Can I use navigation while driving?",
  faqA4: "Yes — navigation and maps can be mirrored to the Tesla browser while driving. Set everything up before you drive off, and do not touch your phone or the browser while driving. Follow local traffic laws.",
  faqQ5: "Why won't some videos or apps play?",
  faqA5: "Playback and audio availability vary by content and browser support. Protected (DRM) content may not play at all in a browser — try a video that is not DRM-protected first to check the connection works.",
  faqQ6: "Which iPhone do I need — and is TMirror in China?",
  faqA6: "TMirror needs iOS 16.0 or later on iPhone or iPad. It is in the US App Store only and is not listed in the mainland China App Store.",
};

export type Dict = typeof dict;

export default dict;
