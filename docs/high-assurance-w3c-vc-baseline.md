---
publication_template_version: 2
layout: research-respec
css: "/assets/spherity-research-respec.css"

title: "High-Assurance W3C Verifiable Credentials"
citation_title: "High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs"
seo_title: "High-Assurance W3C Verifiable Credentials: An Independent Baseline"
og_title: "High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis"
og_description: "What high-assurance use of W3C verifiable credentials needs: agreed securing options, verifiable meaning, and qualified, signed and unsigned evidence kept apart in one graph. An independent baseline, not a specification."
subtitle: "An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs"
description: "An independent baseline for high-assurance W3C verifiable credentials: securing, pinned meaning, qualified attestations and evidence levels. Brief, article, S1–S7."
abstract: "Verifiable credentials can support decisions with legal and economic effect: company identity, powers of representation, product passports and evidence used by automated agents. W3C Verifiable Credentials Data Model 2.0 suits evidence that many issuers combine into one graph. At high assurance, three things are missing:\n\n- agreed choices among its securing options;\n- rules that make the meaning of a credential as verifiable as its signature;\n- a way to keep qualified, ordinary and unsigned evidence apart in one graph.\n\nOpenID4VC HAIP profiles other formats. ETSI TS 119 472-1 defines W3C qualified attestations, but the EU implementing rules do not yet reference them; Implementing Regulation (EU) 2026/1731 anticipates support \"when the new profiles on the W3C VCDM format are available\".\n\nThis paper is an independent baseline analysis, not a draft specification. It states, as a profile-shaped set of testable requirements, what high-assurance use of the W3C suite needs, with the EU as reference case and a jurisdiction-neutral core. It is meant for three uses:\n\n- a checklist when the W3C Community Group drafts the specification with experts;\n- a dated record of prior art and of candidate novelties, each registered with its closest prior art and evidence level;\n- a reference for cross-checking drafts, implementations and tests.\n\nThe baseline covers:\n\n- **Securing:** it admits Data Integrity and VC-JOSE-COSE, with Data Integrity recommended for issuers. This baseline selects compact JWS and COSE_Sign1 with one signature each; among the representations it admits, Data Integrity proof sets carry the hybrid transition.\n- **Meaning:** a testable semantic module with pinned contexts and digests, a processing-aware closure, signed and versioned approved lists, withdrawal, freshness and processing bounds. It turns the responses to threat T7 of the W3C threat model into testable requirements.\n- **Qualified attestations:** a proposed binding of the qualified certificate to Data Integrity proofs. ETSI clause 7 contemplates embedded proofs but does not specify this binding, and conformity depends on clarification of EAA-7.6.1-02 and -03 (gap G5).\n- **Mixed evidence graphs:** requirements for graphs that combine qualified (Q), signed (E) and unsigned (U) statements. Verifiers assign levels themselves, no step elevates them, provenance is kept per statement, and every decision record carries a level bound: the level of the best input set that alone suffices for the decision, scored by its weakest member and capped at the grade of the decision method. Corroboration never raises it.\n- **Authority and evidence:** every credential type maps, through a released mapping, to one of two classes: authority (it grants, attenuates, evidences control of or withdraws a named holder's power) or evidence (it asserts a fact). Verifiers never let one fill the other's place. Withdrawing authority removes power from then on; revoking evidence retracts a claim. An optional module profiles hop credentials that record each operation in a supply chain.\n- **Exchange modes:** evidence credentials carry their security in the object, so they can travel over any authenticated channel; in the EU, qualified registered delivery can supply evidence of sending and receipt. Presentations depend on protocol security, and the maturity of those protocols for W3C credentials is limited.\n- **Conformance:** six conformance classes, a test plan with example negative vectors, and a declaration of tested and untested attack classes per module. A bounded formal model checks the level bound, class integrity and the two status semantics, without the compromise case of HW-ST12.\n\nIn single runs with jsonld 9.0.0 and rdf-canonize 5.0.0, list-encoded series with repeated values (four values, 24 hourly values and 365 daily values) exceeded the default work bound, a list of four distinct values completed, and the 24 and 365 values as timestamped observations completed. HW-F9 prohibits list-encoded measurement series on RDFC paths whatever the library result.\n\nNo standards body has adopted the baseline. Its requirement keywords state what the baseline expects, not what any specification requires. Experimental mechanisms are documented separately, with variants, as prior art and for evaluation. Among them are a proof of the meaning in force when a credential was issued, and quality gates for lifting enterprise data into evidence graphs."

paper_status: "Spherity Research · Executive Brief + Research Article + Supplements · Version 1.0"
paper_version: "1.0"
doi: "10.5281/zenodo.24691034"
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
last_modified_at: "2026-12-28"
research_cutoff: "2026-11-30"
research_cutoff_label: "Web sources accessed 17 November 2026, primary-source checks 24 November 2026, later editions read 27 November and final review checks to this date"
lang: "en"

