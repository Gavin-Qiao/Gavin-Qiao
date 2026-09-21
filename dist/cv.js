(() => {
  // src/renderer.ts
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === undefined)
          continue;
        if (key === "html")
          node.innerHTML = value;
        else if (key === "text")
          node.textContent = value;
        else
          node.setAttribute(key, value);
      }
    }
    for (const child of children)
      if (child)
        node.appendChild(child);
    return node;
  }
  function heading(item) {
    const h = el("h3", { html: item.name });
    if (item.tag) {
      h.appendChild(document.createTextNode(" "));
      h.appendChild(el("span", { html: item.tag }));
    }
    return h;
  }
  function dotted(parts) {
    const p = el("p");
    parts.forEach((part, i) => {
      if (i > 0)
        p.appendChild(el("span", { class: "dot" }));
      p.insertAdjacentHTML("beforeend", part);
    });
    return p;
  }
  function timeEl(time) {
    return time ? el("time", { html: time }) : null;
  }
  function cardArticle(item, className) {
    return el("article", { class: className }, el("div", { class: "card-head" }, heading(item), timeEl(item.time)), item.body ? el("p", { html: item.body }) : null);
  }
  function renderSection(section) {
    switch (section.type) {
      case "projects": {
        const grid = el("div", { class: "project-grid" });
        for (const item of section.items)
          grid.appendChild(cardArticle(item, "project-card"));
        return grid;
      }
      case "timeline": {
        const wrap = el("div", { class: "timeline" });
        for (const item of section.items) {
          wrap.appendChild(el("article", { class: "timeline-item" }, el("div", null, heading(item), item.detail ? dotted(item.detail) : null), timeEl(item.time)));
        }
        return wrap;
      }
      case "experience": {
        const wrap = el("div", { class: "stack" + (section.tight ? " tight" : "") });
        for (const item of section.items) {
          wrap.appendChild(item.body ? cardArticle(item, "experience-card") : el("article", { class: "mini-row" }, heading(item), timeEl(item.time)));
        }
        return wrap;
      }
      case "honors": {
        const wrap = el("div", { class: "honor-list" });
        for (const item of section.items) {
          wrap.appendChild(el("article", null, heading(item), timeEl(item.time), item.body ? el("p", { html: item.body }) : null));
        }
        return wrap;
      }
      case "publications": {
        const frag = document.createDocumentFragment();
        for (const item of section.items) {
          frag.appendChild(el("article", { class: "publication" }, el("p", { html: item.authors }), el("p", null, el("em", { html: item.title }))));
        }
        return frag;
      }
      case "focus": {
        const grid = el("div", { class: "focus-grid" });
        for (const item of section.items) {
          grid.appendChild(el("p", null, el("strong", { html: item.name }), el("span", { html: item.desc })));
        }
        return grid;
      }
      case "skills": {
        const panel = el("div", { class: "skills-panel" });
        for (const row of section.rows) {
          const p = el("p");
          for (const chip of row.items)
            p.appendChild(el("span", { html: chip }));
          panel.appendChild(el("div", { class: "skill-row" }, el("h3", { html: row.name }), p));
        }
        return panel;
      }
    }
  }
  function renderSidebar(doc) {
    const side = doc.sidebar;
    const aside = el("aside", { class: "sidebar" });
    if (side.logo) {
      aside.appendChild(el("div", { class: "affiliation-mark", "aria-label": side.logo.alt }, el("img", { src: side.logo.src, alt: side.logo.alt })));
    }
    const stack = el("section", { class: "contact-stack", "aria-label": "Contact" });
    for (const c of side.contacts) {
      stack.appendChild(el("a", { href: c.href, class: "contact-card", "data-label": c.label }, el("span", { text: c.text })));
    }
    aside.appendChild(stack);
    const strengths = el("section", { class: "side-section" }, el("h2", { html: side.strengthsTitle }));
    const list = el("ul", { class: "strength-list" });
    for (const s of side.strengths)
      list.appendChild(el("li", null, el("span", { html: s })));
    strengths.appendChild(list);
    if (side.quote) {
      const quote = el("blockquote", { class: "side-quote" }, el("strong", { html: side.quote.title }));
      quote.insertAdjacentHTML("beforeend", side.quote.text);
      strengths.appendChild(quote);
    }
    aside.appendChild(strengths);
    return aside;
  }
  function renderPage(doc, page, pageNumber, counter) {
    const article = el("article", {
      class: "page",
      "aria-label": `${doc.name} — ${pageNumber}`
    });
    article.appendChild(renderSidebar(doc));
    const content = el("section", { class: "content" }, el("header", { class: "hero" }, el("div", null, el("p", { class: "kicker", html: doc.kicker }), el("h1", { html: doc.name }), el("p", { class: "subtitle", html: doc.subtitle })), el("p", { class: "page-index", text: String(pageNumber).padStart(2, "0") })));
    if (pageNumber === 1 && doc.summary) {
      content.appendChild(el("p", { class: "summary", html: doc.summary }));
    }
    for (const section of page.sections) {
      const shell = el("section", {
        class: "section" + (section.compact ? " compact" : "") + (section.type === "focus" ? " focus-section" : "")
      }, el("div", { class: "section-title" }, el("span", { class: "section-index", text: String(++counter.n).padStart(2, "0") }), el("h2", { html: section.title })));
      shell.appendChild(renderSection(section));
      content.appendChild(shell);
    }
    article.appendChild(content);
    return article;
  }
  function pickLanguage(registry) {
    const codes = Object.keys(registry);
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (fromQuery && registry[fromQuery])
      return fromQuery;
    let stored = null;
    try {
      stored = window.localStorage.getItem("cv-lang");
    } catch {}
    if (stored && registry[stored])
      return stored;
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (nav && registry[nav])
      return nav;
    return registry.en ? "en" : codes[0];
  }
  function renderToggle(registry, active) {
    const codes = Object.keys(registry);
    if (codes.length < 2)
      return null;
    const nav = el("nav", { class: "lang-toggle", "aria-label": "Language" });
    for (const code of codes) {
      const a = el("a", {
        href: `?lang=${code}`,
        hreflang: code,
        lang: code,
        text: registry[code].label || code.toUpperCase()
      });
      if (code === active)
        a.setAttribute("aria-current", "true");
      nav.appendChild(a);
    }
    return nav;
  }
  function renderCV(registry) {
    const codes = Object.keys(registry);
    if (codes.length === 0)
      return;
    const lang = pickLanguage(registry);
    const doc = registry[lang];
    try {
      window.localStorage.setItem("cv-lang", lang);
    } catch {}
    document.documentElement.setAttribute("lang", doc.htmlLang || lang);
    document.title = doc.title;
    const root = document.getElementById("cv-root");
    if (!root)
      return;
    root.setAttribute("aria-label", doc.title);
    root.textContent = "";
    const counter = { n: 0 };
    doc.pages.forEach((page, i) => {
      root.appendChild(renderPage(doc, page, i + 1, counter));
    });
    const toggle = renderToggle(registry, lang);
    if (toggle)
      document.body.insertBefore(toggle, document.body.firstChild);
  }

  // content/master.en.ts
  var en = {
    label: "EN",
    htmlLang: "en",
    title: "Mohan Qiao CV",
    kicker: "Curriculum Vitae",
    name: "Mohan Qiao",
    subtitle: "Machine learning researcher &middot; Statistical inference &middot; Research software",
    summary: 'I study how computational systems collect evidence and use it to draw reliable conclusions. My work covers proximity structure, shared statistical inference, noisy comparisons, and learning from verified reasoning. Mathematics and computer science background (McGill); PhD studies at Concordia through an accelerated pathway. <a href="./cv/academic/Mohan_Qiao_Academic_CV.pdf">Detailed academic CV and research abstracts</a>.',
    sidebar: {
      logo: {
        src: "./assets/concordia-wordmark-transparent.png",
        alt: "Concordia University"
      },
      contacts: [
        { label: "Phone", href: "tel:+15145853689", text: "+1 (514) 585-3689" },
        { label: "Email", href: "mailto:mohan.qiao@mail.concordia.ca", text: "mohan.qiao@mail.concordia.ca" },
        { label: "Email", href: "mailto:mohan.qiao@mail.mcgill.ca", text: "mohan.qiao@mail.mcgill.ca" },
        { label: "GitHub", href: "https://github.com/Gavin-Qiao", text: "github.com/Gavin-Qiao" },
        { label: "LinkedIn", href: "https://linkedin.com/in/mohan-qiao", text: "linkedin.com/in/mohan-qiao" }
      ],
      strengthsTitle: "Core Strengths",
      strengths: [
        "LLM Agents &amp; External Memory",
        "Continual Epistemic Accumulation",
        "Formal Verification (Lean 4)",
        "Statistical Experiment Design",
        "Comparative Measurement",
        "Research Software Engineering"
      ]
    },
    pages: [
      {
        sections: [
          {
            type: "projects",
            title: "Selected Research Projects",
            items: [
              {
                name: "Proximity Evidence Atlas",
                tag: "Multiscale proximity structure",
                time: "Seeking applications",
                body: "Developed a two-scale representation that records connected components across neighbourhood support and linkage scales. It retains crossing groupings that a single hierarchy can lose; application-specific readers select groupings or actions. The theory and implementation are developed. Current work seeks a useful advantage over strong simpler methods."
              },
              {
                name: "Measure of Tolerance (MoT)",
                tag: "Simultaneous inference and evidence reuse",
                time: "Theoretical preprint prepared",
                body: "Developed local confidence fields and loss-transfer arguments for sharing observations across related decisions with joint guarantees. Implementations account for numerical error and provide fallback outcomes. Application work asks whether a complete model-error audit can cost less than strong methods using the same observations."
              },
              {
                name: "Probatio",
                tag: "Learning from verified experience",
                time: "Experiments",
                body: "Built a pipeline for collecting Lean-checked proof attempts, preparing training data, running matched LoRA experiments, and evaluating held-out problems. Experiments separate feedback and memory effects from weight updates and compare correction histories with successful endpoints. The first pilot did not establish a reliable held-out gain."
              },
              {
                name: "Mensura",
                tag: "Measurement from noisy comparisons",
                time: "Theory and working testbed",
                body: "Developing sequential comparison selection and inference for partial orders and rank intervals. Major results address shared confidence regions, asymptotic acquisition cost, and conditions for interpreting response comparisons as latent-attribute measurements. The testbed includes synthetic experiments and PISA creative-thinking responses."
              }
            ]
          },
          {
            type: "timeline",
            title: "Education",
            items: [
              {
                name: "Ph.D. Student, Information &amp; Systems Engineering",
                detail: ["Concordia University", "4.30 / 4.30", "Coursework completed", "Accelerated pathway from graduate studies"],
                time: "2024&ndash;Present"
              },
              {
                name: "Graduate Studies, Quality Systems Engineering",
                detail: ["Concordia University", "Transferred to PhD before degree completion", "4.30 / 4.30", "Concordia Merit Scholarship"],
                time: "2023&ndash;2024"
              },
              {
                name: "B.Sc. in Mathematics &amp; Computer Science",
                detail: ["McGill University", "Joint Major", "3.62 / 4.00"],
                time: "2019&ndash;2022"
              },
              {
                name: "DEC Science de la Nature",
                detail: ["Coll&egrave;ge Bois-de-Boulogne"],
                time: "2017&ndash;2019"
              }
            ]
          }
        ]
      },
      {
        sections: [
          {
            type: "projects",
            title: "Research Projects",
            items: [
              {
                name: "Gauging-Psi",
                tag: "Hierarchical clustering",
                time: "Draft review pending",
                body: "Implemented adaptive top-down partitioning using gap, mode, valley, and level cues; completed evaluation, manuscript preparation, and reproducibility scripts. The TPAMI-targeted draft awaits review and research-integrity clearance. This project is currently paused."
              },
              {
                name: "Principia",
                tag: "Chambered Reasoning Infrastructure",
                time: "2026",
                body: "Built an executable backbone for chambered, traceable reasoning: typed contexts and roles, adversarial debate, experiment receipts, governed synthesis, and explicit closure conditions. A Rust kernel, embedded state, schemas, and conformance tooling keep generated reasoning distinct from authoritative state."
              },
              {
                name: "CONCIOUS",
                tag: "Aviation knowledge and simulation",
                time: "Role ended August 13, 2026",
                body: "Designed the architecture and led the Concordia team's technical work: typed aviation knowledge, temporal-logic monitors, a CUDA Cessna 172 surrogate, and evaluation across JSBSim and X-Plane. Reports examine scripted and learned control, transfer failures, and evaluator design. Paper writing and IP clearance remain pending."
              },
              {
                name: "PISA Creative LLM",
                tag: "LLM &amp; Human-Judgment Evaluation",
                time: "Jan 2025&ndash;Present",
                body: "Implemented a CLI-first framework for evaluating LLM judgments on PISA 2022 creative-thinking responses across pairwise, holistic, and criteria-based methods. The design separates append-only comparison collection from ranking and supports comparison against trained human ratings across 16 country-language groups and seven items."
              },
              {
                name: "SDPS Society &amp; Conference Platform",
                tag: "Volunteer IT Director",
                time: "2026-present",
                body: "Built and operate the Society and SDPS 2026 platform across submissions, peer review, workshop portals, registration, payments, receipts, administration, people and heritage content, and recovered publication archives using Astro, Bun, and Cloudflare Workers/D1/R2."
              },
              {
                name: "AI-Enabled Cancer Prevention App",
                tag: "University of Calgary",
                time: "Sept 2023&ndash;Sept 2024",
                body: "Designed AI-driven dialogue mechanisms for personalized behavioral interventions targeting sedentary-behaviour reduction, applying Environment-Based Design methodology and the TASKS framework."
              }
            ]
          },
          {
            type: "publications",
            title: "Research Output",
            compact: true,
            items: [
              {
                authors: "Camarda, A., Cassotti, M., &hellip;, <strong>Qiao, M.</strong>, &hellip;, &amp; Lubart, T. (Under review).",
                title: "Cognitive Flexibility and Rigidity Across Cultures and Genders: Evidence from PISA Creative Problem-Solving."
              }
            ]
          },
          {
            type: "focus",
            title: "Research Focus",
            items: [
              { name: "Epistemic accumulation", desc: "Turning fallible contributions into revisable, evidence-bound organizational knowledge." },
              { name: "Measurement under fallibility", desc: "Separating what the data support from what a model or evaluator merely reports." },
              { name: "Verifier-grounded systems", desc: "Matched experiments, formal checks, complete trajectories, and bounded conclusions." }
            ]
          }
        ]
      },
      {
        sections: [
          {
            type: "experience",
            title: "Research Experience",
            items: [
              {
                name: "Research Assistant",
                tag: "Concordia University, Dr. Youmin Zhang",
                time: "Feb&ndash;Jun 2023",
                body: "Investigated UAV-based remote sensing for forest fire detection. Operated DJI M300 drones with Zenmuse L1 LiDAR for environmental data acquisition and built post-processing pipelines for sensor-data analysis."
              },
              {
                name: "Research Assistant",
                tag: "Concordia University, Dr. Jun Yan",
                time: "May&ndash;Dec 2022",
                body: "Investigated ML-based approaches to cyber-physical security in IoT. Conducted systematic literature reviews and developed methodologies for integrating diverse data sources into cybersecurity models."
              }
            ]
          },
          {
            type: "experience",
            title: "Teaching",
            tight: true,
            items: [
              {
                name: "Teaching Assistant",
                tag: "INSE 6411, Concordia University",
                time: "Fall 2024 &amp; Winter 2025",
                body: "Co-instructed graduate sessions on Product Design Theory &amp; Methodology. Designed assessments and mentored student research projects."
              },
              {
                name: "Math &amp; Programming Tutor",
                tag: "Tutorax, Laval",
                time: "Apr&ndash;Aug 2023"
              },
              {
                name: "Math, Physics &amp; Programming Tutor",
                tag: "Linguo 360, Montr&eacute;al",
                time: "Jan&ndash;May 2022"
              }
            ]
          },
          {
            type: "honors",
            title: "Service &amp; Honors",
            items: [
              {
                name: "Outstanding Service Award",
                tag: "Society for Design and Process Science (SDPS) &middot; IT support",
                time: "2026"
              },
              {
                name: "First Place, Doctoral Symposium",
                tag: "SDPS 2026",
                time: "2026"
              },
              {
                name: "Volunteer IT Director",
                tag: "Society of Design and Process Science (SDPS)",
                time: "Present",
                body: 'Built and operate the SDPS platform (<a href="https://sdpsnet.org">sdpsnet.org</a>).'
              },
              { name: "Concordia Merit Scholarship", time: "2023" }
            ]
          },
          {
            type: "skills",
            title: "Skills &amp; Languages",
            rows: [
              {
                name: "AI &amp; ML",
                items: ["Agentic AI &amp; Orchestration", "LLM Agents", "RAG", "LLM Evaluation &amp; Guardrails", "Agent Reliability", "Neuro-Symbolic AI", "Reinforcement Learning", "NLP"]
              },
              {
                name: "Programming",
                items: ["Python", "TypeScript", "Rust", "Lean 4", "Elixir", "Java", "C/C++", "SQL"]
              },
              {
                name: "Systems &amp; Infra",
                items: ["Cloudflare (Workers/D1/R2)", "Astro", "Node/Bun", "FastAPI", "OpenCV", "Docker", "CI/CD"]
              },
              {
                name: "Methods",
                items: ["Evidence Governance &amp; Audit", "Formal Verification", "Model Validation", "Experiment Design", "Quality Systems"]
              },
              {
                name: "Languages",
                items: ["English (Fluent)", "French (Fluent)", "Mandarin Chinese (Native)"]
              }
            ]
          }
        ]
      }
    ]
  };
  var master_en_default = en;

  // content/master.fr.ts
  var fr = {
    label: "FR",
    htmlLang: "fr",
    title: "CV de Mohan Qiao",
    kicker: "Curriculum Vitae",
    name: "Mohan Qiao",
    subtitle: "Chercheur en apprentissage automatique &middot; Inférence statistique &middot; Logiciels de recherche",
    summary: `J'étudie comment les systèmes informatiques recueillent des données et les utilisent pour tirer des conclusions fiables : structures de proximité, inférence partagée, comparaisons bruitées et apprentissage à partir de raisonnements vérifiés. Formation en mathématiques et informatique (McGill); doctorat à Concordia par un parcours accéléré. <a href="./cv/academic/Mohan_Qiao_Academic_CV.pdf">CV universitaire détaillé et résumés de recherche, en anglais</a>.`,
    sidebar: {
      logo: {
        src: "./assets/concordia-wordmark-transparent.png",
        alt: "Université Concordia"
      },
      contacts: [
        { label: "Téléphone", href: "tel:+15145853689", text: "+1 (514) 585-3689" },
        { label: "Courriel", href: "mailto:mohan.qiao@mail.concordia.ca", text: "mohan.qiao@mail.concordia.ca" },
        { label: "Courriel", href: "mailto:mohan.qiao@mail.mcgill.ca", text: "mohan.qiao@mail.mcgill.ca" },
        { label: "GitHub", href: "https://github.com/Gavin-Qiao", text: "github.com/Gavin-Qiao" },
        { label: "LinkedIn", href: "https://linkedin.com/in/mohan-qiao", text: "linkedin.com/in/mohan-qiao" }
      ],
      strengthsTitle: "Atouts cl&eacute;s",
      strengths: [
        "Agents LLM et m&eacute;moire externe",
        "Accumulation &eacute;pist&eacute;mique continue",
        "V&eacute;rification formelle (Lean 4)",
        "Plans d&rsquo;exp&eacute;rience statistiques",
        "Mesure comparative",
        "G&eacute;nie logiciel de recherche"
      ]
    },
    pages: [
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
                body: 'Conception et exploitation de la plateforme SDPS (<a href="https://sdpsnet.org">sdpsnet.org</a>).'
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
  var master_fr_default = fr;

  // src/main.ts
  renderCV({ en: master_en_default, fr: master_fr_default });
})();
