// Spanish strings for the TMirror content site (neutral Latin American Spanish).
//
// Translated from src/i18n/en.ts — same keys, same structure, VALUES only.
// Product / app terms stay EXACTLY as-is in every language: TMirror, Tesla,
// Start Mirroring, Personal Hotspot, App Store, iOS 16.0+, Free,
// tmirror.ldtiger.com.
//
// Use-case split (overrides any blanket parked-only wording):
// - Videos / movies / streaming / web browsing: parked or charging only.
// - Navigation / maps mirroring: can be used while driving.
// - Always: follow local traffic laws, do not touch the phone or the
//   Tesla browser while driving.
//
// Strings containing inline <strong> / <br/> markup are stored as HTML and
// rendered with set:html — tags kept, text around them translated.

export const dict = {
  // Page defaults (Layout falls back to these when a page passes no title).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "Duplica tu iPhone o iPad en el navegador de tu Tesla: videos al cargar, navegación al conducir. Sin dongle ni hardware extra. Descarga gratis.",
  // Header nav + footer.
  navLogoAlt: "Ícono de la app TMirror",
  navGuides: "Guías",
  navHow: "Cómo funciona",
  navPricing: "Precios",
  navGetApp: "Descargar la app",
  footerTagline: "TMirror - Tesla Screen Mirror • Duplica tu iPhone en tu Tesla • tmirror.ldtiger.com",
  footerDownload: "Descargar en App Store",
  footerPrivacy: "Privacidad",
  footerTerms: "Términos de servicio",
  footerMoreApps: "Más apps",
  footerAppSublive: "SubLive — subtítulos en vivo para cualquier video",
  footerAppSnapid: "SnapID — fotos de pasaporte e identificación",
  footerAppShrinkkit: "ShrinkKit — comprime videos en el iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — refleja el iPhone en cualquier navegador",
  footerAppFinderx: "FinderX — archivo nuevo con clic derecho en Finder",
  footerAppStudFinder: "Stud Finder — encuentra montantes y metal en paredes",
  footerAppTools: "Herramientas de subtítulos — convierte y une subtítulos SRT/VTT/ASS",
  // App Store buttons (hero, pricing panel, guide CTA) share these two.
  appStoreAria: "Descargar TMirror en App Store",
  ctaDownloadSmall: "Descargar en",
  ctaDownloadStrong: "App Store",
  // Hero.
  heroIconAlt: "Ícono de la app TMirror",
  heroPill: "iPhone → navegador de Tesla • Sin dongle",
  heroTitle: "TMirror — refleja tu iPhone en el navegador de tu Tesla",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror es una app de iOS que refleja tu iPhone o iPad en el navegador integrado de tu Tesla a través del Personal Hotspot de tu propio teléfono, sin hardware adicional ni adaptador de CarPlay. Mira videos mientras estás estacionado o cargando, y mantén la navegación en la pantalla grande mientras conduces.",
  heroCtaGuides: "Ver las guías ↓",
  heroMetaFree: "Descarga gratis",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Solo Personal Hotspot",
  heroMetaDriving: "Mapas mientras conduces",
  parkedNoteBefore: "Los videos, las películas y la navegación web son solo para ",
  parkedNoteStrong: "cuando el auto está estacionado o cargando",
  parkedNoteAfter: ". La navegación y los mapas se pueden duplicar mientras conduces: respeta las leyes de tránsito locales y no toques el teléfono ni el navegador de Tesla mientras conduces.",
  // Hero visual: phone + Tesla browser mock built from the real screenshots.
  demoAriaLabel: "Demostración de TMirror recreada a partir de las capturas de App Store: el teléfono duplicando su pantalla en el navegador de Tesla",
  demoShotCap: "La pantalla de tu teléfono, en la pantalla de Tesla, por Personal Hotspot.",
  demoStep1Title: "Hotspot activado",
  demoStep1Text: "Activa Personal Hotspot en tu iPhone y conecta tu Tesla a esa red.",
  demoStep2Title: "Proxy activado",
  demoStep2Text: "Activa el interruptor Proxy en TMirror hasta que muestre “Proxy & Hotspot Ready”.",
  demoStep3Title: "Abre https://tmirror.top",
  demoStep3Text: "Escribe https://tmirror.top en el navegador de Tesla y guárdalo en favoritos.",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "Toca Start Mirroring en TMirror.",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "Toca “Start Broadcast” en la ventana emergente de iOS y luego vuelve a la pantalla principal y abre cualquier app.",
  // How it works.
  howKicker: "Cómo funciona",
  howTitle: "Cinco pasos.<br/>Y ya está en la pantalla grande.",
  howSub: "TMirror proyecta tu pantalla de forma inalámbrica por una conexión local: el Personal Hotspot de tu teléfono. No necesitas app receptora, dongle ni hardware adicional. Toma aproximadamente 1 minuto.",
  step1Title: "Activa Personal Hotspot en tu iPhone",
  step1Text: "Ve a <strong>Ajustes → Personal Hotspot</strong> en tu iPhone y activa <strong>“Allow Others to Join”</strong>.",
  step2Title: "Conecta el Wi-Fi de Tesla y marca Mantener conectado",
  step2Text: "Conecta el Wi-Fi de tu Tesla a este hotspot de iPhone y marca <strong>“Remain Connected in Drive”</strong> para que no se corte mientras conduces.",
  step3Title: "Activa el interruptor Proxy en TMirror",
  step3Text: "Activa el interruptor <strong>Proxy</strong> en la pantalla principal de TMirror —toca <strong>Allow</strong> si te pide permiso de VPN la primera vez— y espera hasta que muestre <strong>“Proxy & Hotspot Ready”</strong>.",
  step4Title: "Abre https://tmirror.top en el navegador de Tesla",
  step4Text: "Escribe <strong>https://tmirror.top</strong> en el navegador de tu Tesla y toca el ícono de estrella para guardarlo en favoritos. La dirección es siempre la misma.",
  step5Title: "Toca Start Mirroring y confirma la transmisión",
  step5Text: "Toca <strong>“Start Mirroring”</strong> y luego toca <strong>“Start Broadcast”</strong> en la ventana emergente de iOS. Cuando esté en vivo, vuelve a la pantalla principal y abre Mapas o cualquier app de video.",
  localStreamNote: "Transmisión directa por red local: tu pantalla y tu audio nunca pasan por ningún servidor en la nube.",
  resultTitle: "Míralo en acción",
  resultShot1Caption: "Cine mientras cargas: video en la pantalla de Tesla con el auto estacionado.",
  resultShot2Caption: "Control de audio: el interruptor Audio On de la pantalla principal activa o desactiva el sonido duplicado.",
  // Honest-limits note-box.
  noteTitle: "Lo que TMirror puede y no puede hacer, sin rodeos",
  noteBullet1: "Los videos, las películas, el streaming y la navegación web son solo para <strong>cuando el auto está estacionado o cargando</strong>.",
  noteBullet2: "<strong>La navegación y los mapas se pueden duplicar mientras conduces</strong>, pero no toques el teléfono ni el navegador de Tesla mientras conduces y respeta las leyes de tránsito locales.",
  noteBullet3: "TMirror <strong>no es CarPlay ni Android Auto</strong> ni una app nativa de Tesla: duplica tu teléfono en el navegador de Tesla.",
  noteBullet4: "Es posible que el <strong>contenido protegido (DRM) no se reproduzca</strong>: la reproducción y la disponibilidad de audio varían según el contenido y el soporte del navegador.",
  noteBullet5: "La duplicación muestra <strong>lo que haya en tu teléfono</strong>: el navegador de Tesla es la pantalla. Si el teléfono se bloquea o se cae el hotspot, la imagen se va con él.",
  // Guides section.
  guidesKicker: "Guías paso a paso",
  guidesTitle: "Guías para<br/>como lo usas de verdad",
  guidesSub: "Cine mientras cargas, YouTube, streaming, mapas, música y navegación web usan los mismos cinco pasos: hotspot, Wi-Fi de Tesla, Proxy activado, tmirror.top, Start Broadcast. Las demás guías cubren el sonido, el diseño, el reloj en pantalla y qué revisar cuando no se conecta.",
  filterAll: "Todas las guías",
  filterVideo: "Video",
  filterEveryday: "Todos los días",
  filterCustomise: "Personalizar",
  filterHelp: "Ayuda",
  showMore: "Mostrar más guías",
  guideCountTemplate: "Mostrando {shown} de {total} guías",
  guideCountEmpty: "Aún no hay guías en esta categoría.",
  newBadge: "Nuevo",
  readGuide: "Leer la guía →",
  // Pricing section — free to download; membership $0.99/month after
  // a 3-day free trial, or $0.99 once for lifetime.
  pricingKicker: "Precios",
  pricingTitle: "Descarga gratis.<br/>3 días de prueba gratis, o $0.99 de por vida.",
  freePanelTitle: "Lo que obtienes",
  freePanelText: "TMirror se descarga gratis en App Store. Empieza con un 3-day free trial en el plan mensual ($0.99/month después de la prueba; cancela cuando quieras en los ajustes de suscripción de tu iPhone), o sin suscripción: acceso de por vida por $0.99 una sola vez. Sin membresía, tienes 10 minutes gratis el primer día y luego 5 minutes gratis al día. El temporizador gratuito solo corre mientras estás duplicando activamente.",
  fact1Value: "$0.99 una vez",
  fact1Label: "de por vida · o empieza con 3 días de prueba gratis",
  fact2Value: "Sin dongle",
  fact2Label: "sin app receptora ni hardware adicional: solo Personal Hotspot",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone o iPad, v1.6, 25.4 MB",
  freeCheck1: "Duplicación inalámbrica en el navegador de Tesla",
  freeCheck2: "Control de audio sincronizado desde el panel del navegador",
  freeCheck3: "Diseño ajustable y reloj en pantalla (nuevo en v1.6)",
  tryPanelTitle: "Descargar TMirror",
  tryPanelText: "Requiere iOS 16.0 o posterior. Descarga gratis en App Store: busca “TMirror: Tesla Screen Mirror” o toca el botón.",
  tryCheck1: "<strong>Descarga gratis</strong>: 10 minutes gratis el primer día y luego 5 minutes gratis al día sin membresía",
  tryCheck2: "Funciona con el <strong>Personal Hotspot</strong> de tu teléfono",
  tryCheck3: "Videos con el auto <strong>estacionado o cargando</strong>; mapas mientras conduces",
  searchHint: "Busca “TMirror: Tesla Screen Mirror” en App Store • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "Respuestas rápidas",
  qaTitle: "TMirror, en resumen",
  qa1Q: "¿Cómo reflejo mi iPhone en la pantalla de mi Tesla?",
  qa1A: "Activa Personal Hotspot en tu iPhone con «Allow Others to Join», conecta tu Tesla a ese punto de acceso y marca «Remain Connected in Drive». Después activa el interruptor Proxy en TMirror. Abre https://tmirror.top en el navegador del Tesla, toca Start Mirroring y elige TMirror en la ventana de transmisión de pantalla de iOS. La conexión es local: tu pantalla se transmite por tu propio punto de acceso, nunca por un servidor en la nube.",
  qa2Q: "¿Hay una alternativa a CarPlay para Tesla?",
  qa2A: "Tesla no es compatible con CarPlay, y TMirror no es CarPlay. En su lugar, refleja la pantalla de tu iPhone en el navegador del Tesla, sin adaptador de CarPlay ni hardware adicional. Así cubres las dos cosas que los conductores suelen buscar en CarPlay: navegación en la pantalla grande mientras conduces, y video o música mientras estás estacionado o cargando.",
  qa3Q: "¿Puedo ver YouTube o Netflix en mi Tesla mientras cargo?",
  qa3A: "Sí: mientras estás estacionado o cargando, refleja tu teléfono con TMirror y reproduce YouTube u otra app de video en el teléfono; la imagen y el audio sincronizado aparecen en la pantalla del Tesla. Algunos servicios de streaming bloquean la reproducción en navegadores por la protección DRM: si un servicio se queda en negro, es un límite del servicio, no de la conexión.",
  // Guide page.
  guideBack: "← Todas las guías",
  wechatTipTitle: "Abre en Safari para descargar",
  wechatTipText: "WeChat no puede abrir App Store. Toca ··· arriba a la derecha, luego “Abrir en Safari” y después Descargar.",
  wechatTipClose: "Entendido",
  guideCtaTitle: "Pruébalo la próxima vez que cargues",
  guideCtaText: "Descarga gratis • iOS 16.0+ • Sin dongle",
  guideKeepReading: "Seguir leyendo",
  // Homepage FAQ.
  faqTitle: "Preguntas frecuentes",
  faqQ1: "¿TMirror es realmente gratis?",
  faqA1: "Descargarla, sí. Empieza con un 3-day free trial en el plan mensual ($0.99/month después de la prueba, cancela cuando quieras), o acceso de por vida por $0.99 una sola vez. Sin membresía, tienes 10 minutes gratis el primer día y luego 5 minutes gratis al día. El temporizador gratuito solo corre mientras estás duplicando activamente.",
  faqQ2: "¿Necesito un dongle o hardware adicional?",
  faqA2: "No. TMirror duplica la pantalla por el Personal Hotspot de tu teléfono: sin app receptora, dongle ni hardware adicional. Tu Tesla se conecta al hotspot y abres https://tmirror.top en el navegador de Tesla.",
  faqQ3: "¿Puedo ver videos mientras conduzco?",
  faqA3: "No. Los videos, las películas, el streaming y la navegación web son solo para cuando el auto está estacionado o cargando. Nunca veas videos mientras conduces.",
  faqQ4: "¿Puedo usar la navegación mientras conduzco?",
  faqA4: "Sí: la navegación y los mapas se pueden duplicar en el navegador de Tesla mientras conduces. Configura todo antes de arrancar y no toques el teléfono ni el navegador mientras conduces. Respeta las leyes de tránsito locales.",
  faqQ5: "¿Por qué no se reproducen algunos videos o apps?",
  faqA5: "La reproducción y la disponibilidad de audio varían según el contenido y el soporte del navegador. Es posible que el contenido protegido (DRM) no se reproduzca en un navegador: prueba primero con un video sin protección DRM para comprobar que la conexión funciona.",
  faqQ6: "¿Qué iPhone necesito? ¿Y está TMirror en China?",
  faqA6: "TMirror requiere iOS 16.0 o posterior en iPhone o iPad. Está solo en App Store de EE. UU. y no aparece en App Store de China continental.",
};

export type Dict = typeof dict;

export default dict;