permalink: /high-assurance-w3c-vc-baseline.html
canonical_url: "https://spherity.github.io/spherity-research/high-assurance-w3c-vc-baseline.html"
latest_version: "https://spherity.github.io/spherity-research/high-assurance-w3c-vc-baseline.html"
pdf_url: "/Spherity-Research-High-Assurance-W3C-VC-Article.pdf"
executive_brief_pdf_url: "/Spherity-Research-High-Assurance-W3C-VC-Executive-Brief.pdf"
associated_media:
  - name: "High-Assurance W3C Verifiable Credentials — Executive Brief"
    url: "/Spherity-Research-High-Assurance-W3C-VC-Executive-Brief.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/executive-brief-cover.jpg"
    cover_image_alt: "First page of the executive brief High-Assurance W3C Verifiable Credentials by Dr. Carsten Stöcker, version 1.0."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "High-Assurance W3C Verifiable Credentials — Research Article"
    url: "/Spherity-Research-High-Assurance-W3C-VC-Article.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs, version 1.0."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S1 — Claim register and mechanism disclosures"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S1-Claim-Register.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s1-claim-register-cover.jpg"
    cover_image_alt: "First page of Supplement S1 to High-Assurance W3C Verifiable Credentials, the claim register and mechanism disclosures."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S1a — Requirements"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S1a-Requirements.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s1a-requirements-cover.jpg"
    cover_image_alt: "First page of Supplement S1a to High-Assurance W3C Verifiable Credentials, the table of 146 requirements."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S2 — Test vectors"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S2-Test-Vectors.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s2-test-vectors-cover.jpg"
    cover_image_alt: "First page of Supplement S2 to High-Assurance W3C Verifiable Credentials, the test-vector catalogue."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S3 — Formal model"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S3-Formal-Model.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s3-formal-model-cover.jpg"
    cover_image_alt: "First page of Supplement S3 to High-Assurance W3C Verifiable Credentials, the formal model."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S4 — Prior art"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S4-Prior-Art.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s4-prior-art-cover.jpg"
    cover_image_alt: "First page of Supplement S4 to High-Assurance W3C Verifiable Credentials, the prior-art ledger."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S5 — Method and review record"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S5-Method-and-Review.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s5-method-and-review-cover.jpg"
    cover_image_alt: "First page of Supplement S5 to High-Assurance W3C Verifiable Credentials, the method and review record."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S6 — Mappings"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S6-Mappings.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s6-mappings-cover.jpg"
    cover_image_alt: "First page of Supplement S6 to High-Assurance W3C Verifiable Credentials, the mappings to Paper A, OpenID4VC HAIP and ETSI."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S7 — Glossary"
    url: "/Spherity-Research-High-Assurance-W3C-VC-S7-Glossary.pdf"
    cover_image: "/assets/high-assurance-w3c-vc/v1.0/s7-glossary-cover.jpg"
    cover_image_alt: "First page of Supplement S7 to High-Assurance W3C Verifiable Credentials, the glossary."
    license: "https://creativecommons.org/licenses/by/4.0/"
cover_image: "/assets/high-assurance-w3c-vc/v1.0/executive-brief-cover.jpg"
cover_image_alt: "First page of the executive brief High-Assurance W3C Verifiable Credentials by Dr. Carsten Stöcker, version 1.0."

