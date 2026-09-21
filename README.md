<!-- GitHub profile for Gavin-Qiao (Mohan Qiao). French: README.fr.md -->

<div align="center">
  <img src="./assets/banners/neo-01-grid.gif" alt="Animated Neo-Plasticist composition bearing the name Mohan Qiao" width="100%" />

### Machine learning researcher & research engineer

**Statistical inference · comparative measurement · machine learning systems**

I study how computational systems collect evidence and use it to draw reliable conclusions.

PhD student in Information & Systems Engineering at Concordia University.<br>
Mathematics and computer science background · Montréal · bilingual EN / FR.

[Academic CV (PDF)](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [Research abstracts](./cv/academic/cv.md) · [Français](./README.fr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-E30613?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-0055A4?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Email](https://img.shields.io/badge/email-111111?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)
[![CV build](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml/badge.svg)](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml)

</div>

> 2026 awards: First place, SDPS Doctoral Symposium; Outstanding Service Award, SDPS, for IT support.

## Current research

I develop mathematics and research software together. The projects below ask how to represent structure, reuse observations, choose comparisons, and learn from verified experience. Much of the work is unpublished. The [academic CV](./cv/academic/cv.md) gives the methods, results, and open questions in more detail.

| Project | Question | Current status |
| --- | --- | --- |
| [Atlas](./cv/academic/cv.md#atlas-multiscale-proximity-evidence) | What proximity structure should we preserve before choosing a clustering or downstream action? | Theory and implementation developed; seeking applications that improve on simpler methods |
| [Measure of Tolerance (MoT)](./cv/academic/cv.md#measure-of-tolerance-mot-simultaneous-inference-and-evidence-reuse) | When can shared observations justify several local decisions with a joint statistical guarantee? | Theoretical preprint prepared; application development in model-error auditing |
| [Mensura](./cv/academic/cv.md#mensura-comparison-efficient-measurement-under-noisy-judgments) | Which noisy comparisons should we collect, and which rankings or measurements do they support? | Theoretical development with major results and a working testbed |
| [Probatio](./cv/academic/cv.md#probatio-learning-from-verified-computational-experience) | Can feedback and experience from verified attempts improve performance on new problems? | Experimental pipeline implemented; held-out learning benefit remains unestablished |

### Related research

- [Gauging-Psi](./cv/academic/cv.md#gauging-psi-hierarchical-clustering-manuscript): hierarchical clustering with adaptive partition decisions. TPAMI-targeted draft awaiting review and research-integrity clearance; currently paused.
- [CONCIOUS](./cv/academic/cv.md#concious-source-grounded-aviation-knowledge-and-simulation): aviation knowledge extraction and typed representation, CUDA flight simulation, and evaluation across JSBSim and X-Plane. I designed the architecture and led the Concordia team's technical work through August 2026. Paper writing and IP clearance remain pending.
- PISA creative-thinking assessment: collaboration with Prof. Ricardo Primi, comparing LLM judgments with human ratings through pairwise, holistic, and criteria-based assessment.

## Engineering and service

### [SDPS](https://sdpsnet.org): society and conference infrastructure

Astro · TypeScript · Bun · Cloudflare Workers / D1 / R2 · payments · transactional email

I built and maintain the Society for Design and Process Science platform and its [SDPS 2026 conference system](https://2026.sdpsnet.org). They handle submissions, peer review, workshops, registration, payments, membership, and administration. I also recovered publication archives and maintain the infrastructure. The sites are public; the operational source remains private.

This work received the 2026 SDPS Outstanding Service Award for IT support.

### [vserve](https://github.com/Gavin-Qiao/vserve): local LLM inference operations

Python · uv · vLLM · llama.cpp · CUDA · systemd

A CLI for running inference on GPU workstations: model discovery, VRAM-aware tuning, backend and tool-parser selection, reusable profiles, health checks, benchmarks, and service diagnosis.

[Code](https://github.com/Gavin-Qiao/vserve) · [Commands](https://github.com/Gavin-Qiao/vserve#commands) · [Releases](https://github.com/Gavin-Qiao/vserve/releases)

### [Expresso Calib](https://github.com/Gavin-Qiao/expresso-calib): multi-camera calibration for robots

Python · FastAPI · OpenCV · WebSocket · Swift · browser UI

A local-network ChaRuCo calibration console with independent camera accumulators, automatic focus arbitration, resolution-aware RMS checks, retained calibration frames, an iPad target generator, and a native macOS camera bridge.

[Code](https://github.com/Gavin-Qiao/expresso-calib) · [Trust model](https://github.com/Gavin-Qiao/expresso-calib#trust-model)

Other public work includes [Concordia Style](https://github.com/Gavin-Qiao/concordia-style), a typed React and Tailwind design system.

## CV as code

The current [academic CV](./cv/academic/Mohan_Qiao_Academic_CV.pdf) has a [Markdown source](./cv/academic/cv.md) and a [LaTeX build](./cv/academic/README.md). Internal links work in both Markdown and PDF.

The repository also contains condensed English and French browser CVs with typed content and a shared stylesheet. CI checks the types, links, and generated bundle.

```bash
bun install
bun run check
bun run build
bun run dev
```

## Background

- PhD studies, Information & Systems Engineering, Concordia University: accelerated pathway, coursework completed, GPA 4.30/4.30.
- BSc, Mathematics & Computer Science, McGill University.
- Volunteer IT Director, Society for Design and Process Science, since 2026.
- English and French fluent; Mandarin Chinese native.

> *It is wrong always, everywhere, and for anyone, to believe anything upon insufficient evidence.*<br>
> W. K. Clifford, *The Ethics of Belief* (1877)

<div align="center">

Open to research engineering, applied ML, and research collaborations.

[CV](./cv/academic/Mohan_Qiao_Academic_CV.pdf) · [LinkedIn](https://linkedin.com/in/mohan-qiao) · [Email](mailto:mohan.qiao@mail.concordia.ca) · [GitHub](https://github.com/Gavin-Qiao) · [Français](./README.fr.md)

<br/>
<img src="./assets/banners/neo-01-footer.gif" alt="Animated Neo-Plasticist footer" width="100%" />

</div>
