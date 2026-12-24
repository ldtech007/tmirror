---
title: "Check your home camera on the Tesla screen"
scenario: "Parked • Charging break"
category: "everyday"
pair: "iPhone → Tesla browser"
dek: "A delivery alert while you charge? Mirror your home or doorbell camera app to the center display and see the front door properly, parked."
meta:
  - "⏱ 2 min read"
  - "Parked only"
  - "No car-browser login"
cardTitle: "Front door, on the big screen."
cardDek: "Check the doorbell camera while you charge, without squinting."
updated: "2026-12-24"
---

You are sitting in the car at a charger and the doorbell app pings: motion at the front door. On the phone it is a small, dark rectangle. Was that a parcel, a neighbour, or just the cat again?

## First, the free ways

The phone itself is the simplest check, and for a quick glance it is enough. Some camera services also have a web portal you could open in the Tesla browser — think twice before typing your home-camera password into a car browser. That account can see inside your house. Keeping the login on your phone, where it already lives, is the safer habit.

Mirroring sits between those two: the camera app stays signed in on your iPhone, and only the picture goes to the big screen.

## Mirror the camera app from your iPhone

1. Turn on **Personal Hotspot** on your iPhone ("Allow Others to Join") and connect the Tesla to it, with **"Remain Connected in Drive"** ticked.
2. In TMirror, turn on the **Proxy** switch until it shows **"Proxy & Hotspot Ready"** (the first time, iOS asks for VPN permission).
3. Open **https://tmirror.top** in the Tesla browser and bookmark it.
4. Tap **Start Mirroring**, then **"Start Broadcast"** in the iOS popup.
5. Open your camera app on the phone and bring up the live view or the clip that triggered the alert.

Full steps, with screenshots: [Mirror your iPhone to Tesla in 5 steps](/guides/setup/). Waiting out a charge in general: [Watch videos while charging](/guides/charging/).

## Honest limits

- **Parked only.** Checking a camera feed is watching video. Do it while parked or charging, never while driving — not even a quick glance at a live feed: [Video while driving: what is allowed](/guides/video-while-driving/).
- **Everything on the phone screen shows.** Notification banners, the camera name, other rooms if you swipe. Silence notifications first if passengers are in the car, and remember anyone who can see the center display can see your hallway.
- **The feed uses your phone's data.** The camera stream comes down to your phone over mobile data; sending the picture phone-to-car is local and adds nothing: [Hotspot data usage](/guides/hotspot-data-usage/).
- **Expect some delay.** A cloud camera feed is already a few seconds behind real life on the phone, and mirroring does not make it faster. Fine for "did the parcel arrive", useless for talking to someone at the door in real time — use the phone for two-way talk.
- **Some apps may show black.** If your camera app blanks its picture during screen broadcast, that is the app's own restriction. Test it once while parked at home before you rely on it on a trip.

## FAQ

### Is this the same as Tesla's own camera view?

No. Tesla's cameras watch the car. This is your home or doorbell camera, running in its app on your iPhone, mirrored to the display. The two have nothing to do with each other.

### Can I check the camera while driving if a passenger holds the phone?

No. A live camera feed on the center display is video in the driver's view. Park first, then look.

### Does mirroring use extra data on top of the camera app?

No. The camera app streaming to your phone uses data. The mirror itself is a local link: [Does mirroring work without internet?](/guides/offline/) covers what still works with no signal — a cloud camera feed is not one of those things.

### The picture is there but the sound is not. Why?

Check the phone is not on silent and the camera app's own audio toggle is on: [No sound? Check the audio toggle](/guides/audio/).
