/**
 * Contenu français du CV principal.
 *
 * Ce fichier est l'unique endroit où modifier le document français :
 * textes, cartes, ordre et pagination. Les valeurs acceptent du HTML
 * en ligne (liens, <strong>, &nbsp;, entités). Les pages sont à
 * hauteur fixe : après toute modification, exportez le PDF et
 * vérifiez que rien ne déborde.
 */

import type { CVDocument } from "../src/types";

const fr: CVDocument = {
  label: "FR",
  htmlLang: "fr",
  title: "CV de Mohan Qiao",
  kicker: "Curriculum Vitae",
  name: "Mohan Qiao",
  subtitle: "Chercheur en apprentissage automatique &middot; Inférence statistique &middot; Logiciels de recherche",

  summary: "J'étudie comment les systèmes informatiques recueillent des données et les utilisent pour tirer des conclusions fiables : structures de proximité, inférence partagée, comparaisons bruitées et apprentissage à partir de raisonnements vérifiés. Formation en mathématiques et informatique (McGill); doctorat à Concordia par un parcours accéléré. <a href=\"./cv/academic/Mohan_Qiao_Academic_CV.pdf\">CV universitaire détaillé et résumés de recherche, en anglais</a>.",

  sidebar: {
    logo: {
      src: "./assets/concordia-wordmark-transparent.png",
      alt: "Université Concordia"
    },
    contacts: [
      { label: "Téléphone", href: "tel:+15145853689",                    text: "+1 (514) 585-3689" },
      { label: "Courriel",       href: "mailto:mohan.qiao@mail.concordia.ca", text: "mohan.qiao@mail.concordia.ca" },
      { label: "Courriel",       href: "mailto:mohan.qiao@mail.mcgill.ca",    text: "mohan.qiao@mail.mcgill.ca" },
      { label: "GitHub",         href: "https://github.com/Gavin-Qiao",       text: "github.com/Gavin-Qiao" },
      { label: "LinkedIn",       href: "https://linkedin.com/in/mohan-qiao",  text: "linkedin.com/in/mohan-qiao" }
    ],
    strengthsTitle: "Atouts cl&eacute;s",
    strengths: [
      "Agents LLM et m&eacute;moire externe",
      "Accumulation &eacute;pist&eacute;mique continue",
      "V&eacute;rification formelle (Lean 4)",
      "Plans d&rsquo;exp&eacute;rience statistiques",
      "Mesure comparative",
      "G&eacute;nie logiciel de recherche"
    ],
  },

  pages: [

    /* ------------------------------------------------ Page 1 */
    {
      sections: [
        {
          type: "projects",
          title: "Projets de recherche choisis",
          items: [
            {
              name: "Proximity Evidence Atlas",
              tag: "Structure de proximité multi-échelle",
              time: "Recherche d'applications",
              body: "Représentation à deux échelles des composantes connexes selon le soutien local et la liaison entre observations. Elle conserve des regroupements croisés qu'une hiérarchie unique peut perdre; des règles propres à l'application choisissent un regroupement ou une action. Théorie et implémentation développées; avantage pratique sur les méthodes plus simples encore à établir."
            },
            {
              name: "Mesure de tol&eacute;rance (MoT)",
              tag: "Inférence simultanée et réutilisation des observations",
              time: "Prépublication théorique préparée",
              body: "Champs de confiance locaux et arguments de transfert de perte permettant de partager les observations entre décisions avec garanties conjointes. Les implémentations traitent l'erreur numérique et les solutions de repli. L'application actuelle examine le coût d'un audit complet des erreurs de modèles face à des méthodes disposant des mêmes observations."
            },
            {
              name: "Probatio",
              tag: "Apprentissage à partir d'expériences vérifiées",
              time: "Expérimentation",
              body: "Chaîne de collecte de tentatives de preuve vérifiées par Lean, préparation des données, entraînement LoRA apparié et évaluation sur de nouveaux problèmes. Les expériences séparent les effets du retour et de la mémoire des mises à jour du modèle, et comparent historiques de corrections et preuves réussies. Le premier pilote n'a pas établi de gain fiable hors entraînement."
            },
            {
              name: "Mensura",
              tag: "Mesure par comparaisons bruitées",
              time: "Théorie et banc d'essai",
              body: "Sélection séquentielle de comparaisons et inférence d'ordres partiels et d'intervalles de rang. Les résultats majeurs portent sur les régions de confiance communes, le coût asymptotique d'acquisition et les conditions d'interprétation des comparaisons comme mesures d'attributs latents. Le banc d'essai comprend des expériences synthétiques et des réponses PISA."
            }
          ]
        },
        {
          type: "timeline",
          title: "Formation",
          items: [
            {
              name: "Doctorant (Ph.&nbsp;D.), g&eacute;nie de l&rsquo;information et des syst&egrave;mes",
              detail: ["Universit&eacute; Concordia", "4,30 / 4,30", "Cours doctoraux terminés", "Parcours acc&eacute;l&eacute;r&eacute; depuis les &eacute;tudes sup&eacute;rieures"],
              time: "2024&ndash;auj."
            },
            {
              name: "&Eacute;tudes sup&eacute;rieures, g&eacute;nie des syst&egrave;mes qualit&eacute;",
              detail: ["Universit&eacute; Concordia", "Transfert au doctorat avant l&rsquo;obtention du dipl&ocirc;me", "4,30 / 4,30", "Bourse au m&eacute;rite de Concordia"],
              time: "2023&ndash;2024"
            },
            {
              name: "B.&nbsp;Sc., math&eacute;matiques et informatique",
              detail: ["Universit&eacute; McGill", "Majeure conjointe", "3,62 / 4,00"],
              time: "2019&ndash;2022"
            },
            {
              name: "DEC Sciences de la nature",
              detail: ["Coll&egrave;ge Bois-de-Boulogne"],
              time: "2017&ndash;2019"
            }
          ]
        }
      ]
    },

    /* ------------------------------------------------ Page 2 */
    {
      sections: [
        {
          type: "projects",
          title: "Projets de recherche",
          items: [
            {
              name: "Gauging-Psi",
              tag: "Regroupement hiérarchique",
              time: "Relecture en attente",
              body: "Implémentation de partitions descendantes adaptatives selon des indices de séparation, mode, vallée et niveau; évaluation, rédaction et scripts de reproduction. Le manuscrit destiné à TPAMI attend une relecture et la clarification des questions d'intégrité de la recherche. Projet actuellement en pause."
            },
            {
              name: "Principia",
              tag: "Infrastructure de raisonnement en chambres",
              time: "2026",
              body: "Construction d&rsquo;une ossature ex&eacute;cutable pour un raisonnement tra&ccedil;able en chambres&nbsp;: contextes et r&ocirc;les typ&eacute;s, d&eacute;bat contradictoire, re&ccedil;us exp&eacute;rimentaux, synth&egrave;se gouvern&eacute;e et conditions explicites de cl&ocirc;ture. Un noyau Rust, un &eacute;tat embarqu&eacute;, des sch&eacute;mas et des tests de conformit&eacute; s&eacute;parent le raisonnement g&eacute;n&eacute;r&eacute; de l&rsquo;&eacute;tat faisant autorit&eacute;."
            },
            {
              name: "CONCIOUS",
              tag: "Connaissances aéronautiques et simulation",
              time: "Rôle terminé le 13 août 2026",
              body: "Conception de l'architecture et direction technique de l'équipe de Concordia : connaissances typées, moniteurs de logique temporelle, simulateur CUDA de Cessna 172 et évaluation avec JSBSim et X-Plane. Rapports sur le contrôle scripté et appris, les échecs de transfert et les évaluateurs. Rédaction et clarification de la propriété intellectuelle en attente."
            },
            {
              name: "PISA Creative LLM",
              tag: "&Eacute;valuation LLM et jugement humain",
              time: "Janv. 2025&ndash;auj.",
              body: "Impl&eacute;mentation d&rsquo;un cadre en ligne de commande pour &eacute;valuer les jugements LLM sur les r&eacute;ponses de pens&eacute;e cr&eacute;ative PISA 2022 par m&eacute;thodes comparative, holistique et crit&eacute;ri&eacute;e. La collecte comparative append-only est s&eacute;par&eacute;e du classement et permet la comparaison aux notes humaines dans 16 groupes pays-langue et sept items."
            },
            {
              name: "Plateforme de la soci&eacute;t&eacute; et du congr&egrave;s SDPS",
              tag: "Directeur TI b&eacute;n&eacute;vole",
              time: "2026-aujourd'hui",
              body: "Construction et exploitation de la plateforme de la soci&eacute;t&eacute; et de SDPS 2026&nbsp;: soumissions, &eacute;valuation par les pairs, ateliers, inscriptions, paiements, re&ccedil;us, administration, patrimoine et archives de publications r&eacute;cup&eacute;r&eacute;es avec Astro, Bun et Cloudflare Workers/D1/R2."
            },
            {
              name: "Application IA de pr&eacute;vention du cancer",
              tag: "Universit&eacute; de Calgary",
              time: "Sept. 2023&ndash;sept. 2024",
              body: "Conception de m&eacute;canismes de dialogue pilot&eacute;s par l&rsquo;IA pour des interventions comportementales personnalis&eacute;es visant la r&eacute;duction de la s&eacute;dentarit&eacute;, selon la m&eacute;thodologie Environment-Based Design et le cadre TASKS."
            }
          ]
        },
        {
          type: "publications",
          title: "Production de recherche",
          compact: true,
          items: [
            {
              authors: "Camarda, A., Cassotti, M., &hellip;, <strong>Qiao, M.</strong>, &hellip;, &amp; Lubart, T. (en &eacute;valuation).",
              title: "Cognitive Flexibility and Rigidity Across Cultures and Genders: Evidence from PISA Creative Problem-Solving."
            }
          ]
        },
        {
          type: "focus",
          title: "Axes de recherche",
          items: [
            { name: "Accumulation &eacute;pist&eacute;mique", desc: "Transformer des contributions faillibles en savoir organisationnel r&eacute;visable et li&eacute; aux preuves." },
            { name: "Mesure sous faillibilit&eacute;", desc: "S&eacute;parer ce que les donn&eacute;es soutiennent de ce qu&rsquo;un mod&egrave;le ou un &eacute;valuateur rapporte." },
            { name: "Syst&egrave;mes ancr&eacute;s dans un v&eacute;rificateur", desc: "Exp&eacute;riences appari&eacute;es, v&eacute;rifications formelles, trajectoires compl&egrave;tes et conclusions born&eacute;es." }
          ]
        }
      ]
    },

    /* ------------------------------------------------ Page 3 */
    {
      sections: [
        {
          type: "experience",
          title: "Exp&eacute;rience en recherche",
          items: [
            {
              name: "Assistant de recherche",
              tag: "Universit&eacute; Concordia, Pr Youmin Zhang",
              time: "F&eacute;vr.&ndash;juin 2023",
              body: "T&eacute;l&eacute;d&eacute;tection par drone pour la d&eacute;tection des feux de for&ecirc;t. Pilotage de DJI M300 avec LiDAR Zenmuse L1 pour l&rsquo;acquisition de donn&eacute;es environnementales et d&eacute;veloppement de cha&icirc;nes de post-traitement pour l&rsquo;analyse des donn&eacute;es capteurs."
            },
            {
              name: "Assistant de recherche",
              tag: "Universit&eacute; Concordia, Pr Jun Yan",
              time: "Mai&ndash;d&eacute;c. 2022",
              body: "Approches d&rsquo;apprentissage automatique pour la cybers&eacute;curit&eacute; des infrastructures cyberphysiques de l&rsquo;Internet des objets. Revues syst&eacute;matiques de la litt&eacute;rature et m&eacute;thodologies d&rsquo;int&eacute;gration de sources de donn&eacute;es diverses aux mod&egrave;les de cybers&eacute;curit&eacute;."
            }
          ]
        },
        {
          type: "experience",
          title: "Enseignement",
          tight: true,
          items: [
            {
              name: "Auxiliaire d&rsquo;enseignement",
              tag: "INSE 6411, Universit&eacute; Concordia",
              time: "Aut. 2024 et hiver 2025",
              body: "Coenseignement de s&eacute;ances aux cycles sup&eacute;rieurs en th&eacute;orie et m&eacute;thodologie de la conception de produits. Conception d&rsquo;&eacute;valuations et mentorat de projets de recherche &eacute;tudiants."
            },
            {
              name: "Tuteur en math&eacute;matiques et programmation",
              tag: "Tutorax, Laval",
              time: "Avr.&ndash;ao&ucirc;t 2023"
            },
            {
              name: "Tuteur en math&eacute;matiques, physique et programmation",
              tag: "Linguo 360, Montr&eacute;al",
              time: "Janv.&ndash;mai 2022"
            }
          ]
        },
        {
          type: "honors",
          title: "Engagement et distinctions",
          items: [
            {
              name: "Outstanding Service Award",
              tag: "Society for Design and Process Science (SDPS) &middot; soutien informatique",
              time: "2026"
            },
            {
              name: "Premier prix, symposium doctoral",
              tag: "SDPS 2026",
              time: "2026"
            },
            {
              name: "Directeur TI b&eacute;n&eacute;vole",
              tag: "Society for Design and Process Science (SDPS)",
              time: "Aujourd&rsquo;hui",
              body: "Conception et exploitation de la plateforme SDPS (<a href=\"https://sdpsnet.org\">sdpsnet.org</a>)."
            },
            { name: "Bourse au m&eacute;rite de Concordia", time: "2023" }
          ]
        },
        {
          type: "skills",
          title: "Comp&eacute;tences et langues",
          rows: [
            {
              name: "IA et apprentissage",
              items: ["IA agentique et orchestration", "Agents LLM", "RAG", "&Eacute;valuation de LLM et garde-fous", "Fiabilit&eacute; des agents", "IA neuro-symbolique", "Apprentissage par renforcement", "TALN"]
            },
            {
              name: "Programmation",
              items: ["Python", "TypeScript", "Rust", "Lean 4", "Elixir", "Java", "C/C++", "SQL"]
            },
            {
              name: "Syst&egrave;mes et infra",
              items: ["Cloudflare (Workers/D1/R2)", "Astro", "Node/Bun", "FastAPI", "OpenCV", "Docker", "CI/CD"]
            },
            {
              name: "M&eacute;thodes",
              items: ["Gouvernance de la preuve et audit", "V&eacute;rification formelle", "Validation de mod&egrave;les", "Plans d&rsquo;exp&eacute;rience", "Syst&egrave;mes qualit&eacute;"]
            },
            {
              name: "Langues",
              items: ["Fran&ccedil;ais (courant)", "Anglais (courant)", "Mandarin (langue maternelle)"]
            }
          ]
        }
      ]
    }
  ]
};

export default fr;
