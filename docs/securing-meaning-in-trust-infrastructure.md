---
publication_template_version: 2
layout: research-respec
css: "/assets/spherity-research-respec.css"

title: "Securing Meaning in Trust Infrastructure"
seo_title: "Securing Meaning in Trust Infrastructure: Verifiable Credentials Research"
og_title: "Securing Meaning in Trust Infrastructure"
og_description: "A Spherity research programme on the semantic supply chain of verifiable credentials: how meaning is produced, released, verified and withdrawn, from W3C credentials to knowledge graphs and AI agents."
subtitle: "A research programme on the semantic supply chain of verifiable credentials, knowledge graphs and AI agents"
description: "Spherity research programme on securing the meaning of verifiable credentials and JSON-LD: papers, open harness, W3C profile work and planned research on graphs and AI agents."

paper_status: "Spherity Research Programme · Overview"
authors:
  - "Dr. Carsten Stöcker"
author_entities:
  - name: "Dr. Carsten Stöcker"
    affiliation: "Spherity GmbH"
    url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    orcid: "https://orcid.org/0009-0003-7417-8872"
    same_as:
      - "https://www.linkedin.com/in/dr-carsten-st%C3%B6cker-1145871/"
      - "https://orcid.org/0009-0003-7417-8872"
author_affiliations:
  - "Dr. Carsten Stöcker — Spherity GmbH"
affiliation: "Spherity GmbH"
date: "2026-11-16"
last_modified_at: "2026-11-30"
research_cutoff: "2026-11-15"
research_cutoff_label: "Standards, regulation and implementation evidence reviewed to this date"
lang: "en"

permalink: /securing-meaning-in-trust-infrastructure.html
canonical_url: "https://spherity.github.io/spherity-research/securing-meaning-in-trust-infrastructure.html"
latest_version: "https://spherity.github.io/spherity-research/securing-meaning-in-trust-infrastructure.html"
associated_media:
  - name: "Securing the Semantic Supply Chain — Research Article"
    url: "/Spherity-Research-Semantic-Supply-Chain-Article.pdf"
    cover_image: "/assets/securing-semantic-supply-chain/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Securing the Semantic Supply Chain: Meaning as a Foundation of Trust Infrastructure, version 1.0."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "High-Assurance W3C Verifiable Credentials — Research Article"
    url: "/Spherity-Research-High-Assurance-W3C-VC-Article.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs, version 1.0."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems — Research Article"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life, version 1.0, with the abstract."
    license: "https://creativecommons.org/licenses/by/4.0/"
cover_image: "/assets/securing-semantic-supply-chain/v1.0/executive-brief-cover.jpg"
cover_image_alt: "First page of the executive brief Securing the Semantic Supply Chain by Dr. Carsten Stöcker, version 1.0."

figure_objects:
  - id: "semantic-supply-chain-lifecycle"
    name: "The lifecycle of meaning and its attack classes"
    content_url: "/assets/securing-semantic-supply-chain/v1.0/figure-3-lifecycle-attack-classes.svg"
    alt: "Seven stages of the semantic supply chain, from govern to monitor, with their requirement groups, and seventeen attack classes A to Q with the objectives each violates; only the verify-and-use stage is partly covered by context validation at one verifier."
    width: 1240
    height: 613
    description: "The research programme's frame: meaning passes through seven lifecycle stages, each with its own failure modes, and today's context validation covers part of one stage at one verifier."
    caption: "The seven stages of the semantic supply chain with their requirement groups, and the attack classes A–Q with the objectives each violates. The shaded stage, verify and use, is the one that context validation in W3C Data Integrity partly covers, at one verifier. Source: Dr. Carsten Stöcker, Spherity GmbH, Securing the Semantic Supply Chain, Figure 3."
    credit_text: "Dr. Carsten Stöcker, Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    copyright_holder: {type: "Person", name: "Dr. Carsten Stöcker", url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"}
    keywords:
      - "semantic supply chain"
      - "attack classes"
      - "verifiable credentials lifecycle"

robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
license: "https://creativecommons.org/licenses/by/4.0/"
license_scope: "This research programme page"

image: "/assets/preview-securing-meaning-in-trust-infrastructure.webp"
image_alt: "Securing Meaning in Trust Infrastructure research programme preview with the executive brief cover."
image_mime: "image/webp"
image_width: 1200
image_height: 630

keywords:
  - "semantic supply chain"
  - "verifiable credentials"
  - "JSON-LD"
  - "semantic integrity"
  - "trust infrastructure"
  - "W3C verifiable credentials"
  - "high-assurance profile"
  - "knowledge graph"
  - "data provenance"
  - "AI agents"
  - "digital product passport"
  - "battery passport"
  - "EUDI wallet"
  - "European Business Wallet"
  - "software supply chain security"
  - "Dr. Carsten Stöcker"

answer_summary: "Verifiable credentials, product passports and AI agents rely on meaning that arrives outside the signed bytes, through JSON-LD contexts, vocabularies, rulebooks and code tables. This programme studies how that meaning is produced, released, verified and withdrawn, and proposes controls for it. Its first paper, Securing the Semantic Supply Chain (version 1.0, doi:10.5281/zenodo.24293613), is published with an open test harness. Paper B, High-Assurance W3C Verifiable Credentials (version 1.0, doi:10.5281/zenodo.24691034), and Paper H, Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems (version 1.0, doi:10.5281/zenodo.24691030), followed on 30 November 2026. Further papers are planned, and none of the proposed requirements has been adopted by a standards body."
key_takeaways:
  - "A valid signature is not a valid meaning: the definitions that give a credential its meaning form a supply chain of their own, protected today only at one verifier at one moment."
  - "Paper A provides the threat model, five findings on production libraries, a formal model, 30 mechanisms and 91 proposed requirements, with an open harness archived on Zenodo."
  - "The series now has three papers: A (the semantic supply chain), B (an independent baseline for high-assurance W3C verifiable credentials) and H (one model for every supply chain of agentic cyber-physical systems). Verifiable knowledge graphs for AI and key management for AI agents are next."
about:
  - "Semantic supply chain security"
  - "Verifiable credentials and JSON-LD"
  - "Trust infrastructure research programme"
mentions:
  - "W3C Verifiable Credentials Data Model 2.0"
  - "W3C Data Integrity"
  - "High Assurance Profile for W3C VCDM 2.0 Community Group"
  - "EU Digital Identity Wallet"
  - "European Business Wallet"
  - "Digital product passport"
  - "Knowledge graphs"
  - "AI agents"
citations:
  - "https://doi.org/10.5281/zenodo.24293613"
  - "https://doi.org/10.5281/zenodo.24281131"
  - "https://doi.org/10.5281/zenodo.24691034"
  - "https://doi.org/10.5281/zenodo.24691030"
  - "https://www.w3.org/TR/vc-data-model-2.0/"
  - "https://www.w3.org/TR/vc-data-integrity/"
  - "https://www.w3.org/community/vc-haip/"
audiences:
  - "Standards bodies and specification editors"
  - "Issuers, verifiers and wallet providers"
  - "Regulators and supervisors"
  - "Researchers and implementers"
spatial_coverage:
  - "European Union"
  - "Global"

series_label: "Research programme"
series_name: "Securing Meaning in Trust Infrastructure"
series_description: "A research programme on the semantic supply chain of verifiable credentials: how meaning is produced, released, verified and withdrawn, from W3C credentials to knowledge graphs and AI agents."
series_url: "/securing-meaning-in-trust-infrastructure.html"
series_position: 0
series_items:
  - position: 0
    label: "Programme overview"
    title: "Securing Meaning in Trust Infrastructure"
    url: "/securing-meaning-in-trust-infrastructure.html"
  - position: 1
    label: "Paper A"
    title: "Securing the Semantic Supply Chain"
    url: "/securing-semantic-supply-chain.html"
  - position: 2
    label: "Paper B"
    title: "High-Assurance W3C Verifiable Credentials"
    url: "/high-assurance-w3c-vc-baseline.html"
  - position: 3
    label: "Paper H"
    title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
    url: "/secure-supply-chain-thinking-agentic-cps.html"

