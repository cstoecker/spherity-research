---
publication_template_version: 2
layout: research-respec
css: "/assets/spherity-research-respec.css"

title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
citation_title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life"
seo_title: "Secure Supply-Chain Thinking for Agentic CPS and Physical AI"
og_title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
og_description: "One model for every supply chain an AI-run robot or agentic system relies on: one record, eight primitives, sixteen invariants, classes by mode of use and coverage over an evidence graph."
subtitle: "One Model for Every Supply Chain, from Origin to End of Life"
description: "One model for the supply chains of agentic cyber-physical systems: one record, eight primitives, sixteen invariants and mode-of-use classes. Brief, article, S1–S11."
abstract: "Agentic cyber-physical systems, such as AI-run robots, rely on many supply chains at once: hardware, firmware, models, data, vocabularies, mandates and services. Their controls do not compose across organisations and jurisdictions. Frontier AI already lowers the cost of selected cyber tasks; we assume it can do the same for probing every supply chain, and design for that. We argue four layered theses.\n\n(1) One systemic model applies uniformly to the supply chains an agentic CPS relies on: one record, eight primitive operations and sixteen invariants from origin to end of life; specified, and traced through constructed cases. (2) Class by mode of use, enforced at the slot: ten classes, and class integrity refuses content in another mode's slot unless re-released. On taxonomy v1.6.3, two blind AI coders on two models of one provider agreed on class at κ 0.92 (120 artefacts; 95 % CI 0.86–0.97). That version failed two of its own acceptance criteria (self-containment and the unclear-root gate); the released v1.6.6 only clarifies it and is not blind-tested. (3) Authority is itself a supply chain, on its own plane, from business register to session key; a bounded model check covers the generic chain. (4) Coverage is computed on a verifiable evidence graph that spans organisations; hence the meaning of what it records must be interoperable across organisations and secured. Computed for constructed examples only.\n\nBounded checks of twelve finite models held all 136 properties and killed all 200 mutants. On 96 purposively chosen public incidents, two AI coders on one model both judged 64 prevented or contained under the model as stated (κ 0.71), a counterfactual on the development corpus. On 60 purposively chosen held-out incidents (16 seen during rule writing), two further blind AI coders on one model judge 46 prevented or contained (κ 0.78; 33 of 44 without the seen rows), on a different mix under later rules. A pre-registered random sample of three public databases (60 incidents each; two blind AI coders on two models of one provider; design-weighted; not pooled) gives shares both judged prevented or contained of 7.2 % (95 % CI 2.9–16.6) for cyber incidents, most too thinly recorded to judge, 35.7 % (24.0–49.3) for AI incidents, and 100.0 % (94.0–100.0) for device recalls, where the coding rule counts the recall itself as containment (prevented: 44.0 %, 32.2–56.5). Securing meaning is part of securing every artefact. The contribution is a uniform combination of known elements."

paper_status: "Spherity Research · Executive Brief + Research Article + Supplements · Version 1.0"
paper_version: "1.0"
# After the Zenodo DOI is reserved, add it here (without "https://doi.org/"):
# doi: "10.5281/zenodo.0000000"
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
date: "2026-11-30"
last_modified_at: "2026-11-30"
research_cutoff: "2026-11-30"
research_cutoff_label: "External sources checked to this date (final review checks; most sources accessed earlier, as dated in the references); legal facts read as of November 2026"
lang: "en"

