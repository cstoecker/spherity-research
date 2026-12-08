---
publication_template_version: 2
layout: research-respec
css: "/assets/spherity-research-respec.css"

title: "Securing Agentic Cyber-Physical Systems"
seo_title: "Securing Agentic Cyber-Physical Systems: Physical AI Security Research"
og_title: "Securing Agentic Cyber-Physical Systems"
og_description: "A Spherity research series on AI-run robots and other agentic cyber-physical systems: one model for every supply chain they rely on, and the Agentic CPS Delivery Method, which turns gate decisions into runtime authority."
subtitle: "What must hold for every artefact an agentic system relies on, and the method that keeps it valid"
description: "Spherity research series on agentic cyber-physical systems: supply-chain thinking for every artefact (Paper H) and the Agentic CPS Delivery Method (Paper G)."

paper_status: "Spherity Research Series · Overview"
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
date: "2026-12-08"
last_modified_at: "2026-12-08"
research_cutoff: "2026-12-08"
research_cutoff_label: "Each paper states its own cut-off; Paper H to 30 November 2026, Paper G to 8 December 2026"
lang: "en"

permalink: /securing-agentic-cyber-physical-systems.html
canonical_url: "https://spherity.github.io/spherity-research/securing-agentic-cyber-physical-systems.html"
latest_version: "https://spherity.github.io/spherity-research/securing-agentic-cyber-physical-systems.html"
associated_media:
  - name: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems — Research Article"
    url: "/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf"
    cover_image: "/assets/secure-supply-chain-thinking/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life, version 1.0, with the abstract."
    license: "https://creativecommons.org/licenses/by/4.0/"
  - name: "Delivery Method, Governance and Crypto Agility for Trustworthy and Secure Agentic Cyber-Physical Systems — Research Article"
    url: "/Spherity-Research-Gate-Decisions-as-Runtime-Authority-Article.pdf"
    cover_image: "/assets/gate-decisions-runtime-authority/v1.0/article-cover.jpg"
    cover_image_alt: "First page of the research article Delivery Method, Governance and Crypto Agility for Trustworthy and Secure Agentic Cyber-Physical Systems: Gate Decisions as Runtime Authority, by Dr. Carsten Stöcker, version 1.0, with the abstract."
    license: "https://creativecommons.org/licenses/by/4.0/"
cover_image: "/assets/secure-supply-chain-thinking/v1.0/executive-brief-cover.jpg"
cover_image_alt: "First page of the executive brief Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems by Dr. Carsten Stöcker, version 1.0."

figure_objects:
- id: series-paper-h-brief-figure-1
  name: 'Securing an agentic system: the idea in one picture'
  content_url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.svg
  raster_url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.png
  alt: 'Diagram in three parts: six groups of supply chains crossing supplier, integrator and your company; one checkpoint that asks three questions before an ordinary action and then acts or refuses, above a band stating that a local emergency stop acts at once, without this checkpoint; a bar of known, unknown and known-risk shares. Described in full below the figure.'
  width: 800
  height: 726
  description: 'Six groups of supply chains (a simplified grouping of the paper''s ten classes, Paper H §8.2: parts and chips, software and updates, AI models and data, words and meanings, permissions and keys, services and people) cross supplier, integrator and your own company. Before an ordinary consequential action, one checkpoint (the paper''s commit point) asks whether the input is genuine and fit for use, who may do this and whether that is still valid, and what it means in the agreed words; it then acts and keeps a receipt, or refuses what cannot be checked (the model also allows it to restrict or to escalate). A Zero Trust policy engine asks mainly the second question. A local emergency stop acts at once, without this checkpoint; a protective command sent over a network passes only its own three checks (see the section "The commit point and safety precedence"). The bar shows, for illustration only, what is known and checked, unknown, or a known risk.'
  caption: 'The idea in one picture. Source: Paper H v1.0, executive brief, Figure 1, doi:10.5281/zenodo.24691030.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [secure supply-chain thinking, agentic cyber-physical systems, commit point, coverage, supply-chain security]
  distributions:
  - {label: SVG, url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.png, encoding_format: image/png}
  - {label: PDF, url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.pdf, encoding_format: application/pdf}
  downloads:
  - {name: 'Securing an agentic system: the idea in one picture — vector PDF', url: /assets/secure-supply-chain-thinking/v1.0/figures/brief-figure-1-idea-in-one-picture.pdf}
