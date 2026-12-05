---
title: "iPhone을 Tesla에 5단계로 미러링"
scenario: "설정 • 5단계"
category: "help"
pair: "iPhone → Tesla browser"
dek: "다섯 단계로 Tesla에 연결 — 약 1분. 핫스팟, Tesla Wi-Fi, Proxy 켜기, https://tmirror.top 열기, 그리고 Start Mirroring과 브로드캐스트 확인."
meta:
  - "⏱ 3분 읽기"
  - "5단계"
  - "여기서 시작"
cardTitle: "첫 설정."
cardDek: "다섯 단계: 핫스팟, Tesla Wi-Fi, Proxy 켜기, tmirror.top, Start Broadcast."
updated: "2026-12-02"
---

TMirror(App Store: “TMirror: Tesla Screen Mirror”)는 iPhone을 Tesla 내장 브라우저로 미러링하는 iOS 앱입니다. 연결은 iPhone 자체의 Personal Hotspot을 통하며, 동글이나 수신 앱, CarPlay 어댑터가 필요 없습니다.

TMirror 연결은 다섯 단계, 약 1분이면 됩니다. 무료 타이머는 실제로 미러링하는 동안에만 흘러갑니다 — 화면이 라이브가 된 뒤에야 카운트가 시작됩니다.

CarPlay를 찾고 계신가요? Tesla는 CarPlay를 지원하지 않습니다 — [CarPlay 대안 페이지](/ko/guides/carplay/)를 확인하세요.

<img class="guide-shot" src="/how-home.jpg" alt="TMirror 홈 화면: Proxy 스위치, Personal Hotspot Active, 주소 https://tmirror.top" loading="lazy">
<p class="caption-note">TMirror 앱 스크린샷.</p>

### 단계 1: iPhone Personal Hotspot 켜기

iPhone의 **설정 → Personal Hotspot**에서 **“Allow Others to Join”**을 켜세요.

<img class="guide-shot" src="/how-connect-1-hotspot.jpg" alt="연결 방법 1단계: Personal Hotspot을 켜고 다른 사람의 참여 허용하기" loading="lazy">

### 단계 2: Tesla Wi-Fi 연결 및 연결 유지 확인

Tesla의 Wi-Fi를 이 iPhone 핫스팟에 연결하고, 운전 중에 끊기지 않도록 **“Remain Connected in Drive”**를 체크하세요. 이건 필수입니다 — 없으면 Drive로 변속할 때 Wi-Fi가 끊깁니다.

<img class="guide-shot" src="/how-connect-2-tesla-wifi.jpg" alt="연결 방법 2단계: Tesla Wi-Fi에 연결한 뒤 Remain Connected in Drive 체크하기" loading="lazy">

### 단계 3: TMirror에서 Proxy 스위치 켜기

TMirror 홈 화면의 **Proxy** 스위치를 켜세요. 처음 사용할 때 VPN 권한을 묻는 메시지가 나오면 **Allow**를 탭하고, **“Proxy & Hotspot Ready”**가 표시될 때까지 기다리세요.

<img class="guide-shot" src="/how-connect-3-proxy.jpg" alt="연결 방법 3단계: Proxy 스위치를 켜고 Proxy & Hotspot Ready가 뜰 때까지 기다리기" loading="lazy">

### 단계 4: Tesla 브라우저에서 https://tmirror.top 열기

Tesla 브라우저에 **https://tmirror.top**을 입력하고, 다음에 바로 열 수 있도록 별 아이콘을 탭해 북마크하세요. 주소는 항상 같고 절대 바뀌지 않습니다.

<img class="guide-shot" src="/how-connect-4-address.jpg" alt="연결 방법 4단계: Tesla 브라우저에서 https://tmirror.top을 열고 즐겨찾기하기" loading="lazy">

### 단계 5: Start Mirroring을 탭하고 브로드캐스트 확인하기

**Start Mirroring**을 탭한 뒤 iOS 팝업에서 **“Start Broadcast”**를 탭하세요. **Screen Broadcast** 아래에서 **TMirror**이 선택되어 있는지 확인하세요. 라이브가 되면 홈으로 돌아가 지도나 영상 앱을 여세요.

<img class="guide-shot" src="/how-connect-5-broadcast.jpg" alt="연결 방법 5단계: Start Mirroring을 탭한 뒤 iOS Screen Broadcast 팝업에서 Start Broadcast 탭하기" loading="lazy">

> 알아두면 좋아요: **로컬 네트워크 직접 스트리밍 — 화면과 오디오가 클라우드 서버를 전혀 거치지 않습니다.** Tesla 페이지가 로드되지 않으면 Tesla가 이 iPhone 핫스팟에 연결되어 있는지, **Proxy** 스위치가 켜져 있는지 확인하세요. Drive로 변속할 때 끊긴다면 Tesla Wi-Fi 설정에서 **“Remain Connected in Drive”**를 확인하세요.

## 자주 묻는 질문

### Tesla가 제 핫스팟을 찾지 못합니다. 무엇을 확인해야 하나요?

순서대로 확인하세요. Personal Hotspot이 켜져 있고 **“Allow Others to Join”**이 켜져 있는지, Tesla의 Wi-Fi가 그 핫스팟에 연결되어 있는지, **“Remain Connected in Drive”**가 체크되어 있는지, 휴대폰이 차량 가까이에 있는지 확인하고, 핫스팟을 다시 시작한 뒤 다시 시도하세요.

### 매번 이렇게 해야 하나요?

네 — 다섯 단계는 한 번 해 보면 1분 정도면 됩니다. 무료 타이머는 실제로 미러링하는 동안에만 흘러갑니다.
