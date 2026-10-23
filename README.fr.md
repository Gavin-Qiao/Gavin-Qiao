<!-- Profil GitHub de Gavin-Qiao (Mohan Qiao). English: README.md -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile/hero-fr-dark.svg">
  <img alt="Mohan Qiao. J'étudie comment les systèmes informatiques recueillent des données et quand elles justifient leurs conclusions. Recherche : mesure comparative et inférence. Ingénierie : logiciels de recherche et outils d'agents. Montréal : doctorat, Université Concordia." src="./assets/profile/hero-fr-light.svg" width="100%">
</picture>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-282D32?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-282D32?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Courriel](https://img.shields.io/badge/courriel-282D32?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)

[Recherche](#recherche) · [Ingénierie](#ingénierie) · [CV universitaire (PDF, anglais)](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [English](./README.md)

> [!NOTE]
> Prix 2026 : premier prix au symposium doctoral de la SDPS, et Outstanding Service Award de la SDPS pour le soutien informatique.

## Recherche

Je développe les mathématiques et les logiciels de recherche ensemble, autour d'une question : quand
les données qu'un système a recueillies justifient-elles la conclusion qu'il en tire? Une grande
partie de ces travaux n'est pas encore publiée. Le [CV universitaire](./cv/academic/cv.md) (en
anglais) présente davantage les méthodes et les questions ouvertes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile/research-fr-dark.svg">
  <img alt="Quatre axes de recherche. Mensura, en vedette : classements certifiés à partir de comparaisons bruitées; ce qu'un historique de comparaisons justifie déjà, quelles comparaisons recueillir ensuite et ce qu'aucune quantité de données ne peut identifier; théorie avancée et premier article en préparation. MoT, mesure de tolérance : des garanties honnêtes pour simplifier une tâche; prépublication prête et méthodes de comparaison pour Mensura. Atlas, preuves de proximité : une structure interprétable en grande dimension; validation appliquée en préparation. Probatio, raisonnement vérifié : ce que l'organisation apporte aux preuves vérifiées; chaîne expérimentale en marche, bénéfice pas encore établi." src="./assets/profile/research-fr-light.svg" width="100%">
</picture>

| Projet | Question | En cours |
| --- | --- | --- |
| [**Mensura**](./cv/academic/cv.md#mensura-comparison-efficient-measurement-under-noisy-judgments) | Quelles comparaisons bruitées recueillir, et quels classements, ordres partiels ou mesures justifient-elles? | Théorie avancée; un premier article est en préparation |
| [Mesure de tolérance (MoT)](./cv/academic/cv.md#measure-of-tolerance-mot-simultaneous-inference-and-evidence-reuse) | Quand des données partagées et payées justifient-elles de simplifier une tâche, avec une garantie honnête? | Prépublication prête; fournit des méthodes de comparaison à Mensura |
| [Atlas](./cv/academic/cv.md#atlas-multiscale-proximity-evidence) | Quelles structures de proximité conserver avant d'agir sur des données de grande dimension? | Théorie et logiciel en place; validation appliquée en préparation |
| [Probatio](./cv/academic/cv.md#probatio-learning-from-verified-computational-experience) | Que peuvent apporter la mémoire, la décomposition et la vérification à un modèle fixe en preuve vérifiée par machine? | Chaîne expérimentale en marche; bénéfice pas encore établi |

<details>
<summary><strong>Autres travaux de recherche</strong></summary>

- [Gauging-Psi](./cv/academic/cv.md#gauging-psi-hierarchical-clustering-manuscript) : regroupement hiérarchique avec décisions de partition adaptatives. Un manuscrit, actuellement en pause.
- [CONCIOUS](./cv/academic/cv.md#concious-source-grounded-aviation-knowledge-and-simulation) : connaissances aéronautiques fondées sur les sources et simulation de vol. J'ai conçu l'architecture et dirigé le travail technique de l'équipe de Concordia jusqu'en août 2026.
- Évaluation de la pensée créative PISA, avec le Pr Ricardo Primi : comparaison des jugements de LLM aux évaluations humaines.

</details>

## Ingénierie

| | Description | Technologies |
| --- | --- | --- |
| [**SDPS**](https://sdpsnet.org) | La plateforme de la Society for Design and Process Science et son [système de congrès](https://2026.sdpsnet.org) : soumissions, évaluation, inscriptions, paiements et adhésions. Outstanding Service Award 2026. | Astro · TypeScript · Bun · Cloudflare |
| [**vserve**](https://github.com/Gavin-Qiao/vserve) | Inférence LLM locale sur postes GPU : recherche de modèles, réglage selon la VRAM, contrôles d'état et bancs d'essai. | Python · vLLM · llama.cpp · CUDA |
| [**Expresso Calib**](https://github.com/Gavin-Qiao/expresso-calib) | Étalonnage multicaméra ChaRuCo pour la robotique, avec console web et passerelle caméra native pour macOS. | Python · OpenCV · FastAPI · Swift |
| [**Concordia Style**](https://github.com/Gavin-Qiao/concordia-style) | Un système de design typé. | React · Tailwind · TypeScript |
| **Organon** | Mémoire de recherche, rédaction universitaire et registre partagé d'une machine pour les agents de Claude Code et Codex. Privé. | TypeScript · Bun |

## CV sous forme de code

Le [CV universitaire](./cv/academic/Mohan_Qiao_Academic_CV.pdf) est compilé à partir d'une
[source Markdown](./cv/academic/cv.md) avec une [compilation LaTeX](./cv/academic/README.md). Ce
document détaillé est en anglais. Le dépôt contient aussi des CV condensés en anglais et en français
pour navigateur, avec contenu typé et feuille de style commune.

```bash
bun install && bun run check && bun run build
```

## Parcours

- Études doctorales en génie de l'information et des systèmes, Université Concordia : parcours accéléré, cours terminés, moyenne de 4,30/4,30.
- B. Sc. en mathématiques et informatique, Université McGill.
- Directeur TI bénévole, Society for Design and Process Science, depuis 2026.
- Français et anglais courants; mandarin langue maternelle.

> *Il est toujours, partout et pour quiconque, un tort de croire quoi que ce soit sur la base d'une preuve insuffisante.*<br>
> W. K. Clifford, *The Ethics of Belief* (1877)

Ouvert aux postes en ingénierie de recherche et en ML appliqué, ainsi qu'aux collaborations de recherche :
[CV](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [LinkedIn](https://linkedin.com/in/mohan-qiao) · [Courriel](mailto:mohan.qiao@mail.concordia.ca) · [English](./README.md)