- id: series-paper-h-article-figure-4
  name: 'The model at a glance: one artefact record, eight primitives and sixteen invariants'
  content_url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.svg
  raster_url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.png
  alt: 'Diagram: the eight primitives P1 to P8 write one artefact record with eleven fields; sixteen invariants SC-I1 to SC-I16 hold on it, in three groups.'
  width: 700
  height: 471
  description: 'Three columns. Left: the eight primitive operations and what each writes: P1 originate writes the origin without inputs, and the release authority declares class and facets; P2 transform writes lineage from inputs, and its translate form re-releases content in another form or class; P3 aggregate or disaggregate writes containment; P4 assert writes claims on existing artefacts, registered dependants and resolutions of contested classes; P5 authorise or delegate writes authority grants; P6 transfer writes custody, ownership, control, licence and succession; P7 bind or unbind writes binding; P8 set-status writes status and is its only writer. Centre: the artefact record with eleven fields: identity, class (highlighted), facets, origin and lineage, closure, claims and levels, status, algorithm profile, propagation class, terms and relations. Right: the sixteen invariants that hold on the record, in three groups: ten headline invariants SC-I1 to SC-I10 (provenance, bounded closure, weakest input per claim, four claim classes, typed propagation, binding at crossings, counted independence, declared horizons, commit points, end-of-life closure); five refinements SC-I11 to SC-I15 (type and instance, attenuation, reflexivity, non-equivocation, conservation); and class integrity SC-I16, a headline invariant: content fills a slot only in the mode of its released class, and another class needs a P2 translate by a release authority of the target class. Each invariant is marked V (checked by the verifier), C (enforced at the commit point) or A (an audited obligation on a party).'
  caption: 'The model at a glance: one artefact record (§9.1), the eight primitives that write it (§9.4) and the sixteen invariants that hold on it (§10.1), grouped as ten headline invariants, five refinements and class integrity (SC-I16). V, C and A mark where each invariant is enforced: by the verifier, at the commit point, or as an audited obligation on a party. Source: Paper H v1.0, Figure 4, doi:10.5281/zenodo.24691030.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [secure supply-chain thinking, artefact record, primitive operations, invariants]
  distributions:
  - {label: SVG, url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.png, encoding_format: image/png}
  - {label: PDF, url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.pdf, encoding_format: application/pdf}
  downloads:
  - {name: 'The model at a glance: one artefact record, eight primitives and sixteen invariants — vector PDF', url: /assets/secure-supply-chain-thinking/v1.0/figures/article-figure-04-model-at-a-glance.pdf}
- id: series-paper-g-figure-1-1
  name: Gate decisions as runtime authority
  content_url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.svg
  raster_url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.png
  alt: 'Diagram in four numbered layers: standing governance functions issue releases; a project runs ten phases that end in gate decisions; a gate decision becomes authority only through a permit prepared, assessed and issued by three roles; commit points of the running system admit an effect only under a valid, unwithdrawn permit. Described in full below the figure.'
  width: 1000
  height: 1405
  description: 'Four layers. 1: four standing governance functions issue releases that outlive any one system. 2: a project runs ten phases, each ending in a gate decision; one decision, verification, issues evidence only. 3: a gate decision turns evidence into authority only through a permit, prepared, assessed and issued by three distinct roles; the permit binds a configuration digest, names its admission slot and its withdrawers, and says how operations under way react. 4: commit points of the running system admit an effect only under a valid, unwithdrawn permit in fresh status; protective commands are never gated. Withdrawal is possible at any time; receipts and measures return as evidence.'
  caption: 'Gate decisions as runtime authority: a gate decision reaches the running system only as a permit, and the running system admits an effect only under a valid, unwithdrawn permit. Protective commands consume no permit, and safety functions are never gated by one. Source: Paper G v1.0, Figure 1.1.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [gate decisions, runtime authority, permits, commit points, agentic cyber-physical systems]
  distributions:
  - {label: SVG, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.png, encoding_format: image/png}
  - {label: PDF, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.pdf, encoding_format: application/pdf}
  downloads:
  - {name: Gate decisions as runtime authority — vector PDF, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-1-1-gate-decisions-as-runtime-authority.pdf}
