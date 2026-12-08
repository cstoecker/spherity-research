# PQC cost model (Paper A, section 4.3)

Code and data behind Tables 6, 6b and 7 and Figure 3 of

> Carsten Stöcker (Spherity GmbH). *Cryptanalytic power is concentrating: a
> crypto-agile trust stack for those outside the first circle of disclosure.*
> Version 1.0, December 2026.

## What this is, and what it is not

An **order-of-magnitude cost model** for discussing exposure and migration
priority. It turns a key size into an estimated compute budget (GPU-years and
US dollars) and a budget into the largest key size it would cover.

- RSA: the standard asymptotic cost formula of the number field sieve,
  `L(N) = exp(c (ln N)^(1/3) (ln ln N)^(2/3))` with `c = (64/9)^(1/3) ≈ 1.92`,
  calibrated on one point, RSA-896 factored in about 30 GPU-years.
- Elliptic curves: the generic attack, `2^(bits/2)` group operations at an
  assumed 10^10 operations per GPU-second (Table 6b).
- Money: US$3.50 per GPU-hour (Table 6).
- Budgets: half of a fleet for one year, per fleet size (Table 7).

It is **not** an attack tool. It contains no attack code, no cryptanalytic
implementation and no parameter selection for any algorithm. It states cost
levels, not the intent or capability of any actor.

**Error band, as stated in the paper (section 4.3).** Near its anchor the model
agrees with published measurements to within a factor of about two, and the
comparisons mostly find more work than the model. Rows up to 1,024 bits are
good to a factor of about three in either direction. Above 1,024 bits no
measurement bounds the error; from 1,536 bits upwards the rows are orders of
magnitude. The elliptic-curve rate is good to a factor of about six in either
direction (Table 6b). The money column holds to a factor of about three.

## Run

Python 3.8 or newer, standard library only.

```sh
python3 reproduce.py          # print the tables, write figure3/*.dat
python3 -m unittest -v        # check every published value
```

Build the figure (optional, needs pdfLaTeX with pgfplots):

```sh
cd figure3 && pdflatex fig3-costcurve.tex
```

## What each output reproduces

| Output | Paper |
|---|---|
| `reproduce.py`, "Table 6" block | Table 6: factoring cost in GPU-years and US$ by key size |
| `reproduce.py`, "Table 6b" block | Table 6b: generic elliptic-curve attack by work level |
| `reproduce.py`, "Table 7" block | Table 7: reach per fleet size at 50% of the fleet for one year |
| `reproduce.py`, "Smaller constant" block | Section 4.3, lever 2: thresholds c = 1.616 (fixed prefactor) and 0.898 (re-anchored), both giving RSA-2048 at 2.5 million GPU-years |
| `figure3/fig3-curves.dat` | Figure 3: the three cost curves |
| `figure3/fig3-budgets.dat` | Figure 3: the budget lines and band (Table 7 rows) |
| `figure3/fig3-costcurve.tex` | Figure 3: TikZ/pgfplots source |
| `test_reproduce.py` | Asserts every model value of Tables 6, 6b, 7, the thresholds and the section 3.1 boundary within the paper's rounding |

Files: `model.py` (formula, calibration, conversions), `actors.py` (fleet
table with a source note per row), `reproduce.py`, `test_reproduce.py`.

## Fleet table

Reach is given per fleet size, not per country: a fleet of about 1,000 GPUs;
the largest users in the publisher's user series (1.0 to 1.74 million H100e);
the largest single owner (`LARGEST_SINGLE_OWNER_H100E`, 5.05 million H100e,
Q4 2025); and all AI chips counted (20.9 million
H100e) as an upper bound. Country shares appear in the paper as sourced facts
and are deliberately not converted into key sizes here.

## Limits, as the paper states them

- One-point calibration and an asymptotic formula with the o(1) term ignored;
  the unknown term sits in the exponent, so the error grows with key size.
- Memory and reliability limits of the final matrix step are ignored, which
  understates the difficulty of large keys.
- No algorithmic improvement is assumed; a smaller constant (lever 2) or a
  quantum computer changes the picture entirely.
- H100e measures dense low-precision AI throughput. It does not measure integer
  or elliptic-curve arithmetic, sparse-matrix throughput, rental rights or
  government access. Owner and user series overlap and must not be added.
- The elliptic-curve rate of 10^10 operations per GPU-second is an assumption.
- All values are own estimates of the paper, not measurements, except the
  RSA-260 and RSA-896 runs used for comparison and calibration.

## How to cite

Cite the paper:

> Stöcker, C. (2026). *Cryptanalytic power is concentrating: a crypto-agile
> trust stack for those outside the first circle of disclosure.* Version 1.0.
> Spherity GmbH, December 2026.

And this software:

> Stöcker, C. (2026). *PQC cost model: factoring and elliptic-curve cost
> estimates for Paper A.* Version 1.0. Spherity GmbH.

DOI: **[TO BE FILLED AFTER DEPOSIT: 10.5281/zenodo.XXXXXXX]**

Machine-readable metadata: `CITATION.cff`, `.zenodo.json`.

## Licence

All files in this directory, including the fleet table and the generated
`.dat` files, are released under the MIT License, see `LICENSE`. The paper
text is licensed under CC BY 4.0.
