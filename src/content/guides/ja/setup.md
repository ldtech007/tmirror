---
title: "iPhone を Tesla に 5 ステップでミラーリング"
scenario: "設定 • 5ステップ"
category: "help"
pair: "iPhone → Tesla ブラウザ"
dek: "5 ステップで Tesla に接続 — 約 1 分。ホットスポット、Tesla Wi-Fi、Proxy オン、https://tmirror.top を開く、そして Start Mirroring とブロードキャストの確認。"
meta:
  - "⏱ 3分で読めます"
  - "5 ステップ"
  - "ここから始める"
cardTitle: "初回設定。"
cardDek: "5 ステップ：ホットスポット、Tesla Wi-Fi、Proxy オン、tmirror.top、Start Broadcast。"
updated: "2026-12-02"
---

TMirror（App Store：「TMirror: Tesla Screen Mirror」）は、iPhone を Tesla の内蔵ブラウザにミラーリングする iOS アプリです。接続は iPhone 自身の Personal Hotspot 経由で、ドングルもレシーバーアプリも CarPlay アダプターも不要です。

TMirror の接続は 5 ステップで、約 1 分で完了します。無料タイマーは実際にミラーリングしている間だけ進みます。映像がライブになって初めてカウントが始まります。

CarPlay をお探しですか？Tesla は CarPlay に対応していません — [CarPlay の代替ページ](/ja/guides/carplay/)をご覧ください。

<img class="guide-shot" src="/how-home.jpg" alt="TMirror ホーム画面：Proxy スイッチ、Personal Hotspot Active、アドレス https://tmirror.top" loading="lazy">
<p class="caption-note">TMirror アプリのスクリーンショット。</p>

### ステップ 1: iPhone の Personal Hotspot をオンにする

iPhone の **設定 → Personal Hotspot** で **「Allow Others to Join」** をオンにします。

<img class="guide-shot" src="/how-connect-1-hotspot.jpg" alt="接続方法のステップ 1：Personal Hotspot をオンにして他の人の参加を許可する" loading="lazy">

### ステップ 2: Tesla Wi-Fi に接続し、接続維持を確認する

Tesla の Wi-Fi をこの iPhone のホットスポットに接続し、**「Remain Connected in Drive」** にチェックを入れます。運転中に切れないようにするためです。これは必須です。これがないと、ドライブにシフトしたときに Wi-Fi が切れます。

<img class="guide-shot" src="/how-connect-2-tesla-wifi.jpg" alt="接続方法のステップ 2：Tesla Wi-Fi に接続して Remain Connected in Drive をチェックする" loading="lazy">

### ステップ 3: TMirror で Proxy スイッチをオンにする

TMirror ホーム画面の **Proxy** スイッチをオンにします。初回は VPN の許可を求められたら **Allow** をタップし、**「Proxy & Hotspot Ready」** と表示されるまで待ちます。

<img class="guide-shot" src="/how-connect-3-proxy.jpg" alt="接続方法のステップ 3：Proxy スイッチをオンにして Proxy & Hotspot Ready と表示されるまで待つ" loading="lazy">

### ステップ 4: Tesla ブラウザで https://tmirror.top を開く

Tesla ブラウザで **https://tmirror.top** を入力し、次回すぐ開けるようスターアイコンをタップしてブックマークします。このアドレスはいつも同じで、変わることはありません。

<img class="guide-shot" src="/how-connect-4-address.jpg" alt="接続方法のステップ 4：Tesla ブラウザで https://tmirror.top を開いてブックマークする" loading="lazy">

### ステップ 5: Start Mirroring をタップしてブロードキャストを確認する

**Start Mirroring** をタップし、iOS のポップアップで **「Start Broadcast」** をタップします。**Screen Broadcast** で **TMirror** が選択されていることを確認してください。ライブになったらホームに戻り、地図や動画アプリを開きます。

<img class="guide-shot" src="/how-connect-5-broadcast.jpg" alt="接続方法のステップ 5：Start Mirroring をタップし、iOS の Screen Broadcast ポップアップで Start Broadcast をタップする" loading="lazy">

> 知っておきたいこと：**ローカルネットワークへの直接ストリーミング — 画面も音声もクラウドサーバーを一切経由しません。** Tesla のページが読み込まれない場合は、Tesla がこの iPhone のホットスポットに接続していることと、**Proxy** スイッチがオンであることを確認してください。ドライブにシフトしたときに切れる場合は、Tesla の Wi-Fi 設定で **「Remain Connected in Drive」** を確認してください。

## よくある質問

### Tesla がホットスポットを見つけられません。何を確認すればいいですか？

順に確認してください。Personal Hotspot がオンで **「Allow Others to Join」** が有効であること。Tesla の Wi-Fi がそのホットスポットに接続していること。**「Remain Connected in Drive」** にチェックが入っていること。スマートフォンが車の近くにあること。ホットスポットを再起動してもう一度試すこと。

### 毎回この設定が必要ですか？

はい。5 ステップは一度覚えてしまえば約 1 分で済みます。無料タイマーは実際にミラーリングしている間だけ進みます。