permalink: /secure-supply-chain-thinking-agentic-cps.html
canonical_url: "https://spherity.github.io/spherity-research/secure-supply-chain-thinking-agentic-cps.html"
latest_version: "https://spherity.github.io/spherity-research/secure-supply-chain-thinking-agentic-cps.html"
pdf_url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf"
executive_brief_pdf_url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Executive-Brief.pdf"
associated_media:
  - name: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems — Executive Brief"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Executive-Brief.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/executive-brief-cover.jpg"
    cover_image_alt: "First page of the executive brief Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems by Dr. Carsten Stöcker, version 1.0."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems — Research Article"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life, version 1.0, with the abstract."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S1 — Claim register"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S1-Claim-Register.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s1-claim-register-cover.jpg"
    cover_image_alt: "First page of Supplement S1 to Secure Supply-Chain Thinking, the claim register."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S2 — Prior art"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S2-Prior-Art.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s2-prior-art-cover.jpg"
    cover_image_alt: "First page of Supplement S2 to Secure Supply-Chain Thinking, the prior-art ledger."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S3 — Formal model"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S3-Formal-Model.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s3-formal-model-cover.jpg"
    cover_image_alt: "First page of Supplement S3 to Secure Supply-Chain Thinking, the formal model and bounded model checks."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S4 — Incident tests"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S4-Incident-Tests.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s4-incident-tests-cover.jpg"
    cover_image_alt: "First page of Supplement S4 to Secure Supply-Chain Thinking, the incident tests."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S5 — Worked example"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S5-Worked-Example.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s5-worked-example-cover.jpg"
    cover_image_alt: "First page of Supplement S5 to Secure Supply-Chain Thinking, the worked example."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S6 — Class instantiation"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S6-Class-Instantiation.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s6-class-instantiation-cover.jpg"
    cover_image_alt: "First page of Supplement S6 to Secure Supply-Chain Thinking, the class instantiation."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S7 — Glossary and mappings"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S7-Glossary-and-Mappings.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s7-glossary-and-mappings-cover.jpg"
    cover_image_alt: "First page of Supplement S7 to Secure Supply-Chain Thinking, the glossary and mappings."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S8 — Mode-of-use taxonomy"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S8-Taxonomy.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s8-taxonomy-cover.jpg"
    cover_image_alt: "First page of Supplement S8 to Secure Supply-Chain Thinking, the mode-of-use taxonomy."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S9 — Evidence graphs and credentials"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S9-Evidence-Graphs-and-Credentials.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s9-evidence-graphs-and-credentials-cover.jpg"
    cover_image_alt: "First page of Supplement S9 to Secure Supply-Chain Thinking, on meaning, evidence graphs and credentials."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S10 — Landmark incidents by supply chain"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S10-Landmark-Incidents.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s10-landmark-incidents-cover.jpg"
    cover_image_alt: "First page of Supplement S10 to Secure Supply-Chain Thinking, landmark incidents by supply chain."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S11 — Agentic CPS security map"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-S11-Security-Map.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/s11-security-map-cover.jpg"
    cover_image_alt: "The one-page security map for agentic cyber-physical systems, a poster summary of the paper."
    license: "https://creativecommons.org/licenses/by/4.0/"
cover_image: "/assets/secure-supply-chain-thinking/v1.0/executive-brief-cover.jpg"
cover_image_alt: "First page of the executive brief Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems by Dr. Carsten Stöcker, version 1.0."

robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
license: "https://creativecommons.org/licenses/by/4.0/"
license_scope: "This research page, the executive brief, the research article and supplements S1–S11"

image: "/assets/preview-secure-supply-chain-thinking-agentic-cps.webp"
image_alt: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems research preview with the research article cover."
image_mime: "image/webp"
image_width: 1200
image_height: 630

keywords:
  - "secure supply-chain thinking"
  - "agentic cyber-physical systems"
  - "class integrity"
  - "supply-chain security"
  - "physical AI"
  - "agentic AI"
  - "AI agent security"
  - "prompt injection"
  - "provenance"
  - "authority chains"
  - "verifiable evidence graph"
  - "semantic interoperability"
  - "bounded model checking"
  - "threat model"
  - "zero trust"
  - "Cyber Resilience Act"
  - "Dr. Carsten Stöcker"

answer_summary: "Agentic cyber-physical systems rely on many supply chains at once, and controls made for one chain do not compose across organisations. The paper proposes one model for all of them: one artefact record, eight primitive operations, sixteen invariants, ten classes by mode of use enforced at the slot, authority as a supply chain on its own plane, and coverage computed on a verifiable evidence graph. The model is specified and checked on small finite models; its incident tests are counterfactuals judged by AI coders, and there is no prototype or field trial."
key_takeaways:
  - "An input takes effect only in the mode of use it was released for: text an agent has read is evidence, and it cannot act as an instruction or a permission unless someone entitled re-releases it."
  - "Authority is itself a supply chain, from the business register to the session key, and a change of meaning on the authority plane is a change of authority."
  - "Bounded checks of twelve finite models held all 136 properties and caught all 200 mutants; they say nothing about larger universes or implementations."
  - "Incident verdicts are counterfactuals by AI coders: 64 of 96 purposively chosen incidents and 46 of 60 held-out incidents judged prevented or contained; in a pre-registered random sample the shares were 7.2 % for cyber incidents, 35.7 % for AI incidents and 100.0 % for device recalls, where a recall counts as containment."
