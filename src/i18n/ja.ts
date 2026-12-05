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
  heroTitle: "TMirror — iPhoneをテスラのブラウザにミラーリング",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror は、iPhone や iPad を Tesla の内蔵ブラウザにミラーリングする iOS アプリです。接続はスマホ自身の Personal Hotspot 経由で、追加のハードウェアも CarPlay アダプターも不要です。停車中や充電中は動画を、運転中はナビを大画面で。",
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
  demoStep2Title: "Proxy をオン",
  demoStep2Text: "TMirror で Proxy スイッチをオンにして、「Proxy & Hotspot Ready」と表示されるまで待ちます。",
  demoStep3Title: "https://tmirror.top を開く",
  demoStep3Text: "Tesla ブラウザで https://tmirror.top を入力してブックマークします。",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "TMirror で Start Mirroring をタップします。",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "iOS のポップアップで「Start Broadcast」をタップします。その後ホームに戻り、好きなアプリを開きます。",
  // How it works.
  howKicker: "使い方",
  howTitle: "5ステップだけ。<br/>あとは大画面で。",
  howSub: "TMirror はスマートフォンの Personal Hotspot を使ったローカル接続で、画面をワイヤレスに映し出します。追加の受信アプリもドングルもハードウェアも不要です。約 1 分で完了します。",
  step1Title: "iPhone の Personal Hotspot をオンにする",
  step1Text: "iPhone の <strong>設定 → Personal Hotspot</strong> で <strong>「Allow Others to Join」</strong> をオンにします。",
  step2Title: "Tesla Wi-Fi に接続し、接続維持を確認する",
  step2Text: "Tesla の Wi-Fi をこの iPhone のホットスポットに接続し、運転中に切れないよう <strong>「Remain Connected in Drive」</strong> にチェックを入れます。",
  step3Title: "TMirror で Proxy スイッチをオンにする",
  step3Text: "TMirror ホーム画面の <strong>Proxy</strong> スイッチをオンにします。初回は VPN の許可を求められたら <strong>Allow</strong> をタップし、<strong>「Proxy & Hotspot Ready」</strong> と表示されるまで待ちます。",
  step4Title: "Tesla ブラウザで https://tmirror.top を開く",
  step4Text: "Tesla ブラウザで <strong>https://tmirror.top</strong> を入力し、スターアイコンをタップしてブックマークします。このアドレスはいつも同じです。",
  step5Title: "Start Mirroring をタップしてブロードキャストを確認する",
  step5Text: "<strong>「Start Mirroring」</strong> をタップし、iOS のポップアップで <strong>「Start Broadcast」</strong> をタップします。ライブになったらホームに戻り、地図や動画アプリを開きます。",
  localStreamNote: "ローカルネットワークへの直接ストリーミング — 画面も音声もクラウドサーバーを一切経由しません。",
  resultTitle: "実際の画面",
  resultShot1Caption: "充電中の映画館 — 駐車中に Tesla のディスプレイで動画を。",
  resultShot2Caption: "音声コントロール — ホーム画面の Audio On スイッチでミラーリング音声を切り替え。",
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
  guidesSub: "充電中の映画、YouTube、ストリーミング、地図、音楽、ブラウジングはすべて同じ 5 ステップです — ホットスポット、Tesla Wi-Fi、Proxy オン、tmirror.top、Start Broadcast。その他のガイドでは、音声、レイアウト、画面上の時計、接続できないときの確認ポイントを解説します。",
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
  freePanelText: "TMirror は App Store から無料でダウンロードできます。メンバーシップは 3-day free trial の後 $0.99/month、または $4.99 の買い切りです。月額プランはいつでも iPhone のサブスクリプション設定から解約できます。メンバーシップなしでも、初日は 10 minutes、以降は 1 日 5 minutes まで無料で使えます。無料タイマーは実際にミラーリングしている間だけ進みます。",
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
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "クイックアンサー",
  qaTitle: "TMirror を短くまとめると",
  qa1Q: "iPhone を Tesla の画面にミラーリングするには？",
  qa1A: "iPhone の Personal Hotspot をオンにして「Allow Others to Join」を有効にし、Tesla をそのホットスポットに接続して「Remain Connected in Drive」にチェックを入れます。次に TMirror の Proxy スイッチをオンにします。Tesla のブラウザで https://tmirror.top を開き、「Start Mirroring」をタップして、iOS の画面収録ポップアップで TMirror を選べば完了です。接続はローカルで、画面は自分のホットスポット経由で流れ、クラウドサーバーは通りません。",
  qa2Q: "Tesla で CarPlay の代わりになるものは？",
  qa2A: "Tesla は CarPlay に対応しておらず、TMirror も CarPlay ではありません。代わりに iPhone の画面を Tesla のブラウザにミラーリングします。CarPlay アダプターも追加ハードウェアも不要です。ドライバーが CarPlay に求める2つ——運転中の大画面ナビと、停車中・充電中の動画や音楽——をカバーします。",
  qa3Q: "充電中に Tesla で YouTube や Netflix は見られる？",
  qa3A: "はい。停車中または充電中に TMirror でスマホをミラーリングし、スマホで YouTube や動画アプリを再生すれば、映像と同期した音声が Tesla のディスプレイに映ります。ただし一部の配信サービスは DRM 保護のためブラウザ経由の再生をブロックします。画面が真っ黒なままなら、それは接続ではなくサービス側の制限です。",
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
  faqA1: "はい、ダウンロードは無料です。メンバーシップは 3-day free trial の後 $0.99/month、または $4.99 の買い切りです。メンバーシップなしでも、初日は 10 minutes、以降は 1 日 5 minutes まで無料で使えます。無料タイマーは実際にミラーリングしている間だけ進みます。",
  faqQ2: "ドングルや追加のハードウェアは必要ですか？",
  faqA2: "いいえ。TMirror はスマートフォンの Personal Hotspot 経由でミラーリングします。受信アプリもドングルも追加のハードウェアも不要です。Tesla をホットスポットに接続し、Tesla ブラウザで https://tmirror.top を開くだけです。",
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
