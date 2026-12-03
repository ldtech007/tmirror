---
title: "¿El video de TslaMirror no se reproduce? Pantalla en negro y buffering: qué funciona en su lugar"
scenario: "Solución • Ayuda"
category: "help"
pair: "iPhone → Tesla browser"
dek: "Usuarios de TslaMirror reportan videos que se quedan cargando para siempre o muestran solo una pantalla en negro, incluso aparcado. Las apps con DRM muestran pantalla en negro en todas las apps de duplicación. El video sin DRM funciona aparcado o cargando: aquí tienes qué probar, con una demo real en el coche."
meta:
  - "⏱ 3 min de lectura"
  - "Solución"
cardTitle: "¿El video no se reproduce?"
cardDek: "Buffering o pantalla en negro en TslaMirror: qué es el DRM y qué funciona de verdad."
updated: "2026-12-03"
---

Si tu video de TslaMirror nunca carga, no eres el único. Dos reseñas en el App Store de EE. UU. describen exactamente esto:

> "Was hopeful but the video won't play. Plays fine on my iPhone but won't actually load and show on the Tesla screen. Only gives the buffering symbol. Super disappointed."
> Traducción: «Tenía esperanza, pero el video no se reproduce. En mi iPhone va bien, pero en la pantalla del Tesla no carga ni se ve. Solo sale el símbolo de carga. Muy decepcionante».

> "The mirroring is nice, but you're still not getting video playback with it. Just a blank screen. Even in park it didn't play video."
> Traducción: «La duplicación está bien, pero sigues sin poder reproducir video con ella. Solo una pantalla en negro. Ni siquiera aparcado reproducía video».

## Primero, descarta el DRM: bloquea todas las apps de duplicación

Algunas apps protegen sus videos con DRM (gestión de derechos digitales). Netflix, Apple TV, Prime Video, Hulu y YouTube TV están en la propia lista de apps no compatibles de TslaMirror. Cuando un video tiene DRM, el navegador de Tesla muestra una pantalla en negro, y ninguna app de duplicación puede quitar esa restricción, TMirror incluido. La propia ficha de TslaMirror dice que estas apps «are not supported» y «may block video mirroring, resulting in a black screen in the Tesla browser». Así que si el video que no se reproduce es de una de esas apps, la culpa es de la app, no de la duplicación.

## Qué sí funciona: video sin DRM aparcado o cargando

Si el video no tiene DRM, la duplicación funciona. Lo grabamos en un coche real: una demo de 26 segundos de TMirror duplicando un iPhone en la pantalla de Tesla — Douyin en la pantalla grande aparcado, y después la navegación de Gaode Maps duplicada mientras se conduce.

- Verlo en X: https://x.com/liudatiger/status/2128336628720754752
- Verlo en TikTok: https://www.tiktok.com/@bigfacecat007/video/7714920806710660366

Esto es TMirror, no TslaMirror: la misma idea, el mismo navegador, el mismo hotspot. La cuestión es la prueba: el video sin DRM se ve en la pantalla grande aparcado.

## Si tu video sigue sin reproducirse, revisa la configuración

La mayoría de los fallos de duplicación son de conexión, no de la app. En este orden:

1. **Personal Hotspot** del iPhone activado, con **«Permitir que otros se unan»**.
2. El Wi-Fi de Tesla conectado a ese hotspot, con **«Seguir conectado al conducir»** marcado.
3. Interruptor **Proxy** activado en la app: debe mostrar **«Proxy & Hotspot Ready»**.
4. Abre la dirección de conexión en el navegador de Tesla.
5. Toca **Start Mirroring** y luego **«Start Broadcast»** en la ventana de iOS.

Todos los pasos, con capturas: [Refleja tu iPhone en Tesla en 5 pasos](/es/guides/setup/). Si la dirección no carga en absoluto: [La dirección no abre / no se conecta](/es/guides/troubleshooting/).

## Preguntas frecuentes

### ¿Puede TMirror reproducir Netflix en la pantalla de Tesla?

No, y tampoco pueden TslaMirror ni ninguna otra app de duplicación. Netflix tiene DRM y muestra una pantalla en negro en el navegador de Tesla. El video sin DRM funciona aparcado o cargando.

### Solo veo el símbolo de carga. ¿Está rota la app?

No necesariamente. Primero comprueba que el video no tenga DRM y luego sigue los cinco pasos de configuración. Un símbolo de carga con la conexión funcionando suele significar que la app de origen está bloqueando la reproducción.

### ¿Funciona el video mientras se conduce?

No. El video es solo aparcado o cargando. La navegación y los mapas sí se pueden duplicar mientras se conduce.

## Guías relacionadas

- [Refleja tu iPhone en Tesla en 5 pasos](/es/guides/setup/)
- [Tesla no tiene CarPlay — refleja tu iPhone](/es/guides/carplay/)
- [Películas y apps de streaming en la pantalla de Tesla](/es/guides/streaming/)
- [La dirección no abre / no se conecta](/es/guides/troubleshooting/)
- [TMirror vs TslaMirror: ¿cuál te conviene?](/es/guides/tmirror-vs-tslamirror/)
