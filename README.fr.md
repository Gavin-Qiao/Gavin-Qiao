<!-- Profil GitHub de Gavin-Qiao (Mohan Qiao). English: README.md -->

<div align="center">
  <img
    src="./assets/banners/neo-01-grid.gif"
    alt="Composition néoplasticiste animée portant le nom de Mohan Qiao"
    width="100%"
  />

### Chercheur en apprentissage automatique et ingénieur de recherche

**Apprentissage non supervisé · mesure statistique · systèmes d’IA auditables**

J’étudie comment des preuves incertaines peuvent soutenir des structures, des mesures et des décisions assistées par machine qui demeurent défendables.

Doctorant en génie de l’information et des systèmes à l’Université Concordia.<br>
Formation en mathématiques et informatique · Montréal · bilingue FR / EN.

[**EN**](./README.md) · [**FR**](./README.fr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-E30613?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-0055A4?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Telotia](https://img.shields.io/badge/telotia.com-111111?style=flat-square&logo=safari&logoColor=white)](https://telotia.com)
[![Courriel](https://img.shields.io/badge/courriel-111111?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)
[![Compilation du CV](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml/badge.svg)](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml)

</div>

> **Distinctions 2026** · **Premier prix**, symposium doctoral SDPS · **Outstanding Service Award**, SDPS — contributions exceptionnelles au soutien informatique

## Recherche en cours

Mes travaux étudient comment des preuves informatiques incertaines peuvent soutenir des conclusions utiles sans transformer silencieusement l’incertitude en certitude. Ces projets ne sont pas encore publiés; leurs manuscrits et dépôts demeurent privés pendant le développement. Les descriptions indiquent la question et l’état actuel, non un résultat achevé.

| Programme | Axe de recherche | État actuel |
| --- | --- | --- |
| **Proximity Evidence Atlas** | Retrouver et représenter une structure à partir de preuves de proximité sans fixer le nombre de groupes ni imposer prématurément une partition unique | Manuscrit et implémentation en cours; **premier prix, symposium doctoral SDPS 2026** |
| **Mesure de tolérance (MoT)** | Certifier quand une similarité statistique locale suffit pour une action et une fonction de perte déclarées, avec solution de repli explicite | Théorie centrale en développement; applications bornées mises à l’essai; domaine d’application encore ouvert |
| **Probatio** | Tester, à budget égal, si une organisation agentique qui conserve ses preuves améliore ce qu’un même modèle faillible peut justifier | Qualification expérimentale en cours; **aucun gain de performance encore revendiqué** |
| **Mensura** | Tirer de comparaisons clairsemées uniquement les relations réellement identifiées, notamment des ordres partiels, ensembles de rangs et abstentions de principe | Développement théorique et informatique actif |

Mes travaux appliqués comprennent également **CONCIOUS**, qui relie connaissances publiques, moniteurs formels et simulation de vol, ainsi que **PISA Creative LLM**, qui compare les jugements de modèles et d’évaluateurs humains sur des réponses de pensée créative.

## Ingénierie et engagement choisis

### [SDPS](https://sdpsnet.org) — infrastructure de société savante et de congrès en production

**Astro · TypeScript · Bun · Cloudflare Workers / D1 / R2 · paiements · courriel transactionnel**

J’ai conçu, reconstruit et j’exploite la plateforme de la Society for Design and Process Science et son [système de congrès SDPS 2026](https://2026.sdpsnet.org) : soumissions, évaluation par les pairs, inscriptions, ateliers, paiements, reçus, adhésion, administration, contenu historique et archives de publications récupérées. Le système déployé est public; son code opérationnel demeure privé.

Ce travail a reçu le **Outstanding Service Award 2026 de la SDPS** pour des contributions exceptionnelles au soutien informatique.

[Plateforme de la société](https://sdpsnet.org) · [SDPS 2026](https://2026.sdpsnet.org)

### [vserve](https://github.com/Gavin-Qiao/vserve) — exploitation locale de l’inférence LLM

**Python · uv · vLLM · llama.cpp · CUDA · systemd**

Une interface publique en ligne de commande couvrant tout le cycle d’un poste d’inférence : découverte des modèles, réglage selon la VRAM, sélection du moteur et des analyseurs d’outils, profils réutilisables, contrôles d’état, bancs d’essai, diagnostic et coordination sûre des services.

[Parcourir le code](https://github.com/Gavin-Qiao/vserve) · [Consulter les commandes](https://github.com/Gavin-Qiao/vserve#commands) · [Voir les versions](https://github.com/Gavin-Qiao/vserve/releases)

### [Expresso Calib](https://github.com/Gavin-Qiao/expresso-calib) — étalonnage multicanal en direct pour la robotique

**Python · FastAPI · OpenCV · WebSocket · Swift · interface web**

Une console locale d’étalonnage ChaRuCo avec accumulateurs indépendants, sélection automatique de la meilleure caméra, mesure RMS adaptée à la résolution, conservation des images acceptées, génération d’une cible pour iPad et passerelle caméra native pour macOS.

[Parcourir le code](https://github.com/Gavin-Qiao/expresso-calib) · [Consulter le modèle de confiance](https://github.com/Gavin-Qiao/expresso-calib#trust-model)

## Code public

| Dépôt | Ce qu’il démontre |
| --- | --- |
| [**vserve**](https://github.com/Gavin-Qiao/vserve) | Génie logiciel Python pour des environnements d’inférence GPU en évolution rapide |
| [**Expresso Calib**](https://github.com/Gavin-Qiao/expresso-calib) | Vision artificielle, concurrence, artefacts d’audit et modèle de confiance délibérément borné |
| [**Concordia Style**](https://github.com/Gavin-Qiao/concordia-style) | Fondations typées d’un système de design React et Tailwind |

Outils principaux : **Python · TypeScript · Lean 4 · modélisation statistique · plans d’expérience · systèmes ML · Cloudflare**.

## CV sous forme de code

Ce dépôt de profil contient mon CV bilingue sous forme de système de publication typé : un modèle de contenu, des éditions anglaise et française, trois variantes de document, une feuille de style d’impression et une vérification CI qui refuse un paquet navigateur périmé.

```bash
bun install
bun run check
bun run build
bun run dev
```

## Parcours

- **Doctorant**, génie de l’information et des systèmes, Université Concordia — parcours accéléré, 4,30/4,30
- **B. Sc.**, mathématiques et informatique, Université McGill
- **Cofondateur**, [Telotia](https://telotia.com) — systèmes d’IA attentifs aux preuves en R-D préproduit
- **Directeur TI bénévole**, Society for Design and Process Science — [sdpsnet.org](https://sdpsnet.org)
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