figure_objects:
  - id: "paper-b-brief-figure-1"
    name: "Relying on verifiable credentials: the idea in one picture, with one example"
    content_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.svg"
    raster_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.png"
    alt: "Headline: a signature from the issuer's key shows who said it; not what it means, whether they may say it, or what it is worth. When software acts on credentials without a person reading them, it must check all four. Example: an AI agent orders a spare part for a production line. It relies on three required inputs: a mandate that it may order for the line, qualified and a power; the supplier's conformity declaration, signed and a fact; and sensor readings from the line, signed and a fact; the supplier's unsigned web page only helps find the part. Four checks, each with the example: 1, is the signature valid (issuer's key, not revoked, not changed): the mandate, the declaration and the readings pass, and the web page has no signature to check. 2, what does it mean (the agreed vocabulary pinned in the credential): each term is read under its pinned vocabulary, see Figure 2, and the web page cannot redefine it. 3, may the issuer say this (entitled to issue this type of credential): the mandate counts only if its issuer is entitled to grant that power for the line. 4, how much is it worth (qualified, signed or unsigned): its weakest required input is signed, so the order's record says signed. Outcome: order the part and record what the decision relied on, or hold the order if the mandate's status is unknown; a buyer may proceed only under a separately authorised, recorded decision. Bottom: weight never grows by adding more of the same; signed plus signed equals signed, not qualified (the struck-out box has the double border of qualified). Qualified means legal effect set by EU law, shown with a double border; signed means a verified signature, solid border; unsigned means no signature, dashed border, which can help find things but cannot stand in for signed evidence. Footer: check the signature, the meaning, the right to say it and the weight."
    width: 800
    height: 890
    description: "A signature from the issuer's key shows who said something, not what it means, whether they may say it, or what it is worth. Example: an AI agent orders a spare part, relying on a qualified mandate (a power) and a signed conformity declaration and signed sensor readings (facts); an unsigned web page only helps find the part. Four checks come before relying on them: is the signature valid; what does it mean under the vocabulary pinned in the credential; may the issuer say this, that is, is the mandate's issuer entitled to grant that power for the line; and how much is it worth. The weakest input the order needs is signed, so the order's record says signed; if the mandate's status is unknown, the order is held; a buyer may proceed only under a separately authorised, recorded decision. Signed plus signed stays signed, never qualified. Qualified means legal effect set by EU law; unsigned inputs can help find things but cannot stand in for signed evidence."
    caption: "The idea in one picture, with one example. Source: Paper B v1.0, executive brief, Figure 1, doi:10.5281/zenodo.24691034."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: &paper_b_figure_rightsholder
      type: "Person"
      name: "Dr. Carsten Stöcker"
      url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    keywords: ["verifiable credentials", "W3C verifiable credentials", "qualified electronic attestation of attributes", "evidence levels", "AI agents"]
    distributions:
      - label: "SVG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Relying on verifiable credentials: the idea in one picture, with one example — vector PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-1-idea-in-one-picture.pdf"
  - id: "paper-b-brief-figure-2"
    name: "The meaning supply chain of a verifiable credential and how to secure it (first page: parts 1 and 2)"
    content_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.svg"
    raster_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.png"
    alt: "Headline: a credential's meaning lives outside it; whoever can change those documents can change what a signed credential says. Part 1, the meaning supply chain: law and rulebook, vocabulary and schema, context file mapping terms to meaning, signed credential, verifier and decision. Weak points: a term widened without notice; a new version with no record; the file behind the link swapped; an undefined field silently dropped; a cached copy from elsewhere. Example from the paper: swapping the file behind one link turned distribution system operator, public data access into transmission system operator, restricted, and the signature still verified. Part 2, how the baseline secures it, in five steps and one experimental addition: 1, release meaning like software, with a named publisher, version and digest; a release never changes. 2, pin it in the credential: a digest of every context beyond the base one travels with it, and verifiers use local copies, never live fetches. 3, hash it again when verifying: every file actually used must match the pinned digest and a signed approved list. 4, withdraw and warn: a withdrawn release stops counting, with signed warnings, and verifiers check fresh status. 5, record it: each decision record carries the digest of the meaning it used. Experimental addition (not a baseline step): prove what was in force, with the digest of the signed approved list inside the credential and a time stamp over it. The figure continues on the next page with parts 3 and 4."
    width: 800
    height: 776
    description: "Part 1 (first page): a credential's meaning lives in documents outside it, namely law and rulebook, vocabulary and schema, and the context file that maps terms to meaning. Each link has a weak point, such as a file swapped behind a link while the signature still verifies. Part 2: the baseline secures it in five steps: release meaning like software; pin in the credential a fingerprint of each context file it uses; hash it again when verifying; withdraw and warn; and record the digest of the meaning each decision used. An experimental addition, not a baseline step, proves which meaning was in force at issuance. Parts 3 and 4 (this page): this matters for qualified attestations, which have the legal effect of paper attestations in the EU. Part 4 adds the third-country condition, in the words of the executive brief's next section, and shows the jurisdiction-neutral core with one module per jurisdiction, the EU module first."
    caption: "The meaning supply chain and how to secure it. Source: Paper B v1.0, executive brief, Figure 2, doi:10.5281/zenodo.24691034."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_b_figure_rightsholder
    keywords: ["semantic integrity", "JSON-LD contexts", "verifiable credentials", "meaning supply chain"]
    distributions:
      - label: "SVG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "The meaning supply chain of a verifiable credential and how to secure it (first page: parts 1 and 2) — vector PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2a-meaning-supply-chain.pdf"
  - id: "paper-b-brief-figure-2-continued"
    name: "The meaning supply chain of a verifiable credential and how to secure it (continued: parts 3 and 4)"
    content_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.svg"
    raster_url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.png"
    alt: "Continued. Part 3, why it matters for qualified credentials: a qualified attestation has the legal effect of a paper attestation in the EU (eIDAS Art. 45b(2)). Secure meaning: its terms come from an identified publisher, are pinned by digest, are on the verifier's signed approved list, and are the only meaning a verifier applies. Part 4, one core, one module per jurisdiction: Among the jurisdictions checked, only the EU combines this paper-equivalent legal effect for qualified attestations of attributes with a statutory route for recognising third-country trust services. As of 27 November 2026, we found no recognition under that route in force; the UK has recognition routes for signatures, seals, time stamps and registered delivery. On that combination the EU is the first mover, and we expect others to follow. An illustrative diagram shows an EU module as the first module and two dashed modules, not yet existing, for further jurisdictions, on a jurisdiction-neutral core covering securing, meaning, levels, authority and evidence, and conformance; each module fills the core's roles with its own laws, trust lists and registers, and the verification logic stays the same. Footer: sign the bytes, pin the meaning, record which meaning you relied on."
    width: 800
    height: 644
    description: "Part 1 (first page): a credential's meaning lives in documents outside it, namely law and rulebook, vocabulary and schema, and the context file that maps terms to meaning. Each link has a weak point, such as a file swapped behind a link while the signature still verifies. Part 2: the baseline secures it in five steps: release meaning like software; pin in the credential a fingerprint of each context file it uses; hash it again when verifying; withdraw and warn; and record the digest of the meaning each decision used. An experimental addition, not a baseline step, proves which meaning was in force at issuance. Parts 3 and 4 (this page): this matters for qualified attestations, which have the legal effect of paper attestations in the EU. Part 4 adds the third-country condition, in the words of the executive brief's next section, and shows the jurisdiction-neutral core with one module per jurisdiction, the EU module first."
    caption: "Source: Paper B v1.0, executive brief, Figure 2 (continued), doi:10.5281/zenodo.24691034."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_b_figure_rightsholder
    keywords: ["qualified electronic attestation of attributes", "eIDAS 2.0", "jurisdiction-neutral core", "semantic integrity"]
    distributions:
      - label: "SVG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "The meaning supply chain of a verifiable credential and how to secure it (continued: parts 3 and 4) — vector PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/brief-figure-2b-meaning-supply-chain-continued.pdf"
  - id: "paper-b-article-figure-1"
    name: "Where the data is, and what it means: semantic pre-processing of enterprise data"
    content_url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.svg"
    raster_url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.png"
    alt: "Where the data is, and what it means: a released mapping with quality gates lifts enterprise tables into an evidence graph; below, the layers of meaning the mapping points into."
    width: 800
    height: 980
    description: "Headline: where the data is, and what it means. Enterprise tables hold codes, not meaning; a released mapping with quality gates lifts them into an evidence graph, where every fact keeps its level and its source. Left: three enterprise tables, orders, materials and suppliers, whose columns carry codes without explicit meaning. Middle: a mapping release with a named publisher, version and digest passes four numbered gates. Gate 1, same answer, question by question: each known business question gives the same answer on source and graph. Gate 2, admissible joins only: across companies only via released matches and, for entities, identity evidence; a statistical match alone stays unsigned. Gate 3, drift and diverging definitions: publisher drift suspends the column's certificate; consumer drift pauses that consumer's reliance; diverging definitions of one term cap the facts lifted through it at unsigned. Gate 4, no elevation: a lifted fact never carries a higher level than its source. Right: an evidence graph with four facts, supplier identity (qualified, double border), order quantity (signed, solid border), material match (unsigned, dashed border) and delivery date (signed). Arrows from the last gate lead into the three lifted facts, which are pinned to the mapping release they came through; supplier identity comes from a qualified credential. Bottom: the layers of meaning the mapping points into, from upper ontology (the most general categories) to mid-level ontology (shared industrial notions), domain ontology (one industry's vocabulary) and application ontology (one system's own terms). Each layer is a separate release from its own publisher; a lower layer may only extend the one above conservatively; withdrawing a release marks the releases that depend on it, and a lower layer is re-checked before it adopts a new version above. Footer: data become evidence only through a released, gated mapping. Illustrative."
    caption: "Where the data is, and what it means: a released mapping with quality gates lifts enterprise tables into an evidence graph; below, the layers of meaning the mapping points into. Source: Paper B v1.0, Figure 1, doi:10.5281/zenodo.24691034."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_b_figure_rightsholder
    keywords: ["evidence graphs", "semantic pre-processing", "enterprise data", "mapping quality gates", "knowledge graphs"]
    distributions:
      - label: "SVG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Where the data is, and what it means: semantic pre-processing of enterprise data — vector PDF"
        url: "/assets/high-assurance-w3c-vc/v1.0/figures/article-figure-01-exp20-semantic-pre-processing.pdf"

robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
license: "https://creativecommons.org/licenses/by/4.0/"
license_scope: "This research page, the executive brief, the research article, supplements S1–S7 and the figures on this page"

image: "/assets/preview-high-assurance-w3c-vc-baseline.webp"
image_alt: "High-Assurance W3C Verifiable Credentials research preview with the research article cover."
image_mime: "image/webp"
image_width: 1200
image_height: 630

keywords:
  - "high-assurance verifiable credentials"
  - "verifiable credentials"
  - "qualified electronic attestation of attributes"
  - "W3C verifiable credentials"
  - "W3C VCDM 2.0"
  - "JSON-LD"
  - "Data Integrity"
  - "semantic integrity"
  - "evidence graphs"
  - "authority and evidence credentials"
  - "eIDAS 2.0"
  - "EUDI wallet"
  - "European Business Wallet"
  - "post-quantum migration"
  - "conformance testing"
  - "Dr. Carsten Stöcker"

answer_summary: "High-assurance use of W3C verifiable credentials needs three things the W3C suite does not yet fix: agreed choices among its securing options, rules that make a credential's meaning as verifiable as its signature, and a way to keep qualified, signed and unsigned evidence apart in one graph. This independent baseline analysis states them as testable requirements, with the EU as reference case. It is not a draft specification, not a W3C or Community Group deliverable, and no standards body has adopted it."
key_takeaways:
  - "A valid signature shows which key signed a credential, not what it means, whether its issuer may issue it, or how strong it is as evidence; where software acts without a person reading the credential, all four must be checked by machine."
  - "The baseline pins a credential's contexts by digest, distributes signed approved lists, supports withdrawal and records which meaning each decision used."
  - "Verifiers assign levels (qualified, signed, unsigned) themselves, nothing raises them, two signed inputs never make a qualified one, and a credential that states a fact never stands in for one that grants a power."
  - "Evidence is partial: three small bounded models and one single-run library measurement; no requirement has been tested against an implementation, and interoperability, field use and legal effect are not shown."
about:
  - "High-assurance profile of W3C Verifiable Credentials"
  - "Qualified electronic attestations of attributes under eIDAS 2.0"
  - "Mixed-assurance evidence graphs and verifiable meaning"
mentions:
  - "W3C Verifiable Credentials Data Model 2.0"
  - "W3C Data Integrity"
  - "VC-JOSE-COSE"
  - "OpenID4VC HAIP 1.0"
  - "ETSI TS 119 472-1"
  - "Implementing Regulation (EU) 2026/1731"
  - "eIDAS Regulation as amended by Regulation (EU) 2024/1183"
  - "European Business Wallet proposal COM(2025) 838"
  - "High Assurance Profile for W3C VCDM 2.0 Community Group"
citations:
  - "https://doi.org/10.5281/zenodo.24293613"
  - "https://www.w3.org/TR/vc-data-model-2.0/"
  - "https://www.w3.org/TR/vc-data-integrity/"
  - "https://www.w3.org/community/vc-haip/"
audiences:
  - "W3C Community Group participants and specification editors"
  - "Issuers, wallet providers and verifiers of qualified attestations"
  - "Regulators, ETSI and standards bodies"
  - "CISOs, compliance and procurement leads relying on credentials"
spatial_coverage:
  - "European Union"
  - "Global"

