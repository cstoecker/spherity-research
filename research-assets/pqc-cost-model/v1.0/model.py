"""Order-of-magnitude cost model for classical key recovery (Paper A, section 4.3).

This module is a cost model only. It converts a key size into an estimated
compute budget (GPU-years and US dollars) and a compute budget back into the
largest key size it would cover. It contains no attack code and no
cryptanalytic implementation.

Inputs, all taken from the paper:

* Number field sieve cost, section 4.3: the standard asymptotic formula
      L(N) = exp( c * (ln N)^(1/3) * (ln ln N)^(2/3) ),  c = (64/9)^(1/3) ~ 1.923,
  with the o(1) term ignored, calibrated on one point: RSA-896 factored in
  about 30 GPU-years (Table 6).
* Price: US$3.50 per GPU-hour (Table 6).
* Elliptic curves, Table 6b: the generic attack takes 2^(bits/2) group
  operations at an assumed 10^10 operations per GPU-second.
* Smaller constant, section 4.3 (lever 2) and Figure 3: c = 1.616 with the
  prefactor fixed by the base calibration, or c = 0.898 with the model
  re-anchored on RSA-896; both bring RSA-2048 to about 2.5 million GPU-years.

Error band stated in the paper (section 4.3): rows up to 1,024 bits are good to
a factor of about three in either direction; above 1,024 bits the model is an
extrapolation to an order of magnitude, and it ignores memory and reliability
limits of the final matrix step. The elliptic-curve rate is good to a factor
of about six in either direction (Table 6b).

Standard library only.
"""

import math

#: Number field sieve constant for general numbers, (64/9)^(1/3) ~ 1.923 (section 4.3).
C_NFS = (64 / 9) ** (1 / 3)

#: Calibration point: RSA-896 in about 30 GPU-years (section 4.3, Table 6).
ANCHOR_BITS = 896
ANCHOR_GPU_YEARS = 30.0

#: Price per GPU-hour used for the money columns (Table 6).
USD_PER_GPU_HOUR = 3.50

#: Julian year, used for all conversions.
HOURS_PER_YEAR = 365.25 * 24
SECONDS_PER_YEAR = HOURS_PER_YEAR * 3600

#: Assumed generic elliptic-curve rate, group operations per GPU-second (Table 6b).
EC_OPS_PER_GPU_SECOND = 1e10

#: RSA-2048 cost that defines the smaller-constant thresholds (section 4.3, lever 2).
RSA2048_TARGET_GPU_YEARS = 2.5e6

#: Exact thresholds drawn in Figure 3; both meet RSA-2048 at 2.5 million GPU-years.
C_FIXED_PREFACTOR = 1.616
C_REANCHORED = 0.898

#: Share of a fleet and duration used for the budgets of Table 7.
FLEET_SHARE = 0.5
FLEET_YEARS = 1.0

CONVENTIONS = ("base", "fixed", "reanchor")


def l_exponent(bits, c=C_NFS):
    """Natural-log exponent c * (ln N)^(1/3) * (ln ln N)^(2/3) for an N of `bits` bits.

    Section 4.3, standard asymptotic formula of the number field sieve.
    """
    if bits <= 0:
        raise ValueError("bits must be positive")
    ln_n = bits * math.log(2)
    return c * ln_n ** (1 / 3) * math.log(ln_n) ** (2 / 3)


def rsa_cost_gpu_years(bits, c=C_NFS, convention="base"):
    """Estimated GPU-years (H100) to factor one RSA modulus of `bits` bits.

    Section 4.3 and Table 6. Conventions (section 4.3, lever 2; Figure 3):

    * ``base``: c = 1.923, anchored on RSA-896 = 30 GPU-years; `c` is ignored.
    * ``fixed``: exponent with constant `c`, prefactor fixed by the base calibration.
    * ``reanchor``: exponent with constant `c`, re-anchored so that RSA-896 = 30.
    """
    if convention == "base":
        return ANCHOR_GPU_YEARS * math.exp(l_exponent(bits) - l_exponent(ANCHOR_BITS))
    if convention == "fixed":
        return ANCHOR_GPU_YEARS * math.exp(l_exponent(bits, c) - l_exponent(ANCHOR_BITS))
    if convention == "reanchor":
        return ANCHOR_GPU_YEARS * math.exp(l_exponent(bits, c) - l_exponent(ANCHOR_BITS, c))
    raise ValueError(f"convention must be one of {CONVENTIONS}")


def rsa_reach_bits(budget_gpu_years, c=C_NFS, convention="base"):
    """Largest RSA modulus (bits, real-valued) whose estimated cost fits the budget.

    Inverse of :func:`rsa_cost_gpu_years` by bisection (Table 7, RSA column;
    section 3.1 for the class A/D boundary at one million GPU-years).
    """
    if budget_gpu_years <= 0:
        raise ValueError("budget must be positive")
    lo, hi = 300.0, 8192.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if rsa_cost_gpu_years(mid, c, convention) <= budget_gpu_years:
            lo = mid
        else:
            hi = mid
    return lo


def ec_cost_gpu_years(curve_bits, ops_per_gpu_second=EC_OPS_PER_GPU_SECOND):
    """GPU-years for the generic attack on a curve of `curve_bits` bits (Table 6b).

    Work is taken as 2^(curve_bits/2) group operations, as in Table 6b.
    """
    return 2 ** (curve_bits / 2) / ops_per_gpu_second / SECONDS_PER_YEAR


def ec_reach_bits(budget_gpu_years, ops_per_gpu_second=EC_OPS_PER_GPU_SECOND):
    """Curve size (bits, real-valued) whose generic-attack cost equals the budget.

    Inverse of :func:`ec_cost_gpu_years` (Table 7, curve column).
    """
    if budget_gpu_years <= 0:
        raise ValueError("budget must be positive")
    return 2 * math.log2(budget_gpu_years * ops_per_gpu_second * SECONDS_PER_YEAR)


def gpu_years_to_usd(gpu_years, usd_per_gpu_hour=USD_PER_GPU_HOUR):
    """Convert GPU-years to US dollars at a price per GPU-hour (Table 6, Table 7)."""
    return gpu_years * HOURS_PER_YEAR * usd_per_gpu_hour


def fleet_budget_gpu_years(fleet, share=FLEET_SHARE, years=FLEET_YEARS):
    """Budget of `share` of a fleet run for `years` years, in GPU-years (Table 7)."""
    if fleet <= 0 or not 0 < share <= 1 or years <= 0:
        raise ValueError("fleet and years must be positive and share in (0, 1]")
    return fleet * share * years


def solve_constant(target_gpu_years=RSA2048_TARGET_GPU_YEARS, bits=2048, convention="fixed"):
    """Constant c at which a `bits`-bit modulus costs `target_gpu_years` (section 4.3, lever 2).

    With the defaults this gives the thresholds of Figure 3: 1.616 (``fixed``)
    and 0.898 (``reanchor``).
    """
    if convention not in ("fixed", "reanchor"):
        raise ValueError("convention must be 'fixed' or 'reanchor'")
    lo, hi = 0.3, C_NFS
    for _ in range(200):
        mid = (lo + hi) / 2
        if rsa_cost_gpu_years(bits, mid, convention) <= target_gpu_years:
            lo = mid
        else:
            hi = mid
    return lo