- id: series-paper-g-figure-7-1
  name: Post-quantum planning dates by jurisdiction
  content_url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.svg
  raster_url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.png
  alt: Timeline from 2026 to 2036 of post-quantum migration dates, one row per issuer and audience, grouped by jurisdiction, with alerts that announce earlier dates in a column on the right. Described in full below the figure.
  width: 1310
  height: 858
  description: 'Timeline from 2026 to 2036 of the post-quantum migration dates in the crypto playbook, one row per issuer and audience, grouped by jurisdiction; alerts without a published date in a column on the right. EU NIS Cooperation Group roadmap: first steps by the end of 2026, high-risk done by the end of 2030, medium-risk by the end of 2035; ENISA advice on post-quantum families under review, pending. US NIST IR 8547: deprecated 2030, disallowed 2035, earlier dates announced, pending; national security systems: new acquisitions from 1 January 2027; federal high-value systems: key establishment by the end of 2030, signatures by the end of 2031. UK NCSC: highest priority by 2031, discovery and plan 2028, all done 2035. Germany, BSI TR-02102-1: classical algorithms alone end after 2031; BSI guideline: high-risk done by the end of 2030, all done 2035, dates may shorten, pending. France, ANSSI notice: sensitive systems by the end of 2030. Canada, Cyber Centre: high priority 2031, the rest 2035. Israel, INCD: action plan announced, pending. Dates as of 8 December 2026.'
  caption: 'Planning dates by jurisdiction, as of 8 December 2026: the dates for high-risk systems cluster at the end of 2030 and 2031, the rest at 2035, and the alerts of December 2026 say they will move earlier. Filled markers rest on a primary source; hollow markers on a review or secondary source only. Source: Paper G v1.0, Figure 7.1, generated from the crypto playbook data.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [post-quantum cryptography, migration deadlines, planning dates, NIST, BSI, NCSC]
  distributions:
  - {label: SVG, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.png, encoding_format: image/png}
  - {label: PDF, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.pdf, encoding_format: application/pdf}
  downloads:
  - {name: Planning dates by jurisdiction — vector PDF, url: /assets/gate-decisions-runtime-authority/v1.0/figures/figure-7-1-planning-dates.pdf}
- id: series-table-1-series-in-numbers
  name: Table 1. The series in numbers
  content_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.svg
  raster_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.png
  alt: Table comparing Paper H and Paper G by what each gives, its structure, checks, tests and claims, worked example, published record and limits. The full table is reproduced as text below the image.
  width: 1400
  height: 911
  description: Paper H gives one model for every supply chain (1 artefact record, 8 primitive operations, 16 invariants, 10 mode-of-use classes; 12 finite models with 136 properties held and 200 of 200 mutants caught; counterfactual incident verdicts by AI coders, 64 of 96 development and 46 of 60 held-out incidents judged prevented or contained). Paper G gives a delivery and governance method (4 governance functions, 10 phases, 8 workstreams, 11 gate decisions of which 9 issue permits, 20 roles, 44 work products; 473 check sites, 181 of 181 mutation tests; 10 claims, 4 novel combinations and 6 partly anticipated, none above E2). Neither has a prototype or field trial.
  caption: 'Table 1. The series in numbers: what Paper H and Paper G each give, how they are structured, how they were checked and what they do not show. Sources: Paper H v1.0 and Paper G v1.0, as of 8 December 2026.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [agentic cyber-physical systems, secure supply-chain thinking, gate decisions as runtime authority, evidence levels, key figures]
  distributions:
  - {label: SVG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.png, encoding_format: image/png}
  - {label: PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.pdf, encoding_format: application/pdf}
  downloads:
  - {name: Table 1. The series in numbers — vector PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-1-series-in-numbers.pdf}
- id: series-table-2-stop-bound-defaults
  name: Table 2. Stop-bound defaults (Paper G)
  content_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.svg
  raster_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.png
  alt: 'Table of stop-bound defaults in Paper G: with a physical effect, first refusal within 1 second and credentials expire within 5 minutes; without a physical effect, within 60 seconds and 15 minutes; disconnection within the permit''s outage class in both cases.'
  width: 1400
  height: 424
  description: 'Stop-bound defaults per action class in Paper G. With a physical effect: refusal bound, first refusal at every commit point, at most 1 s; credential bound, agent credentials expire, at most 5 min; disconnection bound within the permit''s outage class. Without a physical effect: at most 60 s and at most 15 min; disconnection within the permit''s outage class. Each mandate sets three bounds per action class, no looser than these defaults.'
  caption: 'Table 2. Stop-bound defaults: how fast a stop must take effect, per action class. Each mandate may set tighter bounds, never looser ones. Source: Paper G v1.0, §5.6, Table 5.1.'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [stop and resumption, kill switch, agent containment, runtime authority, agentic cyber-physical systems]
  distributions:
  - {label: SVG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.png, encoding_format: image/png}
  - {label: PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.pdf, encoding_format: application/pdf}
  downloads:
  - {name: Table 2. Stop-bound defaults (Paper G) — vector PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-2-stop-bound-defaults.pdf}