series_label: "Research programme"
series_name: "Securing Meaning in Trust Infrastructure"
series_description: "A research programme on the semantic supply chain of verifiable credentials: how meaning is produced, released, verified and withdrawn, from W3C credentials to knowledge graphs and AI agents."
series_url: "/securing-meaning-in-trust-infrastructure.html"
series_position: 2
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
    - "high-assurance verifiable credentials"
    - "verifiable credentials"
    - "qualified electronic attestation of attributes"
  discovery_terms:
    - "W3C verifiable credentials"
    - "JSON-LD"
    - "EUDI wallet"
    - "European Business Wallet"
    - "eIDAS 2.0"
  audience_questions:
    - "What does a high-assurance profile of W3C verifiable credentials need?"
    - "How can a W3C credential carry a qualified electronic attestation of attributes under eIDAS 2.0?"
    - "How do you combine qualified, signed and unsigned evidence in one evidence graph?"
  evidence:
    - comparison: "verifiable credentials, JSON-LD, semantic supply chain, semantic integrity, software supply chain security"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the Paper A review of 16 November 2026 and reused here, not re-queried: means of the weekly indices were JSON-LD 47.67, verifiable credentials 30.56, software supply chain security 28.15, semantic supply chain 4.31 and semantic integrity 2.54."
    - comparison: "digital product passport, battery passport, European Business Wallet, EUDI wallet, verifiable credentials"
      input_type: "Search terms"
      geography: "Germany"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the Paper A review of 16 November 2026 and reused here, not re-queried: battery passport 24.15, EUDI wallet 19.15, digital product passport 16.44, verifiable credentials 2.21, European Business Wallet 0.33; EUDI wallet rose in the last 13 complete weeks."
    - comparison: "Related queries for verifiable credentials (Top and Rising)"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Recorded in the Paper A review of 16 November 2026 and reused here, not re-queried: relevant Top queries included w3c verifiable credentials and verifiable digital credentials; no relevant Rising query."
    - comparison: "European Business Wallet; EUDI Wallet; digital identity"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Recorded in the EBW roadmap review of 31 October 2026 and reused here, not re-queried: digital identity had the broadest reported interest; relevant EUDI Wallet rising queries included eu wallet, eidas and eidas 2.0."
  editorial_decisions:
    - "Google Trends refused automated access on 30 November 2026 (HTTP 429), so no new comparison was run. This review reuses the recorded comparisons above with their original dates; the exact authority terms high-assurance verifiable credentials and qualified electronic attestation of attributes have not been compared and should be checked before the page is published."
    - "Keep the paper's title wording, high-assurance W3C verifiable credentials, in the title, and verifiable credentials as an authority term, because it carries recorded interest and names the subject exactly."
    - "Use W3C verifiable credentials, JSON-LD, EUDI wallet, European Business Wallet and eIDAS 2.0 as discovery language only where the paper discusses them, and state the legislative status of the European Business Wallet proposal."
    - "Do not use the proposed working title VC-HAP as a search or title term, because the Community Group has not decided it and the paper is not a Community Group deliverable."

questions_answered:
  - question: "What is missing for high-assurance use of W3C verifiable credentials?"
    answer: "Three things: agreed choices among the securing options of the W3C suite, rules that make the meaning of a credential as verifiable as its signature, and a way to keep qualified, ordinary signed and unsigned evidence apart in one graph. OpenID4VC HAIP profiles other formats, and ETSI TS 119 472-1 defines W3C qualified attestations without rules for the integrity of their contexts."
  - question: "Is this paper a W3C specification or the Community Group's profile?"
    answer: "No. It is an independent, sole-authored baseline analysis, not a draft specification and not a W3C or Community Group deliverable. It is offered to the W3C High Assurance Profile for W3C VCDM 2.0 Community Group, launched on 12 November 2026, as a checklist and a reference for cross-checking. In that group, High Assurance Profile for W3C Verifiable Credentials (VC-HAP) was proposed as the working title of the profile; the group has not yet decided. The author's role in the group is disclosed in the Statements."
  - question: "How does the baseline make a credential's meaning verifiable?"
    answer: "Its semantic module pins every context beyond the base one by digest, covers every file they pull in, distributes signed and versioned lists of approved releases, supports withdrawal, freshness and processing bounds, and records the digest of the meaning each decision used. It turns the responses to threat T7 of the W3C threat model into testable requirements."
  - question: "How are qualified, signed and unsigned statements combined?"
    answer: "The verifier assigns each statement a level: qualified (Q), signed and verified (E) or unsigned (U); a failed or unknown check gives ⊥. No step raises a level, two signed inputs never make a qualified one, and every decision record carries a level bound: the level of the best input set that alone suffices for the decision, scored by its weakest member and never above the grade of the decision method. A level says how a statement's source is authenticated, not whether the statement is true."
  - question: "Does the baseline work for qualified attestations under eIDAS 2.0 today?"
    answer: "Only for design review. ETSI TS 119 472-1 contemplates embedded proofs but does not specify how the issuer's qualified certificate is tied to a Data Integrity proof; the paper proposes such a binding, and its conformity depends on an ETSI clarification (gap G5). The EU implementing rules do not yet reference W3C qualified attestations; Implementing Regulation (EU) 2026/1731 anticipates support once W3C profiles are available. Whether a credential is qualified or admissible is for the competent authorities to decide."
  - question: "What evidence supports the baseline?"
    answer: "A bounded formal model of three small models: all seven reference runs held their properties and all 28 deliberately broken variants were detected, for the sizes checked only. One single-run measurement found that list-encoded measurement series with repeated values exceeded a canonicalisation library's default work bound, while timestamped observations completed. No requirement has been tested against an implementation; interoperability, field use and legal effect are not shown."

related_publications:
  - title: "Securing the Semantic Supply Chain"
    url: "/securing-semantic-supply-chain.html"
    context: "Paper A supplies the attack classes, findings F1–F5 and 91 requirements; this baseline turns them into requirements per role, and Supplement S6 maps all 91."
  - title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
    url: "/secure-supply-chain-thinking-agentic-cps.html"
    context: "Paper H, deposited in parallel, supplies the authority and evidence classes, class integrity and the two status semantics that this baseline turns into profile requirements."
  - title: "Proofs over Statements: Verifiable Evidence Graphs"
    url: "/proofs-over-statements-evidence-graphs.html"
    context: "The evidence-graph model and the ordered levels ⊥, U, E and Q, and the profile proposed in its section 9.1, which this paper continues."
  - title: "European Business Wallets: Regulation, Roadmap and Business Value"
    url: "/ebw-roadmap.html"
    context: "Background on the proposed European Business Wallet Regulation, which the paper's EU reference case reads as a proposal still in the legislative procedure."
  - title: "Negative Trust: Detecting the Misuse of Valid Authority"
    url: "/negative-trust-misuse-of-valid-authority.html"
    context: "Paper N builds on the levels of positive trust used here and asks the opposite question: how to notice that a genuine credential or mandate is being misused."

