<!--
  GitHub profile README for Gavin-Qiao (Mohan Qiao).
  French edition: README.fr.md
-->

<div align="center">
  <img
    src="./assets/banners/neo-01-grid.gif"
    alt="Animated Neo-Plasticist composition bearing the name Mohan Qiao"
    width="100%"
  />

### Machine learning researcher & research engineer

**Auditable AI · statistical measurement · agent infrastructure · production systems**

I turn uncertain ideas into testable research and software that has to hold up in use.

[**EN**](./README.md) · [**FR**](./README.fr.md)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-E30613?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/mohan-qiao)
[![SDPS](https://img.shields.io/badge/sdpsnet.org-0055A4?style=flat-square&logo=cloudflare&logoColor=white)](https://sdpsnet.org)
[![Telotia](https://img.shields.io/badge/telotia.com-111111?style=flat-square&logo=safari&logoColor=white)](https://telotia.com)
[![Email](https://img.shields.io/badge/email-111111?style=flat-square&logo=gmail&logoColor=white)](mailto:mohan.qiao@mail.concordia.ca)
[![CV build](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml/badge.svg)](https://github.com/Gavin-Qiao/Gavin-Qiao/actions/workflows/ci.yml)

</div>

> **2026 distinctions** · **First Place**, SDPS Doctoral Symposium — Psi · **Outstanding Service Award**, SDPS — outstanding contributions in IT support

## Systems I ship

I work across research tooling, model infrastructure, computer vision, and production web systems. The strongest public evidence is below; current research code stays private until its manuscripts are ready.

### 01 / [Organon](https://github.com/Gavin-Qiao/organon) — research memory that knows what it can defend

**TypeScript · Bun · Markdown · TeX · Codex & Claude Code plugins**

A released two-plugin research toolchain. **Promptus** keeps provenance-bearing knowledge, decisions, dead ends, and epistemic status across long agent sessions. **Editio** turns validated material into auditable draft, publication, and blind-review renders. The repository dogfoods its own knowledge system and tests the Claude Code and Codex adapters across macOS, Linux, and Windows.

[Read the architecture](https://github.com/Gavin-Qiao/organon#anatomy) · [Install the plugins](https://github.com/Gavin-Qiao/organon#install) · [See releases](https://github.com/Gavin-Qiao/organon/releases)

### 02 / [vserve](https://github.com/Gavin-Qiao/vserve) — operate local LLM inference without babysitting it

**Python · uv · vLLM · llama.cpp · CUDA · systemd**

A public CLI for the full workstation inference lifecycle: model discovery and download, VRAM-aware tuning, vLLM or llama.cpp backend selection, tool-parser detection, saved profiles, health checks, benchmarking, runtime diagnosis, and safe service coordination. It grew from a convenience script into a tested operational layer for rapidly changing inference runtimes.

[Browse the code](https://github.com/Gavin-Qiao/vserve) · [Read the command surface](https://github.com/Gavin-Qiao/vserve#commands) · [See releases](https://github.com/Gavin-Qiao/vserve/releases)

### 03 / [SDPS](https://sdpsnet.org) — conference and society infrastructure in production

**Astro · TypeScript · Bun · Cloudflare Workers / D1 / R2 · payments · transactional email**

I designed, rebuilt, and operate the Society for Design and Process Science platform and its [SDPS 2026 conference system](https://2026.sdpsnet.org): submissions, peer review, registration, workshops, payments, receipts, administration, membership, people and heritage content, and recovered publication archives. The source remains private because it contains the operational system; the deployed product is public.

This work received the **2026 SDPS Outstanding Service Award** for outstanding contributions in IT support.

[Society platform](https://sdpsnet.org) · [SDPS 2026](https://2026.sdpsnet.org)

### 04 / [Expresso Calib](https://github.com/Gavin-Qiao/expresso-calib) — live multi-camera calibration for robots

**Python · FastAPI · OpenCV · WebSocket · Swift · browser UI**

A local-network ChaRuCo calibration console that ingests multiple camera streams, maintains independent calibration accumulators, focuses the strongest live detection, reports resolution-aware RMS quality, and preserves accepted-frame evidence. It also generates the physical target for an iPad and ships a small native macOS camera bridge.

[Browse the code](https://github.com/Gavin-Qiao/expresso-calib) · [Inspect the trust model](https://github.com/Gavin-Qiao/expresso-calib#trust-model)

```text
public/
├── organon/          TypeScript research-memory and paper toolchain
├── vserve/           Python GPU-inference operations
├── expresso-calib/   Python + Swift robot-camera calibration
├── concordia-style/  React + Tailwind design-system foundations
└── codebase-to-wiki/ agent skill for navigable code documentation

production/
└── sdps-2026/        Astro + Cloudflare conference platform
```

More public work: [Concordia Style](https://github.com/Gavin-Qiao/concordia-style) · [Codebase to Wiki](https://github.com/Gavin-Qiao/codebase-to-wiki) · [Obsidian Dollar Smith](https://github.com/Gavin-Qiao/obsidian-dollar-smith)

## Research in active development

Most of this work is unpublished, so its repositories are intentionally private. These summaries state the research question and present status without treating an unfinished result as established.

| Programme | Research direction | Present status |
| --- | --- | --- |
| **Proximity Evidence Atlas (Psi)** | Recover and represent structure from proximity evidence without forcing one premature partition | Active manuscript and implementation; **First Place, SDPS 2026 Doctoral Symposium** |
| **Mensura** | Turn sparse pairwise evidence into only those comparative claims the evidence actually identifies, with partial orders and principled abstention | Active theoretical and computational development |
| **Probatio** | Test whether organized, evidence-preserving agent workflows improve what a fixed fallible model can justify under matched budgets | Experimental qualification in progress; no performance lift claimed yet |
| **Measure of Tolerance (MoT)** | Certify when local statistical similarity is sufficient for a declared downstream action and loss | Core theory under development; application frontier open |

I also work on **Noesis**, a public-knowledge-to-autonomy project spanning formal monitors and flight simulation, and **PISA Creative LLM**, which compares model and human judgments of creative-thinking responses.

## How I program

```text
make uncertainty explicit
preserve the evidence behind a claim
make failure observable
freeze what a result actually ran on
automate the check before automating the assertion
```

My usual working set is **Python, TypeScript, Lean 4, Rust, SQL, Cloudflare, FastAPI, Astro, Bun, Docker, OpenCV, and CI/CD**. I am comfortable moving from mathematical specification to experiment harness, interface, deployment, and incident recovery.

This profile repository is also software: a typed, bilingual **CV-as-code** renderer with one content model, three document variants, one print-grade stylesheet, and a CI check that refuses a stale browser bundle.

```bash
bun install
bun run check
bun run build
bun run dev
```

## Background

- **PhD student**, Information & Systems Engineering, Concordia University — accelerated pathway, 4.30/4.30
- **BSc**, Mathematics & Computer Science, McGill University
- **Founder**, [Telotia](https://telotia.com) — evidence-aware AI systems, currently in pre-product R&D
- **IT Director**, Society for Design and Process Science — [sdpsnet.org](https://sdpsnet.org)
- English and French fluent · Mandarin Chinese native

> *It is wrong always, everywhere, and for anyone, to believe anything upon insufficient evidence.*<br>
> — W. K. Clifford, *The Ethics of Belief* (1877)

<div align="center">

**Open to research engineering, applied ML, and collaborations where correctness matters after the demo.**

[LinkedIn](https://linkedin.com/in/mohan-qiao) · [Email](mailto:mohan.qiao@mail.concordia.ca) · [SDPS](https://sdpsnet.org) · [Telotia](https://telotia.com) · [Français](./README.fr.md)

<br/>

<img
  src="./assets/banners/neo-01-footer.gif"
  alt="Animated Neo-Plasticist footer"
  width="100%"
/>

</div>
