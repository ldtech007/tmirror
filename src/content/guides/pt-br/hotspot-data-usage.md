---
title: "Espelhar para um Tesla usa dados móveis?"
scenario: "Hotspot • Dados"
category: "help"
pair: "iPhone → Tesla browser"
dek: "Resposta curta: o espelhamento em si não usa dados — é local, entre o celular e o carro. O que pode usar são os apps do seu celular e o próprio carro."
meta:
  - "⏱ 3 min de leitura"
  - "Conexão local"
cardTitle: "Espelhar não usa dados."
cardDek: "A transmissão celular-carro fica local. Seus apps são outra história."
updated: "2026-12-05"
---

Resposta curta: **não**. Quando você espelha com o TMirror, a imagem vai direto do seu iPhone para o Tesla pelo link do Personal Hotspot. Nada é enviado para um servidor na nuvem, e a transmissão em si não toca no seu plano de dados móveis. Mas essa não é a história toda — outras duas coisas podem usar dados enquanto você espelha.

## O que realmente usa dados

**Os apps do seu celular.** O que toca no seu celular é o que aparece na tela grande. Se você assistir a um vídeo ou ouvir música por streaming no celular, esse app usa dados móveis exatamente como usaria sem espelhar. Se reproduzir algo que já baixou, não usa nada.

**O próprio carro.** Para o Tesla, o hotspot do seu celular é só um Wi-Fi. Enquanto estiver conectado, o carro pode usá-lo para os próprios dados de trânsito e mapas — e, como qualquer Wi-Fi, para atualizações de software. Com um plano ilimitado, você nem percebe. Com um plano limitado, é esse o ponto para ficar de olho.

## Como a conexão funciona

1. Ative o **Personal Hotspot** no iPhone e habilite **"Allow Others to Join"**.
2. Conecte o Wi-Fi do Tesla a esse hotspot e marque **"Remain Connected in Drive"** se quiser navegação enquanto dirige.
3. Ative a chave **Proxy** no TMirror — ela deve mostrar **"Proxy & Hotspot Ready"** (na primeira vez, o iOS pede permissão de VPN).
4. Abra **https://tmirror.top** no navegador do Tesla.
5. Toque em **Start Mirroring** e depois em **"Start Broadcast"** no pop-up do iOS.

Todo o resto fica nesse link local: o celular faz o trabalho, o carro só exibe.

Os passos completos, com capturas de tela: [Espelhe seu iPhone no Tesla em 5 passos](/pt-br/guides/setup/).

> Bom saber: **local é local.** Sua tela não é enviada para nenhum servidor nem fica salva em lugar nenhum. A navegação pode ser espelhada dirigindo; vídeo e streaming são só com o carro estacionado ou carregando, e serviços com DRM podem bloquear a reprodução no navegador.

## FAQ

### O TMirror envia minha tela para a nuvem?

Não. A conexão é direta, do celular para o carro, pelo seu próprio hotspot. Não há nenhum servidor na nuvem no meio, e nada é gravado.

### Meu Tesla pode baixar uma atualização grande pelo hotspot do meu celular?

Pode. Um Tesla trata o hotspot do celular como qualquer outro Wi-Fi, e atualizações de software preferem Wi-Fi. Se o seu plano for limitado, dê uma olhada na tela de software do carro antes de uma sessão longa, ou desligue o hotspot quando terminar de espelhar.

### Espelhar a navegação usa dados extras?

O espelhamento não adiciona nada. Seu app de navegação usa dados como sempre: trânsito ao vivo e mapas online usam um pouco; mapas offline baixados não usam nada.

## Guias relacionados

- [Espelhe seu iPhone no Tesla em 5 passos](/pt-br/guides/setup/)
- [Veja mapas na tela grande](/pt-br/guides/maps/)
- [Assista ao YouTube no seu Tesla carregando](/pt-br/guides/streaming/)