- id: series-table-3-first-year-under-time-pressure
  name: Table 3. The first year of post-quantum migration under time pressure (Paper G)
  content_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.svg
  raster_url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.png
  alt: 'Table of the first year of post-quantum migration under time pressure in three windows: days 0 to 30, days 31 to 90 and days 91 to 365, with the steps for each. The full table is reproduced as text below the image.'
  width: 1400
  height: 561
  description: 'A proposed first year of post-quantum migration under time pressure, in three windows. Days 0–30: name the executive owner and fund crypto coordination, open trigger records for the December alerts, start the inventory of critical systems, list long-lived confidential data, send supplier requests. Days 31–90: impact assessments, a crypto profile with hybrid key establishment and successor roots, a rehearsed root ceremony, isolation plans for devices without a swap path, the first swap drill. Days 91–365: dual-run and cut over hybrid key establishment on the most exposed links, post-quantum signatures on long-lived permits and releases, evidence renewal, downgrade, key-compromise and protective-partition drills, and reporting.'
  caption: 'Table 3. The first year under time pressure: a proposed 30-, 90- and 365-day plan for post-quantum migration. Source: Paper G v1.0, §7.5, Table 7.4 (condensed).'
  credit_text: Dr. Carsten Stöcker / Spherity GmbH
  copyright_notice: © 2026 Dr. Carsten Stöcker
  license: https://creativecommons.org/licenses/by/4.0/
  creator_type: Person
  creator_name: Dr. Carsten Stöcker
  creator_url: https://spherity.github.io/spherity-research/#dr-carsten-stoecker
  copyright_holder: {type: Person, name: Dr. Carsten Stöcker, url: 'https://spherity.github.io/spherity-research/#dr-carsten-stoecker'}
  keywords: [post-quantum migration, crypto agility, post-quantum cryptography, migration plan, agentic cyber-physical systems]
  distributions:
  - {label: SVG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.svg, encoding_format: image/svg+xml}
  - {label: PNG, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.png, encoding_format: image/png}
  - {label: PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.pdf, encoding_format: application/pdf}
  downloads:
  - {name: Table 3. The first year of post-quantum migration under time pressure (Paper G) — vector PDF, url: /assets/securing-agentic-cyber-physical-systems/v1.0/tables/table-3-first-year-under-time-pressure.pdf}

robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
license: "https://creativecommons.org/licenses/by/4.0/"
license_scope: "This research series page and the figures and tables on it"

image: "/assets/preview-securing-agentic-cyber-physical-systems.webp"
image_alt: "Securing Agentic Cyber-Physical Systems research series preview with the cover of the Paper G research article."
image_mime: "image/webp"
image_width: 1200
image_height: 630

keywords:
  - "agentic cyber-physical systems"
  - "secure supply-chain thinking"
  - "gate decisions as runtime authority"
  - "Agentic CPS Delivery Method"
  - "physical AI"
  - "AI agent security"
  - "agentic AI"
  - "crypto agility"
  - "post-quantum migration"
  - "functional safety"
  - "Dr. Carsten Stöcker"

answer_summary: "AI-run robots, fleets, grid assets and other agentic cyber-physical systems rely on many supply chains at once and are delivered through decisions that the running system never checks again. This series asks what must hold for every artefact such a system relies on, and how a delivery and governance method produces those artefacts and keeps them valid over the system's life. Paper H (version 1.0, doi:10.5281/zenodo.24691030) gives one model for every supply chain; Paper G (version 1.0, 8 December 2026) gives the Agentic CPS Delivery Method, which turns gate decisions into runtime authority, with crypto agility designed in. Both are design-level work: specified, checked on small models or as data, and traced through constructed examples, not used on a real project."
key_takeaways:
  - "Paper H: one artefact record, eight primitive operations and sixteen invariants for every supply chain of an agentic CPS; an input takes effect only in the mode of use it was released for, and authority is itself a supply chain."
  - "Paper G, the Agentic CPS Delivery Method: every runtime-relevant gate decision becomes a withdrawable permit that commit points check; one named withdrawer can stop an agent, safety functions never wait for a key, and crypto agility is designed in and operated."
  - "Both papers state their evidence levels and limits: no prototype, field trial or independent replication; AI-assisted reviews are not peer review."
