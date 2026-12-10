"""Fleet sizes for Table 7 and Figure 3 of Paper A (sections 2.2 and 4.3).

Reach is given per fleet SIZE, not per country. Country shares of the chip
stock are reported in section 2.2 as sourced facts but are deliberately not
converted into key sizes, so this table contains no country aggregates.

Fleets are in H100-equivalents (H100e), a unit of dense low-precision AI
throughput. It does not measure integer or elliptic-curve arithmetic, rental
rights or government access (section 2.2). Owners are not users: the owner and
user series of the publisher overlap and must not be added.

References are given by short description and by the paper's citation key.
"""

#: Largest single owner of AI chips, H100e, Q4 2025.
#: Median of the owner series in Epoch AI, "Data on AI Chip Owners"
#: (key epoch2026chipowners in Paper A): 3.81 million from the owner's own
#: chips and 1.24 million from NVIDIA chips. Change only this constant if
#: the series is revised.
LARGEST_SINGLE_OWNER_H100E = 5.05e6

#: All AI chips counted in section 2.2, end of 2025, H100e.
ALL_AI_CHIPS_H100E = 20.9e6

# (key, label, fleet in GPUs or H100e, source)
FLEETS = [
    (
        "fleet-1000",
        "A fleet of about 1,000 GPUs",
        1_000,
        # Paper, Table 6, RSA-1024 row ("rent about 1,000 GPUs for a year");
        # an illustrative size, not a measured fleet.
        "Paper A, Table 6, RSA-1024 row",
    ),
    (
        "users-low",
        "Largest users in the user series, lower end",
        1.0e6,
        # Smallest of the four largest users at the end of 2025, about 1.0
        # million H100e. Epoch AI, "Data on AI Chip Users" and "Introducing the
        # AI Chip Users Explorer" (keys epoch2026chipusers, epoch2026usersexplorer);
        # 90% intervals are wide (section 2.2).
        "Epoch AI user series, end of 2025 (section 2.2)",
    ),
    (
        "users-high",
        "Largest users in the user series, upper end",
        1.74e6,
        # Largest user at the end of 2025, about 1.74 million H100e. Same
        # sources as the lower end (section 2.2).
        "Epoch AI user series, end of 2025 (section 2.2)",
    ),
    (
        "largest-owner",
        "The largest single owner",
        LARGEST_SINGLE_OWNER_H100E,
        "Epoch AI owner series, Q4 2025",
    ),
    (
        "all-chips",
        "All AI chips counted (upper bound)",
        ALL_AI_CHIPS_H100E,
        # 20.9 million H100e at the end of 2025, all owners together; an upper
        # bound, not the budget of any one actor. Epoch AI, "Data on AI Chip
        # Owners" (key epoch2026chipowners), section 2.2.
        "Epoch AI owner series, end of 2025 (section 2.2)",
    ),
]
