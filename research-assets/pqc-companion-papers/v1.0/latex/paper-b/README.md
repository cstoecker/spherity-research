# A cryptographic emergency plan for critical infrastructure: the German electricity sector as the worked case

Carsten Stöcker, Spherity GmbH. Version 1.0, 8 December 2026. AI-assisted (see the Declarations in the paper).

DOI: https://doi.org/10.5281/zenodo.24966780

## Licence

The paper is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0),
https://creativecommons.org/licenses/by/4.0/. © 2026 Carsten Stöcker, Spherity GmbH. Quotations and
third-party material remain the property of their owners. The CC BY badge in `assets/` is taken from the
`doclicense` package of TeX Live.

## Files

| File | Content |
|---|---|
| `main.tex` | LaTeX source of the paper |
| `references.bib` | Bibliography (148 entries, all cited; BibTeX style `unsrt`, numbered in order of first citation) |
| `assets/cc-by-4.0.pdf` | CC BY 88x31 badge (vector) |
| `source/original.md` | Markdown text of the paper from which `main.tex` was generated |

## Build

Compiler: pdfLaTeX (UTF-8 source, T1 fonts, Latin Modern). All packages are in TeX Live and on Overleaf.

```
latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
```

Without latexmk: `pdflatex main`, `bibtex main`, then `pdflatex main` twice. The result is a 65-page A4 PDF.

Check: this folder was rebuilt with latexmk 4.83 and pdfTeX 1.40.25 (TeX Live 2023) on 8 December 2026. The result had 65 pages and 148 printed references, and its extracted text (pdftotext) was identical to that of the published file `A-Cryptographic-Emergency-Plan-for-Critical-Infrastructure-v1.0.pdf`.

## Notes on the LaTeX source

- Citations are numeric (`\cite`, `unsrt`). URLs sit in the `howpublished` field as `\url{...}`, because `unsrt` has no URL field.
- All fourteen tables are `longtable` with `booktabs`, with repeated headings on continuation pages.
- Every section, subsection and table has a label; cross-references in the text use `\ref`.
- `hyperxmp` writes the licence into the XMP metadata. Because some `hyperref` versions then drop Author and Keywords from the PDF Info dictionary, a `\pdfinfo` line after `\begin{document}` writes them back.
- The title page carries no page number (`\thispagestyle{empty}`). By design the abstract starts on page 1 and may continue on page 2, the keywords follow it on page 2, and the table of contents starts on page 3.
- Tables 11 and 12 are preceded by `\Needspace*{0.4\textheight}`, so that their tall rows are not stranded at a page foot.
