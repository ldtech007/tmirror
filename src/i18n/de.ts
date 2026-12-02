// Deutsche Strings für die TMirror-Inhaltsseite (Übersetzung aus dem Englischen).
// Dieselbe Struktur wie die englische Seite.
// Produktbegriffe bleiben in jeder Sprache EXAKT so: TMirror, Tesla,
// Start Mirroring, Personal Hotspot, App Store, iOS 16.0+, Free.
//
// Anwendungsfall-Trennung (Korrektur des Nutzers, 2026-12-02 — ersetzt die
// pauschale Nur-geparkt-Zeile des App Store, die nur für Video gilt):
// - Videos / Filme / Streaming / Websurfen: nur geparkt oder beim Laden.
// - Navigation / Karten-Spiegelung: auch während der Fahrt möglich.
// - Immer: örtliche Verkehrsregeln einhalten, weder Handy noch
//   Tesla-Browser während der Fahrt anfassen.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "Spiegle den Bildschirm deines iPhones oder iPads auf den integrierten Browser deines Teslas – Videos beim Laden, Navigation während der Fahrt. Kein Dongle, keine zusätzliche Hardware. Kostenloser Download.",
  // Header nav + footer.
  navLogoAlt: "TMirror-App-Symbol",
  navGuides: "Anleitungen",
  navHow: "So funktioniert's",
  navPricing: "Preise",
  navGetApp: "App laden",
  footerTagline: "TMirror - Tesla Screen Mirror • iPhone auf Tesla spiegeln • tmirror.ldtiger.com",
  footerDownload: "Im App Store laden",
  footerPrivacy: "Datenschutzerklärung",
  footerTerms: "Nutzungsbedingungen",
  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "TMirror im App Store laden",
  ctaDownloadSmall: "Laden im",
  ctaDownloadStrong: "App Store",
  // Hero.
  heroIconAlt: "TMirror-App-Symbol",
  heroPill: "iPhone → Tesla-Browser • Kein Dongle",
  heroTitle: "TMirror",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "Spiegle den Bildschirm deines iPhones oder iPads auf den integrierten Browser deines Teslas – für ein Erlebnis auf dem großen Bildschirm. Schau Videos beim Laden und behalte die Navigation während der Fahrt auf dem großen Bildschirm.",
  heroCtaGuides: "Zu den Anleitungen ↓",
  heroMetaFree: "Kostenloser Download",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Nur Personal Hotspot",
  heroMetaDriving: "Karten während der Fahrt",
  parkedNoteBefore: "Videos, Filme und Websurfen sind nur für ",
  parkedNoteStrong: "geparkt oder beim Laden",
  parkedNoteAfter: " gedacht. Navigation und Karten können auch während der Fahrt gespiegelt werden – halte dich an die örtlichen Verkehrsregeln und fasse weder dein Handy noch den Tesla-Browser während der Fahrt an.",
  // Hero visual: phone + Tesla browser mock built from the real screenshots.
  demoAriaLabel: "TMirror-Demo, nachgebaut aus den App-Store-Screenshots: Handy spiegelt auf den Tesla-Browser",
  demoShotCap: "Der Bildschirm deines Handys, auf dem Tesla-Display – über Personal Hotspot.",
  demoStep1Title: "Hotspot an",
  demoStep1Text: "Aktiviere Personal Hotspot auf deinem iPhone und verbinde deinen Tesla damit.",
  demoStep2Title: "Start Mirroring",
  demoStep2Text: "Öffne TMirror und tippe auf Start Mirroring.",
  demoStep3Title: "Adresse öffnen",
  demoStep3Text: "Öffne die in der App angezeigte Adresse im integrierten Browser deines Teslas.",
  demoCaptionNote: "Nachgebaut aus TMirrors App-Store-Screenshots: Das Handy spiegelt über Personal Hotspot in den Tesla-Browser – keine Empfänger-App, kein Dongle, keine zusätzliche Hardware.",
  // How it works.
  howKicker: "So funktioniert's",
  howTitle: "Drei Schritte.<br/>Dann läuft's auf dem großen Bildschirm.",
  howSub: "TMirror überträgt deinen Bildschirm drahtlos über eine lokale Verbindung – den Personal Hotspot deines Handys. Keine zusätzliche Empfänger-App, kein Dongle, keine Hardware nötig.",
  step1Title: "Personal Hotspot aktivieren",
  step1Text: "Schalte <strong>Personal Hotspot</strong> auf deinem iPhone ein und verbinde deinen Tesla damit.",
  step2Title: "Auf Start Mirroring tippen",
  step2Text: "Öffne TMirror und tippe auf <strong>“Start Mirroring”</strong>. Die App zeigt dir eine Adresse, die du im Tesla-Browser öffnen sollst.",
  step3Title: "Adresse im Tesla-Browser öffnen",
  step3Text: "Öffne im integrierten Browser deines Teslas die <strong>in der App angezeigte Adresse</strong>. Der Bildschirm deines Handys erscheint auf dem Fahrzeugdisplay, mit synchronisiertem Ton.",
  resultTitle: "Sieh es in Aktion",
  resultShot1Caption: "Ladekino – Video auf dem Tesla-Display während des Parkens.",
  resultShot2Caption: "Audiosteuerung – gespiegelten Ton über das Browser-Panel umschalten.",
  // Honest-limits note-box.
  noteTitle: "Was TMirror kann und was nicht – ganz ehrlich",
  noteBullet1: "Videos, Filme, Streaming und Websurfen sind nur für <strong>geparkt oder beim Laden</strong> gedacht.",
  noteBullet2: "<strong>Navigation und Karten können auch während der Fahrt gespiegelt werden</strong> – fasse aber weder dein Handy noch den Tesla-Browser während der Fahrt an und halte dich an die örtlichen Verkehrsregeln.",
  noteBullet3: "TMirror ist <strong>kein CarPlay und kein Android Auto</strong> und keine native Tesla-App – es spiegelt dein Handy in den Tesla-Browser.",
  noteBullet4: "<strong>Geschützte (DRM-)Inhalte werden möglicherweise nicht abgespielt</strong> – Wiedergabe und Tonverfügbarkeit hängen vom Inhalt und der Browserunterstützung ab.",
  noteBullet5: "Die Spiegelung zeigt <strong>alles, was auf deinem Handy ist</strong> – der Tesla-Browser ist nur das Display. Wenn das Handy sich sperrt oder der Hotspot abbricht, ist das Bild weg.",
  // Guides section.
  guidesKicker: "Anleitungen",
  guidesTitle: "Anleitungen für<br/>deine echte Nutzung",
  guidesSub: "Ladekino, YouTube, Streaming, Karten, Musik und Surfen nutzen alle dieselben drei Schritte – Hotspot, Start Mirroring, Adresse öffnen. Die anderen Anleitungen behandeln Ton, Layout, die Bildschirmuhr und was zu prüfen ist, wenn keine Verbindung zustande kommt.",
  filterAll: "Alle Anleitungen",
  filterVideo: "Video",
  filterEveryday: "Alltag",
  filterCustomise: "Anpassen",
  filterHelp: "Hilfe",
  showMore: "Weitere Anleitungen anzeigen",
  guideCountTemplate: "{shown} von {total} Anleitungen angezeigt",
  guideCountEmpty: "In dieser Kategorie gibt es noch keine Anleitungen.",
  newBadge: "Neu",
  readGuide: "Anleitung lesen →",
  // Pricing section — free to download; membership $0.99/month after
  // a 3-day free trial, or $4.99 once for lifetime.
  pricingKicker: "Preise",
  pricingTitle: "Kostenloser Download.<br/>$0.99/month oder $4.99 einmalig.",
  freePanelTitle: "Was du bekommst",
  freePanelText: "TMirror lässt sich kostenlos aus dem App Store laden. Die Mitgliedschaft kostet $0.99/month nach einem 3-day free trial, oder $4.99 einmalig für immer. Den Monatsplan kannst du jederzeit in den Abo-Einstellungen deines iPhones kündigen. Ohne Mitgliedschaft hast du am ersten Tag 10 minutes gratis, danach 5 minutes gratis pro Tag.",
  fact1Value: "$0.99/month",
  fact1Label: "nach einem 3-day free trial · oder $4.99 einmalig für immer",
  fact2Value: "Kein Dongle",
  fact2Label: "keine Empfänger-App, keine zusätzliche Hardware – nur Personal Hotspot",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone oder iPad, v1.6, 25,4 MB",
  freeCheck1: "Drahtlose Spiegelung in den Tesla-Browser",
  freeCheck2: "Synchronisierte Audiosteuerung über das Browser-Panel",
  freeCheck3: "Anpassbares Layout und Bildschirmuhr (neu in v1.6)",
  tryPanelTitle: "TMirror laden",
  tryPanelText: "Erfordert iOS 16.0 oder neuer. Kostenloser Download im App Store – suche nach “TMirror: Tesla Screen Mirror” oder tippe unten.",
  tryCheck1: "<strong>Kostenloser Download</strong> — ohne Mitgliedschaft 10 minutes gratis am ersten Tag, danach 5 minutes gratis pro Tag",
  tryCheck2: "Funktioniert über den <strong>Personal Hotspot</strong> deines Handys",
  tryCheck3: "Videos bei <strong>geparkt oder beim Laden</strong>; Karten während der Fahrt",
  searchHint: "Suche im App Store nach “TMirror: Tesla Screen Mirror” • tmirror.ldtiger.com",
  // Guide page.
  guideBack: "← Alle Anleitungen",
  wechatTipTitle: "Zum Laden in Safari öffnen",
  wechatTipText: "WeChat kann den App Store nicht öffnen. Tippe oben rechts auf ···, dann auf “In Safari öffnen”, dann auf Laden.",
  wechatTipClose: "Verstanden",
  guideCtaTitle: "Probiere es beim nächsten Laden aus",
  guideCtaText: "Kostenloser Download • iOS 16.0+ • Kein Dongle",
  guideKeepReading: "Weiterlesen",
  // Homepage FAQ.
  faqTitle: "Häufig gestellte Fragen",
  faqQ1: "Ist TMirror wirklich kostenlos?",
  faqA1: "Der Download ist kostenlos, ja. Die Mitgliedschaft kostet $0.99/month nach einem 3-day free trial, oder $4.99 einmalig für immer. Ohne Mitgliedschaft hast du am ersten Tag 10 minutes gratis, danach 5 minutes gratis pro Tag.",
  faqQ2: "Brauche ich einen Dongle oder zusätzliche Hardware?",
  faqA2: "Nein. TMirror spiegelt über den Personal Hotspot deines Handys – keine Empfänger-App, kein Dongle, keine zusätzliche Hardware. Dein Tesla verbindet sich mit dem Hotspot, und du öffnest die in der App angezeigte Adresse im Tesla-Browser.",
  faqQ3: "Kann ich während der Fahrt Videos schauen?",
  faqA3: "Nein. Videos, Filme, Streaming und Websurfen sind nur für geparkt oder beim Laden gedacht. Schau niemals während der Fahrt Video.",
  faqQ4: "Kann ich während der Fahrt Navigation nutzen?",
  faqA4: "Ja – Navigation und Karten können während der Fahrt auf den Tesla-Browser gespiegelt werden. Richte alles ein, bevor du losfährst, und fasse weder dein Handy noch den Browser während der Fahrt an. Halte dich an die örtlichen Verkehrsregeln.",
  faqQ5: "Warum lassen sich manche Videos oder Apps nicht abspielen?",
  faqA5: "Wiedergabe und Tonverfügbarkeit hängen vom Inhalt und der Browserunterstützung ab. Geschützte (DRM-)Inhalte werden in einem Browser möglicherweise gar nicht abgespielt – probiere zuerst ein Video ohne DRM-Schutz, um zu prüfen, ob die Verbindung funktioniert.",
  faqQ6: "Welches iPhone brauche ich – und gibt es TMirror in China?",
  faqA6: "TMirror braucht iOS 16.0 oder neuer auf iPhone oder iPad. Es ist nur im US-App Store erhältlich und nicht im App Store für Festlandchina gelistet.",
};

export type Dict = typeof dict;

export default dict;