about:
  - "Supply-chain security for agentic cyber-physical systems"
  - "Physical AI and agentic AI security"
  - "Verifiable evidence graphs and authority chains"
mentions:
  - "Cyber Resilience Act (EU) 2024/2847"
  - "DORA (EU) 2022/2554"
  - "AI Act (EU) 2024/1689"
  - "Machinery Regulation (EU) 2023/1230"
  - "NIST SP 800-207 Zero Trust Architecture"
  - "EPCIS"
  - "PROV-O"
  - "in-toto"
  - "SCITT"
  - "European Business Wallet"
  - "Digital product passport"
citations:
  - "https://doi.org/10.5281/zenodo.24293613"
  - "https://github.com/cstoecker/spherity-research/commit/4780d7b8b1e0cf5fb40431edd6575af270da371b"
audiences:
  - "Boards and executives responsible for agentic and cyber-physical systems"
  - "CISOs, product security, compliance and procurement leads"
  - "Regulators, public programme owners and standards bodies"
  - "Engineers and security researchers"
spatial_coverage:
  - "European Union"
  - "Global"

series_label: "Research programme"
series_name: "Securing Meaning in Trust Infrastructure"
series_description: "A research programme on the semantic supply chain of verifiable credentials: how meaning is produced, released, verified and withdrawn, from W3C credentials to knowledge graphs and AI agents."
series_url: "/securing-meaning-in-trust-infrastructure.html"
series_position: 3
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
  reviewed_on: "2026-11-30"
  source: "Google Trends"
  source_url: "https://trends.google.com/trends/explore"
  geographies:
    - "Worldwide"
    - "Germany"
  time_ranges:
    - "Past 12 months"
    - "Past 5 years"
  search_types:
    - "Web Search"
  authority_terms:
    - "secure supply-chain thinking"
    - "agentic cyber-physical systems"
    - "class integrity"
  discovery_terms:
    - "physical AI"
    - "supply-chain security"
    - "agentic AI"
    - "AI agent security"
    - "zero trust"
    - "Cyber Resilience Act"
  audience_questions:
    - "How do you secure the supply chains of an AI-run robot or other agentic cyber-physical system?"
    - "Why do supply-chain controls fail between organisations, and what does one model for all chains add?"
    - "How can an AI agent be prevented from following text it has read as an instruction or a permission?"
  evidence:
    - comparison: "Physical AI, humanoid robots, functional safety, Cyber Resilience Act and Digital Product Passport"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Recorded in the PACE review of 9 September 2026 and reused here, not re-queried: Physical AI had the strongest and fastest-rising relative interest, particularly from mid-2025 into 2026; the specialist regulatory and evidence terms remained lower-volume."
    - comparison: "AI agent security, agentic AI security, AI agent identity, AI agent authorization and verifiable authority"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the M-Trust review of 16 September 2026 and reused here, not re-queried: AI agent security produced the clearest discovery signal, AI agent identity and authorization were smaller, and verifiable authority was below the reporting threshold."
    - comparison: "Agentic AI, AI agents, zero trust, AI agent security and M-Trust"
      input_type: "Search terms"
      geography: "Germany"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the M-Trust review of 16 September 2026 and reused here, not re-queried: AI agents led in Germany, followed by agentic AI; zero trust remained visible; the specialist terms had limited or insufficient data."
    - comparison: "verifiable credentials, JSON-LD, semantic supply chain, semantic integrity, software supply chain security"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the Paper A review of 16 November 2026 and reused here, not re-queried: means of the weekly indices were JSON-LD 47.67, verifiable credentials 30.56, software supply chain security 28.15, semantic supply chain 4.31 and semantic integrity 2.54."
  editorial_decisions:
    - "Google Trends refused automated access on 30 November 2026 (HTTP 429), so no new comparison was run. This review reuses the recorded comparisons above with their original dates; the exact authority terms (secure supply-chain thinking, agentic cyber-physical systems, class integrity) have not been compared and should be checked before the page is published."
    - "Keep the paper's own terms, secure supply-chain thinking and agentic cyber-physical systems, in the title and as authority terms, because they name the contribution accurately."
    - "Use physical AI in the search title and agentic AI, AI agent security and zero trust as discovery language, because they carry recorded interest and the paper addresses AI-run robots, agents and the extension of Zero Trust; do not imply results for any product or deployed system."
    - "Use supply-chain security and the Cyber Resilience Act only where the paper discusses them, and keep regulatory statements to the paper's readings as of November 2026."