toc_items:
  - title: "Downloads"
    href: "#downloads"
  - title: "Abstract"
    href: "#abstract"
  - title: "A valid signature is not enough"
    href: "#signature-not-enough"
  - title: "An independent baseline"
    href: "#independent-baseline"
  - title: "What the baseline covers"
    href: "#baseline-covers"
  - title: "Experimental mechanisms"
    href: "#experimental-mechanisms"
  - title: "Evidence and limits"
    href: "#evidence-and-limits"
  - title: "Figures"
    href: "#figures"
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
  - verifiable-credentials
  - identity
  - european-business-wallet
  - knowledge-graphs

downloads_before_summary: true
---

<section class="paper-download-grid is-tiered" id="downloads" aria-labelledby="downloads-title">
  <div class="paper-download">
    <h2 id="downloads-title">Read the executive brief</h2>
    <a class="paper-download-primary" href="{{ page.executive_brief_pdf_url | relative_url }}">Download the executive brief <span class="paper-download-meta">PDF, 13 pages</span></a>
    <p><strong>For decision makers.</strong> Why a valid signature is not enough, what the baseline proposes, how far its evidence goes, and the author's recommendations to organisations, standards bodies and engineers.</p>
  </div>
  <div class="paper-download">
    <h2>Read the research article</h2>
    <a class="paper-download-primary" href="{{ page.pdf_url | relative_url }}">Download the research article <span class="paper-download-meta">PDF, 132 pages</span></a>
    <p><strong>Version 1.0, 30 November 2026.</strong> One work with the executive brief, supplements S1–S7, the requirements as CSV and a ZIP archive of the supplements with the measurement script.</p>
    <ol class="paper-download-links is-secondary" role="list">
      {% if page.doi %}<li><a href="https://doi.org/{{ page.doi }}">Zenodo record: doi:{{ page.doi }}</a></li>{% endif %}
      <li><a href="#supplements">Supplements S1–S7 <span aria-hidden="true">↓</span></a></li>
      <li><a href="{{ '/Spherity-Research-High-Assurance-W3C-VC-S1a-requirements.csv' | relative_url }}">The 146 requirements (CSV, S1a)</a></li>
    </ol>
  </div>
</section>
<!-- /downloads -->

<figure class="paper-figure centered-figure">
  <a href="{{ page.executive_brief_pdf_url | relative_url }}"><img src="{{ page.cover_image | relative_url }}" alt="{{ page.cover_image_alt }}" width="1241" height="1754" loading="lazy" decoding="async"></a>
  <figcaption><strong>Executive brief.</strong> The plain-language edition for decision makers. Cite the paper, not the brief, for any claim. Published under CC BY 4.0.</figcaption>
</figure>

<section class="abstract-box" markdown="1">
<h2 id="abstract">Abstract</h2>

{{ page.abstract }}

<p class="keywords"><strong>Keywords:</strong> verifiable credentials; JSON-LD; Data Integrity; qualified electronic attestation of attributes; eIDAS 2.0; European Business Wallet; evidence graphs; semantic integrity; authority and evidence credentials; post-quantum migration; conformance testing</p>
</section>

<h2 id="signature-not-enough">A valid signature is not enough</h2>

Verifiable credentials can support decisions with legal and economic effect: who may represent a company, whether a product may be placed on a regulated market, whether an AI agent may act on another company's evidence. A valid signature shows which key signed a credential; a checked link between that key and its issuer shows who signed. It does not show what the credential means, whether it grants a power or states a fact, whether its issuer may issue it, or how strong it is as evidence. Where software acts on credentials without a person reading them, all four have to be checked by machine.

A credential's meaning lives in documents outside it. If the context document behind a link is swapped, a credential whose signature covers only its own bytes says something else while the signature stays valid; in the paper's worked example, a distribution system operator with public data access became a transmission system operator with restricted access. For a qualified electronic attestation of attributes this matters, because it has the same legal effect as a lawfully issued paper attestation (eIDAS Art. 45b(2)).

Two high-assurance profiles exist, and neither covers this case. OpenID4VC HAIP 1.0 profiles SD-JWT VC and ISO mdoc. ETSI TS 119 472-1 defines how a qualified attestation is expressed as a W3C credential, but sets no rules for the integrity of its contexts, and the EU implementing rules reference only its clauses for other formats; a recital of Implementing Regulation (EU) 2026/1731 anticipates support for the W3C format once W3C profiles are available.

<h2 id="independent-baseline">An independent baseline, not a specification</h2>

This paper is an independent, sole-authored baseline analysis of a high-assurance profile of the W3C Verifiable Credentials specification suite, with the EU as its reference case and a core that is independent of any jurisdiction. It is not a draft specification, and it is not a W3C specification or a Community Group report. No W3C group, ETSI committee or the European Commission has adopted it. Its requirement keywords (MUST, SHOULD, MAY) state what the baseline expects; they bind no one until a specification adopts them.

The W3C "High Assurance Profile for W3C VCDM 2.0" Community Group was launched on 12 November 2026 to develop such a profile and will draft the specification with experts. In its November 2026 discussion, *High Assurance Profile for W3C Verifiable Credentials* (short name VC-HAP) was proposed as the working title of the profile; the group has not yet decided. The paper's 146 requirements are offered to the group as a checklist and as a reference for cross-checking drafts, implementations and tests; the group has not adopted them. The author supported the creation of the group and participates in it, representing Spherity, and has proposed its draft charter, work plan and a strawman outline; these interests are disclosed in the paper's Statements.

<h2 id="baseline-covers">What the baseline covers</h2>

