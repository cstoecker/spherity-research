# Management summary: LaTeX source

Source of *Cryptography can now fail faster than critical infrastructure can replace it*, the management summary of Paper A and Paper B (version 1.0, December 2026).

DOI: https://doi.org/10.5281/zenodo.24979075 (reserved; registered when the summary is published on Zenodo)

| File | Content |
|---|---|
| `main.tex` | The complete document |
| `references.bib` | Key references (33 entries, all cited; BibTeX style `unsrt`, numbered in order of first citation) |

Build with `latexmk -pdf main.tex`. Without latexmk: `pdflatex main`, `bibtex main`, then `pdflatex main` twice. The result is a 13-page A4 PDF.

Check: this folder was rebuilt with latexmk 4.83 and pdfTeX 1.40.25 (TeX Live 2023) on 8 December 2026. The result had 13 pages and no LaTeX warning, and its extracted text (pdftotext) was identical to that of the published file `Cryptography-Can-Now-Fail-Faster-Than-Critical-Infrastructure-Can-Replace-It-Management-Summary-v1.0.pdf`.

The summary was prepared with AI assistance (see its section 10). Licence: CC BY 4.0, except where otherwise noted.