about:
  - "Security of agentic cyber-physical systems"
  - "Physical AI and AI agent security"
  - "Delivery methods, governance and crypto agility"
mentions:
  - "Physical AI"
  - "AI agents"
  - "Post-quantum cryptography"
  - "Functional safety"
  - "Cyber Resilience Act (EU) 2024/2847"
  - "AI Act (EU) 2024/1689"
citations:
  - "https://doi.org/10.5281/zenodo.24691030"
audiences:
  - "Boards and executives responsible for agentic and cyber-physical systems"
  - "CISOs, product security, safety and compliance leads"
  - "Architects, engineers and delivery leads"
  - "Regulators, standards bodies and researchers"
spatial_coverage:
  - "European Union"
  - "Global"

series_label: "Research series"
series_name: "Securing Agentic Cyber-Physical Systems"
series_description: "A research series on securing agentic cyber-physical systems: what must hold for every artefact such a system relies on, and the delivery and governance method that produces those artefacts and keeps them valid over the system's life."
series_url: "/securing-agentic-cyber-physical-systems.html"
series_position: 0
series_items:
  - position: 0
    label: "Series overview"
    title: "Securing Agentic Cyber-Physical Systems"
    url: "/securing-agentic-cyber-physical-systems.html"
  - position: 1
    label: "Paper H"
    title: "Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems"
    url: "/secure-supply-chain-thinking-agentic-cps.html"
  - position: 2
    label: "Paper G"
    title: "Agentic CPS Delivery Method: Gate Decisions as Runtime Authority"
    url: "/gate-decisions-runtime-authority-agentic-cps.html"

search_research:
  reviewed_on: "2026-12-08"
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
    - "agentic cyber-physical systems"
    - "secure supply-chain thinking"
    - "gate decisions as runtime authority"
    - "Agentic CPS Delivery Method"
  discovery_terms:
    - "physical AI"
    - "AI agent security"
    - "agentic AI"
    - "post-quantum cryptography"
  audience_questions:
    - "How do you secure an AI-run robot or other agentic cyber-physical system across its supply chains and its whole life?"
    - "How can decisions taken during delivery still be enforced and withdrawn while the system runs?"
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
  editorial_decisions:
    - "No new Google Trends comparison was run for this page. The recorded comparisons above are reused with their original dates; the series name and the papers' authority terms have not been compared and should be checked in a later review."
    - "Name the series by its subject, Securing Agentic Cyber-Physical Systems, and use physical AI and AI agent security as discovery language, because they carry recorded interest and describe what the papers address; do not imply results for any product or deployed system."

questions_answered:
  - question: "What is the series Securing Agentic Cyber-Physical Systems about?"
    answer: "It studies how to secure systems in which AI agents with delegated authority plan and act on devices, control systems and services across organisations, under safety functions that act without them. Paper H states what must hold for every artefact such a system relies on; Paper G gives the delivery and governance method that produces those artefacts and keeps them valid over the system's life."
  - question: "How do Paper H and Paper G relate?"
    answer: "Paper G builds on Paper H without restating it. Every work product in Paper G's method carries a Paper H class, every runtime-relevant gate decision is an authority artefact that a Paper H commit point checks, and Paper G's standing governance functions release the norms, meaning, cryptography and trust configuration that Paper H's decisions pin."
  - question: "What has been published so far?"
    answer: "Paper H, Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems, version 1.0 of 30 November 2026, with an executive brief and supplements S1–S11 (doi:10.5281/zenodo.24691030), and Paper G, Delivery Method, Governance and Crypto Agility for Trustworthy and Secure Agentic Cyber-Physical Systems: Gate Decisions as Runtime Authority, version 1.0 of 8 December 2026, which presents the Agentic CPS Delivery Method, with supplements S-MF, S-AP and S-CR, the PAT pattern handbook and its data and tools."
  - question: "How strong is the evidence?"
    answer: "Both papers are design-level. Paper H is specified, checked on small finite models and tested against public incidents through counterfactual verdicts by AI coders. Paper G is specified, held as checked data with mutation tests and traced through one constructed example; no claim is above E2. Neither has a prototype, a field trial or an independent replication."

