#!/usr/bin/env python3
"""Reproduce Tables 6, 6b and 7 and the data of Figure 3 of Paper A (section 4.3).

Prints the three tables and the smaller-constant thresholds, and writes
fig3-curves.dat and fig3-budgets.dat for the Figure 3 TikZ source.

Usage:
    python3 reproduce.py               # writes into ./figure3 next to this file
    python3 reproduce.py --out DIR     # writes into DIR
    python3 reproduce.py --no-write    # print only

All values are own estimates of the paper, computed from the formula and
inputs of section 4.3. Standard library only.
"""

import argparse
import os

import model as m
from actors import FLEETS

#: Key sizes of Table 6 (bits), with the measured GPU-years where the paper has one.
TABLE6_BITS = [768, 829, 862, 896, 1024, 1320, 1408, 1536, 1984, 2048, 3072]
TABLE6_MEASURED = {862: 13.5, 896: 30.0}

#: Work exponents of Table 6b (2^k group operations).
TABLE6B_EXPONENTS = [56, 58, 60, 67, 70, 80, 82, 90, 100, 128]

#: Grid of Figure 3, identical to the published figure data.
FIG3_BITS = sorted(set(range(700, 3101, 10)) | {896, 2048})


def fmt_usd(x):
    if x >= 1e9:
        return f"US${x / 1e9:,.1f} billion"
    if x >= 1e6:
        return f"US${x / 1e6:,.1f} million"
    return f"US${x:,.0f}"


def table6_rows():
    rows = []
    for bits in TABLE6_BITS:
        cost = m.rsa_cost_gpu_years(bits)
        priced = TABLE6_MEASURED.get(bits, cost)
        rows.append((bits, cost, TABLE6_MEASURED.get(bits), m.gpu_years_to_usd(priced)))
    return rows


def table6b_rows():
    return [(k, 2 * k, m.ec_cost_gpu_years(2 * k), m.gpu_years_to_usd(m.ec_cost_gpu_years(2 * k)))
            for k in TABLE6B_EXPONENTS]


def table7_rows():
    rows = []
    for key, label, fleet, source in FLEETS:
        budget = m.fleet_budget_gpu_years(fleet)
        rows.append({
            "key": key,
            "label": label,
            "fleet": fleet,
            "source": source,
            "budget": budget,
            "usd": m.gpu_years_to_usd(budget),
            "rsa_bits": m.rsa_reach_bits(budget),
            "curve_bits": m.ec_reach_bits(budget),
        })
    return rows


def print_tables():
    print("Table 6. Factoring cost by key size (model calibrated on RSA-896 = 30 GPU-years)")
    print(f"{'bits':>6} {'model GPU-years':>16} {'measured':>9} {'US$ at 3.50/GPU-hour':>24}")
    for bits, cost, measured, usd in table6_rows():
        meas = f"{measured:g}" if measured else "-"
        price = fmt_usd(usd) if bits <= 1408 else "out of reach"
        print(f"{bits:>6} {cost:>16.3g} {meas:>9} {price:>24}")
    print("  (money for RSA-260 and RSA-896 uses the measured GPU-years; from RSA-1536")
    print("   upwards the paper prints 'out of reach', as here)")
    print()

    print("Table 6b. Generic attack on an elliptic curve at 1e10 operations per GPU-second")
    print(f"{'work':>6} {'curve bits':>11} {'GPU-years':>12} {'US$':>24}")
    for k, curve, cost, usd in table6b_rows():
        price = fmt_usd(usd) if k <= 70 else "-"
        print(f"{'2^' + str(k):>6} {curve:>11} {cost:>12.3g} {price:>24}")
    print("  (the paper prices the 2^60 and 2^70 rows only)")
    print()

    print("Table 7. Reach per fleet size at 50% of the fleet for one year")
    print(f"{'fleet':<46} {'H100e':>11} {'GPU-years':>11} {'US$':>20} {'RSA bits':>9} {'curve bits':>11}")
    for r in table7_rows():
        print(f"{r['label']:<46} {r['fleet']:>11,.0f} {r['budget']:>11,.0f} {fmt_usd(r['usd']):>20} "
              f"{r['rsa_bits']:>9.1f} {r['curve_bits']:>11.1f}")
    print("  (the paper rounds the RSA column to tens of bits and gives the largest whole")
    print("   curve size within the budget, i.e. the curve column rounded down)")
    print()

    print("Smaller constant (section 4.3, lever 2; Figure 3): RSA-2048 at 2.5 million GPU-years")
    for conv, c in (("fixed", m.C_FIXED_PREFACTOR), ("reanchor", m.C_REANCHORED)):
        print(f"  {conv:<9} solved c = {m.solve_constant(convention=conv):.4f}; "
              f"c = {c} gives RSA-2048 = {m.rsa_cost_gpu_years(2048, c, conv):.3g} GPU-years")
    print()


def write_figure_data(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    curves = os.path.join(out_dir, "fig3-curves.dat")
    budgets = os.path.join(out_dir, "fig3-budgets.dat")
    with open(curves, "w", encoding="utf-8", newline="\n") as f:
        f.write("bits base fixed1616 reanch0898\n")
        for b in FIG3_BITS:
            f.write(f"{b} {m.rsa_cost_gpu_years(b):.6e} "
                    f"{m.rsa_cost_gpu_years(b, m.C_FIXED_PREFACTOR, 'fixed'):.6e} "
                    f"{m.rsa_cost_gpu_years(b, m.C_REANCHORED, 'reanchor'):.6e}\n")
    with open(budgets, "w", encoding="utf-8", newline="\n") as f:
        f.write("key budget rsabits curvebits\n")
        for r in table7_rows():
            f.write(f"{r['key']} {r['budget']:.6e} {r['rsa_bits']:.1f} {r['curve_bits']:.1f}\n")
    return curves, budgets


def main(argv=None):
    here = os.path.dirname(os.path.abspath(__file__))
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--out", default=os.path.join(here, "figure3"),
                        help="directory for the Figure 3 data files (default: figure3/)")
    parser.add_argument("--no-write", action="store_true", help="print the tables only")
    args = parser.parse_args(argv)
    print_tables()
    if not args.no_write:
        for path in write_figure_data(args.out):
            print("wrote", os.path.relpath(path))


if __name__ == "__main__":
    main()