search_research:
  reviewed_on: "2026-11-16"
  source: "Google Trends"
  source_url: "https://trends.google.com/trends/explore"
  geographies:
    - "Worldwide"
    - "Germany"
    - "France"
    - "Netherlands"
  time_ranges:
    - "Past 12 months"
    - "Past 5 years"
  search_types:
    - "Web Search"
    - "News Search"
  authority_terms:
    - "semantic supply chain"
    - "verifiable credentials"
    - "trust infrastructure"
  discovery_terms:
    - "JSON-LD"
    - "W3C verifiable credentials"
    - "knowledge graph"
    - "AI agents"
    - "digital product passport"
  audience_questions:
    - "What does it take to secure the meaning of verifiable credentials, not only their signatures?"
    - "Which research and software exist on the semantic supply chain, and what comes next?"
    - "How do knowledge graphs and AI agents depend on the meaning of signed data?"
  evidence:
    - comparison: "verifiable credentials, JSON-LD, semantic supply chain, semantic integrity, software supply chain security"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Means of the weekly indices (261 complete weeks): JSON-LD 15.62, software supply chain security 9.19, verifiable credentials 9.18, semantic supply chain 0.99, semantic integrity 0.56; the two semantic terms show zero in 201 and 212 weeks. The largest readings occur in 2025–2026."
    - comparison: "GraphRAG, knowledge graph, AI agent identity, data provenance, verifiable credentials"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Knowledge graph 15.82 (nonzero throughout), GraphRAG 3.32, data provenance 1.80, AI agent identity 1.31, verifiable credentials 1.22; knowledge graph is the broadest measured discovery phrase in this set."
    - comparison: "Topic Verifiable credentials against the search term verifiable credentials"
      input_type: "Topic and search term"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Topic mean 31.84 against 12.95 for the search term; the topic measures the broader concept and is kept separate from the keyword comparisons."
  editorial_decisions:
    - "Name the programme by its subject, Securing Meaning in Trust Infrastructure, and keep semantic supply chain and verifiable credentials as authority terms even where Trends reports little interest for the semantic terms."
    - "Use JSON-LD, W3C verifiable credentials and knowledge graph as discovery language, because they carry measurable interest and describe the programme's actual scope; do not promise AI or product-passport results that the papers do not contain."
    - "Leave application keywords (battery passport, EUDI wallet, KYB) mainly to the paper page, where they are explained in context."

questions_answered:
  - question: "What is the research programme Securing Meaning in Trust Infrastructure about?"
    answer: "It studies the semantic supply chain of verifiable credentials: the JSON-LD contexts, vocabularies, rulebooks and code tables that give signed data its meaning, how they are produced, released, verified and withdrawn, where today's stacks fail, and which mechanisms and requirements would secure them."
  - question: "What has been published so far?"
    answer: "Paper A, Securing the Semantic Supply Chain: Meaning as a Foundation of Trust Infrastructure, version 1.0 of 16 November 2026, with an executive brief and supplements S1–S5 (doi:10.5281/zenodo.24293613), and the open semantic supply chain harness v0.4.0 (doi:10.5281/zenodo.24281131). On 30 November 2026 followed Paper B, High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs, version 1.0, with an executive brief and supplements S1–S7 (doi:10.5281/zenodo.24691034), and Paper H, Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life, version 1.0, with an executive brief and supplements S1–S11 (doi:10.5281/zenodo.24691030)."
  - question: "What comes next?"
    answer: "Papers A, B and H are published. Next in the series are verifiable knowledge graphs for AI and key management for AI agents. The high-assurance profile itself is drafted in the W3C Community Group, to which Papers A and B are offered as input. None of this planned work is part of the published papers' claims."
  - question: "Has a standards body adopted the proposed requirements?"
    answer: "No. The 91 requirements are a proposal to the W3C Community Group for a High Assurance Profile for W3C VCDM 2.0, which was proposed on 11 November 2026 and launched on 12 November 2026; no W3C group has adopted them. Paper B's 146 requirements are offered to the same group as a checklist and as a reference for cross-checking; the group has not adopted them, and Paper B is not a W3C or Community Group deliverable."