questions_answered:
  - question: "What does secure supply-chain thinking mean for an agentic cyber-physical system?"
    answer: "Every component of an agentic cyber-physical system, such as an AI-run robot, is fed by several supply chains: parts and chips, firmware and software, models and data, vocabularies, mandates and keys, services and people, across organisations and jurisdictions. Each chain has its own controls, which do not compose. The paper treats security as a multidimensional supply chain and proposes one model that covers all of them, from origin to end of life."
  - question: "What is class integrity, and how does it address prompt injection?"
    answer: "Every relied-on artefact belongs to one of ten classes by its mode of use, such as code that is executed, a directive that is followed, evidence that is believed or authority that is exercised. Class integrity refuses content in a slot of another mode unless a release authority of that class has re-released it, and contested cases fail safe. A web page an agent has read is evidence and cannot act as an instruction or a permission. The slot, not the label, is the security boundary."
  - question: "What does the evidence show, and what does it not show?"
    answer: "Bounded checks of twelve finite models held all 136 properties and caught all 200 mutants, for the small universes checked only. In the incident tests, AI coders judged what would have been prevented or contained had the victim implemented the model in full: a counterfactual, not a measurement. Coverage was computed for constructed examples only. There is no prototype, no field trial and no independent replication."
  - question: "Who coded the incidents and reviewed the paper?"
    answer: "The classification testers, incident coders, the adjudicator and the screeners are AI agents, as are the pre-publication reviewers, working under the author's direction; there is no human coder and this is not peer review. The author reviewed the claims and results and is responsible for the content."
  - question: "How does the model relate to Zero Trust and to regulation?"
    answer: "It keeps Zero Trust and extends it: the commit point checks evidence, class and meaning as well as authority, and every source of authority is itself an artefact with a supply chain. The paper applies the model to the Cyber Resilience Act, DORA, the AI Act and the Machinery Regulation as case studies; it does not decide legal effect or conformity, and its legal facts are readings as of November 2026."
  - question: "Is the model new?"
    answer: "Each element is known in some domain. The candidate contribution is the uniform combination, in particular classes by mode of use with class integrity enforced at the slot and a fail-safe regime for contested classifications that never gates a safety function. Novelty is a search result, not a proof of absence."

related_publications:
  - title: "Securing the Semantic Supply Chain"
    url: "/securing-semantic-supply-chain.html"
    context: "Paper A treats meaning as a supply chain for verifiable credentials and JSON-LD; this paper relies on it for securing meaning and extends supply-chain thinking to every class."
  - title: "High-Assurance W3C Verifiable Credentials"
    url: "/high-assurance-w3c-vc-baseline.html"
    context: "Paper B, deposited in parallel, supplies the assessment model QEU used at commit points and treats credential-level context integrity; it takes its authority and evidence classes from this paper's taxonomy."
  - title: "Proofs over Statements: Verifiable Evidence Graphs"
    url: "/proofs-over-statements-evidence-graphs.html"
    context: "The source of the level scale (qualified, signed, unsigned) that the artefact record uses."
  - title: "PACE: Verifiable Safety and Cyber Evidence Graphs for Physical AI"
    url: "/physical-ai-compliance-evidence-pace.html"
    context: "Earlier work on verifiable safety and cyber evidence for physical AI, cited as anticipating part of the runtime-observation rules."

