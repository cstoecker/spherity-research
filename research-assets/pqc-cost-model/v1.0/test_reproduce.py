"""Check every published value of Tables 6, 6b and 7 and the Figure 3 thresholds.

Run with:  python3 -m unittest

Rounding rule: a published value P with last significant unit U is matched when
|model - P| <= U/2 (the paper's "about" figures are rounded, not truncated).
Exception, Table 7 curve column: the paper gives the largest whole curve size
within the budget, so the model value is rounded down.
"""

import math
import os
import re
import tempfile
import unittest

import model as m
import reproduce
from actors import FLEETS, LARGEST_SINGLE_OWNER_H100E

HERE = os.path.dirname(os.path.abspath(__file__))


class Rounding(unittest.TestCase):
    def assertRoundsTo(self, value, published, unit, msg=None):
        tol = unit / 2 * (1 + 1e-9)
        self.assertLessEqual(abs(value - published), tol,
                             msg or f"model {value:.6g} does not round to published {published:g} (unit {unit:g})")


class Table6(Rounding):
    """Table 6: factoring cost in GPU-years and US dollars (section 4.3)."""

    # bits: (published GPU-years, unit)
    GPU_YEARS = {
        768: (0.7, 0.1),
        829: (4.5, 0.1),
        896: (30, 1),        # the anchor itself
        1024: (900, 100),
        1320: (1e6, 1e6),    # "about 1 million"
        1408: (6.5e6, 0.1e6),
        1536: (90e6, 10e6),
        1984: (3.5e11, 0.1e11),
        2048: (1e12, 1e12),
        3072: (4e18, 1e18),
    }
    # bits: (published US$, unit); RSA-260 and RSA-896 are priced on measured GPU-years
    USD = {
        768: (23_000, 1_000),
        829: (140_000, 10_000),
        1024: (30e6, 10e6),
        1320: (30e9, 10e9),
        1408: (200e9, 100e9),
    }
    USD_MEASURED = {862: (13.5, 0.4e6, 0.1e6), 896: (30.0, 0.9e6, 0.1e6)}

    def test_gpu_years(self):
        for bits, (pub, unit) in self.GPU_YEARS.items():
            with self.subTest(bits=bits):
                self.assertRoundsTo(m.rsa_cost_gpu_years(bits), pub, unit)

    def test_usd(self):
        for bits, (pub, unit) in self.USD.items():
            with self.subTest(bits=bits):
                self.assertRoundsTo(m.gpu_years_to_usd(m.rsa_cost_gpu_years(bits)), pub, unit)
        for bits, (gpuy, pub, unit) in self.USD_MEASURED.items():
            with self.subTest(bits=bits, measured=True):
                self.assertRoundsTo(m.gpu_years_to_usd(gpuy), pub, unit)

    def test_section_4_3_text(self):
        # RSA-260 measured 13.5 is 17% above the model; second run (25) about twice.
        self.assertRoundsTo(13.5 / m.rsa_cost_gpu_years(862) - 1, 0.17, 0.01)
        self.assertRoundsTo(25 / m.rsa_cost_gpu_years(862), 2, 1)
        # Growth RSA-240 (795 bits) to RSA-250 (829 bits): 2.71.
        self.assertRoundsTo(m.rsa_cost_gpu_years(829) / m.rsa_cost_gpu_years(795), 2.71, 0.01)
        # RSA-896 -> RSA-1024 a factor of about 30; -> RSA-2048 3.5e10.
        self.assertRoundsTo(m.rsa_cost_gpu_years(1024) / 30, 30, 10)
        self.assertRoundsTo(m.rsa_cost_gpu_years(2048) / 30, 3.5e10, 0.1e10)
        # RSA-1024 at US$3.50: about US$28 million (section 4.3.1).
        self.assertRoundsTo(m.gpu_years_to_usd(m.rsa_cost_gpu_years(1024)), 28e6, 1e6)
        # Re-run on the RSA-260 anchor: RSA-2048 between 1.05 and 1.22e12.
        base = m.rsa_cost_gpu_years(2048)
        self.assertRoundsTo(base, 1.05e12, 0.01e12)
        self.assertRoundsTo(base * 13.5 / m.rsa_cost_gpu_years(862), 1.22e12, 0.01e12)
        # Ten times more compute adds about 90 bits at RSA-1024, about 140 at RSA-2048.
        self.assertRoundsTo(m.rsa_reach_bits(9000) - m.rsa_reach_bits(900), 90, 10)
        self.assertRoundsTo(m.rsa_reach_bits(10 * base) - 2048, 140, 10)

    def test_section_3_1_boundary(self):
        # Class A/D boundary at about 1,320 bits (one million GPU-years); a factor
        # of three either way moves it to about 1,270 and 1,370 bits.
        self.assertRoundsTo(m.rsa_reach_bits(1e6), 1320, 10)
        self.assertRoundsTo(m.rsa_reach_bits(1e6 / 3), 1270, 10)
        self.assertRoundsTo(m.rsa_reach_bits(3e6), 1370, 10)
        # A further gain of about 6.5 would move a 1,408-bit key into class A.
        self.assertRoundsTo(m.rsa_cost_gpu_years(1408) / 1e6, 6.5, 0.1)


