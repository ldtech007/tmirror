---
title: "Funktioniert Spiegeln ohne Internet?"
scenario: "Kein Empfang • Lokale Verbindung"
category: "help"
pair: "iPhone → Tesla-Browser"
dek: "Das Spiegeln selbst ist eine lokale Verbindung vom Handy zum Auto. Daten braucht die App auf dem Handy — hier die ehrliche Aufteilung."
meta:
  - "⏱ 2 Min."
  - "Lokale Verbindung"
  - "Datenhinweis"
cardTitle: "Kein Empfang? Der Spiegel ist lokal."
cardDek: "Was offline geht und was Daten braucht."
updated: "2026-12-17"
---

Funklöcher tauchen genau dort auf, wo du anhältst: ein Lader in den Bergen, eine Tiefgarage, ein ländlicher Rastplatz. Die gute Nachricht: Das Spiegeln läuft nicht über das Internet — das Bild geht direkt von deinem iPhone über die lokale Hotspot-Verbindung zum Tesla.

> Spiegeln ist lokal. Ob etwas spielt, hängt von der App auf dem Handy ab: Gespeicherte Inhalte gehen, Streaming braucht weiter eine Verbindung.

## Was ohne Empfang geht

- **Heruntergeladene Videos und Musik** auf deinem iPhone, geparkt oder beim Laden abgespielt.
- **Fotos und Dateien** auf dem Handy — siehe [iPhone-Fotos auf dem Tesla-Bildschirm](/de/guides/photos/).
- **Vorher geladene Offline-Karten**, zum Navigieren während der Fahrt gespiegelt. Live-Verkehr braucht natürlich Daten.

## Was weiter Daten braucht

- **Streaming-Apps.** Netflix, YouTube oder Live-Sport laden das Video zuerst über die Handyverbindung. Kein Empfang, kein Stream — Spiegeln kann keinen erfinden.
- **Was das Auto selbst lädt**, wenn es deinen Hotspot als WLAN behandelt. Siehe [Hotspot-Datenverbrauch](/de/guides/hotspot-data-usage/).

## Wie üblich einrichten

1. Schalte den **Persönlichen Hotspot** auf deinem iPhone ein („Anderen den Beitritt erlauben") und verbinde den Tesla damit.
2. Schalte in TMirror den **Proxy**-Schalter ein, bis **„Proxy & Hotspot Ready"** erscheint (beim ersten Mal fragt iOS nach VPN-Erlaubnis).
3. Öffne **https://tmirror.top** im Tesla-Browser und setze ein Lesezeichen.
4. Tippe auf **Start Mirroring**, dann auf **„Start Broadcast"** im iOS-Popup.
5. Öffne die App mit deinen geladenen Inhalten — sie erscheint auf dem Tesla-Bildschirm, Ton über die Auto-Lautsprecher.

Alle Schritte mit Screenshots: [iPhone in 5 Schritten auf den Tesla spiegeln](/de/guides/setup/).

## Vor einer Fahrt in schwachen Empfang

- **Erst laden, dann spiegeln.** Filme, Playlists und Offline-Karten bei gutem WLAN speichern.
- **Zu Hause einmal testen.** Die 5 Schritte vor der Fahrt durchlaufen, damit Lesezeichen und Berechtigungen sitzen.
- **Handy eingesteckt lassen.** Hotspot plus Spiegeln frisst Akku; siehe [Frisst Spiegeln den iPhone-Akku?](/de/guides/battery-drain/).

## FAQ

### Verbraucht Spiegeln selbst mobile Daten?

Nein. Das Bild reist lokal vom Handy zum Auto. Datenverbrauch entsteht durch das, was die App auf dem Handy lädt.

### Kann ich ohne Empfang beim Laden einen geladenen Film sehen?

Ja, geparkt oder beim Laden — der klassische Funkloch-Fall. Video während der Fahrt bleibt tabu; siehe [Dürfen Beifahrer während der Fahrt Video sehen?](/de/guides/video-while-driving/).

### Der Stream puffert ständig. Liegt das am Spiegel?

Meist nicht. Puffern heißt, die Handyverbindung kämpft damit, den Stream zu holen. Eine geladene Kopie beseitigt diese Variable.

### Nichts verbindet sich. Was jetzt?

Prüfe, ob der Hotspot an ist und der Tesla verbunden, dann arbeite [Adresse öffnet nicht / keine Verbindung](/de/guides/troubleshooting/) durch.
