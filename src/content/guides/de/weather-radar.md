---
title: "Wetterradar auf dem Tesla-Bildschirm"
scenario: "Roadtrip • Vor der Fahrt prüfen"
category: "everyday"
pair: "iPhone → Tesla-Browser"
dek: "Prüfe vor der Abfahrt, wo das Regenband liegt. Spiegle das Radar deiner Wetter-App und sieh den Regen auf der ganzen Route auf einen Blick."
meta:
  - "⏱ 2 Min."
  - "Vor der Fahrt einrichten"
  - "Kein Premium nötig"
cardTitle: "Radar, groß genug zum Lesen."
cardDek: "Sieh das Regenband über deiner Route vor der Abfahrt."
updated: "2026-12-23"
---

Der Himmel voraus sieht dunkel aus, und die Frage ist einfach: Liegt dieser Regen auf deiner Route oder daneben? Auf dem Handy ist das Radar briefmarkengroß. Auf dem Mitteldisplay kann man es wirklich erkennen.

## Zuerst, was das Auto schon hat

Teslas eigene Karte kann Wetter einblenden. Das Handbuch beschreibt eine Wetter-Ebene, die Niederschlag über der Karte zeigt, mit einem Zeitraffer für die nächsten 3 Stunden — wenn das Auto Premium Connectivity hat. Zeigt dein Auto diese Ebene, nutze sie und du brauchst nichts weiter.

Spiegeln hilft, wenn die Ebene fehlt oder du dem Radar deiner Wetter-App mehr traust. Diese App ist schon angemeldet, kennt deine gespeicherten Orte, und ihr Radar kommt unverändert auf den großen Bildschirm.

## Das Radar vom iPhone spiegeln

1. Schalte den **Persönlichen Hotspot** auf deinem iPhone ein („Anderen den Beitritt erlauben"), verbinde den Tesla damit und hake **„Remain Connected in Drive"** an.
2. Schalte in TMirror den **Proxy**-Schalter ein, bis **„Proxy & Hotspot Ready"** erscheint (beim ersten Mal fragt iOS nach VPN-Erlaubnis).
3. Öffne **https://tmirror.top** im Tesla-Browser und setze ein Lesezeichen.
4. Tippe auf **Start Mirroring** und dann im iOS-Popup auf **„Start Broadcast"**.
5. Öffne deine Wetter-App auf dem Handy, zeige das Radar und zoome es auf deine Route — alles, bevor du losfährst.

Alle Schritte mit Screenshots: [iPhone in 5 Schritten auf den Tesla spiegeln](/de/guides/setup/). Für die Navigation selbst siehe [Waze auf dem Tesla-Bildschirm](/de/guides/waze-on-tesla/).

## Ehrliche Grenzen

- **Richte es vor der Fahrt ein.** Unterwegs gilt für das Radar dasselbe wie für eine Karte: ein Blick ist okay, Zoomen und Ziehen nicht. Ändert sich das Wetter unterwegs und du willst richtig hinschauen, halte zuerst an.
- **Die Radardaten kommen vom Handy.** Radarkacheln zu laden nutzt dein Datenvolumen. Das Spiegeln selbst ist eine lokale Verbindung zwischen Handy und Auto und verbraucht keine zusätzlichen Daten: [Hotspot-Datenverbrauch](/de/guides/hotspot-data-usage/).
- **Die App zeigt den Standort des Handys.** Hat deine Wetter-App keine Standorterlaubnis, öffnet sie vielleicht eine gespeicherte Stadt. Prüfe das vor der Abfahrt oder suche dein Ziel im Stand.
- **Das Handy muss wach in der App bleiben.** Sperrst du es oder wechselst die App, ist das Bild weg. Auf langen Fahrten steck es ans Kabel: [Zieht Spiegeln den iPhone-Akku leer?](/de/guides/battery-drain/).

## FAQ

### Brauche ich Premium Connectivity?

Nein. Das Spiegeln läuft über den Hotspot deines Handys, das Radar geht also auch ohne Teslas Premium Connectivity. Laut Handbuch braucht Teslas eingebaute Wetter-Ebene Premium Connectivity.

### Kann ich das Radar während der Fahrt oben lassen?

Ja, richte es vor dem Losfahren ein und wirf Blicke darauf wie auf eine Karte. Fasse Handy und Tesla-Browser während der Fahrt nicht an. Video ist etwas anderes, nur geparkt: [Video während der Fahrt: was erlaubt ist](/de/guides/video-while-driving/).

### Das Radar wirkt alt oder leer. Woran liegt das?

Meist am Handyempfang. Radarkacheln laden über mobile Daten, und auf schwachen Strecken bleiben alte Kacheln stehen. Aktualisiere in der Wetter-App im Stand. Ganz ohne Empfang zeigt sich nur, was die App schon zwischengespeichert hat: [Geht Spiegeln ohne Internet?](/de/guides/offline/).

### Verbraucht das Spiegeln selbst zusätzliche Daten?

Nein. Daten verbraucht die Wetter-App beim Herunterladen des Radars; das Bild vom Handy ins Auto zu schicken nicht.
