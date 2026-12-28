---
publication_template_version: 2
layout: research-respec
css: "/assets/spherity-research-respec.css"

title: "Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents"
citation_title: "Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents: Polarity, Tripwire-on-Verify and Map-Blind Custody"
seo_title: "Negative Trust: Decoys That Detect Misused Access"
og_title: "Negative Trust: Detecting the Misuse of Valid Authority"
og_description: "Zero Trust asks who may enter. Negative trust notices valid access that is misused: by insiders, by attackers with stolen accounts and by misled AI agents. Research article, management summary and bounded models."
subtitle: "Polarity, Tripwire-on-Verify and Map-Blind Custody"
description: "Negative trust places decoys that no task needs, so their use shows that valid access may be misused by insiders, attackers with stolen accounts or misled AI agents."
abstract: "Zero Trust asks whether a principal may use a resource. It is not designed to see a principal who may, and does so for the wrong reason: an insider, an external attacker with a stolen account, a compromised service, a steered AI agent, or a protective AI that has itself been subverted. This paper gives the misuse of valid authority a sensor.\n\nIt adds a second coordinate to trust, polarity: an artefact is either released so that someone can rely on it, or placed so that no legitimate task ever needs it. Touching, presenting or exporting a negative artefact yields evidence about the principal without inspecting genuine activity. The paper contributes a model in which this negative layer raises no assurance level and changes no released task; tripwire-on-verify, which moves the last step that separates decoys from genuine artefacts to an authenticated online lookup; a breakdown of false alarms based on released tasks, with arming only after a trial phase; and map-blind custody, in which no single role, the platform operator or the protective AI can list all decoys alone. Decoys are woven into production without a filter that would reveal them, because production decides on positive release evidence only. The paper extends the approach to attacking AI agents and to the defender's own AI, and it runs the custody of the decoys under Zero Trust: no function answers whether an artefact is a decoy, receipts about genuine use are written under keys that do not open, and the leaks that remain are stated. An event starts containment, inspection and, against attacking sessions, counter-actions under mandates. All of them stay inside the defender's own domain; counter-exploitation is excluded. The method is published in full, while the map, keys, seeds and thresholds of a deployment stay secret.\n\nThe evidence is design-level. Seven bounded models check the stated rules, and all 183 seeded rule violations are caught. Nothing is measured in a deployment: the paper claims no detection rate, no false-alarm rate and no delay of real attackers. Legal positions are the author's reading, not legal advice."

paper_status: "Spherity Research · Paper N · Management Summary + Research Article + Supplements · Version 1.0"
paper_version: "1.0"
doi: "10.5281/zenodo.25724245"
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
date: "2026-12-30"
last_modified_at: "2026-12-30"
research_cutoff: "2026-12-28"
research_cutoff_label: "External sources and the status of legal instruments checked to this date"
lang: "en"

permalink: /negative-trust-misuse-of-valid-authority.html
canonical_url: "https://spherity.github.io/spherity-research/negative-trust-misuse-of-valid-authority.html"
latest_version: "https://spherity.github.io/spherity-research/negative-trust-misuse-of-valid-authority.html"
pdf_url: "/Spherity-Research-Negative-Trust-Article.pdf"
executive_brief_pdf_url: "/Spherity-Research-Negative-Trust-Management-Summary.pdf"
associated_media:
  - name: "Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents — Management Summary"
    url: "/Spherity-Research-Negative-Trust-Management-Summary.pdf"
    cover_image: "/assets/negative-trust/v1.0/management-summary-cover.jpg"
    cover_image_alt: "First page of the management summary of Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents, by Dr. Carsten Stöcker, version 1.0, with the summary in brief."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents — Research Article"
    url: "/Spherity-Research-Negative-Trust-Article.pdf"
    cover_image: "/assets/negative-trust/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents: Polarity, Tripwire-on-Verify and Map-Blind Custody, by Dr. Carsten Stöcker, version 1.0, with the abstract."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S1 — Claim register"
    url: "/Spherity-Research-Negative-Trust-S1-Claim-Register.pdf"
    cover_image: "/assets/negative-trust/v1.0/s1-claim-register-cover.jpg"
    cover_image_alt: "First page of Supplement S1 to Paper N, the claim register with its table of contents."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Supplement S3 — Prior-art ledger"
    url: "/Spherity-Research-Negative-Trust-S3-Prior-Art-Ledger.pdf"
    cover_image: "/assets/negative-trust/v1.0/s3-prior-art-ledger-cover.jpg"
    cover_image_alt: "First page of Supplement S3 to Paper N, the prior-art ledger with its table of contents."
    license: "https://creativecommons.org/licenses/by/4.0/"
cover_image: "/assets/negative-trust/v1.0/management-summary-cover.jpg"
cover_image_alt: "First page of the management summary of Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents, by Dr. Carsten Stöcker, version 1.0, with the summary in brief."