class Table6b(Rounding):
    """Table 6b: generic elliptic-curve attack at 1e10 operations per GPU-second."""

    # exponent k: (published GPU-years, unit)
    GPU_YEARS = {
        56: (0.2, 0.1),
        58: (0.9, 0.1),
        60: (3.7, 0.1),
        67: (470, 10),
        70: (3_700, 100),
        80: (3.8e6, 0.1e6),
        82: (15e6, 1e6),
        90: (3.9e9, 0.1e9),
        100: (4e12, 1e12),
        128: (1e21, 1e21),
    }
    USD = {60: (110_000, 10_000), 70: (115e6, 1e6)}

    def test_curve_size_is_twice_exponent(self):
        for k, curve, _, _ in reproduce.table6b_rows():
            self.assertEqual(curve, 2 * k)

    def test_gpu_years(self):
        for k, (pub, unit) in self.GPU_YEARS.items():
            with self.subTest(k=k):
                self.assertRoundsTo(m.ec_cost_gpu_years(2 * k), pub, unit)

    def test_usd(self):
        for k, (pub, unit) in self.USD.items():
            with self.subTest(k=k):
                self.assertRoundsTo(m.gpu_years_to_usd(m.ec_cost_gpu_years(2 * k)), pub, unit)

    def test_fleet_statements(self):
        # 2^80: about nine months of all chips of the largest single owner.
        self.assertRoundsTo(m.ec_cost_gpu_years(160) / LARGEST_SINGLE_OWNER_H100E * 12, 9, 1)
        # 2^82: about three quarters of all AI chips for one year.
        self.assertRoundsTo(m.ec_cost_gpu_years(164) / 20.9e6, 0.75, 0.25)
        # 2^90: about 190 years of all chips.
        self.assertRoundsTo(m.ec_cost_gpu_years(180) / 20.9e6, 190, 10)
        # Section 4.3.1: RSA-1024 vs 160-bit curve, a factor of about 4,000.
        self.assertRoundsTo(m.ec_cost_gpu_years(160) / m.rsa_cost_gpu_years(1024), 4_000, 1_000)


