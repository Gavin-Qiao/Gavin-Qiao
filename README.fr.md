<!--
  Profil GitHub de Gavin-Qiao (Mohan Qiao).
  Édition anglaise affichée sur le profil : README.md
-->

<div align="center">
  <img
    src="./assets/banners/neo-01-grid.gif"
    alt="Composition néoplasticiste animée portant le nom de Mohan Qiao"
    width="100%"
  />

### Chercheur en apprentissage automatique et ingénieur de recherche

**IA auditable · mesure statistique · infrastructure agentique · systèmes en production**

Je transforme des idées incertaines en recherche vérifiable et en logiciels qui doivent faire leurs preuves en usage réel.

[**EN**](./README.md) · [**FR**](./README.fr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-E30613?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-0055A4?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Telotia](https://img.shields.io/badge/telotia.com-111111?style=flat-square&logo=safari&logoColor=white)](https://telotia.com)
[![Courriel](https://img.shields.io/badge/courriel-111111?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)
[![Compilation du CV](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml/badge.svg)](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml)

</div>

> **Distinctions 2026** · **Premier prix**, symposium doctoral SDPS — Psi · **Outstanding Service Award**, SDPS — contributions exceptionnelles au soutien informatique

## Systèmes que je livre

Je travaille à la croisée des outils de recherche, de l’infrastructure pour modèles, de la vision artificielle et des plateformes web en production. Les meilleurs éléments de preuve publics sont présentés ci-dessous; le code de mes recherches en cours reste privé jusqu’à ce que les manuscrits soient prêts.

### 01 / [Organon](https://github.com/Gavin-Qiao/organon) — une infrastructure de recherche qui distingue le vérifié du conjectural

**TypeScript · Bun · Markdown · TeX · extensions Codex et Claude Code**

Une chaîne de recherche publiée sous forme de deux extensions. **Promptus** conserve les connaissances avec leur provenance, les décisions, les impasses et leur statut épistémique au fil de longues sessions agentiques. **Editio** transforme le contenu validé en versions auditable, publiable et anonymisée d’un article. Le dépôt utilise son propre système de connaissances et teste ses adaptateurs Claude Code et Codex sous macOS, Linux et Windows.

[Lire l’architecture](https://github.com/Gavin-Qiao/organon#anatomy) · [Installer les extensions](https://github.com/Gavin-Qiao/organon#install) · [Voir les versions](https://github.com/Gavin-Qiao/organon/releases)

### 02 / [vserve](https://github.com/Gavin-Qiao/vserve) — exploiter l’inférence LLM locale sans surveillance constante

**Python · uv · vLLM · llama.cpp · CUDA · systemd**

Une interface en ligne de commande publique qui couvre tout le cycle d’exploitation d’un poste d’inférence : découverte et téléchargement des modèles, réglage selon la VRAM, sélection de vLLM ou llama.cpp, détection des analyseurs d’appels d’outils, profils réutilisables, contrôles d’état, bancs d’essai, diagnostic de l’environnement et coordination sûre des services.

[Parcourir le code](https://github.com/Gavin-Qiao/vserve) · [Consulter les commandes](https://github.com/Gavin-Qiao/vserve#commands) · [Voir les versions](https://github.com/Gavin-Qiao/vserve/releases)

### 03 / [SDPS](https://sdpsnet.org) — infrastructure de congrès et de société savante en production

**Astro · TypeScript · Bun · Cloudflare Workers / D1 / R2 · paiements · courriel transactionnel**

J’ai conçu, reconstruit et j’exploite la plateforme de la Society for Design and Process Science et son [système de congrès SDPS 2026](https://2026.sdpsnet.org) : soumissions, évaluation par les pairs, inscriptions, ateliers, paiements, reçus, administration, adhésion, contenu historique et archives de publications récupérées. Le code source demeure privé puisqu’il s’agit du système d’exploitation actif; le produit déployé est public.

Ce travail a reçu le **Outstanding Service Award 2026 de la SDPS** pour des contributions exceptionnelles au soutien informatique.

[Plateforme de la société](https://sdpsnet.org) · [SDPS 2026](https://2026.sdpsnet.org)

### 04 / [Expresso Calib](https://github.com/Gavin-Qiao/expresso-calib) — étalonnage multicanal en direct pour la robotique

**Python · FastAPI · OpenCV · WebSocket · Swift · interface web**

Une console locale d’étalonnage intrinsèque ChaRuCo qui reçoit plusieurs flux vidéo, maintient un accumulateur indépendant par caméra, affiche automatiquement la meilleure détection, mesure la qualité RMS selon la résolution et conserve les images acceptées comme éléments de preuve. Elle génère également une cible physique pour iPad et comprend une petite passerelle caméra native pour macOS.

[Parcourir le code](https://github.com/Gavin-Qiao/expresso-calib) · [Consulter le modèle de confiance](https://github.com/Gavin-Qiao/expresso-calib#trust-model)

```text
public/
├── organon/          mémoire de recherche et rédaction en TypeScript
├── vserve/           exploitation d’inférence GPU en Python
├── expresso-calib/   étalonnage robotique en Python et Swift
├── concordia-style/  fondations d’un système de design React + Tailwind
└── codebase-to-wiki/ documentation navigable de code par agent

production/
└── sdps-2026/        plateforme de congrès Astro + Cloudflare
```

Autres projets publics : [Concordia Style](https://github.com/Gavin-Qiao/concordia-style) · [Codebase to Wiki](https://github.com/Gavin-Qiao/codebase-to-wiki) · [Obsidian Dollar Smith](https://github.com/Gavin-Qiao/obsidian-dollar-smith)

## Recherche en cours

La plupart de ces travaux ne sont pas encore publiés; leurs dépôts demeurent donc volontairement privés. Les résumés décrivent la question de recherche et l’état actuel sans présenter un résultat inachevé comme un fait établi.

| Programme | Axe de recherche | État actuel |
| --- | --- | --- |
| **Proximity Evidence Atlas (Psi)** | Représenter la structure révélée par des preuves de proximité sans imposer prématurément une partition unique | Manuscrit et implémentation en cours; **premier prix, symposium doctoral SDPS 2026** |
| **Mensura** | Tirer de comparaisons clairsemées uniquement les relations réellement identifiées, avec ordres partiels et abstention de principe | Développement théorique et informatique actif |
| **Probatio** | Tester, à budget égal, si une organisation agentique qui conserve ses preuves améliore ce qu’un même modèle faillible peut justifier | Qualification expérimentale en cours; aucun gain de performance revendiqué à ce stade |
| **Mesure de tolérance (MoT)** | Certifier quand une similarité statistique locale suffit pour une action et une fonction de perte déclarées | Théorie centrale en développement; domaine d’application encore ouvert |

Je contribue aussi à **Noesis**, projet qui relie connaissances publiques et autonomie au moyen de moniteurs formels et de simulation de vol, ainsi qu’à **PISA Creative LLM**, qui compare les jugements de modèles et d’évaluateurs humains sur des réponses de pensée créative.

## Ma façon de programmer

```text
rendre l’incertitude explicite
préserver les preuves derrière chaque affirmation
rendre les défaillances observables
figer l’environnement exact d’un résultat
automatiser la vérification avant l’affirmation
```

Mes outils courants sont **Python, TypeScript, Lean 4, Rust, SQL, Cloudflare, FastAPI, Astro, Bun, Docker, OpenCV et CI/CD**. Je passe volontiers d’une spécification mathématique au protocole expérimental, puis à l’interface, au déploiement et à la reprise après incident.

Ce dépôt de profil est lui-même un logiciel : un moteur bilingue de **CV sous forme de code**, avec un modèle de contenu typé, trois variantes de document, une feuille de style d’impression et une vérification CI qui refuse un paquet navigateur périmé.

```bash
bun install
bun run check
bun run build
bun run dev
```

## Parcours

- **Doctorant**, génie de l’information et des systèmes, Université Concordia — parcours accéléré, 4,30/4,30
- **B. Sc.**, mathématiques et informatique, Université McGill
- **Fondateur**, [Telotia](https://telotia.com) — systèmes d’IA attentifs aux preuves, actuellement en R-D préproduit
- **Directeur TI**, Society for Design and Process Science — [sdpsnet.org](https://sdpsnet.org)
- Français et anglais courants · mandarin langue maternelle

> *Il est toujours, partout et pour quiconque, un tort de croire quoi que ce soit sur la base d’une preuve insuffisante.*<br>
> — W. K. Clifford, *The Ethics of Belief* (1877)

<div align="center">

**Ouvert aux postes en ingénierie de recherche et en ML appliqué, ainsi qu’aux collaborations où la rigueur doit survivre à la démonstration.**

[LinkedIn](https://linkedin.com/in/mohan-qiao) · [Courriel](mailto:mohan.qiao@mail.concordia.ca) · [SDPS](https://sdpsnet.org) · [Telotia](https://telotia.com) · [English](./README.md)

<br/>

<img
  src="./assets/banners/neo-01-footer.gif"
  alt="Pied de page néoplasticiste animé"
  width="100%"
/>

</div>
