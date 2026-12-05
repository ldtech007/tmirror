// Strings em português brasileiro para o site de conteúdo do TMirror
// (idioma de origem: inglês).
// Termos do produto ficam EXATAMENTE como estão em todos os idiomas: TMirror, Tesla,
// Start Mirroring, Personal Hotspot, App Store, iOS 16.0+, Free.
//
// Divisão de uso (correção do usuário, 2026-12-02 — substitui a frase genérica
// "somente estacionado" da App Store, que vale apenas para vídeo):
// - Vídeos / filmes / streaming / navegação na web: somente estacionado ou carregando.
// - Navegação / mapas espelhados: podem ser usados dirigindo.
// - Sempre: siga as leis de trânsito locais, não toque no celular nem no
//   navegador do Tesla enquanto dirige.

export const dict = {
  // Padrões de página (o Layout usa estes quando a página não passa um título).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "Espelhe seu iPhone ou iPad no navegador do Tesla — vídeos ao carregar, navegação ao dirigir. Sem dongle, sem hardware extra. Download grátis.",
  // Navegação do cabeçalho + rodapé.
  navLogoAlt: "Ícone do app TMirror",
  navGuides: "Guias",
  navHow: "Como funciona",
  navPricing: "Preços",
  navGetApp: "Baixar o app",
  footerTagline: "TMirror - Tesla Screen Mirror • Espelhe o iPhone no Tesla • tmirror.ldtiger.com",
  footerDownload: "Baixar na App Store",
  footerPrivacy: "Política de Privacidade",
  footerTerms: "Termos de Serviço",
  // Botões da App Store (herói, painel gratuito e CTA dos guias) compartilham estes dois.
  appStoreAria: "Baixar o TMirror na App Store",
  ctaDownloadSmall: "Baixar na",
  ctaDownloadStrong: "App Store",
  // Herói.
  heroIconAlt: "Ícone do app TMirror",
  heroPill: "iPhone → navegador do Tesla • Sem dongle",
  heroTitle: "TMirror — espelhe seu iPhone no navegador do seu Tesla",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror é um app de iOS que espelha seu iPhone ou iPad no navegador integrado do seu Tesla pelo Personal Hotspot do seu próprio telefone — sem hardware extra e sem adaptador de CarPlay. Assista a vídeos estacionado ou carregando e mantenha a navegação na tela grande enquanto dirige.",
  heroCtaGuides: "Ver os guias ↓",
  heroMetaFree: "Download grátis",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Só Personal Hotspot",
  heroMetaDriving: "Mapas dirigindo",
  parkedNoteBefore: "Vídeos, filmes e navegação na web são para ",
  parkedNoteStrong: "somente estacionado ou carregando",
  parkedNoteAfter: ". Navegação e mapas podem ser espelhados enquanto você dirige — siga as leis de trânsito locais e não toque no celular nem no navegador do Tesla enquanto dirige.",
  // Visual do herói: mock de celular + navegador do Tesla recriado a partir das capturas reais.
  demoAriaLabel: "Demonstração do TMirror recriada a partir das capturas da App Store: celular espelhando para o navegador do Tesla",
  demoShotCap: "A tela do seu celular, na tela do Tesla — via Personal Hotspot.",
  demoStep1Title: "Hotspot ligado",
  demoStep1Text: "Ative o Personal Hotspot no seu iPhone e conecte o Tesla a ele.",
  demoStep2Title: "Proxy ligado",
  demoStep2Text: "Ligue o botão Proxy no TMirror até aparecer “Proxy & Hotspot Ready”.",
  demoStep3Title: "Abra https://tmirror.top",
  demoStep3Text: "Digite https://tmirror.top no navegador do Tesla e salve nos favoritos.",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "Toque em Start Mirroring no TMirror.",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "Toque em “Start Broadcast” no pop-up do iOS — depois volte para a Tela de Início e abra qualquer app.",
  // Como funciona.
  howKicker: "Como funciona",
  howTitle: "Cinco passos.<br/>E já está na tela grande.",
  howSub: "O TMirror transmite sua tela sem fio por uma conexão local — o Personal Hotspot do seu celular. Sem app receptor extra, dongle ou hardware necessário. Leva cerca de 1 minuto.",
  step1Title: "Ative o Personal Hotspot do iPhone",
  step1Text: "Vá em <strong>Ajustes → Personal Hotspot</strong> no iPhone e ative <strong>“Allow Others to Join”</strong>.",
  step2Title: "Conecte o Wi-Fi do Tesla e marque Manter Conectado",
  step2Text: "Conecte o Wi-Fi do seu Tesla a esse hotspot do iPhone e marque <strong>“Remain Connected in Drive”</strong> para não perder a conexão enquanto dirige.",
  step3Title: "Ligue o botão Proxy no TMirror",
  step3Text: "Ligue o botão <strong>Proxy</strong> na tela inicial do TMirror — toque em <strong>Permitir</strong> se for pedida a permissão de VPN na primeira vez — e espere aparecer <strong>“Proxy & Hotspot Ready”</strong>.",
  step4Title: "Abra https://tmirror.top no navegador do Tesla",
  step4Text: "Digite <strong>https://tmirror.top</strong> no navegador do seu Tesla e toque no ícone de estrela para salvar nos favoritos. O endereço é sempre o mesmo.",
  step5Title: "Toque em Start Mirroring e confirme a transmissão",
  step5Text: "Toque em <strong>“Start Mirroring”</strong> e depois toque em <strong>“Start Broadcast”</strong> no pop-up do iOS. Quando estiver ao vivo, volte para a Tela de Início e abra o Mapas ou qualquer app de vídeo.",
  localStreamNote: "Transmissão direta pela rede local — sua tela e seu áudio nunca passam por nenhum servidor na nuvem.",
  resultTitle: "Veja na prática",
  resultShot1Caption: "Cinema no carregamento — vídeo na tela do Tesla enquanto estacionado.",
  resultShot2Caption: "Controle de áudio — o interruptor Audio On na tela inicial ativa ou desativa o som espelhado.",
  // Caixa de limites honestos.
  noteTitle: "O que o TMirror pode e não pode fazer — sem rodeios",
  noteBullet1: "Vídeos, filmes, streaming e navegação na web são para <strong>somente estacionado ou carregando</strong>.",
  noteBullet2: "<strong>Navegação e mapas podem ser espelhados enquanto você dirige</strong> — mas não toque no celular nem no navegador do Tesla enquanto dirige, e siga as leis de trânsito locais.",
  noteBullet3: "O TMirror <strong>não é CarPlay nem Android Auto</strong> e não é um app nativo do Tesla — ele espelha o seu celular no navegador do Tesla.",
  noteBullet4: "<strong>Conteúdo protegido (DRM) pode não reproduzir</strong> — a reprodução e a disponibilidade de áudio variam conforme o conteúdo e o suporte do navegador.",
  noteBullet5: "O espelhamento mostra <strong>o que estiver na tela do seu celular</strong> — o navegador do Tesla é a tela. Se o celular bloquear ou o hotspot cair, a imagem cai junto.",
  // Seção de guias.
  guidesKicker: "Guias de uso",
  guidesTitle: "Guias para<br/>como você realmente usa",
  guidesSub: "Cinema no carregamento, YouTube, streaming, mapas, música e navegação usam os mesmos cinco passos — hotspot, Wi-Fi do Tesla, Proxy ligado, tmirror.top, Start Broadcast. Os outros guias tratam de som, layout, relógio na tela e o que verificar quando não conectar.",
  filterAll: "Todos os guias",
  filterVideo: "Vídeo",
  filterEveryday: "Dia a dia",
  filterCustomise: "Personalizar",
  filterHelp: "Ajuda",
  showMore: "Mostrar mais guias",
  guideCountTemplate: "Mostrando {shown} de {total} guias",
  guideCountEmpty: "Ainda não há guias nesta categoria.",
  newBadge: "Novo",
  readGuide: "Ler o guia →",
  // Seção de preços — download grátis; assinatura $0.99/month após
  // um 3-day free trial, ou $4.99 uma única vez, para sempre.
  pricingKicker: "Preços",
  pricingTitle: "Download grátis.<br/>$0.99/month ou $4.99 para sempre.",
  freePanelTitle: "O que você ganha",
  freePanelText: "O TMirror é gratuito para baixar na App Store. A assinatura custa $0.99/month depois de um 3-day free trial, ou $4.99 uma única vez, para sempre. Você pode cancelar o plano mensal quando quiser nas configurações de assinatura do iPhone. Sem assinatura, você tem 10 minutes grátis no primeiro dia e depois 5 minutes grátis por dia. O temporizador gratuito só roda durante o espelhamento ativo.",
  fact1Value: "$0.99/month",
  fact1Label: "depois de um 3-day free trial · ou $4.99 uma única vez, para sempre",
  fact2Value: "Sem dongle",
  fact2Label: "sem app receptor, sem hardware extra — só Personal Hotspot",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone ou iPad, v1.6, 25.4 MB",
  freeCheck1: "Espelhamento sem fio no navegador do Tesla",
  freeCheck2: "Controle de áudio sincronizado no painel do navegador",
  freeCheck3: "Layout ajustável e relógio na tela (novo na v1.6)",
  tryPanelTitle: "Baixar o TMirror",
  tryPanelText: "Requer iOS 16.0 ou posterior. Download grátis na App Store — busque “TMirror: Tesla Screen Mirror” ou toque abaixo.",
  tryCheck1: "<strong>Download grátis</strong> — 10 minutes grátis no primeiro dia e depois 5 minutes grátis por dia sem assinatura",
  tryCheck2: "Funciona pelo <strong>Personal Hotspot</strong> do seu celular",
  tryCheck3: "Vídeos enquanto estiver <strong>estacionado ou carregando</strong>; mapas dirigindo",
  searchHint: "Busque “TMirror: Tesla Screen Mirror” na App Store • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "Respostas rápidas",
  qaTitle: "TMirror, em resumo",
  qa1Q: "Como espelho meu iPhone na tela do meu Tesla?",
  qa1A: "Ative o Personal Hotspot no iPhone com “Allow Others to Join”, conecte seu Tesla a esse hotspot e marque “Remain Connected in Drive”. Depois, ligue o botão Proxy no TMirror. Abra https://tmirror.top no navegador do Tesla, toque em Start Mirroring e escolha TMirror no pop-up de transmissão de tela do iOS. A conexão é local: sua tela é transmitida pelo seu próprio hotspot, nunca por um servidor na nuvem.",
  qa2Q: "Existe uma alternativa ao CarPlay para Tesla?",
  qa2A: "O Tesla não tem suporte a CarPlay, e o TMirror não é CarPlay. Em vez disso, ele espelha a tela do seu iPhone no navegador do Tesla — sem adaptador de CarPlay e sem hardware extra. Isso cobre as duas coisas que os motoristas geralmente querem do CarPlay: navegação na tela grande enquanto dirige e vídeo ou música estacionado ou carregando.",
  qa3Q: "Posso assistir ao YouTube ou à Netflix no meu Tesla enquanto carrega?",
  qa3A: "Sim — estacionado ou carregando, espelhe seu telefone com o TMirror e reproduza o YouTube ou outro app de vídeo no telefone; a imagem e o áudio sincronizado aparecem na tela do Tesla. Alguns serviços de streaming bloqueiam a reprodução no navegador por causa da proteção DRM: se um serviço ficar preto, o limite é do serviço, não da conexão.",
  // Página do guia.
  guideBack: "← Todos os guias",
  wechatTipTitle: "Abra no Safari para baixar",
  wechatTipText: "O WeChat não consegue abrir a App Store. Toque em ··· no canto superior direito, depois em “Abrir no Safari” e toque em Baixar.",
  wechatTipClose: "Entendi",
  guideCtaTitle: "Teste na próxima vez que carregar",
  guideCtaText: "Download grátis • iOS 16.0+ • Sem dongle",
  guideKeepReading: "Continue lendo",
  // FAQ da página inicial.
  faqTitle: "Perguntas frequentes",
  faqQ1: "O TMirror é mesmo grátis?",
  faqA1: "Baixar, sim. A assinatura custa $0.99/month depois de um 3-day free trial, ou $4.99 uma única vez, para sempre. Sem assinatura, você tem 10 minutes grátis no primeiro dia e depois 5 minutes grátis por dia. O temporizador gratuito só roda durante o espelhamento ativo.",
  faqQ2: "Preciso de dongle ou hardware extra?",
  faqA2: "Não. O TMirror espelha pelo Personal Hotspot do seu celular — sem app receptor, dongle ou hardware extra. O Tesla se conecta ao hotspot, e você abre https://tmirror.top no navegador do Tesla.",
  faqQ3: "Posso assistir a vídeos enquanto dirijo?",
  faqA3: "Não. Vídeos, filmes, streaming e navegação na web são para estacionado ou carregando apenas. Nunca assista a vídeos enquanto dirige.",
  faqQ4: "Posso usar a navegação enquanto dirijo?",
  faqA4: "Sim — navegação e mapas podem ser espelhados no navegador do Tesla enquanto você dirige. Configure tudo antes de sair dirigindo e não toque no celular nem no navegador enquanto dirige. Siga as leis de trânsito locais.",
  faqQ5: "Por que alguns vídeos ou apps não reproduzem?",
  faqA5: "A reprodução e a disponibilidade de áudio variam conforme o conteúdo e o suporte do navegador. Conteúdo protegido (DRM) pode não reproduzir em um navegador — teste primeiro um vídeo sem proteção DRM para verificar se a conexão funciona.",
  faqQ6: "De qual iPhone eu preciso — e o TMirror está na China?",
  faqA6: "O TMirror precisa de iOS 16.0 ou posterior no iPhone ou iPad. Ele está apenas na App Store dos EUA e não está listado na App Store da China continental.",
};

export type Dict = typeof dict;

export default dict;