related_publications:
  - title: "Securing Meaning in Trust Infrastructure"
    url: "/securing-meaning-in-trust-infrastructure.html"
    context: "The research programme on the semantic supply chain, in which Paper H also appears; Papers A and B supply the treatment of meaning and the credential classes that both papers here rely on."
  - title: "Risk-Bounded Runtime Assurance for Multi-Agent Systems"
    url: "/risk-bounded-runtime-assurance-multi-agent-systems.html"
    context: "Earlier work on runtime supervision, a kill switch as a containment protocol and controlled restart, which Paper G turns into a delivery method."
  - title: "PACE: Verifiable Safety and Cyber Evidence Graphs for Physical AI"
    url: "/physical-ai-compliance-evidence-pace.html"
    context: "Earlier work on verifiable safety and cyber evidence for physical AI."

toc_items:
  - title: "Read the papers"
    href: "#download-series"
  - title: "The question"
    href: "#the-question"
  - title: "Paper H"
    href: "#paper-h"
  - title: "Paper G"
    href: "#paper-g"
  - title: "How the papers fit together"
    href: "#how-they-fit"
  - title: "Key figures and tables"
    href: "#key-figures"
  - title: "License and citation"
    href: "#license-and-citation"
  - title: "Questions answered"
    href: "#questions-answered"

tags:
  - trusted-ai
  - physical-ai
  - agentic-ai
  - post-quantum-cryptography
  - functional-safety

# The "Read the papers" cards below are this hub's series navigation, so the
# layout omits the duplicate series box at the top (the end-of-page link stays).
hide_series_nav: true
downloads_before_summary: true
---

