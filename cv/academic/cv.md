# Mohan Qiao

PhD student, Information and Systems Engineering | Concordia University | Montréal, Canada

[mohan.qiao@mail.concordia.ca](mailto:mohan.qiao@mail.concordia.ca) | [github.com/Gavin-Qiao](https://github.com/Gavin-Qiao) | [linkedin.com/in/mohan-qiao](https://www.linkedin.com/in/mohan-qiao/)

## Research interests

I study how computational systems collect evidence and use it to draw reliable conclusions. My work covers structure in proximity data, shared statistical inference, measurement from noisy comparisons, and learning from verified reasoning. I develop the mathematics and software together, with experiments to test when a method helps and where its assumptions fail.

## Education

### PhD studies, Information and Systems Engineering || 2024-present

Concordia University. GPA: 4.30/4.30. Doctoral coursework completed; accelerated transfer from graduate studies in Quality Systems Engineering.

### Graduate studies, Quality Systems Engineering || 2023-2024

Concordia University. GPA: 4.30/4.30. Transferred to the PhD before completing the master's degree.

### BSc, Mathematics and Computer Science || 2019-2022

McGill University. Joint Major. GPA: 3.62/4.00.

## Awards

- First place, SDPS 2026 Doctoral Symposium (2026).
- Outstanding Service Award, SDPS, for IT support and service contributions (2026).
- Concordia Merit Scholarship (2023).

## Research, leadership, and service

### Research architecture and team leadership, CONCIOUS || Through August 2026

Designed the research architecture and led the Concordia team's technical work within a multi-institution aviation collaboration. Implemented knowledge-to-simulation infrastructure and prepared technical reports. See the [CONCIOUS research abstract](#concious-source-grounded-aviation-knowledge-and-simulation) for technical details and manuscript status.

### LLM assessment research, PISA creative thinking || 2025-present

Collaborating with Prof. Ricardo Primi on computational assessment. Built a framework for collecting pairwise, holistic, and criteria-based judgments and comparing them with human ratings.

### Volunteer IT Director, Society for Design and Process Science || 2026-present

Built and maintain [sdpsnet.org](https://sdpsnet.org) and the [SDPS 2026 platform](https://2026.sdpsnet.org), including submissions, peer review, workshops, registration, payments, and administration. Recovered publication archives and manage the applications and Cloudflare infrastructure.

**Earlier research appointments:** Research Assistant, Concordia University, with Dr. Youmin Zhang (February-June 2023), on UAV/LiDAR environmental sensing; with Dr. Jun Yan (May-December 2022), on machine learning for cyber-physical security.

**Teaching:** Teaching Assistant, INSE 6411, Product Design Theory and Methodology, Concordia University (Fall 2024 and Winter 2025).

## Technical skills and languages

Python, TypeScript, Rust, Lean 4, SQL; PyTorch, NumPy/SciPy, Git, Linux, Docker, CI/CD, Cloudflare Workers/D1/R2. Mathematical analysis, experimental design, numerical verification, reproducible evaluation, and research software. English and French (fluent); Mandarin Chinese (native).

<!-- page: Research overview | Proximity and shared statistical evidence -->

My four main projects approach evidence at different stages: [Atlas](#atlas-multiscale-proximity-evidence) represents structure, [MoT](#measure-of-tolerance-mot-simultaneous-inference-and-evidence-reuse) studies when observations can be reused, [Mensura](#mensura-comparison-efficient-measurement-under-noisy-judgments) decides which comparisons to collect, and [Probatio](#probatio-learning-from-verified-computational-experience) tests learning from verified experience. Each has its own mathematical assumptions and evaluation questions.

## Atlas: multiscale proximity evidence

**Status:** Theory and research implementation developed; seeking applications that demonstrate an advantage over simpler methods.

Clustering usually returns a partition or hierarchy, but a dataset may support several overlapping or scale-dependent groupings. Atlas asks how much of that structure we can retain before choosing a grouping for a particular application. Its finite construction uses two parameters: a neighbourhood scale for local support and a linkage scale for connecting observations. It records connected components across both, retaining alternatives that a single hierarchy or one-parameter summary can lose. A separate decision rule, called a reader, uses the application's assumptions and loss function to select a grouping or action.

I developed the representation, query interfaces, and analyses of what information they preserve. I also implemented readers to test downstream uses. This separates three questions that clustering often combines: what proximity structure is present, which interpretations the evidence identifies, and whether a chosen grouping helps with the application.

- Exact finite representations and path-bottleneck queries preserve connectivity across the two scales. Information-loss results show what simpler summaries discard.
- Results on crossing groupings and flat-partition identification explain when the representation leaves several clusterings possible.
- I tested contextual and learned readers on grouping, retrieval, and selection problems. Stronger controls reduced several earlier gains; the next application must establish what Atlas adds beyond those controls.

**Methods:** Multiscale geometry, graph connectivity, combinatorial representation, partial identification, structured prediction, and calibration under explicit assumptions.

## Measure of Tolerance (MoT): simultaneous inference and evidence reuse

**Status:** Theoretical preprint prepared; seeking applications. Current application development focuses on complete model-error audits.

Statistical audits often ask related questions about overlapping groups or regions. Testing each separately repeats work; pooling observations without justification can hide errors. MoT studies when the same observations can support several local decisions with a joint statistical guarantee. The theory connects local homogeneity to approximation, coarsening, and reuse, then uses a loss bound to justify the proposed action. A decision is supported within a specified tolerance, shown to exceed it, or left unresolved.

I developed local confidence fields, loss-transfer arguments, and implementations that account for numerical error and return a fallback when the evidence is insufficient. The current application is a complete model-error report across groups and thresholds. Its practical test is whether sharing evidence through MoT reduces the cost of that report compared with strong methods given the same observations.

- The theory gives simultaneous and time-uniform local bounds under specified geometries and observation models, and identifies limits on what can be inferred about homogeneity.
- The software implements certificate queries, adaptive coarsening, exact or conservative calculations, and unresolved or fallback outcomes.
- A matched development audit used 14-29% fewer label reveals across three seeds. Independent confirmation and an advantage in total cost remain to be established.

**Methods:** Sequential inference, dependence-aware evidence combination, local KL bounds, adaptive acquisition, shared auditing, and numerical certification.

<!-- page: Research overview | Comparative measurement and verified learning -->

## Mensura: comparison-efficient measurement under noisy judgments

**Status:** Theoretical development, with major results and a working experimental testbed. Practical acquisition and measurement questions remain open.

It can be easier to compare two responses than to assign each a calibrated score. Yet even many comparisons may leave the ranking or the attribute of interest uncertain. Mensura studies which comparisons to collect and what conclusions the resulting experiment supports. The experiment specifies its entities, tasks, judges, costs, and target claims. Sequential inference returns supported relations, partial orders, or rank intervals; unresolved comparisons stay unresolved rather than becoming ties. A measurement model states the additional assumptions needed to interpret response comparisons as evidence about latent attributes.

I developed the mathematical framework and a testbed using synthetic comparison processes and real PISA creative-thinking responses. I want to reduce the number of judgments needed for useful assessment while distinguishing a precise response ranking from a valid measure of a psychological attribute or capability.

- A shared sequential confidence region gives consistent relation and rank statements for the full roster in a fixed finite model. Characteristic-information results describe asymptotic acquisition cost under stated regularity assumptions.
- Conditional response-to-trait results transfer coverage through an explicit measurement relation. Results on task-dependent measurement identify uncertainty that more repetitions alone cannot resolve.
- The testbed supports controlled studies of judges and allocation strategies, with replay. A 64-response PISA study supported 927 of 2,016 pair directions but did not reach its prescribed total-order target.

**Methods:** Sequential experimental design, noisy comparisons, partial orders, identification regions, information-based acquisition, and measurement validity.

## Probatio: learning from verified computational experience

**Status:** Experimental research; the collection, training, verification, and evaluation pipeline is implemented.

Can a model learn something useful from its failed attempts? Probatio tests how feedback and retained experience affect performance on new problems. The first experiments use formal mathematics: Lean checks submitted proofs, and the system records attempts, corrections, resource use, and final outcomes. Experiments with unchanged model weights test the effect of feedback and memory; matched training experiments test what weight updates add.

I built the trajectory collection, training-data preparation, and held-out evaluation pipeline. It tests whether rejected attempts and accepted corrections help the model beyond replaying successful endpoints. Lean verifies a formal proof in its specified environment; mathematical novelty and correspondence to an informal question require separate assessment.

- Controlled comparisons separate independent attempts, checker feedback, retained history, and training on successful endpoints or correction histories.
- The pipeline has completed LoRA training, training-example reproduction, and held-out evaluation. The first small pilot did not establish a reliable held-out improvement.
- Experimental questions include how often useful corrections can be collected and whether training helps the model distinguish them from rejected reasoning when generating new solutions.

**Methods:** LLM experimentation, formal verification, feedback and memory, matched training controls, trajectory analysis, and reproducible evaluation.

<!-- page: Related research and manuscripts | Contributions and current status -->

## Gauging-Psi: hierarchical clustering manuscript

**Status:** TPAMI-targeted draft pending review; research-integrity clearance unresolved. Paused outside the main research programme.

Gauging-Psi is a hierarchical clustering method that does not require a prespecified cluster count. It evaluates top-down candidate partitions with adaptive decisions based on gap, mode, valley, and level cues. I implemented the algorithm, ran the evaluation, prepared the manuscript, and assembled a reproducibility package with frozen code and figure-generation scripts.

The manuscript distinguishes conceptual contributions from performance results and examines the reproduction and attribution of earlier methods. The intended venue is IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI).

## CONCIOUS: source-grounded aviation knowledge and simulation

**Status:** Paper writing pending; IP clearance unresolved. Concordia-team role concluded on August 13, 2026.

**Role:** Former research architect and team lead within Concordia's contribution to the multi-institution project.

Flight-control experiments often begin with a simulator, action space, and reward function already in place. CONCIOUS studies how aviation knowledge becomes those inputs. Aircraft handbooks and FAA training standards provide normative requirements; simulator interfaces define available actions and observations. Typed records retain citations, units, source authority, and permitted uses when the knowledge enters monitors, scripted experts, training, or evaluation. This makes the controller's and evaluator's assumptions traceable and allows direct comparisons between learned control and explicit procedures.

I designed the architecture, implemented the GPU surrogate and supporting software, and coordinated the Concordia team's technical work. I also wrote technical reports and manuscript material covering the integrated system:

- The knowledge layer contains LinkML-typed source records, 22 temporal-logic formula/binding records, and a 262-entry simulator action catalogue. Signal and Linear Temporal Logic connect obligations to trace variables for offline monitor replay.
- A CUDA-vectorized Cessna 172 surrogate supports behavioral cloning from scripted experts, bounded residual PPO, and instrument-history student experiments. A stored five-task run used 245,760 pooled simulator instances. Learned control covered five continuous axes.
- CUDA, JSBSim, and X-Plane interfaces support scripted-versus-learned comparisons, seeded regression tests, and SI-unit trajectory exports. Execution traces distinguish a policy's proposed actions from those actually applied by the active controller.
- Ablations traced knowledge benefits to expert construction; reward shaping did not consistently help. Reports document failed transfers between simulators and an inflated landing score corrected by a more faithful touchdown criterion.

The experiments concern simulation rather than real-aircraft validation or certification. Incident-driven scenario coverage and full online assurance remain incomplete. Completing the paper and releasing restricted materials depend on clarification of IP and publication arrangements.

## Manuscript and availability notes

Much of this work is unpublished. Reports, research software, and manuscripts can be discussed subject to the applicable publication, data-access, and IP conditions.
