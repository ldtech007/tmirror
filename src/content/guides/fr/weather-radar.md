---
title: "Radar météo sur l'écran Tesla"
scenario: "Long trajet • Avant de partir"
category: "everyday"
pair: "iPhone → navigateur Tesla"
dek: "Regardez où est la bande de pluie avant de partir. Projetez le radar de votre app météo et voyez la pluie sur tout le trajet d'un coup d'œil."
meta:
  - "⏱ 2 min"
  - "À régler avant de conduire"
  - "Sans Premium"
cardTitle: "Un radar assez grand pour lire."
cardDek: "Voyez la bande de pluie sur votre trajet avant de partir."
updated: "2026-12-23"
---

Le ciel devant est sombre et la question est simple : cette pluie est-elle sur votre trajet ou à côté ? Sur un téléphone, le radar a la taille d'un timbre. Sur l'écran central, on peut vraiment trancher.

## D'abord, ce que la voiture a déjà

La carte Tesla peut superposer la météo. Le manuel du propriétaire décrit une couche météo qui montre les précipitations se déplaçant sur la carte, avec un timelapse des 3 prochaines heures, si la voiture dispose de la Premium Connectivity. Si votre voiture l'affiche, utilisez-la, rien d'autre n'est nécessaire.

La projection aide quand cette couche est absente, ou quand vous faites plus confiance au radar de l'app météo de votre téléphone. Cette app est déjà connectée, connaît vos lieux enregistrés, et son radar arrive tel quel sur le grand écran.

## Projeter le radar depuis l'iPhone

1. Activez le **Partage de connexion** sur votre iPhone (« Autoriser d'autres utilisateurs »), connectez la Tesla et cochez **« Remain Connected in Drive »**.
2. Dans TMirror, activez l'interrupteur **Proxy** jusqu'à voir **« Proxy & Hotspot Ready »** (la première fois, iOS demande l'autorisation VPN).
3. Ouvrez **https://tmirror.top** dans le navigateur Tesla et mettez-le en favori.
4. Touchez **Start Mirroring**, puis **« Start Broadcast »** dans la fenêtre iOS.
5. Ouvrez votre app météo sur le téléphone, affichez le radar et cadrez-le sur votre trajet, le tout avant de démarrer.

Étapes complètes avec captures : [Projeter votre iPhone sur la Tesla en 5 étapes](/fr/guides/setup/). Pour la navigation elle-même, voyez [Waze sur l'écran de la Tesla](/fr/guides/waze-on-tesla/).

## Limites honnêtes

- **Réglez tout avant de conduire.** En roulant, traitez le radar comme une carte : un coup d'œil, oui ; pincer et faire glisser, non. Si le temps change en route et que vous voulez bien regarder, arrêtez-vous d'abord.
- **Les données du radar viennent du téléphone.** Charger les tuiles du radar utilise votre forfait. La projection elle-même est une liaison locale entre téléphone et voiture et ne consomme pas de données en plus : [Données du partage de connexion](/fr/guides/hotspot-data-usage/).
- **L'app affiche la position du téléphone.** Sans autorisation de localisation, votre app météo peut s'ouvrir sur une ville enregistrée. Vérifiez avant de partir ou cherchez votre destination à l'arrêt.
- **Le téléphone doit rester éveillé dans l'app.** Verrouillez-le ou changez d'app et l'image part avec. Sur un long trajet, branchez-le : [La projection vide-t-elle la batterie de l'iPhone ?](/fr/guides/battery-drain/).

## FAQ

### Faut-il la Premium Connectivity ?

Non. La projection passe par le partage de connexion de votre téléphone, le radar marche donc sans la Premium Connectivity de Tesla. D'après le manuel, c'est la couche météo intégrée de Tesla qui exige la Premium Connectivity.

### Puis-je laisser le radar pendant que je conduis ?

Oui, réglez-le avant de démarrer et jetez-y un coup d'œil comme à une carte. Ne touchez ni au téléphone ni au navigateur Tesla en conduisant. La vidéo, c'est autre chose, stationné seulement : [Vidéo en conduisant : ce qui est permis](/fr/guides/video-while-driving/).

### Le radar semble vieux ou vide. Pourquoi ?

Souvent le réseau du téléphone. Les tuiles du radar chargent en données mobiles, et sur un tronçon faible les anciennes tuiles restent. Actualisez dans l'app météo à l'arrêt. Sans aucun réseau, seul ce que l'app a déjà en cache peut s'afficher : [La projection marche-t-elle sans internet ?](/fr/guides/offline/).

### La projection elle-même consomme-t-elle des données en plus ?

Non. Ce qui consomme, c'est l'app météo qui télécharge le radar ; envoyer l'image du téléphone à la voiture, non.