- **Securing.** Both W3C securing mechanisms, Data Integrity and VC-JOSE-COSE, are admitted, with fixed algorithms and rules for every proof; Data Integrity is recommended for issuers because, among the forms admitted, only its proof sets can carry a classical and a post-quantum signature side by side once a post-quantum suite is admitted.
- **Meaning.** A testable semantic dependency module: contexts pinned by digest, a closure that includes nested and imported contexts, signed and versioned approved lists, withdrawal, freshness and processing bounds.
- **QEU, Quality of Evidence in Use.** Verifier-assigned levels for mixed evidence graphs (qualified Q, signed E, unsigned U, and ⊥), no elevation, provenance per statement, and a level bound in every decision record.
- **Authority and evidence.** Every credential type maps, through a released mapping, to authority or evidence, and one never fills the other's place. Withdrawing authority removes power from then on; revoking evidence retracts a claim and marks the decisions that used it. An optional module profiles hop credentials for supply-chain operations.
- **Qualified attestations.** A proposed binding of the issuer's qualified certificate to Data Integrity proofs, which ETSI TS 119 472-1 clause 7 contemplates but does not specify; its conformity depends on an ETSI clarification (gap G5), so today it supports design review only.
- **An EU module on a jurisdiction-neutral core,** built on a reading of eIDAS 2.0, Implementing Regulations (EU) 2026/1731 and 2026/1735, the proposed European Business Wallet Regulation (COM(2025) 838, still in the legislative procedure), ETSI TS 119 472 parts 1–3, TS 119 412-6 and TR 119 060. Other jurisdictions would fill the core's roles with their own instruments.
- **Exchange modes.** Evidence credentials carry their security in the object and can travel over any authenticated channel; in the EU, qualified registered delivery can supply evidence of sending and receipt. Presentation protocols for W3C credentials are not yet mature.
- **Conformance.** Six conformance classes, a test plan with example negative vectors, and a declaration of tested and untested attack classes per module.

The paper also asks other bodies for specific changes, among them an official, versioned JSON-LD context for ETSI's attestation terms, normative context-integrity text from the W3C Verifiable Credentials Working Group, and a reference to W3C credential profiles in the EU's legal annex once they are available. These are the author's requests, not positions of those bodies.

<h2 id="experimental-mechanisms">Experimental mechanisms</h2>

Part II documents experimental mechanisms with their variants, as prior art and for evaluation. They are not conformance requirements, and their claims are specified and argued, not tested. Among them: a proof of which meaning was in force when a credential was issued, bounded by the digest of a signed approved list inside the credential and a time stamp over it (Exp-4); preserved bundles that allow a credential to be re-checked years later (Exp-18); and quality gates for lifting enterprise data into evidence graphs (Exp-20). The claim register (S1) records the novelty status of each claim.

<h2 id="evidence-and-limits">Evidence and limits</h2>

- **Bounded formal model.** In three small models, all seven reference runs held their properties and all 28 deliberately broken variants were detected. This covers the level bound, class integrity, issuer authorisation and the two status semantics, without the compromise case of HW-ST12, for the sizes checked only.
- **One measurement.** In single runs on one machine with jsonld 9.0.0 and rdf-canonize 5.0.0, list-encoded measurement series with repeated values exceeded the default work bound, while a list of four distinct values and the same series as timestamped observations completed. The script, its inputs and the raw output are deposited with the paper.
- **Not shown.** No requirement of the baseline has yet been tested against an implementation under test. Interoperability between independent implementations, field use and legal effect are not shown; whether a credential is qualified or admissible is for the competent authorities to decide. The test suite (harness v0.5.0) is planned, not released.
- **Legal reading.** The paper reads EU law as of 24 November 2026, with additions checked on 27 November 2026. The default mappings from credential types to authority or evidence are proposals; no released mapping exists yet for any EU attestation type.
- **Scope.** Credential formats other than W3C VCDM, protocol design, and post-quantum suites until they are W3C Recommendations are out of scope.

AI tools supported drafting, research and the scripts for the measurement and the bounded model, under the author's direction; the reviews recorded in S5 were made by AI tools and are not peer review. The author checked every claim and result and the sources marked as checked against their primary source, and is responsible for the content.

<h2 id="figures">Figures</h2>

The main figures of the executive brief and the research article, with their captions as published in version 1.0. Each figure can be downloaded as SVG, PNG or vector PDF with embedded title, author, licence and DOI metadata. The figures are licensed under CC BY 4.0: credit Dr. Carsten Stöcker, link to this page or to doi:10.5281/zenodo.24691034, and indicate any changes.

{% assign research_figure = page.figure_objects[0] %}
{% include research-figure.html figure=research_figure number="1 (executive brief)" %}

*Figure description.* A signature from the issuer's key shows who said something, not what it means, whether they may say it, or what it is worth. Example: an AI agent orders a spare part, relying on a qualified mandate (a power) and a signed conformity declaration and signed sensor readings (facts); an unsigned web page only helps find the part. Four checks come before relying on them: is the signature valid; what does it mean under the vocabulary pinned in the credential; may the issuer say this, that is, is the mandate's issuer entitled to grant that power for the line; and how much is it worth. The weakest input the order needs is signed, so the order's record says signed; if the mandate's status is unknown, the order is held; a buyer may proceed only under a separately authorised, recorded decision. Signed plus signed stays signed, never qualified. Qualified means legal effect set by EU law; unsigned inputs can help find things but cannot stand in for signed evidence.

{% assign research_figure = page.figure_objects[1] %}
{% include research-figure.html figure=research_figure number="2 (executive brief)" %}

{% assign research_figure = page.figure_objects[2] %}
{% include research-figure.html figure=research_figure number="2, continued (executive brief)" %}