related_publications:
  - title: "Proofs over Statements: Verifiable Evidence Graphs"
    url: "/proofs-over-statements-evidence-graphs.html"
    context: "The foundation of this programme: what a verifier must hold to trust a statement in an evidence graph, assuming pinned contexts that Paper A shows how to secure."
  - title: "EU DPP Registry, W3C Standards and DPP5.0"
    url: "/eu-dpp-registry-w3c-dpp5.html"
    context: "The W3C semantic stack of the EU DPP Registry, one of the semantic artefact publishers this programme studies."
  - title: "European Business Wallets as the Legal Control Plane for Zero Trust AI Agents"
    url: "/ebw-zero-trust-ai-agents.html"
    context: "Mandates and action receipts for AI agents, which the planned agent key management work builds on."
  - title: "Evidence Graphs for Industrial AI"
    url: "/evidence-graphs-industrial-ai-data-plane.html"
    context: "Evidence graphs as the data plane for industrial AI, the setting of the planned verifiable knowledge graph work."

toc_items:
  - title: "Read the papers"
    href: "#download-series"
  - title: "The question"
    href: "#the-question"
  - title: "Paper A"
    href: "#paper-a"
  - title: "Paper B"
    href: "#paper-b"
  - title: "Paper H"
    href: "#paper-h"
  - title: "Software and reproducibility"
    href: "#software"
  - title: "Standards work"
    href: "#standards-work"
  - title: "What comes next"
    href: "#what-comes-next"
  - title: "Foundations"
    href: "#foundations"
  - title: "License and citation"
    href: "#license-and-citation"
  - title: "Questions answered"
    href: "#questions-answered"

tags:
  - verifiable-credentials
  - identity
  - trusted-ai
  - knowledge-graphs
  - european-business-wallet
  - digital-product-passport

# The "Read the papers" cards below are this hub's series navigation, so the
# layout omits the duplicate series box at the top (the end-of-page link stays).
hide_series_nav: true
downloads_before_summary: true
---