class Table7(Rounding):
    """Table 7 with the decided rows: reach per fleet size at 50% for one year."""

    def rows(self):
        return {r["key"]: r for r in reproduce.table7_rows()}

    # key: (budget, unit), (US$, unit), (RSA bits, unit), curve bits (rounded down)
    PUBLISHED = {
        "fleet-1000": ((500, 1), (15e6, 1e6), (1000, 10), 134),
        "users-low": ((0.50e6, 0.01e6), (15e9, 1e9), (1290, 10), 154),
        "users-high": ((0.87e6, 0.01e6), (27e9, 1e9), (1310, 10), 155),
        "largest-owner": ((2.5e6, 0.1e6), (77e9, 1e9), (1360, 10), 158),
        "all-chips": ((10.5e6, 0.1e6), (320e9, 10e9), (1430, 10), 162),
    }

    def test_rows_are_fleet_sizes_only(self):
        self.assertEqual([k for k, *_ in FLEETS], list(self.PUBLISHED))
        for _, label, _, _ in FLEETS:
            self.assertNotRegex(label.lower(), r"china|us companies|united states|country")

    def test_published_values(self):
        rows = self.rows()
        for key, (budget, usd, rsa, curve) in self.PUBLISHED.items():
            r = rows[key]
            with self.subTest(key=key):
                self.assertRoundsTo(r["budget"], *budget)
                self.assertRoundsTo(r["usd"], *usd)
                self.assertRoundsTo(r["rsa_bits"], *rsa)
                self.assertEqual(math.floor(r["curve_bits"]), curve)

    def test_rsa_1024_not_reached_by_1000_gpus(self):
        self.assertGreater(m.rsa_cost_gpu_years(1024), self.rows()["fleet-1000"]["budget"])

    def test_1408_within_all_chips_and_not_largest_owner(self):
        rows = self.rows()
        self.assertLess(m.rsa_cost_gpu_years(1408), rows["all-chips"]["budget"])
        self.assertGreater(m.rsa_cost_gpu_years(1408), rows["largest-owner"]["budget"])


class Thresholds(Rounding):
    """Section 4.3, lever 2, and Figure 3: smaller constants."""

    def test_solved_constants(self):
        self.assertAlmostEqual(m.solve_constant(convention="fixed"), m.C_FIXED_PREFACTOR, places=3)
        self.assertAlmostEqual(m.solve_constant(convention="reanchor"), m.C_REANCHORED, places=3)
        self.assertEqual((m.C_FIXED_PREFACTOR, m.C_REANCHORED), (1.616, 0.898))

    def test_rsa2048_at_thresholds(self):
        self.assertRoundsTo(m.rsa_cost_gpu_years(2048, m.C_FIXED_PREFACTOR, "fixed"), 2.5e6, 0.1e6)
        self.assertRoundsTo(m.rsa_cost_gpu_years(2048, m.C_REANCHORED, "reanchor"), 2.5e6, 0.1e6)

    def test_rsa2048_is_half_largest_owner(self):
        self.assertRoundsTo(m.RSA2048_TARGET_GPU_YEARS / (0.5 * LARGEST_SINGLE_OWNER_H100E), 1.0, 0.1)

    def test_base_constant(self):
        self.assertRoundsTo(m.C_NFS, 1.92, 0.01)


class FigureData(unittest.TestCase):
    def test_writes_dat_files(self):
        with tempfile.TemporaryDirectory() as d:
            curves, budgets = reproduce.write_figure_data(d)
            with open(curves, encoding="utf-8") as f:
                lines = f.read().splitlines()
            self.assertEqual(lines[0], "bits base fixed1616 reanch0898")
            self.assertEqual(len(lines) - 1, len(reproduce.FIG3_BITS))
            with open(budgets, encoding="utf-8") as f:
                keys = [ln.split()[0] for ln in f.read().splitlines()[1:]]
            self.assertEqual(keys, [k for k, *_ in FLEETS])

    def test_tikz_budgets_match_table7(self):
        tex = os.path.join(HERE, "figure3", "fig3-costcurve.tex")
        if not os.path.exists(tex):
            self.skipTest("figure3/fig3-costcurve.tex not present")
        with open(tex, encoding="utf-8") as f:
            src = f.read()
        declared = {k: float(v) for k, v in re.findall(r"\\def\\budget([A-Za-z]+)\{([0-9.e+]+)\}", src)}
        rows = {r["key"]: r["budget"] for r in reproduce.table7_rows()}
        expected = {"Thousand": rows["fleet-1000"], "UsersLow": rows["users-low"],
                    "UsersHigh": rows["users-high"], "Owner": rows["largest-owner"],
                    "AllChips": rows["all-chips"]}
        self.assertEqual(set(declared), set(expected))
        for name, value in expected.items():
            self.assertAlmostEqual(declared[name] / value, 1.0, places=6, msg=name)


if __name__ == "__main__":
    unittest.main()
