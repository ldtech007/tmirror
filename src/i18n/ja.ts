// TMirror コンテンツサイトの日本語文字列（原文は英語）。
// 英語版と同じ構造で、値（VALUES）のみを翻訳したものです。
// 以下の製品用語はすべての言語でそのまま：TMirror、Tesla、
// Start Mirroring、Personal Hotspot、App Store、iOS 16.0+、Free。
//
// 利用シーンの区分（ユーザー修正、2026-12-02 — App Store の
// 「駐車時のみ」という一律の文言を上書き。あれは動画のみが対象）：
// - 動画 / 映画 / ストリーミング / ウェブ閲覧：駐車中または充電中のみ。
// - ナビゲーション / 地図のミラーリング：運転中も利用可能。
// - 常に：現地の交通法規を守り、運転中はスマートフォンや
//   Tesla ブラウザに触らないこと。

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "iPhone や iPad の画面を Tesla の内蔵ブラウザにミラーリング — 動画は充電中に、ナビは運転中に。大画面で楽しめます。ドングルも追加のハードウェアも不要。無料ダウンロード。",
  // Header nav + footer.
  navLogoAlt: "TMirror アプリアイコン",
  navGuides: "ガイド",
  navHow: "使い方",
  navPricing: "料金",
  navGetApp: "アプリを入手",
  footerTagline: "TMirror - Tesla Screen Mirror • iPhone を Tesla にミラーリング • tmirror.ldtiger.com",
  footerDownload: "App Store でダウンロード",
  footerPrivacy: "プライバシーポリシー",
  footerTerms: "利用規約",
  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "App Store で TMirror をダウンロード",
  ctaDownloadSmall: "App Store で",
  ctaDownloadStrong: "ダウンロード",
  // Hero.
  heroIconAlt: "TMirror アプリアイコン",
  heroPill: "iPhone → Tesla ブラウザ • ドングル不要",
  heroTitle: "TMirror",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "iPhone や iPad の画面を Tesla の内蔵ブラウザにミラーリングして、大画面で楽しめます。充電中は動画を、運転中はナビを大きな画面で。",
  heroCtaGuides: "ガイドを見る ↓",
  heroMetaFree: "無料ダウンロード",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Personal Hotspot のみ",
  heroMetaDriving: "運転中は地図を表示",
  parkedNoteBefore: "動画、映画、ウェブ閲覧は",
  parkedNoteStrong: "駐車中または充電中のみ",
  parkedNoteAfter: "です。ナビゲーションや地図は運転中もミラーリングできます。現地の交通法規を守り、運転中はスマートフォンや Tesla ブラウザに触らないでください。",
  // Hero visual: phone + Tesla browser mock built from the real screenshots.
  demoAriaLabel: "App Store のスクリーンショットをもとに再現した TMirror のデモ：スマートフォンから Tesla ブラウザへミラーリング",
  demoShotCap: "スマートフォンの画面が Tesla のディスプレイに — Personal Hotspot 経由で。",
  demoStep1Title: "ホットスポットをオン",
  demoStep1Text: "iPhone で Personal Hotspot をオンにして、Tesla をそれに接続します。",
  demoStep2Title: "Start Mirroring",
  demoStep2Text: "TMirror を開いて Start Mirroring をタップします。",
  demoStep3Title: "アドレスを開く",
  demoStep3Text: "アプリに表示されたアドレスを Tesla の内蔵ブラウザで開きます。",
  demoCaptionNote: "TMirror の App Store スクリーンショットをもとに再現：スマートフォンは Personal Hotspot 経由で Tesla ブラウザにミラーリングされます。受信アプリもドングルも追加のハードウェアも不要です。",
  // How it works.
  howKicker: "使い方",
  howTitle: "3ステップだけ。<br/>あとは大画面で。",
  howSub: "TMirror はスマートフォンの Personal Hotspot を使ったローカル接続で、画面をワイヤレスに映し出します。追加の受信アプリもドングルもハードウェアも不要です。",
  step1Title: "Personal Hotspot をオンにする",
  step1Text: "iPhone で <strong>Personal Hotspot</strong> をオンにして、Tesla をそれに接続します。",
  step2Title: "Start Mirroring をタップ",
  step2Text: "TMirror を開いて <strong>「Start Mirroring」</strong> をタップします。アプリに、Tesla ブラウザで開くアドレスが表示されます。",
  step3Title: "Tesla ブラウザでアドレスを開く",
  step3Text: "Tesla の内蔵ブラウザで、<strong>アプリに表示されたアドレス</strong>を開きます。スマートフォンの画面が車のディスプレイに表示され、音声も同期します。",
  resultTitle: "実際の画面",
  resultShot1Caption: "充電中の映画館 — 駐車中に Tesla のディスプレイで動画を。",
  resultShot2Caption: "音声コントロール — ブラウザのパネルからミラーリング音声を切り替え。",
  // Honest-limits note-box.
  noteTitle: "TMirror にできること・できないこと — 率直に",
  noteBullet1: "動画、映画、ストリーミング、ウェブ閲覧は <strong>駐車中または充電中のみ</strong>です。",
  noteBullet2: "<strong>ナビゲーションや地図は運転中もミラーリングできます</strong> — ただし運転中はスマートフォンや Tesla ブラウザに触らず、現地の交通法規を守ってください。",
  noteBullet3: "TMirror は <strong>CarPlay でも Android Auto でもありません</strong>し、Tesla ネイティブアプリでもありません。スマートフォンを Tesla ブラウザにミラーリングするものです。",
  noteBullet4: "<strong>保護された（DRM）コンテンツは再生できない場合があります</strong> — 再生可否や音声の有無はコンテンツとブラウザの対応状況によって異なります。",
  noteBullet5: "ミラーリングされるのは <strong>スマートフォンに表示されているものすべて</strong>です。Tesla ブラウザはあくまでディスプレイです。スマートフォンがロックされたりホットスポットが切れたりすれば、映像も一緒に消えます。",
  // Guides section.
  guidesKicker: "使い方ガイド",
  guidesTitle: "実際の使い方に<br/>合わせたガイド",
  guidesSub: "充電中の映画、YouTube、ストリーミング、地図、音楽、ブラウジングはすべて同じ 3 ステップです — ホットスポット、Start Mirroring、アドレスを開く。その他のガイドでは、音声、レイアウト、画面上の時計、接続できないときの確認ポイントを解説します。",
  filterAll: "すべてのガイド",
  filterVideo: "動画",
  filterEveryday: "日常",
  filterCustomise: "カスタマイズ",
  filterHelp: "ヘルプ",
  showMore: "ガイドをもっと見る",
  guideCountTemplate: "{total} 件中 {shown} 件のガイドを表示",
  guideCountEmpty: "このカテゴリのガイドはまだありません。",
  newBadge: "New",
  readGuide: "ガイドを読む →",
  // Pricing section — free to download; membership $0.99/month after
  // a 3-day free trial, or $4.99 once for lifetime.
  pricingKicker: "料金",
  pricingTitle: "無料ダウンロード。<br/>$0.99/month、または $4.99 買い切り。",
  freePanelTitle: "できること",
  freePanelText: "TMirror は App Store から無料でダウンロードできます。メンバーシップは 3-day free trial の後 $0.99/month、または $4.99 の買い切りです。月額プランはいつでも iPhone のサブスクリプション設定から解約できます。メンバーシップなしでも、初日は 10 minutes、以降は 1 日 5 minutes まで無料で使えます。",
  fact1Value: "$0.99/month",
  fact1Label: "3-day free trial の後 — または $4.99 の買い切りでずっと使える",
  fact2Value: "ドングル不要",
  fact2Label: "受信アプリも追加のハードウェアもなし — Personal Hotspot のみ",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone または iPad、v1.6、25.4 MB",
  freeCheck1: "Tesla ブラウザへのワイヤレスミラーリング",
  freeCheck2: "ブラウザのパネルからの同期音声コントロール",
  freeCheck3: "調整可能なレイアウトと画面上の時計（v1.6 で新登場）",
  tryPanelTitle: "TMirror を入手",
  tryPanelText: "iOS 16.0 以降が必要です。App Store で無料ダウンロード — 「TMirror: Tesla Screen Mirror」で検索するか、下をタップしてください。",
  tryCheck1: "<strong>無料ダウンロード</strong> — メンバーシップなしでも初日 10 minutes、以降 1 日 5 minutes まで無料",
  tryCheck2: "スマートフォンの <strong>Personal Hotspot</strong> 経由で動作",
  tryCheck3: "動画は<strong>駐車中または充電中</strong>に、地図は運転中に",
  searchHint: "App Store で「TMirror: Tesla Screen Mirror」を検索 • tmirror.ldtiger.com",
  // Guide page.
  guideBack: "← すべてのガイド",
  wechatTipTitle: "Safari で開いてダウンロード",
  wechatTipText: "WeChat からは App Store を開けません。右上の「···」をタップして「Safari で開く」を選び、ダウンロードをタップしてください。",
  wechatTipClose: "了解",
  guideCtaTitle: "次に充電するときに試してみてください",
  guideCtaText: "無料ダウンロード • iOS 16.0+ • ドングル不要",
  guideKeepReading: "続きを読む",
  // Homepage FAQ.
  faqTitle: "よくある質問",
  faqQ1: "TMirror は本当に無料ですか？",
  faqA1: "はい、ダウンロードは無料です。メンバーシップは 3-day free trial の後 $0.99/month、または $4.99 の買い切りです。メンバーシップなしでも、初日は 10 minutes、以降は 1 日 5 minutes まで無料で使えます。",
  faqQ2: "ドングルや追加のハードウェアは必要ですか？",
  faqA2: "いいえ。TMirror はスマートフォンの Personal Hotspot 経由でミラーリングします。受信アプリもドングルも追加のハードウェアも不要です。Tesla をホットスポットに接続し、アプリに表示されたアドレスを Tesla ブラウザで開くだけです。",
  faqQ3: "運転中に動画を見ることはできますか？",
  faqA3: "いいえ。動画、映画、ストリーミング、ウェブ閲覧は駐車中または充電中のみです。運転中に動画を見ることは絶対にしないでください。",
  faqQ4: "運転中にナビゲーションを使えますか？",
  faqA4: "はい。ナビゲーションや地図は運転中も Tesla ブラウザにミラーリングできます。出発前にすべて設定しておき、運転中はスマートフォンやブラウザに触らないでください。現地の交通法規を守ってください。",
  faqQ5: "一部の動画やアプリが再生されないのはなぜですか？",
  faqA5: "再生可否や音声の有無はコンテンツとブラウザの対応状況によって異なります。保護された（DRM）コンテンツはブラウザではまったく再生できない場合があります。まず DRM 保護されていない動画で試して、接続が機能しているか確認してください。",
  faqQ6: "どの iPhone が必要ですか — 中国でも使えますか？",
  faqA6: "TMirror は iPhone または iPad の iOS 16.0 以降が必要です。米国 App Store のみの配信で、中国本土の App Store には掲載されていません。",
};

export type Dict = typeof dict;

export default dict;
