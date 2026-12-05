---
title: "¿Duplicar en un Tesla usa datos móviles?"
scenario: "Hotspot • Datos"
category: "help"
pair: "iPhone → Tesla browser"
dek: "Respuesta corta: duplicar no usa datos: la conexión es local, entre el teléfono y el auto. Lo que sí puede usarlos son las apps de tu teléfono y el propio auto."
meta:
  - "⏱ 3 min de lectura"
  - "Conexión local"
cardTitle: "Duplicar no usa datos."
cardDek: "La transmisión teléfono-auto es local. Tus apps son otra historia."
updated: "2026-12-05"
---

Respuesta corta: **no**. Cuando duplicas con TMirror, la imagen viaja directamente entre tu iPhone y el Tesla por el enlace del Personal Hotspot. No se sube a ningún servidor en la nube, y la transmisión en sí no toca tu plan de datos móviles. Pero no es toda la historia: hay dos cosas más que sí pueden usar datos mientras duplicas.

## Lo que sí usa datos

**Las apps de tu teléfono.** Lo que se reproduce en tu teléfono es lo que aparece en la pantalla grande. Si ves un video o escuchas música en streaming en el teléfono, esa app usa datos móviles igual que sin duplicar. Si reproduces algo ya descargado, no usa ninguno.

**El propio auto.** Para el Tesla, el hotspot de tu teléfono es simplemente Wi-Fi. Mientras está conectado, el auto puede usarlo para su propio tráfico y datos de mapas y, como con cualquier Wi-Fi, para actualizaciones de software. Con un plan ilimitado ni lo notarás. Con un plan limitado, es lo que hay que vigilar.

## Cómo funciona la conexión

1. Activa **Personal Hotspot** en tu iPhone y habilita **«Allow Others to Join»**.
2. Conecta el Wi-Fi del Tesla a ese hotspot y marca **«Remain Connected in Drive»** si quieres navegación mientras conduces.
3. Activa el interruptor **Proxy** en TMirror: debe mostrar **«Proxy & Hotspot Ready»** (la primera vez, iOS pide permiso de VPN).
4. Abre **https://tmirror.top** en el navegador del Tesla.
5. Toca **Start Mirroring** y luego **«Start Broadcast»** en la ventana de iOS.

Todo lo demás se queda en ese enlace local: el teléfono hace el trabajo y el auto solo muestra.

Los pasos completos, con capturas: [Refleja tu iPhone en Tesla en 5 pasos](/es/guides/setup/).

> Bueno saberlo: **local significa local.** Tu pantalla no se envía a ningún servidor ni se guarda en ningún sitio. La navegación sí se puede duplicar conduciendo; el video y el streaming son solo con el auto estacionado o cargando, y los servicios con DRM pueden bloquear la reproducción en el navegador.

## FAQ

### ¿TMirror sube mi pantalla a la nube?

No. La conexión es directa, del teléfono al auto, por tu propio hotspot. No hay ningún servidor en la nube en el medio y no se graba nada.

### ¿Puede mi Tesla descargar una actualización grande por el hotspot de mi teléfono?

Puede. Un Tesla trata el hotspot del teléfono como cualquier otro Wi-Fi, y las actualizaciones prefieren Wi-Fi. Si tu plan es limitado, echa un vistazo a la pantalla de software del auto antes de una sesión larga, o apaga el hotspot cuando termines de duplicar.

### ¿Duplicar la navegación usa datos extra?

La duplicación no añade ninguno. Tu app de navegación usa datos como siempre: el tráfico en vivo y los mapas en línea usan algo; los mapas sin conexión descargados no usan nada.

## Guías relacionadas

- [Refleja tu iPhone en Tesla en 5 pasos](/es/guides/setup/)
- [Ver mapas en la pantalla grande](/es/guides/maps/)
- [Mira YouTube en tu Tesla mientras carga](/es/guides/streaming/)