toc_items:
  - title: "Downloads and citation"
    href: "#downloads"
  - title: "Abstract"
    href: "#abstract"
  - title: "Every supply chain is a way in"
    href: "#every-supply-chain"
  - title: "Four layered theses"
    href: "#four-theses"
  - title: "The commit point and safety"
    href: "#commit-point"
  - title: "What the evidence shows"
    href: "#evidence"
  - title: "Regulation and adoption"
    href: "#regulation-and-adoption"
  - title: "Limits"
    href: "#limits"
  - title: "Supplements and data"
    href: "#supplements"
  - title: "Related work in the programme"
    href: "#programme"
  - title: "References"
    href: "#references"
  - title: "License and citation"
    href: "#license-and-citation"
  - title: "Questions answered"
    href: "#questions-answered"

tags:
  - trusted-ai
  - physical-ai
  - supply-chain-security
  - verifiable-credentials
  - knowledge-graphs
---

<section class="paper-download-grid" id="downloads" aria-labelledby="downloads-title">
  <div class="paper-download">
    <h2 id="downloads-title">Read the executive brief</h2>
    <a href="{{ page.executive_brief_pdf_url | relative_url }}">Download the executive brief (PDF, 11 pages)</a>
    <p><strong>For decision makers.</strong> Why every supply chain is a way in, the model in brief, what the evidence shows and does not show, and the author's recommendations to boards, security and compliance leads, regulators and engineers.</p>
  </div>
  <div class="paper-download">
    <h2>Read the research article</h2>
    <a href="{{ page.pdf_url | relative_url }}">Download the research article (PDF, 230 pages)</a>
    <p><strong>Version 1.0, 30 November 2026.</strong> One work with the executive brief, supplements S1–S11 and a ZIP archive of the supplements' data and scripts.</p>
    <ol class="paper-download-links" role="list">
      {% if page.doi %}<li><a href="https://doi.org/{{ page.doi }}">Zenodo record: doi:{{ page.doi }}</a></li>{% endif %}
      <li><a href="#supplements">Supplements S1–S11 on this page</a></li>
      <li><a href="{{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S11-Security-Map.pdf' | relative_url }}">The one-page security map (S11)</a></li>
    </ol>
  </div>
</section>

<figure class="paper-figure centered-figure">
  <a href="{{ page.executive_brief_pdf_url | relative_url }}"><img src="{{ page.cover_image | relative_url }}" alt="{{ page.cover_image_alt }}" width="1241" height="1754" loading="lazy" decoding="async"></a>
  <figcaption><strong>Executive brief.</strong> The plain-language edition for decision makers. Cite the paper, not the brief, for any claim. Published under CC BY 4.0.</figcaption>
</figure>

<section class="abstract-box" markdown="1">
<h2 id="abstract">Abstract</h2>

{{ page.abstract }}

<p class="keywords"><strong>Keywords:</strong> supply-chain security; physical AI; agentic cyber-physical systems; agentic AI; cyber-physical systems; provenance; status propagation; recall; class integrity; prompt injection; trust domains; verifiable credentials; confidential computing; digital product passports; bounded model checking; authority plane; authority chains; coverage; semantic interoperability; threat model</p>
</section>

<h2 id="every-supply-chain">Every supply chain is a way in</h2>

An agentic cyber-physical system is a system of systems in which AI agents with delegated authority plan and orchestrate actions across devices, control systems, digital services and organisations, under safety functions that act without them. A cloud agent that dispatches a battery storage system relies on keys, cells and inverters, firmware, a base model and its adapters, prompts and skills, a mandate, a cloud region and a time source, grid codes, telemetry, and the people who approve all of these. In the paper's worked example they belong to five organisations across four or more jurisdictions, and none sees the whole set-up.

Each chain has its own controls, and they work inside it: a software bill of materials describes a controller's software, not whether its chip is genuine. Failures happen at the seams between chains. Public incidents and constructed examples illustrate them: a copyable publish token that carried release authority, a gateway signature read as the device's own, a mandate that existed only as prompt text, and retrieved text that an agent followed as an instruction.

