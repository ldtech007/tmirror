---
title: "Weather radar on the Tesla screen"
scenario: "Road trip • Before you drive"
category: "everyday"
pair: "iPhone → Tesla browser"
dek: "Check the rain band before you leave. Mirror your phone weather app's radar to the center display and see the whole route at a glance."
meta:
  - "⏱ 2 min read"
  - "Set up before driving"
  - "No Premium needed"
cardTitle: "Radar, big enough to read."
cardDek: "See the rain band over your route before you set off."
updated: "2026-12-23"
---

The sky ahead looks dark and the question is simple: is that rain on your route, or beside it? On a phone the radar is a postage stamp. On the center display you can actually tell.

## First, what the car already has

Tesla's own map can overlay weather. The owner's manual describes a weather overlay that shows precipitation moving across the map, with a timelapse projecting the next 3 hours — if the car is equipped with Premium Connectivity. If your car shows that overlay, use it and you need nothing else.

Mirroring helps when the overlay is not there, or when you trust the radar in your phone's weather app more. That app is already signed in, already knows your saved places, and its radar goes on the big screen as-is.

## Mirror the radar from your iPhone

1. Turn on **Personal Hotspot** on your iPhone ("Allow Others to Join") and connect the Tesla to it, with **"Remain Connected in Drive"** ticked.
2. In TMirror, turn on the **Proxy** switch until it shows **"Proxy & Hotspot Ready"** (the first time, iOS asks for VPN permission).
3. Open **https://tmirror.top** in the Tesla browser and bookmark it.
4. Tap **Start Mirroring**, then **"Start Broadcast"** in the iOS popup.
5. Open your weather app on the phone, bring up the radar, and zoom it to your route — all before you move off.

Full steps, with screenshots: [Mirror your iPhone to Tesla in 5 steps](/guides/setup/). For navigation itself, see [Waze on the Tesla screen](/guides/waze-on-tesla/).

## Honest limits

- **Set it up before you drive.** Once moving, treat the radar like a map: a glance is fine, pinching and panning is not. If the weather changes mid-route and you want a proper look, pull over first.
- **The radar data comes from your phone.** Loading radar tiles uses your phone plan. The mirror itself is a local phone-to-car link and adds no data of its own: [Hotspot data usage](/guides/hotspot-data-usage/).
- **The app shows the phone's location.** If your weather app has no location permission, it may open on a saved city instead. Check that before you set off, or search your destination in the app while parked.
- **The phone has to stay awake in the app.** Lock the phone or switch apps and the picture goes with it. On a long drive, plug the phone in: [Does mirroring drain your iPhone battery?](/guides/battery-drain/).

## FAQ

### Does this need Premium Connectivity?

No. The mirror runs over your phone's hotspot, so the radar works without Tesla's Premium Connectivity. It is Tesla's built-in weather overlay that requires Premium Connectivity, per the owner's manual.

### Can I keep the radar up while driving?

Yes, set up before you move and glance at it like a map. Do not touch the phone or the Tesla browser while driving. Video is a different story — parked only: [Video while driving: what is allowed](/guides/video-while-driving/).

### The radar looks stale or blank. What is wrong?

Usually the phone's signal. Radar tiles load over mobile data, and a weak stretch of road means old tiles. Refresh inside the weather app while parked. Without any signal, only what the app already cached can show: [Does mirroring work without internet?](/guides/offline/).

### Does mirroring itself use extra data?

No. The weather app downloading radar uses data; sending the picture from phone to car does not.
