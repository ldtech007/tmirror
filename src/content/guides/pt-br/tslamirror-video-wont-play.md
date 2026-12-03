---
title: "O vídeo do TslaMirror não reproduz? Tela preta e buffering — o que funciona no lugar"
scenario: "Corrigir • Ajuda"
category: "help"
pair: "iPhone → Tesla browser"
dek: "Usuários do TslaMirror relatam vídeos que ficam carregando para sempre ou mostram só uma tela preta, mesmo estacionado. Apps com DRM mostram tela preta em qualquer app de espelhamento. Vídeo sem DRM funciona estacionado ou carregando: veja o que tentar, com uma demonstração real no carro."
meta:
  - "⏱ 3 min de leitura"
  - "Corrigir"
cardTitle: "O vídeo não reproduz?"
cardDek: "Buffering ou tela preta no TslaMirror — o que é DRM e o que realmente funciona."
updated: "2026-12-03"
---

Se o seu vídeo do TslaMirror nunca carrega, você não é o único. Duas avaliações na App Store dos EUA descrevem exatamente isso:

> "Was hopeful but the video won't play. Plays fine on my iPhone but won't actually load and show on the Tesla screen. Only gives the buffering symbol. Super disappointed."
> Tradução: «Tinha esperança, mas o vídeo não reproduz. No meu iPhone funciona bem, mas na tela do Tesla não carrega nem aparece. Só mostra o símbolo de carregamento. Muito decepcionante.»

> "The mirroring is nice, but you're still not getting video playback with it. Just a blank screen. Even in park it didn't play video."
> Tradução: «O espelhamento é bom, mas você continua sem reprodução de vídeo. Só uma tela preta. Nem estacionado o vídeo tocou.»

## Primeiro, descarte o DRM — ele bloqueia qualquer app de espelhamento

Alguns apps protegem seus vídeos com DRM (gerenciamento de direitos digitais). Netflix, Apple TV, Prime Video, Hulu e YouTube TV estão na própria lista de apps não suportados do TslaMirror. Quando um vídeo tem DRM, o navegador do Tesla mostra uma tela preta — e nenhum app de espelhamento pode remover essa restrição, nem o TMirror. A própria página do TslaMirror diz que esses apps «are not supported» e «may block video mirroring, resulting in a black screen in the Tesla browser». Então, se o vídeo que não reproduz é de um desses apps, a culpa é do app — não do espelhamento.

## O que funciona: vídeo sem DRM estacionado ou carregando

Se o vídeo não tem DRM, o espelhamento funciona. Filmamos em um carro de verdade: uma demonstração de 26 segundos do TMirror espelhando um iPhone na tela do Tesla — o Douyin na tela grande com o carro estacionado, e depois a navegação do Gaode Maps espelhada enquanto dirige.

- Assista no X: https://x.com/liudatiger/status/2128336628720754752
- Assista no TikTok: https://www.tiktok.com/@bigfacecat007/video/7714920806710660366

Isto é o TMirror, não o TslaMirror — mesma ideia, mesmo navegador, mesmo hotspot. O ponto é a prova: vídeo sem DRM toca na tela grande com o carro estacionado.

## Se o seu vídeo ainda não reproduz, verifique a configuração

A maioria das falhas de espelhamento é da conexão, não do app. Nesta ordem:

1. **Hotspot Pessoal** do iPhone ligado, com **«Permitir que outros participem»**.
2. Wi-Fi do Tesla conectado a esse hotspot, com **«Manter conectado ao dirigir»** marcado.
3. Interruptor **Proxy** ligado no app — deve mostrar **«Proxy & Hotspot Ready»**.
4. Abra o endereço de conexão no navegador do Tesla.
5. Toque em **Start Mirroring** e depois em **«Start Broadcast»** no pop-up do iOS.

Todos os passos, com capturas de tela: [Espelhe seu iPhone no Tesla em 5 passos](/pt-br/guides/setup/). Se o endereço não carregar de jeito nenhum: [O endereço não abre / não conecta](/pt-br/guides/troubleshooting/).

## Perguntas frequentes

### O TMirror reproduz Netflix na tela do Tesla?

Não — e nem o TslaMirror nem qualquer outro app de espelhamento. O Netflix tem DRM e mostra uma tela preta no navegador do Tesla. Vídeo sem DRM funciona estacionado ou carregando.

### Só aparece o símbolo de carregamento. O app está quebrado?

Não necessariamente. Primeiro verifique se o vídeo não tem DRM e depois siga os cinco passos de configuração acima. Um símbolo de carregamento com a conexão funcionando geralmente significa que o app de origem está bloqueando a reprodução.

### O vídeo funciona enquanto dirige?

Não. Vídeo é só estacionado ou carregando. Navegação e mapas podem ser espelhados enquanto dirige.

## Guias relacionados

- [Espelhe seu iPhone no Tesla em 5 passos](/pt-br/guides/setup/)
- [Tesla não tem CarPlay — espelhe seu iPhone](/pt-br/guides/carplay/)
- [Filmes e apps de streaming na tela do Tesla](/pt-br/guides/streaming/)
- [O endereço não abre / não conecta](/pt-br/guides/troubleshooting/)
- [TMirror vs TslaMirror: qual app escolher?](/pt-br/guides/tmirror-vs-tslamirror/)