Frontier AI already lowers the cost of selected cyber tasks. The paper assumes that it can do the same for probing every supply chain, and designs for that. This is a design assumption, not a measured result; with it, every vector left open is treated as one that will be tried, and the answer is systematic supply-chain thinking rather than more point controls.

<h2 id="four-theses">Four layered theses</h2>

1. **One systemic model applies uniformly** to the supply chains an agentic CPS relies on: one artefact record, eight primitive operations and sixteen invariants from origin to end of life. The record and primitives are mapped to EPCIS, PROV-O, in-toto and SCITT. Specified, and traced through constructed cases.
2. **Class by mode of use, enforced at the slot.** Every relied-on artefact belongs to one of ten classes: matter, code, models, directives (such as prompts), meaning, norms, evidence, authority, services and actors. Class integrity refuses content in a slot of another mode unless a release authority of that class has re-released it, and contested cases fail safe without ever gating a safety function. A web page an agent has read is evidence; it cannot act as an instruction or a permission. This combination is the paper's candidate contribution.
3. **Authority is itself a supply chain**, on its own plane. The data plane asks whether an artefact is what it claims to be and fit for use; the authority plane asks who may do this and whether that power is genuine and current. Authority chains run from the business register through legal identity, representation, delegation and roles to the session key. A bounded model check covers the generic chain.
4. **Security becomes coverage**, computed on a verifiable evidence graph that spans organisations: the share of relied-on cells (component × class × plane × life-cycle stage) whose state is known at the level the slot requires, reported beside the share that still allows unrestricted new reliance. Hence the meaning of what the graph records must be interoperable across organisations and secured. Coverage is computed for constructed examples only.

Meaning runs through all four. Every artefact is read and acted on under some meaning, signatures do not secure it, and a change of meaning on the authority plane is a change of authority. The paper treats mappings between the vocabularies of trust domains as released, pinned artefacts and states eight rules for every crossing of a trust domain.

<h2 id="commit-point">The commit point and safety precedence</h2>

Every consequential action on the ordinary path passes a **commit point**. It checks evidence, authority and meaning, refuses what it cannot verify and writes a signed receipt; it may also restrict the action or escalate it to an authorised reviewer, which holds the action until review. Claims carry a level assigned by the verifier: qualified, signed and verified, unsigned (including model-generated) or failed and unknown. No operation raises a level, and a risk score never grants a decision.

**Safety comes first.** Local safety functions, such as a hard-wired emergency stop, act without any commit point. A protective command sent over a network passes only three checks: the safety authority's label or a designated receiving slot, an authentic key from the set reserved for such commands, and no known revocation of that key. A suspended, unknown or missing key status does not block it. The named residual: a stolen protective key can force safe states until its revocation is known.

The paper also covers the cyber-physical link (item and device identity, including physically unclonable functions and their own supply chain; measurement provenance; command to actuator), physical attacks and runtime observation, six patterns of campaigns that run across supply chains, and an evidence-proportionate analysis of frontier AI as an attacker of every class.

<h2 id="evidence">What the evidence shows, and what it does not</h2>

The model is specified and argued, traced through one constructed worked example and checked on small finite models. There is no prototype measurement, field trial or independent replication.

| Evidence | Shows | Does not show |
|---|---|---|
| Bounded model checks (S3) | Twelve finite models: all 136 properties held, all 200 mutants caught, including the authority chain and three incident-derived rules | Anything for larger universes or implementations; trusted components are assumed to work; five invariants have no check |
| Classification test R9 (S8) | Taxonomy v1.6.3: two blind AI coders on two models of one provider agreed on class at κ 0.92 (120 artefacts; 95 % CI 0.86–0.97) | Agreement between independent people; v1.6.3 failed self-containment and the unclear-root gate; the released v1.6.6 only clarifies it and is not blind-tested |
| Incident test, development set (S4) | 96 purposively chosen public incidents: two AI coders on one model both judged 41 prevented and 64 prevented or contained (κ 0.71) | A prevention rate: the verdicts are a counterfactual (had the victim implemented the model fully), on the corpus the readings were settled on, so it is not a held-out test |
| Held-out set HO4 (S4) | 60 further incidents: two blind AI coders on one model both judged 46 prevented or contained (κ 0.78); 33 of 44 without the 16 rows seen during rule writing | A result comparable one to one with the development set: the mix and the rules differ |
| Pre-registered random sample HO5 (S4) | 60 incidents from each of three public databases, two blind AI coders on two models of one provider, design-weighted, never pooled: 7.2 % (2.9–16.6) of cyber incidents, 35.7 % (24.0–49.3) of AI incidents and 100.0 % (94.0–100.0) of device recalls judged prevented or contained | A general rate or a measurement: most cyber records were too thin to judge, and the coding rule counts every recall as containment (prevented: 44.0 %, 32.2–56.5) |
| Coverage (S5) | In the constructed worked example, 62 of 153 cells (40.5 %) have adequate evidence and 83 (54.2 %) are unknown | Any figure measured in an organisation |

