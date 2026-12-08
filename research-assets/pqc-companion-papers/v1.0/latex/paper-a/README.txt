Paper A: Cryptanalytic power is concentrating (version 1.0, 8 December 2026)
===========================================================================

Author:     Carsten Stöcker, Spherity GmbH
Licence:    Creative Commons Attribution 4.0 International (CC BY 4.0),
            https://creativecommons.org/licenses/by/4.0/ (approved by the author).
            Quotations and third-party material remain the property of their owners.
Status:     Version 1.0. AI-assisted; see the Declarations of the paper.
DOI:        https://doi.org/10.5281/zenodo.24966778

Main file:  main.tex
Compiler:   pdfLaTeX + BibTeX (TeX Live; packages: geometry, fontenc, inputenc,
            lmodern, textcomp, microtype, amsmath, amssymb, graphicx, booktabs,
            longtable, array, tabularx, ragged2e, caption, placeins, enumitem,
            etoolbox, cite, xurl, hyperref, hyperxmp, bookmark)
Bibliography: references.bib, style unsrt (numbered in order of first citation),
            as in the companion paper. 303 entries, all @misc; URLs sit in
            howpublished. Every entry in the file is cited, and the PDF
            prints all 303 references.

Build
-----
In Overleaf or locally, from this folder:
  latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
Without latexmk: pdflatex main, bibtex main, then pdflatex main twice.
The result is an A4 PDF of 102 pages.

Check: this folder was rebuilt with latexmk 4.83 and pdfTeX 1.40.25 (TeX Live
2023) on 8 December 2026. The result had 102 pages, no LaTeX warning, and
its extracted text (pdftotext) was identical to that of the published file
Cryptanalytic-Power-Is-Concentrating-v1.0.pdf.

File layout
-----------
  main.tex                    LaTeX source, generated from source/original.md
  references.bib              bibliography
  figures/fig1-...fig8-*.pdf  the eight figures, drawn at final size and
                              included at 100%
  assets/cc-by-4.0.pdf        CC BY badge (as in the companion paper)
  assets/cjk_ustc_title.pdf   vector snippet of the one Chinese source title,
                              used in references.bib through \CJKUSTC
  source/original.md          the Markdown text from which main.tex is generated
  README.txt                  this file

Data and code
-------------
The cost model, the fleet table and the scripts that reproduce Tables 6, 6b
and 7 and Figure 3 are available under the MIT License at
https://github.com/spherity/spherity-research, directory
research-assets/pqc-cost-model/v1.0 (version 1.0).

Layout
------
1. Title page as in the companion paper: title, author, CC BY badge and licence
   notice, version line, abstract, keywords; no page number on the title page.
2. PDF metadata: Title, Author, Subject "Research paper", Keywords; licence URL
   and copyright in XMP (hyperxmp).
3. Parts with \part; Declarations unnumbered; References last, with a contents
   entry. The paper has no annexes.
4. "At a glance" table after the contents page, unnumbered, caption above.
   Tables 1-26, with 6b, 7b and 19b, are numbered longtables with the caption above.
5. Figures are floats with the caption below.