<section class="paper-download-grid is-papers" id="download-series" aria-labelledby="download-series-title">
  <div class="paper-download-grid-heading">
    <h2 id="download-series-title">Read the papers</h2>
    <p>Start with Paper H, which states what must hold for every artefact; Paper G builds on it and gives the method that delivers and governs those artefacts.</p>
  </div>
  <div class="paper-download">
    <h3><span class="paper-download-kicker">Paper H</span>Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems</h3>
    <p>One model for every supply chain of an agentic cyber-physical system: one record, eight primitives, sixteen invariants and mode-of-use classes. Version 1.0, 30 November 2026, <a href="https://doi.org/10.5281/zenodo.24691030">doi:10.5281/zenodo.24691030</a>.</p>
    <div class="paper-download-actions">
      <a class="paper-download-primary" href="{{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}">Read Paper H <span aria-hidden="true">→</span></a>
      <ol class="paper-download-links is-secondary" role="list">
        <li><a href="{{ '/Spherity-Research-Secure-Supply-Chain-Thinking-Executive-Brief.pdf' | relative_url }}">Brief (PDF, 11 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-Secure-Supply-Chain-Thinking-Article.pdf' | relative_url }}">Article (PDF, 230 pages)</a></li>
      </ol>
    </div>
  </div>
  <div class="paper-download">
    <h3><span class="paper-download-kicker">Paper G</span>Agentic CPS Delivery Method</h3>
    <p>Gate decisions as runtime authority: a delivery method in which gate decisions become withdrawable permits that commit points check, with crypto agility designed in and operated. Version 1.0, 8 December 2026, <a href="https://doi.org/10.5281/zenodo.24979016">doi:10.5281/zenodo.24979016</a>.</p>
    <div class="paper-download-actions">
      <a class="paper-download-primary" href="{{ '/gate-decisions-runtime-authority-agentic-cps.html' | relative_url }}">Read Paper G <span aria-hidden="true">→</span></a>
      <ol class="paper-download-links is-secondary" role="list">
        <li><a href="{{ '/Spherity-Research-Gate-Decisions-as-Runtime-Authority-Management-Summary.pdf' | relative_url }}">Management summary (PDF, 10 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-Gate-Decisions-as-Runtime-Authority-Article.pdf' | relative_url }}">Article (PDF, 170 pages)</a></li>
        <li><a href="{{ '/Spherity-Research-Gate-Decisions-as-Runtime-Authority-PAT-Pattern-Handbook.pdf' | relative_url }}">Pattern handbook (PDF, 246 pages)</a></li>
      </ol>
    </div>
  </div>
</section>
<!-- /downloads -->

<h2 id="the-question">The question</h2>

An agentic cyber-physical system is a system of systems in which AI agents with delegated authority plan and orchestrate actions across devices, control systems, digital services and organisations, under safety functions that act without them. AI-run robots, vehicle fleets, plants and grid assets are examples. Such a system relies on many supply chains at once: parts and chips, firmware and software, models and data, prompts and skills, vocabularies, mandates and keys, services and people. It is also delivered through decisions, from design reviews to the approval to operate, that the running system never checks again.

This series asks two questions. What must hold for every artefact such a system relies on? And how must the method that delivers and governs the system be built, so that its decisions are enforceable at runtime and stay valid over the system's life?

<h2 id="paper-h">Paper H: Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems</h2>

[**Secure Supply-Chain Thinking for Agentic Cyber-Physical Systems: One Model for Every Supply Chain, from Origin to End of Life**]({{ '/secure-supply-chain-thinking-agentic-cps.html' | relative_url }}), version 1.0, 30 November 2026, [doi:10.5281/zenodo.24691030](https://doi.org/10.5281/zenodo.24691030). Controls made for one supply chain do not compose across organisations. The paper proposes one model for all of them: one artefact record, eight primitive operations, sixteen invariants, ten classes by mode of use enforced at the slot, authority as a supply chain on its own plane, and coverage computed on a verifiable evidence graph. Every consequential action passes a commit point, and safety comes first. It is published with an executive brief and supplements S1–S11, and also belongs to the programme [Securing Meaning in Trust Infrastructure]({{ '/securing-meaning-in-trust-infrastructure.html' | relative_url }}).

The model is specified and checked on small finite models; its incident tests are counterfactuals judged by AI coders, and there is no prototype or field trial.

<h2 id="paper-g">Paper G: the Agentic CPS Delivery Method</h2>

[**Delivery Method, Governance and Crypto Agility for Trustworthy and Secure Agentic Cyber-Physical Systems: Gate Decisions as Runtime Authority**]({{ '/gate-decisions-runtime-authority-agentic-cps.html' | relative_url }}), version 1.0, 8 December 2026, [doi:10.5281/zenodo.24979016](https://doi.org/10.5281/zenodo.24979016), presents the **Agentic CPS Delivery Method**. Every runtime-relevant gate decision is issued as a permit: a status-bearing authority artefact, prepared, assessed and issued by three distinct roles, that commit points check and that withdrawers named in advance can withdraw. Standing governance functions keep the permits' premises valid, with crypto agility designed in at design time and operated as a swap protocol. One named withdrawer can stop an agent; resuming it takes a new decision by two other people. Local safety functions never wait for a key, a status service or connectivity. The paper turns the agency calls of 2 to 7 December 2026 to move to post-quantum cryptography faster into method steps, including a governed planning-date register and a 30-, 90- and 365-day plan. It is published with supplements S-MF, S-AP and S-CR, a pattern handbook for agentic cyber-physical systems, and the method data, build and mutation tests.

The evidence is design-level: the method is held as checked data and traced through one constructed example; no claim is above E2, and it has not been used on a real project.

<h2 id="how-they-fit">How the papers fit together</h2>

Paper G builds on Paper H without restating it:

- **Classes.** Every work product in Paper G's method carries a Paper H class.
- **Commit points.** Every runtime-relevant gate decision is an authority artefact that a commit point in Paper H's sense checks before it admits an effect.
- **Premises.** Paper G's standing governance functions release the norms, meaning, cryptography and trust configuration that Paper H's decisions pin, and keep them valid when they change.

Paper H says what must hold; Paper G says who does what, when, so that it holds over the system's life.

<h2 id="key-figures">Key figures and tables</h2>

Four figures from the two papers, and three tables that condense their key numbers, the stop bounds and the first-year plan for post-quantum migration. Each can be downloaded as SVG, PNG or PDF under CC BY 4.0; title, description, creator and licence are embedded in every file. The tables are also given as text.

{% assign research_figure = page.figure_objects[0] %}
{% include research-figure.html figure=research_figure number="1 (Paper H, executive brief)" %}

{% assign research_figure = page.figure_objects[1] %}
{% include research-figure.html figure=research_figure number="2 (Paper H)" %}

{% assign research_figure = page.figure_objects[2] %}
{% include research-figure.html figure=research_figure number="3 (Paper G)" %}

{% assign research_figure = page.figure_objects[3] %}
{% include research-figure.html figure=research_figure number="4 (Paper G)" %}

{% assign research_figure = page.figure_objects[4] %}
{% include research-figure.html figure=research_figure %}

<details class="table-text">
<summary>Table 1 as text</summary>
<table>
<caption>Table 1. The series in numbers</caption>
<thead><tr><th scope="col"></th><th scope="col">Paper H · Secure Supply-Chain Thinking</th><th scope="col">Paper G · Agentic CPS Delivery Method</th></tr></thead>
<tbody><tr><th scope="row">What it gives</th><td>One model for every supply chain an agentic cyber-physical system relies on</td><td>A delivery and governance method whose gate decisions become withdrawable permits that commit points check</td></tr><tr><th scope="row">Structure</th><td>1 artefact record; 8 primitive operations; 16 invariants; 10 classes by mode of use</td><td>4 standing governance functions; 10 phases; 8 workstreams; 11 gate decisions, 9 of them issuing permits; 20 roles; 44 work products</td></tr><tr><th scope="row">Checks</th><td>12 finite models: 136 properties held, 200 of 200 mutants caught</td><td>473 check sites; 181 of 181 mutation tests behaved as expected</td></tr><tr><th scope="row">Tests and claims</th><td>Counterfactual verdicts by AI coders: 64 of 96 development incidents and 46 of 60 held-out incidents judged prevented or contained; class agreement κ 0.92 on 120 artefacts</td><td>10 claims: 4 novel combinations and 6 partly anticipated; 5 at evidence level E1, 5 at E2</td></tr><tr><th scope="row">Worked example</th><td>Grid flexibility: 62 of 153 coverage cells (40.5 %) with adequate evidence, 83 (54.2 %) unknown</td><td>Grid flexibility: 5 organisations, 13 nodes, 17 flows, 10 commit points, 13 scenarios</td></tr><tr><th scope="row">Record</th><td>Article (230 pages), executive brief (11 pages), supplements S1–S11; doi:10.5281/zenodo.24691030</td><td>Article (170 pages), management summary (10 pages), supplements S-MF, S-AP, S-CR, pattern handbook with 438 patterns; doi:10.5281/zenodo.24979016</td></tr><tr><th scope="row">Limits</th><td>No prototype or field trial; incident verdicts are counterfactuals by AI coders, not measurements</td><td>No prototype and no use on a real project; no claim above E2</td></tr></tbody>
</table>
<p>Sources: Paper H v1.0 (S3 checks, S4 incident tests, S5 worked example, S8 taxonomy test) and Paper G v1.0 (§3.2, §9.2, §9.3, §10.7). As of 8 December 2026.</p>
</details>

{% assign research_figure = page.figure_objects[5] %}
{% include research-figure.html figure=research_figure %}

<details class="table-text">
<summary>Table 2 as text</summary>
<table>
<caption>Table 2. Stop-bound defaults (Paper G)</caption>
<thead><tr><th scope="col">Action class</th><th scope="col">Refusal bound: first refusal at every commit point</th><th scope="col">Credential bound: agent credentials expire</th><th scope="col">Disconnection bound</th></tr></thead>
<tbody><tr><th scope="row">With a physical effect</th><td>≤ 1 s</td><td>≤ 5 min</td><td>within the permit&#x27;s outage class</td></tr><tr><th scope="row">Without a physical effect</th><td>≤ 60 s</td><td>≤ 15 min</td><td>within the permit&#x27;s outage class</td></tr></tbody>
</table>
<p>A stop is a withdrawal, enforced outside the agent. Each mandate sets three bounds per action class, no looser than these defaults. Source: Paper G v1.0, §5.6, Table 5.1.</p>
</details>

{% assign research_figure = page.figure_objects[6] %}
{% include research-figure.html figure=research_figure %}

<details class="table-text">
<summary>Table 3 as text</summary>
<table>
<caption>Table 3. The first year of post-quantum migration under time pressure (Paper G)</caption>
<thead><tr><th scope="col">Window</th><th scope="col">Steps</th></tr></thead>
<tbody><tr><th scope="row">Days 0–30</th><td>Name the executive owner and fund crypto coordination; open trigger records for the December alerts; start the inventory of critical systems; list data that must stay confidential beyond the earliest applicable date; send supplier and provider requests</td></tr><tr><th scope="row">Days 31–90</th><td>Complete impact assessments; release a crypto profile with hybrid key establishment, successor roots and the new dates; generate successor roots under a rehearsed ceremony; list devices without a swap path and plan their isolation; run the first swap drill</td></tr><tr><th scope="row">Days 91–365</th><td>Dual-run and cut over hybrid key establishment on the most exposed links; add post-quantum signatures to long-lived permits and releases; renew evidence whose earliest unsafe date moved; run downgrade, key-compromise and protective-partition drills; report the measures</td></tr></tbody>
</table>
<p>A proposal, condensed from Paper G v1.0, §7.5, Table 7.4. The planning dates it responds to are in Paper G Figure 7.1.</p>
</details>
