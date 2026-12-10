# Prototype gate — every crafted prototype, 360px

2026-12-10T11:16:22.654Z · **1 PASS / 0 FAIL / 0 error of 1**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **1 PASS**; full verdict (1–4): **1 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0; content n/a (origin not probed) 0; **units not declared 1 of 1** (no repeated-unit family applies: the check did not run on them); **1 page(s) probed on a degraded browser tier** (Chrome elected, Chromium used — install Chrome for bot-managed origins); pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/index-proposed.html` | - | - | stitch-live | chromium-fallback | 0.84 (1.04) | 2 step(s), 2px (bound 8) | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
