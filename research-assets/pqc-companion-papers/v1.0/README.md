# Post-quantum cryptography: two companion papers and a management summary (version 1.0)

- **Paper A.** *Cryptanalytic power is concentrating: a crypto-agile trust stack for those outside the first circle of disclosure.* [`Cryptanalytic-Power-Is-Concentrating-v1.0.pdf`](Cryptanalytic-Power-Is-Concentrating-v1.0.pdf) (102 pages). The paper asks what the disclosures of December 2026 mean for those who were not told, and how digital trust infrastructure should be built by parties who cannot know which algorithm fails next. It gives a sourced account of how the capability to weaken deployed cryptography is distributed, and introduces six exposure classes, seven update channels and a time rule. It then treats the response as an architectural problem and derives nine design principles for crypto agility.
- **Paper B.** *A cryptographic emergency plan for critical infrastructure: the German electricity sector as the worked case.* [`A-Cryptographic-Emergency-Plan-for-Critical-Infrastructure-v1.0.pdf`](A-Cryptographic-Emergency-Plan-for-Critical-Infrastructure-v1.0.pdf) (65 pages). The paper asks what an operator of critical infrastructure should do, with the German electricity sector as its case, and compiles an inventory of its cryptography from public specifications. It proposes a cryptographic emergency plan in five phases and compares three structural ways out of the single-curve dependence. The plan is a design; it has not been exercised, and everything the paper says about 256-bit curves is conditional on an unpublished result.
- **Management summary.** *Cryptography can now fail faster than critical infrastructure can replace it.* Summarises both papers for executives of critical infrastructure, energy executives, policy makers and regulators. [`Cryptography-Can-Now-Fail-Faster-Than-Critical-Infrastructure-Can-Replace-It-Management-Summary-v1.0.pdf`](Cryptography-Can-Now-Fail-Faster-Than-Critical-Infrastructure-Can-Replace-It-Management-Summary-v1.0.pdf) (13 pages). In its assessment, hardware in the field cannot change its cryptography in the time between an advisory and a break. It proposes a five-phase emergency plan, six steps an operator can start now, six sector decisions, and business wallets with two key families as the first part of the trust stack to build. The plan, the priorities and the adoption sequence are designs; none has been exercised.

Both papers' title pages carry the line "How to become cryptographically resilient, regardless of what comes next".

Author: Carsten Stöcker, Spherity GmbH. Papers: version 1.0, 8 December 2026. Management summary: version 1.0, December 2026. AI-assisted (see the Declarations in each paper and section 10 of the summary).

Disclosure: "The author's company, Spherity GmbH, develops wallet software for organisations and has a commercial interest wherever these papers or this summary propose wallets, credentials, verifiable evidence, messaging or registries."

Website: [Cryptographic Resilience for Critical Infrastructure](https://spherity.github.io/spherity-research/cryptographic-resilience-critical-infrastructure.html) presents the three documents with selected figures and tables.

## Contents

- The three PDFs and `SHA256SUMS.txt`. To check the files, run `sha256sum -c SHA256SUMS.txt` in this folder.
- `latex/paper-a/`, `latex/paper-b/` and `latex/management-summary/`: the LaTeX sources. Each compiles on its own with `latexmk -pdf main.tex`; see the README in each folder.
- The cost model behind Tables 6, 6b and 7 and Figure 3 of Paper A is in [`research-assets/pqc-cost-model/v1.0/`](../../pqc-cost-model/v1.0/) (MIT License).

## Licence

Except where otherwise noted, the papers and the management summary are licensed under CC BY 4.0. Quotations and third-party material remain the property of their owners.

## Status

These files are outside the published site (`docs/`). Reserved Zenodo DOIs, registered when the documents are published there: Paper A https://doi.org/10.5281/zenodo.24966778, Paper B https://doi.org/10.5281/zenodo.24966780, management summary https://doi.org/10.5281/zenodo.24979075.