*Figure description.* Part 1 (first page): a credential's meaning lives in documents outside it, namely law and rulebook, vocabulary and schema, and the context file that maps terms to meaning. Each link has a weak point, such as a file swapped behind a link while the signature still verifies. Part 2: the baseline secures it in five steps: release meaning like software; pin in the credential a fingerprint of each context file it uses; hash it again when verifying; withdraw and warn; and record the digest of the meaning each decision used. An experimental addition, not a baseline step, proves which meaning was in force at issuance. Parts 3 and 4 (this page): this matters for qualified attestations, which have the legal effect of paper attestations in the EU. Part 4 adds the third-country condition, in the words of the executive brief's next section, and shows the jurisdiction-neutral core with one module per jurisdiction, the EU module first.

{% assign research_figure = page.figure_objects[3] %}
{% include research-figure.html figure=research_figure number="1 (research article)" %}

<h2 id="supplements">Supplements and data</h2>

The supplements are part of the publication and carry the full record.

| Supplement | Content | Download |
|---|---|---|
| S1 | Claim register with mechanism disclosures: 62 claims and one registered variant, with status, prior art, evidence and limits | [PDF, 96 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S1-Claim-Register.pdf' | relative_url }}) |
| S1a | The 146 Part I requirements, with Paper A cross-references | [PDF, 23 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S1a-Requirements.pdf' | relative_url }})<br>[CSV requirements]({{ '/Spherity-Research-High-Assurance-W3C-VC-S1a-requirements.csv' | relative_url }}) |
| S2 | Test-vector catalogue: 71 vectors from the article and new negative-vector families | [PDF, 10 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S2-Test-Vectors.pdf' | relative_url }}) |
| S3 | Formal model: level algebra and level bound, trust discovery, issuer authorisation | [PDF, 15 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S3-Formal-Model.pdf' | relative_url }}) |
| S4 | Prior-art ledger, with the check status and access date of each source | [PDF, 15 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S4-Prior-Art.pdf' | relative_url }}) |
| S5 | Method and review record | [PDF, 3 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S5-Method-and-Review.pdf' | relative_url }}) |
| S6 | Mappings to Paper A, OpenID4VC HAIP 1.0 and ETSI TS 119 472 | [PDF, 5 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S6-Mappings.pdf' | relative_url }}) |
| S7 | Glossary | [PDF, 8 pp.]({{ '/Spherity-Research-High-Assurance-W3C-VC-S7-Glossary.pdf' | relative_url }}) |
| Data and scripts | The supplements' source files, the bounded-model checker with its recorded run, and the time-series measurement (`S2-timeseries/`: the script `ts.cjs` and `package.json` under Apache-2.0, the raw output of the run of 17 November 2026 under CC BY 4.0) | [ZIP archive]({{ '/downloads/Spherity-Research-High-Assurance-W3C-VC-Supplements.zip' | relative_url }}) |

ETSI documents are cited, not redistributed.

<h2 id="programme">Related work in the programme</h2>

This paper is part of the research programme [Securing Meaning in Trust Infrastructure]({{ '/securing-meaning-in-trust-infrastructure.html' | relative_url }}). It turns the 91 requirements of [Paper A, Securing the Semantic Supply Chain]({{ '/securing-semantic-supply-chain.html' | relative_url }}), into requirements per role; Supplement S6 records which it incorporates, merges, assigns to modules, defers or treats as experimental. Its authority and evidence classes, class integrity and status semantics come from the supply-chain taxonomy of [Paper H, Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}), deposited in parallel in a separate Zenodo record ([doi:10.5281/zenodo.24691030](https://doi.org/10.5281/zenodo.24691030)), which in turn uses this paper's assessment model QEU at its commit points.

Later work: [Paper N, Negative Trust]({{ '/negative-trust-misuse-of-valid-authority.html' | relative_url }}), version 1.0 of 30 December 2026 ([doi:10.5281/zenodo.25724245](https://doi.org/10.5281/zenodo.25724245)), adds a second coordinate to the levels of positive trust. It uses decoys that no task needs to notice when valid authority is misused.

<h2 id="references">Selected references</h2>

1. C. Stöcker, *High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs*, version 1.0, Spherity Research, 30 November 2026.
2. C. Stöcker, [*Securing the Semantic Supply Chain: Meaning as a Foundation of Trust Infrastructure*]({{ '/securing-semantic-supply-chain.html' | relative_url }}), version 1.0, Spherity Research, 16 November 2026. [doi:10.5281/zenodo.24293613](https://doi.org/10.5281/zenodo.24293613).
3. C. Stöcker, [*Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life*]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}), version 1.0, Spherity Research, 30 November 2026, deposited in parallel in a separate Zenodo record. [doi:10.5281/zenodo.24691030](https://doi.org/10.5281/zenodo.24691030).
4. C. Stöcker, [*Proofs over Statements in Verifiable Evidence Graphs for the European Business Wallet*]({{ '/proofs-over-statements-evidence-graphs.html' | relative_url }}), v1.3, Spherity Research, 9 November 2026.
5. W3C, [*Verifiable Credentials Data Model v2.0*](https://www.w3.org/TR/vc-data-model-2.0/) and [*Verifiable Credential Data Integrity 1.0*](https://www.w3.org/TR/vc-data-integrity/), Recommendations, 15 May 2025.
6. W3C, [High Assurance Profile for W3C VCDM 2.0 Community Group](https://www.w3.org/community/vc-haip/), launched 12 November 2026.
7. ETSI TS 119 472-1 V1.2.1 (2026-02), *Profiles for Electronic Attestation of Attributes; Part 1: General requirements*; Commission Implementing Regulation (EU) 2026/1731 of 15 July 2026.

Web sources in the article were accessed on 17 November 2026 unless stated; primary-source checks are dated 24 November 2026, and editions dated after 24 November were read on 27 November 2026.
