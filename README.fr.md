<!-- Profil GitHub de Gavin-Qiao (Mohan Qiao). English: README.md -->

<div align="center">
  <img src="./assets/banners/neo-01-grid.gif" alt="Composition néoplasticiste animée portant le nom de Mohan Qiao" width="100%" />

### Chercheur en apprentissage automatique et ingénieur de recherche

**Inférence statistique · mesure comparative · systèmes d'apprentissage automatique**

J'étudie comment les systèmes informatiques recueillent des données et les utilisent pour tirer des conclusions fiables.

Doctorant en génie de l'information et des systèmes à l'Université Concordia.<br>
Formation en mathématiques et informatique · Montréal · bilingue FR / EN.

[CV universitaire (PDF, anglais)](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [Résumés de recherche (anglais)](./cv/academic/cv.md) · [English](./README.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-E30613?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-0055A4?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Courriel](https://img.shields.io/badge/courriel-111111?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)
[![Compilation du CV](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml/badge.svg)](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml)

</div>

> Prix 2026 : premier prix au symposium doctoral SDPS; Outstanding Service Award de la SDPS pour le soutien informatique.

## Recherche en cours

Je développe les modèles mathématiques et les logiciels de recherche ensemble. Mes projets portent sur la représentation des structures, la réutilisation des observations, le choix des comparaisons et l'apprentissage à partir de raisonnements vérifiés. Une grande partie de ces travaux n'est pas encore publiée. Le [CV universitaire](./cv/academic/cv.md) présente les méthodes, résultats et questions ouvertes en détail.

| Projet | Question | État actuel |
| --- | --- | --- |
| [Atlas](./cv/academic/cv.md#atlas-multiscale-proximity-evidence) | Quelles structures de proximité conserver avant de choisir un regroupement ou une action? | Théorie et implémentation développées; recherche d'applications apportant un avantage sur les méthodes plus simples |
| [Mesure de tolérance (MoT)](./cv/academic/cv.md#measure-of-tolerance-mot-simultaneous-inference-and-evidence-reuse) | Quand les mêmes observations justifient-elles plusieurs décisions locales avec une garantie statistique conjointe? | Prépublication théorique préparée; développement d'une application à l'audit des erreurs de modèles |
| [Mensura](./cv/academic/cv.md#mensura-comparison-efficient-measurement-under-noisy-judgments) | Quelles comparaisons bruitées recueillir et quels classements ou mesures permettent-elles? | Développement théorique, résultats majeurs et banc d'essai opérationnel |
| [Probatio](./cv/academic/cv.md#probatio-learning-from-verified-computational-experience) | Le retour d'un vérificateur et l'expérience des tentatives précédentes améliorent-ils la résolution de nouveaux problèmes? | Chaîne expérimentale implémentée; bénéfice sur les problèmes tenus à l'écart encore à établir |

### Autres travaux de recherche

- [Gauging-Psi](./cv/academic/cv.md#gauging-psi-hierarchical-clustering-manuscript) : regroupement hiérarchique avec décisions de partition adaptatives. Projet en pause; manuscrit destiné à TPAMI en attente de relecture et de clarification des questions d'intégrité de la recherche.
- [CONCIOUS](./cv/academic/cv.md#concious-source-grounded-aviation-knowledge-and-simulation) : extraction et représentation typée de connaissances aéronautiques, simulation de vol CUDA et évaluation avec JSBSim et X-Plane. J'ai conçu l'architecture et dirigé le travail technique de l'équipe de Concordia jusqu'en août 2026. La rédaction et la clarification des droits de propriété intellectuelle restent en attente.
- Évaluation de la pensée créative PISA : collaboration avec le Pr Ricardo Primi pour comparer les jugements de LLM aux évaluations humaines selon des méthodes comparative, holistique et critériée.

## Ingénierie et engagement

### [SDPS](https://sdpsnet.org) : infrastructure de société savante et de congrès

Astro · TypeScript · Bun · Cloudflare Workers / D1 / R2 · paiements · courriel transactionnel

J'ai construit et je maintiens la plateforme de la Society for Design and Process Science et son [système de congrès SDPS 2026](https://2026.sdpsnet.org). Ils gèrent les soumissions, l'évaluation par les pairs, les ateliers, les inscriptions, les paiements, les adhésions et l'administration. J'ai également récupéré les archives de publications et je maintiens l'infrastructure. Les sites sont publics; le code opérationnel reste privé.

Ce travail a reçu le Outstanding Service Award 2026 de la SDPS pour le soutien informatique.

### [vserve](https://github.com/Gavin-Qiao/vserve) : exploitation locale de l'inférence LLM

Python · uv · vLLM · llama.cpp · CUDA · systemd

Une interface en ligne de commande pour l'inférence sur postes GPU : recherche de modèles, réglage selon la VRAM, choix du moteur et des analyseurs d'outils, profils réutilisables, contrôles d'état, bancs d'essai et diagnostic des services.

[Code](https://github.com/Gavin-Qiao/vserve) · [Commandes](https://github.com/Gavin-Qiao/vserve#commands) · [Versions](https://github.com/Gavin-Qiao/vserve/releases)

### [Expresso Calib](https://github.com/Gavin-Qiao/expresso-calib) : étalonnage multicaméra pour la robotique

Python · FastAPI · OpenCV · WebSocket · Swift · interface web

Une console locale d'étalonnage ChaRuCo avec accumulateurs indépendants, sélection automatique de la caméra, contrôles RMS adaptés à la résolution, conservation des images retenues, générateur de cible pour iPad et passerelle caméra native pour macOS.

[Code](https://github.com/Gavin-Qiao/expresso-calib) · [Modèle de confiance](https://github.com/Gavin-Qiao/expresso-calib#trust-model)

Mes autres travaux publics comprennent [Concordia Style](https://github.com/Gavin-Qiao/concordia-style), un système de design typé avec React et Tailwind.

## CV sous forme de code

Le [CV universitaire actuel](./cv/academic/Mohan_Qiao_Academic_CV.pdf) dispose d'une [source Markdown](./cv/academic/cv.md) et d'une [compilation LaTeX](./cv/academic/README.md). Les liens internes fonctionnent dans les deux formats. Ce document détaillé est en anglais.

Le dépôt contient aussi des CV condensés en anglais et en français pour navigateur, avec contenu typé et feuille de style commune. La CI vérifie les types, les liens et le fichier JavaScript généré.

```bash
bun install
bun run check
bun run build
bun run dev
```

## Parcours

- Études doctorales en génie de l'information et des systèmes, Université Concordia : parcours accéléré, cours terminés, moyenne de 4,30/4,30.
- B. Sc. en mathématiques et informatique, Université McGill.
- Directeur TI bénévole, Society for Design and Process Science, depuis 2026.
- Français et anglais courants; mandarin langue maternelle.

> *Il est toujours, partout et pour quiconque, un tort de croire quoi que ce soit sur la base d'une preuve insuffisante.*<br>
> W. K. Clifford, *The Ethics of Belief* (1877)

<div align="center">

Ouvert aux postes en ingénierie de recherche et en ML appliqué, ainsi qu'aux collaborations de recherche.

[CV](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [LinkedIn](https://linkedin.com/in/mohan-qiao) · [Courriel](mailto:mohan.qiao@mail.concordia.ca) · [GitHub](https://github.com/Gavin-Qiao) · [English](./README.md)

<br/>
<img src="./assets/banners/neo-01-footer.gif" alt="Pied de page néoplasticiste animé" width="100%" />

</div>