<section class="paper-download-grid is-papers" id="download-series" aria-labelledby="download-series-title">
  <div class="paper-download-grid-heading">
    <h2 id="download-series-title">Read the papers</h2>
    <p>Each paper has a short executive brief for decision makers and a full research article. Start with Paper A; Papers B and H build on it, use each other's results and were published together on 30 November 2026.</p>
  </div>
  <div class="paper-download">
    <h3><span class="paper-download-kicker">Paper A</span>Securing the Semantic Supply Chain</h3>
    <p>Why a valid signature is not a valid meaning, and what each role should do. Version 1.0, 16 November 2026, <a href="https://doi.org/10.5281/zenodo.24293613">doi:10.5281/zenodo.24293613</a>.</p>
    <div class="paper-download-actions">
      <a class="paper-download-primary" href="{{ '/securing-semantic-supply-chain.html' | relative_url }}">Read Paper A <span aria-hidden="true">→</span></a>
      <ol class="paper-download-links is-secondary" role="list">
        <li><a href="{{ '/Spherity-Research-Semantic-Supply-Chain-Executive-Brief.pdf' | relative_url }}">Brief (PDF, 8 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-Semantic-Supply-Chain-Article.pdf' | relative_url }}">Article (PDF, 45 pages)</a></li>
      </ol>
    </div>
  </div>
  <div class="paper-download">
    <h3><span class="paper-download-kicker">Paper B</span>High-Assurance W3C Verifiable Credentials</h3>
    <p>An independent baseline for high-assurance W3C verifiable credentials: securing, pinned meaning, qualified attestations and evidence levels. Version 1.0, 30 November 2026, <a href="https://doi.org/10.5281/zenodo.24691034">doi:10.5281/zenodo.24691034</a>.</p>
    <div class="paper-download-actions">
      <a class="paper-download-primary" href="{{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}">Read Paper B <span aria-hidden="true">→</span></a>
      <ol class="paper-download-links is-secondary" role="list">
        <li><a href="{{ '/Spherity-Research-High-Assurance-W3C-VC-Executive-Brief.pdf' | relative_url }}">Brief (PDF, 13 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-High-Assurance-W3C-VC-Article.pdf' | relative_url }}">Article (PDF, 132 pages)</a></li>
      </ol>
    </div>
  </div>
  <div class="paper-download">
    <h3><span class="paper-download-kicker">Paper H</span>Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems</h3>
    <p>One model for the supply chains of agentic cyber-physical systems: one record, eight primitives, sixteen invariants and mode-of-use classes. Version 1.0, 30 November 2026, <a href="https://doi.org/10.5281/zenodo.24691030">doi:10.5281/zenodo.24691030</a>.</p>
    <div class="paper-download-actions">
      <a class="paper-download-primary" href="{{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}">Read Paper H <span aria-hidden="true">→</span></a>
      <ol class="paper-download-links is-secondary" role="list">
        <li><a href="{{ '/Spherity-Research-Secure-Supply-Chain-Thinking-Executive-Brief.pdf' | relative_url }}">Brief (PDF, 11 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf' | relative_url }}">Article (PDF, 230 pages)</a></li>
      </ol>
    </div>
  </div>
</section>
<!-- /downloads -->

<h2 id="the-question">The question</h2>

Verifiable credentials are becoming legal and economic infrastructure: battery and product passports, wallets for people and businesses, customs data and the evidence that AI agents act on. A signature proves who issued a credential and that its signed content is unchanged, given a trusted binding between key and issuer. It does not prove what the credential means to the system that reads it.

That meaning comes from elsewhere: JSON-LD contexts, vocabularies, ontologies, validation shapes, rulebooks, Type Metadata and code tables. They are published by someone, change over time, and are copied, cached and replaced outside the signed bytes. Together they form a **semantic supply chain**. This programme asks how that chain can be secured with the discipline that software and keys already have: authorised publishers, signed releases, freshness, rollback protection, withdrawal and decisions that record which meaning they applied.

{% assign lifecycle_figure = page.figure_objects[0] %}
{% include research-figure.html figure=lifecycle_figure number=1 %}

<h2 id="paper-a">Paper A: Securing the Semantic Supply Chain</h2>

[**Securing the Semantic Supply Chain: Meaning as a Foundation of Trust Infrastructure**]({{ '/securing-semantic-supply-chain.html' | relative_url }}), version 1.0, 16 November 2026, [doi:10.5281/zenodo.24293613](https://doi.org/10.5281/zenodo.24293613). The paper gives the threat model of the semantic supply chain, five findings on production libraries, a formal model with proof sketches and 66 model-checked cases, 30 mechanisms and 91 proposed requirements, and six use cases from battery passports to verifiable business-partner records. It is published with an executive brief and supplements S1–S5 on mechanisms, requirements, the formal model, prior art and the review record.

Its results bind meaning, not its truth. Hardware isolation is simulated, not demonstrated, and the use cases motivate the requirements without having been deployed.

<h2 id="paper-b">Paper B: High-Assurance W3C Verifiable Credentials</h2>

[**High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs**]({{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}), version 1.0, 30 November 2026, [doi:10.5281/zenodo.24691034](https://doi.org/10.5281/zenodo.24691034). High-assurance use of W3C verifiable credentials needs three things the W3C suite does not yet fix: agreed choices among its securing options, rules that make a credential's meaning as verifiable as its signature, and a way to keep qualified, signed and unsigned evidence apart in one graph. This independent baseline analysis states them as testable requirements, with the EU as reference case. It turns the 91 requirements of Paper A into requirements per role; its Supplement S6 records which it incorporates, merges, assigns to modules, defers or treats as experimental. It is published with an executive brief and supplements S1–S7.

It is not a draft specification, not a W3C or Community Group deliverable, and no standards body has adopted it. Evidence is partial: three small bounded models and one single-run library measurement; no requirement has been tested against an implementation, and interoperability, field use and legal effect are not shown.

<h2 id="paper-h">Paper H: Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems</h2>

[**Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life**]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}), version 1.0, 30 November 2026, [doi:10.5281/zenodo.24691030](https://doi.org/10.5281/zenodo.24691030). Agentic cyber-physical systems rely on many supply chains at once, and controls made for one chain do not compose across organisations. The paper proposes one model for all of them: one artefact record, eight primitive operations, sixteen invariants, ten classes by mode of use enforced at the slot, authority as a supply chain on its own plane, and coverage computed on a verifiable evidence graph. It relies on Paper A for securing meaning and extends supply-chain thinking to every class; it uses Paper B's assessment model QEU at its commit points, and Paper B takes its authority and evidence classes from it. It is published with an executive brief and supplements S1–S11.

The model is specified and checked on small finite models; its incident tests are counterfactuals judged by AI coders, and there is no prototype or field trial. Each element is known in some domain; the candidate contribution is a uniform combination of known elements.

<h2 id="software">Software and reproducibility</h2>

The empirical results come from the open **semantic supply chain harness** (Apache-2.0 with third-party notices): worked examples on production libraries, the model checker and the tests. Version 0.4.0 of 16 November 2026 passes 136 tests from a clean extract and is archived at [doi:10.5281/zenodo.24281131](https://doi.org/10.5281/zenodo.24281131); [doi:10.5281/zenodo.24168346](https://doi.org/10.5281/zenodo.24168346) always resolves to the latest version. Source and release: [`ssc-harness-v0.4.0`](https://github.com/cstoecker/spherity-research/releases/tag/ssc-harness-v0.4.0).

<h2 id="standards-work">Standards work</h2>

The 91 requirements of Paper A are offered as a proposed baseline to the W3C [High Assurance Profile for W3C VCDM 2.0 Community Group](https://www.w3.org/community/vc-haip/), which was proposed on 11 November 2026 and launched on 12 November 2026. No W3C group has adopted them. The requirements are available as CSV with the paper's supplements.

Paper B's 146 requirements are offered to the same group as a checklist and as a reference for cross-checking drafts, implementations and tests; the group has not adopted them. In the group's November 2026 discussion, *High Assurance Profile for W3C Verifiable Credentials* (short name VC-HAP) was proposed as the working title of the profile; the group has not yet decided. Paper B is not a W3C or Community Group deliverable.

<h2 id="what-comes-next">What comes next</h2>

The series currently has three published papers: **A**, **B** and **H** (see [Read the papers](#download-series)). More papers will follow. The work below is planned; it builds on the published papers, and none of it is part of their claims.

1. **Verifiable knowledge graphs for AI.** Committed graphs with provenance per fact, a pinned semantic closure including the entailment regime, incremental commitments, proofs for single facts and retrieved subgraphs, and withdrawal that reaches derived facts, caches and embeddings.
2. **Key management for AI agents,** in preparation.

The high-assurance profile for W3C VCDM 2.0 itself is drafted in the W3C Community Group; Papers A and B are offered to it as input (see [Standards work](#standards-work)). New papers will appear in this series as they are published.

<h2 id="foundations">Foundations</h2>

The programme builds on [**Proofs over Statements: Verifiable Evidence Graphs**]({{ '/proofs-over-statements-evidence-graphs.html' | relative_url }}), which shows what a verifier must hold to trust a statement in an evidence graph and assumes pinned contexts and an authenticated context closure. Paper A supplies those assumptions. Related Spherity research on the EU DPP Registry, European Business Wallets and evidence graphs for industrial AI is listed below.
