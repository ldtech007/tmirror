// Chaînes françaises pour le site de contenu TMirror (langue source : anglais).
// Même structure que le site dont celui-ci a été cloné, re-thématisé.
// Les termes produit restent EXACTEMENT tels quels dans toutes les langues :
// TMirror, Tesla, Start Mirroring, Personal Hotspot, App Store, iOS 16.0+,
// Free.
//
// Répartition des usages (correction de l'utilisateur, 2026-12-02 — elle
// remplace la mention « garé uniquement » de l'App Store, qui ne concerne
// que la vidéo) :
// - Vidéos / films / streaming / navigation web : garé ou en charge
//   uniquement.
// - Navigation / cartes : utilisable en conduisant.
// - Toujours : respecter le code de la route, ne pas toucher au téléphone
//   ni au navigateur de la Tesla en conduisant.

export const dict = {
  // Titres par défaut (Layout s'y rabat quand une page ne passe pas de titre).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "Dupliquez votre iPhone ou iPad sur le navigateur Tesla — vidéos en recharge, navigation en conduisant. Sans dongle, sans matériel en plus. Gratuit.",
  // Navigation de l'en-tête + pied de page.
  navLogoAlt: "Icône de l'app TMirror",
  navGuides: "Guides",
  navHow: "Comment ça marche",
  navPricing: "Tarifs",
  navGetApp: "Télécharger l'app",
  footerTagline: "TMirror - Tesla Screen Mirror • Dupliquez votre iPhone sur votre Tesla • tmirror.ldtiger.com",
  footerDownload: "Télécharger sur l'App Store",
  footerPrivacy: "Politique de confidentialité",
  footerTerms: "Conditions d'utilisation",
  footerMoreApps: "Autres apps",
  footerAppSublive: "SubLive — sous-titres en direct pour toute vidéo",
  footerAppSnapid: "SnapID — photos de passeport et d’identité",
  footerAppShrinkkit: "ShrinkKit — compressez vos vidéos sur iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — affichez l’iPhone dans un navigateur",
  footerAppFinderx: "FinderX — nouveau fichier au clic droit dans le Finder",
  footerAppStudFinder: "Stud Finder — trouvez montants et métal dans les murs",
  footerAppTools: "Outils de sous-titres — convertir et fusionner des sous-titres SRT/VTT/ASS",
  // Les boutons App Store (hero, panneau gratuit, CTA des guides) partagent ces deux-là.
  appStoreAria: "Télécharger TMirror sur l'App Store",
  ctaDownloadSmall: "Télécharger sur l'",
  ctaDownloadStrong: "App Store",
  // Hero.
  heroIconAlt: "Icône de l'app TMirror",
  heroPill: "iPhone → navigateur Tesla • Sans dongle",
  heroTitle: "TMirror — reflétez votre iPhone dans le navigateur de votre Tesla",
  heroAppStoreName: "App Store : « TMirror: Tesla Screen Mirror »",
  heroLead: "TMirror: Tesla Screen Mirror est une app iOS qui reflète votre iPhone ou iPad dans le navigateur intégré de votre Tesla via le Personal Hotspot de votre propre téléphone — sans matériel supplémentaire et sans adaptateur CarPlay. Regardez des vidéos à l'arrêt ou pendant la recharge, et gardez la navigation sur le grand écran en conduisant.",
  heroCtaGuides: "Voir les guides ↓",
  heroMetaFree: "Téléchargement gratuit",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Personal Hotspot uniquement",
  heroMetaDriving: "Cartes en conduisant",
  parkedNoteBefore: "Les vidéos, les films et la navigation web sont réservés aux moments où la voiture est ",
  parkedNoteStrong: "garée ou en charge",
  parkedNoteAfter: ". La navigation et les cartes peuvent être affichées en conduisant — respectez le code de la route et ne touchez ni à votre téléphone ni au navigateur de la Tesla en conduisant.",
  // Visuel du hero : maquette téléphone + navigateur Tesla, construite à partir des vraies captures.
  demoAriaLabel: "Démo TMirror recréée à partir des captures de l'App Store : téléphone dupliqué sur le navigateur de la Tesla",
  demoShotCap: "L'écran de votre téléphone, sur l'écran de la Tesla — via le Partage de connexion.",
  demoStep1Title: "Partage de connexion activé",
  demoStep1Text: "Activez le Partage de connexion sur votre iPhone et connectez votre Tesla à celui-ci.",
  demoStep2Title: "Proxy activé",
  demoStep2Text: "Activez l'interrupteur Proxy dans TMirror jusqu'à ce qu'il affiche « Proxy & Hotspot Ready ».",
  demoStep3Title: "Ouvrir https://tmirror.top",
  demoStep3Text: "Saisissez https://tmirror.top dans le navigateur de la Tesla et ajoutez-le aux favoris.",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "Touchez Start Mirroring dans TMirror.",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "Touchez « Start Broadcast » dans la fenêtre contextuelle iOS — puis revenez à l'accueil et ouvrez n'importe quelle app.",
  // Comment ça marche.
  howKicker: "Comment ça marche",
  howTitle: "Cinq étapes.<br/>Puis c'est sur le grand écran.",
  howSub: "TMirror diffuse votre écran sans fil via une connexion locale — le Partage de connexion de votre téléphone. Aucune app réceptrice, aucun dongle ni matériel supplémentaire n'est nécessaire. Environ 1 minute.",
  step1Title: "Activer le Partage de connexion de l'iPhone",
  step1Text: "Allez dans <strong>Réglages → Personal Hotspot</strong> de l'iPhone et activez <strong>« Allow Others to Join »</strong>.",
  step2Title: "Connecter le Wi-Fi de la Tesla et cocher « Rester connecté »",
  step2Text: "Connectez le Wi-Fi de votre Tesla à ce partage de connexion iPhone et cochez <strong>« Remain Connected in Drive »</strong> pour ne pas perdre la connexion en conduisant.",
  step3Title: "Activer l'interrupteur Proxy dans TMirror",
  step3Text: "Activez l'interrupteur <strong>Proxy</strong> sur l'écran d'accueil de TMirror — touchez <strong>Autoriser</strong> si l'autorisation VPN vous est demandée la première fois — et attendez que s'affiche <strong>« Proxy & Hotspot Ready »</strong>.",
  step4Title: "Ouvrir https://tmirror.top dans le navigateur de la Tesla",
  step4Text: "Saisissez <strong>https://tmirror.top</strong> dans le navigateur de votre Tesla et touchez l'icône en étoile pour l'ajouter aux favoris. L'adresse est toujours la même.",
  step5Title: "Toucher Start Mirroring et confirmer la diffusion",
  step5Text: "Touchez <strong>« Start Mirroring »</strong>, puis touchez <strong>« Start Broadcast »</strong> dans la fenêtre contextuelle iOS. Une fois en direct, revenez à l'accueil et ouvrez Cartes ou n'importe quelle app vidéo.",
  localStreamNote: "Diffusion directe sur le réseau local — votre écran et votre son ne passent par aucun serveur cloud.",
  resultTitle: "Voir en action",
  resultShot1Caption: "Cinéma en charge — une vidéo sur l'écran de la Tesla pendant que la voiture est garée.",
  resultShot2Caption: "Contrôle audio — l’interrupteur Audio On de l’écran d’accueil active ou coupe le son dupliqué.",
  // Encadré « limites honnêtes ».
  noteTitle: "Ce que TMirror peut et ne peut pas faire — en clair",
  noteBullet1: "Les vidéos, les films, le streaming et la navigation web sont réservés aux moments où la voiture est <strong>garée ou en charge</strong>.",
  noteBullet2: "La <strong>navigation et les cartes peuvent être affichées en conduisant</strong> — mais ne touchez ni à votre téléphone ni au navigateur de la Tesla en conduisant, et respectez le code de la route.",
  noteBullet3: "TMirror n'est <strong>ni CarPlay ni Android Auto</strong> et n'est pas une app native Tesla — il duplique votre téléphone dans le navigateur de la Tesla.",
  noteBullet4: "Les contenus <strong>protégés (DRM) peuvent ne pas se lire</strong> — la lecture et la disponibilité du son varient selon le contenu et la prise en charge par le navigateur.",
  noteBullet5: "La duplication affiche <strong>tout ce qui est sur votre téléphone</strong> — le navigateur de la Tesla n'est que l'écran. Si le téléphone se verrouille ou si le partage de connexion coupe, l'image disparaît avec.",
  // Section des guides.
  guidesKicker: "Guides pratiques",
  guidesTitle: "Des guides pour<br/>vos usages réels",
  guidesSub: "Cinéma en charge, YouTube, streaming, cartes, musique et navigation web reposent tous sur les mêmes cinq étapes — partage de connexion, Wi-Fi de la Tesla, Proxy activé, tmirror.top, Start Broadcast. Les autres guides couvrent le son, la mise en page, l'horloge à l'écran et ce qu'il faut vérifier quand la connexion ne se fait pas.",
  filterAll: "Tous les guides",
  filterVideo: "Vidéo",
  filterEveryday: "Quotidien",
  filterCustomise: "Personnaliser",
  filterHelp: "Aide",
  showMore: "Afficher plus de guides",
  guideCountTemplate: "Affichage de {shown} guides sur {total}",
  guideCountEmpty: "Aucun guide dans cette catégorie pour l'instant.",
  newBadge: "Nouveau",
  readGuide: "Lire le guide →",
  // Section tarifs — téléchargement gratuit ; abonnement $0.99/month
  // après un 3-day free trial, ou $0.99 une fois, à vie.
  pricingKicker: "Tarifs",
  pricingTitle: "Téléchargement gratuit.<br/>3 jours d'essai gratuit, ou $0.99 à vie.",
  freePanelTitle: "Ce que vous obtenez",
  freePanelText: "TMirror se télécharge gratuitement sur l'App Store. Commencez par un 3-day free trial avec le forfait mensuel ($0.99/month après l'essai, résiliable à tout moment dans les réglages d'abonnement de votre iPhone), ou sans abonnement : $0.99 en une fois, à vie. Sans abonnement, vous avez 10 minutes gratuites le premier jour, puis 5 minutes gratuites par jour. Le minuteur gratuit ne tourne que pendant la duplication active.",
  fact1Value: "$0.99 en une fois",
  fact1Label: "à vie · ou d'abord 3 jours d'essai gratuit",
  fact2Value: "Sans dongle",
  fact2Label: "sans app réceptrice, sans matériel supplémentaire — Partage de connexion uniquement",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone ou iPad, v1.6, 25,4 Mo",
  freeCheck1: "Duplication sans fil dans le navigateur de la Tesla",
  freeCheck2: "Son synchronisé, contrôlé depuis le panneau du navigateur",
  freeCheck3: "Mise en page réglable et horloge à l'écran (nouveauté de la v1.6)",
  tryPanelTitle: "Télécharger TMirror",
  tryPanelText: "Nécessite iOS 16.0 ou version ultérieure. Téléchargement gratuit sur l'App Store — recherchez « TMirror: Tesla Screen Mirror » ou touchez ci-dessous.",
  tryCheck1: "<strong>Téléchargement gratuit</strong> — 10 minutes gratuites le premier jour, puis 5 minutes gratuites par jour sans abonnement",
  tryCheck2: "Fonctionne via le <strong>Personal Hotspot</strong> de votre téléphone",
  tryCheck3: "Vidéos quand la voiture est <strong>garée ou en charge</strong> ; cartes en conduisant",
  searchHint: "Recherchez « TMirror: Tesla Screen Mirror » sur l'App Store • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "Réponses rapides",
  qaTitle: "TMirror, en bref",
  qa1Q: "Comment refléter mon iPhone sur l'écran de ma Tesla ?",
  qa1A: "Activez le Personal Hotspot de votre iPhone avec « Allow Others to Join », connectez votre Tesla à ce point d'accès et cochez « Remain Connected in Drive ». Activez ensuite l'interrupteur Proxy dans TMirror. Ouvrez https://tmirror.top dans le navigateur de la Tesla, touchez Start Mirroring, puis choisissez TMirror dans la fenêtre de diffusion d'écran iOS. La connexion est locale : votre écran passe par votre propre point d'accès, jamais par un serveur cloud.",
  qa2Q: "Existe-t-il une alternative à CarPlay pour Tesla ?",
  qa2A: "Tesla ne prend pas CarPlay en charge, et TMirror n'est pas CarPlay. À la place, il reflète l'écran de votre iPhone dans le navigateur de la Tesla — sans adaptateur CarPlay et sans matériel supplémentaire. Cela couvre les deux usages que les conducteurs attendent de CarPlay : la navigation sur le grand écran en conduisant, et la vidéo ou la musique à l'arrêt ou pendant la recharge.",
  qa3Q: "Puis-je regarder YouTube ou Netflix dans ma Tesla pendant la recharge ?",
  qa3A: "Oui — à l'arrêt ou pendant la recharge, reflétez votre téléphone avec TMirror et lancez YouTube ou une autre app vidéo sur le téléphone ; l'image et le son synchronisé s'affichent sur l'écran de la Tesla. Certains services de streaming bloquent la lecture dans un navigateur à cause de la protection DRM : si un service reste noir, c'est une limite du service, pas de la connexion.",
  // Page d'un guide.
  guideBack: "← Tous les guides",
  wechatTipTitle: "Ouvrez dans Safari pour télécharger",
  wechatTipText: "WeChat ne peut pas ouvrir l'App Store. Touchez ··· en haut à droite, puis « Ouvrir dans Safari », puis Télécharger.",
  wechatTipClose: "Compris",
  guideCtaTitle: "Essayez à la prochaine recharge",
  guideCtaText: "Téléchargement gratuit • iOS 16.0+ • Sans dongle",
  guideKeepReading: "Continuer la lecture",
  // FAQ de la page d'accueil.
  faqTitle: "Questions fréquentes",
  faqQ1: "TMirror est-il vraiment gratuit ?",
  faqA1: "Le téléchargement est gratuit, oui. Commencez par un 3-day free trial avec le forfait mensuel ($0.99/month après l'essai, résiliable à tout moment), ou $0.99 en une fois, à vie. Sans abonnement, vous avez 10 minutes gratuites le premier jour, puis 5 minutes gratuites par jour. Le minuteur gratuit ne tourne que pendant la duplication active.",
  faqQ2: "Ai-je besoin d'un dongle ou de matériel supplémentaire ?",
  faqA2: "Non. TMirror duplique l'écran via le Partage de connexion de votre téléphone — sans app réceptrice, sans dongle ni matériel supplémentaire. Votre Tesla se connecte au partage de connexion, et vous ouvrez https://tmirror.top dans le navigateur de la Tesla.",
  faqQ3: "Puis-je regarder des vidéos en conduisant ?",
  faqA3: "Non. Les vidéos, les films, le streaming et la navigation web sont réservés aux moments où la voiture est garée ou en charge. Ne regardez jamais de vidéo en conduisant.",
  faqQ4: "Puis-je utiliser la navigation en conduisant ?",
  faqA4: "Oui — la navigation et les cartes peuvent être affichées sur le navigateur de la Tesla en conduisant. Préparez tout avant de partir, et ne touchez ni à votre téléphone ni au navigateur en conduisant. Respectez le code de la route.",
  faqQ5: "Pourquoi certaines vidéos ou apps ne se lisent-elles pas ?",
  faqA5: "La lecture et la disponibilité du son varient selon le contenu et la prise en charge par le navigateur. Les contenus protégés (DRM) peuvent ne pas se lire du tout dans un navigateur — essayez d'abord une vidéo non protégée par DRM pour vérifier que la connexion fonctionne.",
  faqQ6: "Quel iPhone me faut-il — et TMirror est-il disponible en Chine ?",
  faqA6: "TMirror nécessite iOS 16.0 ou version ultérieure sur iPhone ou iPad. Il n'est disponible que sur l'App Store américain et n'est pas proposé sur l'App Store de Chine continentale.",
};

export type Dict = typeof dict;

export default dict;