figure_objects:
  - id: "paper-n-three-layers"
    name: "Three layers: trust infrastructure, Zero Trust and negative trust"
    content_url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.png"
    alt: "Table-like diagram with three columns, trust infrastructure, Zero Trust Architecture and negative trust, and four rows of access. Forged identities stop at layer 1, access that is not allowed stops at layer 2, misused valid access is noticed at a decoy in layer 3, and normal work passes."
    width: 1200
    height: 616
    description: "Three columns name the layers and their questions: trust infrastructure (who is this, is the document genuine), Zero Trust Architecture (is this allowed, here and now) and negative trust (is access used where no task needs it). Four rows follow one kind of access each. A forged identity or false document is refused by layer 1. Genuine but not allowed is refused by layer 2. Genuine and allowed but misused is noticed at the decoy: an AI agent is stopped, and for a person people decide. Genuine and allowed normal work continues and its content is not read. Misuse that never leaves the normal tasks meets no decoy."
    caption: "Three layers that complement each other. The first recognises forgeries, the second refuses what is not allowed, and the third notices when valid access is used where no task needs it. No layer sees everything: misuse that never leaves the normal tasks meets no decoy. Source: Paper N v1.0, management summary, Figure 1."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: &paper_n_figure_rightsholder
      type: "Person"
      name: "Dr. Carsten Stöcker"
      url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    keywords: ["negative trust", "Zero Trust Architecture", "trust infrastructure", "misuse of valid access"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Three layers: trust infrastructure, Zero Trust and negative trust — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-ms-1-three-layers.pdf"
  - id: "paper-n-figure-1"
    name: "Negative trust at a glance"
    content_url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.png"
    alt: "A framed area, the defender's own domain, holds four principal types, a grid of artefacts by trust level and polarity, an event box and three response layers. Outside the frame, counter-exploitation is crossed out and a dashed arrow stands for asking the owner or an authority to act. Described in full below the figure."
    width: 1200
    height: 930
    description: "Four principal types hold valid authority: person, machine, AI agent and protective AI. Artefacts have a positive trust level and a polarity; no negative artefact carries the highest level, qualified. Touching, presenting or exporting a negative artefact produces an event, which is evidence about the principal; genuine use is not inspected. The response has three layers: static negative trust, adaptive negative trust and truthful friction. The protective AI only proposes and is itself under negative trust. The method is public; the map, keys, seeds, thresholds and leases are secret and held by separated roles."
    caption: "Negative trust at a glance: artefacts carry a positive trust level and a polarity, and touching, presenting or exporting a negative artefact yields evidence about the principal without inspecting genuine use. Nothing acts outside the defender's own domain; the method is public, the map is secret. Source: Paper N v1.0, Figure 1."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["negative trust", "polarity", "decoys", "AI agents", "protective AI"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Negative trust at a glance — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-01-conceptual-overview.pdf"
  - id: "paper-n-figure-3"
    name: "The verification paradox and tripwire-on-verify"
    content_url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.png"
    alt: "Left: an observer above three columns, a genuine artefact that verifies offline, a decoy with complete evidence marked excluded, and a decoy with incomplete evidence marked separated. Right: four handles, genuine, decoy, revoked and unknown, enter one lookup; genuine resolves to authority, the other three get one shared answer, and a receipt is written."
    width: 1200
    height: 596
    description: "Panel a: where genuine artefacts verify completely offline, a decoy either carries the complete evidence and would then be accepted with working capability, which the rules exclude, or it lacks part of the evidence and an informed observer can separate it. Panel b: authority is resolved only by an authenticated online lookup. Decoy, revoked and unknown receive one answer, identical in form, size and timing. Every lookup writes a receipt that names the presenter; only the receipt of a decoy can be opened."
    caption: "The verification paradox and its resolution: a decoy that anyone can check completely offline gives itself away, so the last step moves to an authenticated online lookup that is itself the tripwire. Decoy, revoked and unknown receive one answer. Dashed outlines mark polarity for the reader; no observer sees them. Source: Paper N v1.0, Figure 3."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["tripwire-on-verify", "honeytokens", "online verification", "verifiable credentials"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "The verification paradox and tripwire-on-verify — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-03-tripwire-on-verify.pdf"
  - id: "paper-n-figure-5"
    name: "Event grades and the response by type of principal"
    content_url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.png"
    alt: "A strip of six event grades, three weak and three strong, above a matrix with five rows, person, machine, registered scanner, AI agent and protective AI. Stop signs mark the machine, agent and protective-AI cells; a person icon marks the cell in which one or two designated humans decide."
    width: 1200
    height: 852
    description: "Weak events (G1 to G3) have legitimate sources and are counted under pseudonyms. Strong events (G4 to G6) have none, except for decoys in a cover state. An AI agent is aborted at once on a weak event or a read into its context; a machine's request is aborted and its credential suspended for a limited time. For a person, a strong event opens a case with no automatic suspension, and one or two designated humans decide. Nothing is revoked without inspection."
    caption: "Event grades and the response by type of principal: software is stopped automatically and for a limited time, while for a person a strong event opens a case in which one or two designated humans decide. Nothing is revoked without inspection. Source: Paper N v1.0, Figure 5."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["incident response", "human oversight", "AI agent containment", "insider threat"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Event grades and the response by type of principal — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-05-principal-typed-response.pdf"
  - id: "paper-n-figure-6"
    name: "Map-blind custody"
    content_url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.png"
    alt: "Three role boxes with keys, custodian, security operations and data protection, share a key above a frame of attested execution that holds the evaluator and a keyed register. A commit point sends receipts of one size to the evaluator. The protective AI receives verified events and only sends proposals. Four cells state what each party can learn alone."
    width: 1200
    height: 828
    description: "The polarity key is shared among separated custody roles, and no share leaves their key modules. In attested execution the receipts of tripwires are opened with the help of a keyed, committed register. The protective AI holds no share, sees verified event credentials and only proposes; a separate shaping service executes under mandates. Alone, no party learns the map, assuming that attested execution holds. A coalition of enough share holders can determine polarities."
    caption: "Map-blind custody: no single role, neither the platform operator nor the protective AI, can list all decoys alone, assuming that attested execution holds. A coalition of enough share holders can. Source: Paper N v1.0, Figure 6."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["map-blind custody", "threshold cryptography", "separation of duties", "key custody", "attested execution"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Map-blind custody — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-06-map-blind-custody.pdf"
  - id: "paper-n-figure-12"
    name: "Decoys woven into production"
    content_url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.png"
    alt: "Above, tiles enter a job with a filter and two of them are left out, so whoever reads the filter holds the map of the decoys. Below, genuine artefacts and decoys pass the same steps into a set of released artefacts and a cover state of unreleased ones; a production gate commits only what is released, and one arrow leads to custody."
    width: 1200
    height: 780
    description: "Panel a: a filter against decoys is itself a map of the decoys, because a list, a setting or a gap shows what was left out. Panel b: genuine and negative artefacts share every step, and decoys sit among genuine artefacts that were never released. The production gate asks only whether an artefact and its inputs are released, so a genuine draft and a decoy are refused alike. Every attempt leaves one message of fixed size for custody, the only place that can tell whether it concerns a decoy."
    caption: "Decoys woven into production: no filter sorts out decoys, because such a filter would be a list of them. The gate accepts only what is released, so a genuine draft and a decoy are refused alike. Source: Paper N v1.0, Figure 12."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["decoys in production", "release evidence", "polarity-blind gate", "clean release"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Decoys woven into production — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-12-woven-decoys.pdf"
  - id: "paper-n-figure-13"
    name: "Separation under Zero Trust"
    content_url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.svg"
    raster_url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.png"
    alt: "Panel a: a lookup answers a person, agent or machine and writes a receipt to a log and on to key modules; the receipt key of a decoy opens, the receipt key of any other item is empty. Panel b: four rules, no polarity query, envelope traces only, counted key use and checked receipt keys. Panel c: four examples of what still shows."
    width: 1200
    height: 900
    description: "The lookup answers from the record of valid authority alone and writes one receipt of fixed size. Key modules process every entry of the log once. The receipt of a tripwire opens and becomes an event; every other receipt key is empty, so nobody can read the receipt under the conditions the paper lists. Four rules follow: no function answers whether an artefact is a decoy, traces show the envelope of a request and never the result, key use is counted, and in the second version a party without keys checks the receipt keys. Use, a response, a missing response, and authorship and context still show something."
    caption: "Separation under Zero Trust: nobody can ask the system which items are decoys, receipts about genuine use are written so that they do not open (conditions in Section 15.6), and the paper states what still shows. The cryptographic construction is a sketch without a security proof. Source: Paper N v1.0, Figure 13."
    credit_text: "Dr. Carsten Stöcker / Spherity GmbH"
    copyright_notice: "© 2026 Dr. Carsten Stöcker"
    license: "https://creativecommons.org/licenses/by/4.0/"
    creator_type: "Person"
    creator_name: "Dr. Carsten Stöcker"
    creator_url: "https://spherity.github.io/spherity-research/#dr-carsten-stoecker"
    copyright_holder: *paper_n_figure_rightsholder
    keywords: ["Zero Trust", "encrypted receipts", "cryptographic separation", "custody"]
    distributions:
      - label: "SVG"
        url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.svg"
        encoding_format: "image/svg+xml"
      - label: "PNG"
        url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.png"
        encoding_format: "image/png"
      - label: "PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.pdf"
        encoding_format: "application/pdf"
    downloads:
      - name: "Separation under Zero Trust — vector PDF"
        url: "/assets/negative-trust/v1.0/figures/figure-13-separation-under-zero-trust.pdf"

robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
license: "https://creativecommons.org/licenses/by/4.0/"
license_scope: "This research page, the management summary, the research article, supplements S1 and S3 and the figures (but not the code of the bounded models in the ZIP archive, which is under Apache-2.0)"

image: "/assets/preview-negative-trust-misuse-of-valid-authority.webp"
image_alt: "Negative Trust: Detecting the Misuse of Valid Authority research preview with the research article cover."
image_mime: "image/webp"
image_width: 1200
image_height: 630

keywords:
  - "negative trust"
  - "misuse of valid authority"
  - "Zero Trust"
  - "insider threat"
  - "AI agent security"
  - "deception technology"
  - "honeytokens"
  - "honeypots"
  - "decoys"
  - "tripwires"
  - "tripwire-on-verify"
  - "map-blind custody"
  - "digital identity"
  - "verifiable credentials"
  - "key custody"
  - "separation of duties"
  - "bounded model checking"
  - "employee data protection"
  - "Dr. Carsten Stöcker"

answer_summary: "Access control and Zero Trust decide whether someone may use a resource. They say little when the answer is yes but the reason is wrong: an insider, an attacker with a stolen account, or a misled AI agent. Negative trust places items that no legitimate task ever needs, so that their use is evidence of misuse, while genuine work stays unread. The paper sets out where such decoys may sit, who may know them, how they stay hidden and what follows when one is used. The evidence is design-level: seven bounded models check the stated rules; nothing is measured in a deployment."
key_takeaways:
  - "Valid authority is the attack path that access control does not see. Negative trust adds items that no released task needs; using one is evidence that valid access may be misused, not proof of guilt."
  - "The more completely genuine credentials can be checked offline, the easier decoys are to recognise. The last check therefore moves to an online lookup that is itself the tripwire."
  - "Watch the decoys, not the staff: AI agents and machines are stopped automatically and for a limited time, people decide about people, and every measure stays inside the defender’s own domain."
  - "The method is public; the map, keys, seeds and thresholds stay secret. No single role, not even the platform operator or the protective AI, can list all decoys alone, assuming that attested execution holds."
  - "The evidence is design-level: seven bounded models hold and all 183 seeded rule violations are caught. The paper claims no detection rate, no false-alarm rate and no delay of real attackers."
about:
  - "Detection of misused valid access by people, machines and AI agents"
  - "Deception technology, honeytokens and Zero Trust Architecture"
  - "Cryptographic custody and separation of duties for decoys"
mentions:
  - "Zero Trust Architecture"
  - "Honeytokens"
  - "Verifiable credentials"
  - "GDPR (EU) 2016/679"
  - "AI Act (EU) 2024/1689"
  - "NIS2 Directive (EU) 2022/2555"
  - "German Works Constitution Act (BetrVG)"
  - "Bounded model checking"
citations:
  - "https://doi.org/10.5281/zenodo.24979016"
  - "https://doi.org/10.5281/zenodo.24691030"
  - "https://doi.org/10.5281/zenodo.24691034"
  - "https://doi.org/10.5281/zenodo.24293613"
  - "https://doi.org/10.1145/2508859.2516671"
  - "https://arxiv.org/abs/2609.26555"
audiences:
  - "Boards and executives responsible for security and AI"
  - "CISOs, security operations and identity architects"
  - "Data protection officers, HR and employee representatives"
  - "Researchers in deception technology, AI agent security and applied cryptography"
spatial_coverage:
  - "European Union"
  - "Germany"
  - "Global"

search_research:
  status: "partly-reviewed-google-trends-inaccessible"
  reviewed_on: "2026-12-28"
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
    - "negative trust"
    - "misuse of valid authority"
    - "tripwire-on-verify"
    - "map-blind custody"
  discovery_terms:
    - "honeypot"
    - "honeytokens"
    - "deception technology"
    - "insider threat"
    - "zero trust"
    - "AI agent security"
  audience_questions:
    - "How can an organisation notice an insider or a stolen account when every access is allowed?"
    - "How do you detect that an AI agent has been misled while it uses its own access rights?"
    - "How do honeytokens fit into a Zero Trust architecture without monitoring employees?"
  evidence:
    - comparison: "honeypot; deception technology; insider threat; zero trust; AI agent security"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 12 months"
      search_type: "Web Search"
      result: "Google Trends Explore returned HTTP 429 (too many requests) to one attempt in a full browser on 28 December 2026. No relative-interest, volume or related-query finding is claimed for these terms."
    - comparison: "Physical AI, humanoid robots, functional safety, Cyber Resilience Act and Digital Product Passport"
      input_type: "Search terms"
      geography: "Worldwide"
      time_range: "Past 5 years"
      search_type: "Web Search"
      result: "Recorded in the PACE review of 9 September 2026 and reused here, not re-queried: Physical AI had the strongest and fastest-rising relative interest, particularly from mid-2025 into 2026; the specialist regulatory and evidence terms remained lower-volume. It is context for AI-related terms only; no decoy or insider-threat term was compared."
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
  editorial_decisions:
    - "Keep the paper's own term, negative trust, in the title, because it names the contribution; explain it at once with the familiar words decoy, honeypot and honeytoken."
    - "Use zero trust and AI agent security as discovery language, because both carried recorded interest in the earlier review and the paper addresses both. Do not present the paper as a product, a deployed system or a detection result."
    - "The comparison of the deception and insider-threat terms remains outstanding, because Trends was not accessible. It should be repeated in a later review; no term was promoted on the basis of assumed demand."

questions_answered:
  - question: "What is negative trust?"
    answer: "Negative trust means placing items that no legitimate task ever needs, so that any use of them is evidence that valid access may be misused. Positive trust marks what someone can rely on; negative trust marks what nobody should ever need. The word describes the item, not the staff. Using such an item raises a question; it does not prove guilt."
  - question: "How does negative trust differ from honeypots and honeytokens?"
    answer: "Honeypots and honeytokens are known tools, and the paper cites them as prior art. It adds the rules that make them a planned part of a trust architecture: where decoys may sit relative to released tasks, who may know them, how they stay hidden from informed attackers, what may happen when one is used, and that the whole layer never makes anything more trusted."
  - question: "How does negative trust complement Zero Trust?"
    answer: "Zero Trust asks whether a principal may use a resource. It is not designed to see someone who may, and does so for the wrong reason. Negative trust adds a sensor for that case. It never grants access; in the model, adding or removing the whole layer raises no assurance level and changes no released task."
  - question: "What happens when a decoy is used?"
    answer: "The use is recorded and graded. AI agents and machines are stopped automatically for a limited time; for a person, a case is opened and one or two designated people decide. The organisation then examines the reach, may divert or slow an attacking program inside its own systems, blocks stolen access and can report the case to the police. Access is withdrawn for good only after an inspection."
  - question: "Does negative trust monitor employees?"
    answer: "It is designed not to inspect genuine work. Contact with decoys is monitored, not what everyone does, and records about genuine use are meant to be written so that nobody can read them. In Germany the rules need to be agreed with the works council before anything is armed. The legal section is the author’s reading and not legal advice."
  - question: "Can an attacker who knows the method avoid the decoys?"
    answer: "The method is public; only the map, keys, seeds and thresholds stay secret. Knowing the method does not tell an attacker which items are decoys, but some knowledge still leaks: whoever uses an item and is not stopped has learned that it was genuine. Someone who never leaves their normal tasks meets no decoy, and a coalition of enough key holders could determine the map."
  - question: "What does the evidence show, and what does it not show?"
    answer: "Seven bounded models try every sequence of steps up to a fixed length: the stated rules hold, and all 183 deliberately broken variants are caught. Nothing is measured in a deployment. The paper claims no detection rate, no false-alarm rate and no delay of real attackers, and its receipt cryptography is a sketch without a security proof."
  - question: "Does the method strike back at attackers?"
    answer: "No. Every measure stays inside the defender’s own domain. An organisation may distract, divert and slow down an attacker in its own systems. Outside them, it asks others to act or hands evidence to the police and the authorities."

related_publications:
  - title: "Delivery Method, Governance and Crypto Agility for Agentic Cyber-Physical Systems"
    url: "/gate-decisions-runtime-authority-agentic-cps.html"
    context: "Paper G supplies the gates, permits, withdrawal and stop rules in which the lifecycle of the decoys is embedded."
  - title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
    url: "/secure-supply-chain-thinking-agentic-cps.html"
    context: "Paper H states what must hold for every artefact a system relies on. This paper adds the artefacts that nobody should rely on."
  - title: "High-Assurance W3C Verifiable Credentials"
    url: "/high-assurance-w3c-vc-baseline.html"
    context: "Paper B supplies the levels of positive trust and the authority credentials whose misuse this paper makes visible."
  - title: "Revocation and Containment in AI Agent Networks"
    url: "/ai-agent-revocation-containment-multi-agent-systems.html"
    context: "Earlier work on revocation, leases and bounded containment, on which the response to an event builds."

toc_items:
  - title: "Downloads"
    href: "#downloads"
  - title: "Abstract"
    href: "#abstract"
  - title: "What negative trust is"
    href: "#definition"
  - title: "Examples"
    href: "#examples"
  - title: "What AI changes"
    href: "#ai-changes"
  - title: "Three layers of trust"
    href: "#three-layers"
  - title: "How it works"
    href: "#how-it-works"
  - title: "When a decoy is used"
    href: "#response"
  - title: "Decoys inside production"
    href: "#woven"
  - title: "What the evidence shows"
    href: "#evidence"
  - title: "Limits"
    href: "#limits"
  - title: "Figures"
    href: "#figures"
  - title: "Supplements and models"
    href: "#supplements"
  - title: "Related work"
    href: "#related-work"
  - title: "Selected references"
    href: "#references"
  - title: "License and citation"
    href: "#license-and-citation"
  - title: "Questions answered"
    href: "#questions-answered"

tags:
  - trusted-ai
  - agentic-ai
  - zero-trust
  - cyber-defence
  - digital-identity

downloads_before_summary: true
---

<section class="paper-download-grid is-tiered" id="downloads" aria-labelledby="downloads-title">
  <div class="paper-download">
    <h2 id="downloads-title">Read the management summary</h2>
    <a class="paper-download-primary" href="{{ page.executive_brief_pdf_url | relative_url }}">Download the management summary <span class="paper-download-meta">PDF, 8 pages</span></a>
    <p><strong>For readers without a security background.</strong> What negative trust is, with examples, why it matters now, how it complements Zero Trust, what happens when a decoy is used, and what to do first.</p>
  </div>
  <div class="paper-download">
    <h2>Read the research article</h2>
    <a class="paper-download-primary" href="{{ page.pdf_url | relative_url }}">Download the research article <span class="paper-download-meta">PDF, 103 pages</span></a>
    <p><strong>Version 1.0, 30 December 2026.</strong> One work with the management summary, the claim register, the prior-art ledger and a ZIP archive with the seven bounded models and all figures.</p>
    <ol class="paper-download-links is-secondary" role="list">
      {% if page.doi %}<li><a href="https://doi.org/{{ page.doi }}">Zenodo record: doi:{{ page.doi }}</a></li>{% endif %}
      <li><a href="#supplements">Supplements and models <span aria-hidden="true">↓</span></a></li>
    </ol>
  </div>
</section>
<!-- /downloads -->

<figure class="paper-figure centered-figure">
  <a href="{{ page.executive_brief_pdf_url | relative_url }}"><img src="{{ page.cover_image | relative_url }}" alt="{{ page.cover_image_alt }}" width="1241" height="1754" loading="lazy" decoding="async"></a>
  <figcaption><strong>Management summary.</strong> The edition for readers without a security background. Cite the paper, not the summary, for any claim. Published under CC BY 4.0.</figcaption>
</figure>

<section class="abstract-box" markdown="1">
<h2 id="abstract">Abstract</h2>

{{ page.abstract }}

<p class="keywords"><strong>Keywords:</strong> negative trust; zero trust; insider threat; AI agents; AI agent security; deception technology; honeytokens; decoys; tripwires; digital identity; verifiable credentials; access control; key custody; separation of duties; privacy-enhancing technologies; bounded model checking; employee data protection</p>
</section>

<h2 id="definition">What negative trust is</h2>

**Negative trust means placing items that no legitimate task ever needs, so that any use of them is evidence that valid access may be misused.**

An everyday picture: a company keeps its keys on a board. One key looks like all the others, but no job requires it. Everyone at the board is allowed to be there, so no lock would stop them. Yet whoever takes that key and tries it has given a reason to ask why.

Ordinary, positive trust marks what you can rely on: a genuine certificate, an approved document, a signed instruction. Negative trust marks what nobody should ever need. The word describes the item and not the staff, and using such an item raises a question; it does not prove guilt.

Decoys of this kind are known as honeypots or honeytokens, and the paper cites them as prior art. It makes them a planned part of the trust architecture: where they may be placed, who may know them, how they stay hidden, and what may happen when one is used.

<h2 id="examples">Examples</h2>

All examples are invented.

| Where | What is placed | What its use can reveal |
|---|---|---|
| Office IT | A login in a configuration file that no system uses | Someone, such as a hacker with a stolen account, has searched the files and tried what they found |
| Access from outside | An invented login that is stored only inside the company | Data has already leaked, or someone has been inside before |
| Energy company | An invented delivery schedule among real drafts that were never used | Someone, such as a nation-state actor hidden in the network for months, tries to send out a schedule that nobody approved |
| Factory | An invented work instruction, not related to safety, among real drafts | Someone, such as a criminal group or a dishonest employee, uses documents that are not part of any task |
| Many systems at once | Invented logins and records in several places | An AI burst attack tries whatever it finds within minutes; the first decoy it uses can give it away |
| AI assistant | A document in a place where the assistant's task never leads | The assistant has left its task, perhaps because a manipulated text told it to |
| Security AI | An invented alarm with a known right answer | The security AI is faulty or has been steered |

<h2 id="ai-changes">What AI changes</h2>

- **Software now acts with real authority.** AI agents read widely, act fast and work with access rights that people have given them.
- **An agent can be talked into things.** Text hidden in a document or a message can steer it. The agent then misuses rights that it genuinely holds, and nothing looks wrong at the door.
- **Attackers use AI too, and it learns.** In one study, attacking AI agents that were taught what to look for recognised 97 % of the decoy systems, up from 19 % [6]. Decoys that stand apart from normal operations will not stay hidden, so they have to be woven into everyday production.
- **The guard can be turned.** If the AI that watches everyone else is steered, it can stop legitimate work or point at an innocent party. The paper therefore treats it as an untrusted principal: it only proposes, and it is itself tested with decoys.
- **Agents suit the method better than people do.** The permitted tasks of an agent can be written down exactly, so a step outside them has few innocent causes, and stopping software is no punishment.

<h2 id="three-layers">Three layers of trust</h2>

Negative trust adds a third layer to two established ones.

{% assign research_figure = page.figure_objects[0] %}
{% include research-figure.html figure=research_figure %}

| Layer | What it is | What it leaves open |
|---|---|---|
| Trust infrastructure | Digital identities, electronic signatures and digital credentials that anyone can check. They show who someone is and that a document is genuine | What the genuine holder does with it |
| Zero Trust Architecture | No access without a check, even inside the company network | Someone who is let in rightly and misuses it |
| Negative trust | Items that no task needs. Their use shows that valid access may be misused | Someone who never leaves their normal tasks |

The layers need each other. Without digital identity, an alarm does not say who or what caused it. Without clearly defined tasks, nobody can say what lies outside them. Negative trust only tightens: it never grants access and never makes anything more trusted, and if it is removed, all other checks stay as they were.

<h2 id="how-it-works">How it works</h2>

The subtitle names three main ideas:

- **Polarity.** Every item is either there to be relied on or there to be left alone. Polarity is a second coordinate beside the level of positive trust, and only a protected register knows it.
- **Tripwire-on-verify.** The alarm sits in the question "is this valid?". If genuine items could be checked completely without an online query, an informed attacker could recognise any harmless decoy. The last check is therefore an authenticated online lookup. Decoys, withdrawn items and unknown items all get the same answer.
- **Map-blind custody.** No single role can list all decoys alone. This includes the platform operator and the security AI, and it assumes that attested execution holds.

The method follows the Kerckhoffs rule: it is published in full, while the map, keys, seeds and thresholds of a deployment stay secret. Before a decoy is armed, contacts with it are counted in a silent trial, and it is switched on only if innocent contacts are rare enough.

<h2 id="response">What happens when a decoy is used</h2>

The decoys are watched all the time; the staff are not. The sequence is agreed before the first decoy is switched on.

| Step | What the organisation does | Who starts it |
|---|---|---|
| 1. Notice | Records which access was used, when, and on which decoy | Automatic |
| 2. Stop | Suspends the access that was used, for a limited time | Automatic for AI agents and services; for a person, designated people |
| 3. Examine | Finds out where the access came from and which other access has the same origin. For a person, any further look needs its own legal basis | The security team, within an open case |
| 4. Divert and slow down | Leads an attacking program into an isolated copy with invented data and answers it more slowly | A separate service, within limits set in advance; the security AI may only propose |
| 5. Block | Blocks the attacker at the edge of its own network and asks providers to act | Two people sign |
| 6. Report | Can report the case, with the evidence, to the police or another law enforcement authority; informs the cybersecurity authority where the law requires it | Two people sign |
| 7. Decide | Withdraws access for good only after an inspection; otherwise the restriction ends by itself | People |

Step 2 does not wait for the later steps, and legal reporting deadlines run independently of them. Every measure stays inside the defender's own domain; the paper excludes striking back at an attacker's systems.

<h2 id="woven">Decoys inside production</h2>

An attacker who can see that decoys are kept apart from real work has already found them. The paper therefore weaves them into the production process and separates them by cryptography and governance, not by a visible seam.

- **No filter for decoys.** A list that keeps decoys out of production would be a map of the decoys. Production accepts only what has been released, so a genuine draft and a decoy are refused alike.
- **No question about decoys.** Custody itself runs under Zero Trust: no function answers whether an item is a decoy, and every use of the secret keys is counted.
- **Receipts that do not open.** Every lookup writes one receipt of the same size. Only the receipt of a decoy can be opened; receipts about genuine use are written under keys that open for nobody, under the conditions the paper states. This construction is a sketch without a security proof.
- **What still shows is stated.** Use, a response and a missing response tell an attacker something, and no mechanism in the paper removes that.

<h2 id="evidence">What the evidence shows, and what it does not</h2>

The evidence is design-level. The paper states 28 claims with their closest prior art: two are labelled novel, eleven novel combinations and two novel applications, as far as searched; thirteen are disclosed as prior art.

| Evidence | Shows | Does not show |
|---|---|---|
| Seven bounded models (S2) | All stated rules hold for every sequence of steps up to a fixed length, and all 183 deliberately broken variants are caught | Behaviour beyond the bound, or in a real system; the models treat key shares as counters and do not check the cryptography |
| Argued lemma | Why complete offline verification makes any harmless decoy recognisable to an informed observer | A formal proof |
| Constructed examples | How the rules work together in invented cases | Anything observed |
| Published studies by others | That attacking AI agents can be distracted, and that informed ones learn to recognise decoys | That this method detects or delays real attackers |

The reviews of the draft were run by AI agents under the author's direction. They are neither a peer review nor a legal review.

<h2 id="limits">Limits</h2>

- **No measurement.** The paper claims no detection rate, no false-alarm rate and no delay of real attackers. An evaluation design is included.
- **Detection, not prevention.** Someone who never leaves their normal tasks meets no decoy, and people who know the business well may recognise an invented record.
- **Leaks remain.** Whoever uses an item and is not stopped has learned that it was genuine.
- **Assumptions.** The separation of roles depends on attested execution working as promised. A coalition of enough key holders can determine the map.
- **Law.** The legal section is the author's reading of German and EU law and not legal advice. A professional legal review is an outlook activity; whether a person who asks under Article 15 GDPR must be told about minor events is stated as a pending task for future work.

<h2 id="figures">Figures</h2>

Six of the thirteen figures of the research article, with shortened captions; the full legends are in the article. Each figure can be downloaded as SVG, PNG or vector PDF. The figures are licensed under CC BY 4.0: credit Dr. Carsten Stöcker, link to this page{% if page.doi %} or to doi:{{ page.doi }}{% endif %}, and indicate any changes.

{% assign research_figure = page.figure_objects[1] %}
{% include research-figure.html figure=research_figure number="1" %}

{% assign research_figure = page.figure_objects[2] %}
{% include research-figure.html figure=research_figure number="3" %}

{% assign research_figure = page.figure_objects[3] %}
{% include research-figure.html figure=research_figure number="5" %}

{% assign research_figure = page.figure_objects[4] %}
{% include research-figure.html figure=research_figure number="6" %}

{% assign research_figure = page.figure_objects[5] %}
{% include research-figure.html figure=research_figure number="12" %}

{% assign research_figure = page.figure_objects[6] %}
{% include research-figure.html figure=research_figure number="13" %}

<h2 id="supplements">Supplements and models</h2>

| Supplement | Content | Download |
|---|---|---|
| S1 | Claim register: 28 claims with novelty label, evidence level, closest prior art, difference and boundary | [PDF, 12 pp.]({{ '/Spherity-Research-Negative-Trust-S1-Claim-Register.pdf' | relative_url }}) |
| S2 | Seven bounded models with their recorded results (Node.js, no dependencies; code under Apache-2.0), in one archive with all thirteen figures as SVG, PNG and PDF | [ZIP archive]({{ '/downloads/Spherity-Research-Negative-Trust-Models-and-Figures.zip' | relative_url }}) |
| S3 | Prior-art ledger: the searches, what they found and how far each source was read | [PDF, 6 pp.]({{ '/Spherity-Research-Negative-Trust-S3-Prior-Art-Ledger.pdf' | relative_url }}) |

<h2 id="related-work">Related work</h2>

The paper builds on three earlier papers without restating them. [Paper G]({{ '/gate-decisions-runtime-authority-agentic-cps.html' | relative_url }}) supplies the gates, permits and stop rules in which the lifecycle of the decoys is embedded. [Paper H]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}) states what must hold for every artefact that an agentic cyber-physical system relies on. [Paper B]({{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}) supplies the levels of positive trust. Where those papers ask what can be relied on, this one adds what nobody should ever need.

<h2 id="references">Selected references</h2>

1. C. Stöcker, *Negative Trust: Detecting the Misuse of Valid Authority by People, Machines and AI Agents. Polarity, Tripwire-on-Verify and Map-Blind Custody*, version 1.0, Spherity Research, 30 December 2026.{% if page.doi %} [doi:{{ page.doi }}](https://doi.org/{{ page.doi }}).{% endif %}
2. C. Stöcker, [*Delivery Method, Governance and Crypto Agility for Trustworthy and Secure Agentic Cyber-Physical Systems: Gate Decisions as Runtime Authority*]({{ '/gate-decisions-runtime-authority-agentic-cps.html' | relative_url }}), version 1.0, Spherity Research, 8 December 2026. [doi:10.5281/zenodo.24979016](https://doi.org/10.5281/zenodo.24979016).
3. C. Stöcker, [*Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life*]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}), version 1.0, Spherity Research, 30 November 2026. [doi:10.5281/zenodo.24691030](https://doi.org/10.5281/zenodo.24691030).
4. C. Stöcker, [*High-Assurance W3C Verifiable Credentials: An Independent Baseline Analysis of Meaning, Qualified Attestations and Evidence Graphs*]({{ '/high-assurance-w3c-vc-baseline.html' | relative_url }}), version 1.0, Spherity Research, 30 November 2026. [doi:10.5281/zenodo.24691034](https://doi.org/10.5281/zenodo.24691034).
5. A. Juels and R. L. Rivest, *Honeywords: Making Password-Cracking Detectable*, ACM CCS 2013, pp. 145–160. [doi:10.1145/2508859.2516671](https://doi.org/10.1145/2508859.2516671).
6. A. Cordeiro, A. M. Mongardini and E. Vasilomanolakis, *Rouxii: Exploiting Honeypots with Deception-Aware AI Pentesters*, 2026. [arXiv:2609.26555](https://arxiv.org/abs/2609.26555).

The full reference list, with 136 entries, is in the article.