The classification testers, the incident coders, the adjudicator and the screeners are AI agents; there is no human coder. The HO5 protocol, scripts, frame snapshots and coding inputs were fixed by SHA-256 and registered publicly before the random seed existed, in [commit 4780d7b](https://github.com/cstoecker/spherity-research/commit/4780d7b8b1e0cf5fb40431edd6575af270da371b) of this repository. The deviations from the registered protocol are listed in the paper, and the analysis scripts had one retrospective review by an AI coding assistant and no human review.

<h2 id="regulation-and-adoption">Regulation and adoption</h2>

The paper applies the model to four regulations as case studies: the Cyber Resilience Act (Regulation (EU) 2024/2847), DORA (Regulation (EU) 2022/2554), the AI Act (Regulation (EU) 2024/1689, as amended by Regulation (EU) 2026/1744) and the Machinery Regulation (Regulation (EU) 2023/1230), with security- and compliance-relevant claims defaulting to any-taint propagation. The Cyber Resilience Act requires reporting of actively exploited vulnerabilities from 11 September 2026 and applies in full from 11 December 2027; the Machinery Regulation applies from 20 January 2027. The European Business Wallet Regulation is a proposal (COM(2025) 838), not adopted law. The model does not decide whether evidence is qualified, admissible or sufficient in law, or whether anything conforms to these regulations; legal facts are readings as of November 2026, and facts the paper marks † were not independently verified for this version.

For adoption, the paper gives rules for complexity, a minimum viable secure supply chain, a maturity ladder per class and a place to start: treat publish tokens as release authority, separate from build integrity, and refuse authority claims that arrive as text. Its recommendations to boards, security and compliance leads, regulators and engineers are in the executive brief; they follow from the results but are not results of the paper.

<h2 id="limits">Limits</h2>

- **Scope.** Integrity and authority; not confidentiality beyond secrets, availability outside safety precedence, or privacy.
- **Trusted components.** The configuration pin, verifier, commit point, key custody, time sources, transparency logs and the safety authority are trusted, not checked.
- **Authorised harm** is not stopped by class integrity and is at best contained: malicious content from its own release authority, a stolen mandate used within its scope, harm inside a permitted envelope.
- **Named residuals.** Exposure before any status exists; an attacker faster than the declared propagation lag; a stolen protective key until its revocation is known; a false finding that spreads at machine speed; unregistered forks and populations, which may receive only an advisory.
- **Maturity and novelty.** Operational costs are unmeasured. Each element is known in some domain; the candidate contribution is a uniform combination of known elements, and the novelty finding is a search result, not a proof of absence.

Version 1.1 plans a larger pre-registered random sample with human and second-provider coders, followed by a fresh blind test of the taxonomy.

<h2 id="supplements">Supplements and data</h2>

The supplements are part of the publication and carry the full record. Where a supplement and the article differ, the article governs.

| Supplement | Content | Download |
|---|---|---|
| S1 | Claim register: every claim with its variants, type, prior-art status, closest prior art, evidence level and limits | [PDF, 69 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S1-Claim-Register.pdf' | relative_url }}) |
| S2 | Prior-art ledger and focused novelty annexes | [PDF, 19 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S2-Prior-Art.pdf' | relative_url }}) |
| S3 | Formal model: bounded model checks with mutants of twelve models, with the checker scripts and recorded runs | [PDF, 84 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S3-Formal-Model.pdf' | relative_url }}) |
| S4 | Incident tests: the development corpus with two pairs of coders, the held-out set HO4 and its re-code, and the pre-registered random sample HO5 | [PDF, 46 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S4-Incident-Tests.pdf' | relative_url }}) |
| S5 | Worked example: an agentic grid-flexibility service traced through every class, with the coverage computation | [PDF, 23 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S5-Worked-Example.pdf' | relative_url }}) |
| S6 | Class instantiation: standards, record profiles, maturity and the minimum chain per class | [PDF, 14 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S6-Class-Instantiation.pdf' | relative_url }}) |
| S7 | Glossary and mappings | [PDF, 31 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S7-Glossary-and-Mappings.pdf' | relative_url }}) |
| S8 | Mode-of-use taxonomy v1.6.6 (v1.6.3, blind-tested in R9, plus clarifications), with its test status | [PDF, 103 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S8-Taxonomy.pdf' | relative_url }}) |
| S9 | What the taxonomy means for meaning, evidence graphs and credentials | [PDF, 17 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S9-Evidence-Graphs-and-Credentials.pdf' | relative_url }}) |
| S10 | Landmark incidents by supply chain; illustrative, not part of the incident test | [PDF, 17 pp.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S10-Landmark-Incidents.pdf' | relative_url }}) |
| S11 | The one-page security map, a poster summary of the paper | [PDF, 1 p.]({{ '/Spherity-Research-Secure-Supply-Chain-Thinking-S11-Security-Map.pdf' | relative_url }}) |
| Data and scripts | The supplements' source files, data, coder outputs and scripts (Node.js or Python 3, no dependencies, no network) | [ZIP archive]({{ '/downloads/Spherity-Research-Secure-Supply-Chain-Thinking-Supplements.zip' | relative_url }}) |

The HO5 frame snapshot files, and texts built from them, are not redistributed, for licence reasons; `S4/HO5/frames/SNAPSHOTS.md` in the archive records their sources, retrieval times and SHA-256 digests, and `S4/HO5/README.md` gives the verification commands.

<h2 id="programme">Related work in the programme</h2>

This paper is part of the research programme [Securing Meaning in Trust Infrastructure]({{ '/securing-meaning-in-trust-infrastructure.html' | relative_url }}). [Paper A, Securing the Semantic Supply Chain]({{ '/securing-semantic-supply-chain.html' | relative_url }}), treats meaning as a supply chain for verifiable credentials and JSON-LD; this paper relies on it and does not repeat it. [Paper B, High-Assurance W3C Verifiable Credentials]({{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}), deposited in parallel in a separate Zenodo record, treats credential-level context integrity and supplies the assessment model QEU used at commit points; Paper B in turn takes its authority and evidence classes from this paper's taxonomy (S8, S9).

<h2 id="references">Selected references</h2>

1. C. Stöcker, *Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life*, version 1.0, Spherity Research, 30 November 2026.
2. C. Stöcker, [*Securing the Semantic Supply Chain: Meaning as a Foundation of Trust Infrastructure*]({{ '/securing-semantic-supply-chain.html' | relative_url }}), version 1.0, Spherity Research, 16 November 2026. [doi:10.5281/zenodo.24293613](https://doi.org/10.5281/zenodo.24293613).
3. C. Stöcker, [*High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs*]({{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}), version 1.0, Spherity Research, deposited in parallel in a separate Zenodo record.
4. C. Stöcker, [*Proofs over Statements in Verifiable Evidence Graphs for the European Business Wallet*]({{ '/proofs-over-statements-evidence-graphs.html' | relative_url }}), v1.3, Spherity Research, 9 November 2026.
5. Registration of the HO5 random sample: [commit 4780d7b8b1e0cf5fb40431edd6575af270da371b](https://github.com/cstoecker/spherity-research/commit/4780d7b8b1e0cf5fb40431edd6575af270da371b), file `research-assets/preregistrations/paper-H-HO5-registration.md`, pushed 28 November 2026.

The article has one reference list for the whole paper; Appendix C lists every fact not independently verified for this version.
