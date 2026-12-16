// TMirror 콘텐츠 사이트 한국어 문자열 (영어 원본 src/i18n/en.ts를 번역한 것).
// 값만 번역했어요. 키와 구조, export 형태는 영어 원본과 동일합니다.
// <strong> / <br/> 태그가 들어 있는 문자열은 set:html로 렌더링돼요 —
// 태그를 그대로 두고 태그 주변의 텍스트만 번역했어요.
// 제품·앱 용어는 모든 언어에서 정확히 그대로 유지해요:
// TMirror, Tesla, Start Mirroring, Personal Hotspot, App Store,
// iOS 16.0+, Free, tmirror.ldtiger.com.
//
// 사용 구분 (2026-12-02 사용자 교정 — 영상에만 적용되는 App Store의
// 일괄 주차 전용 문구보다 우선해요):
// - 영상 / 영화 / 스트리밍 / 웹 브라우징: 주차 또는 충전 중일 때만.
// - 내비게이션 / 지도 미러링: 운전 중에도 사용할 수 있어요.
// - 항상: 현지 교통 법규를 따르고 운전 중에는 휴대폰이나
//   Tesla 브라우저를 만지지 마세요.

export const dict = {
  // 페이지 기본값 (페이지가 제목을 넘기지 않을 때 Layout이 이 값을 사용해요).
  defaultTitle: "TMirror - Tesla Screen Mirror",
  defaultDescription: "iPhone 또는 iPad 화면을 Tesla 내장 브라우저에 미러링하세요 — 충전 중에는 영상, 운전 중에는 내비게이션. 동글이나 별도 하드웨어가 필요 없습니다. 무료 다운로드.",
  // 헤더 내비게이션 + 푸터.
  navLogoAlt: "TMirror 앱 아이콘",
  navGuides: "가이드",
  navHow: "사용 방법",
  navPricing: "요금",
  navGetApp: "앱 다운로드",
  footerTagline: "TMirror - Tesla Screen Mirror • iPhone을 Tesla에 미러링 • tmirror.ldtiger.com",
  footerDownload: "App Store에서 다운로드",
  footerPrivacy: "개인정보처리방침",
  footerTerms: "이용약관",
  footerMoreApps: "다른 앱",
  footerAppSublive: "SubLive — 모든 동영상 실시간 자막",
  footerAppSnapid: "SnapID — 여권·증명사진",
  footerAppShrinkkit: "ShrinkKit — iPhone에서 동영상 압축",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhone을 브라우저에 미러링",
  footerAppFinderx: "FinderX — Mac Finder 우클릭 새 파일",
  footerAppStudFinder: "Stud Finder — 벽 속 기둥·금속 찾기",
  footerAppTools: "자막 도구 — SRT/VTT/ASS 자막 변환·병합",
  // App Store 버튼 (히어로, 무료 패널, 가이드 CTA가 이 두 개를 공유해요).
  appStoreAria: "App Store에서 TMirror 다운로드",
  ctaDownloadSmall: "App Store에서",
  ctaDownloadStrong: "다운로드",
  // 히어로.
  heroIconAlt: "TMirror 앱 아이콘",
  heroPill: "iPhone → Tesla 브라우저 • 동글 없음",
  heroTitle: "TMirror — iPhone을 Tesla 브라우저로 미러링",
  heroAppStoreName: "App Store: “TMirror: Tesla Screen Mirror”",
  heroLead: "TMirror: Tesla Screen Mirror는 iPhone 또는 iPad를 Tesla 내장 브라우저로 미러링하는 iOS 앱입니다. 연결은 휴대폰 자체의 Personal Hotspot을 통하며, 추가 하드웨어나 CarPlay 어댑터가 필요 없습니다. 주차 중이나 충전 중에는 영상을 보고, 운전 중에는 내비게이션을 큰 화면에 띄우세요.",
  heroCtaGuides: "가이드 보기 ↓",
  heroMetaFree: "무료 다운로드",
  heroMetaIos: "iOS 16.0+",
  heroMetaHotspot: "Personal Hotspot만 사용",
  heroMetaDriving: "운전 중에는 지도",
  parkedNoteBefore: "영상, 영화, 웹 브라우징은 ",
  parkedNoteStrong: "주차 또는 충전 중일 때만",
  parkedNoteAfter: " 이용할 수 있습니다. 내비게이션과 지도는 운전 중에도 미러링할 수 있습니다 — 현지 교통 법규를 따르고 운전 중에는 휴대폰이나 Tesla 브라우저를 만지지 마세요.",
  // 히어로 비주얼: 실제 스크린샷을 바탕으로 만든 휴대폰 + Tesla 브라우저 모형.
  demoAriaLabel: "App Store 스크린샷을 바탕으로 재현한 TMirror 데모: 휴대폰 미러링이 Tesla 브라우저에 표시됩니다",
  demoShotCap: "휴대폰 화면이 Tesla 디스플레이에 — Personal Hotspot을 통해.",
  demoStep1Title: "핫스팟 켜기",
  demoStep1Text: "iPhone에서 Personal Hotspot을 켜고 Tesla를 연결하세요.",
  demoStep2Title: "Proxy 켜기",
  demoStep2Text: "TMirror에서 Proxy 스위치를 켜고 “Proxy & Hotspot Ready”가 표시될 때까지 기다리세요.",
  demoStep3Title: "https://tmirror.top 열기",
  demoStep3Text: "Tesla 브라우저에 https://tmirror.top을 입력하고 북마크하세요.",
  demoStep4Title: "Start Mirroring",
  demoStep4Text: "TMirror에서 Start Mirroring을 탭하세요.",
  demoStep5Title: "Start Broadcast",
  demoStep5Text: "iOS 팝업에서 “Start Broadcast”를 탭하세요. 그런 다음 홈으로 돌아가 원하는 앱을 여세요.",
  // 사용 방법.
  howKicker: "사용 방법",
  howTitle: "다섯 단계.<br/>그리고 큰 화면으로.",
  howSub: "TMirror는 로컬 연결, 즉 휴대폰의 Personal Hotspot을 통해 화면을 무선으로 전송합니다. 별도의 수신 앱, 동글, 하드웨어가 필요 없습니다. 약 1분이면 됩니다.",
  step1Title: "iPhone Personal Hotspot 켜기",
  step1Text: "iPhone의 <strong>설정 → Personal Hotspot</strong>에서 <strong>“Allow Others to Join”</strong>을 켜세요.",
  step2Title: "Tesla Wi-Fi 연결 및 연결 유지 확인",
  step2Text: "Tesla의 Wi-Fi를 이 iPhone 핫스팟에 연결하고, 운전 중에 끊기지 않도록 <strong>“Remain Connected in Drive”</strong>를 체크하세요.",
  step3Title: "TMirror에서 Proxy 스위치 켜기",
  step3Text: "TMirror 홈 화면의 <strong>Proxy</strong> 스위치를 켜세요. 처음 사용할 때 VPN 권한을 묻는 메시지가 나오면 <strong>Allow</strong>를 탭하고, <strong>“Proxy & Hotspot Ready”</strong>가 표시될 때까지 기다리세요.",
  step4Title: "Tesla 브라우저에서 https://tmirror.top 열기",
  step4Text: "Tesla 브라우저에 <strong>https://tmirror.top</strong>을 입력하고 별 아이콘을 탭해 북마크하세요. 주소는 항상 같습니다.",
  step5Title: "Start Mirroring을 탭하고 브로드캐스트 확인하기",
  step5Text: "<strong>“Start Mirroring”</strong>을 탭한 뒤 iOS 팝업에서 <strong>“Start Broadcast”</strong>를 탭하세요. 라이브가 되면 홈으로 돌아가 지도나 영상 앱을 여세요.",
  localStreamNote: "로컬 네트워크 직접 스트리밍 — 화면과 오디오가 클라우드 서버를 전혀 거치지 않습니다.",
  resultTitle: "실제 사용 화면",
  resultShot1Caption: "충전 중 영화관 — 주차 중에 Tesla 디스플레이에서 영상을 봅니다.",
  resultShot2Caption: "오디오 조절 — 홈 화면의 Audio On 스위치로 미러링 사운드를 켜고 끌 수 있습니다.",
  // 솔직한 한계 안내 박스.
  noteTitle: "TMirror가 할 수 있는 일과 없는 일 — 있는 그대로",
  noteBullet1: "영상, 영화, 스트리밍, 웹 브라우징은 <strong>주차 또는 충전 중일 때만</strong> 이용할 수 있습니다.",
  noteBullet2: "<strong>내비게이션과 지도는 운전 중에도 미러링할 수 있습니다</strong> — 단, 운전 중에는 휴대폰이나 Tesla 브라우저를 만지지 말고 현지 교통 법규를 따르세요.",
  noteBullet3: "TMirror는 <strong>CarPlay나 Android Auto가 아니며</strong> Tesla 전용 앱도 아닙니다 — 휴대폰 화면을 Tesla 브라우저에 미러링하는 앱입니다.",
  noteBullet4: "<strong>보호된(DRM) 콘텐츠는 재생되지 않을 수 있습니다</strong> — 재생 및 오디오 지원 여부는 콘텐츠와 브라우저 지원에 따라 다릅니다.",
  noteBullet5: "미러링은 <strong>휴대폰에 보이는 그대로</strong>를 보여줍니다 — Tesla 브라우저는 디스플레이일 뿐입니다. 휴대폰이 잠기거나 핫스팟이 끊기면 화면도 함께 사라집니다.",
  // 가이드 섹션.
  guidesKicker: "사용 가이드",
  guidesTitle: "실제 사용 방식에<br/>맞춘 가이드",
  guidesSub: "충전 중 영화, YouTube, 스트리밍, 지도, 음악, 브라우징 모두 같은 다섯 단계로 사용합니다 — 핫스팟, Tesla Wi-Fi, Proxy 켜기, tmirror.top, Start Broadcast. 다른 가이드에서는 사운드, 레이아웃, 화면 시계, 연결이 안 될 때 확인할 사항을 다룹니다.",
  filterAll: "전체 가이드",
  filterVideo: "영상",
  filterEveryday: "일상",
  filterCustomise: "꾸미기",
  filterHelp: "도움말",
  showMore: "가이드 더 보기",
  guideCountTemplate: "{total}개 가이드 중 {shown}개 표시 중",
  guideCountEmpty: "이 카테고리에는 아직 가이드가 없습니다.",
  newBadge: "신규",
  readGuide: "가이드 읽기 →",
  // 요금 섹션 — 무료 다운로드; 멤버십은 3-day free trial 후 $0.99/month,
  // 또는 $0.99 평생 이용.
  pricingKicker: "요금",
  pricingTitle: "무료 다운로드.<br/>3일 무료 체험, 또는 $0.99 평생 이용.",
  freePanelTitle: "제공 내용",
  freePanelText: "TMirror는 App Store에서 무료로 다운로드할 수 있습니다. 먼저 월간 요금제의 3-day free trial로 무료로 체험할 수 있습니다(체험 후 $0.99/month, iPhone 구독 설정에서 언제든 해지 가능). 구독 없이 $0.99 한 번 결제로 평생 이용할 수도 있습니다. 멤버십이 없어도 첫날 10 minutes, 이후 매일 5 minutes 무료로 이용할 수 있습니다. 무료 타이머는 실제로 미러링하는 동안에만 흘러갑니다.",
  fact1Value: "$0.99 한 번",
  fact1Label: "한 번 결제로 평생 이용 · 또는 3일 무료 체험부터",
  fact2Value: "동글 없음",
  fact2Label: "수신 앱 없음, 별도 하드웨어 없음 — Personal Hotspot만 사용",
  fact3Value: "iOS 16.0+",
  fact3Label: "iPhone 또는 iPad, v1.6, 25.4 MB",
  freeCheck1: "Tesla 브라우저로 무선 미러링",
  freeCheck2: "브라우저 패널에서 동기화된 오디오 조절",
  freeCheck3: "조절 가능한 레이아웃과 화면 시계(v1.6 신규)",
  tryPanelTitle: "TMirror 다운로드",
  tryPanelText: "iOS 16.0 이상이 필요합니다. App Store에서 무료 다운로드 — “TMirror: Tesla Screen Mirror”를 검색하거나 아래를 탭하세요.",
  tryCheck1: "<strong>무료 다운로드</strong> — 멤버십 없이도 첫날 10 minutes, 이후 매일 5 minutes 무료",
  tryCheck2: "휴대폰의 <strong>Personal Hotspot</strong>으로 동작합니다",
  tryCheck3: "<strong>주차 또는 충전 중</strong>에는 영상, 운전 중에는 지도",
  searchHint: "App Store에서 “TMirror: Tesla Screen Mirror” 검색 • tmirror.ldtiger.com",
  // Quick answers (added 2026-12-05 for GEO entity building).
  qaKicker: "빠른 답변",
  qaTitle: "TMirror 한눈에 보기",
  qa1Q: "iPhone을 Tesla 화면으로 미러링하려면 어떻게 하나요?",
  qa1A: "iPhone에서 Personal Hotspot을 켜고 “Allow Others to Join”을 활성화한 뒤, Tesla를 그 핫스팟에 연결하고 “Remain Connected in Drive”에 체크하세요. 그런 다음 TMirror의 Proxy 스위치를 켭니다. Tesla 브라우저에서 https://tmirror.top 을 열고 Start Mirroring을 탭한 뒤, iOS 화면 방송 팝업에서 TMirror를 선택하면 됩니다. 연결은 로컬 방식이라 화면이 내 핫스팟을 통해 전송되고 클라우드 서버를 거치지 않습니다.",
  qa2Q: "Tesla에서 CarPlay를 대체할 방법이 있나요?",
  qa2A: "Tesla는 CarPlay를 지원하지 않고, TMirror도 CarPlay가 아닙니다. 대신 iPhone 화면을 Tesla 브라우저로 미러링합니다. CarPlay 어댑터도 추가 하드웨어도 필요 없습니다. 운전자가 CarPlay에서 보통 원하는 두 가지, 즉 운전 중 큰 화면 내비게이션과 주차·충전 중 영상·음악을 모두 해결합니다.",
  qa3Q: "충전 중에 Tesla에서 YouTube나 Netflix를 볼 수 있나요?",
  qa3A: "네. 주차 중이나 충전 중에 TMirror로 휴대폰을 미러링하고 휴대폰에서 YouTube나 다른 영상 앱을 재생하면, 영상과 동기화된 소리가 Tesla 디스플레이에 나옵니다. 단, 일부 스트리밍 서비스는 DRM 보호 때문에 브라우저 재생을 막습니다. 화면이 검게만 나온다면 연결 문제가 아니라 그 서비스의 제한입니다.",
  // 가이드 페이지.
  guideBack: "← 전체 가이드",
  wechatTipTitle: "Safari에서 열어 다운로드",
  wechatTipText: "위챗에서는 App Store를 열 수 없습니다. 오른쪽 위의 ···를 탭한 뒤 “Safari에서 열기”를 선택하고 다운로드하세요.",
  wechatTipClose: "확인",
  guideCtaTitle: "다음에 충전할 때 써 보세요",
  guideCtaText: "무료 다운로드 • iOS 16.0+ • 동글 없음",
  guideKeepReading: "계속 읽기",
  // 홈페이지 FAQ.
  faqTitle: "자주 묻는 질문",
  faqQ1: "TMirror는 정말 무료인가요?",
  faqA1: "네, 다운로드는 무료입니다. 먼저 월간 요금제의 3-day free trial로 무료로 체험할 수 있습니다(체험 후 $0.99/month, 언제든 해지 가능). $0.99 한 번 결제로 평생 이용할 수도 있습니다. 멤버십이 없어도 첫날 10 minutes, 이후 매일 5 minutes 무료로 이용할 수 있습니다. 무료 타이머는 실제로 미러링하는 동안에만 흘러갑니다.",
  faqQ2: "동글이나 별도 하드웨어가 필요한가요?",
  faqA2: "아니요. TMirror는 휴대폰의 Personal Hotspot으로 미러링합니다 — 수신 앱, 동글, 별도 하드웨어가 필요 없습니다. Tesla를 핫스팟에 연결하고 Tesla 브라우저에서 https://tmirror.top을 열면 됩니다.",
  faqQ3: "운전 중에 영상을 볼 수 있나요?",
  faqA3: "아니요. 영상, 영화, 스트리밍, 웹 브라우징은 주차 또는 충전 중일 때만 이용할 수 있습니다. 운전 중에는 절대로 영상을 보지 마세요.",
  faqQ4: "운전 중에 내비게이션을 사용할 수 있나요?",
  faqA4: "네 — 내비게이션과 지도는 운전 중에 Tesla 브라우저에 미러링할 수 있습니다. 출발하기 전에 모든 설정을 마치고, 운전 중에는 휴대폰이나 브라우저를 만지지 마세요. 현지 교통 법규를 따르세요.",
  faqQ5: "일부 영상이나 앱이 재생되지 않는 이유는 무엇인가요?",
  faqA5: "재생 및 오디오 지원 여부는 콘텐츠와 브라우저 지원에 따라 다릅니다. 보호된(DRM) 콘텐츠는 브라우저에서 전혀 재생되지 않을 수 있습니다 — 먼저 DRM이 적용되지 않은 영상으로 연결이 되는지 확인해 보세요.",
  faqQ6: "어떤 iPhone이 필요하고, 중국에서도 사용할 수 있나요?",
  faqA6: "iPhone 또는 iPad에서 iOS 16.0 이상이 필요합니다. 미국 App Store에만 있으며, 중국 본토 App Store에는 없습니다.",
};

export type Dict = typeof dict;

export default dict;
